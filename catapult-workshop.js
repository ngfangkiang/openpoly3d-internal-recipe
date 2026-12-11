// Asset: catapult_workshop | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi medieval siege workshop with flared roof, stone forge, gable hoist, and yard catapult.
// Static diorama with zeroed articulated catapult_arm_pivot and hybrid-skinned guild banner.

export const meta = {
    id: 'catapult_workshop',
    name: 'Catapult Workshop',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'articulated_mechanism'],
    sceneTags: ['building', 'workshop', 'catapult', 'siege', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_slate', options: ['oak_slate', 'iron_crimson', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasHoistAndForge: { type: 'boolean', group: 'structure', default: true },
        hasYardCatapult: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Siege Yard', values: { colorway: 'oak_slate', accentColor: '', footprintWidth: 5.2, hasHoistAndForge: true, hasYardCatapult: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Shed', values: { colorway: 'oak_slate', accentColor: '', footprintWidth: 4.6, hasHoistAndForge: false, hasYardCatapult: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Siege Foundry', values: { colorway: 'iron_crimson', accentColor: '', footprintWidth: 5.8, hasHoistAndForge: true, hasYardCatapult: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Forge Shift', values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', footprintWidth: 4.9, hasHoistAndForge: true, hasYardCatapult: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Timber Hall', values: { colorway: 'iron_crimson', accentColor: '#FF9E2C', footprintWidth: 5.5, hasHoistAndForge: false, hasYardCatapult: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_siege_catapult', 'medieval_blacksmith_forge', 'medieval_watchtower', 'medieval_boulder_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_slate', 'iron_crimson', 'royal_cobalt'], 'oak_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.6, 5.8, 5.2);
    const hasHoistAndForge = options.hasHoistAndForge !== undefined ? Boolean(options.hasHoistAndForge) : true;
    const hasYardCatapult = options.hasYardCatapult !== undefined ? Boolean(options.hasYardCatapult) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasHoistAndForge, hasYardCatapult, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_slate: { plaster: '#EDE2D0', timber: '#6E4726', timberLight: '#9C6B3F', stone: '#767E8A', roof: '#3E536B', banner: '#C93B4B', glow: '#FF9E2C' },
        iron_crimson: { plaster: '#F0E6D8', timber: '#593620', timberLight: '#8E5F37', stone: '#686E78', roof: '#8D313B', banner: '#D4A24C', glow: '#FF9224' },
        royal_cobalt: { plaster: '#EAE6DC', timber: '#5E3D24', timberLight: '#94663C', stone: '#6D7682', roof: '#2E568E', banner: '#C93B4B', glow: '#FFBA42' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallWBase = footprintWidth * 0.72;
    const plinthWBase = hasYardCatapult ? (footprintWidth + 2.3) : (footprintWidth + 1.1);
    const hallXBase = hasYardCatapult ? -0.72 : -0.18;

    const L = strictLayout({
        S,
        plinthW: plinthWBase * S, plinthH: 0.28 * S, plinthD: 5.0 * S,
        hallX: hallXBase * S,
        hallW: hallWBase * S, hallH: 2.65 * S, hallD: 3.5 * S,
        roofW: (hallWBase + 0.90) * S, roofD: 4.35 * S, pitchH: 1.92 * S, roofThick: 0.16 * S,
        roofSag: Math.min(0.11, roleProfile.roofSag || 0.10) * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        yardDeckW: 2.38 * S, yardDeckH: 0.08 * S, yardDeckD: 4.25 * S,
        rWheel: 0.24 * S, rSpool: 0.11 * S, rPulley: 0.14 * S
    });

    const matPlaster = makeMat('mat_ws_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_ws_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matTimberLight = makeMat('mat_ws_timber_light', 'wood_natural', { color: pal.timberLight, roughness: 0.72, metalness: 0.02 });
    const matStone = makeMat('mat_ws_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matBoulder = makeMat('mat_ws_boulder', 'stone_mineral', { color: '#868D98', roughness: 0.90, metalness: 0.02 });
    const matRoof = makeMat('mat_ws_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_ws_iron', 'metal_hardware', { color: '#393F49', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ws_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_ws_rope', 'cloth_accent', { color: '#C9A875', roughness: 0.85, metalness: 0.02, microKind: 'woven_basket' });
    const matBanner = makeMat('mat_ws_banner', 'cloth_accent', { color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGrass = makeMat('mat_ws_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_ws_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ws_plaster) matByName.mat_ws_plaster.color.set(p.plaster);
        if (matByName.mat_ws_timber) matByName.mat_ws_timber.color.set(p.timber);
        if (matByName.mat_ws_timber_light) matByName.mat_ws_timber_light.color.set(p.timberLight);
        if (matByName.mat_ws_stone) matByName.mat_ws_stone.color.set(p.stone);
        if (matByName.mat_ws_roof) matByName.mat_ws_roof.color.set(p.roof);
        if (matByName.mat_ws_banner) matByName.mat_ws_banner.color.set(p.banner);
        if (matByName.mat_ws_glow) {
            matByName.mat_ws_glow.color.set(g);
            setDayEmissive(matByName.mat_ws_glow, g, 0.24);
            setNightEmissive(matByName.mat_ws_glow, g, 1.50);
        }
    });

    const plinth = markNamedPart(makeMesh('workshop_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('workshop_walls', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(L.hallX, wallBaseY + L.hallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('workshop_stone_dado', makeRoundedBox(L.hallW + 0.10 * S, 0.62 * S, L.hallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.hallX, wallBaseY + 0.31 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.hallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(L.hallX + sx * (L.hallW * 0.49), wallBaseY + L.hallH * 0.5, sz * (L.hallD * 0.49));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const beamGeoF = bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.12 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const tieBeam = makeMesh(`wall_tie_beam_${sz > 0 ? 'f' : 'b'}`, beamGeoF, matTimber);
        tieBeam.position.set(L.hallX, wallBaseY + L.hallH - 0.18 * S, sz * (L.hallD * 0.48));
        animGroup.add(tieBeam);
    }
    beamGeoF.dispose();

    const roofBaseY = wallBaseY + L.hallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('workshop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.hallX, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('workshop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.hallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.hallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`workshop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(L.hallX + sgn * (L.hallW * 0.45), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const doorFrame = markNamedPart(makeMesh('workshop_bay_door', makeRecessedPanel(1.54 * S, 1.84 * S, 0.28 * S, 0.12 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.hallX - 0.16 * S, wallBaseY + 0.92 * S, L.hallD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 1.56 * S, 0.07 * S, 0.015 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(0.50 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const lx = L.hallX - 0.16 * S + sgn * 0.32 * S;
        const leaf = makeMesh(`bay_door_leaf_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matTimberLight);
        leaf.position.set(lx, wallBaseY + 0.90 * S, L.hallD * 0.5 + 0.04 * S);
        animGroup.add(leaf);
        for (const dy of [-0.42 * S, 0.42 * S]) {
            const strap = makeMesh(`door_strap_${sgn > 0 ? 'l' : 'r'}_${dy > 0 ? 't' : 'b'}`, strapGeo, matIron);
            strap.position.set(lx, wallBaseY + 0.90 * S + dy, L.hallD * 0.5 + 0.085 * S);
            animGroup.add(strap);
        }
    }
    doorLeafGeo.dispose();
    strapGeo.dispose();

    const entryStep = makeMesh('workshop_entry_step', makeRoundedBox(1.76 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.4), matStone);
    entryStep.position.set(L.hallX - 0.16 * S, L.plinthH + 0.05 * S, L.hallD * 0.5 + 0.24 * S);
    animGroup.add(entryStep);

    const porchAwning = makeMesh('workshop_porch_awning', makeRoundedBox(1.94 * S, 0.12 * S, 0.76 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(L.hallX - 0.16 * S, wallBaseY + 2.04 * S, L.hallD * 0.5 + 0.36 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.hallX - 0.16 * S + sgn * 0.76 * S, wallBaseY + 1.54 * S, L.hallD * 0.5],
            [L.hallX - 0.16 * S + sgn * 0.76 * S, wallBaseY + 1.96 * S, L.hallD * 0.5 + 0.62 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const heraldryMat = makeCanvasDecal('mat_ws_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('workshop_lintel_crest', doorFrame, heraldryMat, [0.44 * S, 0.44 * S], {
        face: '+z', offsetUV: [0, 0.66 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.90 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.52 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.hallH);
    const slopeZ = Math.atan2(L.hallD * 0.5 * (1 - L.wallTaper), L.hallH);
    const slopeX = Math.atan2(L.hallW * 0.5 * (1 - L.wallTaper), L.hallH);
    const winSpecs = [
        [1, L.hallX + L.hallW * 0.30, L.hallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.hallX - 0.55 * S, -(L.hallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.hallX + 0.65 * S, -(L.hallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.hallX - (L.hallW * 0.5 * taperAtWin + 0.02 * S), 0.35 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`workshop_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`workshop_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`workshop_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.45 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    const rearLumberGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.15 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    for (let li = 0; li < 3; li++) {
        const log = makeMesh(`rear_lumber_${li + 1}`, rearLumberGeo, matTimberLight);
        const row = li < 2 ? 0 : 1;
        const col = li < 2 ? (li === 0 ? -0.10 * S : 0.10 * S) : 0;
        log.position.set(L.hallX - 0.45 * S, L.plinthH + 0.08 * S + row * 0.15 * S, -(L.hallD * 0.5 + 0.36 * S) + col);
        log.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(log);
    }
    rearLumberGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.hallX - L.hallW * 0.46, L.hallD * 0.5 + 0.34 * S],
        [2, L.hallX + L.hallW * 0.42, -(L.hallD * 0.5 + 0.36 * S)]
    ]) {
        const clampedX = clamp(bx, -L.plinthW * 0.5 + 0.40 * S, L.plinthW * 0.5 - 0.40 * S, bx);
        const clampedZ = clamp(bz, -L.plinthD * 0.5 + 0.40 * S, L.plinthD * 0.5 - 0.40 * S, bz);
        const bush = makeMesh(`workshop_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(clampedX, L.plinthH + 0.16 * S, clampedZ);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasHoistAndForge) {
        const chimX = L.hallX - L.hallW * 0.36;
        const chimZ = -L.hallD * 0.24;
        const chimH = L.hallH + L.pitchH + 0.55 * S;
        const chimney = markNamedPart(makeMesh('forge_chimney', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('forge_chimney_cap', makeRoundedBox(0.94 * S, 0.20 * S, 0.94 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.06 * S, chimZ);
        animGroup.add(chimney, chimCap);

        const hearthX = clamp(L.hallX - L.hallW * 0.5 - 0.32 * S, -L.plinthW * 0.5 + 0.42 * S, L.plinthW * 0.5 - 0.42 * S, L.hallX - L.hallW * 0.5 - 0.32 * S);
        const hearth = markNamedPart(makeMesh('side_forge_hearth', makeRecessedPanel(0.62 * S, 0.96 * S, 0.92 * S, 0.10 * S, 0.24 * S, 0.02 * S, { upAxis: '-x' }), matStone));
        hearth.position.set(hearthX, L.plinthH + 0.46 * S, -0.58 * S);
        const embers = makeMesh('forge_embers_glow', makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.7, scaleY: 0.65, scaleZ: 1.5 }), matGlow, false);
        embers.position.set(hearthX - 0.10 * S, L.plinthH + 0.50 * S, -0.58 * S);
        animGroup.add(hearth, embers);

        const hoistY = roofBaseY + L.pitchH * 0.76;
        const hoistStartX = L.hallX + L.hallW * 0.42;
        const hoistEndX = L.hallX + L.hallW * 0.5 + 0.92 * S;
        const hoistBeam = markNamedPart(makeMesh('gable_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(hoistEndX - hoistStartX + 0.24 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5)), matTimber));
        hoistBeam.position.set((hoistStartX + hoistEndX) * 0.5, hoistY, 0.04 * S);
        animGroup.add(hoistBeam);
        makeStrutBetween('gable_hoist_brace', [L.hallX + L.hallW * 0.46, hoistY - 0.62 * S, 0.04 * S], [hoistEndX - 0.16 * S, hoistY - 0.04 * S, 0.04 * S], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

        const pulleyGeo = makeLatheProfile([
            [0, -0.05 * S], [L.rPulley, -0.05 * S], [L.rPulley * 0.78, 0], [L.rPulley, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const pulley = makeMesh('hoist_pulley_wheel', pulleyGeo, matIron);
        pulley.rotation.x = Math.PI * 0.5;
        pulley.position.set(hoistEndX - 0.10 * S, hoistY - 0.20 * S, 0.04 * S);
        animGroup.add(pulley);
        makeStrutBetween('hoist_pulley_shackle', [hoistEndX - 0.10 * S, hoistY, 0.04 * S], [hoistEndX - 0.10 * S, hoistY - 0.20 * S, 0.04 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const ropeBotY = hoistY - 1.24 * S;
        makeStrutBetween('hoist_rope_line', [hoistEndX - 0.10 * S, hoistY - 0.22 * S, 0.04 * S], [hoistEndX - 0.10 * S, ropeBotY, 0.04 * S], 0.020 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        const crate = makeMesh('hoist_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, 0.42 * S, 0.04 * S, 2, 2.5)), matTimberLight);
        crate.position.set(hoistEndX - 0.10 * S, ropeBotY - 0.16 * S, 0.04 * S);
        const crateBand = makeMesh('hoist_counterweight_band', makeRoundedBox(0.45 * S, 0.08 * S, 0.45 * S, 0.015 * S, 1, 2.6), matIron);
        crateBand.position.set(hoistEndX - 0.10 * S, ropeBotY - 0.16 * S, 0.04 * S);
        animGroup.add(crate, crateBand);

        const flagX = L.hallX + L.hallW * 0.48;
        const flagY = wallBaseY + 2.38 * S;
        const flagZ = L.hallD * 0.5 + 0.16 * S;
        makeStrutBetween('guild_banner_pole', [flagX, flagY, L.hallD * 0.5 - 0.04 * S], [flagX, flagY, flagZ + 0.42 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const flagPivot = makeBonePivot('flag_pivot', animGroup, [flagX, flagY - 0.02 * S, flagZ + 0.20 * S], {
            role: 'cloth_flag', kind: 'skinned_bone', axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-18, 18] }
        });
        const flagGeo = makeSubdividedSheet(0.48 * S, 0.92 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.80, curveZ: 0.06 * S, centered: false
        });
        const flagRig = bindAutoSkinByAxis('workshop_guild_banner', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
        }

        const lanternX = L.hallX + L.hallW * 0.30;
        const lanternZ = L.hallD * 0.5 + 0.30 * S;
        makeStrutBetween('lantern_bracket', [lanternX, wallBaseY + 2.22 * S, L.hallD * 0.5], [lanternX, wallBaseY + 2.22 * S, lanternZ + 0.08 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const lanternCap = makeMesh('porch_lantern_cap', makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
        lanternCap.position.set(lanternX, wallBaseY + 2.08 * S, lanternZ);
        const lanternCore = makeMesh('porch_lantern_glow', makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lanternCore.position.set(lanternX, wallBaseY + 1.94 * S, lanternZ);
        makeStrutBetween('lantern_chain', [lanternX, wallBaseY + 2.22 * S, lanternZ], [lanternX, wallBaseY + 2.08 * S, lanternZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(lanternCap, lanternCore);
    }

    let catapultChassis = null;
    let catapultArmOffset = null;

    if (hasYardCatapult) {
        const yardX = L.hallX + L.hallW * 0.5 + L.yardDeckW * 0.5 + 0.04 * S;
        const yardTopY = L.plinthH + L.yardDeckH - 0.01 * S;
        const yardDeck = markNamedPart(makeMesh('siege_yard_deck', makeRoundedBox(L.yardDeckW, L.yardDeckH, L.yardDeckD, 0.025 * S, 2, 2.4), matTimber));
        yardDeck.position.set(yardX, L.plinthH + L.yardDeckH * 0.5 - 0.01 * S, 0);
        animGroup.add(yardDeck);

        const catX = clamp(yardX + 0.04 * S, -L.plinthW * 0.5 + 0.72 * S, L.plinthW * 0.5 - 0.72 * S, yardX + 0.04 * S);
        const catZ = 0.34 * S;
        const axleY = yardTopY + L.rWheel;

        catapultChassis = makeGroup('yard_catapult_chassis');
        catapultChassis.position.set(catX, axleY, catZ);
        animGroup.add(catapultChassis);

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 1.72 * S, 0.025 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`catapult_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matTimberLight);
            rail.position.set(sgn * 0.36 * S, 0.04 * S, 0);
            catapultChassis.add(rail);
        }
        railGeo.dispose();

        const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.14 * S, 0.14 * S, 0.022 * S, 1, 2.5));
        for (const [ci, cz] of [[1, -0.68 * S], [2, 0.0], [3, 0.68 * S]]) {
            const beam = makeMesh(`catapult_cross_${ci}`, crossGeo, matTimber);
            beam.position.set(0, 0.04 * S, cz);
            catapultChassis.add(beam);
        }
        crossGeo.dispose();

        const wheelGeo = makeLatheProfile([
            [0, -0.06 * S], [L.rWheel, -0.06 * S], [L.rWheel, 0.06 * S], [0, 0.06 * S]
        ], 16);
        const hubGeo = makeLatheProfile([
            [0, -0.08 * S], [0.08 * S, -0.08 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]
        ], 10);
        for (const [zi, wz] of [['f', 0.56 * S], ['r', -0.56 * S]]) {
            makeStrutBetween(`catapult_axle_${zi}`, [-0.50 * S, 0, wz], [0.50 * S, 0, wz], 0.036 * S, matIron, { parent: catapultChassis, embed: 0.02 * S });
            for (const sgn of [-1, 1]) {
                const wMesh = makeMesh(`catapult_wheel_${zi}_${sgn > 0 ? 'l' : 'r'}`, wheelGeo, matTimber);
                wMesh.rotation.z = Math.PI * 0.5;
                wMesh.position.set(sgn * 0.48 * S, 0, wz);
                const hMesh = makeMesh(`catapult_hub_${zi}_${sgn > 0 ? 'l' : 'r'}`, hubGeo, matIron);
                hMesh.rotation.z = Math.PI * 0.5;
                hMesh.position.set(sgn * 0.48 * S, 0, wz);
                catapultChassis.add(wMesh, hMesh);
            }
        }
        wheelGeo.dispose();
        hubGeo.dispose();

        const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.88 * S, 0.14 * S, 0.022 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const up = makeMesh(`catapult_upright_${sgn > 0 ? 'l' : 'r'}`, uprightGeo, matTimberLight);
            up.position.set(sgn * 0.36 * S, 0.48 * S, 0.30 * S);
            catapultChassis.add(up);
            makeStrutBetween(`catapult_brace_b_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.36 * S, 0.10 * S, -0.46 * S], [sgn * 0.36 * S, 0.82 * S, 0.30 * S],
                0.048 * S, matTimber, { parent: catapultChassis, embed: 0.03 * S });
            makeStrutBetween(`catapult_brace_f_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.36 * S, 0.10 * S, 0.72 * S], [sgn * 0.36 * S, 0.78 * S, 0.30 * S],
                0.044 * S, matTimber, { parent: catapultChassis, embed: 0.03 * S });
        }
        uprightGeo.dispose();

        const stopBar = makeMesh('catapult_stop_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5)), matTimber);
        stopBar.position.set(0, 0.86 * S, 0.30 * S);
        const stopPad = makeMesh('catapult_stop_pad', makeRoundedBox(0.36 * S, 0.18 * S, 0.21 * S, 0.03 * S, 1, 2.4), matRope);
        stopPad.position.set(0, 0.86 * S, 0.30 * S);
        catapultChassis.add(stopBar, stopPad);

        const spoolGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rSpool, -0.34 * S], [L.rSpool * 1.15, 0], [L.rSpool, 0.34 * S], [0, 0.34 * S]
        ], 12);
        const spool = makeMesh('catapult_torsion_spool', spoolGeo, matRope);
        spool.rotation.z = Math.PI * 0.5;
        spool.position.set(0, 0.20 * S, 0.14 * S);
        catapultChassis.add(spool);

        const catapultArmPivot = mountPivotAtLocal('catapult_arm_pivot', animGroup, [catX, axleY + 0.20 * S, catZ + 0.14 * S], {
            role: 'catapult_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 65] }
        });
        catapultArmOffset = makeOffsetGroup(catapultArmPivot, 'catapult_arm_offset', { rot: [0.46, 0, 0] });

        const throwBeam = markNamedPart(makeMesh('catapult_throw_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.13 * S, 1.18 * S, 0.022 * S, 1, 2.5)), matTimberLight));
        throwBeam.position.set(0, 0, -0.52 * S);
        const spoonCup = makeMesh('catapult_spoon_cup', makeRecessedPanel(0.42 * S, 0.18 * S, 0.44 * S, 0.06 * S, 0.11 * S, 0.02 * S, { upAxis: '+y' }), matIron);
        spoonCup.position.set(0, 0.08 * S, -1.04 * S);
        const payloadGeo = makeFaceted(makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.16, seed: 17 }));
        const payloadBoulder = markNamedPart(makeMesh('catapult_payload_boulder', payloadGeo, matBoulder));
        payloadBoulder.position.set(0, 0.20 * S, -1.04 * S);
        catapultArmOffset.add(throwBeam, spoonCup, payloadBoulder);

        const rackZ = -1.42 * S;
        const ammoPallet = markNamedPart(makeMesh('boulder_ammo_rack', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.12 * S, 0.84 * S, 0.025 * S, 1, 2.5)), matTimber));
        ammoPallet.position.set(catX, yardTopY + 0.06 * S, rackZ);
        animGroup.add(ammoPallet);

        const stoneGeo = makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.18, seed: 31 }));
        for (const [si, sx, sy, sz] of [
            [1, -0.24 * S, 0.24 * S, 0.12 * S],
            [2, 0.24 * S, 0.24 * S, 0.12 * S],
            [3, 0.0, 0.24 * S, -0.18 * S],
            [4, 0.0, 0.48 * S, 0.0]
        ]) {
            const st = makeMesh(`ammo_boulder_${si}`, stoneGeo, matBoulder);
            st.position.set(catX + sx, yardTopY + sy, rackZ + sz);
            st.rotation.set(si * 0.7, si * 1.1, 0);
            animGroup.add(st);
        }
        stoneGeo.dispose();

        addSocket('mount_point_1', catapultArmOffset, [0, 0.16 * S, -1.04 * S], [0, 0, 0], { accepts: ['projectile'] });
    }

    const spareWheelGeo = makeLatheProfile([
        [0, -0.055 * S], [0.28 * S, -0.055 * S], [0.28 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const spareWheel = makeMesh('spare_catapult_wheel', spareWheelGeo, matTimber);
    spareWheel.position.set(L.hallX + L.hallW * 0.28, L.plinthH + 0.27 * S, -(L.hallD * 0.5 + 0.14 * S));
    spareWheel.rotation.set(Math.PI * 0.5 - 0.18, 0, 0);
    const spareHub = makeMesh('spare_wheel_hub', makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5), matBrass);
    spareHub.position.copy(spareWheel.position);
    spareHub.rotation.copy(spareWheel.rotation);
    animGroup.add(spareWheel, spareHub);

    addSocket('front_entry', animGroup, [L.hallX - 0.16 * S, L.plinthH + 0.12 * S, L.hallD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.hallX + L.hallW * 0.30, wallBaseY + 2.22 * S, L.hallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_workshop_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_workshop_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (catapultChassis) {
        addAutoCollider(catapultChassis, { name: 'col_yard_catapult', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}