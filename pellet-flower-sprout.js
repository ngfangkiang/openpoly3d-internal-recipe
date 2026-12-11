// Asset: pellet_flower_sprout | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Botanical Diorama — Sculpted Soil Mound, Curved Stem, Layered Petals & Glossy Numbered Nectar Pellet
export const meta = {
    id: 'pellet_flower_sprout',
    name: 'Pellet Flower Sprout',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_flora', 'collectible_pellet', 'night_bioluminescence'],
    sceneTags: ['nature', 'flower', 'sprout', 'plant', 'pellet', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_nectar', options: ['ruby_nectar', 'cobalt_bloom', 'sunburst_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.36, max: 0.78, step: 0.07 },
        petalCount: { type: 'select', group: 'structure', default: '5', options: ['5', '6', '8'] },
        hasSideSproutAndStamens: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Nectar Sprout', values: { colorway: 'ruby_nectar', accentColor: '', stemHeight: 0.56, petalCount: '5', hasSideSproutAndStamens: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Cobalt Bud', values: { colorway: 'cobalt_bloom', accentColor: '', stemHeight: 0.36, petalCount: '5', hasSideSproutAndStamens: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Sunburst Bloom', values: { colorway: 'sunburst_gold', accentColor: '', stemHeight: 0.78, petalCount: '8', hasSideSproutAndStamens: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Bloom', values: { colorway: 'cobalt_bloom', accentColor: '#00E5FF', stemHeight: 0.56, petalCount: '6', hasSideSproutAndStamens: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Eight-Petal', values: { colorway: 'sunburst_gold', accentColor: '', stemHeight: 0.63, petalCount: '8', hasSideSproutAndStamens: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_meadow_boulder', 'glowing_nectar_pod', 'spotted_forest_mushroom', 'wooden_garden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_nectar', 'cobalt_bloom', 'sunburst_gold'], 'ruby_nectar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.36, 0.78, 0.56);
    const petalCountStr = pick(String(options.petalCount ?? '5'), ['5', '6', '8'], '5');
    const petalCount = parseInt(petalCountStr, 10);
    const hasSideSproutAndStamens = options.hasSideSproutAndStamens !== undefined ? Boolean(options.hasSideSproutAndStamens) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        stemHeight,
        petalCount: petalCountStr,
        hasSideSproutAndStamens,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ruby_nectar: {
            petal: '#D94452',
            pellet: '#E63946',
            pelletRim: '#FFF3E0',
            stem: '#56A846',
            leaf: '#3B8C5A',
            moss: '#4A933E',
            soil: '#5E422E',
            glow: '#FF9E2C'
        },
        cobalt_bloom: {
            petal: '#3474D9',
            pellet: '#2463D6',
            pelletRim: '#EBF5FF',
            stem: '#4FA658',
            leaf: '#2E7D5E',
            moss: '#3E8A4D',
            soil: '#563F30',
            glow: '#00E5FF'
        },
        sunburst_gold: {
            petal: '#E8B238',
            pellet: '#F2A91D',
            pelletRim: '#FFF9E6',
            stem: '#64AD42',
            leaf: '#438F48',
            moss: '#55993B',
            soil: '#664830',
            glow: '#FFD147'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_nectar;
    const glowHex = resolveHex(accentColor, pal.glow);
    const pelletRankLabel = petalCount >= 8 ? '10' : (petalCount >= 6 ? '5' : '1');

    const L = strictLayout({
        S,
        rMound: 0.25 * S,
        moundH: 0.11 * S,
        stemH: stemHeight * S,
        rStemBase: 0.056 * S,
        rStemMid: 0.036 * S,
        rStemTop: 0.032 * S,
        stemTipX: 0.018 * S,
        stemTipZ: 0.042 * S,
        rCalyx: 0.115 * S,
        calyxH: 0.078 * S,
        rPellet: 0.135 * S,
        pelletH: 0.068 * S,
        rPelletFlat: 0.106 * S,
        petalLen: 0.205 * S,
        petalW: (petalCount >= 8 ? 0.072 : 0.088) * S,
        petalThick: 0.022 * S,
        leafLen: 0.24 * S,
        leafW: 0.095 * S,
        flowerTiltX: 0.26,
        flowerTiltZ: -0.06,
        petalCount,
        hasSideSproutAndStamens
    });

    const matSoil = makeMat('mat_sprout_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.0,
        weathering: roleProfile.weatheringPreset
    });
    const matPebble = makeMat('mat_sprout_pebble', 'stone_mineral', {
        color: '#7A828E',
        roughness: 0.88,
        metalness: 0.02
    });
    const matMoss = makeMat('mat_sprout_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_sprout_stem', 'organic_skin', {
        color: pal.stem,
        roughness: 0.48,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_sprout_leaf', 'primary_surface', {
        color: pal.leaf,
        roughness: 0.46,
        metalness: 0.03,
        aoMode: 'warm'
    });
    const matPetal = makeMat('mat_sprout_petal', 'cloth_accent', {
        color: pal.petal,
        roughness: 0.40,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matPellet = makeMat('mat_sprout_pellet', 'primary_surface', {
        color: pal.pellet,
        roughness: 0.14,
        metalness: 0.08,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        hdrClearcoat: 0.95,
        hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_sprout_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const pelletDecalMat = makeCanvasDecal('mat_pellet_numeral_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.strokeStyle = pal.pelletRim;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.14)';
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.72, -Math.PI * 0.82, -Math.PI * 0.38);
        ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.lineCap = 'round';
        ctx2d.stroke();

        ctx2d.font = `900 ${Math.round(w * (pelletRankLabel.length > 1 ? 0.42 : 0.52))}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.strokeStyle = 'rgba(24, 18, 16, 0.42)';
        ctx2d.strokeText(pelletRankLabel, cx, cy + h * 0.03, w * 0.62);
        ctx2d.fillStyle = '#FFFDF7';
        ctx2d.fillText(pelletRankLabel, cx, cy + h * 0.03, w * 0.62);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.04,
        alphaTest: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_nectar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sprout_soil) matByName.mat_sprout_soil.color.set(p.soil);
        if (matByName.mat_sprout_moss) matByName.mat_sprout_moss.color.set(p.moss);
        if (matByName.mat_sprout_stem) matByName.mat_sprout_stem.color.set(p.stem);
        if (matByName.mat_sprout_leaf) matByName.mat_sprout_leaf.color.set(p.leaf);
        if (matByName.mat_sprout_petal) matByName.mat_sprout_petal.color.set(p.petal);
        if (matByName.mat_sprout_pellet) matByName.mat_sprout_pellet.color.set(p.pellet);
        if (matByName.mat_sprout_glow) {
            matByName.mat_sprout_glow.color.set(g);
            setDayEmissive(matByName.mat_sprout_glow, g, 0.22);
            setNightEmissive(matByName.mat_sprout_glow, g, 1.55);
        }
    });

    // 1. Sculpted Soil Mound, Moss Cushions & Pebbles
    const moundGroup = makeGroup('mound_assembly');
    animGroup.add(moundGroup);

    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound * 1.02, L.moundH * 0.28],
        [L.rMound * 0.92, L.moundH * 0.62],
        [L.rMound * 0.64, L.moundH * 0.92],
        [L.rMound * 0.26, L.moundH],
        [0, L.moundH]
    ], 18);
    const soilMesh = markNamedPart(makeMesh('sprout_soil_mound', soilGeo, matSoil));
    moundGroup.add(soilMesh);

    const mossGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.15, seed: 11 });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.35;
        const dist = L.rMound * (0.58 + (i % 2) * 0.08);
        const cushion = makeMesh(`sprout_moss_cushion_${i + 1}`, mossGeo, matMoss);
        cushion.position.set(Math.cos(ang) * dist, L.moundH * 0.52, Math.sin(ang) * dist);
        cushion.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        moundGroup.add(cushion);
    }
    mossGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.95, seed: 23 }));
    for (const [pi, pAng, pDist, pScale] of [
        [1, 0.72, L.rMound * 0.78, 1.05],
        [2, 2.55, L.rMound * 0.76, 0.88],
        [3, 4.45, L.rMound * 0.80, 0.96]
    ]) {
        const peb = makeMesh(`sprout_pebble_${pi}`, pebbleGeo, matPebble);
        peb.position.set(Math.cos(pAng) * pDist, L.moundH * 0.34, Math.sin(pAng) * pDist);
        peb.scale.setScalar(pScale);
        peb.rotation.set((rand() - 0.5) * 0.25, pAng, (rand() - 0.5) * 0.25);
        moundGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 2. Curved Botanical Stem, Buttress Rootlets & Node Collars
    const stemBaseY = L.moundH * 0.45;
    const stemTipY = L.moundH + L.stemH;
    const stemPts = [
        [0, stemBaseY, 0],
        [-0.012 * S, stemBaseY + L.stemH * 0.30, -0.014 * S],
        [0.010 * S, stemBaseY + L.stemH * 0.68, 0.012 * S],
        [L.stemTipX, stemTipY, L.stemTipZ]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase, L.rStemMid * 1.12, L.rStemMid * 0.94, L.rStemTop],
        16,
        12,
        { capEnds: true }
    );
    const stemMesh = markNamedPart(makeMesh('sprout_main_stem', stemGeo, matStem));
    animGroup.add(stemMesh);

    for (let r = 0; r < 3; r++) {
        const rAng = (r / 3) * Math.PI * 2 + 0.4;
        const cx = Math.cos(rAng);
        const cz = Math.sin(rAng);
        const rootGeo = makeTaperedTube([
            [cx * 0.022 * S, L.moundH + 0.045 * S, cz * 0.022 * S],
            [cx * 0.088 * S, L.moundH + 0.004 * S, cz * 0.088 * S],
            [cx * 0.145 * S, L.moundH * 0.48, cz * 0.145 * S]
        ], [0.024 * S, 0.019 * S, 0.010 * S], 8, 8, { capEnds: true });
        animGroup.add(makeMesh(`sprout_rootlet_${r + 1}`, rootGeo, matStem));
    }

    const nodeRingGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rStemMid * 1.18, -0.010 * S],
        [L.rStemMid * 1.32, 0],
        [L.rStemMid * 1.18, 0.010 * S],
        [0, 0.012 * S]
    ], 12);
    for (const [ni, frac, nx, nz] of [
        [1, 0.34, -0.010 * S, -0.010 * S],
        [2, 0.68, 0.008 * S, 0.012 * S]
    ]) {
        const ring = makeMesh(`sprout_stem_node_${ni}`, nodeRingGeo, matLeaf);
        ring.position.set(nx, stemBaseY + L.stemH * frac, nz);
        animGroup.add(ring);
    }
    nodeRingGeo.dispose();

    // 3. Sculpted Basal Leaves, Midribs & Plump Grass Blades
    const leafGeo = makeLoftSurface([
        [0, 0, 0],
        [0, 0.042 * S, L.leafLen * 0.28],
        [0, 0.056 * S, L.leafLen * 0.62],
        [0, 0.024 * S, L.leafLen * 0.88],
        [0, -0.008 * S, L.leafLen]
    ], [
        { t: 0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.012 * S },
        { t: 0.28, profile: 'circle', scaleX: L.leafW * 0.72, scaleY: 0.014 * S },
        { t: 0.62, profile: 'circle', scaleX: L.leafW, scaleY: 0.013 * S },
        { t: 0.88, profile: 'circle', scaleX: L.leafW * 0.48, scaleY: 0.010 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.010 * S, scaleY: 0.006 * S }
    ], { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

    const midribGeo = makeTaperedTube([
        [0, 0.010 * S, 0.01 * S],
        [0, 0.052 * S, L.leafLen * 0.32],
        [0, 0.064 * S, L.leafLen * 0.62],
        [0, 0.030 * S, L.leafLen * 0.86]
    ], [0.010 * S, 0.009 * S, 0.007 * S, 0.004 * S], 8, 6, { capEnds: true });

    for (let li = 0; li < 4; li++) {
        const lAng = (li / 4) * Math.PI * 2 + 0.55;
        const leafHolder = makeGroup(`basal_leaf_${li + 1}`);
        leafHolder.position.set(0, L.moundH + (0.045 + (li % 2) * 0.032) * S, 0);
        leafHolder.rotation.set(0.08 + (rand() - 0.5) * 0.06, lAng, (rand() - 0.5) * 0.08);
        const lMesh = makeMesh(`sprout_basal_leaf_${li + 1}`, leafGeo, matLeaf);
        const mMesh = makeMesh(`sprout_leaf_midrib_${li + 1}`, midribGeo, matStem);
        leafHolder.add(lMesh, mMesh);
        if (li === 0) markNamedPart(lMesh);
        animGroup.add(leafHolder);
    }
    leafGeo.dispose();
    midribGeo.dispose();

    const grassGeo = makeTaperedTube([
        [0, 0, 0],
        [0, 0.055 * S, 0.022 * S],
        [0, 0.095 * S, 0.056 * S]
    ], [0.014 * S, 0.010 * S, 0.003 * S], 8, 6, { capEnds: true });
    for (let gi = 0; gi < 4; gi++) {
        const gAng = (gi / 4) * Math.PI * 2 + 1.15;
        const gDist = L.rMound * 0.56;
        const blade = makeMesh(`sprout_grass_blade_${gi + 1}`, grassGeo, matMoss);
        blade.position.set(Math.cos(gAng) * gDist, L.moundH * 0.68, Math.sin(gAng) * gDist);
        blade.rotation.set(0, gAng, (rand() - 0.5) * 0.14);
        moundGroup.add(blade);
    }
    grassGeo.dispose();

    // 4. Flower Head Assembly (Calyx, Layered Petals, Sepals, Glossy Numbered Pellet)
    const flowerHead = makeGroup('flower_head_assembly');
    flowerHead.position.set(L.stemTipX, stemTipY, L.stemTipZ);
    flowerHead.rotation.set(L.flowerTiltX, 0, L.flowerTiltZ);
    animGroup.add(flowerHead);

    const calyxGeo = makeLatheProfile([
        [0, -0.025 * S],
        [L.rStemTop * 0.98, -0.020 * S],
        [L.rCalyx * 0.58, 0.008 * S],
        [L.rCalyx * 0.96, L.calyxH * 0.58],
        [L.rCalyx, L.calyxH],
        [L.rCalyx * 0.78, L.calyxH * 0.94],
        [0, L.calyxH * 0.80]
    ], 16);
    const calyxMesh = markNamedPart(makeMesh('sprout_calyx_cup', calyxGeo, matLeaf));
    flowerHead.add(calyxMesh);

    const petalGeo = makeLoftSurface([
        [0, 0, L.rPellet * 0.70],
        [0, 0.016 * S, L.rPellet * 0.70 + L.petalLen * 0.34],
        [0, 0.024 * S, L.rPellet * 0.70 + L.petalLen * 0.70],
        [0, 0.006 * S, L.rPellet * 0.70 + L.petalLen]
    ], [
        { t: 0, profile: 'circle', scaleX: L.petalW * 0.44, scaleY: L.petalThick * 0.68 },
        { t: 0.34, profile: 'circle', scaleX: L.petalW * 0.90, scaleY: L.petalThick },
        { t: 0.70, profile: 'circle', scaleX: L.petalW, scaleY: L.petalThick * 0.92 },
        { t: 1.0, profile: 'circle', scaleX: L.petalW * 0.36, scaleY: L.petalThick * 0.48 }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

    const sepalGeo = makeLoftSurface([
        [0, 0, L.rCalyx * 0.65],
        [0, -0.010 * S, L.rCalyx * 0.65 + 0.068 * S],
        [0, -0.028 * S, L.rCalyx * 0.65 + 0.125 * S]
    ], [
        { t: 0, profile: 'circle', scaleX: 0.030 * S, scaleY: 0.010 * S },
        { t: 0.55, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.009 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.004 * S }
    ], { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });

    for (let i = 0; i < L.petalCount; i++) {
        const pAng = (i / L.petalCount) * Math.PI * 2;
        const pMesh = makeMesh(`sprout_petal_${i + 1}`, petalGeo, matPetal);
        pMesh.position.set(0, L.calyxH * 0.88 + (i % 2) * 0.008 * S, 0);
        pMesh.rotation.set(-0.08 + (i % 2) * 0.06, pAng, 0);
        if (i === 0) markNamedPart(pMesh);
        flowerHead.add(pMesh);

        const sMesh = makeMesh(`sprout_sepal_${i + 1}`, sepalGeo, matStem);
        sMesh.position.set(0, L.calyxH * 0.56, 0);
        sMesh.rotation.set(0, pAng + Math.PI / L.petalCount, 0);
        flowerHead.add(sMesh);
    }
    petalGeo.dispose();
    sepalGeo.dispose();

    const pelletBaseY = L.calyxH * 0.72;
    const pelletGeo = makeLatheProfile([
        [0, 0],
        [L.rPellet * 0.72, 0],
        [L.rPellet * 0.96, L.pelletH * 0.24],
        [L.rPellet, L.pelletH * 0.52],
        [L.rPellet * 0.95, L.pelletH * 0.82],
        [L.rPelletFlat, L.pelletH],
        [0, L.pelletH]
    ], 22);
    const pelletMesh = markNamedPart(makeMesh('sprout_nectar_pellet', pelletGeo, matPellet));
    pelletMesh.position.set(0, pelletBaseY, 0);
    flowerHead.add(pelletMesh);

    const glowRingPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        glowRingPts.push([Math.cos(a) * (L.rPellet * 0.98), pelletBaseY + L.pelletH * 0.50, Math.sin(a) * (L.rPellet * 0.98)]);
    }
    const glowRingMesh = markNamedPart(makeMesh('sprout_pellet_glow_ring', makeTaperedTube(glowRingPts, 0.0085 * S, 24, 8, { closed: true }), matGlow));
    flowerHead.add(glowRingMesh);

    const decalDiam = L.rPelletFlat * 1.72;
    mountSurfaceDecal('sprout_pellet_rank_decal', pelletMesh, pelletDecalMat, [decalDiam, decalDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: flowerHead
    });

    // 5. Optional Hero Asymmetric Side Sprout Shoot, Dewdrop & Pollen Stamens
    if (L.hasSideSproutAndStamens) {
        const shootStartY = stemBaseY + L.stemH * 0.42;
        const shootTip = [0.165 * S, shootStartY + 0.145 * S, 0.095 * S];
        const sideShootGeo = makeTaperedTube([
            [0.012 * S, shootStartY, 0.008 * S],
            [0.095 * S, shootStartY + 0.055 * S, 0.058 * S],
            [0.148 * S, shootStartY + 0.115 * S, 0.088 * S],
            shootTip
        ], [0.022 * S, 0.017 * S, 0.013 * S, 0.010 * S], 12, 8, { capEnds: true });
        const sideShoot = markNamedPart(makeMesh('sprout_side_shoot', sideShootGeo, matStem));
        animGroup.add(sideShoot);

        const budGeo = makeLatheProfile([
            [0, -0.010 * S],
            [0.026 * S, 0.008 * S],
            [0.036 * S, 0.034 * S],
            [0.024 * S, 0.064 * S],
            [0.008 * S, 0.082 * S],
            [0, 0.086 * S]
        ], 12);
        const sideBud = markNamedPart(makeMesh('sprout_side_bud', budGeo, matPetal));
        sideBud.position.set(shootTip[0], shootTip[1] - 0.006 * S, shootTip[2]);
        sideBud.rotation.set(0.32, 0.45, -0.48);
        animGroup.add(sideBud);

        const dewMesh = makeMesh('sprout_glow_dewdrop', makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.25 }), matGlow);
        dewMesh.position.set(shootTip[0] + 0.022 * S, shootTip[1] + 0.012 * S, shootTip[2] + 0.016 * S);
        animGroup.add(dewMesh);

        const stamenStemGeo = makeTaperedTube([
            [0, 0, L.rPellet * 0.82],
            [0, 0.038 * S, L.rPellet * 1.06],
            [0, 0.068 * S, L.rPellet * 1.14]
        ], [0.007 * S, 0.0055 * S, 0.004 * S], 6, 6, { capEnds: true });
        const antherGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15 });
        const stamenCount = 6;
        for (let si = 0; si < stamenCount; si++) {
            const sAng = (si / stamenCount) * Math.PI * 2 + 0.25;
            const stHolder = makeGroup(`stamen_${si + 1}`);
            stHolder.position.set(0, pelletBaseY + 0.004 * S, 0);
            stHolder.rotation.y = sAng;
            const stStem = makeMesh(`sprout_stamen_stem_${si + 1}`, stamenStemGeo, matStem);
            const stAnther = makeMesh(`sprout_stamen_anther_${si + 1}`, antherGeo, matGlow);
            stAnther.position.set(0, 0.070 * S, L.rPellet * 1.14);
            stHolder.add(stStem, stAnther);
            flowerHead.add(stHolder);
        }
        stamenStemGeo.dispose();
        antherGeo.dispose();
    }

    // 6. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', flowerHead, [0, pelletBaseY + L.pelletH + 0.006 * S, 0], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(moundGroup, { name: 'col_sprout_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([stemMesh, flowerHead], { name: 'col_sprout_flower', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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