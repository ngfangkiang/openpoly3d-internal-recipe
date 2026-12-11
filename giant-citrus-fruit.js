// Asset: giant_citrus_fruit | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi hero giant citrus fruit diorama on mossy orchard plinth with calyx, leafy twig, blossoms & slice.
export const meta = {
    id: 'giant_citrus_fruit',
    name: 'Giant Citrus Fruit',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_hero', 'harvestable_prop', 'night_blossom_glow', 'equippable_sockets'],
    sceneTags: ['citrus', 'orange', 'fruit', 'giant', 'nature', 'orchard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        citrusVariety: { type: 'select', group: 'style', default: 'valencia_orange', options: ['valencia_orange', 'golden_yuzu', 'ruby_grapefruit', 'emerald_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fruitRadius: { type: 'number', group: 'proportion', default: 0.92, min: 0.74, max: 1.12, step: 0.06 },
        hasSliceAndBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunlit Valencia', values: { citrusVariety: 'valencia_orange', accentColor: '', fruitRadius: 0.92, hasSliceAndBlossoms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Yuzu', values: { citrusVariety: 'golden_yuzu', accentColor: '', fruitRadius: 0.74, hasSliceAndBlossoms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Prize Pomelo', values: { citrusVariety: 'ruby_grapefruit', accentColor: '', fruitRadius: 1.12, hasSliceAndBlossoms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Blossom', values: { citrusVariety: 'emerald_lime', accentColor: '#FFCE54', fruitRadius: 0.98, hasSliceAndBlossoms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Whole Harvest Orb', values: { citrusVariety: 'golden_yuzu', accentColor: '#FF9E2C', fruitRadius: 1.04, hasSliceAndBlossoms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_orchard_crate', 'giant_berry_bush', 'wooden_garden_wheelbarrow', 'honeybee_garden_hive'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const citrusVariety = pick(options.citrusVariety, ['valencia_orange', 'golden_yuzu', 'ruby_grapefruit', 'emerald_lime'], 'valencia_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fruitRadius = clamp(options.fruitRadius, 0.74, 1.12, 0.92);
    const hasSliceAndBlossoms = options.hasSliceAndBlossoms !== undefined ? Boolean(options.hasSliceAndBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ citrusVariety, accentColor, fruitRadius, hasSliceAndBlossoms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway: citrusVariety
    });

    const PALETTES = {
        valencia_orange: { rind: '#F48225', pulp: '#FFA73B', pith: '#FFF2D6', leaf: '#3B8C4A', leafDark: '#2A6A38', bark: '#6E4A2E', moss: '#5A9E47', soil: '#7B634E', stone: '#818A94', petal: '#FFF8EE', glow: '#FFB833' },
        golden_yuzu: { rind: '#F2C12E', pulp: '#FFE066', pith: '#FFF8E0', leaf: '#459448', leafDark: '#2E6E36', bark: '#694A2F', moss: '#61A349', soil: '#78634D', stone: '#868C94', petal: '#FFFDF4', glow: '#FFE066' },
        ruby_grapefruit: { rind: '#F07558', pulp: '#E84A5F', pith: '#FFEBE2', leaf: '#35844C', leafDark: '#256138', bark: '#6B462D', moss: '#549648', soil: '#7A604B', stone: '#7F8791', petal: '#FFF5F2', glow: '#FF7B54' },
        emerald_lime: { rind: '#6CC43B', pulp: '#A8E863', pith: '#F4FCE6', leaf: '#2E7D44', leafDark: '#1F5C32', bark: '#63442C', moss: '#4E9446', soil: '#735F4B', stone: '#7B848E', petal: '#F8FFF2', glow: '#D4FF66' }
    };
    const pal = PALETTES[citrusVariety] || PALETTES.valencia_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rFruit = fruitRadius * S;
    const L = strictLayout({
        S,
        rFruit,
        fruitH: rFruit * 1.86,
        plinthH: 0.22 * S,
        rPlinthBot: rFruit * 1.38 + 0.16 * S,
        rPlinthTop: rFruit * 1.24 + 0.12 * S,
        fruitBaseY: 0.14 * S,
        stemH: 0.44 * S,
        rStemBase: 0.085 * S,
        rStemTip: 0.052 * S,
        leafLen: rFruit * 0.72,
        leafW: rFruit * 0.34,
        rWedge: rFruit * 0.56,
        sliceThick: 0.12 * S,
        hasSliceAndBlossoms
    });

    const matRind = makeMat('mat_citrus_rind', 'primary_surface', {
        color: pal.rind, roughness: 0.42, metalness: 0.02,
        clearcoat: 0.20, clearcoatRoughness: 0.38,
        microTexture: true, microKind: 'cork', normalScale: 0.42,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matPith = makeMat('mat_citrus_pith', 'secondary_trim', {
        color: pal.pith, roughness: 0.78, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.72
    });
    const matPulp = makeMat('mat_citrus_pulp', 'organic_skin', {
        color: pal.pulp, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.45, clearcoatRoughness: 0.18,
        aoMode: 'warm', aoBottom: 0.75
    });
    const matLeaf = makeMat('mat_citrus_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.46, metalness: 0.02,
        clearcoat: 0.14, clearcoatRoughness: 0.42,
        aoMode: 'warm', aoBottom: 0.64
    });
    const matCalyx = makeMat('mat_citrus_calyx', 'secondary_trim', {
        color: pal.leafDark, roughness: 0.62, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62
    });
    const matBark = makeMat('mat_citrus_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'bark', normalScale: 0.55
    });
    const matMoss = makeMat('mat_citrus_moss', 'primary_surface', {
        color: pal.moss, roughness: roleProfile.roughnessLadder.foliageOrCloth || 0.84, metalness: 0.02
    });
    const matSoil = makeMat('mat_citrus_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.48
    });
    const matStone = makeMat('mat_citrus_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.50
    });
    const matPetal = makeMat('mat_citrus_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.48, metalness: 0.02
    });
    const matDew = makeMat('mat_citrus_dew', 'glass_clear', {
        color: '#E8F9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false,
        clearcoat: 0.85, clearcoatRoughness: 0.06
    });
    const matGlow = makeMat('mat_citrus_stamen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.citrusVariety] || PALETTES.valencia_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_citrus_rind) matByName.mat_citrus_rind.color.set(p.rind);
        if (matByName.mat_citrus_pulp) matByName.mat_citrus_pulp.color.set(p.pulp);
        if (matByName.mat_citrus_pith) matByName.mat_citrus_pith.color.set(p.pith);
        if (matByName.mat_citrus_leaf) matByName.mat_citrus_leaf.color.set(p.leaf);
        if (matByName.mat_citrus_calyx) matByName.mat_citrus_calyx.color.set(p.leafDark);
        if (matByName.mat_citrus_moss) matByName.mat_citrus_moss.color.set(p.moss);
        if (matByName.mat_citrus_stamen_glow) {
            matByName.mat_citrus_stamen_glow.color.set(g);
            setDayEmissive(matByName.mat_citrus_stamen_glow, g, 0.18);
            setNightEmissive(matByName.mat_citrus_stamen_glow, g, 1.55);
        }
    });

    // 1. Grounded Two-Tier Mossy Orchard Plinth
    const plinthSoilProfile = [
        [0, 0],
        [L.rPlinthBot * 0.96, 0],
        [L.rPlinthBot, 0.04 * S],
        [L.rPlinthBot * 0.98, L.plinthH * 0.56],
        [L.rPlinthTop * 0.99, L.plinthH * 0.72],
        [0, L.plinthH * 0.72]
    ];
    const plinthBase = markNamedPart(makeMesh('orchard_plinth_base', makeLatheProfile(plinthSoilProfile, lodSeg(24, 16)), matSoil));
    animGroup.add(plinthBase);

    const mossCapProfile = [
        [0, L.plinthH * 0.64],
        [L.rPlinthTop * 1.03, L.plinthH * 0.68],
        [L.rPlinthTop * 1.02, L.plinthH * 0.94],
        [L.rPlinthTop * 0.88, L.plinthH * 1.06],
        [L.rFruit * 0.65, L.plinthH * 1.02],
        [0, L.plinthH * 0.94]
    ];
    const plinthMoss = markNamedPart(makeMesh('orchard_plinth_moss', makeLatheProfile(mossCapProfile, lodSeg(24, 16)), matMoss));
    animGroup.add(plinthMoss);

    // 2. Hero Giant Citrus Fruit Body (Sculpted Oblate Profile with Top & Bottom Dimples)
    const fruitPts = [];
    const latSteps = 22;
    fruitPts.push([0, 0.04 * L.rFruit]);
    for (let i = 1; i < latSteps; i++) {
        const t = i / latSteps;
        const theta = -Math.PI * 0.5 + t * Math.PI;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const bellyBoost = 1.0 + 0.045 * Math.sin(t * Math.PI) - 0.03 * Math.cos(t * Math.PI * 2);
        const r = Math.max(0.015 * L.rFruit, L.rFruit * Math.pow(Math.max(0, cosT), 0.88) * bellyBoost);
        const yRaw = (sinT * 0.5 + 0.5) * L.fruitH;
        const dimpleBot = t < 0.14 ? 0.05 * L.rFruit * Math.pow(1 - t / 0.14, 2) : 0;
        const dimpleTop = t > 0.86 ? -0.07 * L.rFruit * Math.pow((t - 0.86) / 0.14, 2) : 0;
        fruitPts.push([r, yRaw + dimpleBot + dimpleTop]);
    }
    fruitPts.push([0, L.fruitH - 0.075 * L.rFruit]);

    const fruitGeo = makeLatheProfile(fruitPts, lodSeg(28, 18));
    const fruitMesh = markNamedPart(makeMesh('giant_citrus_body', fruitGeo, matRind));
    fruitMesh.position.set(0, L.fruitBaseY, 0);
    animGroup.add(fruitMesh);

    const stickerMat = makeCanvasDecal('mat_citrus_sticker', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = '#FFF7E4';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.045;
        ctx2d.strokeStyle = '#2E6F40';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D96B1B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.08, rad * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#3B8C4A';
        ctx2d.beginPath();
        ctx2d.ellipse(cx + w * 0.08, cy - h * 0.22, w * 0.09, h * 0.04, -0.45, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#2A4D32';
        ctx2d.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRIZE', cx, cy + h * 0.15, w * 0.64);
        ctx2d.font = `bold ${Math.round(h * 0.10)}px sans-serif`;
        ctx2d.fillText('ORCHARD', cx, cy + h * 0.28, w * 0.60);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.06 });

    mountSurfaceDecal('citrus_orchard_sticker', fruitMesh, stickerMat, [0.34 * S, 0.34 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        offsetUV: [-0.24 * S, 0.14 * S],
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 3. Chunky Star Calyx & Curved Woody Stem + 3 Sculpted Leaves
    const crownY = L.fruitBaseY + L.fruitH - 0.07 * L.rFruit;
    const calyxHub = markNamedPart(makeMesh('citrus_calyx_hub', makeLatheProfile([
        [0, -0.02 * S],
        [0.16 * S, -0.015 * S],
        [0.18 * S, 0.03 * S],
        [0.13 * S, 0.075 * S],
        [0, 0.085 * S]
    ], lodSeg(14, 10)), matCalyx));
    calyxHub.position.set(0, crownY, 0);
    animGroup.add(calyxHub);

    const sepalPts = [
        [0, -0.02 * S],
        [0.065 * S, 0.04 * S],
        [0.055 * S, 0.14 * S],
        [0, 0.22 * S],
        [-0.055 * S, 0.14 * S],
        [-0.065 * S, 0.04 * S]
    ];
    const sepalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sepalPts, 0.036 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.015 * S }));
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.25;
        const sepal = makeMesh(`citrus_calyx_sepal_${i + 1}`, sepalGeo, matCalyx);
        sepal.position.set(Math.sin(ang) * 0.06 * S, crownY + 0.015 * S, Math.cos(ang) * 0.06 * S);
        sepal.rotation.set(0.32, ang, 0);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    const stemPts = [
        [0, crownY + 0.02 * S, 0],
        [0.03 * S, crownY + L.stemH * 0.36, -0.02 * S],
        [0.09 * S, crownY + L.stemH * 0.72, -0.05 * S],
        [0.16 * S, crownY + L.stemH, -0.07 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase, L.rStemBase * 0.84, L.rStemTip * 1.12, L.rStemTip], lodSeg(14, 10), lodSeg(10, 8), { capEnds: true });
    const stemMesh = markNamedPart(makeMesh('citrus_woody_stem', stemGeo, matBark));
    animGroup.add(stemMesh);

    const twigPts = [
        [0.06 * S, crownY + L.stemH * 0.56, -0.035 * S],
        [-0.08 * S, crownY + L.stemH * 0.76, 0.05 * S],
        [-0.17 * S, crownY + L.stemH * 0.86, 0.09 * S]
    ];
    const twigMesh = makeMesh('citrus_side_twig', makeTaperedTube(twigPts, [0.046 * S, 0.034 * S, 0.024 * S], 10, 8, { capEnds: true }), matBark);
    animGroup.add(twigMesh);

    const leafPts = [
        [0, 0],
        [L.leafW * 0.42, L.leafLen * 0.22],
        [L.leafW * 0.52, L.leafLen * 0.54],
        [L.leafW * 0.28, L.leafLen * 0.84],
        [0, L.leafLen],
        [-L.leafW * 0.28, L.leafLen * 0.84],
        [-L.leafW * 0.52, L.leafLen * 0.54],
        [-L.leafW * 0.42, L.leafLen * 0.22]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.038 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.02 * S }));
    const midribGeo = makeTaperedTube([
        [0, 0.02 * S, 0.02 * S],
        [0, 0.028 * S, L.leafLen * 0.52],
        [0, 0.02 * S, L.leafLen * 0.88]
    ], [0.018 * S, 0.013 * S, 0.007 * S], 8, 6, { capEnds: true });

    const leafSpecs = [
        { pos: [0.05 * S, crownY + L.stemH * 0.54, -0.02 * S], rot: [0.44, 0.65, -0.22], sc: 1.05 },
        { pos: [-0.04 * S, crownY + L.stemH * 0.66, 0.03 * S], rot: [0.36, -1.25, 0.18], sc: 0.92 },
        { pos: [0.08 * S, crownY + L.stemH * 0.78, -0.05 * S], rot: [0.52, 2.55, -0.14], sc: 0.82 }
    ];
    for (const [li, lf] of leafSpecs.entries()) {
        const lg = makeGroup(`citrus_leaf_group_${li + 1}`);
        lg.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
        lg.rotation.set(lf.rot[0], lf.rot[1], lf.rot[2]);
        const lm = markNamedPart(makeMesh(`citrus_leaf_${li + 1}`, leafGeo, matLeaf));
        lm.scale.set(lf.sc, lf.sc, lf.sc);
        const mr = makeMesh(`citrus_leaf_midrib_${li + 1}`, midribGeo, matCalyx);
        mr.scale.set(lf.sc, lf.sc, lf.sc);
        lg.add(lm, mr);
        animGroup.add(lg);
    }
    leafGeo.dispose();
    midribGeo.dispose();

    // 4. Perimeter Mossy Stones, Grass Tufts & Back-3/4 Baby Citrus Buds
    const stoneSpecs = [
        { ang: -2.25, dist: L.rPlinthTop * 0.78, r: 0.16 * S, sy: 0.62 },
        { ang: -0.95, dist: L.rPlinthTop * 0.82, r: 0.13 * S, sy: 0.68 },
        { ang: 1.85, dist: L.rPlinthTop * 0.80, r: 0.18 * S, sy: 0.58 },
        { ang: 2.75, dist: L.rPlinthTop * 0.76, r: 0.12 * S, sy: 0.66 }
    ];
    for (const [si, st] of stoneSpecs.entries()) {
        const clampedDist = Math.min(st.dist, L.rPlinthTop - st.r * 1.15);
        const sGeo = makeSmoothBlob(st.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: st.sy, scaleZ: 1.05, seed: 30 + si * 7 });
        const sm = makeMesh(`orchard_stone_${si + 1}`, sGeo, matStone);
        sm.position.set(Math.sin(st.ang) * clampedDist, L.plinthH * 0.96, Math.cos(st.ang) * clampedDist);
        sm.rotation.set((rand() - 0.5) * 0.08, st.ang, (rand() - 0.5) * 0.08);
        animGroup.add(sm);
    }

    const bladeGeo = makeBeveledExtrude([
        [-0.032 * S, 0],
        [0.032 * S, 0],
        [0.018 * S, 0.16 * S],
        [0, 0.24 * S],
        [-0.018 * S, 0.16 * S]
    ], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S });
    const tuftAngles = [-1.62, 0.22, 2.32];
    for (const [ti, tang] of tuftAngles.entries()) {
        const tDist = L.rPlinthTop * 0.80;
        const tx = Math.sin(tang) * tDist;
        const tz = Math.cos(tang) * tDist;
        for (let b = 0; b < 3; b++) {
            const bm = makeMesh(`orchard_grass_${ti + 1}_${b + 1}`, bladeGeo, matMoss);
            const bang = tang + (b - 1) * 0.58;
            bm.position.set(tx + Math.sin(bang) * 0.03 * S, L.plinthH * 0.92, tz + Math.cos(bang) * 0.03 * S);
            bm.rotation.set(-0.26 - b * 0.06, bang, (b - 1) * 0.22);
            animGroup.add(bm);
        }
    }
    bladeGeo.dispose();

    const babyGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0.03 * S],
        [0.18 * S, 0.13 * S],
        [0.14 * S, 0.24 * S],
        [0, 0.27 * S]
    ], lodSeg(14, 10));
    const babyCapGeo = makeLatheProfile([
        [0, 0],
        [0.06 * S, 0.01 * S],
        [0.04 * S, 0.04 * S],
        [0, 0.05 * S]
    ], 8);
    const babySpecs = [
        { ang: -2.65, dist: L.rFruit * 0.98, sc: 1.0 },
        { ang: -2.28, dist: L.rFruit * 1.06, sc: 0.78 }
    ];
    for (const [bi, bs] of babySpecs.entries()) {
        const bDist = Math.min(bs.dist, L.rPlinthTop - 0.19 * S * bs.sc);
        const bx = Math.sin(bs.ang) * bDist;
        const bz = Math.cos(bs.ang) * bDist;
        const bm = makeMesh(`baby_citrus_${bi + 1}`, babyGeo, matRind);
        bm.position.set(bx, L.plinthH * 0.94, bz);
        bm.scale.set(bs.sc, bs.sc, bs.sc);
        const bc = makeMesh(`baby_citrus_calyx_${bi + 1}`, babyCapGeo, matCalyx);
        bc.position.set(bx, L.plinthH * 0.94 + 0.255 * S * bs.sc, bz);
        bc.scale.set(bs.sc, bs.sc, bs.sc);
        animGroup.add(bm, bc);
    }
    babyGeo.dispose();
    babyCapGeo.dispose();

    // 5. Optional Hero Structure: Juicy Leaning Citrus Slice, Blossoms & Morning Dew Drops
    if (L.hasSliceAndBlossoms) {
        const sliceGroup = makeGroup('citrus_slice_group');
        const sliceDist = Math.min(L.rFruit * 0.94, L.rPlinthTop - L.rWedge * 0.62);
        const sliceAng = 0.68;
        sliceGroup.position.set(Math.sin(sliceAng) * sliceDist, L.plinthH * 0.98, Math.cos(sliceAng) * sliceDist);
        sliceGroup.rotation.set(-0.22, sliceAng, 0.08);
        animGroup.add(sliceGroup);

        const buildArcPoly = (rad, segs) => {
            const pts = [];
            for (let k = 0; k <= segs; k++) {
                const a = (k / segs) * Math.PI;
                pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
            }
            return pts;
        };
        const rindArcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildArcPoly(L.rWedge, 14), L.sliceThick, 0.016 * S, { axis: 'z', cornerRadius: 0.012 * S }));
        const pithArcGeo = makeBeveledExtrude(buildArcPoly(L.rWedge * 0.90, 14), L.sliceThick + 0.008 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S });
        const pulpArcGeo = makeBeveledExtrude(buildArcPoly(L.rWedge * 0.82, 14), L.sliceThick + 0.014 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S });

        const sliceRind = markNamedPart(makeMesh('citrus_slice_rind', rindArcGeo, matRind));
        const slicePith = makeMesh('citrus_slice_pith', pithArcGeo, matPith);
        const slicePulp = markNamedPart(makeMesh('citrus_slice_pulp', pulpArcGeo, matPulp));
        sliceGroup.add(sliceRind, slicePith, slicePulp);

        const sliceDecalMat = makeCanvasDecal('mat_citrus_slice_segments', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.94, maxR = w * 0.44;
            ctx2d.fillStyle = pal.pith;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, maxR, Math.PI, Math.PI * 2);
            ctx2d.closePath();
            ctx2d.fill();
            const segCount = 6;
            for (let s = 0; s < segCount; s++) {
                const a0 = Math.PI + (s / segCount) * Math.PI + 0.055;
                const a1 = Math.PI + ((s + 1) / segCount) * Math.PI - 0.055;
                ctx2d.fillStyle = pal.pulp;
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy - h * 0.04);
                ctx2d.arc(cx, cy, maxR * 0.92, a0, a1);
                ctx2d.closePath();
                ctx2d.fill();
                ctx2d.fillStyle = 'rgba(255,255,255,0.28)';
                ctx2d.beginPath();
                ctx2d.arc(cx + Math.cos((a0 + a1) * 0.5) * maxR * 0.58, cy + Math.sin((a0 + a1) * 0.5) * maxR * 0.58, maxR * 0.11, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }, { width: 512, height: 256, roughness: 0.22, metalness: 0.04 });

        mountSurfaceDecal('citrus_slice_face_decal', slicePulp, sliceDecalMat, [L.rWedge * 1.56, L.rWedge * 0.78], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.005 * S,
            parent: sliceGroup
        });

        // 3 Five-Petal Citrus Blossoms with Glowing Stamen Cores
        const petalGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 0.36, scaleZ: 1.38 });
        const coreGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.78 });
        const blossomSpecs = [
            { pos: [-0.14 * S, crownY + 0.08 * S, 0.18 * S], rot: [0.42, -0.45, 0.28], sc: 1.05 },
            { pos: [0.18 * S, crownY + 0.09 * S, -0.14 * S], rot: [-0.36, 2.25, -0.22], sc: 0.92 },
            { pos: [-L.rFruit * 0.78, L.plinthH + 0.14 * S, L.rFruit * 0.56], rot: [0.68, -0.82, 0.32], sc: 0.95 }
        ];
        for (const [bi, bl] of blossomSpecs.entries()) {
            const bg = makeGroup(`citrus_blossom_${bi + 1}`);
            bg.position.set(bl.pos[0], bl.pos[1], bl.pos[2]);
            bg.rotation.set(bl.rot[0], bl.rot[1], bl.rot[2]);
            bg.scale.set(bl.sc, bl.sc, bl.sc);
            for (let p = 0; p < 5; p++) {
                const pang = (p / 5) * Math.PI * 2;
                const pm = makeMesh(`blossom_${bi + 1}_petal_${p + 1}`, petalGeo, matPetal);
                pm.position.set(Math.sin(pang) * 0.078 * S, 0, Math.cos(pang) * 0.078 * S);
                pm.rotation.set(0.18, pang, 0);
                bg.add(pm);
            }
            const cm = markNamedPart(makeMesh(`blossom_${bi + 1}_stamen`, coreGeo, matGlow, false));
            cm.position.set(0, 0.022 * S, 0);
            bg.add(cm);
            animGroup.add(bg);
        }
        petalGeo.dispose();
        coreGeo.dispose();

        // 4 Glossy Morning Dew Drops Embedded on Upper Rind
        const dewGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.12 });
        const dewSpots = [
            { az: 0.32, el: 0.56, sc: 1.05 },
            { az: 0.52, el: 0.44, sc: 0.76 },
            { az: -1.15, el: 0.62, sc: 0.92 },
            { az: 2.38, el: 0.52, sc: 0.85 }
        ];
        for (const [di, ds] of dewSpots.entries()) {
            const rx = L.rFruit * Math.cos(ds.el) * 0.985;
            const dy = L.fruitBaseY + L.fruitH * (0.5 + 0.48 * Math.sin(ds.el));
            const dm = makeMesh(`citrus_dew_drop_${di + 1}`, dewGeo, matDew, false);
            dm.position.set(Math.sin(ds.az) * rx, dy, Math.cos(ds.az) * rx);
            dm.scale.set(ds.sc, ds.sc, ds.sc);
            animGroup.add(dm);
        }
        dewGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthTop + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.16 * S, crownY + L.stemH + 0.02 * S, -0.07 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider([plinthBase, plinthMoss], { name: 'col_citrus_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(fruitMesh, { name: 'col_citrus_body', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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