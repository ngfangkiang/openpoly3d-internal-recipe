// Asset: lidar_robot_vacuum | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade LiDAR Smart Robot Vacuum with spinning turret, side brushes, and optional auto-empty charging dock.

export const meta = {
    id: 'lidar_robot_vacuum',
    name: 'LiDAR Smart Robot Vacuum',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'smart_appliance', 'lidar_scanner'],
    sceneTags: ['ecommerce', 'product', 'robot', 'vacuum', 'lidar', 'smart_home', 'appliance', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_pearl', options: ['arctic_pearl', 'obsidian_pro', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyRadius: { type: 'number', group: 'proportion', default: 0.52, min: 0.44, max: 0.60, step: 0.04 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasDualBrushes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Pearl Pro Suite', values: { colorway: 'arctic_pearl', accentColor: '', bodyRadius: 0.52, hasChargingDock: true, hasDualBrushes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Solo Cleaner', values: { colorway: 'arctic_pearl', accentColor: '', bodyRadius: 0.44, hasChargingDock: false, hasDualBrushes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Champagne Flagship Dock', values: { colorway: 'champagne_gold', accentColor: '', bodyRadius: 0.60, hasChargingDock: true, hasDualBrushes: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Night Patrol', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyRadius: 0.52, hasChargingDock: true, hasDualBrushes: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Dual-Brush Solo', values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', bodyRadius: 0.56, hasChargingDock: false, hasDualBrushes: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['smart_air_purifier', 'wireless_charging_pad', 'smart_home_hub_speaker', 'portable_espresso_maker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_pearl', 'obsidian_pro', 'champagne_gold'], 'arctic_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyRadius = clamp(options.bodyRadius, 0.44, 0.60, 0.52);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasDualBrushes = options.hasDualBrushes !== undefined ? Boolean(options.hasDualBrushes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyRadius, hasChargingDock, hasDualBrushes, nightMode, scale: S });

    const PALETTES = {
        arctic_pearl: { shell: '#EEF2F6', trim: '#2E3440', metal: '#B8C4D0', dock: '#E2E8F0', bristle: '#3B82F6', glow: '#00E5FF' },
        obsidian_pro: { shell: '#262B34', trim: '#161920', metal: '#6E7A8A', dock: '#1E232B', bristle: '#FF9E2C', glow: '#00E5FF' },
        champagne_gold: { shell: '#F3ECE2', trim: '#352E2A', metal: '#D4A24C', dock: '#EAE0D2', bristle: '#C8923E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBody = bodyRadius * S;
    const bodyH = 0.22 * S;
    const chassisBotY = 0.036 * S;
    const chassisTopY = chassisBotY + bodyH;
    const rTurret = 0.155 * S;
    const turretH = 0.086 * S;
    const turretZ = -0.075 * S;
    const dockD = 0.36 * S;
    const dockH = 0.76 * S;
    const dockCenterZ = -(rBody + dockD * 0.5 + 0.06 * S);

    const L = strictLayout({
        S, rBody, bodyH, chassisBotY, chassisTopY,
        rTurret, turretH, turretZ,
        rWheel: 0.070 * S,
        wheelTrackX: rBody * 0.65,
        dockW: rBody * 1.32,
        dockD, dockH, dockCenterZ,
        smooth: roleProfile.smoothness
    });

    const matShell = makeMat('mat_vac_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.30, metalness: 0.08,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matDock = makeMat('mat_vac_dock', 'primary_surface', {
        color: pal.dock, roughness: 0.38, metalness: 0.06,
        hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22
    });
    const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBristle = makeMat('mat_vac_bristle', 'cloth_accent', {
        color: pal.bristle, roughness: 0.68, metalness: 0.02
    });
    const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
        color: '#1B2838', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vac_shell) matByName.mat_vac_shell.color.set(p.shell);
        if (matByName.mat_vac_dock) matByName.mat_vac_dock.color.set(p.dock);
        if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
        if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
        if (matByName.mat_vac_bristle) matByName.mat_vac_bristle.color.set(p.bristle);
        if (matByName.mat_vac_glow) {
            matByName.mat_vac_glow.color.set(g);
            setDayEmissive(matByName.mat_vac_glow, g, 0.35);
            setNightEmissive(matByName.mat_vac_glow, g, 1.50);
        }
    });

    const vacNodes = [];
    const segBody = lodSeg(32, 18);

    // 1. Primary Vacuum Chassis: Lower Matte Tub + Satin G2 Upper Shell + Brushed Waist Ring
    const lowerGeo = makeLatheProfile([
        [0, L.chassisBotY],
        [L.rBody * 0.84, L.chassisBotY],
        [L.rBody * 0.94, L.chassisBotY + L.bodyH * 0.14],
        [L.rBody * 0.975, L.chassisBotY + L.bodyH * 0.44],
        [L.rBody * 0.94, L.chassisBotY + L.bodyH * 0.52],
        [0, L.chassisBotY + L.bodyH * 0.52]
    ], segBody);
    const lowerChassis = markNamedPart(makeMesh('vac_lower_chassis', lowerGeo, matTrim));
    animGroup.add(lowerChassis);
    vacNodes.push(lowerChassis);

    const upperGeo = makeLatheProfile([
        [0, L.chassisBotY + L.bodyH * 0.46],
        [L.rBody * 0.96, L.chassisBotY + L.bodyH * 0.46],
        [L.rBody * 0.995, L.chassisBotY + L.bodyH * 0.62],
        [L.rBody * 0.985, L.chassisBotY + L.bodyH * 0.84],
        [L.rBody * 0.91, L.chassisTopY - 0.008 * S],
        [L.rBody * 0.78, L.chassisTopY],
        [0, L.chassisTopY]
    ], segBody);
    const upperShell = markNamedPart(makeMesh('vac_upper_shell', upperGeo, matShell));
    animGroup.add(upperShell);
    vacNodes.push(upperShell);

    const beltGeo = makeLatheProfile([
        [L.rBody * 0.955, L.chassisBotY + L.bodyH * 0.45],
        [L.rBody * 1.006, L.chassisBotY + L.bodyH * 0.47],
        [L.rBody * 1.008, L.chassisBotY + L.bodyH * 0.55],
        [L.rBody * 0.955, L.chassisBotY + L.bodyH * 0.57]
    ], segBody);
    const accentBelt = makeMesh('vac_accent_belt', bakeConvexEdgeHighlight(beltGeo), matMetal);
    animGroup.add(accentBelt);

    // 2. Curved Front Collision Bumper (+Z semicircle) & Rubber Cushion Strip
    const bumperPts = [];
    const stripPts = [];
    const bumperY = L.chassisBotY + L.bodyH * 0.34;
    for (let i = 0; i <= 12; i++) {
        const ang = -Math.PI * 0.46 + (i / 12) * Math.PI * 0.92;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        bumperPts.push([sx * (L.rBody * 0.99), bumperY, cz * (L.rBody * 0.99)]);
        stripPts.push([sx * (L.rBody * 1.022), bumperY - 0.008 * S, cz * (L.rBody * 1.022)]);
    }
    const frontBumper = markNamedPart(makeMesh('vac_front_bumper', makeTaperedTube(bumperPts, 0.036 * S, 24, 10, {
        profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
    }), matTrim));
    const bumperStrip = makeMesh('vac_bumper_rubber_strip', makeTaperedTube(stripPts, 0.014 * S, 24, 8, {
        profile: 'ribbon', aspect: 1.4, normalHint: [0, 1, 0], capEnds: true
    }), matRubber);
    animGroup.add(frontBumper, bumperStrip);

    // 3. Front AI Obstacle-Avoidance Optical Bay (+Z)
    const sensorBay = markNamedPart(makeMesh('vac_front_sensor_bay', makeRecessedPanel(
        0.24 * S, 0.072 * S, 0.056 * S, 0.016 * S, 0.026 * S, 0.008 * S
    ), matTrim));
    sensorBay.position.set(0, bumperY + 0.006 * S, L.rBody * 0.975);
    animGroup.add(sensorBay);

    const lensGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.022 * S, 10);
    lensGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const lensBezel = makeMesh(`vac_ai_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matMetal);
        lensBezel.position.set(sx * 0.052 * S, bumperY + 0.006 * S, L.rBody * 0.992);
        animGroup.add(lensBezel);
    }
    lensGeo.dispose();

    const frontLed = makeMesh('vac_front_laser_led', makeRoundedBox(0.032 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4), matGlow, false);
    frontLed.position.set(0, bumperY + 0.006 * S, L.rBody * 0.995);
    const sensorGlass = makeMesh('vac_sensor_glass', makeRoundedBox(0.205 * S, 0.048 * S, 0.010 * S, 0.004 * S, 2, 2.4), matGlass, false);
    sensorGlass.position.set(0, bumperY + 0.006 * S, L.rBody * 1.005);
    animGroup.add(frontLed, sensorGlass);

    // 4. Rear HEPA Exhaust Grille & Charging Contacts (-Z Back-3/4 Polish)
    const rearGrille = markNamedPart(makeMesh('vac_rear_exhaust_bay', makeRecessedPanel(
        0.26 * S, 0.068 * S, 0.048 * S, 0.015 * S, 0.022 * S, 0.007 * S
    ), matTrim));
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, bumperY + 0.006 * S, -L.rBody * 0.962);
    animGroup.add(rearGrille);

    const padGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`vac_charge_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matMetal);
        pad.position.set(sx * 0.072 * S, bumperY - 0.006 * S, -L.rBody * 0.985);
        animGroup.add(pad);
    }
    padGeo.dispose();

    const dustbinTab = makeMesh('vac_dustbin_latch', makeRoundedBox(0.14 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, L.smooth), matMetal);
    dustbinTab.position.set(0, L.chassisTopY + 0.002 * S, -L.rBody * 0.62);
    animGroup.add(dustbinTab);

    // 5. Top Control Island & 512px UI Touch Panel Decal
    const controlBezel = markNamedPart(makeMesh('vac_control_bezel', makeRoundedBox(
        0.26 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, L.smooth
    ), matTrim));
    controlBezel.position.set(0, L.chassisTopY + 0.004 * S, L.rBody * 0.48);
    animGroup.add(controlBezel);

    const matUiDecal = makeCanvasDecal('mat_vac_ui_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Power button circle
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.28, -Math.PI * 0.35, Math.PI * 1.35);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.48);
        ctx2d.stroke();
        // Home dock icon left
        ctx2d.fillStyle = '#DDE6F0';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.28);
        ctx2d.lineTo(w * 0.14, h * 0.52);
        ctx2d.lineTo(w * 0.30, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillRect(w * 0.165, h * 0.52, w * 0.11, h * 0.22);
        // Spot clean concentric rings right
        ctx2d.strokeStyle = '#DDE6F0';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.78, h * 0.5, h * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.78, h * 0.5, h * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('vac_control_panel_face', controlBezel, matUiDecal, [0.225 * S, 0.072 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Raised LiDAR Turret Housing, Smoked Glass Band, Top Cap Decal & Spinning Optical Core
    const turretBaseY = L.chassisTopY - 0.010 * S;
    const turretCenterY = turretBaseY + L.turretH * 0.50;
    const turretTopY = turretBaseY + L.turretH;

    const turretCollar = makeMesh('vac_lidar_collar', makeLatheProfile([
        [0, turretBaseY],
        [L.rTurret * 1.08, turretBaseY],
        [L.rTurret * 1.04, turretBaseY + 0.022 * S],
        [L.rTurret * 0.94, turretBaseY + 0.026 * S],
        [0, turretBaseY + 0.026 * S]
    ], lodSeg(24, 14)), matTrim);
    turretCollar.position.set(0, 0, L.turretZ);
    animGroup.add(turretCollar);

    const statusHalo = makeMesh('vac_lidar_status_ring', new THREE.TorusGeometry(L.rTurret * 1.05, 0.009 * S, 8, lodSeg(28, 16)), matGlow, false);
    statusHalo.rotation.x = Math.PI * 0.5;
    statusHalo.position.set(0, turretBaseY + 0.015 * S, L.turretZ);
    animGroup.add(statusHalo);

    const turretCap = markNamedPart(makeMesh('vac_lidar_cap', makeLatheProfile([
        [0, turretTopY - 0.026 * S],
        [L.rTurret * 1.02, turretTopY - 0.026 * S],
        [L.rTurret * 1.03, turretTopY - 0.012 * S],
        [L.rTurret * 0.94, turretTopY],
        [0, turretTopY]
    ], lodSeg(24, 14)), matShell));
    turretCap.position.set(0, 0, L.turretZ);
    animGroup.add(turretCap);

    const turretRim = makeMesh('vac_lidar_cap_rim', new THREE.TorusGeometry(L.rTurret * 0.96, 0.007 * S, 8, lodSeg(24, 14)), matMetal);
    turretRim.rotation.x = Math.PI * 0.5;
    turretRim.position.set(0, turretTopY - 0.004 * S, L.turretZ);
    animGroup.add(turretRim);

    const postGeo = makeRoundedBox(0.020 * S, L.turretH * 0.62, 0.020 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const post = makeMesh(`vac_lidar_pillar_${i + 1}`, postGeo, matTrim);
        post.position.set(Math.cos(ang) * (L.rTurret * 0.92), turretCenterY, L.turretZ + Math.sin(ang) * (L.rTurret * 0.92));
        animGroup.add(post);
    }
    postGeo.dispose();

    const lidarGlassGeo = new THREE.CylinderGeometry(L.rTurret * 0.96, L.rTurret * 0.96, L.turretH * 0.56, lodSeg(24, 14), 1, true);
    const lidarGlass = makeMesh('vac_lidar_window', lidarGlassGeo, matGlass, false);
    lidarGlass.position.set(0, turretCenterY, L.turretZ);
    animGroup.add(lidarGlass);

    const matCapDecal = makeCanvasDecal('mat_vac_lidar_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E29';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LDS 360', w * 0.5, h * 0.46, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('LIDAR', w * 0.5, h * 0.64, w * 0.50);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const capDecalDia = L.rTurret * 1.56;
    mountSurfaceDecal('vac_lidar_cap_badge', turretCap, matCapDecal, [capDecalDia, capDecalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, turretCenterY, L.turretZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorBody = makeMesh('vac_lidar_rotor_core', makeRoundedBox(0.11 * S, 0.044 * S, 0.13 * S, 0.012 * S, 2, 2.4), matMetal);
    const emitterGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.045 * S, 10);
    emitterGeo.rotateX(Math.PI * 0.5);
    const emitterBarrel = makeMesh('vac_lidar_emitter', emitterGeo, matTrim);
    emitterBarrel.position.set(0.026 * S, 0, 0.062 * S);
    const receiverBarrel = makeMesh('vac_lidar_receiver', emitterGeo, matTrim);
    receiverBarrel.position.set(-0.026 * S, 0, 0.062 * S);
    emitterGeo.dispose();
    const laserDiode = makeMesh('vac_lidar_laser_diode', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
    laserDiode.position.set(0.026 * S, 0, 0.084 * S);
    corePivot.add(rotorBody, emitterBarrel, receiverBarrel, laserDiode);

    // 7. Drive Wheels, Front Caster & Spinning Side Sweeper Brushes
    const wheelGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rWheel * 0.92, -0.028 * S],
        [L.rWheel, -0.018 * S],
        [L.rWheel, 0.018 * S],
        [L.rWheel * 0.92, 0.028 * S],
        [0, 0.028 * S]
    ], lodSeg(18, 12));
    wheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.45, L.rWheel * 0.45, 0.062 * S, 10);
    hubGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tire = makeMesh(`vac_drive_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
        tire.position.set(sx * L.wheelTrackX, L.rWheel, -0.02 * S);
        const hub = makeMesh(`vac_wheel_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matMetal);
        hub.position.set(sx * L.wheelTrackX, L.rWheel, -0.02 * S);
        animGroup.add(tire, hub);
        vacNodes.push(tire);
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    const casterWheel = makeMesh('vac_front_caster', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.024 * S, 12), matRubber);
    casterWheel.rotation.z = Math.PI * 0.5;
    casterWheel.position.set(0, 0.028 * S, L.rBody * 0.68);
    const casterMount = makeMesh('vac_caster_housing', makeRoundedBox(0.044 * S, 0.032 * S, 0.048 * S, 0.008 * S, 2, 2.4), matTrim);
    casterMount.position.set(0, 0.044 * S, L.rBody * 0.68);
    animGroup.add(casterWheel, casterMount);
    vacNodes.push(casterWheel);

    const brushSides = hasDualBrushes ? [-1, 1] : [-1];
    for (let bi = 0; bi < brushSides.length; bi++) {
        const sx = brushSides[bi];
        const tag = sx > 0 ? 'l' : 'r';
        const pivotName = bi === 0 ? 'ring_1_pivot' : 'ring_2_pivot';
        const bPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.rBody * 0.58, 0.026 * S, L.rBody * 0.52], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: sx < 0 ? 48 : -48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const bHub = makeMesh(`vac_brush_hub_${tag}`, makeLatheProfile([
            [0, -0.012 * S], [0.030 * S, -0.012 * S], [0.032 * S, 0.008 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
        ], 12), matTrim);
        bPivot.add(bHub);
        for (let a = 0; a < 3; a++) {
            const ang = (a / 3) * Math.PI * 2 + (sx > 0 ? 0.4 : 0);
            const c0 = Math.cos(ang);
            const s0 = Math.sin(ang);
            const c1 = Math.cos(ang + 0.22 * sx);
            const s1 = Math.sin(ang + 0.22 * sx);
            const armPts = [
                [c0 * 0.018 * S, 0, s0 * 0.018 * S],
                [c0 * 0.095 * S, -0.004 * S, s0 * 0.095 * S],
                [c1 * 0.175 * S, -0.010 * S, s1 * 0.175 * S]
            ];
            const arm = makeMesh(`vac_brush_arm_${tag}_${a + 1}`, makeTaperedTube(armPts, [0.010 * S, 0.008 * S, 0.004 * S], 8, 6, {
                profile: 'ribbon', aspect: 1.3, normalHint: [0, 1, 0], capEnds: true
            }), matBristle);
            bPivot.add(arm);
        }
    }

    // 8. Optional Auto-Empty Charging Base Dock (Structure Knob)
    const dockNodes = [];
    if (hasChargingDock) {
        const rampH = 0.028 * S;
        const rampD = L.dockD + 0.34 * S;
        const rampBase = markNamedPart(makeMesh('dock_ramp_base', makeRoundedBox(
            L.dockW * 1.06, rampH, rampD, 0.012 * S, 2, L.smooth
        ), matTrim));
        rampBase.position.set(0, rampH * 0.5, L.dockCenterZ + 0.17 * S);
        animGroup.add(rampBase);
        dockNodes.push(rampBase);

        const towerBody = markNamedPart(makeMesh('dock_tower_body', makeRoundedBox(
            L.dockW, L.dockH, L.dockD, 0.062 * S, 3, L.smooth, 0.94
        ), matDock));
        towerBody.position.set(0, rampH + L.dockH * 0.5 - 0.010 * S, L.dockCenterZ);
        animGroup.add(towerBody);
        dockNodes.push(towerBody);

        const towerTopY = rampH + L.dockH - 0.010 * S;
        const dockLid = makeMesh('dock_top_lid', makeRoundedBox(
            L.dockW * 0.88, 0.036 * S, L.dockD * 0.86, 0.016 * S, 2, L.smooth
        ), matShell);
        dockLid.position.set(0, towerTopY + 0.012 * S, L.dockCenterZ);
        const dockCollar = makeMesh('dock_top_trim', makeRoundedBox(
            L.dockW * 0.92, 0.018 * S, L.dockD * 0.90, 0.010 * S, 2, L.smooth
        ), matMetal);
        dockCollar.position.set(0, towerTopY - 0.004 * S, L.dockCenterZ);
        animGroup.add(dockLid, dockCollar);

        const dockFrontZ = L.dockCenterZ + L.dockD * 0.5;
        const dockBay = markNamedPart(makeMesh('dock_front_bay', makeRecessedPanel(
            L.dockW * 0.66, 0.24 * S, 0.056 * S, 0.022 * S, 0.028 * S, 0.008 * S
        ), matTrim));
        dockBay.position.set(0, rampH + 0.14 * S, dockFrontZ - 0.012 * S);
        animGroup.add(dockBay);

        const suctionPort = makeMesh('dock_suction_port', makeRoundedBox(
            0.14 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.4
        ), matRubber);
        suctionPort.position.set(0, rampH + 0.088 * S, dockFrontZ + 0.004 * S);
        const irWindow = makeMesh('dock_ir_beacon', makeRoundedBox(
            0.16 * S, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.4
        ), matGlass, false);
        irWindow.position.set(0, rampH + 0.20 * S, dockFrontZ + 0.012 * S);
        animGroup.add(suctionPort, irWindow);

        const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.036 * S, 10);
        pinGeo.rotateX(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`dock_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
            pin.position.set(sx * 0.072 * S, rampH + 0.14 * S, dockFrontZ + 0.010 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();

        const dockLedBar = makeMesh('dock_status_strip', makeRoundedBox(
            L.dockW * 0.42, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.4
        ), matGlow, false);
        dockLedBar.position.set(0, rampH + L.dockH * 0.84, dockFrontZ - 0.002 * S);
        animGroup.add(dockLedBar);

        const dockScreenBezel = makeMesh('dock_telemetry_bezel', makeRoundedBox(
            L.dockW * 0.52, 0.11 * S, 0.028 * S, 0.010 * S, 2, L.smooth
        ), matTrim);
        dockScreenBezel.position.set(0, rampH + L.dockH * 0.68, dockFrontZ - 0.004 * S);
        animGroup.add(dockScreenBezel);

        const matDockDecal = makeCanvasDecal('mat_dock_telemetry_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('98%', 34, h * 0.50, w * 0.36);
            ctx2d.fillStyle = '#E6EDF5';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('AUTO-EMPTY', w * 0.42, h * 0.36, w * 0.52);
            ctx2d.fillStyle = '#9AA6B8';
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('DOCK READY', w * 0.42, h * 0.66, w * 0.52);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dock_telemetry_face', dockScreenBezel, matDockDecal, [L.dockW * 0.46, 0.082 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const dockRearVent = makeMesh('dock_rear_vent', makeRecessedPanel(
            L.dockW * 0.54, 0.22 * S, 0.040 * S, 0.018 * S, 0.020 * S, 0.006 * S
        ), matTrim);
        dockRearVent.rotation.y = Math.PI;
        dockRearVent.position.set(0, rampH + L.dockH * 0.34, L.dockCenterZ - L.dockD * 0.5 + 0.008 * S);
        animGroup.add(dockRearVent);
    }

    const labelTopY = hasChargingDock ? (0.028 * S + L.dockH + 0.14 * S) : (turretTopY + 0.14 * S);
    addSocket('label_anchor', animGroup, [0, labelTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(vacNodes, { name: 'col_vacuum_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasChargingDock && dockNodes.length > 0) {
        addAutoCollider(dockNodes, { name: 'col_charging_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}