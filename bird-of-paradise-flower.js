// Asset: bird_of_paradise_flower | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Strelitzia reginae tropical diorama with arched paddle leaves, boat spathes, flame sepals & cobalt petals
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'bird_of_paradise_flower',
    name: 'Bird of Paradise Flower',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_hero', 'night_bioluminescence', 'diorama_scatter'],
    sceneTags: ['flower', 'bird_of_paradise', 'strelitzia', 'tropical', 'plant', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reginae_classic', options: ['reginae_classic', 'mandela_gold', 'midnight_lotus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.8, max: 1.3, step: 0.05 },
        bloomCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasMossyRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Strelitzia',
            values: { colorway: 'reginae_classic', accentColor: '', stemHeight: 1.05, bloomCount: 2, hasMossyRocks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single Stem',
            values: { colorway: 'reginae_classic', accentColor: '', stemHeight: 0.8, bloomCount: 1, hasMossyRocks: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Golden Cluster',
            values: { colorway: 'mandela_gold', accentColor: '', stemHeight: 1.3, bloomCount: 3, hasMossyRocks: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'midnight_lotus', accentColor: '#00E5FF', stemHeight: 1.1, bloomCount: 2, hasMossyRocks: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Bare Trio',
            values: { colorway: 'mandela_gold', accentColor: '#FF9E2C', stemHeight: 1.2, bloomCount: 3, hasMossyRocks: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tropical_hibiscus_bush', 'monstera_deliciosa_cluster', 'volcanic_tiki_lantern', 'carved_bamboo_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reginae_classic', 'mandela_gold', 'midnight_lotus'], 'reginae_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.8, 1.3, 1.05);
    const bloomCount = clampInt(options.bloomCount, 1, 3, 2);
    const hasMossyRocks = options.hasMossyRocks !== undefined ? Boolean(options.hasMossyRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomCount, hasMossyRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        reginae_classic: {
            plinth: '#68717C', soil: '#4D3B2F', moss: '#4C9B44',
            leaf: '#2B7D56', leafLight: '#49A362', spathe: '#3F8E52', spatheRim: '#C4384E',
            sepal: '#FF6B1A', petal: '#2558E8', glow: '#FFBE3B'
        },
        mandela_gold: {
            plinth: '#7A7268', soil: '#523E30', moss: '#5BA347',
            leaf: '#2F8254', leafLight: '#58AD62', spathe: '#4A9650', spatheRim: '#D15B32',
            sepal: '#FFC125', petal: '#2B4FD9', glow: '#FFE169'
        },
        midnight_lotus: {
            plinth: '#4C5464', soil: '#362E3A', moss: '#2E7E6C',
            leaf: '#1F635E', leafLight: '#368C7D', spathe: '#2C726B', spatheRim: '#B53878',
            sepal: '#FF5470', petal: '#24B4FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reginae_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stemHeight,
        bloomCount,
        hasMossyRocks: hasMossyRocks ? 1 : 0,
        plinthW: 0.68 * S,
        plinthH: 0.13 * S,
        plinthD: 0.68 * S,
        rimW: 0.62 * S,
        rimH: 0.045 * S,
        rimD: 0.62 * S,
        rMound: 0.275 * S,
        moundH: 0.11 * S,
        moundBaseY: 0.115 * S,
        moundTopY: 0.215 * S,
        rCrown: 0.068 * S,
        crownH: 0.12 * S,
        heroStemH: stemHeight * S,
        rStemBase: 0.022 * S,
        rStemTip: 0.015 * S,
        spatheLen: 0.26 * S,
        spatheW: 0.036 * S,
        spatheH: 0.068 * S,
        leafSpan: 0.44 * S,
        leafBladeLen: 0.34 * S,
        leafBladeW: 0.145 * S
    });

    const matPlinth = makeMat('mat_bop_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: Math.max(0.84, roleProfile.roughnessLadder.primary), metalness: 0.03
    });
    const matSoil = makeMat('mat_bop_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02
    });
    const matMoss = makeMat('mat_bop_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matLeaf = makeMat('mat_bop_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matStem = makeMat('mat_bop_stem', 'secondary_trim', {
        color: pal.spathe, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
    });
    const matSpatheRim = makeMat('mat_bop_spathe_rim', 'cloth_accent', {
        color: pal.spatheRim, roughness: 0.40, metalness: 0.05
    });
    const matSepal = makeMat('mat_bop_sepal', 'primary_surface', {
        color: pal.sepal, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });
    const matPetal = makeMat('mat_bop_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.34, metalness: 0.06
    });
    const matNectar = makeMat('mat_bop_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matDew = makeMat('mat_bop_dewdrop', 'glass_clear', {
        color: '#C2F0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matBrass = makeMat('mat_bop_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reginae_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bop_plinth) matByName.mat_bop_plinth.color.set(p.plinth);
        if (matByName.mat_bop_soil) matByName.mat_bop_soil.color.set(p.soil);
        if (matByName.mat_bop_moss) matByName.mat_bop_moss.color.set(p.moss);
        if (matByName.mat_bop_leaf) matByName.mat_bop_leaf.color.set(p.leaf);
        if (matByName.mat_bop_stem) matByName.mat_bop_stem.color.set(p.spathe);
        if (matByName.mat_bop_spathe_rim) matByName.mat_bop_spathe_rim.color.set(p.spatheRim);
        if (matByName.mat_bop_sepal) matByName.mat_bop_sepal.color.set(p.sepal);
        if (matByName.mat_bop_petal) matByName.mat_bop_petal.color.set(p.petal);
        if (matByName.mat_bop_nectar_glow) {
            matByName.mat_bop_nectar_glow.color.set(g);
            setDayEmissive(matByName.mat_bop_nectar_glow, g, 0.18);
            setNightEmissive(matByName.mat_bop_nectar_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('diorama_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh(
        'stone_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, 2.38, 0.94)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const plinthRim = markNamedPart(makeMesh(
        'stone_plinth_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rimW, L.rimH, L.rimD, 0.022 * S, 2, 2.42)),
        matPlinth
    ));
    plinthRim.position.set(0, L.plinthH + L.rimH * 0.38, 0);
    baseGroup.add(plinthRim);

    const plaque = makeMesh(
        'botanical_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.088 * S, 0.028 * S, 0.012 * S, 2, 2.5)),
        matBrass
    );
    plaque.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 - 0.008 * S);
    baseGroup.add(plaque);

    const emblemDecalMat = makeCanvasDecal('mat_bop_emblem_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B333E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2B454';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF7A26';
        for (let i = -1; i <= 1; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.62);
            ctx2d.quadraticCurveTo(w * (0.5 + i * 0.24), h * 0.36, w * (0.5 + i * 0.16), h * 0.20);
            ctx2d.quadraticCurveTo(w * (0.5 + i * 0.06), h * 0.42, w * 0.5, h * 0.62);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#3A74FF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.32, h * 0.62);
        ctx2d.lineTo(w * 0.72, h * 0.56);
        ctx2d.lineTo(w * 0.44, h * 0.74);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('botanical_emblem_badge', plaque, emblemDecalMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const moundPairs = [
        [0, 0],
        [L.rMound, 0.005 * S],
        [L.rMound * 0.94, L.moundH * 0.45],
        [L.rMound * 0.64, L.moundH * 0.85],
        [L.rMound * 0.25, L.moundH * 0.98],
        [0, L.moundH]
    ];
    const soilMound = markNamedPart(makeMesh('tropical_soil_mound', makeLatheProfile(moundPairs, lodSeg(18, 12)), matSoil));
    soilMound.position.set(0, L.moundBaseY, 0);
    baseGroup.add(soilMound);

    const crownPairs = [
        [0, 0],
        [L.rCrown * 1.18, 0.008 * S],
        [L.rCrown * 0.92, L.crownH * 0.52],
        [L.rCrown * 0.72, L.crownH * 0.92],
        [0, L.crownH]
    ];
    const basalCrown = markNamedPart(makeMesh('basal_leaf_sheath_crown', makeLatheProfile(crownPairs, lodSeg(14, 10)), matStem));
    basalCrown.position.set(0, L.moundTopY - 0.03 * S, 0);
    baseGroup.add(basalCrown);

    const makeLeafProfile = (wScale, cupDepth) => [
        [-wScale, cupDepth],
        [-wScale * 0.55, -cupDepth * 0.35],
        [0, -cupDepth * 0.7],
        [wScale * 0.55, -cupDepth * 0.35],
        [wScale, cupDepth],
        [wScale * 0.55, cupDepth * 0.55],
        [0, cupDepth * 0.25],
        [-wScale * 0.55, cupDepth * 0.55]
    ];

    const leafSpecs = [
        { azDeg: -148, lenScale: 1.05, archH: 0.46, droop: 0.14, rollDeg: -10 },
        { azDeg: -82, lenScale: 0.96, archH: 0.38, droop: 0.12, rollDeg: 6 },
        { azDeg: -22, lenScale: 0.86, archH: 0.30, droop: 0.10, rollDeg: -8 },
        { azDeg: 36, lenScale: 0.92, archH: 0.34, droop: 0.12, rollDeg: 9 },
        { azDeg: 102, lenScale: 1.02, archH: 0.42, droop: 0.15, rollDeg: -6 },
        { azDeg: 158, lenScale: 0.98, archH: 0.44, droop: 0.13, rollDeg: 7 }
    ];

    const leafBladeProfile = makeLeafProfile(0.5, 0.14);
    const foliageGroup = makeGroup('foliage_rosette_group');
    animGroup.add(foliageGroup);

    leafSpecs.forEach((spec, idx) => {
        const az = (spec.azDeg + (rand() - 0.5) * 6) * Math.PI / 180;
        const dirX = Math.sin(az);
        const dirZ = Math.cos(az);
        const span = L.leafSpan * spec.lenScale;
        const archY = spec.archH * S;
        const baseY = L.moundTopY + 0.015 * S;

        const petiolePts = [
            [dirX * 0.02 * S, baseY - 0.02 * S, dirZ * 0.02 * S],
            [dirX * span * 0.26, baseY + archY * 0.56, dirZ * span * 0.26],
            [dirX * span * 0.56, baseY + archY * 0.96, dirZ * span * 0.56]
        ];
        const petioleGeo = makeTaperedTube(petiolePts, [0.018 * S, 0.013 * S, 0.010 * S], lodSeg(10, 6), lodSeg(8, 6));
        const petioleMesh = makeMesh(`leaf_petiole_${idx + 1}`, petioleGeo, matStem);
        foliageGroup.add(petioleMesh);

        const bladeStart = petiolePts[2];
        const bladeLen = L.leafBladeLen * spec.lenScale;
        const bladeW = L.leafBladeW * (0.92 + (idx % 2) * 0.12);
        const bladePts = [
            [bladeStart[0] - dirX * 0.02 * S, bladeStart[1] - 0.01 * S, bladeStart[2] - dirZ * 0.02 * S],
            [bladeStart[0] + dirX * bladeLen * 0.30, bladeStart[1] + 0.055 * S, bladeStart[2] + dirZ * bladeLen * 0.30],
            [bladeStart[0] + dirX * bladeLen * 0.68, bladeStart[1] + 0.025 * S - spec.droop * 0.25 * S, bladeStart[2] + dirZ * bladeLen * 0.68],
            [bladeStart[0] + dirX * bladeLen, bladeStart[1] - spec.droop * S, bladeStart[2] + dirZ * bladeLen]
        ];
        const sideX = Math.cos(az);
        const sideZ = -Math.sin(az);
        const bladeStations = [
            { t: 0.0, profile: leafBladeProfile, scaleX: bladeW * 0.20, scaleY: 0.012 * S },
            { t: 0.24, profile: leafBladeProfile, scaleX: bladeW * 0.88, scaleY: 0.022 * S },
            { t: 0.58, profile: leafBladeProfile, scaleX: bladeW * 1.0, scaleY: 0.020 * S },
            { t: 0.86, profile: leafBladeProfile, scaleX: bladeW * 0.56, scaleY: 0.014 * S },
            { t: 1.0, profile: leafBladeProfile, scaleX: bladeW * 0.10, scaleY: 0.008 * S }
        ];
        const bladeGeo = makeLoftSurface(bladePts, bladeStations, {
            tubularSeg: lodSeg(12, 8), radialSeg: 8,
            normalHint: [sideX, 0, sideZ], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const bladeMesh = markNamedPart(makeMesh(`paddle_leaf_${idx + 1}`, bladeGeo, matLeaf));
        foliageGroup.add(bladeMesh);

        const midribGeo = makeTaperedTube(bladePts, [0.010 * S, 0.008 * S, 0.0055 * S, 0.003 * S], lodSeg(10, 6), 6);
        const midribMesh = makeMesh(`leaf_midrib_${idx + 1}`, midribGeo, matStem);
        foliageGroup.add(midribMesh);
    });

    const spatheProfile = [
        [0, 0.42],
        [0.44, 0.28],
        [0.50, -0.05],
        [0.34, -0.44],
        [0, -0.52],
        [-0.34, -0.44],
        [-0.50, -0.05],
        [-0.44, 0.28]
    ];
    const sepalProfile = [
        [-0.50, 0.14],
        [0, -0.18],
        [0.50, 0.14],
        [0.24, 0.24],
        [-0.24, 0.24]
    ];

    const bloomConfigs = [
        { tag: 'hero', hMul: 1.0, leanX: 0.03 * S, leanZ: 0.05 * S, yawDeg: 18, scaleMul: 1.0, isBud: false },
        { tag: 'secondary', hMul: 0.78, leanX: -0.12 * S, leanZ: -0.06 * S, yawDeg: -112, scaleMul: 0.86, isBud: false },
        { tag: 'bud', hMul: 0.66, leanX: 0.13 * S, leanZ: -0.08 * S, yawDeg: 126, scaleMul: 0.76, isBud: true }
    ];

    const bloomsGroup = makeGroup('flower_blooms_group');
    animGroup.add(bloomsGroup);

    for (let b = 0; b < bloomCount; b++) {
        const cfg = bloomConfigs[b];
        const bS = S * cfg.scaleMul;
        const topY = L.moundTopY + L.heroStemH * cfg.hMul;
        const stemPts = [
            [cfg.leanX * 0.12, L.moundTopY - 0.02 * S, cfg.leanZ * 0.12],
            [cfg.leanX * 0.48, L.moundTopY + L.heroStemH * cfg.hMul * 0.48, cfg.leanZ * 0.48],
            [cfg.leanX * 0.92, topY - 0.06 * bS, cfg.leanZ * 0.92],
            [cfg.leanX, topY, cfg.leanZ]
        ];
        const stemGeo = makeTaperedTube(
            stemPts,
            [L.rStemBase * cfg.scaleMul, L.rStemBase * 0.88 * cfg.scaleMul, L.rStemTip * 1.15 * cfg.scaleMul, L.rStemTip * cfg.scaleMul],
            lodSeg(14, 8), lodSeg(10, 6)
        );
        const stemMesh = markNamedPart(makeMesh(`flower_scape_${cfg.tag}`, stemGeo, matStem));
        bloomsGroup.add(stemMesh);

        const headGroup = makeGroup(`bloom_head_${cfg.tag}`);
        headGroup.position.set(cfg.leanX, topY - 0.012 * bS, cfg.leanZ);
        headGroup.rotation.y = cfg.yawDeg * Math.PI / 180;
        bloomsGroup.add(headGroup);

        const collarGeo = makeLatheProfile([
            [0, -0.028 * bS],
            [0.024 * bS, -0.022 * bS],
            [0.028 * bS, 0.002 * bS],
            [0.020 * bS, 0.022 * bS],
            [0, 0.026 * bS]
        ], lodSeg(10, 8));
        const collarMesh = makeMesh(`spathe_collar_${cfg.tag}`, collarGeo, matStem);
        headGroup.add(collarMesh);

        const sLen = L.spatheLen * cfg.scaleMul;
        const sW = L.spatheW * cfg.scaleMul;
        const sH = L.spatheH * cfg.scaleMul;
        const spathePts = [
            [0, -0.005 * bS, -0.042 * bS],
            [0, 0.012 * bS, sLen * 0.24],
            [0, 0.028 * bS, sLen * 0.62],
            [0, 0.048 * bS, sLen]
        ];
        const spatheStations = [
            { t: 0.0, profile: spatheProfile, scaleX: sW * 0.42, scaleY: sH * 0.46 },
            { t: 0.28, profile: spatheProfile, scaleX: sW * 1.0, scaleY: sH * 1.0 },
            { t: 0.66, profile: spatheProfile, scaleX: sW * 0.72, scaleY: sH * 0.78 },
            { t: 1.0, profile: spatheProfile, scaleX: sW * 0.14, scaleY: sH * 0.16 }
        ];
        const spatheGeo = makeLoftSurface(spathePts, spatheStations, {
            tubularSeg: lodSeg(12, 8), radialSeg: 8,
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const spatheMesh = markNamedPart(makeMesh(`boat_spathe_${cfg.tag}`, spatheGeo, matStem));
        headGroup.add(spatheMesh);

        const rimPts = [
            [0, 0.026 * bS, -0.012 * bS],
            [0, 0.044 * bS, sLen * 0.28],
            [0, 0.052 * bS, sLen * 0.64],
            [0, 0.055 * bS, sLen * 0.96]
        ];
        const rimGeo = makeTaperedTube(rimPts, [0.009 * bS, 0.011 * bS, 0.008 * bS, 0.004 * bS], lodSeg(10, 6), 6);
        const rimMesh = makeMesh(`spathe_crimson_rim_${cfg.tag}`, rimGeo, matSpatheRim);
        headGroup.add(rimMesh);

        const sepalCount = cfg.isBud ? 2 : 4;
        const sepalLayouts = cfg.isBud
            ? [
                { zBase: sLen * 0.24, len: 0.13 * bS, pitch: 0.45, spreadX: -0.016 * bS, w: 0.032 * bS },
                { zBase: sLen * 0.36, len: 0.11 * bS, pitch: 0.65, spreadX: 0.016 * bS, w: 0.028 * bS }
            ]
            : [
                { zBase: sLen * 0.12, len: 0.21 * bS, pitch: -0.22, spreadX: -0.028 * bS, w: 0.042 * bS },
                { zBase: sLen * 0.22, len: 0.23 * bS, pitch: 0.06, spreadX: 0.026 * bS, w: 0.044 * bS },
                { zBase: sLen * 0.34, len: 0.20 * bS, pitch: 0.34, spreadX: -0.022 * bS, w: 0.038 * bS },
                { zBase: sLen * 0.46, len: 0.16 * bS, pitch: 0.62, spreadX: 0.018 * bS, w: 0.034 * bS }
            ];

        for (let s = 0; s < sepalCount; s++) {
            const sl = sepalLayouts[s];
            const dirY = Math.cos(sl.pitch);
            const dirZ = Math.sin(sl.pitch);
            const p0 = [0, 0.022 * bS, sl.zBase];
            const p1 = [sl.spreadX * 0.45, p0[1] + dirY * sl.len * 0.38, p0[2] + dirZ * sl.len * 0.38];
            const p2 = [sl.spreadX * 0.85, p0[1] + dirY * sl.len * 0.74, p0[2] + dirZ * sl.len * 0.74 - 0.015 * bS];
            const p3 = [sl.spreadX, p0[1] + dirY * sl.len, p0[2] + dirZ * sl.len - 0.032 * bS];
            const sepGeo = makeLoftSurface([p0, p1, p2, p3], [
                { t: 0.0, profile: sepalProfile, scaleX: sl.w * 0.32, scaleY: 0.012 * bS },
                { t: 0.32, profile: sepalProfile, scaleX: sl.w * 1.0, scaleY: 0.016 * bS },
                { t: 0.72, profile: sepalProfile, scaleX: sl.w * 0.66, scaleY: 0.012 * bS },
                { t: 1.0, profile: sepalProfile, scaleX: sl.w * 0.10, scaleY: 0.006 * bS }
            ], {
                tubularSeg: lodSeg(10, 6), radialSeg: 5,
                normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
            });
            const sepMesh = markNamedPart(makeMesh(`flame_sepal_${cfg.tag}_${s + 1}`, sepGeo, matSepal));
            headGroup.add(sepMesh);
        }

        if (!cfg.isBud) {
            const blueLen = 0.155 * bS;
            const bluePts = [
                [0, 0.032 * bS, sLen * 0.32],
                [0, 0.068 * bS, sLen * 0.56],
                [0, 0.095 * bS, sLen * 0.56 + blueLen * 0.58],
                [0, 0.104 * bS, sLen * 0.56 + blueLen]
            ];
            const blueGeo = makeLoftSurface(bluePts, [
                { t: 0.0, profile: sepalProfile, scaleX: 0.022 * bS, scaleY: 0.014 * bS },
                { t: 0.36, profile: sepalProfile, scaleX: 0.046 * bS, scaleY: 0.020 * bS },
                { t: 0.72, profile: sepalProfile, scaleX: 0.028 * bS, scaleY: 0.014 * bS },
                { t: 1.0, profile: sepalProfile, scaleX: 0.007 * bS, scaleY: 0.006 * bS }
            ], {
                tubularSeg: lodSeg(10, 6), radialSeg: 5,
                normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
            });
            const blueMesh = markNamedPart(makeMesh(`cobalt_tongue_petal_${cfg.tag}`, blueGeo, matPetal));
            headGroup.add(blueMesh);

            const nectarPearl = makeMesh(`nectar_glow_pearl_${cfg.tag}`, makeSmoothBlob(0.014 * bS, { wSeg: 8, hSeg: 6, amp: 0.06 }), matNectar);
            nectarPearl.position.set(0, 0.056 * bS, sLen * 0.42);
            headGroup.add(nectarPearl);

            const dewPearl = makeMesh(`spathe_dewdrop_${cfg.tag}`, makeSmoothBlob(0.011 * bS, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.85 }), matDew);
            dewPearl.position.set(sW * 0.34, 0.036 * bS, sLen * 0.68);
            headGroup.add(dewPearl);
        }
    }

    if (hasMossyRocks) {
        const rockDefs = [
            { x: 0.17 * S, z: 0.15 * S, r: 0.065 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.4 },
            { x: -0.18 * S, z: 0.13 * S, r: 0.052 * S, sx: 1.15, sy: 0.68, sz: 0.95, ry: -0.7 },
            { x: -0.14 * S, z: -0.17 * S, r: 0.060 * S, sx: 1.2, sy: 0.76, sz: 1.1, ry: 1.1 }
        ];
        rockDefs.forEach((rk, ri) => {
            const rkGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
                wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: 31 + ri * 7
            })));
            const rkMesh = markNamedPart(makeMesh(`volcanic_pebble_${ri + 1}`, rkGeo, matPlinth));
            rkMesh.position.set(rk.x, L.moundBaseY + rk.r * rk.sy * 0.55, rk.z);
            rkMesh.rotation.y = rk.ry;
            baseGroup.add(rkMesh);
        });

        const mossDefs = [
            { x: 0.15 * S, z: -0.12 * S, r: 0.072 * S },
            { x: -0.10 * S, z: 0.18 * S, r: 0.064 * S },
            { x: 0.06 * S, z: 0.17 * S, r: 0.055 * S }
        ];
        mossDefs.forEach((ms, mi) => {
            const msGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.18, seed: 73 + mi * 11 });
            const msMesh = makeMesh(`moss_cushion_${mi + 1}`, msGeo, matMoss);
            msMesh.position.set(ms.x, L.moundBaseY + 0.048 * S, ms.z);
            baseGroup.add(msMesh);
        });

        const fernPts = [
            [0.09 * S, L.moundTopY - 0.015 * S, 0.09 * S],
            [0.14 * S, L.moundTopY + 0.08 * S, 0.14 * S],
            [0.18 * S, L.moundTopY + 0.14 * S, 0.16 * S],
            [0.16 * S, L.moundTopY + 0.155 * S, 0.145 * S]
        ];
        const fernMesh = markNamedPart(makeMesh('tropical_fern_fiddlehead', makeTaperedTube(fernPts, [0.010 * S, 0.008 * S, 0.006 * S, 0.009 * S], 10, 6), matMoss));
        baseGroup.add(fernMesh);

        const mossGlowOrb = makeMesh('moss_pollen_glow', makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.05 }), matNectar);
        mossGlowOrb.position.set(0.15 * S, L.moundBaseY + 0.088 * S, -0.12 * S);
        baseGroup.add(mossGlowOrb);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.moundTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_bop_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([foliageGroup, bloomsGroup], { name: 'col_bop_foliage', type: 'box', parentNode: animGroup, layer: 'foliage' });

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