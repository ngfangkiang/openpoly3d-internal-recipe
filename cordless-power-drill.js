// Asset: cordless_power_drill | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon (Ranged/Tool layout: grip at [0,0,0], chuck/bit +Z)
// RigClass: handheld_showcase | Style: vinyl_chibi heavy-duty industrial power tool

export const meta = {
    id: 'cordless_power_drill',
    name: 'Cordless Power Drill',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'rotary_chuck', 'energy_core'],
    sceneTags: ['tool', 'drill', 'hardware', 'construction', 'workshop', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bitLength: { type: 'number', group: 'proportion', default: 0.14, min: 0.09, max: 0.22, step: 0.01 },
        batteryCapacity: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.35, step: 0.05 },
        hasAuxHandle: { type: 'boolean', group: 'structure', default: true },
        hasBeltClipAndBitRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pro Brushless 20V Max',
            values: { rarity: 'rare', accentColor: '', bitLength: 0.14, batteryCapacity: 1.0, hasAuxHandle: true, hasBeltClipAndBitRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sub-Compact Driver',
            values: { rarity: 'common', accentColor: '', bitLength: 0.09, batteryCapacity: 0.80, hasAuxHandle: false, hasBeltClipAndBitRack: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Hammer Drill Rig',
            values: { rarity: 'legendary', accentColor: '', bitLength: 0.22, batteryCapacity: 1.35, hasAuxHandle: true, hasBeltClipAndBitRack: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Worklight LED Active',
            values: { rarity: 'epic', accentColor: '#00E5FF', bitLength: 0.16, batteryCapacity: 1.10, hasAuxHandle: true, hasBeltClipAndBitRack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Site Contractor Spec',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', bitLength: 0.18, batteryCapacity: 1.20, hasAuxHandle: false, hasBeltClipAndBitRack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_pipe_wrench', 'modular_tool_chest', 'compact_circular_saw', 'safety_hard_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bitLength = clamp(options.bitLength, 0.09, 0.22, 0.14);
    const batteryCapacity = clamp(options.batteryCapacity, 0.80, 1.35, 1.0);
    const hasAuxHandle = options.hasAuxHandle !== undefined ? Boolean(options.hasAuxHandle) : true;
    const hasBeltClipAndBitRack = options.hasBeltClipAndBitRack !== undefined ? Boolean(options.hasBeltClipAndBitRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({
        rarity, accentColor, bitLength, batteryCapacity,
        hasAuxHandle, hasBeltClipAndBitRack, nightMode, scale: S
    });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        common: { body: '#2F6FD6', rubber: '#262B33', metal: '#B8C4D0', darkMetal: '#3A414A', brass: '#D4A24C', led: '#00E5FF' },
        rare: { body: '#E59A24', rubber: '#23272E', metal: '#C8D2DC', darkMetal: '#343B44', brass: '#E2B04A', led: '#00E5FF' },
        epic: { body: '#C93B4B', rubber: '#22252C', metal: '#D0DAE5', darkMetal: '#2E343D', brass: '#F0B849', led: '#00E5FF' },
        legendary: { body: '#2B8C68', rubber: '#1E2229', metal: '#DCE6F0', darkMetal: '#2A3038', brass: '#F5C242', led: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        bitLen: bitLength * S,
        batScale: batteryCapacity,
        hasAuxHandle,
        hasBeltClipAndBitRack,
        gripH: 0.165 * S,
        gripRx: 0.026 * S,
        gripRz: 0.036 * S,
        motorY: 0.118 * S,
        motorW: 0.096 * S,
        motorH: 0.104 * S,
        motorLen: 0.215 * S,
        motorZCenter: 0.012 * S,
        rearCapZ: -0.108 * S,
        gearboxZ: 0.132 * S,
        gearboxLen: 0.058 * S,
        rGearbox: 0.042 * S,
        chuckZ: 0.194 * S,
        chuckLen: 0.064 * S,
        rChuck: 0.033 * S,
        rBit: 0.0085 * S,
        batY: -0.112 * S,
        batW: 0.094 * S,
        batH: 0.068 * batteryCapacity * S,
        batD: 0.128 * S,
        batZ: 0.014 * S,
        auxGripLen: 0.138 * S,
        rAuxGrip: 0.022 * S,
        triggerStroke: 0.016 * S
    });

    // 5-Tier PBR Materials (Spread >= 0.22: rubber 0.86 vs steel 0.24 vs LED lens 0.10)
    const matShell = makeMat('mat_drill_shell', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06,
        clearcoat: 0.25, clearcoatRoughness: 0.32, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_drill_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microKind: 'knurled_grip', normalScale: 0.45
    });
    const matSteel = makeMat('mat_drill_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_drill_dark_iron', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', normalScale: 0.25
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLed = makeMat('mat_drill_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_drill_shell) matByName.mat_drill_shell.color.set(p.body);
        if (matByName.mat_drill_rubber) matByName.mat_drill_rubber.color.set(p.rubber);
        if (matByName.mat_drill_steel) matByName.mat_drill_steel.color.set(p.metal);
        if (matByName.mat_drill_dark_iron) matByName.mat_drill_dark_iron.color.set(p.darkMetal);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_led) {
            matByName.mat_drill_led.color.set(g);
            setDayEmissive(matByName.mat_drill_led, g, 0.38);
            setNightEmissive(matByName.mat_drill_led, g, 1.55);
        }
    });

    // =========================================================================
    // 1. ERGO PISTOL GRIP AT [0, 0, 0] (Strict Weapon/Tool Pivot Lock)
    // =========================================================================
    const gripGroup = markNamedPart(makeGroup('drill_grip_assembly'));
    animGroup.add(gripGroup);

    const gripCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.gripH * 0.52],
        [L.gripRx * 1.12, -L.gripH * 0.52],
        [L.gripRx * 0.96, -L.gripH * 0.26],
        [L.gripRx * 1.04, 0.0],
        [L.gripRx * 0.92, L.gripH * 0.28],
        [L.gripRx * 1.16, L.gripH * 0.54],
        [0, L.gripH * 0.54]
    ], 16, [1.0, 1.0, L.gripRz / L.gripRx], 42), 0.10);
    const gripCore = markNamedPart(makeMesh('drill_grip_core', gripCoreGeo, matShell));
    gripCore.rotation.x = 0.14; // Ergonomic forward rake while keeping [0,0,0] inside palm
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    // Molded rubber palm overmold sleeve (stepped >= 0.006 * S outside shell)
    const overmoldGeo = makeLatheProfile([
        [0, -L.gripH * 0.40],
        [L.gripRx * 1.05, -L.gripH * 0.40],
        [L.gripRx * 1.02, -L.gripH * 0.18],
        [L.gripRx * 1.10, 0.04 * S],
        [L.gripRx * 1.00, L.gripH * 0.24],
        [0, L.gripH * 0.24]
    ], 16, [1.04, 1.0, (L.gripRz / L.gripRx) * 1.05], 42);
    const gripOvermold = makeMesh('drill_grip_overmold', overmoldGeo, matRubber);
    gripOvermold.position.set(0, 0, -0.004 * S);
    gripOvermold.rotation.x = 0.14;
    gripGroup.add(gripOvermold);
    overmoldGeo.dispose();

    // Ribbed tactile palm ribs on back of grip
    const ribGeo = makeRoundedBox(L.gripRx * 2.18, 0.011 * S, L.gripRz * 1.35, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const yOff = (-0.028 + i * 0.024) * S;
        const rib = makeMesh(`drill_grip_rib_${i + 1}`, ribGeo, matRubber);
        rib.position.set(0, yOff, -0.012 * S + yOff * 0.14);
        rib.rotation.x = 0.14;
        gripGroup.add(rib);
    }
    ribGeo.dispose();

    // Trigger guard bridge connecting grip to battery shoe
    const guardArchGeo = makeTaperedTube([
        [0, 0.048 * S, 0.028 * S],
        [0, 0.012 * S, 0.056 * S],
        [0, -0.036 * S, 0.048 * S],
        [0, -0.068 * S, 0.020 * S]
    ], [0.011 * S, 0.009 * S, 0.010 * S, 0.013 * S], 10, 8, { profile: 'rect', aspect: 1.25 });
    const guardArch = makeMesh('drill_trigger_guard', guardArchGeo, matShell);
    gripGroup.add(guardArch);
    guardArchGeo.dispose();

    // Forward/Reverse push-button selector bar above trigger
    const revSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4), 0.12);
    const revSwitch = makeMesh('drill_reverse_selector', revSwitchGeo, matBrass);
    revSwitch.position.set(0, 0.058 * S, 0.016 * S);
    gripGroup.add(revSwitch);
    revSwitchGeo.dispose();

    // Prismatic sliding trigger (`recoil_slide_pivot` compatible -Z pull)
    const triggerPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0.032 * S, 0.036 * S], {
        role: 'trigger_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.triggerStroke, 0] },
        defaultOpenRatio: 0
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.020 * S],
        [0.012 * S, -0.018 * S],
        [0.015 * S, 0.018 * S],
        [-0.010 * S, 0.020 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('drill_trigger_switch', triggerGeo, matDarkIron);
    triggerPivot.add(triggerMesh);
    triggerGeo.dispose();

    // =========================================================================
    // 2. PRIMARY MOTOR CLAMSHELL HOUSING & COOLING VENTS
    // =========================================================================
    const motorGroup = markNamedPart(makeGroup('drill_motor_housing'));
    animGroup.add(motorGroup);

    const motorShellGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.motorW, L.motorH, L.motorLen, 0.028 * S, { segments: 3, smoothness: 2.55, taper: 0.94 }),
        0.12
    );
    const motorShell = markNamedPart(makeMesh('drill_motor_shell', motorShellGeo, matShell));
    motorShell.position.set(0, L.motorY, L.motorZCenter);
    motorGroup.add(motorShell);
    motorShellGeo.dispose();

    // Top 2-Speed Mechanical Gear Selector Slide on motor spine
    const speedWellGeo = makeRecessedPanel(0.038 * S, 0.014 * S, 0.064 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
    const speedWell = makeMesh('drill_speed_selector_well', speedWellGeo, matRubber);
    speedWell.position.set(0, L.motorY + L.motorH * 0.50 + 0.002 * S, L.motorZCenter + 0.010 * S);
    motorGroup.add(speedWell);
    speedWellGeo.dispose();

    const speedSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.028 * S, 0.004 * S, 2, 2.4), 0.12);
    const speedSwitch = makeMesh('drill_speed_selector_knob', speedSwitchGeo, matBrass);
    speedSwitch.position.set(0, L.motorY + L.motorH * 0.50 + 0.006 * S, L.motorZCenter + 0.020 * S);
    motorGroup.add(speedSwitch);
    speedSwitchGeo.dispose();

    // Recessed lateral cooling intake bays on both sides (+X and -X)
    const ventPanelLGeo = makeRecessedPanel(0.016 * S, 0.054 * S, 0.088 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
    const ventPanelL = makeMesh('drill_vent_bay_l', ventPanelLGeo, matRubber);
    ventPanelL.position.set(L.motorW * 0.50 - 0.002 * S, L.motorY + 0.004 * S, L.motorZCenter - 0.032 * S);
    motorGroup.add(ventPanelL);
    ventPanelLGeo.dispose();

    const ventPanelRGeo = makeRecessedPanel(0.016 * S, 0.054 * S, 0.088 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' });
    const ventPanelR = makeMesh('drill_vent_bay_r', ventPanelRGeo, matRubber);
    ventPanelR.position.set(-L.motorW * 0.50 + 0.002 * S, L.motorY + 0.004 * S, L.motorZCenter - 0.032 * S);
    motorGroup.add(ventPanelR);
    ventPanelRGeo.dispose();

    // Protective rubber side bumper rails & heavy hex clamshell bolts
    const sideBumperGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.135 * S, 0.006 * S, 2, 2.4);
    const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const bumper = makeMesh(`drill_side_bumper_${sideTag}`, sideBumperGeo, matRubber);
        bumper.position.set(sx * (L.motorW * 0.50 + 0.002 * S), L.motorY - 0.024 * S, L.motorZCenter + 0.014 * S);
        motorGroup.add(bumper);

        for (let b = 0; b < 2; b++) {
            const bolt = makeMesh(`drill_clamshell_bolt_${sideTag}_${b + 1}`, boltGeo, matSteel);
            bolt.position.set(
                sx * (L.motorW * 0.50 + 0.003 * S),
                L.motorY + (b === 0 ? 0.028 : -0.026) * S,
                L.motorZCenter + (b === 0 ? 0.058 : -0.054) * S
            );
            motorGroup.add(bolt);
        }
    }
    sideBumperGeo.dispose();
    boltGeo.dispose();

    // Rear Brushless Endbell Cap & Glowing Ring (`core_pivot` energy core)
    const endbellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGearbox * 1.06, 0],
        [L.rGearbox * 1.02, 0.022 * S],
        [L.rGearbox * 0.78, 0.036 * S],
        [0, 0.036 * S]
    ], 18, [1.0, 1.0, 1.04], 42), 0.12);
    endbellGeo.rotateX(-Math.PI * 0.5); // +Y -> -Z rearward cap
    const endbellMesh = markNamedPart(makeMesh('drill_rear_endbell', endbellGeo, matRubber));
    endbellMesh.position.set(0, L.motorY, L.rearCapZ + 0.014 * S);
    motorGroup.add(endbellMesh);
    endbellGeo.dispose();

    // Brushless telemetry ring / energy core (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.motorY, L.rearCapZ - 0.018 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 1)), 0.16);
    const rotorCoreMesh = makeMesh('drill_brushless_core_gem', rotorCoreGeo, matLed, false);
    corePivot.add(rotorCoreMesh);
    rotorCoreGeo.dispose();

    // Rear circular brushless badge decal on flat endbell cap
    const rearBadgeMat = makeCanvasDecal('mat_drill_rear_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('20V', w * 0.5, h * 0.42, w * 0.72);
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('BRUSHLESS', w * 0.5, h * 0.68, w * 0.74);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.24 });
    mountSurfaceDecal('drill_rear_cap_decal', endbellMesh, rearBadgeMat, [0.046 * S, 0.046 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: motorGroup
    });

    // Side Industrial Brand & Torque Spec Plate Decal on forward unobstructed +X housing
    const specPlateMat = makeCanvasDecal('mat_drill_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(18, 18, w - 36, h * 0.42);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POLY-PRO', w * 0.5, h * 0.38, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('X-TORQUE 95Nm', w * 0.5, h * 0.74, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.22 });
    mountSurfaceDecal('drill_side_spec_decal', motorShell, specPlateMat, [0.068 * S, 0.034 * S], {
        face: '+x', offsetUV: [0.036 * S, 0.018 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: motorGroup
    });

    // =========================================================================
    // 3. METALLIC PLANETARY GEARBOX & TORQUE CLUTCH COLLAR
    // =========================================================================
    const gearboxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGearbox * 1.05, 0],
        [L.rGearbox * 1.02, L.gearboxLen * 0.45],
        [L.rGearbox * 0.88, L.gearboxLen * 0.52],
        [L.rGearbox * 0.86, L.gearboxLen],
        [0, L.gearboxLen]
    ], 20, null, 38), 0.14);
    gearboxGeo.rotateX(Math.PI * 0.5); // +Y -> +Z forward
    const gearboxMesh = markNamedPart(makeMesh('drill_planetary_gearbox', gearboxGeo, matSteel));
    gearboxMesh.position.set(0, L.motorY, L.gearboxZ - 0.018 * S);
    motorGroup.add(gearboxMesh);
    gearboxGeo.dispose();

    // Knurled Torque Clutch Selection Ring (stepped cleanly outside gearbox nose)
    const clutchRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGearbox * 0.96, 0],
        [L.rGearbox * 0.98, 0.016 * S],
        [L.rGearbox * 0.92, 0.032 * S],
        [0, 0.032 * S]
    ], 18, null, 36), 0.12);
    clutchRingGeo.rotateX(Math.PI * 0.5);
    const clutchRing = markNamedPart(makeMesh('drill_torque_clutch_ring', clutchRingGeo, matDarkIron));
    clutchRing.position.set(0, L.motorY, L.gearboxZ + 0.022 * S);
    motorGroup.add(clutchRing);
    clutchRingGeo.dispose();

    // Brass collar accent ring between gearbox and chuck
    const brassCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rChuck * 1.08, 0],
        [L.rChuck * 1.08, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    brassCollarGeo.rotateX(Math.PI * 0.5);
    const brassCollar = makeMesh('drill_spindle_collar', brassCollarGeo, matBrass);
    brassCollar.position.set(0, L.motorY, L.chuckZ - 0.018 * S);
    motorGroup.add(brassCollar);
    brassCollarGeo.dispose();

    // =========================================================================
    // 4. ARTICULATED ROTARY CHUCK, 3 CARBIDE JAWS & SPIRAL DRILL BIT (`ring_1_pivot`)
    // =========================================================================
    const chuckPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.motorY, L.chuckZ - 0.008 * S], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const chuckBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rChuck * 0.96, 0],
        [L.rChuck * 1.04, L.chuckLen * 0.18],
        [L.rChuck * 1.02, L.chuckLen * 0.58],
        [L.rChuck * 0.68, L.chuckLen * 0.92],
        [L.rChuck * 0.52, L.chuckLen],
        [0, L.chuckLen]
    ], 18, null, 38), 0.14);
    chuckBodyGeo.rotateX(Math.PI * 0.5);
    const chuckBody = markNamedPart(makeMesh('drill_keyless_chuck', chuckBodyGeo, matDarkIron));
    chuckPivot.add(chuckBody);
    chuckBodyGeo.dispose();

    // Red/Brass front grip band on chuck nose
    const chuckBandGeo = makeLatheProfile([
        [0, 0],
        [L.rChuck * 1.06, 0],
        [L.rChuck * 1.06, 0.011 * S],
        [0, 0.011 * S]
    ], 18);
    chuckBandGeo.rotateX(Math.PI * 0.5);
    const chuckBand = makeMesh('drill_chuck_accent_band', chuckBandGeo, matBrass);
    chuckBand.position.set(0, 0, L.chuckLen * 0.34);
    chuckPivot.add(chuckBand);
    chuckBandGeo.dispose();

    // 3 Converging Carbide Chuck Jaws around bit shank
    const jawGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.010 * S, 0.014 * S, 0.028 * S, 0.003 * S, 2, 2.4),
        0.14
    );
    for (let j = 0; j < 3; j++) {
        const ang = (j * Math.PI * 2) / 3;
        const rJaw = L.rBit * 1.25;
        const jaw = makeMesh(`drill_chuck_jaw_${j + 1}`, jawGeo, matSteel);
        jaw.position.set(Math.cos(ang) * rJaw, Math.sin(ang) * rJaw, L.chuckLen + 0.004 * S);
        jaw.rotation.z = ang;
        chuckPivot.add(jaw);
    }
    jawGeo.dispose();

    // Spiral Fluted Drill Bit extending strictly along +Z
    const bitStartZ = L.chuckLen - 0.008 * S;
    const bitGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, 0, bitStartZ],
        [0, 0, bitStartZ + L.bitLen * 0.35],
        [0, 0, bitStartZ + L.bitLen * 0.78],
        [0, 0, bitStartZ + L.bitLen],
        [0, 0, bitStartZ + L.bitLen + 0.018 * S]
    ], [
        L.rBit,
        L.rBit * 1.06,
        L.rBit * 1.02,
        L.rBit * 0.72,
        0.0015 * S
    ], 18, 8, {
        profile: 'rect',
        aspect: 1.55,
        twistDeg: 540,
        capEnds: true
    }), 0.16);
    const bitMesh = markNamedPart(makeMesh('drill_auger_bit', bitGeo, matSteel));
    chuckPivot.add(bitMesh);
    bitGeo.dispose();

    // =========================================================================
    // 5. SLIDE-ON LITHIUM-ION BATTERY PACK, LED WORKLIGHT & CHARGE GAUGE
    // =========================================================================
    const batGroup = markNamedPart(makeGroup('drill_battery_pack'));
    animGroup.add(batGroup);

    // Flared Grip Base Foot Shoe (embeds grip bottom and battery top)
    const shoeW = L.batW * 0.94;
    const shoeH = 0.034 * S;
    const shoeD = L.batD * 0.94;
    const shoeY = -L.gripH * 0.50;
    const shoeGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(shoeW, shoeH, shoeD, 0.010 * S, { segments: 2, smoothness: 2.5, taper: 0.92 }),
        0.12
    );
    const shoeMesh = markNamedPart(makeMesh('drill_base_shoe', shoeGeo, matShell));
    shoeMesh.position.set(0, shoeY, L.batZ);
    batGroup.add(shoeMesh);
    shoeGeo.dispose();

    // Forward Angled LED Worklight Bezel & Glowing Lens on Base Shoe Front
    const ledHousingGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4),
        0.12
    );
    const ledHousing = makeMesh('drill_worklight_bezel', ledHousingGeo, matDarkIron);
    ledHousing.position.set(0, shoeY + 0.008 * S, L.batZ + shoeD * 0.50 - 0.002 * S);
    ledHousing.rotation.x = -0.32; // Aims up toward drill bit tip
    batGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const ledLensGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const ledLens = markNamedPart(makeMesh('drill_worklight_led', ledLensGeo, matLed, false));
    ledLens.position.set(0, shoeY + 0.010 * S, L.batZ + shoeD * 0.50 + 0.006 * S);
    ledLens.rotation.x = -0.32;
    batGroup.add(ledLens);
    ledLensGeo.dispose();

    // Main Lithium-Ion Battery Case (stepped wider than shoeW to avoid coplanar walls)
    const batCenterY = shoeY - shoeH * 0.50 - L.batH * 0.50 + 0.008 * S;
    const batCaseGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.batW, L.batH, L.batD, 0.014 * S, { segments: 3, smoothness: 2.5 }),
        0.12
    );
    const batCase = markNamedPart(makeMesh('drill_battery_case', batCaseGeo, matRubber));
    batCase.position.set(0, batCenterY, L.batZ);
    batGroup.add(batCase);
    batCaseGeo.dispose();

    // Color-keyed accent bumper plate on battery lower base (stepped >= 0.008 * S)
    const batBasePlateGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.batW * 1.04, 0.020 * S, L.batD * 1.03, 0.007 * S, 2, 2.4),
        0.12
    );
    const batBasePlate = makeMesh('drill_battery_bumper', batBasePlateGeo, matShell);
    batBasePlate.position.set(0, batCenterY - L.batH * 0.50 + 0.006 * S, L.batZ);
    batGroup.add(batBasePlate);
    batBasePlateGeo.dispose();

    // Red/Brass battery release latch button on front of pack
    const latchGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.036 * S, 0.020 * S, 0.016 * S, 0.004 * S, 2, 2.4),
        0.12
    );
    const latchMesh = makeMesh('drill_battery_latch', latchGeo, matBrass);
    latchMesh.position.set(0, batCenterY + L.batH * 0.16, L.batZ + L.batD * 0.50 - 0.002 * S);
    batGroup.add(latchMesh);
    latchGeo.dispose();

    // 4-Bar Battery Charge Level Indicator Decal on rear `-Z` face of battery pack
    const batGaugeMat = makeCanvasDecal('mat_drill_battery_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A20';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525964';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LI-ION 5.0Ah', 24, h * 0.32, w * 0.85);
        for (let bar = 0; bar < 4; bar++) {
            ctx2d.fillStyle = bar < 3 ? '#3B8C5A' : glowHex;
            ctx2d.fillRect(24 + bar * 54, h * 0.54, 42, h * 0.28);
        }
    }, { width: 256, height: 128, roughness: 0.26, metalness: 0.18 });
    mountSurfaceDecal('drill_battery_gauge_decal', batCase, batGaugeMat, [0.062 * S, 0.030 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: batGroup
    });

    // =========================================================================
    // 6. STRUCTURAL KNOBS: AUXILIARY SIDE HANDLE & BELT CLIP / BIT HOLDER
    // =========================================================================
    if (L.hasAuxHandle) {
        const auxGroup = markNamedPart(makeGroup('drill_aux_side_handle'));
        animGroup.add(auxGroup);

        // Clamp collar around gearbox
        const clampCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rGearbox * 1.12, 0],
            [L.rGearbox * 1.12, 0.022 * S],
            [0, 0.022 * S]
        ], 18), 0.12);
        clampCollarGeo.rotateX(Math.PI * 0.5);
        const clampCollar = makeMesh('drill_aux_clamp_collar', clampCollarGeo, matDarkIron);
        clampCollar.position.set(0, L.motorY, L.gearboxZ - 0.004 * S);
        auxGroup.add(clampCollar);
        clampCollarGeo.dispose();

        // Metal mounting neck bridge extending along -X (right-hand offhand support)
        const neckStrutGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.044 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4),
            0.12
        );
        const neckStrut = makeMesh('drill_aux_neck_strut', neckStrutGeo, matSteel);
        neckStrut.position.set(-(L.rGearbox + 0.014 * S), L.motorY, L.gearboxZ + 0.007 * S);
        auxGroup.add(neckStrut);
        neckStrutGeo.dispose();

        // Sculpted rubberized auxiliary grip bar along -X (`rotation.z = +Math.PI/2` maps +Y -> -X)
        const auxGripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rAuxGrip * 1.18, 0],
            [L.rAuxGrip * 0.88, L.auxGripLen * 0.18],
            [L.rAuxGrip * 1.04, L.auxGripLen * 0.55],
            [L.rAuxGrip * 0.90, L.auxGripLen * 0.86],
            [L.rAuxGrip * 1.15, L.auxGripLen],
            [0, L.auxGripLen]
        ], 16, null, 38), 0.12);
        auxGripGeo.rotateZ(Math.PI * 0.5); // +Y -> -X outward
        const auxGripMesh = markNamedPart(makeMesh('drill_aux_grip_bar', auxGripGeo, matRubber));
        auxGripMesh.position.set(-(L.rGearbox + 0.028 * S), L.motorY, L.gearboxZ + 0.007 * S);
        auxGroup.add(auxGripMesh);
        auxGripGeo.dispose();
    }

    if (L.hasBeltClipAndBitRack) {
        const accGroup = markNamedPart(makeGroup('drill_belt_clip_and_rack'));
        animGroup.add(accGroup);

        // Bent spring-steel belt hook on +X side of base shoe
        const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [shoeW * 0.50 - 0.006 * S, shoeY + 0.004 * S, L.batZ - 0.018 * S],
            [shoeW * 0.50 + 0.018 * S, shoeY + 0.004 * S, L.batZ - 0.018 * S],
            [shoeW * 0.50 + 0.020 * S, shoeY - 0.042 * S, L.batZ + 0.012 * S],
            [shoeW * 0.50 + 0.008 * S, shoeY - 0.048 * S, L.batZ + 0.032 * S]
        ], [0.008 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 8, { profile: 'strap', aspect: 2.2 }), 0.14);
        const beltHook = markNamedPart(makeMesh('drill_steel_belt_hook', hookGeo, matSteel));
        accGroup.add(beltHook);
        hookGeo.dispose();

        // Magnetic spare bit holder on -X side of base shoe with brass Phillips driver bit
        const magRackGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.016 * S, 0.020 * S, 0.056 * S, 0.005 * S, 2, 2.4),
            0.12
        );
        const magRack = makeMesh('drill_magnetic_bit_holder', magRackGeo, matDarkIron);
        magRack.position.set(-(shoeW * 0.50 + 0.004 * S), shoeY + 0.002 * S, L.batZ);
        accGroup.add(magRack);
        magRackGeo.dispose();

        const spareBitGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.032 * S],
            [0.0045 * S, -0.032 * S],
            [0.0045 * S, 0.018 * S],
            [0.0012 * S, 0.032 * S],
            [0, 0.032 * S]
        ], 8), 0.14);
        spareBitGeo.rotateX(Math.PI * 0.5);
        const spareBit = makeMesh('drill_spare_driver_bit', spareBitGeo, matBrass);
        spareBit.position.set(-(shoeW * 0.50 + 0.008 * S), shoeY + 0.006 * S, L.batZ + 0.006 * S);
        accGroup.add(spareBit);
        spareBitGeo.dispose();
    }

    // =========================================================================
    // 7. HARDWARE SOCKETS & PHYSICS COLLIDERS
    // =========================================================================
    const tipZ = (L.chuckZ - 0.008 * S) + (L.chuckLen - 0.008 * S) + L.bitLen + 0.018 * S;

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [
        L.hasAuxHandle ? -(L.rGearbox + 0.028 * S + L.auxGripLen * 0.55) : 0,
        L.motorY,
        L.gearboxZ + 0.007 * S
    ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.motorY, tipZ], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact']
    });

    addAutoCollider(motorGroup, { name: 'col_drill_motor', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripGroup, batGroup], { name: 'col_drill_grip_battery', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}