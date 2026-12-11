// Asset: drafting_blueprint_table | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Sculpted A-frame architectural drafting table with tilting board, telescoping stays, flat-file drawer, 512px blueprint decal, and clamp lamp.

export const meta = {
    id: 'drafting_blueprint_table',
    name: 'Drafting Blueprint Table',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'tilting_board', 'openable_drawer', 'surface_placement'],
    sceneTags: ['drafting', 'blueprint', 'table', 'desk', 'architect', 'studio', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'architect_oak', options: ['architect_oak', 'blueprint_slate', 'atelier_walnut'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.44, min: 1.18, max: 1.70, step: 0.10 },
        hasLampAndRolls: { type: 'boolean', group: 'structure', default: true },
        boardTilt: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Architect Table', values: { colorway: 'architect_oak', widthSpan: 1.44, hasLampAndRolls: true, boardTilt: 0.3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Table', values: { colorway: 'blueprint_slate', widthSpan: 1.18, hasLampAndRolls: false, boardTilt: 0.0, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Master Blueprint Station', values: { colorway: 'atelier_walnut', widthSpan: 1.70, hasLampAndRolls: true, boardTilt: 0.8, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Drafting', values: { colorway: 'blueprint_slate', widthSpan: 1.44, hasLampAndRolls: true, boardTilt: 0.4, openAmount: 0.3, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Flat Layout Desk', values: { colorway: 'atelier_walnut', widthSpan: 1.54, hasLampAndRolls: false, boardTilt: 0.0, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['architect_drafting_stool', 'blueprint_tube_rack', 'studio_flat_file_cabinet', 'articulated_task_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['architect_oak', 'blueprint_slate', 'atelier_walnut'], 'architect_oak');
    const widthSpan = clamp(options.widthSpan, 1.18, 1.70, 1.44);
    const hasLampAndRolls = options.hasLampAndRolls !== undefined ? Boolean(options.hasLampAndRolls) : true;
    const boardTilt = clamp(options.boardTilt, 0.0, 1.0, 0.3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasLampAndRolls, boardTilt, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        architect_oak: { board: '#E2C285', wood: '#9C6B3F', frame: '#3A414A', brass: '#D4A24C', rubber: '#262A30', paper: '#EEF5FB', acrylic: '#00E5FF', glow: '#FF9E2C', bpBg: '#124E89' },
        blueprint_slate: { board: '#D6DDE6', wood: '#525964', frame: '#272C35', brass: '#B8C4D0', rubber: '#1F2329', paper: '#F4F8FC', acrylic: '#FF9E2C', glow: '#FFF0B8', bpBg: '#0E3B6E' },
        atelier_walnut: { board: '#B88958', wood: '#6E4726', frame: '#2E333B', brass: '#D9A74A', rubber: '#242220', paper: '#FFF6E5', acrylic: '#48D1CC', glow: '#FFAE42', bpBg: '#164A7A' }
    };
    const pal = PALETTES[colorway] || PALETTES.architect_oak;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        boardW: widthSpan * S,
        boardD: 0.82 * S,
        boardThick: 0.042 * S,
        boardPivotY: 0.75 * S,
        boardPivotZ: 0.14 * S,
        boardFrontZ: 0.27 * S,
        boardRearZ: -0.55 * S,
        legX: (widthSpan * 0.5 - 0.18) * S,
        sledLen: 0.68 * S,
        sledW: 0.068 * S,
        sledH: 0.044 * S,
        drawerW: Math.min(0.76, widthSpan * 0.54) * S,
        drawerH: 0.092 * S,
        drawerD: 0.46 * S,
        drawerY: 0.49 * S,
        drawerFrontZ: 0.18 * S,
        drawerStroke: 0.30 * S,
        maxTiltDeg: 38,
        bpW: (widthSpan * 0.68) * S,
        bpD: 0.56 * S,
        rKnob: 0.028 * S,
        rRoll: 0.030 * S
    });

    const matBoard = makeMat('mat_draft_board', 'primary_surface', { color: pal.board, roughness: 0.62, metalness: 0.02, microKind: 'wood' });
    const matWood = makeMat('mat_draft_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matFrame = makeMat('mat_draft_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, weathering: 'subtle' });
    const matBrass = makeMat('mat_draft_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_draft_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber' });
    const matPaper = makeMat('mat_draft_paper', 'cloth_accent', { color: pal.paper, roughness: 0.82, metalness: 0.0 });
    const matAcrylic = makeMat('mat_draft_acrylic', 'glass_clear', { color: pal.acrylic, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.58, depthWrite: false });
    const matGlow = makeMat('mat_draft_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });

    const matBlueprintDecal = makeCanvasDecal('mat_blueprint_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bpBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(210, 240, 255, 0.16)';
        ctx.lineWidth = 1;
        for (let x = 24; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = 24; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        ctx.strokeStyle = '#E6F7FF';
        ctx.lineWidth = 3;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        // Architectural floorplan + mechanical gear elevation
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(48, 48, 196, 148);
        ctx.beginPath(); ctx.moveTo(48, 118); ctx.lineTo(244, 118); ctx.moveTo(146, 48); ctx.lineTo(146, 196); ctx.stroke();
        ctx.beginPath(); ctx.arc(146, 118, 34, 0, Math.PI * 2); ctx.stroke();
        // Side isometric tower & gear wheel
        const cx = 356, cy = 148;
        ctx.beginPath(); ctx.arc(cx, cy, 54, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24);
            ctx.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
            ctx.stroke();
        }
        // Lower elevation profile
        ctx.strokeStyle = '#B8E8FF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(48, 286); ctx.lineTo(260, 286); ctx.lineTo(260, 232); ctx.lineTo(190, 232);
        ctx.lineTo(165, 212); ctx.lineTo(86, 212); ctx.lineTo(68, 236); ctx.lineTo(48, 236); ctx.closePath();
        ctx.stroke();
        // Dimension ticks
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(48, 304); ctx.lineTo(260, 304); ctx.stroke();
        ctx.setLineDash([]);
        // Title block
        ctx.fillStyle = 'rgba(8, 34, 64, 0.65)';
        ctx.fillRect(306, 282, 180, 76);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.strokeRect(306, 282, 180, 76);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('OPENPOLY STUDIO', 318, 308, 156);
        ctx.font = '12px monospace';
        ctx.fillStyle = '#B8E8FF';
        ctx.fillText('DWG NO. A-104  1:50', 318, 330, 156);
        ctx.fillText('REV 1.0 // APPROVED', 318, 348, 156);
    }, { width: 512, height: 384, transparent: false, roughness: 0.78, metalness: 0.0, fallbackColor: pal.bpBg });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.architect_oak;
        if (matByName.mat_draft_board) matByName.mat_draft_board.color.set(p.board);
        if (matByName.mat_draft_wood) matByName.mat_draft_wood.color.set(p.wood);
        if (matByName.mat_draft_frame) matByName.mat_draft_frame.color.set(p.frame);
        if (matByName.mat_draft_brass) matByName.mat_draft_brass.color.set(p.brass);
        if (matByName.mat_draft_acrylic) matByName.mat_draft_acrylic.color.set(p.acrylic);
        if (matByName.mat_draft_glow) {
            matByName.mat_draft_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_draft_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_draft_glow, p.glow, 1.65);
        }
    });

    // ---- 1. Heavy A-Frame Trestle Base & Rear Modesty Panel ----
    const padGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const knobGeo = makeLatheProfile([[0, 0], [L.rKnob * 0.55, 0], [L.rKnob, 0.012 * S], [L.rKnob, 0.028 * S], [L.rKnob * 0.7, 0.036 * S], [0, 0.036 * S]], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;

        const sled = markNamedPart(makeMesh(`trestle_sled_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledLen, 0.012 * S, 2, L.smooth)), matFrame));
        sled.position.set(lx, L.sledH * 0.5 + 0.012 * S, -0.02 * S);
        animGroup.add(sled);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`trestle_foot_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(lx, 0, -0.02 * S + sz * (L.sledLen * 0.5 - 0.06 * S));
            animGroup.add(pad);
        }

        // Twin A-frame splayed legs meeting at the upper trunnion cheek
        makeStrutBetween(`trestle_leg_front_${tag}`, [lx, L.sledH + 0.004 * S, 0.24 * S], [lx, L.boardPivotY - 0.04 * S, L.boardPivotZ - 0.02 * S], [0.026 * S, 0.024 * S], matWood, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`trestle_leg_rear_${tag}`, [lx, L.sledH + 0.004 * S, -0.28 * S], [lx, L.boardPivotY - 0.05 * S, -0.14 * S], [0.026 * S, 0.024 * S], matWood, { parent: animGroup, embed: 0.018 * S });

        // Mid-height horizontal side tie rail
        makeStrutBetween(`trestle_tie_${tag}`, [lx, 0.34 * S, -0.22 * S], [lx, 0.34 * S, 0.18 * S], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

        // Upper cast-steel trunnion cheek & brass tilt-lock handwheel
        const cheek = markNamedPart(makeMesh(`trestle_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.34 * S, 0.014 * S, 2, L.smooth)), matFrame));
        cheek.position.set(lx, L.boardPivotY - 0.045 * S, -0.01 * S);
        animGroup.add(cheek);

        const knob = makeMesh(`tilt_lock_knob_${tag}`, knobGeo, matBrass);
        knob.position.set(lx + sgn * 0.028 * S, L.boardPivotY, L.boardPivotZ);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(knob);
    }
    padGeo.dispose();
    knobGeo.dispose();

    // Footrest crossbar with anti-slip rubber sleeve
    makeStrutBetween('trestle_footrest_bar', [-L.legX, 0.19 * S, 0.19 * S], [L.legX, 0.19 * S, 0.19 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    const footGrip = makeMesh('trestle_footrest_grip', makeRoundedBox(L.legX * 1.42, 0.044 * S, 0.044 * S, 0.016 * S, 2, 2.2), matRubber);
    footGrip.position.set(0, 0.19 * S, 0.19 * S);
    animGroup.add(footGrip);

    // Rear lower beam & recessed modesty/cable panel (details BACK 3/4 view)
    makeStrutBetween('trestle_rear_beam_low', [-L.legX, 0.42 * S, -0.22 * S], [L.legX, 0.42 * S, -0.22 * S], 0.020 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    const rearPanel = markNamedPart(makeMesh('trestle_rear_panel', makeRecessedPanel(L.legX * 1.92, 0.24 * S, 0.036 * S, 0.028 * S, 0.016 * S, 0.006 * S, { face: '-z' }), matWood));
    rearPanel.position.set(0, 0.54 * S, -0.20 * S);
    animGroup.add(rearPanel);

    const upperBeam = markNamedPart(makeMesh('trestle_upper_crossbeam', makeRoundedBox(L.legX * 2.0 + 0.04 * S, 0.056 * S, 0.08 * S, 0.010 * S, 2, L.smooth), matFrame));
    upperBeam.position.set(0, L.boardPivotY - 0.13 * S, -0.06 * S);
    animGroup.add(upperBeam);

    // ---- 2. Under-Desk Flat-File & Tool Drawer (prismatic_slide) ----
    const drawerCradle = markNamedPart(makeMesh('drawer_housing_cradle', makeRecessedPanel(L.drawerW + 0.052 * S, L.drawerH + 0.046 * S, L.drawerD + 0.032 * S, 0.024 * S, L.drawerD, 0.008 * S, { face: '+z' }), matFrame));
    drawerCradle.position.set(0, L.drawerY, L.drawerFrontZ - L.drawerD * 0.5 - 0.012 * S);
    animGroup.add(drawerCradle);

    // Bridge struts securing drawer cradle to upper crossbeam
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`drawer_hanger_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.drawerW * 0.44), L.drawerY + L.drawerH * 0.5, -0.06 * S], [sgn * (L.drawerW * 0.44), L.boardPivotY - 0.13 * S, -0.06 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tool_pivot', animGroup, [0, L.drawerY, L.drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('drawer_tray_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_front_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`drawer_pull_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
        pull.position.set(sgn * (L.drawerW * 0.26), 0.002 * S, 0.028 * S);
        drawerOff.add(pull);
    }

    // Interior drawer contents (spare blueprint scroll & brass compass)
    const spareRollGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, L.drawerW * 0.62], [0, L.drawerW * 0.62]], 10);
    const spareRoll = makeMesh('drawer_spare_blueprint', spareRollGeo, matPaper);
    spareRoll.rotation.z = Math.PI * 0.5;
    spareRoll.position.set(L.drawerW * 0.31, -L.drawerH * 0.16, -L.drawerD * 0.56);
    const drawerScale = makeMesh('drawer_brass_scale', makeRoundedBox(L.drawerW * 0.44, 0.008 * S, 0.032 * S, 0.003 * S, 1, 2.4), matBrass);
    drawerScale.position.set(-0.04 * S, -L.drawerH * 0.28, -L.drawerD * 0.24);
    drawerScale.rotation.y = 0.08;
    drawerOff.add(spareRoll, drawerScale);
    spareRollGeo.dispose();

    // ---- 3. Articulated Tilting Drafting Board (board_tilt_pivot) ----
    const boardPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.boardPivotY, L.boardPivotZ], {
        role: 'tilt_board', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, L.maxTiltDeg] }, defaultOpenRatio: boardTilt
    }));
    const tiltRad = boardTilt * (L.maxTiltDeg * Math.PI / 180);
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [tiltRad, 0, 0] });

    const boardCenterZ = (L.boardFrontZ + L.boardRearZ) * 0.5;
    const draftingBoard = markNamedPart(makeMesh('drafting_board_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardThick, L.boardD, 0.014 * S, 2, L.smooth)), matBoard));
    draftingBoard.position.set(0, L.boardThick * 0.5, boardCenterZ);
    boardOff.add(draftingBoard);

    // Underside steel reinforcement battens & hinge brackets
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const batten = makeMesh(`board_batten_${tag}`, makeRoundedBox(0.044 * S, 0.026 * S, L.boardD * 0.78, 0.006 * S, 1, 2.5), matFrame);
        batten.position.set(sgn * L.legX, -0.010 * S, boardCenterZ);
        boardOff.add(batten);

        // Coupled telescoping tilt-support pistons bridging rear crossbar to board underside
        buildTelescopingPiston(
            `tilt_stay_${tag}`,
            animGroup, [sgn * (L.legX - 0.045 * S), 0.42 * S, -0.22 * S],
            boardOff, [sgn * (L.legX - 0.045 * S), -0.012 * S, -0.34 * S],
            [0.014 * S, 0.009 * S],
            { cylinder: matFrame, rod: matBrass },
            { embed: 0.016 * S, maxExtensionMeters: 0.62 * S }
        );
    }

    // Front anodized pencil ledge + drafting pencils & eraser
    const pencilLedge = markNamedPart(makeMesh('board_pencil_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.04 * S, 0.024 * S, 0.030 * S, 0.006 * S, 2, 2.5)), matFrame));
    pencilLedge.position.set(0, L.boardThick + 0.010 * S, L.boardFrontZ - 0.016 * S);
    boardOff.add(pencilLedge);

    const pencilGeo = makeLatheProfile([[0, 0], [0.005 * S, 0.018 * S], [0.005 * S, 0.16 * S], [0, 0.16 * S]], 6);
    for (let i = 0; i < 2; i++) {
        const pen = makeMesh(`drafting_pencil_${i + 1}`, pencilGeo, i === 0 ? matBrass : matFrame);
        pen.rotation.z = Math.PI * 0.5;
        pen.rotation.y = (rand() - 0.5) * 0.04;
        pen.position.set((-0.18 + i * 0.24) * S, L.boardThick + 0.006 * S, L.boardFrontZ - 0.042 * S);
        boardOff.add(pen);
    }
    pencilGeo.dispose();

    const eraser = makeMesh('drafting_eraser', makeRoundedBox(0.056 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.4), matPaper);
    eraser.position.set(0.24 * S, L.boardThick + 0.008 * S, L.boardFrontZ - 0.044 * S);
    eraser.rotation.y = 0.12;
    boardOff.add(eraser);

    // ---- 4. Hero Blueprint Sheet + 512px Cyanotype Decal + Drafting Tools ----
    const bpSheet = markNamedPart(makeMesh('blueprint_sheet', makeRoundedBox(L.bpW, 0.005 * S, L.bpD, 0.0015 * S, 1, 2.5), matPaper));
    bpSheet.position.set(-0.04 * S, L.boardThick + 0.0025 * S, boardCenterZ - 0.02 * S);
    boardOff.add(bpSheet);

    mountSurfaceDecal('blueprint_canvas_art', bpSheet, matBlueprintDecal, [L.bpW * 0.96, L.bpD * 0.96], {
        face: '+y', surfaceOffset: 0.0028 * S, parent: boardOff
    });

    // 4 Brass magnetic blueprint corner weights
    const magGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.008 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mag = makeMesh(`blueprint_magnet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, magGeo, matBrass);
            mag.position.set(-0.04 * S + sx * (L.bpW * 0.5 - 0.024 * S), L.boardThick + 0.005 * S, boardCenterZ - 0.02 * S + sz * (L.bpD * 0.5 - 0.024 * S));
            boardOff.add(mag);
        }
    }
    magGeo.dispose();

    // T-Square hooked over left (+X) board rim
    const tHead = markNamedPart(makeMesh('t_square_head', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.24 * S, 0.006 * S, 2, 2.5)), matWood));
    tHead.position.set(L.boardW * 0.5 + 0.012 * S, L.boardThick - 0.004 * S, boardCenterZ + 0.06 * S);
    const tBlade = markNamedPart(makeMesh('t_square_blade', makeRoundedBox(L.boardW * 0.78, 0.006 * S, 0.052 * S, 0.002 * S, 1, 2.5), matBrass));
    tBlade.position.set(L.boardW * 0.5 - L.boardW * 0.39, L.boardThick + 0.011 * S, boardCenterZ + 0.06 * S);
    boardOff.add(tHead, tBlade);

    // Translucent 30-60-90 drafting set square triangle with cutout hole
    const triOuter = [[0, 0], [0.22 * S, 0], [0, 0.26 * S]];
    const triHole = [[0.038 * S, 0.036 * S], [0.135 * S, 0.036 * S], [0.038 * S, 0.155 * S]];
    const triGeo = makeBeveledExtrude(triOuter, 0.006 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.004 * S, holes: [triHole] });
    const setSquare = markNamedPart(makeMesh('drafting_set_square', triGeo, matAcrylic, false));
    setSquare.position.set(-L.bpW * 0.18, L.boardThick + 0.011 * S, boardCenterZ + 0.02 * S);
    setSquare.rotation.y = -0.18;
    boardOff.add(setSquare);

    // ---- 5. Structure Toggle: Articulated Clamp Lamp & Side Blueprint Roll Basket ----
    if (hasLampAndRolls) {
        // Clamp-mounted architect swing-arm lamp on upper-left rear edge of boardOff
        const clampX = L.boardW * 0.5 - 0.12 * S;
        const clampZ = L.boardRearZ + 0.035 * S;
        const lampClamp = markNamedPart(makeMesh('lamp_edge_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.072 * S, 0.010 * S, 2, 2.5)), matFrame));
        lampClamp.position.set(clampX, L.boardThick * 0.5 + 0.012 * S, clampZ);
        boardOff.add(lampClamp);

        const elbowPos = [clampX + 0.04 * S, L.boardThick + 0.28 * S, clampZ - 0.08 * S];
        const headPos = [clampX - 0.22 * S, L.boardThick + 0.42 * S, clampZ + 0.18 * S];
        makeStrutBetween('lamp_arm_lower_a', [clampX, L.boardThick + 0.04 * S, clampZ - 0.012 * S], [elbowPos[0], elbowPos[1], elbowPos[2] - 0.012 * S], 0.008 * S, matBrass, { parent: boardOff });
        makeStrutBetween('lamp_arm_lower_b', [clampX, L.boardThick + 0.04 * S, clampZ + 0.012 * S], [elbowPos[0], elbowPos[1], elbowPos[2] + 0.012 * S], 0.008 * S, matBrass, { parent: boardOff });
        makeStrutBetween('lamp_arm_upper', elbowPos, headPos, 0.009 * S, matBrass, { parent: boardOff });

        const jointHub = makeMesh('lamp_elbow_joint', new THREE.SphereGeometry(0.022 * S, 10, 8), matFrame);
        jointHub.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        boardOff.add(jointHub);

        const shadeGeo = makeLatheProfile([
            [0, 0.11 * S], [0.034 * S, 0.105 * S], [0.095 * S, 0.01 * S], [0.092 * S, 0], [0.082 * S, 0], [0.026 * S, 0.092 * S], [0, 0.092 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('lamp_dome_shade', shadeGeo, matFrame));
        lampShade.position.set(headPos[0] - 0.02 * S, headPos[1] - 0.07 * S, headPos[2] + 0.02 * S);
        lampShade.rotation.set(0.28, 0, 0.26);
        const lampBulb = makeMesh('lamp_led_bulb', new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
        lampBulb.position.set(headPos[0] - 0.01 * S, headPos[1] - 0.045 * S, headPos[2] + 0.015 * S);
        boardOff.add(lampShade, lampBulb);
        shadeGeo.dispose();

        // Side blueprint roll basket mounted on the right (-X) trestle
        const basketX = -L.legX - 0.125 * S;
        const basketY = 0.29 * S;
        const rollBasket = markNamedPart(makeMesh('blueprint_roll_basket', makeRecessedPanel(0.16 * S, 0.28 * S, 0.24 * S, 0.016 * S, 0.24 * S, 0.006 * S, { upAxis: '+y' }), matFrame));
        rollBasket.position.set(basketX, basketY, -0.04 * S);
        animGroup.add(rollBasket);
        makeStrutBetween('basket_mount_top', [-L.legX, 0.34 * S, -0.04 * S], [basketX + 0.06 * S, 0.34 * S, -0.04 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween('basket_mount_bot', [-L.legX, 0.19 * S, -0.04 * S], [basketX + 0.06 * S, 0.19 * S, -0.04 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

        const rollGeo = makeLatheProfile([[0, 0], [L.rRoll, 0], [L.rRoll, 0.56 * S], [0, 0.56 * S]], 10);
        const bandGeo = makeLatheProfile([[L.rRoll * 0.98, 0], [L.rRoll * 1.12, 0], [L.rRoll * 1.12, 0.022 * S], [L.rRoll * 0.98, 0.022 * S]], 10);
        const rollOffsets = [[-0.028 * S, -0.055 * S, 0.06, -0.05], [0.026 * S, 0.005 * S, -0.05, 0.04], [-0.018 * S, 0.062 * S, 0.04, 0.07]];
        for (let i = 0; i < rollOffsets.length; i++) {
            const [ox, oz, rx, rz] = rollOffsets[i];
            const roll = makeMesh(`blueprint_roll_${i + 1}`, rollGeo, matPaper);
            roll.position.set(basketX + ox, basketY - 0.11 * S, -0.04 * S + oz);
            roll.rotation.set(rx, 0, rz);
            const band = makeMesh(`blueprint_roll_band_${i + 1}`, bandGeo, matBrass);
            band.position.set(0, 0.34 * S, 0);
            roll.add(band);
            animGroup.add(roll);
        }
        rollGeo.dispose();
        bandGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', boardOff, [0, L.boardThick, boardCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', boardOff, [-L.boardW * 0.5 + 0.10 * S, L.boardThick, L.boardRearZ + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([rearPanel, upperBeam, drawerCradle], { name: 'col_trestle_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(draftingBoard, { name: 'col_drafting_board', type: 'box', parentNode: boardOff, layer: 'prop' });
    addAutoCollider(drawerBox, { name: 'col_drawer_tray', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}