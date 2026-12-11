// Asset: lily | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi blooming lily cluster on a mossy soil diorama plinth with recurved 6-petal blossoms, buds, and dew accents.

export const meta = {
    id: 'lily',
    name: 'Blooming Lily',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cluster', 'glowing_pollen', 'equippable_sockets'],
    sceneTags: ['flower', 'lily', 'botanical', 'nature', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_blush', options: ['ivory_blush', 'stargazer_rose', 'golden_tiger', 'moonlight_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.05 },
        bloomCount: { type: 'select', group: 'structure', default: 'trio', options: ['solo', 'trio', 'bouquet'] },
        hasDewAndPebbles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Blush Trio', values: { colorway: 'ivory_blush', accentColor: '', stemHeight: 0.78, bloomCount: 'trio', hasDewAndPebbles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Garden Stem', values: { colorway: 'ivory_blush', accentColor: '', stemHeight: 0.58, bloomCount: 'solo', hasDewAndPebbles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Stargazer Bouquet', values: { colorway: 'stargazer_rose', accentColor: '', stemHeight: 0.98, bloomCount: 'bouquet', hasDewAndPebbles: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlight Glow Lily', values: { colorway: 'moonlight_azure', accentColor: '#00E5FF', stemHeight: 0.82, bloomCount: 'trio', hasDewAndPebbles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Tiger Cluster', values: { colorway: 'golden_tiger', accentColor: '#FF9E2C', stemHeight: 0.72, bloomCount: 'bouquet', hasDewAndPebbles: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lotus_pond_pad', 'ceramic_garden_planter', 'mossy_stepping_stone', 'wooden_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface, makeSmoothBlob,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_blush', 'stargazer_rose', 'golden_tiger', 'moonlight_azure'], 'ivory_blush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.58, 0.98, 0.78);
    const bloomCount = pick(options.bloomCount, ['solo', 'trio', 'bouquet'], 'trio');
    const hasDewAndPebbles = options.hasDewAndPebbles !== undefined ? Boolean(options.hasDewAndPebbles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomCount, hasDewAndPebbles, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ivory_blush: { petal: '#FFF6E8', petalInner: '#FFD9DF', leaf: '#4E9A44', stem: '#3B7C38', moss: '#5BA84A', soil: '#6B4E37', pebble: '#838C96', pollen: '#FFB830' },
        stargazer_rose: { petal: '#F2789F', petalInner: '#C9386B', leaf: '#3F8642', stem: '#2F6B36', moss: '#4F9848', soil: '#614634', pebble: '#7A808A', pollen: '#FFD147' },
        golden_tiger: { petal: '#FF9E3B', petalInner: '#E86125', leaf: '#4B8E3D', stem: '#387030', moss: '#5D9F42', soil: '#6D4F35', pebble: '#8A8478', pollen: '#FFE066' },
        moonlight_azure: { petal: '#DCEEFF', petalInner: '#7BB8F5', leaf: '#357D6A', stem: '#296356', moss: '#3E8F76', soil: '#4C4A58', pebble: '#727D8C', pollen: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_blush;
    const pollenHex = resolveHex(accentColor, pal.pollen);

    const L = strictLayout({
        S,
        rPlinth: (bloomCount === 'bouquet' ? 0.34 : bloomCount === 'trio' ? 0.30 : 0.25) * S,
        plinthH: 0.085 * S,
        stemH: stemHeight * S,
        rStemBase: 0.026 * S,
        rStemTip: 0.014 * S,
        bloomScale: 1.0 * S,
        hasDewAndPebbles: hasDewAndPebbles ? 1 : 0
    });

    const matSoil = makeMat('mat_lily_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matPebble = makeMat('mat_lily_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.86, metalness: 0.03, microKind: 'stone' });
    const matMoss = makeMat('mat_lily_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matStem = makeMat('mat_lily_stem', 'wood_natural', { color: pal.stem, roughness: 0.62, metalness: 0.02, microKind: 'bark' });
    const matLeaf = makeMat('mat_lily_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.52, metalness: 0.04 });
    const matPetal = makeMat('mat_lily_petal', 'organic_skin', { color: pal.petal, roughness: 0.42, metalness: 0.04 });
    const matPetalInner = makeMat('mat_lily_petal_inner', 'secondary_trim', { color: pal.petalInner, roughness: 0.38, metalness: 0.05 });
    const matPollen = makeMat('mat_lily_pollen', 'emissive_core', {
        color: pollenHex, roughness: 0.28, metalness: 0.08,
        emissive: pollenHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pollenHex, dayEmissiveIntensity: 0.18,
        nightEmissive: pollenHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matDew = makeMat('mat_lily_dew', 'glass_clear', {
        color: '#E8F8FF', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.72, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_blush;
        const g = rHex(applied.accentColor, p.pollen);
        if (matByName.mat_lily_petal) matByName.mat_lily_petal.color.set(p.petal);
        if (matByName.mat_lily_petal_inner) matByName.mat_lily_petal_inner.color.set(p.petalInner);
        if (matByName.mat_lily_leaf) matByName.mat_lily_leaf.color.set(p.leaf);
        if (matByName.mat_lily_stem) matByName.mat_lily_stem.color.set(p.stem);
        if (matByName.mat_lily_moss) matByName.mat_lily_moss.color.set(p.moss);
        if (matByName.mat_lily_soil) matByName.mat_lily_soil.color.set(p.soil);
        if (matByName.mat_lily_pebble) matByName.mat_lily_pebble.color.set(p.pebble);
        if (matByName.mat_lily_pollen) {
            matByName.mat_lily_pollen.color.set(g);
            setDayEmissive(matByName.mat_lily_pollen, g, 0.18);
            setNightEmissive(matByName.mat_lily_pollen, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.94, L.plinthH * 0.84],
        [L.rPlinth * 0.62, L.plinthH],
        [0, L.plinthH * 1.05]
    ], 22);
    const plinth = markNamedPart(makeMesh('lily_soil_plinth', plinthGeo, matSoil));
    animGroup.add(plinth);

    const mossOffsets = [
        [0.10 * S, 0.08 * S, 0.11 * S, 1.25, 0.55, 1.15],
        [-0.11 * S, 0.05 * S, 0.10 * S, 1.15, 0.50, 1.20],
        [0.02 * S, -0.11 * S, 0.115 * S, 1.30, 0.52, 1.08],
        [-0.08 * S, -0.08 * S, 0.095 * S, 1.10, 0.48, 1.12]
    ];
    for (let i = 0; i < mossOffsets.length; i++) {
        const [mx, mz, rMoss, sx, sy, sz] = mossOffsets[i];
        const clampedR = Math.hypot(mx, mz);
        const maxR = Math.max(0.02 * S, L.rPlinth * 0.72 - rMoss * 0.6);
        const scalePos = clampedR > maxR ? maxR / clampedR : 1;
        const mossGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + i * 7 });
        const moss = makeMesh(`lily_moss_tuft_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx * scalePos, L.plinthH * 0.78, mz * scalePos);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }

    const petalProfile = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const px = Math.cos(a);
        const py = Math.sin(a) * 0.28 + (px * px - 0.5) * 0.16;
        petalProfile.push([px, py]);
    }

    const leafProfile = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const px = Math.cos(a);
        const py = Math.sin(a) * 0.24 + (px * px - 0.5) * 0.14;
        leafProfile.push([px, py]);
    }

    const buildBloom = (prefix, origin, eulerXYZ, bS) => {
        const headGroup = new THREE.Group();
        headGroup.name = `${prefix}_group`;
        headGroup.position.set(origin[0], origin[1], origin[2]);
        headGroup.rotation.set(eulerXYZ[0], eulerXYZ[1], eulerXYZ[2]);
        animGroup.add(headGroup);

        const calyxGeo = makeLatheProfile([
            [0, -0.018 * bS],
            [0.016 * bS, -0.005 * bS],
            [0.028 * bS, 0.022 * bS],
            [0.034 * bS, 0.048 * bS],
            [0.024 * bS, 0.055 * bS],
            [0, 0.038 * bS]
        ], 14);
        const calyx = markNamedPart(makeMesh(`${prefix}_calyx`, calyxGeo, matStem));
        headGroup.add(calyx);

        const outerPetalGeo = makeLoftSurface([
            [0, 0.028 * bS, 0.008 * bS],
            [0, 0.068 * bS, 0.055 * bS],
            [0, 0.098 * bS, 0.125 * bS],
            [0, 0.088 * bS, 0.195 * bS],
            [0, 0.040 * bS, 0.238 * bS]
        ], [
            { t: 0.0, profile: petalProfile, scaleX: 0.015 * bS, scaleY: 0.016 * bS },
            { t: 0.28, profile: petalProfile, scaleX: 0.046 * bS, scaleY: 0.030 * bS },
            { t: 0.58, profile: petalProfile, scaleX: 0.058 * bS, scaleY: 0.032 * bS },
            { t: 0.84, profile: petalProfile, scaleX: 0.034 * bS, scaleY: 0.022 * bS },
            { t: 1.0, profile: petalProfile, scaleX: 0.004 * bS, scaleY: 0.004 * bS }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

        const innerPetalGeo = makeLoftSurface([
            [0, 0.032 * bS, 0.006 * bS],
            [0, 0.078 * bS, 0.050 * bS],
            [0, 0.112 * bS, 0.115 * bS],
            [0, 0.104 * bS, 0.180 * bS],
            [0, 0.062 * bS, 0.222 * bS]
        ], [
            { t: 0.0, profile: petalProfile, scaleX: 0.014 * bS, scaleY: 0.015 * bS },
            { t: 0.28, profile: petalProfile, scaleX: 0.042 * bS, scaleY: 0.028 * bS },
            { t: 0.58, profile: petalProfile, scaleX: 0.052 * bS, scaleY: 0.030 * bS },
            { t: 0.84, profile: petalProfile, scaleX: 0.030 * bS, scaleY: 0.020 * bS },
            { t: 1.0, profile: petalProfile, scaleX: 0.004 * bS, scaleY: 0.004 * bS }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

        for (let k = 0; k < 3; k++) {
            const azOut = (k / 3) * Math.PI * 2;
            const pOut = makeMesh(`${prefix}_petal_outer_${k + 1}`, outerPetalGeo, matPetal);
            pOut.rotation.y = azOut;
            headGroup.add(pOut);

            const azIn = azOut + Math.PI / 3;
            const pIn = makeMesh(`${prefix}_petal_inner_${k + 1}`, innerPetalGeo, matPetalInner);
            pIn.rotation.y = azIn;
            headGroup.add(pIn);
        }
        outerPetalGeo.dispose();
        innerPetalGeo.dispose();

        const pistilGeo = makeTaperedTube([
            [0, 0.026 * bS, 0],
            [0, 0.090 * bS, 0.006 * bS],
            [0, 0.155 * bS, 0.016 * bS]
        ], [0.009 * bS, 0.006 * bS, 0.005 * bS], 8, 8);
        headGroup.add(makeMesh(`${prefix}_pistil`, pistilGeo, matLeaf));

        const stigmaGeo = makeSmoothBlob(0.014 * bS, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15, seed: 31 });
        const stigma = makeMesh(`${prefix}_stigma`, stigmaGeo, matPollen);
        stigma.position.set(0, 0.160 * bS, 0.017 * bS);
        headGroup.add(stigma);

        const antherGeo = makeSmoothBlob(0.013 * bS, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.68, seed: 47 });
        for (let st = 0; st < 6; st++) {
            const sa = (st / 6) * Math.PI * 2 + Math.PI / 6;
            const cx = Math.sin(sa), cz = Math.cos(sa);
            const tipX = cx * 0.056 * bS, tipY = 0.146 * bS, tipZ = cz * 0.056 * bS;
            const filGeo = makeTaperedTube([
                [cx * 0.008 * bS, 0.032 * bS, cz * 0.008 * bS],
                [cx * 0.034 * bS, 0.095 * bS, cz * 0.034 * bS],
                [tipX, tipY, tipZ]
            ], [0.0042 * bS, 0.0032 * bS, 0.0028 * bS], 6, 6);
            headGroup.add(makeMesh(`${prefix}_filament_${st + 1}`, filGeo, matPetal));

            const anther = makeMesh(`${prefix}_anther_${st + 1}`, antherGeo, matPollen);
            anther.position.set(tipX, tipY + 0.006 * bS, tipZ);
            anther.rotation.set(cz * 0.45, sa, -cx * 0.45);
            headGroup.add(anther);
        }
        antherGeo.dispose();

        if (hasDewAndPebbles) {
            const rDew = 0.011 * bS;
            const dewGeo = makeSmoothBlob(rDew, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.12, seed: 73 });
            const dew = makeMesh(`${prefix}_petal_dew`, dewGeo, matDew, false);
            dew.position.set(0, 0.100 * bS, 0.125 * bS);
            headGroup.add(dew);
        }
    };

    const buildBud = (prefix, origin, eulerXYZ, bS) => {
        const budGroup = new THREE.Group();
        budGroup.name = `${prefix}_group`;
        budGroup.position.set(origin[0], origin[1], origin[2]);
        budGroup.rotation.set(eulerXYZ[0], eulerXYZ[1], eulerXYZ[2]);
        animGroup.add(budGroup);

        const capGeo = makeLatheProfile([
            [0, -0.015 * bS],
            [0.014 * bS, -0.002 * bS],
            [0.025 * bS, 0.022 * bS],
            [0.022 * bS, 0.032 * bS],
            [0, 0.020 * bS]
        ], 12);
        budGroup.add(makeMesh(`${prefix}_calyx`, capGeo, matStem));

        const budGeo = makeLatheProfile([
            [0, 0.012 * bS],
            [0.020 * bS, 0.024 * bS],
            [0.036 * bS, 0.068 * bS],
            [0.034 * bS, 0.118 * bS],
            [0.018 * bS, 0.162 * bS],
            [0, 0.184 * bS]
        ], 14);
        budGroup.add(markNamedPart(makeMesh(`${prefix}_body`, budGeo, matPetalInner)));
    };

    const buildLeaf = (name, attachPos, azRad, pitchRad, leafLen, leafW) => {
        const leafGeo = makeLoftSurface([
            [0, 0, -0.010 * S],
            [0, leafLen * 0.24, leafLen * 0.30],
            [0, leafLen * 0.30, leafLen * 0.64],
            [0, leafLen * 0.16, leafLen * 0.90],
            [0, 0.02 * leafLen, leafLen]
        ], [
            { t: 0.0, profile: leafProfile, scaleX: leafW * 0.34, scaleY: leafW * 0.28 },
            { t: 0.32, profile: leafProfile, scaleX: leafW * 0.95, scaleY: leafW * 0.40 },
            { t: 0.62, profile: leafProfile, scaleX: leafW * 0.82, scaleY: leafW * 0.34 },
            { t: 0.86, profile: leafProfile, scaleX: leafW * 0.40, scaleY: leafW * 0.20 },
            { t: 1.0, profile: leafProfile, scaleX: 0.004 * S, scaleY: 0.004 * S }
        ], { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
        const leaf = makeMesh(name, leafGeo, matLeaf);
        leaf.position.set(attachPos[0], attachPos[1], attachPos[2]);
        leaf.rotation.set(pitchRad, azRad, (rand() - 0.5) * 0.12);
        animGroup.add(leaf);
        return leaf;
    };

    const baseY = L.plinthH - 0.025 * S;
    const heroTop = [0.02 * S, baseY + L.stemH, 0.05 * S];
    const mainStemPts = [
        [0, baseY, 0],
        [-0.02 * S, baseY + L.stemH * 0.34, -0.01 * S],
        [0.01 * S, baseY + L.stemH * 0.68, 0.02 * S],
        heroTop
    ];
    const mainStemGeo = makeTaperedTube(mainStemPts, [L.rStemBase * 1.25, L.rStemBase * 0.92, L.rStemTip * 1.15, L.rStemTip], 14, 10);
    animGroup.add(markNamedPart(makeMesh('lily_main_stem', mainStemGeo, matStem)));

    buildBloom('lily_hero_bloom', heroTop, [0.42, 0.18, -0.08], L.bloomScale);

    const leafSpecs = [
        [0.16, 0.35, 0.12, 0.30 * S, 0.036 * S],
        [0.24, 2.55, 0.10, 0.32 * S, 0.038 * S],
        [0.34, 4.55, 0.06, 0.28 * S, 0.035 * S],
        [0.48, 1.35, -0.04, 0.25 * S, 0.032 * S],
        [0.60, 3.65, -0.08, 0.22 * S, 0.028 * S]
    ];
    for (let li = 0; li < leafSpecs.length; li++) {
        const [u, az, pitch, lLen, lW] = leafSpecs[li];
        const sx = (-0.02 * (1 - u) + 0.01 * u) * S;
        const sy = baseY + L.stemH * u;
        const sz = (-0.01 * (1 - u) + 0.02 * u) * S;
        buildLeaf(`lily_leaf_${li + 1}`, [sx, sy, sz], az, pitch, lLen, lW);
    }

    if (bloomCount === 'trio' || bloomCount === 'bouquet') {
        const leftTop = [-0.17 * S, baseY + L.stemH * 0.78, -0.04 * S];
        const leftStemGeo = makeTaperedTube([
            [-0.01 * S, baseY + L.stemH * 0.24, 0],
            [-0.10 * S, baseY + L.stemH * 0.54, -0.02 * S],
            leftTop
        ], [L.rStemBase * 0.80, L.rStemTip * 1.05, L.rStemTip * 0.88], 10, 8);
        animGroup.add(markNamedPart(makeMesh('lily_stem_left', leftStemGeo, matStem)));
        buildBloom('lily_side_bloom_l', leftTop, [0.48, -0.95, 0.18], L.bloomScale * 0.84);

        const budTopR = [0.16 * S, baseY + L.stemH * 0.84, -0.08 * S];
        const budStemGeo = makeTaperedTube([
            [0.01 * S, baseY + L.stemH * 0.36, 0],
            [0.10 * S, baseY + L.stemH * 0.62, -0.05 * S],
            budTopR
        ], [L.rStemBase * 0.72, L.rStemTip * 0.92, L.rStemTip * 0.80], 10, 8);
        animGroup.add(makeMesh('lily_stem_bud_r', budStemGeo, matStem));
        buildBud('lily_bud_r', budTopR, [0.30, 1.05, -0.32], L.bloomScale * 0.95);
    }

    if (bloomCount === 'bouquet') {
        const rearTop = [0.14 * S, baseY + L.stemH * 0.92, 0.11 * S];
        const rearStemGeo = makeTaperedTube([
            [0.02 * S, baseY + L.stemH * 0.20, 0.02 * S],
            [0.09 * S, baseY + L.stemH * 0.58, 0.08 * S],
            rearTop
        ], [L.rStemBase * 0.82, L.rStemTip * 1.02, L.rStemTip * 0.90], 10, 8);
        animGroup.add(markNamedPart(makeMesh('lily_stem_right', rearStemGeo, matStem)));
        buildBloom('lily_side_bloom_r', rearTop, [0.54, 0.92, -0.14], L.bloomScale * 0.88);

        const budTopBack = [-0.08 * S, baseY + L.stemH * 0.96, -0.15 * S];
        const backBudStem = makeTaperedTube([
            [-0.01 * S, baseY + L.stemH * 0.42, -0.02 * S],
            [-0.05 * S, baseY + L.stemH * 0.72, -0.10 * S],
            budTopBack
        ], [L.rStemBase * 0.68, L.rStemTip * 0.88, L.rStemTip * 0.76], 10, 8);
        animGroup.add(makeMesh('lily_stem_bud_back', backBudStem, matStem));
        buildBud('lily_bud_back', budTopBack, [-0.42, 2.85, 0.16], L.bloomScale * 0.86);

        buildLeaf('lily_leaf_6', [0.06 * S, baseY + L.stemH * 0.30, 0.04 * S], 0.85, 0.14, 0.27 * S, 0.034 * S);
        buildLeaf('lily_leaf_7', [-0.06 * S, baseY + L.stemH * 0.38, -0.03 * S], 5.35, 0.10, 0.26 * S, 0.032 * S);
    }

    if (hasDewAndPebbles) {
        const pebbleSpecs = [
            [0.14 * S, 0.09 * S, 0.042 * S, 1.35, 0.58, 1.05],
            [-0.13 * S, 0.11 * S, 0.034 * S, 1.18, 0.62, 1.25],
            [0.05 * S, -0.14 * S, 0.038 * S, 1.28, 0.55, 0.96]
        ];
        for (let pi = 0; pi < pebbleSpecs.length; pi++) {
            const [px, pz, rPeb, sx, sy, sz] = pebbleSpecs[pi];
            const dist = Math.hypot(px, pz);
            const maxDist = Math.max(0.02 * S, L.rPlinth * 0.78 - rPeb * sx);
            const k = dist > maxDist ? maxDist / dist : 1;
            const pebGeo = makeSmoothBlob(rPeb, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 83 + pi * 13 });
            const peb = makeMesh(`lily_pebble_${pi + 1}`, pebGeo, matPebble);
            peb.position.set(px * k, L.plinthH * 0.94, pz * k);
            peb.rotation.y = rand() * Math.PI * 2;
            animGroup.add(peb);
        }

        const fernPts = [
            [-0.06 * S, baseY + 0.02 * S, 0.06 * S],
            [-0.09 * S, baseY + 0.12 * S, 0.09 * S],
            [-0.11 * S, baseY + 0.19 * S, 0.12 * S],
            [-0.09 * S, baseY + 0.21 * S, 0.14 * S],
            [-0.08 * S, baseY + 0.18 * S, 0.13 * S]
        ];
        const fernGeo = makeTaperedTube(fernPts, [0.011 * S, 0.009 * S, 0.007 * S, 0.006 * S, 0.005 * S], 12, 8);
        animGroup.add(makeMesh('lily_fern_fiddlehead', fernGeo, matLeaf));

        const dewDropGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.76, scaleZ: 1.1, seed: 97 });
        const dewLeaf = makeMesh('lily_leaf_dew_1', dewDropGeo, matDew, false);
        dewLeaf.position.set(0.055 * S, baseY + L.stemH * 0.25, 0.165 * S);
        animGroup.add(dewLeaf);
    }

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, baseY + L.stemH + 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_lily_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}