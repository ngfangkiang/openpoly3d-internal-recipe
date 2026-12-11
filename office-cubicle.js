// Asset: office_cubicle | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'office_cubicle',
    name: 'Office Cubicle',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['desk', 'furniture', 'office', 'workstation', 'modular', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'corporate_blue', options: ['corporate_blue', 'executive_walnut', 'creative_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.30, max: 1.70, step: 0.10 },
        hasDualMonitors: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corporate Blue Cubicle', values: { colorway: 'corporate_blue', accentColor: '', widthSpan: 1.50, hasDualMonitors: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Call Center', values: { colorway: 'creative_lime', accentColor: '', widthSpan: 1.30, hasDualMonitors: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Workspace', values: { colorway: 'executive_walnut', accentColor: '', widthSpan: 1.70, hasDualMonitors: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Overtime Work Session', values: { colorway: 'corporate_blue', accentColor: '#00E5FF', widthSpan: 1.50, hasDualMonitors: true, openAmount: 0.3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Creative Studio Pod', values: { colorway: 'creative_lime', accentColor: '#FF3B6B', widthSpan: 1.60, hasDualMonitors: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'office_task_chair', 'modular_office_wall', 'desktop_pc_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['corporate_blue', 'executive_walnut', 'creative_lime'], 'corporate_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.70, 1.50);
    const hasDualMonitors = options.hasDualMonitors !== undefined ? Boolean(options.hasDualMonitors) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDualMonitors, openAmount, nightMode, scale: S });

    const PALETTES = {
        corporate_blue: { primary: '#2F6FD6', panels: '#D4E2F7', wood: '#EAEAEA', trim: '#B8C4D0', metal: '#4A5260', screen: '#2E333B', glow: '#00E5FF' },
        executive_walnut: { primary: '#7A4F2B', panels: '#EADBC8', wood: '#6E4726', trim: '#D4A24C', metal: '#2E343E', screen: '#1E222A', glow: '#FF9E2C' },
        creative_lime: { primary: '#56A846', panels: '#E2F0D9', wood: '#FFF6E5', trim: '#C2CDD8', metal: '#3A414A', screen: '#22262E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.corporate_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Dimension Layout
    const L = strictLayout({
        S,
        cubicleW: widthSpan * S,
        cubicleH: 1.25 * S,
        cubicleD: 1.20 * S,
        deskH: 0.74 * S,
        deskW: (widthSpan - 0.08) * S,
        deskD: 0.68 * S,
        deskThick: 0.045 * S,
        panelThick: 0.04 * S,
        drawerW: 0.36 * S,
        drawerH: 0.12 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        glassH: 0.15 * S
    });

    // PBR Materials
    const matPrimary = makeMat('mat_cubicle_primary', 'primary_surface', { color: pal.primary, roughness: 0.48, metalness: 0.05 });
    const matPanels = makeMat('mat_cubicle_panels', 'cloth_accent', { color: pal.panels, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_cubicle_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.02 });
    const matTrim = makeMat('mat_cubicle_trim', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.88 });
    const matMetal = makeMat('mat_cubicle_metal', 'metal_hardware', { color: pal.metal, roughness: 0.38, metalness: 0.50 });
    const matScreen = makeMat('mat_cubicle_screen', 'glass_clear', { color: pal.screen, roughness: 0.15, metalness: 0.20 });
    const matGlow = makeMat('mat_cubicle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.corporate_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cubicle_primary) matByName.mat_cubicle_primary.color.set(p.primary);
        if (matByName.mat_cubicle_panels) matByName.mat_cubicle_panels.color.set(p.panels);
        if (matByName.mat_cubicle_wood) matByName.mat_cubicle_wood.color.set(p.wood);
        if (matByName.mat_cubicle_trim) matByName.mat_cubicle_trim.color.set(p.trim);
        if (matByName.mat_cubicle_metal) matByName.mat_cubicle_metal.color.set(p.metal);
        if (matByName.mat_cubicle_glow) {
            matByName.mat_cubicle_glow.color.set(g);
            setDayEmissive(matByName.mat_cubicle_glow, g, 0.20);
            setNightEmissive(matByName.mat_cubicle_glow, g, 1.80);
        }
    });

    // 1. Structural Outer Privacy Panels (Back, Left & Right Walls - U Shape)
    const backPanel = markNamedPart(makeMesh('cubicle_back_panel', makeRecessedPanel(L.cubicleW, L.cubicleH, L.panelThick, 0.03 * S, L.cubicleH * 0.90, 0.012 * S), matPanels));
    backPanel.position.set(0, L.cubicleH * 0.5, -L.cubicleD * 0.5 + L.panelThick * 0.5);
    animGroup.add(backPanel);

    const leftWall = markNamedPart(makeMesh('cubicle_left_panel', makeRecessedPanel(L.cubicleD, L.cubicleH, L.panelThick, 0.03 * S, L.cubicleH * 0.90, 0.012 * S), matPanels));
    leftWall.rotation.y = Math.PI * 0.5;
    leftWall.position.set(-L.cubicleW * 0.5 + L.panelThick * 0.5, L.cubicleH * 0.5, 0);
    animGroup.add(leftWall);

    const rightWall = markNamedPart(makeMesh('cubicle_right_panel', makeRecessedPanel(L.cubicleD, L.cubicleH, L.panelThick, 0.03 * S, L.cubicleH * 0.90, 0.012 * S), matPanels));
    rightWall.rotation.y = -Math.PI * 0.5;
    rightWall.position.set(L.cubicleW * 0.5 - L.panelThick * 0.5, L.cubicleH * 0.5, 0);
    animGroup.add(rightWall);

    // Dynamic Top Glass Accents on Partition Wall (For visual depth)
    const glassTop = makeMesh('cubicle_back_glass', makeRoundedBox(L.cubicleW - 0.02 * S, L.glassH, 0.012 * S, 0.005 * S, 1, 2.5), matScreen);
    glassTop.position.set(0, L.cubicleH + L.glassH * 0.5, -L.cubicleD * 0.5 + L.panelThick * 0.5);
    animGroup.add(glassTop);

    // Wall Trim Supports & Ground Glides
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pillar = makeMesh(`cubicle_corner_pillar_${tag}`, makeRoundedBox(0.045 * S, L.cubicleH, 0.045 * S, 0.006 * S, 1, 2.5), matTrim);
        pillar.position.set(sx * (L.cubicleW * 0.5 - L.panelThick * 0.5), L.cubicleH * 0.5, -L.cubicleD * 0.5 + L.panelThick * 0.5);
        animGroup.add(pillar);
    }

    // 2. Main Office Tabletop Worksurface
    const desktop = markNamedPart(makeMesh('cubicle_desktop', makeRoundedBox(L.deskW, L.deskThick, L.deskD, 0.016 * S, 2, 2.5), matWood));
    desktop.position.set(0, L.deskH - L.deskThick * 0.5, -0.04 * S);
    animGroup.add(desktop);

    // Soft Felt Desk Pad
    const deskPad = makeMesh('cubicle_deskpad', makeRoundedBox(L.deskW * 0.44, 0.006 * S, L.deskD * 0.60, 0.003 * S, 1, 2.4), matPrimary);
    deskPad.position.set(0, L.deskH + 0.003 * S, -0.06 * S);
    animGroup.add(deskPad);

    // Desk Cable Tray Support (Under desktop, close to backwall)
    const cableTray = makeMesh('cubicle_cable_tray', makeRecessedPanel(L.deskW * 0.70, 0.08 * S, 0.10 * S, 0.01 * S, 0.06 * S, 0.005 * S, { upAxis: '+y' }), matMetal);
    cableTray.position.set(0, L.deskH - L.deskThick - 0.05 * S, -L.cubicleD * 0.5 + L.panelThick + 0.12 * S);
    animGroup.add(cableTray);

    // Desk Structural Metal Legs (Front sides to maintain rigidity)
    const legGeo = makeLatheProfile([[0.016 * S, 0], [0.02 * S, 0.04 * S], [0.03 * S, L.deskH - L.deskThick], [0, L.deskH - L.deskThick]], 10);
    for (const sx of [-1, 1]) {
        const lx = sx * (L.deskW * 0.5 - 0.05 * S);
        const lz = 0.20 * S;
        const leg = markNamedPart(makeMesh(`cubicle_front_leg_${sx > 0 ? 'l' : 'r'}`, legGeo, matMetal));
        leg.position.set(lx, 0, lz);
        animGroup.add(leg);
    }
    legGeo.dispose();

    // 3. Ergonomic Hanging Overhead Cabinet Shelf
    const cabY = L.cubicleH - 0.18 * S;
    const overheadShelf = markNamedPart(makeMesh('cubicle_overhead_shelf', makeRecessedPanel(L.deskW * 0.65, 0.28 * S, 0.26 * S, 0.02 * S, 0.24 * S, 0.008 * S, { upAxis: '+z' }), matPrimary));
    overheadShelf.position.set(0, cabY, -L.cubicleD * 0.5 + L.panelThick + 0.13 * S);
    animGroup.add(overheadShelf);

    // 4. Prismatic Mobile File Drawer Pedestal (Under Desk on Right Side)
    const drawerX = L.deskW * 0.5 - L.drawerW * 0.5 - 0.03 * S;
    const drawerY = 0.32 * S;
    const drawerZ = -0.06 * S;

    const drawerOuterBox = makeMesh('cubicle_drawer_housing', makeRoundedBox(L.drawerW + 0.03 * S, 0.56 * S, L.drawerD + 0.04 * S, 0.012 * S, 2, 2.5), matMetal);
    drawerOuterBox.position.set(drawerX, drawerY, drawerZ);
    animGroup.add(drawerOuterBox);

    // Openable Drawer Slide (Prismatic limits on Z-axis)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pedestal_pivot', animGroup, [drawerX, drawerY - 0.08 * S, drawerZ + L.drawerD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ped_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const innerDrawer = makeMesh('cubicle_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.75, 0.005 * S, { upAxis: '+y' }), matWood);
    innerDrawer.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('cubicle_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.01 * S, L.drawerH + 0.01 * S, 0.02 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('cubicle_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.018 * S, 0.02 * S, 0.004 * S, 1, 2.5)), matTrim);
    drawerPull.position.set(0, 0, 0.02 * S);
    drawerOff.add(innerDrawer, drawerFront, drawerPull);

    // 5. Tech & Gadget Accessories on Workstation
    // Monitor Mount Base and Arm setup
    const armX = -L.deskW * 0.22, armZ = -L.deskD * 0.35;
    const monitorMount = makeMesh('cubicle_monitor_base', makeRoundedBox(0.12 * S, 0.02 * S, 0.12 * S, 0.008 * S, 2, 2.5), matMetal);
    monitorMount.position.set(armX, L.deskH + 0.01 * S, armZ);
    animGroup.add(monitorMount);

    // Left primary monitor
    makeStrutBetween('cubicle_monitor_arm_l', [armX, L.deskH + 0.02 * S, armZ], [armX - 0.08 * S, L.deskH + 0.22 * S, armZ + 0.10 * S], 0.012 * S, matTrim, { parent: animGroup });
    const monitorFrame = makeMesh('cubicle_monitor_frame_l', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.26 * S, 0.03 * S, 0.008 * S, 2, 2.5)), matMetal);
    monitorFrame.position.set(armX - 0.08 * S, L.deskH + 0.22 * S, armZ + 0.12 * S);
    monitorFrame.rotation.y = 0.15;
    const monitorScreen = makeMesh('cubicle_screen_display_l', makeRoundedBox(0.38 * S, 0.24 * S, 0.008 * S, 0.002 * S, 1, 2.4), matScreen);
    monitorScreen.position.set(armX - 0.08 * S, L.deskH + 0.22 * S, armZ + 0.136 * S);
    monitorScreen.rotation.y = 0.15;
    animGroup.add(monitorFrame, monitorScreen);

    // Conditional Second Screen (Dual-Monitor setup)
    if (hasDualMonitors) {
        makeStrutBetween('cubicle_monitor_arm_r', [armX, L.deskH + 0.02 * S, armZ], [armX + 0.14 * S, L.deskH + 0.24 * S, armZ + 0.08 * S], 0.011 * S, matTrim, { parent: animGroup });
        const monitorFrameR = makeMesh('cubicle_monitor_frame_r', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.26 * S, 0.03 * S, 0.008 * S, 2, 2.5)), matMetal);
        monitorFrameR.position.set(armX + 0.14 * S, L.deskH + 0.24 * S, armZ + 0.10 * S);
        monitorFrameR.rotation.y = -0.22;
        const monitorScreenR = makeMesh('cubicle_screen_display_r', makeRoundedBox(0.36 * S, 0.24 * S, 0.008 * S, 0.002 * S, 1, 2.4), matScreen);
        monitorScreenR.position.set(armX + 0.14 * S, L.deskH + 0.24 * S, armZ + 0.116 * S);
        monitorScreenR.rotation.y = -0.22;
        animGroup.add(monitorFrameR, monitorScreenR);
    }

    // Task LED strip light mounted under the shelf
    const ledBase = makeMesh('cubicle_led_housing', makeRoundedBox(L.deskW * 0.40, 0.016 * S, 0.03 * S, 0.004 * S, 1, 2.5), matMetal);
    ledBase.position.set(0, cabY - 0.15 * S, -L.cubicleD * 0.5 + L.panelThick + 0.14 * S);
    const ledBulb = makeMesh('cubicle_led_glowing_bar', makeRoundedBox(L.deskW * 0.38, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.4), matGlow, false);
    ledBulb.position.set(0, cabY - 0.16 * S, -L.cubicleD * 0.5 + L.panelThick + 0.14 * S);
    animGroup.add(ledBase, ledBulb);

    // Decorative cork board notes on Left wall partition
    const pinBoard = makeMesh('cubicle_pin_board', makeRoundedBox(0.015 * S, 0.35 * S, 0.45 * S, 0.008 * S, 1, 2.4), matWood);
    pinBoard.position.set(-L.cubicleW * 0.5 + L.panelThick + 0.008 * S, L.deskH + 0.28 * S, 0.12 * S);
    animGroup.add(pinBoard);

    // Sockets & Physics Setup
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_cubicle_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}