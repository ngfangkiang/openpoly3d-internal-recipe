// Asset: modular_tile_step | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular dungeon stone step tile with optional sloped side curbs and wrought-iron guide lanterns.
export const meta = {
    id: 'modular_tile_step',
    name: 'Modular Stone Tile Step',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_steps', 'tiling_floor'],
    sceneTags: ['dungeon', 'stairs', 'steps', 'tile', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepHeight: { type: 'number', group: 'proportion', default: 0.8, min: 0.6, max: 1.2, step: 0.2 },
        stepCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSideCurbs: { type: 'boolean', group: 'structure', default: true },
        hasGuideLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Curbed Steps', values: { colorway: 'crypt_slate', accentColor: '', stepHeight: 0.8, stepCount: 4, hasSideCurbs: true, hasGuideLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Bare 3-Step', values: { colorway: 'crypt_slate', accentColor: '', stepHeight: 0.6, stepCount: 3, hasSideCurbs: false, hasGuideLanterns: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Stair', values: { colorway: 'sandstone_keep', accentColor: '', stepHeight: 1.2, stepCount: 5, hasSideCurbs: true, hasGuideLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Steps', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', stepHeight: 1.0, stepCount: 4, hasSideCurbs: true, hasGuideLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Open Stair', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', stepHeight: 1.0, stepCount: 5, hasSideCurbs: false, hasGuideLanterns: true, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'dungeon_floor_tile', 'dungeon_corner_pillar', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepHeight = clamp(options.stepHeight, 0.6, 1.2, 0.8);
    const stepCount = clampInt(options.stepCount, 3, 5, 4);
    const hasSideCurbs = options.hasSideCurbs !== undefined ? Boolean(options.hasSideCurbs) : true;
    const hasGuideLanterns = options.hasGuideLanterns !== undefined ? Boolean(options.hasGuideLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stepHeight, stepCount, hasSideCurbs, hasGuideLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', tread: '#7A8390', trim: '#4B525F', iron: '#353C46', brass: '#CFA04A', glow: '#FF9E2C' },
        sandstone_keep: { stone: '#C4A87E', tread: '#D5BC94', trim: '#8E7554', iron: '#3A3E46', brass: '#D4A24C', glow: '#FF9E2C' },
        mossy_ruin: { stone: '#5F6E64', tread: '#6F8074', trim: '#445249', iron: '#2F363D', brass: '#B59B56', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepHVal = stepHeight / stepCount;
    const treadHVal = Math.min(0.046, stepHVal * 0.28);
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        totalH: stepHeight,
        steps: stepCount,
        stepH: stepHVal,
        stepD: 2.0 / stepCount,
        treadH: treadHVal,
        riserH: stepHVal - treadHVal,
        nosing: 0.016,
        rearInset: 0.016,
        curbX: 0.88,
        curbThick: 0.18,
        curbExtraH: 0.14,
        pierW: 0.21,
        pierExtraH: 0.26,
        hasSideCurbs,
        hasGuideLanterns,
        smooth: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.totalH + (L.hasSideCurbs ? L.pierExtraH + 0.12 : 0.05)];
    const matStone = makeMat('mat_step_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange, weathering: roleProfile.weatheringPreset
    });
    const matTread = makeMat('mat_step_tread', 'stone_mineral', {
        color: pal.tread, roughness: 0.82, metalness: 0.03, aoYRange: aoRange, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_step_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, aoYRange: aoRange, microKind: 'stone'
    });
    const matIron = makeMat('mat_step_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_step_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_step_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matLandingDecal = makeCanvasDecal('mat_step_landing_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(34, 38, 46, 0.62)';
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.strokeStyle = 'rgba(207, 160, 74, 0.55)';
        ctx.lineWidth = Math.max(3, w * 0.012);
        ctx.strokeRect(w * 0.13, h * 0.22, w * 0.74, h * 0.56);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.18;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx + r * 0.78, cy);
        ctx.lineTo(cx, cy + r);
        ctx.lineTo(cx - r * 0.78, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.32, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_step_stone) matByName.mat_step_stone.color.set(p.stone);
        if (matByName.mat_step_tread) matByName.mat_step_tread.color.set(p.tread);
        if (matByName.mat_step_trim) matByName.mat_step_trim.color.set(p.trim);
        if (matByName.mat_step_iron) matByName.mat_step_iron.color.set(p.iron);
        if (matByName.mat_step_brass) matByName.mat_step_brass.color.set(p.brass);
        if (matByName.mat_step_glow) {
            matByName.mat_step_glow.color.set(g);
            setDayEmissive(matByName.mat_step_glow, g, 0.35);
            setNightEmissive(matByName.mat_step_glow, g, 1.55);
        }
    });

    // Primary stepped slabs: non-overlapping vertical courses with flat x = +-1.000m mating faces
    const zBack = -L.tileD * 0.5 + L.rearInset;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.022, 0.052, 0.005, 1, 2.5));
    const rivetGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.008, 6);
    let topTreadMesh = null;

    for (let i = 0; i < L.steps; i++) {
        const idx = i + 1;
        const yBase = i * L.stepH;
        const zFrontTread = L.tileD * 0.5 - i * L.stepD;
        const zFrontRiser = zFrontTread - L.nosing;
        const riserD = zFrontRiser - zBack;
        const treadD = zFrontTread - zBack;

        const riserGeo = makeRoundedBox(L.tileW, L.riserH, riserD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        const riserMesh = markNamedPart(makeMesh(`step_riser_${idx}`, riserGeo, matStone));
        riserMesh.position.set(0, yBase + L.riserH * 0.5, (zFrontRiser + zBack) * 0.5);
        animGroup.add(riserMesh);
        riserGeo.dispose();

        const treadGeo = makeRoundedBox(L.tileW, L.treadH, treadD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
        const treadMesh = markNamedPart(makeMesh(`step_tread_${idx}`, treadGeo, matTread));
        treadMesh.position.set(0, yBase + L.riserH + L.treadH * 0.5, (zFrontTread + zBack) * 0.5);
        animGroup.add(treadMesh);
        treadGeo.dispose();
        if (i === L.steps - 1) topTreadMesh = treadMesh;

        // Exposed tread runner inlay (embedded 4mm, proud 8mm — zero coplanar overlap)
        const zExposedEnd = i < L.steps - 1 ? (L.tileD * 0.5 - (i + 1) * L.stepD) : zBack;
        const zExposedMid = (zFrontTread + zExposedEnd) * 0.5;
        const exposedD = zFrontTread - zExposedEnd;
        const runnerW = L.hasSideCurbs ? 0.92 : 1.18;
        const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerW, 0.012, Math.max(0.14, exposedD * 0.52), 0.004, 1, 2.4));
        const runnerMesh = makeMesh(`step_runner_${idx}`, runnerGeo, matTrim);
        runnerMesh.position.set(0, (i + 1) * L.stepH + 0.002, zExposedMid);
        animGroup.add(runnerMesh);
        runnerGeo.dispose();

        // Chiseled ashlar relief block on riser face (within nosing overhang)
        const ashlarX = (i % 2 === 0 ? -1 : 1) * (0.28 + rand() * 0.14);
        const ashlarGeo = makeRoundedBox(0.32, Math.min(0.088, L.riserH * 0.58), 0.014, 0.004, 1, 2.4);
        const ashlarMesh = makeMesh(`step_ashlar_${idx}`, ashlarGeo, matTrim);
        ashlarMesh.position.set(ashlarX, yBase + L.riserH * 0.52, zFrontRiser + 0.004);
        animGroup.add(ashlarMesh);
        ashlarGeo.dispose();

        // Iron nosing corner clamps + chunky rivets
        const clampX = L.hasSideCurbs ? 0.66 : 0.82;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(`step_clamp_${tag}_${idx}`, clampGeo, matIron);
            clampMesh.position.set(sgn * clampX, (i + 1) * L.stepH - 0.003, zFrontTread - 0.030);
            animGroup.add(clampMesh);

            const rivet = makeMesh(`step_rivet_${tag}_${idx}`, rivetGeo, matBrass);
            rivet.position.set(sgn * clampX, (i + 1) * L.stepH + 0.010, zFrontTread - 0.030);
            animGroup.add(rivet);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // Carved stone emblem decal on upper landing tread
    if (topTreadMesh) {
        mountSurfaceDecal('landing_rune_decal', topTreadMesh, matLandingDecal, [0.56, 0.26], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [0, 0]
        });
    }

    // Rear masonry buttresses, lintel, tie-plates & ashlar blocks (strictly inside z >= -0.998m for back_34 polish)
    const buttressH = Math.max(0.32, L.totalH - 0.06);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, buttressH, 0.022, 0.006, 1, 2.5));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.12, 0.014, 0.004, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.016, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * 0.64, buttressH * 0.5, zBack - 0.003);
        animGroup.add(buttress);

        const tiePlate = makeMesh(`rear_tie_plate_${tag}`, tiePlateGeo, matIron);
        tiePlate.position.set(sgn * 0.30, L.totalH * 0.52, zBack - 0.005);
        animGroup.add(tiePlate);

        const bolt = makeMesh(`rear_tie_bolt_${tag}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sgn * 0.30, L.totalH * 0.52, zBack - 0.008);
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    tiePlateGeo.dispose();
    boltGeo.dispose();

    const rearLintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.06, 0.095, 0.018, 0.005, 1, 2.5));
    const rearLintel = markNamedPart(makeMesh('rear_lintel_beam', rearLintelGeo, matTrim));
    rearLintel.position.set(0, L.totalH - 0.095, zBack - 0.003);
    animGroup.add(rearLintel);
    rearLintelGeo.dispose();

    const rearAshlarGeo = makeRoundedBox(0.28, 0.12, 0.016, 0.005, 1, 2.4);
    for (const [ri, rx, ry] of [[1, -0.14, L.totalH * 0.28], [2, 0.18, L.totalH * 0.72]]) {
        const ra = makeMesh(`rear_ashlar_${ri}`, rearAshlarGeo, matStone);
        ra.position.set(rx, ry, zBack - 0.002);
        animGroup.add(ra);
    }
    rearAshlarGeo.dispose();

    // Optional sloped side cheek walls & corner newel piers (strictly inset |x| <= 0.990m)
    if (L.hasSideCurbs) {
        const cheekPts = [
            [-0.95, 0.0],
            [0.95, 0.0],
            [0.95, L.stepH + L.curbExtraH],
            [-0.95, L.totalH + L.curbExtraH]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.curbThick, 0.012, {
            axis: 'x', cornerRadius: 0.012, bevelSegments: 2
        }));
        const frontPierH = L.stepH + L.pierExtraH;
        const rearPierH = L.totalH + L.pierExtraH;
        const frontPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, frontPierH, L.pierW, 0.012, 2, 2.5));
        const rearPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, rearPierH, L.pierW, 0.012, 2, 2.5));
        const capGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.145, 0.0],
            [0.152, 0.022],
            [0.112, 0.048],
            [0.032, 0.088],
            [0.0, 0.098]
        ], 4);
        capGeo.rotateY(Math.PI * 0.25);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = markNamedPart(makeMesh(`side_curb_${tag}`, cheekGeo, matTrim));
            cheek.position.set(sgn * L.curbX, 0, 0);
            animGroup.add(cheek);

            const frontPier = markNamedPart(makeMesh(`newel_front_${tag}`, frontPierGeo, matStone));
            frontPier.position.set(sgn * L.curbX, frontPierH * 0.5, 0.86);
            animGroup.add(frontPier);

            const rearPier = markNamedPart(makeMesh(`newel_rear_${tag}`, rearPierGeo, matStone));
            rearPier.position.set(sgn * L.curbX, rearPierH * 0.5, -0.86);
            animGroup.add(rearPier);

            const rearCap = makeMesh(`newel_rear_cap_${tag}`, capGeo, matTrim);
            rearCap.position.set(sgn * L.curbX, rearPierH - 0.008, -0.86);
            animGroup.add(rearCap);

            if (!L.hasGuideLanterns) {
                const frontCap = makeMesh(`newel_front_cap_${tag}`, capGeo, matTrim);
                frontCap.position.set(sgn * L.curbX, frontPierH - 0.008, 0.86);
                animGroup.add(frontCap);
            }
        }
        cheekGeo.dispose();
        frontPierGeo.dispose();
        rearPierGeo.dispose();
        capGeo.dispose();
    }

    // Optional wrought-iron guide lanterns on front piers or step bollards
    if (L.hasGuideLanterns) {
        const lanternBaseY = L.hasSideCurbs ? (L.stepH + L.pierExtraH) : (L.stepH + 0.14);
        const lanternX = L.hasSideCurbs ? L.curbX : 0.85;
        const lanternZ = L.hasSideCurbs ? 0.86 : 0.84;

        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.11, 0.010, 1, 2.5));
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.036, 0.15, 0.008, 1, 2.5));
        const barGeo = makeRoundedBox(0.018, 0.155, 0.018, 0.004, 1, 2.4);
        const hoodGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.118, 0.0],
            [0.124, 0.020],
            [0.088, 0.052],
            [0.028, 0.098],
            [0.0, 0.114]
        ], 4);
        hoodGeo.rotateY(Math.PI * 0.25);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            if (!L.hasSideCurbs) {
                const bollard = markNamedPart(makeMesh(`lantern_bollard_${tag}`, bollardGeo, matIron));
                bollard.position.set(sgn * lanternX, L.stepH + 0.068, lanternZ);
                animGroup.add(bollard);
            }
            const plinth = markNamedPart(makeMesh(`lantern_plinth_${tag}`, plinthGeo, matIron));
            plinth.position.set(sgn * lanternX, lanternBaseY + 0.010, lanternZ);
            animGroup.add(plinth);

            for (let ci = 0; ci < 4; ci++) {
                const sx = ci < 2 ? -1 : 1;
                const sz = ci % 2 === 0 ? -1 : 1;
                const bar = makeMesh(`lantern_bar_${tag}_${ci + 1}`, barGeo, matIron);
                bar.position.set(sgn * lanternX + sx * 0.054, lanternBaseY + 0.102, lanternZ + sz * 0.054);
                animGroup.add(bar);
            }

            const core = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false));
            core.position.set(sgn * lanternX, lanternBaseY + 0.102, lanternZ);
            animGroup.add(core);

            const hood = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matBrass));
            hood.position.set(sgn * lanternX, lanternBaseY + 0.172, lanternZ);
            animGroup.add(hood);
        }
        bollardGeo.dispose();
        plinthGeo.dispose();
        barGeo.dispose();
        hoodGeo.dispose();
        coreGeo.dispose();
    }

    // Standard 2m modular snap sockets + landing placement anchor
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, L.totalH, -L.tileD * 0.5 + L.stepD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical colliders: solid lower plinth + smooth sloped ramp OBB for walk-up physics
    const rampAngle = Math.atan2(L.totalH, L.tileD);
    const rampLen = Math.hypot(L.tileD, L.totalH);
    addCollider({
        name: 'col_step_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.25, -L.tileD * 0.12],
        halfExtents: [1.0, L.totalH * 0.25, L.tileD * 0.38],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_step_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.5 - 0.04, 0],
        rot: [rampAngle, 0, 0],
        halfExtents: [1.0, 0.06, rampLen * 0.5],
        layer: 'architecture'
    });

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