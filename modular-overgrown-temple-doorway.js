// Asset: modular_overgrown_temple_doorway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m overgrown temple doorway with hinged double doors, recessed vestibule, and variable foliage/pediment trim.
// Strict 2.000m grid lock (alignMode: 'locked', flat X mating faces, shared aoYRange, zero overhang).

export const meta = {
    id: 'modular_overgrown_temple_doorway',
    name: 'Modular Overgrown Temple Doorway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'overgrown_ruin'],
    sceneTags: ['temple', 'overgrown', 'doorway', 'ruin', 'modular', 'dungeon', 'vine', 'moss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_moss', options: ['jade_moss', 'sunbaked_sandstone', 'obsidian_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        vineDensity: { type: 'select', group: 'structure', default: 'lush', options: ['lush', 'sparse', 'bare'] },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_pediment', options: ['stepped_pediment', 'broken_ruin', 'flat_cornice'] },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jade Moss Temple Gate',
            values: { colorway: 'jade_moss', accentColor: '', wallHeight: 3.0, vineDensity: 'lush', topTrimStyle: 'stepped_pediment', openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Sandstone Portal',
            values: { colorway: 'sunbaked_sandstone', accentColor: '', wallHeight: 2.6, vineDensity: 'bare', topTrimStyle: 'flat_cornice', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Sanctuary Gate',
            values: { colorway: 'jade_moss', accentColor: '', wallHeight: 3.4, vineDensity: 'lush', topTrimStyle: 'stepped_pediment', openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Sanctum Night',
            values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', wallHeight: 3.0, vineDensity: 'sparse', topTrimStyle: 'stepped_pediment', openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Broken Ruin Overgrown Arch',
            values: { colorway: 'sunbaked_sandstone', accentColor: '#FF9E2C', wallHeight: 3.2, vineDensity: 'lush', topTrimStyle: 'broken_ruin', openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_overgrown_temple_wall',
        'modular_overgrown_temple_corner',
        'overgrown_temple_brazier',
        'ancient_jade_guardian_statue'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeGroundFoliageClump, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_moss', 'sunbaked_sandstone', 'obsidian_sanctum'], 'jade_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const vineDensity = pick(options.vineDensity, ['lush', 'sparse', 'bare'], 'lush');
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_pediment', 'broken_ruin', 'flat_cornice'], 'stepped_pediment');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, vineDensity, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        jade_moss: {
            stone: '#737D76',
            trim: '#4F5B54',
            wood: '#6B482B',
            bronze: '#B8924A',
            moss: '#4D8E46',
            vine: '#3B6E3A',
            glow: '#3FF5B5',
            motifBg: '#46524B'
        },
        sunbaked_sandstone: {
            stone: '#C6A97E',
            trim: '#91744F',
            wood: '#734B28',
            bronze: '#C89B4B',
            moss: '#5D9142',
            vine: '#4A6E34',
            glow: '#FF9E2C',
            motifBg: '#7C6242'
        },
        obsidian_sanctum: {
            stone: '#4B525E',
            trim: '#323844',
            wood: '#4A3324',
            bronze: '#A88952',
            moss: '#366B54',
            vine: '#294D3E',
            glow: '#00E5FF',
            motifBg: '#282D38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        doorW: 1.12,
        doorH: 1.98,
        thresholdH: 0.06,
        leafGap: 0.012,
        leafThick: 0.066,
        pilasterW: 0.15,
        rKnocker: 0.052,
        rRivet: 0.013,
        rBrazier: 0.095,
        sidePierW: (2.0 - 1.12) * 0.5,
        leafW: (1.12 - 0.08 - 0.012) * 0.5
    });

    const matStone = makeMat('mat_temple_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_temple_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matMoss = makeMat('mat_temple_moss', 'organic_skin', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.0,
        microTexture: true,
        microKind: 'bark'
    });
    const matVine = makeMat('mat_temple_vine', 'wood_natural', {
        color: pal.vine,
        roughness: 0.78,
        metalness: 0.0,
        microTexture: true,
        microKind: 'bark'
    });
    const matGlow = makeMat('mat_relic_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const glyphDecalMat = makeCanvasDecal('mat_temple_glyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.motifBg,
            primaryColor: pal.bronze,
            accentColor: glowHex,
            transparentBg: true
        });
    }, {
        size: 256,
        roughness: 0.62,
        metalness: 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_temple_stone) matByName.mat_temple_stone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_wood) matByName.mat_temple_wood.color.set(p.wood);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_moss) matByName.mat_temple_moss.color.set(p.moss);
        if (matByName.mat_temple_vine) matByName.mat_temple_vine.color.set(p.vine);
        if (matByName.mat_relic_glow) {
            matByName.mat_relic_glow.color.set(g);
            setDayEmissive(matByName.mat_relic_glow, g, 0.35);
            setNightEmissive(matByName.mat_relic_glow, g, 1.65);
        }
        if (matByName.mat_temple_glyph_decal) {
            setDayEmissive(matByName.mat_temple_glyph_decal, g, 0.12);
            setNightEmissive(matByName.mat_temple_glyph_decal, g, 0.75);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 2, 2.5));
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.012, 0.056, L.wallD + 0.068, 0.012, 2, 2.4));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.doorH - 0.08, L.wallD + 0.056, 0.014, 2, 2.5));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.11, L.wallD + 0.092, 0.014, 2, 2.4));
    const pilCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.022, 0.042, L.wallD + 0.074, 0.010, 1, 2.6));

    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.008, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(pierX - sgn * 0.006, L.dadoH + 0.024, 0);
        animGroup.add(dadoCap);

        const pilX = sgn * (L.doorW * 0.5 + L.pilasterW * 0.5 + 0.01);
        const pilaster = markNamedPart(makeMesh(`temple_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, L.doorH * 0.5, 0);
        animGroup.add(pilaster);

        const pilCap = makeMesh(`pilaster_capital_${tag}`, pilCapGeo, matStone);
        pilCap.position.set(pilX, L.doorH - 0.02, 0);
        animGroup.add(pilCap);

        const pilCollar = makeMesh(`pilaster_collar_${tag}`, pilCollarGeo, matBronze);
        pilCollar.position.set(pilX, L.doorH - 0.11, 0);
        animGroup.add(pilCollar);

        const runeBar = makeMesh(`pilaster_rune_${tag}`, makeRoundedBox(0.036, 0.24, 0.018, 0.006, 1, 2.5), matGlow, false);
        runeBar.position.set(pilX, 1.24, L.wallD * 0.5 + 0.032);
        animGroup.add(runeBar);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    pilCapGeo.dispose();
    pilCollarGeo.dispose();

    const threshold = markNamedPart(makeMesh(
        'door_threshold_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.08, L.thresholdH, L.wallD + 0.14, 0.014, 2, 2.5)),
        matTrim
    ));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh(
        'temple_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.42, 0.20, L.wallD + 0.10, 0.016, 2, 2.4)),
        matTrim
    ));
    lintelBeam.position.set(0, L.doorH + 0.11, 0);
    animGroup.add(lintelBeam);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.16, 0.17], [0.16, 0.17], [0.11, -0.15], [-0.11, -0.15]],
        L.wallD + 0.13,
        0.014,
        { axis: 'z', cornerRadius: 0.014 }
    ));
    const keystone = markNamedPart(makeMesh('temple_arch_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.doorH + 0.13, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const keystoneGem = makeMesh('keystone_relic_core', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matGlow, false);
    keystoneGem.scale.set(0.85, 1.35, 0.55);
    keystoneGem.position.set(0, L.doorH + 0.13, L.wallD * 0.5 + 0.078);
    animGroup.add(keystoneGem);

    mountSurfaceDecal('decal_front_lintel_glyph_l', lintelBeam, glyphDecalMat, [0.16, 0.14], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [-0.42, 0],
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_front_lintel_glyph_r', lintelBeam, glyphDecalMat, [0.16, 0.14], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0.42, 0],
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_back_header_glyph', headerMesh, glyphDecalMat, [0.34, 0.26], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const ashlarSpecs = [
        [-0.80, 0.92, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.78, 1.44, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [-0.76, 2.08, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.80, 0.88, -L.wallD * 0.5 - 0.008, 0.22, 0.14],
        [-0.78, 1.56, -L.wallD * 0.5 - 0.008, 0.24, 0.14],
        [0.74, 2.12, -L.wallD * 0.5 - 0.008, 0.20, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.026, 0.008, 1, 2.4), i % 2 === 0 ? matTrim : matStone);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = makeRoundedBox(0.11, 0.068, L.wallD + 0.098, 0.008, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const dx = -0.825 + i * 0.33;
        const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matStone);
        dentil.position.set(dx, L.wallH - L.corniceH - 0.024, 0);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    if (topTrimStyle === 'stepped_pediment') {
        const ped1 = markNamedPart(makeMesh(
            'pediment_tier_1',
            bakeConvexEdgeHighlight(makeRoundedBox(1.48, 0.14, L.wallD + 0.04, 0.014, 2, 2.4)),
            matStone
        ));
        ped1.position.set(0, L.wallH + 0.065, 0);
        animGroup.add(ped1);

        const ped2 = markNamedPart(makeMesh(
            'pediment_tier_2',
            bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.12, L.wallD, 0.014, 2, 2.4)),
            matTrim
        ));
        ped2.position.set(0, L.wallH + 0.19, 0);
        animGroup.add(ped2);

        const crest = makeMesh('pediment_bronze_crest', bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.14, 0.0], [0.14, 0.0], [0.06, 0.16], [0.0, 0.21], [-0.06, 0.16]],
            0.056,
            0.010,
            { axis: 'z', cornerRadius: 0.010 }
        )), matBronze);
        crest.position.set(0, L.wallH + 0.24, 0.02);
        animGroup.add(crest);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.74;
            const bz = L.wallD * 0.5 + 0.085;
            const bracket = makeMesh(`brazier_bracket_${tag}`, makeRoundedBox(0.075, 0.18, 0.14, 0.012, 1, 2.5), matBronze);
            bracket.position.set(bx, 1.72, bz - 0.03);
            const bowl = makeMesh(`brazier_bowl_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rBrazier * 2.0, 0.095, L.rBrazier * 2.0, 0.024, 2, 2.3, 1.25)), matBronze);
            bowl.position.set(bx, 1.84, bz + 0.01);
            const ember = makeMesh(`brazier_flame_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.058, 0)), matGlow, false);
            ember.scale.set(0.85, 1.35, 0.85);
            ember.position.set(bx, 1.94, bz + 0.01);
            animGroup.add(bracket, bowl, ember);
        }
    } else if (topTrimStyle === 'broken_ruin') {
        const ruinL = markNamedPart(makeMesh(
            'ruin_crown_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.17, L.wallD + 0.02, 0.016, 2, 2.4)),
            matStone
        ));
        ruinL.position.set(0.42, L.wallH + 0.075, 0);
        ruinL.rotation.z = 0.045;
        animGroup.add(ruinL);

        const ruinR = markNamedPart(makeMesh(
            'ruin_crown_r',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.11, L.wallD - 0.02, 0.014, 2, 2.4)),
            matTrim
        ));
        ruinR.position.set(-0.56, L.wallH + 0.045, -0.01);
        ruinR.rotation.z = -0.065;
        animGroup.add(ruinR);

        const rubble = markNamedPart(makeMesh(
            'rubble_fallen_block',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.18, 0.22, 0.022, 2, 2.4)),
            matStone
        ));
        rubble.position.set(-0.74, 0.088, L.wallD * 0.5 + 0.11);
        rubble.rotation.set(0.05, 0.34, -0.06);
        animGroup.add(rubble);
    }

    const vestibule = markNamedPart(makeMesh(
        'gate_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH - L.thresholdH, 0.24, 0.06, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.thresholdH + (L.doorH - L.thresholdH) * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const doorLeafH = L.doorH - L.thresholdH - 0.04;
    const doorLeafY = L.thresholdH + doorLeafH * 0.5 + 0.01;
    const doorOffs = [];

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.88, 0.068, L.leafThick + 0.024, 0.010, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const knockerRingGeo = new THREE.TorusGeometry(L.rKnocker, 0.013, 6, 14);

    for (const sgn of [-1, 1]) {
        const isLeft = sgn < 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = sgn * (L.doorW * 0.5 - 0.035);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, 0, L.wallD * 0.5 - 0.048], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const openAngle = isLeft ? -openAmount * 1.45 : openAmount * 1.45;
        const off = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });
        doorOffs.push({ tag, off });

        const dirX = isLeft ? 1 : -1;
        const leafCenterX = dirX * (L.leafW * 0.5 + 0.004);

        const leaf = markNamedPart(makeMesh(
            `temple_door_leaf_${tag}`,
            makeRoundedBox(L.leafW, doorLeafH, L.leafThick, 0.012, 2, 2.5),
            matWood
        ));
        leaf.position.set(leafCenterX, doorLeafY, 0);
        off.add(leaf);

        const innerPanel = makeMesh(
            `door_carved_panel_${tag}`,
            makeRecessedPanel(L.leafW * 0.74, doorLeafH * 0.36, 0.028, 0.036, 0.016, 0.006),
            matWood
        );
        innerPanel.position.set(leafCenterX, doorLeafY + 0.32, L.leafThick * 0.5 + 0.004);
        off.add(innerPanel);

        for (const [si, sy] of [[1, 0.42], [2, 1.54]]) {
            const strap = makeMesh(`door_bronze_strap_${tag}_${si}`, strapGeo, matBronze);
            strap.position.set(leafCenterX, sy, 0);
            off.add(strap);

            for (const rxFrac of [0.22, 0.78]) {
                const rivet = makeMesh(`door_rivet_${tag}_${si}_${rxFrac > 0.5 ? 'b' : 'a'}`, rivetGeo, matBronze);
                rivet.position.set(dirX * (L.leafW * rxFrac), sy, L.leafThick * 0.5 + 0.014);
                off.add(rivet);
            }
        }

        const knockerX = dirX * (L.leafW * 0.78);
        const knockerPlate = makeMesh(`door_knocker_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.11, 0.028, 0.014, 2, 2.4)), matBronze);
        knockerPlate.position.set(knockerX, 0.98, L.leafThick * 0.5 + 0.010);
        const knockerRing = makeMesh(`door_knocker_ring_${tag}`, knockerRingGeo, matBronze);
        knockerRing.position.set(knockerX, 0.94, L.leafThick * 0.5 + 0.030);
        off.add(knockerPlate, knockerRing);
    }
    strapGeo.dispose();
    rivetGeo.dispose();
    knockerRingGeo.dispose();

    if (vineDensity !== 'bare') {
        const vineLeftPts = [
            [-0.86, 0.02, L.wallD * 0.5 + 0.02],
            [-0.76, 0.68, L.wallD * 0.5 + 0.036],
            [-0.68, 1.48, L.wallD * 0.5 + 0.044],
            [-0.58, L.doorH + 0.14, L.wallD * 0.5 + 0.068],
            [-0.12, L.doorH + 0.22, L.wallD * 0.5 + 0.064],
            [0.36, L.doorH + 0.12, L.wallD * 0.5 + 0.056]
        ];
        const vineLeft = markNamedPart(makeMesh(
            'overgrown_vine_front',
            makeTaperedTube(vineLeftPts, [0.038, 0.032, 0.026, 0.022, 0.016, 0.008], 18, 7),
            matVine
        ));
        animGroup.add(vineLeft);

        const vineBackPts = [
            [0.82, 0.02, -L.wallD * 0.5 - 0.018],
            [0.72, 0.92, -L.wallD * 0.5 - 0.032],
            [0.56, 1.84, -L.wallD * 0.5 - 0.038],
            [0.14, L.wallH - 0.24, -L.wallD * 0.5 - 0.042]
        ];
        const vineBack = markNamedPart(makeMesh(
            'overgrown_vine_back',
            makeTaperedTube(vineBackPts, [0.034, 0.026, 0.020, 0.010], 14, 6),
            matVine
        ));
        animGroup.add(vineBack);

        const mossBaseSpecs = [
            [-0.78, L.dadoH + 0.055, L.wallD * 0.5 + 0.01, 0.17, 0.065, 0.11],
            [0.76, L.wallH - 0.01, 0.02, 0.22, 0.075, 0.16],
            [-0.36, L.wallH - 0.01, 0.04, 0.26, 0.080, 0.17],
            [0.64, L.doorH + 0.18, -L.wallD * 0.5 + 0.02, 0.19, 0.070, 0.12]
        ];
        for (let i = 0; i < mossBaseSpecs.length; i++) {
            const [mx, my, mz, sx, sy, sz] = mossBaseSpecs[i];
            const pad = makeMesh(`moss_cushion_${i + 1}`, makeSmoothBlob(1.0, {
                wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7
            }), matMoss);
            pad.position.set(mx, my, mz);
            animGroup.add(pad);
        }

        if (vineDensity === 'lush') {
            const drapePts = [
                [-0.34, L.doorH + 0.20, L.wallD * 0.5 + 0.060],
                [-0.38, L.doorH - 0.16, L.wallD * 0.5 + 0.068],
                [-0.32, L.doorH - 0.54, L.wallD * 0.5 + 0.058]
            ];
            const drapeVine = makeMesh('overgrown_vine_drape_l', makeTaperedTube(drapePts, [0.020, 0.014, 0.006], 10, 6), matVine);
            animGroup.add(drapeVine);

            const drapeRightPts = [
                [0.44, L.doorH + 0.16, L.wallD * 0.5 + 0.054],
                [0.48, L.doorH - 0.18, L.wallD * 0.5 + 0.060],
                [0.42, L.doorH - 0.44, L.wallD * 0.5 + 0.052]
            ];
            const drapeRight = makeMesh('overgrown_vine_drape_r', makeTaperedTube(drapeRightPts, [0.018, 0.012, 0.005], 10, 6), matVine);
            animGroup.add(drapeRight);

            const leafClusters = [
                [-0.64, 1.56, L.wallD * 0.5 + 0.058, 0.14],
                [-0.34, L.doorH + 0.16, L.wallD * 0.5 + 0.072, 0.16],
                [0.36, L.doorH + 0.14, L.wallD * 0.5 + 0.064, 0.14],
                [0.72, 0.96, -L.wallD * 0.5 - 0.044, 0.15]
            ];
            for (let i = 0; i < leafClusters.length; i++) {
                const [lx, ly, lz, ls] = leafClusters[i];
                const cluster = makeMesh(`vine_leaf_cluster_${i + 1}`, makeSmoothBlob(ls, {
                    wSeg: 9, hSeg: 7, amp: 0.22, freq: 2.8, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.85, seed: 83 + i * 11
                }), matMoss);
                cluster.position.set(lx, ly, lz);
                animGroup.add(cluster);
            }

            const fernL = makeGroundFoliageClump('base_fern_clump_l', matMoss, { blades: 6, width: 0.07, height: 0.28, tiltDeg: 32 });
            fernL.position.set(-0.78, 0.0, L.wallD * 0.5 + 0.11);
            const fernR = makeGroundFoliageClump('base_fern_clump_r', matMoss, { blades: 5, width: 0.065, height: 0.24, tiltDeg: 28 });
            fernR.position.set(0.76, 0.0, -L.wallD * 0.5 - 0.10);
            animGroup.add(fernL, fernR);

            for (const [bi, bx, by, bz] of [[1, -0.36, L.doorH + 0.18, L.wallD * 0.5 + 0.088], [2, 0.34, L.doorH + 0.16, L.wallD * 0.5 + 0.078]]) {
                const bloom = makeMesh(`overgrowth_glow_bloom_${bi}`, makeFaceted(new THREE.OctahedronGeometry(0.026, 0)), matGlow, false);
                bloom.position.set(bx, by, bz);
                animGroup.add(bloom);
            }
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.thresholdH, -0.04], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.13, L.wallD * 0.5 + 0.09], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice, lintelBeam], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const d of doorOffs) {
        addAutoCollider(d.off, { name: `col_door_${d.tag}`, type: 'box', parentNode: d.off, layer: 'mechanism' });
    }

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