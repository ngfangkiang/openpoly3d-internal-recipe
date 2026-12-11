// Asset: square_stone_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular square stone archway with stepped corbels, masonry relief, and optional iron sconces.

export const meta = {
    id: 'square_stone_arch',
    name: 'Square Stone Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['dungeon', 'stone', 'arch', 'square_arch', 'modular', 'masonry', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_granite', options: ['weathered_granite', 'sandstone_citadel', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archWidth: { type: 'number', group: 'proportion', default: 1.16, min: 1.0, max: 1.24, step: 0.08 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cornice', options: ['cornice', 'crenellated', 'stepped_capstone'] },
        hasTorchSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Square Arch',
            values: { colorway: 'weathered_granite', accentColor: '', wallHeight: 3.0, archWidth: 1.16, topTrimStyle: 'cornice', hasTorchSconce: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Arch',
            values: { colorway: 'weathered_granite', accentColor: '', wallHeight: 2.6, archWidth: 1.0, topTrimStyle: 'cornice', hasTorchSconce: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Crenellated Arch',
            values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, archWidth: 1.24, topTrimStyle: 'crenellated', hasTorchSconce: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Archway',
            values: { colorway: 'weathered_granite', accentColor: '#FF9E2C', wallHeight: 3.0, archWidth: 1.08, topTrimStyle: 'stepped_capstone', hasTorchSconce: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Stepped Arch',
            values: { colorway: 'mossy_crypt', accentColor: '#3FB950', wallHeight: 3.2, archWidth: 1.24, topTrimStyle: 'stepped_capstone', hasTorchSconce: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_ashlar_wall', 'dungeon_iron_portcullis', 'stone_wall_brazier', 'dungeon_cobble_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_granite', 'sandstone_citadel', 'mossy_crypt'], 'weathered_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archWidth = clamp(options.archWidth, 1.0, 1.24, 1.16);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'crenellated', 'stepped_capstone'], 'cornice');
    const hasTorchSconce = options.hasTorchSconce !== undefined ? Boolean(options.hasTorchSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archWidth, topTrimStyle, hasTorchSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        weathered_granite: { stone: '#737B87', trim: '#515864', accentStone: '#868F9C', iron: '#353C46', brass: '#C49A4A', flame: '#FF9E2C' },
        sandstone_citadel: { stone: '#C4A87E', trim: '#8F7552', accentStone: '#D4BC96', iron: '#3C3F47', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_crypt: { stone: '#617066', trim: '#434F47', accentStone: '#738579', iron: '#2E353C', brass: '#A98A48', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        archW: archWidth,
        pierW: (2.0 - archWidth) * 0.5,
        dadoH: 0.44,
        dadoCapH: 0.06,
        corniceH: 0.20,
        lintelBotY: Math.min(wallHeight - 0.72, 2.08),
        lintelH: 0.24,
        pilasterW: 0.12,
        corbelW: 0.16,
        corbelH: 0.22,
        sillH: 0.045,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matAccentStone = makeMat('mat_arch_accent_stone', 'stone_mineral', {
        color: pal.accentStone,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_arch_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matKeystoneDecal = makeCanvasDecal('mat_keystone_sigil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.accentStone,
            accentColor: flameHex,
            transparentBg: true
        });
    }, {
        size: 256,
        roughness: 0.72,
        metalness: 0.08,
        alphaTest: 0.25,
        transparent: true,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: flameHex,
        nightEmissiveIntensity: nightMode ? 0.55 : 0.0,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_accent_stone) matByName.mat_arch_accent_stone.color.set(p.accentStone);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_flame) {
            matByName.mat_arch_flame.color.set(f);
            setDayEmissive(matByName.mat_arch_flame, f, 0.32);
            setNightEmissive(matByName.mat_arch_flame, f, 1.55);
        }
        if (matByName.mat_keystone_sigil) {
            setDayEmissive(matByName.mat_keystone_sigil, '#000000', 0.0);
            setNightEmissive(matByName.mat_keystone_sigil, f, 0.55);
        }
    });

    const pierNodesL = [];
    const pierNodesR = [];
    const topNodes = [];

    const pierGeo = makeRoundedBox(L.pierW, L.lintelBotY, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.072, 0.014, 1, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.018, L.dadoCapH, L.wallD + 0.052, 0.010, 1, L.smooth));
    const pilasterH = L.lintelBotY - L.dadoH - L.dadoCapH;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.056, 0.012, 1, L.smooth));

    const corbelPts = [
        [0, 0],
        [L.corbelW, 0],
        [L.corbelW, -L.corbelH * 0.36],
        [L.corbelW * 0.56, -L.corbelH * 0.58],
        [L.corbelW * 0.42, -L.corbelH],
        [0, -L.corbelH]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.wallD + 0.036, 0.010, { axis: 'z', cornerRadius: 0.008 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.lintelBotY * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`arch_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matAccentStone);
        dadoCap.position.set(pierX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const pilasterX = sgn * (L.archW * 0.5 + L.pilasterW * 0.5);
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + L.dadoCapH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const corbel = markNamedPart(makeMesh(`arch_corbel_${tag}`, corbelGeo, matTrim));
        corbel.position.set(sgn * (L.archW * 0.5 + 0.01), L.lintelBotY + 0.005, 0);
        if (sgn > 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);

        if (sgn > 0) {
            pierNodesL.push(pier, dado, pilaster);
        } else {
            pierNodesR.push(pier, dado, pilaster);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    corbelGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archW - 0.012, L.sillH, L.wallD + 0.024, 0.008, 1, L.smooth));
    const sill = markNamedPart(makeMesh('arch_threshold_sill', sillGeo, matTrim));
    sill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sill);
    sillGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.lintelBotY;
    const headerGeo = makeRoundedBox(L.wallW, headerH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const header = markNamedPart(makeMesh('arch_header', headerGeo, matStone));
    header.position.set(0, L.lintelBotY + headerH * 0.5, 0);
    animGroup.add(header);
    topNodes.push(header);
    headerGeo.dispose();

    const lintelW = Math.min(L.archW + L.pilasterW * 2.0 + 0.16, 1.94);
    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(lintelW, L.lintelH, L.wallD + 0.068, 0.014, 1, L.smooth));
    const lintel = markNamedPart(makeMesh('arch_lintel_beam', lintelGeo, matTrim));
    lintel.position.set(0, L.lintelBotY + L.lintelH * 0.5, 0);
    animGroup.add(lintel);
    topNodes.push(lintel);
    lintelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.15], [0.14, 0.15], [0.095, -0.15], [-0.095, -0.15]],
        L.wallD + 0.104,
        0.012,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matAccentStone));
    keystone.position.set(0, L.lintelBotY + L.lintelH * 0.52, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('arch_keystone_sigil_decal', keystone, matKeystoneDecal, [0.16, 0.18], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.lintelH + 0.03, L.wallD + 0.084, 0.010, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulder = makeMesh(`arch_lintel_shoulder_${tag}`, shoulderGeo, matAccentStone);
        shoulder.position.set(sgn * (L.archW * 0.5 + 0.04), L.lintelBotY + L.lintelH * 0.5, 0);
        animGroup.add(shoulder);
    }
    shoulderGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, L.lintelH + 0.05, 0.024, 0.006, 1, 2.8));
    const rRivet = 0.014;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.016, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const clampX = sgn * (L.archW * 0.5 - 0.14);
            const clampZ = zSgn * (L.wallD * 0.5 + 0.040);
            const clampMesh = makeMesh(`arch_iron_clamp_${tag}_${zTag}`, clampGeo, matIron);
            clampMesh.position.set(clampX, L.lintelBotY + L.lintelH * 0.5, clampZ);
            animGroup.add(clampMesh);

            for (const [ri, ry] of [[-1, -0.08], [1, 0.08]]) {
                const rivet = makeMesh(`arch_clamp_rivet_${tag}_${zTag}_${ri > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(clampX, L.lintelBotY + L.lintelH * 0.5 + ry, clampZ + zSgn * 0.012);
                animGroup.add(rivet);
            }
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const cornice = markNamedPart(makeMesh('arch_cornice', corniceGeo, matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    topNodes.push(cornice);
    corniceGeo.dispose();

    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.068, 0.048, 0.008, 1, L.smooth));
    const dentilXs = [-0.76, -0.46, -0.15, 0.15, 0.46, 0.76];
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < dentilXs.length; i++) {
            const dentil = makeMesh(`arch_dentil_${zTag}_${i + 1}`, dentilGeo, matAccentStone);
            dentil.position.set(dentilXs[i], L.wallH - L.corniceH - 0.032, zSgn * (L.wallD * 0.5 + 0.016));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    if (topTrimStyle === 'crenellated') {
        const merlonW = 0.42;
        const merlonH = 0.24;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, L.wallD + 0.042, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.036, 0.045, L.wallD + 0.068, 0.010, 1, L.smooth));
        for (const [mi, mx] of [[1, -0.68], [2, 0], [3, 0.68]]) {
            const merlon = markNamedPart(makeMesh(`arch_merlon_${mi}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + merlonH * 0.5 - 0.012, 0);
            const cap = makeMesh(`arch_merlon_cap_${mi}`, merlonCapGeo, matTrim);
            cap.position.set(mx, L.wallH + merlonH + 0.010, 0);
            animGroup.add(merlon, cap);
            topNodes.push(merlon);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'stepped_capstone') {
        const tier1Geo = bakeConvexEdgeHighlight(makeRoundedBox(1.68, 0.11, L.wallD + 0.054, 0.012, 1, L.smooth));
        const tier2Geo = bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.10, L.wallD + 0.024, 0.012, 1, L.smooth));
        const tier1 = markNamedPart(makeMesh('arch_capstone_tier_1', tier1Geo, matStone));
        tier1.position.set(0, L.wallH + 0.045, 0);
        const tier2 = markNamedPart(makeMesh('arch_capstone_tier_2', tier2Geo, matAccentStone));
        tier2.position.set(0, L.wallH + 0.145, 0);
        animGroup.add(tier1, tier2);
        topNodes.push(tier1, tier2);
        tier1Geo.dispose();
        tier2Geo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.052, 0], [0.044, 0.04], [0.022, 0.09], [0.034, 0.13], [0, 0.17]
        ], 8));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const finial = makeMesh(`arch_capstone_finial_${tag}`, finialGeo, matIron);
            finial.position.set(sgn * 0.44, L.wallH + 0.19, 0);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    } else {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.068, L.wallD + 0.036, 0.012, 1, L.smooth));
        const coping = markNamedPart(makeMesh('arch_attic_coping', copingGeo, matAccentStone));
        coping.position.set(0, L.wallH + 0.024, 0);
        animGroup.add(coping);
        topNodes.push(coping);
        copingGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.095, 0.024, 0.008, 1, 2.8));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const plate = makeMesh(`arch_tie_plate_${tag}_${zTag}`, plateGeo, matIron);
                plate.position.set(sgn * 0.74, L.lintelBotY + headerH * 0.56, zSgn * (L.wallD * 0.5 + 0.008));
                plate.rotation.z = Math.PI * 0.25;
                animGroup.add(plate);
            }
        }
        plateGeo.dispose();
    }

    const ashlarSpecs = [
        { x: -0.82, y: 0.92, z: 1, w: 0.20, h: 0.13 },
        { x: 0.80, y: 1.38, z: 1, w: 0.22, h: 0.12 },
        { x: -0.78, y: 1.78, z: 1, w: 0.18, h: 0.13 },
        { x: 0.82, y: 0.84, z: -1, w: 0.20, h: 0.13 },
        { x: -0.80, y: 1.44, z: -1, w: 0.22, h: 0.12 },
        { x: 0.36, y: L.lintelBotY + headerH * 0.62, z: -1, w: 0.26, h: 0.12 }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const clampedX = Math.max(-0.92 + sp.w * 0.5, Math.min(0.92 - sp.w * 0.5, sp.x));
        const relief = 0.014 + (rand() * 0.008);
        const aGeo = makeRoundedBox(sp.w, sp.h, relief * 2.0, 0.007, 1, L.smooth);
        const aMesh = makeMesh(`arch_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matAccentStone : matTrim);
        aMesh.position.set(clampedX, sp.y, sp.z * (L.wallD * 0.5 + relief * 0.45));
        aMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    if (hasTorchSconce) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.20, 0.024, 0.008, 1, 2.8));
        const armGeo = makeTaperedTube(
            [[0, -0.05, 0], [0, -0.02, 0.075], [0, 0.04, 0.125]],
            [0.016, 0.013, 0.015],
            8,
            6
        );
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.024, 0], [0.048, 0.055], [0.064, 0.115], [0.054, 0.122], [0, 0.105]
        ], 10));
        const collarGeo = new THREE.TorusGeometry(0.058, 0.009, 6, 12);
        collarGeo.rotateX(Math.PI * 0.5);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));

        const sconceXAbs = Math.min(0.84, L.archW * 0.5 + L.pierW * 0.52);
        const sconceY = Math.min(L.lintelBotY - 0.36, 1.56);
        const sconceZ = L.wallD * 0.5 + 0.006;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * sconceXAbs;
            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(sx, sconceY, sconceZ);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sconceY, sconceZ + 0.006);

            const cup = markNamedPart(makeMesh(`sconce_brazier_${tag}`, cupGeo, matIron));
            cup.position.set(sx, sconceY + 0.032, sconceZ + 0.131);

            const collar = makeMesh(`sconce_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(sx, sconceY + 0.135, sconceZ + 0.131);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sconceY + 0.185, sconceZ + 0.131);
            flame.scale.set(0.88, 1.38, 0.88);

            animGroup.add(plate, arm, cup, collar, flame);
        }
        backplateGeo.dispose();
        armGeo.dispose();
        cupGeo.dispose();
        collarGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodesL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodesR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(topNodes, { name: 'col_lintel_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}