// Asset: rts_supply_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS military supply tent on rounded earth plinth with flared canvas roof, recessed entry, guy-ropes, optional side awning, comms mast with skinned pennant, crates, fuel drum & sandbags.

export const meta = {
    id: 'rts_supply_tent',
    name: 'RTS Supply Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'supply_depot', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['rts', 'supply', 'tent', 'military', 'camp', 'depot', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'cobalt_alliance', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasSupplyStackAndComms: { type: 'boolean', group: 'structure', default: true },
        hasSideAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field Depot',
            values: { colorway: 'olive_drab', accentColor: '', footprintWidth: 4.2, hasSupplyStackAndComms: true, hasSideAwning: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Scout Tent',
            values: { colorway: 'desert_sand', accentColor: '', footprintWidth: 3.6, hasSupplyStackAndComms: false, hasSideAwning: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alliance Logistics HQ',
            values: { colorway: 'cobalt_alliance', accentColor: '', footprintWidth: 4.8, hasSupplyStackAndComms: true, hasSideAwning: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Outpost',
            values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', footprintWidth: 4.2, hasSupplyStackAndComms: true, hasSideAwning: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Quartermaster',
            values: { colorway: 'desert_sand', accentColor: '#00E5FF', footprintWidth: 4.5, hasSupplyStackAndComms: false, hasSideAwning: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_bunker', 'rts_watch_tower', 'rts_ammo_crate_pile', 'rts_radar_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'cobalt_alliance', 'crimson_vanguard'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasSupplyStackAndComms = options.hasSupplyStackAndComms !== undefined ? Boolean(options.hasSupplyStackAndComms) : true;
    const hasSideAwning = options.hasSideAwning !== undefined ? Boolean(options.hasSideAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSupplyStackAndComms, hasSideAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#5B6F4B', canvasDark: '#3E4D34', faction: '#D98E2B',
            plinth: '#726B5D', sandbag: '#C4B18D', wood: '#9C6B3F',
            drum: '#B8443A', metal: '#47505A', glow: '#FF9E2C'
        },
        desert_sand: {
            canvas: '#C9B186', canvasDark: '#9A825B', faction: '#2F6FD6',
            plinth: '#A38B6A', sandbag: '#D8C5A0', wood: '#8B5E37',
            drum: '#4A6E58', metal: '#535A62', glow: '#FFAE38'
        },
        cobalt_alliance: {
            canvas: '#4A637D', canvasDark: '#32465B', faction: '#3B9EFF',
            plinth: '#6E757E', sandbag: '#B8B2A2', wood: '#8E623C',
            drum: '#D49238', metal: '#434C57', glow: '#00E5FF'
        },
        crimson_vanguard: {
            canvas: '#635B57', canvasDark: '#423C39', faction: '#C93B4B',
            plinth: '#68625D', sandbag: '#B4A58C', wood: '#7C5232',
            drum: '#A83232', metal: '#3B414A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tentWVal = footprintWidth * 0.72;
    const tentDVal = 3.25;
    const plinthWVal = footprintWidth + 1.65;
    const plinthDVal = 4.65;

    const L = strictLayout({
        S,
        plinthW: plinthWVal * S,
        plinthH: 0.22 * S,
        plinthD: plinthDVal * S,
        deckW: (tentWVal + 0.34) * S,
        deckH: 0.12 * S,
        deckD: (tentDVal + 0.48) * S,
        tentW: tentWVal * S,
        tentWallH: 1.56 * S,
        tentD: tentDVal * S,
        roofW: (tentWVal + 0.56) * S,
        roofD: (tentDVal + 0.62) * S,
        pitchH: 1.38 * S,
        roofThick: 0.13 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.11) * S,
        entryW: 1.18 * S,
        entryH: 1.38 * S,
        wallBaseY: (0.22 + 0.12 - 0.02) * S,
        roofBaseY: (0.22 + 0.12 - 0.02 + 1.56 - 0.06) * S,
        rPole: 0.048 * S,
        rMast: 0.042 * S,
        rDrum: 0.25 * S,
        rLantern: 0.085 * S
    });

    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.canvasDark, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matFaction = makeMat('mat_tent_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matPlinth = makeMat('mat_tent_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matSandbag = makeMat('mat_tent_sandbag', 'primary_surface', {
        color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matMetal = makeMat('mat_tent_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matDrum = makeMat('mat_tent_drum', 'secondary_trim', {
        color: pal.drum, roughness: 0.44, metalness: 0.32
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.canvasDark);
        if (matByName.mat_tent_faction) matByName.mat_tent_faction.color.set(p.faction);
        if (matByName.mat_tent_plinth) matByName.mat_tent_plinth.color.set(p.plinth);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_drum) matByName.mat_tent_drum.color.set(p.drum);
        if (matByName.mat_tent_metal) matByName.mat_tent_metal.color.set(p.metal);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.22);
            setNightEmissive(matByName.mat_tent_glow, g, 1.55);
        }
    });

    // 1. Grounded Diorama Plinth & Timber Duckboard Platform
    const plinth = markNamedPart(makeMesh(
        'supply_tent_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh(
        'supply_tent_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5),
        matWood
    ));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0.06 * S);
    animGroup.add(deck);

    const stepPlankGeo = makeRoundedBox(L.entryW + 0.36 * S, 0.065 * S, 0.24 * S, 0.018 * S, 1, 2.5);
    const entryStep = makeMesh('tent_entry_step', stepPlankGeo, matWood);
    entryStep.position.set(0, L.plinthH + 0.032 * S, L.deckD * 0.5 + 0.16 * S);
    animGroup.add(entryStep);
    stepPlankGeo.dispose();

    // 2. Primary Tapered Canvas Tent Body & Mud Skirt
    const tentBody = markNamedPart(makeMesh(
        'supply_tent_body',
        makeRoundedBox(L.tentW, L.tentWallH, L.tentD, 0.08 * S, 2, 2.45, 0.92),
        matCanvas
    ));
    tentBody.position.set(0, L.wallBaseY + L.tentWallH * 0.5, 0);
    animGroup.add(tentBody);

    const mudSkirt = makeMesh(
        'tent_mud_skirt',
        makeRoundedBox(L.tentW + 0.07 * S, 0.26 * S, L.tentD + 0.07 * S, 0.04 * S, 2, 2.5),
        matTrim
    );
    mudSkirt.position.set(0, L.wallBaseY + 0.13 * S, 0);
    animGroup.add(mudSkirt);

    // Corner exterior frame poles with brass collars
    const poleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.15, 0], [L.rPole * 1.15, 0.12 * S],
        [L.rPole, 0.14 * S], [L.rPole, L.tentWallH + 0.06 * S], [0, L.tentWallH + 0.06 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, poleGeo, matWood);
            pole.position.set(sx * (L.tentW * 0.49), L.wallBaseY, sz * (L.tentD * 0.49));
            animGroup.add(pole);
        }
    }
    poleGeo.dispose();

    // 3. Flared Canvas Roof (ridgeAxis: 'x') + Watertight Gables + Ridge Beam & Vent
    const roofMesh = markNamedPart(makeMesh(
        'supply_tent_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matCanvas
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.tentD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.tentW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sgn * (L.tentW * 0.44), L.roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const ridgeBeam = makeMesh(
        'tent_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.5)),
        matTrim
    );
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);

    // Finial end-caps protruding along +/-X from ridge beam
    const finialGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.075 * S, 0.05 * S], [0.055 * S, 0.14 * S], [0.08 * S, 0.18 * S], [0, 0.22 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`tent_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.03 * S), L.roofBaseY + L.pitchH + 0.04 * S, 0);
        fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Top-down detail: raised ridge vent hood + 3 transverse reinforcement canvas bands
    const ventHood = markNamedPart(makeMesh(
        'tent_roof_vent_hood',
        makeRoundedBox(L.tentW * 0.34, 0.16 * S, 0.44 * S, 0.04 * S, 2, 2.45),
        matTrim
    ));
    ventHood.position.set(0, L.roofBaseY + L.pitchH + 0.14 * S, 0);
    animGroup.add(ventHood);

    const bandPts = [];
    const bandHalfD = L.roofD * 0.48;
    for (let k = 0; k <= 10; k++) {
        const bz = -bandHalfD + (k / 10) * bandHalfD * 2;
        const by = evalFlaredRoofY(0, bz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.56;
        bandPts.push([bz, by]);
    }
    for (let k = 10; k >= 0; k--) {
        const bz = -bandHalfD + (k / 10) * bandHalfD * 2;
        const by = evalFlaredRoofY(0, bz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.30;
        bandPts.push([bz, by]);
    }
    const bandGeo = makeBeveledExtrude(bandPts, 0.14 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.01 * S });
    for (const [bi, bx] of [[-L.tentW * 0.32], [0], [L.tentW * 0.32]].map((arr, idx) => [idx + 1, arr[0]])) {
        const band = makeMesh(`tent_roof_strap_${bi}`, bandGeo, bi === 2 ? matFaction : matTrim);
        band.position.set(bx, L.roofBaseY, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // 4. Front Recessed Entrance (+Z), Rolled Flaps, Header Plaque & Hanging Lantern
    const entryFrame = markNamedPart(makeMesh(
        'tent_front_entry',
        makeRecessedPanel(L.entryW, L.entryH, 0.28 * S, 0.11 * S, 0.20 * S, 0.024 * S),
        matTrim
    ));
    entryFrame.position.set(0, L.wallBaseY + L.entryH * 0.5, L.tentD * 0.5 + 0.06 * S);
    animGroup.add(entryFrame);

    // Rolled canvas curtains flanking the entry
    const rollGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.125 * S, 0.12 * S], [0.115 * S, L.entryH * 0.5],
        [0.125 * S, L.entryH - 0.12 * S], [0.11 * S, L.entryH], [0, L.entryH]
    ], 10);
    const strapRingGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.07 * S], [0, 0.07 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const rx = sgn * (L.entryW * 0.5 + 0.05 * S);
        const rz = L.tentD * 0.5 + 0.14 * S;
        const roll = makeMesh(`tent_flap_roll_${sgn > 0 ? 'l' : 'r'}`, rollGeo, matCanvas);
        roll.position.set(rx, L.wallBaseY + 0.02 * S, rz);
        animGroup.add(roll);
        for (const [ti, ty] of [[1, 0.36], [2, 0.96]]) {
            const tie = makeMesh(`tent_flap_tie_${sgn > 0 ? 'l' : 'r'}_${ti}`, strapRingGeo, matFaction);
            tie.position.set(rx, L.wallBaseY + ty * S, rz);
            animGroup.add(tie);
        }
    }
    rollGeo.dispose();
    strapRingGeo.dispose();

    // Overhead entrance canopy beam & 512px tactical supply badge decal
    const headerBoard = markNamedPart(makeMesh(
        'tent_entry_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.entryW + 0.44 * S, 0.34 * S, 0.16 * S, 0.025 * S, 2, 2.5)),
        matWood
    ));
    headerBoard.position.set(0, L.wallBaseY + L.entryH + 0.18 * S, L.tentD * 0.5 + 0.10 * S);
    animGroup.add(headerBoard);

    const supplyBadgeMat = makeCanvasDecal('mat_tent_supply_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.canvasDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.faction;
        ctx2d.lineWidth = Math.round(w * 0.035);
        ctx2d.strokeRect(w * 0.05, h * 0.12, w * 0.90, h * 0.76);
        ctx2d.fillStyle = pal.faction;
        // Left & right tactical chevrons
        for (const cx of [w * 0.16, w * 0.84]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx, h * 0.28);
            ctx2d.lineTo(cx + w * 0.05, h * 0.52);
            ctx2d.lineTo(cx, h * 0.72);
            ctx2d.lineTo(cx - w * 0.05, h * 0.52);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `900 ${Math.round(h * 0.36)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUPPLY', w * 0.5, h * 0.48, w * 0.56);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('tent_supply_header_decal', headerBoard, supplyBadgeMat, [L.entryW * 0.86, 0.25 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Hanging camp lantern bridged to header board via steel rod
    const lanternZ = L.tentD * 0.5 + 0.34 * S;
    const lanternTopY = L.wallBaseY + L.entryH + 0.16 * S;
    makeStrutBetween(
        'lantern_bracket_arm',
        [0, lanternTopY, L.tentD * 0.5 + 0.08 * S],
        [0, lanternTopY, lanternZ],
        0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
    );
    makeStrutBetween(
        'lantern_chain',
        [0, lanternTopY, lanternZ],
        [0, lanternTopY - 0.16 * S, lanternZ],
        0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
    );
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.9, 0.05 * S], [0, 0.07 * S]
    ], 10);
    const lanternCap = makeMesh('tent_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(0, lanternTopY - 0.21 * S, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.72, 0], [L.rLantern, 0.08 * S], [L.rLantern * 0.76, 0.17 * S], [0, 0.17 * S]
    ], 10);
    const lanternGlass = markNamedPart(makeMesh('tent_lantern_core', lanternGlassGeo, matGlow, false));
    lanternGlass.position.set(0, lanternTopY - 0.37 * S, lanternZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    // 5. Rear Wall Windows (-Z Back-3/4 Polish) + Spare Rear Pallet
    const winY = L.wallBaseY + L.tentWallH * 0.58;
    const taperAtWin = 1 - 0.08 * ((winY - L.wallBaseY) / L.tentWallH);
    const slopeZ = Math.atan2(L.tentD * 0.5 * 0.08, L.tentWallH);
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.54 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.014 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.38 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.82 * S, 0.07 * S, 0.26 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const wx = sgn * (L.tentW * 0.26);
        const wz = -(L.tentD * 0.5 * taperAtWin + 0.02 * S);
        const wf = makeMesh(`tent_rear_win_frame_${sgn > 0 ? 'l' : 'r'}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, Math.PI, 0);
        wf.rotateX(-slopeZ);
        const wg = makeMesh(`tent_rear_win_glass_${sgn > 0 ? 'l' : 'r'}`, winGlassGeo, matGlow, false);
        wg.position.set(wx, winY, wz - 0.018 * S);
        wg.rotation.set(0, Math.PI, 0);
        wg.rotateX(-slopeZ);
        const sh = makeMesh(`tent_rear_win_flap_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matCanvas);
        sh.position.set(wx, winY + 0.28 * S, wz - 0.12 * S);
        sh.rotation.x = -0.32;
        animGroup.add(wf, wg, sh);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    shutterGeo.dispose();

    // Rear spare wooden pallet + rolled tarp clamped inside plinth
    const rearPallet = makeMesh('tent_rear_pallet', makeRoundedBox(1.12 * S, 0.11 * S, 0.52 * S, 0.02 * S, 1, 2.5), matWood);
    rearPallet.position.set(L.tentW * 0.22, L.plinthH + 0.045 * S, -(L.tentD * 0.5 + 0.36 * S));
    animGroup.add(rearPallet);
    const spareTarpGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.145 * S, 0.10 * S], [0.145 * S, 0.86 * S], [0.13 * S, 0.96 * S], [0, 0.96 * S]
    ], 10);
    const spareTarp = makeMesh('tent_rear_spare_tarp', spareTarpGeo, matFaction);
    spareTarp.position.set(L.tentW * 0.22 - 0.48 * S, L.plinthH + 0.22 * S, -(L.tentD * 0.5 + 0.36 * S));
    spareTarp.rotation.z = -Math.PI * 0.5;
    animGroup.add(spareTarp);
    spareTarpGeo.dispose();

    // 6. Tension Guy-Ropes & Brass Tent Pegs (Clamped Strictly Inside Plinth)
    const pegGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.036 * S, 0.16 * S], [0.052 * S, 0.19 * S], [0, 0.22 * S]
    ], 8);
    const pegMaxX = L.plinthW * 0.5 - 0.18 * S;
    const pegMaxZ = L.plinthD * 0.5 - 0.18 * S;
    const pegX = Math.min(L.tentW * 0.5 + 0.46 * S, pegMaxX);
    const pegZ = Math.min(L.tentD * 0.5 + 0.26 * S, pegMaxZ);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const eavePt = [sx * (L.roofW * 0.47), L.roofBaseY + 0.04 * S, sz * (L.tentD * 0.44)];
            const pegPt = [sx * pegX, L.plinthH + 0.08 * S, sz * pegZ];
            const peg = makeMesh(`tent_peg_${tag}`, pegGeo, matBrass);
            peg.position.set(sx * pegX, L.plinthH - 0.03 * S, sz * pegZ);
            peg.rotation.z = sx * 0.22;
            animGroup.add(peg);
            makeStrutBetween(`tent_guy_rope_${tag}`, eavePt, pegPt, 0.011 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
        }
    }
    pegGeo.dispose();

    // 7. Structure Knob A: Optional Left-Side (+X) Canvas Awning & Quartermaster Table
    if (hasSideAwning) {
        const awnW = Math.min(1.02 * S, (L.plinthW * 0.5 - L.tentW * 0.5) - 0.18 * S);
        const awnD = L.tentD * 0.78;
        const awnStartX = L.tentW * 0.5 - 0.04 * S;
        const awnOuterX = awnStartX + awnW;
        const awnCenterX = awnStartX + awnW * 0.5;
        const awnHighY = L.roofBaseY + 0.02 * S;
        const awnLowY = L.wallBaseY + L.tentWallH * 0.78;

        const awningRoof = markNamedPart(makeMesh(
            'tent_side_awning',
            makeRoundedBox(awnW + 0.12 * S, 0.09 * S, awnD, 0.025 * S, 2, 2.45),
            matFaction
        ));
        awningRoof.position.set(awnCenterX, (awnHighY + awnLowY) * 0.5, 0);
        awningRoof.rotation.z = -Math.atan2(awnHighY - awnLowY, awnW);
        animGroup.add(awningRoof);

        const awnPoleGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.045 * S, 0.10 * S],
            [0.036 * S, 0.12 * S], [0.036 * S, awnLowY - L.plinthH + 0.04 * S], [0, awnLowY - L.plinthH + 0.04 * S]
        ], 8);
        for (const sz of [-1, 1]) {
            const pz = sz * (awnD * 0.42);
            const aPole = makeMesh(`awning_pole_${sz > 0 ? 'f' : 'b'}`, awnPoleGeo, matWood);
            aPole.position.set(awnOuterX - 0.04 * S, L.plinthH - 0.015 * S, pz);
            animGroup.add(aPole);
        }
        awnPoleGeo.dispose();

        // Quartermaster field table & tactical map under awning
        const tblW = Math.min(0.68 * S, awnW * 0.72);
        const tblD = 1.24 * S;
        const tblH = 0.68 * S;
        const tblTop = markNamedPart(makeMesh(
            'awning_field_table',
            bakeConvexEdgeHighlight(makeRoundedBox(tblW, 0.07 * S, tblD, 0.016 * S, 2, 2.5)),
            matWood
        ));
        tblTop.position.set(awnCenterX - 0.02 * S, L.plinthH + tblH, 0.08 * S);
        animGroup.add(tblTop);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `table_leg_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`,
                    [awnCenterX - 0.02 * S + sx * (tblW * 0.36), L.plinthH, 0.08 * S + sz * (tblD * 0.40)],
                    [awnCenterX - 0.02 * S + sx * (tblW * 0.36), L.plinthH + tblH, 0.08 * S + sz * (tblD * 0.40)],
                    0.026 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
        const mapMat = makeCanvasDecal('mat_tactical_map', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#EFE3C8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E5A3E';
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.18, h * 0.72);
            ctx2d.quadraticCurveTo(w * 0.50, h * 0.30, w * 0.80, h * 0.46);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2F6FD6';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.78, h * 0.46, 18, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02 });
        mountSurfaceDecal('field_table_map_decal', tblTop, mapMat, [tblW * 0.72, tblW * 0.72], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Ration crate tucked beside table
        const rationBox = makeMesh('awning_ration_crate', makeRoundedBox(0.42 * S, 0.36 * S, 0.46 * S, 0.022 * S, 1, 2.5), matTrim);
        rationBox.position.set(awnCenterX - 0.02 * S, L.plinthH + 0.17 * S, -0.86 * S);
        rationBox.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(rationBox);
    }

    // 8. Structure Knob B: Optional Right-Side (-X) Comms Mast, Skinned Pennant, Supply Stack & Sandbags
    if (hasSupplyStackAndComms) {
        const rightMargin = L.plinthW * 0.5 - L.tentW * 0.5;
        const propBaseX = -(L.tentW * 0.5 + Math.min(0.62 * S, rightMargin * 0.54));

        // Telescoping steel radio comms mast + dish + night beacon + skinned faction pennant
        const mastZ = -L.tentD * 0.28;
        const mastH = L.tentWallH + L.pitchH + 0.92 * S;
        const mastBase = makeMesh('comms_mast_base', makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.025 * S, 1, 2.5), matMetal);
        mastBase.position.set(propBaseX, L.plinthH + 0.06 * S, mastZ);
        animGroup.add(mastBase);

        const mastGeo = makeLatheProfile([
            [0, 0], [L.rMast * 1.45, 0], [L.rMast * 1.45, 0.18 * S],
            [L.rMast * 1.05, 0.20 * S], [L.rMast * 1.05, mastH * 0.52],
            [L.rMast * 0.72, mastH * 0.55], [L.rMast * 0.72, mastH], [0, mastH]
        ], 10);
        const mastMesh = markNamedPart(makeMesh('comms_radio_mast', mastGeo, matMetal));
        mastMesh.position.set(propBaseX, L.plinthH + 0.10 * S, mastZ);
        animGroup.add(mastMesh);
        mastGeo.dispose();

        // Compact directional comms dish near mast top
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.01 * S], [0.22 * S, 0.07 * S], [0.24 * S, 0.10 * S],
            [0.20 * S, 0.10 * S], [0.04 * S, 0.03 * S], [0, 0.03 * S]
        ], 12);
        const commsDish = markNamedPart(makeMesh('comms_dish', dishGeo, matMetal));
        commsDish.position.set(propBaseX - 0.08 * S, L.plinthH + mastH - 0.36 * S, mastZ + 0.04 * S);
        commsDish.rotation.set(0.45, -0.55, 0.35);
        animGroup.add(commsDish);
        dishGeo.dispose();

        // Localized mast top night beacon LED
        const beaconGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.065 * S, 0.055 * S], [0.045 * S, 0.11 * S], [0, 0.13 * S]
        ], 10);
        const mastBeacon = markNamedPart(makeMesh('comms_mast_beacon', beaconGeo, matGlow, false));
        mastBeacon.position.set(propBaseX, L.plinthH + mastH - 0.02 * S, mastZ);
        animGroup.add(mastBeacon);
        beaconGeo.dispose();

        // Skinned flowing faction pennant on comms mast (static_diorama flag_1..3_bone)
        const flagGeo = makeSubdividedSheet(0.84 * S, 0.42 * S, 0.018 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0, -0.21 * S, 0);
        const flagRig = bindAutoSkinByAxis('faction_pennant_flag', flagGeo, matFaction, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.group.position.set(propBaseX + L.rMast * 0.65, L.plinthH + mastH - 0.42 * S, mastZ);
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        // Stacked beveled wooden supply crates + ribbed steel fuel drum
        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.50 * S, 0.58 * S, 0.028 * S, 2, 2.5));
        const crate1 = markNamedPart(makeMesh('supply_crate_bot', crateGeo, matWood));
        crate1.position.set(propBaseX, L.plinthH + 0.24 * S, 0.38 * S);
        crate1.rotation.y = 0.08;
        const crate2 = makeMesh('supply_crate_top', crateGeo, matWood);
        crate2.scale.set(0.84, 0.84, 0.84);
        crate2.position.set(propBaseX + 0.02 * S, L.plinthH + 0.68 * S, 0.36 * S);
        crate2.rotation.y = -0.18;
        animGroup.add(crate1, crate2);
        crateGeo.dispose();

        // Painted steel fuel drum with raised chime ribs
        const drumH = 0.78 * S;
        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum, 0], [L.rDrum, 0.05 * S], [L.rDrum * 0.94, 0.07 * S],
            [L.rDrum * 0.94, drumH * 0.32], [L.rDrum * 1.03, drumH * 0.35], [L.rDrum * 0.94, drumH * 0.38],
            [L.rDrum * 0.94, drumH * 0.64], [L.rDrum * 1.03, drumH * 0.67], [L.rDrum * 0.94, drumH * 0.70],
            [L.rDrum * 0.94, drumH - 0.06 * S], [L.rDrum, drumH - 0.04 * S], [L.rDrum, drumH], [0, drumH]
        ], 14);
        const fuelDrum = markNamedPart(makeMesh('supply_fuel_drum', drumGeo, matDrum));
        fuelDrum.position.set(propBaseX + 0.04 * S, L.plinthH - 0.01 * S, 1.06 * S);
        animGroup.add(fuelDrum);
        drumGeo.dispose();

        // Staggered sandbag barricade guarding front-right (-X, +Z) plinth corner
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.86, seed: 17 });
        const bagZ = Math.min(L.tentD * 0.5 + 0.44 * S, L.plinthD * 0.5 - 0.24 * S);
        const bagPositions = [
            [propBaseX - 0.14 * S, L.plinthH + 0.11 * S, bagZ, 0.08],
            [propBaseX + 0.42 * S, L.plinthH + 0.11 * S, bagZ + 0.04 * S, -0.05],
            [propBaseX + 0.14 * S, L.plinthH + 0.33 * S, bagZ + 0.02 * S, 0.04]
        ];
        for (let bi = 0; bi < bagPositions.length; bi++) {
            const [bx, by, bz, ry] = bagPositions[bi];
            const bag = makeMesh(`sandbag_${bi + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.set((rand() - 0.5) * 0.05, ry, (rand() - 0.5) * 0.05);
            animGroup.add(bag);
        }
        bagGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Physics Collider
    addSocket('front_entry', animGroup, [0, L.plinthH + L.deckH, L.tentD * 0.5 + 0.36 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.tentW * 0.34, L.wallBaseY + L.tentWallH * 0.62, L.tentD * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_supply_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}