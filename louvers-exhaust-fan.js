// Asset: louvers_exhaust_fan | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (spinning impeller + 4 gravity louvers)

export const meta = {
    id: 'louvers_exhaust_fan',
    name: 'Industrial Louvers Exhaust Fan',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ventilation_louvers'],
    sceneTags: ['exhaust_fan', 'louvers', 'hvac', 'ventilation', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_yellow', 'factory_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        louverOpen: { type: 'number', group: 'state', default: 0.55, min: 0, max: 1, step: 0.05 },
        hasRainHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Galvanized Hooded Fan', values: { colorway: 'galvanized_steel', accentColor: '', bladeCount: 5, louverOpen: 0.55, hasRainHood: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Blade Unit', values: { colorway: 'factory_green', accentColor: '', bladeCount: 3, louverOpen: 0.1, hasRainHood: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 7-Blade Extractor', values: { colorway: 'hazard_yellow', accentColor: '', bladeCount: 7, louverOpen: 0.9, hasRainHood: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Exhaust', values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', bladeCount: 6, louverOpen: 0.8, hasRainHood: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Closed Shutter Box', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', bladeCount: 4, louverOpen: 0.0, hasRainHood: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_duct_elbow', 'factory_air_compressor', 'rooftop_hvac_chiller', 'wall_exhaust_damper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_yellow', 'factory_green'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 7, 5);
    const louverOpen = clamp(options.louverOpen, 0, 1, 0.55);
    const hasRainHood = options.hasRainHood !== undefined ? Boolean(options.hasRainHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, louverOpen, hasRainHood, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: { housing: '#7D8996', louver: '#B8C4D0', blade: '#D4A24C', motor: '#363D47', base: '#252932', glow: '#FF9E2C' },
        hazard_yellow: { housing: '#D49B2A', louver: '#464E59', blade: '#C8D2DC', motor: '#2E343D', base: '#22262E', glow: '#FF3B6B' },
        factory_green: { housing: '#3B6E57', louver: '#C9D3DC', blade: '#D4A24C', motor: '#2C333B', base: '#242A2E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const housingW = 1.26 * S;
    const housingH = 1.26 * S;
    const housingD = 0.52 * S;
    const frameT = 0.11 * S;
    const baseH = 0.12 * S;
    const innerW = housingW - frameT * 2;
    const innerH = housingH - frameT * 2;
    const centerY = baseH + housingH * 0.5;
    const rVenturiIn = innerW * 0.445;
    const rVenturiOut = innerW * 0.515;
    const rHub = 0.115 * S;
    const rBladeTip = rVenturiIn - 0.026 * S;
    const rMotor = 0.155 * S;
    const rGauge = 0.088 * S;

    const L = strictLayout({
        S, housingW, housingH, housingD, frameT, baseH, innerW, innerH, centerY,
        rVenturiIn, rVenturiOut, rHub, rBladeTip, rMotor, rGauge,
        louverCount: 4,
        louverZ: housingD * 0.5 - 0.028 * S,
        rotorZ: 0.045 * S,
        motorZ: -0.14 * S,
        grilleZ: -housingD * 0.5 - 0.032 * S,
        boxW: 0.16 * S,
        boxH: 0.34 * S,
        boxD: 0.24 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matHousing = makeMat('mat_fan_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matLouver = makeMat('mat_fan_louver', 'secondary_trim', {
        color: pal.louver, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matBlade = makeMat('mat_fan_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_fan_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMotor = makeMat('mat_fan_motor', 'metal_hardware', {
        color: pal.motor, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.72,
        microKind: 'metal'
    });
    const matBase = makeMat('mat_fan_rubber_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matEmergency = makeMat('mat_fan_estop', 'cloth_accent', {
        color: '#D13B3B', roughness: 0.38, metalness: 0.08
    });
    const matGlow = makeMat('mat_fan_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fan_housing) matByName.mat_fan_housing.color.set(p.housing);
        if (matByName.mat_fan_louver) matByName.mat_fan_louver.color.set(p.louver);
        if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
        if (matByName.mat_fan_motor) matByName.mat_fan_motor.color.set(p.motor);
        if (matByName.mat_fan_beacon) {
            matByName.mat_fan_beacon.color.set(g);
            setDayEmissive(matByName.mat_fan_beacon, g, 0.28);
            setNightEmissive(matByName.mat_fan_beacon, g, 1.55);
        }
    });

    // 1. Vibration-dampening plinth feet & cross rails
    const footGeo = makeRoundedBox(0.24 * S, L.baseH, L.housingD + 0.14 * S, 0.022 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const foot = markNamedPart(makeMesh(`fan_base_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matBase));
        foot.position.set(sx * (L.housingW * 0.5 - 0.13 * S), L.baseH * 0.5, 0);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const tieRailGeo = makeRoundedBox(L.housingW - 0.44 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`fan_base_rail_${sz > 0 ? 'f' : 'b'}`, tieRailGeo, matMotor);
        rail.position.set(0, L.baseH - 0.032 * S, sz * (L.housingD * 0.34));
        animGroup.add(rail);
    }
    tieRailGeo.dispose();

    // 2. Hollow square duct housing (4 non-overlapping perimeter walls)
    const horizWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.frameT, L.housingD, 0.022 * S, 2, L.smooth));
    const topWall = markNamedPart(makeMesh('fan_housing_top', horizWallGeo, matHousing));
    topWall.position.set(0, L.baseH + L.housingH - L.frameT * 0.5, 0);
    const botWall = markNamedPart(makeMesh('fan_housing_bottom', horizWallGeo, matHousing));
    botWall.position.set(0, L.baseH + L.frameT * 0.5, 0);
    animGroup.add(topWall, botWall);
    horizWallGeo.dispose();

    const vertWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameT, L.innerH, L.housingD - 0.012 * S, 0.020 * S, 2, L.smooth));
    const leftWall = markNamedPart(makeMesh('fan_housing_left', vertWallGeo, matHousing));
    leftWall.position.set(L.housingW * 0.5 - L.frameT * 0.5, L.centerY, 0);
    const rightWall = markNamedPart(makeMesh('fan_housing_right', vertWallGeo, matHousing));
    rightWall.position.set(-(L.housingW * 0.5 - L.frameT * 0.5), L.centerY, 0);
    animGroup.add(leftWall, rightWall);
    vertWallGeo.dispose();

    // Front mounting flange strips & chunky perimeter bolts
    const flangeW = L.housingW + 0.12 * S;
    const flangeStripH = 0.075 * S;
    const flangeD = 0.042 * S;
    const flangeZ = L.housingD * 0.5 - 0.025 * S;
    const flangeHorizGeo = makeRoundedBox(flangeW, flangeStripH, flangeD, 0.012 * S, 1, 2.5);
    const flangeTop = makeMesh('fan_flange_top', flangeHorizGeo, matLouver);
    flangeTop.position.set(0, L.baseH + L.housingH + 0.022 * S, flangeZ);
    const flangeBot = makeMesh('fan_flange_bottom', flangeHorizGeo, matLouver);
    flangeBot.position.set(0, L.baseH - 0.008 * S, flangeZ);
    animGroup.add(flangeTop, flangeBot);
    flangeHorizGeo.dispose();

    const flangeVertGeo = makeRoundedBox(0.075 * S, L.housingH - 0.044 * S, flangeD - 0.008 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fSide = makeMesh(`fan_flange_${sx > 0 ? 'l' : 'r'}`, flangeVertGeo, matLouver);
        fSide.position.set(sx * (L.housingW * 0.5 + 0.022 * S), L.centerY + 0.007 * S, flangeZ);
        animGroup.add(fSide);
    }
    flangeVertGeo.dispose();

    const boltGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.6);
    const boltCoords = [
        [-0.58, 0.62], [0, 0.65], [0.58, 0.62],
        [-0.58, -0.61], [0, -0.635], [0.58, -0.61],
        [-0.65, 0], [0.65, 0]
    ];
    boltCoords.forEach(([bx, by], idx) => {
        const bolt = makeMesh(`fan_flange_bolt_${idx + 1}`, boltGeo, matHardware);
        bolt.position.set(bx * S, L.centerY + by * S, flangeZ + flangeD * 0.5 + 0.006 * S);
        animGroup.add(bolt);
    });
    boltGeo.dispose();

    // 3. Internal Venturi Shroud Ring (watertight closed cross-section)
    const venturiGeo = makeLatheProfile([
        [L.rVenturiIn, -0.11 * S],
        [L.rVenturiOut, -0.11 * S],
        [L.rVenturiOut, 0.10 * S],
        [L.rVenturiIn + 0.018 * S, 0.10 * S],
        [L.rVenturiIn, 0.03 * S],
        [L.rVenturiIn, -0.11 * S]
    ], 28);
    venturiGeo.rotateX(Math.PI * 0.5);
    const venturiRing = markNamedPart(makeMesh('fan_venturi_shroud', venturiGeo, matMotor));
    venturiRing.position.set(0, L.centerY, 0.02 * S);
    animGroup.add(venturiRing);
    venturiGeo.dispose();

    // 4. Electric Drive Motor, Cooling Fins & 4 Structural Struts (Back-3/4 Detail)
    const motorGeo = makeLatheProfile([
        [0, -0.16 * S],
        [L.rMotor * 0.86, -0.16 * S],
        [L.rMotor, -0.12 * S],
        [L.rMotor, 0.14 * S],
        [L.rMotor * 0.72, 0.17 * S],
        [0, 0.17 * S]
    ], 18);
    motorGeo.rotateX(Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('fan_drive_motor', motorGeo, matMotor));
    motorBody.position.set(0, L.centerY, L.motorZ);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const motorFinGeo = new THREE.TorusGeometry(L.rMotor + 0.012 * S, 0.012 * S, 6, 18);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`fan_motor_fin_${f + 1}`, motorFinGeo, matHousing);
        fin.position.set(0, L.centerY, L.motorZ - 0.09 * S + f * 0.06 * S);
        animGroup.add(fin);
    }
    motorFinGeo.dispose();

    const strutAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    strutAngles.forEach((ang, idx) => {
        const pA = [Math.cos(ang) * (L.rMotor * 0.82), L.centerY + Math.sin(ang) * (L.rMotor * 0.82), L.motorZ - 0.02 * S];
        const pB = [Math.cos(ang) * (L.innerW * 0.52), L.centerY + Math.sin(ang) * (L.innerH * 0.52), -L.housingD * 0.38];
        makeStrutBetween(`fan_motor_strut_${idx + 1}`, pA, pB, 0.022 * S, matMotor, { embed: 0.024 * S, radialSeg: 8, parent: animGroup });
    });

    // Rear Wire Safety Grille (concentric rings + radial spokes)
    const grilleRadii = [0.18 * S, 0.34 * S, 0.48 * S];
    grilleRadii.forEach((rRing, idx) => {
        const rGeo = new THREE.TorusGeometry(rRing, 0.010 * S, 6, 24);
        const ring = makeMesh(`fan_safety_grille_ring_${idx + 1}`, rGeo, matHardware);
        ring.position.set(0, L.centerY, L.grilleZ - (idx === 0 ? 0.025 * S : idx === 1 ? 0.012 * S : 0));
        animGroup.add(ring);
        rGeo.dispose();
    });
    for (let g = 0; g < 4; g++) {
        const ang = g * Math.PI * 0.5;
        const pCenter = [0, L.centerY, L.grilleZ - 0.025 * S];
        const pEdge = [Math.cos(ang) * (L.innerW * 0.52), L.centerY + Math.sin(ang) * (L.innerH * 0.52), -L.housingD * 0.44];
        makeStrutBetween(`fan_safety_grille_spoke_${g + 1}`, pCenter, pEdge, 0.011 * S, matHardware, { embed: 0.018 * S, radialSeg: 6, parent: animGroup });
    }

    // 5. Spinning Impeller Rotor (`rotor_pivot`, radial_z AO, centered at local [0,0,0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S],
        [L.rHub, -0.075 * S],
        [L.rHub, 0.045 * S],
        [L.rHub * 0.65, 0.095 * S],
        [0, 0.11 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matBlade)));
    hubGeo.dispose();

    const bladePts = [
        [L.rHub * 0.68, -0.038 * S],
        [L.rBladeTip * 0.52, -0.095 * S],
        [L.rBladeTip, -0.088 * S],
        [L.rBladeTip * 0.96, 0.072 * S],
        [L.rBladeTip * 0.46, 0.085 * S],
        [L.rHub * 0.68, 0.036 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 }));
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = makeOffsetGroup(rotorPivot, `fan_blade_holder_${b + 1}`, { rot: [0, 0, ang] });
        const bladeMesh = makeMesh(`fan_impeller_blade_${b + 1}`, bladeGeo, matBlade);
        bladeMesh.rotation.x = 0.48;
        bladeHolder.add(bladeMesh);
    }
    bladeGeo.dispose();

    // 6. Articulated Gravity Louver Shutters (4 zeroed pivots + preview offset)
    const slatPitch = (L.innerH - 0.03 * S) / L.louverCount;
    const slatH = slatPitch * 0.94;
    const slatW = L.innerW - 0.022 * S;
    const slatT = 0.022 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, slatT, 0.006 * S, 1, 2.4));
    const ribGeo = makeRoundedBox(slatW - 0.06 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const pinGeo = makeLatheProfile([[0, -0.028 * S], [0.014 * S, -0.028 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]], 8);
    pinGeo.rotateZ(-Math.PI * 0.5);

    const openRad = louverOpen * 1.16;
    for (let i = 0; i < L.louverCount; i++) {
        const pivotY = L.baseH + L.housingH - L.frameT - 0.015 * S - i * slatPitch;
        const lPivot = markNamedPart(mountPivotAtLocal(`louver_${i + 1}_pivot`, animGroup, [0, pivotY, L.louverZ], {
            role: 'louver_shutter', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-72, 0] }, defaultOpenRatio: louverOpen
        }));
        const lHost = makeOffsetGroup(lPivot, `louver_${i + 1}_offset`, { rot: [-openRad, 0, 0] });

        const slat = makeMesh(`fan_louver_slat_${i + 1}`, slatGeo, matLouver);
        slat.position.set(0, -slatH * 0.5, 0);
        lHost.add(slat);

        const rib = makeMesh(`fan_louver_rib_${i + 1}`, ribGeo, matHousing);
        rib.position.set(0, -slatH * 0.72, slatT * 0.5 + 0.005 * S);
        lHost.add(rib);

        for (const sx of [-1, 1]) {
            const pin = makeMesh(`fan_louver_pin_${i + 1}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matHardware);
            pin.position.set(sx * (slatW * 0.5 + 0.012 * S), -0.012 * S, 0);
            lHost.add(pin);
        }
    }
    slatGeo.dispose();
    ribGeo.dispose();
    pinGeo.dispose();

    // 7. Hero Asymmetry: Left-Side Junction Switch Box, Conduit, Gauge, Beacon & Nameplate
    const boxX = L.housingW * 0.5 + L.boxW * 0.5 - 0.018 * S;
    const boxY = L.centerY - 0.08 * S;
    const boxZ = -0.02 * S;
    const switchBox = markNamedPart(makeMesh('fan_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, 2.4)), matMotor));
    switchBox.position.set(boxX, boxY, boxZ);
    animGroup.add(switchBox);

    const estopCollarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]], 10);
    estopCollarGeo.rotateX(Math.PI * 0.5);
    const estopCollar = makeMesh('fan_estop_collar', estopCollarGeo, matHardware);
    estopCollar.position.set(boxX, boxY + 0.07 * S, boxZ + L.boxD * 0.5 - 0.004 * S);
    const estopBtnGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.032 * S, 0.024 * S], [0.028 * S, 0.040 * S], [0, 0.044 * S]], 12);
    estopBtnGeo.rotateX(Math.PI * 0.5);
    const estopBtn = makeMesh('fan_estop_button', estopBtnGeo, matEmergency);
    estopBtn.position.set(boxX, boxY + 0.07 * S, boxZ + L.boxD * 0.5 + 0.012 * S);
    animGroup.add(estopCollar, estopBtn);
    estopCollarGeo.dispose();
    estopBtnGeo.dispose();

    const dialGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.024 * S], [0, 0.026 * S]], 10);
    dialGeo.rotateX(Math.PI * 0.5);
    const speedDial = makeMesh('fan_speed_dial', dialGeo, matLouver);
    speedDial.position.set(boxX, boxY - 0.065 * S, boxZ + L.boxD * 0.5 - 0.004 * S);
    animGroup.add(speedDial);
    dialGeo.dispose();

    const conduitPts = [
        [boxX, boxY - L.boxH * 0.42, boxZ - 0.04 * S],
        [boxX, boxY - L.boxH * 0.62, boxZ - 0.14 * S],
        [L.housingW * 0.42, boxY - L.boxH * 0.62, L.motorZ - 0.04 * S],
        [L.rMotor * 0.85, L.centerY - 0.04 * S, L.motorZ - 0.02 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, 14, 8);
    animGroup.add(makeMesh('fan_power_conduit', conduitGeo, matHardware));
    conduitGeo.dispose();

    // Top-left status beacon
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.036 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]], 12);
    const beaconX = L.housingW * 0.5 - 0.12 * S;
    const beaconY = L.baseH + L.housingH - 0.01 * S;
    const beaconBase = makeMesh('fan_beacon_base', beaconBaseGeo, matMotor);
    beaconBase.position.set(beaconX, beaconY, -0.08 * S);
    const beaconDome = markNamedPart(makeMesh('fan_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlow, false));
    beaconDome.position.set(beaconX, beaconY + 0.062 * S, -0.08 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Circular airflow pressure gauge on left side of switch box
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.034 * S], [0, 0.034 * S]], 18);
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('fan_airflow_gauge_body', gaugeBodyGeo, matHardware));
    gaugeBody.position.set(boxX + L.boxW * 0.5 - 0.008 * S, boxY + 0.04 * S, boxZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_fan_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.78, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CFM', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('fan_airflow_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Industrial hazard & nameplate stencil on unobstructed right housing wall
    const matPlate = makeCanvasDecal('mat_fan_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A82E';
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = '#1A1E24';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 6, h * 0.22); ctx2d.lineTo(sx - 16, h * 0.22);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXHAUST UNIT', w * 0.5, h * 0.58, w * 0.88);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('480V // HIGH FLOW', w * 0.5, h * 0.84, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.20 });
    mountSurfaceDecal('fan_side_nameplate', rightWall, matPlate, [0.34 * S, 0.17 * S], {
        face: '-x', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Optional Industrial Rain Hood & Lifting Eyes (`hasRainHood`)
    if (hasRainHood) {
        const hoodTopY = L.baseH + L.housingH + 0.045 * S;
        const hoodProj = 0.34 * S;
        const hoodDrop = 0.11 * S;
        const gussetPts = [
            [0, 0],
            [hoodProj, -hoodDrop],
            [hoodProj, -hoodDrop - 0.032 * S],
            [0, -0.18 * S]
        ];
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
        for (const sx of [-1, 1]) {
            const gusset = makeMesh(`fan_hood_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matHousing);
            gusset.position.set(sx * (L.housingW * 0.5 - 0.025 * S), hoodTopY, L.housingD * 0.5 - 0.02 * S);
            animGroup.add(gusset);
        }
        gussetGeo.dispose();

        const slopeLen = Math.hypot(hoodProj + 0.04 * S, hoodDrop);
        const slopeAng = Math.atan2(hoodDrop, hoodProj);
        const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.04 * S, 0.036 * S, slopeLen, 0.008 * S, 1, 2.5));
        const hoodRoof = markNamedPart(makeMesh('fan_rain_hood_roof', roofGeo, matHousing));
        hoodRoof.position.set(0, hoodTopY - hoodDrop * 0.5 + 0.012 * S, L.housingD * 0.5 + hoodProj * 0.5 - 0.01 * S);
        hoodRoof.rotation.x = slopeAng;
        animGroup.add(hoodRoof);
        roofGeo.dispose();

        const lipGeo = makeRoundedBox(L.housingW + 0.04 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.4);
        const dripLip = makeMesh('fan_rain_hood_lip', lipGeo, matLouver);
        dripLip.position.set(0, hoodTopY - hoodDrop - 0.012 * S, L.housingD * 0.5 + hoodProj + 0.004 * S);
        animGroup.add(dripLip);
        lipGeo.dispose();

        const eyeGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 8, 14);
        for (const sx of [-1, 1]) {
            const eye = makeMesh(`fan_lifting_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matHardware);
            eye.position.set(sx * (L.housingW * 0.34), L.baseH + L.housingH + 0.036 * S, -0.06 * S);
            animGroup.add(eye);
        }
        eyeGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.centerY, -L.housingD * 0.5 - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.centerY, L.housingD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([topWall, botWall, leftWall, rightWall, motorBody], {
        name: 'col_fan_housing', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(switchBox, {
        name: 'col_fan_junction_box', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {}
    });
}