// Asset: jewelry_polishing_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Benchtop dual-wheel jeweler's polishing lathe with spinning X-axis muslin/felt buffs,
// optional dust-collector splash hoods + acrylic eye shields, gooseneck work lamp, and RPM gauge.

export const meta = {
    id: 'jewelry_polishing_wheel',
    name: 'Jewelry Polishing Wheel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'benchtop_crafting'],
    sceneTags: ['jewelry', 'polishing', 'buffing', 'lathe', 'workshop', 'machinery', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_brass', options: ['artisan_brass', 'workshop_teal', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSplashHoods: { type: 'boolean', group: 'structure', default: true },
        hasWorkLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artisan Brass Bench Lathe',
            values: { colorway: 'artisan_brass', accentColor: '', wheelSize: 1.0, hasSplashHoods: true, hasWorkLamp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Buffer',
            values: { colorway: 'industrial_slate', accentColor: '', wheelSize: 0.85, hasSplashHoods: false, hasWorkLamp: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Studio Polisher',
            values: { colorway: 'workshop_teal', accentColor: '', wheelSize: 1.2, hasSplashHoods: true, hasWorkLamp: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Inspection Mode',
            values: { colorway: 'artisan_brass', accentColor: '#FF9E2C', wheelSize: 1.05, hasSplashHoods: true, hasWorkLamp: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Wheel With Lamp',
            values: { colorway: 'workshop_teal', accentColor: '#00E5FF', wheelSize: 1.1, hasSplashHoods: false, hasWorkLamp: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'benchtop_drill_press',
        'ultrasonic_jewelry_cleaner',
        'precision_micro_lathe',
        'jeweler_soldering_station'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_brass', 'workshop_teal', 'industrial_slate'], 'artisan_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelSize = clamp(options.wheelSize, 0.85, 1.2, 1.0);
    const hasSplashHoods = options.hasSplashHoods !== undefined ? Boolean(options.hasSplashHoods) : true;
    const hasWorkLamp = options.hasWorkLamp !== undefined ? Boolean(options.hasWorkLamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelSize, hasSplashHoods, hasWorkLamp, nightMode, scale: S });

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
        artisan_brass: {
            housing: '#2D4B5A',
            darkCast: '#2B313A',
            brass: '#D4A24C',
            steel: '#C4CFD9',
            cotton: '#F5EFE2',
            felt: '#E5CFA3',
            rouge: '#9E3434',
            rubber: '#23272E',
            glow: '#FF9E2C'
        },
        workshop_teal: {
            housing: '#2F6F6B',
            darkCast: '#263036',
            brass: '#D8AD5C',
            steel: '#C9D4DE',
            cotton: '#F4F1E8',
            felt: '#DFC592',
            rouge: '#4A8B5C',
            rubber: '#20252B',
            glow: '#00E5FF'
        },
        industrial_slate: {
            housing: '#4A5260',
            darkCast: '#2A2E36',
            brass: '#C99848',
            steel: '#B8C4D0',
            cotton: '#EFEAE0',
            felt: '#D8C49B',
            rouge: '#A63A3A',
            rubber: '#1F2329',
            glow: '#FF6B4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.036 * S;
    const baseH = 0.135 * S;
    const baseTopY = footH + baseH;
    const rWheel = 0.185 * wheelSize * S;
    const axleY = baseTopY + Math.max(0.24 * S, rWheel + 0.068 * S);

    const L = strictLayout({
        S,
        wheelSize,
        footH,
        baseW: 0.98 * S,
        baseH,
        baseD: 0.56 * S,
        baseTopY,
        rMotor: 0.138 * S,
        motorLen: 0.36 * S,
        axleY,
        axleZ: -0.02 * S,
        rSpindle: 0.022 * S,
        wheelX: 0.355 * S,
        rWheel,
        wheelThick: 0.078 * S,
        rHoodIn: rWheel + 0.036 * S,
        rHoodOut: rWheel + 0.056 * S,
        hoodWidth: 0.125 * S,
        rGauge: 0.054 * S,
        rKnob: 0.034 * S,
        rPort: 0.048 * S,
        consoleY: footH + baseH * 0.52,
        consoleFrontZ: 0.285 * S
    });

    const matHousing = makeMat('mat_polish_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.32,
        hdrMetalness: 0.62,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDarkCast = makeMat('mat_polish_dark_cast', 'secondary_trim', {
        color: pal.darkCast,
        roughness: 0.48,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_polish_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matSteelSpin = makeMat('mat_polish_steel_spin', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matBrassSpin = makeMat('mat_polish_brass_spin', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matCotton = makeMat('mat_polish_cotton', 'cloth_accent', {
        color: pal.cotton,
        roughness: 0.85,
        metalness: 0.02,
        microKind: 'cloth',
        aoAxis: 'radial_x'
    });
    const matFelt = makeMat('mat_polish_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_polish_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matRouge = makeMat('mat_polish_rouge', 'wood_natural', {
        color: pal.rouge,
        roughness: 0.62,
        metalness: 0.04,
        microKind: 'cork'
    });
    const matGlass = makeMat('mat_polish_shield_glass', 'glass_clear', {
        color: '#BCE6F8',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false
    });
    const matGlow = makeMat('mat_polish_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLampBulb = makeMat('mat_polish_lamp_bulb', 'emissive_core', {
        color: '#FFF6E0',
        roughness: 0.12,
        metalness: 0.05,
        emissive: '#FFE4A8',
        emissiveIntensity: nightMode ? 1.85 : 0.22,
        dayEmissive: '#FFE4A8',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFE4A8',
        nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_polish_housing) matByName.mat_polish_housing.color.set(p.housing);
        if (matByName.mat_polish_dark_cast) matByName.mat_polish_dark_cast.color.set(p.darkCast);
        if (matByName.mat_polish_brass) matByName.mat_polish_brass.color.set(p.brass);
        if (matByName.mat_polish_brass_spin) matByName.mat_polish_brass_spin.color.set(p.brass);
        if (matByName.mat_polish_steel_spin) matByName.mat_polish_steel_spin.color.set(p.steel);
        if (matByName.mat_polish_cotton) matByName.mat_polish_cotton.color.set(p.cotton);
        if (matByName.mat_polish_felt) matByName.mat_polish_felt.color.set(p.felt);
        if (matByName.mat_polish_rouge) matByName.mat_polish_rouge.color.set(p.rouge);
        if (matByName.mat_polish_beacon) {
            matByName.mat_polish_beacon.color.set(g);
            setDayEmissive(matByName.mat_polish_beacon, g, 0.28);
            setNightEmissive(matByName.mat_polish_beacon, g, 1.65);
        }
    });

    // 1. Cast-iron benchtop plinth + 4 anti-vibration rubber feet + 4 brass bench bolts
    const basePlinth = markNamedPart(makeMesh(
        'polish_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, 2.45)),
        matHousing
    ));
    basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.058 * S, 0.012 * S],
        [0.048 * S, L.footH + 0.012 * S],
        [0, L.footH + 0.012 * S]
    ], 14);
    const boltGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.024 * S, 0.012 * S],
        [0.018 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`polish_rubber_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.41), 0, sz * (L.baseD * 0.37));
            animGroup.add(foot);

            const bolt = makeMesh(`polish_base_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseTopY - 0.004 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Central pedestal column + horizontal motor housing + cooling fins + end bells
    const pedH = L.axleY - L.baseTopY - L.rMotor * 0.55;
    const pedestal = markNamedPart(makeMesh(
        'polish_motor_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, pedH + 0.04 * S, 0.24 * S, 0.024 * S, 2, 2.4, 0.84)),
        matDarkCast
    ));
    pedestal.position.set(0, L.baseTopY + pedH * 0.5 - 0.01 * S, L.axleZ);
    animGroup.add(pedestal);

    const motorGeo = makeLatheProfile([
        [0, -L.motorLen * 0.5],
        [L.rMotor * 0.72, -L.motorLen * 0.5],
        [L.rMotor * 0.94, -L.motorLen * 0.44],
        [L.rMotor, -L.motorLen * 0.36],
        [L.rMotor, L.motorLen * 0.36],
        [L.rMotor * 0.94, L.motorLen * 0.44],
        [L.rMotor * 0.72, L.motorLen * 0.5],
        [0, L.motorLen * 0.5]
    ], 22);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorBarrel = markNamedPart(makeMesh('polish_motor_barrel', bakeConvexEdgeHighlight(motorGeo), matHousing));
    motorBarrel.position.set(0, L.axleY, L.axleZ);
    animGroup.add(motorBarrel);
    motorGeo.dispose();

    const finRingGeo = makeLatheProfile([
        [L.rMotor - 0.006 * S, -0.009 * S],
        [L.rMotor + 0.014 * S, -0.006 * S],
        [L.rMotor + 0.014 * S, 0.006 * S],
        [L.rMotor - 0.006 * S, 0.009 * S]
    ], 20);
    finRingGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const fx = (-0.10 + i * 0.05) * S;
        const fin = makeMesh(`polish_motor_fin_${i + 1}`, finRingGeo, matDarkCast);
        fin.position.set(fx, L.axleY, L.axleZ);
        animGroup.add(fin);
    }
    finRingGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.064 * S, 0.036 * S],
        [0.044 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const bell = makeMesh(`polish_motor_endbell_${sgn > 0 ? 'l' : 'r'}`, bellGeo, matDarkCast);
        bell.rotation.z = -sgn * Math.PI * 0.5;
        bell.position.set(sgn * (L.motorLen * 0.48), L.axleY, L.axleZ);
        animGroup.add(bell);
    }
    bellGeo.dispose();

    const junctionBox = markNamedPart(makeMesh(
        'polish_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.058 * S, 0.11 * S, 0.012 * S, 2, 2.4)),
        matDarkCast
    ));
    junctionBox.position.set(0, L.axleY + L.rMotor + 0.018 * S, L.axleZ - 0.01 * S);
    animGroup.add(junctionBox);

    const rearGrille = makeMesh(
        'polish_rear_vent_panel',
        makeRecessedPanel(0.24 * S, 0.082 * S, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matDarkCast
    );
    rearGrille.position.set(0, L.consoleY, -L.baseD * 0.5 + 0.004 * S);
    animGroup.add(rearGrille);

    const cordGrommetGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.026 * S, 0.018 * S],
        [0.016 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 12);
    cordGrommetGeo.rotateX(-Math.PI * 0.5);
    const cordGrommet = makeMesh('polish_power_grommet', cordGrommetGeo, matRubber);
    cordGrommet.position.set(-0.18 * S, L.consoleY, -L.baseD * 0.5 + 0.006 * S);
    animGroup.add(cordGrommet);
    cordGrommetGeo.dispose();

    // 3. Front control console: RPM analog gauge, rotary speed dial (gear_pivot), toggle switch, LED & brass nameplate
    const consoleFace = markNamedPart(makeMesh(
        'polish_control_console',
        makeRecessedPanel(0.48 * S, 0.102 * S, 0.032 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matDarkCast
    ));
    consoleFace.position.set(0, L.consoleY, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(consoleFace);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.024 * S],
        [L.rGauge * 0.92, 0.028 * S],
        [0, 0.028 * S]
    ], 20);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('polish_rpm_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-0.145 * S, L.consoleY, L.baseD * 0.5 + 0.002 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matRpmDial = makeCanvasDecal('mat_polish_rpm_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8EEF4';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.78, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.22);
        ctx2d.stroke();
        for (let t = 0; t <= 6; t++) {
            const ang = Math.PI * 0.78 + (t / 6) * Math.PI * 1.44;
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.52);
        ctx2d.strokeStyle = '#FF5533';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('polish_rpm_dial_decal', gaugeBody, matRpmDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    const knobPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.145 * S, L.consoleY, L.baseD * 0.5 + 0.012 * S], {
        role: 'speed_dial',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-135, 135] }
    }));
    const knobGeo = makeLatheProfile([
        [0, 0],
        [L.rKnob, 0],
        [L.rKnob, 0.022 * S],
        [L.rKnob * 0.86, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    knobGeo.rotateX(Math.PI * 0.5);
    knobPivot.add(makeMesh('polish_speed_knob', knobGeo, matBrass));
    knobGeo.dispose();
    const knobPointer = makeMesh('polish_knob_pointer', makeRoundedBox(0.010 * S, L.rKnob * 0.82, 0.012 * S, 0.003 * S, 1, 2.4), matDarkCast);
    knobPointer.position.set(0, L.rKnob * 0.22, 0.028 * S);
    knobPivot.add(knobPointer);

    const switchBase = makeMesh('polish_switch_plate', makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.4), matBrass);
    switchBase.position.set(0.018 * S, L.consoleY, L.baseD * 0.5 + 0.012 * S);
    const switchBat = makeMesh('polish_power_toggle', makeRoundedBox(0.016 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.4), matDarkCast);
    switchBat.position.set(0.018 * S, L.consoleY + 0.006 * S, L.baseD * 0.5 + 0.024 * S);
    switchBat.rotation.x = -0.28;
    const ledBezel = makeMesh('polish_led_bezel', makeRoundedBox(0.030 * S, 0.030 * S, 0.018 * S, 0.006 * S, 1, 2.4), matBrass);
    ledBezel.position.set(-0.044 * S, L.consoleY, L.baseD * 0.5 + 0.012 * S);
    const ledLens = makeMesh('polish_status_led', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
    ledLens.position.set(-0.044 * S, L.consoleY, L.baseD * 0.5 + 0.020 * S);
    animGroup.add(switchBase, switchBat, ledBezel, ledLens);

    const matBrandPlate = makeCanvasDecal('mat_polish_brand_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2E5C6';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AURUM BUFF 7000', w * 0.5, h * 0.62, w * 0.84);
    }, { width: 256, height: 96, transparent: false, roughness: 0.30, metalness: 0.45 });
    mountSurfaceDecal('polish_brand_nameplate', basePlinth, matBrandPlate, [0.18 * S, 0.062 * S], {
        face: '+z',
        offsetUV: [-0.34 * S, 0],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 4. Dual rear dust-extraction vacuum ports (always present for port_a & port_b sockets)
    const portGeo = makeLatheProfile([
        [L.rPort * 0.72, 0],
        [L.rPort * 1.28, 0],
        [L.rPort * 1.28, 0.020 * S],
        [L.rPort, 0.020 * S],
        [L.rPort, 0.088 * S],
        [L.rPort * 0.72, 0.088 * S]
    ], 16);
    portGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`polish_dust_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matDarkCast);
        portMesh.position.set(sgn * L.wheelX, L.consoleY, -L.baseD * 0.5 + 0.012 * S);
        animGroup.add(portMesh);
    }
    portGeo.dispose();

    // 5. Spinning X-axis spindle + dual polishing wheels (strictly centered at rotor_pivot [0, 0, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
        role: 'polishing_spindle',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfShaft = L.wheelX + L.wheelThick * 0.5 + 0.055 * S;
    const spindleGeo = makeLatheProfile([
        [0, -halfShaft],
        [L.rSpindle * 0.45, -halfShaft],
        [L.rSpindle * 0.85, -halfShaft + 0.032 * S],
        [L.rSpindle, -L.wheelX],
        [L.rSpindle, L.wheelX],
        [L.rSpindle * 0.85, halfShaft - 0.032 * S],
        [L.rSpindle * 0.45, halfShaft],
        [0, halfShaft]
    ], 14);
    spindleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('polish_spindle_shaft', spindleGeo, matSteelSpin)));
    spindleGeo.dispose();

    const cottonGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.5],
        [L.rWheel * 0.34, -L.wheelThick * 0.5],
        [L.rWheel * 0.62, -L.wheelThick * 0.48],
        [L.rWheel * 0.66, -L.wheelThick * 0.43],
        [L.rWheel * 0.86, -L.wheelThick * 0.45],
        [L.rWheel * 0.96, -L.wheelThick * 0.36],
        [L.rWheel, -L.wheelThick * 0.16],
        [L.rWheel * 0.98, 0],
        [L.rWheel, L.wheelThick * 0.16],
        [L.rWheel * 0.96, L.wheelThick * 0.36],
        [L.rWheel * 0.86, L.wheelThick * 0.45],
        [L.rWheel * 0.66, L.wheelThick * 0.43],
        [L.rWheel * 0.62, L.wheelThick * 0.48],
        [L.rWheel * 0.34, L.wheelThick * 0.5],
        [0, L.wheelThick * 0.5]
    ], 24);
    cottonGeo.rotateZ(-Math.PI * 0.5);
    const wheelLeft = markNamedPart(makeMesh('polish_cotton_wheel_l', cottonGeo, matCotton));
    wheelLeft.position.set(L.wheelX, 0, 0);
    rotorPivot.add(wheelLeft);
    cottonGeo.dispose();

    const feltGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.44],
        [L.rWheel * 0.36, -L.wheelThick * 0.44],
        [L.rWheel * 0.90, -L.wheelThick * 0.42],
        [L.rWheel * 0.97, -L.wheelThick * 0.28],
        [L.rWheel * 0.97, L.wheelThick * 0.28],
        [L.rWheel * 0.90, L.wheelThick * 0.42],
        [L.rWheel * 0.36, L.wheelThick * 0.44],
        [0, L.wheelThick * 0.44]
    ], 24);
    feltGeo.rotateZ(-Math.PI * 0.5);
    const wheelRight = markNamedPart(makeMesh('polish_felt_wheel_r', feltGeo, matFelt));
    wheelRight.position.set(-L.wheelX, 0, 0);
    rotorPivot.add(wheelRight);
    feltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.011 * S],
        [L.rWheel * 0.35, -0.011 * S],
        [L.rWheel * 0.35, 0.004 * S],
        [L.rWheel * 0.24, 0.011 * S],
        [0, 0.011 * S]
    ], 16);
    flangeGeo.rotateZ(-Math.PI * 0.5);
    const nutGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.032 * S, -0.012 * S],
        [0.032 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 6);
    nutGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const halfT = sgn > 0 ? L.wheelThick * 0.5 : L.wheelThick * 0.44;
        const flIn = makeMesh(`polish_arbor_flange_${side}_in`, flangeGeo, matBrassSpin);
        flIn.position.set(sgn * (L.wheelX - halfT - 0.006 * S), 0, 0);
        const flOut = makeMesh(`polish_arbor_flange_${side}_out`, flangeGeo, matBrassSpin);
        flOut.position.set(sgn * (L.wheelX + halfT + 0.006 * S), 0, 0);
        const nut = makeMesh(`polish_arbor_nut_${side}`, nutGeo, matSteelSpin);
        nut.position.set(sgn * (L.wheelX + halfT + 0.024 * S), 0, 0);
        rotorPivot.add(flIn, flOut, nut);
    }
    flangeGeo.dispose();
    nutGeo.dispose();

    // 6. Optional Protective Splash Hoods + Clear Acrylic Safety Shields (structure knob)
    if (hasSplashHoods) {
        const arcPts = [];
        const arcSteps = 14;
        const startAng = -0.32 * Math.PI;
        const endAng = 0.88 * Math.PI;
        for (let i = 0; i <= arcSteps; i++) {
            const a = startAng + (i / arcSteps) * (endAng - startAng);
            arcPts.push([-Math.cos(a) * L.rHoodOut, Math.sin(a) * L.rHoodOut]);
        }
        for (let i = arcSteps; i >= 0; i--) {
            const a = startAng + (i / arcSteps) * (endAng - startAng);
            arcPts.push([-Math.cos(a) * L.rHoodIn, Math.sin(a) * L.rHoodIn]);
        }
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, L.hoodWidth, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
        const shieldGeo = makeRoundedBox(L.hoodWidth * 0.94, 0.105 * S, 0.010 * S, 0.004 * S, 1, 2.4);
        const bracketGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.036 * S, 0.005 * S, 1, 2.4);
        const ductH = L.axleY - L.baseTopY;
        const ductGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, ductH + 0.03 * S, 0.115 * S, 0.016 * S, 2, 2.4));

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const hoodGroup = makeGroup(`polish_hood_group_${side}`);
            hoodGroup.position.set(sgn * L.wheelX, L.axleY, L.axleZ);

            const hoodShell = markNamedPart(makeMesh(`polish_splash_hood_${side}`, hoodGeo, matHousing));
            hoodGroup.add(hoodShell);

            const shieldBracket = makeMesh(`polish_shield_bracket_${side}`, bracketGeo, matBrass);
            shieldBracket.position.set(0, L.rHoodOut * 0.94, L.rHoodOut * 0.44);
            hoodGroup.add(shieldBracket);

            const shieldMesh = markNamedPart(makeMesh(`polish_eye_shield_${side}`, shieldGeo, matGlass, false));
            shieldMesh.position.set(0, L.rHoodOut * 0.78, L.rHoodOut * 0.72);
            shieldMesh.rotation.x = 0.58;
            hoodGroup.add(shieldMesh);

            animGroup.add(hoodGroup);

            const duct = makeMesh(`polish_dust_duct_${side}`, ductGeo, matDarkCast);
            duct.position.set(sgn * L.wheelX, L.baseTopY + ductH * 0.5 - 0.015 * S, L.axleZ - L.rHoodIn * 0.78);
            animGroup.add(duct);
        }
        hoodGeo.dispose();
        shieldGeo.dispose();
        bracketGeo.dispose();
        ductGeo.dispose();
    }

    // 7. Optional Asymmetric Gooseneck Work Lamp + Front Rouge Compound Tray (structure knob + hero asymmetry)
    if (hasWorkLamp) {
        const lampMountY = L.axleY + L.rMotor + 0.042 * S;
        const lampBase = makeMesh('polish_lamp_base', makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.032 * S, 0.022 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]
        ], 12), matBrass);
        lampBase.position.set(0.032 * S, lampMountY - 0.008 * S, L.axleZ - 0.015 * S);
        animGroup.add(lampBase);

        const neckPts = [
            [0.032 * S, lampMountY + 0.014 * S, L.axleZ - 0.015 * S],
            [0.085 * S, lampMountY + 0.14 * S, L.axleZ - 0.04 * S],
            [0.145 * S, lampMountY + 0.22 * S, L.axleZ + 0.05 * S],
            [0.175 * S, lampMountY + 0.21 * S, L.axleZ + 0.15 * S]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S], 18, 10);
        animGroup.add(markNamedPart(makeMesh('polish_lamp_gooseneck', neckGeo, matBrass)));
        neckGeo.dispose();

        const shadeGeo = makeLatheProfile([
            [0, 0.048 * S],
            [0.022 * S, 0.046 * S],
            [0.054 * S, 0.018 * S],
            [0.068 * S, -0.026 * S],
            [0.058 * S, -0.026 * S],
            [0.044 * S, 0.010 * S],
            [0, 0.022 * S]
        ], 18);
        const lampShade = markNamedPart(makeMesh('polish_lamp_shade', shadeGeo, matHousing));
        lampShade.position.set(0.178 * S, lampMountY + 0.195 * S, L.axleZ + 0.165 * S);
        lampShade.rotation.set(0.42, 0, -0.22);
        animGroup.add(lampShade);
        shadeGeo.dispose();

        const bulb = makeMesh('polish_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matLampBulb, false);
        bulb.position.set(0.172 * S, lampMountY + 0.178 * S, L.axleZ + 0.175 * S);
        animGroup.add(bulb);

        // Front-right jeweler's rouge compound bar & brass tray
        const trayMesh = markNamedPart(makeMesh(
            'polish_compound_tray',
            makeRecessedPanel(0.20 * S, 0.032 * S, 0.14 * S, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
            matBrass
        ));
        trayMesh.position.set(-0.34 * S, L.baseTopY + 0.010 * S, 0.16 * S);
        animGroup.add(trayMesh);

        const rougeBar = markNamedPart(makeMesh(
            'polish_rouge_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.034 * S, 0.054 * S, 0.008 * S, 2, 2.3)),
            matRouge
        ));
        rougeBar.position.set(-0.345 * S, L.baseTopY + 0.024 * S, 0.155 * S);
        rougeBar.rotation.y = 0.18;
        animGroup.add(rougeBar);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.wheelX, L.consoleY, -L.baseD * 0.5 - 0.076 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.wheelX, L.consoleY, -L.baseD * 0.5 - 0.076 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal, motorBarrel], { name: 'col_polisher_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_polisher_wheels', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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