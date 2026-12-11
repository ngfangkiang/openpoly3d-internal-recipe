// Asset: laboratory_work_bench | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic laboratory workbench with sliding instrument drawer, recessed chemical cabinet,
// stainless lab sink & gooseneck faucet, microscope/glassware kit, and optional overhead reagent gantry.

export const meta = {
    id: 'laboratory_work_bench',
    name: 'Laboratory Work Bench',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['laboratory', 'workbench', 'lab_bench', 'furniture', 'science', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'slate_chemistry', 'cleanroom_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.14 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Bench', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.56, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Prep Table', values: { colorway: 'slate_chemistry', accentColor: '', widthSpan: 1.28, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Open Lab Rig', values: { colorway: 'cleanroom_teal', accentColor: '', widthSpan: 1.84, hasOverheadRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Bio-Lab', values: { colorway: 'slate_chemistry', accentColor: '#00E5FF', widthSpan: 1.56, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Island Bench', values: { colorway: 'clinical_white', accentColor: '#FF9E2C', widthSpan: 1.70, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lab_fume_hood', 'mobile_medical_cart', 'lab_ergonomic_stool', 'chemical_storage_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'slate_chemistry', 'cleanroom_teal'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.28, 1.84, 1.56);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { body: '#E8EEF2', top: '#2E343D', frame: '#B4C0CC', trim: '#D4A24C', rubber: '#333942', liquidA: '#00D4FF', liquidB: '#FF8C32', glow: '#00E5FF' },
        slate_chemistry: { body: '#49525E', top: '#22262D', frame: '#9AA7B5', trim: '#D4A24C', rubber: '#262B33', liquidA: '#38E89A', liquidB: '#FF4B72', glow: '#38E89A' },
        cleanroom_teal: { body: '#DCECEB', top: '#2C3A40', frame: '#A9BAC4', trim: '#C8A452', rubber: '#2D373C', liquidA: '#2F88FF', liquidB: '#FF9E2C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchH = 0.78 * S;
    const benchD = 0.76 * S;
    const topThick = 0.048 * S;
    const pedW = 0.46 * S;
    const pedD = benchD - 0.14 * S;
    const pedH = benchH - topThick - 0.09 * S;
    const pedX = benchW * 0.5 - pedW * 0.5 - 0.075 * S;
    const pedCenterZ = 0.015 * S;
    const pedFrontZ = pedCenterZ + pedD * 0.5;
    const drawerH = 0.135 * S;
    const cabH = pedH - drawerH - 0.025 * S;
    const gantryZ = -benchD * 0.5 + 0.085 * S;
    const shelfY = benchH + 0.50 * S;

    const L = strictLayout({
        S, benchW, benchH, benchD, topThick,
        apronH: 0.085 * S,
        legOffsetX: benchW * 0.5 - 0.055 * S,
        legOffsetZ: benchD * 0.5 - 0.055 * S,
        legThick: 0.046 * S,
        pedW, pedD, pedH, pedX, pedCenterZ, pedFrontZ,
        pedBotY: 0.09 * S,
        drawerW: pedW - 0.044 * S,
        drawerH,
        drawerD: pedD - 0.06 * S,
        drawerY: benchH - topThick - drawerH * 0.5 - 0.018 * S,
        drawerStroke: 0.30 * S,
        cabH,
        cabMidY: 0.09 * S + cabH * 0.5 + 0.01 * S,
        cabShelfY: 0.09 * S + cabH * 0.48,
        sinkX: -benchW * 0.5 + 0.24 * S,
        sinkZ: -benchD * 0.5 + 0.23 * S,
        gantryZ,
        gantryH: 0.68 * S,
        shelfY,
        shelfThick: 0.032 * S,
        shelfD: 0.24 * S,
        hasOverheadRack: hasOverheadRack ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matBody = makeMat('mat_lab_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTop = makeMat('mat_lab_top', 'secondary_trim', {
        color: pal.top, roughness: 0.56, metalness: 0.04, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#BCE8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquidA = makeMat('mat_lab_liquid_a', 'emissive_core', {
        color: pal.liquidA, roughness: 0.14, metalness: 0.05,
        emissive: pal.liquidA, emissiveIntensity: nightMode ? 0.85 : 0.15,
        dayEmissive: pal.liquidA, dayEmissiveIntensity: 0.15, nightEmissive: pal.liquidA, nightEmissiveIntensity: 0.85
    });
    const matLiquidB = makeMat('mat_lab_liquid_b', 'cloth_accent', {
        color: pal.liquidB, roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_lab_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4A66';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('BIO-LAB TELEMETRY', 24, 48, w - 48);
        ctx.fillStyle = '#8BE9FD';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('pH 7.02   22.4 C', 24, 96, w - 48);
        ctx.fillStyle = '#50FA7B';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('FLOW: NOMINAL', 24, 136, w - 48);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 18; i++) {
            const px = 24 + (i / 18) * (w - 48);
            const py = 192 + Math.sin(i * 0.75) * 24;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: '#00A8C8', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matSafetyDecal = makeCanvasDecal('mat_lab_safety_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5C438';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E232A';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CHEM STORAGE', 22, 54, w - 44);
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CLASS-B · VENTED', 22, 94, w - 44);
    }, { width: 256, height: 128, transparent: false, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_body) matByName.mat_lab_body.color.set(p.body);
        if (matByName.mat_lab_top) matByName.mat_lab_top.color.set(p.top);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.frame);
        if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.trim);
        if (matByName.mat_lab_rubber) matByName.mat_lab_rubber.color.set(p.rubber);
        if (matByName.mat_lab_liquid_a) {
            matByName.mat_lab_liquid_a.color.set(p.liquidA);
            setDayEmissive(matByName.mat_lab_liquid_a, p.liquidA, 0.15);
            setNightEmissive(matByName.mat_lab_liquid_a, p.liquidA, 0.85);
        }
        if (matByName.mat_lab_liquid_b) matByName.mat_lab_liquid_b.color.set(p.liquidB);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.28);
            setNightEmissive(matByName.mat_lab_glow, g, 1.55);
        }
    });

    // 1. Primary Epoxy Countertop & Backsplash
    const tabletop = markNamedPart(makeMesh(
        'bench_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.014 * S, 2, smooth)),
        matTop
    ));
    tabletop.position.set(0, L.benchH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const backsplash = markNamedPart(makeMesh(
        'bench_backsplash',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.016 * S, 0.075 * S, 0.028 * S, 0.008 * S, 2, smooth)),
        matTop
    ));
    backsplash.position.set(0, L.benchH + 0.032 * S, -L.benchD * 0.5 + 0.018 * S);
    animGroup.add(backsplash);

    // 2. Structural Steel Frame, Corner Legs & Leveling Feet (Continuous Stretcher & Apron Continuity)
    const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.016 * S], [0.015 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const legH = L.benchH - L.topThick - 0.020 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legOffsetX;
            const lz = sz * L.legOffsetZ;
            const foot = makeMesh(`bench_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.legThick, legH, L.legThick, 0.008 * S, 2, smooth)), matSteel));
            leg.position.set(lx, 0.026 * S + legH * 0.5, lz);
            animGroup.add(foot, leg);
        }
        makeStrutBetween(
            `bench_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legOffsetX, 0.14 * S, -L.legOffsetZ],
            [sx * L.legOffsetX, 0.14 * S, L.legOffsetZ],
            0.016 * S, matSteel, { parent: animGroup, embed: 0.018 * S }
        );
    }
    footGeo.dispose();

    const apronY = L.benchH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const frontApron = markNamedPart(makeMesh('bench_apron_front', makeRoundedBox(L.benchW - 0.11 * S, L.apronH * 0.58, 0.032 * S, 0.006 * S, 1, smooth), matSteel));
    frontApron.position.set(0, apronY + 0.014 * S, L.legOffsetZ);
    const rearCrossbar = makeStrutBetween('bench_rear_crossbar', [-L.legOffsetX, 0.14 * S, -L.legOffsetZ], [L.legOffsetX, 0.14 * S, -L.legOffsetZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    animGroup.add(frontApron);

    // 3. Rear Service Panel, Cable Management Tray & Utility Gas/Vacuum Manifold (-Z Back-3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'bench_rear_service_panel',
        makeRecessedPanel(L.benchW - 0.12 * S, 0.24 * S, 0.036 * S, 0.024 * S, 0.016 * S, 0.005 * S),
        matBody
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.benchH - L.topThick - 0.13 * S, -L.legOffsetZ - 0.004 * S);
    const cableTray = makeMesh(
        'bench_rear_cable_tray',
        makeRecessedPanel(L.benchW * 0.62, 0.075 * S, 0.085 * S, 0.012 * S, 0.060 * S, 0.004 * S, { upAxis: '+y' }),
        matSteel
    );
    cableTray.position.set(-0.08 * S, L.benchH - L.topThick - 0.28 * S, -L.legOffsetZ + 0.045 * S);
    animGroup.add(rearPanel, cableTray);

    const pipeZ = -L.legOffsetZ - 0.032 * S;
    const gasPipe = makeMesh('bench_rear_gas_pipe', makeTaperedTube([
        [-L.benchW * 0.36, L.benchH - 0.20 * S, pipeZ],
        [L.benchW * 0.36, L.benchH - 0.20 * S, pipeZ],
        [L.benchW * 0.36, 0.15 * S, pipeZ]
    ], 0.011 * S, 16, 8), matBrass);
    const vacPipe = makeMesh('bench_rear_vacuum_pipe', makeTaperedTube([
        [-L.benchW * 0.32, L.benchH - 0.25 * S, pipeZ],
        [L.benchW * 0.32, L.benchH - 0.25 * S, pipeZ],
        [L.benchW * 0.32, 0.15 * S, pipeZ]
    ], 0.010 * S, 16, 8), matRubber);
    animGroup.add(gasPipe, vacPipe);

    // 4. Right-Side (+X) Pedestal Cabinet with True Recessed Cavity, Interior Shelf, Articulated Door & Sliding Top Drawer
    const pedPlinth = makeMesh('bench_pedestal_plinth', makeRoundedBox(L.pedW - 0.02 * S, 0.045 * S, L.pedD - 0.02 * S, 0.008 * S, 1, smooth), matSteel);
    pedPlinth.position.set(L.pedX, L.pedBotY + 0.022 * S, L.pedCenterZ);
    makeStrutBetween('bench_pedestal_support_bar', [L.pedX - L.pedW * 0.45, 0.14 * S, -L.legOffsetZ], [L.pedX - L.pedW * 0.45, 0.14 * S, L.legOffsetZ], 0.015 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
    animGroup.add(pedPlinth);

    const cabCarcass = markNamedPart(makeMesh(
        'bench_cabinet_carcass',
        makeRecessedPanel(L.pedW, L.cabH, L.pedD, 0.028 * S, L.pedD * 0.78, 0.008 * S, { face: '+z' }),
        matBody
    ));
    cabCarcass.position.set(L.pedX, L.cabMidY, L.pedCenterZ);
    const cabShelf = makeMesh('bench_cabinet_inner_shelf', makeRoundedBox(L.pedW - 0.064 * S, 0.018 * S, L.pedD * 0.68, 0.004 * S, 1, smooth), matSteel);
    cabShelf.position.set(L.pedX, L.cabShelfY, L.pedCenterZ - 0.03 * S);
    const drawerShell = makeMesh(
        'bench_drawer_housing',
        makeRecessedPanel(L.pedW, L.drawerH + 0.024 * S, L.pedD, 0.022 * S, L.pedD * 0.80, 0.006 * S, { face: '+z' }),
        matBody
    );
    drawerShell.position.set(L.pedX, L.drawerY, L.pedCenterZ);
    animGroup.add(cabCarcass, cabShelf, drawerShell);

    // Articulated Lower Cabinet Door (Hinged at +X outer rim, swings outward +Y toward +Z)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_cab_pivot', animGroup, [
        L.pedX + L.pedW * 0.5 - 0.014 * S,
        L.cabMidY,
        L.pedFrontZ + 0.006 * S
    ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_cab_offset', { rot: [0, openAmount * 1.48, 0] });
    const cabDoorW = L.pedW - 0.016 * S;
    const cabDoorMesh = markNamedPart(makeMesh(
        'bench_cabinet_door',
        bakeConvexEdgeHighlight(makeRoundedBox(cabDoorW, L.cabH - 0.014 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matBody
    ));
    cabDoorMesh.position.set(-cabDoorW * 0.5 + 0.006 * S, 0, 0.008 * S);
    const cabHandle = makeMesh('bench_cabinet_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.026 * S, 0.005 * S, 1, smooth)), matSteel);
    cabHandle.position.set(-cabDoorW + 0.042 * S, 0.08 * S, 0.028 * S);
    doorOff.add(cabDoorMesh, cabHandle);

    const doorPlaque = makeMesh('bench_door_safety_plaque', makeRoundedBox(0.14 * S, 0.070 * S, 0.008 * S, 0.002 * S, 1, smooth), matSteel);
    mountOnBounds(doorPlaque, cabDoorMesh, '+z', 0.002 * S, [0.02 * S, 0.09 * S, 0], doorOff);
    mountSurfaceDecal('bench_door_safety_decal', doorPlaque, matSafetyDecal, [0.132 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`bench_door_louver_${i + 1}`, makeRoundedBox(cabDoorW * 0.56, 0.010 * S, 0.010 * S, 0.003 * S, 1, smooth), matSteel);
        louver.position.set(-cabDoorW * 0.5 + 0.006 * S, -L.cabH * 0.24 - i * 0.024 * S, 0.022 * S);
        doorOff.add(louver);
    }

    // Articulated Top Instrument Drawer (prismatic_slide along +Z, upward +Y recessed cavity)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.pedX, L.drawerY, L.pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bench_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.012 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
    const drawerFront = makeMesh('bench_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.014 * S, L.drawerH + 0.006 * S, 0.024 * S, 0.007 * S, 2, smooth)), matBody);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('bench_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, smooth)), matSteel);
    drawerPull.position.set(0, 0, 0.028 * S);
    const drawerLiner = makeMesh('bench_drawer_liner', makeRoundedBox(L.drawerW - 0.044 * S, 0.010 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, smooth), matRubber);
    drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5 - 0.004 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLiner);

    // 5. Integrated Lab Sink Basin & Gooseneck Faucet (-X Corner)
    const sinkBasin = markNamedPart(makeMesh(
        'bench_lab_sink',
        makeRecessedPanel(0.32 * S, 0.14 * S, 0.28 * S, 0.022 * S, 0.115 * S, 0.006 * S, { upAxis: '+y' }),
        matSteel
    ));
    sinkBasin.position.set(L.sinkX, L.benchH - 0.060 * S, L.sinkZ);
    const faucetBaseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.032 * S], [0.014 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const faucetBase = makeMesh('bench_faucet_base', faucetBaseGeo, matBrass);
    faucetBase.position.set(L.sinkX, L.benchH - 0.004 * S, L.sinkZ - 0.165 * S);
    const faucetNeck = markNamedPart(makeMesh('bench_faucet_neck', makeTaperedTube([
        [L.sinkX, L.benchH + 0.025 * S, L.sinkZ - 0.165 * S],
        [L.sinkX, L.benchH + 0.21 * S, L.sinkZ - 0.165 * S],
        [L.sinkX, L.benchH + 0.27 * S, L.sinkZ - 0.105 * S],
        [L.sinkX, L.benchH + 0.23 * S, L.sinkZ - 0.035 * S],
        [L.sinkX, L.benchH + 0.175 * S, L.sinkZ - 0.035 * S]
    ], [0.011 * S, 0.010 * S, 0.010 * S, 0.009 * S, 0.012 * S], 18, 10), matSteel));
    const valveL = makeMesh('bench_faucet_valve_l', makeRoundedBox(0.036 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, smooth), matBrass);
    valveL.position.set(L.sinkX + 0.045 * S, L.benchH + 0.028 * S, L.sinkZ - 0.165 * S);
    const valveR = makeMesh('bench_faucet_valve_r', makeRoundedBox(0.036 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, smooth), matBrass);
    valveR.position.set(L.sinkX - 0.045 * S, L.benchH + 0.028 * S, L.sinkZ - 0.165 * S);
    animGroup.add(sinkBasin, faucetBase, faucetNeck, valveL, valveR);
    faucetBaseGeo.dispose();

    // 6. Benchtop Lab Props: Anti-Static Work Mat, Precision Microscope, Test-Tube Rack & Flask
    const workMat = makeMesh('bench_antistatic_mat', makeRoundedBox(0.46 * S, 0.008 * S, 0.34 * S, 0.004 * S, 1, smooth), matRubber);
    workMat.position.set(-0.08 * S, L.benchH + 0.003 * S, 0.08 * S);
    animGroup.add(workMat);

    // Precision Microscope (on +X side of countertop)
    const micX = L.pedX - 0.04 * S;
    const micZ = 0.04 * S;
    const micBase = markNamedPart(makeMesh('bench_microscope_base', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.18 * S, 0.010 * S, 2, smooth)), matBody));
    micBase.position.set(micX, L.benchH + 0.014 * S, micZ);
    micBase.rotation.y = -0.24;
    const micArm = makeMesh('bench_microscope_arm', makeTaperedTube([
        [micX, L.benchH + 0.024 * S, micZ - 0.055 * S],
        [micX, L.benchH + 0.13 * S, micZ - 0.085 * S],
        [micX, L.benchH + 0.24 * S, micZ - 0.045 * S],
        [micX, L.benchH + 0.27 * S, micZ + 0.005 * S]
    ], [0.020 * S, 0.018 * S, 0.016 * S, 0.015 * S], 16, 8), matBody);
    const micStage = makeMesh('bench_microscope_stage', makeRoundedBox(0.11 * S, 0.014 * S, 0.11 * S, 0.004 * S, 1, smooth), matRubber);
    micStage.position.set(micX, L.benchH + 0.115 * S, micZ + 0.012 * S);
    const micIlluminator = makeMesh('bench_microscope_lamp', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.016 * S], [0, 0.016 * S]], 10), matGlow, false);
    micIlluminator.position.set(micX, L.benchH + 0.028 * S, micZ + 0.018 * S);
    const micTubeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.095 * S], [0.016 * S, 0.115 * S], [0, 0.115 * S]], 10);
    const micEyepiece = makeMesh('bench_microscope_eyepiece', micTubeGeo, matSteel);
    micEyepiece.position.set(micX, L.benchH + 0.255 * S, micZ + 0.005 * S);
    micEyepiece.rotation.x = 0.55;
    const micObjGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.010 * S, 0.045 * S], [0, 0.045 * S]], 8);
    const micObj = makeMesh('bench_microscope_objective', micObjGeo, matBrass);
    micObj.position.set(micX, L.benchH + 0.165 * S, micZ + 0.012 * S);
    animGroup.add(micBase, micArm, micStage, micIlluminator, micEyepiece, micObj);
    micTubeGeo.dispose();
    micObjGeo.dispose();

    // Test-Tube Rack & 4 Borosilicate Glass Tubes with Inner Reagent Liquids
    const rackX = 0.02 * S;
    const rackZ = -0.14 * S;
    const rackBot = makeMesh('bench_tube_rack_base', makeRoundedBox(0.20 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, smooth), matSteel);
    rackBot.position.set(rackX, L.benchH + 0.006 * S, rackZ);
    const rackTop = makeMesh('bench_tube_rack_top', makeRoundedBox(0.20 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, smooth), matSteel);
    rackTop.position.set(rackX, L.benchH + 0.092 * S, rackZ);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bench_rack_post_${sgn > 0 ? 'l' : 'r'}`, [rackX + sgn * 0.086 * S, L.benchH + 0.008 * S, rackZ], [rackX + sgn * 0.086 * S, L.benchH + 0.094 * S, rackZ], 0.006 * S, matSteel, { parent: animGroup });
    }
    const tubeGlassGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.008 * S], [0.012 * S, 0.135 * S], [0.015 * S, 0.140 * S], [0, 0.140 * S]], 10);
    const tubeLiqGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.006 * S], [0.009 * S, 0.072 * S], [0, 0.072 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const tx = rackX + (i - 1.5) * 0.042 * S;
        const tubeLiq = makeMesh(`bench_tube_liquid_${i + 1}`, tubeLiqGeo, i % 2 === 0 ? matLiquidA : matLiquidB);
        tubeLiq.position.set(tx, L.benchH + 0.016 * S, rackZ);
        const tubeGlass = makeMesh(`bench_test_tube_${i + 1}`, tubeGlassGeo, matGlass, false);
        tubeGlass.position.set(tx, L.benchH + 0.012 * S, rackZ);
        animGroup.add(tubeLiq, tubeGlass);
    }
    animGroup.add(rackBot, rackTop);
    tubeGlassGeo.dispose();
    tubeLiqGeo.dispose();

    // Erlenmeyer Flask on Anti-Static Mat
    const flaskX = -0.22 * S;
    const flaskZ = 0.10 * S;
    const flaskGlassGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.054 * S, 0.012 * S],
        [0.020 * S, 0.095 * S], [0.018 * S, 0.135 * S], [0.023 * S, 0.142 * S], [0, 0.142 * S]
    ], 12);
    const flaskLiqGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.010 * S], [0.032 * S, 0.055 * S], [0, 0.055 * S]
    ], 10);
    const flaskLiq = makeMesh('bench_flask_liquid', flaskLiqGeo, matLiquidA);
    flaskLiq.position.set(flaskX, L.benchH + 0.008 * S, flaskZ);
    const flaskGlass = markNamedPart(makeMesh('bench_erlenmeyer_flask', flaskGlassGeo, matGlass, false));
    flaskGlass.position.set(flaskX, L.benchH + 0.005 * S, flaskZ);
    animGroup.add(flaskLiq, flaskGlass);
    flaskGlassGeo.dispose();
    flaskLiqGeo.dispose();

    // 7. Optional Overhead Reagent Gantry, Task Light Bar, Utility Rail & Telemetry Screen
    if (hasOverheadRack) {
        const postX = L.legOffsetX;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`bench_gantry_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.gantryH, 0.052 * S, 0.008 * S, 2, smooth)), matSteel));
            post.position.set(sgn * postX, L.benchH + L.gantryH * 0.5 - 0.016 * S, L.gantryZ);
            const bracket = makeMesh(`bench_gantry_bracket_${tag}`, makeRoundedBox(0.064 * S, 0.036 * S, 0.082 * S, 0.006 * S, 1, smooth), matSteel);
            bracket.position.set(sgn * postX, L.benchH + 0.014 * S, L.gantryZ);
            animGroup.add(post, bracket);
        }

        // Power & Utility Distribution Rail
        const utilRail = markNamedPart(makeMesh('bench_utility_rail', makeRoundedBox(L.benchW - 0.10 * S, 0.088 * S, 0.068 * S, 0.008 * S, 2, smooth), matBody));
        utilRail.position.set(0, L.benchH + 0.16 * S, L.gantryZ + 0.018 * S);
        animGroup.add(utilRail);
        for (let i = 0; i < 4; i++) {
            const ox = -L.benchW * 0.24 + i * 0.14 * S;
            const outlet = makeMesh(`bench_power_outlet_${i + 1}`, makeRecessedPanel(0.052 * S, 0.046 * S, 0.018 * S, 0.008 * S, 0.009 * S, 0.002 * S), matRubber);
            outlet.position.set(ox, L.benchH + 0.16 * S, L.gantryZ + 0.050 * S);
            animGroup.add(outlet);
        }

        // Upper Reagent Shelf + Safety Guard Rail
        const shelf = markNamedPart(makeMesh('bench_reagent_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.04 * S, L.shelfThick, L.shelfD, 0.008 * S, 2, smooth)), matBody));
        shelf.position.set(0, L.shelfY, L.gantryZ + 0.045 * S);
        const guardRail = makeStrutBetween(
            'bench_shelf_guard_rail',
            [-postX + 0.01 * S, L.shelfY + 0.052 * S, L.gantryZ + 0.045 * S + L.shelfD * 0.45],
            [postX - 0.01 * S, L.shelfY + 0.052 * S, L.gantryZ + 0.045 * S + L.shelfD * 0.45],
            0.006 * S, matSteel, { parent: animGroup }
        );
        for (const gx of [-postX * 0.55, 0, postX * 0.55]) {
            makeStrutBetween(`bench_guard_stanchion_${gx.toFixed(2)}`, [gx, L.shelfY + 0.01 * S, L.gantryZ + 0.045 * S + L.shelfD * 0.45], [gx, L.shelfY + 0.052 * S, L.gantryZ + 0.045 * S + L.shelfD * 0.45], 0.005 * S, matSteel, { parent: animGroup });
        }
        animGroup.add(shelf);

        // Under-Shelf LED Task Light Bar (Localized Emissive)
        const lightHousing = makeMesh('bench_task_light_housing', makeRoundedBox(L.benchW * 0.68, 0.026 * S, 0.068 * S, 0.006 * S, 1, smooth), matSteel);
        lightHousing.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.012 * S, L.gantryZ + 0.08 * S);
        const lightStrip = markNamedPart(makeMesh('bench_task_light_strip', makeRoundedBox(L.benchW * 0.62, 0.012 * S, 0.042 * S, 0.003 * S, 1, smooth), matGlow, false));
        lightStrip.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.024 * S, L.gantryZ + 0.08 * S);
        animGroup.add(lightHousing, lightStrip);

        // Mounted Digital Lab Telemetry Display on +X Gantry Upright
        const monX = postX - 0.18 * S;
        const monY = L.benchH + 0.34 * S;
        const monZ = L.gantryZ + 0.052 * S;
        const monBezel = markNamedPart(makeMesh('bench_telemetry_monitor', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.028 * S, 0.008 * S, 2, smooth)), matRubber));
        monBezel.position.set(monX, monY, monZ);
        monBezel.rotation.y = -0.14;
        makeStrutBetween('bench_monitor_mount_arm', [postX, monY, L.gantryZ], [monX + 0.08 * S, monY, monZ - 0.008 * S], 0.012 * S, matSteel, { parent: animGroup });
        animGroup.add(monBezel);
        mountSurfaceDecal('bench_telemetry_screen', monBezel, matScreenDecal, [0.248 * S, 0.128 * S], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        // Reagent Bottles & Supply Bin on Upper Shelf
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.095 * S],
            [0.018 * S, 0.125 * S], [0.018 * S, 0.148 * S], [0, 0.148 * S]
        ], 10);
        const capGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.021 * S, 0.022 * S], [0, 0.022 * S]], 8);
        const bottleBaseY = L.shelfY + L.shelfThick * 0.5 - 0.003 * S;
        const bottleZ = L.gantryZ + 0.042 * S;
        for (let i = 0; i < 3; i++) {
            const bx = -L.benchW * 0.30 + i * 0.105 * S;
            const bMat = i === 1 ? matLiquidA : (i === 2 ? matLiquidB : matGlass);
            const bottle = makeMesh(`bench_reagent_bottle_${i + 1}`, bottleGeo, bMat, i !== 0);
            bottle.position.set(bx, bottleBaseY, bottleZ + (rand() - 0.5) * 0.02 * S);
            bottle.rotation.y = (rand() - 0.5) * 0.25;
            const cap = makeMesh(`bench_reagent_cap_${i + 1}`, capGeo, matRubber);
            cap.position.set(bx, bottleBaseY + 0.142 * S, bottle.position.z);
            animGroup.add(bottle, cap);
        }
        bottleGeo.dispose();
        capGeo.dispose();

        const supplyBin = makeMesh(
            'bench_shelf_supply_bin',
            makeRecessedPanel(0.24 * S, 0.10 * S, 0.17 * S, 0.014 * S, 0.080 * S, 0.004 * S, { upAxis: '+y' }),
            matSteel
        );
        supplyBin.position.set(L.benchW * 0.26, bottleBaseY + 0.048 * S, bottleZ);
        animGroup.add(supplyBin);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [-0.08 * S, L.benchH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_1', animGroup, [L.pedX, L.cabShelfY + 0.012 * S, L.pedCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (hasOverheadRack) {
        addSocket('top_stack', animGroup, [0, L.shelfY + L.shelfThick * 0.5, L.gantryZ + 0.045 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addCollider({
        name: 'col_bench_base', type: 'box', parentNode: animGroup,
        center: [0, L.benchH * 0.5, 0],
        halfExtents: [L.benchW * 0.5, L.benchH * 0.5, L.benchD * 0.5],
        layer: 'prop'
    });
    if (hasOverheadRack) {
        addCollider({
            name: 'col_bench_gantry', type: 'box', parentNode: animGroup,
            center: [0, L.benchH + L.gantryH * 0.5, L.gantryZ + 0.04 * S],
            halfExtents: [L.benchW * 0.5, L.gantryH * 0.5, 0.14 * S],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}