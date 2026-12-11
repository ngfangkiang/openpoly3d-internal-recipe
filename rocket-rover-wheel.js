// Asset: rocket_rover_wheel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_rover_wheel',
    name: 'Rocket Rover Wheel',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rover', 'wheel', 'rocket', 'thruster', 'space', 'sci_fi', 'machinery', 'mars'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cleatCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasThrusterPod: { type: 'boolean', group: 'structure', default: true },
        hasFenderShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Rocket Wheel', values: { colorway: 'lunar_white', accentColor: '', cleatCount: 12, hasThrusterPod: true, hasFenderShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Bogie', values: { colorway: 'orbital_stealth', accentColor: '', cleatCount: 8, hasThrusterPod: false, hasFenderShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Mars Crawler', values: { colorway: 'mars_ochre', accentColor: '', cleatCount: 16, hasThrusterPod: true, hasFenderShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Boost Active', values: { colorway: 'lunar_white', accentColor: '#00E5FF', cleatCount: 12, hasThrusterPod: true, hasFenderShield: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Crater Wheel', values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', cleatCount: 10, hasThrusterPod: false, hasFenderShield: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['lunar_rover_chassis', 'mars_habitat_airlock', 'orbital_solar_array', 'space_cargo_lander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_stealth'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cleatCount = clampInt(options.cleatCount, 8, 16, 12);
    const hasThrusterPod = options.hasThrusterPod !== undefined ? Boolean(options.hasThrusterPod) : true;
    const hasFenderShield = options.hasFenderShield !== undefined ? Boolean(options.hasFenderShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cleatCount, hasThrusterPod, hasFenderShield, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { armor: '#E8EEF4', frame: '#3A414A', tire: '#2B3038', rim: '#B8C4D0', foil: '#D4A24C', glow: '#00E5FF' },
        mars_ochre: { armor: '#D67B3A', frame: '#3B3F46', tire: '#352F2C', rim: '#C2CCD6', foil: '#E0AE52', glow: '#FF9E2C' },
        orbital_stealth: { armor: '#46505E', frame: '#262C34', tire: '#20242A', rim: '#9AA8B8', foil: '#C8923E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.42 * S;
    const cleatH = 0.042 * S;
    const rOuter = rWheel + cleatH;
    const tireW = 0.36 * S;
    const halfW = tireW * 0.5;
    const L = strictLayout({
        S,
        rWheel,
        cleatH,
        rOuter,
        axleY: rOuter,
        tireW,
        halfW,
        rRim: 0.29 * S,
        rHub: 0.135 * S,
        motorX: -halfW - 0.21 * S,
        turretY: rOuter * 2 + 0.14 * S,
        rFender: rOuter + 0.058 * S,
        podY: rOuter * 2 + 0.13 * S,
        podZ: -0.24 * S
    });

    const matTire = makeMat('mat_rover_tire', 'primary_surface', {
        color: pal.tire, roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matArmor = makeMat('mat_rover_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.12, hdrMetalness: 0.22, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rover_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78, microKind: 'carbon_weave'
    });
    const matRimSpin = makeMat('mat_rover_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matFoilSpin = makeMat('mat_rover_lug_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matMetal = makeMat('mat_rover_metal', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFoil = makeMat('mat_rover_kapton', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matNozzle = makeMat('mat_rover_nozzle', 'metal_hardware', {
        color: '#49505C', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_rover_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlowSpin = makeMat('mat_rover_hub_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_x',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rover_armor) matByName.mat_rover_armor.color.set(p.armor);
        if (matByName.mat_rover_frame) matByName.mat_rover_frame.color.set(p.frame);
        if (matByName.mat_rover_tire) matByName.mat_rover_tire.color.set(p.tire);
        if (matByName.mat_rover_rim) matByName.mat_rover_rim.color.set(p.rim);
        if (matByName.mat_rover_metal) matByName.mat_rover_metal.color.set(p.rim);
        if (matByName.mat_rover_kapton) matByName.mat_rover_kapton.color.set(p.foil);
        if (matByName.mat_rover_lug_foil) matByName.mat_rover_lug_foil.color.set(p.foil);
        if (matByName.mat_rover_glow) {
            matByName.mat_rover_glow.color.set(g);
            setDayEmissive(matByName.mat_rover_glow, g, 0.35);
            setNightEmissive(matByName.mat_rover_glow, g, 1.65);
        }
        if (matByName.mat_rover_hub_glow) {
            matByName.mat_rover_hub_glow.color.set(g);
            setDayEmissive(matByName.mat_rover_hub_glow, g, 0.30);
            setNightEmissive(matByName.mat_rover_hub_glow, g, 1.55);
        }
    });

    // ---- 1. Rotary Wheel Assembly (rotor_pivot centered at axle, spinning around X) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Hollow watertight tire barrel (local axis X via rotateZ(-PI/2))
    const tireGeo = makeLatheProfile([
        [L.rRim * 0.96, -L.halfW * 0.90],
        [L.rWheel * 0.95, -L.halfW],
        [L.rWheel, -L.halfW * 0.84],
        [L.rWheel, -L.halfW * 0.24],
        [L.rWheel * 0.985, -L.halfW * 0.16],
        [L.rWheel * 0.985, L.halfW * 0.16],
        [L.rWheel, L.halfW * 0.24],
        [L.rWheel, L.halfW * 0.84],
        [L.rWheel * 0.95, L.halfW],
        [L.rRim * 0.96, L.halfW * 0.90],
        [L.rRim * 0.94, L.halfW * 0.78],
        [L.rRim * 0.94, -L.halfW * 0.78],
        [L.rRim * 0.96, -L.halfW * 0.90]
    ], 28);
    tireGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_tire_barrel', tireGeo, matTire)));
    tireGeo.dispose();

    // Machined titanium inner rim drum
    const rimGeo = makeLatheProfile([
        [L.rRim * 0.82, -L.halfW * 0.86],
        [L.rRim * 0.98, -L.halfW * 0.86],
        [L.rRim * 0.98, L.halfW * 0.86],
        [L.rRim * 0.82, L.halfW * 0.86],
        [L.rRim * 0.82, -L.halfW * 0.86]
    ], 24);
    rimGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_inner_rim', rimGeo, matRimSpin)));
    rimGeo.dispose();

    // Left & Right beadlock trim rings
    const beadGeo = new THREE.TorusGeometry(L.rRim * 0.94, 0.022 * S, 8, 24);
    beadGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bead = makeMesh(`wheel_beadlock_${sx > 0 ? 'outer' : 'inner'}`, beadGeo, matRimSpin);
        bead.position.set(sx * (L.halfW * 0.88), 0, 0);
        rotorPivot.add(bead);
    }
    beadGeo.dispose();

    // Central planetary hub drum (solid watertight lathe along +X)
    const hubGeo = makeLatheProfile([
        [0, -L.halfW * 0.84],
        [L.rHub, -L.halfW * 0.84],
        [L.rHub * 1.06, -L.halfW * 0.60],
        [L.rHub * 1.06, L.halfW * 0.64],
        [L.rHub * 0.92, L.halfW * 0.88],
        [0, L.halfW * 0.88]
    ], 20);
    hubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_hub_drum', hubGeo, matRimSpin)));
    hubGeo.dispose();

    // Outer hub cap (host for circular unit badge decal)
    const hubCapGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rHub * 0.78, -0.02 * S],
        [L.rHub * 0.78, 0.032 * S],
        [L.rHub * 0.70, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    hubCapGeo.rotateZ(-Math.PI * 0.5);
    const hubCap = markNamedPart(makeMesh('wheel_hub_cap_outer', hubCapGeo, matRimSpin));
    hubCap.position.set(L.halfW * 0.84, 0, 0);
    rotorPivot.add(hubCap);
    hubCapGeo.dispose();

    // Localized glowing telemetry ring around outer hub
    const hubGlowGeo = new THREE.TorusGeometry(L.rHub * 0.84, 0.011 * S, 8, 22);
    hubGlowGeo.rotateY(Math.PI * 0.5);
    const hubGlow = makeMesh('wheel_hub_glow_ring', hubGlowGeo, matGlowSpin, false);
    hubGlow.position.set(L.halfW * 0.88, 0, 0);
    rotorPivot.add(hubGlow);
    hubGlowGeo.dispose();

    // Circular hub badge decal
    const matHubDecal = makeCanvasDecal('mat_rover_hub_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B212A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.foil;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RV-04', w * 0.5, h * 0.5, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('wheel_hub_badge', hubCap, matHubDecal, [L.rHub * 1.18, L.rHub * 1.18], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    // Flex-titanium spring spokes (6 curved radial blades)
    const spokeCount = 6;
    const spokeW = L.tireW * 0.44;
    const spokeLen = L.rRim * 0.86 - L.rHub * 0.90;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeW, spokeLen, 0.028 * S, 0.007 * S, 1, 2.5));
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const rMid = (L.rHub * 0.90 + L.rRim * 0.86) * 0.5;
        const spoke = makeMesh(`wheel_flex_spoke_${i + 1}`, spokeGeo, matRimSpin);
        spoke.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
        spoke.rotation.x = ang + 0.16;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // Chunky gold lug bolts around outer beadlock ring
    const lugGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.028 * S, 0.007 * S, 1, 2.6);
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const rLug = L.rRim * 0.94;
        const lug = makeMesh(`wheel_lug_bolt_${i + 1}`, lugGeo, matFoilSpin);
        lug.position.set(L.halfW * 0.91, Math.cos(ang) * rLug, Math.sin(ang) * rLug);
        lug.rotation.x = ang;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    // Traction grouser cleats around outer tire circumference
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW * 0.94, L.cleatH + 0.018 * S, 0.052 * S, 0.010 * S, 1, 2.4));
    for (let i = 0; i < cleatCount; i++) {
        const ang = (i / cleatCount) * Math.PI * 2;
        const rCleat = L.rWheel + L.cleatH * 0.5 - 0.009 * S;
        const cleat = makeMesh(`wheel_grouser_${i + 1}`, cleatGeo, matTire);
        cleat.position.set(0, Math.cos(ang) * rCleat, Math.sin(ang) * rCleat);
        cleat.rotation.x = ang;
        cleat.rotation.y = (i % 2 === 0 ? 1 : -1) * 0.12;
        rotorPivot.add(cleat);
    }
    cleatGeo.dispose();

    // ---- 2. Stationary Rocker-Bogie Drive Knuckle & Suspension Yoke (animGroup) ----
    const bogieNodes = [];

    // Axle spindle bridging wheel hub to inner drive motor
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    spindleGeo.rotateZ(Math.PI * 0.5);
    const spindle = markNamedPart(makeMesh('bogie_axle_spindle', spindleGeo, matMetal));
    spindle.position.set(-L.halfW + 0.05 * S, L.axleY, 0);
    animGroup.add(spindle);
    bogieNodes.push(spindle);
    spindleGeo.dispose();

    // Drive motor housing on inner (-X) side
    const driveMotor = markNamedPart(makeMesh(
        'bogie_drive_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.28 * S, 0.28 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    driveMotor.position.set(L.motorX, L.axleY, 0);
    animGroup.add(driveMotor);
    bogieNodes.push(driveMotor);

    // Drive motor cooling fins on outer -X face
    const finGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.21 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`bogie_cooling_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(L.motorX - 0.105 * S, L.axleY - 0.075 * S + f * 0.05 * S, 0);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Inner coupling flange (port_b anchor)
    const couplingGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.035 * S], [0.062 * S, 0.035 * S], [0.062 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    couplingGeo.rotateZ(Math.PI * 0.5);
    const coupling = makeMesh('bogie_coupling_flange', couplingGeo, matMetal);
    coupling.position.set(L.motorX - 0.08 * S, L.axleY, 0);
    animGroup.add(coupling);
    couplingGeo.dispose();

    // Circular telemetry pressure gauge on front (+Z) face of drive motor
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.058 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('bogie_gauge_bezel', gaugeBezelGeo, matFoil);
    gaugeBezel.position.set(L.motorX, L.axleY + 0.02 * S, 0.132 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_rover_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('bogie_pressure_gauge', gaugeBezel, matGauge, [0.102 * S, 0.102 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Curved rocker-bogie swing arm arching clear over the tire to the upper turret
    const armCurve = [
        [L.motorX, L.axleY + 0.10 * S, 0],
        [L.motorX - 0.02 * S, L.axleY + L.rOuter * 0.65, 0],
        [L.motorX + 0.02 * S, L.turretY - 0.02 * S, 0],
        [-0.14 * S, L.turretY + 0.01 * S, 0],
        [0, L.turretY, 0]
    ];
    const armGeo = makeTaperedTube(armCurve, [0.056 * S, 0.052 * S, 0.048 * S, 0.050 * S, 0.054 * S], 18, 10, {
        profile: 'rect', squareness: 0.72, capEnds: true
    });
    const bogieArm = markNamedPart(makeMesh('bogie_swing_arm', armGeo, matArmor));
    animGroup.add(bogieArm);
    bogieNodes.push(bogieArm);
    armGeo.dispose();

    // Upper bogie chassis mount turret
    const upperTurret = markNamedPart(makeMesh(
        'bogie_upper_turret',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.12 * S, 0.26 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    upperTurret.position.set(0, L.turretY, 0);
    animGroup.add(upperTurret);
    bogieNodes.push(upperTurret);

    // Top flanged chassis port (port_a anchor)
    const topFlangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.075 * S, 0.032 * S], [0.075 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);
    const topFlange = makeMesh('bogie_mount_flange', topFlangeGeo, matMetal);
    topFlange.position.set(0, L.turretY + 0.055 * S, 0);
    animGroup.add(topFlange);
    topFlangeGeo.dispose();

    // Hydraulic shock absorber & coilover collar on -X side (strictly outside wheel sweep)
    const shockBot = [L.motorX + 0.02 * S, L.axleY + 0.08 * S, -0.10 * S];
    const shockTop = [L.motorX + 0.04 * S, L.turretY - 0.05 * S, -0.07 * S];
    const shockMid = [
        (shockBot[0] + shockTop[0]) * 0.5,
        (shockBot[1] + shockTop[1]) * 0.5,
        (shockBot[2] + shockTop[2]) * 0.5
    ];
    animGroup.add(makeStrutBetween('bogie_shock_barrel', shockMid, shockTop, [0.034 * S, 0.034 * S], matFrame, { embed: 0.02 * S, radialSeg: 10 }));
    animGroup.add(makeStrutBetween('bogie_shock_rod', shockBot, shockMid, [0.020 * S, 0.020 * S], matMetal, { embed: 0.025 * S, radialSeg: 10 }));
    const collarGeo = makeLatheProfile([
        [0, -0.04 * S], [0.046 * S, -0.04 * S], [0.046 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    const shockCollar = makeMesh('bogie_shock_collar', collarGeo, matFoil);
    shockCollar.position.set(shockMid[0], shockMid[1], shockMid[2]);
    animGroup.add(shockCollar);
    collarGeo.dispose();

    // Braided power umbilical along inner swing arm
    const cablePts = [
        [L.motorX + 0.01 * S, L.axleY + 0.11 * S, 0.09 * S],
        [L.motorX - 0.05 * S, L.axleY + L.rOuter * 0.55, 0.08 * S],
        [L.motorX + 0.03 * S, L.turretY - 0.06 * S, 0.08 * S],
        [-0.08 * S, L.turretY - 0.01 * S, 0.08 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('bogie_power_conduit', cableGeo, matFoil));
    cableGeo.dispose();

    // ---- 3. Optional Armored Fender Shield (structure knob) ----
    if (hasFenderShield) {
        const fenderPts = [];
        const fenderStations = [];
        const arcSteps = 9;
        const aStart = -1.05;
        const aEnd = 0.88;
        const fenderW = L.tireW + 0.07 * S;
        const fenderThick = 0.034 * S;
        const prof = [
            [-fenderW * 0.5, -fenderThick * 0.5],
            [fenderW * 0.5, -fenderThick * 0.5],
            [fenderW * 0.44, fenderThick * 0.5],
            [-fenderW * 0.44, fenderThick * 0.5]
        ];
        for (let i = 0; i <= arcSteps; i++) {
            const u = i / arcSteps;
            const ang = aStart + (aEnd - aStart) * u;
            fenderPts.push([0, L.axleY + Math.cos(ang) * L.rFender, Math.sin(ang) * L.rFender]);
            fenderStations.push({ t: u, profile: prof, scaleX: 1, scaleY: 1 });
        }
        const fenderGeo = bakeConvexEdgeHighlight(makeLoftSurface(fenderPts, fenderStations, {
            tubularSeg: 18, normalHint: [1, 0, 0], smoothCapNormals: false
        }));
        const fenderArch = markNamedPart(makeMesh('rover_fender_arch', fenderGeo, matArmor));
        animGroup.add(fenderArch);
        bogieNodes.push(fenderArch);
        fenderGeo.dispose();

        // Twin fender support struts anchored to upper turret
        for (const sz of [-1, 1]) {
            const strut = makeStrutBetween(
                `rover_fender_strut_${sz > 0 ? 'f' : 'r'}`,
                [0, L.turretY - 0.02 * S, sz * 0.09 * S],
                [0, L.axleY + L.rFender - 0.01 * S, sz * 0.14 * S],
                [0.022 * S, 0.022 * S], matFrame, { embed: 0.02 * S, radialSeg: 8 }
            );
            animGroup.add(strut);
        }

        // Side hazard cheek plate + stencil decal on outer +X fender flank
        const cheekPlate = makeMesh(
            'rover_fender_cheek',
            makeRoundedBox(0.026 * S, 0.085 * S, 0.24 * S, 0.008 * S, 1, 2.5),
            matFrame
        );
        cheekPlate.position.set(fenderW * 0.48, L.axleY + L.rFender - 0.03 * S, 0.02 * S);
        animGroup.add(cheekPlate);

        const matHazard = makeCanvasDecal('mat_rover_hazard_stencil', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#202630';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E6A82E';
            for (let s = -4; s < 10; s++) {
                ctx2d.beginPath();
                ctx2d.moveTo(s * 34, 0);
                ctx2d.lineTo(s * 34 + 18, 0);
                ctx2d.lineTo(s * 34 - 16, h);
                ctx2d.lineTo(s * 34 - 34, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(w * 0.22, h * 0.20, w * 0.56, h * 0.60);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BOOST-X', w * 0.5, h * 0.5, w * 0.50);
        }, { width: 256, height: 96 });
        mountSurfaceDecal('rover_hazard_decal', cheekPlate, matHazard, [0.20 * S, 0.068 * S], {
            face: '+x', surfaceOffset: 0.004 * S, parent: animGroup
        });
    }

    // ---- 4. Optional Twin Rocket Booster Thruster Pod (structure knob) ----
    if (hasThrusterPod) {
        // Pylon arm bridging upper turret aft to thruster pod
        const pylon = makeStrutBetween(
            'rocket_pod_pylon',
            [0, L.turretY, -0.08 * S],
            [0, L.podY, L.podZ + 0.05 * S],
            [0.044 * S, 0.038 * S], matFrame, { embed: 0.03 * S, radialSeg: 10 }
        );
        animGroup.add(pylon);

        // Armored thruster pod housing
        const podHousing = markNamedPart(makeMesh(
            'rocket_thruster_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.15 * S, 0.22 * S, 0.028 * S, 2, 2.5)),
            matArmor
        ));
        podHousing.position.set(0, L.podY, L.podZ);
        animGroup.add(podHousing);
        bogieNodes.push(podHousing);

        // Transverse pressurized propellant tank mounted atop pod
        const tankGeo = makeLatheProfile([
            [0, -0.17 * S],
            [0.056 * S, -0.155 * S],
            [0.064 * S, -0.12 * S],
            [0.064 * S, 0.12 * S],
            [0.056 * S, 0.155 * S],
            [0, 0.17 * S]
        ], 16);
        tankGeo.rotateZ(-Math.PI * 0.5);
        const propTank = markNamedPart(makeMesh('rocket_propellant_tank', tankGeo, matMetal));
        propTank.position.set(0, L.podY + 0.105 * S, L.podZ + 0.02 * S);
        animGroup.add(propTank);
        tankGeo.dispose();

        // Gold Kapton thermal foil bands around propellant tank
        const bandGeo = new THREE.TorusGeometry(0.064 * S, 0.009 * S, 8, 16);
        bandGeo.rotateY(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const band = makeMesh(`rocket_kapton_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matFoil);
            band.position.set(sx * 0.085 * S, L.podY + 0.105 * S, L.podZ + 0.02 * S);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Twin De Laval rocket bell nozzles pointing aft (-Z) with glowing plasma cores
        const nozzleGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.036 * S, 0.045 * S],
            [0.054 * S, 0.095 * S],
            [0.072 * S, 0.145 * S],
            [0.060 * S, 0.145 * S],
            [0.042 * S, 0.095 * S],
            [0.024 * S, 0.045 * S],
            [0, 0.045 * S]
        ], 18);
        nozzleGeo.rotateX(-Math.PI * 0.5);
        const coreGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
        for (const [idx, sx] of [-1, 1].entries()) {
            const nx = sx * 0.115 * S;
            const nozzle = markNamedPart(makeMesh(`rocket_nozzle_${sx > 0 ? 'l' : 'r'}`, nozzleGeo, matNozzle));
            nozzle.position.set(nx, L.podY - 0.01 * S, L.podZ - 0.09 * S);
            animGroup.add(nozzle);

            const core = makeMesh(`rocket_plasma_core_${sx > 0 ? 'l' : 'r'}`, coreGeo, matGlow, false);
            core.position.set(nx, L.podY - 0.01 * S, L.podZ - 0.155 * S);
            animGroup.add(core);

            addSocket(`thruster_fx_${idx + 1}`, animGroup, [nx, L.podY - 0.01 * S, L.podZ - 0.24 * S], [0, Math.PI, 0], {
                accepts: ['vfx_thruster']
            });
        }
        nozzleGeo.dispose();
        coreGeo.dispose();

        // Status beacon atop thruster housing
        const beaconBaseGeo = makeLatheProfile([[0.032 * S, 0], [0.032 * S, 0.020 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]], 10);
        const beaconBase = makeMesh('rocket_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(0.14 * S, L.podY + 0.072 * S, L.podZ - 0.05 * S);
        const beacon = makeMesh('rocket_status_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
        beacon.position.set(0.14 * S, L.podY + 0.105 * S, L.podZ - 0.05 * S);
        animGroup.add(beaconBase, beacon);
        beaconBaseGeo.dispose();
    }

    // ---- 5. Standard Machinery Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0, L.turretY + 0.13 * S, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.motorX - 0.155 * S, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(rotorPivot, { name: 'col_rover_wheel_drum', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bogieNodes, { name: 'col_rover_bogie_mount', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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