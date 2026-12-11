// Asset: tactical_laser_sight | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi rail-mounted tactical laser aiming module (PEQ/NGAL inspired)
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Forward: +Z

export const meta = {
    id: 'tactical_laser_sight',
    name: 'Tactical Laser Sight',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'laser_emitter'],
    sceneTags: ['tactical', 'laser', 'sight', 'optic', 'attachment', 'scifi', 'military', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        housingLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.04 },
        emitterStyle: { type: 'select', group: 'structure', default: 'dual_beam', options: ['single_compact', 'dual_beam', 'tri_illuminator'] },
        hasPressureSwitch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coyote Dual-Beam PEQ',
            values: { rarity: 'epic', accentColor: '', housingLength: 0.42, emitterStyle: 'dual_beam', hasPressureSwitch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Slate Laser',
            values: { rarity: 'rare', accentColor: '', housingLength: 0.34, emitterStyle: 'single_compact', hasPressureSwitch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Spec-Ops Tri-Illuminator',
            values: { rarity: 'legendary', accentColor: '', housingLength: 0.52, emitterStyle: 'tri_illuminator', hasPressureSwitch: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night IR Active Module',
            values: { rarity: 'legendary', accentColor: '#00E5FF', housingLength: 0.44, emitterStyle: 'dual_beam', hasPressureSwitch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Direct-Mount Flood Rig',
            values: { rarity: 'rare', accentColor: '#FF9E2C', housingLength: 0.46, emitterStyle: 'tri_illuminator', hasPressureSwitch: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'tactical_holographic_optic',
        'tactical_suppressor_module',
        'tactical_vertical_foregrip',
        'tactical_ammo_crate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const housingLength = clamp(options.housingLength, 0.34, 0.52, 0.42);
    const emitterStyle = pick(options.emitterStyle, ['single_compact', 'dual_beam', 'tri_illuminator'], 'dual_beam');
    const hasPressureSwitch = options.hasPressureSwitch !== undefined ? Boolean(options.hasPressureSwitch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, housingLength, emitterStyle, hasPressureSwitch, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#525964', rubber: '#2B3038', metal: '#A6B2C0', darkMetal: '#353B45', laser: '#FF3B30' },
        epic: { body: '#B59B76', rubber: '#3A352E', metal: '#4C535E', darkMetal: '#2A2E35', laser: '#39FF14' },
        legendary: { body: '#2E343E', rubber: '#1F232A', metal: '#D4A24C', darkMetal: '#3A414A', laser: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const laserHex = resolveHex(accentColor, pal.laser);

    const clampH = 0.048 * S;
    const bodyW = 0.215 * S;
    const bodyH = 0.112 * S;
    const bodyD = housingLength * S;
    const bodyY = clampH + bodyH * 0.5 - 0.010 * S;
    const bodyTopY = bodyY + bodyH * 0.5;
    const frontZ = bodyD * 0.5;
    const rearZ = -bodyD * 0.5;
    const podW = 0.072 * S;
    const podH = 0.088 * S;
    const podD = bodyD * 0.78;
    const podX = -(bodyW * 0.5 + podW * 0.34);
    const podY = bodyY - 0.004 * S;
    const emitterLen = 0.056 * S;
    const mainEmitterX = emitterStyle === 'single_compact' ? 0 : 0.048 * S;
    const mainEmitterY = bodyY + 0.006 * S;
    const irEmitterX = -0.050 * S;
    const irEmitterY = bodyY + 0.006 * S;
    const floodX = bodyW * 0.5 + 0.028 * S;
    const floodY = bodyY + 0.004 * S;

    const L = strictLayout({
        S,
        clampW: 0.155 * S,
        clampH,
        clampD: bodyD * 0.76,
        bodyW,
        bodyH,
        bodyD,
        bodyY,
        bodyTopY,
        frontZ,
        rearZ,
        podW,
        podH,
        podD,
        podX,
        podY,
        rEmitter: 0.030 * S,
        rIrEmitter: 0.024 * S,
        rFlood: 0.036 * S,
        emitterLen,
        mainEmitterX,
        mainEmitterY,
        irEmitterX,
        irEmitterY,
        floodX,
        floodY,
        rTurret: 0.026 * S,
        turretH: 0.034 * S,
        rDial: 0.034 * S,
        dialH: 0.028 * S,
        rBatCap: 0.032 * S,
        rBolt: 0.009 * S,
        bodyCenterY: bodyY
    });

    const matBody = makeMat('mat_laser_body', 'primary_surface', {
        color: pal.body, roughness: 0.76, metalness: 0.04, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_laser_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_laser_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_laser_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_laser_lens_glass', 'glass_clear', {
        color: '#BCE8FF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLaser = makeMat('mat_laser_emissive', 'emissive_core', {
        color: laserHex, roughness: 0.10, metalness: 0.08,
        emissive: laserHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
        nightEmissive: laserHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.laser);
        if (matByName.mat_laser_body) matByName.mat_laser_body.color.set(p.body);
        if (matByName.mat_laser_rubber) matByName.mat_laser_rubber.color.set(p.rubber);
        if (matByName.mat_laser_metal) matByName.mat_laser_metal.color.set(p.metal);
        if (matByName.mat_laser_dark_metal) matByName.mat_laser_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_laser_emissive) {
            matByName.mat_laser_emissive.color.set(g);
            setDayEmissive(matByName.mat_laser_emissive, g, 0.45);
            setNightEmissive(matByName.mat_laser_emissive, g, 1.55);
        }
    });

    // 1. Primary Picatinny QD Rail Clamp Base (grounded at y = 0)
    const cw = L.clampW * 0.5;
    const railClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-cw * 0.86, 0],
        [cw * 0.86, 0],
        [cw, L.clampH * 0.36],
        [cw * 0.88, L.clampH],
        [-cw * 0.88, L.clampH],
        [-cw, L.clampH * 0.36]
    ], L.clampD, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const railClamp = markNamedPart(makeMesh('laser_rail_clamp', railClampGeo, matDarkMetal));
    railClamp.position.set(0, 0, 0);
    animGroup.add(railClamp);
    railClampGeo.dispose();

    const qdLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.115 * S, 0.008 * S, 2, 2.5));
    const qdLever = markNamedPart(makeMesh('laser_qd_lever', qdLeverGeo, matMetal));
    qdLever.position.set(cw + 0.006 * S, L.clampH * 0.48, -0.025 * S);
    animGroup.add(qdLever);
    qdLeverGeo.dispose();

    const clampNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.012 * S], [0.022 * S, 0.026 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
    ], 12));
    const clampNut = makeMesh('laser_clamp_nut', clampNutGeo, matMetal);
    clampNut.rotation.z = Math.PI * 0.5;
    clampNut.position.set(-cw + 0.004 * S, L.clampH * 0.50, 0.020 * S);
    animGroup.add(clampNut);
    clampNutGeo.dispose();

    // 2. Primary Main Polymer Chassis & Asymmetric Side Battery Pod
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 2, 2.55), 0.10);
    const mainBody = markNamedPart(makeMesh('laser_main_body', bodyGeo, matBody));
    mainBody.position.set(0, L.bodyY, 0);
    animGroup.add(mainBody);
    bodyGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.016 * S, 2, 2.5), 0.10);
    const batPod = markNamedPart(makeMesh('laser_battery_pod', podGeo, matBody));
    batPod.position.set(L.podX, L.podY, -0.018 * S);
    animGroup.add(batPod);
    podGeo.dispose();

    const bumperGeo = makeRoundedBox(L.bodyW + 0.014 * S, 0.024 * S, L.bodyD * 0.52, 0.008 * S, 2, 2.4);
    const sideBumper = makeMesh('laser_rubber_bumper', bumperGeo, matRubber);
    sideBumper.position.set(0.004 * S, L.bodyY - L.bodyH * 0.24, 0.012 * S);
    animGroup.add(sideBumper);
    bumperGeo.dispose();

    // 3. Upper Recessed Control Deck, Fire Button & Rotary Mode Selector Dial
    const topDeckGeo = makeRecessedPanel(L.bodyW * 0.78, 0.022 * S, L.bodyD * 0.44, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
    const topDeck = markNamedPart(makeMesh('laser_top_control_deck', topDeckGeo, matRubber));
    topDeck.position.set(0.004 * S, L.bodyTopY + 0.008 * S, -0.055 * S);
    animGroup.add(topDeck);
    topDeckGeo.dispose();

    const fireBtnGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.068 * S, 0.007 * S, 2, 2.4);
    const fireBtn = markNamedPart(makeMesh('laser_fire_button', fireBtnGeo, matDarkMetal));
    fireBtn.position.set(0.034 * S, L.bodyTopY + 0.016 * S, -0.055 * S);
    animGroup.add(fireBtn);
    fireBtnGeo.dispose();

    const modeDialPivot = markNamedPart(mountPivotAtLocal('mode_dial_pivot', animGroup, [-0.036 * S, L.bodyTopY + 0.006 * S, -0.055 * S], {
        role: 'rotary_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 90] }
    }));
    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial * 1.04, L.dialH * 0.25], [L.rDial * 0.96, L.dialH * 0.85], [L.rDial * 0.78, L.dialH], [0, L.dialH]
    ], 14));
    modeDialPivot.add(makeMesh('laser_mode_dial', dialGeo, matMetal));
    dialGeo.dispose();

    const dialRidgeGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.rDial * 1.65, 0.004 * S, 2, 2.4);
    const dialRidge = makeMesh('laser_mode_dial_ridge', dialRidgeGeo, matDarkMetal);
    dialRidge.position.set(0, L.dialH + 0.002 * S, 0);
    modeDialPivot.add(dialRidge);
    dialRidgeGeo.dispose();

    const ledHousingGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const ledHousing = makeMesh('laser_status_led_bezel', ledHousingGeo, matDarkMetal);
    ledHousing.position.set(-0.036 * S, L.bodyTopY + 0.004 * S, -0.118 * S);
    animGroup.add(ledHousing);
    ledHousingGeo.dispose();

    const ledGemGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const ledGem = makeMesh('laser_status_led_core', ledGemGeo, matLaser, false);
    ledGem.position.set(-0.036 * S, L.bodyTopY + 0.014 * S, -0.118 * S);
    animGroup.add(ledGem);
    ledGemGeo.dispose();

    // 4. Front Emitter Faceplate & Primary Laser Barrel + Core Pivot
    const frontPlateGeo = makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.74, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
    const frontPlate = markNamedPart(makeMesh('laser_front_bezel_plate', frontPlateGeo, matDarkMetal));
    frontPlate.position.set(0, L.bodyY, L.frontZ + 0.005 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const mainBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rEmitter * 1.18, 0], [L.rEmitter * 1.18, L.emitterLen * 0.30],
        [L.rEmitter, L.emitterLen * 0.42], [L.rEmitter * 1.04, L.emitterLen * 0.88],
        [L.rEmitter * 0.90, L.emitterLen], [0, L.emitterLen]
    ], 16));
    const mainBarrel = markNamedPart(makeMesh('laser_emitter_main', mainBarrelGeo, matDarkMetal));
    mainBarrel.rotation.x = Math.PI * 0.5;
    mainBarrel.position.set(L.mainEmitterX, L.mainEmitterY, L.frontZ - 0.004 * S);
    animGroup.add(mainBarrel);
    mainBarrelGeo.dispose();

    const mainLensGeo = makeLatheProfile([
        [0, 0], [L.rEmitter * 0.72, 0], [L.rEmitter * 0.66, 0.009 * S], [0, 0.011 * S]
    ], 14);
    const mainLens = makeMesh('laser_main_lens_glass', mainLensGeo, matGlass, false);
    mainLens.rotation.x = Math.PI * 0.5;
    mainLens.position.set(L.mainEmitterX, L.mainEmitterY, L.frontZ + L.emitterLen - 0.006 * S);
    animGroup.add(mainLens);
    mainLensGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.mainEmitterX, L.mainEmitterY, L.frontZ + L.emitterLen - 0.009 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z']
    }));
    const diodeGeo = new THREE.SphereGeometry(L.rEmitter * 0.46, 10, 8);
    const diodeMesh = makeMesh('laser_diode_core', diodeGeo, matLaser, false);
    diodeMesh.scale.set(1, 1, 0.55);
    corePivot.add(diodeMesh);
    diodeGeo.dispose();

    // 5. Secondary IR Emitter + Articulated Flip Lens Cap (dual_beam / tri_illuminator)
    if (emitterStyle !== 'single_compact') {
        const irBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rIrEmitter * 1.15, 0], [L.rIrEmitter * 1.15, L.emitterLen * 0.35],
            [L.rIrEmitter, L.emitterLen * 0.85], [L.rIrEmitter * 0.86, L.emitterLen * 0.94], [0, L.emitterLen * 0.94]
        ], 14));
        const irBarrel = markNamedPart(makeMesh('laser_emitter_ir', irBarrelGeo, matMetal));
        irBarrel.rotation.x = Math.PI * 0.5;
        irBarrel.position.set(L.irEmitterX, L.irEmitterY, L.frontZ - 0.004 * S);
        animGroup.add(irBarrel);
        irBarrelGeo.dispose();

        const irLensGeo = makeLatheProfile([
            [0, 0], [L.rIrEmitter * 0.68, 0], [L.rIrEmitter * 0.62, 0.007 * S], [0, 0.009 * S]
        ], 12);
        const irLens = makeMesh('laser_ir_lens_glass', irLensGeo, matGlass, false);
        irLens.rotation.x = Math.PI * 0.5;
        irLens.position.set(L.irEmitterX, L.irEmitterY, L.frontZ + L.emitterLen * 0.90 - 0.005 * S);
        animGroup.add(irLens);
        irLensGeo.dispose();

        const irDiodeGeo = new THREE.SphereGeometry(L.rIrEmitter * 0.40, 8, 6);
        const irDiode = makeMesh('laser_ir_diode_core', irDiodeGeo, matLaser, false);
        irDiode.scale.set(1, 1, 0.5);
        irDiode.position.set(L.irEmitterX, L.irEmitterY, L.frontZ + L.emitterLen * 0.88 - 0.008 * S);
        animGroup.add(irDiode);
        irDiodeGeo.dispose();

        const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, [L.irEmitterX, L.irEmitterY + L.rIrEmitter * 1.12, L.frontZ + L.emitterLen * 0.82], {
            role: 'hinge_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
        }));
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-0.52, 0, 0] });
        const capLidGeo = makeRoundedBox(L.rIrEmitter * 2.15, L.rIrEmitter * 2.15, 0.014 * S, 0.005 * S, 2, 2.4);
        const capLid = makeMesh('laser_ir_flip_cap', capLidGeo, matRubber);
        capLid.position.set(0, -L.rIrEmitter * 1.08, 0.010 * S);
        lensCapOffset.add(capLid);
        capLidGeo.dispose();
    }

    // 6. Optional Tri-Illuminator Side Floodlight Turret
    if (emitterStyle === 'tri_illuminator') {
        const floodCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.076 * S, L.bodyD * 0.58, 0.014 * S, 2, 2.5));
        const floodCollar = markNamedPart(makeMesh('laser_illuminator_pod', floodCollarGeo, matDarkMetal));
        floodCollar.position.set(L.floodX, L.floodY, 0.025 * S);
        animGroup.add(floodCollar);
        floodCollarGeo.dispose();

        const floodHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFlood * 0.94, 0], [L.rFlood * 1.12, 0.024 * S],
            [L.rFlood * 1.12, 0.056 * S], [L.rFlood * 0.96, 0.066 * S], [0, 0.066 * S]
        ], 16));
        const floodHood = markNamedPart(makeMesh('laser_illuminator_hood', floodHoodGeo, matMetal));
        floodHood.rotation.x = Math.PI * 0.5;
        floodHood.position.set(L.floodX, L.floodY, L.frontZ - 0.018 * S);
        animGroup.add(floodHood);
        floodHoodGeo.dispose();

        const floodGlassGeo = makeLatheProfile([
            [0, 0], [L.rFlood * 0.80, 0], [L.rFlood * 0.74, 0.008 * S], [0, 0.010 * S]
        ], 14);
        const floodGlass = makeMesh('laser_illuminator_lens', floodGlassGeo, matGlass, false);
        floodGlass.rotation.x = Math.PI * 0.5;
        floodGlass.position.set(L.floodX, L.floodY, L.frontZ + 0.042 * S);
        animGroup.add(floodGlass);
        floodGlassGeo.dispose();

        const floodCoreGeo = new THREE.SphereGeometry(L.rFlood * 0.48, 10, 8);
        const floodCore = makeMesh('laser_illuminator_core', floodCoreGeo, matLaser, false);
        floodCore.scale.set(1, 1, 0.45);
        floodCore.position.set(L.floodX, L.floodY, L.frontZ + 0.036 * S);
        animGroup.add(floodCore);
        floodCoreGeo.dispose();
    }

    // 7. Windage & Elevation Adjustment Turrets (Chunky 1.6x Hardware)
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.18, 0], [L.rTurret * 1.18, L.turretH * 0.32],
        [L.rTurret, L.turretH * 0.45], [L.rTurret, L.turretH * 0.88], [L.rTurret * 0.82, L.turretH], [0, L.turretH]
    ], 14));
    const elevTurret = markNamedPart(makeMesh('laser_elevation_turret', turretGeo, matMetal));
    elevTurret.position.set(L.mainEmitterX, L.bodyTopY - 0.006 * S, L.frontZ - 0.072 * S);
    animGroup.add(elevTurret);

    const windTurret = markNamedPart(makeMesh('laser_windage_turret', turretGeo, matMetal));
    windTurret.rotation.z = -Math.PI * 0.5;
    windTurret.position.set(L.bodyW * 0.5 - 0.006 * S, L.bodyY + 0.008 * S, L.frontZ - 0.072 * S);
    animGroup.add(windTurret);
    turretGeo.dispose();

    // 8. Rear Battery Cap, Retention Lanyard & Rear Port Recess (Back 3/4 Polish)
    const batCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBatCap * 1.10, 0], [L.rBatCap * 1.14, 0.016 * S],
        [L.rBatCap * 1.06, 0.034 * S], [L.rBatCap * 0.86, 0.040 * S], [0, 0.040 * S]
    ], 14));
    const batCap = markNamedPart(makeMesh('laser_rear_battery_cap', batCapGeo, matMetal));
    batCap.rotation.x = -Math.PI * 0.5;
    batCap.position.set(L.podX, L.podY, -0.018 * S - L.podD * 0.5 + 0.006 * S);
    animGroup.add(batCap);
    batCapGeo.dispose();

    const lanyardGeo = makeTaperedTube([
        [L.podX, L.podY - L.rBatCap * 0.72, -0.018 * S - L.podD * 0.5 - 0.016 * S],
        [L.podX - 0.018 * S, L.podY - L.podH * 0.54, -0.018 * S - L.podD * 0.5 + 0.010 * S],
        [L.podX + 0.006 * S, L.podY - L.podH * 0.42, -0.018 * S - L.podD * 0.5 + 0.056 * S]
    ], 0.006 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('laser_cap_lanyard', lanyardGeo, matRubber));
    lanyardGeo.dispose();

    const rearPortGeo = makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.62, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
    const rearPort = markNamedPart(makeMesh('laser_rear_port_bay', rearPortGeo, matDarkMetal));
    rearPort.position.set(0.012 * S, L.bodyY, L.rearZ - 0.004 * S);
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    const cranePlugGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const cranePlug = makeMesh('laser_crane_port_plug', cranePlugGeo, matMetal);
    cranePlug.rotation.x = -Math.PI * 0.5;
    cranePlug.position.set(0.030 * S, L.bodyY, L.rearZ - 0.006 * S);
    animGroup.add(cranePlug);
    cranePlugGeo.dispose();

    // 9. Optional Remote Pressure Switch Cable & Side Pad
    if (hasPressureSwitch) {
        const padX = L.bodyW * 0.5 + (emitterStyle === 'tri_illuminator' ? 0.098 * S : 0.068 * S);
        const padZ = -0.020 * S;
        const padH = 0.024 * S;

        const padBracketGeo = makeRoundedBox(0.062 * S, 0.018 * S, 0.068 * S, 0.005 * S, 2, 2.4);
        const padBracket = makeMesh('laser_switch_bridge', padBracketGeo, matDarkMetal);
        padBracket.position.set(padX - 0.042 * S, 0.010 * S, padZ);
        animGroup.add(padBracket);
        padBracketGeo.dispose();

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, padH, 0.145 * S, 0.008 * S, 2, 2.5));
        const pressurePad = markNamedPart(makeMesh('laser_pressure_pad', padGeo, matRubber));
        pressurePad.position.set(padX, padH * 0.5, padZ);
        animGroup.add(pressurePad);
        padGeo.dispose();

        const padBtnGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.095 * S, 0.004 * S, 2, 2.4);
        const padBtn = makeMesh('laser_pressure_pad_button', padBtnGeo, matDarkMetal);
        padBtn.position.set(padX, padH + 0.002 * S, padZ);
        animGroup.add(padBtn);
        padBtnGeo.dispose();

        const cableGeo = makeTaperedTube([
            [0.030 * S, L.bodyY, L.rearZ - 0.024 * S],
            [0.088 * S, L.bodyY - 0.016 * S, L.rearZ - 0.052 * S],
            [padX + 0.004 * S, 0.032 * S, L.rearZ - 0.020 * S],
            [padX, padH * 0.55, padZ - 0.066 * S]
        ], 0.009 * S, 16, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('laser_remote_cable', cableGeo, matRubber)));
        cableGeo.dispose();
    }

    // 10. Tertiary Details: Side Heat-Sink Ribs, Domed Chassis Bolts & 512px Decals
    const ribGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.125 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`laser_side_rib_${i + 1}`, ribGeo, matDarkMetal);
        rib.position.set(L.bodyW * 0.5 + 0.003 * S, L.bodyY - 0.022 * S + i * 0.022 * S, -0.055 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const [idx, bx, by, bz] of [
        [1, L.bodyW * 0.40, L.bodyTopY + 0.001 * S, L.frontZ - 0.026 * S],
        [2, -L.bodyW * 0.40, L.bodyTopY + 0.001 * S, L.frontZ - 0.026 * S],
        [3, L.bodyW * 0.40, L.bodyTopY + 0.001 * S, L.rearZ + 0.026 * S],
        [4, -L.bodyW * 0.40, L.bodyTopY + 0.001 * S, L.rearZ + 0.026 * S],
        [5, L.podX - L.podW * 0.48, L.podY + 0.026 * S, 0.045 * S],
        [6, L.podX - L.podW * 0.48, L.podY - 0.026 * S, 0.045 * S]
    ]) {
        const bolt = makeMesh(`laser_chassis_bolt_${idx}`, boltGeo, matMetal);
        bolt.position.set(bx, by, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const topCautionMat = makeCanvasDecal('mat_laser_caution_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        ctx2d.moveTo(86, 44);
        ctx2d.lineTo(148, 152);
        ctx2d.lineTo(24, 152);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('!', 86, 138, 60);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CLASS 3B LASER', 176, 86, w - 200);
        ctx2d.fillStyle = laserHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('VIS / IR AIMING', 176, 140, w - 200);
        ctx2d.fillStyle = '#9AA5B4';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('OP3D-PEQ15  MIL-STD', 176, 204, w - 200);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.15,
        dayEmissive: laserHex, dayEmissiveIntensity: 0.08,
        nightEmissive: laserHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('laser_top_caution_plate', mainBody, topCautionMat, [0.115 * S, 0.060 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [-0.025 * S, -0.095 * S], parent: animGroup
    });

    const sideStencilMat = makeCanvasDecal('mat_laser_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA5B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LSQ-15', w * 0.5, 58, w - 36);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('CR123A 3V', w * 0.5, 98, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('laser_pod_spec_plate', batPod, sideStencilMat, [0.108 * S, 0.052 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 11. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [L.mainEmitterX, L.mainEmitterY, L.frontZ + L.emitterLen + 0.008 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, { name: 'col_laser_sight_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}