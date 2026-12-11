// Asset: shattered_gothic_bell_tower | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'shattered_gothic_bell_tower',
    name: 'Shattered Gothic Cathedral Bell-Tower Ruin',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['gothic', 'cathedral', 'bell_tower', 'ruin', 'victorian', 'medieval', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_limestone', options: ['weathered_limestone', 'obsidian_basalt', 'mossy_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 9.2, min: 7.6, max: 11.2, step: 0.6 },
        hasBellAndSpire: { type: 'boolean', group: 'structure', default: true },
        hasRubbleAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Weathered Limestone Ruin',
            values: { colorway: 'weathered_limestone', accentColor: '', towerHeight: 9.2, hasBellAndSpire: true, hasRubbleAndVines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Collapsed Belfry Stump',
            values: { colorway: 'mossy_sandstone', accentColor: '', towerHeight: 7.6, hasBellAndSpire: false, hasRubbleAndVines: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cathedral Belfry',
            values: { colorway: 'weathered_limestone', accentColor: '', towerHeight: 11.2, hasBellAndSpire: true, hasRubbleAndVines: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Vigil Ruin',
            values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', towerHeight: 9.8, hasBellAndSpire: true, hasRubbleAndVines: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cleared Obsidian Spire',
            values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', towerHeight: 8.8, hasBellAndSpire: true, hasRubbleAndVines: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['gothic_wrought_iron_gate', 'cathedral_stained_glass_arch', 'victorian_stone_gargoyle_plinth', 'cemetery_lantern_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_limestone', 'obsidian_basalt', 'mossy_sandstone'], 'weathered_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 7.6, 11.2, 9.2);
    const hasBellAndSpire = options.hasBellAndSpire !== undefined ? Boolean(options.hasBellAndSpire) : true;
    const hasRubbleAndVines = options.hasRubbleAndVines !== undefined ? Boolean(options.hasRubbleAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasBellAndSpire, hasRubbleAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_limestone: { stone: '#8E8C84', darkStone: '#575B63', slate: '#3B4657', timber: '#5E3D24', bronze: '#B88D48', moss: '#4C7A42', glow: '#FF9E2C' },
        obsidian_basalt: { stone: '#4B515E', darkStone: '#2D323B', slate: '#263040', timber: '#473122', bronze: '#C49A52', moss: '#3B6648', glow: '#00E5FF' },
        mossy_sandstone: { stone: '#A89476', darkStone: '#6E5F4B', slate: '#47524C', timber: '#694426', bronze: '#C99642', moss: '#568C44', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 6.2 * S, plinthH: 0.34 * S, plinthD: 6.2 * S,
        terraceW: 5.56 * S, terraceH: 0.22 * S, terraceD: 5.56 * S,
        baseW: 3.8 * S, lowerH: towerHeight * 0.46 * S,
        belfryW: 3.24 * S, belfryH: towerHeight * 0.36 * S,
        pierW: 0.72 * S,
        spireH: towerHeight * 0.24 * S,
        rDial: 0.50 * S,
        rBell: 0.48 * S,
        hasBellAndSpire, hasRubbleAndVines
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_ruin_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matSlate = makeMat('mat_ruin_slate', 'primary_surface', {
        color: pal.slate, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matTimber = makeMat('mat_ruin_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_dark_stone) matByName.mat_ruin_dark_stone.color.set(p.darkStone);
        if (matByName.mat_ruin_slate) matByName.mat_ruin_slate.color.set(p.slate);
        if (matByName.mat_ruin_timber) matByName.mat_ruin_timber.color.set(p.timber);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.24);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('ruin_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terrace = markNamedPart(makeMesh('ruin_plinth_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.08 * S, 2, 2.5), matStone));
    terrace.position.set(0, L.plinthH + L.terraceH * 0.5 - 0.02 * S, 0);
    animGroup.add(terrace);

    const wallBaseY = L.plinthH + L.terraceH - 0.02 * S;

    const step1 = makeMesh('ruin_entry_step_1', makeRoundedBox(2.24 * S, 0.16 * S, 0.62 * S, 0.03 * S, 1, 2.5), matDarkStone);
    step1.position.set(0, wallBaseY + 0.06 * S, L.baseW * 0.5 + 0.44 * S);
    const step2 = makeMesh('ruin_entry_step_2', makeRoundedBox(1.86 * S, 0.18 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStone);
    step2.position.set(0, wallBaseY + 0.21 * S, L.baseW * 0.5 + 0.20 * S);
    animGroup.add(step1, step2);

    const lowerShaft = markNamedPart(makeMesh(
        'tower_lower_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.lowerH, L.baseW, 0.09 * S, 2, 2.5, 0.94)),
        matStone
    ));
    lowerShaft.position.set(0, wallBaseY + L.lowerH * 0.5 - 0.02 * S, 0);
    animGroup.add(lowerShaft);

    const baseDado = makeMesh('tower_base_dado', makeRoundedBox(L.baseW + 0.20 * S, 0.58 * S, L.baseW + 0.20 * S, 0.06 * S, 2, 2.5), matDarkStone);
    baseDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(baseDado);

    const buttLowH = L.lowerH * 0.56;
    const buttUpH = L.lowerH * 0.36;
    const buttLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, buttLowH, 0.74 * S, 0.06 * S, 2, 2.5, 0.92));
    const buttCapLowGeo = makeRoundedBox(0.82 * S, 0.16 * S, 0.82 * S, 0.04 * S, 1, 2.5, 0.80);
    const buttUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, buttUpH, 0.56 * S, 0.05 * S, 1, 2.5, 0.90));
    const buttCapUpGeo = makeRoundedBox(0.64 * S, 0.16 * S, 0.64 * S, 0.04 * S, 1, 2.5, 0.74);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.baseW * 0.47);
            const bz = sz * (L.baseW * 0.47);
            const bLow = makeMesh(`tower_buttress_low_${tag}`, buttLowGeo, matDarkStone);
            bLow.position.set(bx, wallBaseY + buttLowH * 0.5 - 0.02 * S, bz);
            const bCapL = makeMesh(`tower_buttress_cap_low_${tag}`, buttCapLowGeo, matStone);
            bCapL.position.set(bx, wallBaseY + buttLowH + 0.04 * S, bz);
            const bUp = makeMesh(`tower_buttress_up_${tag}`, buttUpGeo, matStone);
            bUp.position.set(sx * (L.baseW * 0.44), wallBaseY + buttLowH + buttUpH * 0.5 + 0.06 * S, sz * (L.baseW * 0.44));
            const bCapU = makeMesh(`tower_buttress_cap_up_${tag}`, buttCapUpGeo, matDarkStone);
            bCapU.position.set(sx * (L.baseW * 0.44), wallBaseY + buttLowH + buttUpH + 0.12 * S, sz * (L.baseW * 0.44));
            animGroup.add(bLow, bCapL, bUp, bCapU);
        }
    }
    buttLowGeo.dispose(); buttCapLowGeo.dispose(); buttUpGeo.dispose(); buttCapUpGeo.dispose();

    const portalFrame = markNamedPart(makeMesh(
        'ruin_portal_frame',
        makeRecessedPanel(1.66 * S, 2.38 * S, 0.46 * S, 0.22 * S, 0.34 * S, 0.04 * S),
        matDarkStone
    ));
    portalFrame.position.set(0, wallBaseY + 1.18 * S, L.baseW * 0.5 + 0.08 * S);
    animGroup.add(portalFrame);

    const portalDoor = makeMesh('ruin_portal_door', makeRoundedBox(1.14 * S, 1.92 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    portalDoor.position.set(0, wallBaseY + 1.12 * S, L.baseW * 0.5 + 0.02 * S);
    animGroup.add(portalDoor);

    const bandGeo = makeRoundedBox(1.08 * S, 0.09 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (const [bi, by] of [[1, 0.72], [2, 1.48]]) {
        const band = makeMesh(`ruin_door_iron_band_${bi}`, bandGeo, matIron);
        band.position.set(0, wallBaseY + by * S, L.baseW * 0.5 + 0.06 * S);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const archPts = [
        [-0.96 * S, 0], [-0.96 * S, 0.26 * S], [-0.62 * S, 0.62 * S], [0, 0.96 * S],
        [0.62 * S, 0.62 * S], [0.96 * S, 0.26 * S], [0.96 * S, 0],
        [0.64 * S, 0], [0.44 * S, 0.36 * S], [0, 0.64 * S], [-0.44 * S, 0.36 * S], [-0.64 * S, 0]
    ];
    const portalArch = makeMesh('ruin_portal_arch', bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.38 * S, 0.04 * S, { cornerRadius: 0.03 * S })), matStone);
    portalArch.position.set(0, wallBaseY + 2.22 * S, L.baseW * 0.5 + 0.14 * S);
    animGroup.add(portalArch);

    const heraldryMat = makeCanvasDecal('mat_ruin_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkStone, primaryColor: pal.bronze, accentColor: pal.slate });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('ruin_lintel_heraldry', portalFrame, heraldryMat, [0.56 * S, 0.56 * S], {
        face: '+z', offsetUV: [0, 0.88 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    const winY = wallBaseY + L.lowerH * 0.56;
    const taperAtWin = 1 - 0.06 * ((winY - wallBaseY) / L.lowerH);
    const winDist = L.baseW * 0.5 * taperAtWin + 0.05 * S;
    const winSlope = Math.atan2(L.baseW * 0.5 * 0.06, L.lowerH);
    const lancetFrameGeo = makeRecessedPanel(0.92 * S, 1.62 * S, 0.22 * S, 0.12 * S, 0.14 * S, 0.025 * S);
    const lancetGlassGeo = makeRoundedBox(0.64 * S, 1.32 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const lancetSillGeo = makeRoundedBox(1.08 * S, 0.12 * S, 0.28 * S, 0.025 * S, 1, 2.5);
    const mullionGeo = makeRoundedBox(0.07 * S, 1.34 * S, 0.07 * S, 0.01 * S, 1, 2.5);

    for (const [wi, wx, wz, ry] of [
        [1, 0, -winDist, Math.PI],
        [2, winDist, 0, Math.PI * 0.5],
        [3, -winDist, 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`tower_lancet_frame_${wi}`, lancetFrameGeo, matDarkStone);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-winSlope);

        const wg = makeMesh(`tower_lancet_glass_${wi}`, lancetGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-winSlope);

        const wm = makeMesh(`tower_lancet_mullion_${wi}`, mullionGeo, matIron);
        wm.position.set(wx + Math.sin(ry) * 0.06 * S, winY, wz + Math.cos(ry) * 0.06 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(-winSlope);

        const ws = makeMesh(`tower_lancet_sill_${wi}`, lancetSillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.82 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wm, ws);
    }
    lancetFrameGeo.dispose(); lancetGlassGeo.dispose(); lancetSillGeo.dispose(); mullionGeo.dispose();

    const midY = wallBaseY + L.lowerH - 0.02 * S;
    const midCornice = markNamedPart(makeMesh(
        'tower_mid_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94 + 0.36 * S, 0.28 * S, L.baseW * 0.94 + 0.36 * S, 0.06 * S, 2, 2.5)),
        matDarkStone
    ));
    midCornice.position.set(0, midY + 0.06 * S, 0);
    animGroup.add(midCornice);

    const belfryBaseY = midY + 0.18 * S;
    const belfryDeck = markNamedPart(makeMesh('belfry_floor_deck', makeRoundedBox(L.belfryW - 0.14 * S, 0.16 * S, L.belfryW - 0.14 * S, 0.03 * S, 1, 2.5), matTimber));
    belfryDeck.position.set(0, belfryBaseY + 0.06 * S, 0);
    animGroup.add(belfryDeck);

    const pierOffset = L.belfryW * 0.5 - L.pierW * 0.42;
    const pierSpecs = [
        { tag: 'fl', sx: 1, sz: 1, hRatio: 1.00, intact: true },
        { tag: 'bl', sx: 1, sz: -1, hRatio: 0.94, intact: true },
        { tag: 'fr', sx: -1, sz: 1, hRatio: 0.78, intact: false },
        { tag: 'br', sx: -1, sz: -1, hRatio: 0.48, intact: false }
    ];

    const pierTopYMap = {};
    for (const ps of pierSpecs) {
        const pH = L.belfryH * ps.hRatio;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pH, L.pierW, 0.06 * S, 2, 2.5, 0.95));
        const pier = markNamedPart(makeMesh(`belfry_pier_${ps.tag}`, pGeo, matStone));
        pier.position.set(ps.sx * pierOffset, belfryBaseY + pH * 0.5 - 0.02 * S, ps.sz * pierOffset);
        animGroup.add(pier);
        pierTopYMap[ps.tag] = belfryBaseY + pH - 0.02 * S;

        if (!ps.intact) {
            const jagPts = [
                [-L.pierW * 0.46, 0], [-L.pierW * 0.46, 0.24 * S], [-L.pierW * 0.14, 0.42 * S],
                [L.pierW * 0.18, 0.16 * S], [L.pierW * 0.46, 0.30 * S], [L.pierW * 0.46, 0]
            ];
            const jagGeo = makeFaceted(makeBeveledExtrude(jagPts, L.pierW * 0.82, 0.03 * S, { cornerRadius: 0.02 * S }));
            const jag = makeMesh(`belfry_shattered_cap_${ps.tag}`, jagGeo, matDarkStone);
            jag.position.set(ps.sx * pierOffset, pierTopYMap[ps.tag] - 0.04 * S, ps.sz * pierOffset);
            jag.rotation.y = ps.tag === 'fr' ? 0.35 : -0.65;
            animGroup.add(jag);
        } else {
            const cap = makeMesh(`belfry_pier_cap_${ps.tag}`, makeRoundedBox(L.pierW + 0.14 * S, 0.18 * S, L.pierW + 0.14 * S, 0.04 * S, 1, 2.5), matDarkStone);
            cap.position.set(ps.sx * pierOffset, pierTopYMap[ps.tag] + 0.05 * S, ps.sz * pierOffset);
            const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.24 * S, 0.72 * S, 4)));
            finialGeo.rotateY(Math.PI * 0.25);
            const finial = makeMesh(`belfry_corner_finial_${ps.tag}`, finialGeo, matStone);
            finial.position.set(ps.sx * pierOffset, pierTopYMap[ps.tag] + 0.46 * S, ps.sz * pierOffset);
            animGroup.add(cap, finial);
            finialGeo.dispose();
        }
    }

    const spanClear = pierOffset * 2 - L.pierW * 0.55;
    const belfryArchPts = [
        [-spanClear * 0.55, 0], [-spanClear * 0.55, 0.78 * S], [spanClear * 0.55, 0.78 * S], [spanClear * 0.55, 0],
        [spanClear * 0.38, 0], [spanClear * 0.22, 0.34 * S], [0, 0.56 * S], [-spanClear * 0.22, 0.34 * S], [-spanClear * 0.38, 0]
    ];
    const belfryArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(belfryArchPts, 0.48 * S, 0.035 * S, { cornerRadius: 0.025 * S }));

    const frontArch = markNamedPart(makeMesh('belfry_arch_front', belfryArchGeo, matStone));
    frontArch.position.set(0, belfryBaseY + L.belfryH * 0.52, pierOffset);
    animGroup.add(frontArch);

    const leftArch = markNamedPart(makeMesh('belfry_arch_left', belfryArchGeo, matStone));
    leftArch.position.set(pierOffset, belfryBaseY + L.belfryH * 0.66, 0);
    leftArch.rotation.y = Math.PI * 0.5;
    animGroup.add(leftArch);
    belfryArchGeo.dispose();

    const stubPts = [
        [0, 0], [0, 0.68 * S], [-spanClear * 0.46, 0.54 * S], [-spanClear * 0.52, 0.22 * S],
        [-spanClear * 0.28, 0.26 * S], [-spanClear * 0.14, 0]
    ];
    const backStub = makeMesh('belfry_arch_broken_stub', makeFaceted(makeBeveledExtrude(stubPts, 0.44 * S, 0.03 * S)), matDarkStone);
    backStub.position.set(pierOffset - 0.12 * S, belfryBaseY + L.belfryH * 0.62, -pierOffset);
    animGroup.add(backStub);

    const dialPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        dialPts.push([Math.cos(a) * L.rDial, Math.sin(a) * L.rDial]);
    }
    const clockBezel = markNamedPart(makeMesh(
        'ruin_clock_bezel',
        bakeConvexEdgeHighlight(makeBeveledExtrude(dialPts, 0.16 * S, 0.025 * S)),
        matDarkStone
    ));
    clockBezel.position.set(0, midY - 0.62 * S, L.baseW * 0.47 + 0.06 * S);
    animGroup.add(clockBezel);

    const clockMat = makeCanvasDecal('mat_ruin_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#242932';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E8DEC8';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.strokeStyle = k % 3 === 0 ? glowHex : '#E8DEC8';
            ctx2d.lineWidth = k % 3 === 0 ? 12 : 7;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.64, cy + Math.sin(ang) * r * 0.64);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.36, cy - r * 0.42);
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bronze;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('ruin_clock_dial', clockBezel, clockMat, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
    });

    makeStrutBetween('belfry_joist_intact', [pierOffset, belfryBaseY + 0.36 * S, pierOffset], [pierOffset, belfryBaseY + 0.36 * S, -pierOffset], 0.09 * S, matTimber, { parent: animGroup, embed: 0.12 * S });
    makeStrutBetween('belfry_joist_snapped', [pierOffset, belfryBaseY + 0.44 * S, 0.12 * S], [-pierOffset * 0.72, belfryBaseY + 0.10 * S, -0.36 * S], 0.08 * S, matTimber, { parent: animGroup, embed: 0.10 * S });

    let topAnchorY = pierTopYMap.fl + 0.86 * S;

    if (L.hasBellAndSpire) {
        const yokeY = belfryBaseY + L.belfryH * 0.60;
        const primaryBeam = makeStrutBetween(
            'belfry_yoke_spine',
            [pierOffset, yokeY + 0.12 * S, pierOffset],
            [pierOffset, yokeY + 0.08 * S, -pierOffset],
            0.12 * S, matTimber, { parent: animGroup, embed: 0.14 * S }
        );
        const crossBeam = makeStrutBetween(
            'belfry_bell_yoke',
            [pierOffset, yokeY + 0.08 * S, 0.06 * S],
            [-pierOffset, yokeY - 0.08 * S, pierOffset],
            0.11 * S, matTimber, { parent: animGroup, embed: 0.16 * S }
        );
        markNamedPart(primaryBeam);
        markNamedPart(crossBeam);

        const bellAnchorX = 0.04 * S;
        const bellAnchorY = yokeY;
        const bellAnchorZ = pierOffset * 0.48;

        for (const [si, dx] of [[1, -0.18 * S], [2, 0.18 * S]]) {
            makeStrutBetween(
                `bell_hanger_strap_${si}`,
                [bellAnchorX + dx, bellAnchorY + 0.02 * S, bellAnchorZ],
                [bellAnchorX + dx * 0.72, bellAnchorY - 0.32 * S, bellAnchorZ],
                0.028 * S, matIron, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const bellPairs = [
            [0, -0.82 * S], [L.rBell * 1.02, -0.82 * S], [L.rBell * 1.08, -0.74 * S],
            [L.rBell * 0.88, -0.58 * S], [L.rBell * 0.70, -0.28 * S], [L.rBell * 0.62, -0.02 * S],
            [L.rBell * 0.46, 0.16 * S], [L.rBell * 0.24, 0.24 * S], [0, 0.26 * S]
        ];
        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPairs, 20));
        const bellMesh = markNamedPart(makeMesh('cathedral_bronze_bell', bellGeo, matBronze));
        bellMesh.position.set(bellAnchorX, bellAnchorY - 0.48 * S, bellAnchorZ);
        bellMesh.rotation.set(0.10, 0.18, 0.24);
        animGroup.add(bellMesh);

        const clapperBall = makeMesh('cathedral_bell_clapper', new THREE.SphereGeometry(0.12 * S, 10, 8), matIron);
        clapperBall.position.set(bellAnchorX + 0.20 * S, bellAnchorY - 1.24 * S, bellAnchorZ - 0.06 * S);
        animGroup.add(clapperBall);
        makeStrutBetween('bell_clapper_rod', [bellAnchorX + 0.04 * S, bellAnchorY - 0.62 * S, bellAnchorZ], [bellAnchorX + 0.20 * S, bellAnchorY - 1.22 * S, bellAnchorZ - 0.06 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        const spireBaseY = belfryBaseY + L.belfryH * 0.90;
        const spireX = pierOffset * 0.78;
        const spireBase = markNamedPart(makeMesh('spire_shattered_base', makeRoundedBox(1.36 * S, 0.46 * S, L.belfryW * 0.86, 0.06 * S, 2, 2.5), matDarkStone));
        spireBase.position.set(spireX, spireBaseY + 0.18 * S, 0);
        animGroup.add(spireBase);

        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.92 * S, L.spireH, 4)));
        spireGeo.rotateY(Math.PI * 0.25);
        const spireMesh = markNamedPart(makeMesh('spire_shattered_crown', spireGeo, matSlate));
        spireMesh.position.set(spireX - 0.04 * S, spireBaseY + 0.36 * S + L.spireH * 0.5, 0.04 * S);
        spireMesh.rotation.set(0.04, 0, -0.09);
        animGroup.add(spireMesh);
        spireGeo.dispose();

        const crossBaseY = spireBaseY + 0.36 * S + L.spireH;
        const crossStem = makeMesh('spire_cross_stem', makeRoundedBox(0.08 * S, 0.96 * S, 0.08 * S, 0.015 * S, 1, 2.5), matIron);
        crossStem.position.set(spireX - 0.16 * S, crossBaseY + 0.38 * S, 0.08 * S);
        crossStem.rotation.z = -0.14;
        const crossBar = makeMesh('spire_cross_arm', makeRoundedBox(0.58 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5), matIron);
        crossBar.position.set(spireX - 0.20 * S, crossBaseY + 0.58 * S, 0.08 * S);
        crossBar.rotation.z = -0.14;
        animGroup.add(crossStem, crossBar);

        const lanternCage = makeMesh('belfry_lantern_cage', makeRoundedBox(0.32 * S, 0.44 * S, 0.32 * S, 0.04 * S, 1, 2.5), matIron);
        lanternCage.position.set(pierOffset, belfryBaseY + L.belfryH * 0.40, pierOffset + 0.42 * S);
        const lanternCore = makeMesh('belfry_lantern_glow', new THREE.SphereGeometry(0.11 * S, 8, 6), matGlow, false);
        lanternCore.position.set(pierOffset, belfryBaseY + L.belfryH * 0.40, pierOffset + 0.42 * S);
        makeStrutBetween('belfry_lantern_arm', [pierOffset, belfryBaseY + L.belfryH * 0.48, pierOffset + 0.12 * S], [pierOffset, belfryBaseY + L.belfryH * 0.48, pierOffset + 0.44 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.05 * S });
        animGroup.add(lanternCage, lanternCore);

        topAnchorY = crossBaseY + 0.92 * S;
    }

    if (L.hasRubbleAndVines) {
        const rubbleMoundGeo = makeFaceted(makeImplicitBlob([
            { pos: [0, 0.24 * S, 0], r: 0.58 * S },
            { pos: [-0.42 * S, 0.16 * S, 0.28 * S], r: 0.44 * S },
            { pos: [0.34 * S, 0.18 * S, -0.30 * S], r: 0.42 * S },
            { pos: [-0.14 * S, 0.46 * S, -0.10 * S], r: 0.32 * S }
        ], { resolution: 14, blend: 0.18 * S, noiseAmp: 0.04 * S, seed: 41 }));
        const rubbleMound = markNamedPart(makeMesh('ruin_rubble_mound_main', rubbleMoundGeo, matDarkStone));
        rubbleMound.position.set(-L.baseW * 0.56, wallBaseY - 0.06 * S, -L.baseW * 0.32);
        animGroup.add(rubbleMound);

        const blockSpecs = [
            [-L.baseW * 0.58, wallBaseY + 0.16 * S, L.baseW * 0.26, 0.56 * S, 0.36 * S, 0.44 * S, 0.14, 0.42, -0.22],
            [-L.baseW * 0.46, wallBaseY + 0.14 * S, L.baseW * 0.52, 0.48 * S, 0.30 * S, 0.38 * S, -0.12, -0.58, 0.18],
            [-L.baseW * 0.18, wallBaseY + 0.14 * S, -L.baseW * 0.58, 0.62 * S, 0.32 * S, 0.42 * S, 0.08, 0.72, -0.14]
        ];
        for (const [bi, [bx, by, bz, bw, bh, bd, rx, ry, rz]] of blockSpecs.entries()) {
            const blk = makeMesh(`ruin_fallen_block_${bi + 1}`, makeFaceted(makeRoundedBox(bw, bh, bd, 0.04 * S, 1, 2.4)), bi % 2 === 0 ? matStone : matDarkStone);
            blk.position.set(bx, by, bz);
            blk.rotation.set(rx, ry, rz);
            animGroup.add(blk);
        }

        const shardPts = [[-0.44 * S, 0], [-0.32 * S, 0.42 * S], [0.18 * S, 0.56 * S], [0.46 * S, 0.24 * S], [0.32 * S, 0]];
        const archShard = makeMesh('ruin_fallen_arch_shard', makeFaceted(makeBeveledExtrude(shardPts, 0.26 * S, 0.03 * S)), matStone);
        archShard.position.set(-L.baseW * 0.52, wallBaseY + 0.22 * S, -0.02 * S);
        archShard.rotation.set(-0.42, 0.54, 0.26);
        animGroup.add(archShard);

        const mossGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.15 });
        const mossCoords = [
            [L.baseW * 0.46, wallBaseY + 0.16 * S, L.baseW * 0.52],
            [-L.baseW * 0.48, wallBaseY + 0.20 * S, L.baseW * 0.46],
            [L.baseW * 0.52, wallBaseY + 0.18 * S, -L.baseW * 0.38],
            [-pierOffset, pierTopYMap.br + 0.04 * S, -pierOffset]
        ];
        for (const [mi, [mx, my, mz]] of mossCoords.entries()) {
            const moss = makeMesh(`ruin_moss_clump_${mi + 1}`, mossGeo, matMoss);
            moss.position.set(mx, my, mz);
            moss.rotation.y = (rand() - 0.5) * 1.4;
            animGroup.add(moss);
        }
        mossGeo.dispose();

        const vinePts = [
            [L.baseW * 0.49, wallBaseY + 0.12 * S, L.baseW * 0.18],
            [L.baseW * 0.51, wallBaseY + L.lowerH * 0.34, L.baseW * 0.26],
            [L.baseW * 0.48, wallBaseY + L.lowerH * 0.72, L.baseW * 0.08],
            [L.baseW * 0.45, midY + 0.24 * S, -L.baseW * 0.12]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.09 * S, 0.075 * S, 0.06 * S, 0.035 * S], 18, 7);
        animGroup.add(makeMesh('ruin_climbing_vine', vineGeo, matMoss));

        const brazierBase = markNamedPart(makeMesh('ruin_courtyard_brazier', makeRoundedBox(0.54 * S, 0.78 * S, 0.54 * S, 0.06 * S, 1, 2.5, 0.76), matDarkStone));
        placeOnPlinth(brazierBase, plinth, { xRatio: 0.74, zRatio: 0.74, margin: 0.22 * S, embed: 0.04 * S });
        animGroup.add(brazierBase);
        const brazierBowl = makeMesh('ruin_brazier_bowl', makeLatheProfile([[0, 0], [0.24 * S, 0.02 * S], [0.34 * S, 0.24 * S], [0.26 * S, 0.24 * S], [0.16 * S, 0.08 * S], [0, 0.08 * S]], 12), matIron);
        brazierBowl.position.set(brazierBase.position.x, brazierBase.position.y + 0.38 * S, brazierBase.position.z);
        const brazierEmber = makeMesh('ruin_brazier_ember', makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleY: 0.72 }), matGlow, false);
        brazierEmber.position.set(brazierBase.position.x, brazierBase.position.y + 0.54 * S, brazierBase.position.z);
        animGroup.add(brazierBowl, brazierEmber);
    }

    addSocket('front_entry', animGroup, [0, wallBaseY + 0.04 * S, L.baseW * 0.5 + 0.72 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.baseW * 0.52, wallBaseY + 1.85 * S, L.baseW * 0.44], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, terrace], { name: 'col_ruin_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lowerShaft, { name: 'col_ruin_lower_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([belfryDeck, frontArch, leftArch], { name: 'col_ruin_belfry', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}