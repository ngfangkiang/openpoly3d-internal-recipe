// Asset: blooming_garden_rose | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi garden rose with multi-tier spiral petals, compound leaves, thorns, and optional terracotta planter + side rosebud.

export const meta = {
    id: 'blooming_garden_rose',
    name: 'Blooming Garden Rose',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_flora', 'night_dew_glow', 'equippable_sockets'],
    sceneTags: ['nature', 'flower', 'rose', 'flora', 'garden', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_velvet', options: ['crimson_velvet', 'blush_ivory', 'golden_amber', 'midnight_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.05 },
        bloomScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSideBudAndPot: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Potted Rose', values: { colorway: 'crimson_velvet', accentColor: '', stemHeight: 0.62, bloomScale: 1.0, hasSideBudAndPot: true, nightMode: false } },
        compact_min: { label: 'Blush Garden Stem', values: { colorway: 'blush_ivory', accentColor: '', stemHeight: 0.48, bloomScale: 0.85, hasSideBudAndPot: false, nightMode: false } },
        grand_max: { label: 'Royal Amber Planter', values: { colorway: 'golden_amber', accentColor: '', stemHeight: 0.78, bloomScale: 1.2, hasSideBudAndPot: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Dew Rose', values: { colorway: 'midnight_indigo', accentColor: '#00E5FF', stemHeight: 0.67, bloomScale: 1.05, hasSideBudAndPot: true, nightMode: true } },
        alt_silhouette: { label: 'Wild Mound Rose', values: { colorway: 'crimson_velvet', accentColor: '#FF9E2C', stemHeight: 0.73, bloomScale: 1.1, hasSideBudAndPot: false, nightMode: false } }
    },
    relatedAssets: ['terracotta_garden_planter', 'wooden_garden_trellis', 'cozy_watering_can', 'garden_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_velvet', 'blush_ivory', 'golden_amber', 'midnight_indigo'], 'crimson_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.48, 0.78, 0.62);
    const bloomScale = clamp(options.bloomScale, 0.85, 1.2, 1.0);
    const hasSideBudAndPot = options.hasSideBudAndPot !== undefined ? Boolean(options.hasSideBudAndPot) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomScale, hasSideBudAndPot, nightMode });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_velvet: { petal: '#C92A42', petalInner: '#96172C', leaf: '#3B8C52', stem: '#2E6F40', pot: '#B96B48', glow: '#FFB838' },
        blush_ivory: { petal: '#F4A6B8', petalInner: '#E27A94', leaf: '#4B9B5E', stem: '#357A49', pot: '#C78562', glow: '#FFE17D' },
        golden_amber: { petal: '#F0A830', petalInner: '#D17A1C', leaf: '#3F8E4E', stem: '#2E6E3C', pot: '#A65D3B', glow: '#FFF08A' },
        midnight_indigo: { petal: '#4652B8', petalInner: '#282E7A', leaf: '#2E7866', stem: '#23594D', pot: '#5E6478', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const potH = hasSideBudAndPot ? 0.24 : 0.085;
    const soilTopY = hasSideBudAndPot ? potH - 0.015 : 0.075;
    const bloomCenterY = soilTopY + stemHeight;
    const L = strictLayout({
        stemHeight,
        bloomScale,
        hasSideBudAndPot,
        potH,
        rPotBot: 0.125,
        rPotTop: 0.185,
        rPotLip: 0.205,
        baseRadius: hasSideBudAndPot ? 0.205 : 0.22,
        soilTopY,
        rStemBase: 0.022,
        rStemTop: 0.017,
        bloomCenterX: 0.018,
        bloomCenterY,
        bloomCenterZ: 0.012,
        rCalyx: 0.044 * bloomScale,
        calyxH: 0.068 * bloomScale,
        bloomH: 0.165 * bloomScale,
        rDew: 0.011 * bloomScale
    });

    const matPetal = makeMat('mat_rose_petal', 'primary_surface', {
        color: pal.petal, roughness: 0.42, metalness: 0.04, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matPetalInner = makeMat('mat_rose_petal_inner', 'secondary_trim', {
        color: pal.petalInner, roughness: 0.38, metalness: 0.04, aoMode: 'warm', aoBottom: 0.65, aoTop: 1.0
    });
    const matLeaf = makeMat('mat_rose_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.46, metalness: 0.03, aoMode: 'warm', aoBottom: 0.74, aoTop: 1.04
    });
    const matStem = makeMat('mat_rose_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.66, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matSoil = makeMat('mat_rose_soil', 'stone_mineral', {
        color: '#5A4332', roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matPot = makeMat('mat_rose_pot', 'stone_mineral', {
        color: pal.pot, roughness: 0.72, metalness: 0.03, aoMode: 'warm'
    });
    const matStone = makeMat('mat_rose_pebble', 'stone_mineral', {
        color: '#88909B', roughness: 0.86, metalness: 0.02
    });
    const matBrass = makeMat('mat_rose_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_rose_dew', 'glass_clear', {
        color: '#E6F8FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matStamenGlow = makeMat('mat_rose_stamen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rose_petal) matByName.mat_rose_petal.color.set(p.petal);
        if (matByName.mat_rose_petal_inner) matByName.mat_rose_petal_inner.color.set(p.petalInner);
        if (matByName.mat_rose_leaf) matByName.mat_rose_leaf.color.set(p.leaf);
        if (matByName.mat_rose_stem) matByName.mat_rose_stem.color.set(p.stem);
        if (matByName.mat_rose_pot) matByName.mat_rose_pot.color.set(p.pot);
        if (matByName.mat_rose_stamen_glow) {
            matByName.mat_rose_stamen_glow.color.set(g);
            setDayEmissive(matByName.mat_rose_stamen_glow, g, 0.18);
            setNightEmissive(matByName.mat_rose_stamen_glow, g, 1.35);
        }
        if (matByName.mat_rose_dew) {
            setDayEmissive(matByName.mat_rose_dew, '#000000', 0.0);
            setNightEmissive(matByName.mat_rose_dew, g, 0.85);
        }
    });

    // 1. Base: Terracotta Planter Pot OR Miniature Garden Soil Mound
    if (L.hasSideBudAndPot) {
        const potProfile = [
            [0, 0],
            [L.rPotBot * 0.96, 0],
            [L.rPotBot, 0.012],
            [L.rPotBot * 1.12, L.potH * 0.25],
            [L.rPotTop * 0.94, L.potH * 0.74],
            [L.rPotTop, L.potH * 0.80],
            [L.rPotLip, L.potH * 0.84],
            [L.rPotLip, L.potH * 0.96],
            [L.rPotTop * 0.96, L.potH],
            [L.rPotTop * 0.84, L.potH],
            [L.rPotTop * 0.80, L.potH * 0.84],
            [0, L.potH * 0.82]
        ];
        const potMesh = markNamedPart(makeMesh('rose_terracotta_pot', makeLatheProfile(potProfile, 22), matPot));
        animGroup.add(potMesh);

        const collarPts = [
            [0, L.potH * 0.765],
            [L.rPotTop * 0.975, L.potH * 0.765],
            [L.rPotTop * 1.005, L.potH * 0.785],
            [L.rPotTop * 0.975, L.potH * 0.805],
            [0, L.potH * 0.805]
        ];
        const collarMesh = makeMesh('rose_pot_brass_ring', makeLatheProfile(collarPts, 22), matBrass);
        animGroup.add(collarMesh);

        const soilGeo = makeSmoothBlob(L.rPotTop * 0.86, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0 });
        const soilMesh = markNamedPart(makeMesh('rose_pot_soil', soilGeo, matSoil));
        soilMesh.position.set(0, L.soilTopY - 0.014, 0);
        animGroup.add(soilMesh);

        const plaqueW = 0.115, plaqueH = 0.058, plaqueD = 0.018;
        const plaqueMesh = markNamedPart(makeMesh('rose_pot_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006, 2, 2.4)), matBrass));
        plaqueMesh.position.set(0, L.potH * 0.46, L.rPotBot + (L.rPotTop - L.rPotBot) * 0.48 - 0.004);
        plaqueMesh.rotation.x = -0.18;
        animGroup.add(plaqueMesh);

        const plaqueDecalMat = makeCanvasDecal('mat_rose_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B281B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = Math.max(4, w * 0.03);
            ctx2d.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
            ctx2d.fillStyle = '#F7E1A0';
            ctx2d.font = `bold ${Math.round(h * 0.42)}px Georgia, serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ROSA', w * 0.5, h * 0.52, w * 0.72);
        }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
        mountSurfaceDecal('rose_plaque_label', plaqueMesh, plaqueDecalMat, [plaqueW * 0.86, plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        const pebGeo = makeSmoothBlob(0.026, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.95 });
        for (const [pi, px, pz, ry] of [[1, 0.072, 0.055, 0.4], [2, -0.068, -0.048, -0.8]]) {
            const peb = makeMesh(`rose_soil_pebble_${pi}`, pebGeo, matStone);
            peb.position.set(px, L.soilTopY + 0.004, pz);
            peb.rotation.y = ry;
            animGroup.add(peb);
        }
        pebGeo.dispose();
    } else {
        const moundGeo = makeSmoothBlob(L.baseRadius, { wSeg: 16, hSeg: 10, amp: 0.08, scaleX: 1.08, scaleY: 0.36, scaleZ: 1.02 });
        const moundMesh = markNamedPart(makeMesh('rose_garden_mound', moundGeo, matSoil));
        moundMesh.position.set(0, L.soilTopY * 0.52, 0);
        animGroup.add(moundMesh);

        const mossGeo = makeSmoothBlob(0.055, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.1 });
        for (const [mi, mx, mz, ry] of [[1, -0.095, 0.068, 0.5], [2, 0.098, -0.052, -0.7]]) {
            const moss = makeMesh(`rose_moss_tuft_${mi}`, mossGeo, matLeaf);
            moss.position.set(mx, L.soilTopY * 0.72, mz);
            moss.rotation.y = ry;
            animGroup.add(moss);
        }
        mossGeo.dispose();

        const pebGeo = makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95 });
        for (const [pi, px, pz, ry] of [[1, 0.092, 0.074, 0.3], [2, -0.085, -0.064, -1.1]]) {
            const peb = makeMesh(`rose_mound_pebble_${pi}`, pebGeo, matStone);
            peb.position.set(px, L.soilTopY * 0.76, pz);
            peb.rotation.y = ry;
            animGroup.add(peb);
        }
        pebGeo.dispose();
    }

    // 2. Main Sculpted Rose Stem & Spiraled Thorns
    const stemPts = [
        [0, L.soilTopY - 0.025, 0],
        [-0.016, L.soilTopY + L.stemHeight * 0.28, 0.010],
        [0.024, L.soilTopY + L.stemHeight * 0.62, -0.008],
        [L.bloomCenterX, L.bloomCenterY - L.calyxH * 0.35, L.bloomCenterZ]
    ];
    const stemRadii = [L.rStemBase, L.rStemBase * 0.92, L.rStemBase * 0.84, L.rStemTop];
    const mainStem = markNamedPart(makeMesh('rose_main_stem', makeTaperedTube(stemPts, stemRadii, 16, 10, { profile: 'round' }), matStem));
    animGroup.add(mainStem);

    const evalStemPoint = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const omt = 1 - t;
        const p0 = stemPts[0], p1 = stemPts[1], p2 = stemPts[2], p3 = stemPts[3];
        return [
            omt * omt * omt * p0[0] + 3 * omt * omt * t * p1[0] + 3 * omt * t * t * p2[0] + t * t * t * p3[0],
            omt * omt * omt * p0[1] + 3 * omt * omt * t * p1[1] + 3 * omt * t * t * p2[1] + t * t * t * p3[1],
            omt * omt * omt * p0[2] + 3 * omt * omt * t * p1[2] + 3 * omt * t * t * p2[2] + t * t * t * p3[2]
        ];
    };

    for (let ti = 0; ti < 5; ti++) {
        const u = 0.20 + ti * 0.15;
        const ang = ti * 2.35 + 0.4;
        const sp = evalStemPoint(u);
        const dirX = Math.sin(ang), dirZ = Math.cos(ang);
        const thornGeo = makeTaperedTube([
            [sp[0] - dirX * 0.005, sp[1], sp[2] - dirZ * 0.005],
            [sp[0] + dirX * 0.020, sp[1] + 0.006, sp[2] + dirZ * 0.020],
            [sp[0] + dirX * 0.036, sp[1] - 0.006, sp[2] + dirZ * 0.036]
        ], [0.0085, 0.005, 0.0014], 6, 6, { profile: 'round' });
        animGroup.add(makeMesh(`rose_thorn_${ti + 1}`, thornGeo, matStem));
    }

    // 3. Compound Rose Leaf Branches (3 asymmetric tiers for 360-degree silhouette)
    const leafGeoMain = makeCurvedPatch(0.072, 0.115, 0.011, 0.45, 0.35, { segX: 6, segY: 6, oval: 0.92 });
    const leafGeoSide = makeCurvedPatch(0.056, 0.088, 0.009, 0.42, 0.32, { segX: 5, segY: 5, oval: 0.92 });

    const leafBranches = [
        { u: 0.32, ang: 0.72, len: 0.115, pitch: 0.38 },
        { u: 0.56, ang: -1.18, len: 0.125, pitch: 0.30 },
        { u: 0.72, ang: 2.58, len: 0.105, pitch: 0.26 }
    ];
    for (const [bi, lb] of leafBranches.entries()) {
        const origin = evalStemPoint(lb.u);
        const dx = Math.sin(lb.ang), dz = Math.cos(lb.ang);
        const midPt = [origin[0] + dx * lb.len * 0.55, origin[1] + lb.len * 0.24, origin[2] + dz * lb.len * 0.55];
        const tipPt = [origin[0] + dx * lb.len, origin[1] + lb.len * 0.16, origin[2] + dz * lb.len];
        const petioleGeo = makeTaperedTube([
            [origin[0] - dx * 0.008, origin[1], origin[2] - dz * 0.008],
            midPt,
            tipPt
        ], [0.008, 0.0055, 0.0035], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`rose_petiole_${bi + 1}`, petioleGeo, matStem));

        const termLeaf = makeMesh(`rose_leaf_${bi + 1}_tip`, leafGeoMain, matLeaf);
        termLeaf.position.set(tipPt[0] + dx * 0.044, tipPt[1] - 0.006, tipPt[2] + dz * 0.044);
        termLeaf.rotation.order = 'YXZ';
        termLeaf.rotation.set(Math.PI * 0.5 + lb.pitch + (rand() - 0.5) * 0.08, lb.ang, (rand() - 0.5) * 0.10);
        animGroup.add(termLeaf);

        for (const sgn of [-1, 1]) {
            const sideAng = lb.ang + sgn * 1.05;
            const sdx = Math.sin(sideAng), sdz = Math.cos(sideAng);
            const sideLeaf = makeMesh(`rose_leaf_${bi + 1}_${sgn > 0 ? 'l' : 'r'}`, leafGeoSide, matLeaf);
            sideLeaf.position.set(midPt[0] + sdx * 0.036, midPt[1] - 0.004, midPt[2] + sdz * 0.036);
            sideLeaf.rotation.order = 'YXZ';
            sideLeaf.rotation.set(Math.PI * 0.5 + lb.pitch + 0.08, sideAng, sgn * 0.14);
            animGroup.add(sideLeaf);
        }
    }
    leafGeoMain.dispose();
    leafGeoSide.dispose();

    // 4. Calyx Receptacle & 5 Curled Sepals
    const calyxProfile = [
        [0, -L.calyxH * 0.55],
        [L.rStemTop * 1.04, -L.calyxH * 0.52],
        [L.rCalyx * 0.82, -L.calyxH * 0.12],
        [L.rCalyx, L.calyxH * 0.22],
        [L.rCalyx * 0.78, L.calyxH * 0.48],
        [0, L.calyxH * 0.50]
    ];
    const calyxMesh = markNamedPart(makeMesh('rose_calyx', makeLatheProfile(calyxProfile, 16), matStem));
    calyxMesh.position.set(L.bloomCenterX, L.bloomCenterY - L.calyxH * 0.12, L.bloomCenterZ);
    animGroup.add(calyxMesh);

    for (let si = 0; si < 5; si++) {
        const ang = (si / 5) * Math.PI * 2 + 0.22;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const sepY = L.bloomCenterY + L.calyxH * 0.08;
        const sepalGeo = makeTaperedTube([
            [L.bloomCenterX + dx * L.rCalyx * 0.65, sepY, L.bloomCenterZ + dz * L.rCalyx * 0.65],
            [L.bloomCenterX + dx * (L.rCalyx * 1.65), sepY - 0.008 * L.bloomScale, L.bloomCenterZ + dz * (L.rCalyx * 1.65)],
            [L.bloomCenterX + dx * (L.rCalyx * 2.35), sepY - 0.038 * L.bloomScale, L.bloomCenterZ + dz * (L.rCalyx * 2.35)]
        ], [0.017 * L.bloomScale, 0.013 * L.bloomScale, 0.0025 * L.bloomScale], 8, 6, { profile: 'ribbon', aspect: 0.34, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`rose_sepal_${si + 1}`, sepalGeo, matLeaf));
    }

    // 5. Hero Multi-Tier Spiral Rose Bloom (Stamen Heart + 4 Concentric Petal Rings)
    const stamenGeo = makeSmoothBlob(0.028 * L.bloomScale, { wSeg: 12, hSeg: 10, amp: 0.14, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });
    const stamenMesh = markNamedPart(makeMesh('rose_stamen_core', stamenGeo, matStamenGlow));
    stamenMesh.position.set(L.bloomCenterX, L.bloomCenterY + L.calyxH * 0.56, L.bloomCenterZ);
    animGroup.add(stamenMesh);

    const petalTiers = [
        { name: 'core', count: 3, rad: 0.022 * L.bloomScale, w: 0.068 * L.bloomScale, h: 0.095 * L.bloomScale, thick: 0.011 * L.bloomScale, tilt: 0.20, yOff: 0.018 * L.bloomScale, mat: matPetalInner, phase: 0.15, curvX: 1.8, curvY: 0.9 },
        { name: 'inner', count: 5, rad: 0.036 * L.bloomScale, w: 0.088 * L.bloomScale, h: 0.112 * L.bloomScale, thick: 0.012 * L.bloomScale, tilt: 0.44, yOff: 0.015 * L.bloomScale, mat: matPetalInner, phase: 0.68, curvX: 1.45, curvY: 0.72 },
        { name: 'mid', count: 6, rad: 0.052 * L.bloomScale, w: 0.106 * L.bloomScale, h: 0.124 * L.bloomScale, thick: 0.013 * L.bloomScale, tilt: 0.76, yOff: 0.010 * L.bloomScale, mat: matPetal, phase: 0.24, curvX: 1.15, curvY: 0.56 },
        { name: 'outer', count: 7, rad: 0.068 * L.bloomScale, w: 0.120 * L.bloomScale, h: 0.132 * L.bloomScale, thick: 0.013 * L.bloomScale, tilt: 1.12, yOff: 0.004 * L.bloomScale, mat: matPetal, phase: 0.85, curvX: 0.92, curvY: 0.44 }
    ];

    for (const tier of petalTiers) {
        const pGeo = makeCurvedPatch(tier.w, tier.h, tier.thick, tier.curvX, tier.curvY, { segX: 6, segY: 6, oval: 0.94 });
        for (let pi = 0; pi < tier.count; pi++) {
            const ang = (pi / tier.count) * Math.PI * 2 + tier.phase + (rand() - 0.5) * 0.08;
            const tilt = tier.tilt + (rand() - 0.5) * 0.07;
            const dx = Math.sin(ang), dz = Math.cos(ang);
            const liftY = tier.h * 0.38 * Math.cos(tilt);
            const pushR = tier.rad + tier.h * 0.38 * Math.sin(tilt);
            const pMesh = makeMesh(`rose_petal_${tier.name}_${pi + 1}`, pGeo, tier.mat);
            pMesh.position.set(
                L.bloomCenterX + dx * pushR,
                L.bloomCenterY + L.calyxH * 0.24 + tier.yOff + liftY,
                L.bloomCenterZ + dz * pushR
            );
            pMesh.rotation.order = 'YXZ';
            pMesh.rotation.set(tilt, ang, (rand() - 0.5) * 0.10);
            if (tier.name === 'outer' && pi === 0) markNamedPart(pMesh);
            animGroup.add(pMesh);
        }
        pGeo.dispose();
    }

    // 6. Morning Dewdrop Pearls (Glossy + Soft Night Shimmer)
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.1 });
    const dewCoords = [
        [L.bloomCenterX + 0.082 * L.bloomScale, L.bloomCenterY + 0.082 * L.bloomScale, L.bloomCenterZ + 0.068 * L.bloomScale],
        [L.bloomCenterX - 0.075 * L.bloomScale, L.bloomCenterY + 0.095 * L.bloomScale, L.bloomCenterZ + 0.056 * L.bloomScale],
        [L.bloomCenterX + 0.025 * L.bloomScale, L.bloomCenterY + 0.078 * L.bloomScale, L.bloomCenterZ - 0.092 * L.bloomScale],
        [L.bloomCenterX + 0.098 * L.bloomScale, L.soilTopY + L.stemHeight * 0.36, L.bloomCenterZ + 0.086 * L.bloomScale]
    ];
    for (const [di, dp] of dewCoords.entries()) {
        const dew = makeMesh(`rose_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(dp[0], dp[1], dp[2]);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // 7. Hero Asymmetric Secondary Side Rosebud (Structure Toggle)
    if (L.hasSideBudAndPot) {
        const budOrigin = evalStemPoint(0.46);
        const budTip = [budOrigin[0] - 0.135, budOrigin[1] + 0.175, budOrigin[2] - 0.048];
        const budStemGeo = makeTaperedTube([
            [budOrigin[0] + 0.008, budOrigin[1] - 0.005, budOrigin[2]],
            [budOrigin[0] - 0.078, budOrigin[1] + 0.082, budOrigin[2] - 0.026],
            budTip
        ], [0.013, 0.011, 0.0095], 12, 8, { profile: 'round' });
        animGroup.add(makeMesh('rose_side_bud_stem', budStemGeo, matStem));

        const budCalyxGeo = makeLatheProfile([
            [0, -0.022],
            [0.010, -0.020],
            [0.024, 0.006],
            [0.020, 0.022],
            [0, 0.024]
        ], 12);
        const budCalyx = markNamedPart(makeMesh('rose_side_bud_calyx', budCalyxGeo, matStem));
        budCalyx.position.set(budTip[0], budTip[1] + 0.010, budTip[2]);
        budCalyx.rotation.set(-0.14, 0, 0.28);
        animGroup.add(budCalyx);

        const budPetalGeo = makeCurvedPatch(0.052 * L.bloomScale, 0.074 * L.bloomScale, 0.009 * L.bloomScale, 1.9, 0.95, { segX: 5, segY: 5, oval: 0.94 });
        for (let bpi = 0; bpi < 4; bpi++) {
            const ang = (bpi / 4) * Math.PI * 2 + 0.35;
            const dx = Math.sin(ang), dz = Math.cos(ang);
            const bp = makeMesh(`rose_side_bud_petal_${bpi + 1}`, budPetalGeo, bpi < 2 ? matPetalInner : matPetal);
            bp.position.set(budTip[0] - 0.010 + dx * 0.021 * L.bloomScale, budTip[1] + 0.044 * L.bloomScale, budTip[2] - 0.004 + dz * 0.021 * L.bloomScale);
            bp.rotation.order = 'YXZ';
            bp.rotation.set(0.24, ang, 0.18);
            animGroup.add(bp);
        }
        budPetalGeo.dispose();

        for (let bsi = 0; bsi < 3; bsi++) {
            const ang = (bsi / 3) * Math.PI * 2 + 0.6;
            const dx = Math.sin(ang), dz = Math.cos(ang);
            const bSepGeo = makeTaperedTube([
                [budTip[0] + dx * 0.016, budTip[1] + 0.018, budTip[2] + dz * 0.016],
                [budTip[0] + dx * 0.036, budTip[1] + 0.036, budTip[2] + dz * 0.036]
            ], [0.009, 0.002], 6, 5, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
            animGroup.add(makeMesh(`rose_side_bud_sepal_${bsi + 1}`, bSepGeo, matLeaf));
        }
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, 0, L.baseRadius + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.bloomCenterX, L.bloomCenterY + L.bloomH * 0.85, L.bloomCenterZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_rose_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}