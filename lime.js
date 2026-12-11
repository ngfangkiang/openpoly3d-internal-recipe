// Asset: lime | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'lime',
    name: 'Fresh Stylized Lime',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['lime', 'citrus', 'fruit', 'food', 'fresh', 'culinary', 'kitchen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'persian', options: ['persian', 'key_lime', 'kaffir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasSliceGarnish: { type: 'boolean', group: 'structure', default: true },
        hasWoodCoaster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Sliced Lime Set', values: { variety: 'persian', accentColor: '', plumpness: 1.0, hasSliceGarnish: true, hasWoodCoaster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Whole Key Lime', values: { variety: 'key_lime', accentColor: '', plumpness: 0.88, hasSliceGarnish: false, hasWoodCoaster: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Kaffir Platter', values: { variety: 'kaffir', accentColor: '', plumpness: 1.15, hasSliceGarnish: true, hasWoodCoaster: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Dewy Night Citrus', values: { variety: 'persian', accentColor: '#7DFF4F', plumpness: 1.04, hasSliceGarnish: true, hasWoodCoaster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Lime & Slices', values: { variety: 'key_lime', accentColor: '#C8FF4D', plumpness: 0.96, hasSliceGarnish: true, hasWoodCoaster: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lemon_citrus_set', 'wooden_cutting_board', 'mint_mojito_glass', 'tropical_fruit_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['persian', 'key_lime', 'kaffir'], 'persian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const hasSliceGarnish = options.hasSliceGarnish !== undefined ? Boolean(options.hasSliceGarnish) : true;
    const hasWoodCoaster = options.hasWoodCoaster !== undefined ? Boolean(options.hasWoodCoaster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, plumpness, hasSliceGarnish, hasWoodCoaster, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        persian: { peel: '#4BA628', flesh: '#A8E843', glow: '#7DFF4F', leaf: '#2E7D32', calyx: '#3A6B24', wood: '#9C6B3F' },
        key_lime: { peel: '#8BC932', flesh: '#D8F25E', glow: '#C8FF4D', leaf: '#3B8C44', calyx: '#4F7A28', wood: '#B07D4B' },
        kaffir: { peel: '#2E7D2C', flesh: '#8CE04B', glow: '#5EFF6B', leaf: '#1F5C2A', calyx: '#2B541E', wood: '#744C29' }
    };
    const pal = PALETTES[variety] || PALETTES.persian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plumpness,
        boardH: hasWoodCoaster ? 0.026 * S : 0,
        rBoard: 0.205 * S,
        halfLen: 0.132 * S,
        rLime: 0.092 * S * plumpness,
        rHalf: 0.072 * S * plumpness,
        rWedge: 0.070 * S * plumpness,
        wedgeThick: 0.036 * S,
        pickupY: (hasWoodCoaster ? 0.026 * S : 0) + 0.092 * S * plumpness
    });

    const matPeel = makeMat('mat_lime_peel', 'organic_skin', {
        color: pal.peel, roughness: 0.44, metalness: 0.02,
        aoMode: 'warm', microKind: 'cork', normalScale: variety === 'kaffir' ? 0.55 : 0.30,
        clearcoat: 0.26, clearcoatRoughness: 0.34
    });
    const matPith = makeMat('mat_lime_pith', 'secondary_trim', {
        color: '#F4F7E6', roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matFlesh = makeMat('mat_lime_flesh', 'emissive_core', {
        color: pal.flesh, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.62, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matLeaf = makeMat('mat_lime_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.38, metalness: 0.02, aoMode: 'warm'
    });
    const matCalyx = makeMat('mat_lime_calyx', 'primary_surface', {
        color: pal.calyx, roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    });
    const matStem = makeMat('mat_lime_stem', 'wood_natural', {
        color: '#6E4B2A', roughness: 0.82, metalness: 0.0, microKind: 'bark', aoMode: 'warm'
    });
    const matSeed = makeMat('mat_lime_seed', 'secondary_trim', {
        color: '#FFF4D2', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matDew = makeMat('mat_lime_dew', 'glass_clear', {
        color: '#ECFFF5', roughness: 0.08, metalness: 0.08,
        transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false
    });
    const matWood = makeMat('mat_wood_coaster', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_coaster_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });

    const matCitrusDecal = makeCanvasDecal('mat_citrus_segments_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;

        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F7E2';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        const segCount = 8;
        const gapAngle = 0.095;
        for (let i = 0; i < segCount; i++) {
            const a0 = (i / segCount) * Math.PI * 2 + gapAngle;
            const a1 = ((i + 1) / segCount) * Math.PI * 2 - gapAngle;
            const aMid = (a0 + a1) * 0.5;
            const rInner = rMax * 0.13;
            const rOuter = rMax * 0.90;

            const grad = ctx.createRadialGradient(cx, cy, rInner, cx, cy, rOuter);
            grad.addColorStop(0.0, '#D9FA78');
            grad.addColorStop(0.55, pal.flesh);
            grad.addColorStop(1.0, '#62B82E');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(aMid) * rInner, cy + Math.sin(aMid) * rInner);
            ctx.lineTo(cx + Math.cos(a0) * (rOuter * 0.92), cy + Math.sin(a0) * (rOuter * 0.92));
            ctx.arc(cx, cy, rOuter, a0, a1);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = 'rgba(255, 255, 235, 0.45)';
            ctx.lineWidth = Math.max(2, w * 0.006);
            for (let k = 1; k <= 3; k++) {
                const rr = rInner + (rOuter - rInner) * (k * 0.25);
                ctx.beginPath();
                ctx.arc(cx, cy, rr, a0 + 0.06, a1 - 0.06);
                ctx.stroke();
            }
        }

        ctx.fillStyle = '#F5F9EA';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, transparent: true,
        roughness: 0.14, metalness: 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.persian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lime_peel) matByName.mat_lime_peel.color.set(p.peel);
        if (matByName.mat_lime_leaf) matByName.mat_lime_leaf.color.set(p.leaf);
        if (matByName.mat_lime_calyx) matByName.mat_lime_calyx.color.set(p.calyx);
        if (matByName.mat_wood_coaster) matByName.mat_wood_coaster.color.set(p.wood);
        if (matByName.mat_lime_flesh) {
            matByName.mat_lime_flesh.color.set(p.flesh);
            setDayEmissive(matByName.mat_lime_flesh, g, 0.0);
            setNightEmissive(matByName.mat_lime_flesh, g, 0.55);
        }
        if (matByName.mat_citrus_segments_decal) {
            setDayEmissive(matByName.mat_citrus_segments_decal, g, 0.0);
            setNightEmissive(matByName.mat_citrus_segments_decal, g, 0.42);
        }
    });

    if (hasWoodCoaster) {
        const boardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBoard * 0.92, 0],
            [L.rBoard, L.boardH * 0.35],
            [L.rBoard, L.boardH * 0.82],
            [L.rBoard * 0.95, L.boardH],
            [L.rBoard * 0.84, L.boardH],
            [L.rBoard * 0.81, L.boardH * 0.82],
            [L.rBoard * 0.77, L.boardH * 0.82],
            [L.rBoard * 0.74, L.boardH],
            [0, L.boardH]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('coaster_wood_board', boardGeo, matWood)));
        boardGeo.dispose();

        const handlePts = [
            [-0.032 * S, -0.020 * S],
            [0.032 * S, -0.020 * S],
            [0.024 * S, 0.072 * S],
            [-0.024 * S, 0.072 * S]
        ];
        const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, L.boardH * 0.78, 0.005 * S, {
            axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 4, bevelSegments: 2
        }));
        const handleMesh = makeMesh('coaster_paddle_handle', handleGeo, matWood);
        handleMesh.position.set(0, L.boardH * 0.48, -L.rBoard + 0.012 * S);
        handleMesh.rotation.y = Math.PI;
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 16);
        const ringMesh = makeMesh('coaster_brass_ring', ringGeo, matBrass);
        ringMesh.position.set(0, L.boardH * 0.50, -L.rBoard - 0.056 * S);
        ringMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const rivetGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, L.boardH * 0.86, 8);
        for (const sx of [-1, 1]) {
            const rivet = makeMesh(`coaster_brass_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rivet.position.set(sx * 0.016 * S, L.boardH * 0.50, -L.rBoard - 0.012 * S);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
    }

    const wholeLimeGroup = makeGroup('lime_whole_assembly');
    const wholeX = hasSliceGarnish ? -0.042 * S : 0;
    const wholeZ = hasSliceGarnish ? -0.034 * S : 0;
    wholeLimeGroup.position.set(wholeX, L.boardH + L.rLime * 0.94, wholeZ);
    wholeLimeGroup.rotation.set(0.04 + (rand() - 0.5) * 0.06, hasSliceGarnish ? 0.34 : 0.18, -Math.PI * 0.5 + 0.09);
    animGroup.add(wholeLimeGroup);

    const limeBodyPairs = [
        [0, -L.halfLen * 1.04],
        [L.rLime * 0.17, -L.halfLen * 0.99],
        [L.rLime * 0.30, -L.halfLen * 0.88],
        [L.rLime * 0.62, -L.halfLen * 0.72],
        [L.rLime * 0.88, -L.halfLen * 0.44],
        [L.rLime * 1.00, 0],
        [L.rLime * 0.90, L.halfLen * 0.44],
        [L.rLime * 0.66, L.halfLen * 0.72],
        [L.rLime * 0.34, L.halfLen * 0.90],
        [L.rLime * 0.19, L.halfLen * 0.98],
        [0, L.halfLen * 1.00]
    ];
    const limeBodyGeo = makeLatheProfile(limeBodyPairs, 22);
    wholeLimeGroup.add(markNamedPart(makeMesh('lime_whole_body', limeBodyGeo, matPeel)));
    limeBodyGeo.dispose();

    const blossomGeo = makeLatheProfile([
        [0, -L.halfLen * 1.06],
        [L.rLime * 0.14, -L.halfLen * 1.04],
        [L.rLime * 0.18, -L.halfLen * 0.98],
        [0, -L.halfLen * 0.96]
    ], 12);
    wholeLimeGroup.add(makeMesh('lime_blossom_tip', blossomGeo, matCalyx));
    blossomGeo.dispose();

    const calyxBaseGeo = makeLatheProfile([
        [0, L.halfLen * 0.94],
        [L.rLime * 0.24, L.halfLen * 0.95],
        [L.rLime * 0.20, L.halfLen * 1.02],
        [0, L.halfLen * 1.03]
    ], 12);
    wholeLimeGroup.add(markNamedPart(makeMesh('lime_calyx_cup', calyxBaseGeo, matCalyx)));
    calyxBaseGeo.dispose();

    const sepalPts = [
        [0, -0.004 * S],
        [0.008 * S, 0.004 * S],
        [0.005 * S, 0.018 * S],
        [0, 0.024 * S],
        [-0.005 * S, 0.018 * S],
        [-0.008 * S, 0.004 * S]
    ];
    const sepalGeo = makeBeveledExtrude(sepalPts, 0.004 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 });
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.15;
        const sepal = makeMesh(`lime_calyx_sepal_${i + 1}`, sepalGeo, matCalyx);
        sepal.position.set(Math.cos(ang) * L.rLime * 0.17, L.halfLen * 0.985, Math.sin(ang) * L.rLime * 0.17);
        sepal.rotation.set(0.28, -ang + Math.PI * 0.5, 0.06 * (i % 2 === 0 ? 1 : -1));
        wholeLimeGroup.add(sepal);
    }
    sepalGeo.dispose();

    const stemPts = [
        [0, L.halfLen * 0.96, 0],
        [0.003 * S, L.halfLen * 1.08, -0.002 * S],
        [0.010 * S, L.halfLen * 1.19, -0.006 * S],
        [0.018 * S, L.halfLen * 1.27, -0.009 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.011 * S, 0.008 * S, 0.0065 * S, 0.0055 * S], 10, 8, { capEnds: true });
    wholeLimeGroup.add(markNamedPart(makeMesh('lime_stem_stalk', stemGeo, matStem)));
    stemGeo.dispose();

    const stemCapGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0052 * S, 0.003 * S, 8);
    const stemCap = makeMesh('lime_stem_cut_cap', stemCapGeo, matPith);
    stemCap.position.set(0.018 * S, L.halfLen * 1.272, -0.009 * S);
    stemCap.rotation.set(-0.22, 0, -0.45);
    wholeLimeGroup.add(stemCap);
    stemCapGeo.dispose();

    const addCitrusLeaf = (prefix, leafW, leafH, mountPos, mountRot) => {
        const leafGrp = makeGroup(`${prefix}_grp`);
        leafGrp.position.set(mountPos[0], mountPos[1], mountPos[2]);
        leafGrp.rotation.set(mountRot[0], mountRot[1], mountRot[2]);
        wholeLimeGroup.add(leafGrp);

        const bladeGeo = makeCurvedPatch(leafW, leafH, 0.0055 * S, 0.24, 0.18, { segX: 8, segY: 10, oval: 0.95 });
        const blade = makeMesh(prefix, bladeGeo, matLeaf);
        blade.position.set(0, leafH * 0.46, 0);
        leafGrp.add(markNamedPart(blade));
        bladeGeo.dispose();

        const ribPts = [
            [0, -0.004 * S, 0.001 * S],
            [0, leafH * 0.32, 0.004 * S],
            [0, leafH * 0.68, 0.002 * S],
            [0, leafH * 0.90, -0.002 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.0036 * S, 0.0026 * S, 0.0018 * S, 0.0010 * S], 8, 6, { capEnds: true });
        leafGrp.add(makeMesh(`${prefix}_midrib`, ribGeo, matCalyx));
        ribGeo.dispose();
    };

    addCitrusLeaf(
        'lime_leaf_main',
        0.058 * S, 0.118 * S,
        [0.005 * S, L.halfLen * 1.07, -0.002 * S],
        [-0.45, 0.32, -1.18]
    );
    addCitrusLeaf(
        'lime_leaf_sub',
        0.042 * S, 0.084 * S,
        [0.007 * S, L.halfLen * 1.12, -0.004 * S],
        [0.52, -0.46, -0.72]
    );

    const dewGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    const dewSpecs = [
        [0.14, 0.35, 1.0],
        [-0.22, -0.15, 0.82],
        [0.36, -0.45, 0.72],
        [-0.08, 0.72, 0.90]
    ];
    dewSpecs.forEach(([yFrac, az, sc], idx) => {
        const yPos = yFrac * L.halfLen;
        const rLocal = L.rLime * Math.cos(yFrac * 1.15);
        const dew = makeMesh(`lime_dew_drop_${idx + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(az) * (rLocal - 0.0015 * S), yPos, Math.sin(az) * (rLocal - 0.0015 * S));
        dew.scale.set(sc * 0.82, sc * 1.08, sc * 0.82);
        wholeLimeGroup.add(dew);
    });
    dewGeo.dispose();

    const makeSeedGeo = () => makeLatheProfile([
        [0, -0.008 * S],
        [0.0042 * S, -0.004 * S],
        [0.0050 * S, 0.001 * S],
        [0.0024 * S, 0.007 * S],
        [0, 0.010 * S]
    ], 8);

    if (hasSliceGarnish) {
        const halfGroup = makeGroup('lime_cut_half_assembly');
        halfGroup.position.set(0.082 * S, L.boardH + L.rHalf * 0.88, 0.068 * S);
        halfGroup.rotation.set(0.30, -0.38, -0.12);
        animGroup.add(halfGroup);

        const halfRindGeo = makeLatheProfile([
            [0, -L.rHalf * 0.94],
            [L.rHalf * 0.42, -L.rHalf * 0.86],
            [L.rHalf * 0.78, -L.rHalf * 0.62],
            [L.rHalf * 0.96, -L.rHalf * 0.28],
            [L.rHalf, 0],
            [0, 0]
        ], 20);
        halfGroup.add(markNamedPart(makeMesh('lime_half_rind', halfRindGeo, matPeel)));
        halfRindGeo.dispose();

        const halfPithGeo = makeLatheProfile([
            [0, -0.002 * S],
            [L.rHalf * 0.92, -0.002 * S],
            [L.rHalf * 0.92, 0.005 * S],
            [0, 0.005 * S]
        ], 20);
        halfGroup.add(makeMesh('lime_half_pith', halfPithGeo, matPith));
        halfPithGeo.dispose();

        const halfFleshGeo = makeLatheProfile([
            [0, 0.004 * S],
            [L.rHalf * 0.82, 0.004 * S],
            [L.rHalf * 0.82, 0.010 * S],
            [0, 0.010 * S]
        ], 20);
        const halfFleshMesh = markNamedPart(makeMesh('lime_half_flesh', halfFleshGeo, matFlesh));
        halfGroup.add(halfFleshMesh);
        halfFleshGeo.dispose();

        mountSurfaceDecal('lime_half_segments_decal', halfFleshMesh, matCitrusDecal, [L.rHalf * 1.54, L.rHalf * 1.54], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
        });

        const seedGeo = makeSeedGeo();
        const halfSeedCoords = [
            [0.016 * S, 0.013 * S, 0.008 * S, 0.6],
            [-0.014 * S, 0.013 * S, 0.013 * S, -1.1],
            [0.003 * S, 0.013 * S, -0.018 * S, 2.3]
        ];
        halfSeedCoords.forEach(([sx, sy, sz, ry], idx) => {
            const seed = makeMesh(`lime_half_seed_${idx + 1}`, seedGeo, matSeed);
            seed.position.set(sx, sy, sz);
            seed.rotation.set(Math.PI * 0.48, ry, 0);
            halfGroup.add(seed);
        });

        const wedgeGroup = makeGroup('lime_wedge_assembly');
        wedgeGroup.position.set(-0.088 * S, L.boardH + 0.002 * S, 0.082 * S);
        wedgeGroup.rotation.set(0.06, 0.68 + (rand() - 0.5) * 0.08, -0.08);
        animGroup.add(wedgeGroup);

        const buildArcPts = (rOuter, rInner, segs) => {
            const pts = [];
            const span = Math.PI * 0.86;
            const start = -span * 0.5;
            for (let i = 0; i <= segs; i++) {
                const a = start + (i / segs) * span;
                pts.push([Math.sin(a) * rOuter, (1 - Math.cos(a)) * rOuter]);
            }
            for (let i = segs; i >= 0; i--) {
                const a = start + (i / segs) * span;
                pts.push([Math.sin(a) * rInner, (1 - Math.cos(a)) * rInner + (rOuter - rInner)]);
            }
            return pts;
        };

        const wedgeRindPts = buildArcPts(L.rWedge, L.rWedge * 0.84, 10);
        const wedgeRindGeo = makeBeveledExtrude(wedgeRindPts, L.wedgeThick, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        wedgeGroup.add(markNamedPart(makeMesh('lime_wedge_rind', wedgeRindGeo, matPeel)));
        wedgeRindGeo.dispose();

        const wedgePithPts = buildArcPts(L.rWedge * 0.86, L.rWedge * 0.72, 10);
        const wedgePithGeo = makeBeveledExtrude(wedgePithPts, L.wedgeThick * 0.90, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const wedgePith = makeMesh('lime_wedge_pith', wedgePithGeo, matPith);
        wedgePith.position.set(0, 0.003 * S, 0);
        wedgeGroup.add(wedgePith);
        wedgePithGeo.dispose();

        const wedgeFleshPts = [];
        const fSpan = Math.PI * 0.80;
        const fStart = -fSpan * 0.5;
        for (let i = 0; i <= 10; i++) {
            const a = fStart + (i / 10) * fSpan;
            wedgeFleshPts.push([Math.sin(a) * L.rWedge * 0.74, (1 - Math.cos(a)) * L.rWedge * 0.74 + L.rWedge * 0.24]);
        }
        wedgeFleshPts.push([0, L.rWedge * 0.84]);
        const wedgeFleshGeo = makeBeveledExtrude(wedgeFleshPts, L.wedgeThick * 0.78, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const wedgeFlesh = markNamedPart(makeMesh('lime_wedge_flesh', wedgeFleshGeo, matFlesh));
        wedgeFlesh.position.set(0, 0.002 * S, 0);
        wedgeGroup.add(wedgeFlesh);
        wedgeFleshGeo.dispose();

        const wedgeSeed = makeMesh('lime_wedge_seed_1', seedGeo, matSeed);
        wedgeSeed.position.set(0.008 * S, L.rWedge * 0.64, L.wedgeThick * 0.42);
        wedgeSeed.rotation.set(0.25, 0.12, -0.45);
        wedgeGroup.add(wedgeSeed);

        seedGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.pickupY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lime_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}