// Asset: portable_drone_controller | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Portable dual-gimbal FPV drone controller with folding MIMO antennas, optional sun hood, and charging dock.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'portable_drone_controller',
    name: 'Portable Drone Controller',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_controller', 'telemetry_screen'],
    sceneTags: ['drone', 'controller', 'fpv', 'telemetry', 'ecommerce', 'gadget', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_graphite', options: ['stealth_graphite', 'alpine_white', 'rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasSunHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Pro Docked', values: { colorway: 'stealth_graphite', accentColor: '', bodyDepth: 0.18, hasChargingDock: true, hasSunHood: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Field Unit', values: { colorway: 'alpine_white', accentColor: '', bodyDepth: 0.14, hasChargingDock: false, hasSunHood: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Rescue Heavy Rig', values: { colorway: 'rescue_orange', accentColor: '', bodyDepth: 0.24, hasChargingDock: true, hasSunHood: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Telemetry Mode', values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', bodyDepth: 0.20, hasChargingDock: true, hasSunHood: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Sun-Hood Solo', values: { colorway: 'alpine_white', accentColor: '#FF9E2C', bodyDepth: 0.18, hasChargingDock: false, hasSunHood: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['foldable_camera_drone', 'smart_charging_hub', 'fpv_telemetry_goggles', 'hard_shell_drone_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_graphite', 'alpine_white', 'rescue_orange'], 'stealth_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.14, 0.24, 0.18);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasSunHood = options.hasSunHood !== undefined ? Boolean(options.hasSunHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasChargingDock, hasSunHood, nightMode, scale: S });

    const PALETTES = {
        stealth_graphite: { body: '#3B424D', trim: '#252A33', grip: '#1D2128', metal: '#B8C4D0', accent: '#E65C3B', glow: '#00E5FF' },
        alpine_white: { body: '#E5EBF2', trim: '#3D4654', grip: '#2B313B', metal: '#C4CDD8', accent: '#2F6FD6', glow: '#00E5FF' },
        rescue_orange: { body: '#D96428', trim: '#2A2E35', grip: '#1E2126', metal: '#B4BEC8', accent: '#F2C14E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyW: 1.04 * S,
        bodyH: 0.56 * S,
        bodyD: bodyDepth * S,
        gripW: 0.22 * S,
        gripH: 0.52 * S,
        gripD: (bodyDepth + 0.08) * S,
        gripX: 0.44 * S,
        gripY: -0.08 * S,
        screenW: 0.44 * S,
        screenH: 0.27 * S,
        screenY: 0.045 * S,
        gimbalX: 0.34 * S,
        gimbalY: 0.03 * S,
        rWell: 0.095 * S,
        rStick: 0.016 * S,
        stickLen: 0.085 * S,
        antX: 0.24 * S,
        antLen: 0.34 * S,
        antW: 0.068 * S,
        antD: 0.026 * S,
        dockW: 0.88 * S,
        dockH: 0.16 * S,
        dockD: 0.44 * S,
        hasChargingDock,
        hasSunHood
    });

    const smooth = roleProfile.smoothness || 2.55;

    const matBody = makeMat('mat_ctrl_body', 'primary_surface', {
        color: pal.body, roughness: 0.40, metalness: 0.08, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ctrl_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matGrip = makeMat('mat_ctrl_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_ctrl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_ctrl_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.36, metalness: 0.10
    });
    const matGlass = makeMat('mat_ctrl_glass', 'glass_clear', {
        color: '#A9DCF5', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ctrl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_ctrl_fpv_screen', (ctx2d, w, h) => {
        const bgGrad = ctx2d.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, '#0C1A2A');
        bgGrad.addColorStop(0.54, '#18344E');
        bgGrad.addColorStop(0.55, '#1D2922');
        bgGrad.addColorStop(1, '#0F1512');
        ctx2d.fillStyle = bgGrad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.72)';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.54);
        ctx2d.lineTo(w * 0.42, h * 0.54);
        ctx2d.moveTo(w * 0.58, h * 0.54);
        ctx2d.lineTo(w * 0.82, h * 0.54);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.54, 24, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = 'rgba(10, 16, 24, 0.78)';
        ctx2d.fillRect(14, 14, w - 28, 42);
        ctx2d.fillStyle = '#E8F6FF';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('FPV 5.8G  GPS 18', 26, 42, w * 0.48);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.fillText('BAT 94%', w * 0.72, 42, w * 0.24);

        ctx2d.fillStyle = 'rgba(10, 16, 24, 0.78)';
        ctx2d.fillRect(14, h - 54, w - 28, 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('ALT 124m   SPD 14.2m/s   H 420m', 26, h - 27, w - 52);

        for (let i = 0; i < 5; i++) {
            const yTick = h * 0.28 + i * 28;
            ctx2d.fillStyle = 'rgba(232, 246, 255, 0.55)';
            ctx2d.fillRect(22, yTick, 18, 4);
            ctx2d.fillRect(w - 40, yTick, 18, 4);
        }
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.04,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_ctrl_dock_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('AIRLINK PRO-X1', 34, 72, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('DUAL-BAND FPV CONTROLLER', 34, 122, w - 68);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ctrl_body) matByName.mat_ctrl_body.color.set(p.body);
        if (matByName.mat_ctrl_trim) matByName.mat_ctrl_trim.color.set(p.trim);
        if (matByName.mat_ctrl_grip) matByName.mat_ctrl_grip.color.set(p.grip);
        if (matByName.mat_ctrl_metal) matByName.mat_ctrl_metal.color.set(p.metal);
        if (matByName.mat_ctrl_accent) matByName.mat_ctrl_accent.color.set(p.accent);
        if (matByName.mat_ctrl_glow) {
            matByName.mat_ctrl_glow.color.set(g);
            setDayEmissive(matByName.mat_ctrl_glow, g, 0.35);
            setNightEmissive(matByName.mat_ctrl_glow, g, 1.45);
        }
        if (matByName.mat_ctrl_fpv_screen) {
            setDayEmissive(matByName.mat_ctrl_fpv_screen, '#38BDF8', 0.42);
            setNightEmissive(matByName.mat_ctrl_fpv_screen, g, 1.15);
        }
        if (matByName.mat_ctrl_dock_plaque) {
            setDayEmissive(matByName.mat_ctrl_dock_plaque, g, 0.24);
            setNightEmissive(matByName.mat_ctrl_dock_plaque, g, 1.05);
        }
    });

    const controllerHost = makeGroup('controller_assembly');
    const ctrlBaseY = L.hasChargingDock ? (L.dockH + L.bodyH * 0.43) : (L.bodyH * 0.56);
    controllerHost.position.set(0, ctrlBaseY, 0);
    controllerHost.rotation.x = L.hasChargingDock ? -0.18 : -0.06;
    animGroup.add(controllerHost);

    // 1. Primary Chassis & Sculpted Ergonomic Palm Grips
    const chassis = markNamedPart(makeMesh(
        'controller_chassis',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.058 * S, 3, smooth),
        matBody
    ));
    controllerHost.add(chassis);

    const upperDeck = makeMesh(
        'controller_upper_deck',
        makeRoundedBox(L.bodyW * 0.84, 0.055 * S, L.bodyD * 0.82, 0.018 * S, 2, smooth),
        matTrim
    );
    upperDeck.position.set(0, L.bodyH * 0.5 + 0.012 * S, -0.005 * S);
    controllerHost.add(upperDeck);

    const gripGeo = makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.068 * S, 3, smooth, 0.90);
    const gripPadGeo = makeRoundedBox(L.gripW * 0.84, L.gripH * 0.72, L.gripD * 0.62, 0.042 * S, 2, smooth);
    const rearPaddleGeo = makeRoundedBox(0.085 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, smooth);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const grip = markNamedPart(makeMesh(`controller_grip_${tag}`, gripGeo, matBody));
        grip.position.set(sx * L.gripX, L.gripY, -0.025 * S);
        grip.rotation.z = sx * 0.14;
        controllerHost.add(grip);

        const gripPad = makeMesh(`controller_grip_pad_${tag}`, gripPadGeo, matGrip);
        gripPad.position.set(sx * (L.gripX + 0.022 * S), L.gripY - 0.015 * S, -0.042 * S);
        gripPad.rotation.z = sx * 0.14;
        controllerHost.add(gripPad);

        const accentStripe = makeMesh(
            `controller_grip_stripe_${tag}`,
            makeRoundedBox(0.022 * S, L.gripH * 0.56, 0.032 * S, 0.007 * S, 2, smooth),
            matAccent
        );
        accentStripe.position.set(sx * (L.gripX + L.gripW * 0.44), L.gripY + 0.02 * S, 0.01 * S);
        accentStripe.rotation.z = sx * 0.14;
        controllerHost.add(accentStripe);

        const rearPaddle = makeMesh(`controller_rear_paddle_${tag}`, rearPaddleGeo, matMetal);
        rearPaddle.position.set(sx * (L.gripX - 0.10 * S), -0.05 * S, -L.bodyD * 0.5 - 0.018 * S);
        rearPaddle.rotation.set(0.08, sx * -0.22, sx * 0.10);
        controllerHost.add(rearPaddle);
    }
    gripGeo.dispose();
    gripPadGeo.dispose();
    rearPaddleGeo.dispose();

    // 2. Central Recessed FPV Telemetry Screen Bay & Optical Glass
    const screenBayD = 0.040 * S;
    const screenBay = markNamedPart(makeMesh(
        'controller_screen_bay',
        makeRecessedPanel(L.screenW + 0.052 * S, L.screenH + 0.052 * S, screenBayD, 0.026 * S, 0.022 * S, 0.008 * S),
        matTrim
    ));
    screenBay.position.set(0, L.screenY, L.bodyD * 0.5 + 0.004 * S);
    controllerHost.add(screenBay);

    const screenBack = makeMesh(
        'controller_screen_backing',
        makeRoundedBox(L.screenW, L.screenH, 0.014 * S, 0.004 * S, 2, smooth),
        matGrip
    );
    screenBack.position.set(0, L.screenY, L.bodyD * 0.5 + 0.006 * S);
    controllerHost.add(screenBack);

    mountSurfaceDecal('controller_fpv_decal', screenBack, matScreen, [L.screenW * 0.96, L.screenH * 0.94], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: controllerHost
    });

    const screenGlass = makeMesh(
        'controller_screen_glass',
        makeRoundedBox(L.screenW * 0.99, L.screenH * 0.98, 0.006 * S, 0.003 * S, 2, smooth),
        matGlass,
        false
    );
    screenGlass.position.set(0, L.screenY, L.bodyD * 0.5 + 0.021 * S);
    controllerHost.add(screenGlass);

    // 3. Optional Foldable Glare-Blocking Sun Hood
    if (L.hasSunHood) {
        const hoodDepth = 0.135 * S;
        const hoodZ = L.bodyD * 0.5 + 0.014 * S + hoodDepth * 0.5;
        const hoodTop = markNamedPart(makeMesh(
            'controller_sunhood_top',
            makeRoundedBox(L.screenW + 0.068 * S, 0.022 * S, hoodDepth, 0.007 * S, 2, smooth),
            matTrim
        ));
        hoodTop.position.set(0, L.screenY + L.screenH * 0.5 + 0.030 * S, hoodZ);
        controllerHost.add(hoodTop);

        const cheekPts = [
            [0, -L.screenH * 0.42],
            [0, L.screenH * 0.50],
            [hoodDepth, L.screenH * 0.50],
            [hoodDepth * 0.48, -L.screenH * 0.34]
        ];
        const cheekGeo = makeBeveledExtrude(cheekPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`controller_sunhood_side_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
            cheek.position.set(sx * (L.screenW * 0.5 + 0.032 * S), L.screenY, L.bodyD * 0.5 + 0.014 * S);
            controllerHost.add(cheek);
        }
        cheekGeo.dispose();
    }

    // 4. Dual Hall-Effect Articulated Gimbal Thumbsticks
    const gimbalBaseGeo = makeLatheProfile([
        [0, 0], [L.rWell, 0], [L.rWell, 0.016 * S], [L.rWell * 0.86, 0.024 * S], [0, 0.024 * S]
    ], 20);
    const gimbalBezelGeo = new THREE.TorusGeometry(L.rWell * 0.90, 0.011 * S, 8, 22);
    const gimbalLedGeo = new THREE.TorusGeometry(L.rWell * 0.72, 0.0045 * S, 6, 20);
    const stickShaftGeo = makeLatheProfile([
        [0, 0], [L.rStick * 1.45, 0], [L.rStick * 1.25, 0.016 * S],
        [L.rStick * 0.78, L.stickLen * 0.65], [L.rStick * 0.92, L.stickLen], [0, L.stickLen]
    ], 14);
    const stickCapGeo = makeLatheProfile([
        [0, 0], [L.rStick * 2.1, 0.004 * S], [L.rStick * 2.35, 0.018 * S],
        [L.rStick * 1.95, 0.026 * S], [L.rStick * 1.2, 0.021 * S], [0, 0.018 * S]
    ], 16);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wellZ = L.bodyD * 0.5 - 0.004 * S;

        const wellBase = makeMesh(`controller_gimbal_well_${tag}`, gimbalBaseGeo, matGrip);
        wellBase.rotation.x = Math.PI * 0.5;
        wellBase.position.set(sx * L.gimbalX, L.gimbalY, wellZ);
        controllerHost.add(wellBase);

        const bezel = makeMesh(`controller_gimbal_bezel_${tag}`, gimbalBezelGeo, matMetal);
        bezel.position.set(sx * L.gimbalX, L.gimbalY, L.bodyD * 0.5 + 0.016 * S);
        controllerHost.add(bezel);

        const ledRing = makeMesh(`controller_gimbal_led_${tag}`, gimbalLedGeo, matGlow, false);
        ledRing.position.set(sx * L.gimbalX, L.gimbalY, L.bodyD * 0.5 + 0.021 * S);
        controllerHost.add(ledRing);

        const stickPivot = markNamedPart(mountPivotAtLocal(`stick_${tag}_pivot`, controllerHost, [sx * L.gimbalX, L.gimbalY, L.bodyD * 0.5 + 0.008 * S], {
            role: 'thumbstick', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-28, 28] }
        }));
        const stickOffset = makeOffsetGroup(stickPivot, `stick_${tag}_offset`, { rot: [-0.08, sx * 0.06, 0], pos: [0, 0, 0] });

        const shaft = makeMesh(`controller_stick_shaft_${tag}`, stickShaftGeo, matMetal);
        shaft.rotation.x = Math.PI * 0.5;
        stickOffset.add(shaft);

        const cap = makeMesh(`controller_stick_cap_${tag}`, stickCapGeo, matMetal);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(0, 0, L.stickLen - 0.004 * S);
        stickOffset.add(cap);
    }
    gimbalBaseGeo.dispose();
    gimbalBezelGeo.dispose();
    gimbalLedGeo.dispose();
    stickShaftGeo.dispose();
    stickCapGeo.dispose();

    // 5. Front Tactical Buttons, Power LED & 4-Pip Battery Status Bar
    const rBtn = 0.024 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn * 0.92, 0.016 * S], [0, 0.016 * S]], 14);
    const btnPower = makeMesh('controller_btn_power', btnGeo, matTrim);
    btnPower.rotation.x = Math.PI * 0.5;
    btnPower.position.set(-0.14 * S, -0.165 * S, L.bodyD * 0.5 - 0.002 * S);
    const powerRing = makeMesh('controller_btn_power_led', new THREE.TorusGeometry(rBtn * 1.12, 0.004 * S, 6, 16), matGlow, false);
    powerRing.position.set(-0.14 * S, -0.165 * S, L.bodyD * 0.5 + 0.006 * S);

    const btnRth = makeMesh('controller_btn_rth', btnGeo, matAccent);
    btnRth.rotation.x = Math.PI * 0.5;
    btnRth.position.set(0.14 * S, -0.165 * S, L.bodyD * 0.5 - 0.002 * S);
    controllerHost.add(btnPower, powerRing, btnRth);
    btnGeo.dispose();

    const smallBtnGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        const fnBtn = makeMesh(`controller_btn_fn_${sx > 0 ? 'l' : 'r'}`, smallBtnGeo, matTrim);
        fnBtn.position.set(sx * 0.25 * S, -0.165 * S, L.bodyD * 0.5 + 0.004 * S);
        controllerHost.add(fnBtn);
    }
    smallBtnGeo.dispose();

    const ledPipGeo = makeRoundedBox(0.020 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, smooth);
    for (let i = 0; i < 4; i++) {
        const pip = makeMesh(`controller_bat_led_${i}`, ledPipGeo, matGlow, false);
        pip.position.set((-0.054 + i * 0.036) * S, -0.165 * S, L.bodyD * 0.5 + 0.004 * S);
        controllerHost.add(pip);
    }
    ledPipGeo.dispose();

    // 6. Top Shoulder Dials, Triggers, Flight Mode Switch & Lanyard Eyelet
    const wheelGeo = makeLatheProfile([
        [0, -0.045 * S], [0.032 * S, -0.045 * S], [0.036 * S, -0.035 * S],
        [0.036 * S, 0.035 * S], [0.032 * S, 0.045 * S], [0, 0.045 * S]
    ], 16);
    const triggerGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.042 * S, 0.009 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const dial = markNamedPart(makeMesh(`controller_shoulder_dial_${tag}`, wheelGeo, matMetal));
        dial.rotation.z = Math.PI * 0.5;
        dial.position.set(sx * 0.36 * S, L.bodyH * 0.5 + 0.014 * S, -0.022 * S);
        controllerHost.add(dial);

        const trigger = makeMesh(`controller_trigger_${tag}`, triggerGeo, matTrim);
        trigger.position.set(sx * 0.36 * S, L.bodyH * 0.5 + 0.002 * S, -L.bodyD * 0.5 + 0.010 * S);
        controllerHost.add(trigger);
    }
    wheelGeo.dispose();
    triggerGeo.dispose();

    const modeBase = makeMesh('controller_mode_switch_base', makeRoundedBox(0.095 * S, 0.022 * S, 0.038 * S, 0.006 * S, 2, smooth), matGrip);
    modeBase.position.set(-0.08 * S, L.bodyH * 0.5 + 0.036 * S, 0.012 * S);
    const modeKnob = makeMesh('controller_mode_switch_knob', makeRoundedBox(0.026 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, smooth), matAccent);
    modeKnob.position.set(-0.06 * S, L.bodyH * 0.5 + 0.050 * S, 0.012 * S);
    controllerHost.add(modeBase, modeKnob);

    const lanyardBracket = makeMesh('controller_lanyard_bracket', makeRoundedBox(0.068 * S, 0.030 * S, 0.034 * S, 0.007 * S, 2, smooth), matMetal);
    lanyardBracket.position.set(0.07 * S, L.bodyH * 0.5 + 0.034 * S, 0.008 * S);
    const lanyardRing = makeMesh('controller_lanyard_ring', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 18), matMetal);
    lanyardRing.position.set(0.07 * S, L.bodyH * 0.5 + 0.062 * S, 0.008 * S);
    controllerHost.add(lanyardBracket, lanyardRing);

    // 7. Dual Articulated Folding MIMO Antennas
    const hingeGeo = makeLatheProfile([
        [0, -0.028 * S], [0.024 * S, -0.028 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const antBladeGeo = makeRoundedBox(L.antW, L.antLen, L.antD, 0.010 * S, 3, smooth, 0.86);
    const antCollarGeo = makeRoundedBox(L.antW * 0.88, 0.044 * S, L.antD * 1.24, 0.008 * S, 2, smooth);
    const antStripeGeo = makeRoundedBox(L.antW * 0.52, L.antLen * 0.55, 0.008 * S, 0.003 * S, 2, smooth);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hingeY = L.bodyH * 0.5 + 0.036 * S;
        const hingeZ = -L.bodyD * 0.24;

        const hingeKnuckle = makeMesh(`controller_antenna_hinge_${tag}`, hingeGeo, matMetal);
        hingeKnuckle.rotation.z = Math.PI * 0.5;
        hingeKnuckle.position.set(sx * L.antX, hingeY, hingeZ);
        controllerHost.add(hingeKnuckle);

        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${tag}_pivot`, controllerHost, [sx * L.antX, hingeY, hingeZ], {
            role: 'antenna_fold', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 15] }
        }));
        const antOffset = makeOffsetGroup(antPivot, `antenna_${tag}_offset`, { rot: [-0.08, 0, sx * -0.14], pos: [0, 0, 0] });

        const collar = makeMesh(`controller_antenna_collar_${tag}`, antCollarGeo, matMetal);
        collar.position.set(0, 0.032 * S, 0);
        const blade = makeMesh(`controller_antenna_blade_${tag}`, antBladeGeo, matTrim);
        blade.position.set(0, L.antLen * 0.5 + 0.020 * S, 0);
        const stripe = makeMesh(`controller_antenna_stripe_${tag}`, antStripeGeo, matAccent);
        stripe.position.set(0, L.antLen * 0.56 + 0.020 * S, L.antD * 0.5 + 0.001 * S);
        antOffset.add(collar, blade, stripe);
    }
    hingeGeo.dispose();
    antBladeGeo.dispose();
    antCollarGeo.dispose();
    antStripeGeo.dispose();

    // 8. Back-3/4 Polish: Cooling Vent Bay, Quick-Release Battery Pack & I/O Port
    const rearVent = markNamedPart(makeMesh(
        'controller_rear_vent',
        makeRecessedPanel(0.36 * S, 0.14 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S),
        matTrim
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, 0.12 * S, -L.bodyD * 0.5 - 0.002 * S);
    controllerHost.add(rearVent);

    const finGeo = makeRoundedBox(0.30 * S, 0.011 * S, 0.014 * S, 0.003 * S, 2, smooth);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`controller_rear_vent_fin_${i}`, finGeo, matMetal);
        fin.position.set(0, (0.085 + i * 0.024) * S, -L.bodyD * 0.5 - 0.010 * S);
        controllerHost.add(fin);
    }
    finGeo.dispose();

    const rearBattery = markNamedPart(makeMesh(
        'controller_rear_battery',
        makeRoundedBox(0.38 * S, 0.18 * S, 0.044 * S, 0.014 * S, 2, smooth),
        matGrip
    ));
    rearBattery.position.set(0, -0.095 * S, -L.bodyD * 0.5 - 0.008 * S);
    const batteryLatch = makeMesh(
        'controller_battery_latch',
        makeRoundedBox(0.088 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, smooth),
        matAccent
    );
    batteryLatch.position.set(0, -0.015 * S, -L.bodyD * 0.5 - 0.028 * S);
    const rearIoPort = makeMesh(
        'controller_usb_port',
        makeRecessedPanel(0.085 * S, 0.036 * S, 0.020 * S, 0.010 * S, 0.012 * S, 0.004 * S),
        matMetal
    );
    rearIoPort.rotation.y = Math.PI;
    rearIoPort.position.set(0.11 * S, -0.215 * S, -L.bodyD * 0.5 - 0.002 * S);
    controllerHost.add(rearBattery, batteryLatch, rearIoPort);

    // 9. Optional Weighted Charging Dock Plinth & Front Spec Plaque
    if (L.hasChargingDock) {
        const dockPlinth = markNamedPart(makeMesh(
            'controller_charging_dock',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, smooth),
            matGrip
        ));
        dockPlinth.position.set(0, L.dockH * 0.5, 0);
        animGroup.add(dockPlinth);

        const cradleBack = makeMesh(
            'dock_cradle_backstop',
            makeRoundedBox(L.dockW * 0.62, 0.11 * S, 0.075 * S, 0.016 * S, 2, smooth),
            matTrim
        );
        cradleBack.position.set(0, L.dockH + 0.032 * S, -0.085 * S);
        const cradleFrontLip = makeMesh(
            'dock_cradle_front_lip',
            makeRoundedBox(L.dockW * 0.54, 0.055 * S, 0.055 * S, 0.014 * S, 2, smooth),
            matTrim
        );
        cradleFrontLip.position.set(0, L.dockH + 0.014 * S, 0.095 * S);
        const dockLedBar = makeMesh(
            'dock_charge_led',
            makeRoundedBox(0.28 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, smooth),
            matGlow,
            false
        );
        dockLedBar.position.set(0, L.dockH + 0.018 * S, 0.122 * S);
        animGroup.add(cradleBack, cradleFrontLip, dockLedBar);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.40), 0.013 * S, sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'dock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.098 * S, 0.044 * S, 0.012 * S, 2, smooth),
            matMetal
        ));
        mountOnBounds(plaqueHousing, dockPlinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('dock_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const labelY = ctrlBaseY + L.bodyH * 0.5 + L.antLen + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_drone_controller_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}