// Asset: school_chalkboard | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Freestanding reversible classroom chalkboard with tilting board pivot, sliding chalk drawer, and optional overhead lamp.

export const meta = {
    id: 'school_chalkboard',
    name: 'School Chalkboard',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['classroom_chalkboard', 'tilting_board', 'openable_drawer', 'surface_placement'],
    sceneTags: ['chalkboard', 'blackboard', 'school', 'classroom', 'campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_green', options: ['classic_green', 'vintage_slate', 'oak_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        hasOverheadLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Classroom Green', values: { colorway: 'classic_green', accentColor: '', widthSpan: 1.50, hasOverheadLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Easel', values: { colorway: 'oak_cream', accentColor: '', widthSpan: 1.20, hasOverheadLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Lecture Board', values: { colorway: 'vintage_slate', accentColor: '', widthSpan: 1.80, hasOverheadLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Session', values: { colorway: 'classic_green', accentColor: '#FF9E2C', widthSpan: 1.65, hasOverheadLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Oak Board', values: { colorway: 'oak_cream', accentColor: '#00E5FF', widthSpan: 1.50, hasOverheadLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_student_desk', 'teacher_lectern_podium', 'school_hallway_locker', 'library_bookcase_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_green', 'vintage_slate', 'oak_cream'], 'classic_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_green: { slate: '#264636', wood: '#8F5E34', frame: '#323842', brass: '#D4A24C', felt: '#C93B4B', shade: '#2D6A4F', glow: '#FF9E2C' },
        vintage_slate: { slate: '#2B313A', wood: '#6B4426', frame: '#262B33', brass: '#C89B4B', felt: '#2F6FD6', shade: '#3A414A', glow: '#FFE08A' },
        oak_cream: { slate: '#243A4A', wood: '#C89E6B', frame: '#454D59', brass: '#B8C4D0', felt: '#3B8C5A', shade: '#D4A24C', glow: '#FFF2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boardW: widthSpan * S,
        boardH: 1.00 * S,
        boardD: 0.056 * S,
        railW: 0.058 * S,
        slateThick: 0.022 * S,
        pivotY: 1.44 * S,
        postGap: 0.052 * S,
        postW: 0.062 * S,
        postD: 0.072 * S,
        postTopY: 1.58 * S,
        footLen: 0.58 * S,
        footH: 0.058 * S,
        casterH: 0.072 * S,
        rWheel: 0.030 * S,
        crossBarY: 0.38 * S,
        drawerY: 0.66 * S,
        drawerW: Math.min(0.62, widthSpan * 0.44) * S,
        drawerH: 0.095 * S,
        drawerD: 0.30 * S,
        drawerStroke: 0.20 * S,
        ledgeD: 0.088 * S,
        ledgeH: 0.028 * S,
        maxTiltRad: (30 * Math.PI) / 180,
        smooth: roleProfile.smoothness || 2.45
    });

    const postX = L.boardW * 0.5 + L.postGap + L.postW * 0.5;
    const innerW = L.boardW - L.railW * 2;
    const innerH = L.boardH - L.railW * 2;

    const matSlate = makeMat('mat_chalkboard_slate', 'primary_surface', {
        color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_chalkboard_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_chalkboard_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_chalkboard_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matShade = makeMat('mat_chalkboard_shade', 'secondary_trim', {
        color: pal.shade, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.75
    });
    const matFelt = makeMat('mat_chalkboard_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_chalkboard_rubber', 'secondary_trim', {
        color: '#2B2F36', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matChalkWhite = makeMat('mat_chalk_white', 'secondary_trim', { color: '#F5F2E8', roughness: 0.88, metalness: 0.0 });
    const matChalkYellow = makeMat('mat_chalk_yellow', 'secondary_trim', { color: '#F7D969', roughness: 0.88, metalness: 0.0 });
    const matChalkPink = makeMat('mat_chalk_pink', 'secondary_trim', { color: '#F497A9', roughness: 0.88, metalness: 0.0 });
    const matChalkBlue = makeMat('mat_chalk_blue', 'secondary_trim', { color: '#8ED6FA', roughness: 0.88, metalness: 0.0 });
    const matGlow = makeMat('mat_chalkboard_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalFront = makeCanvasDecal('mat_chalk_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(248, 245, 232, 0.28)';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = 'rgba(248, 245, 232, 0.90)';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MATH & GEOMETRY', 38, 68, w - 76);
        ctx.beginPath();
        ctx.moveTo(38, 84);
        ctx.lineTo(w - 38, 84);
        ctx.strokeStyle = 'rgba(248, 245, 232, 0.55)';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.strokeStyle = '#F7D969';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(64, 340);
        ctx.lineTo(220, 340);
        ctx.lineTo(64, 175);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeRect(64, 316, 24, 24);

        ctx.fillStyle = '#F7D969';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('a', 36, 265, 30);
        ctx.fillText('b', 136, 376, 30);
        ctx.fillText('c', 155, 245, 30);

        ctx.fillStyle = 'rgba(248, 245, 232, 0.92)';
        ctx.font = 'bold 36px serif';
        ctx.fillText('a² + b² = c²', 265, 175, w - 295);
        ctx.fillStyle = '#8ED6FA';
        ctx.font = 'bold 32px serif';
        ctx.fillText('E = mc²', 265, 245, w - 295);
        ctx.fillStyle = '#F497A9';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('Area = ½ × b × h', 265, 315, w - 295);

        ctx.fillStyle = 'rgba(245, 242, 232, 0.12)';
        ctx.beginPath();
        ctx.ellipse(370, 415, 90, 26, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(248, 245, 232, 0.78)';
        ctx.font = '24px sans-serif';
        ctx.fillText('Homework: Ch. 4 #1-12', 44, 442, w - 88);
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0, transparent: true });

    const decalBack = makeCanvasDecal('mat_chalk_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(248, 245, 232, 0.25)';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = 'rgba(248, 245, 232, 0.88)';
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText('WEEKLY SCHEDULE', 38, 66, w - 76);

        ctx.strokeStyle = 'rgba(248, 245, 232, 0.45)';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 4; i++) {
            const y = 115 + i * 76;
            ctx.beginPath();
            ctx.moveTo(38, y);
            ctx.lineTo(w - 38, y);
            ctx.stroke();
        }
        ctx.fillStyle = '#8ED6FA';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('09:00  Mathematics', 48, 162, w - 96);
        ctx.fillStyle = '#F7D969';
        ctx.fillText('11:00  Science Lab', 48, 238, w - 96);
        ctx.fillStyle = '#F497A9';
        ctx.fillText('14:00  Art & Design', 48, 314, w - 96);
        ctx.fillStyle = 'rgba(248, 245, 232, 0.82)';
        ctx.fillText('16:00  Robotics Club', 48, 390, w - 96);
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chalkboard_slate) matByName.mat_chalkboard_slate.color.set(p.slate);
        if (matByName.mat_chalkboard_wood) matByName.mat_chalkboard_wood.color.set(p.wood);
        if (matByName.mat_chalkboard_frame) matByName.mat_chalkboard_frame.color.set(p.frame);
        if (matByName.mat_chalkboard_brass) matByName.mat_chalkboard_brass.color.set(p.brass);
        if (matByName.mat_chalkboard_felt) matByName.mat_chalkboard_felt.color.set(p.felt);
        if (matByName.mat_chalkboard_shade) matByName.mat_chalkboard_shade.color.set(p.shade);
        if (matByName.mat_chalkboard_glow) {
            matByName.mat_chalkboard_glow.color.set(g);
            setDayEmissive(matByName.mat_chalkboard_glow, g, 0.22);
            setNightEmissive(matByName.mat_chalkboard_glow, g, 1.65);
        }
    });

    const wheelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rWheel * 0.82, -0.014 * S], [L.rWheel, -0.008 * S],
        [L.rWheel, 0.008 * S], [L.rWheel * 0.82, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const hubCapGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rWheel * 0.42, -0.016 * S], [L.rWheel * 0.42, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.032 * S, 0.028 * S],
        [0.036 * S, 0.044 * S], [0.024 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.014 * S], [0.020 * S, 0.032 * S],
        [0.026 * S, 0.052 * S], [0.016 * S, 0.068 * S], [0, 0.074 * S]
    ], 12);

    const postH = L.postTopY - (L.casterH + L.footH * 0.5);
    const postCenterY = L.casterH + L.footH * 0.5 + postH * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * postX;

        const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.35, L.footH, L.footLen, 0.014 * S, 2, L.smooth)), matFrame));
        foot.position.set(sx, L.casterH + L.footH * 0.5, 0);
        animGroup.add(foot);

        const post = markNamedPart(makeMesh(`stand_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014 * S, 2, L.smooth)), matWood));
        post.position.set(sx, postCenterY, 0);
        animGroup.add(post);

        const collar = makeMesh(`stand_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.08 * S, L.postD + 0.018 * S, 0.010 * S, 2, L.smooth)), matFrame);
        collar.position.set(sx, L.casterH + L.footH + 0.03 * S, 0);
        animGroup.add(collar);

        const finial = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sx, L.postTopY - 0.008 * S, 0);
        animGroup.add(finial);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cz = sz * (L.footLen * 0.5 - 0.065 * S);
            const fork = makeMesh(`caster_fork_${tag}_${zTag}`, makeRoundedBox(0.034 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, 2.5), matFrame);
            fork.position.set(sx, L.rWheel + 0.026 * S, cz);
            const wheel = makeMesh(`caster_wheel_${tag}_${zTag}`, wheelGeo, matRubber);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(sx, L.rWheel, cz);
            const cap = makeMesh(`caster_hub_${tag}_${zTag}`, hubCapGeo, matBrass);
            cap.rotation.z = Math.PI * 0.5;
            cap.position.set(sx, L.rWheel, cz);
            animGroup.add(fork, wheel, cap);

            makeStrutBetween(`stand_foot_brace_${tag}_${zTag}`,
                [sx, L.casterH + L.footH * 0.7, sz * (L.footLen * 0.36)],
                [sx, L.casterH + L.footH + 0.24 * S, sz * 0.02 * S],
                0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const trunnion = makeMesh(`board_trunnion_${tag}`, makeRoundedBox(L.postGap + 0.042 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4), matBrass);
        trunnion.position.set(sx - sgn * (L.postW * 0.5 + L.postGap * 0.5), L.pivotY, 0);
        const knob = markNamedPart(makeMesh(`lock_knob_${tag}`, knobGeo, matBrass));
        knob.rotation.z = -sgn * Math.PI * 0.5;
        knob.position.set(sx + sgn * (L.postW * 0.5 - 0.006 * S), L.pivotY, 0);
        animGroup.add(trunnion, knob);
    }
    wheelGeo.dispose(); hubCapGeo.dispose(); knobGeo.dispose(); finialGeo.dispose();

    const lowerBarW = postX * 2 - L.postW * 0.6;
    const lowerBar = markNamedPart(makeMesh('stand_lower_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(lowerBarW, 0.052 * S, 0.052 * S, 0.010 * S, 2, L.smooth)), matFrame));
    lowerBar.position.set(0, L.crossBarY, 0);
    const upperShelfBar = markNamedPart(makeMesh('stand_drawer_beam', bakeConvexEdgeHighlight(makeRoundedBox(lowerBarW, 0.048 * S, 0.056 * S, 0.010 * S, 2, L.smooth)), matWood));
    upperShelfBar.position.set(0, L.drawerY + L.drawerH * 0.5 + 0.022 * S, 0);
    animGroup.add(lowerBar, upperShelfBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`stand_diag_brace_${tag}`,
            [sgn * (postX - L.postW * 0.3), L.crossBarY, 0],
            [sgn * (postX - 0.28 * S), L.drawerY + L.drawerH * 0.5 + 0.02 * S, 0],
            0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
        );
    }

    const drawerHousing = markNamedPart(makeMesh('supply_drawer_housing', makeRecessedPanel(L.drawerW + 0.048 * S, L.drawerH + 0.036 * S, L.drawerD + 0.03 * S, 0.022 * S, L.drawerD * 0.92, 0.008 * S, { upAxis: '+z' }), matWood));
    drawerHousing.position.set(0, L.drawerY, -0.01 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, L.drawerD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('supply_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const rChalk = 0.0065 * S;
    const chalkGeo = makeLatheProfile([[0, 0], [rChalk, 0], [rChalk, 0.072 * S], [0, 0.072 * S]], 8);
    const chalkMats = [matChalkWhite, matChalkYellow, matChalkPink, matChalkBlue];
    for (let i = 0; i < 4; i++) {
        const stick = makeMesh(`drawer_chalk_${i + 1}`, chalkGeo, chalkMats[i]);
        stick.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.14, Math.PI * 0.5 + (rand() - 0.5) * 0.10);
        stick.position.set((-0.12 + i * 0.078) * S, -L.drawerH * 0.22, -L.drawerD * 0.44 + (rand() - 0.5) * 0.02 * S);
        drawerOff.add(stick);
    }

    const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'board_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: openAmount
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [openAmount * L.maxTiltRad, 0, 0] });

    const slateCore = markNamedPart(makeMesh('chalkboard_slate_core', makeRoundedBox(innerW + 0.024 * S, innerH + 0.024 * S, L.slateThick, 0.005 * S, 1, 2.6), matSlate));
    boardOff.add(slateCore);

    const railTop = markNamedPart(makeMesh('board_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railW, L.boardD, 0.012 * S, 2, L.smooth)), matWood));
    railTop.position.set(0, L.boardH * 0.5 - L.railW * 0.5, 0);
    const railBot = markNamedPart(makeMesh('board_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railW, L.boardD, 0.012 * S, 2, L.smooth)), matWood));
    railBot.position.set(0, -L.boardH * 0.5 + L.railW * 0.5, 0);
    boardOff.add(railTop, railBot);

    const sideRailH = L.boardH - L.railW * 2 + 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railSide = markNamedPart(makeMesh(`board_frame_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW, sideRailH, L.boardD, 0.012 * S, 2, L.smooth)), matWood));
        railSide.position.set(sgn * (L.boardW * 0.5 - L.railW * 0.5), 0, 0);
        boardOff.add(railSide);
    }

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const brk = makeMesh(`board_corner_bracket_${cTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, L.boardD + 0.012 * S, 0.008 * S, 1, 2.4)), matBrass);
            brk.position.set(sx * (L.boardW * 0.5 - 0.032 * S), sy * (L.boardH * 0.5 - 0.032 * S), 0);
            boardOff.add(brk);
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`board_rivet_${cTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.boardW * 0.5 - 0.032 * S), sy * (L.boardH * 0.5 - 0.032 * S), sz * (L.boardD * 0.5 + 0.006 * S));
                boardOff.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    mountSurfaceDecal('chalk_writing_front', slateCore, decalFront, [innerW * 0.90, innerH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, parent: boardOff
    });
    mountSurfaceDecal('chalk_writing_back', slateCore, decalBack, [innerW * 0.90, innerH * 0.88], {
        face: '-z', surfaceOffset: 0.0045, parent: boardOff
    });

    const ledgeY = -L.boardH * 0.5 + L.railW * 0.32;
    const ledgeZ = L.boardD * 0.5 + L.ledgeD * 0.5 - 0.010 * S;
    const chalkLedge = markNamedPart(makeMesh('board_chalk_ledge', makeRecessedPanel(L.boardW - 0.14 * S, L.ledgeH, L.ledgeD, 0.012 * S, L.ledgeH * 0.58, 0.005 * S, { upAxis: '+y' }), matWood));
    chalkLedge.position.set(0, ledgeY, ledgeZ);
    boardOff.add(chalkLedge);

    const eraserX = -L.boardW * 0.24;
    const eraserWood = markNamedPart(makeMesh('chalk_eraser_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.024 * S, 0.048 * S, 0.007 * S, 2, L.smooth)), matWood));
    eraserWood.position.set(eraserX, ledgeY + 0.022 * S, ledgeZ + 0.002 * S);
    eraserWood.rotation.y = (rand() - 0.5) * 0.08;
    const eraserFelt = makeMesh('chalk_eraser_felt', makeRoundedBox(0.130 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5), matFelt);
    eraserFelt.position.set(eraserX, ledgeY + 0.006 * S, ledgeZ + 0.002 * S);
    eraserFelt.rotation.y = eraserWood.rotation.y;
    boardOff.add(eraserWood, eraserFelt);

    for (let i = 0; i < 3; i++) {
        const ledgeStick = makeMesh(`ledge_chalk_${i + 1}`, chalkGeo, chalkMats[i]);
        ledgeStick.rotation.set(Math.PI * 0.5, 0.04 * (i - 1), Math.PI * 0.5 + (rand() - 0.5) * 0.06);
        ledgeStick.position.set((0.08 + i * 0.105) * S, ledgeY + 0.007 * S, ledgeZ + 0.004 * S);
        boardOff.add(ledgeStick);
    }
    chalkGeo.dispose();

    if (hasOverheadLamp) {
        const lampBarY = L.pivotY + L.boardH * 0.5 + 0.15 * S;
        const lampBarZ = 0.20 * S;
        const lampHalfW = L.boardW * 0.26;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * postX;
            const armGeo = makeTaperedTube([
                [sx, L.postTopY - 0.02 * S, 0],
                [sx, lampBarY + 0.02 * S, 0.03 * S],
                [sgn * (lampHalfW + 0.06 * S), lampBarY + 0.05 * S, lampBarZ * 0.68],
                [sgn * lampHalfW, lampBarY, lampBarZ]
            ], [0.012 * S, 0.011 * S, 0.010 * S, 0.010 * S], 14, 8);
            const armMesh = markNamedPart(makeMesh(`lamp_arm_${tag}`, armGeo, matBrass));
            animGroup.add(armMesh);
            armGeo.dispose();
        }

        const shadeW = lampHalfW * 2 + 0.14 * S;
        const shadeMesh = markNamedPart(makeMesh('overhead_lamp_shade', bakeConvexEdgeHighlight(makeRoundedBox(shadeW, 0.058 * S, 0.095 * S, 0.022 * S, 2, 2.3)), matShade));
        shadeMesh.position.set(0, lampBarY + 0.005 * S, lampBarZ);
        shadeMesh.rotation.x = 0.26;

        const rBulb = 0.016 * S;
        const bulbGeo = makeLatheProfile([
            [0, -shadeW * 0.42], [rBulb, -shadeW * 0.42], [rBulb, shadeW * 0.42], [0, shadeW * 0.42]
        ], 10);
        const bulbMesh = markNamedPart(makeMesh('overhead_lamp_bulb', bulbGeo, matGlow, false));
        bulbMesh.rotation.z = Math.PI * 0.5;
        bulbMesh.position.set(0, lampBarY - 0.014 * S, lampBarZ - 0.008 * S);
        animGroup.add(shadeMesh, bulbMesh);
        bulbGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.drawerY + L.drawerH * 0.5 + 0.046 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', boardOff, [0, L.boardH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_school_chalkboard', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}