// Asset: robot_vacuum | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Persona: apple_minimal_saas
// Smart LiDAR Robot Vacuum with spinning brushes, optical sensor bay, and optional auto-empty dock.

export const meta = {
    id: 'robot_vacuum',
    name: 'Smart LiDAR Robot Vacuum',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'smart_appliance', 'autonomous_cleaner'],
    sceneTags: ['robot', 'vacuum', 'smart_home', 'appliance', 'lidar', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_ceramic', options: ['arctic_ceramic', 'obsidian_pro', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.20, max: 0.30, step: 0.02 },
        hasLidarTurret: { type: 'boolean', group: 'structure', default: true },
        hasDockStation: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arctic Ceramic + Dock',
            values: { colorway: 'arctic_ceramic', accentColor: '', bodyHeight: 0.24, hasLidarTurret: true, hasDockStation: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultra-Slim Standalone',
            values: { colorway: 'arctic_ceramic', accentColor: '', bodyHeight: 0.20, hasLidarTurret: false, hasDockStation: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Pro Obsidian Tower',
            values: { colorway: 'obsidian_pro', accentColor: '', bodyHeight: 0.30, hasLidarTurret: true, hasDockStation: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Patrol Mode',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyHeight: 0.24, hasLidarTurret: true, hasDockStation: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Champagne VSLAM Dock',
            values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', bodyHeight: 0.22, hasLidarTurret: false, hasDockStation: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['smart_air_purifier', 'cordless_stick_vacuum', 'smart_home_hub_speaker', 'espresso_coffee_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_ceramic', 'obsidian_pro', 'champagne_gold'], 'arctic_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.20, 0.30, 0.24);
    const hasLidarTurret = options.hasLidarTurret !== undefined ? Boolean(options.hasLidarTurret) : true;
    const hasDockStation = options.hasDockStation !== undefined ? Boolean(options.hasDockStation) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasLidarTurret, hasDockStation, nightMode, scale: S });

    const PALETTES = {
        arctic_ceramic: { body: '#EDF2F7', trim: '#B8C4D0', rubber: '#2B303A', dock: '#E2E8F0', glow: '#00E5FF' },
        obsidian_pro: { body: '#2C323C', trim: '#7A8594', rubber: '#181C22', dock: '#222730', glow: '#00E5FF' },
        champagne_gold: { body: '#F2E7D8', trim: '#D4A24C', rubber: '#332C28', dock: '#E8DCCB', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rBody: 0.46 * S,
        rTopFlat: 0.37 * S,
        bodyH: bodyHeight * S,
        groundClear: 0.032 * S,
        bodyTopY: (0.032 + bodyHeight) * S,
        vacZ: hasDockStation ? 0.14 * S : 0,
        rWheel: 0.072 * S,
        wheelW: 0.048 * S,
        rCaster: 0.024 * S,
        rLidar: 0.145 * S,
        lidarH: 0.094 * S,
        rBrushHub: 0.042 * S,
        dockW: 0.54 * S,
        dockTowerH: 0.78 * S,
        dockTowerD: 0.32 * S,
        dockBaseW: 0.62 * S,
        dockBaseH: 0.026 * S,
        dockBaseD: 0.46 * S,
        dockTowerZ: -0.50 * S,
        dockBaseZ: -0.44 * S
    });

    const matBody = makeMat('mat_vac_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matDock = makeMat('mat_vac_dock', 'primary_surface', {
        color: pal.dock, roughness: 0.44, metalness: 0.05, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_vac_tire', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_vac_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
        color: '#1C2836', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
        if (matByName.mat_vac_dock) matByName.mat_vac_dock.color.set(p.dock);
        if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
        if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.trim);
        if (matByName.mat_vac_glow) {
            matByName.mat_vac_glow.color.set(g);
            setDayEmissive(matByName.mat_vac_glow, g, 0.35);
            setNightEmissive(matByName.mat_vac_glow, g, 1.55);
        }
    });

    const vacGroup = makeGroup('vacuum_unit');
    vacGroup.position.set(0, 0, L.vacZ);
    animGroup.add(vacGroup);

    const segRadial = lodSeg(36, 20);
    const yMid = L.groundClear + L.bodyH * 0.48;

    const lowerTubGeo = makeLatheProfile([
        [0, L.groundClear],
        [L.rBody * 0.80, L.groundClear],
        [L.rBody * 0.94, L.groundClear + L.bodyH * 0.14],
        [L.rBody * 0.97, yMid],
        [0, yMid]
    ], segRadial, null, 38);
    const lowerTub = markNamedPart(makeMesh('vac_lower_tub', lowerTubGeo, matRubber));
    vacGroup.add(lowerTub);

    const upperShellGeo = makeLatheProfile([
        [0, yMid - 0.012 * S],
        [L.rBody * 0.99, yMid - 0.012 * S],
        [L.rBody, yMid + L.bodyH * 0.24],
        [L.rBody * 0.96, L.bodyTopY - 0.022 * S],
        [L.rTopFlat, L.bodyTopY],
        [0, L.bodyTopY]
    ], segRadial, null, 35);
    const upperShell = markNamedPart(makeMesh('vac_upper_shell', bakeConvexEdgeHighlight(upperShellGeo, 0.06), matBody));
    vacGroup.add(upperShell);

    const trimRingGeo = new THREE.TorusGeometry(L.rBody * 1.004, 0.011 * S, lodSeg(8, 6), segRadial);
    const trimRing = markNamedPart(makeMesh('vac_trim_ring', trimRingGeo, matMetal));
    trimRing.rotation.x = Math.PI * 0.5;
    trimRing.position.set(0, yMid + 0.002 * S, 0);
    vacGroup.add(trimRing);

    // Front spring-loaded collision bumper (+Z arc from -84 deg to +84 deg)
    const bumperPts = [];
    const rubberPts = [];
    const arcSteps = lodSeg(18, 10);
    for (let i = 0; i <= arcSteps; i++) {
        const ang = (-84 + (168 * i) / arcSteps) * (Math.PI / 180);
        const rB = L.rBody + 0.014 * S;
        const rR = L.rBody + 0.026 * S;
        bumperPts.push([Math.sin(ang) * rB, L.groundClear + L.bodyH * 0.34, Math.cos(ang) * rB]);
        rubberPts.push([Math.sin(ang) * rR, L.groundClear + L.bodyH * 0.34, Math.cos(ang) * rR]);
    }
    const bumperMesh = markNamedPart(makeMesh('vac_bumper_arc', makeTaperedTube(bumperPts, 0.028 * S, {
        profile: 'd_trim', aspect: 1.55, tubularSeg: arcSteps, radialSeg: 8, normalHint: [0, 1, 0]
    }), matBody));
    const bumperRubber = makeMesh('vac_bumper_rubber', makeTaperedTube(rubberPts, 0.010 * S, {
        profile: 'strap', aspect: 1.15, tubularSeg: arcSteps, radialSeg: 6, normalHint: [0, 1, 0]
    }), matRubber);
    vacGroup.add(bumperMesh, bumperRubber);

    // Front binocular AI obstacle avoidance sensor bay (+Z)
    const sensorBay = markNamedPart(makeMesh('vac_front_sensor_bay', makeRecessedPanel(
        0.22 * S, 0.068 * S, 0.044 * S, 0.014 * S, 0.024 * S, 0.006 * S
    ), matRubber));
    sensorBay.position.set(0, L.groundClear + L.bodyH * 0.36, L.rBody + 0.016 * S);
    const sensorGlass = makeMesh('vac_front_sensor_glass', makeRoundedBox(0.184 * S, 0.038 * S, 0.012 * S, 0.004 * S, 2, 2.5), matGlass, false);
    sensorGlass.position.set(0, L.groundClear + L.bodyH * 0.36, L.rBody + 0.036 * S);
    vacGroup.add(sensorBay, sensorGlass);

    const camGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 10);
    for (const sx of [-1, 1]) {
        const cam = makeMesh(`vac_front_cam_${sx > 0 ? 'l' : 'r'}`, camGeo, matGlow, false);
        cam.rotation.x = Math.PI * 0.5;
        cam.position.set(sx * 0.056 * S, L.groundClear + L.bodyH * 0.36, L.rBody + 0.024 * S);
        vacGroup.add(cam);

        const irWin = makeMesh(`vac_side_ir_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.026 * S, 0.072 * S, 0.004 * S, 2, 2.5), matGlass, false);
        irWin.position.set(sx * (L.rBody + 0.016 * S), L.groundClear + L.bodyH * 0.36, 0.14 * S);
        vacGroup.add(irWin);
    }
    camGeo.dispose();

    // Top deck recessed control ring, buttons & status LED
    const ctrlZ = 0.21 * S;
    const ctrlRing = makeMesh('vac_top_control_ring', makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.014 * S], [0.082 * S, 0.018 * S], [0, 0.018 * S]
    ], 24), matMetal);
    ctrlRing.position.set(0, L.bodyTopY - 0.006 * S, ctrlZ);
    vacGroup.add(ctrlRing);

    const matCtrlDecal = makeCanvasDecal('mat_vac_ctrl_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CLEAN', w * 0.5, h * 0.5, w * 0.62);
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('vac_top_panel_decal', ctrlRing, matCtrlDecal, [0.148 * S, 0.148 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: vacGroup
    });

    const btnGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, roleProfile.smoothness);
    for (const [idx, sx] of [-1, 1].entries()) {
        const btn = makeMesh(idx === 0 ? 'vac_btn_home' : 'vac_btn_spot', btnGeo, matMetal);
        btn.position.set(sx * 0.132 * S, L.bodyTopY + 0.003 * S, ctrlZ);
        vacGroup.add(btn);
    }
    btnGeo.dispose();

    // Dustbin hatch release latch & seam toward rear (-Z)
    const hatchLatch = makeMesh('vac_dustbin_latch', makeRoundedBox(0.11 * S, 0.016 * S, 0.034 * S, 0.006 * S, 2, 2.5), matMetal);
    hatchLatch.position.set(0, L.bodyTopY + 0.002 * S, -L.rTopFlat * 0.74);
    vacGroup.add(hatchLatch);

    // Rear exhaust grille & brass charging contacts (-Z back-3/4 detail)
    const exhaustBay = markNamedPart(makeMesh('vac_rear_exhaust_bay', makeRecessedPanel(
        0.24 * S, 0.072 * S, 0.042 * S, 0.014 * S, 0.022 * S, 0.006 * S
    ), matRubber));
    exhaustBay.rotation.y = Math.PI;
    exhaustBay.position.set(0, L.groundClear + L.bodyH * 0.56, -(L.rBody - 0.012 * S));
    vacGroup.add(exhaustBay);

    const finGeo = makeRoundedBox(0.20 * S, 0.008 * S, 0.016 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`vac_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, L.groundClear + L.bodyH * 0.56 + (i - 1) * 0.017 * S, -(L.rBody + 0.004 * S));
        vacGroup.add(fin);
    }
    finGeo.dispose();

    const padGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`vac_charge_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matBrass);
        pad.position.set(sx * 0.088 * S, L.groundClear + 0.034 * S, -(L.rBody - 0.006 * S));
        vacGroup.add(pad);
    }
    padGeo.dispose();

    // LiDAR spinning turret OR flush VSLAM optical sensor core
    const turretZ = -0.04 * S;
    if (hasLidarTurret) {
        const baseCollarGeo = makeLatheProfile([
            [0, 0], [L.rLidar * 1.06, 0], [L.rLidar * 0.98, 0.026 * S], [0, 0.026 * S]
        ], 28);
        const lidarBase = markNamedPart(makeMesh('lidar_turret_base', baseCollarGeo, matMetal));
        lidarBase.position.set(0, L.bodyTopY - 0.008 * S, turretZ);
        vacGroup.add(lidarBase);

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLidar * 1.04, 0], [L.rLidar * 1.04, 0.022 * S],
            [L.rLidar * 0.92, 0.036 * S], [0, 0.036 * S]
        ], 28, null, 34);
        const lidarCap = markNamedPart(makeMesh('lidar_turret_cap', bakeConvexEdgeHighlight(capGeo, 0.06), matBody));
        lidarCap.position.set(0, L.bodyTopY + L.lidarH - 0.036 * S, turretZ);
        vacGroup.add(lidarCap);

        const matLidarBadge = makeCanvasDecal('mat_lidar_top_badge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141923';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6EEF8';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LDS 360', w * 0.5, h * 0.5, w * 0.68);
        }, {
            size: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('lidar_cap_badge', lidarCap, matLidarBadge, [L.rLidar * 1.56, L.rLidar * 1.56], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: vacGroup
        });

        const pillarGeo = makeRoundedBox(0.018 * S, L.lidarH - 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        for (let i = 0; i < 3; i++) {
            const a = (i * 120 + 60) * (Math.PI / 180);
            const pil = makeMesh(`lidar_guard_pillar_${i + 1}`, pillarGeo, matMetal);
            pil.position.set(Math.sin(a) * L.rLidar * 0.94, L.bodyTopY + L.lidarH * 0.46, turretZ + Math.cos(a) * L.rLidar * 0.94);
            vacGroup.add(pil);
        }
        pillarGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', vacGroup, [0, L.bodyTopY + L.lidarH * 0.44, turretZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rotorDrum = makeMesh('lidar_rotor_drum', new THREE.CylinderGeometry(L.rLidar * 0.68, L.rLidar * 0.68, L.lidarH * 0.48, 16), matRubber);
        const laserEye = makeMesh('lidar_laser_emitter', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.028 * S, 12), matGlow, false);
        laserEye.rotation.x = Math.PI * 0.5;
        laserEye.position.set(0, 0, L.rLidar * 0.66);
        const laserRx = makeMesh('lidar_laser_receiver', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 12), matMetal);
        laserRx.rotation.x = Math.PI * 0.5;
        laserRx.position.set(0.036 * S, 0, L.rLidar * 0.64);
        corePivot.add(rotorDrum, laserEye, laserRx);
    } else {
        const vslamRing = markNamedPart(makeMesh('vac_vslam_ring', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.012 * S], [0.092 * S, 0.018 * S], [0, 0.018 * S]
        ], 24), matMetal));
        vslamRing.position.set(0, L.bodyTopY - 0.005 * S, turretZ);
        vacGroup.add(vslamRing);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', vacGroup, [0, L.bodyTopY + 0.014 * S, turretZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const vslamHalo = makeMesh('vac_vslam_halo', new THREE.TorusGeometry(0.068 * S, 0.009 * S, 8, 24), matGlow, false);
        vslamHalo.rotation.x = Math.PI * 0.5;
        const vslamLens = makeMesh('vac_vslam_lens', new THREE.SphereGeometry(0.044 * S, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
        corePivot.add(vslamHalo, vslamLens);
    }

    // Undercarriage: spring-damped rubber drive wheels & front caster touching y = 0
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.86, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.32], [L.rWheel, L.wheelW * 0.32],
        [L.rWheel * 0.86, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 20);
    const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.54, L.rWheel * 0.54, L.wheelW + 0.008 * S, 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wheel = markNamedPart(makeMesh(`vac_wheel_${tag}`, wheelGeo, matTire));
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(sx * L.rBody * 0.66, L.rWheel, -0.02 * S);
        const hub = makeMesh(`vac_hub_${tag}`, hubGeo, matMetal);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(sx * L.rBody * 0.66, L.rWheel, -0.02 * S);
        vacGroup.add(wheel, hub);
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    const casterHousing = makeMesh('vac_caster_housing', new THREE.CylinderGeometry(0.036 * S, 0.032 * S, 0.028 * S, 12), matMetal);
    casterHousing.position.set(0, L.groundClear + 0.004 * S, L.rBody * 0.70);
    const casterBall = makeMesh('vac_caster_ball', new THREE.SphereGeometry(L.rCaster, 12, 10), matRubber);
    casterBall.position.set(0, L.rCaster, L.rBody * 0.70);
    vacGroup.add(casterHousing, casterBall);

    // Twin spinning corner sweeper brushes (ring_1_pivot & ring_2_pivot)
    const armGeo = makeTaperedTube([
        [0, 0, 0], [0.075 * S, -0.004 * S, 0.018 * S], [0.155 * S, -0.008 * S, 0.048 * S]
    ], [0.009 * S, 0.007 * S, 0.004 * S], { tubularSeg: 8, radialSeg: 6 });
    const hubCapGeo = new THREE.CylinderGeometry(L.rBrushHub, L.rBrushHub * 0.85, 0.024 * S, 12);
    for (const [idx, sx] of [1, -1].entries()) {
        const pivotName = idx === 0 ? 'ring_1_pivot' : 'ring_2_pivot';
        const tag = sx > 0 ? 'l' : 'r';
        const brushPivot = markNamedPart(mountPivotAtLocal(pivotName, vacGroup, [
            sx * L.rBody * 0.62, 0.024 * S, L.rBody * 0.54
        ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: sx * 90, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        brushPivot.add(makeMesh(`brush_${tag}_hub`, hubCapGeo, matMetal));
        for (let b = 0; b < 3; b++) {
            const arm = makeMesh(`brush_${tag}_arm_${b + 1}`, armGeo, matRubber);
            arm.rotation.y = (b * 120 + (sx > 0 ? 15 : -15)) * (Math.PI / 180);
            brushPivot.add(arm);
        }
    }
    armGeo.dispose();
    hubCapGeo.dispose();

    // Optional Auto-Empty Charging Dock Tower
    let dockGroup = null;
    if (hasDockStation) {
        dockGroup = makeGroup('dock_station');
        animGroup.add(dockGroup);

        const dockBase = markNamedPart(makeMesh('dock_ramp_plinth', makeRoundedBox(
            L.dockBaseW, L.dockBaseH, L.dockBaseD, 0.010 * S, 2, roleProfile.smoothness
        ), matRubber));
        dockBase.position.set(0, L.dockBaseH * 0.5, L.dockBaseZ);
        dockGroup.add(dockBase);

        const dockTower = markNamedPart(makeMesh('dock_tower_body', bakeConvexEdgeHighlight(makeRoundedBox(
            L.dockW, L.dockTowerH, L.dockTowerD, 0.055 * S, 3, 2.6, 0.94
        ), 0.05), matDock));
        dockTower.position.set(0, L.dockBaseH + L.dockTowerH * 0.5 - 0.008 * S, L.dockTowerZ);
        dockGroup.add(dockTower);

        const dockLid = markNamedPart(makeMesh('dock_top_lid', makeRoundedBox(
            L.dockW * 0.92, 0.036 * S, L.dockTowerD * 0.92, 0.014 * S, 2, 2.6
        ), matBody));
        dockLid.position.set(0, L.dockBaseH + L.dockTowerH + 0.006 * S, L.dockTowerZ);
        const dockLidTrim = makeMesh('dock_lid_trim', makeRoundedBox(
            L.dockW * 0.95, 0.014 * S, L.dockTowerD * 0.95, 0.006 * S, 2, 2.5
        ), matMetal);
        dockLidTrim.position.set(0, L.dockBaseH + L.dockTowerH - 0.010 * S, L.dockTowerZ);
        dockGroup.add(dockLid, dockLidTrim);

        // Front fluted vertical slats & glowing status bar
        const frontZ = L.dockTowerZ + L.dockTowerD * 0.5;
        const slatGeo = makeRoundedBox(0.018 * S, L.dockTowerH * 0.58, 0.016 * S, 0.005 * S, 2, 2.4);
        for (let i = -2; i <= 2; i++) {
            const slat = makeMesh(`dock_front_slat_${i + 3}`, slatGeo, matMetal);
            slat.position.set(i * 0.072 * S, L.dockBaseH + L.dockTowerH * 0.52, frontZ + 0.004 * S);
            dockGroup.add(slat);
        }
        slatGeo.dispose();

        const dockLed = markNamedPart(makeMesh('dock_status_led', makeRoundedBox(
            0.14 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.4
        ), matGlow, false));
        dockLed.position.set(0, L.dockBaseH + L.dockTowerH * 0.86, frontZ + 0.004 * S);
        dockGroup.add(dockLed);

        // Lower docking IR beacon & brass charging terminals
        const dockBay = makeMesh('dock_charge_bay', makeRecessedPanel(
            0.30 * S, 0.14 * S, 0.044 * S, 0.016 * S, 0.022 * S, 0.006 * S
        ), matRubber);
        dockBay.position.set(0, L.dockBaseH + 0.095 * S, frontZ - 0.008 * S);
        dockGroup.add(dockBay);

        const pinGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.032 * S, 0.005 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`dock_charge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            pin.position.set(sx * 0.088 * S, L.groundClear + 0.034 * S, frontZ + 0.006 * S);
            dockGroup.add(pin);
        }
        pinGeo.dispose();

        // Rear service vent & power inlet (-Z back-3/4 detail)
        const rearVent = makeMesh('dock_rear_vent', makeRecessedPanel(
            0.30 * S, 0.22 * S, 0.038 * S, 0.018 * S, 0.020 * S, 0.006 * S
        ), matRubber);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.dockBaseH + L.dockTowerH * 0.34, L.dockTowerZ - L.dockTowerD * 0.5 + 0.008 * S);
        dockGroup.add(rearVent);

        const matDockPlaque = makeCanvasDecal('mat_dock_telemetry_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AUTO-EMPTY', w * 0.5, h * 0.38, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('99% CHARGED', w * 0.5, h * 0.70, w - 48);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('dock_front_display', dockTower, matDockPlaque, [0.28 * S, 0.088 * S], {
            face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.14 * S], parent: dockGroup
        });
    }

    const labelY = hasDockStation
        ? L.dockBaseH + L.dockTowerH + 0.14 * S
        : L.bodyTopY + (hasLidarTurret ? L.lidarH : 0.04 * S) + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, L.vacZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(vacGroup, { name: 'col_vacuum_body', type: 'box', parentNode: animGroup, layer: 'prop' });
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