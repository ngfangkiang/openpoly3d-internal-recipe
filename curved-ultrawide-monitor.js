// Asset: curved_ultrawide_monitor | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'curved_ultrawide_monitor',
    name: 'Ultrawide Curved Monitor',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_display', 'height_adjust', 'screen_tilt', 'ambient_lighting'],
    sceneTags: ['monitor', 'curved_monitor', 'ultrawide', 'office', 'workstation', 'display', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyber', options: ['obsidian_cyber', 'arctic_studio', 'titanium_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenWidth: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.08, step: 0.06 },
        curvature: { type: 'number', group: 'proportion', default: 1.20, min: 0.60, max: 1.80, step: 0.20 },
        hasLightbar: { type: 'boolean', group: 'structure', default: true },
        heightAdjust: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Ultrawide Hero',
            values: { colorway: 'obsidian_cyber', accentColor: '', screenWidth: 0.88, curvature: 1.20, hasLightbar: true, heightAdjust: 0.35, nightMode: false }
        },
        compact_min: {
            label: 'Compact 34-Inch Studio',
            values: { colorway: 'arctic_studio', accentColor: '', screenWidth: 0.72, curvature: 0.80, hasLightbar: false, heightAdjust: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Super-Ultrawide Command',
            values: { colorway: 'titanium_pro', accentColor: '#FF9E2C', screenWidth: 1.08, curvature: 1.60, hasLightbar: true, heightAdjust: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Late-Night Creator Mode',
            values: { colorway: 'obsidian_cyber', accentColor: '#00E5FF', screenWidth: 0.92, curvature: 1.40, hasLightbar: true, heightAdjust: 0.50, nightMode: true }
        },
        alt_silhouette: {
            label: 'Clean Arctic Wrap',
            values: { colorway: 'arctic_studio', accentColor: '#FF3B6B', screenWidth: 0.96, curvature: 1.60, hasLightbar: false, heightAdjust: 0.65, nightMode: false }
        }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'mechanical_macro_keyboard', 'studio_desk_organizer', 'articulated_boom_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeSubdividedSheet, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyber', 'arctic_studio', 'titanium_pro'], 'obsidian_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenWidth = clamp(options.screenWidth, 0.72, 1.08, 0.88);
    const curvature = clamp(options.curvature, 0.60, 1.80, 1.20);
    const hasLightbar = options.hasLightbar !== undefined ? Boolean(options.hasLightbar) : true;
    const heightAdjust = clamp(options.heightAdjust, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, screenWidth, curvature, hasLightbar, heightAdjust, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyber: { chassis: '#2D323B', metal: '#6E7887', trim: '#1E2229', accent: '#D4A24C', glow: '#00E5FF', uiBg: '#0E1726' },
        arctic_studio: { chassis: '#E8EDF2', metal: '#B8C4D0', trim: '#3A414A', accent: '#2F6FD6', glow: '#40D8FF', uiBg: '#122033' },
        titanium_pro: { chassis: '#464E59', metal: '#9AA6B4', trim: '#262B33', accent: '#D4A24C', glow: '#FF9E2C', uiBg: '#171C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        panelW: screenWidth,
        panelH: clamp(screenWidth * 0.42, 0.32, 0.42, 0.37),
        panelD: 0.024,
        bezelTop: 0.013,
        bezelSide: 0.013,
        chinH: 0.026,
        screenW: screenWidth - 0.028,
        screenH: clamp(screenWidth * 0.42, 0.32, 0.42, 0.37) - 0.040,
        wrapCurv: curvature,
        baseH: 0.024,
        colH: 0.44,
        colZ: -0.095,
        liftBaseY: 0.255,
        liftStroke: 0.115,
        neckReachZ: 0.088,
        vesaW: 0.22,
        vesaH: 0.175,
        vesaD: 0.044,
        rHalo: 0.072,
        rLens: 0.012,
        rKnob: 0.008,
        rLightbar: 0.011,
        smooth: roleProfile.smoothness || 2.55
    });

    const evalArcZ = (x) => 0.5 * L.wrapCurv * x * x;
    const evalArcRotY = (x) => -Math.atan(L.wrapCurv * x);

    const matChassis = makeMat('mat_monitor_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_monitor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_monitor_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLens = makeMat('mat_monitor_lens', 'glass_clear', {
        color: '#101824', roughness: 0.08, metalness: 0.22
    });
    const matGlow = makeMat('mat_monitor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_monitor_screen', (ctx, w, h) => {
        const bgGrad = ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, '#0B1320');
        bgGrad.addColorStop(0.5, pal.uiBg);
        bgGrad.addColorStop(1, '#0D192B');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.fillRect(0, 0, w, 24);
        ctx.fillStyle = glowHex;
        ctx.fillRect(14, 8, 8, 8);
        ctx.fillStyle = '#D8E6F2';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('STUDIO OS  //  ULTRAWIDE 3440x1440', 30, 16, w * 0.55);
        ctx.textAlign = 'right';
        ctx.fillText('144Hz HDR', w - 14, 16, w * 0.22);
        ctx.textAlign = 'left';

        const drawCard = (x, y, cw, ch, title) => {
            ctx.fillStyle = 'rgba(18, 28, 44, 0.88)';
            ctx.fillRect(x, y, cw, ch);
            ctx.strokeStyle = 'rgba(180, 210, 240, 0.22)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x, y, cw, ch);
            ctx.fillStyle = '#9BB4CC';
            ctx.font = 'bold 10px sans-serif';
            ctx.fillText(title, x + 10, y + 16, cw - 20);
        };

        drawCard(14, 34, 140, 186, 'TIMELINE LAYERS');
        const barColors = [glowHex, '#FF9E2C', '#56A846', '#2F6FD6', '#FF3B6B'];
        for (let i = 0; i < 6; i++) {
            const by = 60 + i * 24;
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            ctx.fillRect(24, by, 120, 12);
            ctx.fillStyle = barColors[i % barColors.length];
            ctx.fillRect(24 + (i % 3) * 14, by, 52 + (i * 11) % 44, 12);
        }

        drawCard(164, 34, 184, 186, '3D VIEWPORT // PBR');
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx <= 6; gx++) {
            const px = 176 + gx * 26;
            ctx.beginPath(); ctx.moveTo(px, 64); ctx.lineTo(px, 206); ctx.stroke();
        }
        for (let gy = 0; gy <= 5; gy++) {
            const py = 64 + gy * 28;
            ctx.beginPath(); ctx.moveTo(176, py); ctx.lineTo(332, py); ctx.stroke();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(254, 134, 38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(254, 134, 38, 16, 0.35, 0, Math.PI * 2);
        ctx.stroke();

        drawCard(358, 34, 140, 186, 'TELEMETRY');
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
            const px = 368 + i * 8;
            const py = 115 - Math.sin(i * 0.7) * 24 - (i % 3) * 6;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#D8E6F2';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('GPU 62C   98 FPS', 368, 168, 120);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(368, 180, 96, 8);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(464, 180, 24, 8);

        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(0, h - 24, w, 24);
        for (let i = 0; i < 7; i++) {
            ctx.fillStyle = i === 3 ? glowHex : 'rgba(216, 230, 242, 0.45)';
            ctx.fillRect(198 + i * 18, h - 18, 12, 12);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.32,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
    });

    const matRearBadge = makeCanvasDecal('mat_monitor_io_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E7887';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#D8E6F2';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('HDMI 2.1   DP 1.4   USB-C 90W', 16, 46, w - 32);
        ctx.fillStyle = glowHex;
        ctx.fillRect(16, 66, w - 32, 4);
        ctx.fillStyle = '#9AA6B4';
        ctx.font = '14px sans-serif';
        ctx.fillText('SERIES PRO // VESA 100x100', 16, 98, w - 32);
    }, { width: 256, height: 128, transparent: false, roughness: 0.46, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monitor_chassis) matByName.mat_monitor_chassis.color.set(p.chassis);
        if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
        if (matByName.mat_monitor_trim) matByName.mat_monitor_trim.color.set(p.trim);
        if (matByName.mat_monitor_accent) matByName.mat_monitor_accent.color.set(p.accent);
        if (matByName.mat_monitor_glow) {
            matByName.mat_monitor_glow.color.set(g);
            setDayEmissive(matByName.mat_monitor_glow, g, 0.28);
            setNightEmissive(matByName.mat_monitor_glow, g, 1.55);
        }
        if (matByName.mat_monitor_screen) {
            setDayEmissive(matByName.mat_monitor_screen, '#FFFFFF', 0.32);
            setNightEmissive(matByName.mat_monitor_screen, '#FFFFFF', 0.92);
        }
    });

    // ---- 1. Sculpted Die-Cast Stand Base & Lift Column ----
    const baseGroup = animGroup;
    const baseHub = markNamedPart(makeMesh(
        'stand_base_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.baseH, 0.18, 0.009, 2, L.smooth)),
        matMetal
    ));
    baseHub.position.set(0, L.baseH * 0.5 + 0.004, L.colZ + 0.025);
    baseGroup.add(baseHub);

    const baseTray = makeMesh(
        'stand_base_tray',
        makeRecessedPanel(0.14, 0.012, 0.075, 0.012, 0.006, 0.003, { upAxis: '+y' }),
        matTrim
    );
    baseTray.position.set(0, L.baseH + 0.002, L.colZ + 0.062);
    baseGroup.add(baseTray);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.018, 0.28, 0.007, 2, L.smooth));
    const padGeo = makeRoundedBox(0.048, 0.006, 0.055, 0.002, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matMetal));
        wing.position.set(sgn * 0.135, 0.013, L.colZ + 0.135);
        wing.rotation.y = sgn * 0.62;
        const pad = makeMesh(`stand_pad_${tag}`, padGeo, matTrim);
        pad.position.set(sgn * 0.205, 0.003, L.colZ + 0.225);
        pad.rotation.y = sgn * 0.62;
        baseGroup.add(wing, pad);
    }
    const rearPad = makeMesh('stand_pad_rear', makeRoundedBox(0.16, 0.006, 0.052, 0.002, 1, 2.5), matTrim);
    rearPad.position.set(0, 0.003, L.colZ - 0.035);
    baseGroup.add(rearPad);
    footGeo.dispose(); padGeo.dispose();

    const colOuter = markNamedPart(makeMesh(
        'stand_column_outer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.086, L.colH, 0.064, 0.015, 2, L.smooth)),
        matMetal
    ));
    colOuter.position.set(0, L.baseH * 0.5 + L.colH * 0.5, L.colZ);
    const colCap = makeMesh(
        'stand_column_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.016, 0.070, 0.006, 2, L.smooth)),
        matAccent
    );
    colCap.position.set(0, L.baseH * 0.5 + L.colH + 0.004, L.colZ);
    const cableBay = makeMesh(
        'stand_cable_grommet',
        makeRecessedPanel(0.048, 0.088, 0.072, 0.010, 0.012, 0.004),
        matTrim
    );
    cableBay.rotation.y = Math.PI;
    cableBay.position.set(0, 0.145, L.colZ);
    const cableClip = makeMesh(
        'stand_cable_clip',
        makeRoundedBox(0.056, 0.018, 0.022, 0.005, 1, 2.5),
        matAccent
    );
    cableClip.position.set(0, 0.095, L.colZ - 0.036);
    baseGroup.add(colOuter, colCap, cableBay, cableClip);

    // ---- 2. Prismatic Lift Carriage & Ergonomic Tilt Hinge ----
    const liftPivot = markNamedPart(mountPivotAtLocal('stand_lift_pivot', animGroup, [0, L.liftBaseY, L.colZ], {
        role: 'height_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: heightAdjust
    }));
    const liftOff = makeOffsetGroup(liftPivot, 'stand_lift_offset', { pos: [0, heightAdjust * L.liftStroke, 0] });

    const carriage = markNamedPart(makeMesh(
        'stand_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.098, 0.112, 0.076, 0.014, 2, L.smooth)),
        matChassis
    ));
    const neckArm = makeMesh(
        'stand_neck_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.062, L.neckReachZ, 0.012, 2, L.smooth)),
        matMetal
    );
    neckArm.position.set(0, 0, L.neckReachZ * 0.5 + 0.012);
    const knucklePin = makeMesh(
        'stand_knuckle_pin',
        makeLatheProfile([[0, -0.044], [0.016, -0.044], [0.016, 0.044], [0, 0.044]], 10),
        matAccent
    );
    knucklePin.rotation.z = Math.PI * 0.5;
    knucklePin.position.set(0, 0, L.neckReachZ + 0.008);
    liftOff.add(carriage, neckArm, knucklePin);

    const tiltPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', liftOff, [0, 0, L.neckReachZ + 0.008], {
        role: 'screen_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 8] }, defaultOpenRatio: 0.25
    }));
    const tiltOff = makeOffsetGroup(tiltPivot, 'screen_tilt_offset', { rot: [-0.05 - heightAdjust * 0.04, 0, 0] });

    // ---- 3. Curved Ultrawide Display Assembly (Concentric Sheets) ----
    const panelZ = 0.048;
    const backShell = markNamedPart(makeMesh(
        'monitor_back_shell',
        makeSubdividedSheet(L.panelW, L.panelH, L.panelD, { segX: 24, segY: 6, wrapCurvX: -L.wrapCurv, centered: true }),
        matChassis
    ));
    backShell.position.set(0, 0, panelZ - L.panelD * 0.5);
    tiltOff.add(backShell);

    const screenY = (L.chinH - L.bezelTop) * 0.5;
    const oledScreen = markNamedPart(makeMesh(
        'monitor_oled_screen',
        makeSubdividedSheet(L.screenW, L.screenH, 0.004, { segX: 24, segY: 4, wrapCurvX: -L.wrapCurv, centered: true }),
        matScreen,
        false
    ));
    oledScreen.position.set(0, screenY, panelZ + 0.006);
    tiltOff.add(oledScreen);

    const topBezel = makeMesh(
        'monitor_bezel_top',
        makeSubdividedSheet(L.panelW, L.bezelTop, 0.014, { segX: 24, segY: 2, wrapCurvX: -L.wrapCurv, centered: true }),
        matTrim
    );
    topBezel.position.set(0, L.panelH * 0.5 - L.bezelTop * 0.5, panelZ + 0.007);

    const chinBar = markNamedPart(makeMesh(
        'monitor_chin_bar',
        makeSubdividedSheet(L.panelW, L.chinH, 0.018, { segX: 24, segY: 2, wrapCurvX: -L.wrapCurv, centered: true }),
        matMetal
    ));
    chinBar.position.set(0, -L.panelH * 0.5 + L.chinH * 0.5, panelZ + 0.009);
    tiltOff.add(topBezel, chinBar);

    const sideBezelGeo = makeRoundedBox(L.bezelSide, L.panelH - L.bezelTop - L.chinH + 0.006, 0.016, 0.003, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.panelW * 0.5 - L.bezelSide * 0.5);
        const sideBezel = makeMesh(`monitor_bezel_${tag}`, sideBezelGeo, matTrim);
        sideBezel.position.set(sx, screenY, panelZ + evalArcZ(sx) + 0.006);
        sideBezel.rotation.y = evalArcRotY(sx);
        tiltOff.add(sideBezel);
    }
    sideBezelGeo.dispose();

    const osdStick = makeMesh(
        'monitor_osd_joystick',
        makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.85, 0.012], [0, 0.014]], 8),
        matAccent
    );
    osdStick.rotation.x = Math.PI;
    osdStick.position.set(0, -L.panelH * 0.5 + 0.002, panelZ + 0.004);

    const ledX = -L.panelW * 0.36;
    const powerLed = makeMesh('monitor_power_led', makeRoundedBox(0.018, 0.005, 0.005, 0.002, 1, 2.5), matGlow, false);
    powerLed.position.set(ledX, -L.panelH * 0.5 + L.chinH * 0.5, panelZ + evalArcZ(ledX) + 0.019);
    powerLed.rotation.y = evalArcRotY(ledX);
    tiltOff.add(osdStick, powerLed);

    // ---- 4. Sculpted Back-3/4 VESA Hub, Ambient Core Halo, Vents & I/O Bay ----
    const vesaHub = markNamedPart(makeMesh(
        'monitor_vesa_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(L.vesaW, L.vesaH, L.vesaD, 0.016, 2, L.smooth)),
        matChassis
    ));
    vesaHub.position.set(0, 0, panelZ - L.panelD - L.vesaD * 0.36);
    tiltOff.add(vesaHub);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tiltOff, [0, 0, panelZ - L.panelD - L.vesaD * 0.86], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['z'],
        idleMotion: { spinRpm: 6, spinAxis: 'z' }
    }));
    const haloCollar = makeMesh(
        'monitor_halo_collar',
        new THREE.TorusGeometry(L.rHalo, 0.011, 10, 24),
        matMetal
    );
    const haloGlow = makeMesh(
        'monitor_halo_glow',
        new THREE.TorusGeometry(L.rHalo, 0.006, 8, 24),
        matGlow,
        false
    );
    haloGlow.position.set(0, 0, -0.008);
    corePivot.add(haloCollar, haloGlow);

    const ventGeo = makeRecessedPanel(0.14, 0.068, 0.018, 0.012, 0.009, 0.004);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vx = sgn * (L.panelW * 0.28);
        const vent = makeMesh(`monitor_vent_${tag}`, ventGeo, matTrim);
        vent.position.set(vx, 0.062, panelZ - L.panelD + evalArcZ(vx) - 0.004);
        vent.rotation.y = Math.PI + evalArcRotY(vx);
        tiltOff.add(vent);
    }
    ventGeo.dispose();

    const ioBay = makeMesh(
        'monitor_io_bay',
        makeRecessedPanel(0.17, 0.056, 0.016, 0.010, 0.008, 0.003),
        matTrim
    );
    ioBay.rotation.y = Math.PI;
    ioBay.position.set(0, -L.vesaH * 0.5 - 0.036, panelZ - L.panelD - 0.006);
    tiltOff.add(ioBay);
    mountSurfaceDecal('monitor_io_decal', ioBay, matRearBadge, [0.135, 0.038], {
        face: '+z', surfaceOffset: 0.0045
    });

    const portGeo = makeRoundedBox(0.018, 0.009, 0.014, 0.002, 1, 2.5);
    for (const [idx, px] of [-0.048, 0, 0.048].entries()) {
        const port = makeMesh(`monitor_port_${idx + 1}`, portGeo, matAccent);
        port.position.set(px, -L.vesaH * 0.5 - 0.072, panelZ - L.panelD - 0.008);
        tiltOff.add(port);
    }
    portGeo.dispose();

    // ---- 5. Optional Top LED Task Lightbar & 4K Webcam Pod ----
    if (hasLightbar) {
        const topY = L.panelH * 0.5;
        const clampBody = markNamedPart(makeMesh(
            'lightbar_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.036, 0.062, 0.008, 2, L.smooth)),
            matChassis
        ));
        clampBody.position.set(0, topY + 0.008, panelZ - 0.008);
        tiltOff.add(clampBody);

        const barHalfW = Math.min(0.24, L.panelW * 0.30);
        const barPts = [];
        for (let i = 0; i <= 8; i++) {
            const bx = -barHalfW + (i / 8) * (barHalfW * 2);
            barPts.push([bx, topY + 0.026, panelZ + evalArcZ(bx) + 0.026]);
        }
        const barTube = markNamedPart(makeMesh(
            'lightbar_tube',
            makeTaperedTube(barPts, L.rLightbar, 16, 10, { capEnds: true }),
            matMetal
        ));
        const barEmitPts = barPts.map(([bx, by, bz]) => [bx, by - L.rLightbar * 0.72, bz + 0.003]);
        const barEmitter = makeMesh(
            'lightbar_emitter',
            makeTaperedTube(barEmitPts, L.rLightbar * 0.42, 16, 6, { capEnds: true }),
            matGlow,
            false
        );
        tiltOff.add(barTube, barEmitter);

        const camHousing = markNamedPart(makeMesh(
            'webcam_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.024, 0.028, 0.007, 2, L.smooth)),
            matTrim
        ));
        camHousing.position.set(0, topY + 0.032, panelZ + 0.018);
        const camLens = makeMesh(
            'webcam_lens',
            makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens * 0.92, 0.009], [0, 0.009]], 12),
            matLens
        );
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(0, topY + 0.032, panelZ + 0.028);
        const camLed = makeMesh('webcam_led', makeRoundedBox(0.006, 0.006, 0.004, 0.002, 1, 2.5), matGlow, false);
        camLed.position.set(0.020, topY + 0.032, panelZ + 0.032);
        tiltOff.add(camHousing, camLens, camLed);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('top_stack', tiltOff, [0, L.panelH * 0.5 + (hasLightbar ? 0.044 : 0.006), panelZ + 0.008], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('tabletop_center', animGroup, [0, L.baseH + 0.006, L.colZ + 0.062], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0.165, 0.022, L.colZ + 0.165], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([baseHub, colOuter], { name: 'col_monitor_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tiltOff, { name: 'col_monitor_panel', type: 'box', parentNode: tiltOff, layer: 'prop' });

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