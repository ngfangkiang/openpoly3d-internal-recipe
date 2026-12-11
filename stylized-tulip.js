// Asset: stylized_tulip | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi tulip diorama with layered 6-petal chalice, cupped basal leaves, optional companion buds, and localized night pollen glow.

export const meta = {
    id: 'stylized_tulip',
    name: 'Stylized Tulip',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'night_bioluminescence', 'botanical_prop'],
    sceneTags: ['tulip', 'flower', 'nature', 'botanical', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_bloom', options: ['crimson_bloom', 'golden_sun', 'royal_violet', 'blush_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        bloomOpen: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        hasSideBuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Tulip Cluster', values: { colorway: 'crimson_bloom', accentColor: '', stemHeight: 0.56, bloomOpen: 0.35, hasSideBuds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Golden Bud', values: { colorway: 'golden_sun', accentColor: '', stemHeight: 0.42, bloomOpen: 0.0, hasSideBuds: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Violet Cluster', values: { colorway: 'royal_violet', accentColor: '', stemHeight: 0.72, bloomOpen: 0.75, hasSideBuds: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Dew Tulip', values: { colorway: 'royal_violet', accentColor: '#00E5FF', stemHeight: 0.62, bloomOpen: 0.5, hasSideBuds: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Blush Solitaire', values: { colorway: 'blush_cream', accentColor: '#FF9E2C', stemHeight: 0.48, bloomOpen: 1.0, hasSideBuds: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['sunflower_patch', 'mossy_garden_stone', 'wooden_garden_planter', 'meadow_clover_tuft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_bloom', 'golden_sun', 'royal_violet', 'blush_cream'], 'crimson_bloom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.42, 0.72, 0.56);
    const bloomOpen = clamp(options.bloomOpen, 0.0, 1.0, 0.35);
    const hasSideBuds = options.hasSideBuds !== undefined ? Boolean(options.hasSideBuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomOpen, hasSideBuds, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_bloom: { petalOuter: '#D8344B', petalInner: '#F45D6B', stem: '#3F8E4D', leafLight: '#5DB254', moss: '#4E9A42', soil: '#6D4B34', pebble: '#858C96', pollen: '#FFD147' },
        golden_sun: { petalOuter: '#F0A41C', petalInner: '#FFD95A', stem: '#3B8A4A', leafLight: '#5AAE50', moss: '#56A846', soil: '#6B4A32', pebble: '#8A8F98', pollen: '#FF6E2C' },
        royal_violet: { petalOuter: '#783FB8', petalInner: '#A96CE6', stem: '#337B54', leafLight: '#4CA26B', moss: '#428A55', soil: '#5B4338', pebble: '#7A828E', pollen: '#FFE066' },
        blush_cream: { petalOuter: '#F29AB0', petalInner: '#FFF1E0', stem: '#4A9658', leafLight: '#68B86A', moss: '#58A84E', soil: '#73523B', pebble: '#9298A2', pollen: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_bloom;
    const pollenHex = resolveHex(accentColor, pal.pollen);

    const L = strictLayout({
        S,
        stemH: stemHeight * S,
        bloomOpen,
        plinthH: 0.075 * S,
        rPlinth: 0.23 * S,
        rStemBase: 0.024 * S,
        rStemTop: 0.015 * S,
        petalH: 0.22 * S,
        petalW: 0.095 * S,
        petalThick: 0.015 * S,
        leafH: Math.min(stemHeight * 0.72, 0.42) * S,
        leafW: 0.088 * S,
        rInner: 0.026 * S,
        rOuter: 0.039 * S,
        rPistil: 0.016 * S,
        rAnther: 0.011 * S,
        rDew: 0.013 * S
    });

    const matSoil = makeMat('mat_tulip_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_tulip_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matPebble = makeMat('mat_tulip_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.82, metalness: 0.02, microKind: 'stone'
    });
    const matStem = makeMat('mat_tulip_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.52, metalness: 0.02
    });
    const matLeafInner = makeMat('mat_tulip_leaf_inner', 'secondary_trim', {
        color: pal.leafLight, roughness: 0.46, metalness: 0.02
    });
    const matPetalOuter = makeMat('mat_tulip_petal_outer', 'primary_surface', {
        color: pal.petalOuter, roughness: 0.40, metalness: 0.03, clearcoat: 0.18, clearcoatRoughness: 0.34
    });
    const matPetalInner = makeMat('mat_tulip_petal_inner', 'cloth_accent', {
        color: pal.petalInner, roughness: 0.34, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.28
    });
    const matPollen = makeMat('mat_tulip_pollen', 'emissive_core', {
        color: pollenHex, roughness: 0.26, metalness: 0.05,
        emissive: pollenHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: pollenHex, dayEmissiveIntensity: 0.16,
        nightEmissive: pollenHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matDew = makeMat('mat_tulip_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_bloom;
        const g = rHex(applied.accentColor, p.pollen);
        if (matByName.mat_tulip_petal_outer) matByName.mat_tulip_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_tulip_petal_inner) matByName.mat_tulip_petal_inner.color.set(p.petalInner);
        if (matByName.mat_tulip_stem) matByName.mat_tulip_stem.color.set(p.stem);
        if (matByName.mat_tulip_leaf_inner) matByName.mat_tulip_leaf_inner.color.set(p.leafLight);
        if (matByName.mat_tulip_moss) matByName.mat_tulip_moss.color.set(p.moss);
        if (matByName.mat_tulip_soil) matByName.mat_tulip_soil.color.set(p.soil);
        if (matByName.mat_tulip_pebble) matByName.mat_tulip_pebble.color.set(p.pebble);
        if (matByName.mat_tulip_pollen) {
            matByName.mat_tulip_pollen.color.set(g);
            setDayEmissive(matByName.mat_tulip_pollen, g, 0.16);
            setNightEmissive(matByName.mat_tulip_pollen, g, 1.35);
        }
    });

    const petalCrossSection = [
        [-1.0, 0.22], [-0.62, -0.32], [0.0, -0.52], [0.62, -0.32],
        [1.0, 0.22], [0.58, 0.42], [0.0, 0.34], [-0.58, 0.42]
    ];
    const leafCrossSection = [
        [-1.0, 0.30], [-0.55, -0.35], [0.0, -0.55], [0.55, -0.35],
        [1.0, 0.30], [0.55, 0.38], [0.0, 0.28], [-0.55, 0.38]
    ];

    const buildPetalGeo = (h, w, thick, cupFlare) => {
        const path = [
            [0, 0, 0],
            [0, h * 0.26, cupFlare * 0.36],
            [0, h * 0.62, cupFlare * 0.68],
            [0, h * 0.88, cupFlare * 0.72],
            [0, h, cupFlare * 0.56]
        ];
        const stations = [
            { t: 0.0, profile: petalCrossSection, scaleX: w * 0.28, scaleY: thick * 0.95 },
            { t: 0.28, profile: petalCrossSection, scaleX: w * 0.82, scaleY: thick * 1.1 },
            { t: 0.62, profile: petalCrossSection, scaleX: w * 1.0, scaleY: thick * 0.95 },
            { t: 0.88, profile: petalCrossSection, scaleX: w * 0.64, scaleY: thick * 0.68 },
            { t: 1.0, profile: petalCrossSection, scaleX: w * 0.16, scaleY: thick * 0.38 }
        ];
        return makeLoftSurface(path, stations, {
            tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(8, 6),
            normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
    };

    const buildLeafGeo = (h, w, thick, archOut) => {
        const path = [
            [0, 0, 0],
            [0, h * 0.30, archOut * 0.22],
            [0, h * 0.64, archOut * 0.62],
            [0, h * 0.90, archOut * 0.92],
            [0, h, archOut * 1.05]
        ];
        const stations = [
            { t: 0.0, profile: leafCrossSection, scaleX: w * 0.36, scaleY: thick * 1.1 },
            { t: 0.30, profile: leafCrossSection, scaleX: w * 0.92, scaleY: thick * 1.0 },
            { t: 0.64, profile: leafCrossSection, scaleX: w * 0.78, scaleY: thick * 0.82 },
            { t: 0.90, profile: leafCrossSection, scaleX: w * 0.38, scaleY: thick * 0.55 },
            { t: 1.0, profile: leafCrossSection, scaleX: w * 0.10, scaleY: thick * 0.30 }
        ];
        return makeLoftSurface(path, stations, {
            tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(8, 6),
            normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
    };

    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.32],
        [L.rPlinth * 0.96, L.plinthH * 0.74],
        [L.rPlinth * 0.78, L.plinthH * 0.96],
        [0, L.plinthH]
    ];
    const soilPlinth = markNamedPart(makeMesh('tulip_soil_plinth', makeLatheProfile(plinthPairs, lodSeg(18, 12)), matSoil));
    animGroup.add(soilPlinth);

    const mossCap = markNamedPart(makeMesh('tulip_moss_mound', makeSmoothBlob(L.rPlinth * 0.84, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.08, freq: 2.6, scaleX: 1.02, scaleY: 0.30, scaleZ: 0.98, seed: 11
    }), matMoss));
    mossCap.position.set(0, L.plinthH * 0.92, 0);
    animGroup.add(mossCap);

    const moundTopY = L.plinthH + L.rPlinth * 0.19;

    for (const [idx, px, pz, pr, sy] of [
        [1, 0.125 * S, 0.085 * S, 0.038 * S, 0.62],
        [2, -0.115 * S, 0.095 * S, 0.030 * S, 0.58],
        [3, -0.045 * S, -0.130 * S, 0.042 * S, 0.55]
    ]) {
        const pebble = makeMesh(`tulip_pebble_${idx}`, makeSmoothBlob(pr, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: 1.18, scaleY: sy, scaleZ: 0.95, seed: 20 + idx
        }), matPebble);
        pebble.position.set(px, L.plinthH + pr * sy * 0.45, pz);
        pebble.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        animGroup.add(pebble);
    }

    for (const [gi, angDeg, dist, gh] of [
        [1, 35, 0.10 * S, 0.11 * S],
        [2, 130, 0.11 * S, 0.13 * S],
        [3, 225, 0.095 * S, 0.10 * S],
        [4, 315, 0.115 * S, 0.12 * S]
    ]) {
        const rad = (angDeg * Math.PI) / 180;
        const bx = Math.sin(rad) * dist;
        const bz = Math.cos(rad) * dist;
        const bladePts = [
            [bx, L.plinthH * 0.85, bz],
            [bx + Math.sin(rad) * 0.025 * S, L.plinthH + gh * 0.58, bz + Math.cos(rad) * 0.025 * S],
            [bx + Math.sin(rad) * 0.065 * S, L.plinthH + gh, bz + Math.cos(rad) * 0.065 * S]
        ];
        const blade = makeMesh(`tulip_grass_blade_${gi}`, makeTaperedTube(bladePts, [0.016 * S, 0.012 * S, 0.003 * S], lodSeg(6, 4), 5, {
            profile: 'ribbon', aspect: 0.34, normalHint: [Math.cos(rad), 0, -Math.sin(rad)]
        }), matLeafInner);
        animGroup.add(blade);
    }

    const stemBaseY = moundTopY - 0.028 * S;
    const stemTipX = 0.022 * S;
    const stemTipZ = 0.018 * S;
    const stemTopY = moundTopY + L.stemH;

    const mainStemPts = [
        [0, stemBaseY, 0],
        [-0.014 * S, stemBaseY + L.stemH * 0.35, 0.010 * S],
        [0.012 * S, stemBaseY + L.stemH * 0.72, 0.024 * S],
        [stemTipX, stemTopY, stemTipZ]
    ];
    const mainStem = markNamedPart(makeMesh('tulip_main_stem', makeTaperedTube(
        mainStemPts,
        [L.rStemBase, L.rStemBase * 0.88, L.rStemTop * 1.15, L.rStemTop],
        lodSeg(14, 10), lodSeg(10, 8)
    ), matStem));
    animGroup.add(mainStem);

    const leafConfigs = [
        { id: 1, yawDeg: 28, hScale: 1.0, archOut: 0.14 * S, yOff: 0.0, mat: matStem },
        { id: 2, yawDeg: 152, hScale: 0.92, archOut: 0.13 * S, yOff: 0.014 * S, mat: matLeafInner },
        { id: 3, yawDeg: 268, hScale: 0.84, archOut: 0.12 * S, yOff: 0.026 * S, mat: matStem }
    ];
    for (const cfg of leafConfigs) {
        const leafGeo = buildLeafGeo(L.leafH * cfg.hScale, L.leafW, 0.013 * S, cfg.archOut);
        const leafMesh = markNamedPart(makeMesh(`tulip_leaf_${cfg.id}`, leafGeo, cfg.mat));
        const yaw = (cfg.yawDeg * Math.PI) / 180;
        leafMesh.position.set(Math.sin(yaw) * L.rStemBase * 0.45, stemBaseY + cfg.yOff, Math.cos(yaw) * L.rStemBase * 0.45);
        leafMesh.rotation.set(0.08, yaw, (rand() - 0.5) * 0.06);
        animGroup.add(leafMesh);
    }

    const bloomHead = makeGroup('tulip_bloom_head');
    bloomHead.position.set(stemTipX, stemTopY - 0.008 * S, stemTipZ);
    bloomHead.rotation.set(0.06, 0, -0.05);
    animGroup.add(bloomHead);

    const calyxPairs = [
        [0, -0.018 * S],
        [L.rStemTop * 0.95, -0.014 * S],
        [L.rOuter * 0.92, 0.014 * S],
        [L.rInner * 0.85, 0.028 * S],
        [0, 0.026 * S]
    ];
    const calyxMesh = markNamedPart(makeMesh('tulip_calyx_cup', makeLatheProfile(calyxPairs, lodSeg(14, 10)), matStem));
    bloomHead.add(calyxMesh);

    const innerTilt = 0.12 + L.bloomOpen * 0.36;
    const outerTilt = 0.22 + L.bloomOpen * 0.48;
    const innerCupFlare = (0.042 + L.bloomOpen * 0.024) * S;
    const outerCupFlare = (0.052 + L.bloomOpen * 0.032) * S;

    const innerPetalGeo = buildPetalGeo(L.petalH * 0.96, L.petalW * 0.94, L.petalThick, innerCupFlare);
    for (let i = 0; i < 3; i++) {
        const ang = (i * 2 * Math.PI) / 3;
        const pHolder = makeGroup(`tulip_petal_in_holder_${i + 1}`);
        pHolder.rotation.y = ang;
        const petal = markNamedPart(makeMesh(`tulip_petal_inner_${i + 1}`, innerPetalGeo, matPetalInner));
        petal.position.set(0, 0.012 * S, L.rInner);
        petal.rotation.x = innerTilt;
        pHolder.add(petal);
        bloomHead.add(pHolder);
    }
    innerPetalGeo.dispose();

    const outerPetalGeo = buildPetalGeo(L.petalH, L.petalW * 1.04, L.petalThick * 1.05, outerCupFlare);
    for (let i = 0; i < 3; i++) {
        const ang = ((i * 2 + 1) * Math.PI) / 3;
        const pHolder = makeGroup(`tulip_petal_out_holder_${i + 1}`);
        pHolder.rotation.y = ang;
        const petal = markNamedPart(makeMesh(`tulip_petal_outer_${i + 1}`, outerPetalGeo, matPetalOuter));
        petal.position.set(0, 0.008 * S, L.rOuter);
        petal.rotation.x = outerTilt;
        pHolder.add(petal);
        bloomHead.add(pHolder);
    }
    outerPetalGeo.dispose();

    const pistilPairs = [
        [0, 0.014 * S],
        [L.rPistil * 0.95, 0.035 * S],
        [L.rPistil * 0.72, 0.095 * S],
        [L.rPistil * 1.05, 0.118 * S],
        [0, 0.126 * S]
    ];
    const pistilMesh = markNamedPart(makeMesh('tulip_pistil', makeLatheProfile(pistilPairs, lodSeg(12, 8)), matLeafInner));
    bloomHead.add(pistilMesh);

    const antherGeo = makeSmoothBlob(L.rAnther, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.72, seed: 41 });
    for (let s = 0; s < 6; s++) {
        const ang = (s * Math.PI) / 3 + 0.25;
        const sR0 = L.rPistil * 0.9;
        const sR1 = L.rPistil * 1.85 + L.bloomOpen * 0.012 * S;
        const sH = 0.098 * S;
        const filPts = [
            [Math.sin(ang) * sR0, 0.018 * S, Math.cos(ang) * sR0],
            [Math.sin(ang) * (sR0 + sR1) * 0.55, sH * 0.55, Math.cos(ang) * (sR0 + sR1) * 0.55],
            [Math.sin(ang) * sR1, sH, Math.cos(ang) * sR1]
        ];
        const fil = makeMesh(`tulip_stamen_fil_${s + 1}`, makeTaperedTube(filPts, [0.0045 * S, 0.0035 * S], 6, 6), matLeafInner);
        const anther = makeMesh(`tulip_stamen_anther_${s + 1}`, antherGeo, matPollen);
        anther.position.set(Math.sin(ang) * sR1, sH + L.rAnther * 0.65, Math.cos(ang) * sR1);
        anther.rotation.set(Math.cos(ang) * 0.22, 0, -Math.sin(ang) * 0.22);
        bloomHead.add(fil, anther);
    }
    antherGeo.dispose();

    if (hasSideBuds) {
        const bud1BaseX = -0.072 * S, bud1BaseZ = 0.042 * S;
        const bud1TipX = -0.148 * S, bud1TipY = moundTopY + L.stemH * 0.64, bud1TipZ = 0.072 * S;
        const bud1StemPts = [
            [bud1BaseX, stemBaseY, bud1BaseZ],
            [-0.118 * S, stemBaseY + L.stemH * 0.34, 0.056 * S],
            [bud1TipX, bud1TipY, bud1TipZ]
        ];
        const bud1Stem = markNamedPart(makeMesh('tulip_side_bud_stem', makeTaperedTube(
            bud1StemPts, [L.rStemBase * 0.74, L.rStemTop * 0.85, L.rStemTop * 0.72], lodSeg(10, 8), lodSeg(8, 6)
        ), matStem));
        animGroup.add(bud1Stem);

        const bud1Leaf = makeMesh('tulip_side_bud_leaf', buildLeafGeo(L.leafH * 0.62, L.leafW * 0.72, 0.011 * S, 0.095 * S), matLeafInner);
        bud1Leaf.position.set(bud1BaseX, stemBaseY + 0.006 * S, bud1BaseZ);
        bud1Leaf.rotation.set(0.14, -1.15, 0.08);
        animGroup.add(bud1Leaf);

        const bud1Head = makeGroup('tulip_side_bud_head');
        bud1Head.position.set(bud1TipX, bud1TipY - 0.006 * S, bud1TipZ);
        bud1Head.rotation.set(0.14, -0.5, 0.22);
        animGroup.add(bud1Head);

        const bud1Calyx = makeMesh('tulip_side_bud_calyx', makeLatheProfile([
            [0, -0.012 * S], [L.rStemTop * 0.72, -0.008 * S], [0.024 * S, 0.010 * S], [0, 0.018 * S]
        ], 10), matStem);
        bud1Head.add(bud1Calyx);

        const budPetalGeo = buildPetalGeo(L.petalH * 0.64, L.petalW * 0.68, L.petalThick * 0.85, 0.022 * S);
        for (let b = 0; b < 3; b++) {
            const bHolder = makeGroup(`tulip_side_bud_petal_holder_${b + 1}`);
            bHolder.rotation.y = (b * 2 * Math.PI) / 3;
            const bp = makeMesh(`tulip_side_bud_petal_${b + 1}`, budPetalGeo, matPetalOuter);
            bp.position.set(0, 0.006 * S, 0.016 * S);
            bp.rotation.x = 0.06;
            bHolder.add(bp);
            bud1Head.add(bHolder);
        }
        budPetalGeo.dispose();

        const bud2BaseX = 0.075 * S, bud2BaseZ = -0.058 * S;
        const bud2TipX = 0.128 * S, bud2TipY = moundTopY + L.stemH * 0.42, bud2TipZ = -0.092 * S;
        const bud2Stem = makeMesh('tulip_rear_bud_stem', makeTaperedTube([
            [bud2BaseX, stemBaseY, bud2BaseZ],
            [0.104 * S, stemBaseY + L.stemH * 0.22, -0.076 * S],
            [bud2TipX, bud2TipY, bud2TipZ]
        ], [L.rStemBase * 0.62, L.rStemTop * 0.68], lodSeg(8, 6), 6), matStem);
        animGroup.add(bud2Stem);

        const bud2Leaf = makeMesh('tulip_rear_bud_leaf', buildLeafGeo(L.leafH * 0.46, L.leafW * 0.56, 0.009 * S, 0.072 * S), matStem);
        bud2Leaf.position.set(bud2BaseX, stemBaseY + 0.006 * S, bud2BaseZ);
        bud2Leaf.rotation.set(0.12, 2.35, -0.06);
        animGroup.add(bud2Leaf);

        const bud2Bulb = markNamedPart(makeMesh('tulip_rear_bud_bulb', makeLatheProfile([
            [0, -0.008 * S], [0.016 * S, 0.008 * S], [0.032 * S, 0.042 * S], [0.022 * S, 0.088 * S], [0, 0.112 * S]
        ], lodSeg(12, 8)), matPetalInner));
        bud2Bulb.position.set(bud2TipX, bud2TipY - 0.005 * S, bud2TipZ);
        bud2Bulb.rotation.set(-0.18, 0, -0.22);
        animGroup.add(bud2Bulb);

        const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.05, seed: 73 });
        const dew1 = makeMesh('tulip_dew_petal', dewGeo, matDew, false);
        dew1.position.set(0.034 * S, L.petalH * 0.66, L.rOuter + outerCupFlare * 0.76);
        bloomHead.add(dew1);

        const dew2 = makeMesh('tulip_dew_leaf_f', dewGeo, matDew, false);
        dew2.position.set(0.052 * S, stemBaseY + L.leafH * 0.62, 0.098 * S);
        animGroup.add(dew2);

        const dew3 = makeMesh('tulip_dew_leaf_b', dewGeo, matDew, false);
        dew3.position.set(-0.088 * S, stemBaseY + L.leafH * 0.54, -0.022 * S);
        animGroup.add(dew3);
        dewGeo.dispose();
    }

    addSocket('bloom_center', animGroup, [stemTipX, stemTopY + L.petalH * 0.52, stemTipZ], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_stylized_tulip', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}