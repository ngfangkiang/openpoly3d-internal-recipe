// Asset: farm_barn_building | Pack: farm | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi farm barn diorama with gambrel/gabled roof, hayloft dormer, and asymmetric grain silo.
// Pure zero-dependency recipe compiled by scripts/pack.mjs.

export const meta = {
    id: 'farm_barn_building',
    name: 'Farm Barn Building',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barn', 'farm', 'rural', 'silo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'sage_meadow', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.35 },
        hasGrainSilo: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'gambrel', options: ['gambrel', 'gabled'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Barn', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 4.6, hasGrainSilo: true, roofStyle: 'gambrel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Timber Shed', values: { colorway: 'weathered_oak', accentColor: '', footprintWidth: 4.0, hasGrainSilo: false, roofStyle: 'gabled', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Homestead Barn', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 5.4, hasGrainSilo: true, roofStyle: 'gambrel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Harvest', values: { colorway: 'sage_meadow', accentColor: '#FF9E2C', footprintWidth: 4.6, hasGrainSilo: true, roofStyle: 'gabled', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Meadow Barn', values: { colorway: 'sage_meadow', accentColor: '#FFBE42', footprintWidth: 5.05, hasGrainSilo: false, roofStyle: 'gambrel', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_wooden_windmill', 'farm_crop_plot_tile', 'farm_tractor_vehicle', 'farm_wooden_fence_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'sage_meadow', 'weathered_oak'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.4, 4.6);
    const hasGrainSilo = options.hasGrainSilo !== undefined ? Boolean(options.hasGrainSilo) : true;
    const roofStyle = pick(options.roofStyle, ['gambrel', 'gabled'], 'gambrel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasGrainSilo, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red: { siding: '#B83834', trim: '#F4ECE0', roof: '#3B434E', timber: '#6B4425', stone: '#7A808A', silo: '#B8C1CA', glow: '#FF9E2C' },
        sage_meadow: { siding: '#4D7C5A', trim: '#F6F0E4', roof: '#463C35', timber: '#6E4A2A', stone: '#7C8288', silo: '#C0C5BE', glow: '#FFBE42' },
        weathered_oak: { siding: '#8D6342', trim: '#EFE4D2', roof: '#3A464D', timber: '#57361E', stone: '#737982', silo: '#AEB4BA', glow: '#FFA438' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSilo = 0.72 * S;
    const wallW = footprintWidth * S;
    const wallD = 3.55 * S;
    const barnX = hasGrainSilo ? -(rSilo + 0.04 * S) : 0;
    const siloX = barnX + wallW * 0.5 + rSilo + 0.08 * S;
    const siloZ = -0.32 * S;

    const L = strictLayout({
        S,
        rSilo,
        barnX,
        siloX,
        siloZ,
        plinthW: wallW + (hasGrainSilo ? (rSilo * 2 + 1.04 * S) : 1.16 * S),
        plinthH: 0.24 * S,
        plinthD: wallD + 1.32 * S,
        wallW,
        wallH: 2.48 * S,
        wallD,
        wallTaper: clamp(roleProfile.wallTaper, 0.92, 0.96, 0.94),
        roofW: wallW + 0.78 * S,
        roofD: wallD + 0.86 * S,
        pitchH: (roofStyle === 'gambrel' ? 2.15 : 1.88) * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        siloH: 4.35 * S,
        doorW: 1.56 * S,
        doorH: 1.74 * S
    });

    const matSiding = makeMat('mat_barn_siding', 'primary_surface', { color: pal.siding, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_barn_trim', 'secondary_trim', { color: pal.trim, roughness: 0.66, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_barn_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles' });
    const matTimber = makeMat('mat_barn_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02 });
    const matStone = makeMat('mat_barn_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matSilo = makeMat('mat_barn_silo', 'stone_mineral', { color: pal.silo, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines' });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', { color: '#363C45', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_barn_brass', 'metal_hardware', { color: '#D6A449', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matHay = makeMat('mat_barn_hay', 'cloth_accent', { color: '#DFA848', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matTurf = makeMat('mat_barn_turf', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matWater = makeMat('mat_barn_water', 'glass_clear', { color: '#4CA8D8', roughness: 0.12, metalness: 0.12 });
    const matGlow = makeMat('mat_barn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_siding) matByName.mat_barn_siding.color.set(p.siding);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_roof) matByName.mat_barn_roof.color.set(p.roof);
        if (matByName.mat_barn_timber) matByName.mat_barn_timber.color.set(p.timber);
        if (matByName.mat_barn_stone) matByName.mat_barn_stone.color.set(p.stone);
        if (matByName.mat_barn_silo) matByName.mat_barn_silo.color.set(p.silo);
        if (matByName.mat_barn_glow) {
            matByName.mat_barn_glow.color.set(g);
            setDayEmissive(matByName.mat_barn_glow, g, 0.18);
            setNightEmissive(matByName.mat_barn_glow, g, 1.45);
        }
    });

    // 1. Grounded miniature stone plinth & stepped turf pad
    const plinth = markNamedPart(makeMesh('barn_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfH = 0.05 * S;
    const turfPad = makeMesh('barn_turf_pad', makeRoundedBox(L.plinthW - 0.18 * S, turfH, L.plinthD - 0.18 * S, 0.04 * S, 2, 2.4), matTurf);
    turfPad.position.set(0, L.plinthH + turfH * 0.5 - 0.01 * S, 0);
    animGroup.add(turfPad);

    const groundY = L.plinthH + turfH - 0.015 * S;

    // 2. Main barn walls, stone dado, corner trim posts & belt rails
    const dadoH = 0.46 * S;
    const dado = makeMesh('barn_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    dado.position.set(L.barnX, groundY + dadoH * 0.5, 0);
    animGroup.add(dado);

    const wallMesh = markNamedPart(makeMesh('barn_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matSiding));
    wallMesh.position.set(L.barnX, groundY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`barn_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTrim);
            post.position.set(L.barnX + sx * (L.wallW * 0.485), groundY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const beltY = groundY + L.wallH - 0.12 * S;
    const beltTaper = 1 - (1 - L.wallTaper) * ((beltY - groundY) / L.wallH);
    const beltFrontBack = makeRoundedBox(L.wallW * beltTaper + 0.10 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`barn_eave_trim_${sz > 0 ? 'f' : 'b'}`, beltFrontBack, matTrim);
        b.position.set(L.barnX, beltY, sz * (L.wallD * 0.5 * beltTaper + 0.02 * S));
        animGroup.add(b);
    }
    beltFrontBack.dispose();

    // 3. Roof assembly (gambrel or gabled, ridgeAxis: 'x') + matching gables + cupola/vents
    const roofBaseY = groundY + L.wallH - 0.06 * S;
    let roofPeakY = roofBaseY + L.pitchH;
    const roofGroupMeshes = [plinth, wallMesh];

    if (roofStyle === 'gambrel') {
        const lowerPitchH = L.pitchH * 0.56;
        const upperPitchH = L.pitchH * 0.52;
        const upperBaseY = roofBaseY + lowerPitchH * 0.86;
        const upperRoofD = L.roofD * 0.64;
        roofPeakY = upperBaseY + upperPitchH;

        const lowerRoof = markNamedPart(makeMesh('barn_roof_lower', makeFlaredRoof(L.roofW, lowerPitchH, L.roofD, L.roofThick, L.roofSag * 0.45, { ridgeAxis: 'x' }), matRoof));
        lowerRoof.position.set(L.barnX, roofBaseY, 0);
        const upperRoof = markNamedPart(makeMesh('barn_roof_upper', makeFlaredRoof(L.roofW + 0.06 * S, upperPitchH, upperRoofD, L.roofThick * 0.94, L.roofSag * 0.65, { ridgeAxis: 'x' }), matRoof));
        upperRoof.position.set(L.barnX, upperBaseY, 0);
        animGroup.add(lowerRoof, upperRoof);
        roofGroupMeshes.push(lowerRoof, upperRoof);

        const gHalfD = L.wallD * 0.465;
        const breakZ = upperRoofD * 0.48;
        const breakY = (upperBaseY - roofBaseY) + evalFlaredRoofY(L.wallW * 0.46, breakZ, L.roofW + 0.06 * S, upperPitchH, upperRoofD, L.roofSag * 0.65, 'x') + 0.03 * S;
        const peakRelY = (upperBaseY - roofBaseY) + upperPitchH + 0.02 * S;
        const gambrelPts = [
            [-gHalfD, -0.02 * S],
            [-breakZ, breakY],
            [0, peakRelY],
            [breakZ, breakY],
            [gHalfD, -0.02 * S]
        ];
        const gableGeo = makeBeveledExtrude(gambrelPts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`barn_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSiding);
            g.position.set(L.barnX + sgn * (L.wallW * 0.445), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Classic rooftop cupola + brass weathervane
        const cupBaseY = roofPeakY - 0.14 * S;
        const cupBase = markNamedPart(makeMesh('barn_cupola_base', makeRoundedBox(0.86 * S, 0.46 * S, 0.86 * S, 0.04 * S, 2, 2.5), matTrim));
        cupBase.position.set(L.barnX, cupBaseY + 0.23 * S, 0);
        const cupLouver = makeMesh('barn_cupola_louver', makeRoundedBox(0.74 * S, 0.34 * S, 0.74 * S, 0.03 * S, 2, 2.5), matSiding);
        cupLouver.position.set(L.barnX, cupBaseY + 0.58 * S, 0);
        const cupRoof = makeMesh('barn_cupola_roof', makeFlaredRoof(1.12 * S, 0.48 * S, 1.12 * S, 0.09 * S, 0.05 * S, { ridgeAxis: 'x' }), matRoof);
        cupRoof.position.set(L.barnX, cupBaseY + 0.72 * S, 0);
        animGroup.add(cupBase, cupLouver, cupRoof);

        const vaneBaseY = cupBaseY + 1.18 * S;
        makeStrutBetween('barn_vane_mast', [L.barnX, vaneBaseY - 0.06 * S, 0], [L.barnX, vaneBaseY + 0.48 * S, 0], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('barn_vane_arrow', [L.barnX - 0.30 * S, vaneBaseY + 0.36 * S, 0], [L.barnX + 0.30 * S, vaneBaseY + 0.36 * S, 0], 0.018 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        const vaneFin = makeMesh('barn_vane_fin', makeRoundedBox(0.14 * S, 0.14 * S, 0.03 * S, 0.01 * S, 1, 2.5), matBrass);
        vaneFin.position.set(L.barnX - 0.24 * S, vaneBaseY + 0.36 * S, 0);
        animGroup.add(vaneFin);
        roofPeakY = vaneBaseY + 0.50 * S;
    } else {
        const mainRoof = markNamedPart(makeMesh('barn_roof_gabled', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        mainRoof.position.set(L.barnX, roofBaseY, 0);
        animGroup.add(mainRoof);
        roofGroupMeshes.push(mainRoof);

        const gHalfD = L.wallD * 0.465;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`barn_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSiding);
            g.position.set(L.barnX + sgn * (L.wallW * 0.445), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Twin ridge ventilator caps for gabled roof silhouette
        const ventCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.20 * S], [0.28 * S, 0.24 * S], [0.05 * S, 0.40 * S], [0, 0.42 * S]], 12);
        for (const sx of [-1, 1]) {
            const vent = makeMesh(`barn_ridge_vent_${sx > 0 ? 'l' : 'r'}`, ventCapGeo, matIron);
            vent.position.set(L.barnX + sx * (L.wallW * 0.24), roofBaseY + L.pitchH - 0.04 * S, 0);
            animGroup.add(vent);
        }
        ventCapGeo.dispose();
        roofPeakY = roofBaseY + L.pitchH + 0.38 * S;
    }

    const ridgeY = roofStyle === 'gambrel' ? (roofBaseY + L.pitchH * 0.56 * 0.86 + L.pitchH * 0.52 + 0.04 * S) : (roofBaseY + L.pitchH + 0.05 * S);
    const ridgeBeam = makeMesh('barn_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(L.barnX, ridgeY, 0);
    animGroup.add(ridgeBeam);

    // 4. Front hayloft dormer & hoist pulley beam (+Z)
    const dormerY = roofBaseY + 0.54 * S;
    const dormerZ = L.wallD * 0.5 + 0.06 * S;
    const dormerBody = markNamedPart(makeMesh('barn_hayloft_dormer', makeRoundedBox(1.24 * S, 1.06 * S, 0.88 * S, 0.04 * S, 2, 2.5), matSiding));
    dormerBody.position.set(L.barnX, dormerY, dormerZ - 0.24 * S);
    const dormerRoof = makeMesh('barn_dormer_roof', makeFlaredRoof(1.52 * S, 0.46 * S, 1.18 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(L.barnX, dormerY + 0.48 * S, dormerZ - 0.18 * S);
    const loftDoor = makeMesh('barn_hayloft_door', makeRecessedPanel(0.84 * S, 0.82 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.015 * S), matTrim);
    loftDoor.position.set(L.barnX, dormerY - 0.02 * S, dormerZ + 0.18 * S);
    const hoistBeam = makeMesh('barn_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.72 * S, 0.02 * S, 1, 2.5)), matTimber);
    hoistBeam.position.set(L.barnX, dormerY + 0.72 * S, dormerZ + 0.34 * S);
    const pulleyGeo = makeLatheProfile([[0, -0.035 * S], [0.11 * S, -0.035 * S], [0.11 * S, 0.035 * S], [0, 0.035 * S]], 12);
    const pulleyWheel = makeMesh('barn_hoist_pulley', pulleyGeo, matIron);
    pulleyWheel.rotation.z = Math.PI * 0.5;
    pulleyWheel.position.set(L.barnX, dormerY + 0.56 * S, dormerZ + 0.58 * S);
    makeStrutBetween('barn_hoist_hanger', [L.barnX, dormerY + 0.72 * S, dormerZ + 0.58 * S], [L.barnX, dormerY + 0.56 * S, dormerZ + 0.58 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    animGroup.add(dormerBody, dormerRoof, loftDoor, hoistBeam, pulleyWheel);

    // 5. Front double cross-braced barn doors, overhead sliding track & ramp
    const frontWallZ = L.wallD * 0.5;
    const doorCenterY = groundY + L.doorH * 0.5;
    const doorFrame = markNamedPart(makeMesh('barn_front_door_frame', makeRecessedPanel(L.doorW + 0.24 * S, L.doorH + 0.14 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.barnX, doorCenterY + 0.04 * S, frontWallZ + 0.05 * S);
    animGroup.add(doorFrame);

    const leafW = L.doorW * 0.485;
    const leafGeo = makeRoundedBox(leafW, L.doorH - 0.04 * S, 0.09 * S, 0.02 * S, 1, 2.6);
    const handleGeo = makeRoundedBox(0.05 * S, 0.22 * S, 0.07 * S, 0.015 * S, 1, 2.5);
    const braceLen = Math.hypot(leafW - 0.16 * S, L.doorH - 0.24 * S);
    const braceAng = Math.atan2(L.doorH - 0.24 * S, leafW - 0.16 * S);
    const braceGeo = makeRoundedBox(braceLen, 0.09 * S, 0.045 * S, 0.012 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const lx = L.barnX + sgn * (leafW * 0.5 + 0.015 * S);
        const leaf = makeMesh(`barn_door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matSiding);
        leaf.position.set(lx, doorCenterY, frontWallZ + 0.14 * S);
        const braceA = makeMesh(`barn_door_brace_a_${sgn > 0 ? 'l' : 'r'}`, braceGeo, matTrim);
        braceA.position.set(lx, doorCenterY, frontWallZ + 0.19 * S);
        braceA.rotation.z = braceAng;
        const braceB = makeMesh(`barn_door_brace_b_${sgn > 0 ? 'l' : 'r'}`, braceGeo, matTrim);
        braceB.position.set(lx, doorCenterY, frontWallZ + 0.205 * S);
        braceB.rotation.z = -braceAng;
        const handle = makeMesh(`barn_door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        handle.position.set(L.barnX + sgn * 0.10 * S, doorCenterY - 0.05 * S, frontWallZ + 0.23 * S);
        animGroup.add(leaf, braceA, braceB, handle);
    }
    leafGeo.dispose(); handleGeo.dispose(); braceGeo.dispose();

    const trackBar = makeMesh('barn_door_track', makeRoundedBox(L.doorW + 0.92 * S, 0.09 * S, 0.08 * S, 0.015 * S, 1, 2.5), matIron);
    trackBar.position.set(L.barnX, groundY + L.doorH + 0.14 * S, frontWallZ + 0.18 * S);
    animGroup.add(trackBar);

    const rollerGeo = makeRoundedBox(0.08 * S, 0.20 * S, 0.09 * S, 0.015 * S, 1, 2.5);
    for (const rx of [-0.62 * S, -0.18 * S, 0.18 * S, 0.62 * S]) {
        const roller = makeMesh(`barn_door_roller_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, rollerGeo, matIron);
        roller.position.set(L.barnX + rx, groundY + L.doorH + 0.06 * S, frontWallZ + 0.21 * S);
        animGroup.add(roller);
    }
    rollerGeo.dispose();

    const ramp = makeMesh('barn_entry_ramp', makeRoundedBox(L.doorW + 0.36 * S, 0.10 * S, 0.50 * S, 0.025 * S, 2, 2.5), matTimber);
    ramp.position.set(L.barnX, groundY + 0.03 * S, frontWallZ + 0.28 * S);
    ramp.rotation.x = 0.08;
    animGroup.add(ramp);

    // 6. Painted 512px Barn Star Medallion Decal (circular) mounted on hayloft dormer door
    const starDecalMat = makeCanvasDecal('mat_barn_star_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.roof;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#F4ECE0';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.36 : w * 0.15;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('barn_star_medallion', loftDoor, starDecalMat, [0.54 * S, 0.54 * S], { face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup });

    // 7. Windows with cross-mullions, sills & rear service door (4-view polish)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.16 * S, 0.075 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const mullionVGeo = makeRoundedBox(0.05 * S, 0.62 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.58 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);

    const winY = groundY + 1.46 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - groundY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winList = [
        [1, L.barnX - L.wallW * 0.34, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.barnX + L.wallW * 0.34, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, L.barnX - L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.barnX + L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.barnX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.55 * S, -Math.PI * 0.5, -slopeX],
        [6, L.barnX - (L.wallW * 0.5 * taperAtWin + 0.02 * S), -0.55 * S, -Math.PI * 0.5, -slopeX]
    ];
    if (!hasGrainSilo) {
        winList.push([7, L.barnX + (L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, Math.PI * 0.5, -slopeX]);
    }

    for (const [wi, wx, wz, ry, tilt] of winList) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`barn_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barn_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.015 * S, winY, wz + nz * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`barn_win_mul_v_${wi}`, mullionVGeo, matTrim);
        mv.position.set(wx + nx * 0.055 * S, winY, wz + nz * 0.055 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`barn_win_mul_h_${wi}`, mullionHGeo, matTrim);
        mh.position.set(wx + nx * 0.068 * S, winY, wz + nz * 0.068 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`barn_win_sill_${wi}`, sillGeo, matTrim);
        ws.position.set(wx + nx * 0.04 * S, winY - 0.42 * S, wz + nz * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose(); sillGeo.dispose();

    // Rear service feed door on -Z
    const rearDoor = makeMesh('barn_rear_door', makeRecessedPanel(0.96 * S, 1.48 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.018 * S), matTimber);
    rearDoor.position.set(L.barnX, groundY + 0.74 * S, -(L.wallD * 0.5 + 0.03 * S));
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    // Warm wrought-iron barn wall lanterns (front flanking + rear)
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.10 * S, 0.06 * S], [0, 0.08 * S]], 10);
    const lanternBulbGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 1.25 });
    const lanternSpecs = [
        ['f_l', L.barnX + L.doorW * 0.5 + 0.28 * S, groundY + 1.82 * S, frontWallZ + 0.24 * S, 1],
        ['f_r', L.barnX - (L.doorW * 0.5 + 0.28 * S), groundY + 1.82 * S, frontWallZ + 0.24 * S, 1],
        ['rear', L.barnX, groundY + 1.72 * S, -(frontWallZ + 0.22 * S), -1]
    ];
    for (const [tag, lx, ly, lz, dirZ] of lanternSpecs) {
        makeStrutBetween(`barn_lantern_arm_${tag}`, [lx, ly + 0.07 * S, dirZ * (frontWallZ - 0.02 * S)], [lx, ly + 0.07 * S, lz], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const cap = makeMesh(`barn_lantern_cap_${tag}`, lanternCapGeo, matIron);
        cap.position.set(lx, ly + 0.02 * S, lz);
        const bulb = makeMesh(`barn_lantern_bulb_${tag}`, lanternBulbGeo, matGlow, false);
        bulb.position.set(lx, ly - 0.06 * S, lz);
        animGroup.add(cap, bulb);
    }
    lanternCapGeo.dispose(); lanternBulbGeo.dispose();

    // 8. Hero Asymmetric Grain Silo (+X) with dome, tension hoops, chute & ladder
    const siloMeshes = [];
    if (hasGrainSilo) {
        const siloBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rSilo + 0.04 * S, 0],
            [L.rSilo + 0.04 * S, 0.34 * S],
            [L.rSilo, 0.38 * S],
            [L.rSilo * 0.98, L.siloH],
            [0, L.siloH]
        ], 20);
        const siloTower = markNamedPart(makeMesh('barn_silo_tower', siloBodyGeo, matSilo));
        siloTower.position.set(L.siloX, groundY - 0.02 * S, L.siloZ);
        animGroup.add(siloTower);
        siloMeshes.push(siloTower);

        const domePts = [[0, 0], [L.rSilo + 0.06 * S, 0], [L.rSilo + 0.06 * S, 0.08 * S]];
        for (let k = 0; k <= 8; k++) {
            const ang = (k / 8) * Math.PI * 0.5;
            domePts.push([Math.cos(ang) * (L.rSilo + 0.02 * S), 0.08 * S + Math.sin(ang) * (L.rSilo * 0.88)]);
        }
        domePts.push([0, 0.08 * S + L.rSilo * 0.88 + 0.14 * S]);
        const siloDome = markNamedPart(makeMesh('barn_silo_dome', makeLatheProfile(domePts, 20), matRoof));
        siloDome.position.set(L.siloX, groundY + L.siloH - 0.04 * S, L.siloZ);
        animGroup.add(siloDome);
        siloMeshes.push(siloDome);

        const hoopGeo = makeLatheProfile([
            [L.rSilo - 0.01 * S, -0.035 * S],
            [L.rSilo + 0.035 * S, -0.035 * S],
            [L.rSilo + 0.035 * S, 0.035 * S],
            [L.rSilo - 0.01 * S, 0.035 * S]
        ], 20);
        for (let hi = 0; hi < 4; hi++) {
            const hy = groundY + (0.95 + hi * 0.92) * S;
            const hoop = makeMesh(`barn_silo_hoop_${hi + 1}`, hoopGeo, matIron);
            hoop.position.set(L.siloX, hy, L.siloZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Covered bridge chute connecting silo to barn wall
        const chute = makeMesh('barn_silo_chute', makeRoundedBox(0.68 * S, 0.64 * S, 0.66 * S, 0.04 * S, 2, 2.5), matTimber);
        chute.position.set(L.barnX + L.wallW * 0.5 + 0.08 * S, groundY + 1.68 * S, L.siloZ);
        animGroup.add(chute);

        // Exterior iron ladder on front-facing side of silo
        const ladZ = L.siloZ + L.rSilo + 0.04 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`silo_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [L.siloX + sgn * 0.16 * S, groundY + 0.20 * S, ladZ], [L.siloX + sgn * 0.16 * S, groundY + L.siloH - 0.25 * S, ladZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        for (let ri = 0; ri < 7; ri++) {
            const ry = groundY + (0.55 + ri * 0.52) * S;
            makeStrutBetween(`silo_ladder_rung_${ri + 1}`, [L.siloX - 0.16 * S, ry, ladZ], [L.siloX + 0.16 * S, ry, ladZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 9. Grounded farm diorama props (strictly clamped inside plinth bounds)
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.36 * S;

    // Stacked hay bales near front-left corner
    const baleGeo = makeRoundedBox(0.64 * S, 0.38 * S, 0.44 * S, 0.05 * S, 2, 2.35);
    const baleBandGeo = makeRoundedBox(0.05 * S, 0.40 * S, 0.46 * S, 0.01 * S, 1, 2.5);
    const hayBaseX = Math.max(-maxPropX, L.barnX - L.wallW * 0.40);
    const hayBaseZ = Math.min(maxPropZ, frontWallZ + 0.36 * S);
    for (const [bi, bx, by, bz, yaw] of [
        [1, hayBaseX, groundY + 0.18 * S, hayBaseZ, 0.14],
        [2, hayBaseX + 0.12 * S, groundY + 0.54 * S, hayBaseZ - 0.04 * S, -0.22]
    ]) {
        const bale = makeMesh(`barn_hay_bale_${bi}`, baleGeo, matHay);
        bale.position.set(bx, by, bz);
        bale.rotation.y = yaw;
        const band = makeMesh(`barn_hay_band_${bi}`, baleBandGeo, matTimber);
        band.position.set(bx, by, bz);
        band.rotation.y = yaw;
        animGroup.add(bale, band);
    }
    baleGeo.dispose(); baleBandGeo.dispose();

    // Wooden watering trough on front-right plinth apron
    const troughX = Math.min(maxPropX - 0.16 * S, hasGrainSilo ? L.siloX : (L.barnX + L.wallW * 0.36));
    const troughZ = Math.min(maxPropZ, frontWallZ + 0.34 * S);
    const trough = markNamedPart(makeMesh('barn_water_trough', makeRecessedPanel(0.92 * S, 0.36 * S, 0.46 * S, 0.07 * S, 0.22 * S, 0.02 * S, { upAxis: '+y' }), matTimber));
    trough.position.set(troughX, groundY + 0.17 * S, troughZ);
    const waterFill = makeMesh('barn_trough_water', makeRoundedBox(0.76 * S, 0.06 * S, 0.30 * S, 0.015 * S, 1, 2.5), matWater, false);
    waterFill.position.set(troughX, groundY + 0.27 * S, troughZ);
    animGroup.add(trough, waterFill);

    // Cloud-puff vinyl bushes tucked into plinth corners
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.10 });
    const bushCoords = [
        [1, -maxPropX + 0.06 * S, -maxPropZ + 0.08 * S],
        [2, maxPropX - 0.06 * S, -maxPropZ + 0.08 * S],
        [3, Math.min(maxPropX, L.barnX + L.wallW * 0.44), maxPropZ - 0.04 * S]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const bush = makeMesh(`barn_bush_${bi}`, bushGeo, matTurf);
        bush.position.set(bx, groundY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.barnX, groundY, frontWallZ + 0.46 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.barnX, roofPeakY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.barnX, groundY + L.wallH - 0.28 * S, frontWallZ + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(roofGroupMeshes, { name: 'col_barn_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasGrainSilo && siloMeshes.length > 0) {
        addAutoCollider(siloMeshes, { name: 'col_barn_silo', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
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