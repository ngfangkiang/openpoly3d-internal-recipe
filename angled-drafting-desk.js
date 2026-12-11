// Asset: angled_drafting_desk | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Role: Tilting architect drafting workstation with flat-file drawer, twin tilt stays & studio kit
export const meta = {
    id: 'angled_drafting_desk',
    name: 'Angled Drafting Desk',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'tilting_surface', 'openable_drawer', 'surface_placement'],
    sceneTags: ['drafting_desk', 'desk', 'furniture', 'studio', 'architect', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'architect_oak', options: ['architect_oak', 'atelier_walnut', 'studio_graphite'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.38, min: 1.16, max: 1.60, step: 0.08 },
        studioKit: { type: 'select', group: 'structure', default: 'full', options: ['full', 'lamp_only', 'minimal'] },
        boardTilt: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Architect Oak Studio', values: { colorway: 'architect_oak', widthSpan: 1.38, studioKit: 'full', boardTilt: 0.45, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Board', values: { colorway: 'studio_graphite', widthSpan: 1.16, studioKit: 'minimal', boardTilt: 0.20, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Open Atelier', values: { colorway: 'atelier_walnut', widthSpan: 1.60, studioKit: 'full', boardTilt: 0.75, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Late Night Blueprints', values: { colorway: 'atelier_walnut', widthSpan: 1.38, studioKit: 'lamp_only', boardTilt: 0.55, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat Layout Table', values: { colorway: 'studio_graphite', widthSpan: 1.46, studioKit: 'lamp_only', boardTilt: 0.0, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['architect_drafting_stool', 'blueprint_flat_file_cabinet', 'studio_task_floor_lamp', 'rolling_art_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['architect_oak', 'atelier_walnut', 'studio_graphite'], 'architect_oak');
    const widthSpan = clamp(options.widthSpan, 1.16, 1.60, 1.38);
    const studioKit = pick(options.studioKit, ['full', 'lamp_only', 'minimal'], 'full');
    const boardTilt = clamp(options.boardTilt, 0.0, 1.0, 0.45);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, widthSpan, studioKit, boardTilt, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        architect_oak: { wood: '#C89B63', woodDark: '#8F6438', frame: '#2E3540', brass: '#D4A24C', leather: '#334E4A', paper: '#F3EFE4', blueprint: '#1F4B7A', acrylic: '#58C4E8', glow: '#FFAD42' },
        atelier_walnut: { wood: '#7C4F2C', woodDark: '#53321A', frame: '#262A32', brass: '#DCAC56', leather: '#6B3332', paper: '#F5EEDB', blueprint: '#1B3F66', acrylic: '#F0A84B', glow: '#FF9E2C' },
        studio_graphite: { wood: '#4A515E', woodDark: '#313640', frame: '#21252C', brass: '#B8C4D0', leather: '#2F6FD6', paper: '#EFF3F8', blueprint: '#1B4B72', acrylic: '#4DE1C1', glow: '#70E4FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.architect_oak;

    const hasSideTray = studioKit === 'full';
    const hasTaskLamp = studioKit === 'full' || studioKit === 'lamp_only';

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskD: 0.74 * S,
        frameW: (widthSpan - 0.14) * S,
        boardW: (widthSpan - (hasSideTray ? 0.18 : 0.02)) * S,
        boardD: 0.72 * S,
        boardOffsetX: hasSideTray ? 0.08 * S : 0,
        topThick: 0.044 * S,
        hingeY: 0.71 * S,
        hingeZ: 0.30 * S,
        apronH: 0.115 * S,
        apronY: 0.615 * S,
        legTopY: 0.675 * S,
        stretcherY: 0.19 * S,
        drawerW: Math.min(0.68, widthSpan * 0.48) * S,
        drawerH: 0.092 * S,
        drawerD: 0.50 * S,
        drawerStroke: 0.28 * S,
        trayW: 0.18 * S,
        trayD: 0.62 * S,
        tiltRad: boardTilt * 0.62,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_desk_leather', 'secondary_trim', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matPaper = makeMat('mat_desk_paper', 'primary_surface', { color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth' });
    const matAcrylic = makeMat('mat_desk_acrylic', 'glass_clear', { color: pal.acrylic, roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.52, depthWrite: false });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBlueprintDecal = makeCanvasDecal('mat_blueprint_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.blueprint;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(215, 240, 255, 0.22)';
        ctx.lineWidth = 1.5;
        const step = w / 16;
        for (let i = 1; i < 16; i++) {
            ctx.beginPath(); ctx.moveTo(i * step, 14); ctx.lineTo(i * step, h - 14); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(14, i * step); ctx.lineTo(w - 14, i * step); ctx.stroke();
        }
        ctx.strokeStyle = '#E6F5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.lineWidth = 2.5;
        ctx.strokeRect(58, 62, w * 0.44, h * 0.48);
        ctx.beginPath();
        ctx.moveTo(58, 62 + h * 0.24); ctx.lineTo(58 + w * 0.44, 62 + h * 0.24);
        ctx.moveTo(58 + w * 0.22, 62); ctx.lineTo(58 + w * 0.22, 62 + h * 0.48);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.34, w * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.34, w * 0.08, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.72 - w * 0.17, h * 0.34); ctx.lineTo(w * 0.72 + w * 0.17, h * 0.34);
        ctx.moveTo(w * 0.72, h * 0.34 - w * 0.17); ctx.lineTo(w * 0.72, h * 0.34 + w * 0.17);
        ctx.stroke();
        ctx.strokeRect(w * 0.56, h * 0.68, w * 0.36, h * 0.22);
        ctx.fillStyle = '#E6F5FF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ARCH-D1 REV.04', w * 0.59, h * 0.77, w * 0.30);
        ctx.font = '18px monospace';
        ctx.fillText('SCALE 1:50  MM', w * 0.59, h * 0.85, w * 0.30);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.architect_oak;
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_leather) matByName.mat_desk_leather.color.set(p.leather);
        if (matByName.mat_desk_acrylic) matByName.mat_desk_acrylic.color.set(p.acrylic);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_desk_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_desk_glow, p.glow, 1.55);
        }
    });

    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.045 * S], [0.032 * S, L.legTopY], [0, L.legTopY]
    ], 10);
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);

    const legHalfX = L.frameW * 0.5 - 0.045 * S;
    const legHalfZ = L.deskD * 0.5 - 0.065 * S;

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const lx = sx * legHalfX;
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            const lz = sz * legHalfZ;
            const leg = markNamedPart(makeMesh(`desk_leg_${sideTag}_${fbTag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`desk_foot_${sideTag}_${fbTag}`, footGeo, matBrass);
            foot.position.set(lx, 0, lz);
            animGroup.add(leg, foot);
        }
        const topRail = markNamedPart(makeMesh(`desk_top_rail_${sideTag}`, makeRoundedBox(0.052 * S, 0.052 * S, L.deskD - 0.08 * S, 0.010 * S, 2, L.smooth), matFrame));
        topRail.position.set(lx, L.legTopY - 0.015 * S, 0);
        animGroup.add(topRail);

        makeStrutBetween(`desk_side_stretcher_${sideTag}`, [lx, L.stretcherY, -legHalfZ], [lx, L.stretcherY, legHalfZ], 0.017 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`desk_brace_${sideTag}`, [lx, L.stretcherY + 0.01 * S, -legHalfZ + 0.04 * S], [lx, L.legTopY - 0.03 * S, -legHalfZ + 0.24 * S], 0.013 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
    }
    legGeo.dispose();
    footGeo.dispose();

    makeStrutBetween('desk_rear_footrest', [-legHalfX, L.stretcherY, -legHalfZ + 0.08 * S], [legHalfX, L.stretcherY, -legHalfZ + 0.08 * S], 0.019 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('desk_front_tie_beam', [-legHalfX, L.legTopY - 0.015 * S, legHalfZ], [legHalfX, L.legTopY - 0.015 * S, legHalfZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('desk_rear_tie_beam', [-legHalfX, L.legTopY - 0.015 * S, -legHalfZ], [legHalfX, L.legTopY - 0.015 * S, -legHalfZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

    const backModesty = markNamedPart(makeMesh('desk_rear_modesty_panel', makeRecessedPanel(L.frameW - 0.08 * S, 0.22 * S, 0.036 * S, 0.028 * S, 0.016 * S, 0.006 * S), matWoodDark));
    backModesty.rotation.y = Math.PI;
    backModesty.position.set(0, L.apronY - 0.03 * S, -legHalfZ + 0.012 * S);
    const cableTray = makeMesh('desk_rear_cable_tray', makeRecessedPanel(L.frameW * 0.56, 0.068 * S, 0.085 * S, 0.010 * S, 0.052 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
    cableTray.position.set(0, L.apronY - 0.095 * S, -legHalfZ + 0.065 * S);
    animGroup.add(backModesty, cableTray);

    const drawerCenterX = L.boardOffsetX;
    const drawerBayY = L.apronY;
    const drawerHousing = markNamedPart(makeMesh('desk_drawer_housing', makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.034 * S, L.drawerD + 0.03 * S, 0.020 * S, L.drawerD * 0.90, 0.006 * S, { upAxis: '+z' }), matWoodDark));
    drawerHousing.position.set(drawerCenterX, drawerBayY, legHalfZ - L.drawerD * 0.5 - 0.015 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerCenterX, drawerBayY, legHalfZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    const drawerSheet = makeMesh('desk_drawer_sketchpad', makeRoundedBox(L.drawerW * 0.72, 0.012 * S, L.drawerD * 0.68, 0.004 * S, 1, 2.6), matPaper);
    drawerSheet.position.set(-0.02 * S, -L.drawerH * 0.24, -L.drawerD * 0.48);
    drawerSheet.rotation.y = 0.06;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerSheet);

    const boardPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [L.boardOffsetX, L.hingeY, L.hingeZ], {
        role: 'board_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 38] }, defaultOpenRatio: boardTilt
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (L.boardW * 0.36);
        const hingeBase = makeMesh(`desk_hinge_base_${tag}`, makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.5), matBrass);
        hingeBase.position.set(L.boardOffsetX + hx, L.hingeY - 0.022 * S, L.hingeZ);
        animGroup.add(hingeBase);
        const hingeKnuckle = makeMesh(`desk_hinge_knuckle_${tag}`, makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.5), matFrame);
        hingeKnuckle.position.set(hx, -0.012 * S, 0);
        boardOff.add(hingeKnuckle);
    }

    const boardLocalZ = -L.boardD * 0.42;
    const boardMesh = markNamedPart(makeMesh('drafting_board_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.topThick, L.boardD, 0.016 * S, 2, L.smooth)), matWood));
    boardMesh.position.set(0, L.topThick * 0.5, boardLocalZ);
    boardOff.add(boardMesh);

    const pencilLedge = markNamedPart(makeMesh('drafting_pencil_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.04 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6)), matBrass));
    pencilLedge.position.set(0, L.topThick + 0.008 * S, boardLocalZ + L.boardD * 0.5 - 0.018 * S);
    boardOff.add(pencilLedge);

    const parallelBar = markNamedPart(makeMesh('drafting_parallel_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.024 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.6)), matFrame));
    parallelBar.position.set(0, L.topThick + 0.009 * S, boardLocalZ + 0.08 * S);
    boardOff.add(parallelBar);
    for (const sx of [-1, 1]) {
        const guide = makeMesh(`drafting_bar_clamp_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.5), matBrass);
        guide.position.set(sx * (L.boardW * 0.5 + 0.006 * S), L.topThick * 0.65, boardLocalZ + 0.08 * S);
        boardOff.add(guide);
    }

    const sheetW = L.boardW * 0.66;
    const sheetD = L.boardD * 0.62;
    const blueprintSheet = markNamedPart(makeMesh('drafting_blueprint_sheet', makeRoundedBox(sheetW, 0.006 * S, sheetD, 0.002 * S, 1, 2.6), matPaper));
    blueprintSheet.position.set(-0.02 * S, L.topThick + 0.003 * S, boardLocalZ - 0.04 * S);
    boardOff.add(blueprintSheet);
    mountSurfaceDecal('blueprint_drawing_decal', blueprintSheet, matBlueprintDecal, [sheetW * 0.94, sheetD * 0.92], {
        face: '+y', surfaceOffset: 0.0035, conformToSurface: false, parent: boardOff
    });

    for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const tape = makeMesh(`blueprint_tape_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.042 * S, 0.003 * S, 0.016 * S, 0.001 * S, 1, 2.6), matBrass, false);
        tape.position.set(-0.02 * S + cx * (sheetW * 0.46), L.topThick + 0.007 * S, boardLocalZ - 0.04 * S + cz * (sheetD * 0.45));
        tape.rotation.y = cx * cz * 0.72;
        boardOff.add(tape);
    }

    const triPts = [[0, 0], [0.22 * S, 0], [0, 0.14 * S]];
    const triHole = [[0.032 * S, 0.024 * S], [0.142 * S, 0.024 * S], [0.032 * S, 0.092 * S]];
    const setSquareGeo = makeBeveledExtrude(triPts, 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, holes: [triHole] });
    const setSquare = markNamedPart(makeMesh('drafting_set_square', setSquareGeo, matAcrylic, false));
    setSquare.position.set(0.08 * S, L.topThick + 0.011 * S, boardLocalZ + 0.048 * S);
    boardOff.add(setSquare);

    const pencilGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0.016 * S], [0.0055 * S, 0.16 * S], [0, 0.165 * S]], 6);
    for (let i = 0; i < 2; i++) {
        const pen = makeMesh(`drafting_pencil_${i + 1}`, pencilGeo, i === 0 ? matBrass : matLeather);
        pen.rotation.z = Math.PI * 0.5;
        pen.rotation.y = (rand() - 0.5) * 0.06;
        pen.position.set((-0.14 + i * 0.24) * S, L.topThick + 0.007 * S, boardLocalZ + L.boardD * 0.5 - 0.044 * S);
        boardOff.add(pen);
    }
    pencilGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pxFrame = sx * legHalfX;
        const pxBoard = pxFrame - L.boardOffsetX;
        buildTelescopingPiston(
            `tilt_stay_${tag}`,
            animGroup, [pxFrame, L.apronY - 0.02 * S, -legHalfZ + 0.14 * S],
            boardOff, [pxBoard, 0.008 * S, boardLocalZ - L.boardD * 0.30],
            [0.014 * S, 0.009 * S],
            { cylinder: matFrame, rod: matBrass },
            { embed: 0.012 * S, maxExtensionMeters: 0.56 * S }
        );
    }

    if (hasSideTray) {
        const trayX = -L.deskW * 0.5 + L.trayW * 0.5 + 0.01 * S;
        const trayY = L.legTopY + 0.018 * S;
        const sideTray = markNamedPart(makeMesh('desk_side_tray', makeRecessedPanel(L.trayW, 0.042 * S, L.trayD, 0.016 * S, 0.028 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
        sideTray.position.set(trayX, trayY, -0.02 * S);
        animGroup.add(sideTray);

        makeStrutBetween('desk_tray_bracket_f', [-legHalfX, L.legTopY - 0.02 * S, 0.16 * S], [trayX, trayY - 0.014 * S, 0.16 * S], 0.012 * S, matBrass, { parent: animGroup });
        makeStrutBetween('desk_tray_bracket_b', [-legHalfX, L.legTopY - 0.02 * S, -0.18 * S], [trayX, trayY - 0.014 * S, -0.18 * S], 0.012 * S, matBrass, { parent: animGroup });

        const cupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.040 * S, 0.095 * S], [0.034 * S, 0.095 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const penCup = markNamedPart(makeMesh('desk_pencil_cup', cupGeo, matLeather));
        penCup.position.set(trayX, trayY - 0.005 * S, -0.17 * S);
        animGroup.add(penCup);
        cupGeo.dispose();

        const markerGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.135 * S], [0, 0.145 * S]], 6);
        for (let m = 0; m < 3; m++) {
            const mk = makeMesh(`desk_cup_marker_${m + 1}`, markerGeo, m === 1 ? matBrass : matWood);
            mk.position.set(trayX + (m - 1) * 0.013 * S, trayY + 0.012 * S, -0.17 * S + (m % 2 - 0.5) * 0.012 * S);
            mk.rotation.set((m - 1) * 0.12, 0, (m - 1) * 0.14);
            animGroup.add(mk);
        }
        markerGeo.dispose();

        const inkBottleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.042 * S], [0.014 * S, 0.058 * S], [0.014 * S, 0.070 * S], [0, 0.070 * S]], 10);
        const inkBottle = makeMesh('desk_ink_bottle', inkBottleGeo, matBrass);
        inkBottle.position.set(trayX, trayY - 0.005 * S, 0.02 * S);
        animGroup.add(inkBottle);
        inkBottleGeo.dispose();

        const rackShelf = markNamedPart(makeMesh('desk_roll_rack_shelf', makeRoundedBox(L.frameW * 0.62, 0.024 * S, 0.22 * S, 0.007 * S, 1, 2.5), matWoodDark));
        rackShelf.position.set(0, L.stretcherY + 0.012 * S, -legHalfZ + 0.14 * S);
        animGroup.add(rackShelf);

        const tubeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.54 * S], [0, 0.54 * S]], 10);
        for (let r = 0; r < 3; r++) {
            const roll = makeMesh(`desk_blueprint_roll_${r + 1}`, tubeGeo, matPaper);
            roll.rotation.z = Math.PI * 0.5;
            roll.rotation.y = (rand() - 0.5) * 0.05;
            roll.position.set(0.27 * S, L.stretcherY + 0.052 * S + (r === 2 ? 0.048 * S : 0), -legHalfZ + 0.10 * S + (r % 2) * 0.072 * S);
            animGroup.add(roll);
        }
        tubeGeo.dispose();
    }

    if (hasTaskLamp) {
        const clampX = legHalfX + 0.024 * S;
        const clampY = L.legTopY + 0.012 * S;
        const clampZ = -legHalfZ + 0.06 * S;
        const lampClamp = markNamedPart(makeMesh('desk_lamp_clamp', makeRoundedBox(0.068 * S, 0.064 * S, 0.076 * S, 0.010 * S, 2, 2.5), matFrame));
        lampClamp.position.set(clampX, clampY, clampZ);
        animGroup.add(lampClamp);

        const elbowPos = [clampX + 0.08 * S, clampY + 0.34 * S, clampZ - 0.08 * S];
        const headPos = [clampX - 0.24 * S, clampY + 0.54 * S, clampZ + 0.22 * S];
        makeStrutBetween('desk_lamp_arm_lower', [clampX, clampY + 0.025 * S, clampZ], elbowPos, 0.011 * S, matBrass, { parent: animGroup });
        makeStrutBetween('desk_lamp_arm_upper', elbowPos, headPos, 0.010 * S, matBrass, { parent: animGroup });

        const jointKnob = makeMesh('desk_lamp_elbow_knob', new THREE.SphereGeometry(0.020 * S, 8, 6), matFrame);
        jointKnob.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        animGroup.add(jointKnob);

        const shadeGeo = makeLatheProfile([
            [0, 0.11 * S], [0.032 * S, 0.11 * S], [0.088 * S, 0], [0.078 * S, 0], [0.024 * S, 0.098 * S], [0, 0.098 * S]
        ], 14);
        const shade = markNamedPart(makeMesh('desk_lamp_shade', shadeGeo, matFrame));
        shade.position.set(headPos[0] - 0.02 * S, headPos[1] - 0.065 * S, headPos[2] + 0.02 * S);
        shade.rotation.set(0.30, 0.22, 0.28);
        const bulb = makeMesh('desk_lamp_bulb', new THREE.SphereGeometry(0.030 * S, 8, 6), matGlow, false);
        bulb.position.set(headPos[0] - 0.03 * S, headPos[1] - 0.050 * S, headPos[2] + 0.03 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    addSocket('tabletop_center', boardOff, [0, L.topThick, boardLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [hasSideTray ? -L.deskW * 0.5 + L.trayW * 0.5 + 0.01 * S : -legHalfX, L.legTopY + 0.04 * S, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_desk_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boardOff, { name: 'col_desk_board', type: 'box', parentNode: boardOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}