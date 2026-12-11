// Asset: ripe_mango | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ripe_mango',
    name: 'Ripe Tropical Mango',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['mango', 'fruit', 'tropical', 'food', 'culinary', 'pickup', 'vinyl_chibi'],
    region: ['southeast_asia', 'tropical'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'golden_ripe', options: ['golden_ripe', 'sunset_blush', 'young_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasSlicedHalf: { type: 'boolean', group: 'structure', default: true },
        hasPlatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Ripe Platter', values: { ripeness: 'golden_ripe', accentColor: '', bodyHeight: 1.0, hasSlicedHalf: true, hasPlatter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Green Mango', values: { ripeness: 'young_green', accentColor: '', bodyHeight: 0.85, hasSlicedHalf: false, hasPlatter: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Sunset Feast', values: { ripeness: 'sunset_blush', accentColor: '', bodyHeight: 1.18, hasSlicedHalf: true, hasPlatter: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Sun-Nectar Glow', values: { ripeness: 'golden_ripe', accentColor: '#FFB300', bodyHeight: 1.05, hasSlicedHalf: true, hasPlatter: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Tabletop Sliced Duo', values: { ripeness: 'sunset_blush', accentColor: '#FF5252', bodyHeight: 1.0, hasSlicedHalf: true, hasPlatter: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_coconut_drink', 'bamboo_sticky_rice', 'fresh_dragonfruit_bowl', 'woven_fruit_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRoundedBox, makeCurvedPatch, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['golden_ripe', 'sunset_blush', 'young_green'], 'golden_ripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.82, 1.22, 1.0);
    const hasSlicedHalf = options.hasSlicedHalf !== undefined ? Boolean(options.hasSlicedHalf) : true;
    const hasPlatter = options.hasPlatter !== undefined ? Boolean(options.hasPlatter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, bodyHeight, hasSlicedHalf, hasPlatter, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_ripe: { skin: '#F5A623', flesh: '#FFC93C', leaf: '#3B8C5A', nectar: '#FFB300', stickerBg: '#C93B4B', label: 'GOLD' },
        sunset_blush: { skin: '#E85D4A', flesh: '#FFB830', leaf: '#2E6F40', nectar: '#FF6B4A', stickerBg: '#2F6FD6', label: 'SUNSET' },
        young_green: { skin: '#68B356', flesh: '#E8E391', leaf: '#2B7042', nectar: '#A8E063', stickerBg: '#D4A24C', label: 'FRESH' }
    };
    const pal = PALETTES[ripeness] || PALETTES.golden_ripe;
    const nectarHex = resolveHex(accentColor, pal.nectar);
    const stickerHex = resolveHex(accentColor, pal.stickerBg);

    const L = strictLayout({
        S,
        bodyHeight,
        hasSlicedHalf,
        hasPlatter,
        mangoH: 0.245 * S * bodyHeight,
        rMangoX: 0.086 * S,
        rMangoZ: 0.072 * S,
        platterRx: 0.215 * S,
        platterRz: 0.165 * S,
        platterH: 0.042 * S,
        platterFloorY: 0.018 * S,
        supportY: hasPlatter ? 0.025 * S : 0
    });

    const matSkin = makeMat('mat_mango_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.36, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08, weathering: roleProfile.weatheringPreset
    });
    const matFlesh = makeMat('mat_mango_flesh', 'organic_skin', {
        color: pal.flesh, roughness: 0.16, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.08
    });
    const matLeaf = makeMat('mat_mango_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.56, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.74, aoTop: 1.06
    });
    const matBark = makeMat('mat_mango_stem', 'wood_natural', {
        color: '#5E3D22', roughness: 0.84, metalness: 0.0, microKind: 'bark'
    });
    const matPith = makeMat('mat_mango_pith', 'wood_natural', {
        color: '#C7A274', roughness: 0.78, metalness: 0.0
    });
    const matWood = makeMat('mat_platter_wood', 'wood_natural', {
        color: '#8D5B34', roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_platter_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLimeRind = makeMat('mat_lime_rind', 'organic_skin', {
        color: '#4E9A47', roughness: 0.48, metalness: 0.02
    });
    const matLimeFlesh = makeMat('mat_lime_flesh', 'organic_skin', {
        color: '#C9EB6E', roughness: 0.18, metalness: 0.03
    });
    const matNectar = makeMat('mat_mango_nectar', 'emissive_core', {
        color: nectarHex, roughness: 0.08, metalness: 0.10,
        emissive: nectarHex, emissiveIntensity: nightMode ? 1.30 : 0.0,
        dayEmissive: nectarHex, dayEmissiveIntensity: 0.0,
        nightEmissive: nectarHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matSticker = makeCanvasDecal('mat_mango_sticker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = stickerHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, cx, cy - h * 0.08, w * 0.66);
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.fillText('MANGO', cx, cy + h * 0.14, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.golden_ripe;
        const g = rHex(applied.accentColor, p.nectar);
        if (matByName.mat_mango_skin) matByName.mat_mango_skin.color.set(p.skin);
        if (matByName.mat_mango_flesh) matByName.mat_mango_flesh.color.set(p.flesh);
        if (matByName.mat_mango_leaf) matByName.mat_mango_leaf.color.set(p.leaf);
        if (matByName.mat_mango_nectar) {
            matByName.mat_mango_nectar.color.set(g);
            setDayEmissive(matByName.mat_mango_nectar, g, 0.0);
            setNightEmissive(matByName.mat_mango_nectar, g, 1.30);
        }
    });

    if (L.hasPlatter) {
        const platterGroup = makeGroup('mango_platter_group');
        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.platterRz * 0.78, 0],
            [L.platterRz * 0.94, L.platterH * 0.45],
            [L.platterRz, L.platterH],
            [L.platterRz * 0.88, L.platterH],
            [L.platterRz * 0.80, L.platterFloorY],
            [0, L.platterFloorY]
        ], 24, [L.platterRx / L.platterRz, 1.0, 1.0]));
        platterGroup.add(markNamedPart(makeMesh('platter_wood_base', dishGeo, matWood)));
        dishGeo.dispose();

        const leafMatGeo = makeCurvedPatch(L.platterRx * 1.44, L.platterRz * 1.36, 0.008 * S, 0.55, 0.45, { segX: 10, segY: 8, oval: 0.92 });
        const leafMatMesh = makeMesh('platter_banana_leaf_liner', leafMatGeo, matLeaf);
        leafMatMesh.rotation.set(-Math.PI * 0.5, 0.14, 0);
        leafMatMesh.position.set(0, L.platterFloorY + 0.006 * S, 0);
        platterGroup.add(leafMatMesh);
        leafMatGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (const [si, sgn] of [[-1, -1], [1, 1]].entries()) {
            const tag = sgn < 0 ? 'r' : 'l';
            const hx = sgn * L.platterRx * 0.96;
            const handlePts = [
                [hx, L.platterH * 0.65, -0.042 * S],
                [hx + sgn * 0.024 * S, L.platterH * 0.86, -0.026 * S],
                [hx + sgn * 0.030 * S, L.platterH * 0.94, 0],
                [hx + sgn * 0.024 * S, L.platterH * 0.86, 0.026 * S],
                [hx, L.platterH * 0.65, 0.042 * S]
            ];
            const hGeo = makeTaperedTube(handlePts, 0.0085 * S, 12, 8, { profile: 'round' });
            platterGroup.add(makeMesh(`platter_brass_handle_${tag}`, hGeo, matBrass));
            hGeo.dispose();

            for (const [ri, rz] of [-0.042 * S, 0.042 * S].entries()) {
                const riv = makeMesh(`platter_handle_rivet_${si * 2 + ri + 1}`, rivetGeo, matBrass);
                riv.position.set(hx - sgn * 0.002 * S, L.platterH * 0.65, rz);
                platterGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        const limeGroup = makeGroup('platter_lime_garnish');
        const limeRindGeo = makeCurvedPatch(0.064 * S, 0.044 * S, 0.009 * S, 4.2, 2.2, { segX: 8, segY: 6, oval: 0.9 });
        const limeRind = makeMesh('platter_lime_rind', limeRindGeo, matLimeRind);
        limeRind.rotation.set(Math.PI * 0.5, 0, 0);
        limeGroup.add(limeRind);
        limeRindGeo.dispose();

        const limeFleshGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.030 * S, 0.007 * S, 2, 2.2);
        const limeFlesh = makeMesh('platter_lime_flesh', limeFleshGeo, matLimeFlesh);
        limeFlesh.position.set(0, 0.011 * S, 0);
        limeGroup.add(limeFlesh);
        limeFleshGeo.dispose();

        limeGroup.position.set(-0.088 * S, L.supportY + 0.004 * S, 0.095 * S);
        limeGroup.rotation.set(0.18, 0.52, -0.14);
        platterGroup.add(limeGroup);
        animGroup.add(platterGroup);
    }

    const mangoGroup = makeGroup('mango_hero_group');
    const mangoPath = [
        [0.022 * S, 0.0, 0.010 * S],
        [0.024 * S, L.mangoH * 0.09, 0.015 * S],
        [0.014 * S, L.mangoH * 0.24, 0.013 * S],
        [0.002 * S, L.mangoH * 0.44, 0.006 * S],
        [-0.006 * S, L.mangoH * 0.64, 0.0],
        [-0.008 * S, L.mangoH * 0.82, -0.004 * S],
        [-0.005 * S, L.mangoH * 0.94, -0.005 * S],
        [-0.004 * S, L.mangoH, -0.005 * S]
    ];
    const mangoStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.004 * S },
        { t: 0.09, profile: 'circle', scaleX: L.rMangoX * 0.44, scaleY: L.rMangoZ * 0.38 },
        { t: 0.24, profile: 'circle', scaleX: L.rMangoX * 0.80, scaleY: L.rMangoZ * 0.74 },
        { t: 0.44, profile: 'circle', scaleX: L.rMangoX * 1.02, scaleY: L.rMangoZ * 0.98 },
        { t: 0.64, profile: 'circle', scaleX: L.rMangoX * 0.98, scaleY: L.rMangoZ * 0.96 },
        { t: 0.82, profile: 'circle', scaleX: L.rMangoX * 0.80, scaleY: L.rMangoZ * 0.78 },
        { t: 0.94, profile: 'circle', scaleX: L.rMangoX * 0.44, scaleY: L.rMangoZ * 0.42 },
        { t: 1.0, profile: 'circle', scaleX: 0.004 * S, scaleY: 0.004 * S }
    ];
    const mangoGeo = makeLoftSurface(mangoPath, mangoStations, {
        tubularSeg: 22, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const mangoMesh = markNamedPart(makeMesh('mango_body_main', mangoGeo, matSkin));
    mangoGroup.add(mangoMesh);
    mangoGeo.dispose();

    const crownPos = [-0.004 * S, L.mangoH - 0.004 * S, -0.005 * S];
    const calyxGeo = makeLatheProfile([
        [0, -0.008 * S], [0.018 * S, -0.004 * S], [0.022 * S, 0.006 * S],
        [0.013 * S, 0.012 * S], [0, 0.010 * S]
    ], 12);
    const calyxMesh = markNamedPart(makeMesh('mango_stem_calyx', calyxGeo, matBark));
    calyxMesh.position.set(crownPos[0], crownPos[1], crownPos[2]);
    mangoGroup.add(calyxMesh);
    calyxGeo.dispose();

    const stemPts = [
        [crownPos[0], crownPos[1] + 0.002 * S, crownPos[2]],
        [crownPos[0] - 0.006 * S, crownPos[1] + 0.024 * S, crownPos[2] - 0.004 * S],
        [crownPos[0] - 0.018 * S, crownPos[1] + 0.044 * S, crownPos[2] - 0.008 * S],
        [crownPos[0] - 0.032 * S, crownPos[1] + 0.056 * S, crownPos[2] - 0.006 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0095 * S, 0.0075 * S, 0.0065 * S, 0.0072 * S], 10, 8, { profile: 'round' });
    mangoGroup.add(markNamedPart(makeMesh('mango_woody_stem', stemGeo, matBark)));
    stemGeo.dispose();

    const pithGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    const pithMesh = makeMesh('mango_stem_pith_cap', pithGeo, matPith);
    pithMesh.position.set(stemPts[3][0], stemPts[3][1], stemPts[3][2]);
    pithMesh.scale.set(0.65, 1.0, 1.0);
    mangoGroup.add(pithMesh);
    pithGeo.dispose();

    const knotGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
    const knotMesh = makeMesh('mango_stem_knot', knotGeo, matBark);
    knotMesh.position.set(stemPts[1][0], stemPts[1][1], stemPts[1][2]);
    knotMesh.scale.set(1.15, 0.85, 1.0);
    mangoGroup.add(knotMesh);
    knotGeo.dispose();

    const leafDefs = [
        { tag: '1', yaw: 0.42, pitch: -0.22, roll: 0.14, len: 0.118 * S, w: 0.040 * S },
        { tag: '2', yaw: -1.85, pitch: -0.28, roll: -0.18, len: 0.102 * S, w: 0.034 * S },
        { tag: '3', yaw: 2.35, pitch: -0.16, roll: 0.10, len: 0.072 * S, w: 0.026 * S }
    ];
    for (const lf of leafDefs) {
        const lfGroup = makeGroup(`mango_leaf_${lf.tag}_group`);
        const lPath = [
            [0, 0, 0],
            [0, lf.len * 0.16, lf.len * 0.30],
            [0, lf.len * 0.18, lf.len * 0.65],
            [0, lf.len * 0.06, lf.len]
        ];
        const lStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.003 * S, scaleY: 0.002 * S },
            { t: 0.25, profile: 'circle', scaleX: lf.w * 0.52, scaleY: 0.0045 * S },
            { t: 0.55, profile: 'circle', scaleX: lf.w * 0.48, scaleY: 0.004 * S },
            { t: 0.82, profile: 'circle', scaleX: lf.w * 0.24, scaleY: 0.003 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.002 * S, scaleY: 0.0015 * S }
        ];
        const bladeGeo = makeLoftSurface(lPath, lStations, {
            tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        lfGroup.add(markNamedPart(makeMesh(`mango_leaf_${lf.tag}_blade`, bladeGeo, matLeaf)));
        bladeGeo.dispose();

        const veinPts = lPath.map(([vx, vy, vz]) => [vx, vy + 0.0025 * S, vz]);
        const veinGeo = makeTaperedTube(veinPts, [0.0032 * S, 0.0024 * S, 0.0016 * S, 0.0008 * S], 8, 6, { profile: 'round' });
        lfGroup.add(makeMesh(`mango_leaf_${lf.tag}_vein`, veinGeo, matPith));
        veinGeo.dispose();

        lfGroup.position.set(stemPts[1][0], stemPts[1][1] - 0.006 * S, stemPts[1][2]);
        lfGroup.rotation.set(lf.pitch + (rand() - 0.5) * 0.06, lf.yaw + (rand() - 0.5) * 0.08, lf.roll);
        mangoGroup.add(lfGroup);
    }

    const dewGeo = new THREE.SphereGeometry(0.0072 * S, 10, 8);
    for (const [di, dx, dy, dz, ds] of [
        [1, 0.044, 0.76, 0.046, 1.05],
        [2, -0.056, 0.68, 0.042, 0.82],
        [3, 0.022, 0.84, -0.044, 0.90],
        [4, -0.028, 0.56, -0.064, 0.78]
    ]) {
        const dew = makeMesh(`mango_dew_drop_${di}`, dewGeo, matNectar);
        dew.position.set(dx * S, L.mangoH * dy, dz * S);
        dew.scale.set(ds, ds * 0.72, ds);
        mangoGroup.add(dew);
    }
    dewGeo.dispose();

    mountSurfaceDecal('mango_produce_sticker', mangoMesh, matSticker, [0.048 * S, 0.048 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [0.012 * S, 0.022 * S], conformToSurface: 'auto', parent: mangoGroup
    });

    mangoGroup.position.set(L.hasSlicedHalf ? -0.066 * S : 0, L.supportY, L.hasSlicedHalf ? -0.018 * S : 0);
    mangoGroup.rotation.set(0.12, 0.24, -0.18);
    mangoGroup.updateMatrixWorld(true);
    const mangoBox = new THREE.Box3().setFromObject(mangoGroup);
    mangoGroup.position.y += (L.supportY - mangoBox.min.y - (L.hasPlatter ? 0.006 * S : 0));
    animGroup.add(mangoGroup);

    if (L.hasSlicedHalf) {
        const sliceGroup = makeGroup('mango_sliced_cheek_group');
        const rindGeo = makeCurvedPatch(0.118 * S, 0.146 * S, 0.013 * S, 2.8, 2.2, { segX: 10, segY: 10, oval: 0.96 });
        const rindMesh = markNamedPart(makeMesh('mango_slice_rind', rindGeo, matSkin));
        rindMesh.rotation.set(-Math.PI * 0.5, 0, 0);
        sliceGroup.add(rindMesh);
        rindGeo.dispose();

        const bedGeo = makeCurvedPatch(0.104 * S, 0.130 * S, 0.012 * S, 2.6, 2.0, { segX: 10, segY: 10, oval: 0.94 });
        const bedMesh = makeMesh('mango_slice_flesh_bed', bedGeo, matFlesh);
        bedMesh.rotation.set(-Math.PI * 0.5, 0, 0);
        bedMesh.position.set(0, 0.011 * S, 0);
        sliceGroup.add(bedMesh);
        bedGeo.dispose();

        const cubeGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.3);
        const cubeCoords = [
            [-0.021, -0.034, -0.16, 0.14],
            [0.021, -0.034, -0.16, -0.14],
            [-0.022, 0.0, 0.0, 0.16],
            [0.022, 0.0, 0.0, -0.16],
            [-0.021, 0.034, 0.16, 0.14],
            [0.021, 0.034, 0.16, -0.14]
        ];
        for (const [ci, [cx, cz, rx, rz]] of cubeCoords.entries()) {
            const cube = makeMesh(`mango_flesh_cube_${ci + 1}`, cubeGeo, matFlesh);
            const archDrop = (cx * cx * 2.4 + cz * cz * 1.8) * S;
            cube.position.set(cx * S, 0.022 * S - archDrop, cz * S);
            cube.rotation.set(rx + (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06, rz + (rand() - 0.5) * 0.05);
            sliceGroup.add(cube);
        }
        cubeGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        const bead = makeMesh('mango_nectar_bead', beadGeo, matNectar);
        bead.position.set(0.016 * S, 0.032 * S, 0.018 * S);
        bead.scale.set(1.1, 0.72, 1.1);
        sliceGroup.add(bead);
        beadGeo.dispose();

        sliceGroup.position.set(0.088 * S, L.supportY, 0.036 * S);
        sliceGroup.rotation.set(0.24, -0.42, -0.10);
        sliceGroup.updateMatrixWorld(true);
        const sliceBox = new THREE.Box3().setFromObject(sliceGroup);
        sliceGroup.position.y += (L.supportY - sliceBox.min.y - (L.hasPlatter ? 0.005 * S : 0));
        animGroup.add(sliceGroup);
    }

    addSocket('pickup_center', animGroup, [0, L.mangoH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mango_pickup', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}