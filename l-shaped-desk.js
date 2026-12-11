// Asset: l_shaped_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'l_shaped_desk',
    name: 'L-Shaped Corner Workstation Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['desk', 'l_shaped_desk', 'furniture', 'office', 'workstation', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_charcoal', options: ['walnut_charcoal', 'nordic_oak', 'studio_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.35, max: 1.85, step: 0.10 },
        hasMonitorRiser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Pro Workstation',
            values: { colorway: 'walnut_charcoal', accentColor: '', widthSpan: 1.60, hasMonitorRiser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Corner',
            values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.35, hasMonitorRiser: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Studio Command',
            values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', widthSpan: 1.85, hasMonitorRiser: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Coding',
            values: { colorway: 'walnut_charcoal', accentColor: '#FF9E2C', widthSpan: 1.50, hasMonitorRiser: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Oak Drafting',
            values: { colorway: 'nordic_oak', accentColor: '#3B8C5A', widthSpan: 1.70, hasMonitorRiser: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'dual_monitor_stand', 'rolling_file_pedestal', 'studio_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_charcoal', 'nordic_oak', 'studio_obsidian'], 'walnut_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.85, 1.60);
    const hasMonitorRiser = options.hasMonitorRiser !== undefined ? Boolean(options.hasMonitorRiser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMonitorRiser, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_charcoal: { wood: '#8B5A32', darkWood: '#643E20', frame: '#2E343E', trim: '#D4A24C', pad: '#2F4641', screen: '#1B2430', ceramic: '#F4EFE6', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D6B68B', darkWood: '#AE895D', frame: '#454D5A', trim: '#B8C4D0', pad: '#2F6FD6', screen: '#1E2836', ceramic: '#FFF6E5', glow: '#00E5FF' },
        studio_obsidian: { wood: '#434A56', darkWood: '#2B303A', frame: '#1F232B', trim: '#C6D1DC', pad: '#363D49', screen: '#141A24', ceramic: '#E8EDF2', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.5);
    const bevSeg = clamp(roleProfile.bevelSegments, 2, 3, 2);

    const deskW = widthSpan * S;
    const deskD = Math.max(1.16, widthSpan * 0.78) * S;
    const mainD = 0.68 * S;
    const returnW = 0.58 * S;
    const returnLen = deskD - mainD;
    const deskH = 0.75 * S;
    const topThick = 0.044 * S;
    const underTopY = deskH - topThick;
    const railH = 0.046 * S;
    const railY = underTopY - railH * 0.5 + 0.006 * S;

    const pedW = 0.44 * S;
    const pedD = mainD - 0.12 * S;
    const pedFootH = 0.075 * S;
    const pedH = underTopY - pedFootH + 0.006 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.04 * S;
    const pedZ = -deskD * 0.5 + mainD * 0.5;

    const cabW = returnW - 0.08 * S;
    const cabD = Math.min(0.46 * S, returnLen - 0.08 * S);
    const cabFootH = 0.075 * S;
    const cabH = underTopY - cabFootH + 0.006 * S;
    const cabX = -deskW * 0.5 + returnW * 0.5;
    const cabZ = deskD * 0.5 - cabD * 0.5 - 0.04 * S;

    const L = strictLayout({
        S, deskW, deskD, halfW: deskW * 0.5, halfD: deskD * 0.5,
        mainD, returnW, returnLen, deskH, topThick, underTopY, railH, railY,
        pedW, pedD, pedFootH, pedH, pedX, pedZ,
        drawerW: pedW - 0.056 * S, drawerD: pedD - 0.07 * S,
        drawerTopH: pedH * 0.34, drawerBotH: pedH * 0.50, drawerStroke: 0.30 * S,
        cabW, cabD, cabFootH, cabH, cabX, cabZ,
        riserW: Math.min(0.86 * S, deskW * 0.52), riserD: 0.24 * S, riserH: 0.105 * S,
        riserTopY: deskH + 0.105 * S,
        mainWorkX: -deskW * 0.5 + returnW * 0.38 + (deskW - returnW * 0.38 - pedW) * 0.48,
        mainMidZ: -deskD * 0.5 + mainD * 0.5
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_desk_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matChassis = makeMat('mat_tech_chassis', 'primary_surface', {
        color: pal.screen, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36
    });
    const matCeramic = makeMat('mat_desk_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.28, metalness: 0.04
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMonitorScreen = makeCanvasDecal('mat_monitor_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0E1520';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#182436';
        ctx.fillRect(0, 0, w, 24);
        ctx.fillStyle = '#FF5F56'; ctx.beginPath(); ctx.arc(16, 12, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFBD2E'; ctx.beginPath(); ctx.arc(30, 12, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#27C93F'; ctx.beginPath(); ctx.arc(44, 12, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#8FA4BD';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('WORKSTATION STUDIO // TELEMETRY', 66, 16, w - 80);

        ctx.fillStyle = '#141E2D';
        ctx.fillRect(14, 36, 150, h - 50);
        ctx.fillRect(176, 36, w - 190, 118);
        ctx.fillRect(176, 166, w - 190, h - 180);

        for (let i = 0; i < 9; i++) {
            const barW = 48 + ((i * 37) % 72);
            ctx.fillStyle = i % 3 === 0 ? glowHex : '#4F6B8E';
            ctx.fillRect(24, 52 + i * 20, barW, 8);
        }

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 12; i++) {
            const px = 192 + i * 24;
            const py = 128 - Math.sin(i * 0.65) * 28 - (i % 3) * 10;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const bh = 22 + ((i * 19) % 44);
            ctx.fillStyle = i === 4 ? glowHex : '#2F6FD6';
            ctx.fillRect(194 + i * 48, h - 22 - bh, 28, bh);
        }
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.16,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_dark_wood) matByName.mat_desk_dark_wood.color.set(p.darkWood);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_tech_chassis) matByName.mat_tech_chassis.color.set(p.screen);
        if (matByName.mat_desk_ceramic) matByName.mat_desk_ceramic.color.set(p.ceramic);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
    });

    // 1. Primary L-Shaped Tabletop (Two flush-joined slabs + recessed steel joiner spline)
    const mainTop = markNamedPart(makeMesh(
        'desk_main_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.mainD, 0.014 * S, bevSeg, smooth)),
        matWood
    ));
    mainTop.position.set(0, L.deskH - L.topThick * 0.5, L.mainMidZ);
    animGroup.add(mainTop);

    const returnGap = 0.004 * S;
    const returnSlabLen = L.returnLen - returnGap;
    const returnMidZ = -L.halfD + L.mainD + returnGap + returnSlabLen * 0.5;
    const returnTop = markNamedPart(makeMesh(
        'desk_return_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.returnW, L.topThick, returnSlabLen, 0.014 * S, bevSeg, smooth)),
        matWood
    ));
    returnTop.position.set(-L.halfW + L.returnW * 0.5, L.deskH - L.topThick * 0.5, returnMidZ);
    animGroup.add(returnTop);

    const joinerSpline = makeMesh(
        'desk_corner_joiner_plate',
        makeRoundedBox(L.returnW - 0.04 * S, 0.020 * S, 0.11 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    joinerSpline.position.set(-L.halfW + L.returnW * 0.5, L.underTopY - 0.004 * S, -L.halfD + L.mainD);
    animGroup.add(joinerSpline);

    // 2. Continuous Steel Under-Frame Apron Rails & Rear Modesty / Cable Management
    const mainRearRail = markNamedPart(makeMesh(
        'desk_rail_main_rear',
        makeRoundedBox(L.deskW - 0.14 * S, L.railH, 0.036 * S, 0.006 * S, 1, 2.5),
        matFrame
    ));
    mainRearRail.position.set(0, L.railY, -L.halfD + 0.09 * S);

    const mainFrontRailW = L.deskW - L.pedW - 0.16 * S;
    const mainFrontRail = makeMesh(
        'desk_rail_main_front',
        makeRoundedBox(mainFrontRailW, L.railH, 0.036 * S, 0.006 * S, 1, 2.5),
        matFrame
    );
    mainFrontRail.position.set(-L.halfW + 0.09 * S + mainFrontRailW * 0.5, L.railY, -L.halfD + L.mainD - 0.09 * S);

    const returnOuterRail = makeMesh(
        'desk_rail_return_outer',
        makeRoundedBox(0.036 * S, L.railH, L.deskD - 0.18 * S, 0.006 * S, 1, 2.5),
        matFrame
    );
    returnOuterRail.position.set(-L.halfW + 0.09 * S, L.railY, 0);

    const returnInnerRailLen = L.returnLen - L.cabD + 0.06 * S;
    const returnInnerRail = makeMesh(
        'desk_rail_return_inner',
        makeRoundedBox(0.036 * S, L.railH, Math.max(0.18 * S, returnInnerRailLen), 0.006 * S, 1, 2.5),
        matFrame
    );
    returnInnerRail.position.set(-L.halfW + L.returnW - 0.09 * S, L.railY, -L.halfD + L.mainD + Math.max(0.18 * S, returnInnerRailLen) * 0.5 - 0.06 * S);
    animGroup.add(mainRearRail, mainFrontRail, returnOuterRail, returnInnerRail);

    // Back 3/4 Polish: Recessed Rear Modesty Panel + Under-Desk Cable Raceway Tray + Grommet Hub
    const modestyW = L.deskW - L.pedW - 0.24 * S;
    const modestyH = 0.24 * S;
    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(modestyW, modestyH, 0.032 * S, 0.024 * S, 0.014 * S, 0.005 * S, { face: '-z' }),
        matDarkWood
    ));
    modestyPanel.position.set(-L.halfW + 0.12 * S + modestyW * 0.5, L.underTopY - modestyH * 0.5 - 0.02 * S, -L.halfD + 0.08 * S);

    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(modestyW * 0.72, 0.085 * S, 0.11 * S, 0.012 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    cableTray.position.set(-L.halfW + 0.12 * S + modestyW * 0.5, L.underTopY - 0.14 * S, -L.halfD + 0.16 * S);

    const grommetBody = makeMesh(
        'desk_power_grommet',
        makeRecessedPanel(0.18 * S, 0.026 * S, 0.082 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
        matFrame
    );
    grommetBody.position.set(L.mainWorkX, L.deskH - 0.006 * S, -L.halfD + 0.095 * S);
    const grommetLed = makeMesh(
        'desk_power_led',
        makeRoundedBox(0.034 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    grommetLed.position.set(L.mainWorkX + 0.056 * S, L.deskH + 0.004 * S, -L.halfD + 0.095 * S);
    animGroup.add(modestyPanel, cableTray, grommetBody, grommetLed);

    // 3. Structural Floor Legs & Stretchers (Every leg embeds into overhead rail or cabinet)
    const legH = L.underTopY + 0.008 * S;
    const legGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.045 * S], [0.030 * S, legH], [0, legH]], 12);
    const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.052 * S], [0, 0.052 * S]], 12);
    const structuralLegs = [
        ['leg_rear_left', -L.halfW + 0.09 * S, -L.halfD + 0.09 * S],
        ['leg_rear_mid', -L.halfW + L.returnW - 0.09 * S, -L.halfD + 0.09 * S],
        ['leg_side_mid', -L.halfW + 0.09 * S, -L.halfD + L.mainD - 0.09 * S]
    ];
    for (const [legName, lx, lz] of structuralLegs) {
        const leg = markNamedPart(makeMesh(legName, legGeo, matFrame));
        leg.position.set(lx, 0, lz);
        const ferrule = makeMesh(`${legName}_ferrule`, footGeo, matTrim);
        ferrule.position.set(lx, 0, lz);
        animGroup.add(leg, ferrule);
    }
    makeStrutBetween('desk_stretcher_rear_l', [-L.halfW + 0.09 * S, 0.16 * S, -L.halfD + 0.09 * S], [-L.halfW + L.returnW - 0.09 * S, 0.16 * S, -L.halfD + 0.09 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('desk_stretcher_side_l', [-L.halfW + 0.09 * S, 0.16 * S, -L.halfD + 0.09 * S], [-L.halfW + 0.09 * S, 0.16 * S, -L.halfD + L.mainD - 0.09 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    legGeo.dispose();
    footGeo.dispose();

    // 4. Right-Side 2-Drawer Pedestal (+X end of main wing, facing +Z, true recessed cavity)
    const pedCenterY = L.pedFootH + L.pedH * 0.5;
    const pedCarcass = markNamedPart(makeMesh(
        'desk_pedestal_carcass',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.024 * S, L.pedD - 0.042 * S, 0.007 * S, { face: '+z' }),
        matDarkWood
    ));
    pedCarcass.position.set(L.pedX, pedCenterY, L.pedZ);
    animGroup.add(pedCarcass);

    const plinthFootGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, L.pedFootH + 0.010 * S], [0, L.pedFootH + 0.010 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pf = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matTrim);
            pf.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.055 * S), 0, L.pedZ + sz * (L.pedD * 0.5 - 0.055 * S));
            animGroup.add(pf);
        }
    }

    const pedFrontZ = L.pedZ + L.pedD * 0.5;
    const topDrawerY = L.pedFootH + L.pedH - L.drawerTopH * 0.5 - 0.032 * S;
    const botDrawerY = L.pedFootH + L.drawerBotH * 0.5 + 0.032 * S;

    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.pedX, topDrawerY, pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const dTopBox = markNamedPart(makeMesh(
        'desk_drawer_top_box',
        makeRecessedPanel(L.drawerW, L.drawerTopH - 0.016 * S, L.drawerD, 0.018 * S, (L.drawerTopH - 0.016 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    dTopBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
    const dTopFront = makeMesh(
        'desk_drawer_top_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.024 * S, L.drawerTopH, 0.022 * S, 0.006 * S, bevSeg, smooth)),
        matWood
    );
    dTopFront.position.set(0, 0, 0.008 * S);
    const dTopPull = makeMesh(
        'desk_drawer_top_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    dTopPull.position.set(0, 0, 0.025 * S);
    drawerTopOff.add(dTopBox, dTopFront, dTopPull);

    const drawerBotPivot = markNamedPart(mountPivotAtLocal('drawer_bot_pivot', animGroup, [L.pedX, botDrawerY, pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.65
    }));
    const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bot_offset', { pos: [0, 0, openAmount * L.drawerStroke * 0.65] });
    const dBotBox = markNamedPart(makeMesh(
        'desk_drawer_bot_box',
        makeRecessedPanel(L.drawerW, L.drawerBotH - 0.020 * S, L.drawerD, 0.018 * S, (L.drawerBotH - 0.020 * S) * 0.80, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    dBotBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
    const dBotFront = makeMesh(
        'desk_drawer_bot_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.024 * S, L.drawerBotH, 0.022 * S, 0.006 * S, bevSeg, smooth)),
        matWood
    );
    dBotFront.position.set(0, 0, 0.008 * S);
    const dBotPull = makeMesh(
        'desk_drawer_bot_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    dBotPull.position.set(0, L.drawerBotH * 0.24, 0.025 * S);
    const dBotLabel = makeMesh(
        'desk_drawer_bot_label',
        makeRoundedBox(0.08 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matTrim
    );
    dBotLabel.position.set(0, -L.drawerBotH * 0.06, 0.020 * S);
    drawerBotOff.add(dBotBox, dBotFront, dBotPull, dBotLabel);

    // 5. Left Return-Wing Storage / PC Cabinet (-X, +Z end, outward-swinging hinged door)
    const cabCenterY = L.cabFootH + L.cabH * 0.5;
    const cabCarcass = markNamedPart(makeMesh(
        'desk_return_cabinet',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.024 * S, L.cabD - 0.042 * S, 0.007 * S, { face: '+z' }),
        matDarkWood
    ));
    cabCarcass.position.set(L.cabX, cabCenterY, L.cabZ);
    const cabShelf = makeMesh(
        'desk_cabinet_interior_shelf',
        makeRoundedBox(L.cabW - 0.056 * S, 0.020 * S, L.cabD - 0.08 * S, 0.004 * S, 1, 2.5),
        matWood
    );
    cabShelf.position.set(L.cabX, cabCenterY + 0.02 * S, L.cabZ - 0.012 * S);
    animGroup.add(cabCarcass, cabShelf);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cf = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matTrim);
            cf.position.set(L.cabX + sx * (L.cabW * 0.5 - 0.055 * S), 0, L.cabZ + sz * (L.cabD * 0.5 - 0.055 * S));
            animGroup.add(cf);
        }
    }
    plinthFootGeo.dispose();

    const doorW = L.cabW - 0.024 * S;
    const doorH = L.cabH - 0.028 * S;
    const doorHingeX = L.cabX - doorW * 0.5;
    const doorHingeZ = L.cabZ + L.cabD * 0.5 + 0.010 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, cabCenterY, doorHingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });
    const doorPanel = markNamedPart(makeMesh(
        'desk_cabinet_door_panel',
        bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, 0.024 * S, 0.036 * S, 0.010 * S, 0.005 * S, { face: '+z' })),
        matWood
    ));
    doorPanel.position.set(doorW * 0.5, 0, 0);
    const doorPull = makeMesh(
        'desk_cabinet_door_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    doorPull.position.set(doorW - 0.038 * S, 0.04 * S, 0.018 * S);
    doorOff.add(doorPanel, doorPull);

    for (const hy of [-doorH * 0.34, doorH * 0.34]) {
        const hingeKnuckle = makeMesh(`door_hinge_${hy > 0 ? 'top' : 'bot'}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.042 * S, 8), matTrim);
        hingeKnuckle.position.set(0.002 * S, hy, 0.004 * S);
        doorOff.add(hingeKnuckle);
    }

    // 6. Workstation Props: Leather Desk Mat, Low-Profile Keyboard, Mouse, Books & Mug
    const matW = Math.min(0.76 * S, L.deskW * 0.44);
    const matD = 0.34 * S;
    const deskMat = markNamedPart(makeMesh(
        'desk_leather_mat',
        makeRoundedBox(matW, 0.007 * S, matD, 0.003 * S, 1, 2.6),
        matPad
    ));
    deskMat.position.set(L.mainWorkX, L.deskH + 0.0035 * S, L.mainMidZ + 0.12 * S);

    const kbdBase = makeMesh(
        'desk_keyboard_base',
        makeRoundedBox(0.32 * S, 0.014 * S, 0.115 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    kbdBase.position.set(L.mainWorkX - 0.06 * S, L.deskH + 0.014 * S, L.mainMidZ + 0.14 * S);
    const kbdKeys = makeMesh(
        'desk_keyboard_keys',
        makeRoundedBox(0.295 * S, 0.008 * S, 0.092 * S, 0.003 * S, 1, 2.4),
        matCeramic
    );
    kbdKeys.position.set(L.mainWorkX - 0.06 * S, L.deskH + 0.023 * S, L.mainMidZ + 0.138 * S);

    const mouseMesh = makeMesh(
        'desk_wireless_mouse',
        makeRoundedBox(0.060 * S, 0.024 * S, 0.098 * S, 0.011 * S, 2, 2.3),
        matChassis
    );
    mouseMesh.position.set(L.mainWorkX + 0.18 * S, L.deskH + 0.019 * S, L.mainMidZ + 0.14 * S);
    mouseMesh.rotation.y = -0.14;
    animGroup.add(deskMat, kbdBase, kbdKeys, mouseMesh);

    // Return-wing cozy artisan accents: stacked notebooks + ceramic mug
    const book1 = makeMesh('desk_notebook_bottom', makeRoundedBox(0.18 * S, 0.022 * S, 0.24 * S, 0.005 * S, 1, 2.5), matPad);
    book1.position.set(L.cabX - 0.04 * S, L.deskH + 0.011 * S, returnMidZ - 0.06 * S);
    book1.rotation.y = 0.08 + (rand() - 0.5) * 0.06;
    const book2 = makeMesh('desk_notebook_top', makeRoundedBox(0.15 * S, 0.018 * S, 0.21 * S, 0.005 * S, 1, 2.5), matChassis);
    book2.position.set(L.cabX - 0.03 * S, L.deskH + 0.031 * S, returnMidZ - 0.05 * S);
    book2.rotation.y = -0.11 + (rand() - 0.5) * 0.06;

    const mugGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.040 * S, 0.088 * S], [0.032 * S, 0.088 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const mugMesh = makeMesh('desk_coffee_mug', mugGeo, matCeramic);
    mugMesh.position.set(L.cabX + 0.11 * S, L.deskH, returnMidZ + 0.14 * S);
    const mugHandle = makeMesh('desk_mug_handle', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 10, Math.PI), matCeramic);
    mugHandle.position.set(L.cabX + 0.148 * S, L.deskH + 0.046 * S, returnMidZ + 0.14 * S);
    mugHandle.rotation.z = -Math.PI * 0.5;
    animGroup.add(book1, book2, mugMesh, mugHandle);
    mugGeo.dispose();

    // 7. Conditional Structure Knob: Monitor Riser Shelf + Ultrawide Studio Monitor + LED Light Bar
    if (hasMonitorRiser) {
        const riserZ = -L.halfD + 0.19 * S;
        const riserDeck = markNamedPart(makeMesh(
            'desk_monitor_riser_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, 0.024 * S, L.riserD, 0.008 * S, bevSeg, smooth)),
            matWood
        ));
        riserDeck.position.set(L.mainWorkX, L.riserTopY - 0.012 * S, riserZ);
        animGroup.add(riserDeck);

        for (const sx of [-1, 1]) {
            const riserLeg = makeMesh(
                `desk_riser_leg_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.022 * S, L.riserH - 0.018 * S, L.riserD - 0.036 * S, 0.005 * S, 1, 2.5),
                matFrame
            );
            riserLeg.position.set(L.mainWorkX + sx * (L.riserW * 0.5 - 0.055 * S), L.deskH + (L.riserH - 0.018 * S) * 0.5 - 0.002 * S, riserZ);
            animGroup.add(riserLeg);
        }

        const monBase = makeMesh('monitor_stand_base', makeRoundedBox(0.22 * S, 0.016 * S, 0.16 * S, 0.006 * S, 1, 2.5), matTrim);
        monBase.position.set(L.mainWorkX, L.riserTopY + 0.008 * S, riserZ + 0.01 * S);
        makeStrutBetween(
            'monitor_stand_neck',
            [L.mainWorkX, L.riserTopY + 0.012 * S, riserZ - 0.03 * S],
            [L.mainWorkX, L.riserTopY + 0.25 * S, riserZ - 0.01 * S],
            [0.022 * S, 0.018 * S],
            matTrim,
            { parent: animGroup, embed: 0.012 * S }
        );

        const monW = Math.min(0.68 * S, L.riserW * 0.84);
        const monH = 0.30 * S;
        const monY = L.riserTopY + 0.26 * S;
        const monZ = riserZ + 0.025 * S;
        const monHousing = markNamedPart(makeMesh(
            'monitor_display_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.034 * S, 0.012 * S, bevSeg, smooth)),
            matChassis
        ));
        monHousing.position.set(L.mainWorkX, monY, monZ);
        const monVesaHub = makeMesh(
            'monitor_rear_vesa_hub',
            makeRecessedPanel(0.14 * S, 0.11 * S, 0.024 * S, 0.014 * S, 0.010 * S, 0.004 * S, { face: '-z' }),
            matFrame
        );
        monVesaHub.position.set(L.mainWorkX, monY - 0.01 * S, monZ - 0.022 * S);
        animGroup.add(monBase, monHousing, monVesaHub);

        mountSurfaceDecal('monitor_screen_decal', monHousing, matMonitorScreen, [monW * 0.92, monH * 0.88], {
            face: '+z', surfaceOffset: 0.0045
        });

        const lightBarHousing = makeMesh(
            'monitor_lightbar_housing',
            makeRoundedBox(monW * 0.62, 0.022 * S, 0.030 * S, 0.008 * S, 1, 2.4),
            matFrame
        );
        lightBarHousing.position.set(L.mainWorkX, monY + monH * 0.5 + 0.012 * S, monZ + 0.018 * S);
        const lightBarEmit = makeMesh(
            'monitor_lightbar_strip',
            makeRoundedBox(monW * 0.56, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4),
            matGlow,
            false
        );
        lightBarEmit.position.set(L.mainWorkX, monY + monH * 0.5 + 0.001 * S, monZ + 0.024 * S);
        animGroup.add(lightBarHousing, lightBarEmit);
    }

    // 8. Standard Sockets & Tight L-Shaped Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.mainWorkX, L.deskH, L.mainMidZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [L.mainWorkX, hasMonitorRiser ? L.riserTopY : L.deskH, -L.halfD + 0.19 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.cabX, L.deskH, returnMidZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_desk_main_wing',
        type: 'box',
        parentNode: animGroup,
        center: [0, (hasMonitorRiser ? L.riserTopY + 0.42 * S : L.deskH) * 0.5, L.mainMidZ],
        halfExtents: [L.deskW * 0.5, (hasMonitorRiser ? L.riserTopY + 0.42 * S : L.deskH) * 0.5, L.mainD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_desk_return_wing',
        type: 'box',
        parentNode: animGroup,
        center: [-L.halfW + L.returnW * 0.5, L.deskH * 0.5, returnMidZ],
        halfExtents: [L.returnW * 0.5, L.deskH * 0.5, returnSlabLen * 0.5],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}