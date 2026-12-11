// Asset: steampunk_inventor_desk | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted Victorian-steampunk inventor workstation with dual pedestals, sliding drawers, hinged boiler cabinet, brass chronometer hutch & banker lamp.

export const meta = {
    id: 'steampunk_inventor_desk',
    name: 'Steampunk Inventor Desk',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['steampunk', 'desk', 'furniture', 'victorian', 'brass', 'workstation', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'obsidian_copper', 'walnut_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hutchStyle: { type: 'select', group: 'structure', default: 'full_hutch', options: ['full_hutch', 'lamp_only', 'minimal_top'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Brass Workshop', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.50, hutchStyle: 'full_hutch', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Copper Table', values: { colorway: 'obsidian_copper', accentColor: '', widthSpan: 1.25, hutchStyle: 'minimal_top', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Inventor Desk', values: { colorway: 'walnut_verdigris', accentColor: '', widthSpan: 1.75, hutchStyle: 'full_hutch', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Boiler Study', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.50, hutchStyle: 'lamp_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aether Verdigris Desk', values: { colorway: 'walnut_verdigris', accentColor: '#00E5FF', widthSpan: 1.60, hutchStyle: 'lamp_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_swivel_chair', 'brass_orrery_globe', 'victorian_gear_bookshelf', 'aether_pressure_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'obsidian_copper', 'walnut_verdigris'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const hutchStyle = pick(options.hutchStyle, ['full_hutch', 'lamp_only', 'minimal_top'], 'full_hutch');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hutchStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6B3824', woodDark: '#4A2416', brass: '#D4A24C', copper: '#B86B43',
            iron: '#2F343C', leather: '#2D4A3E', shade: '#2D7A53', parchment: '#EFE2C6', glow: '#FF9E2C'
        },
        obsidian_copper: {
            wood: '#3A322E', woodDark: '#26201E', brass: '#C89B54', copper: '#C96F44',
            iron: '#22262D', leather: '#5A2B2B', shade: '#B55B30', parchment: '#E8DAC0', glow: '#FF7A2F'
        },
        walnut_verdigris: {
            wood: '#7A5233', woodDark: '#52341E', brass: '#CFA458', copper: '#5C9B88',
            iron: '#343C44', leather: '#2B3F52', shade: '#3A8B84', parchment: '#F2E7CF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHutch = hutchStyle === 'full_hutch';
    const hasLamp = hutchStyle === 'full_hutch' || hutchStyle === 'lamp_only';

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.76 * S,
        deskD: 0.76 * S,
        topThick: 0.062 * S,
        footH: 0.095 * S,
        pedW: 0.37 * S,
        pedD: 0.64 * S,
        pedH: 0.61 * S,
        apronH: 0.13 * S,
        drawerW: 0.30 * S,
        drawerH: 0.22 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.30 * S,
        hutchH: 0.34 * S,
        hutchD: 0.22 * S,
        rGauge: 0.068 * S,
        rGearBig: 0.072 * S,
        rGearSmall: 0.044 * S,
        rPipe: 0.016 * S,
        rBulb: 0.026 * S,
        hasHutch: hasHutch ? 1 : 0,
        hasLamp: hasLamp ? 1 : 0
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);
    const matWood = makeMat('mat_sp_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_sp_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matBrass = makeMat('mat_sp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCopper = makeMat('mat_sp_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_sp_iron', 'primary_surface', { color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82 });
    const matLeather = makeMat('mat_sp_leather', 'secondary_trim', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matParchment = makeMat('mat_sp_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.88, metalness: 0.0 });
    const matGlassShade = makeMat('mat_sp_glass_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false,
        emissive: pal.shade, emissiveIntensity: nightMode ? 0.35 : 0.04,
        dayEmissive: pal.shade, dayEmissiveIntensity: 0.04, nightEmissive: pal.shade, nightEmissiveIntensity: 0.35
    });
    const matGlassLens = makeMat('mat_sp_glass_lens', 'glass_clear', {
        color: '#D8F0FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_sp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_sp_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#F5E8CA';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4A1F';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = i % 3 === 0 ? rad * 0.72 : rad * 0.80;
            ctx.strokeStyle = i >= 9 ? '#B83227' : '#2C231A';
            ctx.lineWidth = i % 3 === 0 ? w * 0.025 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = '#3B2B1C';
        ctx.font = `bold ${Math.round(w * 0.10)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.44, rad * 1.1);
        ctx.strokeStyle = '#B83227';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.14, cy + rad * 0.10);
        ctx.lineTo(cx + rad * 0.52, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#B8893A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.08 });

    const matPlaqueDecal = makeCanvasDecal('mat_sp_plaque_face', (ctx, w, h) => {
        ctx.fillStyle = '#B98A3E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3114';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
        ctx.fillStyle = '#2B1B0C';
        ctx.font = `bold ${Math.round(h * 0.34)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AETHER WORKS · 1889', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sp_wood) matByName.mat_sp_wood.color.set(p.wood);
        if (matByName.mat_sp_wood_dark) matByName.mat_sp_wood_dark.color.set(p.woodDark);
        if (matByName.mat_sp_brass) matByName.mat_sp_brass.color.set(p.brass);
        if (matByName.mat_sp_copper) matByName.mat_sp_copper.color.set(p.copper);
        if (matByName.mat_sp_iron) matByName.mat_sp_iron.color.set(p.iron);
        if (matByName.mat_sp_leather) matByName.mat_sp_leather.color.set(p.leather);
        if (matByName.mat_sp_glass_shade) {
            matByName.mat_sp_glass_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_sp_glass_shade, p.shade, 0.04);
            setNightEmissive(matByName.mat_sp_glass_shade, p.shade, 0.35);
        }
        if (matByName.mat_sp_glow) {
            matByName.mat_sp_glow.color.set(g);
            setDayEmissive(matByName.mat_sp_glow, g, 0.28);
            setNightEmissive(matByName.mat_sp_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Tabletop, Brass Trim & Leather Blotter ----
    const topY = L.deskH - L.topThick * 0.5;
    const deskTop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, smooth)), matWood));
    deskTop.position.set(0, topY, 0);
    animGroup.add(deskTop);

    const topTrim = makeMesh('desk_brass_trim_band', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.014 * S, 0.018 * S, L.deskD + 0.014 * S, 0.008 * S, 2, 2.5)), matBrass);
    topTrim.position.set(0, topY - 0.008 * S, 0);
    animGroup.add(topTrim);

    const cornerGeo = makeRoundedBox(0.056 * S, L.topThick + 0.010 * S, 0.056 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`desk_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
            cap.position.set(sx * (L.deskW * 0.5 - 0.016 * S), topY, sz * (L.deskD * 0.5 - 0.016 * S));
            animGroup.add(cap);
        }
    }
    cornerGeo.dispose();

    const blotterW = Math.min(L.deskW * 0.46, 0.68 * S);
    const blotter = markNamedPart(makeMesh('desk_leather_blotter', makeRoundedBox(blotterW, 0.010 * S, L.deskD * 0.48, 0.005 * S, 2, 2.5), matLeather));
    blotter.position.set(-0.04 * S, L.deskH + 0.005 * S, 0.08 * S);
    animGroup.add(blotter);

    // ---- 2. Left Drawer Pedestal (+X) & Right Boiler Cabinet Pedestal (-X) ----
    const leftPedX = L.deskW * 0.5 - L.pedW * 0.5 - 0.045 * S;
    const rightPedX = -leftPedX;
    const pedCenterY = L.footH + L.pedH * 0.5;
    const pedFrontZ = L.pedD * 0.5;

    const leftPed = markNamedPart(makeMesh('pedestal_left_carcass', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.032 * S, L.pedD * 0.78, 0.010 * S, { upAxis: '+z' }), matWoodDark));
    leftPed.position.set(leftPedX, pedCenterY, 0);
    const rightPed = markNamedPart(makeMesh('pedestal_right_carcass', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.032 * S, L.pedD * 0.78, 0.010 * S, { upAxis: '+z' }), matWoodDark));
    rightPed.position.set(rightPedX, pedCenterY, 0);
    animGroup.add(leftPed, rightPed);

    const plinthGeo = makeRoundedBox(L.pedW + 0.024 * S, 0.036 * S, L.pedD + 0.024 * S, 0.009 * S, 2, 2.5);
    const leftPlinth = makeMesh('pedestal_left_plinth', plinthGeo, matIron);
    leftPlinth.position.set(leftPedX, L.footH + 0.012 * S, 0);
    const rightPlinth = makeMesh('pedestal_right_plinth', plinthGeo, matIron);
    rightPlinth.position.set(rightPedX, L.footH + 0.012 * S, 0);
    animGroup.add(leftPlinth, rightPlinth);
    plinthGeo.dispose();

    // Turned brass claw feet under each pedestal (zero orphaned knee-space legs)
    const footGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.034 * S, 0.028 * S], [0.020 * S, 0.058 * S],
        [0.030 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 10);
    for (const [pIdx, px] of [leftPedX, rightPedX].entries()) {
        const pTag = pIdx === 0 ? 'l' : 'r';
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`desk_foot_${pTag}_${sx > 0 ? 'i' : 'o'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(px + sx * (L.pedW * 0.5 - 0.042 * S), 0, sz * (L.pedD * 0.5 - 0.052 * S));
                animGroup.add(foot);
            }
        }
    }
    footGeo.dispose();

    // Outer pedestal flank iron straps & decorative brass cog
    const sideGearGeo = makeBeveledExtrude(makeCogPoints(10, L.rGearBig, L.rGearBig * 0.72, 0.46), 0.016 * S, 0.003 * S, { axis: 'x' });
    const leftFlankGear = makeMesh('pedestal_left_cog', bakeConvexEdgeHighlight(sideGearGeo), matBrass);
    leftFlankGear.position.set(leftPedX + L.pedW * 0.5 + 0.008 * S, pedCenterY, 0);
    const rightFlankGear = makeMesh('pedestal_right_cog', bakeConvexEdgeHighlight(sideGearGeo), matCopper);
    rightFlankGear.position.set(rightPedX - L.pedW * 0.5 - 0.008 * S, pedCenterY, 0);
    animGroup.add(leftFlankGear, rightFlankGear);
    sideGearGeo.dispose();

    // ---- 3. Knee-Space Apron, Front Brass Plaque & Rear Modesty/Pipe Manifold ----
    const kneeW = Math.max(0.28 * S, L.deskW - L.pedW * 2 - 0.06 * S);
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const kneeApron = markNamedPart(makeMesh('desk_knee_apron', makeRoundedBox(kneeW + 0.04 * S, L.apronH, 0.045 * S, 0.009 * S, 2, 2.5), matWood));
    kneeApron.position.set(0, apronY, pedFrontZ - 0.06 * S);
    animGroup.add(kneeApron);

    const plaqueFrame = makeMesh('desk_front_plaque_frame', makeRoundedBox(0.20 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, kneeApron, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('desk_front_plaque_decal', plaqueFrame, matPlaqueDecal, [0.185 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045 });

    const backPanelH = L.pedH * 0.78;
    const backPanel = markNamedPart(makeMesh('desk_rear_modesty_panel', makeRecessedPanel(kneeW + 0.08 * S, backPanelH, 0.042 * S, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, L.deskH - L.topThick - backPanelH * 0.5 + 0.006 * S, -pedFrontZ + 0.036 * S);
    animGroup.add(backPanel);

    // Rear copper steam-conduit stretcher + louvered vent box (details BACK 3/4 view)
    makeStrutBetween('desk_rear_copper_stretcher', [rightPedX, L.footH + 0.14 * S, -pedFrontZ + 0.05 * S], [leftPedX, L.footH + 0.14 * S, -pedFrontZ + 0.05 * S], L.rPipe, matCopper, { parent: animGroup, embed: 0.02 * S });
    const rearPipeCurve = [
        [rightPedX + 0.04 * S, L.footH + 0.24 * S, -pedFrontZ - 0.018 * S],
        [rightPedX + 0.04 * S, L.footH + 0.44 * S, -pedFrontZ - 0.026 * S],
        [0, L.footH + 0.44 * S, -pedFrontZ - 0.026 * S],
        [leftPedX - 0.04 * S, L.footH + 0.44 * S, -pedFrontZ - 0.026 * S],
        [leftPedX - 0.04 * S, L.footH + 0.28 * S, -pedFrontZ - 0.018 * S]
    ];
    const rearPipe = makeMesh('desk_rear_steam_manifold', makeTaperedTube(rearPipeCurve, L.rPipe * 0.85, 18, 8), matCopper);
    const rearVent = makeMesh('desk_rear_louver_box', makeRecessedPanel(0.24 * S, 0.14 * S, 0.040 * S, 0.016 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }), matIron);
    rearVent.position.set(0, L.footH + 0.44 * S, -pedFrontZ - 0.010 * S);
    animGroup.add(rearPipe, rearVent);

    // ---- 4. Articulated Left Drawers (prismatic_slide) ----
    const topDrawerY = pedCenterY + L.pedH * 0.23;
    const botDrawerY = pedCenterY - L.pedH * 0.21;

    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [leftPedX, topDrawerY, pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBotPivot = markNamedPart(mountPivotAtLocal('drawer_bot_pivot', animGroup, [leftPedX, botDrawerY, pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.55
    }));
    const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bot_offset', { pos: [0, 0, openAmount * L.drawerStroke * 0.55] });

    const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, 2.5));
    const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.6));

    for (const [idx, host] of [drawerTopOff, drawerBotOff].entries()) {
        const tag = idx === 0 ? 'top' : 'bot';
        const dBox = makeMesh(`drawer_${tag}_box`, drawerBoxGeo, matWood);
        dBox.position.set(0, 0, -L.drawerD * 0.5 - 0.005 * S);
        const dFront = makeMesh(`drawer_${tag}_front`, drawerFrontGeo, matWood);
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`drawer_${tag}_pull`, drawerPullGeo, matBrass);
        dPull.position.set(0, 0, 0.028 * S);
        const dPlate = makeMesh(`drawer_${tag}_escutcheon`, makeRoundedBox(0.145 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
        dPlate.position.set(0, 0, 0.022 * S);
        host.add(dBox, dFront, dPull, dPlate);
    }
    drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose();

    // ---- 5. Articulated Right Boiler Cabinet Door (hinge_mechanism) + Internal Steam Core ----
    const cabDoorW = L.pedW - 0.044 * S;
    const cabDoorH = L.pedH - 0.068 * S;
    const hingeX = rightPedX - cabDoorW * 0.5;
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [hingeX, pedCenterY, pedFrontZ + 0.008 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 1.35, 0] });

    const doorSlab = markNamedPart(makeMesh('cabinet_door_slab', makeRecessedPanel(cabDoorW, cabDoorH, 0.026 * S, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    doorSlab.position.set(cabDoorW * 0.5, 0, 0.006 * S);
    const doorStrapTop = makeMesh('cabinet_door_strap_top', makeRoundedBox(cabDoorW * 0.72, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    doorStrapTop.position.set(cabDoorW * 0.36, cabDoorH * 0.32, 0.020 * S);
    const doorStrapBot = makeMesh('cabinet_door_strap_bot', makeRoundedBox(cabDoorW * 0.72, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    doorStrapBot.position.set(cabDoorW * 0.36, -cabDoorH * 0.32, 0.020 * S);
    const doorWheel = makeMesh('cabinet_door_valve_handle', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0.010 * S, 0.012 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]], 10), matBrass);
    doorWheel.rotation.x = Math.PI * 0.5;
    doorWheel.position.set(cabDoorW * 0.80, 0, 0.022 * S);
    doorROff.add(doorSlab, doorStrapTop, doorStrapBot, doorWheel);

    // Internal brass steam boiler cylinder inside right cabinet bay (visible when opened)
    const boilerGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.094 * S, 0.03 * S], [0.094 * S, 0.28 * S],
        [0.072 * S, 0.33 * S], [0.034 * S, 0.36 * S], [0, 0.36 * S]
    ], 12);
    const boiler = makeMesh('cabinet_steam_boiler', boilerGeo, matCopper);
    boiler.position.set(rightPedX, L.footH + 0.045 * S, -0.02 * S);
    const pilotLight = makeMesh('cabinet_boiler_pilot', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    pilotLight.position.set(rightPedX, L.footH + 0.20 * S, 0.072 * S);
    animGroup.add(boiler, pilotLight);
    boilerGeo.dispose();

    // ---- 6. Optional Rear Steampunk Chronometer Hutch (hasHutch) ----
    if (hasHutch) {
        const hutchW = L.deskW * 0.64;
        const hutchZ = -L.deskD * 0.5 + L.hutchD * 0.5 + 0.02 * S;
        const hutchY = L.deskH + L.hutchH * 0.5 - 0.008 * S;
        const hutchBody = markNamedPart(makeMesh('desk_hutch_body', makeRecessedPanel(hutchW, L.hutchH, L.hutchD, 0.028 * S, L.hutchD * 0.72, 0.008 * S, { upAxis: '+z' }), matWood));
        hutchBody.position.set(0.06 * S, hutchY, hutchZ);
        const hutchCap = makeMesh('desk_hutch_crown', bakeConvexEdgeHighlight(makeRoundedBox(hutchW + 0.04 * S, 0.032 * S, L.hutchD + 0.03 * S, 0.009 * S, 2, 2.5)), matWoodDark);
        hutchCap.position.set(0.06 * S, L.deskH + L.hutchH + 0.006 * S, hutchZ);
        animGroup.add(hutchBody, hutchCap);

        // Cubby dividers & top brass gallery rail
        for (const sgn of [-1, 1]) {
            const div = makeMesh(`hutch_divider_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, L.hutchH - 0.05 * S, L.hutchD * 0.72, 0.004 * S, 1, 2.5), matWoodDark);
            div.position.set(0.06 * S + sgn * hutchW * 0.22, hutchY, hutchZ + 0.01 * S);
            animGroup.add(div);
        }
        const railY = L.deskH + L.hutchH + 0.062 * S;
        makeStrutBetween('hutch_gallery_rail', [0.06 * S - hutchW * 0.45, railY, hutchZ - L.hutchD * 0.32], [0.06 * S + hutchW * 0.45, railY, hutchZ - L.hutchD * 0.32], 0.008 * S, matBrass, { parent: animGroup });
        for (const sx of [-1, 0, 1]) {
            const px = 0.06 * S + sx * hutchW * 0.45;
            makeStrutBetween(`hutch_rail_post_${sx + 1}`, [px, L.deskH + L.hutchH + 0.01 * S, hutchZ - L.hutchD * 0.32], [px, railY + 0.006 * S, hutchZ - L.hutchD * 0.32], 0.009 * S, matBrass, { parent: animGroup });
        }

        // Center Brass Pressure Gauge / Chronometer + Circle Decal
        const gaugeY = L.deskH + L.hutchH + L.rGauge * 0.92;
        const gaugeBezelGeo = makeLatheProfile([
            [0, -0.022 * S], [L.rGauge, -0.022 * S], [L.rGauge * 1.06, 0.018 * S],
            [L.rGauge * 0.92, 0.026 * S], [0, 0.026 * S]
        ], 14);
        const gaugeBezel = markNamedPart(makeMesh('hutch_pressure_gauge', gaugeBezelGeo, matBrass));
        gaugeBezel.rotation.x = Math.PI * 0.5;
        gaugeBezel.position.set(0.06 * S, gaugeY, hutchZ + 0.02 * S);
        animGroup.add(gaugeBezel);
        gaugeBezelGeo.dispose();

        const dialDisc = makeMesh('hutch_gauge_face', new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.008 * S, 14), matBrass);
        dialDisc.rotation.x = Math.PI * 0.5;
        dialDisc.position.set(0.06 * S, gaugeY, hutchZ + 0.044 * S);
        animGroup.add(dialDisc);
        mountSurfaceDecal('hutch_gauge_decal', dialDisc, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

        const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.82, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45);
        const gaugeLens = makeMesh('hutch_gauge_lens', lensGeo, matGlassLens, false);
        gaugeLens.rotation.x = Math.PI * 0.5;
        gaugeLens.position.set(0.06 * S, gaugeY, hutchZ + 0.036 * S);
        animGroup.add(gaugeLens);

        // Interlocking Brass Cogs crowning the hutch
        const cogSmallGeo = makeBeveledExtrude(makeCogPoints(8, L.rGearSmall, L.rGearSmall * 0.68, 0.48), 0.016 * S, 0.003 * S, { axis: 'z' });
        const cogLeft = makeMesh('hutch_crown_cog_l', bakeConvexEdgeHighlight(cogSmallGeo), matCopper);
        cogLeft.position.set(0.06 * S + L.rGauge * 1.38, gaugeY - 0.012 * S, hutchZ + 0.015 * S);
        const cogRight = makeMesh('hutch_crown_cog_r', bakeConvexEdgeHighlight(cogSmallGeo), matBrass);
        cogRight.position.set(0.06 * S - L.rGauge * 1.38, gaugeY - 0.012 * S, hutchZ + 0.015 * S);
        cogRight.rotation.z = 0.35;
        animGroup.add(cogLeft, cogRight);
        cogSmallGeo.dispose();
    }

    // ---- 7. Optional Articulated Brass Banker Lamp (hasLamp) ----
    if (hasLamp) {
        const lx = -L.deskW * 0.36;
        const lz = -L.deskD * 0.24;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.078 * S, 0.022 * S],
            [0.048 * S, 0.044 * S], [0.024 * S, 0.068 * S], [0, 0.068 * S]
        ], 12);
        const lampBase = markNamedPart(makeMesh('lamp_brass_base', lampBaseGeo, matBrass));
        lampBase.position.set(lx, L.deskH - 0.004 * S, lz);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const elbowPos = [lx - 0.04 * S, L.deskH + 0.24 * S, lz - 0.04 * S];
        const headPos = [lx + 0.09 * S, L.deskH + 0.37 * S, lz + 0.08 * S];
        makeStrutBetween('lamp_arm_lower', [lx, L.deskH + 0.055 * S, lz], elbowPos, 0.011 * S, matCopper, { parent: animGroup });
        makeStrutBetween('lamp_arm_upper', elbowPos, headPos, 0.010 * S, matBrass, { parent: animGroup });
        const elbowKnob = makeMesh('lamp_elbow_joint', new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
        elbowKnob.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        animGroup.add(elbowKnob);

        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.032 * S, 0.092 * S], [0.088 * S, 0.012 * S],
            [0.092 * S, 0], [0.080 * S, 0], [0.026 * S, 0.082 * S], [0, 0.082 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('lamp_glass_shade', shadeGeo, matGlassShade));
        lampShade.position.set(headPos[0] + 0.01 * S, headPos[1] - 0.06 * S, headPos[2] + 0.01 * S);
        lampShade.rotation.set(0.30, 0, -0.24);
        const lampBulb = makeMesh('lamp_edison_bulb', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        lampBulb.position.set(headPos[0] + 0.012 * S, headPos[1] - 0.038 * S, headPos[2] + 0.012 * S);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // ---- 8. Tertiary Tabletop Storytelling Props (Blueprint Scroll & Brass Inkwell) ----
    const scrollLen = 0.26 * S;
    const scrollGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, scrollLen * 0.5], [0.022 * S, scrollLen], [0, scrollLen]
    ], 10);
    const scroll = makeMesh('prop_blueprint_scroll', scrollGeo, matParchment);
    scroll.rotation.set(Math.PI * 0.5, 0, 0.38 + (rand() - 0.5) * 0.08);
    scroll.position.set(L.deskW * 0.24, L.deskH + 0.020 * S, 0.14 * S);
    const scrollBand = makeMesh('prop_scroll_clasp', new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 6, 12), matBrass);
    scrollBand.rotation.set(0, 0.38, 0);
    scrollBand.position.set(L.deskW * 0.24 + 0.045 * S, L.deskH + 0.021 * S, 0.14 * S - 0.11 * S);
    animGroup.add(scroll, scrollBand);
    scrollGeo.dispose();

    const inkGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.032 * S, 0.028 * S], [0.018 * S, 0.044 * S],
        [0.022 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const inkwell = makeMesh('prop_brass_inkwell', inkGeo, matBrass);
    inkwell.position.set(-L.deskW * 0.28, L.deskH - 0.002 * S, 0.18 * S);
    animGroup.add(inkwell);
    inkGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [-0.04 * S, L.deskH + 0.010 * S, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [rightPedX, L.footH + 0.045 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0.06 * S, hasHutch ? L.deskH + L.hutchH + 0.022 * S : L.deskH, -L.deskD * 0.34], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([deskTop, kneeApron, backPanel], { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([leftPed, leftPlinth], { name: 'col_pedestal_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([rightPed, rightPlinth], { name: 'col_pedestal_r', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}