// Asset: flowering_bush | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi flowering garden bush with gnarled woody stems, layered cloud-puff foliage,
// scalloped 5-petal blossoms, buds, dewdrops, and optional mossy garden stones with toadstools.

export const meta = {
    id: 'flowering_bush',
    name: 'Flowering Bush',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'seasonal_bloom', 'night_glow_pollen', 'equippable_sockets'],
    sceneTags: ['bush', 'shrub', 'flowers', 'foliage', 'nature', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_rose', options: ['spring_rose', 'summer_sunburst', 'autumn_berry', 'moonlit_lavender'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        bloomClusters: { type: 'number', group: 'structure', default: 9, min: 5, max: 13, step: 2 },
        hasMossyStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Rose Bush', values: { season: 'spring_rose', accentColor: '', foliageSpread: 1.0, bloomClusters: 9, hasMossyStones: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sunburst Shrub', values: { season: 'summer_sunburst', accentColor: '', foliageSpread: 0.80, bloomClusters: 5, hasMossyStones: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Lush Grand Hedgerow', values: { season: 'spring_rose', accentColor: '', foliageSpread: 1.25, bloomClusters: 13, hasMossyStones: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Glowbush', values: { season: 'moonlit_lavender', accentColor: '#00E5FF', foliageSpread: 1.05, bloomClusters: 9, hasMossyStones: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Berry Thicket', values: { season: 'autumn_berry', accentColor: '#FF9E2C', foliageSpread: 1.15, bloomClusters: 7, hasMossyStones: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_garden_boulder', 'stone_garden_lantern', 'wooden_garden_bench', 'oak_meadow_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeSmoothBlob, makeTaperedTube, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_rose', 'summer_sunburst', 'autumn_berry', 'moonlit_lavender'], 'spring_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const bloomClusters = clampInt(options.bloomClusters, 5, 13, 9);
    const hasMossyStones = options.hasMossyStones !== undefined ? Boolean(options.hasMossyStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, foliageSpread, bloomClusters, hasMossyStones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_rose: { leafBase: '#3A8D40', leafHi: '#5BB64A', petal: '#F26B8A', petalAlt: '#FFD1DC', pollen: '#FFD24C', soil: '#6B4C35', bark: '#6E4726', stone: '#7C8590' },
        summer_sunburst: { leafBase: '#2F7D3B', leafHi: '#56AD44', petal: '#FFB627', petalAlt: '#FFF3B0', pollen: '#FF7B29', soil: '#6D5038', bark: '#6A4628', stone: '#848A92' },
        autumn_berry: { leafBase: '#7D682B', leafHi: '#B8762E', petal: '#D64550', petalAlt: '#F49D52', pollen: '#FFCC4D', soil: '#5E422E', bark: '#5C3A20', stone: '#747A82' },
        moonlit_lavender: { leafBase: '#2A6368', leafHi: '#42908A', petal: '#9B7BF2', petalAlt: '#D7C4FF', pollen: '#64F0FF', soil: '#4B4358', bark: '#4C3D52', stone: '#687182' }
    };
    const pal = PALETTES[season] || PALETTES.spring_rose;
    const pollenHex = resolveHex(accentColor, pal.pollen);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        bloomClusters,
        rSoil: 0.44 * foliageSpread * S,
        soilY: 0.105 * S,
        stemBaseY: 0.08 * S,
        canopyBaseY: 0.36 * S,
        rCrown: 0.34 * foliageSpread * S,
        rShoulder: 0.27 * foliageSpread * S,
        rFlower: 0.082 * S,
        rStamen: 0.028 * S,
        topY: (0.76 + 0.14 * foliageSpread) * S
    });

    const matSoil = makeMat('mat_bush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matBark = makeMat('mat_bush_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matLeafBase = makeMat('mat_bush_leaf_base', 'primary_surface', {
        color: pal.leafBase, roughness: 0.64, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06
    });
    const matLeafHi = makeMat('mat_bush_leaf_hi', 'secondary_trim', {
        color: pal.leafHi, roughness: 0.54, metalness: 0.02, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.08
    });
    const matPetal = makeMat('mat_bush_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.42, metalness: 0.02, surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matPetalAlt = makeMat('mat_bush_petal_alt', 'cloth_accent', {
        color: pal.petalAlt, roughness: 0.44, metalness: 0.02, surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matPollen = makeMat('mat_bush_pollen', 'emissive_core', {
        color: pollenHex, roughness: 0.16, metalness: 0.08,
        emissive: pollenHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: pollenHex, dayEmissiveIntensity: 0.14,
        nightEmissive: pollenHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matDew = makeMat('mat_bush_dew', 'glass_clear', {
        color: '#D8F5FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_rose;
        const g = rHex(applied.accentColor, p.pollen);
        if (matByName.mat_bush_soil) matByName.mat_bush_soil.color.set(p.soil);
        if (matByName.mat_bush_stone) matByName.mat_bush_stone.color.set(p.stone);
        if (matByName.mat_bush_bark) matByName.mat_bush_bark.color.set(p.bark);
        if (matByName.mat_bush_leaf_base) matByName.mat_bush_leaf_base.color.set(p.leafBase);
        if (matByName.mat_bush_leaf_hi) matByName.mat_bush_leaf_hi.color.set(p.leafHi);
        if (matByName.mat_bush_petal) matByName.mat_bush_petal.color.set(p.petal);
        if (matByName.mat_bush_petal_alt) matByName.mat_bush_petal_alt.color.set(p.petalAlt);
        if (matByName.mat_bush_pollen) {
            matByName.mat_bush_pollen.color.set(g);
            setDayEmissive(matByName.mat_bush_pollen, g, 0.14);
            setNightEmissive(matByName.mat_bush_pollen, g, 1.55);
        }
    });

    // 1. Grounded organic soil mound & mossy root collar
    const soilGeo = makeSmoothBlob(L.rSoil, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.4, scaleX: 1.12, scaleY: 0.28, scaleZ: 1.06, seed: 11 });
    const soilMound = markNamedPart(makeMesh('bush_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.soilY, 0);
    animGroup.add(soilMound);

    const mossCushionGeo = makeSmoothBlob(L.rSoil * 0.78, { wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.08, scaleY: 0.24, scaleZ: 1.04, seed: 17 });
    const mossCushion = makeMesh('bush_moss_collar', mossCushionGeo, matLeafBase);
    mossCushion.position.set(0.03 * S, L.soilY + 0.065 * S, 0.02 * S);
    animGroup.add(mossCushion);

    // 2. Gnarled woody shrub stems branching from soil into canopy puffs
    const stemTargets = [
        [0.02 * S, 0.56 * S, -0.02 * S],
        [0.24 * L.spread * S, 0.42 * S, 0.18 * L.spread * S],
        [-0.26 * L.spread * S, 0.40 * S, 0.16 * L.spread * S],
        [0.18 * L.spread * S, 0.43 * S, -0.24 * L.spread * S],
        [-0.20 * L.spread * S, 0.39 * S, -0.22 * L.spread * S]
    ];
    for (let i = 0; i < stemTargets.length; i++) {
        const [tx, ty, tz] = stemTargets[i];
        const pts = [
            [tx * 0.12, L.stemBaseY, tz * 0.12],
            [tx * 0.52, (L.stemBaseY + ty) * 0.48, tz * 0.52],
            [tx, ty, tz]
        ];
        const stemGeo = makeTaperedTube(pts, [0.048 * S, 0.034 * S, 0.018 * S], 8, 6, { capEnds: true });
        const stemMesh = makeMesh(`bush_wood_stem_${i + 1}`, stemGeo, matBark);
        if (i === 0) markNamedPart(stemMesh);
        animGroup.add(stemMesh);
    }

    // 3. Primary canopy: 6 plump vinyl cloud-puff foliage clusters (asymmetric crown + 5 shoulders)
    const puffSpecs = [
        { name: 'bush_canopy_crown', pos: [0.03 * S, L.canopyBaseY + 0.26 * S, -0.02 * S], r: L.rCrown, sx: 1.12, sy: 0.94, sz: 1.06, mat: matLeafHi, seed: 21, hero: true },
        { name: 'bush_canopy_front_l', pos: [0.24 * L.spread * S, L.canopyBaseY + 0.06 * S, 0.22 * L.spread * S], r: L.rShoulder, sx: 1.14, sy: 0.86, sz: 1.08, mat: matLeafBase, seed: 31, hero: false },
        { name: 'bush_canopy_front_r', pos: [-0.26 * L.spread * S, L.canopyBaseY + 0.08 * S, 0.18 * L.spread * S], r: L.rShoulder * 1.04, sx: 1.10, sy: 0.88, sz: 1.12, mat: matLeafHi, seed: 43, hero: false },
        { name: 'bush_canopy_back_l', pos: [0.22 * L.spread * S, L.canopyBaseY + 0.10 * S, -0.24 * L.spread * S], r: L.rShoulder * 1.02, sx: 1.12, sy: 0.90, sz: 1.06, mat: matLeafBase, seed: 57, hero: false },
        { name: 'bush_canopy_back_r', pos: [-0.22 * L.spread * S, L.canopyBaseY + 0.05 * S, -0.22 * L.spread * S], r: L.rShoulder * 0.96, sx: 1.08, sy: 0.84, sz: 1.10, mat: matLeafBase, seed: 69, hero: false },
        { name: 'bush_canopy_crest', pos: [-0.08 * L.spread * S, L.canopyBaseY + 0.34 * S, 0.08 * L.spread * S], r: L.rShoulder * 0.82, sx: 1.06, sy: 0.86, sz: 1.02, mat: matLeafHi, seed: 83, hero: false }
    ];
    for (const pf of puffSpecs) {
        const g = makeSmoothBlob(pf.r, { wSeg: 12, hSeg: 9, amp: 0.09, freq: 2.3, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed });
        const m = makeMesh(pf.name, g, pf.mat);
        m.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        if (pf.hero) markNamedPart(m);
        animGroup.add(m);
    }

    // 4. Secondary sculpted 3D vinyl leaf sprigs around the lower perimeter
    const leafPts = [
        [0, 0], [0.052 * S, 0.048 * S], [0.070 * S, 0.125 * S], [0.042 * S, 0.205 * S],
        [0, 0.255 * S], [-0.042 * S, 0.205 * S], [-0.070 * S, 0.125 * S], [-0.052 * S, 0.048 * S]
    ];
    const leafSprigGeo = makeBeveledExtrude(leafPts, 0.016 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const leafCount = 8;
    for (let li = 0; li < leafCount; li++) {
        const ang = (li / leafCount) * Math.PI * 2 + 0.22;
        const rRing = 0.34 * L.spread * S;
        const lm = makeMesh(`bush_leaf_sprig_${li + 1}`, leafSprigGeo, li % 2 === 0 ? matLeafHi : matLeafBase);
        lm.position.set(Math.cos(ang) * rRing, L.soilY + 0.14 * S + (li % 2) * 0.04 * S, Math.sin(ang) * rRing);
        lm.rotation.set(0.32 + (rand() - 0.5) * 0.16, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(lm);
    }
    leafSprigGeo.dispose();

    // 5. Tertiary sculpted 5-petal vinyl blossoms & glowing stamen domes embedded directly onto puff surfaces
    const petalPts = [];
    const petalSegs = 35;
    for (let k = 0; k < petalSegs; k++) {
        const theta = (k / petalSegs) * Math.PI * 2;
        const rRad = L.rFlower * (0.58 + 0.42 * Math.pow(Math.abs(Math.cos(2.5 * theta)), 0.72));
        petalPts.push([Math.cos(theta) * rRad, Math.sin(theta) * rRad]);
    }
    const corollaGeo = makeBeveledExtrude(petalPts, 0.022 * S, 0.007 * S, { axis: 'y', bevelSegments: 2 });
    const stamenGeo = makeSmoothBlob(L.rStamen, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0, seed: 97 });

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const flowerSlots = [
        { puff: 0, az: 0.35, el: 0.85, alt: false, sc: 1.12 },
        { puff: 1, az: 0.72, el: 0.38, alt: true, sc: 1.04 },
        { puff: 2, az: 2.38, el: 0.42, alt: false, sc: 1.08 },
        { puff: 5, az: 1.45, el: 0.92, alt: true, sc: 1.00 },
        { puff: 3, az: -0.78, el: 0.46, alt: false, sc: 1.02 },
        { puff: 4, az: -2.25, el: 0.44, alt: true, sc: 0.98 },
        { puff: 0, az: -1.65, el: 0.78, alt: false, sc: 1.06 },
        { puff: 1, az: 1.55, el: 0.28, alt: false, sc: 0.92 },
        { puff: 2, az: 1.85, el: 0.30, alt: true, sc: 0.96 },
        { puff: 3, az: -1.42, el: 0.34, alt: true, sc: 0.94 },
        { puff: 4, az: -2.85, el: 0.36, alt: false, sc: 0.92 },
        { puff: 5, az: 0.12, el: 0.72, alt: false, sc: 0.90 },
        { puff: 0, az: 2.75, el: 0.74, alt: true, sc: 0.94 }
    ];

    const activeBlooms = Math.min(L.bloomClusters, flowerSlots.length);
    for (let bi = 0; bi < activeBlooms; bi++) {
        const slot = flowerSlots[bi];
        const pf = puffSpecs[slot.puff];
        const cosEl = Math.cos(slot.el);
        const dx = Math.cos(slot.az) * cosEl;
        const dy = Math.sin(slot.el);
        const dz = Math.sin(slot.az) * cosEl;
        dirVec.set(dx, dy, dz).normalize();

        const surfX = pf.pos[0] + dx * pf.r * pf.sx * 0.90;
        const surfY = pf.pos[1] + dy * pf.r * pf.sy * 0.90;
        const surfZ = pf.pos[2] + dz * pf.r * pf.sz * 0.90;

        const blossom = makeMesh(`bush_flower_${bi + 1}`, corollaGeo, slot.alt ? matPetalAlt : matPetal);
        blossom.position.set(surfX, surfY, surfZ);
        blossom.quaternion.setFromUnitVectors(upVec, dirVec);
        blossom.rotateY(bi * 1.15);
        blossom.scale.setScalar(slot.sc);
        if (bi === 0) markNamedPart(blossom);
        animGroup.add(blossom);

        const stamen = makeMesh(`bush_stamen_${bi + 1}`, stamenGeo, matPollen, false);
        stamen.position.set(
            surfX + dirVec.x * (0.018 * S * slot.sc),
            surfY + dirVec.y * (0.018 * S * slot.sc),
            surfZ + dirVec.z * (0.018 * S * slot.sc)
        );
        stamen.scale.setScalar(slot.sc);
        animGroup.add(stamen);
    }
    corollaGeo.dispose();
    stamenGeo.dispose();

    // 6. Unopened closed teardrop flower buds + glossy dewdrops
    const budGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.014 * S], [0.032 * S, 0.042 * S], [0.020 * S, 0.072 * S], [0, 0.092 * S]
    ], 8);
    const budSlots = [
        { puff: 1, az: 0.22, el: 0.55 },
        { puff: 2, az: 2.95, el: 0.52 },
        { puff: 3, az: -0.35, el: 0.58 },
        { puff: 4, az: -1.85, el: 0.50 },
        { puff: 5, az: 2.15, el: 0.85 }
    ];
    for (let u = 0; u < budSlots.length; u++) {
        const bs = budSlots[u];
        const pf = puffSpecs[bs.puff];
        const cosEl = Math.cos(bs.el);
        const dx = Math.cos(bs.az) * cosEl;
        const dy = Math.sin(bs.el);
        const dz = Math.sin(bs.az) * cosEl;
        dirVec.set(dx, dy, dz).normalize();

        const bud = makeMesh(`bush_bud_${u + 1}`, budGeo, u % 2 === 0 ? matPetal : matPetalAlt);
        bud.position.set(
            pf.pos[0] + dx * pf.r * pf.sx * 0.86,
            pf.pos[1] + dy * pf.r * pf.sy * 0.86,
            pf.pos[2] + dz * pf.r * pf.sz * 0.86
        );
        bud.quaternion.setFromUnitVectors(upVec, dirVec);
        animGroup.add(bud);
    }
    budGeo.dispose();

    const dewGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.0, seed: 109 });
    const dewSlots = [
        { puff: 0, az: 1.05, el: 1.05 },
        { puff: 1, az: 1.12, el: 0.68 },
        { puff: 2, az: 2.02, el: 0.66 },
        { puff: 5, az: -0.65, el: 1.02 }
    ];
    for (let di = 0; di < dewSlots.length; di++) {
        const ds = dewSlots[di];
        const pf = puffSpecs[ds.puff];
        const cosEl = Math.cos(ds.el);
        const dx = Math.cos(ds.az) * cosEl;
        const dy = Math.sin(ds.el);
        const dz = Math.sin(ds.az) * cosEl;
        const dew = makeMesh(`bush_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(
            pf.pos[0] + dx * pf.r * pf.sx * 0.94,
            pf.pos[1] + dy * pf.r * pf.sy * 0.94,
            pf.pos[2] + dz * pf.r * pf.sz * 0.94
        );
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // 7. Hero Asymmetry: Mossy garden stones, woodland toadstools, and arching blossom sprig
    if (hasMossyStones) {
        const stoneConfigs = [
            { name: 'bush_garden_stone_1', pos: [-0.36 * L.spread * S, 0.095 * S, 0.28 * L.spread * S], r: 0.14 * S, sx: 1.25, sy: 0.76, sz: 1.05, ry: 0.35, seed: 131 },
            { name: 'bush_garden_stone_2', pos: [-0.22 * L.spread * S, 0.068 * S, 0.38 * L.spread * S], r: 0.095 * S, sx: 1.18, sy: 0.72, sz: 1.10, ry: -0.42, seed: 149 },
            { name: 'bush_garden_stone_3', pos: [0.34 * L.spread * S, 0.082 * S, -0.28 * L.spread * S], r: 0.115 * S, sx: 1.22, sy: 0.74, sz: 1.04, ry: 0.82, seed: 163 }
        ];
        for (let si = 0; si < stoneConfigs.length; si++) {
            const sc = stoneConfigs[si];
            const sg = bakeConvexEdgeHighlight(makeSmoothBlob(sc.r, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.1, scaleX: sc.sx, scaleY: sc.sy, scaleZ: sc.sz, seed: sc.seed }), 0.14);
            const sm = makeMesh(sc.name, sg, matStone);
            sm.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
            sm.rotation.y = sc.ry;
            if (si === 0) markNamedPart(sm);
            animGroup.add(sm);
        }

        const mushStemGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.018 * S, 0.045 * S], [0.015 * S, 0.085 * S], [0, 0.085 * S]
        ], 8);
        const mushCapGeo = makeLatheProfile([
            [0, 0.068 * S], [0.052 * S, 0.072 * S], [0.048 * S, 0.098 * S], [0.026 * S, 0.118 * S], [0, 0.124 * S]
        ], 10);
        const mushSpots = [
            { x: 0.34 * L.spread * S, z: 0.24 * L.spread * S, sc: 1.0, tiltZ: -0.14 },
            { x: 0.42 * L.spread * S, z: 0.18 * L.spread * S, sc: 0.74, tiltZ: -0.24 }
        ];
        for (let mi = 0; mi < mushSpots.length; mi++) {
            const ms = mushSpots[mi];
            const st = makeMesh(`bush_toadstool_stem_${mi + 1}`, mushStemGeo, matPetalAlt);
            st.position.set(ms.x, L.soilY * 0.45, ms.z);
            st.rotation.z = ms.tiltZ;
            st.scale.setScalar(ms.sc);
            const cp = makeMesh(`bush_toadstool_cap_${mi + 1}`, mushCapGeo, matPetal);
            cp.position.set(ms.x, L.soilY * 0.45, ms.z);
            cp.rotation.z = ms.tiltZ;
            cp.scale.setScalar(ms.sc);
            animGroup.add(st, cp);
        }
        mushStemGeo.dispose();
        mushCapGeo.dispose();

        const archPts = [
            [0.14 * L.spread * S, L.canopyBaseY + 0.18 * S, 0.10 * L.spread * S],
            [0.34 * L.spread * S, L.canopyBaseY + 0.36 * S, 0.18 * L.spread * S],
            [0.44 * L.spread * S, L.canopyBaseY + 0.28 * S, 0.24 * L.spread * S]
        ];
        const archTwig = markNamedPart(makeMesh('bush_arch_twig', makeTaperedTube(archPts, [0.020 * S, 0.013 * S, 0.008 * S], 8, 6, { capEnds: true }), matBark));
        animGroup.add(archTwig);

        const tipBudGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.016 * S], [0.032 * S, 0.044 * S], [0, 0.088 * S]
        ], 8);
        const tipBud = makeMesh('bush_arch_twig_bud', tipBudGeo, matPollen, false);
        tipBud.position.set(0.44 * L.spread * S, L.canopyBaseY + 0.28 * S, 0.24 * L.spread * S);
        tipBud.rotation.set(0.35, 0.2, -0.78);
        animGroup.add(tipBud);
    }

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0.02 * S, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_flowering_bush_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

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