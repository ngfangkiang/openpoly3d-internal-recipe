// Asset: flint_and_steel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Grounded survival fire-starter pickup: forged C-striker, knapped flint nodule, braided lanyard, spark core & optional tinder kit.

export const meta = {
    id: 'flint_and_steel',
    name: 'Flint and Steel',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'fire_starter_tool'],
    sceneTags: ['flint', 'steel', 'firestarter', 'survival', 'camping', 'loot', 'pickup', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        steelFinish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'bright_steel', 'gilded_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strikerArch: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasTinderKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Fire Kit', values: { steelFinish: 'forged_iron', accentColor: '', strikerArch: 1.0, hasTinderKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Striker', values: { steelFinish: 'bright_steel', accentColor: '', strikerArch: 0.85, hasTinderKit: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Master Gilded Kit', values: { steelFinish: 'gilded_brass', accentColor: '', strikerArch: 1.20, hasTinderKit: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Igniting Sparks', values: { steelFinish: 'forged_iron', accentColor: '#FF9E2C', strikerArch: 1.05, hasTinderKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arcane Cold Steel', values: { steelFinish: 'bright_steel', accentColor: '#00E5FF', strikerArch: 1.15, hasTinderKit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['camp_firepit_stones', 'leather_survival_pouch', 'iron_camping_lantern', 'wooden_torch_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const steelFinish = pick(options.steelFinish, ['forged_iron', 'bright_steel', 'gilded_brass'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strikerArch = clamp(options.strikerArch, 0.82, 1.22, 1.0);
    const hasTinderKit = options.hasTinderKit !== undefined ? Boolean(options.hasTinderKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ steelFinish, accentColor, strikerArch, hasTinderKit, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        forged_iron: { steel: '#464E59', edge: '#C4D0DC', brass: '#D4A24C', leather: '#6B4226', spark: '#FF9E2C' },
        bright_steel: { steel: '#9BA8B8', edge: '#E4EDF5', brass: '#C79B4B', leather: '#5A3A22', spark: '#FFB347' },
        gilded_brass: { steel: '#C9963E', edge: '#F2D078', brass: '#E2B456', leather: '#7A3E2A', spark: '#FF6B2B' }
    };
    const pal = PALETTES[steelFinish] || PALETTES.forged_iron;
    const sparkHex = resolveHex(accentColor, pal.spark);

    const L = strictLayout({
        S,
        strikerH: 0.255 * S * strikerArch,
        strikerW: 0.148 * S,
        strikerD: 0.032 * S,
        strikerX: 0.092 * S,
        strikerZ: 0.036 * S,
        flintX: -0.076 * S,
        flintZ: 0.024 * S,
        rFlint: 0.092 * S,
        flintH: 0.175 * S,
        sparkX: 0.012 * S,
        sparkY: 0.118 * S * (0.85 + 0.15 * strikerArch),
        sparkZ: 0.054 * S,
        tinderZ: -0.102 * S,
        padW: 0.245 * S,
        padH: 0.040 * S,
        padD: 0.118 * S,
        rMedallion: 0.028 * S,
        rRing: 0.020 * S,
        rSpark: 0.017 * S,
        centerY: 0.125 * S
    });

    const matSteel = makeMat('mat_striker_body', 'primary_surface', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matSteelEdge = makeMat('mat_striker_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matFlintCore = makeMat('mat_flint_core', 'stone_mineral', {
        color: '#3B4048', roughness: 0.72, metalness: 0.04, microKind: 'stone'
    });
    const matFlintEdge = makeMat('mat_flint_flake', 'secondary_trim', {
        color: '#252930', roughness: 0.36, metalness: 0.08
    });
    const matFlintCortex = makeMat('mat_flint_cortex', 'stone_mineral', {
        color: '#D6CCBC', roughness: 0.90, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
    });
    const matWood = makeMat('mat_tinder_bark', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matSpark = makeMat('mat_spark_ember', 'emissive_core', {
        color: sparkHex, roughness: 0.14, metalness: 0.05,
        emissive: sparkHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: sparkHex, dayEmissiveIntensity: 0.42,
        nightEmissive: sparkHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMedallionDecal = makeCanvasDecal('mat_guild_medallion_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3A281A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.46, w * 0.62, h * 0.72);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.82, w * 0.38, h * 0.72);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.46, w * 0.5, h * 0.18);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.36);
        ctx2d.quadraticCurveTo(w * 0.60, h * 0.54, w * 0.55, h * 0.68);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.74, w * 0.45, h * 0.68);
        ctx2d.quadraticCurveTo(w * 0.40, h * 0.54, w * 0.5, h * 0.36);
        ctx2d.fill();
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SPARK', w * 0.5, h * 0.88, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.steelFinish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.spark);
        if (matByName.mat_striker_body) matByName.mat_striker_body.color.set(p.steel);
        if (matByName.mat_striker_edge) matByName.mat_striker_edge.color.set(p.edge);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_spark_ember) {
            matByName.mat_spark_ember.color.set(g);
            setDayEmissive(matByName.mat_spark_ember, g, 0.42);
            setNightEmissive(matByName.mat_spark_ember, g, 1.55);
        }
    });

    // ---- 1. Forged Steel Striker Assembly ----
    const strikerGroup = makeGroup('steel_striker_assembly');
    strikerGroup.position.set(L.strikerX, 0, L.strikerZ);
    strikerGroup.rotation.y = -0.26;
    animGroup.add(strikerGroup);

    const w = L.strikerW;
    const h = L.strikerH;
    const outerLoop = [
        [-0.48 * w, 0.06 * h], [-0.16 * w, 0.015 * h], [0.28 * w, 0.05 * h],
        [0.48 * w, 0.24 * h], [0.52 * w, 0.50 * h], [0.48 * w, 0.76 * h],
        [0.28 * w, 0.95 * h], [-0.16 * w, 0.985 * h], [-0.48 * w, 0.94 * h],
        [-0.53 * w, 0.50 * h]
    ];
    const fingerHole = [
        [-0.20 * w, 0.22 * h], [-0.20 * w, 0.78 * h], [0.16 * w, 0.76 * h],
        [0.24 * w, 0.50 * h], [0.16 * w, 0.24 * h]
    ];
    const strikerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerLoop, L.strikerD, 0.005 * S, {
        cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 2, holes: [fingerHole]
    }));
    const strikerBody = markNamedPart(makeMesh('steel_striker_body', strikerGeo, matSteel));
    strikerGroup.add(strikerBody);
    strikerGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, h * 0.78, L.strikerD * 0.72, 0.004 * S, 2, 2.4));
    const strikerEdge = markNamedPart(makeMesh('steel_striker_honed_edge', edgeGeo, matSteelEdge));
    strikerEdge.position.set(-0.50 * w, 0.50 * h, 0);
    strikerGroup.add(strikerEdge);
    edgeGeo.dispose();

    for (const [tag, yDir] of [['top', 1], ['bot', -1]]) {
        const yBase = yDir > 0 ? 0.91 * h : 0.09 * h;
        const hornPts = [
            [-0.42 * w, yBase, 0],
            [-0.56 * w, yBase + yDir * 0.022 * S, 0],
            [-0.64 * w, yBase - yDir * 0.012 * S, 0],
            [-0.57 * w, yBase - yDir * 0.032 * S, 0]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.013 * S, 0.011 * S, 0.009 * S, 0.007 * S], 12, 8));
        strikerGroup.add(makeMesh(`striker_scroll_horn_${tag}`, hornGeo, matSteel));
        hornGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        const bead = makeMesh(`striker_horn_bead_${tag}`, beadGeo, matBrass);
        bead.position.set(-0.57 * w, yBase - yDir * 0.032 * S, 0);
        strikerGroup.add(bead);
        beadGeo.dispose();
    }

    const gripWrapGeo = makeRoundedBox(0.052 * S, h * 0.44, L.strikerD + 0.014 * S, 0.012 * S, 2, 2.35);
    const gripWrap = markNamedPart(makeMesh('striker_leather_grip', gripWrapGeo, matLeather));
    gripWrap.position.set(0.38 * w, 0.50 * h, 0);
    strikerGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.016 * S, L.strikerD + 0.018 * S, 0.005 * S, 2, 2.4));
    for (const [ci, cy] of [[1, 0.28 * h], [2, 0.72 * h]]) {
        const collar = makeMesh(`striker_grip_collar_${ci}`, collarGeo, matBrass);
        collar.position.set(0.38 * w, cy, 0);
        strikerGroup.add(collar);
    }
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [ri, ry, rz] of [
        [1, 0.40 * h, 1], [2, 0.60 * h, 1],
        [3, 0.40 * h, -1], [4, 0.60 * h, -1]
    ]) {
        const riv = makeMesh(`striker_grip_rivet_${ri}`, rivetGeo, matBrass);
        riv.position.set(0.38 * w, ry, rz * (L.strikerD * 0.5 + 0.007 * S));
        strikerGroup.add(riv);
    }
    rivetGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 16));
    const lanyardRing = markNamedPart(makeMesh('striker_lanyard_ring', ringGeo, matBrass));
    lanyardRing.position.set(0.34 * w, 0.90 * h, 0);
    lanyardRing.rotation.y = Math.PI * 0.35;
    strikerGroup.add(lanyardRing);
    ringGeo.dispose();

    // ---- 2. Knapped Flint Stone Assembly ----
    const flintGroup = makeGroup('knapped_flint_assembly');
    flintGroup.position.set(L.flintX, 0, L.flintZ);
    flintGroup.rotation.y = 0.24;
    animGroup.add(flintGroup);

    const flintCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rFlint, {
        wSeg: 9, hSeg: 7, amp: 0.20, freq: 2.3, scaleX: 1.02, scaleY: 0.96, scaleZ: 0.78, seed: 41
    })));
    flintCoreGeo.computeBoundingBox();
    const flintShiftY = -flintCoreGeo.boundingBox.min.y;
    const flintCore = markNamedPart(makeMesh('flint_stone_core', flintCoreGeo, matFlintCore));
    flintCore.position.set(0, flintShiftY, 0);
    flintGroup.add(flintCore);
    flintCoreGeo.dispose();

    const cortexGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rFlint * 0.80, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.0, scaleX: 0.88, scaleY: 0.94, scaleZ: 0.66, seed: 73
    })));
    const flintCortex = markNamedPart(makeMesh('flint_chalk_cortex', cortexGeo, matFlintCortex));
    flintCortex.position.set(-0.024 * S, flintShiftY + 0.012 * S, -0.022 * S);
    flintGroup.add(flintCortex);
    cortexGeo.dispose();

    const flakePts = [
        [-0.024 * S, -0.036 * S], [0.026 * S, -0.022 * S],
        [0.032 * S, 0.024 * S], [-0.016 * S, 0.038 * S]
    ];
    const flakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flakePts, 0.018 * S, 0.004 * S, {
        cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2
    }));
    for (const [fi, fx, fy, fz, ry, rz] of [
        [1, 0.056 * S, flintShiftY + 0.020 * S, 0.022 * S, 0.55, -0.18],
        [2, 0.052 * S, flintShiftY - 0.026 * S, 0.016 * S, 0.42, 0.24],
        [3, 0.034 * S, flintShiftY + 0.044 * S, -0.014 * S, -0.35, -0.40]
    ]) {
        const flake = makeMesh(`flint_conchoidal_flake_${fi}`, flakeGeo, matFlintEdge);
        flake.position.set(fx, fy, fz);
        flake.rotation.set(0, ry, rz);
        flintGroup.add(flake);
    }
    flakeGeo.dispose();

    const strapPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        strapPts.push([
            Math.cos(a) * L.rFlint * 0.94,
            flintShiftY - 0.016 * S + Math.sin(a * 2) * 0.005 * S,
            Math.sin(a) * L.rFlint * 0.74
        ]);
    }
    const flintStrapGeo = makeTaperedTube(strapPts, 0.011 * S, 20, 6, { profile: 'strap', closed: true });
    flintGroup.add(markNamedPart(makeMesh('flint_leather_binding', flintStrapGeo, matLeather)));
    flintStrapGeo.dispose();

    const fBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    const fBuckle = makeMesh('flint_binding_buckle', fBuckleGeo, matBrass);
    fBuckle.position.set(0.010 * S, flintShiftY - 0.014 * S, L.rFlint * 0.76);
    flintGroup.add(fBuckle);
    fBuckleGeo.dispose();

    const fStudGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const [si, sx] of [[1, -0.006 * S], [2, 0.006 * S]]) {
        const st = makeMesh(`flint_buckle_stud_${si}`, fStudGeo, matBrass);
        st.position.set(0.010 * S + sx, flintShiftY - 0.014 * S, L.rFlint * 0.76 + 0.006 * S);
        flintGroup.add(st);
    }
    fStudGeo.dispose();

    // ---- 3. Braided Leather Lanyard Cord (Connecting Striker & Flint) ----
    const lanyardPts = [
        [L.strikerX + 0.036 * S, 0.90 * h, L.strikerZ - 0.010 * S],
        [L.strikerX + 0.095 * S, 0.56 * h, L.strikerZ - 0.055 * S],
        [L.strikerX + 0.068 * S, 0.014 * S, -0.048 * S],
        [0.012 * S, 0.012 * S, -0.032 * S],
        [L.flintX + 0.016 * S, 0.038 * S, L.flintZ - 0.055 * S],
        [L.flintX - 0.008 * S, flintShiftY - 0.014 * S, L.flintZ - L.rFlint * 0.68]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.0075 * S, 22, 6);
    animGroup.add(markNamedPart(makeMesh('leather_lanyard_cord', lanyardGeo, matLeather)));
    lanyardGeo.dispose();

    const toggleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.011 * S, -0.014 * S], [0.014 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]
    ], 10));
    const toggle = makeMesh('lanyard_brass_toggle', toggleGeo, matBrass);
    toggle.position.set(0.012 * S, 0.014 * S, -0.032 * S);
    toggle.rotation.z = Math.PI * 0.5;
    animGroup.add(toggle);
    toggleGeo.dispose();

    // ---- 4. Strike Spark Core (core_pivot Energy Node) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.sparkX, L.sparkY, L.sparkZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.5 }
    });

    const coreSparkGeo = makeFaceted(new THREE.OctahedronGeometry(L.rSpark, 0));
    const coreSpark = markNamedPart(makeMesh('strike_spark_core', coreSparkGeo, matSpark, false));
    coreSpark.userData.allowFloat = true;
    corePivot.add(coreSpark);
    coreSparkGeo.dispose();

    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(L.rSpark * 0.48, 0));
    for (const [si, sx, sy, sz, sc] of [
        [1, 0.022, 0.026, 0.012, 1.0],
        [2, -0.020, 0.032, 0.016, 0.85],
        [3, 0.016, -0.018, 0.024, 0.78],
        [4, -0.018, 0.008, -0.018, 0.72]
    ]) {
        const sh = makeMesh(`strike_spark_shard_${si}`, shardGeo, matSpark, false);
        sh.position.set(sx * S, sy * S, sz * S);
        sh.scale.set(sc * 0.7, sc * 1.45, sc * 0.7);
        sh.rotation.set(rand() * 0.8, rand() * 0.8, rand() * 0.8);
        sh.userData.allowFloat = true;
        corePivot.add(sh);
    }
    shardGeo.dispose();

    // ---- 5. Optional Rolled Tinder Kit & Stamped Medallion (Structure Knob) ----
    if (hasTinderKit) {
        const tinderGroup = makeGroup('tinder_kit_assembly');
        tinderGroup.position.set(0, 0, L.tinderZ);
        animGroup.add(tinderGroup);

        const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.014 * S, 2, 2.35);
        const padMesh = markNamedPart(makeMesh('tinder_leather_pouch', padGeo, matLeather));
        padMesh.position.set(0, L.padH * 0.5, 0);
        tinderGroup.add(padMesh);
        padGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const zOff = (-0.028 + i * 0.014) * S;
            const yOff = L.padH + (i % 2 === 0 ? 0.010 : 0.022) * S;
            const tiltZ = (rand() - 0.5) * 0.08;
            const tiltY = (rand() - 0.5) * 0.10;
            const lenHalf = (0.095 + rand() * 0.018) * S;
            const stickPts = [[-lenHalf, 0, 0], [0, 0.004 * S, 0], [lenHalf, 0, 0]];
            const stickGeo = makeTaperedTube(stickPts, [0.010 * S, 0.012 * S, 0.009 * S], 8, 7);
            const stick = makeMesh(`tinder_bark_stick_${i + 1}`, stickGeo, matWood);
            stick.position.set(0, yOff, zOff);
            stick.rotation.set(0, tiltY, tiltZ);
            tinderGroup.add(stick);
            stickGeo.dispose();
        }

        const cinchPts = [];
        for (let k = 0; k <= 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            cinchPts.push([0, L.padH * 0.5 + 0.012 * S + Math.sin(a) * 0.036 * S, Math.cos(a) * 0.056 * S]);
        }
        const cinchGeo = makeTaperedTube(cinchPts, 0.008 * S, 16, 6, { profile: 'strap', closed: true });
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.022 * S, 0.003 * S, 2, 2.4));
        for (const [bi, bx] of [[1, -0.068 * S], [2, 0.068 * S]]) {
            const cinch = makeMesh(`tinder_cinch_strap_${bi}`, cinchGeo, matLeather);
            cinch.position.set(bx, 0, 0);
            tinderGroup.add(cinch);

            const bkl = makeMesh(`tinder_strap_buckle_${bi}`, buckleGeo, matBrass);
            bkl.position.set(bx, L.padH + 0.030 * S, 0.012 * S);
            tinderGroup.add(bkl);
        }
        cinchGeo.dispose();
        buckleGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.010 * S],
            [L.rMedallion * 0.92, 0.012 * S], [0, 0.012 * S]
        ], 16));
        const medMesh = markNamedPart(makeMesh('tinder_brass_medallion', medGeo, matBrass));
        medMesh.position.set(0, L.padH - 0.002 * S, 0.044 * S);
        tinderGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('tinder_medallion_crest', medMesh, matMedallionDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tinderGroup
        });
    }

    // ---- 6. Standard Sockets & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('tip_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flint_steel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}