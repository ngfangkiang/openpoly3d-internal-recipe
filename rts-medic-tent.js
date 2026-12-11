// Asset: rts_medic_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Field Medic Tent — vinyl_chibi tactical diorama with flared canvas roof, recessed triage entry, roof medical emblems, sandbag berm & side generator/beacon mast.

export const meta = {
    id: 'rts_medic_tent',
    name: 'RTS Field Medic Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'medic', 'tent', 'hospital', 'military', 'base', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_field', options: ['olive_field', 'desert_sand', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasGeneratorAndMast: { type: 'boolean', group: 'structure', default: true },
        hasSandbagBerm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Field Triage', values: { colorway: 'olive_field', accentColor: '', tentWidth: 4.6, hasGeneratorAndMast: true, hasSandbagBerm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Aid Outpost', values: { colorway: 'olive_field', accentColor: '', tentWidth: 4.0, hasGeneratorAndMast: false, hasSandbagBerm: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Command Hospital', values: { colorway: 'desert_sand', accentColor: '', tentWidth: 5.2, hasGeneratorAndMast: true, hasSandbagBerm: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Beacon', values: { colorway: 'arctic_rescue', accentColor: '#36E59A', tentWidth: 4.6, hasGeneratorAndMast: true, hasSandbagBerm: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fortified Desert Tent', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', tentWidth: 5.0, hasGeneratorAndMast: false, hasSandbagBerm: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_barracks_bunker', 'rts_radar_tower', 'rts_supply_depot', 'rts_field_ambulance'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_field', 'desert_sand', 'arctic_rescue'], 'olive_field');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 4.0, 5.2, 4.6);
    const hasGeneratorAndMast = options.hasGeneratorAndMast !== undefined ? Boolean(options.hasGeneratorAndMast) : true;
    const hasSandbagBerm = options.hasSandbagBerm !== undefined ? Boolean(options.hasSandbagBerm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasGeneratorAndMast, hasSandbagBerm, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_field: {
            canvas: '#5A6D4A', roof: '#4A5C3C', trim: '#E8E3D5', sandbag: '#BFA982',
            earth: '#6D6254', timber: '#8A623C', genBody: '#4B5548', crossRed: '#C93B4B', glow: '#36E59A'
        },
        desert_sand: {
            canvas: '#C8B08A', roof: '#B59B72', trim: '#F4EDE0', sandbag: '#D7C29E',
            earth: '#9E8564', timber: '#7E5A38', genBody: '#8C7A5B', crossRed: '#C93B4B', glow: '#FF9E2C'
        },
        arctic_rescue: {
            canvas: '#DCE5EE', roof: '#C4D3E2', trim: '#FFF6E5', sandbag: '#9BA9B8',
            earth: '#7B8A99', timber: '#6E5542', genBody: '#D65A38', crossRed: '#D42E42', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_field;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = tentWidth * S;
    const wallH = 1.92 * S;
    const wallD = 3.25 * S;
    const plinthPadX = hasGeneratorAndMast ? 2.15 * S : 1.35 * S;
    const plinthPadZ = 1.65 * S;

    const L = strictLayout({
        S,
        plinthW: wallW + plinthPadX,
        plinthH: 0.22 * S,
        plinthD: wallD + plinthPadZ,
        deckW: wallW + 0.56 * S,
        deckH: 0.08 * S,
        deckD: wallD + 0.62 * S,
        tentOffsetX: hasGeneratorAndMast ? -0.34 * S : 0,
        wallW,
        wallH,
        wallD,
        roofW: wallW + 0.68 * S,
        roofD: wallD + 0.84 * S,
        pitchH: 1.48 * S,
        roofThick: 0.14 * S,
        roofSag: clamp(roleProfile.roofSag || 0.08, 0.06, 0.12, 0.08) * S,
        rPole: 0.055 * S,
        rRoll: 0.115 * S,
        rMast: 0.048 * S,
        rBeacon: 0.13 * S,
        rCable: 0.036 * S
    });

    const matEarth = makeMat('mat_medic_earth', 'stone_mineral', { color: pal.earth, roughness: 0.92, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_medic_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matCanvas = makeMat('mat_medic_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_medic_roof', 'primary_surface', { color: pal.roof, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_medic_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06 });
    const matSandbag = makeMat('mat_medic_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.89, metalness: 0.02, microKind: 'woven_basket' });
    const matGenBody = makeMat('mat_medic_gen_body', 'secondary_trim', { color: pal.genBody, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines' });
    const matRedAccent = makeMat('mat_medic_red_accent', 'secondary_trim', { color: pal.crossRed, roughness: 0.38, metalness: 0.08 });
    const matSteel = makeMat('mat_medic_steel', 'metal_hardware', { color: '#4B545E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_medic_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matDarkRubber = makeMat('mat_medic_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.72, metalness: 0.06, microKind: 'rubber' });
    const matGlass = makeMat('mat_medic_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_medic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_field;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_medic_earth) matByName.mat_medic_earth.color.set(p.earth);
        if (matByName.mat_medic_timber) matByName.mat_medic_timber.color.set(p.timber);
        if (matByName.mat_medic_canvas) matByName.mat_medic_canvas.color.set(p.canvas);
        if (matByName.mat_medic_roof) matByName.mat_medic_roof.color.set(p.roof);
        if (matByName.mat_medic_trim) matByName.mat_medic_trim.color.set(p.trim);
        if (matByName.mat_medic_sandbag) matByName.mat_medic_sandbag.color.set(p.sandbag);
        if (matByName.mat_medic_gen_body) matByName.mat_medic_gen_body.color.set(p.genBody);
        if (matByName.mat_medic_red_accent) matByName.mat_medic_red_accent.color.set(p.crossRed);
        if (matByName.mat_medic_glow) {
            matByName.mat_medic_glow.color.set(g);
            setDayEmissive(matByName.mat_medic_glow, g, 0.28);
            setNightEmissive(matByName.mat_medic_glow, g, 1.55);
        }
    });

    // 1. Grounded Plinth & Timber Duckboard Platform
    const plinth = markNamedPart(makeMesh('tent_plinth_earth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH + L.deckH * 0.5 - 0.015 * S;
    const deck = markNamedPart(makeMesh('tent_duckboard_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5), matTimber));
    deck.position.set(L.tentOffsetX, deckY, 0);
    animGroup.add(deck);

    const deckTopY = L.plinthH + L.deckH - 0.015 * S;
    const wallBaseY = deckTopY - 0.02 * S;
    const tx = L.tentOffsetX;

    // 2. Primary Tent Canvas Walls & Skirting
    const wallMesh = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.09 * S, 2, 2.4, 0.92), matCanvas));
    wallMesh.position.set(tx, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const skirtMesh = makeMesh('tent_canvas_skirt', makeRoundedBox(L.wallW + 0.12 * S, 0.34 * S, L.wallD + 0.12 * S, 0.06 * S, 2, 2.45), matRoof);
    skirtMesh.position.set(tx, wallBaseY + 0.17 * S, 0);
    animGroup.add(skirtMesh);

    // Corner External Steel Frame Poles
    const poleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPole * 1.45, 0], [L.rPole * 1.45, 0.10 * S],
        [L.rPole, 0.12 * S], [L.rPole, L.wallH + 0.04 * S],
        [L.rPole * 1.25, L.wallH + 0.06 * S], [0, L.wallH + 0.06 * S]
    ], 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, poleGeo, matSteel);
            pole.position.set(tx + sx * (L.wallW * 0.49), wallBaseY, sz * (L.wallD * 0.49));
            animGroup.add(pole);
        }
    }
    poleGeo.dispose();

    // 3. Flared Pitched Canvas Roof + Sealed Gables + Ridge Pole & Ventilator
    const roofBaseY = wallBaseY + L.wallH - 0.07 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(tx, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgePole = makeMesh('tent_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.5)), matSteel);
    ridgePole.position.set(tx, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgePole);

    const capGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.10 * S, 0.12 * S], [0.06 * S, 0.17 * S], [0, 0.17 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`tent_ridge_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(tx + sx * (L.roofW * 0.5 + 0.10 * S), roofBaseY + L.pitchH + 0.06 * S, 0);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(cap);
    }
    capGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(tx + sx * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Roof Ridge Ventilator Cupola
    const ventBase = markNamedPart(makeMesh('tent_roof_vent_base', makeRoundedBox(0.92 * S, 0.30 * S, 0.52 * S, 0.04 * S, 2, 2.5), matSteel));
    ventBase.position.set(tx - 0.55 * S, roofBaseY + L.pitchH + 0.14 * S, 0);
    const ventCap = makeMesh('tent_roof_vent_cap', makeRoundedBox(1.12 * S, 0.12 * S, 0.70 * S, 0.03 * S, 2, 2.4), matTrim);
    ventCap.position.set(tx - 0.55 * S, roofBaseY + L.pitchH + 0.31 * S, 0);
    animGroup.add(ventBase, ventCap);

    // 4. Roof Slope Medical Cross Emblem Plates (Front +Z and Back -Z Slopes for RTS Top-Down Readability)
    const crossDecalMat = makeCanvasDecal('mat_medic_cross_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF8EE';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = Math.round(w * 0.04);
        ctx2d.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        ctx2d.fillStyle = pal.crossRed;
        const barW = w * 0.24;
        const barL = w * 0.64;
        ctx2d.fillRect((w - barW) * 0.5, (h - barL) * 0.5, barW, barL);
        ctx2d.fillRect((w - barL) * 0.5, (h - barW) * 0.5, barL, barW);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.04, transparent: false });

    const roofMidZ = L.roofD * 0.24;
    const roofSlopeY1 = evalFlaredRoofY(0, roofMidZ - 0.35 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    const roofSlopeY2 = evalFlaredRoofY(0, roofMidZ + 0.35 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
    const roofSlopeAng = Math.atan2(roofSlopeY1 - roofSlopeY2, 0.70 * S);
    const roofPlateY = roofBaseY + evalFlaredRoofY(0, roofMidZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;

    const plateGeo = makeRoundedBox(1.24 * S, 0.06 * S, 1.24 * S, 0.025 * S, 2, 2.5);
    for (const sz of [1, -1]) {
        const plate = markNamedPart(makeMesh(`tent_roof_emblem_${sz > 0 ? 'f' : 'b'}`, plateGeo, matTrim));
        plate.position.set(tx + 0.42 * S, roofPlateY, sz * roofMidZ);
        plate.rotation.x = sz * roofSlopeAng;
        animGroup.add(plate);
        mountSurfaceDecal(`tent_roof_cross_${sz > 0 ? 'f' : 'b'}`, plate, crossDecalMat, [1.06 * S, 1.06 * S], {
            face: '+y', surfaceOffset: 0.008 * S, parent: plate
        });
    }
    plateGeo.dispose();

    // 5. Guy Ropes & Ground Stakes (Strictly Clamped Inside Plinth Bounds)
    const stakeGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.055 * S, 0.22 * S], [0.08 * S, 0.25 * S], [0, 0.26 * S]
    ], 8);
    const maxStakeX = L.plinthW * 0.5 - 0.18 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.18 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const eaveX = tx + sx * (L.roofW * 0.46);
            const eaveZ = sz * (L.roofD * 0.46);
            const eaveY = roofBaseY + 0.04 * S;
            const stX = Math.max(-maxStakeX, Math.min(maxStakeX, tx + sx * (L.wallW * 0.5 + 0.46 * S)));
            const stZ = Math.max(-maxStakeZ, Math.min(maxStakeZ, sz * (L.wallD * 0.5 + 0.52 * S)));
            const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matSteel);
            stake.position.set(stX, L.plinthH - 0.03 * S, stZ);
            stake.rotation.z = -sx * 0.22;
            stake.rotation.x = sz * 0.22;
            animGroup.add(stake);
            makeStrutBetween(
                `tent_guyrope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [eaveX, eaveY, eaveZ],
                [stX, L.plinthH + 0.14 * S, stZ],
                0.014 * S,
                matDarkRubber,
                { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }
    stakeGeo.dispose();

    // 6. Front Recessed Triage Vestibule, Rolled Canvas Flaps, Awning & Header Sign
    const entryX = tx - 0.25 * S;
    const entryFrame = markNamedPart(makeMesh('tent_front_entry', makeRecessedPanel(1.36 * S, 1.68 * S, 0.28 * S, 0.11 * S, 0.20 * S, 0.022 * S), matSteel));
    entryFrame.position.set(entryX, wallBaseY + 0.84 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(entryFrame);

    const entryInnerBack = makeMesh('tent_entry_backing', makeRoundedBox(1.12 * S, 1.44 * S, 0.04 * S, 0.01 * S, 1, 2.6), matDarkRubber);
    entryInnerBack.position.set(entryX, wallBaseY + 0.84 * S, L.wallD * 0.5 - 0.01 * S);
    animGroup.add(entryInnerBack);

    const entryLantern = makeMesh('tent_entry_lantern', makeRoundedBox(0.68 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    entryLantern.position.set(entryX, wallBaseY + 1.50 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(entryLantern);

    // Rolled Canvas Flaps flanking the entrance
    const rollGeo = makeLatheProfile([
        [0, 0], [L.rRoll, 0], [L.rRoll * 1.06, 0.45 * S], [L.rRoll * 0.96, 1.05 * S],
        [L.rRoll * 1.04, 1.52 * S], [0, 1.58 * S]
    ], 12);
    const tieGeo = makeRoundedBox(L.rRoll * 2.15, 0.06 * S, L.rRoll * 2.15, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fx = entryX + sx * 0.68 * S;
        const fz = L.wallD * 0.5 + 0.15 * S;
        const flap = makeMesh(`tent_flap_roll_${sx > 0 ? 'l' : 'r'}`, rollGeo, matCanvas);
        flap.position.set(fx, wallBaseY + 0.04 * S, fz);
        animGroup.add(flap);
        for (const ty of [0.46 * S, 1.14 * S]) {
            const tie = makeMesh(`tent_flap_tie_${sx > 0 ? 'l' : 'r'}_${ty > 0.8 * S ? 't' : 'b'}`, tieGeo, matTimber);
            tie.position.set(fx, wallBaseY + ty, fz);
            animGroup.add(tie);
        }
    }
    rollGeo.dispose();
    tieGeo.dispose();

    // Pitched Entry Canopy Awning + Struts
    const awning = makeMesh('tent_entry_awning', makeRoundedBox(1.76 * S, 0.10 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof);
    awning.position.set(entryX, wallBaseY + 1.76 * S, L.wallD * 0.5 + 0.36 * S);
    awning.rotation.x = 0.24;
    animGroup.add(awning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `awning_strut_${sx > 0 ? 'l' : 'r'}`,
            [entryX + sx * 0.76 * S, wallBaseY + 1.32 * S, L.wallD * 0.5 + 0.02 * S],
            [entryX + sx * 0.76 * S, wallBaseY + 1.66 * S, L.wallD * 0.5 + 0.64 * S],
            0.032 * S,
            matSteel,
            { parent: animGroup, embed: 0.025 * S }
        );
    }

    // Header Triage Plaque Decal above Awning
    const headerSign = markNamedPart(makeMesh('tent_header_sign', makeRoundedBox(1.28 * S, 0.34 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTrim));
    headerSign.position.set(entryX, wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(headerSign);

    const headerDecalMat = makeCanvasDecal('mat_medic_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF8EE';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.crossRed;
        ctx2d.fillRect(w * 0.05, h * 0.22, h * 0.56, h * 0.18);
        ctx2d.fillRect(w * 0.05 + h * 0.19, h * 0.04, h * 0.18, h * 0.56);
        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = `bold ${Math.round(h * 0.46)}px sans-serif`;
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MED-BAY 01', w * 0.26, h * 0.52, w * 0.68);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.06, transparent: false });
    mountSurfaceDecal('tent_header_text', headerSign, headerDecalMat, [1.18 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: headerSign
    });

    // 7. Field Windows (Front-Right, Back-Left, Back-Right, Left Side) + Storm Hoods
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winHoodGeo = makeRoundedBox(0.84 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.4);
    const winY = wallBaseY + 1.18 * S;
    const taperAtWin = 1 - 0.08 * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * 0.08, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * 0.08, L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, tx + L.wallW * 0.27, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, tx - L.wallW * 0.26, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, tx + L.wallW * 0.26, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, tx - (L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matSteel);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.018 * S, winY, wz + Math.cos(ry) * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wh = makeMesh(`tent_win_hood_${wi}`, winHoodGeo, matRoof);
        wh.position.set(wx + Math.sin(ry) * 0.09 * S, winY + 0.36 * S, wz + Math.cos(ry) * 0.09 * S);
        wh.rotation.set(0, ry, 0);
        wh.rotateX(0.28);
        animGroup.add(wf, wg, wh);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winHoodGeo.dispose();

    // 8. Rear (-Z) HVAC Vent Unit & Emergency Supply Locker (Back-3/4 Detail)
    const rearVent = markNamedPart(makeMesh('tent_rear_hvac', makeRecessedPanel(0.86 * S, 0.72 * S, 0.36 * S, 0.08 * S, 0.14 * S, 0.02 * S, { face: '-z' }), matSteel));
    rearVent.position.set(tx, wallBaseY + 0.42 * S, -(L.wallD * 0.5 + 0.14 * S));
    animGroup.add(rearVent);

    const rearLocker = makeMesh('tent_rear_locker', makeRoundedBox(0.76 * S, 0.94 * S, 0.40 * S, 0.03 * S, 2, 2.5), matTrim);
    rearLocker.position.set(tx - L.wallW * 0.32, wallBaseY + 0.47 * S, -(L.wallD * 0.5 + 0.16 * S));
    animGroup.add(rearLocker);

    // 9. Hero Asymmetric Side Field Generator + Telescopic Medical Beacon Mast
    let genMeshRef = null;
    if (hasGeneratorAndMast) {
        const genX = Math.min(L.plinthW * 0.5 - 0.56 * S, tx + L.wallW * 0.5 + 0.62 * S);
        const genZ = -0.18 * S;

        const genSkid = makeMesh('tent_gen_skid', makeRoundedBox(0.88 * S, 0.10 * S, 1.18 * S, 0.03 * S, 2, 2.5), matDarkRubber);
        genSkid.position.set(genX, L.plinthH + 0.04 * S, genZ);
        animGroup.add(genSkid);

        const genBody = markNamedPart(makeMesh('tent_field_generator', makeRoundedBox(0.74 * S, 0.66 * S, 0.98 * S, 0.05 * S, 2, 2.45), matGenBody));
        genBody.position.set(genX, L.plinthH + 0.40 * S, genZ);
        animGroup.add(genBody);
        genMeshRef = genBody;

        // Generator Round Analog Gauge Decal
        const gaugeDecalMat = makeCanvasDecal('mat_gen_gauge_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E242B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#36E59A';
            ctx2d.lineWidth = w * 0.06;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = w * 0.05;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.72, h * 0.32);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10 });
        mountSurfaceDecal('tent_gen_gauge', genBody, gaugeDecalMat, [0.28 * S, 0.28 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.08 * S], surfaceOffset: 0.008 * S, parent: genBody
        });

        // Exhaust Muffler Stack + Red Fuel Jerrycan
        const exhaust = makeMesh('tent_gen_exhaust', makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.42 * S], [0.08 * S, 0.46 * S], [0, 0.46 * S]
        ], 10), matSteel);
        exhaust.position.set(genX + 0.22 * S, L.plinthH + 0.70 * S, genZ - 0.26 * S);
        animGroup.add(exhaust);

        const jerrycan = makeMesh('tent_fuel_jerrycan', makeRoundedBox(0.24 * S, 0.44 * S, 0.34 * S, 0.035 * S, 2, 2.4), matRedAccent);
        jerrycan.position.set(genX + 0.08 * S, L.plinthH + 0.22 * S, genZ + 0.78 * S);
        jerrycan.rotation.y = 0.26;
        animGroup.add(jerrycan);

        // Armored Power Conduit Cable into Tent Wall
        const cableGeo = makeTaperedTube([
            [genX - 0.34 * S, L.plinthH + 0.26 * S, genZ],
            [genX - 0.48 * S, L.plinthH + 0.10 * S, genZ],
            [tx + L.wallW * 0.5 - 0.04 * S, wallBaseY + 0.16 * S, genZ]
        ], L.rCable, 12, 8);
        const cable = makeMesh('tent_power_conduit', cableGeo, matDarkRubber);
        animGroup.add(cable);

        // Tall Telescopic Medical Beacon & Comms Mast
        const mastX = genX - 0.04 * S;
        const mastZ = genZ - 0.88 * S;
        const mastH = L.wallH + L.pitchH + 0.85 * S;
        const mastBase = makeMesh('tent_mast_base', makeRoundedBox(0.38 * S, 0.22 * S, 0.38 * S, 0.04 * S, 2, 2.5), matSteel);
        mastBase.position.set(mastX, L.plinthH + 0.10 * S, mastZ);
        const mastPole = markNamedPart(makeMesh('tent_beacon_mast', makeLatheProfile([
            [0, 0], [L.rMast * 1.45, 0], [L.rMast * 1.45, mastH * 0.45],
            [L.rMast, mastH * 0.47], [L.rMast, mastH], [0, mastH]
        ], 10), matSteel));
        mastPole.position.set(mastX, L.plinthH + 0.18 * S, mastZ);
        animGroup.add(mastBase, mastPole);

        const crossArm = makeMesh('tent_mast_crossarm', makeRoundedBox(0.66 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matSteel);
        crossArm.position.set(mastX, L.plinthH + mastH - 0.42 * S, mastZ);
        animGroup.add(crossArm);

        const beaconCollar = makeMesh('tent_beacon_collar', makeLatheProfile([
            [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.10 * S], [0, 0.10 * S]
        ], 12), matBrass);
        beaconCollar.position.set(mastX, L.plinthH + mastH + 0.14 * S, mastZ);
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeLatheProfile([
            [0, 0], [L.rBeacon * 0.65, 0], [L.rBeacon * 0.65, 0.20 * S], [0, 0.24 * S]
        ], 12), matGlow, false));
        beaconCore.position.set(mastX, L.plinthH + mastH + 0.22 * S, mastZ);
        const beaconGlass = makeMesh('beacon_glass_dome', makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.22 * S], [L.rBeacon * 0.72, 0.30 * S], [0, 0.32 * S]
        ], 14), matGlass, false);
        beaconGlass.position.set(mastX, L.plinthH + mastH + 0.22 * S, mastZ);
        animGroup.add(beaconCollar, beaconCore, beaconGlass);
    }

    // 10. Protective Sandbag Berm, Medical Crates & Field Stretcher (Clamped Inside Plinth)
    if (hasSandbagBerm) {
        const bagGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.28 * S, 0.08 * S, 2, 2.25);
        const bermSpots = [
            // Front-Right defensive arc
            [tx + L.wallW * 0.34, L.wallD * 0.5 + 0.48 * S, 0.08],
            [tx + L.wallW * 0.34 + 0.52 * S, L.wallD * 0.5 + 0.42 * S, -0.22],
            [tx + L.wallW * 0.34 + 0.26 * S, L.wallD * 0.5 + 0.46 * S, -0.05],
            // Front-Left corner arc
            [tx - L.wallW * 0.36, L.wallD * 0.5 + 0.48 * S, -0.10],
            [tx - L.wallW * 0.36 - 0.48 * S, L.wallD * 0.5 + 0.38 * S, 0.28],
            [tx - L.wallW * 0.36 - 0.22 * S, L.wallD * 0.5 + 0.44 * S, 0.06]
        ];
        const clampBagX = L.plinthW * 0.5 - 0.34 * S;
        const clampBagZ = L.plinthD * 0.5 - 0.22 * S;
        bermSpots.forEach(([bx, bz, rotY], idx) => {
            const isTop = idx === 2 || idx === 5;
            const bag = makeMesh(`tent_sandbag_${idx + 1}`, bagGeo, matSandbag);
            bag.position.set(
                Math.max(-clampBagX, Math.min(clampBagX, bx)),
                L.plinthH + (isTop ? 0.29 * S : 0.10 * S),
                Math.max(-clampBagZ, Math.min(clampBagZ, bz))
            );
            bag.rotation.set((rand() - 0.5) * 0.06, rotY, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        });
        bagGeo.dispose();

        // Medical Supply Crates on Front-Right Deck Edge
        const crateX = Math.min(L.plinthW * 0.5 - 0.45 * S, tx + L.wallW * 0.38);
        const crateZ = L.wallD * 0.5 + 0.18 * S;
        const crate1 = markNamedPart(makeMesh('med_supply_crate_1', makeRoundedBox(0.56 * S, 0.36 * S, 0.42 * S, 0.03 * S, 2, 2.5), matTrim));
        crate1.position.set(crateX, deckTopY + 0.17 * S, crateZ);
        crate1.rotation.y = -0.18;
        animGroup.add(crate1);
        mountSurfaceDecal('med_crate_cross_1', crate1, crossDecalMat, [0.24 * S, 0.24 * S], {
            face: '+y', surfaceOffset: 0.006 * S, parent: crate1
        });

        const crate2 = makeMesh('med_supply_crate_2', makeRoundedBox(0.42 * S, 0.28 * S, 0.34 * S, 0.025 * S, 2, 2.5), matRedAccent);
        crate2.position.set(crateX + 0.04 * S, deckTopY + 0.48 * S, crateZ - 0.02 * S);
        crate2.rotation.y = 0.22;
        animGroup.add(crate2);

        // Folded Canvas Field Stretcher resting along Left Deck Edge
        const strX = Math.max(-(L.plinthW * 0.5 - 0.28 * S), tx - L.wallW * 0.5 - 0.26 * S);
        const strCanvas = markNamedPart(makeMesh('field_stretcher_canvas', makeRoundedBox(0.44 * S, 0.07 * S, 1.48 * S, 0.02 * S, 2, 2.4), matTrim));
        strCanvas.position.set(strX, L.plinthH + 0.09 * S, 0.12 * S);
        animGroup.add(strCanvas);
        const strPoleGeo = makeRoundedBox(0.045 * S, 0.045 * S, 1.88 * S, 0.015 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const sp = makeMesh(`stretcher_pole_${sx > 0 ? 'l' : 'r'}`, strPoleGeo, matTimber);
            sp.position.set(strX + sx * 0.23 * S, L.plinthH + 0.09 * S, 0.12 * S);
            animGroup.add(sp);
        }
        strPoleGeo.dispose();
    }

    // 11. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [entryX, deckTopY, L.wallD * 0.5 + 0.38 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [tx, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [tx - 0.55 * S, roofBaseY + L.pitchH + 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_medic_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_medic_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (genMeshRef) {
        addAutoCollider(genMeshRef, { name: 'col_medic_generator', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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