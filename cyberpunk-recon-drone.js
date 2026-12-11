// Asset: cyberpunk_recon_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Quad-rotor cyberpunk recon drone with concentric ducted rotors, lidar spinner, and articulated gimbal.

export const meta = {
    id: 'cyberpunk_recon_drone',
    name: 'Cyberpunk Recon Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'aerial_recon', 'turret_gimbal', 'pipe_ports'],
    sceneTags: ['cyberpunk', 'drone', 'quadcopter', 'recon', 'scifi', 'neon', 'machinery', 'rotor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo', options: ['neo_tokyo', 'arasaka_crimson', 'ghost_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorBlades: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasScannerPod: { type: 'boolean', group: 'structure', default: true },
        hasShroudGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neo-Tokyo Recon', values: { colorway: 'neo_tokyo', accentColor: '', rotorBlades: 3, hasScannerPod: true, hasShroudGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Micro Frame', values: { colorway: 'ghost_chrome', accentColor: '', rotorBlades: 2, hasScannerPod: false, hasShroudGuards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Blade Enforcer', values: { colorway: 'arasaka_crimson', accentColor: '', rotorBlades: 4, hasScannerPod: true, hasShroudGuards: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Patrol Neon', values: { colorway: 'neo_tokyo', accentColor: '#00E5FF', rotorBlades: 3, hasScannerPod: true, hasShroudGuards: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Rotor Interceptor', values: { colorway: 'arasaka_crimson', accentColor: '#FF9E2C', rotorBlades: 4, hasScannerPod: true, hasShroudGuards: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyberpunk_charging_dock', 'cyberpunk_turret_sentry', 'cyberpunk_hover_courier', 'cyberpunk_relay_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo', 'arasaka_crimson', 'ghost_chrome'], 'neo_tokyo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorBlades = clampInt(options.rotorBlades, 2, 4, 3);
    const hasScannerPod = options.hasScannerPod !== undefined ? Boolean(options.hasScannerPod) : true;
    const hasShroudGuards = options.hasShroudGuards !== undefined ? Boolean(options.hasShroudGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorBlades, hasScannerPod, hasShroudGuards, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_tokyo: { armor: '#2E3440', carbon: '#1F242D', metal: '#B8C4D0', trim: '#D4A24C', rubber: '#181B20', glow: '#00E5FF', glowAlt: '#FF3B6B' },
        arasaka_crimson: { armor: '#8F2432', carbon: '#22252C', metal: '#9AA6B4', trim: '#D8A848', rubber: '#191B1F', glow: '#FF3B6B', glowAlt: '#FF9E2C' },
        ghost_chrome: { armor: '#DCE4EC', carbon: '#3A414A', metal: '#C6D2DE', trim: '#525964', rubber: '#23272E', glow: '#00E5FF', glowAlt: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullY: 0.44 * S,
        hullW: 0.56 * S,
        hullH: 0.28 * S,
        hullD: 0.82 * S,
        skidX: 0.28 * S,
        skidLen: 0.72 * S,
        rSkid: 0.026 * S,
        boomX: 0.56 * S,
        boomZFront: 0.48 * S,
        boomZRear: -0.46 * S,
        motorY: 0.08 * S,
        rMotor: 0.072 * S,
        rRotor: 0.245 * S,
        rShroud: 0.278 * S,
        rLidar: 0.086 * S,
        rLens: 0.056 * S,
        gimbalY: -0.15 * S,
        gimbalZ: 0.16 * S,
        recoilStroke: 0.03 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matCarbon = makeMat('mat_drone_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.56, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_drone_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.carbon, roughness: 0.22, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matLidarSpin = makeMat('mat_drone_lidar_spin', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_drone_lens', 'glass_clear', {
        color: '#7DD3FC', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlowAlt = makeMat('mat_drone_glow_alt', 'emissive_core', {
        color: pal.glowAlt, roughness: 0.14, metalness: 0.08,
        emissive: pal.glowAlt, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.glowAlt, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glowAlt, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_carbon) matByName.mat_drone_carbon.color.set(p.carbon);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_brass) matByName.mat_drone_brass.color.set(p.trim);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.carbon);
        if (matByName.mat_drone_lidar_spin) matByName.mat_drone_lidar_spin.color.set(p.metal);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.35);
            setNightEmissive(matByName.mat_drone_glow, g, 1.55);
        }
        if (matByName.mat_drone_glow_alt) {
            matByName.mat_drone_glow_alt.color.set(p.glowAlt);
            setDayEmissive(matByName.mat_drone_glow_alt, p.glowAlt, 0.30);
            setNightEmissive(matByName.mat_drone_glow_alt, p.glowAlt, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hullY, 0], {
        role: 'drone_chassis', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.14 * S] },
        idleMotion: { bobAmpMeters: 0, bobHz: 0 }
    }));

    const sRear = [[-0.20 * S, -0.10 * S], [0.20 * S, -0.10 * S], [0.24 * S, 0.01 * S], [0.18 * S, 0.12 * S], [-0.18 * S, 0.12 * S], [-0.24 * S, 0.01 * S]];
    const sMid = [[-0.24 * S, -0.13 * S], [0.24 * S, -0.13 * S], [0.28 * S, 0.02 * S], [0.21 * S, 0.15 * S], [-0.21 * S, 0.15 * S], [-0.28 * S, 0.02 * S]];
    const sFront = [[-0.17 * S, -0.10 * S], [0.17 * S, -0.10 * S], [0.21 * S, 0.00 * S], [0.15 * S, 0.10 * S], [-0.15 * S, 0.10 * S], [-0.21 * S, 0.00 * S]];
    const sNose = [[-0.10 * S, -0.06 * S], [0.10 * S, -0.06 * S], [0.12 * S, 0.00 * S], [0.09 * S, 0.06 * S], [-0.09 * S, 0.06 * S], [-0.12 * S, 0.00 * S]];

    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, -L.hullD * 0.50], [0, 0, -L.hullD * 0.16], [0, 0, L.hullD * 0.24], [0, -0.01 * S, L.hullD * 0.50]],
        [
            { t: 0.0, profile: sRear },
            { t: 0.34, profile: sMid },
            { t: 0.74, profile: sFront },
            { t: 1.0, profile: sNose }
        ],
        { tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    ));
    const mainHull = markNamedPart(makeMesh('drone_main_hull', hullGeo, matArmor));
    chassisPivot.add(mainHull);

    const dorsalSpine = markNamedPart(makeMesh(
        'drone_dorsal_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.085 * S, 0.52 * S, 0.024 * S, 2, smoothVal)),
        matCarbon
    ));
    dorsalSpine.position.set(0, 0.145 * S, -0.04 * S);
    chassisPivot.add(dorsalSpine);

    const bellyPlate = makeMesh(
        'drone_belly_plate',
        makeRoundedBox(0.36 * S, 0.055 * S, 0.56 * S, 0.016 * S, 2, smoothVal),
        matCarbon
    );
    bellyPlate.position.set(0, -0.125 * S, -0.02 * S);
    chassisPivot.add(bellyPlate);

    const noseVisorBay = markNamedPart(makeMesh(
        'drone_nose_visor_bay',
        makeRecessedPanel(0.24 * S, 0.11 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }),
        matCarbon
    ));
    noseVisorBay.position.set(0, -0.005 * S, L.hullD * 0.48);
    chassisPivot.add(noseVisorBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, -0.005 * S, L.hullD * 0.505], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const eyeCore = makeMesh('drone_optic_core', new THREE.SphereGeometry(0.036 * S, 12, 10), matGlow, false);
    eyeCore.scale.set(1.25, 0.72, 0.65);
    const eyeLens = makeMesh('drone_optic_lens', new THREE.SphereGeometry(0.044 * S, 12, 10), matLens, false);
    eyeLens.scale.set(1.38, 0.80, 0.58);
    eyeLens.position.set(0, 0, 0.008 * S);
    corePivot.add(eyeCore, eyeLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(
            `drone_side_intake_${tag}`,
            makeRecessedPanel(0.06 * S, 0.11 * S, 0.30 * S, 0.016 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matCarbon
        );
        intake.position.set(sgn * 0.255 * S, 0.01 * S, -0.02 * S);
        chassisPivot.add(intake);

        const trimStrip = makeMesh(
            `drone_side_neon_${tag}`,
            makeRoundedBox(0.018 * S, 0.018 * S, 0.24 * S, 0.005 * S, 1, 2.4),
            matGlow,
            false
        );
        trimStrip.position.set(sgn * 0.278 * S, 0.055 * S, -0.02 * S);
        chassisPivot.add(trimStrip);
    }

    const rearBay = makeMesh(
        'drone_rear_battery_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.15 * S, 0.14 * S, 0.022 * S, 2, smoothVal)),
        matCarbon
    );
    rearBay.position.set(0, 0.01 * S, -L.hullD * 0.52);
    chassisPivot.add(rearBay);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.025 * S], [0.042 * S, 0.075 * S], [0.032 * S, 0.075 * S], [0, 0.045 * S]
    ], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const nozzle = makeMesh(`drone_thruster_nozzle_${idx + 1}`, nozzleGeo, matMetal);
        nozzle.position.set(sgn * 0.095 * S, -0.03 * S, -L.hullD * 0.57);
        chassisPivot.add(nozzle);
        const coreRing = makeMesh(`drone_thruster_glow_${idx + 1}`, new THREE.CylinderGeometry(0.026 * S, 0.014 * S, 10), matGlowAlt, false);
        coreRing.rotation.x = Math.PI * 0.5;
        coreRing.position.set(sgn * 0.095 * S, -0.03 * S, -L.hullD * 0.625);
        chassisPivot.add(coreRing);
    }
    nozzleGeo.dispose();

    const matTopHud = makeCanvasDecal('mat_drone_top_hud', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#121722', primaryColor: glowHex, accentColor: pal.glowAlt, transparentBg: false });
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV RECON', w * 0.5, h * 0.24, w * 0.84);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.14, h * 0.72, w * 0.72, h * 0.10);
    }, { width: 256, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true });
    mountSurfaceDecal('drone_dorsal_telemetry', dorsalSpine, matTopHud, [0.22 * S, 0.18 * S], {
        face: '+y', offsetUV: [0, -0.12 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const matRearStencil = makeCanvasDecal('mat_drone_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F59E0B';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 18, h * 0.35);
            ctx2d.lineTo(i * 44 - 40, h * 0.35);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-CELL 04', w * 0.5, h * 0.78, w * 0.88);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('drone_rear_hazard', rearBay, matRearStencil, [0.24 * S, 0.08 * S], {
        face: '-z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const lidarBase = makeMesh('drone_lidar_base', makeLatheProfile([
        [0, 0], [L.rLidar * 1.12, 0], [L.rLidar * 1.05, 0.032 * S], [L.rLidar * 0.72, 0.045 * S], [0, 0.045 * S]
    ], 14), matMetal);
    lidarBase.position.set(0, 0.18 * S, -0.12 * S);
    chassisPivot.add(lidarBase);

    const lidarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, 0.232 * S, -0.12 * S], {
        role: 'lidar_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const lidarDrumGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rLidar * 0.92, -0.025 * S], [L.rLidar * 0.98, 0], [L.rLidar * 0.86, 0.042 * S], [0, 0.048 * S]
    ], 14);
    lidarPivot.add(markNamedPart(makeMesh('drone_lidar_turret', lidarDrumGeo, matLidarSpin)));
    lidarDrumGeo.dispose();
    const lidarBand = makeMesh('drone_lidar_band', new THREE.CylinderGeometry(L.rLidar * 0.99, L.rLidar * 0.99, 0.016 * S, 14), matGlow, false);
    lidarBand.position.set(0, 0.006 * S, 0);
    lidarPivot.add(lidarBand);

    const antBase = makeMesh('drone_comm_mast_base', makeRoundedBox(0.065 * S, 0.05 * S, 0.065 * S, 0.012 * S, 1, 2.4), matTrim);
    antBase.position.set(0.145 * S, 0.16 * S, -0.26 * S);
    chassisPivot.add(antBase);
    makeStrutBetween('drone_comm_whip', [0.145 * S, 0.175 * S, -0.26 * S], [0.185 * S, 0.42 * S, -0.34 * S], [0.011 * S, 0.005 * S], matMetal, { embed: 0.014 * S, radialSeg: 8, parent: chassisPivot });
    const antTip = makeMesh('drone_comm_tip', new THREE.SphereGeometry(0.016 * S, 8, 8), matGlowAlt, false);
    antTip.position.set(0.185 * S, 0.425 * S, -0.34 * S);
    chassisPivot.add(antTip);

    const cellPod = makeMesh('drone_aux_canister_r', makeLatheProfile([
        [0, -0.08 * S], [0.042 * S, -0.08 * S], [0.048 * S, -0.05 * S], [0.048 * S, 0.05 * S], [0.042 * S, 0.08 * S], [0, 0.08 * S]
    ], 12), matTrim);
    cellPod.rotation.x = Math.PI * 0.5;
    cellPod.position.set(-0.23 * S, 0.115 * S, -0.20 * S);
    chassisPivot.add(cellPod);
    const conduitGeo = makeTaperedTube(
        [[-0.22 * S, 0.11 * S, -0.27 * S], [-0.20 * S, 0.09 * S, -0.36 * S], [-0.14 * S, 0.04 * S, -0.41 * S]],
        [0.013 * S, 0.012 * S, 0.013 * S], 10, 8
    );
    chassisPivot.add(makeMesh('drone_power_conduit_r', conduitGeo, matRubber));

    const skidsGroup = makeGroup('drone_landing_skids');
    chassisPivot.add(skidsGroup);
    const skidFootY = -L.hullY + L.rSkid;
    const skidTubeGeo = makeLatheProfile([
        [0, -L.skidLen * 0.5], [L.rSkid, -L.skidLen * 0.46], [L.rSkid, L.skidLen * 0.46], [0, L.skidLen * 0.5]
    ], 10);
    skidTubeGeo.rotateX(Math.PI * 0.5);
    const footPadGeo = makeRoundedBox(0.064 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidBar = makeMesh(`drone_skid_rail_${tag}`, skidTubeGeo, matCarbon);
        skidBar.position.set(sgn * L.skidX, skidFootY + 0.010 * S, 0);
        skidsGroup.add(skidBar);

        for (const [fIdx, zPos] of [-L.skidLen * 0.34, L.skidLen * 0.34].entries()) {
            const pad = makeMesh(`drone_skid_pad_${tag}_${fIdx + 1}`, footPadGeo, matRubber);
            pad.position.set(sgn * L.skidX, skidFootY - 0.010 * S, zPos);
            skidsGroup.add(pad);
            makeStrutBetween(
                `drone_skid_strut_${tag}_${fIdx + 1}`,
                [sgn * L.skidX, skidFootY + 0.012 * S, zPos * 0.72],
                [sgn * 0.15 * S, -0.105 * S, zPos * 0.52],
                [0.018 * S, 0.022 * S],
                matMetal,
                { embed: 0.018 * S, radialSeg: 8, parent: skidsGroup }
            );
        }
    }
    skidTubeGeo.dispose();
    footPadGeo.dispose();

    const rotorMounts = [
        { key: 'fl', sx: 1, zPos: L.boomZFront, spinDir: 1 },
        { key: 'fr', sx: -1, zPos: L.boomZFront, spinDir: -1 },
        { key: 'rl', sx: 1, zPos: L.boomZRear, spinDir: -1 },
        { key: 'rr', sx: -1, zPos: L.boomZRear, spinDir: 1 }
    ];

    const motorBellGeo = makeLatheProfile([
        [0, -0.058 * S], [L.rMotor * 0.78, -0.058 * S], [L.rMotor, -0.032 * S],
        [L.rMotor, 0.036 * S], [L.rMotor * 0.76, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const bladeGeo = makeRoundedBox(L.rRotor * 0.94, 0.010 * S, 0.044 * S, 0.004 * S, 1, 2.2);
    const hubCapGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.028 * S], [0, 0.042 * S]], 10);
    const shroudGeo = hasShroudGuards ? new THREE.TorusGeometry(L.rShroud, 0.022 * S, 8, 22) : null;
    if (shroudGeo) shroudGeo.rotateX(Math.PI * 0.5);

    for (const m of rotorMounts) {
        const rootPos = [m.sx * 0.18 * S, 0.025 * S, m.zPos * 0.42];
        const tipPos = [m.sx * L.boomX, L.motorY, m.zPos];

        makeStrutBetween(`drone_boom_${m.key}`, rootPos, tipPos, [0.034 * S, 0.026 * S], matCarbon, {
            embed: 0.028 * S, radialSeg: 8, parent: chassisPivot
        });
        const collar = makeMesh(`drone_boom_collar_${m.key}`, makeRoundedBox(0.085 * S, 0.082 * S, 0.085 * S, 0.016 * S, 1, 2.4), matTrim);
        collar.position.set(m.sx * 0.24 * S, 0.036 * S, m.zPos * 0.52);
        chassisPivot.add(collar);

        const motorPod = makeMesh(`drone_motor_pod_${m.key}`, motorBellGeo, matMetal);
        motorPod.position.set(tipPos[0], tipPos[1], tipPos[2]);
        chassisPivot.add(motorPod);

        const navLed = makeMesh(`drone_nav_led_${m.key}`, new THREE.SphereGeometry(0.018 * S, 8, 6), m.zPos > 0 ? matGlow : matGlowAlt, false);
        navLed.position.set(tipPos[0], tipPos[1] - 0.058 * S, tipPos[2]);
        chassisPivot.add(navLed);

        if (hasShroudGuards && shroudGeo) {
            const shroud = makeMesh(`drone_shroud_${m.key}`, shroudGeo, matArmor);
            shroud.position.set(tipPos[0], tipPos[1] + 0.052 * S, tipPos[2]);
            chassisPivot.add(shroud);
            for (let v = 0; v < 3; v++) {
                const ang = (v * Math.PI * 2) / 3 + (m.sx > 0 ? 0.3 : -0.3);
                makeStrutBetween(
                    `drone_shroud_vane_${m.key}_${v + 1}`,
                    [tipPos[0], tipPos[1] + 0.012 * S, tipPos[2]],
                    [tipPos[0] + Math.cos(ang) * L.rShroud, tipPos[1] + 0.048 * S, tipPos[2] + Math.sin(ang) * L.rShroud],
                    0.012 * S,
                    matCarbon,
                    { embed: 0.016 * S, radialSeg: 6, parent: chassisPivot }
                );
            }
        }

        const rPivot = markNamedPart(mountPivotAtLocal(`rotor_${m.key}_pivot`, chassisPivot, [tipPos[0], tipPos[1] + 0.062 * S, tipPos[2]], {
            role: 'rotor_spin', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 180 * m.spinDir, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rPivot.add(makeMesh(`drone_rotor_hub_${m.key}`, hubCapGeo, matLidarSpin));
        for (let b = 0; b < rotorBlades; b++) {
            const ang = (b * Math.PI * 2) / rotorBlades;
            const blade = makeMesh(`drone_blade_${m.key}_${b + 1}`, bladeGeo, matRotor);
            blade.rotation.y = ang;
            blade.rotation.x = 0.14 * m.spinDir;
            blade.position.set(Math.cos(ang) * L.rRotor * 0.48, 0.012 * S, -Math.sin(ang) * L.rRotor * 0.48);
            rPivot.add(blade);
        }
    }
    motorBellGeo.dispose();
    bladeGeo.dispose();
    hubCapGeo.dispose();
    if (shroudGeo) shroudGeo.dispose();

    if (hasScannerPod) {
        const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.gimbalY, L.gimbalZ], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const yokeBase = makeMesh('drone_gimbal_yoke', makeRoundedBox(0.18 * S, 0.036 * S, 0.12 * S, 0.010 * S, 1, 2.4), matMetal);
        yokeBase.position.set(0, -0.012 * S, 0);
        yawPivot.add(yokeBase);
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`drone_gimbal_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.10 * S, 0.075 * S, 0.008 * S, 1, 2.4), matCarbon);
            cheek.position.set(sgn * 0.082 * S, -0.056 * S, 0);
            yawPivot.add(cheek);
        }

        const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, -0.082 * S, 0], {
            role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 18] }
        }));
        const camHousing = markNamedPart(makeMesh('drone_scanner_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.095 * S, 0.15 * S, 0.020 * S, 2, smoothVal)), matArmor));
        pitchPivot.add(camHousing);

        const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', pitchPivot, [0, 0, 0.075 * S], {
            role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.recoilStroke, 0] }
        }));
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rLens * 0.92, 0], [L.rLens * 0.98, 0.045 * S], [L.rLens * 0.78, 0.075 * S], [0, 0.075 * S]
        ], 14);
        barrelGeo.rotateX(Math.PI * 0.5);
        recoilPivot.add(makeMesh('drone_scanner_barrel', barrelGeo, matMetal));
        barrelGeo.dispose();

        const lensCap = makeMesh('drone_scanner_lens', new THREE.CylinderGeometry(L.rLens * 0.70, 0.012 * S, 12), matLens, false);
        lensCap.rotation.x = Math.PI * 0.5;
        lensCap.position.set(0, 0, 0.076 * S);
        const targetRing = makeMesh('drone_scanner_ring', new THREE.TorusGeometry(L.rLens * 0.76, 0.008 * S, 6, 14), matGlow, false);
        targetRing.position.set(0, 0, 0.078 * S);
        recoilPivot.add(lensCap, targetRing);

        addSocket('turret_muzzle', recoilPivot, [0, 0, 0.092 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        addSocket('turret_muzzle', chassisPivot, [0, -0.005 * S, L.hullD * 0.55], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    addSocket('port_a', chassisPivot, [-0.285 * S, 0.01 * S, -0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0.285 * S, 0.01 * S, -0.02 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx_1', chassisPivot, [-0.095 * S, -0.03 * S, -L.hullD * 0.64], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [0.095 * S, -0.03 * S, -L.hullD * 0.64], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(mainHull, { name: 'col_drone_chassis', type: 'box', parentNode: chassisPivot, pad: 0.04 * S, layer: 'mechanism' });
    addAutoCollider(skidsGroup, { name: 'col_drone_skids', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}