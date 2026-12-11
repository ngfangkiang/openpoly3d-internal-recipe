// Asset: dual_monitor_setup | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Description: Industrial-grade minimalist dual-monitor creator workstation with curved screens, articulated arms, integrated desk pad, and cable channels.

export const meta = {
    id: 'dual_monitor_setup',
    name: 'Dual Monitor Workspace',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['desk', 'monitor', 'office', 'computer', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dark_cyber', options: ['dark_cyber', 'apple_minimal', 'walnut_executive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        monitorTilt: { type: 'number', group: 'structure', default: 12.0, min: 0.0, max: 25.0, step: 5.0 },
        hasDeskLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Streamer Rig', values: { colorway: 'dark_cyber', accentColor: '', widthSpan: 1.45, monitorTilt: 12.0, hasDeskLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coding Desk', values: { colorway: 'apple_minimal', accentColor: '', widthSpan: 1.20, monitorTilt: 5.0, hasDeskLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Ultra Ultimate Workstation', values: { colorway: 'dark_cyber', accentColor: '#00E5FF', widthSpan: 1.70, monitorTilt: 20.0, hasDeskLamp: true, openAmount: 0.8, nightMode: true, scale: 1.10 } },
        night_or_state: { label: 'Midnight Creator Mode', values: { colorway: 'dark_cyber', accentColor: '#FF3B6B', widthSpan: 1.45, monitorTilt: 15.0, hasDeskLamp: true, openAmount: 0.3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Creative Wood', values: { colorway: 'walnut_executive', accentColor: '#FF9E2C', widthSpan: 1.55, monitorTilt: 10.0, hasDeskLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desktop_pc_tower', 'ergonomic_office_chair', 'mechanical_keyboard_pickup', 'studio_microphone'],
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

    const colorway = pick(options.colorway, ['dark_cyber', 'apple_minimal', 'walnut_executive'], 'dark_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const monitorTilt = clamp(options.monitorTilt, 0.0, 25.0, 12.0);
    const hasDeskLamp = options.hasDeskLamp !== undefined ? Boolean(options.hasDeskLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, monitorTilt, hasDeskLamp, openAmount, nightMode, scale: S });

    const PALETTES = {
        dark_cyber: { wood: '#1E222B', trim: '#FF3B6B', frame: '#181A20', pad: '#2B313E', glow: '#00E5FF' },
        apple_minimal: { wood: '#FFFFFF', trim: '#B8C4D0', frame: '#E2E8F0', pad: '#4A5568', glow: '#FFFFFF' },
        walnut_executive: { wood: '#5C3A21', trim: '#D4A24C', frame: '#2E333B', pad: '#3D3025', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.dark_cyber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, deskW: widthSpan * S, deskH: 0.74 * S, deskD: 0.76 * S,
        topThick: 0.048 * S, apronH: 0.12 * S, legH: 0.692 * S,
        drawerW: 0.42 * S, drawerH: 0.10 * S, drawerD: 0.52 * S, drawerStroke: 0.30 * S,
        screenW: 0.48 * S, screenH: 0.29 * S, screenD: 0.03 * S, bezel: 0.008 * S,
        mountHeight: 0.32 * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.65, metalness: 0.05 });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88 });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', { color: pal.frame, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82 });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', { color: pal.pad, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', { color: '#ffffff', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.3 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dark_cyber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.3);
            setNightEmissive(matByName.mat_desk_glow, g, 2.0);
        }
    });

    // Tischplatte / Tabletop
    const tabletop = markNamedPart(makeMesh('desk_tabletop', makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, 2.5), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    // Desk Pad
    const padMesh = makeMesh('desk_pad', makeRoundedBox(L.deskW * 0.54, 0.006 * S, L.deskD * 0.54, 0.005 * S, 1, 2.5), matPad);
    padMesh.position.set(0, L.deskH + 0.003 * S, 0.02 * S);
    animGroup.add(padMesh);

    // Back Panel Apron + Cable Management Recess
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.004 * S;
    const backApron = markNamedPart(makeMesh('desk_apron_back', makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.035 * S, 0.02 * S, 0.015 * S, 0.005 * S), matWood));
    backApron.rotation.y = Math.PI;
    backApron.position.set(0, apronY, -L.deskD * 0.5 + 0.05 * S);
    animGroup.add(backApron);

    const cableTray = makeMesh('desk_cable_tray', makeRecessedPanel(L.deskW * 0.6, 0.07 * S, 0.08 * S, 0.01 * S, 0.06 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    cableTray.position.set(0, apronY - 0.05 * S, -L.deskD * 0.5 + 0.11 * S);
    animGroup.add(cableTray);

    // Lateral Aprons
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`desk_apron_side_${tag}`, makeRoundedBox(0.03 * S, L.apronH, L.deskD - 0.16 * S, 0.006 * S, 1, 2.5), matWood);
        sideApron.position.set(sx * (L.deskW * 0.5 - 0.09 * S), apronY, 0);
        animGroup.add(sideApron);
    }

    // Modern Legs & Stretcher Bars (No floating legs!)
    const legGeo = makeLatheProfile([[0.016 * S, 0], [0.020 * S, 0.05 * S], [0.030 * S, L.legH], [0, L.legH]], 12);
    const shoeGeo = makeLatheProfile([[0.018 * S, 0], [0.022 * S, 0.04 * S], [0, 0.04 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.deskW * 0.5 - 0.10 * S);
            const lz = sz * (L.deskD * 0.5 - 0.10 * S);
            const leg = markNamedPart(makeMesh(`desk_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const shoe = makeMesh(`desk_shoe_${tag}`, shoeGeo, matTrim);
            shoe.position.set(lx, 0, lz);
            animGroup.add(leg, shoe);
        }
        // Lateral low stretchers to structural integrity
        makeStrutBetween(`desk_stretcher_${sx > 0 ? 'l' : 'r'}`, 
            [sx * (L.deskW * 0.5 - 0.10 * S), 0.15 * S, -L.deskD * 0.5 + 0.10 * S], 
            [sx * (L.deskW * 0.5 - 0.10 * S), 0.15 * S, L.deskD * 0.5 - 0.10 * S], 
            0.014 * S, matFrame, { parent: animGroup, embed: 0.01 * S }
        );
    }
    legGeo.dispose(); shoeGeo.dispose();

    // Drawer System
    const drawerX = L.deskW * 0.5 - L.drawerW * 0.5 - 0.12 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [drawerX, apronY, L.deskD * 0.5 - 0.05 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_offset_group', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.02 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.01 * S, 0.02 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.1 * S, 0.018 * S, 0.02 * S, 0.005 * S, 1, 2.5)), matTrim);
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Dual Monitor Mount Base (Center back)
    const mountBaseX = 0;
    const mountBaseZ = -L.deskD * 0.40;
    const mountBaseY = L.deskH;
    const mountClamp = makeMesh('monitor_stand_clamp', makeRoundedBox(0.12 * S, 0.08 * S, 0.10 * S, 0.008 * S, 1, 2.5), matFrame);
    mountClamp.position.set(mountBaseX, mountBaseY + 0.01 * S, mountBaseZ);
    animGroup.add(mountClamp);

    // Vertical Central Pole
    const poleH = L.mountHeight;
    makeStrutBetween('monitor_stand_pole', [mountBaseX, mountBaseY, mountBaseZ], [mountBaseX, mountBaseY + poleH, mountBaseZ], 0.022 * S, matFrame, { parent: animGroup });

    // Articulated Monitor Arms
    const radRad = monitorTilt * (Math.PI / 180);
    const screenCenterY = mountBaseY + poleH * 0.85;

    // Dual Screens (Left & Right)
    const armReach = L.screenW * 0.48;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const angle = -sx * radRad; // Toe-in angle

        // Articulated arm strut segment
        const pivotX = mountBaseX + sx * armReach * 0.5 * Math.cos(angle * 0.5);
        const pivotZ = mountBaseZ + Math.sin(Math.abs(angle * 0.5)) * armReach * 0.5;
        makeStrutBetween(`monitor_arm_${tag}`, [mountBaseX, screenCenterY, mountBaseZ], [pivotX, screenCenterY, pivotZ], 0.014 * S, matFrame, { parent: animGroup });

        // Monitor housing group
        const screenPivot = markNamedPart(mountPivotAtLocal(`monitor_pivot_${tag}`, animGroup, [pivotX, screenCenterY, pivotZ], {
            role: 'display_hinge', kind: 'rotary_mechanism', axes: ['y'],
            limitsDeg: sx > 0 ? { y: [-5, 30] } : { y: [-30, 5] }
        }));
        const screenOffset = makeOffsetGroup(screenPivot, `monitor_offset_${tag}`, { rot: [0, angle, 0] });

        // Curved Rear Housing / Chassis Backing
        const outerBack = makeMesh(`monitor_back_${tag}`, makeRoundedBox(L.screenW, L.screenH, L.screenD, 0.01 * S, 2, 2.5), matFrame);
        outerBack.position.set(0, 0, -L.screenD * 0.4);
        screenOffset.add(outerBack);

        // Frame Bezel Border
        const bezelMesh = makeMesh(`monitor_bezel_${tag}`, makeRecessedPanel(L.screenW, L.screenH, 0.012 * S, L.bezel, L.screenH - L.bezel * 2, 0.003 * S), matFrame);
        bezelMesh.position.set(0, 0, 0);
        screenOffset.add(bezelMesh);

        // Active Emissive Screen
        const screenInnerW = L.screenW - L.bezel * 2;
        const screenInnerH = L.screenH - L.bezel * 2;
        const screenDisplay = makeMesh(`monitor_panel_${tag}`, makeRoundedBox(screenInnerW, screenInnerH, 0.005 * S, 0.002 * S, 1, 2.5), matGlow, false);
        screenDisplay.position.set(0, 0, 0.004 * S);
        screenOffset.add(screenDisplay);

        // Ambient RGB Backlight strip (LED back glow)
        const stripGlow = makeMesh(`monitor_strip_${tag}`, makeRoundedBox(L.screenW * 0.8, 0.006 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlow, false);
        stripGlow.position.set(0, 0, -L.screenD * 0.8);
        screenOffset.add(stripGlow);
    }

    // Optional Desk Lamp / Accessory
    if (hasDeskLamp) {
        const lx = -L.deskW * 0.38, lz = -L.deskD * 0.22;
        const lampBase = makeMesh('desk_lamp_base', makeRoundedBox(0.12 * S, 0.02 * S, 0.12 * S, 0.008 * S, 2, 2.5), matFrame);
        lampBase.position.set(lx, L.deskH + 0.01 * S, lz);
        animGroup.add(lampBase);

        makeStrutBetween('desk_lamp_arm_lower', [lx, L.deskH + 0.02 * S, lz], [lx - 0.03 * S, L.deskH + 0.22 * S, lz - 0.03 * S], 0.008 * S, matTrim, { parent: animGroup });
        makeStrutBetween('desk_lamp_arm_upper', [lx - 0.03 * S, L.deskH + 0.22 * S, lz - 0.03 * S], [lx + 0.06 * S, L.deskH + 0.33 * S, lz + 0.06 * S], 0.007 * S, matTrim, { parent: animGroup });

        const shadeGeo = makeLatheProfile([[0.024 * S, 0.08 * S], [0.076 * S, 0], [0.068 * S, 0], [0.02 * S, 0.074 * S]], 12);
        const shade = makeMesh('desk_lamp_shade', shadeGeo, matFrame);
        shade.position.set(lx + 0.07 * S, L.deskH + 0.27 * S, lz + 0.07 * S);
        shade.rotation.set(0.3, 0, -0.22);

        const bulb = makeMesh('desk_lamp_bulb', new THREE.SphereGeometry(0.025 * S, 8, 6), matGlow, false);
        bulb.position.set(lx + 0.075 * S, L.deskH + 0.29 * S, lz + 0.075 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('drawer_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}