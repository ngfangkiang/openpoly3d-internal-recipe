// Asset: space_control_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_control_desk',
    name: 'Space Control Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'articulated_console', 'surface_placement'],
    sceneTags: ['space', 'sci_fi', 'control_desk', 'command_console', 'workstation', 'office_tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_void', 'mars_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.30, max: 1.90, step: 0.15 },
        hasHoloWingDisplays: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Command Deck',
            values: { colorway: 'orbital_white', accentColor: '', widthSpan: 1.60, hasHoloWingDisplays: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Flight Station',
            values: { colorway: 'deep_void', accentColor: '', widthSpan: 1.30, hasHoloWingDisplays: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Mars Mission Bay',
            values: { colorway: 'mars_ops', accentColor: '', widthSpan: 1.90, hasHoloWingDisplays: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Watch Telemetry',
            values: { colorway: 'deep_void', accentColor: '#00E5FF', widthSpan: 1.75, hasHoloWingDisplays: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Solo Console',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', widthSpan: 1.60, hasHoloWingDisplays: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['space_command_chair', 'orbital_server_rack', 'holo_star_map_table', 'sci_fi_status_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_void', 'mars_ops'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.90, 1.60);
    const hasHoloWingDisplays = options.hasHoloWingDisplays !== undefined ? Boolean(options.hasHoloWingDisplays) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHoloWingDisplays, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EE', frame: '#3A4350', metal: '#B8C4D0', pad: '#2A313C', glow: '#00E5FF', screenBg: '#091826' },
        deep_void: { hull: '#3B4454', frame: '#232832', metal: '#98A8B8', pad: '#1B2028', glow: '#38F2C8', screenBg: '#071A1E' },
        mars_ops: { hull: '#C96A42', frame: '#353A44', metal: '#D4A24C', pad: '#2B2E36', glow: '#FF9E2C', screenBg: '#1D120A' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.76 * S,
        deskD: 0.80 * S,
        topThick: 0.062 * S,
        apronH: 0.125 * S,
        pedestalW: 0.155 * S,
        pedestalD: 0.66 * S,
        skidH: 0.036 * S,
        riserW: widthSpan * 0.76 * S,
        riserH: 0.095 * S,
        riserD: 0.24 * S,
        riserZ: -0.25 * S,
        riserTopY: (0.76 + 0.095) * S,
        drawerW: 0.56 * S,
        drawerH: 0.092 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.26 * S,
        monW: 0.66 * S,
        monH: 0.34 * S,
        monD: 0.052 * S,
        monY: 1.15 * S,
        monZ: -0.22 * S,
        wingW: 0.34 * S,
        wingH: 0.24 * S,
        wingD: 0.042 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_console_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_console_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.70, metalness: 0.14
    });
    const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_console_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_console_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false
    });
    const matGlow = makeMat('mat_console_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMainScreen = makeCanvasDecal('mat_main_telemetry_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('ORBITAL NAV // SYS-09', 30, 46, w - 60);
        const cx = w * 0.34, cy = h * 0.56, rOrbit = Math.min(w, h) * 0.26;
        ctx.beginPath();
        ctx.arc(cx, cy, rOrbit, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOrbit * 1.45, rOrbit * 0.52, -0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rOrbit * 0.36, 0, Math.PI * 2);
        ctx.fill();
        const barX = w * 0.64;
        const barVals = [0.82, 0.64, 0.91, 0.52, 0.76];
        for (let i = 0; i < barVals.length; i++) {
            const by = 82 + i * 34;
            ctx.fillStyle = 'rgba(255,255,255,0.16)';
            ctx.fillRect(barX, by, w * 0.28, 18);
            ctx.fillStyle = glowHex;
            ctx.fillRect(barX, by, w * 0.28 * barVals[i], 18);
        }
        ctx.font = '16px monospace';
        ctx.fillText('DELTA-V  4.82 KM/S', barX, h - 32, w * 0.30);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matWingScreenL = makeCanvasDecal('mat_wing_radar_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const cx = w * 0.5, cy = h * 0.55, rRad = Math.min(w, h) * 0.32;
        for (const f of [1.0, 0.65, 0.32]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rRad * f, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rRad * 0.85, cy - rRad * 0.55);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 16px monospace';
        ctx.fillText('LIDAR SCAN', 20, 34, w - 40);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matWingScreenR = makeCanvasDecal('mat_wing_power_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 16px monospace';
        ctx.fillText('CORE GRID 98%', 20, 34, w - 40);
        ctx.beginPath();
        ctx.moveTo(22, h * 0.68);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.lineTo(w * 0.48, h * 0.62);
        ctx.lineTo(w * 0.68, h * 0.36);
        ctx.lineTo(w - 22, h * 0.44);
        ctx.stroke();
        ctx.fillRect(22, h - 38, w * 0.68, 14);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_console_hull) matByName.mat_console_hull.color.set(p.hull);
        if (matByName.mat_console_frame) matByName.mat_console_frame.color.set(p.frame);
        if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
        if (matByName.mat_console_pad) matByName.mat_console_pad.color.set(p.pad);
        if (matByName.mat_console_glow) {
            matByName.mat_console_glow.color.set(g);
            setDayEmissive(matByName.mat_console_glow, g, 0.30);
            setNightEmissive(matByName.mat_console_glow, g, 1.45);
        }
        for (const key of ['mat_main_telemetry_ui', 'mat_wing_radar_ui', 'mat_wing_power_ui']) {
            if (matByName[key]) {
                setDayEmissive(matByName[key], g, 0.36);
                setNightEmissive(matByName[key], g, 1.15);
            }
        }
    });

    const topMesh = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.020 * S, 2, L.smooth)),
        matHull
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const frontBumper = makeMesh(
        'desk_front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.92, 0.026 * S, 0.032 * S, 0.008 * S, 2, L.smooth)),
        matMetal
    );
    frontBumper.position.set(0, L.deskH - L.topThick * 0.45, L.deskD * 0.5 - 0.006 * S);
    animGroup.add(frontBumper);

    const controlPad = markNamedPart(makeMesh(
        'desk_control_pad',
        makeRoundedBox(L.deskW * 0.50, 0.010 * S, 0.34 * S, 0.005 * S, 1, 2.6),
        matPad
    ));
    controlPad.position.set(0, L.deskH + 0.004 * S, 0.14 * S);
    animGroup.add(controlPad);

    const wristRest = makeMesh(
        'desk_wrist_rest',
        makeRoundedBox(L.deskW * 0.44, 0.016 * S, 0.068 * S, 0.008 * S, 2, 2.3),
        matFrame
    );
    wristRest.position.set(0, L.deskH + 0.007 * S, 0.32 * S);
    animGroup.add(wristRest);

    const riserMesh = markNamedPart(makeMesh(
        'desk_console_riser',
        bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.016 * S, 2, L.smooth, 0.94)),
        matFrame
    ));
    riserMesh.position.set(0, L.deskH + L.riserH * 0.5 - 0.010 * S, L.riserZ);
    animGroup.add(riserMesh);

    const riserFrontBay = makeMesh(
        'desk_riser_port_bay',
        makeRecessedPanel(L.riserW * 0.52, L.riserH * 0.62, 0.030 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' }),
        matMetal
    );
    riserFrontBay.position.set(0, L.deskH + L.riserH * 0.44, L.riserZ + L.riserD * 0.5 - 0.006 * S);
    animGroup.add(riserFrontBay);

    const riserLedStrip = makeMesh(
        'desk_riser_led_strip',
        makeRoundedBox(L.riserW * 0.44, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.6),
        matGlow,
        false
    );
    riserLedStrip.position.set(0, L.deskH + L.riserH * 0.44, L.riserZ + L.riserD * 0.5 + 0.003 * S);
    animGroup.add(riserLedStrip);

    const legSpanX = L.deskW * 0.5 - L.pedestalW * 0.5 - 0.06 * S;
    const pedH = L.deskH - L.topThick - L.skidH + 0.022 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * legSpanX;

        const skid = markNamedPart(makeMesh(
            `desk_skid_${tag}`,
            makeRoundedBox(L.pedestalW + 0.035 * S, L.skidH, L.pedestalD + 0.06 * S, 0.012 * S, 2, L.smooth),
            matPad
        ));
        skid.position.set(px, L.skidH * 0.5, 0);

        const pedestal = markNamedPart(makeMesh(
            `desk_pedestal_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, pedH, L.pedestalD, 0.020 * S, 2, L.smooth, 0.90)),
            matHull
        ));
        pedestal.position.set(px, L.skidH + pedH * 0.5 - 0.008 * S, -0.01 * S);

        const sideBay = makeMesh(
            `desk_pedestal_bay_${tag}`,
            makeRecessedPanel(0.032 * S, pedH * 0.64, L.pedestalD * 0.62, 0.020 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        sideBay.position.set(px + sgn * (L.pedestalW * 0.5 - 0.008 * S), L.skidH + pedH * 0.48, -0.01 * S);

        const sideAccent = makeMesh(
            `desk_pedestal_stripe_${tag}`,
            makeRoundedBox(0.012 * S, 0.016 * S, L.pedestalD * 0.42, 0.003 * S, 1, 2.6),
            matGlow,
            false
        );
        sideAccent.position.set(px + sgn * (L.pedestalW * 0.5 + 0.004 * S), L.skidH + pedH * 0.72, -0.01 * S);

        animGroup.add(skid, pedestal, sideBay, sideAccent);
    }

    const rearCrossY = L.deskH - L.topThick - L.apronH * 0.5 + 0.010 * S;
    const innerSpanW = legSpanX * 2 - L.pedestalW + 0.04 * S;
    const rearPanel = markNamedPart(makeMesh(
        'desk_rear_modesty',
        makeRecessedPanel(innerSpanW, 0.34 * S, 0.055 * S, 0.028 * S, 0.026 * S, 0.006 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearPanel.position.set(0, L.deskH - L.topThick - 0.16 * S, -L.deskD * 0.5 + 0.095 * S);
    animGroup.add(rearPanel);

    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(innerSpanW * 0.76, 0.085 * S, 0.11 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }),
        matMetal
    ));
    cableTray.position.set(0, L.deskH - L.topThick - 0.12 * S, -L.deskD * 0.5 + 0.175 * S);
    animGroup.add(cableTray);

    makeStrutBetween(
        'desk_rear_stretcher',
        [-legSpanX, 0.16 * S, -L.deskD * 0.5 + 0.13 * S],
        [legSpanX, 0.16 * S, -L.deskD * 0.5 + 0.13 * S],
        0.020 * S,
        matMetal,
        { parent: animGroup, embed: 0.02 * S }
    );

    for (let i = 0; i < 4; i++) {
        const ventSlat = makeMesh(
            `desk_rear_vent_${i}`,
            makeRoundedBox(innerSpanW * 0.46, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.5),
            matMetal
        );
        ventSlat.position.set(0, L.deskH - L.topThick - (0.09 + i * 0.042) * S, -L.deskD * 0.5 + 0.072 * S);
        animGroup.add(ventSlat);
    }

    const rPort = 0.026 * S;
    const portGeo = makeLatheProfile([[0, 0], [rPort, 0], [rPort, 0.024 * S], [rPort * 0.65, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`desk_rear_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        portMesh.rotation.x = -Math.PI * 0.5;
        portMesh.position.set(sgn * (innerSpanW * 0.34), L.deskH - L.topThick - 0.17 * S, -L.deskD * 0.5 + 0.075 * S);
        animGroup.add(portMesh);

        const cablePts = [
            [sgn * (innerSpanW * 0.34), L.deskH - L.topThick - 0.17 * S, -L.deskD * 0.5 + 0.06 * S],
            [sgn * (innerSpanW * 0.28), L.deskH - L.topThick - 0.26 * S, -L.deskD * 0.5 + 0.04 * S],
            [sgn * (innerSpanW * 0.16), L.deskH - L.topThick - 0.14 * S, -L.deskD * 0.5 + 0.15 * S]
        ];
        const cableMesh = makeMesh(`desk_rear_cable_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(cablePts, 0.011 * S, 10, 6), matPad);
        animGroup.add(cableMesh);
    }
    portGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, rearCrossY, L.deskD * 0.5 - 0.075 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'desk_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'desk_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.008 * S, 2, L.smooth)),
        matHull
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'desk_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matMetal
    );
    drawerPull.position.set(0, 0, 0.026 * S);

    const datapad = makeMesh(
        'desk_drawer_datapad',
        makeRoundedBox(0.16 * S, 0.014 * S, 0.22 * S, 0.005 * S, 1, 2.5),
        matMetal
    );
    datapad.position.set(-0.08 * S, -L.drawerH * 0.22, -L.drawerD * 0.46);
    datapad.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, datapad);

    const throttleBaseX = -L.deskW * 0.34;
    const throttleBaseZ = 0.12 * S;
    const throttleHousing = markNamedPart(makeMesh(
        'desk_throttle_housing',
        makeRecessedPanel(0.14 * S, 0.056 * S, 0.20 * S, 0.022 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' }),
        matFrame
    ));
    throttleHousing.position.set(throttleBaseX, L.deskH + 0.022 * S, throttleBaseZ);
    animGroup.add(throttleHousing);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [throttleBaseX, L.deskH + 0.032 * S, throttleBaseZ], {
        role: 'throttle_lever',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [-35, 35] },
        defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [openAmount * -0.45, 0, 0] });
    const leverStem = makeMesh('desk_throttle_stem', makeRoundedBox(0.022 * S, 0.095 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
    leverStem.position.set(0, 0.045 * S, 0);
    const leverGrip = makeMesh('desk_throttle_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.034 * S, 0.044 * S, 0.010 * S, 2, 2.3)), matPad);
    leverGrip.position.set(0, 0.094 * S, 0);
    const leverTipLed = makeMesh('desk_throttle_led', makeRoundedBox(0.052 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.5), matGlow, false);
    leverTipLed.position.set(0, 0.112 * S, 0.010 * S);
    leverOff.add(leverStem, leverGrip, leverTipLed);

    for (let i = 0; i < 4; i++) {
        const keyBtn = makeMesh(
            `desk_status_key_${i}`,
            makeRoundedBox(0.026 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.5),
            i === 0 ? matGlow : matMetal,
            i !== 0
        );
        keyBtn.position.set(throttleBaseX + (-0.048 + i * 0.032) * S, L.deskH + 0.008 * S, throttleBaseZ + 0.155 * S);
        animGroup.add(keyBtn);
    }

    const navX = L.deskW * 0.34;
    const navZ = 0.10 * S;
    const rNavBase = 0.058 * S;
    const navBaseGeo = makeLatheProfile([[0, 0], [rNavBase, 0], [rNavBase * 0.92, 0.028 * S], [rNavBase * 0.62, 0.036 * S], [0, 0.036 * S]], 12);
    const navBase = makeMesh('desk_trackball_base', navBaseGeo, matFrame);
    navBase.position.set(navX, L.deskH - 0.004 * S, navZ);
    const navSphere = makeMesh('desk_trackball_orb', new THREE.SphereGeometry(0.034 * S, 12, 10), matGlass);
    navSphere.position.set(navX, L.deskH + 0.034 * S, navZ);
    const navCore = makeMesh('desk_trackball_core', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
    navCore.position.set(navX, L.deskH + 0.034 * S, navZ);
    animGroup.add(navBase, navSphere, navCore);
    navBaseGeo.dispose();

    const rMug = 0.036 * S;
    const mugGeo = makeLatheProfile([[0, 0], [rMug, 0], [rMug * 1.06, 0.095 * S], [rMug * 0.90, 0.105 * S], [0, 0.105 * S]], 12);
    const mugMesh = makeMesh('desk_thermos_mug', mugGeo, matMetal);
    mugMesh.position.set(L.deskW * 0.38, L.deskH - 0.003 * S, 0.24 * S);
    mugMesh.rotation.z = 0.04;
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const armBase = makeMesh('desk_monitor_arm_base', makeRoundedBox(0.14 * S, 0.034 * S, 0.12 * S, 0.010 * S, 2, L.smooth), matMetal);
    armBase.position.set(0, L.riserTopY + 0.008 * S, L.riserZ - 0.02 * S);
    animGroup.add(armBase);

    makeStrutBetween(
        'desk_monitor_spine',
        [0, L.riserTopY + 0.015 * S, L.riserZ - 0.02 * S],
        [0, L.monY, L.monZ - 0.03 * S],
        [0.034 * S, 0.028 * S],
        matMetal,
        { parent: animGroup, embed: 0.018 * S }
    );

    const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.monY, L.monZ], {
        role: 'display_tilt',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [-25, 18] },
        defaultOpenRatio: openAmount
    }));
    const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.08 - openAmount * 0.22, 0, 0] });

    const monShell = markNamedPart(makeMesh(
        'desk_main_monitor_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, L.monD, 0.014 * S, 2, L.smooth)),
        matHull
    ));
    const monBezel = makeMesh(
        'desk_main_monitor_bezel',
        makeRecessedPanel(L.monW - 0.024 * S, L.monH - 0.024 * S, 0.020 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }),
        matFrame
    );
    monBezel.position.set(0, 0, L.monD * 0.5 - 0.004 * S);

    const monScreenBack = makeMesh(
        'desk_main_screen_backing',
        makeRoundedBox(L.monW - 0.068 * S, L.monH - 0.068 * S, 0.008 * S, 0.002 * S, 1, 2.6),
        matFrame
    );
    monScreenBack.position.set(0, 0, L.monD * 0.5 - 0.003 * S);

    const monGlass = makeMesh(
        'desk_main_screen_glass',
        makeRoundedBox(L.monW - 0.062 * S, L.monH - 0.062 * S, 0.006 * S, 0.002 * S, 1, 2.6),
        matGlass,
        false
    );
    monGlass.position.set(0, 0, L.monD * 0.5 + 0.006 * S);

    const monRearHeatsink = makeMesh(
        'desk_main_monitor_heatsink',
        makeRecessedPanel(L.monW * 0.54, L.monH * 0.54, 0.024 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
        matFrame
    );
    monRearHeatsink.position.set(0, 0, -L.monD * 0.5 - 0.006 * S);

    monitorOff.add(monShell, monBezel, monScreenBack, monGlass, monRearHeatsink);
    mountSurfaceDecal('decal_main_telemetry', monScreenBack, matMainScreen, [L.monW - 0.072 * S, L.monH - 0.072 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, parent: monitorOff
    });

    if (hasHoloWingDisplays) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wx = sgn * (L.monW * 0.5 + L.wingW * 0.5 + 0.045 * S);
            const wz = 0.075 * S;

            makeStrutBetween(
                `desk_wing_arm_${tag}`,
                [sgn * (L.monW * 0.44), 0, -0.015 * S],
                [wx - sgn * 0.02 * S, 0, wz - 0.018 * S],
                0.014 * S,
                matMetal,
                { parent: monitorOff, embed: 0.015 * S }
            );

            const wingGroup = new THREE.Group();
            wingGroup.name = `desk_wing_group_${tag}`;
            wingGroup.position.set(wx, 0.01 * S, wz);
            wingGroup.rotation.y = -sgn * 0.38;
            monitorOff.add(wingGroup);

            const wingShell = markNamedPart(makeMesh(
                `desk_wing_shell_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.012 * S, 2, L.smooth)),
                matHull
            ));
            const wingBack = makeMesh(
                `desk_wing_backing_${tag}`,
                makeRoundedBox(L.wingW - 0.044 * S, L.wingH - 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.6),
                matFrame
            );
            wingBack.position.set(0, 0, L.wingD * 0.5 - 0.001 * S);

            const wingGlass = makeMesh(
                `desk_wing_glass_${tag}`,
                makeRoundedBox(L.wingW - 0.040 * S, L.wingH - 0.040 * S, 0.005 * S, 0.002 * S, 1, 2.6),
                matGlass,
                false
            );
            wingGlass.position.set(0, 0, L.wingD * 0.5 + 0.008 * S);

            wingGroup.add(wingShell, wingBack, wingGlass);
            mountSurfaceDecal(
                `decal_wing_${tag}`,
                wingBack,
                sgn > 0 ? matWingScreenL : matWingScreenR,
                [L.wingW - 0.048 * S, L.wingH - 0.048 * S],
                { face: '+z', surfaceOffset: 0.0035 * S, parent: wingGroup }
            );
        }

        const lightBarY = L.monH * 0.5 + 0.095 * S;
        const lightBar = markNamedPart(makeMesh(
            'desk_overhead_sensor_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.72, 0.028 * S, 0.048 * S, 0.008 * S, 2, L.smooth)),
            matFrame
        ));
        lightBar.position.set(0, lightBarY, 0.020 * S);

        const lightBarLed = makeMesh(
            'desk_overhead_task_led',
            makeRoundedBox(L.monW * 0.58, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.6),
            matGlow,
            false
        );
        lightBarLed.position.set(0, lightBarY - 0.014 * S, 0.022 * S);
        monitorOff.add(lightBar, lightBarLed);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `desk_sensor_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.monW * 0.24, L.monH * 0.5 - 0.01 * S, -0.006 * S],
                [sgn * L.monW * 0.24, lightBarY, 0.016 * S],
                0.010 * S,
                matMetal,
                { parent: monitorOff, embed: 0.012 * S }
            );
        }
    }

    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.riserTopY, L.riserZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [L.deskW * 0.38, L.deskH, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_desk_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });
    addAutoCollider(monitorOff, { name: 'col_desk_monitor', type: 'box', parentNode: monitorOff, layer: 'prop' });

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