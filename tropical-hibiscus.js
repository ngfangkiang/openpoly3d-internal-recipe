// Asset: tropical_hibiscus | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized Tropical Hibiscus (Bunga Raya) with 5 overlapping ruffled petals, protruding golden stamen column, lush serrated foliage, and optional side bud & stone garden plinth.
export const meta = {
    id: 'tropical_hibiscus',
    name: 'Tropical Hibiscus Blossom',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_flora', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['hibiscus', 'bunga_raya', 'flower', 'tropical', 'botanical', 'plant', 'vinyl_chibi'],
    region: ['southeast_asia', 'tropical'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunga_raya_crimson', options: ['bunga_raya_crimson', 'sunset_coral', 'golden_tropic', 'royal_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.10, step: 0.05 },
        bloomOpenness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasSideBudAndPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bunga Raya Crimson', values: { colorway: 'bunga_raya_crimson', accentColor: '', stemHeight: 0.85, bloomOpenness: 1.0, hasSideBudAndPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coral Sprout', values: { colorway: 'sunset_coral', accentColor: '', stemHeight: 0.65, bloomOpenness: 0.80, hasSideBudAndPlinth: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Royal Hibiscus', values: { colorway: 'bunga_raya_crimson', accentColor: '', stemHeight: 1.10, bloomOpenness: 1.20, hasSideBudAndPlinth: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Dew Blossom', values: { colorway: 'royal_magenta', accentColor: '#FFD147', stemHeight: 0.90, bloomOpenness: 1.05, hasSideBudAndPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Tropic Wild', values: { colorway: 'golden_tropic', accentColor: '#FF7043', stemHeight: 0.95, bloomOpenness: 1.15, hasSideBudAndPlinth: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'wooden_garden_planter', 'tropical_butterfly_pet', 'stone_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunga_raya_crimson', 'sunset_coral', 'golden_tropic', 'royal_magenta'], 'bunga_raya_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.65, 1.10, 0.85);
    const bloomOpenness = clamp(options.bloomOpenness, 0.75, 1.25, 1.0);
    const hasSideBudAndPlinth = options.hasSideBudAndPlinth !== undefined ? Boolean(options.hasSideBudAndPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomOpenness, hasSideBudAndPlinth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bunga_raya_crimson: { petal: '#D92638', throat: '#6B0F22', leaf: '#2F7D3B', stem: '#4F6B35', pollen: '#FFC93C', soil: '#5A3D28', stone: '#7C858F' },
        sunset_coral: { petal: '#F26449', throat: '#A61C3C', leaf: '#388A44', stem: '#54703A', pollen: '#FFD54F', soil: '#63432B', stone: '#868D94' },
        golden_tropic: { petal: '#F5B82E', throat: '#B83227', leaf: '#2E7A3E', stem: '#4B6934', pollen: '#FFF176', soil: '#5C3F28', stone: '#7D828A' },
        royal_magenta: { petal: '#C82B78', throat: '#520E45', leaf: '#276B3E', stem: '#456136', pollen: '#FFE066', soil: '#523826', stone: '#737B87' }
    };
    const pal = PALETTES[colorway] || PALETTES.bunga_raya_crimson;
    const pollenHex = resolveHex(accentColor, pal.pollen);

    const L = strictLayout({
        S,
        rPlinth: 0.34 * S,
        plinthH: 0.068 * S,
        rMound: 0.25 * S,
        moundH: 0.095 * S,
        stemH: stemHeight * S,
        rStemBase: 0.036 * S,
        rStemTop: 0.019 * S,
        bloomOpen: bloomOpenness,
        petalW: 0.215 * bloomOpenness * S,
        petalL: 0.255 * bloomOpenness * S,
        petalThick: 0.016 * S,
        stamenLen: 0.235 * (0.9 + 0.1 * bloomOpenness) * S,
        rStigma: 0.016 * S,
        rAnther: 0.012 * S,
        leafW: 0.155 * S,
        leafL: 0.235 * S,
        bloomTopX: 0.035 * S,
        bloomTopY: (0.08 + stemHeight) * S,
        bloomTopZ: 0.075 * S
    });

    const matSoil = makeMat('mat_hibiscus_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, aoBottom: 0.56 });
    const matStone = makeMat('mat_hibiscus_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStem = makeMat('mat_hibiscus_stem', 'wood_natural', { color: pal.stem, roughness: 0.72, metalness: 0.02, microKind: 'bark' });
    const matLeaf = makeMat('mat_hibiscus_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.44, metalness: 0.04, aoBottom: 0.68 });
    const matPetal = makeMat('mat_hibiscus_petal', 'primary_surface', { color: pal.petal, roughness: 0.42, metalness: 0.03, aoBottom: 0.74 });
    const matThroat = makeMat('mat_hibiscus_throat', 'secondary_trim', { color: pal.throat, roughness: 0.48, metalness: 0.02 });
    const matBrass = makeMat('mat_hibiscus_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matPollen = makeMat('mat_hibiscus_pollen', 'emissive_core', {
        color: pollenHex, roughness: 0.24, metalness: 0.06,
        emissive: pollenHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pollenHex, dayEmissiveIntensity: 0.14,
        nightEmissive: pollenHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matDew = makeMat('mat_hibiscus_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: pollenHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pollenHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunga_raya_crimson;
        const g = rHex(applied.accentColor, p.pollen);
        if (matByName.mat_hibiscus_petal) matByName.mat_hibiscus_petal.color.set(p.petal);
        if (matByName.mat_hibiscus_throat) matByName.mat_hibiscus_throat.color.set(p.throat);
        if (matByName.mat_hibiscus_leaf) matByName.mat_hibiscus_leaf.color.set(p.leaf);
        if (matByName.mat_hibiscus_stem) matByName.mat_hibiscus_stem.color.set(p.stem);
        if (matByName.mat_hibiscus_soil) matByName.mat_hibiscus_soil.color.set(p.soil);
        if (matByName.mat_hibiscus_stone) matByName.mat_hibiscus_stone.color.set(p.stone);
        if (matByName.mat_hibiscus_pollen) {
            matByName.mat_hibiscus_pollen.color.set(g);
            setDayEmissive(matByName.mat_hibiscus_pollen, g, 0.14);
            setNightEmissive(matByName.mat_hibiscus_pollen, g, 1.35);
        }
        if (matByName.mat_hibiscus_dew) {
            setDayEmissive(matByName.mat_hibiscus_dew, '#000000', 0.0);
            setNightEmissive(matByName.mat_hibiscus_dew, g, 0.55);
        }
    });

    const baseGroup = makeGroup('hibiscus_base_group');
    animGroup.add(baseGroup);

    const moundY0 = hasSideBudAndPlinth ? L.plinthH - 0.012 * S : 0;
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.84, L.moundH * 0.72],
        [L.rMound * 0.46, L.moundH * 0.96],
        [0, L.moundH]
    ], 16);
    const soilMound = markNamedPart(makeMesh('hibiscus_soil_mound', moundGeo, matSoil));
    soilMound.position.set(0, moundY0, 0);
    baseGroup.add(soilMound);

    const rootFlareGeo = makeLatheProfile([
        [0, 0],
        [L.rStemBase * 1.68, 0],
        [L.rStemBase * 1.42, 0.032 * S],
        [L.rStemBase * 1.06, 0.085 * S],
        [0, 0.085 * S]
    ], 12);
    const rootFlare = markNamedPart(makeMesh('hibiscus_root_flare', rootFlareGeo, matStem));
    rootFlare.position.set(0, moundY0 + L.moundH * 0.65, 0);
    baseGroup.add(rootFlare);

    const stemPts = [
        [0, moundY0 + L.moundH * 0.55, 0],
        [-0.018 * S, moundY0 + L.stemH * 0.30, -0.012 * S],
        [0.010 * S, moundY0 + L.stemH * 0.64, 0.026 * S],
        [L.bloomTopX, L.bloomTopY, L.bloomTopZ]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase, L.rStemBase * 0.84, L.rStemTop * 1.15, L.rStemTop],
        12, 10, { capEnds: true }
    );
    const mainStem = markNamedPart(makeMesh('hibiscus_main_stem', stemGeo, matStem));
    animGroup.add(mainStem);

    const leafShapePts = [
        [0, 0],
        [-L.leafW * 0.36, L.leafL * 0.16],
        [-L.leafW * 0.52, L.leafL * 0.42],
        [-L.leafW * 0.44, L.leafL * 0.68],
        [-L.leafW * 0.22, L.leafL * 0.88],
        [0, L.leafL],
        [L.leafW * 0.22, L.leafL * 0.88],
        [L.leafW * 0.44, L.leafL * 0.68],
        [L.leafW * 0.52, L.leafL * 0.42],
        [L.leafW * 0.36, L.leafL * 0.16]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafShapePts, 0.014 * S, 0.005 * S, {
        axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const leafSpecs = [
        { yFrac: 0.28, yaw: 0.65, pitch: 0.48, scaleL: 1.08, xOff: -0.012 * S, zOff: -0.006 * S },
        { yFrac: 0.42, yaw: 2.35, pitch: 0.52, scaleL: 1.02, xOff: -0.008 * S, zOff: 0.004 * S },
        { yFrac: 0.54, yaw: -1.15, pitch: 0.44, scaleL: 0.96, xOff: 0.002 * S, zOff: 0.014 * S },
        { yFrac: 0.68, yaw: 3.95, pitch: 0.42, scaleL: 0.92, xOff: 0.014 * S, zOff: 0.032 * S },
        { yFrac: 0.80, yaw: -2.45, pitch: 0.38, scaleL: 0.84, xOff: 0.022 * S, zOff: 0.048 * S }
    ];
    for (let i = 0; i < leafSpecs.length; i++) {
        const sp = leafSpecs[i];
        const lGroup = makeGroup(`hibiscus_leaf_node_${i + 1}`);
        const baseY = moundY0 + L.stemH * sp.yFrac;
        lGroup.position.set(sp.xOff, baseY, sp.zOff);
        lGroup.rotation.set(0, sp.yaw + (rand() - 0.5) * 0.08, 0);
        const petioleLen = 0.075 * sp.scaleL * S;
        const petioleGeo = makeTaperedTube(
            [[0, 0, -0.012 * S], [0, 0.018 * S, petioleLen * 0.55], [0, 0.008 * S, petioleLen + 0.014 * S]],
            [0.011 * S, 0.009 * S, 0.007 * S], 6, 6, { capEnds: true }
        );
        const petiole = makeMesh(`hibiscus_petiole_${i + 1}`, petioleGeo, matStem);
        const blade = markNamedPart(makeMesh(`hibiscus_leaf_${i + 1}`, leafGeo, matLeaf));
        blade.position.set(0, 0.008 * S, petioleLen);
        blade.rotation.set(sp.pitch + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.09);
        blade.scale.set(sp.scaleL, sp.scaleL, sp.scaleL);
        lGroup.add(petiole, blade);
        animGroup.add(lGroup);
    }
    leafGeo.dispose();

    const bloomGroup = markNamedPart(makeGroup('hibiscus_bloom_head'));
    bloomGroup.position.set(L.bloomTopX, L.bloomTopY, L.bloomTopZ);
    bloomGroup.rotation.set(0.62, 0.14, -0.06);
    animGroup.add(bloomGroup);

    const calyxGeo = makeLatheProfile([
        [0, -0.032 * S],
        [L.rStemTop * 1.15, -0.030 * S],
        [0.044 * S, -0.004 * S],
        [0.058 * S, 0.030 * S],
        [0.042 * S, 0.046 * S],
        [0, 0.046 * S]
    ], 14);
    const calyxCup = markNamedPart(makeMesh('hibiscus_calyx_cup', calyxGeo, matLeaf));
    bloomGroup.add(calyxCup);

    const sepalGeo = makeTaperedTube(
        [[0, 0.014 * S, 0.032 * S], [0, 0.022 * S, 0.072 * S], [0, 0.006 * S, 0.118 * S]],
        [0.018 * S, 0.014 * S, 0.004 * S], 6, 6, { profile: 'ribbon', aspect: 0.42, capEnds: true }
    );
    for (let s = 0; s < 5; s++) {
        const ang = (s / 5) * Math.PI * 2 + Math.PI / 5;
        const sepal = makeMesh(`hibiscus_sepal_${s + 1}`, sepalGeo, matLeaf);
        sepal.rotation.y = ang;
        bloomGroup.add(sepal);
    }
    sepalGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, 0.018 * S],
        [0.046 * S, 0.022 * S],
        [0.064 * L.bloomOpen * S, 0.056 * S],
        [0.038 * S, 0.066 * S],
        [0, 0.052 * S]
    ], 14);
    const throatCore = markNamedPart(makeMesh('hibiscus_throat_core', throatGeo, matThroat));
    bloomGroup.add(throatCore);

    const petalGeo = makeCurvedPatch(L.petalW, L.petalL, L.petalThick, 2.2, -1.15, { segX: 7, segY: 7, oval: 0.78 });
    const veinGeo = makeTaperedTube(
        [[0, 0.022 * S, 0.022 * S], [0, 0.058 * S, L.petalL * 0.48], [0, 0.072 * S, L.petalL * 0.82]],
        [0.010 * S, 0.006 * S, 0.003 * S], 6, 6, { capEnds: true }
    );
    for (let p = 0; p < 5; p++) {
        const ang = (p / 5) * Math.PI * 2;
        const petalPivot = makeGroup(`hibiscus_petal_slot_${p + 1}`);
        petalPivot.rotation.y = ang;
        const petalMesh = markNamedPart(makeMesh(`hibiscus_petal_${p + 1}`, petalGeo, matPetal));
        petalMesh.position.set(0, 0.056 * S + p * 0.0038 * S, L.petalL * 0.52);
        petalMesh.rotation.set(-1.18 + (rand() - 0.5) * 0.05, 0, 0.14);
        const veinMesh = makeMesh(`hibiscus_petal_vein_${p + 1}`, veinGeo, matThroat);
        veinMesh.position.set(0, p * 0.0035 * S, 0);
        petalPivot.add(petalMesh, veinMesh);
        bloomGroup.add(petalPivot);
    }
    petalGeo.dispose();
    veinGeo.dispose();

    const stamenPts = [
        [0, 0.024 * S, 0],
        [0.004 * S, 0.024 * S + L.stamenLen * 0.38, 0.012 * S],
        [0.008 * S, 0.024 * S + L.stamenLen * 0.72, 0.032 * S],
        [0.010 * S, 0.024 * S + L.stamenLen, 0.056 * S]
    ];
    const stamenGeo = makeTaperedTube(
        stamenPts,
        [0.018 * S, 0.014 * S, 0.011 * S, 0.009 * S],
        10, 8, { capEnds: true }
    );
    const stamenColumn = markNamedPart(makeMesh('hibiscus_stamen_column', stamenGeo, matPetal));
    bloomGroup.add(stamenColumn);

    const stigmaTip = stamenPts[3];
    const stigmaGeo = makeSmoothBlob(L.rStigma, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    for (let st = 0; st < 5; st++) {
        const a = (st / 5) * Math.PI * 2;
        const pad = makeMesh(`hibiscus_stigma_${st + 1}`, stigmaGeo, matThroat);
        pad.position.set(
            stigmaTip[0] + Math.cos(a) * 0.018 * S,
            stigmaTip[1] + 0.010 * S,
            stigmaTip[2] + Math.sin(a) * 0.018 * S
        );
        bloomGroup.add(pad);
    }
    stigmaGeo.dispose();

    const antherGeo = makeSmoothBlob(L.rAnther, { wSeg: 7, hSeg: 5, amp: 0.10, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.0 });
    for (let an = 0; an < 10; an++) {
        const t = 0.56 + (an / 9) * 0.34;
        const a = an * 1.88;
        const cx = 0.004 * S + t * 0.006 * S;
        const cy = 0.024 * S + L.stamenLen * t;
        const cz = t * t * 0.056 * S;
        const rad = 0.032 * S;
        const ax = cx + Math.cos(a) * rad;
        const ay = cy + 0.006 * S;
        const az = cz + Math.sin(a) * rad;
        makeStrutBetween(`hibiscus_filament_${an + 1}`, [cx, cy, cz], [ax, ay, az], 0.0032 * S, matPollen, { parent: bloomGroup, embed: 0.004 * S, radialSeg: 5 });
        const bud = makeMesh(`hibiscus_anther_${an + 1}`, antherGeo, matPollen);
        bud.position.set(ax, ay, az);
        bloomGroup.add(bud);
    }
    antherGeo.dispose();

    if (hasSideBudAndPlinth) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth, 0],
            [L.rPlinth * 1.02, L.plinthH * 0.35],
            [L.rPlinth * 0.96, L.plinthH * 0.92],
            [L.rPlinth * 0.88, L.plinthH],
            [0, L.plinthH]
        ], 20);
        const gardenPlinth = markNamedPart(makeMesh('hibiscus_garden_plinth', plinthGeo, matStone));
        baseGroup.add(gardenPlinth);

        const pebbleGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05 });
        const pebbleCoords = [
            [-0.19 * S, L.plinthH + 0.014 * S, 0.14 * S, 0.4, 0.95],
            [0.21 * S, L.plinthH + 0.012 * S, -0.11 * S, 1.8, 0.82],
            [-0.14 * S, L.plinthH + 0.013 * S, -0.18 * S, 2.7, 0.90]
        ];
        for (let k = 0; k < pebbleCoords.length; k++) {
            const [px, py, pz, ry, sc] = pebbleCoords[k];
            const peb = makeMesh(`hibiscus_pebble_${k + 1}`, pebbleGeo, matStone);
            peb.position.set(px, py, pz);
            peb.rotation.y = ry;
            peb.scale.setScalar(sc);
            baseGroup.add(peb);
        }
        pebbleGeo.dispose();

        const mossGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15 });
        for (const [mi, mx, mz] of [[1, 0.15 * S, 0.14 * S], [2, -0.17 * S, -0.05 * S]]) {
            const moss = makeMesh(`hibiscus_moss_puff_${mi}`, mossGeo, matLeaf);
            moss.position.set(mx, L.plinthH + 0.024 * S, mz);
            baseGroup.add(moss);
        }
        mossGeo.dispose();

        const plaqueMesh = markNamedPart(makeMesh('hibiscus_garden_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.052 * S, 0.022 * S, 0.005 * S, 2, 2.5)), matBrass));
        plaqueMesh.position.set(0.14 * S, L.plinthH * 0.56, L.rPlinth * 0.92);
        plaqueMesh.rotation.set(-0.22, 0.38, 0);
        baseGroup.add(plaqueMesh);

        const plaqueDecalMat = makeCanvasDecal('mat_hibiscus_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B2818';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8C168';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF5D6';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HIBISCUS', w * 0.5, h * 0.52, w - 36);
        }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });
        mountSurfaceDecal('hibiscus_plaque_label', plaqueMesh, plaqueDecalMat, [0.118 * S, 0.040 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: plaqueMesh
        });

        const budStartY = moundY0 + L.stemH * 0.48;
        const budTipPos = [-0.21 * S, moundY0 + L.stemH * 0.80, -0.06 * S];
        const budStemGeo = makeTaperedTube(
            [[-0.004 * S, budStartY, 0.004 * S], [-0.11 * S, budStartY + L.stemH * 0.16, -0.025 * S], budTipPos],
            [0.016 * S, 0.013 * S, 0.010 * S], 8, 8, { capEnds: true }
        );
        const budStem = markNamedPart(makeMesh('hibiscus_bud_stem', budStemGeo, matStem));
        animGroup.add(budStem);

        const budGroup = markNamedPart(makeGroup('hibiscus_side_bud'));
        budGroup.position.set(budTipPos[0], budTipPos[1], budTipPos[2]);
        budGroup.rotation.set(-0.22, -0.45, 0.52);
        animGroup.add(budGroup);

        const budCalyxGeo = makeLatheProfile([
            [0, -0.012 * S],
            [0.014 * S, -0.010 * S],
            [0.036 * S, 0.022 * S],
            [0.032 * S, 0.056 * S],
            [0, 0.052 * S]
        ], 12);
        budGroup.add(makeMesh('hibiscus_bud_calyx', budCalyxGeo, matLeaf));

        const budPetalGeo = makeLatheProfile([
            [0, 0.036 * S],
            [0.034 * S, 0.052 * S],
            [0.042 * S, 0.088 * S],
            [0.024 * S, 0.132 * S],
            [0, 0.158 * S]
        ], 12);
        budGroup.add(markNamedPart(makeMesh('hibiscus_bud_petals', budPetalGeo, matPetal)));

        const dewGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
        const dewSpots = [
            [0.075 * L.bloomOpen * S, 0.086 * S, 0.145 * L.bloomOpen * S],
            [-0.105 * L.bloomOpen * S, 0.092 * S, 0.075 * L.bloomOpen * S],
            [0.032 * L.bloomOpen * S, 0.082 * S, -0.132 * L.bloomOpen * S]
        ];
        for (let d = 0; d < dewSpots.length; d++) {
            const dew = makeMesh(`hibiscus_dewdrop_${d + 1}`, dewGeo, matDew, false);
            dew.position.set(dewSpots[d][0], dewSpots[d][1], dewSpots[d][2]);
            bloomGroup.add(dew);
        }
        dewGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.02 * S, (hasSideBudAndPlinth ? L.rPlinth : L.rMound) + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.bloomTopX, L.bloomTopY + L.stamenLen * 0.85, L.bloomTopZ + 0.05 * S], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_hibiscus_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_hibiscus_foliage', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}