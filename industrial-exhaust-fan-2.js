// Asset: industrial_exhaust_fan | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Z-axis impeller)
// Sculpted Venturi shroud, pitched radial_z impeller, finned rear motor & control box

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
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ventilation_exhaust'],
    sceneTags: ['exhaust_fan', 'industrial', 'ventilation', 'factory', 'machinery', 'blower'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'hazard_yellow', 'marine_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSafetyGrille: { type: 'boolean', group: 'structure', default: true },
        hasControlBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Slate Factory Blower', values: { colorway: 'industrial_slate', accentColor: '', bladeCount: 6, hasSafetyGrille: true, hasControlBox: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Blade Open', values: { colorway: 'marine_green', accentColor: '', bladeCount: 4, hasSafetyGrille: false, hasControlBox: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Blade Hazard', values: { colorway: 'hazard_yellow', accentColor: '', bladeCount: 8, hasSafetyGrille: true, hasControlBox: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active 7-Blade', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bladeCount: 7, hasSafetyGrille: true, hasControlBox: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Face 5-Blade Unit', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', bladeCount: 5, hasSafetyGrille: false, hasControlBox: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['factory_duct_elbow', 'industrial_compressor_unit', 'heavy_control_cabinet', 'factory_air_scrubber'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'hazard_yellow', 'marine_green'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSafetyGrille = options.hasSafetyGrille !== undefined ? Boolean(options.hasSafetyGrille) : true;
    const hasControlBox = options.hasControlBox !== undefined ? Boolean(options.hasControlBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSafetyGrille, hasControlBox, nightMode, scale: S });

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
        industrial_slate: { housing: '#4A5564', dark: '#2E3540', blade: '#C2CDD8', hardware: '#D4A24C', base: '#242830', glow: '#FF9E2C' },
        hazard_yellow: { housing: '#D49A2A', dark: '#2D3138', blade: '#B8C4D0', hardware: '#464E59', base: '#22262C', glow: '#FF3B6B' },
        marine_green: { housing: '#356052', dark: '#263432', blade: '#DCE4EC', hardware: '#D4A24C', base: '#22282A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.38 * S,
        baseH: 0.12 * S,
        baseD: 0.86 * S,
        frameW: 1.28 * S,
        frameH: 1.28 * S,
        frameD: 0.48 * S,
        hubY: 0.80 * S,
        rShroudOuter: 0.56 * S,
        rShroudInner: 0.49 * S,
        rHub: 0.145 * S,
        rBladeTip: 0.455 * S,
        shroudFrontZ: 0.24 * S,
        shroudRearZ: -0.24 * S,
        motorRearZ: -0.52 * S,
        bladeCount,
        hasSafetyGrille,
        hasControlBox
    });

    const matBase = makeMat('mat_fan_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber',
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_fan_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_fan_dark_iron', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.46,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matBlade = makeMat('mat_fan_impeller', 'metal_hardware', {
        color: pal.blade,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_fan_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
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

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fan_housing) matByName.mat_fan_housing.color.set(p.housing);
        if (matByName.mat_fan_dark_iron) matByName.mat_fan_dark_iron.color.set(p.dark);
        if (matByName.mat_fan_impeller) matByName.mat_fan_impeller.color.set(p.blade);
        if (matByName.mat_fan_hardware) matByName.mat_fan_hardware.color.set(p.hardware);
        if (matByName.mat_fan_beacon) {
            matByName.mat_fan_beacon.color.set(g);
            setDayEmissive(matByName.mat_fan_beacon, g, 0.30);
            setNightEmissive(matByName.mat_fan_beacon, g, 1.55);
        }
    });

    // 1. Base Skid & Vibration-Isolation Pads
    const skidBase = markNamedPart(makeMesh('fan_skid_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, 2.5), matBase));
    skidBase.position.set(0, L.baseH * 0.5, -0.06 * S);
    animGroup.add(skidBase);

    const padGeo = makeRoundedBox(0.20 * S, 0.04 * S, 0.20 * S, 0.012 * S, 1, 2.4);
    const anchorGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.baseW * 0.40);
            const pz = -0.06 * S + sz * (L.baseD * 0.36);
            const pad = makeMesh(`fan_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matDark);
            pad.position.set(px, L.baseH + 0.014 * S, pz);
            animGroup.add(pad);
            const bolt = makeMesh(`fan_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matHardware);
            bolt.position.set(px, L.baseH + 0.042 * S, pz);
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    anchorGeo.dispose();

    const cradlePts = [
        [-0.34 * S, 0],
        [0.24 * S, 0],
        [0.18 * S, 0.28 * S],
        [-0.24 * S, 0.28 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.08 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const cradle = makeMesh(`fan_side_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matDark);
        cradle.position.set(sx * (L.frameW * 0.44), L.baseH - 0.015 * S, -0.04 * S);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // 2. Hollow Square Mounting Flanges & Cylindrical Venturi Drum
    const halfF = L.frameW * 0.5;
    const outerSq = [[-halfF, -halfF], [halfF, -halfF], [halfF, halfF], [-halfF, halfF]];
    const holePts = [];
    const holeSegs = 28;
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rShroudInner, Math.sin(a) * L.rShroudInner]);
    }
    const frontFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerSq, 0.095 * S, 0.014 * S, {
        axis: 'z',
        cornerRadius: 0.055 * S,
        cornerSegments: 3,
        bevelSegments: 2,
        holes: [holePts]
    }));
    const outerFrame = markNamedPart(makeMesh('fan_front_flange', frontFlangeGeo, matHousing));
    outerFrame.position.set(0, L.hubY, L.shroudFrontZ - 0.048 * S);
    animGroup.add(outerFrame);

    const rearFlange = markNamedPart(makeMesh('fan_rear_flange', frontFlangeGeo, matHousing));
    rearFlange.position.set(0, L.hubY, L.shroudRearZ + 0.048 * S);
    animGroup.add(rearFlange);
    frontFlangeGeo.dispose();

    const halfD = L.frameD * 0.5;
    const rLip = L.rShroudOuter + 0.022 * S;
    const drumPairs = [
        [L.rShroudInner, -halfD],
        [rLip, -halfD],
        [rLip, -halfD + 0.03 * S],
        [L.rShroudOuter, -halfD + 0.045 * S],
        [L.rShroudOuter, halfD - 0.045 * S],
        [rLip, halfD - 0.03 * S],
        [rLip, halfD],
        [L.rShroudInner, halfD],
        [L.rShroudInner, -halfD]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumPairs, 28));
    drumGeo.rotateX(Math.PI * 0.5);
    const venturiDrum = markNamedPart(makeMesh('fan_venturi_drum', drumGeo, matHousing));
    venturiDrum.position.set(0, L.hubY, 0);
    animGroup.add(venturiDrum);
    drumGeo.dispose();

    const flangeBoltGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.4);
    const boltOff = halfF - 0.075 * S;
    const boltCoords = [
        [-boltOff, -boltOff], [boltOff, -boltOff], [boltOff, boltOff], [-boltOff, boltOff],
        [0, -boltOff], [boltOff, 0], [-boltOff, 0], [0, boltOff]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const [bx, by] = boltCoords[i];
        const fb = makeMesh(`fan_flange_bolt_f_${i + 1}`, flangeBoltGeo, matHardware);
        fb.position.set(bx, L.hubY + by, L.shroudFrontZ + 0.008 * S);
        animGroup.add(fb);
        if (i < 4) {
            const rb = makeMesh(`fan_flange_bolt_r_${i + 1}`, flangeBoltGeo, matHardware);
            rb.position.set(bx, L.hubY + by, L.shroudRearZ - 0.008 * S);
            animGroup.add(rb);
        }
    }
    flangeBoltGeo.dispose();

    // Top Hoist Shackle & Inspection Hatch (top_down detail)
    const hoistBase = makeMesh('fan_hoist_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.14 * S, 0.012 * S, 1, 2.5), matDark);
    hoistBase.position.set(0, L.hubY + L.rShroudOuter + 0.015 * S, 0.02 * S);
    animGroup.add(hoistBase);
    const hoistRingGeo = new THREE.TorusGeometry(0.055 * S, 0.015 * S, 8, 16);
    const hoistRing = markNamedPart(makeMesh('fan_hoist_ring', hoistRingGeo, matHardware));
    hoistRing.position.set(0, L.hubY + L.rShroudOuter + 0.075 * S, 0.02 * S);
    animGroup.add(hoistRing);
    hoistRingGeo.dispose();

    const hatchMesh = makeMesh('fan_top_hatch', makeRoundedBox(0.32 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.5), matDark);
    hatchMesh.position.set(-0.28 * S, L.hubY + halfF + 0.012 * S, -0.02 * S);
    animGroup.add(hatchMesh);
    const claspGeo = makeRoundedBox(0.04 * S, 0.024 * S, 0.07 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const clasp = makeMesh(`fan_hatch_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matHardware);
        clasp.position.set(-0.28 * S + sx * 0.11 * S, L.hubY + halfF + 0.036 * S, -0.02 * S);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // 3. Rear Electric Motor Pod, Support Struts & Cooling Fins (back_34 detail)
    const motorPairs = [
        [0, 0],
        [0.145 * S, 0],
        [0.175 * S, 0.03 * S],
        [0.175 * S, 0.30 * S],
        [0.155 * S, 0.36 * S],
        [0.11 * S, 0.40 * S],
        [0, 0.40 * S]
    ];
    const motorGeo = bakeConvexEdgeHighlight(makeLatheProfile(motorPairs, 18));
    motorGeo.rotateX(-Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('fan_motor_body', motorGeo, matDark));
    motorBody.position.set(0, L.hubY, -0.12 * S);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.26 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const fin = makeMesh(`fan_motor_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(Math.cos(ang) * 0.182 * S, L.hubY + Math.sin(ang) * 0.182 * S, -0.28 * S);
        fin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pOuter = [Math.cos(ang) * (L.rShroudInner + 0.015 * S), L.hubY + Math.sin(ang) * (L.rShroudInner + 0.015 * S), -0.15 * S];
        const pInner = [Math.cos(ang) * 0.15 * S, L.hubY + Math.sin(ang) * 0.15 * S, -0.24 * S];
        makeStrutBetween(`fan_motor_strut_${i + 1}`, pOuter, pInner, [0.024 * S, 0.024 * S], matDark, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    }

    const motorTerm = makeMesh('fan_motor_terminal', makeRoundedBox(0.14 * S, 0.09 * S, 0.16 * S, 0.015 * S, 1, 2.5), matHousing);
    motorTerm.position.set(0, L.hubY + 0.205 * S, -0.27 * S);
    animGroup.add(motorTerm);

    // 4. Concentric Rotary Impeller (rotor_pivot, zeroed rest pose, radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hubY, 0.04 * S], {
        role: 'fan_impeller',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubPairs = [
        [0, -0.17 * S],
        [L.rHub, -0.17 * S],
        [L.rHub, 0.05 * S],
        [L.rHub * 0.72, 0.105 * S],
        [0, 0.125 * S]
    ];
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubPairs, 16));
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matBlade)));
    hubGeo.dispose();

    const nutGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.04 * S, 0.010 * S, 1, 2.4);
    const rotorNut = makeMesh('fan_rotor_nut', nutGeo, matHardware);
    rotorNut.position.set(0, 0, 0.125 * S);
    rotorPivot.add(rotorNut);
    nutGeo.dispose();

    const bladePts = [
        [-0.036 * S, L.rHub * 0.65],
        [0.036 * S, L.rHub * 0.65],
        [0.092 * S, L.rBladeTip * 0.78],
        [0.072 * S, L.rBladeTip],
        [-0.078 * S, L.rBladeTip],
        [-0.088 * S, L.rBladeTip * 0.72]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, {
        axis: 'z',
        cornerRadius: 0.018 * S,
        cornerSegments: 2,
        bevelSegments: 1
    }));
    bladeGeo.rotateY(0.42);
    for (let i = 0; i < L.bladeCount; i++) {
        const blade = makeMesh(`fan_blade_${i + 1}`, bladeGeo, matBlade);
        blade.rotation.z = (i / L.bladeCount) * Math.PI * 2;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 5. Optional Front Safety Grille (Structure Knob #1)
    if (L.hasSafetyGrille) {
        const grilleZ = L.shroudFrontZ + 0.022 * S;
        const rRings = [0.16 * S, 0.30 * S, 0.44 * S];
        for (let rIdx = 0; rIdx < rRings.length; rIdx++) {
            const ringGeo = new THREE.TorusGeometry(rRings[rIdx], 0.010 * S, 8, 28);
            const ringMesh = makeMesh(`fan_grille_ring_${rIdx + 1}`, ringGeo, matDark);
            ringMesh.position.set(0, L.hubY, grilleZ);
            animGroup.add(ringMesh);
            ringGeo.dispose();
        }
        const barGeo = makeRoundedBox(L.rShroudInner * 2.08, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4);
        for (let b = 0; b < 2; b++) {
            const bar = makeMesh(`fan_grille_bar_${b + 1}`, barGeo, matDark);
            bar.position.set(0, L.hubY, grilleZ + 0.012 * S);
            bar.rotation.z = b * Math.PI * 0.5;
            animGroup.add(bar);
        }
        barGeo.dispose();
        const badgeGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.022 * S], [0.062 * S, 0.028 * S], [0, 0.028 * S]], 14);
        badgeGeo.rotateX(Math.PI * 0.5);
        const grilleBadge = markNamedPart(makeMesh('fan_grille_badge', badgeGeo, matHardware));
        grilleBadge.position.set(0, L.hubY, grilleZ + 0.008 * S);
        animGroup.add(grilleBadge);
        badgeGeo.dispose();
    }

    // 6. Optional Side Control Box, Pressure Dial & Beacon (Structure Knob #2 — Hero Asymmetry)
    let controlBox = null;
    if (L.hasControlBox) {
        const boxX = halfF + 0.10 * S;
        const boxY = L.hubY + 0.06 * S;
        const boxZ = 0.01 * S;
        controlBox = markNamedPart(makeMesh('fan_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.36 * S, 0.28 * S, 0.022 * S, 2, 2.5)), matHousing));
        controlBox.position.set(boxX, boxY, boxZ);
        animGroup.add(controlBox);

        const breakerPlate = makeMesh('fan_breaker_plate', makeRoundedBox(0.11 * S, 0.10 * S, 0.028 * S, 0.008 * S, 1, 2.4), matDark);
        breakerPlate.position.set(boxX, boxY - 0.08 * S, boxZ + 0.145 * S);
        animGroup.add(breakerPlate);
        const breakerLever = makeMesh('fan_breaker_lever', makeRoundedBox(0.032 * S, 0.065 * S, 0.045 * S, 0.008 * S, 1, 2.4), matHardware);
        breakerLever.position.set(boxX, boxY - 0.07 * S, boxZ + 0.168 * S);
        breakerLever.rotation.x = -0.35;
        animGroup.add(breakerLever);

        const rDial = 0.062 * S;
        const dialBodyGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.026 * S], [rDial * 0.88, 0.032 * S], [0, 0.032 * S]], 16);
        dialBodyGeo.rotateX(Math.PI * 0.5);
        const dialMesh = makeMesh('fan_pressure_gauge', dialBodyGeo, matHardware);
        dialMesh.position.set(boxX, boxY + 0.075 * S, boxZ + 0.135 * S);
        animGroup.add(dialMesh);
        dialBodyGeo.dispose();

        const matGauge = makeCanvasDecal('mat_fan_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141920';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.28);
            ctx2d.stroke();
        }, {
            width: 256,
            height: 256,
            clipCircle: true,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('fan_gauge_face', dialMesh, matGauge, [rDial * 1.68, rDial * 1.68], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 12);
        const beaconBase = makeMesh('fan_beacon_base', beaconBaseGeo, matDark);
        beaconBase.position.set(boxX, boxY + 0.175 * S, boxZ);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDome = markNamedPart(makeMesh('fan_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
        beaconDome.position.set(boxX, boxY + 0.232 * S, boxZ);
        animGroup.add(beaconDome);

        const conduitPts = [
            [boxX, boxY + 0.04 * S, boxZ - 0.12 * S],
            [boxX - 0.04 * S, boxY + 0.14 * S, -0.26 * S],
            [0.24 * S, L.hubY + 0.24 * S, -0.32 * S],
            [0.05 * S, L.hubY + 0.22 * S, -0.27 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, 14, 8);
        animGroup.add(makeMesh('fan_armored_conduit', conduitGeo, matDark));
        conduitGeo.dispose();
    } else {
        const shortConduitPts = [
            [0, L.hubY + 0.22 * S, -0.27 * S],
            [0, L.hubY + 0.36 * S, -0.24 * S],
            [0, L.hubY + 0.50 * S, -0.18 * S]
        ];
        const shortConduitGeo = makeTaperedTube(shortConduitPts, 0.022 * S, 10, 8);
        animGroup.add(makeMesh('fan_motor_conduit', shortConduitGeo, matDark));
        shortConduitGeo.dispose();
    }

    // 7. Industrial Hazard & Rear Spec Decals
    const matHazard = makeCanvasDecal('mat_fan_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let x = -h; x < w + h; x += 40) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 20, 0);
            ctx2d.lineTo(x - 10, 26);
            ctx2d.lineTo(x - 30, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION: EXHAUST', w * 0.5, h * 0.66, w * 0.88);
    }, { width: 256, height: 96, roughness: 0.45 });
    mountSurfaceDecal('fan_hazard_stencil', outerFrame, matHazard, [0.46 * S, 0.092 * S], {
        face: '+z',
        offsetUV: [0, 0.562 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const matRearPlate = makeCanvasDecal('mat_fan_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EF-480V · 3-PHASE', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 96, roughness: 0.35 });
    mountSurfaceDecal('fan_rear_spec_plate', rearFlange, matRearPlate, [0.42 * S, 0.088 * S], {
        face: '-z',
        offsetUV: [0, 0.562 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.hubY, L.shroudFrontZ + 0.02 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.hubY, L.shroudRearZ - 0.02 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.hubY, L.shroudFrontZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });

    addAutoCollider([skidBase, outerFrame, venturiDrum], { name: 'col_fan_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(motorBody, { name: 'col_fan_motor', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });
    if (controlBox) {
        addAutoCollider(controlBox, { name: 'col_fan_control_box', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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