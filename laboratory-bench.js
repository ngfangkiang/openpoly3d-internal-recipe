// Asset: laboratory_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'laboratory_bench',
    name: 'Laboratory Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['laboratory', 'lab_bench', 'science', 'chemistry', 'furniture', 'workstation', 'campus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_lab', options: ['clinical_lab', 'campus_oak', 'biohazard_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.30, max: 1.90, step: 0.15 },
        hasReagentShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Science Bench', values: { colorway: 'clinical_lab', accentColor: '', widthSpan: 1.60, hasReagentShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Campus Table', values: { colorway: 'campus_oak', accentColor: '', widthSpan: 1.30, hasReagentShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Bio-Lab Station', values: { colorway: 'biohazard_pro', accentColor: '', widthSpan: 1.90, hasReagentShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Analysis', values: { colorway: 'clinical_lab', accentColor: '#00E5FF', widthSpan: 1.60, hasReagentShelf: true, openAmount: 0.4, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Open Oak Workbench', values: { colorway: 'campus_oak', accentColor: '#FF9E2C', widthSpan: 1.75, hasReagentShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lab_stool_swivel', 'fume_hood_cabinet', 'science_microscope_kit', 'campus_storage_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_lab', 'campus_oak', 'biohazard_pro'], 'clinical_lab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.90, 1.60);
    const hasReagentShelf = options.hasReagentShelf !== undefined ? Boolean(options.hasReagentShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasReagentShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_lab: {
            body: '#E6ECEF', top: '#2E343D', frame: '#4A5563', steel: '#C4CFD9',
            brass: '#D4A24C', rubber: '#262A30', accent: '#2F6FD6',
            liquidA: '#00D4E8', liquidB: '#FF8A3D', glow: '#00E5FF', isWood: false
        },
        campus_oak: {
            body: '#9C6B3F', top: '#2A2E34', frame: '#363C44', steel: '#B8C4D0',
            brass: '#D8A84E', rubber: '#24272B', accent: '#3B8C5A',
            liquidA: '#3FD884', liquidB: '#FF9E2C', glow: '#FF9E2C', isWood: true
        },
        biohazard_pro: {
            body: '#4A5968', top: '#22262C', frame: '#2E353E', steel: '#CBD5DF',
            brass: '#C99B42', rubber: '#1F2227', accent: '#E0A82E',
            liquidA: '#5AE848', liquidB: '#00C8FF', glow: '#5AE848', isWood: false
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_lab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchH = 0.77 * S;
    const benchD = 0.78 * S;
    const topThick = 0.048 * S;
    const pedW = Math.min(0.54 * S, benchW * 0.36);
    const pedD = 0.66 * S;
    const plinthH = 0.085 * S;
    const underTopY = benchH - topThick;
    const pedH = underTopY - plinthH;
    const pedX = benchW * 0.5 - pedW * 0.5 - 0.055 * S;
    const apronH = 0.135 * S;
    const kneeLeftX = pedX - pedW * 0.5;
    const rightLegX = -benchW * 0.5 + 0.075 * S;
    const kneeSpanW = kneeLeftX - rightLegX;
    const kneeCenterX = (kneeLeftX + rightLegX) * 0.5;

    const L = strictLayout({
        S, benchW, benchH, benchD, topThick, underTopY,
        backsplashH: 0.085 * S, backsplashD: 0.036 * S,
        pedW, pedD, pedH, pedX, plinthH,
        apronH, kneeLeftX, rightLegX, kneeSpanW, kneeCenterX,
        drawerH: 0.13 * S, drawerD: pedD - 0.08 * S, drawerStroke: 0.28 * S,
        centerDrawerW: Math.max(0.36 * S, kneeSpanW - 0.24 * S),
        centerDrawerH: 0.105 * S, centerDrawerD: 0.48 * S, centerDrawerStroke: 0.24 * S,
        cabH: pedH - 0.155 * S,
        shelfH: 0.46 * S, shelfY: benchH + 0.46 * S, shelfD: 0.24 * S, shelfThick: 0.032 * S,
        shelfZ: -benchD * 0.5 + 0.15 * S,
        sinkW: 0.34 * S, sinkD: 0.32 * S, sinkX: rightLegX + 0.22 * S, sinkZ: -0.08 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_bench_body', pal.isWood ? 'wood_natural' : 'primary_surface', {
        color: pal.body, roughness: pal.isWood ? 0.72 : 0.46, metalness: pal.isWood ? 0.02 : 0.08,
        microKind: pal.isWood ? 'wood' : 'panel_lines'
    });
    const matTop = makeMat('mat_bench_top', 'secondary_trim', {
        color: pal.top, roughness: 0.62, metalness: 0.05, microKind: 'stone'
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_bench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_bench_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.06
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquidA = makeMat('mat_bench_liquid_a', 'emissive_core', {
        color: pal.liquidA, roughness: 0.14, metalness: 0.04,
        emissive: pal.liquidA, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: pal.liquidA, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.liquidA, nightEmissiveIntensity: 0.85
    });
    const matLiquidB = makeMat('mat_bench_liquid_b', 'cloth_accent', {
        color: pal.liquidB, roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_lab_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E252E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0A82E';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E0A82E';
        ctx.fillRect(16, 16, w - 32, 34);
        ctx.fillStyle = '#14181F';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CHEM-LAB 04', w * 0.5, 41, w - 40);
        ctx.fillStyle = '#E6F0F8';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('SAFETY GLASSES REQ.', w * 0.5, 84, w - 36);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = '14px monospace';
        ctx.fillText('MAX LOAD 250 KG', w * 0.5, 110, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.15, transparent: false });

    const screenDecalMat = makeCanvasDecal('mat_lab_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C4E6E';
        ctx.lineWidth = 4;
        for (let i = 1; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(20, i * (h / 4));
            ctx.lineTo(w - 20, i * (h / 4));
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let x = 24; x <= w - 24; x += 12) {
            const t = (x - 24) / (w - 48);
            const y = h * 0.56 - Math.sin(t * Math.PI * 3.2) * (h * 0.18) - Math.cos(t * Math.PI * 6.0) * (h * 0.06);
            if (x === 24) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('pH 7.04', 28, 56, 220);
        ctx.fillStyle = '#FF9E2C';
        ctx.textAlign = 'right';
        ctx.fillText('22.4 C', w - 28, 56, 200);
        ctx.fillStyle = '#8FB8D0';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('SPECTRO-LINK ONLINE', 28, h - 24, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_body) matByName.mat_bench_body.color.set(p.body);
        if (matByName.mat_bench_top) matByName.mat_bench_top.color.set(p.top);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_accent) matByName.mat_bench_accent.color.set(p.accent);
        if (matByName.mat_bench_liquid_a) {
            matByName.mat_bench_liquid_a.color.set(p.liquidA);
            setDayEmissive(matByName.mat_bench_liquid_a, p.liquidA, 0.12);
            setNightEmissive(matByName.mat_bench_liquid_a, p.liquidA, 0.85);
        }
        if (matByName.mat_bench_liquid_b) matByName.mat_bench_liquid_b.color.set(p.liquidB);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.28);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
        if (matByName.mat_lab_screen_decal) {
            setDayEmissive(matByName.mat_lab_screen_decal, g, 0.22);
            setNightEmissive(matByName.mat_lab_screen_decal, g, 0.85);
        }
    });

    // ---- 1. Primary Epoxy Tabletop & Backsplash ----
    const tabletop = markNamedPart(makeMesh('bench_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.014 * S, 2, L.smooth)), matTop));
    tabletop.position.set(0, L.benchH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const backsplash = markNamedPart(makeMesh('bench_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.016 * S, L.backsplashH, L.backsplashD, 0.008 * S, 2, L.smooth)), matTop));
    backsplash.position.set(0, L.benchH + L.backsplashH * 0.5 - 0.010 * S, -L.benchD * 0.5 + L.backsplashD * 0.5 + 0.006 * S);
    animGroup.add(backsplash);

    // ---- 2. Left Under-Bench Storage Pedestal (+X side) ----
    const plinth = markNamedPart(makeMesh('bench_pedestal_plinth', makeRoundedBox(L.pedW - 0.032 * S, L.plinthH + 0.012 * S, L.pedD - 0.048 * S, 0.008 * S, 1, 2.5), matFrame));
    plinth.position.set(L.pedX, L.plinthH * 0.5, -0.012 * S);
    animGroup.add(plinth);

    const pedDrawerY = L.underTopY - L.drawerH * 0.5 - 0.006 * S;
    const pedUpperShell = makeMesh('bench_pedestal_upper', makeRoundedBox(L.pedW, L.drawerH + 0.022 * S, L.pedD, 0.010 * S, 2, L.smooth), matBody);
    pedUpperShell.position.set(L.pedX, pedDrawerY, -0.008 * S);
    animGroup.add(pedUpperShell);

    const cabCenterY = L.plinthH + L.cabH * 0.5;
    const pedCabShell = markNamedPart(makeMesh('bench_cabinet_cavity', makeRecessedPanel(L.pedW, L.cabH, L.pedD, 0.032 * S, L.pedD * 0.78, 0.008 * S, { upAxis: '+z' }), matBody));
    pedCabShell.position.set(L.pedX, cabCenterY, -0.008 * S);
    animGroup.add(pedCabShell);

    const cabInnerShelf = makeMesh('bench_cabinet_shelf', makeRoundedBox(L.pedW - 0.08 * S, 0.022 * S, L.pedD * 0.64, 0.005 * S, 1, 2.5), matSteel);
    cabInnerShelf.position.set(L.pedX, cabCenterY, -0.04 * S);
    animGroup.add(cabInnerShelf);

    const innerBottleGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.095 * S], [0.020 * S, 0.125 * S], [0.020 * S, 0.145 * S], [0, 0.145 * S]], 10);
    for (const bx of [-0.08 * S, 0.07 * S]) {
        const btl = makeMesh(`bench_cab_bottle_${bx > 0 ? 'l' : 'r'}`, innerBottleGeo, bx > 0 ? matLiquidA : matLiquidB);
        btl.position.set(L.pedX + bx, cabCenterY + 0.010 * S, -0.06 * S);
        animGroup.add(btl);
    }
    innerBottleGeo.dispose();

    // Left Pedestal Sliding Drawer (prismatic_slide)
    const drawerLPivot = markNamedPart(mountPivotAtLocal('drawer_l_pivot', animGroup, [L.pedX, pedDrawerY, L.pedD * 0.5 - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerLOff = makeOffsetGroup(drawerLPivot, 'drawer_l_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerLBox = markNamedPart(makeMesh('bench_drawer_l_box', makeRecessedPanel(L.pedW - 0.065 * S, L.drawerH - 0.018 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.018 * S) * 0.78, 0.005 * S, { upAxis: '+y' }), matSteel));
    drawerLBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
    const drawerLFront = makeMesh('bench_drawer_l_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.012 * S, L.drawerH - 0.006 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matBody);
    drawerLFront.position.set(0, 0, 0.010 * S);
    const drawerLPull = makeMesh('bench_drawer_l_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matSteel);
    drawerLPull.position.set(0, 0, 0.028 * S);
    drawerLOff.add(drawerLBox, drawerLFront, drawerLPull);

    // Left Pedestal Hinged Door (hinged on +X outer rim, swings outward toward +Z via +Y rotation)
    const doorW = L.pedW - 0.014 * S;
    const doorH = L.cabH - 0.014 * S;
    const doorHingeX = L.pedX + doorW * 0.5;
    const doorHingeZ = L.pedD * 0.5 + 0.004 * S;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, cabCenterY, doorHingeZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * (Math.PI * 0.48), 0] });
    const doorLPanel = markNamedPart(makeMesh('bench_door_l_panel', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.024 * S, 0.008 * S, 2, L.smooth)), matBody));
    doorLPanel.position.set(-doorW * 0.5, 0, 0.008 * S);
    const doorLPull = makeMesh('bench_door_l_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.026 * S, 0.005 * S, 1, 2.6)), matSteel);
    doorLPull.position.set(-doorW + 0.045 * S, 0.08 * S, 0.028 * S);
    const plaqueFrame = makeMesh('bench_safety_plaque', makeRoundedBox(0.16 * S, 0.082 * S, 0.008 * S, 0.003 * S, 1, 2.5), matFrame);
    doorLOff.add(doorLPanel, doorLPull, plaqueFrame);
    mountOnBounds(plaqueFrame, doorLPanel, '+z', 0.002 * S, [0, 0.06 * S, 0], doorLOff);
    mountSurfaceDecal('bench_safety_plaque_decal', plaqueFrame, plaqueDecalMat, [0.148 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045, parent: doorLOff });

    // ---- 3. Structural Frame, Continuous Aprons & Right Steel H-Frame Legs ----
    const apronY = L.underTopY - L.apronH * 0.5 + 0.006 * S;
    const frontApron = markNamedPart(makeMesh('bench_apron_front', makeRoundedBox(L.kneeSpanW + 0.06 * S, L.apronH, 0.036 * S, 0.007 * S, 1, 2.5), matFrame));
    frontApron.position.set(L.kneeCenterX, apronY, L.benchD * 0.5 - 0.095 * S);
    const rightApron = makeMesh('bench_apron_side_r', makeRoundedBox(0.042 * S, L.apronH, L.pedD, 0.008 * S, 1, 2.5), matFrame);
    rightApron.position.set(L.rightLegX, apronY, -0.008 * S);
    animGroup.add(frontApron, rightApron);

    // Center Utility Drawer (prismatic_slide)
    const centerDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [L.kneeCenterX, apronY, L.benchD * 0.5 - 0.082 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.centerDrawerStroke] }, defaultOpenRatio: openAmount * 0.65
    }));
    const centerDrawerOff = makeOffsetGroup(centerDrawerPivot, 'drawer_center_offset', { pos: [0, 0, openAmount * 0.65 * L.centerDrawerStroke] });
    const cDrawerBox = makeMesh('bench_drawer_c_box', makeRecessedPanel(L.centerDrawerW - 0.03 * S, L.centerDrawerH - 0.012 * S, L.centerDrawerD, 0.016 * S, (L.centerDrawerH - 0.012 * S) * 0.76, 0.004 * S, { upAxis: '+y' }), matSteel);
    cDrawerBox.position.set(0, 0, -L.centerDrawerD * 0.5 - 0.004 * S);
    const cDrawerFront = makeMesh('bench_drawer_c_front', bakeConvexEdgeHighlight(makeRoundedBox(L.centerDrawerW, L.centerDrawerH, 0.022 * S, 0.007 * S, 2, L.smooth)), matBody);
    cDrawerFront.position.set(0, 0, 0.008 * S);
    const cDrawerPull = makeMesh('bench_drawer_c_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matSteel);
    cDrawerPull.position.set(0, 0, 0.025 * S);
    centerDrawerOff.add(cDrawerBox, cDrawerFront, cDrawerPull);

    // Right H-Frame Floor Legs (embedded directly into rightApron, zero orphaned knee-space legs)
    const legH = L.underTopY - 0.028 * S;
    const legFootGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.022 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const legFrontZ = L.pedD * 0.5 - 0.055 * S;
    const legBackZ = -L.pedD * 0.5 + 0.045 * S;
    for (const [lz, tag] of [[legFrontZ, 'r_f'], [legBackZ, 'r_b']]) {
        const legPost = markNamedPart(makeMesh(`bench_leg_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, legH, 0.046 * S, 0.008 * S, 1, 2.5)), matFrame));
        legPost.position.set(L.rightLegX, 0.028 * S + legH * 0.5, lz);
        const legFoot = makeMesh(`bench_foot_${tag}`, legFootGeo, matRubber);
        legFoot.position.set(L.rightLegX, 0, lz);
        animGroup.add(legPost, legFoot);
    }
    legFootGeo.dispose();

    makeStrutBetween('bench_stretcher_side_r', [L.rightLegX, 0.16 * S, legBackZ], [L.rightLegX, 0.16 * S, legFrontZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bench_stretcher_rear', [L.rightLegX, 0.16 * S, legBackZ], [L.kneeLeftX + 0.02 * S, 0.16 * S, legBackZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });

    // ---- 4. Rear Service Panel, Louvers & Utility Piping (-Z Back 3/4 Polish) ----
    const rearPanelW = L.benchW - 0.14 * S;
    const rearPanelH = 0.24 * S;
    const rearService = markNamedPart(makeMesh('bench_rear_service_panel', makeRecessedPanel(rearPanelW, rearPanelH, 0.042 * S, 0.028 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }), matFrame));
    rearService.position.set(0, L.underTopY - rearPanelH * 0.5 + 0.006 * S, -L.pedD * 0.5 + 0.012 * S);
    animGroup.add(rearService);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`bench_rear_louver_${i}`, makeRoundedBox(0.28 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matSteel);
        louver.position.set(L.pedX, L.underTopY - 0.08 * S - i * 0.036 * S, -L.pedD * 0.5 - 0.012 * S);
        louver.rotation.x = 0.35;
        animGroup.add(louver);
    }

    const pipeBlue = makeMesh('bench_rear_pipe_water', makeTaperedTube([
        [L.sinkX - 0.03 * S, 0.12 * S, -L.pedD * 0.5 - 0.015 * S],
        [L.sinkX - 0.03 * S, L.underTopY - 0.08 * S, -L.pedD * 0.5 - 0.015 * S],
        [L.sinkX - 0.03 * S, L.underTopY - 0.05 * S, L.sinkZ]
    ], 0.011 * S, 10, 8), matAccent);
    const pipeBrass = makeMesh('bench_rear_pipe_gas', makeTaperedTube([
        [L.sinkX + 0.04 * S, 0.12 * S, -L.pedD * 0.5 - 0.015 * S],
        [L.sinkX + 0.04 * S, L.underTopY - 0.06 * S, -L.pedD * 0.5 - 0.015 * S],
        [L.sinkX + 0.04 * S, L.underTopY - 0.03 * S, -0.18 * S]
    ], 0.010 * S, 10, 8), matBrass);
    animGroup.add(pipeBlue, pipeBrass);

    // ---- 5. Lab Sink Basin, Gooseneck Faucet & Gas Turret ----
    const sinkBasin = markNamedPart(makeMesh('bench_sink_basin', makeRecessedPanel(L.sinkW, 0.095 * S, L.sinkD, 0.026 * S, 0.075 * S, 0.008 * S, { upAxis: '+y' }), matSteel));
    sinkBasin.position.set(L.sinkX, L.benchH - 0.036 * S, L.sinkZ);
    const sinkDrain = makeMesh('bench_sink_drain', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.010 * S], [0, 0.010 * S]], 10), matFrame);
    sinkDrain.position.set(L.sinkX, L.benchH - 0.066 * S, L.sinkZ);
    const sinkTrap = makeMesh('bench_sink_siphon', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.085 * S], [0.022 * S, 0.115 * S], [0, 0.115 * S]], 10), matFrame);
    sinkTrap.position.set(L.sinkX, L.underTopY - 0.145 * S, L.sinkZ);
    animGroup.add(sinkBasin, sinkDrain, sinkTrap);

    const fZ = L.sinkZ - L.sinkD * 0.5 - 0.035 * S;
    const faucetBase = makeMesh('bench_faucet_base', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.038 * S], [0.016 * S, 0.052 * S], [0, 0.052 * S]], 10), matSteel);
    faucetBase.position.set(L.sinkX, L.benchH - 0.006 * S, fZ);
    const faucetNeck = markNamedPart(makeMesh('bench_faucet_gooseneck', makeTaperedTube([
        [L.sinkX, L.benchH + 0.035 * S, fZ],
        [L.sinkX, L.benchH + 0.21 * S, fZ],
        [L.sinkX, L.benchH + 0.26 * S, fZ + 0.07 * S],
        [L.sinkX, L.benchH + 0.20 * S, fZ + 0.135 * S]
    ], [0.012 * S, 0.011 * S, 0.010 * S, 0.012 * S], 14, 8), matSteel));
    const valveGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 8);
    for (const sgn of [-1, 1]) {
        const vx = L.sinkX + sgn * 0.062 * S;
        const valve = makeMesh(`bench_faucet_valve_${sgn > 0 ? 'l' : 'r'}`, valveGeo, matBrass);
        valve.position.set(vx, L.benchH - 0.005 * S, fZ);
        const handle = makeMesh(`bench_faucet_handle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), sgn > 0 ? matAccent : matLiquidB);
        handle.position.set(vx, L.benchH + 0.032 * S, fZ);
        animGroup.add(valve, handle);
    }
    valveGeo.dispose();
    animGroup.add(faucetBase, faucetNeck);

    const turretX = L.pedX - L.pedW * 0.25;
    const turretZ = -L.benchD * 0.5 + 0.14 * S;
    const gasTurret = markNamedPart(makeMesh('bench_gas_turret', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.024 * S], [0.018 * S, 0.095 * S], [0.024 * S, 0.115 * S], [0, 0.115 * S]], 10), matBrass));
    gasTurret.position.set(turretX, L.benchH - 0.006 * S, turretZ);
    const gasNozzle = makeMesh('bench_gas_nozzle', makeTaperedTube([
        [turretX, L.benchH + 0.075 * S, turretZ],
        [turretX - 0.045 * S, L.benchH + 0.068 * S, turretZ + 0.045 * S]
    ], [0.009 * S, 0.005 * S], 6, 8), matBrass);
    animGroup.add(gasTurret, gasNozzle);

    // ---- 6. Tabletop Hero Props: Compound Microscope, Test Tube Rack & Flask ----
    const micX = L.pedX + 0.03 * S;
    const micZ = 0.07 * S;
    const micBase = markNamedPart(makeMesh('lab_microscope_base', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.028 * S, 0.19 * S, 0.010 * S, 2, 2.4)), matBody));
    micBase.position.set(micX, L.benchH + 0.010 * S, micZ);
    const micGlow = makeMesh('lab_microscope_illuminator', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]], 10), matGlow, false);
    micGlow.position.set(micX, L.benchH + 0.022 * S, micZ + 0.032 * S);
    const micArm = makeMesh('lab_microscope_arm', makeTaperedTube([
        [micX, L.benchH + 0.022 * S, micZ - 0.055 * S],
        [micX, L.benchH + 0.115 * S, micZ - 0.075 * S],
        [micX, L.benchH + 0.215 * S, micZ - 0.025 * S],
        [micX, L.benchH + 0.235 * S, micZ + 0.028 * S]
    ], [0.020 * S, 0.018 * S, 0.017 * S, 0.018 * S], 12, 8), matFrame);
    const micStage = makeMesh('lab_microscope_stage', makeRoundedBox(0.105 * S, 0.012 * S, 0.105 * S, 0.004 * S, 1, 2.5), matRubber);
    micStage.position.set(micX, L.benchH + 0.095 * S, micZ + 0.022 * S);
    const micTube = makeMesh('lab_microscope_eyepiece', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.085 * S], [0.022 * S, 0.105 * S], [0, 0.105 * S]], 10), matSteel);
    micTube.position.set(micX, L.benchH + 0.225 * S, micZ + 0.022 * S);
    micTube.rotation.x = 0.42;
    const micLens = makeMesh('lab_microscope_objective', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 10), matSteel);
    micLens.position.set(micX, L.benchH + 0.145 * S, micZ + 0.030 * S);
    animGroup.add(micBase, micGlow, micArm, micStage, micTube, micLens);

    // Test Tube Rack + 4 Glass Tubes with Colored Liquids
    const rackX = L.kneeCenterX + 0.04 * S;
    const rackZ = 0.08 * S;
    const rackW = 0.21 * S;
    const rackD = 0.075 * S;
    const rackBase = markNamedPart(makeMesh('lab_tube_rack_base', makeRoundedBox(rackW, 0.016 * S, rackD, 0.005 * S, 1, 2.5), matBody));
    rackBase.position.set(rackX, L.benchH + 0.006 * S, rackZ);
    const rackTop = makeMesh('lab_tube_rack_top', makeRoundedBox(rackW, 0.014 * S, rackD, 0.004 * S, 1, 2.5), matBody);
    rackTop.position.set(rackX, L.benchH + 0.088 * S, rackZ);
    animGroup.add(rackBase, rackTop);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`lab_tube_rack_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.088 * S, rackD - 0.012 * S, 0.004 * S, 1, 2.5), matSteel);
        post.position.set(rackX + sgn * (rackW * 0.5 - 0.014 * S), L.benchH + 0.048 * S, rackZ);
        animGroup.add(post);
    }

    const tubeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.004 * S], [0.012 * S, 0.135 * S], [0.014 * S, 0.140 * S], [0, 0.140 * S]], 10);
    const liqGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0.003 * S], [0.009 * S, 0.068 * S], [0, 0.068 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const tx = rackX - 0.063 * S + i * 0.042 * S;
        const tube = makeMesh(`lab_test_tube_${i}`, tubeGeo, matGlass, false);
        tube.position.set(tx, L.benchH + 0.014 * S, rackZ);
        const liq = makeMesh(`lab_test_liquid_${i}`, liqGeo, i % 2 === 0 ? matLiquidA : matLiquidB);
        liq.position.set(tx, L.benchH + 0.018 * S, rackZ);
        animGroup.add(tube, liq);
    }
    tubeGeo.dispose();
    liqGeo.dispose();

    // Conical Erlenmeyer Flask
    const flaskX = L.kneeCenterX - 0.15 * S;
    const flaskZ = 0.14 * S;
    const flaskGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.055 * S, 0.014 * S], [0.018 * S, 0.105 * S], [0.018 * S, 0.148 * S], [0.023 * S, 0.154 * S], [0, 0.154 * S]], 12);
    const flaskLiqGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.046 * S, 0.012 * S], [0.032 * S, 0.054 * S], [0, 0.054 * S]], 10);
    const flaskMesh = markNamedPart(makeMesh('lab_erlenmeyer_flask', flaskGeo, matGlass, false));
    flaskMesh.position.set(flaskX, L.benchH - 0.004 * S, flaskZ);
    const flaskLiq = makeMesh('lab_erlenmeyer_liquid', flaskLiqGeo, matLiquidA);
    flaskLiq.position.set(flaskX, L.benchH + 0.002 * S, flaskZ);
    animGroup.add(flaskMesh, flaskLiq);
    flaskGeo.dispose();
    flaskLiqGeo.dispose();

    // ---- 7. Optional Elevated Reagent Shelf, Telemetry Unit & Task LED ----
    if (hasReagentShelf) {
        const postSpanX = L.benchW * 0.5 - 0.12 * S;
        const postH = L.shelfH + 0.08 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const riser = markNamedPart(makeMesh(`bench_shelf_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, postH, 0.048 * S, 0.008 * S, 1, 2.5)), matFrame));
            riser.position.set(sgn * postSpanX, L.benchH + postH * 0.5 - 0.015 * S, L.shelfZ);
            animGroup.add(riser);
        }

        const shelfBoard = markNamedPart(makeMesh('bench_reagent_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.12 * S, L.shelfThick, L.shelfD, 0.010 * S, 2, L.smooth)), matTop));
        shelfBoard.position.set(0, L.shelfY, L.shelfZ);
        animGroup.add(shelfBoard);

        const guardY = L.shelfY + L.shelfThick * 0.5 + 0.048 * S;
        makeStrutBetween('bench_shelf_guard_front', [-postSpanX, guardY, L.shelfZ + L.shelfD * 0.5 - 0.016 * S], [postSpanX, guardY, L.shelfZ + L.shelfD * 0.5 - 0.016 * S], 0.008 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('bench_shelf_guard_back', [-postSpanX, guardY, L.shelfZ - L.shelfD * 0.5 + 0.016 * S], [postSpanX, guardY, L.shelfZ - L.shelfD * 0.5 + 0.016 * S], 0.008 * S, matSteel, { parent: animGroup, embed: 0.010 * S });

        const ledHousing = makeMesh('bench_task_light_housing', makeRoundedBox(L.benchW * 0.62, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5), matFrame);
        ledHousing.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.010 * S, L.shelfZ + 0.02 * S);
        const ledBar = markNamedPart(makeMesh('bench_task_light_led', makeRoundedBox(L.benchW * 0.56, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.5), matGlow, false));
        ledBar.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.020 * S, L.shelfZ + 0.02 * S);
        animGroup.add(ledHousing, ledBar);

        const powerStrip = makeMesh('bench_power_strip', makeRoundedBox(0.32 * S, 0.048 * S, 0.046 * S, 0.006 * S, 1, 2.5), matFrame);
        powerStrip.position.set(0, L.benchH + 0.14 * S, L.shelfZ + 0.015 * S);
        const powerLed = makeMesh('bench_power_switch_led', makeRoundedBox(0.024 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
        powerLed.position.set(0.11 * S, L.benchH + 0.14 * S, L.shelfZ + 0.040 * S);
        animGroup.add(powerStrip, powerLed);

        // Digital Telemetry Display Module on Left Shelf
        const monW = 0.28 * S;
        const monH = 0.16 * S;
        const monD = 0.11 * S;
        const monBody = markNamedPart(makeMesh('bench_telemetry_unit', bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, monD, 0.012 * S, 2, 2.4)), matFrame));
        monBody.position.set(L.benchW * 0.22, L.shelfY + L.shelfThick * 0.5 + monH * 0.5 - 0.005 * S, L.shelfZ);
        animGroup.add(monBody);
        mountSurfaceDecal('bench_telemetry_screen', monBody, screenDecalMat, [monW * 0.84, monH * 0.74], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        // 3 Reagent Bottles on Right Shelf
        const reagGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.040 * S, 0.115 * S], [0.018 * S, 0.145 * S], [0.018 * S, 0.165 * S], [0, 0.165 * S]], 10);
        const capGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 8);
        const bottleSpecs = [
            { x: -L.benchW * 0.26, mat: matLiquidB, scaleY: 1.05 },
            { x: -L.benchW * 0.16, mat: matLiquidA, scaleY: 0.92 },
            { x: -L.benchW * 0.06, mat: matAccent, scaleY: 1.0 }
        ];
        for (let i = 0; i < bottleSpecs.length; i++) {
            const spec = bottleSpecs[i];
            const btl = makeMesh(`bench_reagent_bottle_${i}`, reagGeo, spec.mat);
            btl.scale.set(1, spec.scaleY, 1);
            btl.position.set(spec.x, L.shelfY + L.shelfThick * 0.5 - 0.004 * S, L.shelfZ);
            const cap = makeMesh(`bench_reagent_cap_${i}`, capGeo, matRubber);
            cap.position.set(spec.x, L.shelfY + L.shelfThick * 0.5 + 0.160 * S * spec.scaleY, L.shelfZ);
            animGroup.add(btl, cap);
        }
        reagGeo.dispose();
        capGeo.dispose();
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.benchH, 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerLOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.pedX, cabCenterY + 0.025 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasReagentShelf ? L.shelfY + L.shelfThick * 0.5 : L.benchH, hasReagentShelf ? L.shelfZ : -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}