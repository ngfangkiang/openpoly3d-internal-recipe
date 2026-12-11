// Asset: office_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (workstation_pro_rig) | Rig: hinge_mechanism
// Features: Steel A-frame leg, 2-drawer pedestal + keyboard tray (prismatic_slide), rear cable tray, articulated monitor & LED lamp

export const meta = {
    id: 'office_desk',
    name: 'Executive Studio Office Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['office', 'desk', 'workstation', 'furniture', 'modern', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_charcoal', options: ['walnut_charcoal', 'nordic_oak', 'matte_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.10 },
        hasMonitorSetup: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Studio Desk', values: { colorway: 'walnut_charcoal', accentColor: '', widthSpan: 1.50, hasMonitorSetup: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Writing Desk', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.20, hasMonitorSetup: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Wide Open', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 1.80, hasMonitorSetup: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Workstation', values: { colorway: 'walnut_charcoal', accentColor: '#00E5FF', widthSpan: 1.50, hasMonitorSetup: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Oak Surface', values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', widthSpan: 1.60, hasMonitorSetup: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'dual_monitor_stand', 'rolling_file_pedestal', 'modern_bookshelf_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_charcoal', 'nordic_oak', 'matte_obsidian'], 'walnut_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasMonitorSetup = options.hasMonitorSetup !== undefined ? Boolean(options.hasMonitorSetup) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMonitorSetup, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_charcoal: { wood: '#8B5A34', woodDark: '#5E3B20', frame: '#323842', metal: '#C6CED8', pad: '#2E3D3A', mug: '#F2ECE1', plant: '#4A9652', glow: '#FF9E2C', uiAccent: '#00E5FF' },
        nordic_oak: { wood: '#D6B68B', woodDark: '#A9875B', frame: '#48505E', metal: '#D4A24C', pad: '#365880', mug: '#E66858', plant: '#3E8E4E', glow: '#FFE299', uiAccent: '#2F6FD6' },
        matte_obsidian: { wood: '#3D434E', woodDark: '#282D36', frame: '#23272F', metal: '#B8C4D0', pad: '#4A2B34', mug: '#D8DEE6', plant: '#3B8C5A', glow: '#00E5FF', uiAccent: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);
    const uiHex = resolveHex(accentColor, pal.uiAccent);

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.55);
    const bevelSeg = roleProfile.bevelSegments || 2;
    const deskW = widthSpan * S;
    const deskH = 0.75 * S;
    const deskD = 0.76 * S;
    const topThick = 0.046 * S;
    const topBotY = deskH - topThick;
    const pedW = 0.42 * S;
    const pedD = 0.66 * S;
    const pedFootH = 0.055 * S;
    const pedH = topBotY - pedFootH + 0.010 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.045 * S;
    const legX = -deskW * 0.5 + 0.095 * S;
    const kneeCenterX = (legX + (pedX - pedW * 0.5)) * 0.5;
    const kneeSpanW = (pedX - pedW * 0.5) - legX;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick, topBotY,
        pedW, pedD, pedFootH, pedH, pedX, legX, kneeCenterX, kneeSpanW,
        drawerW: pedW - 0.056 * S,
        drawerTopH: 0.145 * S,
        drawerBotH: 0.255 * S,
        drawerD: pedD - 0.065 * S,
        drawerStroke: 0.30 * S,
        trayW: Math.min(0.58 * S, kneeSpanW - 0.14 * S),
        trayH: 0.048 * S,
        trayD: 0.34 * S,
        trayStroke: 0.24 * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82 });
    const matMetal = makeMat('mat_desk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', { color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matMug = makeMat('mat_desk_mug', 'primary_surface', { color: pal.mug, roughness: 0.22, metalness: 0.04 });
    const matCoffee = makeMat('mat_desk_coffee', 'secondary_trim', { color: '#3B2314', roughness: 0.14, metalness: 0.04 });
    const matPlant = makeMat('mat_desk_plant', 'cloth_accent', { color: pal.plant, roughness: 0.56, metalness: 0.02 });
    const matPaper = makeMat('mat_desk_paper', 'primary_surface', { color: '#F5EFE2', roughness: 0.86, metalness: 0.0 });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_monitor_screen', (ctx, w, h) => {
        ctx.fillStyle = '#111622';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1A2233';
        ctx.fillRect(0, 0, w, 26);
        ctx.fillStyle = '#FF5F56'; ctx.beginPath(); ctx.arc(16, 13, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFBD2E'; ctx.beginPath(); ctx.arc(32, 13, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#27C93F'; ctx.beginPath(); ctx.arc(48, 13, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#9AA8BF';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('OPENPOLY STUDIO  //  WORKSPACE', 74, 17, w - 90);
        ctx.fillStyle = '#171E2E';
        ctx.fillRect(14, 38, 140, h - 52);
        ctx.fillRect(166, 38, 210, 118);
        ctx.fillRect(166, 166, 210, h - 180);
        ctx.fillRect(388, 38, w - 402, h - 52);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i === 1 ? uiHex : '#32405A';
            ctx.fillRect(26, 54 + i * 26, i === 1 ? 112 : 84 + (i % 3) * 14, 12);
        }
        ctx.strokeStyle = uiHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(182, 134); ctx.lineTo(216, 108); ctx.lineTo(254, 118); ctx.lineTo(298, 76); ctx.lineTo(358, 62);
        ctx.stroke();
        const bars = [42, 68, 52, 86, 64, 94];
        for (let i = 0; i < bars.length; i++) {
            ctx.fillStyle = i === 5 ? '#FF9E2C' : '#3A6EA5';
            ctx.fillRect(398 + i * 16, h - 26 - bars[i] * 1.4, 10, bars[i] * 1.4);
        }
        ctx.fillStyle = '#D6E2F5';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('BUILD: OK  98.4%', 180, 194, 180);
        ctx.fillStyle = '#7F91B0';
        ctx.fillText('MEM: 4.2 GB  |  60 FPS', 180, 218, 180);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_metal) matByName.mat_desk_metal.color.set(p.metal);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_desk_mug) matByName.mat_desk_mug.color.set(p.mug);
        if (matByName.mat_desk_plant) matByName.mat_desk_plant.color.set(p.plant);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.mat_monitor_screen) {
            setDayEmissive(matByName.mat_monitor_screen, '#FFFFFF', 0.28);
            setNightEmissive(matByName.mat_monitor_screen, '#FFFFFF', 0.85);
        }
    });

    // 1. Primary Tabletop & Edge Trim
    const topMesh = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.014 * S, bevelSeg, smooth)),
        matWood
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const grommetRing = makeMesh(
        'desk_cable_grommet',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.008 * S], [0.026 * S, 0.008 * S], [0.026 * S, 0.002 * S], [0, 0.002 * S]], 16),
        matMetal
    );
    grommetRing.position.set(L.kneeCenterX + 0.04 * S, L.deskH - 0.002 * S, -L.deskD * 0.34);
    animGroup.add(grommetRing);

    const deskPad = markNamedPart(makeMesh(
        'desk_leather_mat',
        makeRoundedBox(Math.min(0.76 * S, L.kneeSpanW * 0.88), 0.006 * S, 0.40 * S, 0.003 * S, 1, 2.6),
        matPad
    ));
    deskPad.position.set(L.kneeCenterX, L.deskH + 0.003 * S, 0.09 * S);
    animGroup.add(deskPad);

    // 2. Left Steel Sled A-Frame Leg Assembly
    const leftLegGroup = makeGroup('desk_left_leg_group');
    animGroup.add(leftLegGroup);
    const sledZHalf = L.deskD * 0.5 - 0.095 * S;
    const sledBase = markNamedPart(makeMesh('desk_left_sled_base', makeRoundedBox(0.052 * S, 0.028 * S, sledZHalf * 2 + 0.06 * S, 0.008 * S, bevelSeg, smooth), matFrame));
    sledBase.position.set(L.legX, 0.024 * S, 0);
    const topRailL = makeMesh('desk_left_top_rail', makeRoundedBox(0.056 * S, 0.032 * S, sledZHalf * 2 + 0.04 * S, 0.007 * S, 1, 2.5), matFrame);
    topRailL.position.set(L.legX, L.topBotY - 0.012 * S, 0);
    leftLegGroup.add(sledBase, topRailL);

    const rFootPad = 0.022 * S;
    const footPadGeo = makeLatheProfile([[0, 0], [rFootPad, 0], [rFootPad * 0.92, 0.014 * S], [0, 0.014 * S]], 10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const zPos = sz * sledZHalf;
        const pad = makeMesh(`desk_foot_pad_l_${tag}`, footPadGeo, matRubber);
        pad.position.set(L.legX, 0, zPos);
        leftLegGroup.add(pad);
        makeStrutBetween(
            `desk_leg_post_l_${tag}`,
            [L.legX, 0.026 * S, zPos],
            [L.legX, L.topBotY - 0.012 * S, sz * (sledZHalf - 0.04 * S)],
            [0.022 * S, 0.020 * S],
            matFrame,
            { parent: leftLegGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween('desk_left_cross_brace', [L.legX, 0.24 * S, -sledZHalf + 0.02 * S], [L.legX, 0.24 * S, sledZHalf - 0.02 * S], 0.014 * S, matMetal, { parent: leftLegGroup, embed: 0.015 * S });

    // Continuous Under-Desk Structural Frame & Rear Modesty / Cable Tray
    const beamFront = makeMesh('desk_under_beam_front', makeRoundedBox(L.kneeSpanW + 0.08 * S, 0.034 * S, 0.040 * S, 0.006 * S, 1, 2.5), matFrame);
    beamFront.position.set(L.kneeCenterX, L.topBotY - 0.014 * S, L.deskD * 0.24);
    const beamRear = makeMesh('desk_under_beam_rear', makeRoundedBox(L.kneeSpanW + 0.08 * S, 0.034 * S, 0.040 * S, 0.006 * S, 1, 2.5), matFrame);
    beamRear.position.set(L.kneeCenterX, L.topBotY - 0.014 * S, -L.deskD * 0.30);
    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(L.kneeSpanW + 0.04 * S, 0.26 * S, 0.032 * S, 0.028 * S, 0.014 * S, 0.006 * S),
        matWoodDark
    ));
    modestyPanel.rotation.y = Math.PI;
    modestyPanel.position.set(L.kneeCenterX, L.topBotY - 0.14 * S, -L.deskD * 0.34);
    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(L.kneeSpanW * 0.72, 0.085 * S, 0.11 * S, 0.012 * S, 0.070 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    cableTray.position.set(L.kneeCenterX, L.topBotY - 0.095 * S, -L.deskD * 0.39);
    const powerStrip = makeMesh('desk_power_strip', makeRoundedBox(0.24 * S, 0.028 * S, 0.048 * S, 0.005 * S, 1, 2.5), matRubber);
    powerStrip.position.set(L.kneeCenterX, L.topBotY - 0.11 * S, -L.deskD * 0.39);
    const powerLed = makeMesh('desk_power_led', makeRoundedBox(0.018 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    powerLed.position.set(L.kneeCenterX + 0.095 * S, L.topBotY - 0.095 * S, -L.deskD * 0.39);
    animGroup.add(beamFront, beamRear, modestyPanel, cableTray, powerStrip, powerLed);

    // 3. Right Integrated 2-Drawer Pedestal Cabinet (True Recessed Cavity)
    const pedCarcass = markNamedPart(makeMesh(
        'desk_pedestal_carcass',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.026 * S, L.pedD - 0.040 * S, 0.008 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    pedCarcass.position.set(L.pedX, L.pedFootH + L.pedH * 0.5, 0.01 * S);
    animGroup.add(pedCarcass);

    const pedRearLouver = makeMesh(
        'desk_pedestal_rear_panel',
        makeRecessedPanel(L.pedW - 0.07 * S, L.pedH - 0.10 * S, 0.018 * S, 0.022 * S, 0.010 * S, 0.004 * S),
        matFrame
    );
    pedRearLouver.rotation.y = Math.PI;
    pedRearLouver.position.set(L.pedX, L.pedFootH + L.pedH * 0.5, 0.01 * S - L.pedD * 0.5 - 0.004 * S);
    animGroup.add(pedRearLouver);

    const pedLegGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.022 * S, L.pedFootH + 0.012 * S], [0, L.pedFootH + 0.012 * S]], 10);
    const pedFerGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.020 * S, 0.026 * S], [0, 0.026 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = L.pedX + sx * (L.pedW * 0.5 - 0.048 * S);
            const fz = 0.01 * S + sz * (L.pedD * 0.5 - 0.055 * S);
            const leg = makeMesh(`desk_ped_foot_${tag}`, pedLegGeo, matFrame);
            leg.position.set(fx, 0, fz);
            const fer = makeMesh(`desk_ped_ferrule_${tag}`, pedFerGeo, matMetal);
            fer.position.set(fx, 0, fz);
            animGroup.add(leg, fer);
        }
    }
    footPadGeo.dispose(); pedLegGeo.dispose(); pedFerGeo.dispose();

    // Pedestal Shelf Divider (Upper Open Cubby above Drawers)
    const shelfDivY = L.pedFootH + L.drawerBotH + L.drawerTopH + 0.068 * S;
    const pedShelf = makeMesh('desk_pedestal_cubby_shelf', makeRoundedBox(L.pedW - 0.050 * S, 0.018 * S, L.pedD - 0.050 * S, 0.004 * S, 1, 2.5), matWood);
    pedShelf.position.set(L.pedX, shelfDivY, 0.01 * S);
    animGroup.add(pedShelf);

    // Top Sliding Utility Drawer (prismatic_slide)
    const drawerFrontZ = 0.01 * S + L.pedD * 0.5 - 0.014 * S;
    const topDrawerY = L.pedFootH + L.drawerBotH + 0.042 * S + L.drawerTopH * 0.5;
    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.pedX, topDrawerY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTopBox = markNamedPart(makeMesh('desk_drawer_top_box', makeRecessedPanel(L.drawerW, L.drawerTopH - 0.014 * S, L.drawerD, 0.018 * S, L.drawerTopH * 0.72, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerTopBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerTopFront = makeMesh('desk_drawer_top_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerTopH, 0.022 * S, 0.006 * S, bevelSeg, smooth)), matWood);
    drawerTopFront.position.set(0, 0, 0.008 * S);
    const drawerTopPull = makeMesh('desk_drawer_top_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matMetal);
    drawerTopPull.position.set(0, 0.016 * S, 0.024 * S);
    drawerTopOff.add(drawerTopBox, drawerTopFront, drawerTopPull);

    // Bottom Sliding File Drawer (prismatic_slide, staggered open)
    const botDrawerY = L.pedFootH + 0.028 * S + L.drawerBotH * 0.5;
    const drawerBotPivot = markNamedPart(mountPivotAtLocal('drawer_bot_pivot', animGroup, [L.pedX, botDrawerY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke * 0.85] }, defaultOpenRatio: openAmount * 0.55
    }));
    const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bot_offset', { pos: [0, 0, openAmount * 0.55 * L.drawerStroke] });
    const drawerBotBox = markNamedPart(makeMesh('desk_drawer_bot_box', makeRecessedPanel(L.drawerW, L.drawerBotH - 0.016 * S, L.drawerD, 0.018 * S, L.drawerBotH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBotBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerBotFront = makeMesh('desk_drawer_bot_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerBotH, 0.022 * S, 0.006 * S, bevelSeg, smooth)), matWood);
    drawerBotFront.position.set(0, 0, 0.008 * S);
    const drawerBotPull = makeMesh('desk_drawer_bot_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matMetal);
    drawerBotPull.position.set(0, 0.055 * S, 0.024 * S);
    const folderA = makeMesh('desk_drawer_folder_a', makeRoundedBox(L.drawerW - 0.06 * S, L.drawerBotH * 0.62, 0.014 * S, 0.003 * S, 1, 2.5), matPaper);
    folderA.position.set(0, 0.004 * S, -L.drawerD * 0.34);
    const folderB = makeMesh('desk_drawer_folder_b', makeRoundedBox(L.drawerW - 0.06 * S, L.drawerBotH * 0.60, 0.014 * S, 0.003 * S, 1, 2.5), matPad);
    folderB.position.set(0, 0.002 * S, -L.drawerD * 0.44);
    drawerBotOff.add(drawerBotBox, drawerBotFront, drawerBotPull, folderA, folderB);

    // 4. Center Under-Desk Sliding Keyboard / Stationery Tray (prismatic_slide)
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [L.kneeCenterX, L.topBotY - 0.044 * S, L.deskD * 0.5 - 0.05 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount * 0.75
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * 0.75 * L.trayStroke] });
    const trayBox = makeMesh('desk_slide_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.65, 0.004 * S, { upAxis: '+y' }), matFrame);
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayHandle = makeMesh('desk_slide_tray_handle', makeRoundedBox(0.11 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
    trayHandle.position.set(0, 0, 0.008 * S);
    trayOff.add(trayBox, trayHandle);

    // 5. Persistent Desk Props (Coffee Mug, Notebooks, Succulent Planter)
    const mugX = L.pedX - 0.06 * S;
    const mugZ = L.deskD * 0.22;
    const rMug = 0.040 * S;
    const mugGeo = makeLatheProfile([[0, 0], [rMug * 0.90, 0], [rMug, 0.015 * S], [rMug * 1.02, 0.095 * S], [rMug * 0.86, 0.095 * S], [rMug * 0.84, 0.016 * S], [0, 0.016 * S]], 14);
    const mugMesh = markNamedPart(makeMesh('desk_coffee_mug', mugGeo, matMug));
    mugMesh.position.set(mugX, L.deskH, mugZ);
    mugMesh.rotation.y = 0.45 + (rand() - 0.5) * 0.2;
    const mugHandleGeo = makeTaperedTube([[rMug * 0.92, 0.072 * S, 0], [rMug * 1.48, 0.066 * S, 0], [rMug * 1.46, 0.028 * S, 0], [rMug * 0.90, 0.022 * S, 0]], 0.0065 * S, 10, 6);
    const mugHandle = makeMesh('desk_mug_handle', mugHandleGeo, matMug);
    mugMesh.add(mugHandle);
    const coffeeDisc = makeMesh('desk_mug_coffee', makeLatheProfile([[0, 0], [rMug * 0.84, 0], [rMug * 0.84, 0.006 * S], [0, 0.006 * S]], 12), matCoffee);
    coffeeDisc.position.set(0, 0.076 * S, 0);
    mugMesh.add(coffeeDisc);
    animGroup.add(mugMesh);
    mugGeo.dispose(); mugHandleGeo.dispose();

    const bookX = L.pedX + 0.04 * S;
    const bookZ = -L.deskD * 0.08;
    const bookA = makeMesh('desk_notebook_bottom', makeRoundedBox(0.18 * S, 0.022 * S, 0.24 * S, 0.005 * S, 1, 2.5), matPad);
    bookA.position.set(bookX, L.deskH + 0.011 * S, bookZ);
    bookA.rotation.y = 0.05;
    const bookB = makeMesh('desk_notebook_top', makeRoundedBox(0.16 * S, 0.018 * S, 0.21 * S, 0.004 * S, 1, 2.5), matPaper);
    bookB.position.set(bookX - 0.01 * S, L.deskH + 0.031 * S, bookZ + 0.008 * S);
    bookB.rotation.y = -0.07;
    const penMesh = makeMesh('desk_pen', makeLatheProfile([[0, 0], [0.0045 * S, 0.018 * S], [0.005 * S, 0.145 * S], [0, 0.152 * S]], 8), matMetal);
    penMesh.position.set(bookX + 0.03 * S, L.deskH + 0.044 * S, bookZ - 0.06 * S);
    penMesh.rotation.set(Math.PI * 0.5, 0, 0.28);
    animGroup.add(bookA, bookB, penMesh);

    const potX = L.pedX + 0.09 * S;
    const potZ = -L.deskD * 0.30;
    const rPot = 0.052 * S;
    const potGeo = makeLatheProfile([[0, 0], [rPot * 0.78, 0], [rPot, 0.088 * S], [rPot * 0.86, 0.088 * S], [rPot * 0.82, 0.072 * S], [0, 0.072 * S]], 10);
    const potMesh = markNamedPart(makeMesh('desk_planter_pot', potGeo, matMug));
    potMesh.position.set(potX, L.deskH, potZ);
    const soilDisc = makeMesh('desk_planter_soil', makeLatheProfile([[0, 0], [rPot * 0.83, 0], [rPot * 0.83, 0.012 * S], [0, 0.012 * S]], 10), matWoodDark);
    soilDisc.position.set(0, 0.068 * S, 0);
    potMesh.add(soilDisc);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const leaf = makeMesh(`desk_succulent_leaf_${i}`, makeRoundedBox(0.022 * S, 0.052 * S, 0.012 * S, 0.005 * S, 1, 2.3, 0.55), matPlant);
        leaf.position.set(Math.cos(ang) * 0.018 * S, 0.092 * S, Math.sin(ang) * 0.018 * S);
        leaf.rotation.set(Math.sin(ang) * 0.42, -ang, -Math.cos(ang) * 0.42);
        potMesh.add(leaf);
    }
    animGroup.add(potMesh);
    potGeo.dispose();

    // 6. Optional Structure: Articulated Studio Monitor, Keyboard/Mouse & Architect LED Lamp
    if (hasMonitorSetup) {
        const monX = L.kneeCenterX;
        const monRearZ = -L.deskD * 0.5 + 0.042 * S;
        const clampMesh = makeMesh('desk_monitor_clamp', makeRoundedBox(0.095 * S, 0.085 * S, 0.095 * S, 0.008 * S, 1, 2.5), matFrame);
        clampMesh.position.set(monX, L.deskH - 0.012 * S, monRearZ);
        animGroup.add(clampMesh);

        const monPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [monX, L.deskH + 0.030 * S, monRearZ], {
            role: 'monitor_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-45, 45] }
        }));
        makeStrutBetween('desk_monitor_arm_low', [0, -0.01 * S, 0], [0, 0.24 * S, 0.04 * S], 0.016 * S, matMetal, { parent: monPivot, embed: 0.012 * S });
        makeStrutBetween('desk_monitor_arm_up', [0, 0.24 * S, 0.04 * S], [0, 0.34 * S, 0.14 * S], 0.014 * S, matFrame, { parent: monPivot, embed: 0.012 * S });

        const vesaHub = makeMesh('desk_monitor_vesa', makeRoundedBox(0.11 * S, 0.11 * S, 0.032 * S, 0.008 * S, 1, 2.5), matFrame);
        vesaHub.position.set(0, 0.34 * S, 0.155 * S);
        const monW = Math.min(0.68 * S, L.kneeSpanW * 0.86);
        const monH = 0.34 * S;
        const monShell = markNamedPart(makeMesh('desk_monitor_shell', bakeConvexEdgeHighlight(makeRecessedPanel(monW, monH, 0.034 * S, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' })), matFrame));
        monShell.position.set(0, 0.34 * S, 0.180 * S);
        const monRearVent = makeMesh('desk_monitor_rear_vent', makeRecessedPanel(monW * 0.56, 0.065 * S, 0.012 * S, 0.012 * S, 0.006 * S, 0.003 * S), matMetal);
        monRearVent.rotation.y = Math.PI;
        monRearVent.position.set(0, 0.42 * S, 0.161 * S);
        const monLedChin = makeMesh('desk_monitor_status_led', makeRoundedBox(0.022 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        monLedChin.position.set(monW * 0.40, 0.34 * S - monH * 0.5 + 0.008 * S, 0.197 * S);
        monPivot.add(vesaHub, monShell, monRearVent, monLedChin);

        mountSurfaceDecal('desk_monitor_display', monShell, matScreen, [monW - 0.036 * S, monH - 0.036 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.0035 * S
        });

        // Low-Profile Mechanical Keyboard & Sculpted Mouse
        const kbBase = markNamedPart(makeMesh('desk_keyboard_frame', makeRoundedBox(0.36 * S, 0.016 * S, 0.135 * S, 0.006 * S, 1, 2.5), matMetal));
        kbBase.position.set(L.kneeCenterX - 0.05 * S, L.deskH + 0.014 * S, 0.11 * S);
        kbBase.rotation.x = 0.06;
        const kbKeys = makeMesh('desk_keyboard_keys', makeRoundedBox(0.335 * S, 0.010 * S, 0.112 * S, 0.003 * S, 1, 2.5), matFrame);
        kbKeys.position.set(0, 0.009 * S, 0);
        kbBase.add(kbKeys);

        const mouseMesh = markNamedPart(makeMesh('desk_mouse', makeRoundedBox(0.064 * S, 0.030 * S, 0.108 * S, 0.014 * S, 2, 2.2), matFrame));
        mouseMesh.position.set(L.kneeCenterX + 0.22 * S, L.deskH + 0.020 * S, 0.12 * S);
        mouseMesh.rotation.y = -0.08;
        const scrollWheel = makeMesh('desk_mouse_wheel', makeRoundedBox(0.008 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.4), matMetal);
        scrollWheel.position.set(0, 0.013 * S, -0.022 * S);
        mouseMesh.add(scrollWheel);
        animGroup.add(kbBase, mouseMesh);

        // Articulated Architect LED Desk Lamp (Left Rear Corner)
        const lampX = -L.deskW * 0.5 + 0.13 * S;
        const lampZ = -L.deskD * 0.30;
        const lampBase = markNamedPart(makeMesh('desk_lamp_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.020 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]], 16), matFrame));
        lampBase.position.set(lampX, L.deskH, lampZ);
        animGroup.add(lampBase);

        const lampPivot = markNamedPart(mountPivotAtLocal('lamp_arm_pivot', animGroup, [lampX, L.deskH + 0.022 * S, lampZ], {
            role: 'lamp_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-60, 60] }
        }));
        makeStrutBetween('desk_lamp_arm_lower', [0, 0, 0], [-0.03 * S, 0.24 * S, -0.03 * S], 0.008 * S, matMetal, { parent: lampPivot, embed: 0.010 * S });
        makeStrutBetween('desk_lamp_arm_upper', [-0.03 * S, 0.24 * S, -0.03 * S], [0.09 * S, 0.42 * S, 0.09 * S], 0.007 * S, matMetal, { parent: lampPivot, embed: 0.010 * S });
        const lampHead = makeMesh('desk_lamp_head', makeRoundedBox(0.24 * S, 0.020 * S, 0.044 * S, 0.007 * S, 1, 2.5), matFrame);
        lampHead.position.set(0.14 * S, 0.425 * S, 0.12 * S);
        lampHead.rotation.set(0.14, -0.52, -0.10);
        const lampDiffuser = makeMesh('desk_lamp_led_bar', makeRoundedBox(0.21 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.4), matGlow, false);
        lampDiffuser.position.set(0, -0.008 * S, 0);
        lampHead.add(lampDiffuser);
        lampPivot.add(lampHead);
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.kneeCenterX, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [L.kneeCenterX, L.deskH, -L.deskD * 0.28], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', animGroup, [L.pedX - 0.06 * S, L.deskH, L.deskD * 0.22], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(topMesh, { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedCarcass, { name: 'col_desk_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leftLegGroup, { name: 'col_desk_left_leg', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}