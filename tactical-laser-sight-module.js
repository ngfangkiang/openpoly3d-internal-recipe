// Asset: tactical_laser_sight_module | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'tactical_laser_sight_module',
    name: 'Tactical Laser Sight Module',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'laser_emitter'],
    sceneTags: ['tactical', 'laser', 'sight', 'module', 'optic', 'scifi', 'military', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fde_tan', options: ['fde_tan', 'tactical_black', 'olive_drab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasPressureSwitch: { type: 'boolean', group: 'structure', default: true },
        hasLensCaps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'FDE Tactical PEQ', values: { colorway: 'fde_tan', accentColor: '', bodyLength: 0.36, hasPressureSwitch: true, hasLensCaps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Micro Laser', values: { colorway: 'tactical_black', accentColor: '', bodyLength: 0.28, hasPressureSwitch: false, hasLensCaps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ranger Long-Range Unit', values: { colorway: 'olive_drab', accentColor: '#00FF6A', bodyLength: 0.44, hasPressureSwitch: true, hasLensCaps: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'NVG Active IR Mode', values: { colorway: 'tactical_black', accentColor: '#00E5FF', bodyLength: 0.36, hasPressureSwitch: true, hasLensCaps: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Bare', values: { colorway: 'fde_tan', accentColor: '#FF9E2C', bodyLength: 0.32, hasPressureSwitch: false, hasLensCaps: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_reflex_optic', 'tactical_weapon_flashlight', 'modular_rifle_suppressor', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fde_tan', 'tactical_black', 'olive_drab'], 'fde_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.28, 0.44, 0.36);
    const hasPressureSwitch = options.hasPressureSwitch !== undefined ? Boolean(options.hasPressureSwitch) : true;
    const hasLensCaps = options.hasLensCaps !== undefined ? Boolean(options.hasLensCaps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasPressureSwitch, hasLensCaps, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        fde_tan: { body: '#A89474', trim: '#34383E', metal: '#4B5058', steel: '#B4BEC8', glow: '#FF3B4E' },
        tactical_black: { body: '#3B4048', trim: '#23262B', metal: '#505864', steel: '#C2CBD4', glow: '#00FF6A' },
        olive_drab: { body: '#58644B', trim: '#2C312B', metal: '#4A5248', steel: '#B8C2BA', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.fde_tan;
    const laserHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        railBaseH: 0.044 * S,
        railW: 0.148 * S,
        railL: bodyLength * 0.78 * S,
        bodyW: 0.236 * S,
        bodyH: 0.112 * S,
        bodyL: bodyLength * S,
        deckW: 0.192 * S,
        deckH: 0.026 * S,
        deckL: bodyLength * 0.72 * S,
        rIllum: 0.042 * S,
        illumLen: 0.078 * S,
        illumX: 0.064 * S,
        rLaser: 0.024 * S,
        rLaserSub: 0.017 * S,
        laserX: -0.056 * S,
        rBatt: 0.032 * S,
        battLen: 0.105 * S,
        rTurret: 0.022 * S,
        rDial: 0.036 * S,
        rKnob: 0.024 * S,
        padW: 0.072 * S,
        padH: 0.022 * S,
        padL: 0.145 * S
    });

    const bodyY = L.railBaseH + L.bodyH * 0.5 - 0.006 * S;
    const bodyTopY = bodyY + L.bodyH * 0.5;
    const deckY = bodyTopY + L.deckH * 0.5 - 0.005 * S;
    const deckTopY = deckY + L.deckH * 0.5;
    const frontZ = L.bodyL * 0.5;
    const rearZ = -L.bodyL * 0.5;
    const emitterY = bodyY + 0.004 * S;

    const matBody = makeMat('mat_laser_body', 'primary_surface', {
        color: pal.body, roughness: 0.72, metalness: 0.06, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_laser_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_laser_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_laser_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_laser_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matLaser = makeMat('mat_laser_emitter', 'emissive_core', {
        color: laserHex, roughness: 0.12, metalness: 0.10,
        emissive: laserHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
        nightEmissive: laserHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fde_tan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_laser_body) matByName.mat_laser_body.color.set(p.body);
        if (matByName.mat_laser_rubber) matByName.mat_laser_rubber.color.set(p.trim);
        if (matByName.mat_laser_metal) matByName.mat_laser_metal.color.set(p.metal);
        if (matByName.mat_laser_steel) matByName.mat_laser_steel.color.set(p.steel);
        if (matByName.mat_laser_emitter) {
            matByName.mat_laser_emitter.color.set(g);
            setDayEmissive(matByName.mat_laser_emitter, g, 0.45);
            setNightEmissive(matByName.mat_laser_emitter, g, 1.65);
        }
    });

    const mainBodyGroup = makeGroup('laser_module_body');
    animGroup.add(mainBodyGroup);

    // 1. Picatinny Rail Clamp Base (sits flat on y = 0)
    const railProfile = [
        [-L.railW * 0.50, 0],
        [-L.railW * 0.50, L.railBaseH * 0.44],
        [-L.railW * 0.40, L.railBaseH * 0.62],
        [-L.railW * 0.46, L.railBaseH],
        [L.railW * 0.46, L.railBaseH],
        [L.railW * 0.40, L.railBaseH * 0.62],
        [L.railW * 0.50, L.railBaseH * 0.44],
        [L.railW * 0.50, 0],
        [L.railW * 0.30, 0],
        [L.railW * 0.24, L.railBaseH * 0.34],
        [-L.railW * 0.24, L.railBaseH * 0.34],
        [-L.railW * 0.30, 0]
    ];
    const railSaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railProfile, L.railL, 0.005 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.14);
    const railSaddle = markNamedPart(makeMesh('rail_clamp_saddle', railSaddleGeo, matMetal));
    railSaddle.position.set(0, 0, 0);
    mainBodyGroup.add(railSaddle);
    railSaddleGeo.dispose();

    for (const sz of [-0.28, 0.28]) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.54, L.railBaseH * 0.34, 0.026 * S, 0.004 * S, 2, 2.5));
        const lug = makeMesh(`rail_recoil_lug_${sz > 0 ? 'f' : 'r'}`, lugGeo, matSteel);
        lug.position.set(0, L.railBaseH * 0.46, sz * L.railL);
        mainBodyGroup.add(lug);
        lugGeo.dispose();
    }

    const qdShaftGeo = makeLatheProfile([
        [0, -0.02 * S], [0.011 * S, -0.02 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const qdShaft = makeMesh('rail_clamp_bolt', qdShaftGeo, matSteel);
    qdShaft.rotation.z = -Math.PI * 0.5;
    qdShaft.position.set(L.railW * 0.42, L.railBaseH * 0.52, -0.01 * S);
    mainBodyGroup.add(qdShaft);
    qdShaftGeo.dispose();

    const qdKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rKnob * 0.85, 0], [L.rKnob, 0.005 * S], [L.rKnob, 0.022 * S],
        [L.rKnob * 0.84, 0.028 * S], [0, 0.028 * S]
    ], 14));
    const qdKnob = markNamedPart(makeMesh('rail_clamp_thumbscrew', qdKnobGeo, matMetal));
    qdKnob.rotation.z = -Math.PI * 0.5;
    qdKnob.position.set(L.railW * 0.50 + 0.018 * S, L.railBaseH * 0.52, -0.01 * S);
    mainBodyGroup.add(qdKnob);
    qdKnobGeo.dispose();

    // 2. Main Stepped Tactical Chassis & Upper Deck
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyL, 0.018 * S, 2, 2.55), 0.12);
    const chassisMesh = markNamedPart(makeMesh('module_main_chassis', chassisGeo, matBody));
    chassisMesh.position.set(0, bodyY, 0);
    mainBodyGroup.add(chassisMesh);
    chassisGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckL, 0.009 * S, 2, 2.5), 0.12);
    const deckMesh = markNamedPart(makeMesh('module_upper_deck', deckGeo, matBody));
    deckMesh.position.set(0, deckY, -0.012 * S);
    mainBodyGroup.add(deckMesh);
    deckGeo.dispose();

    // Side tactical reinforcement bumpers
    for (const sx of [-1, 1]) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bodyH * 0.58, L.bodyL * 0.62, 0.006 * S, 2, 2.4));
        const bumper = makeMesh(`chassis_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
        bumper.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), bodyY - 0.004 * S, -0.01 * S);
        mainBodyGroup.add(bumper);
        bumperGeo.dispose();
    }

    // 3. Front Recessed Laser Emitter Bay (+Z)
    const frontBayW = L.bodyW * 0.86;
    const frontBayH = L.bodyH * 0.78;
    const frontBayD = 0.032 * S;
    const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        frontBayW, frontBayH, frontBayD, 0.012 * S, 0.014 * S, 0.004 * S, { face: '+z' }
    ), 0.14);
    const frontBay = markNamedPart(makeMesh('front_emitter_bay', frontBayGeo, matRubber));
    frontBay.position.set(0, emitterY, frontZ + 0.004 * S);
    mainBodyGroup.add(frontBay);
    frontBayGeo.dispose();

    // 4. Left-Side Asymmetric IR Illuminator Barrel (+X, +Z)
    const illumBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rIllum * 1.06, 0], [L.rIllum * 1.06, L.illumLen * 0.35],
        [L.rIllum * 0.94, L.illumLen * 0.42], [L.rIllum * 0.94, L.illumLen * 0.70],
        [L.rIllum * 1.10, L.illumLen * 0.76], [L.rIllum * 1.10, L.illumLen],
        [L.rIllum * 0.82, L.illumLen], [L.rIllum * 0.76, L.illumLen * 0.74], [0, L.illumLen * 0.74]
    ], 16), 0.14);
    const illumBarrel = markNamedPart(makeMesh('illuminator_barrel', illumBarrelGeo, matMetal));
    illumBarrel.rotation.x = Math.PI * 0.5;
    illumBarrel.position.set(L.illumX, emitterY, frontZ - 0.012 * S);
    mainBodyGroup.add(illumBarrel);
    illumBarrelGeo.dispose();

    const illumRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rIllum * 1.02, 0], [L.rIllum * 1.16, 0.004 * S],
        [L.rIllum * 1.16, 0.024 * S], [L.rIllum * 1.02, 0.028 * S]
    ], 16));
    const illumRing = makeMesh('illuminator_focus_ring', illumRingGeo, matRubber);
    illumRing.rotation.x = Math.PI * 0.5;
    illumRing.position.set(L.illumX, emitterY, frontZ + L.illumLen * 0.48);
    mainBodyGroup.add(illumRing);
    illumRingGeo.dispose();

    const illumDiodeGeo = new THREE.SphereGeometry(L.rIllum * 0.46, 12, 8);
    const illumDiode = makeMesh('illuminator_ir_diode', illumDiodeGeo, matLaser, false);
    illumDiode.scale.set(1, 1, 0.45);
    illumDiode.position.set(L.illumX, emitterY, frontZ + L.illumLen * 0.66);
    mainBodyGroup.add(illumDiode);
    illumDiodeGeo.dispose();

    const illumGlassGeo = makeLatheProfile([
        [0, 0], [L.rIllum * 0.78, 0], [L.rIllum * 0.78, 0.006 * S], [0, 0.012 * S]
    ], 14);
    const illumGlass = makeMesh('illuminator_lens_glass', illumGlassGeo, matGlass, false);
    illumGlass.rotation.x = Math.PI * 0.5;
    illumGlass.position.set(L.illumX, emitterY, frontZ + L.illumLen - 0.016 * S);
    mainBodyGroup.add(illumGlass);
    illumGlassGeo.dispose();

    // 5. Right-Side Dual Laser Projectors (-X, +Z) + core_pivot
    const laserFrontZ = frontZ + 0.044 * S;
    const laserHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLaser * 1.12, 0], [L.rLaser * 1.12, 0.046 * S],
        [L.rLaser * 0.96, 0.056 * S], [L.rLaser * 0.78, 0.056 * S],
        [L.rLaser * 0.72, 0.036 * S], [0, 0.036 * S]
    ], 14), 0.14);
    const laserHousing = markNamedPart(makeMesh('visible_laser_shroud', laserHousingGeo, matMetal));
    laserHousing.rotation.x = Math.PI * 0.5;
    laserHousing.position.set(L.laserX, emitterY + 0.012 * S, frontZ - 0.012 * S);
    mainBodyGroup.add(laserHousing);
    laserHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.laserX, emitterY + 0.012 * S, laserFrontZ - 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const laserCoreGeo = new THREE.SphereGeometry(L.rLaser * 0.52, 10, 8);
    const laserCore = makeMesh('laser_emitter_core', laserCoreGeo, matLaser, false);
    laserCore.scale.set(1, 1, 0.5);
    corePivot.add(laserCore);
    laserCoreGeo.dispose();

    const laserLensGeo = makeLatheProfile([
        [0, 0], [L.rLaser * 0.74, 0], [L.rLaser * 0.74, 0.005 * S], [0, 0.009 * S]
    ], 12);
    const laserLens = makeMesh('visible_laser_glass', laserLensGeo, matGlass, false);
    laserLens.rotation.x = Math.PI * 0.5;
    laserLens.position.set(L.laserX, emitterY + 0.012 * S, laserFrontZ - 0.007 * S);
    mainBodyGroup.add(laserLens);
    laserLensGeo.dispose();

    const subLaserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLaserSub * 1.10, 0], [L.rLaserSub * 1.10, 0.036 * S],
        [L.rLaserSub * 0.78, 0.036 * S], [L.rLaserSub * 0.78, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const subLaser = makeMesh('ir_pointer_shroud', subLaserGeo, matSteel);
    subLaser.rotation.x = Math.PI * 0.5;
    subLaser.position.set(L.laserX + 0.032 * S, emitterY - 0.020 * S, frontZ - 0.008 * S);
    mainBodyGroup.add(subLaser);
    subLaserGeo.dispose();

    const subLensGeo = new THREE.SphereGeometry(L.rLaserSub * 0.55, 8, 6);
    const subLens = makeMesh('ir_pointer_glass', subLensGeo, matGlass, false);
    subLens.scale.set(1, 1, 0.4);
    subLens.position.set(L.laserX + 0.032 * S, emitterY - 0.020 * S, frontZ + 0.022 * S);
    mainBodyGroup.add(subLens);
    subLensGeo.dispose();

    // 6. Battery Compartment Cylinder & Knurled Cap (Rear-Left +X)
    const battGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBatt, 0], [L.rBatt, L.battLen], [0, L.battLen]
    ], 14));
    const battHousing = markNamedPart(makeMesh('battery_tube_housing', battGeo, matBody));
    battHousing.rotation.x = -Math.PI * 0.5;
    battHousing.position.set(L.illumX + 0.018 * S, bodyY + 0.014 * S, rearZ + L.battLen * 0.85);
    mainBodyGroup.add(battHousing);
    battGeo.dispose();

    const battCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBatt * 1.08, 0], [L.rBatt * 1.14, 0.006 * S],
        [L.rBatt * 1.14, 0.024 * S], [L.rBatt * 0.96, 0.030 * S], [0, 0.030 * S]
    ], 14));
    const battCap = markNamedPart(makeMesh('battery_knurled_cap', battCapGeo, matMetal));
    battCap.rotation.x = -Math.PI * 0.5;
    battCap.position.set(L.illumX + 0.018 * S, bodyY + 0.014 * S, rearZ - 0.006 * S);
    mainBodyGroup.add(battCap);
    battCapGeo.dispose();

    const coinSlotGeo = makeRoundedBox(L.rBatt * 1.15, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const coinSlot = makeMesh('battery_cap_slot', coinSlotGeo, matSteel);
    coinSlot.position.set(L.illumX + 0.018 * S, bodyY + 0.014 * S, rearZ - 0.034 * S);
    mainBodyGroup.add(coinSlot);
    coinSlotGeo.dispose();

    // 7. Top Deck Controls: Central Fire Button, Windage/Elevation Turrets, Status LED, 512px Spec Decal
    const fireShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.068 * S, 0.010 * S, 2, 2.5));
    const fireShroud = markNamedPart(makeMesh('fire_button_shroud', fireShroudGeo, matMetal));
    fireShroud.position.set(0, deckTopY + 0.004 * S, 0.032 * S);
    mainBodyGroup.add(fireShroud);
    fireShroudGeo.dispose();

    const fireBtnGeo = makeRoundedBox(0.048 * S, 0.024 * S, 0.048 * S, 0.012 * S, 2, 2.5);
    const fireBtn = markNamedPart(makeMesh('fire_activation_button', fireBtnGeo, matRubber));
    fireBtn.position.set(0, deckTopY + 0.010 * S, 0.032 * S);
    mainBodyGroup.add(fireBtn);
    fireBtnGeo.dispose();

    const ledPipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const topLed = makeMesh('top_status_led', ledPipGeo, matLaser, false);
    topLed.position.set(-0.052 * S, deckTopY + 0.004 * S, 0.032 * S);
    mainBodyGroup.add(topLed);
    ledPipGeo.dispose();

    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.12, 0.010 * S],
        [L.rTurret, 0.012 * S], [L.rTurret, 0.026 * S],
        [L.rTurret * 0.86, 0.030 * S], [0, 0.030 * S]
    ], 14));
    const turretCapGeo = makeRoundedBox(L.rTurret * 1.1, 0.006 * S, 0.005 * S, 0.001 * S, 1, 2.2);
    const turretSpecs = [
        { name: 'turret_vis_elev', pos: [-0.062 * S, deckTopY - 0.004 * S, 0.088 * S], rot: [0, 0, 0] },
        { name: 'turret_ir_elev', pos: [0.062 * S, deckTopY - 0.004 * S, 0.088 * S], rot: [0, 0, 0] },
        { name: 'turret_windage_r', pos: [-L.bodyW * 0.5 + 0.004 * S, bodyY + 0.008 * S, 0.062 * S], rot: [0, 0, Math.PI * 0.5] }
    ];
    for (const ts of turretSpecs) {
        const tMesh = markNamedPart(makeMesh(ts.name, turretGeo, matMetal));
        tMesh.position.set(...ts.pos);
        tMesh.rotation.set(...ts.rot);
        mainBodyGroup.add(tMesh);

        const cap = makeMesh(`${ts.name}_slot`, turretCapGeo, matSteel);
        cap.position.set(0, 0.030 * S, 0);
        tMesh.add(cap);
    }
    turretGeo.dispose();
    turretCapGeo.dispose();

    const topSpecDecal = makeCanvasDecal('mat_laser_top_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        // Warning triangle on left
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.22);
        ctx2d.lineTo(w * 0.30, h * 0.78);
        ctx2d.lineTo(w * 0.06, h * 0.78);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#14171C';
        ctx2d.lineWidth = 6;
        ctx2d.stroke();

        ctx2d.fillStyle = '#14171C';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('!', w * 0.18, h * 0.68, w * 0.14);

        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PEQ-15A TACTICAL', w * 0.36, h * 0.42, w * 0.58);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CLASS 3B LASER APERTURE', w * 0.36, h * 0.72, w * 0.58);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.18 });
    mountSurfaceDecal('top_deck_warning_plate', deckMesh, topSpecDecal, [L.deckW * 0.78, L.deckL * 0.32], {
        face: '+y', offsetUV: [0, 0.068 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Rear Face Details (-Z): Rotary Mode Selector Dial, Safety Screw, Crane Port, Rear LED
    const dialPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 16));
    const dialPlate = makeMesh('rear_mode_dial_plate', dialPlateGeo, matMetal);
    dialPlate.rotation.x = -Math.PI * 0.5;
    dialPlate.position.set(-0.008 * S, bodyY + 0.006 * S, rearZ - 0.002 * S);
    mainBodyGroup.add(dialPlate);
    dialPlateGeo.dispose();

    const dialDecalMat = makeCanvasDecal('mat_rear_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF4F8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OFF', w * 0.5, h * 0.22, w * 0.35);
        ctx2d.fillText('VIS', w * 0.80, h * 0.54, w * 0.25);
        ctx2d.fillText('IR', w * 0.20, h * 0.54, w * 0.25);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('DUAL', w * 0.5, h * 0.86, w * 0.35);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.20 });
    mountSurfaceDecal('rear_dial_markings', dialPlate, dialDecalMat, [L.rDial * 1.80, L.rDial * 1.80], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const selectorPivot = markNamedPart(mountPivotAtLocal('mode_selector_pivot', animGroup, [-0.008 * S, bodyY + 0.006 * S, rearZ - 0.016 * S], {
        role: 'rotary_dial', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-120, 120] }
    }));
    const selectorOffset = makeOffsetGroup(selectorPivot, 'mode_selector_offset', { rot: [0, 0, nightMode ? 0.65 : -0.45] });
    const selectorHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial * 0.52, 0], [L.rDial * 0.48, 0.018 * S], [0, 0.020 * S]
    ], 12));
    const selectorHub = makeMesh('mode_selector_hub', selectorHubGeo, matRubber);
    selectorHub.rotation.x = -Math.PI * 0.5;
    selectorOffset.add(selectorHub);
    selectorHubGeo.dispose();

    const selectorWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.rDial * 1.38, 0.018 * S, 0.004 * S, 2, 2.4));
    const selectorWing = makeMesh('mode_selector_wing', selectorWingGeo, matRubber);
    selectorWing.position.set(0, 0.004 * S, -0.014 * S);
    selectorOffset.add(selectorWing);
    selectorWingGeo.dispose();

    // Crane Remote Pressure Switch Port (Rear-Right -X)
    const craneX = -0.072 * S;
    const craneY = bodyY - 0.006 * S;
    const craneCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.020 * S],
        [0.012 * S, 0.020 * S], [0.012 * S, 0.008 * S], [0, 0.008 * S]
    ], 12));
    const craneCollar = markNamedPart(makeMesh('rear_crane_port', craneCollarGeo, matSteel));
    craneCollar.rotation.x = -Math.PI * 0.5;
    craneCollar.position.set(craneX, craneY, rearZ + 0.004 * S);
    mainBodyGroup.add(craneCollar);
    craneCollarGeo.dispose();

    const safetyScrewGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
    const safetyScrew = makeMesh('rear_safety_block_screw', safetyScrewGeo, matSteel);
    safetyScrew.rotation.x = Math.PI * 0.5;
    safetyScrew.position.set(-0.072 * S, bodyY + 0.030 * S, rearZ - 0.004 * S);
    mainBodyGroup.add(safetyScrew);
    safetyScrewGeo.dispose();

    // Corner Chassis Torx Fasteners (4)
    const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 6);
    for (const [bx, bz, tag] of [
        [L.bodyW * 0.42, L.bodyL * 0.40, 'fl'],
        [-L.bodyW * 0.42, L.bodyL * 0.40, 'fr'],
        [L.bodyW * 0.42, -L.bodyL * 0.40, 'rl'],
        [-L.bodyW * 0.42, -L.bodyL * 0.40, 'rr']
    ]) {
        const bolt = makeMesh(`chassis_bolt_${tag}`, boltGeo, matSteel);
        bolt.position.set(bx, bodyTopY + 0.001 * S, bz);
        mainBodyGroup.add(bolt);
    }
    boltGeo.dispose();

    // 9. Optional Flip-Up Lens Diffuser Caps (hasLensCaps)
    if (hasLensCaps) {
        const capSpecs = [
            {
                id: 'illum', x: L.illumX, y: emitterY + L.rIllum * 1.06,
                z: frontZ + L.illumLen - 0.010 * S, rCap: L.rIllum * 1.12
            },
            {
                id: 'laser', x: L.laserX, y: emitterY + 0.012 * S + L.rLaser * 1.08,
                z: laserFrontZ - 0.004 * S, rCap: L.rLaser * 1.16
            }
        ];
        for (const cs of capSpecs) {
            const capPivot = markNamedPart(mountPivotAtLocal(`lens_cap_${cs.id}_pivot`, animGroup, [cs.x, cs.y, cs.z], {
                role: 'hinged_cap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
            }));
            const capOffset = makeOffsetGroup(capPivot, `lens_cap_${cs.id}_offset`, { rot: [-1.38, 0, 0] });

            const knuckleGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
            const knuckle = makeMesh(`lens_cap_${cs.id}_hinge`, knuckleGeo, matRubber);
            knuckle.position.set(0, 0, -0.004 * S);
            capPivot.add(knuckle);
            knuckleGeo.dispose();

            const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [cs.rCap, 0], [cs.rCap, 0.014 * S], [cs.rCap * 0.88, 0.018 * S], [0, 0.018 * S]
            ], 14));
            const capMesh = makeMesh(`lens_cap_${cs.id}_lid`, capGeo, matRubber);
            capMesh.rotation.x = Math.PI * 0.5;
            capMesh.position.set(0, -cs.rCap * 0.96, 0.004 * S);
            capOffset.add(capMesh);
            capGeo.dispose();

            const tetherGeo = makeTaperedTube([
                [cs.x, cs.y - 0.004 * S, cs.z - 0.010 * S],
                [cs.x, cs.y + 0.008 * S, frontZ - 0.012 * S],
                [cs.x * 0.92, bodyTopY - 0.004 * S, frontZ - 0.036 * S]
            ], 0.0045 * S, 8, 6, { profile: 'strap' });
            mainBodyGroup.add(makeMesh(`lens_cap_${cs.id}_tether`, tetherGeo, matRubber));
            tetherGeo.dispose();
        }
    }

    // 10. Optional Remote Pressure Switch & Coiled Cable (hasPressureSwitch)
    let padGroup = null;
    if (hasPressureSwitch) {
        padGroup = makeGroup('pressure_switch_assembly');
        animGroup.add(padGroup);

        const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.026 * S], [0.010 * S, 0.038 * S], [0, 0.038 * S]
        ], 10));
        const plug = makeMesh('crane_cable_plug', plugGeo, matRubber);
        plug.rotation.x = -Math.PI * 0.5;
        plug.position.set(craneX, craneY, rearZ - 0.010 * S);
        padGroup.add(plug);
        plugGeo.dispose();

        const padX = -L.bodyW * 0.5 - 0.088 * S;
        const padZ = rearZ + 0.055 * S;
        const padY = L.padH * 0.5;

        const cablePts = [
            [craneX, craneY, rearZ - 0.040 * S],
            [craneX - 0.038 * S, craneY - 0.028 * S, rearZ - 0.095 * S],
            [padX - 0.012 * S, L.padH * 0.65, rearZ - 0.082 * S],
            [padX, L.padH * 0.55, padZ - L.padL * 0.44]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.008 * S, 16, 8, { profile: 'round' });
        padGroup.add(markNamedPart(makeMesh('pressure_switch_cable', cableGeo, matRubber)));
        cableGeo.dispose();

        const padBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padL, 0.006 * S, 2, 2.4));
        const padBody = markNamedPart(makeMesh('pressure_switch_housing', padBodyGeo, matRubber));
        padBody.position.set(padX, padY, padZ);
        padGroup.add(padBody);
        padBodyGeo.dispose();

        for (const [pz, tag] of [[0.032 * S, 'momentary'], [-0.032 * S, 'constant']]) {
            const btnGeo = makeRoundedBox(L.padW * 0.72, 0.009 * S, 0.048 * S, 0.003 * S, 2, 2.4);
            const btn = makeMesh(`pressure_pad_btn_${tag}`, btnGeo, matMetal);
            btn.position.set(padX, L.padH + 0.001 * S, padZ + pz);
            padGroup.add(btn);
            btnGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, bodyY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [L.laserX, emitterY + 0.012 * S, laserFrontZ + 0.006 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });

    addAutoCollider(mainBodyGroup, { name: 'col_laser_module_main', type: 'box', parentNode: animGroup, layer: 'pickup' });
    if (padGroup) {
        addAutoCollider(padGroup, { name: 'col_pressure_switch', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}