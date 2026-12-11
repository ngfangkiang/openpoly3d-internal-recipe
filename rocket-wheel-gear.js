// Asset: rocket_wheel_gear | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Rocket-thruster driven coaxial wheel & toothed drive gear assembly on an armored launch-pad plinth.
// Rig: rotary_mechanism (gear_pivot Z-spin, rotor_pivot Y-spin) | Sockets: port_a, port_b, thruster_fx_1/2.

export const meta = {
    id: 'rocket_wheel_gear',
    name: 'Rocket Wheel Gear',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thrusters'],
    sceneTags: ['rocket', 'wheel', 'gear', 'thruster', 'space', 'machinery', 'industrial', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_titanium', 'crimson_booster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasBoosterPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Booster Drive', values: { colorway: 'orbital_white', accentColor: '', teethCount: 12, spokeCount: 6, hasBoosterPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Tooth Wheel', values: { colorway: 'hazard_titanium', accentColor: '', teethCount: 8, spokeCount: 4, hasBoosterPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 16-Tooth Booster', values: { colorway: 'crimson_booster', accentColor: '', teethCount: 16, spokeCount: 8, hasBoosterPods: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ignition Ready', values: { colorway: 'orbital_white', accentColor: '#00E5FF', teethCount: 14, spokeCount: 6, hasBoosterPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Titanium Gear', values: { colorway: 'hazard_titanium', accentColor: '#FF9E2C', teethCount: 10, spokeCount: 6, hasBoosterPods: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_thruster_manifold', 'lunar_rover_suspension_bogie', 'launch_pad_hydraulic_clamp', 'cryo_fuel_valve_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_titanium', 'crimson_booster'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasBoosterPods = options.hasBoosterPods !== undefined ? Boolean(options.hasBoosterPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasBoosterPods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { housing: '#DCE4EC', frame: '#3A414A', gear: '#D4A24C', rim: '#B8C4D0', nozzle: '#525964', base: '#252932', tire: '#242830', glow: '#00E5FF' },
        hazard_titanium: { housing: '#4A5260', frame: '#2E333B', gear: '#E0A838', rim: '#C2CDD8', nozzle: '#3E4652', base: '#20242C', tire: '#1F232A', glow: '#FF9E2C' },
        crimson_booster: { housing: '#C93B4B', frame: '#343B44', gear: '#D8B258', rim: '#DCE4EC', nozzle: '#48505C', base: '#242830', tire: '#22262E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH: 0.18 * S,
        baseD: 1.06 * S,
        housingW: 0.92 * S,
        housingH: 0.72 * S,
        housingD: 0.50 * S,
        housingZ: -0.14 * S,
        axleY: 0.72 * S,
        gearZ: 0.30 * S,
        rGear: 0.44 * S,
        rWheel: 0.34 * S,
        rRim: 0.26 * S,
        rHub: 0.12 * S,
        rRotor: 0.20 * S,
        rPod: 0.13 * S,
        podX: 0.57 * S,
        podY: 0.76 * S,
        podZ: -0.20 * S,
        portY: 0.44 * S,
        portZ: -0.18 * S,
        gaugeX: -0.56 * S,
        gaugeY: 0.32 * S,
        gaugeZ: 0.14 * S,
        rGauge: 0.095 * S,
        bevelSeg: roleProfile.bevelSegments || 2,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBase = makeMat('mat_rwg_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_rwg_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rwg_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGear = makeMat('mat_rwg_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matWheelRim = makeMat('mat_rwg_wheel_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matWheelHub = makeMat('mat_rwg_wheel_hub', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matTire = makeMat('mat_rwg_tire', 'secondary_trim', {
        color: pal.tire, roughness: 0.84, metalness: 0.03, microKind: 'rubber', aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_rwg_rotor', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matNozzle = makeMat('mat_rwg_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_rwg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_rwg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rwg_housing) matByName.mat_rwg_housing.color.set(p.housing);
        if (matByName.mat_rwg_frame) matByName.mat_rwg_frame.color.set(p.frame);
        if (matByName.mat_rwg_gear) matByName.mat_rwg_gear.color.set(p.gear);
        if (matByName.mat_rwg_wheel_rim) matByName.mat_rwg_wheel_rim.color.set(p.rim);
        if (matByName.mat_rwg_wheel_hub) matByName.mat_rwg_wheel_hub.color.set(p.frame);
        if (matByName.mat_rwg_rotor) matByName.mat_rwg_rotor.color.set(p.gear);
        if (matByName.mat_rwg_nozzle) matByName.mat_rwg_nozzle.color.set(p.nozzle);
        if (matByName.mat_rwg_glow) {
            matByName.mat_rwg_glow.color.set(g);
            setDayEmissive(matByName.mat_rwg_glow, g, 0.32);
            setNightEmissive(matByName.mat_rwg_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh('rwg_launch_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, L.bevelSeg, L.smooth), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const skidGeo = makeRoundedBox(0.14 * S, 0.05 * S, L.baseD * 0.88, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const skid = makeMesh(`rwg_base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matFrame);
        skid.position.set(sx * (L.baseW * 0.44), L.baseH + 0.02 * S, 0);
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rwg_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matNozzle);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.05 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const matStencil = makeCanvasDecal('mat_rwg_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A838';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 6, h * 0.34);
            ctx2d.lineTo(i * 44 - 16, h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RWG-01 // THRUST DRIVE', w * 0.5, h * 0.68, w * 0.90);
    }, { width: 512, height: 128, roughness: 0.65, metalness: 0.05 });
    mountSurfaceDecal('rwg_hazard_stencil', baseSlab, matStencil, [0.84 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const housing = markNamedPart(makeMesh('rwg_gearbox_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.04 * S, L.bevelSeg, L.smooth)), matHousing));
    housing.position.set(0, L.baseH + L.housingH * 0.5 - 0.02 * S, L.housingZ);
    animGroup.add(housing);

    const topCap = makeMesh('rwg_housing_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.84, 0.07 * S, L.housingD * 0.84, 0.02 * S, 2, 2.5)), matFrame);
    topCap.position.set(0, L.baseH + L.housingH + 0.005 * S, L.housingZ);
    animGroup.add(topCap);

    const rearBay = makeMesh('rwg_rear_service_bay', makeRecessedPanel(0.56 * S, 0.34 * S, 0.06 * S, 0.045 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    rearBay.position.set(0, L.baseH + 0.24 * S, L.housingZ - L.housingD * 0.5 - 0.02 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.76 * S, 0.030 * S, 0.065 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`rwg_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.48 * S + f * 0.095 * S, L.housingZ - L.housingD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.21 * S, 0.04 * S], [0.17 * S, 0.07 * S], [0.17 * S, 0.10 * S], [0, 0.10 * S]
    ], lodSeg(16, 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const axleCollar = makeMesh('rwg_axle_collar', collarGeo, matFrame);
    axleCollar.position.set(0, L.axleY, L.housingZ + L.housingD * 0.5 - 0.01 * S);
    animGroup.add(axleCollar);
    collarGeo.dispose();

    const axleShaftGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.30 * S], [0, 0.30 * S]
    ], lodSeg(14, 10));
    axleShaftGeo.rotateX(Math.PI * 0.5);
    const axleShaft = makeMesh('rwg_drive_axle', axleShaftGeo, matNozzle);
    axleShaft.position.set(0, L.axleY, L.housingZ + L.housingD * 0.5 - 0.04 * S);
    animGroup.add(axleShaft);
    axleShaftGeo.dispose();

    for (const sx of [-1, 1]) {
        const braceA = makeStrutBetween(
            `rwg_front_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.42 * S, L.baseH + 0.02 * S, 0.24 * S],
            [sx * 0.36 * S, L.axleY - 0.06 * S, L.housingZ + L.housingD * 0.5 - 0.04 * S],
            [0.036 * S, 0.030 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
        const braceB = makeStrutBetween(
            `rwg_rear_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.44 * S, L.baseH + 0.02 * S, -0.44 * S],
            [sx * 0.38 * S, L.baseH + 0.46 * S, L.housingZ - L.housingD * 0.5 + 0.04 * S],
            [0.034 * S, 0.028 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
        void braceA;
        void braceB;
    }

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.035 * S], [0.115 * S, 0.035 * S], [0.115 * S, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        const port = makeMesh(`rwg_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.housingW * 0.5 - 0.02 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const gaugePod = markNamedPart(makeMesh('rwg_telemetry_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matFrame));
    gaugePod.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugePod);

    makeStrutBetween(
        'rwg_telemetry_conduit',
        [L.gaugeX + 0.08 * S, L.gaugeY, L.gaugeZ - 0.04 * S],
        [-L.housingW * 0.5 + 0.04 * S, L.gaugeY + 0.04 * S, L.housingZ + 0.10 * S],
        0.026 * S, matNozzle, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const dialBossGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.035 * S], [0, 0.035 * S]
    ], lodSeg(18, 12));
    dialBossGeo.rotateX(Math.PI * 0.5);
    const dialBoss = makeMesh('rwg_gauge_dial_boss', dialBossGeo, matNozzle);
    dialBoss.position.set(L.gaugeX, L.gaugeY + 0.02 * S, L.gaugeZ + 0.115 * S);
    animGroup.add(dialBoss);
    dialBossGeo.dispose();

    const matGauge = makeCanvasDecal('mat_rwg_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.80, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    const dialDiameter = L.rGauge * 2 * 0.88;
    mountSurfaceDecal('rwg_pressure_gauge', dialBoss, matGauge, [dialDiameter, dialDiameter], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.98, 0.014 * S, 8, 18);
    const gaugeRim = makeMesh('rwg_gauge_bezel', gaugeRimGeo, matNozzle);
    gaugeRim.position.set(L.gaugeX, L.gaugeY + 0.02 * S, L.gaugeZ + 0.15 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const gaugeGlass = makeMesh('rwg_gauge_glass', new THREE.SphereGeometry(L.rGauge * 0.88, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), matGlass, false);
    gaugeGlass.rotation.x = Math.PI * 0.5;
    gaugeGlass.position.set(L.gaugeX, L.gaugeY + 0.02 * S, L.gaugeZ + 0.145 * S);
    animGroup.add(gaugeGlass);

    const beaconBase = makeMesh('rwg_beacon_mast', makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.09 * S], [0, 0.09 * S]
    ], 10), matFrame);
    beaconBase.position.set(0.35 * S, L.baseH + L.housingH + 0.02 * S, L.housingZ);
    const beaconBulb = makeMesh('rwg_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(0.35 * S, L.baseH + L.housingH + 0.13 * S, L.housingZ);
    animGroup.add(beaconBase, beaconBulb);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.baseH + L.housingH + 0.08 * S, L.housingZ], {
        role: 'turbine_flywheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.07 * S, -0.05 * S], [0.07 * S, 0.04 * S], [0.045 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    rotorPivot.add(makeMesh('rwg_top_rotor_hub', rotorHubGeo, matRotor));
    rotorHubGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.022 * S, 8, 18);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rwg_top_rotor_ring', rotorRingGeo, matRotor));
    rotorRingGeo.dispose();

    const rotorBladeGeo = makeRoundedBox(L.rRotor * 1.85, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 3; b++) {
        const blade = makeMesh(`rwg_top_rotor_blade_${b + 1}`, rotorBladeGeo, matRotor);
        blade.rotation.y = (b * Math.PI) / 3;
        rotorPivot.add(blade);
    }
    rotorBladeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'rocket_drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.81, 0.45),
        0.12 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }
    ));
    const primaryGear = markNamedPart(makeMesh('rwg_primary_gear', cogGeo, matGear));
    primaryGear.position.set(0, 0, -0.05 * S);
    gearPivot.add(primaryGear);
    cogGeo.dispose();

    const gearWebGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rGear * 0.72, -0.042 * S], [L.rGear * 0.72, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(20, 14));
    gearWebGeo.rotateX(Math.PI * 0.5);
    const gearWeb = makeMesh('rwg_gear_web', gearWebGeo, matWheelHub);
    gearWeb.position.set(0, 0, -0.05 * S);
    gearPivot.add(gearWeb);
    gearWebGeo.dispose();

    const tireGeo = makeLatheProfile([
        [L.rRim, -0.048 * S],
        [L.rWheel * 0.94, -0.050 * S],
        [L.rWheel, -0.032 * S],
        [L.rWheel, 0.032 * S],
        [L.rWheel * 0.94, 0.050 * S],
        [L.rRim, 0.048 * S],
        [L.rRim, -0.048 * S]
    ], lodSeg(24, 16));
    tireGeo.rotateX(Math.PI * 0.5);
    const wheelTire = markNamedPart(makeMesh('rwg_wheel_tire', tireGeo, matTire));
    wheelTire.position.set(0, 0, 0.07 * S);
    gearPivot.add(wheelTire);
    tireGeo.dispose();

    const rimGeo = makeLatheProfile([
        [L.rRim * 0.82, -0.042 * S],
        [L.rRim * 1.02, -0.042 * S],
        [L.rRim * 1.02, 0.042 * S],
        [L.rRim * 0.82, 0.042 * S],
        [L.rRim * 0.82, -0.042 * S]
    ], lodSeg(22, 14));
    rimGeo.rotateX(Math.PI * 0.5);
    const wheelRim = markNamedPart(makeMesh('rwg_wheel_rim', rimGeo, matWheelRim));
    wheelRim.position.set(0, 0, 0.07 * S);
    gearPivot.add(wheelRim);
    rimGeo.dispose();

    const lugCount = Math.max(8, teethCount);
    const treadLugGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.082 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < lugCount; i++) {
        const ang = (i * Math.PI * 2) / lugCount;
        const lug = makeMesh(`rwg_tread_lug_${i + 1}`, treadLugGeo, matTire);
        lug.position.set(Math.cos(ang) * (L.rWheel - 0.004 * S), Math.sin(ang) * (L.rWheel - 0.004 * S), 0.07 * S);
        lug.rotation.z = ang - Math.PI * 0.5;
        gearPivot.add(lug);
    }
    treadLugGeo.dispose();

    const spokeLen = L.rRim * 0.90 - L.rHub * 0.72;
    const spokeMidR = L.rHub * 0.72 + spokeLen * 0.5;
    const spokeGeo = makeRoundedBox(0.044 * S, spokeLen, 0.038 * S, 0.009 * S, 1, 2.5);
    const boltCapGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 8);
    boltCapGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i * Math.PI * 2) / spokeCount;
        const spoke = makeMesh(`rwg_wheel_spoke_${i + 1}`, spokeGeo, matWheelRim);
        spoke.position.set(Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR, 0.07 * S);
        spoke.rotation.z = ang - Math.PI * 0.5;
        gearPivot.add(spoke);

        const nut = makeMesh(`rwg_hub_bolt_${i + 1}`, boltCapGeo, matGear);
        nut.position.set(Math.cos(ang) * (L.rHub * 0.78), Math.sin(ang) * (L.rHub * 0.78), 0.115 * S);
        gearPivot.add(nut);
    }
    spokeGeo.dispose();
    boltCapGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.13 * S],
        [L.rHub * 1.12, -0.13 * S],
        [L.rHub * 1.12, 0.12 * S],
        [L.rHub * 0.82, 0.145 * S],
        [L.rHub * 0.45, 0.195 * S],
        [0, 0.21 * S]
    ], lodSeg(16, 12));
    hubGeo.rotateX(Math.PI * 0.5);
    const hubCap = markNamedPart(makeMesh('rwg_planetary_hub', hubGeo, matWheelHub));
    gearPivot.add(hubCap);
    hubGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rHub * 0.56, 0.014 * S, 8, 16);
    const coreRing = makeMesh('rwg_hub_core_ring', coreRingGeo, matGlow, false);
    coreRing.position.set(0, 0, 0.155 * S);
    gearPivot.add(coreRing);
    coreRingGeo.dispose();

    if (hasBoosterPods) {
        const tankGeo = makeLatheProfile([
            [0, -0.20 * S],
            [L.rPod * 0.88, -0.20 * S],
            [L.rPod, -0.16 * S],
            [L.rPod, 0.14 * S],
            [L.rPod * 0.76, 0.21 * S],
            [0, 0.25 * S]
        ], lodSeg(16, 12));
        tankGeo.rotateX(Math.PI * 0.5);

        const nozzleGeo = makeLatheProfile([
            [0, -0.16 * S],
            [L.rPod * 0.96, -0.16 * S],
            [L.rPod * 0.72, -0.07 * S],
            [L.rPod * 0.48, -0.02 * S],
            [L.rPod * 0.64, 0.03 * S],
            [0, 0.03 * S]
        ], lodSeg(16, 12));
        nozzleGeo.rotateX(Math.PI * 0.5);

        const bandGeo = new THREE.TorusGeometry(L.rPod * 1.03, 0.014 * S, 8, 16);
        const throatGeo = makeLatheProfile([
            [0, -0.015 * S], [L.rPod * 0.54, -0.015 * S], [L.rPod * 0.54, 0.015 * S], [0, 0.015 * S]
        ], 12);
        throatGeo.rotateX(Math.PI * 0.5);

        for (const [idx, sx] of [-1, 1].entries()) {
            const side = sx > 0 ? 'l' : 'r';
            const podTank = markNamedPart(makeMesh(`rwg_booster_tank_${side}`, tankGeo, matHousing));
            podTank.position.set(sx * L.podX, L.podY, L.podZ);
            animGroup.add(podTank);

            for (const bz of [-0.09 * S, 0.08 * S]) {
                const band = makeMesh(`rwg_booster_band_${side}_${bz > 0 ? 'f' : 'b'}`, bandGeo, matFrame);
                band.position.set(sx * L.podX, L.podY, L.podZ + bz);
                animGroup.add(band);
            }

            const nozzle = markNamedPart(makeMesh(`rwg_rocket_nozzle_${side}`, nozzleGeo, matNozzle));
            nozzle.position.set(sx * L.podX, L.podY, L.podZ - 0.21 * S);
            animGroup.add(nozzle);

            const throatGlow = makeMesh(`rwg_nozzle_throat_${side}`, throatGeo, matGlow, false);
            throatGlow.position.set(sx * L.podX, L.podY, L.podZ - 0.355 * S);
            animGroup.add(throatGlow);

            makeStrutBetween(
                `rwg_booster_pylon_f_${side}`,
                [sx * (L.housingW * 0.5 - 0.02 * S), L.podY - 0.04 * S, L.podZ + 0.08 * S],
                [sx * (L.podX - L.rPod * 0.6), L.podY, L.podZ + 0.08 * S],
                0.032 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `rwg_booster_pylon_b_${side}`,
                [sx * (L.housingW * 0.5 - 0.02 * S), L.podY - 0.04 * S, L.podZ - 0.09 * S],
                [sx * (L.podX - L.rPod * 0.6), L.podY, L.podZ - 0.09 * S],
                0.032 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );

            addSocket(`thruster_fx_${idx + 1}`, animGroup, [sx * L.podX, L.podY, L.podZ - 0.38 * S], [0, Math.PI, 0], {
                accepts: ['vfx_thruster']
            });
        }
        tankGeo.dispose();
        nozzleGeo.dispose();
        bandGeo.dispose();
        throatGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.17 * S, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.17 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_rwg_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(housing, { name: 'col_rwg_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_rwg_gear', type: 'capsule', axis: 'z', parentNode: gearPivot, layer: 'mechanism' });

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