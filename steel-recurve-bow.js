// Asset: steel_recurve_bow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted 5-layer forged steel recurve bow with S-curve lofted limbs, leather-wrapped riser grip, sight/stabilizer option, energy core, and skinned tassel.

export const meta = {
    id: 'steel_recurve_bow',
    name: 'Steel Recurve Bow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'recurve', 'steel', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.48, step: 0.08 },
        recurveSweep: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        hasSightStabilizer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Ranger Recurve',
            values: { rarity: 'epic', accentColor: '', bowHeight: 1.24, recurveSweep: 0.24, hasSightStabilizer: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Shortbow',
            values: { rarity: 'rare', accentColor: '', bowHeight: 0.96, recurveSweep: 0.16, hasSightStabilizer: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Sovereign Warbow',
            values: { rarity: 'legendary', accentColor: '', bowHeight: 1.48, recurveSweep: 0.34, hasSightStabilizer: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonsteel Nightbow',
            values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.28, recurveSweep: 0.27, hasSightStabilizer: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Hunter Barebow',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', bowHeight: 1.16, recurveSweep: 0.31, hasSightStabilizer: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ranger_quiver_arrows', 'steel_bodkin_arrow', 'ranger_hunting_dagger', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 0.96, 1.48, 1.24);
    const recurveSweep = clamp(options.recurveSweep, 0.16, 0.34, 0.24);
    const hasSightStabilizer = options.hasSightStabilizer !== undefined ? Boolean(options.hasSightStabilizer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, recurveSweep, hasSightStabilizer, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', core: '#3A414A', brass: '#9AA6B5', grip: '#5A3A22', string: '#E6DEC8', tassel: '#3B8C5A', glow: '#2F81F7' },
        epic: { steel: '#C2CEDB', core: '#323842', brass: '#D4A24C', grip: '#4E311E', string: '#EDE5D2', tassel: '#2F6FD6', glow: '#00E5FF' },
        legendary: { steel: '#D6E0EA', core: '#2B303A', brass: '#E2B354', grip: '#5E3820', string: '#F5EEDB', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const riserHalfH = Math.min(0.245 * S, halfH * 0.42);
    const sweepZ = recurveSweep * S;
    const tipZ = -sweepZ + 0.088 * S;
    const stringZ = tipZ - 0.012 * S;
    const arrowY = 0.095 * S;

    const L = strictLayout({
        S,
        halfH,
        riserHalfH,
        riserThickX: 0.044 * S,
        gripHalfH: 0.072 * S,
        rGrip: 0.021 * S,
        pocketZ: 0.052 * S,
        sweepZ,
        tipZ,
        stringZ,
        arrowY,
        coreY: 0.195 * S,
        coreZ: 0.056 * S,
        stabilizerY: -0.145 * S,
        stabilizerLen: 0.21 * S,
        muzzleZ: 0.16 * S,
        rString: 0.0042 * S,
        rRivet: 0.0085 * S
    });

    const limbCrossSection = [
        [-1.0, -0.35], [-0.68, -1.0], [0.68, -1.0], [1.0, -0.35],
        [1.0, 0.35], [0.68, 1.0], [-0.68, 1.0], [-1.0, 0.35]
    ];

    const matSteel = makeMat('mat_bow_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matString = makeMat('mat_bow_string', 'cloth_accent', { color: pal.string, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_bow_rubber', 'primary_surface', { color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_steel) matByName.mat_bow_steel.color.set(p.steel);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.32);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // Layer 1: Forged inner steel riser chassis with sculpted grip swell & sight shelf contour
    const rH = L.riserHalfH;
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -rH * 0.96],
        [0.056 * S, -rH * 0.98],
        [0.072 * S, -rH * 0.56],
        [0.044 * S, -0.088 * S],
        [0.026 * S, -0.055 * S],
        [0.026 * S, 0.055 * S],
        [0.052 * S, 0.088 * S],
        [0.074 * S, rH * 0.58],
        [0.056 * S, rH * 0.98],
        [-0.022 * S, rH * 0.96],
        [-0.008 * S, rH * 0.52],
        [-0.018 * S, 0.072 * S],
        [-0.022 * S, 0.0],
        [-0.018 * S, -0.072 * S],
        [-0.008 * S, -rH * 0.52]
    ], L.riserThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_chassis', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    // Sculpted side armor cheek plates on lower & upper riser
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX + 0.014 * S, rH * 0.42, 0.052 * S, 0.010 * S, 2, 2.5));
    const lowerCheek = markNamedPart(makeMesh('bow_riser_lower_cheek', cheekGeo, matSteel));
    lowerCheek.position.set(0, -rH * 0.56, 0.024 * S);
    animGroup.add(lowerCheek);
    const upperCheek = markNamedPart(makeMesh('bow_riser_upper_cheek', cheekGeo, matSteel));
    upperCheek.position.set(0, rH * 0.62, 0.026 * S);
    animGroup.add(upperCheek);
    cheekGeo.dispose();

    // Layer 4: Ergonomic leather-wrapped grip strictly centered at [0, 0, 0]
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripHalfH],
        [L.rGrip * 0.92, -L.gripHalfH],
        [L.rGrip * 1.08, -L.gripHalfH * 0.45],
        [L.rGrip * 1.15, 0],
        [L.rGrip * 1.06, L.gripHalfH * 0.45],
        [L.rGrip * 0.94, L.gripHalfH],
        [0, L.gripHalfH]
    ], 14, [1.0, 1.0, 1.18]);
    const gripCore = markNamedPart(makeMesh('bow_grip_core', gripCoreGeo, matGrip));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.14 - 0.18 * Math.abs(y / L.gripHalfH)),
        -L.gripHalfH * 0.88,
        L.gripHalfH * 0.88,
        { turns: 5.5, samples: 48, thickness: 0.0045 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('bow_grip_leather_wrap', wrapGeo, matGrip));
    gripWrap.scale.set(1.0, 1.0, 1.16);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX + 0.016 * S, 0.024 * S, 0.064 * S, 0.008 * S, 2, 2.4));
    for (const [idx, sy] of [-1, 1].entries()) {
        const collar = makeMesh(`bow_grip_collar_${idx === 0 ? 'bot' : 'top'}`, collarGeo, matBrass);
        collar.position.set(0, sy * (L.gripHalfH + 0.008 * S), 0.006 * S);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // Asymmetric +X arrow shelf & side guide plate above grip
    const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.012 * S], [0.048 * S, -0.012 * S],
        [0.056 * S, 0.006 * S], [-0.018 * S, 0.006 * S]
    ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const shelfMesh = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matBrass));
    shelfMesh.position.set(L.riserThickX * 0.42, L.arrowY - 0.016 * S, 0.018 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const restPadGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.032 * S, 0.004 * S, 2, 2.4);
    const restPad = makeMesh('bow_arrow_rest_pad', restPadGeo, matRubber);
    restPad.position.set(L.riserThickX * 0.50, L.arrowY + 0.002 * S, 0.024 * S);
    animGroup.add(restPad);
    restPadGeo.dispose();

    // Guild heraldry decals on lower riser cheek (+X and -X)
    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.58);
        ctx2d.lineTo(w * 0.5, h * 0.46);
        ctx2d.lineTo(w * 0.22, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.46);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('bow_crest_l', lowerCheek, crestMat, [0.042 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bow_crest_r', lowerCheek, crestMat, [0.042 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Layer 2: Upper & Lower Limb Pockets, Forged Steel S-Recurve Limbs, Leaf-Spring Laminations & Siyah Tip Nocks
    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX + 0.022 * S, 0.088 * S, 0.072 * S, 0.012 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
    ], 8);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const limbSpanY = L.halfH - L.riserHalfH;

    for (const [idx, sy] of [1, -1].entries()) {
        const tag = idx === 0 ? 'upper' : 'lower';

        // Limb pocket housing & locking bolts
        const pocket = markNamedPart(makeMesh(`bow_limb_pocket_${tag}`, pocketGeo, matBrass));
        pocket.position.set(0, sy * (L.riserHalfH - 0.012 * S), L.pocketZ - 0.012 * S);
        animGroup.add(pocket);

        const frontBolt = makeMesh(`bow_pocket_bolt_${tag}`, boltGeo, matSteel);
        frontBolt.rotation.x = Math.PI * 0.5;
        frontBolt.position.set(0, sy * (L.riserHalfH - 0.012 * S), L.pocketZ + 0.020 * S);
        animGroup.add(frontBolt);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_pocket_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.riserThickX * 0.5 + 0.009 * S), sy * (L.riserHalfH - 0.012 * S), L.pocketZ - 0.010 * S);
            animGroup.add(riv);
        }

        // 9-point S-recurve spline from limb pocket to recurved siyah tip
        const limbPts = [
            [0, sy * (L.riserHalfH - 0.020 * S), L.pocketZ - 0.004 * S],
            [0, sy * (L.riserHalfH + limbSpanY * 0.14), L.pocketZ + 0.004 * S],
            [0, sy * (L.riserHalfH + limbSpanY * 0.30), L.pocketZ - L.sweepZ * 0.24],
            [0, sy * (L.riserHalfH + limbSpanY * 0.48), L.pocketZ - L.sweepZ * 0.56],
            [0, sy * (L.riserHalfH + limbSpanY * 0.66), L.pocketZ - L.sweepZ * 0.86],
            [0, sy * (L.riserHalfH + limbSpanY * 0.80), -L.sweepZ],
            [0, sy * (L.riserHalfH + limbSpanY * 0.90), -L.sweepZ + 0.026 * S],
            [0, sy * (L.riserHalfH + limbSpanY * 0.96), -L.sweepZ + 0.060 * S],
            [0, sy * L.halfH, L.tipZ]
        ];

        const limbGeo = bakeConvexEdgeHighlight(makeLoftSurface(limbPts, [
            { t: 0.0, profile: limbCrossSection, scaleX: 0.029 * S, scaleY: 0.014 * S },
            { t: 0.22, profile: limbCrossSection, scaleX: 0.027 * S, scaleY: 0.0125 * S },
            { t: 0.55, profile: limbCrossSection, scaleX: 0.022 * S, scaleY: 0.0105 * S },
            { t: 0.82, profile: limbCrossSection, scaleX: 0.016 * S, scaleY: 0.0090 * S },
            { t: 1.0, profile: limbCrossSection, scaleX: 0.011 * S, scaleY: 0.0080 * S }
        ], { tubularSeg: 18, radialSeg: 8, normalHint: [1, 0, 0] }), 0.15);
        const limbMesh = markNamedPart(makeMesh(`bow_steel_limb_${tag}`, limbGeo, matSteel));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Secondary forged leaf-spring backing lamination along lower half of each limb
        const leafPts = limbPts.slice(0, 5).map(([px, py, pz]) => [px, py, pz + 0.008 * S]);
        const leafGeo = bakeConvexEdgeHighlight(makeLoftSurface(leafPts, [
            { t: 0.0, profile: limbCrossSection, scaleX: 0.023 * S, scaleY: 0.0085 * S },
            { t: 0.5, profile: limbCrossSection, scaleX: 0.019 * S, scaleY: 0.0075 * S },
            { t: 1.0, profile: limbCrossSection, scaleX: 0.012 * S, scaleY: 0.0055 * S }
        ], { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0] }), 0.12);
        const leafMesh = makeMesh(`bow_leaf_spring_${tag}`, leafGeo, matCore);
        animGroup.add(leafMesh);
        leafGeo.dispose();

        // Brass clamping band around lamination end
        const bandPt = limbPts[4];
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.026 * S, 0.032 * S, 0.006 * S, 2, 2.4));
        const bandMesh = makeMesh(`bow_limb_band_${tag}`, bandGeo, matBrass);
        bandMesh.position.set(0, bandPt[1], bandPt[2] + 0.003 * S);
        bandMesh.rotation.x = sy * 0.42;
        animGroup.add(bandMesh);
        bandGeo.dispose();

        // Sculpted siyah tip cap & string nock horn
        const nockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, -0.024 * S], [0.020 * S, -0.020 * S],
            [0.032 * S, 0.016 * S], [0.012 * S, 0.030 * S],
            [-0.016 * S, 0.012 * S], [-0.024 * S, -0.004 * S]
        ], 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const nockMesh = markNamedPart(makeMesh(`bow_tip_nock_${tag}`, nockGeo, matBrass));
        nockMesh.position.set(0, sy * (L.halfH - 0.004 * S), L.tipZ + 0.002 * S);
        if (sy < 0) nockMesh.scale.set(1, -1, 1);
        // Avoid negative scale on any node: mirror via rotation.x = Math.PI on lower nock instead
        if (sy < 0) {
            nockMesh.scale.set(1, 1, 1);
            nockMesh.rotation.x = Math.PI;
            nockMesh.rotation.y = Math.PI;
        }
        animGroup.add(nockMesh);
        nockGeo.dispose();
    }
    pocketGeo.dispose();
    boltGeo.dispose();
    rivetGeo.dispose();

    // Layer 3: Taut Bowstring, Center Serving Wrap, Nocking Beads & String Silencers
    const stringEndY = L.halfH - 0.012 * S;
    const stringGeo = makeTaperedTube(
        [[0, -stringEndY, L.stringZ], [0, 0, L.stringZ], [0, stringEndY, L.stringZ]],
        L.rString, 12, 8
    );
    const stringMesh = markNamedPart(makeMesh('bow_string_main', stringGeo, matString));
    animGroup.add(stringMesh);
    stringGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rString * 1.85, -0.072 * S],
        [L.rString * 1.95, 0], [L.rString * 1.85, 0.072 * S], [0, 0.075 * S]
    ], 10);
    const servingMesh = markNamedPart(makeMesh('bow_string_serving', servingGeo, matRubber));
    servingMesh.position.set(0, L.arrowY, L.stringZ);
    animGroup.add(servingMesh);
    servingGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rString * 2.2, 8, 6);
    for (const [idx, dy] of [-0.012 * S, 0.012 * S].entries()) {
        const bead = makeMesh(`bow_nock_bead_${idx + 1}`, beadGeo, matBrass);
        bead.position.set(0, L.arrowY + dy, L.stringZ);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const silencerGeo = makeSmoothBlob(0.017 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 42 });
    for (const [idx, sy] of [1, -1].entries()) {
        const puff = makeMesh(`bow_string_silencer_${idx === 0 ? 'top' : 'bot'}`, silencerGeo, matTassel);
        puff.position.set(0, sy * (stringEndY * 0.72), L.stringZ);
        animGroup.add(puff);
    }
    silencerGeo.dispose();

    // Layer 5: Recessed Brass Cradle & core_pivot Energy Crystal on upper front riser
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.028 * S, -0.016 * S], [0.032 * S, 0.008 * S],
        [0.022 * S, 0.014 * S], [0, 0.010 * S]
    ], 12));
    const coreCradle = markNamedPart(makeMesh('bow_core_cradle', cradleGeo, matBrass));
    coreCradle.rotation.x = Math.PI * 0.5;
    coreCradle.position.set(0, L.coreY, L.coreZ - 0.004 * S);
    animGroup.add(coreCradle);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Structure Knob: Optional Asymmetric Sight Bracket + Forward Weighted Stabilizer Rod
    if (hasSightStabilizer) {
        const sightArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.082 * S, 0.005 * S, 2, 2.4));
        const sightArm = markNamedPart(makeMesh('bow_sight_bracket', sightArmGeo, matCore));
        sightArm.position.set(L.riserThickX * 0.5 + 0.014 * S, L.arrowY + 0.038 * S, 0.068 * S);
        animGroup.add(sightArm);
        sightArmGeo.dispose();

        const sightRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
        const sightRing = markNamedPart(makeMesh('bow_sight_ring', sightRingGeo, matBrass));
        sightRing.position.set(L.riserThickX * 0.5 + 0.028 * S, L.arrowY + 0.038 * S, 0.106 * S);
        animGroup.add(sightRing);
        sightRingGeo.dispose();

        const pinGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const sightPin = makeMesh('bow_sight_pin', pinGeo, matGem, false);
        sightPin.position.set(L.riserThickX * 0.5 + 0.028 * S, L.arrowY + 0.038 * S, 0.106 * S);
        animGroup.add(sightPin);
        pinGeo.dispose();

        // Forward stabilizer rod & heavy damper counterweight (well below +Z arrow bore corridor)
        const stabGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.016 * S, 0.024 * S],
            [0.010 * S, 0.032 * S],
            [0.0085 * S, L.stabilizerLen * 0.72],
            [0.019 * S, L.stabilizerLen * 0.76],
            [0.022 * S, L.stabilizerLen * 0.94],
            [0.016 * S, L.stabilizerLen],
            [0, L.stabilizerLen]
        ], 12);
        const stabMesh = markNamedPart(makeMesh('bow_stabilizer_rod', stabGeo, matSteel));
        stabMesh.rotation.x = Math.PI * 0.5;
        stabMesh.position.set(0, L.stabilizerY, 0.044 * S);
        animGroup.add(stabMesh);
        stabGeo.dispose();

        const damperGeo = makeLatheProfile([
            [0, -0.018 * S], [0.023 * S, -0.016 * S], [0.025 * S, 0],
            [0.023 * S, 0.016 * S], [0, 0.018 * S]
        ], 12);
        const damperMesh = makeMesh('bow_stabilizer_damper', damperGeo, matRubber);
        damperMesh.rotation.x = Math.PI * 0.5;
        damperMesh.position.set(0, L.stabilizerY, 0.044 * S + L.stabilizerLen * 0.80);
        animGroup.add(damperMesh);
        damperGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.018 * S, 0.018 * S], [0, 0.022 * S]
        ], 12);
        const stabCap = makeMesh('bow_stabilizer_cap', capGeo, matBrass);
        stabCap.rotation.x = Math.PI * 0.5;
        stabCap.position.set(0, L.stabilizerY, 0.044 * S + L.stabilizerLen - 0.004 * S);
        animGroup.add(stabCap);
        capGeo.dispose();
    }

    // Skinned ranger lanyard tassel hanging from lower riser lug
    if (roleProfile.enableTasselOrPlume !== false) {
        const lugRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const lugRing = makeMesh('bow_lanyard_ring', lugRingGeo, matBrass);
        lugRing.position.set(0, -L.riserHalfH * 0.88, -0.016 * S);
        lugRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lugRing);
        lugRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH * 0.88 - 0.012 * S, -0.018 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_ranger_tassel', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.012 * S], [0.010 * S, -0.132 * S, -0.020 * S]
        ], [0.013 * S, 0.019 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'projectile'] });

    addCollider({
        name: 'col_bow_riser',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, 0, 0.02 * S],
        radius: 0.055 * S,
        height: L.riserHalfH * 2.1,
        axis: 'y',
        layer: 'equipment'
    });
    addAutoCollider(animGroup, { name: 'col_bow_silhouette', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}