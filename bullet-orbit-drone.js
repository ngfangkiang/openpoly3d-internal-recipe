// Asset: bullet_orbit_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (locked)
// Modular tactical hovering orbit drone with spinning bullet-pod halo, belly turret, and rear ion turbine.

export const meta = {
    id: 'bullet_orbit_drone',
    name: 'Bullet Orbit Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'hover_drone'],
    sceneTags: ['drone', 'orbit', 'bullet', 'turret', 'scifi', 'space', 'combat', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_stealth', 'hazard_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        ringRadius: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOrbitShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Quad-Orbit',
            values: { colorway: 'vanguard_white', accentColor: '', podCount: 4, ringRadius: 1.0, hasOrbitShields: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tri-Scout',
            values: { colorway: 'tactical_stealth', accentColor: '', podCount: 3, ringRadius: 0.85, hasOrbitShields: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hex-Barrage',
            values: { colorway: 'hazard_gold', accentColor: '', podCount: 6, ringRadius: 1.15, hasOrbitShields: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overcharge Drone',
            values: { colorway: 'tactical_stealth', accentColor: '#00E5FF', podCount: 4, ringRadius: 1.05, hasOrbitShields: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Penta-Striker',
            values: { colorway: 'hazard_gold', accentColor: '#FF3B6B', podCount: 5, ringRadius: 0.95, hasOrbitShields: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_laser_relay', 'autonomous_ammo_crate', 'shield_generator_pylon', 'recon_hover_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_stealth', 'hazard_gold'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podCount = clampInt(options.podCount, 3, 6, 4);
    const ringRadiusMult = clamp(options.ringRadius, 0.85, 1.2, 1.0);
    const hasOrbitShields = options.hasOrbitShields !== undefined ? Boolean(options.hasOrbitShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podCount, ringRadius: ringRadiusMult, hasOrbitShields, nightMode, scale: S });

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
        vanguard_white: { armor: '#DCE4EC', ring: '#2F6FD6', trim: '#2E333B', metal: '#9AA8B8', brass: '#D4A24C', glow: '#00E5FF' },
        tactical_stealth: { armor: '#3A414A', ring: '#525964', trim: '#22262E', metal: '#8C98A6', brass: '#C9963E', glow: '#FF3B6B' },
        hazard_gold: { armor: '#E2A83B', ring: '#3A414A', trim: '#252932', metal: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        podCount,
        hasOrbitShields,
        rCore: 0.30 * S,
        coreH: 0.44 * S,
        rBearing: 0.315 * S,
        rRing: 0.62 * ringRadiusMult * S,
        ringTubeW: 0.068 * S,
        ringTubeH: 0.058 * S,
        rPod: 0.072 * S,
        podLen: 0.25 * S,
        rEye: 0.095 * S,
        rFan: 0.11 * S,
        turretY: -0.25 * S,
        recoilStroke: 0.065 * S
    });

    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.10,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matRing = makeMat('mat_drone_ring', 'primary_surface', {
        color: pal.ring,
        roughness: 0.36,
        metalness: 0.22,
        aoAxis: 'radial_y',
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matFan = makeMat('mat_drone_fan', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        aoAxis: 'radial_y',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_ring) matByName.mat_drone_ring.color.set(p.ring);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_brass) matByName.mat_drone_brass.color.set(p.brass);
        if (matByName.mat_drone_fan) matByName.mat_drone_fan.color.set(p.metal);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.35);
            setNightEmissive(matByName.mat_drone_glow, g, 1.55);
        }
    });

    // 1. Single Primary Structural Root (Hovering Prismatic Bob)
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'hover_chassis',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.85 }
    }));

    // 2. Central Armored Core Hull (Watertight Lathe Profile + Top/Bottom Caps)
    const coreProfile = [
        [0, -0.22 * S],
        [0.14 * S, -0.22 * S],
        [0.24 * S, -0.17 * S],
        [0.29 * S, -0.09 * S],
        [0.26 * S, -0.045 * S],
        [0.26 * S, 0.045 * S],
        [0.30 * S, 0.095 * S],
        [0.25 * S, 0.18 * S],
        [0.16 * S, 0.22 * S],
        [0, 0.22 * S]
    ];
    const coreHull = markNamedPart(makeMesh('drone_core_hull', makeLatheProfile(coreProfile, 20), matArmor));
    chassisPivot.add(coreHull);

    const crownCapGeo = makeLatheProfile([
        [0, 0.205 * S],
        [0.175 * S, 0.205 * S],
        [0.16 * S, 0.245 * S],
        [0.135 * S, 0.255 * S],
        [0, 0.255 * S]
    ], 16);
    const crownCap = markNamedPart(makeMesh('drone_crown_cap', crownCapGeo, matTrim));
    chassisPivot.add(crownCap);
    crownCapGeo.dispose();

    // Top-Down Targeting Emblem Decal (Circular Clip)
    const matCrownDecal = makeCanvasDecal('mat_drone_crown_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.16, h * 0.5 + Math.sin(ang) * h * 0.16);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBIT-01', w * 0.5, h * 0.5, w * 0.56);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('drone_crown_emblem', crownCap, matCrownDecal, [0.22 * S, 0.22 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: chassisPivot
    });

    // Front Armored Brow & Recessed Optical Sensor Bay (+Z)
    const frontBrow = markNamedPart(makeMesh(
        'drone_front_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.16 * S, 0.12 * S, 0.025 * S, 2, 2.4)),
        matArmor
    ));
    frontBrow.position.set(0, 0.11 * S, 0.24 * S);
    chassisPivot.add(frontBrow);

    const opticBay = markNamedPart(makeMesh(
        'drone_optic_bay',
        makeRecessedPanel(0.20 * S, 0.11 * S, 0.06 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    opticBay.position.set(0, 0.105 * S, 0.295 * S);
    chassisPivot.add(opticBay);

    const opticRingGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 16);
    const opticRing = makeMesh('drone_optic_bezel', opticRingGeo, matBrass);
    opticRing.position.set(0, 0.105 * S, 0.308 * S);
    chassisPivot.add(opticRing);
    opticRingGeo.dispose();

    const opticCoreGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);
    const opticCore = markNamedPart(makeMesh('drone_optic_core', opticCoreGeo, matGlow, false));
    opticCore.scale.set(1, 1, 0.6);
    opticCore.position.set(0, 0.105 * S, 0.302 * S);
    chassisPivot.add(opticCore);
    opticCoreGeo.dispose();

    const opticDomeGeo = new THREE.SphereGeometry(0.045 * S, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    opticDomeGeo.rotateX(Math.PI * 0.5);
    const opticDome = makeMesh('drone_optic_glass', opticDomeGeo, matGlass, false);
    opticDome.position.set(0, 0.105 * S, 0.305 * S);
    chassisPivot.add(opticDome);
    opticDomeGeo.dispose();

    // Front Hazard Stencil Decal on Upper Brow
    const matUnitDecal = makeCanvasDecal('mat_drone_unit_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 4; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(22 + i * 24, 18);
            ctx2d.lineTo(36 + i * 24, 18);
            ctx2d.lineTo(26 + i * 24, h - 18);
            ctx2d.lineTo(12 + i * 24, h - 18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOD-7', w - 24, h * 0.52, w * 0.52);
    }, { width: 256, height: 96 });
    mountSurfaceDecal('drone_front_stencil', frontBrow, matUnitDecal, [0.16 * S, 0.045 * S], {
        face: '+y',
        offsetUV: [0, 0.01 * S],
        surfaceOffset: 0.0045 * S,
        parent: chassisPivot
    });

    // Rear Thruster Shroud, Cooling Fins & Spinning Ion Turbine (-Z Back-3/4 Polish)
    const rearHousing = markNamedPart(makeMesh(
        'drone_rear_thruster_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.18 * S, 0.14 * S, 0.025 * S, 2, 2.4)),
        matTrim
    ));
    rearHousing.position.set(0, 0.08 * S, -0.24 * S);
    chassisPivot.add(rearHousing);

    const nozzleProfile = [
        [0.095 * S, 0],
        [0.125 * S, 0],
        [0.115 * S, 0.07 * S],
        [0.092 * S, 0.07 * S],
        [0.085 * S, 0.015 * S],
        [0, 0.015 * S]
    ];
    const nozzleGeo = makeLatheProfile(nozzleProfile, 16);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const rearNozzle = markNamedPart(makeMesh('drone_rear_nozzle', nozzleGeo, matMetal));
    rearNozzle.position.set(0, 0.08 * S, -0.30 * S);
    chassisPivot.add(rearNozzle);
    nozzleGeo.dispose();

    const thrusterCoreGeo = new THREE.CylinderGeometry(0.068 * S, 0.068 * S, 0.024 * S, 12);
    thrusterCoreGeo.rotateX(Math.PI * 0.5);
    const thrusterCore = makeMesh('drone_thruster_glow_core', thrusterCoreGeo, matGlow, false);
    thrusterCore.position.set(0, 0.08 * S, -0.32 * S);
    chassisPivot.add(thrusterCore);
    thrusterCoreGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, 0.08 * S, -0.338 * S], {
        role: 'exhaust_turbine',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 96, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.026 * S, 10);
    fanHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('drone_fan_hub', fanHubGeo, matBrass));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.022 * S, 0.075 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`drone_fan_blade_${b + 1}`, bladeGeo, matFan);
        blade.position.set(Math.cos(ang) * 0.052 * S, Math.sin(ang) * 0.052 * S, 0);
        blade.rotation.set(0.28, 0, ang - Math.PI * 0.5);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.024 * S, 0.14 * S, 0.075 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`drone_rear_heatfin_${sx > 0 ? 'l' : 'r'}`, rearFinGeo, matArmor);
        fin.position.set(sx * 0.155 * S, 0.11 * S, -0.23 * S);
        fin.rotation.z = -sx * 0.18;
        chassisPivot.add(fin);
    }
    rearFinGeo.dispose();

    // Hero Asymmetry: Dorsal Left Comms Antenna + Right Side Telemetry Pod
    const antBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.035 * S], [0.02 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const antBase = makeMesh('drone_antenna_base', antBaseGeo, matMetal);
    antBase.position.set(0.115 * S, 0.22 * S, -0.06 * S);
    chassisPivot.add(antBase);
    antBaseGeo.dispose();

    const antMastGeo = new THREE.CylinderGeometry(0.009 * S, 0.015 * S, 0.20 * S, 8);
    const antMast = makeMesh('drone_antenna_mast', antMastGeo, matMetal);
    antMast.position.set(0.125 * S, 0.34 * S, -0.07 * S);
    antMast.rotation.set(-0.12, 0, -0.10);
    chassisPivot.add(antMast);
    antMastGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const antTip = makeMesh('drone_antenna_beacon', antTipGeo, matGlow, false);
    antTip.position.set(0.135 * S, 0.44 * S, -0.082 * S);
    chassisPivot.add(antTip);
    antTipGeo.dispose();

    const telemPod = makeMesh(
        'drone_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.095 * S, 0.15 * S, 0.016 * S, 2, 2.4)),
        matTrim
    );
    telemPod.position.set(-0.24 * S, 0.135 * S, 0.03 * S);
    telemPod.rotation.z = 0.22;
    chassisPivot.add(telemPod);

    const telemLedGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.07 * S, 0.004 * S, 1, 2.2);
    const telemLed = makeMesh('drone_telemetry_led', telemLedGeo, matGlow, false);
    telemLed.position.set(-0.278 * S, 0.142 * S, 0.03 * S);
    telemLed.rotation.z = 0.22;
    chassisPivot.add(telemLed);
    telemLedGeo.dispose();

    // 3. Equatorial Spinning Energy Core (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.278 * S, 0.022 * S, 10, 24);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('drone_energy_core_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    const emitterGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.042 * S, 0.008 * S, 1, 2.4);
    for (let e = 0; e < 4; e++) {
        const ang = (e / 4) * Math.PI * 2 + Math.PI * 0.25;
        const em = makeMesh(`drone_core_emitter_${e + 1}`, emitterGeo, matBrass);
        em.position.set(Math.cos(ang) * 0.285 * S, 0, Math.sin(ang) * 0.285 * S);
        em.rotation.y = -ang;
        corePivot.add(em);
    }
    emitterGeo.dispose();

    // 4. Spinning Bullet Orbit Ring (`ring_outer_pivot`)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', chassisPivot, [0, 0, 0], {
        role: 'orbit_ring',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central Bearing Collar on Orbit Ring (Bridges Pylons into Core Waist)
    const bearingProfile = [
        [0.295 * S, -0.036 * S],
        [L.rBearing, -0.036 * S],
        [L.rBearing + 0.015 * S, -0.022 * S],
        [L.rBearing + 0.015 * S, 0.022 * S],
        [L.rBearing, 0.036 * S],
        [0.295 * S, 0.036 * S]
    ];
    ringOuterPivot.add(makeMesh('drone_orbit_bearing_collar', makeLatheProfile(bearingProfile, 20), matMetal));

    // Main Chamfered Orbital Halo Ring
    const rIn = L.rRing - L.ringTubeW * 0.5;
    const rOut = L.rRing + L.ringTubeW * 0.5;
    const hHalf = L.ringTubeH * 0.5;
    const haloProfile = [
        [rIn, -hHalf * 0.65],
        [rIn + 0.012 * S, -hHalf],
        [rOut - 0.012 * S, -hHalf],
        [rOut, -hHalf * 0.65],
        [rOut, hHalf * 0.65],
        [rOut - 0.012 * S, hHalf],
        [rIn + 0.012 * S, hHalf],
        [rIn, hHalf * 0.65],
        [rIn, -hHalf * 0.65]
    ];
    const orbitHalo = markNamedPart(makeMesh('drone_orbit_halo_ring', makeLatheProfile(haloProfile, 32), matRing));
    ringOuterPivot.add(orbitHalo);

    const haloAccentGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 32);
    haloAccentGeo.rotateX(Math.PI * 0.5);
    const haloAccentTop = makeMesh('drone_orbit_accent_top', haloAccentGeo, matGlow, false);
    haloAccentTop.position.y = hHalf + 0.002 * S;
    ringOuterPivot.add(haloAccentTop);
    haloAccentGeo.dispose();

    // Shared Bullet Pod Geometries (Warhead, Casing, Tail Cap, Barrel Shroud)
    const bulletNoseGeo = makeLatheProfile([
        [0, 0],
        [L.rPod * 0.86, 0],
        [L.rPod * 0.86, 0.055 * S],
        [L.rPod * 0.66, 0.115 * S],
        [L.rPod * 0.28, 0.155 * S],
        [0, 0.17 * S]
    ], 14);
    bulletNoseGeo.rotateX(Math.PI * 0.5);

    const podShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPod * 2.15, L.rPod * 1.95, L.podLen * 0.62, 0.016 * S, 2, 2.4));
    const podBandGeo = new THREE.CylinderGeometry(L.rPod * 0.90, L.rPod * 0.90, 0.022 * S, 12);
    podBandGeo.rotateX(Math.PI * 0.5);
    const podTailGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rPod * 0.52, -0.055 * S],
        [L.rPod * 0.78, -0.015 * S],
        [L.rPod * 0.78, 0.01 * S],
        [0, 0.01 * S]
    ], 12);
    podTailGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.podCount; i++) {
        const ang = (i / L.podCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        // Radial Bearing Pylon connecting central bearing collar to outer halo ring
        makeStrutBetween(
            `drone_orbit_pylon_${i + 1}`,
            [cosA * (L.rBearing - 0.01 * S), 0, sinA * (L.rBearing - 0.01 * S)],
            [cosA * (rIn + 0.015 * S), 0, sinA * (rIn + 0.015 * S)],
            [0.022 * S, 0.018 * S],
            matMetal,
            { embed: 0.016 * S, radialSeg: 8, parent: ringOuterPivot }
        );

        // Orbiting Bullet Pod Group mounted tangentially on outer halo ring
        const podGroup = new THREE.Group();
        podGroup.name = `drone_bullet_pod_${i + 1}`;
        podGroup.position.set(cosA * (L.rRing + 0.032 * S), 0, sinA * (L.rRing + 0.032 * S));
        // Point bullet nose along tangent of orbital motion
        podGroup.rotation.y = -ang;
        ringOuterPivot.add(podGroup);

        const shroud = makeMesh(`drone_pod_shroud_${i + 1}`, podShroudGeo, matArmor);
        shroud.position.set(0, 0, -0.02 * S);
        podGroup.add(shroud);

        const nose = makeMesh(`drone_pod_bullet_${i + 1}`, bulletNoseGeo, matBrass);
        nose.position.set(0, 0, 0.042 * S);
        podGroup.add(nose);

        const band = makeMesh(`drone_pod_charge_${i + 1}`, podBandGeo, matGlow, false);
        band.position.set(0, 0, 0.056 * S);
        podGroup.add(band);

        const tail = makeMesh(`drone_pod_tail_${i + 1}`, podTailGeo, matTrim);
        tail.position.set(0, 0, -0.095 * S);
        podGroup.add(tail);

        // Optional Curved Armored Orbit Shield Vanes between Bullet Pods (Structure Knob)
        if (L.hasOrbitShields) {
            const midAng = ang + Math.PI / L.podCount;
            const mCos = Math.cos(midAng);
            const mSin = Math.sin(midAng);
            const shieldGeo = makeCurvedPatch(0.22 * S, 0.10 * S, 0.018 * S, 0.35, 0.08, { segX: 8, segY: 4, oval: 0.15 });
            const shield = makeMesh(`drone_orbit_shield_${i + 1}`, shieldGeo, matArmor);
            shield.position.set(mCos * (L.rRing + 0.055 * S), 0, mSin * (L.rRing + 0.055 * S));
            shield.rotation.y = Math.atan2(mCos, mSin);
            ringOuterPivot.add(shield);
            shieldGeo.dispose();

            makeStrutBetween(
                `drone_shield_bracket_${i + 1}`,
                [mCos * (L.rRing + 0.005 * S), 0, mSin * (L.rRing + 0.005 * S)],
                [mCos * (L.rRing + 0.055 * S), 0, mSin * (L.rRing + 0.055 * S)],
                0.015 * S,
                matTrim,
                { embed: 0.014 * S, radialSeg: 8, parent: ringOuterPivot }
            );
        }
    }
    bulletNoseGeo.dispose();
    podShroudGeo.dispose();
    podBandGeo.dispose();
    podTailGeo.dispose();

    // 5. Underside Belly Auto-Cannon Turret (`turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot`)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, 0.045 * S],
        [0.14 * S, 0.045 * S],
        [0.14 * S, 0.005 * S],
        [0.11 * S, -0.025 * S],
        [0, -0.025 * S]
    ], 16);
    turretYawPivot.add(makeMesh('drone_turret_slew_base', slewRingGeo, matTrim));
    slewRingGeo.dispose();

    const yokeGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.08 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`drone_turret_cheek_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matMetal);
        cheek.position.set(sx * 0.072 * S, -0.05 * S, 0);
        turretYawPivot.add(cheek);
    }
    yokeGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, -0.078 * S, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-20, 35] }
    }));

    const breech = markNamedPart(makeMesh(
        'drone_turret_breech',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.085 * S, 0.16 * S, 0.016 * S, 2, 2.4)),
        matArmor
    ));
    breech.position.set(0, 0, 0.02 * S);
    barrelPitchPivot.add(breech);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.09 * S], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.022 * S, -0.02 * S],
        [0.022 * S, 0.14 * S],
        [0.028 * S, 0.145 * S],
        [0.028 * S, 0.175 * S],
        [0.018 * S, 0.175 * S],
        [0.018 * S, 0.155 * S],
        [0, 0.155 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const barrel = makeMesh(`drone_cannon_barrel_${sx > 0 ? 'l' : 'r'}`, barrelGeo, matMetal);
        barrel.position.set(sx * 0.032 * S, 0, 0);
        recoilPivot.add(barrel);
    }
    barrelGeo.dispose();

    const barrelClamp = makeMesh('drone_barrel_clamp', makeRoundedBox(0.10 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.4), matBrass);
    barrelClamp.position.set(0, 0, 0.085 * S);
    recoilPivot.add(barrelClamp);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.185 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', chassisPivot, [0, 0.08 * S, -0.365 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('status_beacon', chassisPivot, [0.135 * S, 0.465 * S, -0.082 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(coreHull, { name: 'col_drone_core', type: 'sphere', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(orbitHalo, { name: 'col_orbit_ring', type: 'box', parentNode: ringOuterPivot, layer: 'mechanism' });
    addAutoCollider(breech, { name: 'col_belly_turret', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}