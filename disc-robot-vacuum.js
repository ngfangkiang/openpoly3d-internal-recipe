// Asset: disc_robot_vacuum | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Features: G2 beveled ceramic disc chassis, 360° spinning LiDAR turret, dual rotary side brushes, OLED deck decal, optional auto-empty charging dock

export const meta = {
    id: 'disc_robot_vacuum',
    name: 'Disc Robot Vacuum',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'smart_appliance', 'rotary_lidar'],
    sceneTags: ['robot', 'vacuum', 'disc', 'smart_home', 'appliance', 'ecommerce', 'product', 'lidar', 'minimal', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'obsidian_matte', 'champagne_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasLidarTurret: { type: 'boolean', group: 'structure', default: true },
        hasDockStation: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ceramic White + Auto Dock',
            values: { colorway: 'ceramic_white', accentColor: '', bodyHeight: 0.18, hasLidarTurret: true, hasDockStation: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultra-Slim Standalone Disc',
            values: { colorway: 'obsidian_matte', accentColor: '', bodyHeight: 0.14, hasLidarTurret: false, hasDockStation: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Flagship Titanium Pro Station',
            values: { colorway: 'champagne_titanium', accentColor: '', bodyHeight: 0.24, hasLidarTurret: true, hasDockStation: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Patrol LiDAR Mode',
            values: { colorway: 'obsidian_matte', accentColor: '#00E5FF', bodyHeight: 0.16, hasLidarTurret: true, hasDockStation: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Champagne Standalone LiDAR',
            values: { colorway: 'champagne_titanium', accentColor: '#FF9E2C', bodyHeight: 0.20, hasLidarTurret: true, hasDockStation: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['smart_air_purifier', 'wireless_charging_pad', 'smart_home_hub_speaker', 'cordless_stick_vacuum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'obsidian_matte', 'champagne_titanium'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.14, 0.24, 0.18);
    const hasLidarTurret = options.hasLidarTurret !== undefined ? Boolean(options.hasLidarTurret) : true;
    const hasDockStation = options.hasDockStation !== undefined ? Boolean(options.hasDockStation) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasLidarTurret, hasDockStation, nightMode, scale: S });

    const PALETTES = {
        ceramic_white: {
            body: '#EEF2F6',
            trim: '#2D323B',
            metal: '#C2CBD4',
            glass: '#1E2A38',
            brush: '#3C4654',
            dock: '#E4E9EF',
            glow: '#00E5FF'
        },
        obsidian_matte: {
            body: '#2C313A',
            trim: '#1B1E24',
            metal: '#8A96A4',
            glass: '#141C26',
            brush: '#485262',
            dock: '#242830',
            glow: '#00E5FF'
        },
        champagne_titanium: {
            body: '#D8CFC2',
            trim: '#353230',
            metal: '#C9A86A',
            glass: '#26231F',
            brush: '#4F4942',
            dock: '#CFC4B4',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const rDiscVal = 0.40 * S;
    const groundClearVal = 0.024 * S;
    const bodyHVal = bodyHeight * S;
    const topYVal = groundClearVal + bodyHVal;
    const rLidarVal = rDiscVal * 0.26;
    const lidarHVal = 0.088 * S;
    const dockWVal = 0.44 * S;
    const dockHVal = 0.66 * S;
    const dockDVal = 0.28 * S;
    const dockCenterZVal = -(rDiscVal + 0.042 * S + dockDVal * 0.5);

    const L = strictLayout({
        S,
        rDisc: rDiscVal,
        rBumper: rDiscVal + 0.014 * S,
        groundClear: groundClearVal,
        bodyH: bodyHVal,
        topY: topYVal,
        rLidar: rLidarVal,
        lidarH: lidarHVal,
        rWheel: 0.052 * S,
        wheelW: 0.036 * S,
        rBrushHub: 0.032 * S,
        brushArmLen: 0.135 * S,
        dockW: dockWVal,
        dockH: dockHVal,
        dockD: dockDVal,
        dockCenterZ: dockCenterZVal,
        hasLidarTurret,
        hasDockStation
    });

    const matBody = makeMat('mat_vac_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.30,
        metalness: 0.08,
        hdrClearcoat: 0.72,
        hdrClearcoatRoughness: 0.14
    });
    const matDock = makeMat('mat_vac_dock', 'primary_surface', {
        color: pal.dock,
        roughness: 0.36,
        metalness: 0.06,
        hdrClearcoat: 0.52,
        hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotorMetal = makeMat('mat_vac_rotor_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matBrush = makeMat('mat_vac_brush', 'cloth_accent', {
        color: pal.brush,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
        if (matByName.mat_vac_dock) matByName.mat_vac_dock.color.set(p.dock);
        if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
        if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
        if (matByName.mat_vac_rotor_metal) matByName.mat_vac_rotor_metal.color.set(p.metal);
        if (matByName.mat_vac_brush) matByName.mat_vac_brush.color.set(p.brush);
        if (matByName.mat_vac_glass) matByName.mat_vac_glass.color.set(p.glass);
        if (matByName.mat_vac_glow) {
            matByName.mat_vac_glow.color.set(g);
            setDayEmissive(matByName.mat_vac_glow, g, 0.35);
            setNightEmissive(matByName.mat_vac_glow, g, 1.45);
        }
    });

    const vacGroup = makeGroup('vac_body_group');
    animGroup.add(vacGroup);

    // 1. Primary Disc Massing: Lower matte chassis tub + G2 beveled upper ceramic shell
    const lowerTubPts = [
        [0, L.groundClear],
        [L.rDisc * 0.84, L.groundClear],
        [L.rDisc * 0.94, L.groundClear + L.bodyH * 0.14],
        [L.rDisc * 0.96, L.groundClear + L.bodyH * 0.44],
        [L.rDisc * 0.93, L.groundClear + L.bodyH * 0.47],
        [0, L.groundClear + L.bodyH * 0.47]
    ];
    const lowerTub = markNamedPart(makeMesh('vac_chassis_lower', makeLatheProfile(lowerTubPts, 36, null, 28), matTrim));
    vacGroup.add(lowerTub);

    const upperShellPts = [
        [0, L.groundClear + L.bodyH * 0.41],
        [L.rDisc * 0.985, L.groundClear + L.bodyH * 0.41],
        [L.rDisc, L.groundClear + L.bodyH * 0.56],
        [L.rDisc * 0.992, L.groundClear + L.bodyH * 0.84],
        [L.rDisc * 0.945, L.topY - 0.008 * S],
        [L.rDisc * 0.88, L.topY],
        [0, L.topY]
    ];
    const upperShell = markNamedPart(makeMesh('vac_chassis_upper', makeLatheProfile(upperShellPts, 36, null, 26), matBody));
    vacGroup.add(upperShell);

    // Recessed brushed metal outer ring collar on top deck
    const topRingGeo = new THREE.TorusGeometry(L.rDisc * 0.85, 0.010 * S, 8, 36);
    const topRing = markNamedPart(makeMesh('vac_top_bezel_ring', topRingGeo, matMetal));
    topRing.rotation.x = Math.PI * 0.5;
    topRing.position.set(0, L.topY + 0.003 * S, 0);
    vacGroup.add(topRing);
    topRingGeo.dispose();

    // Seam accent collar at mid-body split
    const seamRingGeo = new THREE.TorusGeometry(L.rDisc * 0.992, 0.006 * S, 8, 36);
    const seamRing = makeMesh('vac_mid_seam_ring', seamRingGeo, matMetal);
    seamRing.rotation.x = Math.PI * 0.5;
    seamRing.position.set(0, L.groundClear + L.bodyH * 0.43, 0);
    vacGroup.add(seamRing);
    seamRingGeo.dispose();

    // 2. Front Spring-Loaded Bumper Arc (+Z 170° sweep) + Rubber Impact Strip
    const bumperPts = [];
    const stripPts = [];
    const bumperY = L.groundClear + L.bodyH * 0.36;
    const stripY = L.groundClear + L.bodyH * 0.25;
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
        const ang = -Math.PI * 0.46 + (i / arcSteps) * (Math.PI * 0.92);
        bumperPts.push([Math.sin(ang) * L.rBumper, bumperY, Math.cos(ang) * L.rBumper]);
        stripPts.push([Math.sin(ang) * (L.rBumper + 0.010 * S), stripY, Math.cos(ang) * (L.rBumper + 0.010 * S)]);
    }
    const bumperGeo = makeTaperedTube(bumperPts, 0.022 * S, 24, 10, {
        profile: 'd_trim',
        aspect: 1.55,
        normalHint: [0, 1, 0],
        capEnds: true
    });
    const frontBumper = markNamedPart(makeMesh('vac_front_bumper', bumperGeo, matBody));
    const stripGeo = makeTaperedTube(stripPts, 0.008 * S, 24, 8, {
        profile: 'strap',
        aspect: 1.4,
        normalHint: [0, 1, 0],
        capEnds: true
    });
    const bumperStrip = makeMesh('vac_bumper_rubber_strip', stripGeo, matTrim);
    vacGroup.add(frontBumper, bumperStrip);

    // Front AI Obstacle-Avoidance Optical Bay (+Z)
    const sensorHousing = markNamedPart(makeMesh(
        'vac_front_sensor_bay',
        makeRecessedPanel(0.18 * S, 0.068 * S, 0.044 * S, 0.012 * S, 0.022 * S, 0.008 * S),
        matTrim
    ));
    sensorHousing.position.set(0, L.groundClear + L.bodyH * 0.50, L.rBumper - 0.006 * S);
    const sensorGlass = makeMesh(
        'vac_front_sensor_glass',
        makeRoundedBox(0.152 * S, 0.044 * S, 0.012 * S, 0.005 * S, 2, 2.5),
        matGlass,
        false
    );
    sensorGlass.position.set(0, L.groundClear + L.bodyH * 0.50, L.rBumper + 0.012 * S);
    vacGroup.add(sensorHousing, sensorGlass);

    const lensGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 12);
    for (const sx of [-1, 1]) {
        const camLens = makeMesh(`vac_front_cam_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matMetal);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(sx * 0.040 * S, L.groundClear + L.bodyH * 0.50, L.rBumper + 0.004 * S);
        vacGroup.add(camLens);
    }
    lensGeo.dispose();

    // 3. Undercarriage Drive Wheels, Front Swivel Caster & Rear Microfiber Mop Pad
    const wheelPts = [
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.88, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.36],
        [L.rWheel, L.wheelW * 0.36],
        [L.rWheel * 0.88, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ];
    const wheelGeo = makeLatheProfile(wheelPts, 20, null, 24);
    for (const sx of [-1, 1]) {
        const wheel = markNamedPart(makeMesh(`vac_drive_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matTrim));
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(sx * L.rDisc * 0.62, L.rWheel, -0.02 * S);
        vacGroup.add(wheel);

        const axleHub = makeMesh(`vac_wheel_hub_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, 2.4), matMetal);
        axleHub.position.set(sx * (L.rDisc * 0.62 + L.wheelW * 0.35), L.rWheel, -0.02 * S);
        vacGroup.add(axleHub);
    }
    wheelGeo.dispose();

    const casterFront = makeMesh('vac_front_caster', new THREE.SphereGeometry(0.024 * S, 12, 10), matTrim);
    casterFront.position.set(0, 0.024 * S, L.rDisc * 0.66);
    const mopPad = makeMesh('vac_rear_mop_pad', makeRoundedBox(L.rDisc * 0.96, 0.018 * S, L.rDisc * 0.48, 0.008 * S, 2, 2.4), matBrush);
    mopPad.position.set(0, 0.011 * S, -L.rDisc * 0.34);
    vacGroup.add(casterFront, mopPad);

    // 4. Dual Spinning Side Sweeper Brushes (Rotary Idle Motion, radial_y AO)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const brushPivot = markNamedPart(mountPivotAtLocal(`brush_${tag}_pivot`, animGroup, [
            sx * L.rDisc * 0.56,
            0.020 * S,
            L.rDisc * 0.50
        ], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: sx > 0 ? 40 : -40, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const hubPts = [
            [0, -0.010 * S],
            [L.rBrushHub, -0.010 * S],
            [L.rBrushHub * 0.88, 0.014 * S],
            [0, 0.014 * S]
        ];
        brushPivot.add(makeMesh(`vac_brush_hub_${tag}`, makeLatheProfile(hubPts, 14, null, 24), matRotorMetal));
        for (let b = 0; b < 3; b++) {
            const bAng = (b * Math.PI * 2) / 3 + (sx > 0 ? 0.35 : -0.35);
            const armPts = [
                [Math.cos(bAng) * (L.rBrushHub * 0.65), 0, Math.sin(bAng) * (L.rBrushHub * 0.65)],
                [Math.cos(bAng + 0.14 * sx) * (L.brushArmLen * 0.58), -0.004 * S, Math.sin(bAng + 0.14 * sx) * (L.brushArmLen * 0.58)],
                [Math.cos(bAng + 0.28 * sx) * L.brushArmLen, -0.008 * S, Math.sin(bAng + 0.28 * sx) * L.brushArmLen]
            ];
            const armGeo = makeTaperedTube(armPts, [0.008 * S, 0.006 * S, 0.0035 * S], 10, 6, {
                profile: 'round',
                capEnds: true
            });
            brushPivot.add(makeMesh(`vac_brush_arm_${tag}_${b + 1}`, armGeo, matBrush));
        }
    }

    // 5. Top Deck Control Console, Illuminated Status Ring & 512px Circular OLED Display
    const oledZ = L.rDisc * 0.44;
    const oledR = 0.088 * S;
    const oledBezelPts = [
        [0, 0],
        [oledR + 0.012 * S, 0],
        [oledR + 0.010 * S, 0.010 * S],
        [oledR, 0.012 * S],
        [0, 0.012 * S]
    ];
    const oledBezel = markNamedPart(makeMesh('vac_top_oled_bezel', makeLatheProfile(oledBezelPts, 28, null, 24), matMetal));
    oledBezel.position.set(0, L.topY - 0.002 * S, oledZ);
    vacGroup.add(oledBezel);

    const statusRingGeo = new THREE.TorusGeometry(oledR + 0.013 * S, 0.0045 * S, 8, 28);
    const statusRing = markNamedPart(makeMesh('vac_status_led_ring', statusRingGeo, matGlow, false));
    statusRing.rotation.x = Math.PI * 0.5;
    statusRing.position.set(0, L.topY + 0.006 * S, oledZ);
    vacGroup.add(statusRing);
    statusRingGeo.dispose();

    const matOledDecal = makeCanvasDecal('mat_vac_oled_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, -Math.PI * 0.75, Math.PI * 0.55);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#2A3648';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', cx, cy - 22, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('AUTO CLEAN', cx, cy + 56, w * 0.66);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('vac_top_oled_screen', oledBezel, matOledDecal, [oledR * 1.72, oledR * 1.72], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: vacGroup
    });

    // Twin tactile physical buttons flanking the OLED ring
    const btnGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.022 * S, 0.005 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const btn = makeMesh(`vac_top_button_${sx > 0 ? 'power' : 'home'}`, btnGeo, matTrim);
        btn.position.set(sx * (oledR + 0.056 * S), L.topY + 0.004 * S, oledZ - 0.012 * S);
        vacGroup.add(btn);
    }
    btnGeo.dispose();

    // 6. Optional 360° LiDAR Turret vs Ultra-Slim Flush Medallion (hosts core_pivot)
    const lidarZ = -L.rDisc * 0.14;
    if (L.hasLidarTurret) {
        const baseCollarPts = [
            [0, 0],
            [L.rLidar * 1.12, 0],
            [L.rLidar * 1.06, 0.020 * S],
            [L.rLidar * 0.96, 0.024 * S],
            [0, 0.024 * S]
        ];
        const lidarBase = markNamedPart(makeMesh('vac_lidar_base_collar', makeLatheProfile(baseCollarPts, 28, null, 24), matMetal));
        lidarBase.position.set(0, L.topY - 0.004 * S, lidarZ);
        vacGroup.add(lidarBase);

        const capPts = [
            [0, L.lidarH * 0.56],
            [L.rLidar * 0.98, L.lidarH * 0.56],
            [L.rLidar * 1.04, L.lidarH * 0.72],
            [L.rLidar * 0.98, L.lidarH * 0.94],
            [L.rLidar * 0.86, L.lidarH],
            [0, L.lidarH]
        ];
        const lidarCap = markNamedPart(makeMesh('vac_lidar_dome_cap', makeLatheProfile(capPts, 28, null, 24), matBody));
        lidarCap.position.set(0, L.topY, lidarZ);
        vacGroup.add(lidarCap);

        const capAccentGeo = new THREE.TorusGeometry(L.rLidar * 0.76, 0.005 * S, 8, 28);
        const capAccent = makeMesh('vac_lidar_cap_ring', capAccentGeo, matMetal);
        capAccent.rotation.x = Math.PI * 0.5;
        capAccent.position.set(0, L.topY + L.lidarH + 0.002 * S, lidarZ);
        vacGroup.add(capAccent);
        capAccentGeo.dispose();

        // 360° optical glass window sleeve around turret cavity
        const windowGeo = new THREE.CylinderGeometry(L.rLidar * 0.92, L.rLidar * 0.92, L.lidarH * 0.40, 24, 1, true);
        const lidarGlass = makeMesh('vac_lidar_window_glass', windowGeo, matGlass, false);
        lidarGlass.position.set(0, L.topY + L.lidarH * 0.38, lidarZ);
        vacGroup.add(lidarGlass);
        windowGeo.dispose();

        // 3 structural micro-pillars bridging collar to cap
        const pillarGeo = makeRoundedBox(0.014 * S, L.lidarH * 0.48, 0.016 * S, 0.004 * S, 2, 2.4);
        for (let p = 0; p < 3; p++) {
            const pAng = (p * Math.PI * 2) / 3 + Math.PI / 6;
            const pillar = makeMesh(`vac_lidar_pillar_${p + 1}`, pillarGeo, matTrim);
            pillar.position.set(
                Math.sin(pAng) * (L.rLidar * 0.88),
                L.topY + L.lidarH * 0.38,
                lidarZ + Math.cos(pAng) * (L.rLidar * 0.88)
            );
            pillar.rotation.y = pAng;
            vacGroup.add(pillar);
        }
        pillarGeo.dispose();

        // Spinning internal LiDAR laser scanner head (core_pivot)
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topY + L.lidarH * 0.38, lidarZ], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rotorHub = makeMesh('vac_lidar_rotor_block', makeRoundedBox(L.rLidar * 0.92, L.lidarH * 0.28, L.rLidar * 0.68, 0.010 * S, 2, 2.4), matRotorMetal);
        const laserEmitter = makeMesh('vac_lidar_laser_core', makeRoundedBox(L.rLidar * 0.36, L.lidarH * 0.16, L.rLidar * 0.82, 0.006 * S, 2, 2.4), matGlow, false);
        corePivot.add(rotorHub, laserEmitter);
    } else {
        // Ultra-slim flush brushed-metal top medallion + internal core_pivot
        const medPts = [
            [0, 0],
            [L.rLidar * 0.95, 0],
            [L.rLidar * 0.90, 0.010 * S],
            [0, 0.010 * S]
        ];
        const flushMedallion = markNamedPart(makeMesh('vac_slim_top_medallion', makeLatheProfile(medPts, 28, null, 24), matMetal));
        flushMedallion.position.set(0, L.topY - 0.002 * S, lidarZ);
        vacGroup.add(flushMedallion);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topY + 0.012 * S, lidarZ], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const slimCoreGeo = new THREE.TorusGeometry(L.rLidar * 0.45, 0.005 * S, 8, 24);
        const slimCore = makeMesh('vac_slim_led_core', slimCoreGeo, matGlow, false);
        slimCore.rotation.x = Math.PI * 0.5;
        corePivot.add(slimCore);
        slimCoreGeo.dispose();
    }

    // 7. Back-3/4 Polish: Rear Exhaust Louver Vent, Dustbin Latch & Charging Contacts (-Z)
    const rearVent = markNamedPart(makeMesh(
        'vac_rear_exhaust_vent',
        makeRecessedPanel(0.20 * S, 0.056 * S, 0.036 * S, 0.010 * S, 0.018 * S, 0.006 * S),
        matTrim
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.groundClear + L.bodyH * 0.56, -(L.rDisc - 0.008 * S));
    vacGroup.add(rearVent);

    const dustbinLatch = makeMesh('vac_dustbin_latch', makeRoundedBox(0.11 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, 2.5), matMetal);
    dustbinLatch.position.set(0, L.topY - 0.003 * S, -L.rDisc * 0.72);
    vacGroup.add(dustbinLatch);

    const padGeo = makeRoundedBox(0.034 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const chargePad = makeMesh(`vac_charge_contact_${sx > 0 ? 'l' : 'r'}`, padGeo, matMetal);
        chargePad.position.set(sx * 0.064 * S, L.groundClear + L.bodyH * 0.24, -(L.rDisc * 0.96 + 0.004 * S));
        vacGroup.add(chargePad);
    }
    padGeo.dispose();

    // 8. Optional Auto-Empty Charging Dock Station (positioned cleanly behind -Z disc edge)
    let dockGroup = null;
    if (L.hasDockStation) {
        dockGroup = makeGroup('dock_station_group');
        animGroup.add(dockGroup);

        const dockBase = markNamedPart(makeMesh(
            'dock_base_plinth',
            makeRoundedBox(L.dockW * 1.12, 0.038 * S, L.dockD * 1.24, 0.014 * S, 2, roleProfile.smoothness),
            matTrim
        ));
        dockBase.position.set(0, 0.019 * S, L.dockCenterZ + 0.016 * S);
        dockGroup.add(dockBase);

        const dockTower = markNamedPart(makeMesh(
            'dock_tower_body',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.044 * S, { segments: 3, smoothness: 2.6, taper: 0.94 }),
            matDock
        ));
        dockTower.position.set(0, 0.028 * S + L.dockH * 0.5, L.dockCenterZ);
        dockGroup.add(dockTower);

        // Top brushed-metal auto-empty dustbin lid cap
        const dockLid = markNamedPart(makeMesh(
            'dock_top_lid_cap',
            makeRoundedBox(L.dockW * 0.90, 0.036 * S, L.dockD * 0.88, 0.014 * S, 2, 2.6),
            matMetal
        ));
        dockLid.position.set(0, 0.028 * S + L.dockH + 0.012 * S, L.dockCenterZ);
        dockGroup.add(dockLid);

        // Recessed front suction & IR docking bay (+Z face of dock tower)
        const dockFrontZ = L.dockCenterZ + L.dockD * 0.5;
        const dockBay = makeMesh(
            'dock_front_suction_bay',
            makeRecessedPanel(L.dockW * 0.66, 0.17 * S, 0.040 * S, 0.018 * S, 0.022 * S, 0.008 * S),
            matTrim
        );
        dockBay.position.set(0, 0.13 * S, dockFrontZ - 0.012 * S);
        dockGroup.add(dockBay);

        // Glowing vertical status LED bar on dock front
        const dockLed = markNamedPart(makeMesh(
            'dock_status_led_bar',
            makeRoundedBox(0.16 * S, 0.012 * S, 0.012 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        ));
        dockLed.position.set(0, 0.028 * S + L.dockH - 0.068 * S, dockFrontZ + 0.004 * S);
        dockGroup.add(dockLed);

        // Mounted 512x160 status plaque bezel on upper dock front
        const plaqueBezel = makeMesh(
            'dock_spec_plaque_bezel',
            makeRoundedBox(0.24 * S, 0.072 * S, 0.022 * S, 0.008 * S, 2, 2.5),
            matMetal
        );
        mountOnBounds(plaqueBezel, dockTower, '+z', 0.006 * S, [0, 0.12 * S, 0], dockGroup);
        const matDockPlaque = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AUTO-EMPTY PRO', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('360 LIDAR DOCK READY', w * 0.5, h * 0.74, w - 56);
        }, {
            width: 512,
            height: 160,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.20,
            nightUseAccent: true
        });
        mountSurfaceDecal('dock_spec_plaque_face', plaqueBezel, matDockPlaque, [0.205 * S, 0.052 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: dockGroup
        });

        // Back-3/4 Polish on dock tower: rear service vent + cord wrap posts
        const dockRearVent = makeMesh(
            'dock_rear_exhaust_grille',
            makeRecessedPanel(L.dockW * 0.58, 0.20 * S, 0.036 * S, 0.016 * S, 0.020 * S, 0.006 * S),
            matTrim
        );
        dockRearVent.rotation.y = Math.PI;
        dockRearVent.position.set(0, 0.24 * S, L.dockCenterZ - L.dockD * 0.5 + 0.010 * S);
        dockGroup.add(dockRearVent);

        const cordPostGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.4);
        for (const sy of [-1, 1]) {
            const cordPost = makeMesh(`dock_cord_wrap_${sy > 0 ? 'top' : 'bot'}`, cordPostGeo, matMetal);
            cordPost.position.set(0, 0.46 * S + sy * 0.068 * S, L.dockCenterZ - L.dockD * 0.5 - 0.010 * S);
            dockGroup.add(cordPost);
        }
        cordPostGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    const labelY = (L.hasDockStation ? (0.048 * S + L.dockH) : (L.topY + (L.hasLidarTurret ? L.lidarH : 0.02 * S))) + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.topY + (L.hasLidarTurret ? L.lidarH : 0.012 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(vacGroup, { name: 'col_vacuum_disc', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (dockGroup) {
        addAutoCollider(dockGroup, { name: 'col_dock_station', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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