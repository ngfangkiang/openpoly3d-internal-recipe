// Asset: industrial_exhaust_fan | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Z-axis axial impeller)
// Features: Flanged drum shroud, pitched rotor blades, finned rear motor, side control box + gauge, optional safety grille & louver hood

export const meta = {
    id: 'industrial_exhaust_fan',
    name: 'Industrial Exhaust Fan',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ventilation_exhaust'],
    sceneTags: ['fan', 'exhaust', 'ventilation', 'factory', 'machinery', 'industrial', 'hvac'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_hazard', options: ['factory_hazard', 'galvanized_steel', 'sage_workshop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSafetyGrille: { type: 'boolean', group: 'structure', default: true },
        hasLouverHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Factory Hazard Unit',
            values: { colorway: 'factory_hazard', accentColor: '', bladeCount: 6, hasSafetyGrille: true, hasLouverHood: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Duct Fan',
            values: { colorway: 'galvanized_steel', accentColor: '', bladeCount: 4, hasSafetyGrille: false, hasLouverHood: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Extractor',
            values: { colorway: 'sage_workshop', accentColor: '', bladeCount: 8, hasSafetyGrille: true, hasLouverHood: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Fan',
            values: { colorway: 'factory_hazard', accentColor: '#00E5FF', bladeCount: 6, hasSafetyGrille: true, hasLouverHood: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Steel Blower',
            values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', bladeCount: 5, hasSafetyGrille: false, hasLouverHood: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_duct_elbow', 'factory_air_compressor', 'factory_control_console', 'industrial_boiler_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_hazard', 'galvanized_steel', 'sage_workshop'], 'factory_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSafetyGrille = options.hasSafetyGrille !== undefined ? Boolean(options.hasSafetyGrille) : true;
    const hasLouverHood = options.hasLouverHood !== undefined ? Boolean(options.hasLouverHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyGrille, hasLouverHood, nightMode, scale: S });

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
        factory_hazard: {
            housing: '#444C56',
            trim: '#D99B26',
            castIron: '#2C313A',
            blade: '#C8D2DC',
            rubber: '#22262D',
            glow: '#FF9E2C'
        },
        galvanized_steel: {
            housing: '#8B98A6',
            trim: '#3D4652',
            castIron: '#2F3640',
            blade: '#D8E2EC',
            rubber: '#20242B',
            glow: '#00E5FF'
        },
        sage_workshop: {
            housing: '#3E6254',
            trim: '#C9973E',
            castIron: '#283034',
            blade: '#DCE4EC',
            rubber: '#212629',
            glow: '#4CD964'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: 1.26 * S,
        padH: 0.07 * S,
        padD: 0.78 * S,
        skidW: 1.16 * S,
        skidH: 0.08 * S,
        skidD: 0.68 * S,
        baseTopY: 0.15 * S,
        rShroudOuter: 0.54 * S,
        rShroudInner: 0.455 * S,
        rFlange: 0.59 * S,
        shroudDepth: 0.46 * S,
        axleY: 0.74 * S,
        rotorZ: 0.055 * S,
        rHub: 0.115 * S,
        rBladeTip: 0.425 * S,
        rMotor: 0.145 * S,
        motorLen: 0.22 * S,
        motorZ: -0.15 * S,
        ctrlX: 0.69 * S,
        ctrlY: 0.66 * S,
        ctrlZ: 0.0 * S,
        ctrlW: 0.20 * S,
        ctrlH: 0.34 * S,
        ctrlD: 0.24 * S,
        rGauge: 0.066 * S,
        hoodW: 1.02 * S,
        hoodH: 1.02 * S,
        hoodD: 0.26 * S
    });

    const matHousing = makeMat('mat_fan_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.44,
        hdrMetalness: 0.76,
        microKind: 'metal'
    });
    const matCastIron = makeMat('mat_fan_cast_iron', 'secondary_trim', {
        color: pal.castIron,
        roughness: 0.58,
        metalness: 0.40,
        hdrMetalness: 0.68,
        microKind: 'metal'
    });
    const matBlade = makeMat('mat_fan_blade', 'metal_hardware', {
        color: pal.blade,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matHub = makeMat('mat_fan_hub', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_fan_hardware', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_fan_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matEstop = makeMat('mat_fan_estop', 'cloth_accent', {
        color: '#C93B4B',
        roughness: 0.34,
        metalness: 0.08
    });
    const matGlow = makeMat('mat_fan_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_fan_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D99B26';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.33, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.33, Math.PI * 1.95, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CFM', cx, cy + 54, w * 0.5);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const matHazardPlate = makeCanvasDecal('mat_fan_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D99B26';
        ctx2d.fillRect(0, 0, w, 44);
        ctx2d.fillStyle = '#181C24';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 4, 44);
            ctx2d.lineTo(i * 44 - 18, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D99B26';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXHAUST', w * 0.5, 110, w * 0.84);
        ctx2d.fillStyle = '#D99B26';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HIGH RPM', w * 0.5, 154, w * 0.84);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('440V · 3-PHASE', w * 0.5, 206, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fan_housing) matByName.mat_fan_housing.color.set(p.housing);
        if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
        if (matByName.mat_fan_cast_iron) matByName.mat_fan_cast_iron.color.set(p.castIron);
        if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
        if (matByName.mat_fan_hub) matByName.mat_fan_hub.color.set(p.trim);
        if (matByName.mat_fan_rubber) matByName.mat_fan_rubber.color.set(p.rubber);
        if (matByName.mat_fan_beacon) {
            matByName.mat_fan_beacon.color.set(g);
            setDayEmissive(matByName.mat_fan_beacon, g, 0.30);
            setNightEmissive(matByName.mat_fan_beacon, g, 1.55);
        }
        if (matByName.mat_fan_gauge) {
            setDayEmissive(matByName.mat_fan_gauge, g, 0.22);
            setNightEmissive(matByName.mat_fan_gauge, g, 1.15);
        }
    });

    // 1. Heavy Rubber Anti-Vibration Pad & Cast-Iron Skid Base
    const rubberPad = markNamedPart(makeMesh(
        'fan_rubber_plinth',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.022 * S, 2, 2.5),
        matRubber
    ));
    rubberPad.position.set(0, L.padH * 0.5, 0);
    animGroup.add(rubberPad);

    const steelSkid = markNamedPart(makeMesh(
        'fan_steel_skid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.022 * S, 2, 2.5)),
        matCastIron
    ));
    steelSkid.position.set(0, L.padH + L.skidH * 0.5, 0);
    animGroup.add(steelSkid);

    const anchorBoltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`fan_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matHardware);
            bolt.position.set(sx * (L.skidW * 0.42), L.baseTopY + 0.014 * S, sz * (L.skidD * 0.38));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // Gusseted Twin A-Frame Support Cradles
    const cradlePts = [
        [-0.08 * S, 0],
        [0.08 * S, 0],
        [0.055 * S, 0.34 * S],
        [-0.055 * S, 0.34 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.34 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cradle = markNamedPart(makeMesh(`fan_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matCastIron));
        cradle.position.set(sgn * 0.38 * S, L.baseTopY - 0.015 * S, 0);
        cradle.rotation.z = sgn * 0.24;
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // 2. Thick-Walled Flanged Circular Drum Shroud
    const halfD = L.shroudDepth * 0.5;
    const lipThick = 0.048 * S;
    const shroudPairs = [
        [L.rShroudInner, -halfD],
        [L.rShroudInner, halfD],
        [L.rFlange, halfD],
        [L.rFlange, halfD - lipThick],
        [L.rShroudOuter, halfD - lipThick],
        [L.rShroudOuter, -halfD + lipThick],
        [L.rFlange, -halfD + lipThick],
        [L.rFlange, -halfD],
        [L.rShroudInner, -halfD]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile(shroudPairs, 28));
    shroudGeo.rotateX(Math.PI * 0.5);
    const drumShroud = markNamedPart(makeMesh('fan_drum_shroud', shroudGeo, matHousing));
    drumShroud.position.set(0, L.axleY, 0);
    animGroup.add(drumShroud);
    shroudGeo.dispose();

    const frontTrimRingGeo = new THREE.TorusGeometry(L.rFlange - 0.022 * S, 0.018 * S, 8, 28);
    const frontTrimRing = makeMesh('fan_front_trim_ring', frontTrimRingGeo, matTrim);
    frontTrimRing.position.set(0, L.axleY, halfD + 0.008 * S);
    animGroup.add(frontTrimRing);
    frontTrimRingGeo.dispose();

    const flangeBoltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 6);
    flangeBoltGeo.rotateX(Math.PI * 0.5);
    const boltRingR = L.rFlange - 0.022 * S;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const fBolt = makeMesh(`fan_flange_bolt_${i + 1}`, flangeBoltGeo, matHardware);
        fBolt.position.set(Math.cos(ang) * boltRingR, L.axleY + Math.sin(ang) * boltRingR, halfD + 0.014 * S);
        animGroup.add(fBolt);
    }
    flangeBoltGeo.dispose();

    // Top Lifting Eye Shackle (Top-Down Detail)
    const lugBaseGeo = makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.010 * S, 1, 2.5);
    const lugBase = makeMesh('fan_lifting_lug_base', lugBaseGeo, matCastIron);
    lugBase.position.set(0, L.axleY + L.rShroudOuter + 0.01 * S, 0);
    animGroup.add(lugBase);
    lugBaseGeo.dispose();

    const lugRingGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 14);
    const lugRing = makeMesh('fan_lifting_lug_ring', lugRingGeo, matTrim);
    lugRing.position.set(0, L.axleY + L.rShroudOuter + 0.075 * S, 0);
    animGroup.add(lugRing);
    lugRingGeo.dispose();

    // 3. Spinning Axial Impeller Assembly (rotor_pivot centered at [0, L.axleY, L.rotorZ])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubPairs = [
        [0, -0.06 * S],
        [L.rHub, -0.06 * S],
        [L.rHub, 0.025 * S],
        [L.rHub * 0.78, 0.075 * S],
        [L.rHub * 0.34, 0.105 * S],
        [0, 0.112 * S]
    ];
    const hubGeo = makeLatheProfile(hubPairs, 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matHub)));
    hubGeo.dispose();

    const hubNutGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0, 0.026 * S]], 6);
    hubNutGeo.rotateX(Math.PI * 0.5);
    const hubNut = makeMesh('fan_rotor_cap_nut', hubNutGeo, matHardware);
    hubNut.position.set(0, 0, 0.098 * S);
    rotorPivot.add(hubNut);
    hubNutGeo.dispose();

    const bladePts = [
        [-0.038 * S, L.rHub * 0.65],
        [0.038 * S, L.rHub * 0.65],
        [0.092 * S, L.rBladeTip * 0.62],
        [0.088 * S, L.rBladeTip * 0.94],
        [0.035 * S, L.rBladeTip],
        [-0.048 * S, L.rBladeTip],
        [-0.096 * S, L.rBladeTip * 0.90],
        [-0.084 * S, L.rBladeTip * 0.56]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S }));
    bladeGeo.rotateY(0.46);
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const blade = makeMesh(`fan_blade_${i + 1}`, bladeGeo, matBlade);
        blade.rotation.z = ang;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 4. Finned Rear Electric Motor Pod & Radial Spider Support Struts (Back-3/4 Hero Detail)
    const motorPairs = [
        [0, -L.motorLen * 0.5],
        [L.rMotor * 0.72, -L.motorLen * 0.5],
        [L.rMotor, -L.motorLen * 0.36],
        [L.rMotor, L.motorLen * 0.42],
        [L.rMotor * 0.78, L.motorLen * 0.5],
        [0, L.motorLen * 0.5]
    ];
    const motorGeo = makeLatheProfile(motorPairs, 18);
    motorGeo.rotateX(Math.PI * 0.5);
    const motorPod = markNamedPart(makeMesh('fan_motor_pod', motorGeo, matCastIron));
    motorPod.position.set(0, L.axleY, L.motorZ);
    animGroup.add(motorPod);
    motorGeo.dispose();

    const shaftGeo = makeLatheProfile([[0, -0.08 * S], [0.042 * S, -0.08 * S], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 12);
    shaftGeo.rotateX(Math.PI * 0.5);
    const motorShaft = makeMesh('fan_motor_shaft', shaftGeo, matHardware);
    motorShaft.position.set(0, L.axleY, -0.02 * S);
    animGroup.add(motorShaft);
    shaftGeo.dispose();

    const finRingGeo = new THREE.TorusGeometry(L.rMotor + 0.008 * S, 0.012 * S, 6, 18);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`fan_motor_fin_${f + 1}`, finRingGeo, matHousing);
        fin.position.set(0, L.axleY, L.motorZ - 0.06 * S + f * 0.042 * S);
        animGroup.add(fin);
    }
    finRingGeo.dispose();

    const termBoxGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    const termBox = makeMesh('fan_motor_terminal_box', termBoxGeo, matHousing);
    termBox.position.set(0, L.axleY + L.rMotor + 0.025 * S, L.motorZ);
    animGroup.add(termBox);
    termBoxGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pInner = [Math.cos(ang) * (L.rMotor * 0.85), L.axleY + Math.sin(ang) * (L.rMotor * 0.85), L.motorZ + 0.02 * S];
        const pOuter = [Math.cos(ang) * (L.rShroudInner + 0.025 * S), L.axleY + Math.sin(ang) * (L.rShroudInner + 0.025 * S), L.motorZ + 0.02 * S];
        makeStrutBetween(`fan_spider_strut_${s + 1}`, pInner, pOuter, 0.024 * S, matCastIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    }

    // 5. Hero Asymmetric Side Control Cabinet, Gauge, E-Stop, Conduit & Status Beacon (+X Side)
    const ctrlBracketGeo = makeRoundedBox(0.14 * S, 0.20 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    const ctrlBracket = makeMesh('fan_ctrl_bracket', ctrlBracketGeo, matCastIron);
    ctrlBracket.position.set(L.rShroudOuter + 0.045 * S, L.ctrlY, L.ctrlZ);
    animGroup.add(ctrlBracket);
    ctrlBracketGeo.dispose();

    const ctrlBox = markNamedPart(makeMesh(
        'fan_control_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.022 * S, 2, 2.5)),
        matHousing
    ));
    ctrlBox.position.set(L.ctrlX, L.ctrlY, L.ctrlZ);
    animGroup.add(ctrlBox);

    // Circular Airflow Gauge Housing + Clipped Circle Decal
    const gaugePairs = [
        [0, 0],
        [L.rGauge + 0.010 * S, 0],
        [L.rGauge + 0.010 * S, 0.026 * S],
        [L.rGauge, 0.032 * S],
        [0, 0.032 * S]
    ];
    const gaugeBezelGeo = makeLatheProfile(gaugePairs, 18);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('fan_gauge_bezel', gaugeBezelGeo, matTrim));
    gaugeBezel.position.set(L.ctrlX, L.ctrlY + 0.075 * S, L.ctrlZ + L.ctrlD * 0.5 - 0.008 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('fan_rpm_gauge_decal', gaugeBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Emergency-Stop Mushroom Button
    const estopCollarGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.018 * S], [0, 0.018 * S]], 12);
    estopCollarGeo.rotateX(Math.PI * 0.5);
    const estopCollar = makeMesh('fan_estop_collar', estopCollarGeo, matTrim);
    estopCollar.position.set(L.ctrlX, L.ctrlY - 0.075 * S, L.ctrlZ + L.ctrlD * 0.5 - 0.004 * S);
    animGroup.add(estopCollar);
    estopCollarGeo.dispose();

    const estopCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.034 * S, 0.016 * S], [0.034 * S, 0.032 * S], [0, 0.038 * S]], 12);
    estopCapGeo.rotateX(Math.PI * 0.5);
    const estopCap = makeMesh('fan_estop_button', estopCapGeo, matEstop);
    estopCap.position.set(L.ctrlX, L.ctrlY - 0.075 * S, L.ctrlZ + L.ctrlD * 0.5 + 0.010 * S);
    animGroup.add(estopCap);
    estopCapGeo.dispose();

    // Hazard Spec Plate on Outer +X Face of Control Box
    mountSurfaceDecal('fan_hazard_plate_decal', ctrlBox, matHazardPlate, [0.16 * S, 0.22 * S], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Top Status Beacon on Control Box (Localized <= 10% Emissive)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.026 * S], [0.036 * S, 0.040 * S], [0, 0.040 * S]], 12);
    const beaconBase = makeMesh('fan_beacon_base', beaconBaseGeo, matCastIron);
    beaconBase.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.5 - 0.008 * S, L.ctrlZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.042 * S, 12, 10);
    const beacon = markNamedPart(makeMesh('fan_status_beacon', beaconGeo, matGlow, false));
    beacon.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.5 + 0.052 * S, L.ctrlZ);
    animGroup.add(beacon);
    beaconGeo.dispose();

    // Armored Power Conduit from Control Box to Motor Terminal Box
    const conduitPts = [
        [L.ctrlX, L.ctrlY + 0.04 * S, L.ctrlZ - L.ctrlD * 0.45],
        [L.ctrlX - 0.04 * S, L.ctrlY + 0.16 * S, L.motorZ - 0.02 * S],
        [0.34 * S, L.axleY + 0.26 * S, L.motorZ],
        [0.03 * S, L.axleY + L.rMotor + 0.03 * S, L.motorZ]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, 16, 8);
    animGroup.add(makeMesh('fan_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 6. Optional Front Wire Safety Grille (Structure Knob 1)
    if (hasSafetyGrille) {
        const grilleZ = halfD + 0.032 * S;
        const ringRadii = [0.16 * S, 0.29 * S, 0.42 * S];
        const ringBulge = [0.036 * S, 0.024 * S, 0.010 * S];
        for (let rIdx = 0; rIdx < ringRadii.length; rIdx++) {
            const gRingGeo = new THREE.TorusGeometry(ringRadii[rIdx], 0.010 * S, 6, 24);
            const gRing = makeMesh(`fan_grille_ring_${rIdx + 1}`, gRingGeo, matHardware);
            gRing.position.set(0, L.axleY, grilleZ + ringBulge[rIdx]);
            animGroup.add(gRing);
            gRingGeo.dispose();
        }
        for (let bIdx = 0; bIdx < 4; bIdx++) {
            const ang = (bIdx / 4) * Math.PI * 2;
            const barPts = [
                [Math.cos(ang) * 0.06 * S, L.axleY + Math.sin(ang) * 0.06 * S, grilleZ + 0.042 * S],
                [Math.cos(ang) * 0.28 * S, L.axleY + Math.sin(ang) * 0.28 * S, grilleZ + 0.026 * S],
                [Math.cos(ang) * (L.rShroudInner + 0.045 * S), L.axleY + Math.sin(ang) * (L.rShroudInner + 0.045 * S), halfD - 0.005 * S]
            ];
            const barGeo = makeTaperedTube(barPts, 0.011 * S, 8, 6);
            animGroup.add(makeMesh(`fan_grille_bar_${bIdx + 1}`, barGeo, matHardware));
            barGeo.dispose();
        }
        const badgeGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.018 * S], [0.072 * S, 0.024 * S], [0, 0.024 * S]], 16);
        badgeGeo.rotateX(Math.PI * 0.5);
        const grilleBadge = markNamedPart(makeMesh('fan_grille_center_badge', badgeGeo, matTrim));
        grilleBadge.position.set(0, L.axleY, grilleZ + 0.032 * S);
        animGroup.add(grilleBadge);
        badgeGeo.dispose();
    }

    // 7. Optional Rear Weather Exhaust Louver Hood (Structure Knob 2)
    if (hasLouverHood) {
        const hoodCenterZ = -halfD - L.hoodD * 0.5 + 0.025 * S;
        const hoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.hoodW, L.hoodH, L.hoodD, 0.058 * S, L.hoodD - 0.045 * S, 0.016 * S, { face: '-z' }
        ));
        const louverHood = markNamedPart(makeMesh('fan_louver_hood', hoodGeo, matHousing));
        louverHood.position.set(0, L.axleY, hoodCenterZ);
        animGroup.add(louverHood);
        hoodGeo.dispose();

        const slatW = L.hoodW - 0.095 * S;
        const slatGeo = makeRoundedBox(slatW, 0.145 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        for (let lIdx = 0; lIdx < 4; lIdx++) {
            const slat = makeMesh(`fan_louver_slat_${lIdx + 1}`, slatGeo, matTrim);
            slat.position.set(0, L.axleY - 0.285 * S + lIdx * 0.19 * S, hoodCenterZ - L.hoodD * 0.34);
            slat.rotation.x = 0.42;
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const linkageGeo = makeRoundedBox(0.026 * S, 0.68 * S, 0.032 * S, 0.006 * S, 1, 2.5);
        const linkage = makeMesh('fan_louver_linkage', linkageGeo, matHardware);
        linkage.position.set(-L.hoodW * 0.5 - 0.012 * S, L.axleY, hoodCenterZ - L.hoodD * 0.20);
        animGroup.add(linkage);
        linkageGeo.dispose();
    }

    // Standard Pipe/Duct Interface Sockets & Colliders
    const rearPortZ = hasLouverHood ? -(halfD + L.hoodD - 0.025 * S) : -halfD;
    const frontPortZ = hasSafetyGrille ? (halfD + 0.068 * S) : halfD;
    addSocket('port_a', animGroup, [0, L.axleY, rearPortZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.axleY, frontPortZ], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([rubberPad, steelSkid, drumShroud], { name: 'col_exhaust_fan_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([ctrlBox, beacon], { name: 'col_exhaust_fan_ctrl', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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