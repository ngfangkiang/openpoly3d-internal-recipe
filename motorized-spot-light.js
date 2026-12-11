// Asset: motorized_spot_light | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Two-axis motorized moving-head spotlight with pan yoke, tilt Fresnel head, barn doors & DMX/Power I/O.

export const meta = {
    id: 'motorized_spot_light',
    name: 'Motorized Spot Light',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'light_emitter'],
    sceneTags: ['spotlight', 'lighting', 'stage', 'motorized', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stage_obsidian', options: ['stage_obsidian', 'hazard_amber', 'arctic_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        hasBarnDoors: { type: 'boolean', group: 'structure', default: true },
        hasSideHandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Stage Obsidian Moving Head',
            values: { colorway: 'stage_obsidian', accentColor: '', barrelLength: 1.0, hasBarnDoors: true, hasSideHandles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Studio Wash',
            values: { colorway: 'arctic_studio', accentColor: '', barrelLength: 0.8, hasBarnDoors: false, hasSideHandles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Industrial Searchlight',
            values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 1.25, hasBarnDoors: true, hasSideHandles: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Stage Beam',
            values: { colorway: 'stage_obsidian', accentColor: '#00E5FF', barrelLength: 1.05, hasBarnDoors: true, hasSideHandles: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Bezel Hazard Spot',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barrelLength: 1.15, hasBarnDoors: false, hasSideHandles: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['truss_lighting_rig', 'dmx_console_desk', 'industrial_generator_pod', 'articulated_camera_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stage_obsidian', 'hazard_amber', 'arctic_studio'], 'stage_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.3, 1.0);
    const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
    const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasBarnDoors, hasSideHandles, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        stage_obsidian: { body: '#2E343E', yoke: '#424A57', hardware: '#B8C4D0', rubber: '#1F232A', accent: '#2F6FD6', glow: '#00E5FF' },
        hazard_amber: { body: '#3A414A', yoke: '#D4942A', hardware: '#C4CDD6', rubber: '#22262D', accent: '#E07A22', glow: '#FF9E2C' },
        arctic_studio: { body: '#DCE3EB', yoke: '#5B6573', hardware: '#B8C4D0', rubber: '#2B3038', accent: '#2F6FD6', glow: '#7EE8FA' }
    };
    const pal = PALETTES[colorway] || PALETTES.stage_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelLength,
        footH: 0.036 * S,
        baseW: 0.56 * S,
        baseH: 0.22 * S,
        baseD: 0.50 * S,
        baseBottomY: 0.036 * S,
        baseTopY: 0.256 * S,
        slewY: 0.292 * S,
        rSlew: 0.165 * S,
        yokeInnerHalfX: 0.188 * S,
        yokeArmW: 0.078 * S,
        yokeArmCenterX: 0.227 * S,
        yokeArmH: 0.52 * S,
        yokeBridgeH: 0.072 * S,
        tiltAxisY: 0.47 * S,
        rTrunnion: 0.076 * S,
        rHead: 0.148 * S,
        rLens: 0.124 * S,
        headLen: 0.44 * S * barrelLength,
        headRearZ: -0.22 * S * barrelLength,
        headFrontZ: 0.22 * S * barrelLength,
        rPort: 0.032 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_spot_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matYoke = makeMat('mat_spot_yoke', 'secondary_trim', {
        color: pal.yoke, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRubber = makeMat('mat_spot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_spot_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPanRing = makeMat('mat_spot_pan_ring', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matTiltHub = makeMat('mat_spot_tilt_hub', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matReflector = makeMat('mat_spot_reflector', 'metal_hardware', {
        color: '#E6EEF5', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLens = makeMat('mat_spot_lens', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matEmitter = makeMat('mat_spot_emitter', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_spot_oled', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('DMX 001', 34, 86, w - 68);
        ctx2d.fillStyle = '#D8E6F2';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('PAN 360  TILT 90', 34, 146, w - 68);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(34, 178, w * 0.58, 28);
        ctx2d.strokeStyle = '#6E7C8E';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(34, 178, w - 68, 28);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matSpecPlate = makeCanvasDecal('mat_spot_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4942A';
        ctx2d.fillRect(0, 0, w, 46);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CAUTION HIGH OUTPUT', 18, 33, w - 36);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('DMX IN / PWR IN', 20, 96, w - 40);
        ctx2d.fillStyle = '#9AA6B5';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('240V AC 50/60Hz', 20, 140, w - 40);
        ctx2d.fillText('OP3D-SPOT-MK1', 20, 178, w - 40);
        ctx2d.strokeStyle = '#D4942A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 320, height: 224, transparent: false, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stage_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spot_body) matByName.mat_spot_body.color.set(p.body);
        if (matByName.mat_spot_yoke) matByName.mat_spot_yoke.color.set(p.yoke);
        if (matByName.mat_spot_rubber) matByName.mat_spot_rubber.color.set(p.rubber);
        if (matByName.mat_spot_hardware) matByName.mat_spot_hardware.color.set(p.hardware);
        if (matByName.mat_spot_pan_ring) matByName.mat_spot_pan_ring.color.set(p.hardware);
        if (matByName.mat_spot_tilt_hub) matByName.mat_spot_tilt_hub.color.set(p.hardware);
        if (matByName.mat_spot_emitter) {
            matByName.mat_spot_emitter.color.set(g);
            setDayEmissive(matByName.mat_spot_emitter, g, 0.38);
            setNightEmissive(matByName.mat_spot_emitter, g, 1.85);
        }
        if (matByName.mat_spot_oled) {
            setDayEmissive(matByName.mat_spot_oled, g, 0.35);
            setNightEmissive(matByName.mat_spot_oled, g, 1.25);
        }
    });

    // ---- 1. Static Base Assembly (Strictly Below L.slewY for 360° Yaw Clearance) ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.014 * S],
        [0.038 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`spot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basePlinth = makeMesh('spot_base_plinth', makeRoundedBox(L.baseW * 1.03, 0.052 * S, L.baseD * 1.03, 0.014 * S, 2, smooth), matRubber);
    basePlinth.position.set(0, L.baseBottomY + 0.026 * S, 0);
    animGroup.add(basePlinth);

    const baseChassis = markNamedPart(makeMesh(
        'spot_base_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH - 0.032 * S, L.baseD, 0.028 * S, 2, smooth, 0.96)),
        matBody
    ));
    baseChassis.position.set(0, L.baseBottomY + 0.032 * S + (L.baseH - 0.032 * S) * 0.5, 0);
    animGroup.add(baseChassis);

    const baseTopCap = makeMesh('spot_base_top_cap', makeRoundedBox(L.baseW * 0.88, 0.022 * S, L.baseD * 0.88, 0.010 * S, 1, smooth), matYoke);
    baseTopCap.position.set(0, L.baseTopY + 0.005 * S, 0);
    animGroup.add(baseTopCap);

    // Front Recessed Control Panel + OLED + Buttons
    const ctrlBay = makeMesh('spot_control_bay', makeRecessedPanel(0.32 * S, 0.115 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.005 * S, { face: '+z' }), matYoke);
    ctrlBay.position.set(0, L.baseBottomY + 0.125 * S, L.baseD * 0.5 - 0.004 * S);
    animGroup.add(ctrlBay);

    mountSurfaceDecal('spot_oled_screen', ctrlBay, matOled, [0.155 * S, 0.072 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.014 * S, offsetUV: [-0.048 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const btnGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const bx = 0.056 * S + (b % 2) * 0.036 * S;
        const by = L.baseBottomY + 0.143 * S - Math.floor(b / 2) * 0.034 * S;
        const btn = makeMesh(`spot_menu_btn_${b + 1}`, btnGeo, matHardware);
        btn.position.set(bx, by, L.baseD * 0.5 + 0.006 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const statusLed = makeMesh('spot_base_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matEmitter, false);
    statusLed.position.set(0.128 * S, L.baseBottomY + 0.143 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(statusLed);

    // Rear Recessed DMX / Power I/O Bay & Ports
    const rearBay = makeMesh('spot_rear_io_bay', makeRecessedPanel(0.38 * S, 0.12 * S, 0.030 * S, 0.016 * S, 0.014 * S, 0.005 * S, { face: '-z' }), matYoke);
    rearBay.position.set(0, L.baseBottomY + 0.125 * S, -L.baseD * 0.5 + 0.004 * S);
    animGroup.add(rearBay);

    mountSurfaceDecal('spot_rear_spec_plate', rearBay, matSpecPlate, [0.135 * S, 0.082 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.014 * S, offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const portGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.15, 0], [L.rPort * 1.15, 0.016 * S],
        [L.rPort * 0.85, 0.018 * S], [L.rPort * 0.85, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));
    portGeo.rotateX(-Math.PI * 0.5);
    for (const [tag, px] of [['dmx', -0.125 * S], ['pwr', 0.125 * S]]) {
        const port = makeMesh(`spot_rear_port_${tag}`, portGeo, matHardware);
        port.position.set(px, L.baseBottomY + 0.125 * S, -L.baseD * 0.5 - 0.004 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // Base Corner Hold-Down Bolts + Asymmetric Safety Tether Lug
    const baseBoltGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`spot_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, baseBoltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.39), L.baseTopY + 0.016 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    baseBoltGeo.dispose();

    const tetherLug = makeMesh('spot_tether_lug', makeRoundedBox(0.036 * S, 0.032 * S, 0.046 * S, 0.006 * S, 1, 2.5), matHardware);
    tetherLug.position.set(-L.baseW * 0.49, L.baseBottomY + 0.075 * S, -0.14 * S);
    const tetherRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
    tetherRingGeo.rotateY(Math.PI * 0.5);
    const tetherRing = makeMesh('spot_tether_ring', tetherRingGeo, matHardware);
    tetherRing.position.set(-L.baseW * 0.525, L.baseBottomY + 0.075 * S, -0.14 * S);
    tetherRingGeo.dispose();
    animGroup.add(tetherLug, tetherRing);

    if (hasSideHandles) {
        for (const sgn of [-1, 1]) {
            const hx = sgn * (L.baseW * 0.49);
            const hOut = sgn * (L.baseW * 0.565);
            const hy = L.baseBottomY + 0.135 * S;
            const handleGeo = makeTaperedTube([
                [hx, hy, -0.11 * S],
                [hOut, hy, -0.095 * S],
                [hOut, hy, 0.095 * S],
                [hx, hy, 0.11 * S]
            ], 0.015 * S, lodSeg(14, 10), lodSeg(8, 6));
            animGroup.add(makeMesh(`spot_base_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matRubber));
            handleGeo.dispose();
        }
    }

    // Static Pan Bearing Collar
    const slewCollarGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.12, 0.022 * S],
        [L.rSlew * 0.96, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(20, 12));
    const slewCollar = makeMesh('spot_slew_collar', slewCollarGeo, matPanRing);
    slewCollar.position.set(0, L.baseTopY + 0.008 * S, 0);
    slewCollarGeo.dispose();
    animGroup.add(slewCollar);

    // ---- 2. Pan Yoke Assembly (turret_yaw_pivot, 360° Y-Axis) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const panDiskGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rSlew, -0.010 * S], [L.rSlew * 1.04, 0.014 * S],
        [L.rSlew * 0.92, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(20, 12));
    turretYaw.add(markNamedPart(makeMesh('spot_pan_turntable', panDiskGeo, matPanRing)));
    panDiskGeo.dispose();

    const yokeBridge = markNamedPart(makeMesh(
        'spot_yoke_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmCenterX * 2 + L.yokeArmW, L.yokeBridgeH, 0.18 * S, 0.018 * S, 2, smooth)),
        matYoke
    ));
    yokeBridge.position.set(0, L.yokeBridgeH * 0.5 + 0.016 * S, 0);
    turretYaw.add(yokeBridge);

    // Sculpted Left & Right Yoke Arms
    const armPts = [
        [-0.088 * S, 0],
        [0.088 * S, 0],
        [0.068 * S, L.yokeArmH],
        [-0.068 * S, L.yokeArmH]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.yokeArmW, 0.012 * S, {
        axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`spot_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matYoke));
        arm.position.set(sgn * L.yokeArmCenterX, 0.056 * S, 0);
        turretYaw.add(arm);
    }
    yokeArmGeo.dispose();

    // Asymmetric Yoke Features: Left Stepper Motor Pod & Right Armored Conduit + Tilt Lock Knob
    const motorPod = makeMesh('spot_tilt_motor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.16 * S, 0.13 * S, 0.014 * S, 2, smooth)), matBody);
    motorPod.position.set(L.yokeArmCenterX + L.yokeArmW * 0.5 + 0.018 * S, 0.25 * S, 0);
    turretYaw.add(motorPod);

    const podFinGeo = makeRoundedBox(0.018 * S, 0.11 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    for (let i = -1; i <= 1; i++) {
        const fin = makeMesh(`spot_motor_fin_${i + 2}`, podFinGeo, matHardware);
        fin.position.set(L.yokeArmCenterX + L.yokeArmW * 0.5 + 0.048 * S, 0.25 * S, i * 0.034 * S);
        turretYaw.add(fin);
    }
    podFinGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-L.yokeArmCenterX + 0.01 * S, 0.075 * S, -0.055 * S],
        [-L.yokeArmCenterX - 0.048 * S, 0.18 * S, -0.068 * S],
        [-L.yokeArmCenterX - 0.052 * S, 0.34 * S, -0.048 * S],
        [-L.yokeArmCenterX - 0.022 * S, L.tiltAxisY - 0.01 * S, -0.012 * S]
    ], 0.016 * S, lodSeg(16, 10), lodSeg(8, 6));
    turretYaw.add(makeMesh('spot_yoke_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const lockKnobGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.036 * S, 0.018 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(10, 8));
    lockKnobGeo.rotateZ(Math.PI * 0.5);
    const lockKnob = makeMesh('spot_tilt_lock_knob', lockKnobGeo, matRubber);
    lockKnob.position.set(-L.yokeArmCenterX - L.yokeArmW * 0.5 - 0.008 * S, L.tiltAxisY, 0);
    lockKnobGeo.dispose();
    turretYaw.add(lockKnob);

    // Concentric Trunnion Bearing Hubs (aoAxis: 'radial_x')
    const trunnionGeo = makeLatheProfile([
        [0, -0.052 * S], [L.rTrunnion * 0.72, -0.052 * S], [L.rTrunnion, -0.026 * S],
        [L.rTrunnion, 0.032 * S], [L.rTrunnion * 0.84, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(16, 10));
    trunnionGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const hub = makeMesh(`spot_trunnion_hub_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matTiltHub);
        hub.position.set(sgn * L.yokeArmCenterX, L.tiltAxisY, 0);
        if (sgn < 0) hub.rotation.y = Math.PI;
        turretYaw.add(hub);
    }
    trunnionGeo.dispose();

    // ---- 3. Tilt Optical Head Assembly (barrel_pitch_pivot, X-Axis Pitch) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.tiltAxisY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-45, 45] }
    }));

    // Sink preview hero upward tilt (-15 deg) into offset group so barrel_pitch_pivot stays zeroed
    const barrelPitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-0.26, 0, 0] });

    // Trunnion-to-Head Mechanical Bridges (embedded >= 0.02m into both hub and barrel)
    const bridgeGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(12, 8));
    bridgeGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const bridge = makeMesh(`spot_head_axle_${sgn > 0 ? 'l' : 'r'}`, bridgeGeo, matTiltHub);
        bridge.position.set(sgn * (L.rHead - 0.025 * S), 0, 0);
        if (sgn < 0) bridge.rotation.y = Math.PI;
        barrelPitchOffset.add(bridge);
    }
    bridgeGeo.dispose();

    // Main Sculpted Optical Barrel (lathe +Y rotated to +Z front)
    const barrelGeo = makeLatheProfile([
        [0, L.headRearZ],
        [L.rHead * 0.72, L.headRearZ],
        [L.rHead * 0.88, L.headRearZ + 0.036 * S],
        [L.rHead * 0.96, L.headRearZ + 0.10 * S],
        [L.rHead, 0],
        [L.rHead * 1.04, L.headFrontZ - 0.055 * S],
        [L.rHead * 1.07, L.headFrontZ - 0.015 * S],
        [L.rHead * 0.92, L.headFrontZ],
        [L.rHead * 0.86, L.headFrontZ - 0.048 * S],
        [0, L.headFrontZ - 0.048 * S]
    ], lodSeg(24, 14));
    barrelGeo.rotateX(Math.PI * 0.5);
    const headBarrel = markNamedPart(makeMesh('spot_head_barrel', barrelGeo, matBody));
    barrelPitchOffset.add(headBarrel);
    barrelGeo.dispose();

    // Top & Bottom Armored Cooling Shrouds
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHead * 1.18, 0.042 * S, L.headLen * 0.66, 0.012 * S, 2, smooth));
    const topShroud = makeMesh('spot_head_shroud_top', shroudGeo, matYoke);
    topShroud.position.set(0, L.rHead + 0.008 * S, -0.015 * S);
    const botShroud = makeMesh('spot_head_shroud_bot', shroudGeo, matYoke);
    botShroud.position.set(0, -(L.rHead + 0.008 * S), -0.015 * S);
    shroudGeo.dispose();
    barrelPitchOffset.add(topShroud, botShroud);

    // Top Focus Calibration Knob (Top-Down Focal Detail)
    const focusKnobGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.018 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(12, 8));
    const focusKnob = makeMesh('spot_focus_knob', focusKnobGeo, matHardware);
    focusKnob.position.set(0, L.rHead + 0.026 * S, 0.045 * S);
    focusKnobGeo.dispose();
    barrelPitchOffset.add(focusKnob);

    // Rear Radial Heatsink Cooling Fins + Exhaust Fan Grille (Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.014 * S, 0.048 * S, L.headLen * 0.34, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const fin = makeMesh(`spot_head_fin_${i + 1}`, finGeo, matHardware);
        fin.position.set(Math.cos(ang) * (L.rHead * 0.94), Math.sin(ang) * (L.rHead * 0.94), L.headRearZ + L.headLen * 0.22);
        fin.rotation.z = ang - Math.PI * 0.5;
        barrelPitchOffset.add(fin);
    }
    finGeo.dispose();

    const fanRingGeo = new THREE.TorusGeometry(L.rHead * 0.56, 0.011 * S, 8, 16);
    const fanRing = makeMesh('spot_rear_fan_ring', fanRingGeo, matHardware);
    fanRing.position.set(0, 0, L.headRearZ - 0.004 * S);
    fanRingGeo.dispose();
    const fanHubGeo = makeLatheProfile([[0, -0.018 * S], [0.034 * S, -0.018 * S], [0.034 * S, 0.008 * S], [0, 0.008 * S]], lodSeg(12, 8));
    fanHubGeo.rotateX(Math.PI * 0.5);
    const fanHub = makeMesh('spot_rear_fan_hub', fanHubGeo, matYoke);
    fanHub.position.set(0, 0, L.headRearZ);
    fanHubGeo.dispose();
    barrelPitchOffset.add(fanRing, fanHub);

    if (hasSideHandles) {
        const rearHandleGeo = makeTaperedTube([
            [-0.072 * S, 0.045 * S, L.headRearZ + 0.012 * S],
            [-0.064 * S, 0.045 * S, L.headRearZ - 0.056 * S],
            [0.064 * S, 0.045 * S, L.headRearZ - 0.056 * S],
            [0.072 * S, 0.045 * S, L.headRearZ + 0.012 * S]
        ], 0.012 * S, lodSeg(14, 10), lodSeg(8, 6));
        barrelPitchOffset.add(makeMesh('spot_head_rear_handle', rearHandleGeo, matRubber));
        rearHandleGeo.dispose();
    }

    // Parabolic Reflector Cup, COB LED Core & Stepped Fresnel Glass Lens
    const reflGeo = makeLatheProfile([
        [0, L.headFrontZ - 0.044 * S],
        [L.rLens * 0.45, L.headFrontZ - 0.040 * S],
        [L.rLens * 0.88, L.headFrontZ - 0.018 * S],
        [L.rLens * 0.98, L.headFrontZ - 0.004 * S],
        [L.rLens * 0.94, L.headFrontZ - 0.002 * S],
        [0, L.headFrontZ - 0.038 * S]
    ], lodSeg(20, 12));
    reflGeo.rotateX(Math.PI * 0.5);
    barrelPitchOffset.add(makeMesh('spot_reflector_cup', reflGeo, matReflector));
    reflGeo.dispose();

    const ledGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rLens * 0.42, -0.010 * S], [L.rLens * 0.36, 0.014 * S], [0, 0.018 * S]
    ], lodSeg(16, 10));
    ledGeo.rotateX(Math.PI * 0.5);
    const ledCore = markNamedPart(makeMesh('spot_led_core', ledGeo, matEmitter, false));
    ledCore.position.set(0, 0, L.headFrontZ - 0.032 * S);
    ledGeo.dispose();
    barrelPitchOffset.add(ledCore);

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rLens * 0.48, 0.008 * S], [L.rLens * 0.52, 0.002 * S],
        [L.rLens * 0.80, 0.006 * S], [L.rLens * 0.84, 0], [L.rLens, 0],
        [L.rLens, 0.014 * S], [L.rLens * 0.58, 0.026 * S], [0, 0.030 * S]
    ], lodSeg(22, 12));
    lensGeo.rotateX(Math.PI * 0.5);
    const fresnelLens = markNamedPart(makeMesh('spot_fresnel_lens', lensGeo, matLens, false));
    fresnelLens.position.set(0, 0, L.headFrontZ - 0.008 * S);
    lensGeo.dispose();
    barrelPitchOffset.add(fresnelLens);

    // Front Heavy Bezel Ring & 4 Fastener Clips
    const bezelGeo = new THREE.TorusGeometry(L.rHead * 0.99, 0.016 * S, 8, lodSeg(24, 14));
    const frontBezel = markNamedPart(makeMesh('spot_front_bezel', bezelGeo, matHardware));
    frontBezel.position.set(0, 0, L.headFrontZ - 0.004 * S);
    bezelGeo.dispose();
    barrelPitchOffset.add(frontBezel);

    const clipGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
        const clip = makeMesh(`spot_bezel_clip_${c + 1}`, clipGeo, matYoke);
        clip.position.set(Math.cos(ang) * (L.rHead * 1.02), Math.sin(ang) * (L.rHead * 1.02), L.headFrontZ - 0.006 * S);
        clip.rotation.z = ang;
        barrelPitchOffset.add(clip);
    }
    clipGeo.dispose();

    // Conditional 4-Leaf Light-Shaping Barn Doors
    if (hasBarnDoors) {
        const flapW = L.rHead * 1.32;
        const flapH = 0.095 * S;
        const flapPts = [
            [-flapW * 0.44, 0],
            [flapW * 0.44, 0],
            [flapW * 0.58, flapH],
            [-flapW * 0.58, flapH]
        ];
        const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flapPts, 0.010 * S, 0.003 * S, {
            axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
        }));
        const doorConfigs = [
            { tag: 'top', pos: [0, L.rHead * 0.98, L.headFrontZ + 0.004 * S], rot: [0.92, 0, 0] },
            { tag: 'bot', pos: [0, -L.rHead * 0.98, L.headFrontZ + 0.004 * S], rot: [-0.92, 0, Math.PI] },
            { tag: 'l', pos: [L.rHead * 0.98, 0, L.headFrontZ + 0.004 * S], rot: [0, 0.92, -Math.PI * 0.5] },
            { tag: 'r', pos: [-L.rHead * 0.98, 0, L.headFrontZ + 0.004 * S], rot: [0, -0.92, Math.PI * 0.5] }
        ];
        for (const dc of doorConfigs) {
            const leaf = makeMesh(`spot_barndoor_${dc.tag}`, flapGeo, matBody);
            leaf.position.set(dc.pos[0], dc.pos[1], dc.pos[2]);
            leaf.rotation.set(dc.rot[0], dc.rot[1], dc.rot[2]);
            barrelPitchOffset.add(leaf);
        }
        flapGeo.dispose();
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('turret_muzzle', barrelPitchOffset, [0, 0, L.headFrontZ + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.125 * S, L.baseBottomY + 0.125 * S, -L.baseD * 0.5 - 0.048 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.125 * S, L.baseBottomY + 0.125 * S, -L.baseD * 0.5 - 0.048 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, baseChassis], { name: 'col_spot_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_spot_yoke', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitchOffset, { name: 'col_spot_head', type: 'capsule', axis: 'z', parentNode: barrelPitchOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}