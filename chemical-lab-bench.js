// Asset: chemical_lab_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi ergonomic chemical lab bench with epoxy top, gooseneck sink, Bunsen burner,
// prismatic slide drawer, hinged left reagent cabinet, rear utility pipes, and optional overhead reagent rack.

export const meta = {
    id: 'chemical_lab_bench',
    name: 'Chemical Lab Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_lab', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['lab_bench', 'chemistry', 'science', 'school_campus', 'furniture', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_slate', options: ['campus_slate', 'clinical_white', 'alchemist_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.30, max: 1.80, step: 0.10 },
        hasReagentRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campus Chemistry Bench', values: { colorway: 'campus_slate', accentColor: '', widthSpan: 1.56, hasReagentRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinical Table', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.30, hasReagentRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Oak Lab', values: { colorway: 'alchemist_oak', accentColor: '', widthSpan: 1.80, hasReagentRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Reagent Glow', values: { colorway: 'campus_slate', accentColor: '#00E5FF', widthSpan: 1.50, hasReagentRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Prep Counter', values: { colorway: 'clinical_white', accentColor: '#FF9E2C', widthSpan: 1.60, hasReagentRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lab_fume_hood', 'microscope_station', 'chemical_storage_cabinet', 'lab_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_slate', 'clinical_white', 'alchemist_oak'], 'campus_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.80, 1.56);
    const hasReagentRack = options.hasReagentRack !== undefined ? Boolean(options.hasReagentRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasReagentRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_slate: {
            body: '#5E6B7B', top: '#2E343D', frame: '#3A414A',
            steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30',
            reagentA: '#00E5FF', reagentB: '#56A846', reagentC: '#FF9E2C', plaqueBg: '#232931'
        },
        clinical_white: {
            body: '#DDE4EC', top: '#3B4450', frame: '#4D5766',
            steel: '#C8D3DE', brass: '#CFA049', rubber: '#2A2F36',
            reagentA: '#2F6FD6', reagentB: '#00E5FF', reagentC: '#FF3B6B', plaqueBg: '#1F2A38'
        },
        alchemist_oak: {
            body: '#8B5D36', top: '#33363C', frame: '#3A3530',
            steel: '#AEB8C2', brass: '#D8A64A', rubber: '#242220',
            reagentA: '#FF9E2C', reagentB: '#3B8C5A', reagentC: '#FF3B6B', plaqueBg: '#3A281A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_slate;
    const glowHex = resolveHex(accentColor, pal.reagentA);
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const bevelSeg = clamp(roleProfile.bevelSegments, 2, 3, 2);

    const benchW = widthSpan * S;
    const benchH = 0.82 * S;
    const benchD = 0.78 * S;
    const topThick = 0.052 * S;
    const footH = 0.075 * S;
    const pedW = Math.max(0.46 * S, benchW * 0.34);
    const pedH = benchH - topThick - footH;
    const pedD = benchD - 0.08 * S;
    const pedX = -benchW * 0.5 + pedW * 0.5 + 0.04 * S;
    const apronH = 0.145 * S;
    const kneeW = benchW - pedW - 0.12 * S;
    const drawerW = Math.min(kneeW - 0.10 * S, 0.58 * S);
    const drawerH = 0.112 * S;
    const drawerD = 0.54 * S;

    const L = strictLayout({
        S, benchW, benchH, benchD, topThick, footH,
        pedW, pedH, pedD, pedX,
        apronH, kneeW, drawerW, drawerH, drawerD,
        drawerStroke: 0.30 * S,
        backsplashH: 0.11 * S,
        backsplashD: 0.048 * S,
        rackH: 0.56 * S,
        rackD: 0.22 * S,
        rLeg: 0.026 * S,
        rPipe: 0.014 * S
    });

    const isOak = colorway === 'alchemist_oak';
    const matBody = makeMat('mat_bench_body', isOak ? 'wood_natural' : 'primary_surface', {
        color: pal.body, roughness: isOak ? 0.72 : 0.62, metalness: isOak ? 0.02 : 0.08,
        microKind: isOak ? 'wood' : 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matEpoxy = makeMat('mat_epoxy_top', 'secondary_trim', {
        color: pal.top, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_bench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#AEE6FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_reagent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matReagentB = makeMat('mat_reagent_green', 'cloth_accent', {
        color: pal.reagentB, roughness: 0.18, metalness: 0.05,
        dayEmissive: pal.reagentB, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.reagentB, nightEmissiveIntensity: 0.45
    });
    const matReagentC = makeMat('mat_reagent_amber', 'cloth_accent', {
        color: pal.reagentC, roughness: 0.20, metalness: 0.04,
        dayEmissive: pal.reagentC, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.reagentC, nightEmissiveIntensity: 0.55
    });

    const plaqueMat = makeCanvasDecal('mat_lab_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(76, 44); ctx.lineTo(116, 128); ctx.lineTo(36, 128);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1A1F26';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', 76, 118, 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CHEM LAB 04', 142, 92, w - 168);
        ctx.fillStyle = '#9FB2C6';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('EPOXY RESIST · GAS & H2O', 142, 134, w - 168);
        ctx.fillStyle = glowHex;
        ctx.fillRect(142, 154, w - 180, 12);
    }, { width: 512, height: 210, roughness: 0.36, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_slate;
        const g = rHex(applied.accentColor, p.reagentA);
        if (matByName.mat_bench_body) matByName.mat_bench_body.color.set(p.body);
        if (matByName.mat_epoxy_top) matByName.mat_epoxy_top.color.set(p.top);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_reagent_green) {
            matByName.mat_reagent_green.color.set(p.reagentB);
            setDayEmissive(matByName.mat_reagent_green, p.reagentB, 0.08);
            setNightEmissive(matByName.mat_reagent_green, p.reagentB, 0.45);
        }
        if (matByName.mat_reagent_amber) {
            matByName.mat_reagent_amber.color.set(p.reagentC);
            setDayEmissive(matByName.mat_reagent_amber, p.reagentC, 0.10);
            setNightEmissive(matByName.mat_reagent_amber, p.reagentC, 0.55);
        }
        if (matByName.mat_reagent_glow) {
            matByName.mat_reagent_glow.color.set(g);
            setDayEmissive(matByName.mat_reagent_glow, g, 0.28);
            setNightEmissive(matByName.mat_reagent_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Epoxy Countertop & Backsplash ----
    const benchTop = markNamedPart(makeMesh(
        'bench_epoxy_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.016 * S, bevelSeg, smoothVal)),
        matEpoxy
    ));
    benchTop.position.set(0, L.benchH - L.topThick * 0.5, 0);
    animGroup.add(benchTop);

    const backsplash = markNamedPart(makeMesh(
        'bench_backsplash',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.02 * S, L.backsplashH, L.backsplashD, 0.010 * S, bevelSeg, smoothVal)),
        matEpoxy
    ));
    backsplash.position.set(0, L.benchH + L.backsplashH * 0.5 - 0.008 * S, -L.benchD * 0.5 + L.backsplashD * 0.5 + 0.006 * S);
    animGroup.add(backsplash);

    // ---- 2. Left Pedestal Cabinet (True Recessed Cavity + Hinged Door) ----
    const pedY = L.footH + L.pedH * 0.5;
    const pedCarcass = markNamedPart(makeMesh(
        'cabinet_pedestal_carcass',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.032 * S, L.pedD - 0.05 * S, 0.008 * S, { upAxis: '+z' }),
        matBody
    ));
    pedCarcass.position.set(L.pedX, pedY, 0);
    animGroup.add(pedCarcass);

    const innerShelf = makeMesh(
        'cabinet_inner_shelf',
        makeRoundedBox(L.pedW - 0.072 * S, 0.022 * S, L.pedD - 0.10 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    innerShelf.position.set(L.pedX, pedY - 0.02 * S, -0.02 * S);
    animGroup.add(innerShelf);

    // Interior reagent jug visible when cabinet door opens
    const jugGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.062 * S, 0.02 * S], [0.062 * S, 0.14 * S],
        [0.024 * S, 0.18 * S], [0.024 * S, 0.21 * S], [0, 0.21 * S]
    ], 12);
    const innerJug = makeMesh('cabinet_inner_jug', jugGeo, matReagentC);
    innerJug.position.set(L.pedX + 0.04 * S, pedY - 0.01 * S, -0.02 * S);
    animGroup.add(innerJug);
    jugGeo.dispose();

    // Four leveling feet under left pedestal (embedded >= 0.012m)
    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.018 * S],
        [0.018 * S, 0.025 * S], [0.022 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`pedestal_foot_${tag}`, footGeo, matRubber);
            foot.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.06 * S), 0, sz * (L.pedD * 0.5 - 0.06 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Articulated left cabinet door (hinged on left -X edge of pedestal, opens outward toward +Z via -Y rotation)
    const doorW = L.pedW - 0.028 * S;
    const doorH = L.pedH - 0.036 * S;
    const doorThick = 0.026 * S;
    const doorHingeX = L.pedX - doorW * 0.5;
    const doorHingeZ = L.pedD * 0.5 + 0.012 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, pedY, doorHingeZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.35, 0] });
    const doorPanel = markNamedPart(makeMesh(
        'cabinet_door_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, bevelSeg, smoothVal)),
        matBody
    ));
    doorPanel.position.set(doorW * 0.5, 0, 0);
    const doorRecessTrim = makeMesh(
        'cabinet_door_trim',
        makeRoundedBox(doorW * 0.78, doorH * 0.76, 0.010 * S, 0.004 * S, 1, 2.5),
        matFrame
    );
    doorRecessTrim.position.set(doorW * 0.5, 0, doorThick * 0.5 + 0.004 * S);
    const doorHandle = makeMesh(
        'cabinet_door_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.14 * S, 0.028 * S, 0.007 * S, 1, 2.5)),
        matSteel
    );
    doorHandle.position.set(doorW - 0.055 * S, 0.06 * S, doorThick * 0.5 + 0.022 * S);
    doorOff.add(doorPanel, doorRecessTrim, doorHandle);

    // Front safety plaque mounted strictly proud of door trim (zero molding clip)
    const plaqueFrame = makeMesh(
        'bench_safety_plaque_frame',
        makeRoundedBox(doorW * 0.62, 0.105 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    mountOnBounds(plaqueFrame, doorRecessTrim, '+z', -0.002 * S, [0, doorH * 0.18, 0], doorOff);
    mountSurfaceDecal('bench_safety_plaque_decal', plaqueFrame, plaqueMat, [doorW * 0.58, 0.094 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });

    // ---- 3. Right Frame Apron, Legs, Stretchers & Prismatic Drawer ----
    const apronY = L.benchH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const rightLegX = L.benchW * 0.5 - 0.075 * S;
    const legFrontZ = L.benchD * 0.5 - 0.08 * S;
    const legRearZ = -L.benchD * 0.5 + 0.08 * S;
    const legH = L.benchH - L.topThick + 0.012 * S;

    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 0.85, 0], [L.rLeg * 1.05, 0.035 * S],
        [L.rLeg * 0.92, 0.06 * S], [L.rLeg, legH], [0, legH]
    ], 12);
    const bootGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 1.12, 0], [L.rLeg * 1.15, 0.045 * S], [0, 0.045 * S]
    ], 10);
    for (const sz of [-1, 1]) {
        const lz = sz > 0 ? legFrontZ : legRearZ;
        const tag = sz > 0 ? 'f' : 'b';
        const leg = markNamedPart(makeMesh(`bench_leg_r_${tag}`, legGeo, matFrame));
        leg.position.set(rightLegX, 0, lz);
        const legBoot = makeMesh(`bench_leg_boot_r_${tag}`, bootGeo, matRubber);
        legBoot.position.set(rightLegX, 0, lz);
        animGroup.add(leg, legBoot);
    }
    legGeo.dispose(); bootGeo.dispose();

    // Right side apron & structural stretchers (continuous contact, zero orphaned legs)
    const rightApron = makeMesh(
        'bench_apron_right',
        makeRoundedBox(0.036 * S, L.apronH, L.pedD, 0.008 * S, 1, 2.5),
        matBody
    );
    rightApron.position.set(rightLegX, apronY, 0);
    animGroup.add(rightApron);

    makeStrutBetween('bench_stretcher_right', [rightLegX, 0.16 * S, legRearZ], [rightLegX, 0.16 * S, legFrontZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bench_stretcher_rear', [L.pedX + L.pedW * 0.5 - 0.02 * S, 0.16 * S, legRearZ], [rightLegX, 0.16 * S, legRearZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });

    // Prismatic slide drawer under right knee-space
    const drawerCenterX = (L.pedX + L.pedW * 0.5 + rightLegX) * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerCenterX, apronY, L.pedD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bench_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matBody
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bench_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, bevelSeg, smoothVal)),
        matBody
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh(
        'bench_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matSteel
    );
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // ---- 4. Rear Service Panel, Louvers & Utility Piping (Back 3/4 Polish) ----
    const rearPanelW = rightLegX - (L.pedX + L.pedW * 0.5) + 0.04 * S;
    const rearPanelX = (L.pedX + L.pedW * 0.5 + rightLegX) * 0.5;
    const rearModesty = markNamedPart(makeMesh(
        'bench_rear_service_panel',
        makeRecessedPanel(rearPanelW, 0.34 * S, 0.036 * S, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matBody
    ));
    rearModesty.rotation.y = Math.PI;
    rearModesty.position.set(rearPanelX, L.benchH - L.topThick - 0.18 * S, legRearZ + 0.015 * S);
    animGroup.add(rearModesty);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`rear_vent_slat_${i}`, makeRoundedBox(L.pedW * 0.62, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matFrame);
        slat.position.set(L.pedX, pedY + (i - 1) * 0.055 * S, -L.pedD * 0.5 - 0.006 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }

    const pipeZ = -L.benchD * 0.5 + 0.045 * S;
    makeStrutBetween('rear_water_pipe', [L.pedX - L.pedW * 0.35, 0.44 * S, pipeZ], [rightLegX - 0.04 * S, 0.44 * S, pipeZ], L.rPipe, matSteel, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('rear_gas_pipe', [L.pedX - L.pedW * 0.35, 0.34 * S, pipeZ], [rightLegX - 0.04 * S, 0.34 * S, pipeZ], L.rPipe * 0.9, matBrass, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('rear_riser_water', [L.pedX - L.pedW * 0.10, 0.44 * S, pipeZ], [L.pedX - L.pedW * 0.10, L.benchH - 0.02 * S, pipeZ], L.rPipe * 0.85, matSteel, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('rear_riser_gas', [rightLegX - 0.22 * S, 0.34 * S, pipeZ], [rightLegX - 0.22 * S, L.benchH - 0.02 * S, pipeZ], L.rPipe * 0.8, matBrass, { parent: animGroup, embed: 0.012 * S });

    // ---- 5. Lab Sink Basin, Gooseneck Faucet & Gas Bunsen Burner ----
    const sinkX = L.pedX - 0.02 * S;
    const sinkZ = -0.08 * S;
    const sinkBasin = markNamedPart(makeMesh(
        'lab_sink_basin',
        makeRecessedPanel(0.30 * S, 0.036 * S, 0.26 * S, 0.024 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }),
        matSteel
    ));
    sinkBasin.position.set(sinkX, L.benchH + 0.008 * S, sinkZ);
    animGroup.add(sinkBasin);

    const faucetZ = sinkZ - 0.165 * S;
    const faucetBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.04 * S], [0.015 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const faucetBase = makeMesh('lab_faucet_base', faucetBaseGeo, matSteel);
    faucetBase.position.set(sinkX, L.benchH - 0.008 * S, faucetZ);
    animGroup.add(faucetBase);
    faucetBaseGeo.dispose();

    const gooseneckGeo = makeTaperedTube([
        [sinkX, L.benchH + 0.035 * S, faucetZ],
        [sinkX, L.benchH + 0.22 * S, faucetZ],
        [sinkX, L.benchH + 0.29 * S, faucetZ + 0.07 * S],
        [sinkX, L.benchH + 0.24 * S, faucetZ + 0.135 * S],
        [sinkX, L.benchH + 0.18 * S, faucetZ + 0.145 * S]
    ], 0.011 * S, 16, 10);
    const gooseneck = markNamedPart(makeMesh('lab_faucet_gooseneck', gooseneckGeo, matSteel));
    animGroup.add(gooseneck);

    for (const sx of [-1, 1]) {
        const knob = makeMesh(`lab_faucet_valve_${sx > 0 ? 'hot' : 'cold'}`, makeRoundedBox(0.042 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        knob.position.set(sinkX + sx * 0.055 * S, L.benchH + 0.034 * S, faucetZ);
        animGroup.add(knob);
    }

    // Gas Turret & Bunsen Burner on right work surface
    const burnerX = rightLegX - 0.18 * S;
    const burnerZ = 0.06 * S;
    const burnerGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.018 * S], [0.024 * S, 0.036 * S],
        [0.014 * S, 0.042 * S], [0.014 * S, 0.165 * S], [0.018 * S, 0.175 * S], [0, 0.175 * S]
    ], 12);
    const burnerMesh = markNamedPart(makeMesh('bunsen_burner', burnerGeo, matBrass));
    burnerMesh.position.set(burnerX, L.benchH - 0.006 * S, burnerZ);
    animGroup.add(burnerMesh);
    burnerGeo.dispose();

    const flameGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.012 * S], [0.015 * S, 0.034 * S], [0.007 * S, 0.068 * S], [0, 0.088 * S]
    ], 10);
    const flameMesh = makeMesh('bunsen_burner_flame', flameGeo, matGlow, false);
    flameMesh.position.set(burnerX, L.benchH + 0.164 * S, burnerZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    // Test Tube Rack on mid-front tabletop
    const rackBaseX = 0.06 * S;
    const rackBaseZ = 0.12 * S;
    const tubeRack = markNamedPart(makeMesh('test_tube_rack_base', makeRoundedBox(0.22 * S, 0.024 * S, 0.072 * S, 0.006 * S, 1, 2.5), matBody));
    tubeRack.position.set(rackBaseX, L.benchH + 0.010 * S, rackBaseZ);
    const tubeRackTop = makeMesh('test_tube_rack_top', makeRoundedBox(0.22 * S, 0.014 * S, 0.066 * S, 0.004 * S, 1, 2.5), matBody);
    tubeRackTop.position.set(rackBaseX, L.benchH + 0.095 * S, rackBaseZ);
    animGroup.add(tubeRack, tubeRackTop);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`tube_rack_post_${sx > 0 ? 'r' : 'l'}`, [rackBaseX + sx * 0.092 * S, L.benchH + 0.016 * S, rackBaseZ], [rackBaseX + sx * 0.092 * S, L.benchH + 0.098 * S, rackBaseZ], 0.008 * S, matSteel, { parent: animGroup });
    }
    const tubeGlassGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.008 * S], [0.013 * S, 0.135 * S], [0.016 * S, 0.142 * S], [0, 0.142 * S]
    ], 10);
    const tubeLiqGeo = makeLatheProfile([
        [0, 0.005 * S], [0.0095 * S, 0.012 * S], [0.010 * S, 0.076 * S], [0, 0.076 * S]
    ], 8);
    const tubeMats = [matGlow, matReagentB, matReagentC, matGlow];
    for (let i = 0; i < 4; i++) {
        const tx = rackBaseX + (i - 1.5) * 0.042 * S;
        const tubeLiq = makeMesh(`test_tube_liq_${i}`, tubeLiqGeo, tubeMats[i], false);
        tubeLiq.position.set(tx, L.benchH + 0.018 * S, rackBaseZ);
        const tubeGlass = makeMesh(`test_tube_glass_${i}`, tubeGlassGeo, matGlass, false);
        tubeGlass.position.set(tx, L.benchH + 0.018 * S, rackBaseZ);
        animGroup.add(tubeLiq, tubeGlass);
    }
    tubeGlassGeo.dispose(); tubeLiqGeo.dispose();

    // Hero Erlenmeyer Flask near burner
    const flaskX = burnerX - 0.16 * S;
    const flaskZ = burnerZ - 0.08 * S;
    const erlenGlassGeo = makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.058 * S, 0.014 * S], [0.020 * S, 0.115 * S],
        [0.020 * S, 0.165 * S], [0.026 * S, 0.172 * S], [0, 0.172 * S]
    ], 14);
    const erlenLiqGeo = makeLatheProfile([
        [0, 0.006 * S], [0.048 * S, 0.008 * S], [0.050 * S, 0.018 * S], [0.032 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const erlenLiq = makeMesh('erlenmeyer_liquid_hero', erlenLiqGeo, matGlow, false);
    erlenLiq.position.set(flaskX, L.benchH - 0.002 * S, flaskZ);
    const erlenGlass = markNamedPart(makeMesh('erlenmeyer_flask_hero', erlenGlassGeo, matGlass, false));
    erlenGlass.position.set(flaskX, L.benchH - 0.004 * S, flaskZ);
    animGroup.add(erlenLiq, erlenGlass);
    erlenGlassGeo.dispose(); erlenLiqGeo.dispose();

    // ---- 6. Optional Overhead Reagent Shelf Rack (Structure Knob) ----
    let rackGroup = null;
    if (hasReagentRack) {
        rackGroup = makeGroup('reagent_rack_assembly');
        animGroup.add(rackGroup);
        const rackW = L.benchW * 0.72;
        const rackZ = -L.benchD * 0.5 + L.rackD * 0.5 + 0.04 * S;
        const postSpanX = rackW * 0.5 - 0.04 * S;

        for (const sx of [-1, 1]) {
            const px = sx * postSpanX;
            const post = markNamedPart(makeMesh(`reagent_rack_post_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.036 * S, L.rackH, 0.036 * S, 0.008 * S, 1, 2.5), matFrame));
            post.position.set(px, L.benchH + L.rackH * 0.5 - 0.012 * S, rackZ);
            rackGroup.add(post);
        }

        const shelfYs = [L.benchH + L.rackH * 0.48, L.benchH + L.rackH - 0.02 * S];
        for (let t = 0; t < shelfYs.length; t++) {
            const sy = shelfYs[t];
            const shelf = markNamedPart(makeMesh(
                `reagent_shelf_tier_${t + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(rackW, 0.028 * S, L.rackD, 0.008 * S, bevelSeg, smoothVal)),
                matEpoxy
            ));
            shelf.position.set(0, sy, rackZ);
            rackGroup.add(shelf);
            makeStrutBetween(`reagent_guardrail_${t + 1}`, [-postSpanX, sy + 0.048 * S, rackZ + L.rackD * 0.5 - 0.014 * S], [postSpanX, sy + 0.048 * S, rackZ + L.rackD * 0.5 - 0.014 * S], 0.006 * S, matSteel, { parent: rackGroup });
        }

        // Stylized Reagent Bottles & Beakers on Reagent Shelves
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.038 * S, 0.11 * S],
            [0.018 * S, 0.135 * S], [0.018 * S, 0.155 * S], [0, 0.155 * S]
        ], 12);
        const capGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 10);
        const bottleSpecs = [
            { x: -rackW * 0.32, y: shelfYs[0] + 0.012 * S, mat: matReagentB },
            { x: -rackW * 0.16, y: shelfYs[0] + 0.012 * S, mat: matReagentC },
            { x: rackW * 0.14, y: shelfYs[0] + 0.012 * S, mat: matGlow },
            { x: rackW * 0.30, y: shelfYs[0] + 0.012 * S, mat: matReagentB },
            { x: -rackW * 0.24, y: shelfYs[1] + 0.012 * S, mat: matReagentC },
            { x: 0.02 * S, y: shelfYs[1] + 0.012 * S, mat: matGlow },
            { x: rackW * 0.26, y: shelfYs[1] + 0.012 * S, mat: matReagentB }
        ];
        for (let i = 0; i < bottleSpecs.length; i++) {
            const b = bottleSpecs[i];
            const bMesh = makeMesh(`reagent_bottle_${i + 1}`, bottleGeo, b.mat);
            bMesh.position.set(b.x, b.y, rackZ + (rand() - 0.5) * 0.03 * S);
            bMesh.rotation.y = (rand() - 0.5) * 0.4;
            const cMesh = makeMesh(`reagent_cap_${i + 1}`, capGeo, matRubber);
            cMesh.position.set(bMesh.position.x, b.y + 0.150 * S, bMesh.position.z);
            rackGroup.add(bMesh, cMesh);
        }
        bottleGeo.dispose(); capGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0.14 * S, L.benchH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_1', animGroup, [L.pedX - 0.06 * S, pedY - 0.008 * S, -0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasReagentRack ? L.benchH + L.rackH : L.benchH + L.backsplashH, -L.benchD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(benchTop, { name: 'col_bench_body', type: 'box', parentNode: animGroup, layer: 'prop', pad: 0.02 * S });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_reagent_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}