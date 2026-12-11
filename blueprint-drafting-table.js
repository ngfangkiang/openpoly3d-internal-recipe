// Asset: blueprint_drafting_table | Pack: creator_studio | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'blueprint_drafting_table',
    name: 'Blueprint Drafting Table',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'tilting_board', 'openable_drawer', 'surface_placement'],
    sceneTags: ['drafting_table', 'blueprint', 'architect', 'studio', 'desk', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_blueprint', options: ['oak_blueprint', 'walnut_brass', 'studio_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        hasDraftingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Architect Oak Studio', values: { colorway: 'oak_blueprint', accentColor: '', widthSpan: 1.45, hasDraftingLamp: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flat Board', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.20, hasDraftingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Tilted Atelier', values: { colorway: 'studio_graphite', accentColor: '', widthSpan: 1.70, hasDraftingLamp: true, openAmount: 0.90, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Blueprint Shift', values: { colorway: 'oak_blueprint', accentColor: '#FF9E2C', widthSpan: 1.50, hasDraftingLamp: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Graphite Table', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', widthSpan: 1.55, hasDraftingLamp: false, openAmount: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['architect_drafting_stool', 'blueprint_storage_tube_rack', 'architectural_scale_model_table', 'studio_flat_file_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_blueprint', 'walnut_brass', 'studio_graphite'], 'oak_blueprint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const hasDraftingLamp = options.hasDraftingLamp !== undefined ? Boolean(options.hasDraftingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDraftingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_blueprint: { wood: '#B88450', board: '#E9D8BE', frame: '#2E3540', brass: '#D4A24C', leather: '#5A3A22', blueprint: '#1B56A6', parchment: '#F4ECD8', glow: '#FF9E2C' },
        walnut_brass: { wood: '#6E4726', board: '#DFC7A4', frame: '#262B33', brass: '#DEB054', leather: '#3F4B43', blueprint: '#184A8C', parchment: '#EFE5CE', glow: '#FFB84D' },
        studio_graphite: { wood: '#4A525E', board: '#D6DCE3', frame: '#20242B', brass: '#B8C4D0', leather: '#C93B4B', blueprint: '#144D8C', parchment: '#F0F4F8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_blueprint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boardW: widthSpan * S,
        boardD: 0.84 * S,
        topThick: 0.046 * S,
        tableY: 0.78 * S,
        frameW: (widthSpan - 0.24) * S,
        frameD: 0.68 * S,
        skidH: 0.048 * S,
        legThick: 0.052 * S,
        boardPivotZ: 0.30 * S,
        drawerW: (widthSpan - 0.44) * S,
        drawerH: 0.088 * S,
        drawerD: 0.48 * S,
        drawerY: 0.635 * S,
        drawerStroke: 0.28 * S,
        tiltMaxDeg: 34,
        caddyW: 0.20 * S,
        caddyD: 0.34 * S,
        caddyH: 0.36 * S,
        rFoot: 0.028 * S,
        rKnob: 0.032 * S,
        rScroll: 0.028 * S,
        rBulb: 0.026 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_draft_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matBoard = makeMat('mat_draft_board', 'primary_surface', { color: pal.board, roughness: 0.50, metalness: 0.02, microKind: 'wood' });
    const matFrame = makeMat('mat_draft_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_draft_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_draft_leather', 'secondary_trim', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matBlueprint = makeMat('mat_blueprint_paper', 'cloth_accent', { color: pal.blueprint, roughness: 0.88, metalness: 0.0 });
    const matParchment = makeMat('mat_draft_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.86, metalness: 0.0 });
    const matAcrylic = makeMat('mat_ruler_acrylic', 'glass_clear', {
        color: '#AEE4FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.52,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_draft_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const blueprintDecalMat = makeCanvasDecal('decal_blueprint_plan', (ctx, w, h) => {
        ctx.fillStyle = pal.blueprint;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(225, 244, 255, 0.22)';
        ctx.lineWidth = 1;
        for (let x = 24; x < w; x += 24) {
            ctx.beginPath(); ctx.moveTo(x, 16); ctx.lineTo(x, h - 16); ctx.stroke();
        }
        for (let y = 24; y < h; y += 24) {
            ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(w - 16, y); ctx.stroke();
        }
        ctx.strokeStyle = '#EAF6FF';
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        // Main architectural plan elevation
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(54, 58, 220, 150);
        ctx.beginPath();
        ctx.moveTo(54, 132); ctx.lineTo(274, 132);
        ctx.moveTo(164, 58); ctx.lineTo(164, 208);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(164, 132, 34, 0, Math.PI * 2);
        ctx.stroke();

        // Dome / mechanical section on right
        ctx.beginPath();
        ctx.arc(380, 150, 62, Math.PI, 0);
        ctx.lineTo(442, 210);
        ctx.lineTo(318, 210);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(150, 225, 255, 0.85)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(318, 150); ctx.lineTo(442, 150);
        ctx.moveTo(380, 74); ctx.lineTo(380, 224);
        ctx.stroke();

        // Dimension callouts
        ctx.strokeStyle = '#9FE4FF';
        ctx.beginPath();
        ctx.moveTo(54, 228); ctx.lineTo(274, 228);
        ctx.moveTo(54, 222); ctx.lineTo(54, 234);
        ctx.moveTo(274, 222); ctx.lineTo(274, 234);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 14px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('14.50 M', 164, 246, 120);

        // Compass rose
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(82, 304, 26, 0, Math.PI * 2);
        ctx.moveTo(82, 272); ctx.lineTo(82, 336);
        ctx.moveTo(50, 304); ctx.lineTo(114, 304);
        ctx.stroke();
        ctx.font = 'bold 12px monospace';
        ctx.fillText('N', 82, 268, 24);

        // Title block
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.strokeRect(300, 278, 180, 74);
        ctx.beginPath();
        ctx.moveTo(300, 314); ctx.lineTo(480, 314);
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.font = 'bold 15px monospace';
        ctx.fillText('STUDIO PLAN A-01', 310, 302, 160);
        ctx.font = '12px monospace';
        ctx.fillText('SCALE 1:50  REV 4', 310, 338, 160);
    }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_blueprint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_draft_wood) matByName.mat_draft_wood.color.set(p.wood);
        if (matByName.mat_draft_board) matByName.mat_draft_board.color.set(p.board);
        if (matByName.mat_draft_frame) matByName.mat_draft_frame.color.set(p.frame);
        if (matByName.mat_draft_brass) matByName.mat_draft_brass.color.set(p.brass);
        if (matByName.mat_draft_leather) matByName.mat_draft_leather.color.set(p.leather);
        if (matByName.mat_blueprint_paper) matByName.mat_blueprint_paper.color.set(p.blueprint);
        if (matByName.mat_draft_glow) {
            matByName.mat_draft_glow.color.set(g);
            setDayEmissive(matByName.mat_draft_glow, g, 0.25);
            setNightEmissive(matByName.mat_draft_glow, g, 1.55);
        }
    });

    // ---- 1. Trestle A-Frame Base, Skids, Leveling Feet & Rear Cross-Bracing ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.018 * S], [L.rFoot * 0.55, 0.028 * S],
        [L.rFoot * 0.45, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const halfFX = L.frameW * 0.5;
    const halfFZ = L.frameD * 0.5;
    const topBarY = L.tableY - 0.045 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * halfFX;

        const skid = markNamedPart(makeMesh(`trestle_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.legThick * 1.15, L.skidH, L.frameD + 0.08 * S, 0.012 * S, 2, sm)), matWood));
        skid.position.set(fx, 0.026 * S + L.skidH * 0.5, 0);
        animGroup.add(skid);

        for (const sz of [-1, 1]) {
            const ft = makeMesh(`trestle_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            ft.position.set(fx, 0, sz * (halfFZ - 0.02 * S));
            animGroup.add(ft);
        }

        makeStrutBetween(`trestle_leg_front_${tag}`, [fx, 0.05 * S, halfFZ - 0.05 * S], [fx, topBarY, 0.14 * S], [0.026 * S, 0.024 * S], matWood, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 });
        makeStrutBetween(`trestle_leg_rear_${tag}`, [fx, 0.05 * S, -halfFZ + 0.05 * S], [fx, topBarY, -0.14 * S], [0.026 * S, 0.024 * S], matWood, { parent: animGroup, embed: 0.018 * S, radialSeg: 10 });

        const topCradle = makeMesh(`trestle_cradle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.legThick * 1.1, 0.048 * S, L.frameD * 0.86, 0.010 * S, 2, sm)), matFrame);
        topCradle.position.set(fx, topBarY, 0.03 * S);
        animGroup.add(topCradle);

        const gusset = makeMesh(`trestle_gusset_${tag}`, makeRoundedBox(0.018 * S, 0.12 * S, 0.34 * S, 0.005 * S, 1, 2.5), matFrame);
        gusset.position.set(fx - sgn * 0.022 * S, L.tableY * 0.48, 0);
        animGroup.add(gusset);
    }
    footGeo.dispose();

    // Footrest bar (+Z) & Rear Stretchers / Modesty Panel (-Z)
    makeStrutBetween('trestle_footrest_bar', [-halfFX, 0.16 * S, halfFZ - 0.12 * S], [halfFX, 0.16 * S, halfFZ - 0.12 * S], 0.019 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });
    const footrestSleeve = makeMesh('trestle_footrest_sleeve', makeRoundedBox(L.frameW * 0.62, 0.036 * S, 0.052 * S, 0.010 * S, 2, sm), matBrass);
    footrestSleeve.position.set(0, 0.16 * S, halfFZ - 0.12 * S);
    animGroup.add(footrestSleeve);

    makeStrutBetween('trestle_rear_stretcher_low', [-halfFX, 0.22 * S, -halfFZ + 0.10 * S], [halfFX, 0.22 * S, -halfFZ + 0.10 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });
    makeStrutBetween('trestle_rear_stretcher_high', [-halfFX, 0.56 * S, -halfFZ + 0.18 * S], [halfFX, 0.56 * S, -halfFZ + 0.18 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });
    makeStrutBetween('trestle_rear_xbrace_1', [-halfFX + 0.04 * S, 0.22 * S, -halfFZ + 0.11 * S], [halfFX - 0.04 * S, 0.56 * S, -halfFZ + 0.18 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
    makeStrutBetween('trestle_rear_xbrace_2', [halfFX - 0.04 * S, 0.22 * S, -halfFZ + 0.11 * S], [-halfFX + 0.04 * S, 0.56 * S, -halfFZ + 0.18 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });

    // Rear Recessed Utility Panel & Cable Tray (for rich Back 3/4 view)
    const rearPanel = markNamedPart(makeMesh('rear_utility_panel', makeRecessedPanel(L.frameW - 0.10 * S, 0.16 * S, 0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S), matWood));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, 0.64 * S, -halfFZ + 0.19 * S);
    const rearTray = makeMesh('rear_cable_shelf', makeRecessedPanel(L.frameW * 0.66, 0.072 * S, 0.095 * S, 0.012 * S, 0.056 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    rearTray.position.set(0, 0.52 * S, -halfFZ + 0.13 * S);
    animGroup.add(rearPanel, rearTray);

    // ---- 2. Under-Desk Flat-File Supply Drawer (prismatic_slide) ----
    const drawerHousing = makeMesh('drawer_rail_housing', makeRoundedBox(L.drawerW + 0.06 * S, 0.026 * S, L.drawerD + 0.04 * S, 0.006 * S, 1, 2.5), matFrame);
    drawerHousing.position.set(0, L.drawerY + L.drawerH * 0.5 + 0.014 * S, -0.02 * S);
    animGroup.add(drawerHousing);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`drawer_side_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, L.drawerH + 0.02 * S, L.drawerD + 0.02 * S, 0.005 * S, 1, 2.5), matFrame);
        rail.position.set(sgn * (L.drawerW * 0.5 + 0.018 * S), L.drawerY, -0.02 * S);
        makeStrutBetween(`drawer_hanger_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.drawerW * 0.5 + 0.018 * S), L.drawerY + 0.03 * S, -0.02 * S], [sgn * halfFX, topBarY - 0.02 * S, -0.02 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
        animGroup.add(rail);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerY, L.drawerD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('draft_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('draft_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, sm)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerLiner = makeMesh('draft_drawer_liner', makeRoundedBox(L.drawerW - 0.044 * S, 0.008 * S, L.drawerD - 0.044 * S, 0.002 * S, 1, 2.5), matLeather);
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerLiner);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`draft_drawer_pull_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
        pull.position.set(sgn * (L.drawerW * 0.28), 0, 0.025 * S);
        drawerOff.add(pull);
    }

    // Rolled mini scroll inside drawer
    const miniScrollGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.30 * S], [0, 0.30 * S]], 10);
    const miniScroll = makeMesh('drawer_inner_scroll', miniScrollGeo, matParchment);
    miniScroll.rotation.z = Math.PI * 0.5;
    miniScroll.position.set(0.15 * S, -L.drawerH * 0.14, -L.drawerD * 0.32);
    drawerOff.add(miniScroll);
    miniScrollGeo.dispose();

    // ---- 3. Articulated Tilting Drafting Board (board_tilt_pivot -> board_tilt_offset) ----
    const tiltRad = (openAmount * L.tiltMaxDeg * Math.PI) / 180;
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.55, 0.018 * S], [L.rKnob, 0.024 * S],
        [L.rKnob, 0.044 * S], [L.rKnob * 0.78, 0.052 * S], [0, 0.052 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trunnion = makeMesh(`board_trunnion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.068 * S, 0.010 * S, 2, sm)), matBrass);
        trunnion.position.set(sgn * halfFX, L.tableY - 0.018 * S, L.boardPivotZ);
        const knob = makeMesh(`tilt_lock_knob_${tag}`, knobGeo, matBrass);
        knob.rotation.z = -sgn * Math.PI * 0.5;
        knob.position.set(sgn * (halfFX + 0.026 * S), topBarY, -0.10 * S);
        animGroup.add(trunnion, knob);
    }
    knobGeo.dispose();

    const boardPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.tableY, L.boardPivotZ], {
        role: 'board_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, L.tiltMaxDeg] }, defaultOpenRatio: openAmount
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [tiltRad, 0, 0] });

    const boardCenterZ = -L.boardD * 0.36;
    const boardMain = markNamedPart(makeMesh('drafting_board_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.topThick, L.boardD, 0.014 * S, 2, sm)), matBoard));
    boardMain.position.set(0, 0, boardCenterZ);
    boardOff.add(boardMain);

    // Contrasting hardwood side edge bands & brass corner caps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const band = makeMesh(`board_edge_band_${tag}`, makeRoundedBox(0.022 * S, L.topThick + 0.006 * S, L.boardD + 0.008 * S, 0.006 * S, 1, 2.5), matWood);
        band.position.set(sgn * (L.boardW * 0.5 + 0.006 * S), 0, boardCenterZ);
        boardOff.add(band);

        // Curved brass quadrant arc underneath board
        const arcPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = (i / 8) * (Math.PI * 0.36);
            arcPts.push([-Math.cos(a) * 0.28 * S, -Math.sin(a) * 0.28 * S]);
        }
        for (let i = 8; i >= 0; i--) {
            const a = (i / 8) * (Math.PI * 0.36);
            arcPts.push([-Math.cos(a) * 0.24 * S, -Math.sin(a) * 0.24 * S]);
        }
        const arcGeo = makeBeveledExtrude(arcPts, 0.012 * S, 0.002 * S, { axis: 'x' });
        const arcMesh = makeMesh(`board_tilt_arc_${tag}`, arcGeo, matBrass);
        arcMesh.position.set(sgn * (halfFX - 0.032 * S), -L.topThick * 0.45, -0.06 * S);
        boardOff.add(arcMesh);
    }

    // Front Pencil Ledge & Brass Scale Strip
    const frontEdgeZ = boardCenterZ + L.boardD * 0.5;
    const pencilLedge = markNamedPart(makeMesh('board_pencil_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.02 * S, 0.028 * S, 0.036 * S, 0.007 * S, 2, sm)), matWood));
    pencilLedge.position.set(0, L.topThick * 0.5 + 0.006 * S, frontEdgeZ - 0.012 * S);
    const scaleTrim = makeMesh('board_brass_scale', makeRoundedBox(L.boardW * 0.78, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.5), matBrass);
    scaleTrim.position.set(0, L.topThick * 0.5 + 0.021 * S, frontEdgeZ - 0.012 * S);
    boardOff.add(pencilLedge, scaleTrim);

    // Parallel Straightedge Rule + End Clamps
    const ruleZ = boardCenterZ + 0.14 * S;
    const ruleBar = markNamedPart(makeMesh('parallel_rule_bar', makeRoundedBox(L.boardW + 0.04 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.6), matAcrylic));
    ruleBar.position.set(0, L.topThick * 0.5 + 0.016 * S, ruleZ);
    const ruleSpine = makeMesh('parallel_rule_spine', makeRoundedBox(L.boardW + 0.03 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5), matFrame);
    ruleSpine.position.set(0, L.topThick * 0.5 + 0.022 * S, ruleZ + 0.014 * S);
    boardOff.add(ruleBar, ruleSpine);
    for (const sgn of [-1, 1]) {
        const clampMesh = makeMesh(`parallel_rule_clamp_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.034 * S, 0.068 * S, 0.008 * S, 2, sm)), matBrass);
        clampMesh.position.set(sgn * (L.boardW * 0.5 + 0.016 * S), L.topThick * 0.5 + 0.012 * S, ruleZ);
        boardOff.add(clampMesh);
    }

    // Blueprint Sheet + 512px Technical Plan Decal + 4 Brass Drafting Magnets
    const bpW = Math.min(L.boardW * 0.68, 0.88 * S);
    const bpD = L.boardD * 0.68;
    const bpSheet = markNamedPart(makeMesh('blueprint_sheet', makeRoundedBox(bpW, 0.005 * S, bpD, 0.002 * S, 1, 2.6), matBlueprint));
    bpSheet.position.set(-0.04 * S, L.topThick * 0.5 + 0.0025 * S, boardCenterZ - 0.04 * S);
    boardOff.add(bpSheet);

    mountSurfaceDecal('blueprint_plan_decal', bpSheet, blueprintDecalMat, [bpW * 0.96, bpD * 0.96], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });

    const magGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.008 * S], [0.010 * S, 0.012 * S], [0, 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mag = makeMesh(`blueprint_magnet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, magGeo, matBrass);
            mag.position.set(-0.04 * S + sx * (bpW * 0.44), L.topThick * 0.5 + 0.005 * S, boardCenterZ - 0.04 * S + sz * (bpD * 0.43));
            boardOff.add(mag);
        }
    }
    magGeo.dispose();

    // Translucent 30-60-90 Drafting Set Square & Pencils on Board
    const triOuter = [[0, 0], [0.22 * S, 0], [0, 0.14 * S]];
    const triHole = [[0.035 * S, 0.025 * S], [0.14 * S, 0.025 * S], [0.035 * S, 0.092 * S]];
    const setSquare = makeMesh('drafting_set_square', makeBeveledExtrude(triOuter, 0.006 * S, 0.0015 * S, { axis: 'y', holes: [triHole] }), matAcrylic);
    setSquare.position.set(bpW * 0.24, L.topThick * 0.5 + 0.011 * S, ruleZ - 0.035 * S);
    boardOff.add(setSquare);

    const pencilGeo = makeLatheProfile([[0, 0], [0.005 * S, 0.022 * S], [0.005 * S, 0.16 * S], [0, 0.16 * S]], 6);
    for (let i = 0; i < 2; i++) {
        const pMesh = makeMesh(`drafting_pencil_${i + 1}`, pencilGeo, i === 0 ? matBrass : matLeather);
        pMesh.rotation.set(0, (rand() - 0.5) * 0.08, Math.PI * 0.5);
        pMesh.position.set(-0.18 * S + i * 0.24 * S, L.topThick * 0.5 + 0.008 * S, frontEdgeZ - 0.042 * S);
        boardOff.add(pMesh);
    }
    pencilGeo.dispose();

    // ---- 4. Asymmetric Right-Side (-X) Blueprint Roll Rack & Tool Caddy ----
    const caddyX = -halfFX - L.caddyW * 0.5 - 0.022 * S;
    const caddyY = 0.34 * S;
    const rollBin = markNamedPart(makeMesh('blueprint_roll_bin', makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.018 * S, L.caddyH * 0.84, 0.006 * S, { upAxis: '+y' }), matWood));
    rollBin.position.set(caddyX, caddyY, -0.06 * S);
    animGroup.add(rollBin);

    makeStrutBetween('roll_bin_bracket_top', [caddyX + L.caddyW * 0.42, caddyY + 0.10 * S, -0.06 * S], [-halfFX, caddyY + 0.10 * S, -0.06 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
    makeStrutBetween('roll_bin_bracket_bot', [caddyX + L.caddyW * 0.42, caddyY - 0.10 * S, -0.06 * S], [-halfFX, caddyY - 0.10 * S, -0.06 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });

    const scrollGeo = makeLatheProfile([[0, 0], [L.rScroll, 0], [L.rScroll, 0.54 * S], [L.rScroll * 0.72, 0.54 * S], [L.rScroll * 0.72, 0.46 * S], [0, 0.46 * S]], 12);
    const bandGeo = makeLatheProfile([[L.rScroll * 1.02, 0.24 * S], [L.rScroll * 1.08, 0.24 * S], [L.rScroll * 1.08, 0.27 * S], [L.rScroll * 1.02, 0.27 * S]], 12);
    const scrollOffsets = [[-0.035, -0.08, 0.06, -0.05], [0.032, -0.02, -0.05, 0.06], [-0.018, 0.07, 0.04, 0.07]];
    for (const [idx, [ox, oz, rx, rz]] of scrollOffsets.entries()) {
        const sc = makeMesh(`blueprint_scroll_${idx + 1}`, scrollGeo, idx === 1 ? matBlueprint : matParchment);
        sc.position.set(caddyX + ox * S, caddyY - L.caddyH * 0.36, -0.06 * S + oz * S);
        sc.rotation.set(rx, rand() * 0.5, rz);
        const bd = makeMesh(`blueprint_scroll_band_${idx + 1}`, bandGeo, idx === 1 ? matBrass : matLeather);
        bd.position.copy(sc.position);
        bd.rotation.copy(sc.rotation);
        animGroup.add(sc, bd);
    }
    scrollGeo.dispose();
    bandGeo.dispose();

    // ---- 5. Conditional Architect's Clamp-On Swing-Arm Lamp (Mounted to Board Corner) ----
    if (hasDraftingLamp) {
        const lx = L.boardW * 0.44;
        const lz = boardCenterZ - L.boardD * 0.44;
        const ly = L.topThick * 0.5;

        const clampBody = markNamedPart(makeMesh('lamp_c_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.068 * S, 0.010 * S, 2, sm)), matFrame));
        clampBody.position.set(lx, 0, lz);
        boardOff.add(clampBody);

        const p0 = [lx, ly + 0.02 * S, lz];
        const p1 = [lx + 0.06 * S, ly + 0.30 * S, lz - 0.06 * S];
        const p2 = [lx - 0.16 * S, ly + 0.44 * S, lz + 0.16 * S];

        makeStrutBetween('lamp_arm_low_a', p0, p1, 0.008 * S, matBrass, { parent: boardOff, embed: 0.012 * S, radialSeg: 8 });
        makeStrutBetween('lamp_arm_low_b', [p0[0], p0[1], p0[2] + 0.022 * S], [p1[0], p1[1], p1[2] + 0.022 * S], 0.007 * S, matFrame, { parent: boardOff, embed: 0.012 * S, radialSeg: 8 });
        makeStrutBetween('lamp_arm_up', p1, p2, 0.009 * S, matBrass, { parent: boardOff, embed: 0.012 * S, radialSeg: 8 });

        const elbow = makeMesh('lamp_elbow_joint', makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, sm), matFrame);
        elbow.position.set(p1[0], p1[1], p1[2]);
        boardOff.add(elbow);

        const shadeGeo = makeLatheProfile([
            [0, 0.105 * S], [0.030 * S, 0.105 * S], [0.036 * S, 0.072 * S],
            [0.092 * S, 0], [0.082 * S, 0], [0.028 * S, 0.068 * S], [0, 0.068 * S]
        ], 14);
        const shade = markNamedPart(makeMesh('lamp_dome_shade', shadeGeo, matFrame));
        shade.position.set(p2[0] - 0.015 * S, p2[1] - 0.075 * S, p2[2] + 0.015 * S);
        shade.rotation.set(0.28, 0, 0.24);
        const bulb = makeMesh('lamp_bulb_core', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
        bulb.position.set(p2[0] - 0.022 * S, p2[1] - 0.052 * S, p2[2] + 0.022 * S);
        boardOff.add(shade, bulb);
        shadeGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', boardOff, [0, L.topThick * 0.5 + 0.005 * S, boardCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [caddyX, caddyY + L.caddyH * 0.5, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_drafting_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_drafting_board_obb',
        type: 'box',
        parentNode: boardOff,
        center: [0, 0, boardCenterZ],
        halfExtents: [L.boardW * 0.5, L.topThick * 0.6, L.boardD * 0.5],
        layer: 'prop'
    });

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