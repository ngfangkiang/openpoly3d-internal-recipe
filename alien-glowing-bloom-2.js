// Asset: alien_glowing_bloom | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl-chibi bioluminescent exoplanet bloom with layered petals, porous basalt base & optional spore tendrils.

export const meta = {
    id: 'alien_glowing_bloom',
    name: 'Alien Glowing Bloom',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'flora', 'flower', 'bioluminescent', 'glowing', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_cyan', options: ['biolum_cyan', 'nebula_magenta', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.1 },
        bloomSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Biolum Cyan Bloom', values: { colorway: 'biolum_cyan', accentColor: '', stemHeight: 1.15, bloomSpread: 1.0, hasSporeTendrils: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'biolum_cyan', accentColor: '', stemHeight: 0.85, bloomSpread: 0.8, hasSporeTendrils: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Nebula Blossom', values: { colorway: 'nebula_magenta', accentColor: '', stemHeight: 1.55, bloomSpread: 1.25, hasSporeTendrils: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Bioluminescence', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', stemHeight: 1.25, bloomSpread: 1.1, hasSporeTendrils: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Solar Amber Bud', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', stemHeight: 1.35, bloomSpread: 0.85, hasSporeTendrils: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_spore_spire', 'exoplanet_crystal_arch', 'bioluminescent_tendril_pod', 'alien_basalt_monolith'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_cyan', 'nebula_magenta', 'solar_amber'], 'biolum_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.85, 1.55, 1.15);
    const bloomSpread = clamp(options.bloomSpread, 0.75, 1.3, 1.0);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomSpread, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_cyan: {
            rock: '#434957', moss: '#2B6E68', stem: '#315C6B',
            petalOuter: '#475BD6', petalInner: '#6CE0F5', chitin: '#27314A',
            crystal: '#9EEFFF', glow: '#00E5FF'
        },
        nebula_magenta: {
            rock: '#463F54', moss: '#4E3B73', stem: '#4D3263',
            petalOuter: '#9A2E8C', petalInner: '#F279C4', chitin: '#2F1F3E',
            crystal: '#F7B5E8', glow: '#FF3B9A'
        },
        solar_amber: {
            rock: '#4F4742', moss: '#4A6338', stem: '#5C4B32',
            petalOuter: '#C95A2B', petalInner: '#F7C45F', chitin: '#382B24',
            crystal: '#FFE29E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinthVal = 0.68 * S;
    const moundHVal = 0.22 * S;
    const stemTopXVal = 0.04 * S;
    const stemTopYVal = moundHVal + stemHeight * S;
    const stemTopZVal = 0.05 * S;

    const L = strictLayout({
        S,
        rPlinth: rPlinthVal,
        moundH: moundHVal,
        stemH: stemHeight * S,
        stemTopX: stemTopXVal,
        stemTopY: stemTopYVal,
        stemTopZ: stemTopZVal,
        rStemBase: 0.14 * S,
        rStemMid: 0.088 * S,
        rStemTop: 0.115 * S,
        rCalyx: 0.23 * S * bloomSpread,
        calyxH: 0.22 * S,
        petalLenOuter: 0.56 * S * bloomSpread,
        petalLenInner: 0.39 * S * bloomSpread,
        rCore: 0.125 * S * Math.min(1.15, bloomSpread),
        rDewDome: 0.165 * S * Math.min(1.15, bloomSpread)
    });

    const matRock = makeMat('mat_bloom_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMoss = makeMat('mat_bloom_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matStem = makeMat('mat_bloom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.56, metalness: 0.04, microKind: 'bark'
    });
    const matPetalOuter = makeMat('mat_bloom_petal_outer', 'primary_surface', {
        color: pal.petalOuter, roughness: 0.42, metalness: 0.06
    });
    const matPetalInner = makeMat('mat_bloom_petal_inner', 'secondary_trim', {
        color: pal.petalInner, roughness: 0.34, metalness: 0.08
    });
    const matChitin = makeMat('mat_bloom_chitin', 'metal_hardware', {
        color: pal.chitin, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.84
    });
    const matCrystal = makeMat('mat_bloom_dew_glass', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bloom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bloom_rock) matByName.mat_bloom_rock.color.set(p.rock);
        if (matByName.mat_bloom_moss) matByName.mat_bloom_moss.color.set(p.moss);
        if (matByName.mat_bloom_stem) matByName.mat_bloom_stem.color.set(p.stem);
        if (matByName.mat_bloom_petal_outer) matByName.mat_bloom_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_bloom_petal_inner) matByName.mat_bloom_petal_inner.color.set(p.petalInner);
        if (matByName.mat_bloom_chitin) matByName.mat_bloom_chitin.color.set(p.chitin);
        if (matByName.mat_bloom_dew_glass) matByName.mat_bloom_dew_glass.color.set(p.crystal);
        if (matByName.mat_bloom_glow) {
            matByName.mat_bloom_glow.color.set(g);
            setDayEmissive(matByName.mat_bloom_glow, g, 0.28);
            setNightEmissive(matByName.mat_bloom_glow, g, 1.55);
        }
    });

    // 1. Grounded Regolith Plinth & Porous Alien Basalt Outcrop
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.moundH * 0.24],
        [L.rPlinth * 0.94, L.moundH * 0.62],
        [L.rPlinth * 0.72, L.moundH * 0.92],
        [L.rPlinth * 0.34, L.moundH],
        [0, L.moundH]
    ], lodSeg(20, 12));
    const moundMesh = markNamedPart(makeMesh('alien_regolith_mound', moundGeo, matRock));
    animGroup.add(moundMesh);

    const basaltGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: [0.24 * S, 0.22 * S, 0.21 * S] },
        { op: 'add', pos: [-0.14 * S, 0.25 * S, -0.05 * S], r: [0.16 * S, 0.20 * S, 0.15 * S] },
        { op: 'add', pos: [0.12 * S, 0.10 * S, -0.08 * S], r: [0.15 * S, 0.13 * S, 0.14 * S] },
        { op: 'sub', pos: [-0.04 * S, 0.20 * S, 0.16 * S], r: 0.085 * S },
        { op: 'sub', pos: [-0.18 * S, 0.18 * S, 0.08 * S], r: 0.065 * S }
    ], { resolution: 18, blend: 0.07 * S, noiseAmp: 0.018 * S, noiseFreq: 5.5, seed: 17 });
    const basaltMesh = markNamedPart(makeMesh('alien_basalt_outcrop', bakeConvexEdgeHighlight(basaltGeo, 0.12), matRock));
    basaltMesh.position.set(-0.28 * S, L.moundH * 0.42, -0.24 * S);
    animGroup.add(basaltMesh);

    const padStoneGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.21 * S, 0.03 * S],
        [0.185 * S, 0.085 * S],
        [0.15 * S, 0.095 * S],
        [0, 0.095 * S]
    ], lodSeg(14, 10));
    const padStone = makeMesh('alien_glyph_stone', padStoneGeo, matChitin);
    padStone.position.set(0.06 * S, L.moundH * 0.72, 0.36 * S);
    animGroup.add(padStone);

    const sigilMat = makeCanvasDecal('mat_alien_spore_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.chitin;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.025;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.21, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * w * 0.29, cy + Math.sin(ang) * w * 0.29, w * 0.035, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('alien_stone_sigil_decal', padStone, sigilMat, [0.24 * S, 0.24 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const mossPositions = [
        [0.34 * S, L.moundH * 0.78, 0.18 * S, 0.17 * S],
        [-0.36 * S, L.moundH * 0.74, 0.20 * S, 0.15 * S],
        [0.14 * S, L.moundH * 0.80, -0.34 * S, 0.18 * S]
    ];
    for (let mi = 0; mi < mossPositions.length; mi++) {
        const [mx, my, mz, rMoss] = mossPositions[mi];
        const mossGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.15, seed: 31 + mi * 7 });
        const mossMesh = makeMesh(`alien_moss_pad_${mi + 1}`, mossGeo, matMoss);
        mossMesh.position.set(mx, my, mz);
        animGroup.add(mossMesh);
    }

    // 2. Flared Root Buttresses & Curved Main Stem
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.42;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * 0.05 * S, L.moundH + 0.16 * S, sa * 0.05 * S],
            [ca * 0.22 * S, L.moundH + 0.08 * S, sa * 0.22 * S],
            [ca * 0.40 * S, L.moundH * 0.65, sa * 0.40 * S],
            [ca * 0.48 * S, 0.04 * S, sa * 0.48 * S]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.072 * S, 0.056 * S, 0.042 * S, 0.022 * S], lodSeg(10, 8), lodSeg(8, 6));
        animGroup.add(makeMesh(`bloom_root_${ri + 1}`, rootGeo, matStem));
    }

    const stemPts = [
        [0, L.moundH * 0.55, 0],
        [-0.04 * S, L.moundH + L.stemH * 0.34, -0.03 * S],
        [0.02 * S, L.moundH + L.stemH * 0.70, 0.02 * S],
        [L.stemTopX, L.stemTopY, L.stemTopZ]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase, L.rStemMid * 1.08, L.rStemMid, L.rStemTop],
        lodSeg(14, 10),
        lodSeg(12, 8)
    );
    const stemMesh = markNamedPart(makeMesh('bloom_main_stem', stemGeo, matStem));
    animGroup.add(stemMesh);

    const ringNodes = [
        [stemPts[1][0] * 0.65, L.moundH + L.stemH * 0.26, stemPts[1][2] * 0.65, 0.125 * S],
        [-0.015 * S, L.moundH + L.stemH * 0.54, -0.005 * S, 0.106 * S],
        [L.stemTopX * 0.78, L.moundH + L.stemH * 0.82, L.stemTopZ * 0.78, 0.118 * S]
    ];
    for (let ni = 0; ni < ringNodes.length; ni++) {
        const [rx, ry, rz, rNode] = ringNodes[ni];
        const ringGeo = makeLatheProfile([
            [0, -0.032 * S],
            [rNode * 0.82, -0.032 * S],
            [rNode, 0],
            [rNode * 0.82, 0.032 * S],
            [0, 0.032 * S]
        ], lodSeg(12, 8));
        const ringMesh = makeMesh(`stem_collar_node_${ni + 1}`, ringGeo, matChitin);
        ringMesh.position.set(rx, ry, rz);
        ringMesh.rotation.set((rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
        animGroup.add(ringMesh);
    }

    // 3. Sculpted Chitin Calyx & Layered Bioluminescent Petals
    const calyxGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rStemTop * 0.92, -0.04 * S],
        [L.rCalyx * 0.78, L.calyxH * 0.38],
        [L.rCalyx, L.calyxH * 0.85],
        [L.rCalyx * 0.88, L.calyxH],
        [L.rCalyx * 0.58, L.calyxH * 0.64],
        [0, L.calyxH * 0.42]
    ], lodSeg(16, 10));
    const calyxMesh = markNamedPart(makeMesh('bloom_calyx_cup', bakeConvexEdgeHighlight(calyxGeo, 0.10), matChitin));
    calyxMesh.position.set(L.stemTopX, L.stemTopY - 0.02 * S, L.stemTopZ);
    animGroup.add(calyxMesh);

    const petalProfile = [
        [0, 0.52],
        [0.72, 0.32],
        [1.0, 0.0],
        [0.72, -0.34],
        [0, -0.42],
        [-0.72, -0.34],
        [-1.0, 0.0],
        [-0.72, 0.32]
    ];

    // Outer Sepals (5 recurved chitin sepals beneath petals)
    const sepalPath = [
        [0, 0, 0],
        [0, 0.02 * S, 0.12 * S * bloomSpread],
        [0, -0.05 * S, 0.26 * S * bloomSpread],
        [0, -0.15 * S, 0.34 * S * bloomSpread]
    ];
    const sepalGeo = makeLoftSurface(sepalPath, [
        { t: 0, profile: petalProfile, scaleX: 0.075 * S, scaleY: 0.032 * S },
        { t: 0.42, profile: petalProfile, scaleX: 0.095 * S, scaleY: 0.028 * S },
        { t: 0.82, profile: petalProfile, scaleX: 0.052 * S, scaleY: 0.020 * S },
        { t: 1.0, profile: petalProfile, scaleX: 0.012 * S, scaleY: 0.010 * S }
    ], { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    for (let si = 0; si < 5; si++) {
        const ang = (si / 5) * Math.PI * 2 + 0.31;
        const sepal = makeMesh(`bloom_sepal_${si + 1}`, sepalGeo, matChitin);
        sepal.position.set(
            L.stemTopX + Math.sin(ang) * L.rCalyx * 0.52,
            L.stemTopY + L.calyxH * 0.36,
            L.stemTopZ + Math.cos(ang) * L.rCalyx * 0.52
        );
        sepal.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    // Primary Outer Petal Ring (6 broad arched vinyl petals)
    const outerPetalPath = [
        [0, 0, 0],
        [0, 0.14 * S, L.petalLenOuter * 0.36],
        [0, 0.18 * S, L.petalLenOuter * 0.74],
        [0, 0.06 * S, L.petalLenOuter]
    ];
    const outerPetalGeo = makeLoftSurface(outerPetalPath, [
        { t: 0, profile: petalProfile, scaleX: 0.085 * S, scaleY: 0.040 * S },
        { t: 0.38, profile: petalProfile, scaleX: 0.195 * S * bloomSpread, scaleY: 0.044 * S },
        { t: 0.78, profile: petalProfile, scaleX: 0.155 * S * bloomSpread, scaleY: 0.032 * S },
        { t: 1.0, profile: petalProfile, scaleX: 0.022 * S, scaleY: 0.014 * S }
    ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    for (let pi = 0; pi < 6; pi++) {
        const ang = (pi / 6) * Math.PI * 2;
        const petal = markNamedPart(makeMesh(`bloom_outer_petal_${pi + 1}`, outerPetalGeo, matPetalOuter));
        petal.position.set(
            L.stemTopX + Math.sin(ang) * L.rCalyx * 0.58,
            L.stemTopY + L.calyxH * 0.62,
            L.stemTopZ + Math.cos(ang) * L.rCalyx * 0.58
        );
        petal.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.05);
        animGroup.add(petal);
    }
    outerPetalGeo.dispose();

    // Inner Crown Petal Ring (5 upright cupped petals)
    const innerPetalPath = [
        [0, 0, 0],
        [0, 0.16 * S, L.petalLenInner * 0.34],
        [0, 0.28 * S, L.petalLenInner * 0.72],
        [0, 0.30 * S, L.petalLenInner]
    ];
    const innerPetalGeo = makeLoftSurface(innerPetalPath, [
        { t: 0, profile: petalProfile, scaleX: 0.065 * S, scaleY: 0.032 * S },
        { t: 0.42, profile: petalProfile, scaleX: 0.145 * S * bloomSpread, scaleY: 0.036 * S },
        { t: 0.80, profile: petalProfile, scaleX: 0.105 * S * bloomSpread, scaleY: 0.025 * S },
        { t: 1.0, profile: petalProfile, scaleX: 0.018 * S, scaleY: 0.012 * S }
    ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    for (let ii = 0; ii < 5; ii++) {
        const ang = (ii / 5) * Math.PI * 2 + Math.PI / 6;
        const iPetal = makeMesh(`bloom_inner_petal_${ii + 1}`, innerPetalGeo, matPetalInner);
        iPetal.position.set(
            L.stemTopX + Math.sin(ang) * L.rCalyx * 0.38,
            L.stemTopY + L.calyxH * 0.74,
            L.stemTopZ + Math.cos(ang) * L.rCalyx * 0.38
        );
        iPetal.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.05);
        animGroup.add(iPetal);
    }
    innerPetalGeo.dispose();

    // 4. Bioluminescent Nectar Core, Dew Glass Dome & Stamen Filaments
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.stemTopX, L.stemTopY + L.calyxH * 0.78, L.stemTopZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014, bobHz: 0.65 }
    });

    const coreGeo = makeSmoothBlob(L.rCore, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 55 });
    const coreMesh = markNamedPart(makeMesh('bloom_nectar_core', coreGeo, matGlow, false));
    coreMesh.position.set(0, L.rCore * 0.42, 0);
    corePivot.add(coreMesh);

    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rDewDome * 0.86, 0.02 * S],
        [L.rDewDome, L.rDewDome * 0.45],
        [L.rDewDome * 0.82, L.rDewDome * 0.96],
        [L.rDewDome * 0.42, L.rDewDome * 1.24],
        [0, L.rDewDome * 1.32]
    ], lodSeg(16, 10));
    const domeMesh = makeMesh('bloom_dew_dome', domeGeo, matCrystal, false);
    domeMesh.position.set(0, -0.01 * S, 0);
    corePivot.add(domeMesh);

    const rPollen = 0.032 * S;
    const pollenGeo = makeSmoothBlob(rPollen, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 73 });
    for (let sti = 0; sti < 5; sti++) {
        const ang = (sti / 5) * Math.PI * 2 + 0.15;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const stEndX = L.stemTopX + ca * 0.24 * S * bloomSpread;
        const stEndY = L.stemTopY + L.calyxH + 0.25 * S;
        const stEndZ = L.stemTopZ + sa * 0.24 * S * bloomSpread;
        const stPts = [
            [L.stemTopX + ca * 0.06 * S, L.stemTopY + L.calyxH * 0.68, L.stemTopZ + sa * 0.06 * S],
            [L.stemTopX + ca * 0.15 * S * bloomSpread, L.stemTopY + L.calyxH + 0.14 * S, L.stemTopZ + sa * 0.15 * S * bloomSpread],
            [stEndX, stEndY, stEndZ]
        ];
        const stGeo = makeTaperedTube(stPts, [0.016 * S, 0.012 * S, 0.009 * S], 8, 6);
        animGroup.add(makeMesh(`bloom_stamen_${sti + 1}`, stGeo, matStem));
        const tip = makeMesh(`bloom_pollen_tip_${sti + 1}`, pollenGeo, matGlow, false);
        tip.position.set(stEndX, stEndY + 0.01 * S, stEndZ);
        animGroup.add(tip);
    }
    pollenGeo.dispose();

    // 5. Hero Asymmetric Secondary Side Bud (Always Present)
    const sideBudTop = [0.42 * S, L.moundH + 0.44 * S, 0.14 * S];
    const sideStemPts = [
        [0.08 * S, L.moundH * 0.85, 0.04 * S],
        [0.28 * S, L.moundH + 0.18 * S, 0.10 * S],
        sideBudTop
    ];
    animGroup.add(makeMesh('side_bloom_stem', makeTaperedTube(sideStemPts, [0.056 * S, 0.044 * S, 0.036 * S], 10, 8), matStem));
    const sideCalyxGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.052 * S, 0.02 * S],
        [0.095 * S, 0.10 * S],
        [0.072 * S, 0.12 * S],
        [0, 0.06 * S]
    ], 10);
    const sideCalyx = makeMesh('side_bloom_calyx', sideCalyxGeo, matChitin);
    sideCalyx.position.set(sideBudTop[0], sideBudTop[1] - 0.01 * S, sideBudTop[2]);
    sideCalyx.rotation.set(0.18, 0, -0.34);
    animGroup.add(sideCalyx);

    const sideBudGeo = makeLatheProfile([
        [0, 0],
        [0.082 * S, 0.05 * S],
        [0.092 * S, 0.14 * S],
        [0.046 * S, 0.23 * S],
        [0, 0.27 * S]
    ], 12);
    const sideBud = markNamedPart(makeMesh('side_bloom_bud', sideBudGeo, matPetalInner));
    sideBud.position.set(sideBudTop[0] + 0.02 * S, sideBudTop[1] + 0.04 * S, sideBudTop[2] + 0.01 * S);
    sideBud.rotation.set(0.18, 0, -0.34);
    animGroup.add(sideBud);

    const sideTip = makeMesh('side_bloom_tip_glow', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 89 }), matGlow, false);
    sideTip.position.set(sideBudTop[0] + 0.10 * S, sideBudTop[1] + 0.28 * S, sideBudTop[2] + 0.05 * S);
    animGroup.add(sideTip);

    // 6. Optional Glowing Spore Tendrils & Satellite Sprouts (Structure Knob)
    if (hasSporeTendrils) {
        const bulbGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: 101 });
        for (let ti = 0; ti < 4; ti++) {
            const ang = (ti / 4) * Math.PI * 2 + 0.72;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const tReach = (0.44 + (ti % 2) * 0.10) * S * bloomSpread;
            const tPeakY = L.stemTopY + L.calyxH + (0.42 + (ti % 2) * 0.08) * S;
            const tEndX = L.stemTopX + ca * tReach;
            const tEndY = tPeakY - 0.16 * S;
            const tEndZ = L.stemTopZ + sa * tReach;
            const tendrilPts = [
                [L.stemTopX + ca * L.rCalyx * 0.62, L.stemTopY + L.calyxH * 0.45, L.stemTopZ + sa * L.rCalyx * 0.62],
                [L.stemTopX + ca * tReach * 0.56, tPeakY, L.stemTopZ + sa * tReach * 0.56],
                [tEndX, tEndY, tEndZ]
            ];
            animGroup.add(makeMesh(`spore_tendril_${ti + 1}`, makeTaperedTube(tendrilPts, [0.022 * S, 0.015 * S, 0.010 * S], 10, 6), matStem));
            const bulb = markNamedPart(makeMesh(`spore_lantern_bulb_${ti + 1}`, bulbGeo, matGlow, false));
            bulb.position.set(tEndX, tEndY - 0.028 * S, tEndZ);
            animGroup.add(bulb);
        }
        bulbGeo.dispose();

        const sproutPlacements = [
            [-0.34 * S, L.moundH * 0.82, 0.24 * S, 0.16 * S, 0.085 * S],
            [0.24 * S, L.moundH * 0.80, -0.32 * S, 0.20 * S, 0.095 * S]
        ];
        for (let spi = 0; spi < sproutPlacements.length; spi++) {
            const [spx, spy, spz, spH, rCap] = sproutPlacements[spi];
            const spStemGeo = makeLatheProfile([
                [0, 0],
                [0.032 * S, 0],
                [0.024 * S, spH * 0.6],
                [0.028 * S, spH],
                [0, spH]
            ], 8);
            const spStem = makeMesh(`satellite_sprout_stem_${spi + 1}`, spStemGeo, matStem);
            spStem.position.set(spx, spy, spz);
            animGroup.add(spStem);

            const spCapGeo = makeLatheProfile([
                [0, 0],
                [rCap, 0.01 * S],
                [rCap * 0.82, rCap * 0.62],
                [0, rCap * 0.85]
            ], 10);
            const spCap = makeMesh(`satellite_sprout_cap_${spi + 1}`, spCapGeo, matPetalOuter);
            spCap.position.set(spx, spy + spH - 0.01 * S, spz);
            animGroup.add(spCap);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_emitter', animGroup, [L.stemTopX, L.stemTopY + L.calyxH + 0.22 * S, L.stemTopZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_alien_bloom_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(moundMesh, { name: 'col_alien_bloom_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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