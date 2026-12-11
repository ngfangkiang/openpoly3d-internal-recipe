// Asset: hanging_plant | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi ceiling-suspended ceramic planter with braided macrame cradle, lush crown & cascading vines.

export const meta = {
    id: 'hanging_plant',
    name: 'Botanical Hanging Plant',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ceiling', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_decor', 'ceiling_suspended', 'ambient_lighting'],
    sceneTags: ['plant', 'hanging_plant', 'planter', 'interior', 'botanical', 'macrame', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_sage', options: ['terracotta_sage', 'ceramic_cream', 'cobalt_glazed'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dropHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.18, step: 0.06 },
        vineCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasBlossoms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Botanical', values: { colorway: 'terracotta_sage', accentColor: '', dropHeight: 0.92, vineCount: 5, hasBlossoms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream Planter', values: { colorway: 'ceramic_cream', accentColor: '', dropHeight: 0.72, vineCount: 3, hasBlossoms: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Lush Cobalt Cascade', values: { colorway: 'cobalt_glazed', accentColor: '', dropHeight: 1.18, vineCount: 7, hasBlossoms: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Fairy Light Evening', values: { colorway: 'terracotta_sage', accentColor: '#FF9E2C', dropHeight: 0.96, vineCount: 6, hasBlossoms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Trailing Ivy', values: { colorway: 'ceramic_cream', accentColor: '#FF7EA5', dropHeight: 0.84, vineCount: 4, hasBlossoms: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['standing_fiddle_leaf_plant', 'macrame_wall_shelf', 'ceramic_floor_lamp', 'wicker_lounge_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_sage', 'ceramic_cream', 'cobalt_glazed'], 'terracotta_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dropHeight = clamp(options.dropHeight, 0.72, 1.18, 0.92);
    const vineCount = clampInt(options.vineCount, 3, 7, 5);
    const hasBlossoms = options.hasBlossoms !== undefined ? Boolean(options.hasBlossoms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dropHeight, vineCount, hasBlossoms, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_sage: { pot: '#C76843', rim: '#EFE4D2', cord: '#E5D6BC', brass: '#D4A24C', leafMain: '#3E8A4C', leafTip: '#6EBA59', blossom: '#FF8A80', glow: '#FF9E2C' },
        ceramic_cream: { pot: '#F2E9DC', rim: '#C8A882', cord: '#D8C3A3', brass: '#D4A24C', leafMain: '#367E52', leafTip: '#64B368', blossom: '#F7A8B8', glow: '#FFE082' },
        cobalt_glazed: { pot: '#2F5FA8', rim: '#EEF2F7', cord: '#E2D8C5', brass: '#C8D2DC', leafMain: '#2E7D4A', leafTip: '#5CB866', blossom: '#FFF0A6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const potH = 0.21 * S;
    const potY0 = 0.28 * S;
    const potYTop = potY0 + potH;
    const cordSpan = dropHeight * S * 0.56;
    const ceilingY = potYTop + cordSpan;
    const hookY = ceilingY - 0.048 * S;

    const L = strictLayout({
        S,
        dropHeight,
        vineCount,
        hasBlossoms,
        potH,
        potY0,
        potYTop,
        rPotBot: 0.096 * S,
        rPotBelly: 0.156 * S,
        rPotTop: 0.142 * S,
        rSaucer: 0.114 * S,
        rSoil: 0.126 * S,
        rCanopy: 0.072 * S,
        rCord: 0.0085 * S,
        rBead: 0.017 * S,
        rBulb: 0.011 * S,
        ceilingY,
        hookY,
        localPotY0: potY0 - hookY,
        localPotYTop: potYTop - hookY,
        localPotMidY: potY0 + potH * 0.52 - hookY
    });

    const matPot = makeMat('mat_pot_body', 'primary_surface', {
        color: pal.pot, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04
    });
    const matRim = makeMat('mat_pot_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.38, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
        color: '#4A3728', roughness: 0.92, metalness: 0.0,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.58, aoTop: 0.96
    });
    const matPebble = makeMat('mat_river_pebble', 'stone_mineral', {
        color: '#8D867C', roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matCord = makeMat('mat_macrame_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.0,
        microKind: 'woven_basket', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.02
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: roleProfile.roughnessLadder.metal || 0.24,
        metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeafMain = makeMat('mat_foliage_main', 'organic_skin', {
        color: pal.leafMain, roughness: 0.46, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.05
    });
    const matLeafTip = makeMat('mat_foliage_tip', 'organic_skin', {
        color: pal.leafTip, roughness: 0.42, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.66, aoTop: 1.06
    });
    const matBlossom = makeMat('mat_botanical_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.48, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.76, aoTop: 1.05
    });
    const matGlow = makeMat('mat_fairy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_pot_botanical_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#F7EFE1';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#8C5E3C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#3E8A4C';
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rad * 0.46);
        ctx.quadraticCurveTo(cx - rad * 0.05, cy, cx, cy - rad * 0.44);
        ctx.stroke();
        ctx.fillStyle = '#3E8A4C';
        for (const [lx, ly, rot, s] of [
            [-0.22, 0.12, -0.65, 1.0], [0.22, 0.06, 0.65, 1.0],
            [-0.18, -0.18, -0.55, 0.82], [0.18, -0.22, 0.55, 0.82]
        ]) {
            ctx.save();
            ctx.translate(cx + lx * rad, cy + ly * rad);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 0.18 * s, rad * 0.095 * s, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pot_body) matByName.mat_pot_body.color.set(p.pot);
        if (matByName.mat_pot_rim) matByName.mat_pot_rim.color.set(p.rim);
        if (matByName.mat_macrame_cord) matByName.mat_macrame_cord.color.set(p.cord);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_foliage_main) matByName.mat_foliage_main.color.set(p.leafMain);
        if (matByName.mat_foliage_tip) matByName.mat_foliage_tip.color.set(p.leafTip);
        if (matByName.mat_botanical_blossom) matByName.mat_botanical_blossom.color.set(p.blossom);
        if (matByName.mat_fairy_glow) {
            matByName.mat_fairy_glow.color.set(g);
            setDayEmissive(matByName.mat_fairy_glow, g, 0.18);
            setNightEmissive(matByName.mat_fairy_glow, g, 1.65);
        }
    });

    // ---- 1. Stationary Ceiling Rosette Canopy & Hook (animGroup) ----
    const canopyGeo = makeLatheProfile([
        [0, -0.026 * S],
        [0.022 * S, -0.026 * S],
        [0.036 * S, -0.018 * S],
        [L.rCanopy * 0.88, -0.008 * S],
        [L.rCanopy, -0.002 * S],
        [L.rCanopy, 0],
        [0, 0]
    ], lodSeg(16, 12));
    const canopyMesh = markNamedPart(makeMesh('ceiling_canopy', bakeConvexEdgeHighlight(canopyGeo), matBrass));
    canopyMesh.position.set(0, L.ceilingY, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const hookPts = [
        [0, L.ceilingY - 0.016 * S, 0],
        [0, L.ceilingY - 0.036 * S, 0],
        [0.012 * S, L.hookY - 0.004 * S, 0],
        [0, L.hookY - 0.014 * S, 0],
        [-0.014 * S, L.hookY - 0.002 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0065 * S, lodSeg(12, 8), 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('ceiling_hook', hookGeo, matBrass));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    // ---- 2. Pendulum Sway Pivot (Zeroed Rest Pose) ----
    const swayPivot = markNamedPart(mountPivotAtLocal('planter_sway_pivot', animGroup, [0, L.hookY, 0], {
        role: 'pendulum_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 2.5, swayHz: 0.45 }
    }));

    const ringPts = [];
    const ringSegs = 12;
    const rRing = 0.018 * S;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([0, -0.014 * S + Math.cos(a) * rRing, Math.sin(a) * rRing]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.0055 * S, 16, 6, { closed: true });
    const ringMesh = markNamedPart(makeMesh('suspension_ring', ringGeo, matBrass));
    swayPivot.add(ringMesh);
    ringGeo.dispose();

    const topKnotGeo = makeLatheProfile([
        [0, -0.068 * S],
        [0.018 * S, -0.064 * S],
        [0.024 * S, -0.048 * S],
        [0.020 * S, -0.032 * S],
        [0, -0.028 * S]
    ], 12);
    const topKnotMesh = markNamedPart(makeMesh('macrame_top_knot', topKnotGeo, matCord));
    swayPivot.add(topKnotMesh);
    topKnotGeo.dispose();

    // ---- 3. Sculpted Glazed Planter Pot, Saucer, Collar & Medallion ----
    const potBodyGeo = makeLatheProfile([
        [0, L.localPotY0],
        [L.rPotBot, L.localPotY0],
        [L.rPotBot + 0.026 * S, L.localPotY0 + L.potH * 0.16],
        [L.rPotBelly, L.localPotY0 + L.potH * 0.48],
        [L.rPotBelly - 0.004 * S, L.localPotY0 + L.potH * 0.72],
        [L.rPotTop, L.localPotYTop - 0.018 * S],
        [L.rPotTop + 0.010 * S, L.localPotYTop - 0.006 * S],
        [L.rPotTop + 0.004 * S, L.localPotYTop],
        [L.rPotTop - 0.015 * S, L.localPotYTop],
        [L.rPotTop - 0.017 * S, L.localPotYTop - 0.032 * S],
        [0, L.localPotYTop - 0.032 * S]
    ], lodSeg(20, 14));
    const potBody = markNamedPart(makeMesh('planter_pot_body', potBodyGeo, matPot));
    swayPivot.add(potBody);
    potBodyGeo.dispose();

    const saucerGeo = makeLatheProfile([
        [0, L.localPotY0 - 0.016 * S],
        [L.rPotBot * 0.88, L.localPotY0 - 0.016 * S],
        [L.rSaucer, L.localPotY0 - 0.006 * S],
        [L.rSaucer + 0.004 * S, L.localPotY0 + 0.018 * S],
        [L.rPotBot + 0.008 * S, L.localPotY0 + 0.022 * S],
        [0, L.localPotY0 + 0.004 * S]
    ], lodSeg(18, 12));
    const potSaucer = markNamedPart(makeMesh('planter_saucer', saucerGeo, matRim));
    swayPivot.add(potSaucer);
    saucerGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rPotTop - 0.002 * S, L.localPotYTop - 0.044 * S],
        [L.rPotTop + 0.015 * S, L.localPotYTop - 0.036 * S],
        [L.rPotTop + 0.016 * S, L.localPotYTop - 0.014 * S],
        [L.rPotTop + 0.006 * S, L.localPotYTop - 0.006 * S],
        [L.rPotTop - 0.004 * S, L.localPotYTop - 0.010 * S],
        [L.rPotTop - 0.002 * S, L.localPotYTop - 0.044 * S]
    ], lodSeg(18, 12));
    const potCollar = markNamedPart(makeMesh('planter_rim_collar', bakeConvexEdgeHighlight(collarGeo), matRim));
    swayPivot.add(potCollar);
    collarGeo.dispose();

    const ribGeo = makeRoundedBox(0.016 * S, L.potH * 0.44, 0.018 * S, 0.006 * S, 1, 2.3);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rib = makeMesh(`planter_rib_${i}`, ribGeo, matPot);
        rib.position.set(
            Math.sin(a) * (L.rPotBelly - 0.002 * S),
            L.localPotMidY - 0.008 * S,
            Math.cos(a) * (L.rPotBelly - 0.002 * S)
        );
        rib.rotation.y = a;
        swayPivot.add(rib);
    }
    ribGeo.dispose();

    const badgePadGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.036 * S, 0.008 * S],
        [0.031 * S, 0.013 * S],
        [0, 0.013 * S]
    ], 14);
    const badgePad = markNamedPart(makeMesh('planter_medallion_pad', badgePadGeo, matRim));
    badgePad.rotation.x = Math.PI * 0.5;
    badgePad.position.set(0, L.localPotMidY, L.rPotBelly - 0.003 * S);
    swayPivot.add(badgePad);
    badgePadGeo.dispose();

    mountSurfaceDecal('planter_botanical_emblem', badgePad, matMedallionDecal, [0.054 * S, 0.054 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: swayPivot
    });

    // ---- 4. 3-Strand Braided Macrame Suspension Cords, Beads, Lugs & Bottom Tassel ----
    const cordAngles = [Math.PI / 6, Math.PI * 5 / 6, -Math.PI * 0.5];
    const beadGeo = makeLatheProfile([
        [0, -L.rBead],
        [L.rBead * 0.72, -L.rBead * 0.75],
        [L.rBead, 0],
        [L.rBead * 0.72, L.rBead * 0.75],
        [0, L.rBead]
    ], 12);
    const lugGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.4);

    for (let i = 0; i < 3; i++) {
        const a = cordAngles[i];
        const ca = Math.cos(a), sa = Math.sin(a);
        const rRimAttach = L.rPotTop + 0.016 * S;
        const yRimAttach = L.localPotYTop - 0.024 * S;
        const rMidCord = rRimAttach * 0.54;
        const yMidCord = -0.052 * S + (yRimAttach + 0.052 * S) * 0.52;

        const upperPts = [
            [ca * 0.008 * S, -0.048 * S, sa * 0.008 * S],
            [ca * rMidCord, yMidCord, sa * rMidCord],
            [ca * (rRimAttach + 0.004 * S), yRimAttach + 0.02 * S, sa * (rRimAttach + 0.004 * S)],
            [ca * rRimAttach, yRimAttach, sa * rRimAttach]
        ];
        const upperCordGeo = makeTaperedTube(upperPts, L.rCord, 14, 7, { capEnds: true });
        swayPivot.add(markNamedPart(makeMesh(`macrame_cord_upper_${i}`, upperCordGeo, matCord)));
        upperCordGeo.dispose();

        const bead = makeMesh(`macrame_bead_${i}`, beadGeo, matBrass);
        bead.position.set(ca * rMidCord, yMidCord, sa * rMidCord);
        swayPivot.add(bead);

        const lug = makeMesh(`planter_brass_lug_${i}`, bakeConvexEdgeHighlight(lugGeo), matBrass);
        lug.position.set(ca * (L.rPotTop + 0.010 * S), yRimAttach, sa * (L.rPotTop + 0.010 * S));
        lug.rotation.y = -a + Math.PI * 0.5;
        swayPivot.add(lug);

        const rBellyHug = L.rPotBelly + 0.010 * S;
        const cradlePts = [
            [ca * rRimAttach, yRimAttach, sa * rRimAttach],
            [ca * rBellyHug, L.localPotMidY, sa * rBellyHug],
            [ca * (L.rSaucer + 0.008 * S), L.localPotY0, sa * (L.rSaucer + 0.008 * S)],
            [ca * 0.014 * S, L.localPotY0 - 0.026 * S, sa * 0.014 * S]
        ];
        const cradleGeo = makeTaperedTube(cradlePts, L.rCord * 0.95, 12, 7, { capEnds: true });
        swayPivot.add(makeMesh(`macrame_cradle_strap_${i}`, cradleGeo, matCord));
        cradleGeo.dispose();
    }
    beadGeo.dispose();
    lugGeo.dispose();

    const bottomKnotGeo = makeLatheProfile([
        [0, L.localPotY0 - 0.044 * S],
        [0.020 * S, L.localPotY0 - 0.036 * S],
        [0.026 * S, L.localPotY0 - 0.024 * S],
        [0.018 * S, L.localPotY0 - 0.012 * S],
        [0, L.localPotY0 - 0.010 * S]
    ], 12);
    swayPivot.add(markNamedPart(makeMesh('macrame_bottom_knot', bottomKnotGeo, matCord)));
    bottomKnotGeo.dispose();

    const tasselGeo = makeLatheProfile([
        [0, L.localPotY0 - 0.135 * S],
        [0.012 * S, L.localPotY0 - 0.130 * S],
        [0.026 * S, L.localPotY0 - 0.095 * S],
        [0.018 * S, L.localPotY0 - 0.048 * S],
        [0.014 * S, L.localPotY0 - 0.038 * S],
        [0, L.localPotY0 - 0.036 * S]
    ], 12);
    swayPivot.add(markNamedPart(makeMesh('macrame_tassel', tasselGeo, matCord)));
    tasselGeo.dispose();

    // ---- 5. Mounded Soil Bed & River Pebbles ----
    const soilGeo = makeSmoothBlob(L.rSoil, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.30, scaleZ: 1.0, seed: 11 });
    const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
    soilMesh.position.set(0, L.localPotYTop - 0.020 * S, 0);
    swayPivot.add(soilMesh);
    soilGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = i * 1.58 + 0.35;
        const pr = (0.045 + (i % 2) * 0.028) * S;
        const pebGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 20 + i });
        const peb = makeMesh(`soil_pebble_${i}`, pebGeo, matPebble);
        peb.position.set(Math.cos(a) * pr, L.localPotYTop - 0.008 * S, Math.sin(a) * pr);
        peb.rotation.set((rand() - 0.5) * 0.2, a, (rand() - 0.5) * 0.2);
        swayPivot.add(peb);
        pebGeo.dispose();
    }

    // ---- 6. Lush Vinyl-Chibi Foliage Crown & Cascading Trailing Vines ----
    const crownGroup = makeGroup('foliage_crown_group');
    swayPivot.add(crownGroup);

    const heartLeafPts = [
        [0, 0],
        [0.022 * S, 0.008 * S],
        [0.032 * S, 0.028 * S],
        [0.024 * S, 0.056 * S],
        [0, 0.078 * S],
        [-0.024 * S, 0.056 * S],
        [-0.032 * S, 0.028 * S],
        [-0.022 * S, 0.008 * S]
    ];
    const leafGeo = makeBeveledExtrude(heartLeafPts, 0.007 * S, 0.0032 * S, {
        axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
    });

    const corePuffOffsets = [
        [0, 0.022, 0, 0.072, 0.72],
        [0.052, 0.012, 0.038, 0.056, 0.68],
        [-0.054, 0.014, 0.030, 0.058, 0.70],
        [0.022, 0.010, -0.056, 0.060, 0.68],
        [-0.046, 0.008, -0.042, 0.052, 0.66]
    ];
    for (let i = 0; i < corePuffOffsets.length; i++) {
        const [ox, oy, oz, rPuff, sy] = corePuffOffsets[i];
        const puffGeo = makeSmoothBlob(rPuff * S, { wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.08, scaleY: sy, scaleZ: 1.04, seed: 40 + i });
        const puff = makeMesh(`foliage_cushion_${i}`, puffGeo, i % 2 === 0 ? matLeafMain : matLeafTip);
        puff.position.set(ox * S, L.localPotYTop + oy * S, oz * S);
        crownGroup.add(puff);
        puffGeo.dispose();
    }

    const crownLeafCount = 10;
    for (let i = 0; i < crownLeafCount; i++) {
        const a = (i / crownLeafCount) * Math.PI * 2 + 0.18;
        const isInner = i % 2 === 0;
        const rBase = (isInner ? 0.034 : 0.076) * S;
        const leaf = makeMesh(`crown_leaf_${i}`, leafGeo, isInner ? matLeafTip : matLeafMain);
        const leafS = isInner ? 0.92 : 1.18;
        leaf.scale.set(leafS, leafS, leafS);
        leaf.position.set(
            Math.cos(a) * rBase,
            L.localPotYTop + (isInner ? 0.032 : 0.012) * S,
            Math.sin(a) * rBase
        );
        leaf.rotation.order = 'YXZ';
        leaf.rotation.y = -a + Math.PI * 0.5;
        leaf.rotation.x = isInner ? (0.48 + (rand() - 0.5) * 0.12) : (1.02 + (rand() - 0.5) * 0.14);
        leaf.rotation.z = (rand() - 0.5) * 0.14;
        crownGroup.add(leaf);
    }

    const blossomPositions = [];
    const fairyBulbPositions = [];

    for (let v = 0; v < L.vineCount; v++) {
        const baseA = (v / L.vineCount) * Math.PI * 2 + 0.36;
        const a = baseA + (rand() - 0.5) * 0.14;
        const ca = Math.cos(a), sa = Math.sin(a);
        const tx = -sa, tz = ca;
        const isHeroVine = (v === 0 || v === Math.floor(L.vineCount * 0.5));
        const vineLen = (isHeroVine ? 0.42 : 0.28 + (v % 3) * 0.048) * S;

        const rStart = L.rPotTop * 0.52;
        const rCrest = L.rPotTop + 0.026 * S;
        const rDrop = L.rPotBelly + 0.028 * S;
        const waveAmp = 0.020 * S;
        const waveSign = v % 2 === 0 ? 1 : -1;

        const stemPts = [
            [ca * rStart, L.localPotYTop - 0.008 * S, sa * rStart],
            [ca * rCrest, L.localPotYTop + 0.022 * S, sa * rCrest],
            [ca * rDrop + tx * waveAmp * waveSign, L.localPotYTop - vineLen * 0.30, sa * rDrop + tz * waveAmp * waveSign],
            [ca * (rDrop - 0.006 * S) - tx * waveAmp * waveSign, L.localPotYTop - vineLen * 0.64, sa * (rDrop - 0.006 * S) - tz * waveAmp * waveSign],
            [ca * (rDrop - 0.012 * S) + tx * waveAmp * 0.7 * waveSign, L.localPotYTop - vineLen, sa * (rDrop - 0.012 * S) + tz * waveAmp * 0.7 * waveSign]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.0065 * S, 0.0055 * S, 0.0048 * S, 0.0040 * S, 0.0028 * S], 14, 6, { capEnds: true });
        swayPivot.add(markNamedPart(makeMesh(`trailing_vine_stem_${v}`, stemGeo, matLeafMain)));
        stemGeo.dispose();

        const leavesOnVine = isHeroVine ? 6 : 5;
        for (let k = 0; k < leavesOnVine; k++) {
            const t = (k + 1) / (leavesOnVine + 0.35);
            const segF = t * (stemPts.length - 1);
            const idx = Math.min(stemPts.length - 2, Math.floor(segF));
            const f = segF - idx;
            const p0 = stemPts[idx], p1 = stemPts[idx + 1];
            const px = p0[0] + (p1[0] - p0[0]) * f;
            const py = p0[1] + (p1[1] - p0[1]) * f;
            const pz = p0[2] + (p1[2] - p0[2]) * f;

            const sideSign = k % 2 === 0 ? 1 : -1;
            const lScale = (0.94 - t * 0.38);
            const vLeaf = makeMesh(`vine_${v}_leaf_${k}`, leafGeo, k >= leavesOnVine - 2 ? matLeafTip : matLeafMain);
            vLeaf.scale.set(lScale, lScale, lScale);
            vLeaf.position.set(px + tx * 0.004 * S * sideSign, py, pz + tz * 0.004 * S * sideSign);
            vLeaf.rotation.order = 'YXZ';
            vLeaf.rotation.y = -a + Math.PI * 0.5 + sideSign * 0.52;
            vLeaf.rotation.x = 2.08 + (rand() - 0.5) * 0.16;
            vLeaf.rotation.z = sideSign * 0.22;
            swayPivot.add(vLeaf);

            if (k === 1 && v < 4) {
                blossomPositions.push([px + ca * 0.014 * S, py + 0.008 * S, pz + sa * 0.014 * S, a]);
            }
            if ((k === 0 || k === 2) && fairyBulbPositions.length < 6) {
                fairyBulbPositions.push([px + ca * 0.012 * S, py + 0.004 * S, pz + sa * 0.012 * S]);
            }
        }
    }
    leafGeo.dispose();

    // ---- 7. Optional Botanical Blossoms & Warm Fairy-Light Micro-Bulbs ----
    if (L.hasBlossoms) {
        const petalGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.35, seed: 71 });
        const budGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        const crownBlossoms = [
            [0.036 * S, L.localPotYTop + 0.068 * S, 0.044 * S, 0.6],
            [-0.048 * S, L.localPotYTop + 0.058 * S, -0.028 * S, 3.6]
        ];
        const allBlossoms = crownBlossoms.concat(blossomPositions.slice(0, 3));
        for (let b = 0; b < allBlossoms.length; b++) {
            const [bx, by, bz, ba] = allBlossoms[b];
            const flowerGrp = makeGroup(`botanical_blossom_${b}`);
            flowerGrp.position.set(bx, by, bz);
            flowerGrp.rotation.set(0.35, -ba + Math.PI * 0.5, 0.15);
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2;
                const petal = makeMesh(`blossom_${b}_petal_${p}`, petalGeo, matBlossom);
                petal.position.set(Math.sin(pa) * 0.012 * S, 0, Math.cos(pa) * 0.012 * S);
                petal.rotation.y = pa;
                flowerGrp.add(petal);
            }
            flowerGrp.add(makeMesh(`blossom_${b}_center`, budGeo, matBrass));
            swayPivot.add(flowerGrp);
        }
        petalGeo.dispose();
        budGeo.dispose();

        const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
        const bulbCapGeo = new THREE.CylinderGeometry(L.rBulb * 0.45, L.rBulb * 0.55, L.rBulb * 0.9, 6);
        for (let f = 0; f < fairyBulbPositions.length; f++) {
            const [fx, fy, fz] = fairyBulbPositions[f];
            const bulb = makeMesh(`fairy_light_bulb_${f}`, bulbGeo, matGlow, false);
            bulb.position.set(fx, fy, fz);
            const cap = makeMesh(`fairy_light_cap_${f}`, bulbCapGeo, matBrass, false);
            cap.position.set(fx, fy + L.rBulb * 0.95, fz);
            swayPivot.add(bulb, cap);
        }
        bulbGeo.dispose();
        bulbCapGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [0, L.ceilingY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status'],
        provides: 'prop_small'
    });
    addSocket('interior_socket', swayPivot, [0, L.localPotYTop + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([potBody, potSaucer], { name: 'col_planter_pot', type: 'capsule', parentNode: swayPivot, layer: 'prop' });
    addAutoCollider(crownGroup, { name: 'col_foliage_crown', type: 'sphere', parentNode: swayPivot, layer: 'foliage' });
    addAutoCollider(canopyMesh, { name: 'col_ceiling_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });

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