// Asset: factory_conveyor_belt | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Features: Continuous stadium belt loop, dual spinning drums + spur gear, motor housing, control console & optional QC scanner arch

export const meta = {
    id: 'factory_conveyor_belt',
    name: 'Factory Conveyor Belt',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.55,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['conveyor', 'belt', 'factory', 'machinery', 'industrial', 'automation', 'assembly'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hazard_yellow',
            options: ['hazard_yellow', 'factory_steel', 'sage_automation']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        beltLength: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.3 },
        hasScannerArch: { type: 'boolean', group: 'structure', default: true },
        hasSideGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Line',
            values: {
                colorway: 'hazard_yellow',
                accentColor: '',
                beltLength: 2.4,
                hasScannerArch: true,
                hasSideGuards: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Transfer Belt',
            values: {
                colorway: 'factory_steel',
                accentColor: '',
                beltLength: 1.8,
                hasScannerArch: false,
                hasSideGuards: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Long Automated Line',
            values: {
                colorway: 'sage_automation',
                accentColor: '',
                beltLength: 3.0,
                hasScannerArch: true,
                hasSideGuards: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Shift Scanner',
            values: {
                colorway: 'hazard_yellow',
                accentColor: '#00E5FF',
                beltLength: 2.4,
                hasScannerArch: true,
                hasSideGuards: false,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Guarded Steel Belt',
            values: {
                colorway: 'factory_steel',
                accentColor: '#FF9E2C',
                beltLength: 2.7,
                hasScannerArch: false,
                hasSideGuards: true,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'factory_robotic_arm',
        'factory_sorting_hopper',
        'factory_control_console',
        'factory_overhead_gantry'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'sage_automation'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beltLength = clamp(options.beltLength, 1.8, 3.0, 2.4);
    const hasScannerArch = options.hasScannerArch !== undefined ? Boolean(options.hasScannerArch) : true;
    const hasSideGuards = options.hasSideGuards !== undefined ? Boolean(options.hasSideGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, beltLength, hasScannerArch, hasSideGuards, nightMode, scale: S });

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
        hazard_yellow: { frame: '#D99B26', dark: '#2E343E', steel: '#C2CDD8', brass: '#D4A24C', glow: '#FF9E2C' },
        factory_steel: { frame: '#4C5866', dark: '#252B33', steel: '#CCD6E0', brass: '#D4A24C', glow: '#00E5FF' },
        sage_automation: { frame: '#3C6E5A', dark: '#262E32', steel: '#C8D4DC', brass: '#CFA04E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrum = 0.11 * S;
    const beltThick = 0.024 * S;
    const beltL = beltLength * S;
    const halfL = beltL * 0.5;
    const beltW = 0.76 * S;
    const railThick = 0.072 * S;
    const railH = 0.21 * S;
    const frameW = beltW + railThick * 2 + 0.02 * S;
    const beltY = 0.86 * S;
    const beltTopY = beltY + rDrum + beltThick;

    const L = strictLayout({
        S,
        beltL,
        halfL,
        drumSpanHalf: halfL - rDrum - 0.02 * S,
        beltW,
        railThick,
        railH,
        frameW,
        railZ: beltW * 0.5 + railThick * 0.5 + 0.01 * S,
        beltY,
        beltTopY,
        rDrum,
        rRoller: 0.042 * S,
        rShaft: 0.032 * S,
        rGear: 0.135 * S,
        beltThick,
        legW: 0.092 * S,
        footH: 0.048 * S,
        legInsetX: 0.28 * S,
        archX: -0.08 * S,
        archH: 0.72 * S,
        guardH: 0.095 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_conv_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.36,
        hdrMetalness: 0.62,
        microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_conv_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.54,
        metalness: 0.42,
        hdrMetalness: 0.72,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_conv_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRoller = makeMat('mat_conv_roller', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_conv_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBelt = makeMat('mat_conv_belt', 'secondary_trim', {
        color: '#262B32',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    registerMaterialEffect(matBelt, { scrollUV: [0.35, 0] });

    const matRubber = makeMat('mat_conv_rubber', 'stone_mineral', {
        color: '#1E2228',
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matSafetyRed = makeMat('mat_conv_safety_red', 'cloth_accent', {
        color: '#D63838',
        roughness: 0.36,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_conv_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_conv_beacon', 'emissive_core', {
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
    const matPowerLed = makeMat('mat_conv_power_led', 'emissive_core', {
        color: '#3FB950',
        roughness: 0.14,
        metalness: 0.06,
        emissive: '#3FB950',
        emissiveIntensity: nightMode ? 1.20 : 0.32,
        dayEmissive: '#3FB950',
        dayEmissiveIntensity: 0.32,
        nightEmissive: '#3FB950',
        nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_frame) matByName.mat_conv_frame.color.set(p.frame);
        if (matByName.mat_conv_dark) matByName.mat_conv_dark.color.set(p.dark);
        if (matByName.mat_conv_steel) matByName.mat_conv_steel.color.set(p.steel);
        if (matByName.mat_conv_brass) matByName.mat_conv_brass.color.set(p.brass);
        if (matByName.mat_conv_beacon) {
            matByName.mat_conv_beacon.color.set(g);
            setDayEmissive(matByName.mat_conv_beacon, g, 0.30);
            setNightEmissive(matByName.mat_conv_beacon, g, 1.55);
        }
    });

    // ---- 1. Primary Chassis Side Rails & Inner Slider Bed ----
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beltL, L.railH, L.railThick, 0.018 * S, 2, L.smooth));
    const railFront = markNamedPart(makeMesh('conv_side_rail_front', railGeo, matFrame));
    railFront.position.set(0, L.beltY, L.railZ);
    const railBack = markNamedPart(makeMesh('conv_side_rail_back', railGeo, matFrame));
    railBack.position.set(0, L.beltY, -L.railZ);
    animGroup.add(railFront, railBack);
    railGeo.dispose();

    const bedPan = markNamedPart(makeMesh(
        'conv_slider_bed',
        makeRoundedBox(L.drumSpanHalf * 1.92, 0.045 * S, L.beltW - 0.02 * S, 0.01 * S, 1, 2.5),
        matDark
    ));
    bedPan.position.set(0, L.beltY + L.rDrum - 0.036 * S, 0);
    animGroup.add(bedPan);

    const underPan = makeMesh(
        'conv_under_pan',
        makeRoundedBox(L.drumSpanHalf * 1.85, 0.03 * S, L.beltW - 0.03 * S, 0.008 * S, 1, 2.5),
        matDark
    );
    underPan.position.set(0, L.beltY - L.rDrum * 0.55, 0);
    animGroup.add(underPan);

    // Hazard stripe & line stencil decals on front (+Z) and back (-Z) rails
    const matHazardDecal = makeCanvasDecal('mat_conv_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + stripeW, h);
            ctx2d.lineTo(sx + stripeW + h * 0.7, 0);
            ctx2d.lineTo(sx + h * 0.7, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LINE-04 // BELT', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.08 });

    mountSurfaceDecal('conv_rail_decal_front', railFront, matHazardDecal, [0.84 * S, 0.14 * S], {
        face: '+z', offsetUV: [0.08 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('conv_rail_decal_back', railBack, matHazardDecal, [0.84 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Continuous Stadium Belt Loop & Rubber Traction Cleats ----
    const arcSegs = 12;
    const rOuter = L.rDrum + L.beltThick;
    const rInner = L.rDrum + 0.002 * S;
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i <= arcSegs; i++) {
        const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        outerPts.push([L.drumSpanHalf + Math.cos(a) * rOuter, Math.sin(a) * rOuter]);
        innerPts.push([L.drumSpanHalf + Math.cos(a) * rInner, Math.sin(a) * rInner]);
    }
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI * 0.5 + (i / arcSegs) * Math.PI;
        outerPts.push([-L.drumSpanHalf + Math.cos(a) * rOuter, Math.sin(a) * rOuter]);
        innerPts.push([-L.drumSpanHalf + Math.cos(a) * rInner, Math.sin(a) * rInner]);
    }
    innerPts.reverse();
    const beltLoopGeo = makeBeveledExtrude(outerPts, L.beltW, 0.005 * S, {
        axis: 'z',
        bevelSegments: 1,
        holes: [innerPts]
    });
    const beltLoop = markNamedPart(makeMesh('conv_belt_loop', beltLoopGeo, matBelt));
    beltLoop.position.set(0, L.beltY, 0);
    animGroup.add(beltLoop);
    beltLoopGeo.dispose();

    const cleatCount = Math.max(5, Math.round(beltLength * 2.5));
    const cleatGeo = makeRoundedBox(0.026 * S, 0.016 * S, L.beltW - 0.04 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < cleatCount; i++) {
        const u = (i + 0.5) / cleatCount;
        const cx = -L.drumSpanHalf + u * (L.drumSpanHalf * 2);
        const cleatTop = makeMesh(`conv_belt_cleat_top_${i + 1}`, cleatGeo, matRubber);
        cleatTop.position.set(cx, L.beltTopY + 0.002 * S, 0);
        animGroup.add(cleatTop);
        if (i % 2 === 0) {
            const cleatBot = makeMesh(`conv_belt_cleat_bot_${i + 1}`, cleatGeo, matRubber);
            cleatBot.position.set(cx, L.beltY - rOuter - 0.002 * S, 0);
            animGroup.add(cleatBot);
        }
    }
    cleatGeo.dispose();

    // ---- 3. Rotary Drive Drum, Tail Idler Drum & Exposed Brass Gear ----
    const halfDrumZ = L.beltW * 0.5 + 0.004 * S;
    const drumGeo = makeLatheProfile([
        [0, -halfDrumZ],
        [L.rDrum * 0.92, -halfDrumZ],
        [L.rDrum, -halfDrumZ + 0.02 * S],
        [L.rDrum, halfDrumZ - 0.02 * S],
        [L.rDrum * 0.92, halfDrumZ],
        [0, halfDrumZ]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);

    const shaftHalfZ = L.frameW * 0.5 + 0.08 * S;
    const shaftGeo = makeLatheProfile([
        [0, -shaftHalfZ],
        [L.rShaft, -shaftHalfZ],
        [L.rShaft, shaftHalfZ],
        [0, shaftHalfZ]
    ], 12);
    shaftGeo.rotateX(Math.PI * 0.5);

    const driveDrumPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.drumSpanHalf, L.beltY, 0], {
        role: 'drive_drum',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    driveDrumPivot.add(markNamedPart(makeMesh('conv_drive_drum', drumGeo, matRoller)));
    driveDrumPivot.add(makeMesh('conv_drive_shaft', shaftGeo, matRoller));

    const tailDrumPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [-L.drumSpanHalf, L.beltY, 0], {
        role: 'idler_drum',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    tailDrumPivot.add(markNamedPart(makeMesh('conv_tail_drum', drumGeo, matRoller)));
    tailDrumPivot.add(makeMesh('conv_tail_shaft', shaftGeo, matRoller));
    drumGeo.dispose();
    shaftGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.drumSpanHalf, L.beltY, L.frameW * 0.5 + 0.055 * S], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.048 * S, 0.008 * S, {
        axis: 'z',
        bevelSegments: 1
    }));
    gearPivot.add(markNamedPart(makeMesh('conv_drive_gear', cogGeo, matBrass)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.036 * S], [0.055 * S, -0.036 * S], [0.055 * S, 0.036 * S], [0, 0.036 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('conv_gear_hub', hubGeo, matDark));
    hubGeo.dispose();

    // Bearing pillow blocks & tensioner adjusters on both ends of side rails
    const pillowGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pillow = makeMesh(`conv_bearing_${sx > 0 ? 'drive' : 'tail'}_${sz > 0 ? 'f' : 'b'}`, pillowGeo, matDark);
            pillow.position.set(sx * L.drumSpanHalf, L.beltY, sz * (L.frameW * 0.5 + 0.015 * S));
            animGroup.add(pillow);
        }
    }
    pillowGeo.dispose();

    const tensionGeo = makeRoundedBox(0.08 * S, 0.065 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tens = makeMesh(`conv_tension_block_${sz > 0 ? 'f' : 'b'}`, tensionGeo, matSteel);
        tens.position.set(-L.halfL - 0.025 * S, L.beltY, sz * L.railZ);
        animGroup.add(tens);
    }
    tensionGeo.dispose();

    // Intermediate return rollers + external side mounting bolts
    const rollerCount = Math.max(3, Math.round(beltLength * 1.8));
    const subRollerGeo = makeLatheProfile([
        [0, -L.beltW * 0.49],
        [L.rRoller, -L.beltW * 0.49],
        [L.rRoller, L.beltW * 0.49],
        [0, L.beltW * 0.49]
    ], 12);
    subRollerGeo.rotateX(Math.PI * 0.5);
    const boltGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < rollerCount; i++) {
        const rx = -L.drumSpanHalf * 0.78 + (i / (rollerCount - 1)) * (L.drumSpanHalf * 1.56);
        const roller = makeMesh(`conv_return_roller_${i + 1}`, subRollerGeo, matRoller);
        roller.position.set(rx, L.beltY - L.rDrum + L.rRoller + 0.006 * S, 0);
        animGroup.add(roller);
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`conv_rail_bolt_${i + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(rx, L.beltY - 0.06 * S, sz * (L.frameW * 0.5 + 0.006 * S));
            animGroup.add(bolt);
        }
    }
    subRollerGeo.dispose();
    boltGeo.dispose();

    // ---- 4. Support Leg A-Frames, Cross-Braces & Rubber Leveling Feet ----
    const legXs = beltLength >= 2.7
        ? [-L.halfL + L.legInsetX, 0, L.halfL - L.legInsetX]
        : [-L.halfL + L.legInsetX, L.halfL - L.legInsetX];
    const legH = L.beltY - L.railH * 0.35 - L.footH;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, legH, L.legW, 0.015 * S, 2, 2.5));
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.088 * S, 0.022 * S],
        [0.056 * S, L.footH],
        [0, L.footH]
    ], 12);
    const crossBeamGeo = makeRoundedBox(0.068 * S, 0.072 * S, L.railZ * 2, 0.012 * S, 1, 2.5);

    for (let li = 0; li < legXs.length; li++) {
        const lx = legXs[li];
        for (const sz of [-1, 1]) {
            const leg = makeMesh(`conv_leg_${li + 1}_${sz > 0 ? 'f' : 'b'}`, legGeo, matDark);
            leg.position.set(lx, L.footH + legH * 0.5, sz * L.railZ);
            animGroup.add(leg);
            const foot = makeMesh(`conv_foot_${li + 1}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
            foot.position.set(lx, 0, sz * L.railZ);
            animGroup.add(foot);
        }
        const crossBeam = makeMesh(`conv_leg_cross_${li + 1}`, crossBeamGeo, matDark);
        crossBeam.position.set(lx, 0.28 * S, 0);
        animGroup.add(crossBeam);
    }
    legGeo.dispose();
    footPadGeo.dispose();
    crossBeamGeo.dispose();

    // Longitudinal lower tie-bars & diagonal knee braces
    const firstLegX = legXs[0];
    const lastLegX = legXs[legXs.length - 1];
    for (const sz of [-1, 1]) {
        const lz = sz * L.railZ;
        makeStrutBetween(`conv_tie_bar_${sz > 0 ? 'f' : 'b'}`, [firstLegX, 0.28 * S, lz], [lastLegX, 0.28 * S, lz], 0.028 * S, matDark, {
            embed: 0.02 * S, parent: animGroup
        });
        makeStrutBetween(`conv_brace_l_${sz > 0 ? 'f' : 'b'}`, [firstLegX, 0.44 * S, lz], [firstLegX + 0.28 * S, L.beltY - 0.06 * S, lz], 0.024 * S, matDark, {
            embed: 0.02 * S, parent: animGroup
        });
        makeStrutBetween(`conv_brace_r_${sz > 0 ? 'f' : 'b'}`, [lastLegX, 0.44 * S, lz], [lastLegX - 0.28 * S, L.beltY - 0.06 * S, lz], 0.024 * S, matDark, {
            embed: 0.02 * S, parent: animGroup
        });
    }

    // ---- 5. Asymmetric Rear-Right Electric Drive Motor & Gearbox (Back-3/4 Polish) ----
    const motorX = L.drumSpanHalf;
    const motorY = L.beltY - 0.03 * S;
    const motorZ = -(L.frameW * 0.5 + 0.16 * S);
    const gearbox = markNamedPart(makeMesh(
        'conv_drive_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.16 * S, 0.024 * S, 2, 2.5)),
        matDark
    ));
    gearbox.position.set(motorX, L.beltY, -(L.frameW * 0.5 + 0.065 * S));
    animGroup.add(gearbox);

    const motorGeo = makeLatheProfile([
        [0, -0.18 * S],
        [0.105 * S, -0.18 * S],
        [0.132 * S, -0.14 * S],
        [0.132 * S, 0.14 * S],
        [0.112 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 14);
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorBody = markNamedPart(makeMesh('conv_drive_motor', motorGeo, matFrame));
    motorBody.position.set(motorX - 0.18 * S, motorY, motorZ);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const ang = -0.75 + f * 0.5;
        const fin = makeMesh(`conv_motor_fin_${f + 1}`, finGeo, matDark);
        fin.position.set(motorX - 0.18 * S, motorY + Math.sin(ang) * 0.135 * S, motorZ - Math.cos(ang) * 0.135 * S);
        fin.rotation.x = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const junctionBox = makeMesh('conv_motor_junction', makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.014 * S, 1, 2.5), matDark);
    junctionBox.position.set(motorX - 0.18 * S, motorY + 0.14 * S, motorZ);
    animGroup.add(junctionBox);

    // ---- 6. Asymmetric Front-Left Operator Control Console & E-Stop ----
    const ctrlX = firstLegX - 0.02 * S;
    const ctrlY = L.beltY - 0.10 * S;
    const ctrlZ = L.frameW * 0.5 + 0.15 * S;
    makeStrutBetween('conv_ctrl_mount_arm', [ctrlX, ctrlY - 0.02 * S, L.railZ], [ctrlX, ctrlY, ctrlZ - 0.04 * S], 0.028 * S, matDark, {
        embed: 0.02 * S, parent: animGroup
    });

    const ctrlBox = markNamedPart(makeMesh(
        'conv_control_console',
        makeRecessedPanel(0.32 * S, 0.34 * S, 0.16 * S, 0.032 * S, 0.022 * S, 0.014 * S, { upAxis: '+z' }),
        matDark
    ));
    ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);

    const matScreen = makeCanvasDecal('mat_conv_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SPD 1.4m/s', 24, 62, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RUN: ACTIVE', 24, 110, w - 48);
        ctx2d.fillStyle = '#1E2D3D';
        ctx2d.fillRect(24, 136, w - 48, 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 136, (w - 48) * 0.72, 36);
        ctx2d.fillStyle = '#B8C8D8';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('LOAD 72% | TEMP 41C', 24, 214, w - 48);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('conv_ctrl_screen', ctrlBox, matScreen, [0.22 * S, 0.22 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.022 * S,
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    // Red Mushroom E-Stop Button + Power LED on top of control console
    const estopCollar = makeMesh('conv_estop_collar', makeRoundedBox(0.09 * S, 0.032 * S, 0.09 * S, 0.012 * S, 1, 2.5), matFrame);
    estopCollar.position.set(ctrlX - 0.07 * S, ctrlY + 0.178 * S, ctrlZ);
    const estopBtnGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.022 * S, 0.022 * S],
        [0.038 * S, 0.026 * S],
        [0.036 * S, 0.044 * S],
        [0, 0.048 * S]
    ], 12);
    const estopBtn = markNamedPart(makeMesh('conv_estop_button', estopBtnGeo, matSafetyRed));
    estopBtn.position.set(ctrlX - 0.07 * S, ctrlY + 0.19 * S, ctrlZ);
    estopBtnGeo.dispose();

    const powerLed = makeMesh('conv_power_led', new THREE.SphereGeometry(0.022 * S, 10, 8), matPowerLed, false);
    powerLed.position.set(ctrlX + 0.075 * S, ctrlY + 0.18 * S, ctrlZ);
    animGroup.add(estopCollar, estopBtn, powerLed);

    // Circular Analog Torque Gauge mounted on the +X face of the control console
    const dialBezelGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.028 * S],
        [0.056 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    dialBezelGeo.rotateZ(-Math.PI * 0.5);
    const dialBezel = makeMesh('conv_torque_gauge_bezel', dialBezelGeo, matSteel);
    dialBezel.position.set(ctrlX + 0.155 * S, ctrlY + 0.04 * S, ctrlZ);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matTorqueDial = makeCanvasDecal('mat_conv_torque_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#252B33';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D63838';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252B33';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25 });
    mountSurfaceDecal('conv_torque_gauge_face', dialBezel, matTorqueDial, [0.10 * S, 0.10 * S], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    // ---- 7. Infeed (-X) & Outfeed (+X) Transfer Chute Plates ----
    const chuteGeo = makeRoundedBox(0.10 * S, 0.022 * S, L.beltW - 0.02 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const chute = makeMesh(`conv_transfer_chute_${sx < 0 ? 'in' : 'out'}`, chuteGeo, matSteel);
        chute.position.set(sx * (L.halfL + 0.032 * S), L.beltTopY - 0.022 * S, 0);
        chute.rotation.z = -sx * 0.14;
        animGroup.add(chute);
    }
    chuteGeo.dispose();

    // ---- 8. Optional Stainless Side Guide Rails (hasSideGuards) ----
    if (hasSideGuards) {
        const guardGeo = makeRoundedBox(L.beltL * 0.94, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const postCount = beltLength >= 2.7 ? 4 : 3;
        const postGeo = makeRoundedBox(0.032 * S, L.guardH + 0.06 * S, 0.028 * S, 0.006 * S, 1, 2.5);
        const clampKnobGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.024 * S, -0.02 * S],
            [0.024 * S, 0.02 * S],
            [0, 0.02 * S]
        ], 10);
        clampKnobGeo.rotateX(Math.PI * 0.5);

        for (const sz of [-1, 1]) {
            const gz = sz * (L.beltW * 0.5 + 0.016 * S);
            const rail = markNamedPart(makeMesh(`conv_guard_rail_${sz > 0 ? 'f' : 'b'}`, guardGeo, matSteel));
            rail.position.set(0, L.beltTopY + L.guardH, gz);
            animGroup.add(rail);
            for (let pi = 0; pi < postCount; pi++) {
                const px = -L.halfL * 0.78 + (pi / (postCount - 1)) * (L.halfL * 1.56);
                const post = makeMesh(`conv_guard_post_${sz > 0 ? 'f' : 'b'}_${pi + 1}`, postGeo, matDark);
                post.position.set(px, L.beltTopY + L.guardH * 0.5 - 0.02 * S, sz * (L.railZ - 0.01 * S));
                animGroup.add(post);
                const knob = makeMesh(`conv_guard_knob_${sz > 0 ? 'f' : 'b'}_${pi + 1}`, clampKnobGeo, matBrass);
                knob.position.set(px, L.beltTopY + L.guardH * 0.4, sz * (L.frameW * 0.5 + 0.012 * S));
                animGroup.add(knob);
            }
        }
        guardGeo.dispose();
        postGeo.dispose();
        clampKnobGeo.dispose();
    }

    // ---- 9. Optional Overhead Optical QC Scanner Arch (hasScannerArch) ----
    const scannerNodes = [];
    if (hasScannerArch) {
        const postH = L.archH + L.railH * 0.5;
        const archPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, postH, 0.088 * S, 0.018 * S, 2, L.smooth));
        for (const sz of [-1, 1]) {
            const aPost = markNamedPart(makeMesh(`conv_scanner_post_${sz > 0 ? 'f' : 'b'}`, archPostGeo, matFrame));
            aPost.position.set(L.archX, L.beltY + postH * 0.5, sz * (L.railZ + 0.018 * S));
            animGroup.add(aPost);
            scannerNodes.push(aPost);
        }
        archPostGeo.dispose();

        const hoodY = L.beltY + postH + 0.06 * S;
        const hood = markNamedPart(makeMesh(
            'conv_scanner_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.18 * S, L.frameW + 0.14 * S, 0.026 * S, 2, L.smooth)),
            matDark
        ));
        hood.position.set(L.archX, hoodY, 0);
        animGroup.add(hood);
        scannerNodes.push(hood);

        const laserBar = markNamedPart(makeMesh(
            'conv_scanner_laser_bar',
            makeRoundedBox(0.06 * S, 0.024 * S, L.beltW * 0.88, 0.006 * S, 1, 2.5),
            matGlow,
            false
        ));
        laserBar.position.set(L.archX, hoodY - 0.095 * S, 0);
        animGroup.add(laserBar);

        const lensGeo = makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.044 * S, 0.022 * S],
            [0.032 * S, 0.034 * S],
            [0, 0.034 * S]
        ], 12);
        for (const sz of [-1, 1]) {
            const lensPod = makeMesh(`conv_scanner_lens_${sz > 0 ? 'f' : 'b'}`, lensGeo, matGlass, false);
            lensPod.rotation.x = Math.PI;
            lensPod.position.set(L.archX + 0.08 * S, hoodY - 0.085 * S, sz * 0.22 * S);
            animGroup.add(lensPod);
        }
        lensGeo.dispose();

        // Top Andon Status Light Tower
        const towerX = L.archX;
        const towerZ = L.railZ - 0.04 * S;
        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.036 * S, 0.024 * S],
            [0.022 * S, 0.024 * S],
            [0.022 * S, 0.12 * S],
            [0, 0.12 * S]
        ], 12);
        const towerStem = makeMesh('conv_andon_stem', stemGeo, matSteel);
        towerStem.position.set(towerX, hoodY + 0.085 * S, towerZ);
        stemGeo.dispose();

        const beaconGeo = makeLatheProfile([
            [0, 0],
            [0.042 * S, 0],
            [0.042 * S, 0.095 * S],
            [0.030 * S, 0.115 * S],
            [0, 0.12 * S]
        ], 14);
        const andonBeacon = markNamedPart(makeMesh('conv_andon_beacon', beaconGeo, matGlow, false));
        andonBeacon.position.set(towerX, hoodY + 0.20 * S, towerZ);
        beaconGeo.dispose();
        animGroup.add(towerStem, andonBeacon);

        // Flexible armored power conduit from scanner hood down to control console
        const cableGeo = makeTaperedTube([
            [L.archX - 0.06 * S, hoodY - 0.04 * S, L.railZ + 0.03 * S],
            [L.archX - 0.18 * S, hoodY - 0.28 * S, L.railZ + 0.07 * S],
            [(L.archX + ctrlX) * 0.5, L.beltY + 0.14 * S, ctrlZ - 0.02 * S],
            [ctrlX + 0.06 * S, ctrlY + 0.14 * S, ctrlZ - 0.02 * S]
        ], 0.018 * S, 14, 8);
        const powerConduit = makeMesh('conv_scanner_conduit', cableGeo, matRubber);
        animGroup.add(powerConduit);
        cableGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.halfL - 0.08 * S, L.beltTopY, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.halfL + 0.08 * S, L.beltTopY, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('cargo_slot_1', animGroup, [-L.halfL * 0.42, L.beltTopY, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('cargo_slot_2', animGroup, [L.halfL * 0.42, L.beltTopY, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider([railFront, railBack, beltLoop, ctrlBox, gearbox, motorBody], {
        name: 'col_conveyor_chassis',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    if (scannerNodes.length > 0) {
        addAutoCollider(scannerNodes, {
            name: 'col_scanner_arch',
            type: 'box',
            parentNode: animGroup,
            layer: 'mechanism'
        });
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