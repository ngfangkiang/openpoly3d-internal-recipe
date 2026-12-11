// Asset: factory_ventilation_fan | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Double-walled flanged duct, pitched axial impeller, rear ribbed motor, side control box + gauge, optional safety grille & exhaust louver hood.

export const meta = {
    id: 'factory_ventilation_fan',
    name: 'Factory Ventilation Fan',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['fan', 'ventilation', 'exhaust', 'factory', 'machinery', 'industrial', 'hvac'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'hazard_yellow', 'oxide_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSafetyGrille: { type: 'boolean', group: 'structure', default: true },
        hasExhaustHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Slate Hero',
            values: { colorway: 'industrial_slate', accentColor: '', bladeCount: 6, hasSafetyGrille: true, hasExhaustHood: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Blade Open Duct',
            values: { colorway: 'oxide_green', accentColor: '', bladeCount: 4, hasSafetyGrille: false, hasExhaustHood: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Hazard Unit',
            values: { colorway: 'hazard_yellow', accentColor: '', bladeCount: 8, hasSafetyGrille: true, hasExhaustHood: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Fan',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bladeCount: 6, hasSafetyGrille: true, hasExhaustHood: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: '5-Blade Hooded Extractor',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', bladeCount: 5, hasSafetyGrille: false, hasExhaustHood: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['factory_conveyor_belt', 'factory_steam_boiler', 'factory_control_console', 'factory_overhead_pipe_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'hazard_yellow', 'oxide_green'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSafetyGrille = options.hasSafetyGrille !== undefined ? Boolean(options.hasSafetyGrille) : true;
    const hasExhaustHood = options.hasExhaustHood !== undefined ? Boolean(options.hasExhaustHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyGrille, hasExhaustHood, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_slate: { shroud: '#4B5563', frame: '#2E343D', blade: '#C6D0DC', trim: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
        hazard_yellow: { shroud: '#D69E2E', frame: '#2A2F37', blade: '#DCE4EC', trim: '#3A414A', base: '#22262E', glow: '#FF3B6B' },
        oxide_green: { shroud: '#3B6E57', frame: '#2B3238', blade: '#D4A24C', trim: '#B8C4D0', base: '#242A2E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasSafetyGrille,
        hasExhaustHood,
        plinthW: 1.44 * S,
        plinthH: 0.14 * S,
        plinthD: 0.86 * S,
        rDuctInner: 0.50 * S,
        rDuctOuter: 0.58 * S,
        rFlange: 0.65 * S,
        ductDepth: 0.56 * S,
        axleY: 0.92 * S,
        rotorZ: 0.06 * S,
        rHub: 0.145 * S,
        rBladeTip: 0.468 * S,
        rMotor: 0.185 * S,
        motorLen: 0.40 * S,
        ctrlBoxW: 0.24 * S,
        ctrlBoxH: 0.36 * S,
        ctrlBoxD: 0.22 * S,
        ctrlBoxX: 0.72 * S,
        ctrlBoxY: 0.84 * S,
        rGauge: 0.068 * S
    });

    const matBase = makeMat('mat_fan_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_fan_rubber', 'secondary_trim', { color: '#1F2329', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matShroud = makeMat('mat_fan_shroud', 'primary_surface', { color: pal.shroud, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_fan_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matTrim = makeMat('mat_fan_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matBlade = makeMat('mat_fan_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matHub = makeMat('mat_fan_hub', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matGlow = makeMat('mat_fan_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fan_shroud) matByName.mat_fan_shroud.color.set(p.shroud);
        if (matByName.mat_fan_frame) matByName.mat_fan_frame.color.set(p.frame);
        if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
        if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
        if (matByName.mat_fan_hub) matByName.mat_fan_hub.color.set(p.trim);
        if (matByName.mat_fan_base) matByName.mat_fan_base.color.set(p.base);
        if (matByName.mat_fan_beacon) {
            matByName.mat_fan_beacon.color.set(g);
            setDayEmissive(matByName.mat_fan_beacon, g, 0.30);
            setNightEmissive(matByName.mat_fan_beacon, g, 1.55);
        }
    });

    // 1. Concrete & Rubber-Isolated Plinth Base
    const plinthBase = markNamedPart(makeMesh('fan_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.025 * S, 2, 2.5)), matBase));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const padGeo = makeRoundedBox(0.20 * S, 0.036 * S, 0.20 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.009 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`fan_isolator_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.plinthW * 0.40), L.plinthH + 0.012 * S, sz * (L.plinthD * 0.34));
            const bolt = makeMesh(`fan_anchor_bolt_${tag}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.plinthW * 0.40), L.plinthH + 0.034 * S, sz * (L.plinthD * 0.34));
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const matPlinthPlate = makeCanvasDecal('mat_fan_plinth_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 20, 0);
            ctx2d.lineTo(i * 42 + 6, 26);
            ctx2d.lineTo(i * 42 - 14, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VENT-04  HIGH AIRFLOW', w * 0.5, h * 0.64, w * 0.88);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('fan_hazard_plate', plinthBase, matPlinthPlate, [0.52 * S, 0.105 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 2. Heavy Steel Support Stanchions & Cradle
    const stanchionH = L.axleY - L.plinthH - 0.14 * S;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, stanchionH, 0.44 * S, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const leg = markNamedPart(makeMesh(`fan_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matFrame));
        leg.position.set(sx * (L.rDuctOuter - 0.04 * S), L.plinthH + stanchionH * 0.5 - 0.015 * S, 0);
        animGroup.add(leg);
    }
    stanchionGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.40 * S, 0.022 * S, 2, 2.5));
    const cradle = makeMesh('fan_lower_cradle', cradleGeo, matFrame);
    cradle.position.set(0, L.plinthH + 0.13 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    // 3. Double-Walled Flanged Cylindrical Duct Shroud (Watertight Closed-Wall Lathe)
    const halfD = L.ductDepth * 0.5;
    const flangeT = 0.048 * S;
    const ductProfile = [
        [L.rFlange, halfD],
        [L.rFlange, halfD - flangeT],
        [L.rDuctOuter, halfD - flangeT],
        [L.rDuctOuter, -halfD + flangeT],
        [L.rFlange, -halfD + flangeT],
        [L.rFlange, -halfD],
        [L.rDuctInner, -halfD],
        [L.rDuctInner, halfD],
        [L.rFlange, halfD]
    ];
    const ductGeo = bakeConvexEdgeHighlight(makeLatheProfile(ductProfile, 28, null, 38));
    ductGeo.rotateX(Math.PI * 0.5);
    const ductShroud = markNamedPart(makeMesh('fan_duct_shroud', ductGeo, matShroud));
    ductShroud.position.set(0, L.axleY, 0);
    animGroup.add(ductShroud);
    ductGeo.dispose();

    // Front & Rear Flange Hex Bolts
    const flangeBoltGeo = makeRoundedBox(0.038 * S, 0.038 * S, 0.028 * S, 0.007 * S, 1, 2.6);
    const rBoltRing = (L.rDuctOuter + L.rFlange) * 0.5;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bx = Math.cos(ang) * rBoltRing;
        const by = L.axleY + Math.sin(ang) * rBoltRing;
        const fb = makeMesh(`fan_flange_bolt_f_${i + 1}`, flangeBoltGeo, matTrim);
        fb.position.set(bx, by, halfD + 0.010 * S);
        fb.rotation.z = ang;
        animGroup.add(fb);
    }
    flangeBoltGeo.dispose();

    // Top Lifting Eyebolt Lug (Asymmetric / Functional Top-Down Detail)
    const lugGeo = makeRoundedBox(0.12 * S, 0.08 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    const liftLug = makeMesh('fan_lifting_lug', lugGeo, matFrame);
    liftLug.position.set(0, L.axleY + L.rDuctOuter + 0.028 * S, 0);
    animGroup.add(liftLug);
    lugGeo.dispose();

    // 4. Rear Electric Drive Motor Housing, Cooling Fins & Internal Stator Spider
    const motorZStart = -0.02 * S;
    const motorZEnd = motorZStart - L.motorLen;
    const motorGeo = makeLatheProfile([
        [0, 0],
        [L.rMotor * 0.92, 0],
        [L.rMotor, 0.03 * S],
        [L.rMotor, L.motorLen * 0.78],
        [L.rMotor * 0.88, L.motorLen * 0.84],
        [L.rMotor * 0.82, L.motorLen],
        [0, L.motorLen]
    ], 18);
    motorGeo.rotateX(-Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('fan_motor_body', motorGeo, matFrame));
    motorBody.position.set(0, L.axleY, motorZStart);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(0.022 * S, 0.056 * S, L.motorLen * 0.62, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 6; f++) {
        const ang = (f / 6) * Math.PI * 2;
        const fin = makeMesh(`fan_motor_fin_${f + 1}`, finGeo, matShroud);
        fin.position.set(
            Math.cos(ang) * (L.rMotor + 0.012 * S),
            L.axleY + Math.sin(ang) * (L.rMotor + 0.012 * S),
            motorZStart - L.motorLen * 0.42
        );
        fin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const statorZ = -0.18 * S;
    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pIn = [Math.cos(ang) * (L.rMotor * 0.82), L.axleY + Math.sin(ang) * (L.rMotor * 0.82), statorZ];
        const pOut = [Math.cos(ang) * (L.rDuctInner + 0.015 * S), L.axleY + Math.sin(ang) * (L.rDuctInner + 0.015 * S), statorZ];
        makeStrutBetween(`fan_stator_strut_${s + 1}`, pIn, pOut, 0.026 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    }

    // 5. Asymmetric Side Electrical Control Box, Conduit, Gauge & Status Beacon (+X side)
    const ctrlBracket = makeMesh('fan_ctrl_bracket', makeRoundedBox(0.16 * S, 0.18 * S, 0.14 * S, 0.012 * S, 1, 2.5), matFrame);
    ctrlBracket.position.set(L.rDuctOuter + 0.03 * S, L.ctrlBoxY, 0.02 * S);
    animGroup.add(ctrlBracket);

    const ctrlBox = markNamedPart(makeMesh('fan_control_box', bakeConvexEdgeHighlight(makeRecessedPanel(L.ctrlBoxW, L.ctrlBoxH, L.ctrlBoxD, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' })), matFrame));
    ctrlBox.position.set(L.ctrlBoxX, L.ctrlBoxY, 0.02 * S);
    animGroup.add(ctrlBox);

    const gaugeGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.024 * S],
        [L.rGauge, 0.030 * S],
        [0, 0.030 * S]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('fan_gauge_housing', gaugeGeo, matTrim);
    gaugeHousing.position.set(L.ctrlBoxX, L.ctrlBoxY + 0.072 * S, 0.02 * S + L.ctrlBoxD * 0.5 - 0.012 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    const matGauge = makeCanvasDecal('mat_fan_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.68, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CFM', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('fan_airflow_gauge', gaugeHousing, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const switchKnob = makeMesh('fan_power_switch', makeRoundedBox(0.056 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.5), matTrim);
    switchKnob.position.set(L.ctrlBoxX, L.ctrlBoxY - 0.075 * S, 0.02 * S + L.ctrlBoxD * 0.5 + 0.002 * S);
    animGroup.add(switchKnob);

    const conduitGeo = makeTaperedTube([
        [L.ctrlBoxX, L.ctrlBoxY, -0.06 * S],
        [L.ctrlBoxX * 0.96, L.axleY + 0.02 * S, -0.26 * S],
        [L.rMotor * 1.35, L.axleY, motorZEnd + 0.14 * S],
        [L.rMotor * 0.75, L.axleY, motorZEnd + 0.14 * S]
    ], 0.024 * S, 14, 8);
    animGroup.add(makeMesh('fan_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.040 * S, 0.048 * S], [0, 0.048 * S]], 12);
    const beaconBase = makeMesh('fan_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(L.ctrlBoxX, L.ctrlBoxY + L.ctrlBoxH * 0.5 - 0.008 * S, 0.02 * S);
    const beaconDome = markNamedPart(makeMesh('fan_status_beacon', new THREE.SphereGeometry(0.044 * S, 12, 8), matGlow, false));
    beaconDome.position.set(L.ctrlBoxX, L.ctrlBoxY + L.ctrlBoxH * 0.5 + 0.046 * S, 0.02 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 6. Concentric Rotary Impeller Assembly (rotor_pivot, spinAxis: 'z', radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.09 * S],
        [L.rHub, -0.09 * S],
        [L.rHub, 0.04 * S],
        [L.rHub * 0.82, 0.095 * S],
        [L.rHub * 0.36, 0.135 * S],
        [0, 0.145 * S]
    ], 18);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matHub)));
    hubGeo.dispose();

    const bladeRootY = L.rHub * 0.72;
    const bladeLen = L.rBladeTip - bladeRootY;
    const bladeShape = [
        [-0.046 * S, bladeRootY],
        [0.052 * S, bladeRootY],
        [0.092 * S, bladeRootY + bladeLen * 0.55],
        [0.078 * S, L.rBladeTip - 0.02 * S],
        [0.018 * S, L.rBladeTip],
        [-0.064 * S, L.rBladeTip - 0.016 * S],
        [-0.076 * S, bladeRootY + bladeLen * 0.45]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeShape, 0.018 * S, 0.0045 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S }));
    for (let b = 0; b < L.bladeCount; b++) {
        const bladeHolder = makeGroup(`fan_blade_holder_${b + 1}`);
        bladeHolder.rotation.z = (b / L.bladeCount) * Math.PI * 2;
        const bladeMesh = makeMesh(`fan_blade_${b + 1}`, bladeGeo, matBlade);
        bladeMesh.rotation.y = 0.48;
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 7. Optional Front Safety Wire Grille (hasSafetyGrille)
    if (L.hasSafetyGrille) {
        const grilleZ = halfD + 0.018 * S;
        const ringRadii = [0.18 * S, 0.33 * S, 0.48 * S];
        for (let rIdx = 0; rIdx < ringRadii.length; rIdx++) {
            const ringGeo = new THREE.TorusGeometry(ringRadii[rIdx], 0.011 * S, 6, 24);
            const ringMesh = makeMesh(`fan_grille_ring_${rIdx + 1}`, ringGeo, matFrame);
            ringMesh.position.set(0, L.axleY, grilleZ);
            animGroup.add(ringMesh);
            ringGeo.dispose();
        }
        for (let g = 0; g < 4; g++) {
            const ang = (g / 4) * Math.PI * 2;
            const pA = [Math.cos(ang) * 0.06 * S, L.axleY + Math.sin(ang) * 0.06 * S, grilleZ];
            const pB = [Math.cos(ang) * (L.rFlange - 0.03 * S), L.axleY + Math.sin(ang) * (L.rFlange - 0.03 * S), halfD - 0.005 * S];
            makeStrutBetween(`fan_grille_spoke_${g + 1}`, pA, pB, 0.011 * S, matFrame, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
        }
        const badgeGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.022 * S], [0.068 * S, 0.030 * S], [0, 0.030 * S]], 14);
        badgeGeo.rotateX(Math.PI * 0.5);
        const grilleCap = markNamedPart(makeMesh('fan_grille_cap', badgeGeo, matTrim));
        grilleCap.position.set(0, L.axleY, grilleZ - 0.006 * S);
        animGroup.add(grilleCap);
        badgeGeo.dispose();
    }

    // 8. Optional Rear Exhaust Louver Hood (hasExhaustHood)
    if (L.hasExhaustHood) {
        const hoodW = L.rDuctOuter * 1.92;
        const hoodH = L.rDuctOuter * 1.42;
        const hoodD = 0.28 * S;
        const hoodZ = -halfD - hoodD * 0.44;
        const hoodTop = markNamedPart(makeMesh('fan_exhaust_hood_top', bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.048 * S, hoodD + 0.06 * S, 0.012 * S, 1, 2.5)), matShroud));
        hoodTop.position.set(0, L.axleY + hoodH * 0.5 + 0.02 * S, hoodZ);
        hoodTop.rotation.x = -0.14;
        animGroup.add(hoodTop);

        const cheekGeo = makeRoundedBox(0.045 * S, hoodH, hoodD, 0.010 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`fan_hood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matShroud);
            cheek.position.set(sx * (hoodW * 0.5 - 0.024 * S), L.axleY + 0.04 * S, hoodZ + 0.015 * S);
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const louverGeo = makeRoundedBox(hoodW - 0.08 * S, 0.022 * S, 0.14 * S, 0.005 * S, 1, 2.5);
        for (let lv = 0; lv < 3; lv++) {
            const louver = makeMesh(`fan_exhaust_louver_${lv + 1}`, louverGeo, matFrame);
            louver.position.set(0, L.axleY + 0.26 * S - lv * 0.22 * S, hoodZ - 0.05 * S);
            louver.rotation.x = -0.45;
            animGroup.add(louver);
        }
        louverGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.axleY, -halfD], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.axleY, halfD], [0, 0, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_fan_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(plinthBase, { name: 'col_fan_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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