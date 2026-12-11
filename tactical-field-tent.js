// Asset: tactical_field_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical Field Tent — Vinyl-Chibi Command Shelter with Flared Canvas Roof, Vestibule, HVAC & Field Comms

export const meta = {
    id: 'tactical_field_tent',
    name: 'Tactical Field Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'tactical', 'military', 'rts_base', 'shelter', 'command_post', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.8, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'command_awning', options: ['command_awning', 'reinforced_ridge'] },
        hasCommsAndGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Command Post', values: { colorway: 'olive_drab', accentColor: '', footprintWidth: 4.0, roofStyle: 'command_awning', hasCommsAndGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Shelter', values: { colorway: 'desert_sand', accentColor: '', footprintWidth: 3.4, roofStyle: 'reinforced_ridge', hasCommsAndGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Forward HQ Pavilion', values: { colorway: 'olive_drab', accentColor: '', footprintWidth: 4.8, roofStyle: 'command_awning', hasCommsAndGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_ops', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'command_awning', hasCommsAndGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Reinforced Field Depot', values: { colorway: 'desert_sand', accentColor: '#00E5FF', footprintWidth: 4.4, roofStyle: 'reinforced_ridge', hasCommsAndGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_radar_tower', 'field_supply_depot', 'sandbag_bunker_wall', 'portable_field_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.8, 4.0);
    const roofStyle = pick(options.roofStyle, ['command_awning', 'reinforced_ridge'], 'command_awning');
    const hasCommsAndGear = options.hasCommsAndGear !== undefined ? Boolean(options.hasCommsAndGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCommsAndGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#5B6B47', roof: '#465436', trim: '#394032', soil: '#6D6558',
            wood: '#8D643E', steel: '#4A525C', bag: '#A99674', flag: '#C93B4B', glow: '#FF9E2C'
        },
        desert_sand: {
            canvas: '#C8B084', roof: '#A68D62', trim: '#6B5A42', soil: '#B59B72',
            wood: '#8A6340', steel: '#52565E', bag: '#D4C29E', flag: '#D46B2C', glow: '#FFAE38'
        },
        arctic_ops: {
            canvas: '#DCE4EC', roof: '#98A8B8', trim: '#465260', soil: '#8C9AA8',
            wood: '#7C624A', steel: '#3E4854', bag: '#BCC6D0', flag: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.22 * S,
        plinthD: 4.85 * S,
        deckW: (footprintWidth + 0.34) * S,
        deckH: 0.10 * S,
        deckD: 3.54 * S,
        wallW: footprintWidth * S,
        wallH: 1.92 * S,
        wallD: 3.16 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth + 0.62) * S,
        roofD: 3.84 * S,
        pitchH: 1.48 * S,
        roofThick: 0.12 * S,
        roofSag: 0.10 * S,
        rPole: 0.055 * S,
        rStake: 0.032 * S,
        rRoll: 0.115 * S,
        rDish: 0.34 * S,
        rBeacon: 0.062 * S
    });

    const deckBaseY = L.plinthH - 0.015 * S;
    const deckTopY = deckBaseY + L.deckH;
    const wallBaseY = deckTopY - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const ridgeTopY = roofBaseY + L.pitchH;

    const matSoil = makeMat('mat_tent_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_tent_deck', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRoof = makeMat('mat_tent_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.08, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: '#C99B49', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBag = makeMat('mat_tent_sandbag', 'cloth_accent', {
        color: pal.bag, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matInteriorDark = makeMat('mat_tent_interior', 'secondary_trim', {
        color: '#1E2320', roughness: 0.86, metalness: 0.04
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_tent_beacon', 'emissive_core', {
        color: '#FF4B3A', roughness: 0.12, metalness: 0.08,
        emissive: '#FF4B3A', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF4B3A', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF4B3A', nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_soil) matByName.mat_tent_soil.color.set(p.soil);
        if (matByName.mat_tent_deck) matByName.mat_tent_deck.color.set(p.wood);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_steel) matByName.mat_tent_steel.color.set(p.steel);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.bag);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.flag);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.20);
            setNightEmissive(matByName.mat_tent_glow, g, 1.45);
        }
        if (matByName.mat_tent_beacon) {
            setDayEmissive(matByName.mat_tent_beacon, '#FF4B3A', 0.28);
            setNightEmissive(matByName.mat_tent_beacon, '#FF4B3A', 1.55);
        }
    });

    // 1. Grounded Diorama Plinth & Raised Duckboard Deck
    const plinth = markNamedPart(makeMesh(
        'tent_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorDeck = markNamedPart(makeMesh(
        'tent_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.025 * S, 2, 2.5)),
        matDeck
    ));
    floorDeck.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(floorDeck);

    const entryStep = makeMesh(
        'tent_entry_step',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.09 * S, 0.42 * S, 0.02 * S, 2, 2.5)),
        matDeck
    );
    entryStep.position.set(0, deckBaseY + 0.045 * S, L.deckD * 0.5 + 0.16 * S);
    animGroup.add(entryStep);

    // 2. Primary Tapered Canvas Walls & Weatherproof Mud Skirt
    const canvasWalls = markNamedPart(makeMesh(
        'tent_canvas_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.4, L.wallTaper),
        matCanvas
    ));
    canvasWalls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(canvasWalls);

    const mudSkirt = makeMesh(
        'tent_mud_skirt',
        makeRoundedBox(L.wallW + 0.06 * S, 0.34 * S, L.wallD + 0.06 * S, 0.04 * S, 2, 2.5, 0.98),
        matTrim
    );
    mudSkirt.position.set(0, wallBaseY + 0.17 * S, 0);
    animGroup.add(mudSkirt);

    // External Exo-Frame Steel Poles & Chunky Collars
    const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPole * 2, L.wallH + 0.06 * S, L.rPole * 2, 0.02 * S, 1, 2.6));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPole * 2.8, 0.14 * S, L.rPole * 2.8, 0.02 * S, 1, 2.5));
    const poleCoords = [
        [-L.wallW * 0.48, L.wallD * 0.48, 'fl'],
        [L.wallW * 0.48, L.wallD * 0.48, 'fr'],
        [-L.wallW * 0.48, -L.wallD * 0.48, 'bl'],
        [L.wallW * 0.48, -L.wallD * 0.48, 'br'],
        [0, -L.wallD * 0.49, 'bm']
    ];
    for (const [px, pz, tag] of poleCoords) {
        const pole = makeMesh(`tent_pole_${tag}`, poleGeo, matSteel);
        pole.position.set(px, wallBaseY + L.wallH * 0.5, pz);
        const cBot = makeMesh(`tent_collar_bot_${tag}`, collarGeo, matTrim);
        cBot.position.set(px, wallBaseY + 0.18 * S, pz);
        const cTop = makeMesh(`tent_collar_top_${tag}`, collarGeo, matTrim);
        cTop.position.set(px, wallBaseY + L.wallH - 0.12 * S, pz);
        animGroup.add(pole, cBot, cTop);
    }
    poleGeo.dispose();
    collarGeo.dispose();

    // 3. Flared Pitched Canvas Roof, Watertight Gables & Ridge Cap
    const roofMesh = markNamedPart(makeMesh(
        'tent_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCap = markNamedPart(makeMesh(
        'tent_ridge_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matTrim
    ));
    ridgeCap.position.set(0, ridgeTopY + 0.04 * S, 0);
    animGroup.add(ridgeCap);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Roof Structure Knob: command_awning vs reinforced_ridge
    const roofGroup = [];
    if (roofStyle === 'command_awning') {
        const awningW = 2.05 * S;
        const awningD = 0.88 * S;
        const awningY = wallBaseY + L.wallH + 0.02 * S;
        const awningZ = L.wallD * 0.5 + 0.36 * S;
        const awningMesh = markNamedPart(makeMesh(
            'tent_command_awning',
            bakeConvexEdgeHighlight(makeRoundedBox(awningW, 0.10 * S, awningD, 0.03 * S, 2, 2.4)),
            matRoof
        ));
        awningMesh.position.set(0, awningY, awningZ);
        awningMesh.rotation.x = 0.24;
        animGroup.add(awningMesh);
        roofGroup.push(awningMesh);

        for (const sgn of [-1, 1]) {
            const ax = sgn * (awningW * 0.44);
            makeStrutBetween(
                `awning_post_${sgn > 0 ? 'l' : 'r'}`,
                [ax, deckTopY - 0.02 * S, L.wallD * 0.5 + 0.66 * S],
                [ax, awningY - 0.08 * S, L.wallD * 0.5 + 0.66 * S],
                0.036 * S, matSteel, { parent: animGroup, embed: 0.025 * S }
            );
            makeStrutBetween(
                `awning_brace_${sgn > 0 ? 'l' : 'r'}`,
                [ax, wallBaseY + 1.44 * S, L.wallD * 0.48],
                [ax, awningY - 0.06 * S, L.wallD * 0.5 + 0.64 * S],
                0.026 * S, matSteel, { parent: animGroup, embed: 0.025 * S }
            );
        }
    } else {
        const ribOffsets = [-L.wallW * 0.32, 0, L.wallW * 0.32];
        for (const [ri, rx] of ribOffsets.entries()) {
            const pts = [];
            for (let k = 0; k <= 8; k++) {
                const gz = -L.roofD * 0.48 + (k / 8) * L.roofD * 0.96;
                const gy = roofBaseY + evalFlaredRoofY(rx, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.06 * S;
                pts.push([rx, gy, gz]);
            }
            const ribMesh = makeMesh(
                `tent_roof_rib_${ri + 1}`,
                makeTaperedTube(pts, 0.055 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
                matSteel
            );
            animGroup.add(ribMesh);
            roofGroup.push(ribMesh);
        }
        const cowl = markNamedPart(makeMesh(
            'tent_roof_vent_cowl',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 0.44 * S, 0.04 * S, 2, 2.5)),
            matSteel
        ));
        cowl.position.set(0, ridgeTopY + 0.16 * S, 0);
        animGroup.add(cowl);
        roofGroup.push(cowl);
    }

    // 4. Front Entry Vestibule, Rolled Door Flaps & Overhead Work Lamp
    const entryH = 1.62 * S;
    const entryY = wallBaseY + entryH * 0.5;
    const taperAtEntry = 1 - (1 - L.wallTaper) * ((entryY - wallBaseY) / L.wallH);
    const entryFrontZ = L.wallD * 0.5 * taperAtEntry + 0.08 * S;

    const entryFrame = markNamedPart(makeMesh(
        'tent_entry_vestibule',
        makeRecessedPanel(1.26 * S, entryH, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S),
        matTrim
    ));
    entryFrame.position.set(0, entryY, entryFrontZ);
    animGroup.add(entryFrame);

    const entryBack = makeMesh(
        'tent_entry_interior_fill',
        makeRoundedBox(1.02 * S, entryH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6),
        matInteriorDark,
        false
    );
    entryBack.position.set(0, entryY, entryFrontZ - 0.05 * S);
    animGroup.add(entryBack);

    const entryGlowStrip = makeMesh(
        'tent_entry_interior_glow',
        makeRoundedBox(0.84 * S, 0.14 * S, 0.05 * S, 0.015 * S, 1, 2.6),
        matGlow,
        false
    );
    entryGlowStrip.position.set(0, entryY + entryH * 0.34, entryFrontZ - 0.02 * S);
    animGroup.add(entryGlowStrip);

    // Rolled Canvas Flaps & Brass Tie-Back Straps
    const flapGeo = makeLatheProfile([
        [0, 0], [L.rRoll * 0.85, 0.02 * S], [L.rRoll, 0.16 * S],
        [L.rRoll * 0.94, entryH * 0.5], [L.rRoll * 1.02, entryH - 0.16 * S],
        [L.rRoll * 0.82, entryH - 0.02 * S], [0, entryH]
    ], 12);
    const strapGeo = makeRoundedBox(L.rRoll * 2.25, 0.07 * S, L.rRoll * 2.25, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * 0.68 * S;
        const flap = makeMesh(`tent_flap_roll_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matCanvas);
        flap.position.set(fx, wallBaseY + 0.02 * S, entryFrontZ + 0.08 * S);
        flap.rotation.z = sgn * 0.03;
        animGroup.add(flap);
        for (const [si, sy] of [[1, 0.42 * S], [2, 1.18 * S]]) {
            const strap = makeMesh(`tent_flap_strap_${sgn > 0 ? 'l' : 'r'}_${si}`, strapGeo, matBrass);
            strap.position.set(fx, wallBaseY + sy, entryFrontZ + 0.08 * S);
            animGroup.add(strap);
        }
    }
    flapGeo.dispose();
    strapGeo.dispose();

    // Front Entry Work Lamp
    const lampHood = makeMesh(
        'tent_entry_lamp_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.11 * S, 0.18 * S, 0.025 * S, 2, 2.5)),
        matSteel
    );
    lampHood.position.set(0, wallBaseY + entryH + 0.14 * S, entryFrontZ + 0.12 * S);
    const lampLens = makeMesh(
        'tent_entry_lamp_lens',
        makeRoundedBox(0.32 * S, 0.06 * S, 0.10 * S, 0.015 * S, 1, 2.6),
        matGlow,
        false
    );
    lampLens.position.set(0, wallBaseY + entryH + 0.08 * S, entryFrontZ + 0.12 * S);
    animGroup.add(lampHood, lampLens);

    // 5. Tactical Side & Rear Mesh Windows (4-View Detail)
    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.64 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.66 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winVisorGeo = makeRoundedBox(0.96 * S, 0.07 * S, 0.28 * S, 0.018 * S, 1, 2.5);
    const winY = wallBaseY + 1.18 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const windowDefs = [
        [1, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.25 * S, Math.PI * 0.5, -slopeX],
        [2, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0.25 * S, -Math.PI * 0.5, -slopeX],
        [3, -L.wallW * 0.22, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowDefs) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wv = makeMesh(`tent_win_visor_${wi}`, winVisorGeo, matRoof);
        wv.position.set(wx + Math.sin(ry) * 0.09 * S, winY + 0.34 * S, wz + Math.cos(ry) * 0.09 * S);
        wv.rotation.set(0, ry, 0);
        wv.rotateX(0.28);
        animGroup.add(wf, wg, wv);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winVisorGeo.dispose();

    // 6. Back-3/4 Polish: Rear Field HVAC Unit & Insulated Duct
    const hvacX = L.wallW * 0.24;
    const hvacZ = -(L.wallD * 0.5 + 0.42 * S);
    const hvacBox = markNamedPart(makeMesh(
        'tent_hvac_unit',
        makeRecessedPanel(0.76 * S, 0.68 * S, 0.52 * S, 0.08 * S, 0.10 * S, 0.02 * S, { upAxis: '-z' }),
        matSteel
    ));
    hvacBox.position.set(hvacX, L.plinthH + 0.32 * S, hvacZ);
    const hvacCap = makeMesh(
        'tent_hvac_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.09 * S, 0.58 * S, 0.02 * S, 1, 2.5)),
        matTrim
    );
    hvacCap.position.set(hvacX, L.plinthH + 0.68 * S, hvacZ);
    const ductPts = [
        [hvacX, L.plinthH + 0.56 * S, hvacZ + 0.18 * S],
        [hvacX, L.plinthH + 0.66 * S, hvacZ + 0.34 * S],
        [hvacX, L.plinthH + 0.58 * S, -(L.wallD * 0.46)]
    ];
    const hvacDuct = makeMesh(
        'tent_hvac_duct',
        makeTaperedTube(ductPts, [0.11 * S, 0.11 * S, 0.12 * S], 10, 10),
        matTrim
    );
    animGroup.add(hvacBox, hvacCap, hvacDuct);

    // 7. Grounded Guy-Lines & Stakes (Strictly Clamped Inside Plinth)
    const stakeGeo = makeLatheProfile([
        [0, 0], [L.rStake, 0.04 * S], [L.rStake * 1.15, 0.26 * S],
        [L.rStake * 1.5, 0.29 * S], [0, 0.32 * S]
    ], 8);
    const stakeMaxX = L.plinthW * 0.5 - 0.16 * S;
    const stakeMaxZ = L.plinthD * 0.5 - 0.16 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gx = sx * Math.min(L.roofW * 0.5 + 0.24 * S, stakeMaxX);
            const gz = sz * Math.min(L.roofD * 0.5 + 0.22 * S, stakeMaxZ);
            const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matSteel);
            stake.position.set(gx, L.plinthH - 0.04 * S, gz);
            stake.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(stake);
            makeStrutBetween(
                `tent_guyline_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.roofW * 0.48), roofBaseY + 0.04 * S, sz * (L.roofD * 0.47)],
                [gx, L.plinthH + 0.18 * S, gz],
                0.012 * S, matTrim, { parent: animGroup, embed: 0.015 * S }
            );
        }
    }
    stakeGeo.dispose();

    // 8. 512px Canvas Decals (Unit Chevron Plaque & Side Tactical Stencil)
    const headerSignMat = makeCanvasDecal('mat_tent_unit_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.62);
        ctx2d.lineTo(w * 0.26, h * 0.34);
        ctx2d.lineTo(w * 0.36, h * 0.62);
        ctx2d.lineTo(w * 0.31, h * 0.62);
        ctx2d.lineTo(w * 0.26, h * 0.47);
        ctx2d.lineTo(w * 0.21, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F5EFE2';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-04', w * 0.42, h * 0.52, w * 0.48);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

    const headerBoard = makeMesh(
        'tent_header_board',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.32 * S, 0.08 * S, 0.02 * S, 1, 2.5)),
        matTrim
    );
    headerBoard.position.set(0, wallBaseY + entryH + 0.32 * S, entryFrontZ + 0.04 * S);
    animGroup.add(headerBoard);
    mountSurfaceDecal('tent_unit_decal', headerBoard, headerSignMat, [1.02 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 9. Hero Asymmetry: Field Comms Mast, Skinned Pennant Flag, Sandbag Wall & Supply Case
    if (hasCommsAndGear) {
        const mastX = Math.min(L.wallW * 0.5 + 0.44 * S, L.plinthW * 0.5 - 0.34 * S);
        const mastZ = -L.wallD * 0.22;
        const mastH = L.wallH + L.pitchH + 0.85 * S;

        const radioBox = markNamedPart(makeMesh(
            'tent_radio_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.42 * S, 0.03 * S, 2, 2.5)),
            matSteel
        ));
        radioBox.position.set(mastX, L.plinthH + 0.19 * S, mastZ);
        animGroup.add(radioBox);

        const mastPole = markNamedPart(makeMesh(
            'tent_comms_mast',
            makeRoundedBox(0.09 * S, mastH, 0.09 * S, 0.02 * S, 1, 2.6),
            matSteel
        ));
        mastPole.position.set(mastX, L.plinthH + mastH * 0.5, mastZ);
        animGroup.add(mastPole);

        makeStrutBetween(
            'tent_mast_clamp',
            [L.wallW * 0.45, wallBaseY + L.wallH - 0.28 * S, mastZ],
            [mastX, wallBaseY + L.wallH - 0.28 * S, mastZ],
            0.028 * S, matTrim, { parent: animGroup, embed: 0.025 * S }
        );

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.35, 0.03 * S], [L.rDish, 0.16 * S],
            [L.rDish * 0.96, 0.19 * S], [L.rDish * 0.30, 0.07 * S], [0, 0.05 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('tent_comms_dish', dishGeo, matCanvas));
        dish.position.set(mastX + 0.08 * S, L.plinthH + mastH - 0.46 * S, mastZ + 0.08 * S);
        dish.rotation.set(0.95, 0.45, -0.35);
        animGroup.add(dish);

        const beacon = makeMesh(
            'tent_mast_beacon',
            makeSmoothBlob(L.rBeacon, { wSeg: 8, hSeg: 6, amp: 0.02 }),
            matBeacon,
            false
        );
        beacon.position.set(mastX, L.plinthH + mastH + L.rBeacon * 0.65, mastZ);
        animGroup.add(beacon);

        // Skinned Tactical Pennant Flag (mounted on mast)
        const flagW = 0.72 * S;
        const flagH = 0.40 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.018 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
            curveZ: 0.05 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0, -flagH * 0.5, 0);
        const flagRig = bindAutoSkinByAxis('tent_flag_banner', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(mastX + 0.04 * S, L.plinthH + mastH - 0.24 * S, mastZ);

        // Front-Left Sandbag Barricade & Ruggedized Supply Crate (Clamped inside plinth)
        const bagBaseX = -Math.min(L.wallW * 0.36, L.plinthW * 0.5 - 0.65 * S);
        const bagZ = Math.min(L.wallD * 0.5 + 0.44 * S, L.plinthD * 0.5 - 0.30 * S);
        const bagGeo = makeRoundedBox(0.46 * S, 0.17 * S, 0.26 * S, 0.065 * S, 2, 2.3);
        const bagOffsets = [
            [-0.46 * S, 0.08 * S, 0], [0, 0.08 * S, 0.02 * S], [0.46 * S, 0.08 * S, 0],
            [-0.23 * S,0.01 * S], [0.23 * S, 0.23 * S, -0.01 * S]
        ];
        for (const [bi, [dx, dy, dz]] of bagOffsets.entries()) {
            const bag = makeMesh(`tent_sandbag_${bi + 1}`, bagGeo, matBag);
            bag.position.set(bagBaseX + dx, L.plinthH + dy - 0.015 * S, bagZ + dz);
            bag.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        const crateX = Math.min(L.wallW * 0.36, L.plinthW * 0.5 - 0.44 * S);
        const crateZ = Math.min(L.wallD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.34 * S);
        const supplyCrate = markNamedPart(makeMesh(
            'tent_supply_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.40 * S, 0.44 * S, 0.035 * S, 2, 2.5)),
            matTrim
        ));
        supplyCrate.position.set(crateX, L.plinthH + 0.19 * S, crateZ);
        supplyCrate.rotation.y = -0.18;
        const crateLatch = makeMesh(
            'tent_crate_latch',
            makeRoundedBox(0.14 * S, 0.08 * S, 0.06 * S, 0.012 * S, 1, 2.5),
            matBrass
        );
        crateLatch.position.set(crateX - Math.sin(-0.18) * 0.22 * S, L.plinthH + 0.28 * S, crateZ + Math.cos(-0.18) * 0.22 * S);
        crateLatch.rotation.y = -0.18;
        animGroup.add(supplyCrate, crateLatch);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.wallD * 0.5 + 0.34 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, ridgeTopY + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.wallW * 0.32, wallBaseY + 1.15 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'tool']
    });

    addAutoCollider([plinth, floorDeck, canvasWalls, mudSkirt], {
        name: 'col_tent_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([roofMesh, ridgeCap, ...roofGroup], {
        name: 'col_tent_roof', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}