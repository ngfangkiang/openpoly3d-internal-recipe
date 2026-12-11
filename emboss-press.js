// Asset: emboss_press | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// C-frame cast-iron embossing press with spinning flywheel, side drive gear, and reciprocating brass die ram.

export const meta = {
    id: 'emboss_press',
    name: 'Industrial Emboss Press',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stamping_press'],
    sceneTags: ['emboss', 'press', 'stamping', 'factory', 'machinery', 'industrial', 'flywheel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_cast', options: ['heritage_cast', 'factory_emerald', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flywheelSpokes: { type: 'number', group: 'proportion', default: 5, min: 4, max: 6, step: 1 },
        pressDepth: { type: 'number', group: 'proportion', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Cast Press',
            values: { colorway: 'heritage_cast', accentColor: '', flywheelSpokes: 5, pressDepth: 0.25, hasSafetyGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Bench Press',
            values: { colorway: 'factory_emerald', accentColor: '', flywheelSpokes: 4, pressDepth: 0.0, hasSafetyGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Stamping Strike',
            values: { colorway: 'hazard_amber', accentColor: '', flywheelSpokes: 6, pressDepth: 0.85, hasSafetyGuard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Press',
            values: { colorway: 'heritage_cast', accentColor: '#00E5FF', flywheelSpokes: 5, pressDepth: 0.55, hasSafetyGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Unshielded Press',
            values: { colorway: 'factory_emerald', accentColor: '#FF9E2C', flywheelSpokes: 6, pressDepth: 0.10, hasSafetyGuard: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hydraulic_shear', 'die_casting_furnace', 'brass_gear_reducer', 'conveyor_roller_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_cast', 'factory_emerald', 'hazard_amber'], 'heritage_cast');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flywheelSpokes = clampInt(options.flywheelSpokes, 4, 6, 5);
    const pressDepth = clamp(options.pressDepth, 0.0, 1.0, 0.25);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flywheelSpokes, pressDepth, hasSafetyGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_cast: { frame: '#3A4452', dark: '#262C36', brass: '#D4A24C', chrome: '#C4D0DC', base: '#2B3038', sheet: '#EFE3C8', glow: '#FF9E2C' },
        factory_emerald: { frame: '#2E5E4E', dark: '#222A2E', brass: '#D9A84E', chrome: '#DCE4EC', base: '#252930', sheet: '#F4E9D2', glow: '#3FB950' },
        hazard_amber: { frame: '#C98A2B', dark: '#2A2F38', brass: '#B8C4D0', chrome: '#D4DEE8', base: '#23272E', sheet: '#EDE0C4', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_cast;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.24 * S,
        baseH: 0.16 * S,
        baseD: 1.04 * S,
        frameThickX: 0.44 * S,
        frameHalfX: 0.22 * S,
        bedY: 0.56 * S,
        bedTopY: 0.64 * S,
        headBotY: 1.12 * S,
        headTopY: 1.48 * S,
        throatZ: 0.17 * S,
        ramRestY: 1.04 * S,
        ramStroke: 0.18 * S,
        flywheelY: 1.64 * S,
        rFlywheel: 0.38 * S,
        gearX: 0.30 * S,
        gearY: 1.26 * S,
        gearZ: -0.18 * S,
        rGear: 0.23 * S,
        rGauge: 0.095 * S,
        rShaft: 0.048 * S,
        rDie: 0.115 * S
    });

    const matBase = makeMat('mat_press_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_press_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_press_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matChrome = makeMat('mat_press_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFlywheel = makeMat('mat_press_flywheel', 'metal_hardware', {
        color: pal.dark, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matFlywheelBrass = makeMat('mat_press_flywheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGearX = makeMat('mat_press_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matSheet = makeMat('mat_press_sheet', 'cloth_accent', {
        color: pal.sheet, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_press_guard_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_press_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_cast;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_press_frame) matByName.mat_press_frame.color.set(p.frame);
        if (matByName.mat_press_dark) matByName.mat_press_dark.color.set(p.dark);
        if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
        if (matByName.mat_press_flywheel_brass) matByName.mat_press_flywheel_brass.color.set(p.brass);
        if (matByName.mat_press_gear_x) matByName.mat_press_gear_x.color.set(p.brass);
        if (matByName.mat_press_chrome) matByName.mat_press_chrome.color.set(p.chrome);
        if (matByName.mat_press_beacon) {
            matByName.mat_press_beacon.color.set(g);
            setDayEmissive(matByName.mat_press_beacon, g, 0.30);
            setNightEmissive(matByName.mat_press_beacon, g, 1.55);
        }
    });

    // 1. Heavy plinth base + corner anchor bolts + bolster pedestal
    const baseSlab = markNamedPart(makeMesh(
        'press_plinth_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.062 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`press_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const bolsterPedestal = markNamedPart(makeMesh(
        'press_bolster_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.22 * S, 0.84 * S, 0.028 * S, 2, L.smooth)),
        matDarkIron
    ));
    bolsterPedestal.position.set(0, L.baseH + 0.098 * S, 0.01 * S);
    animGroup.add(bolsterPedestal);

    // 2. Iconic C-Frame cast-iron body (extruded along X: 2D (u, v) -> 3D (-w, v, u))
    const cFramePts = [
        [-0.36 * S, 0.22 * S],
        [0.38 * S, 0.22 * S],
        [0.38 * S, L.bedY],
        [-0.04 * S, L.bedY],
        [-0.04 * S, L.headBotY],
        [0.35 * S, L.headBotY],
        [0.35 * S, L.headTopY],
        [-0.36 * S, L.headTopY]
    ];
    const cFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cFramePts, L.frameThickX, 0.024 * S, {
        axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    const cFrame = markNamedPart(makeMesh('press_c_frame', cFrameGeo, matFrame));
    animGroup.add(cFrame);
    cFrameGeo.dispose();

    // Side structural web recesses on C-frame spine (+X and -X)
    for (const sgn of [-1, 1]) {
        const panelGeo = makeRecessedPanel(0.055 * S, 0.68 * S, 0.24 * S, 0.036 * S, 0.024 * S, 0.008 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        const sideWeb = makeMesh(`press_spine_web_${sgn > 0 ? 'l' : 'r'}`, panelGeo, matDarkIron);
        sideWeb.position.set(sgn * (L.frameHalfX + 0.024 * S), 0.84 * S, -0.20 * S);
        animGroup.add(sideWeb);
        panelGeo.dispose();
    }

    // Rear drive motor & cooling ribs (back_34 detail)
    const rearMotor = markNamedPart(makeMesh(
        'press_rear_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.28 * S, 0.03 * S, 2, L.smooth)),
        matDarkIron
    ));
    rearMotor.position.set(0, 0.62 * S, -0.46 * S);
    animGroup.add(rearMotor);

    const finGeo = makeRoundedBox(0.38 * S, 0.028 * S, 0.055 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`press_rear_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.48 * S + i * 0.095 * S, -0.60 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearConduit = makeStrutBetween(
        'press_rear_conduit',
        [0.14 * S, 0.80 * S, -0.46 * S],
        [0.14 * S, 1.24 * S, -0.34 * S],
        [0.028 * S, 0.028 * S],
        matBrass,
        { embed: 0.025 * S, parent: animGroup }
    );
    void rearConduit;

    // 3. Anvil bed platen, clamping dogs, embossed workpiece sheet, and twin chrome guide rods
    const anvilPlaten = markNamedPart(makeMesh(
        'press_anvil_platen',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.088 * S, 0.36 * S, 0.016 * S, 2, 2.55)),
        matChrome
    ));
    anvilPlaten.position.set(0, L.bedTopY - 0.04 * S, L.throatZ);
    animGroup.add(anvilPlaten);

    const clampGeo = makeRoundedBox(0.065 * S, 0.036 * S, 0.085 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const dog = makeMesh(`press_bed_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
        dog.position.set(sx * 0.19 * S, L.bedTopY + 0.014 * S, L.throatZ + 0.09 * S);
        animGroup.add(dog);
    }
    clampGeo.dispose();

    const workSheet = markNamedPart(makeMesh(
        'press_emboss_sheet',
        makeRoundedBox(0.28 * S, 0.018 * S, 0.24 * S, 0.006 * S, 1, 2.6),
        matSheet
    ));
    workSheet.position.set(0, L.bedTopY + 0.008 * S, L.throatZ);
    animGroup.add(workSheet);

    const matSealDecal = makeCanvasDecal('mat_press_seal_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B88428';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#C99536';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.5, w * 0.54);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.35 });
    mountSurfaceDecal('press_emboss_seal', workSheet, matSealDecal, [0.18 * S, 0.18 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin chrome guide columns flanking the throat
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `press_guide_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.21 * S, L.bedY - 0.02 * S, 0.03 * S],
            [sx * 0.21 * S, L.headBotY + 0.03 * S, 0.03 * S],
            [0.022 * S, 0.022 * S],
            matChrome,
            { embed: 0.02 * S, parent: animGroup }
        );
    }

    // 4. Reciprocating Vertical Ram & Brass Embossing Die (prismatic_slide on Y)
    const ramPivot = markNamedPart(mountPivotAtLocal('ram_pivot', animGroup, [0, L.ramRestY, L.throatZ], {
        role: 'press_ram', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-L.ramStroke, 0] }, defaultOpenRatio: pressDepth
    }));
    const ramOffset = makeOffsetGroup(ramPivot, 'ram_offset', {
        rot: [0, 0, 0],
        pos: [0, -pressDepth * L.ramStroke, 0]
    });

    const plungerGeo = makeLatheProfile([
        [0, 0], [L.rShaft, 0], [L.rShaft, 0.46 * S], [0, 0.46 * S]
    ], 16);
    ramOffset.add(markNamedPart(makeMesh('press_ram_plunger', plungerGeo, matChrome)));
    plungerGeo.dispose();

    const ramBlock = markNamedPart(makeMesh(
        'press_ram_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.24 * S, 0.018 * S, 2, L.smooth)),
        matDarkIron
    ));
    ramBlock.position.set(0, -0.04 * S, 0);
    ramOffset.add(ramBlock);

    const dieGeo = makeLatheProfile([
        [0, -0.175 * S],
        [L.rDie * 0.88, -0.175 * S],
        [L.rDie, -0.155 * S],
        [L.rDie, -0.115 * S],
        [L.rDie * 0.78, -0.115 * S],
        [L.rDie * 0.78, -0.085 * S],
        [0, -0.085 * S]
    ], 18);
    ramOffset.add(markNamedPart(makeMesh('press_brass_die', dieGeo, matBrass)));
    dieGeo.dispose();

    // 5. Top Rotary Flywheel (rotor_pivot, Y-axis spin, concentric 0% eccentricity)
    const turretCollarGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.05 * S],
        [0.11 * S, 0.07 * S], [0.11 * S, 0.17 * S], [0, 0.17 * S]
    ], 16);
    const turretCollar = makeMesh('press_screw_collar', turretCollarGeo, matBrass);
    turretCollar.position.set(0, L.headTopY - 0.015 * S, L.throatZ);
    animGroup.add(turretCollar);
    turretCollarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.flywheelY, L.throatZ], {
        role: 'flywheel_spin', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.044 * S, 12, 28);
    rimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('press_flywheel_rim', rimGeo, matFlywheel)));
    rimGeo.dispose();

    const innerBandGeo = new THREE.TorusGeometry(L.rFlywheel - 0.036 * S, 0.016 * S, 8, 24);
    innerBandGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('press_flywheel_trim', innerBandGeo, matFlywheelBrass));
    innerBandGeo.dispose();

    const fwHubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.105 * S, -0.055 * S], [0.105 * S, 0.05 * S],
        [0.072 * S, 0.085 * S], [0, 0.095 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('press_flywheel_hub', fwHubGeo, matFlywheelBrass)));
    fwHubGeo.dispose();

    const spokeLen = L.rFlywheel - 0.055 * S;
    const spokeGeo = makeRoundedBox(0.042 * S, 0.036 * S, spokeLen, 0.01 * S, 1, 2.5);
    for (let i = 0; i < flywheelSpokes; i++) {
        const ang = (i / flywheelSpokes) * Math.PI * 2;
        const spoke = makeMesh(`press_flywheel_spoke_${i + 1}`, spokeGeo, matFlywheel);
        spoke.rotation.y = ang;
        spoke.position.set(Math.sin(ang) * (spokeLen * 0.5 + 0.04 * S), 0, Math.cos(ang) * (spokeLen * 0.5 + 0.04 * S));
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // 6. Side Drive Gear (+X flank, gear_pivot, X-axis spin)
    const gearAxleGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const gearAxle = makeMesh('press_gear_axle', gearAxleGeo, matDarkIron);
    gearAxle.rotation.z = -Math.PI * 0.5;
    gearAxle.position.set(L.frameHalfX - 0.03 * S, L.gearY, L.gearZ);
    animGroup.add(gearAxle);
    gearAxleGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'drive_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46),
        0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('press_side_gear', cogGeo, matGearX)));
    cogGeo.dispose();

    const gearCapGeo = makeLatheProfile([[0, -0.05 * S], [0.078 * S, -0.05 * S], [0.078 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearCapGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('press_gear_cap', gearCapGeo, matDarkIron));
    gearCapGeo.dispose();

    // 7. Asymmetric -X Control Manifold, Circular Pressure Gauge, Front Telemetry Display & Status Beacon
    const manifoldBox = markNamedPart(makeMesh(
        'press_control_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.34 * S, 0.28 * S, 0.022 * S, 2, L.smooth)),
        matDarkIron
    ));
    manifoldBox.position.set(-(L.frameHalfX + 0.095 * S), 0.96 * S, -0.14 * S);
    animGroup.add(manifoldBox);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S],
        [L.rGauge * 0.88, 0.062 * S], [0, 0.062 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('press_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-(L.frameHalfX + 0.105 * S), 1.02 * S, -0.015 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_press_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F1E4';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#262C36';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.8);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1C222B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#262C36';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('press_pressure_gauge_dial', gaugeBody, matGaugeDial, [0.15 * S, 0.15 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front head status readout plate
    const headPanel = makeMesh(
        'press_head_console',
        makeRoundedBox(0.32 * S, 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matDarkIron
    );
    headPanel.position.set(0, 1.30 * S, 0.365 * S);
    animGroup.add(headPanel);

    const matScreen = makeCanvasDecal('mat_press_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EMBOSS', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('18.5 TON', w * 0.5, h * 0.78, w * 0.82);
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('press_head_display', headPanel, matScreen, [0.27 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Status beacon on rear-right top spine
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const beaconBase = makeMesh('press_beacon_base', beaconBaseGeo, matDarkIron);
    beaconBase.position.set(-0.14 * S, L.headTopY - 0.01 * S, -0.24 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLamp = markNamedPart(makeMesh('press_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 10), matGlow, false));
    beaconLamp.position.set(-0.14 * S, L.headTopY + 0.068 * S, -0.24 * S);
    animGroup.add(beaconLamp);

    // Pipe port flanges on -X manifold and +X lower rear spine
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.13 * S],
        [0.125 * S, 0.13 * S], [0.125 * S, 0.165 * S], [0, 0.165 * S]
    ], 14);
    const portLeft = makeMesh('press_pipe_flange_a', flangeGeo, matDarkIron);
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(-(L.frameHalfX + 0.18 * S), 0.90 * S, -0.14 * S);
    animGroup.add(portLeft);

    const portRight = makeMesh('press_pipe_flange_b', flangeGeo, matDarkIron);
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.frameHalfX - 0.01 * S, 0.62 * S, -0.22 * S);
    animGroup.add(portRight);
    flangeGeo.dispose();

    // 8. Toggleable Structure Knob: Front Safety Guard Shield
    if (hasSafetyGuard) {
        const guardBar = markNamedPart(makeMesh(
            'press_guard_header',
            makeRoundedBox(0.46 * S, 0.042 * S, 0.045 * S, 0.01 * S, 1, 2.5),
            matBrass
        ));
        guardBar.position.set(0, L.headBotY + 0.015 * S, 0.37 * S);
        animGroup.add(guardBar);

        const railGeo = makeRoundedBox(0.032 * S, 0.38 * S, 0.034 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`press_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matDarkIron);
            rail.position.set(sx * 0.215 * S, L.headBotY - 0.185 * S, 0.37 * S);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const guardGlass = markNamedPart(makeMesh(
            'press_guard_window',
            makeRoundedBox(0.39 * S, 0.34 * S, 0.016 * S, 0.005 * S, 1, 2.4),
            matGlass,
            false
        ));
        guardGlass.position.set(0, L.headBotY - 0.185 * S, 0.37 * S);
        animGroup.add(guardGlass);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.frameHalfX + 0.345 * S), 0.90 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.frameHalfX + 0.155 * S, 0.62 * S, -0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('die_anvil', animGroup, [0, L.bedTopY + 0.018 * S, L.throatZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseSlab, bolsterPedestal], { name: 'col_press_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cFrame, rearMotor, manifoldBox], { name: 'col_press_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_press_flywheel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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