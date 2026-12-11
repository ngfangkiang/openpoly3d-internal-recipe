// Asset: rts_attack_chopper | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (single-root fuselage_pivot + dual rotors + chin turret + hinged canopy)
// Proportions: Stylized hero RTS gunship (~5.4m length, 4.6m main rotor span, taildragger heavy landing gear)

export const meta = {
    id: 'rts_attack_chopper',
    name: 'RTS Attack Chopper',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotary_aircraft', 'chin_turret', 'openable_canopy'],
    sceneTags: ['military', 'helicopter', 'chopper', 'gunship', 'rts', 'aircraft'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_gunship', options: ['olive_gunship', 'desert_viper', 'night_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.2 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Gunship', values: { colorway: 'olive_gunship', accentColor: '', rotorSpan: 4.6, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon', values: { colorway: 'desert_viper', accentColor: '', rotorSpan: 4.0, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Assault Open', values: { colorway: 'olive_gunship', accentColor: '#FF9E2C', rotorSpan: 5.4, hasMissilePods: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Ops', values: { colorway: 'night_stealth', accentColor: '#00E5FF', rotorSpan: 4.8, hasMissilePods: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmed Scout Open', values: { colorway: 'desert_viper', accentColor: '#FF9E2C', rotorSpan: 4.6, hasMissilePods: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_radar_command_bunker', 'rts_tracked_mbt_tank', 'rts_helipad_landing_zone', 'rts_aa_missile_battery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_gunship', 'desert_viper', 'night_stealth'], 'olive_gunship');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 4.0, 5.4, 4.6);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, hasMissilePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_gunship: { body: '#495642', trim: '#2A302A', accent: '#D4A24C', bladeTip: '#E5B43C', light: '#00E5FF', decalText: '#E8E2C8' },
        desert_viper: { body: '#B99B72', trim: '#3D352B', accent: '#C86D3B', bladeTip: '#E08A2E', light: '#FF9E2C', decalText: '#2A241C' },
        night_stealth: { body: '#2C333D', trim: '#181C22', accent: '#5A6778', bladeTip: '#00E5FF', light: '#00E5FF', decalText: '#B8C4D0' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_gunship;
    const lightHex = resolveHex(accentColor, pal.light);
    const rL = roleProfile.roughnessLadder;

    const L = strictLayout({
        S,
        rotorSpan: rotorSpan * S,
        rRotor: rotorSpan * 0.5 * S,
        wingSpan: 2.52 * S,
        bellyY: 0.62 * S,
        beltlineY: 1.24 * S,
        cockpitFrontZ: 1.32 * S,
        cockpitRearZ: -0.04 * S,
        cockpitW: 0.84 * S,
        fuselageHalfW: 0.62 * S,
        rotorHubY: 2.12 * S,
        rotorHubZ: -0.34 * S,
        rRotorHub: 0.20 * S,
        tailEndZ: -2.86 * S,
        tailBoomY: 1.34 * S,
        rTailRotor: 0.56 * S,
        rWheel: 0.28 * S,
        tireW: 0.18 * S,
        rTailWheel: 0.15 * S,
        tailTireW: 0.10 * S,
        mainGearX: 0.92 * S,
        mainGearZ: 0.66 * S,
        tailGearZ: -2.56 * S,
        turretY: 0.56 * S,
        turretZ: 1.44 * S,
        barrelLen: 0.92 * S,
        rRocketPod: 0.17 * S,
        rMissile: 0.052 * S,
        hasMissilePods
    });

    const matBody = makeMat('mat_chopper_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.46, rL.armorOrPaint + 0.18), metalness: 0.16,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim, roughness: Math.max(0.68, rL.innerFrame), metalness: 0.12,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matDarkMetal = makeMat('mat_chopper_gunmetal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_chopper_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.28
    });
    const matBlade = makeMat('mat_chopper_blade', 'secondary_trim', {
        color: '#22262C', roughness: 0.52, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matBladeTip = makeMat('mat_chopper_blade_tip', 'cloth_accent', {
        color: pal.bladeTip, roughness: 0.38, metalness: 0.08
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#7EC4DF', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matTire = makeMat('mat_chopper_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_chopper_rim', 'metal_hardware', {
        color: '#6C7580', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotorDisc = makeMat('mat_chopper_brake', 'metal_hardware', {
        color: '#525A64', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_chopper_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.34, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matLight = makeMat('mat_chopper_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_chopper_nav_red', 'emissive_core', {
        color: '#FF3040', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3040', emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: '#FF3040', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3040', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_chopper_nav_green', 'emissive_core', {
        color: '#20E868', roughness: 0.14, metalness: 0.05,
        emissive: '#20E868', emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: '#20E868', dayEmissiveIntensity: 0.22,
        nightEmissive: '#20E868', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matExhaustGlow = makeMat('mat_chopper_exhaust', 'emissive_core', {
        color: '#FF7A24', roughness: 0.28, metalness: 0.25,
        emissive: '#FF6A1A', emissiveIntensity: nightMode ? 1.2 : 0.18,
        dayEmissive: '#FF6A1A', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF6A1A', nightEmissiveIntensity: 1.2, nightUseAccent: false
    });

    const matStencilDecal = makeCanvasDecal('mat_chopper_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalText;
        ctx.strokeStyle = pal.decalText;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(42, h * 0.5);
        ctx.lineTo(106, h * 0.26);
        ctx.lineTo(106, h * 0.42);
        ctx.lineTo(148, h * 0.42);
        ctx.lineTo(148, h * 0.58);
        ctx.lineTo(106, h * 0.58);
        ctx.lineTo(106, h * 0.74);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AH-64X', 174, h * 0.48, w - 210);
        ctx.fillStyle = pal.bladeTip;
        ctx.fillRect(174, h * 0.68, 250, 12);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_gunship;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_body) matByName.mat_chopper_body.color.set(p.body);
        if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
        if (matByName.mat_chopper_accent) matByName.mat_chopper_accent.color.set(p.accent);
        if (matByName.mat_chopper_blade_tip) matByName.mat_chopper_blade_tip.color.set(p.bladeTip);
        if (matByName.mat_chopper_caliper) matByName.mat_chopper_caliper.color.set(p.accent);
        if (matByName.mat_chopper_light) {
            matByName.mat_chopper_light.color.set(lx);
            setDayEmissive(matByName.mat_chopper_light, lx, 0.25);
            setNightEmissive(matByName.mat_chopper_light, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    const sNoseTip = makeFuselageCockpitSection(0.16 * S, 0.96 * S, 0.96 * S, 0.72 * S, 0.10 * S, { closed: true, crownY: 1.00 * S, chineY: 0.84 * S, bellyWidthRatio: 0.65 });
    const sNoseMid = makeFuselageCockpitSection(0.46 * S, 1.16 * S, 1.16 * S, 0.64 * S, 0.34 * S, { closed: true, crownY: 1.22 * S, chineY: 0.92 * S, bellyWidthRatio: 0.74 });
    const sFwdBulk = makeFuselageCockpitSection(0.56 * S, L.beltlineY, L.beltlineY, L.bellyY, L.cockpitW * 0.48, { closed: true, crownY: L.beltlineY + 0.04 * S, chineY: 0.94 * S, bellyWidthRatio: 0.78 });
    const sCockpitFwd = makeFuselageCockpitSection(0.59 * S, L.beltlineY, L.beltlineY - 0.44 * S, L.bellyY, L.cockpitW * 0.48, { chineY: 0.94 * S, sillWidth: 0.085 * S, bellyWidthRatio: 0.78 });
    const sCockpitRear = makeFuselageCockpitSection(L.fuselageHalfW, L.beltlineY, L.beltlineY - 0.44 * S, L.bellyY, L.cockpitW * 0.48, { chineY: 0.96 * S, sillWidth: 0.095 * S, bellyWidthRatio: 0.80 });
    const sRearBulk = makeFuselageCockpitSection(L.fuselageHalfW, L.beltlineY + 0.08 * S, L.beltlineY + 0.08 * S, L.bellyY, L.cockpitW * 0.46, { closed: true, crownY: 1.62 * S, chineY: 0.98 * S, bellyWidthRatio: 0.78 });
    const sEngineMid = makeFuselageCockpitSection(0.58 * S, 1.54 * S, 1.54 * S, 0.70 * S, 0.38 * S, { closed: true, crownY: 1.68 * S, chineY: 1.04 * S, bellyWidthRatio: 0.70 });
    const sAftTaper = makeFuselageCockpitSection(0.32 * S, 1.46 * S, 1.46 * S, 0.98 * S, 0.22 * S, { closed: true, crownY: 1.52 * S, chineY: 1.18 * S, bellyWidthRatio: 0.62 });

    const fuselagePath = [
        [0, 0, -1.28 * S],
        [0, 0, -0.68 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 1.72 * S],
        [0, 0, 2.16 * S]
    ];
    const fuselageStations = [
        { t: 0.0, profile: sAftTaper, scale: 1 },
        { t: 0.175, profile: sEngineMid, scale: 1 },
        { t: 0.337, profile: sRearBulk, scale: 1 },
        { t: 0.360, profile: sCockpitRear, scale: 1 },
        { t: 0.756, profile: sCockpitFwd, scale: 1 },
        { t: 0.779, profile: sFwdBulk, scale: 1 },
        { t: 0.872, profile: sNoseMid, scale: 1 },
        { t: 1.0, profile: sNoseTip, scale: 1 }
    ];
    const fuselageGeo = bakeConvexEdgeHighlight(makeLoftSurface(fuselagePath, fuselageStations, {
        tubularSeg: 26, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    }));
    const fuselageMesh = markNamedPart(makeMesh('chopper_fuselage', fuselageGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.54 * S, -1.22 * S], [0, 1.62 * S, -0.58 * S], [0, 1.60 * S, -0.14 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.24 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.36 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.32 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    fuselagePivot.add(makeMesh('dorsal_transmission_spine', spineGeo, matTrim));
    spineGeo.dispose();

    const cockpit = buildAircraftCockpit('chopper_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: 0.44 * S, hudColor: lightHex
    }, { trim: matTrim, interior: matDarkMetal, accent: matAccent, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('chopper_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, maxOpenDeg: 52, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.18 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.017 * S, 0.010 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const sensorHousingGeo = makeLatheProfile([
        [0, -0.14 * S], [0.16 * S, -0.14 * S], [0.18 * S, -0.04 * S],
        [0.18 * S, 0.08 * S], [0.15 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const sensorHousing = markNamedPart(makeMesh('nose_flir_turret', sensorHousingGeo, matTrim));
    sensorHousing.position.set(0, 0.88 * S, 2.20 * S);
    fuselagePivot.add(sensorHousing);
    sensorHousingGeo.dispose();

    const flirLensGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S], [0.056 * S, 0.065 * S], [0, 0.065 * S]], 10);
    flirLensGeo.rotateX(Math.PI * 0.5);
    const flirMainLens = makeMesh('nose_flir_lens_main', flirLensGeo, matLight, false);
    flirMainLens.position.set(0.065 * S, 0.90 * S, 2.33 * S);
    const flirAuxLens = makeMesh('nose_flir_lens_aux', flirLensGeo, matGlass, false);
    flirAuxLens.scale.set(0.72, 0.72, 0.85);
    flirAuxLens.position.set(-0.072 * S, 0.86 * S, 2.32 * S);
    fuselagePivot.add(flirMainLens, flirAuxLens);
    flirLensGeo.dispose();

    const wireCutterTop = makeMesh('wire_cutter_dorsal', makeRoundedBox(0.024 * S, 0.19 * S, 0.15 * S, 0.005 * S, 1, 2.6), matDarkMetal);
    wireCutterTop.position.set(0, 1.32 * S, 1.58 * S);
    wireCutterTop.rotation.x = -0.35;
    const wireCutterBot = makeMesh('wire_cutter_ventral', makeRoundedBox(0.024 * S, 0.16 * S, 0.13 * S, 0.005 * S, 1, 2.6), matDarkMetal);
    wireCutterBot.position.set(0, 0.60 * S, 1.88 * S);
    wireCutterBot.rotation.x = 0.35;
    fuselagePivot.add(wireCutterTop, wireCutterBot);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-110, 110] }
    }));
    const turretCollarGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.09 * S], [0.13 * S, 0.12 * S], [0, 0.12 * S]], 12);
    const turretCollar = makeMesh('chin_turret_ring', turretCollarGeo, matTrim);
    turretCollar.position.set(0, 0.02 * S, 0);
    turretPivot.add(turretCollar);
    turretCollarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`chin_trunnion_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.18 * S, 0.18 * S, 0.012 * S, 2, 2.6), matDarkMetal);
        cheek.position.set(sgn * 0.115 * S, -0.05 * S, 0);
        turretPivot.add(cheek);
    }

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.10 * S, 0.02 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 45] }
    }));
    const receiver = makeMesh('chaingun_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.36 * S, 0.02 * S, 2, 2.5)), matDarkMetal);
    receiver.position.set(0, 0, 0.08 * S);
    barrelPitch.add(receiver);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.24 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.12 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.24 * S], [0.030 * S, 0.26 * S],
        [0.028 * S, L.barrelLen - 0.10 * S], [0.042 * S, L.barrelLen - 0.08 * S],
        [0.042 * S, L.barrelLen], [0, L.barrelLen]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('chaingun_barrel', barrelGeo, matChrome));
    barrelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`cheek_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 1.56 * S, 0.038 * S, 2, 2.4)), matBody);
        sponson.position.set(sgn * 0.62 * S, 0.88 * S, 0.38 * S);
        fuselagePivot.add(sponson);

        const louver = makeMesh(`sponson_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.16 * S, 0.52 * S, 0.02 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        louver.position.set(sgn * 0.725 * S, 0.90 * S, 0.18 * S);
        fuselagePivot.add(louver);

        const nacGroup = makeGroup(`engine_nacelle_${tag}`);
        nacGroup.position.set(sgn * 0.74 * S, 1.44 * S, -0.44 * S);
        fuselagePivot.add(nacGroup);

        const nacPodGeo = makeLatheProfile([
            [0, -0.68 * S], [0.18 * S, -0.64 * S], [0.24 * S, -0.34 * S],
            [0.25 * S, 0.36 * S], [0.21 * S, 0.56 * S], [0, 0.58 * S]
        ], 12);
        nacPodGeo.rotateX(Math.PI * 0.5);
        nacGroup.add(makeMesh(`engine_cowling_${tag}`, bakeConvexEdgeHighlight(nacPodGeo), matBody));
        nacPodGeo.dispose();

        const intakeBezel = makeMesh(`engine_intake_${tag}`, makeRecessedPanel(0.30 * S, 0.24 * S, 0.12 * S, 0.028 * S, 0.06 * S, 0.01 * S), matTrim);
        intakeBezel.position.set(0, 0.01 * S, 0.54 * S);
        nacGroup.add(intakeBezel);

        const exhaustHood = makeMesh(`ir_suppressor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.20 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matDarkMetal);
        exhaustHood.position.set(sgn * 0.06 * S, 0.02 * S, -0.62 * S);
        exhaustHood.rotation.y = sgn * 0.18;
        nacGroup.add(exhaustHood);

        const exhaustCore = makeMesh(`exhaust_vent_${tag}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.05 * S, 0.01 * S, 1, 2.6), matExhaustGlow, false);
        exhaustCore.position.set(sgn * 0.09 * S, 0.02 * S, -0.78 * S);
        exhaustCore.rotation.y = sgn * 0.18;
        nacGroup.add(exhaustCore);

        const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [[sgn * 0.50 * S, 1.06 * S, -0.18 * S], [sgn * (L.wingSpan * 0.5), 0.94 * S, -0.32 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.86 * S },
                { t: 1, profile: 'airfoil', thickness: 0.09 * S, chord: 0.54 * S }
            ],
            { tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        ));
        fuselagePivot.add(markNamedPart(makeMesh(`stub_wing_${tag}`, wingGeo, matBody)));
        wingGeo.dispose();

        const tipPod = makeMesh(`wingtip_ecm_${tag}`, makeRoundedBox(0.12 * S, 0.13 * S, 0.58 * S, 0.026 * S, 2, 2.4), matTrim);
        tipPod.position.set(sgn * (L.wingSpan * 0.5 + 0.03 * S), 0.94 * S, -0.32 * S);
        fuselagePivot.add(tipPod);

        const navBulb = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.09 * S, 0.016 * S, 1, 2.6), sgn > 0 ? matNavRed : matNavGreen, false);
        navBulb.position.set(sgn * (L.wingSpan * 0.5 + 0.095 * S), 0.94 * S, -0.06 * S);
        fuselagePivot.add(navBulb);

        if (hasMissilePods) {
            const innerX = sgn * 0.86 * S;
            const innerPylon = makeMesh(`inner_pylon_${tag}`, makeRoundedBox(0.08 * S, 0.20 * S, 0.44 * S, 0.014 * S, 2, 2.5), matTrim);
            innerPylon.position.set(innerX, 0.88 * S, -0.22 * S);
            fuselagePivot.add(innerPylon);

            const podGeo = makeLatheProfile([
                [0, -0.44 * S], [L.rRocketPod * 0.85, -0.44 * S], [L.rRocketPod, -0.36 * S],
                [L.rRocketPod, 0.36 * S], [L.rRocketPod * 0.92, 0.44 * S], [0, 0.44 * S]
            ], 12);
            podGeo.rotateX(Math.PI * 0.5);
            const podMesh = markNamedPart(makeMesh(`rocket_pod_${tag}`, podGeo, matDarkMetal));
            podMesh.position.set(innerX, 0.69 * S, -0.18 * S);
            fuselagePivot.add(podMesh);
            podGeo.dispose();

            const podFace = makeMesh(`rocket_pod_face_${tag}`, makeRecessedPanel(L.rRocketPod * 1.5, L.rRocketPod * 1.5, 0.05 * S, 0.022 * S, 0.026 * S, 0.008 * S), matAccent);
            podFace.position.set(innerX, 0.69 * S, 0.25 * S);
            fuselagePivot.add(podFace);

            const outerX = sgn * 1.16 * S;
            const outerPylon = makeMesh(`outer_pylon_${tag}`, makeRoundedBox(0.07 * S, 0.19 * S, 0.42 * S, 0.012 * S, 2, 2.5), matTrim);
            outerPylon.position.set(outerX, 0.85 * S, -0.26 * S);
            fuselagePivot.add(outerPylon);

            const railCross = makeMesh(`missile_rack_${tag}`, makeRoundedBox(0.24 * S, 0.055 * S, 0.36 * S, 0.01 * S, 1, 2.6), matDarkMetal);
            railCross.position.set(outerX, 0.74 * S, -0.26 * S);
            fuselagePivot.add(railCross);

            const missileGeo = makeLatheProfile([
                [0, -0.46 * S], [L.rMissile, -0.46 * S], [L.rMissile, 0.28 * S],
                [L.rMissile * 0.65, 0.42 * S], [0, 0.48 * S]
            ], 8);
            missileGeo.rotateX(Math.PI * 0.5);
            for (const [mIdx, mOffX] of [-0.085 * S, 0.085 * S].entries()) {
                const mMesh = makeMesh(`agm_missile_${tag}_${mIdx + 1}`, missileGeo, matTrim);
                mMesh.position.set(outerX + mOffX, 0.66 * S, -0.20 * S);
                fuselagePivot.add(mMesh);
                const finH = makeMesh(`agm_fin_h_${tag}_${mIdx + 1}`, makeRoundedBox(0.14 * S, 0.014 * S, 0.12 * S, 0.003 * S, 1, 2.6), matAccent);
                finH.position.set(outerX + mOffX, 0.66 * S, -0.56 * S);
                fuselagePivot.add(finH);
            }
            missileGeo.dispose();
        }
    }

    const mastGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.13 * S, 0.16 * S], [0.095 * S, 0.46 * S], [0, 0.46 * S]
    ], 12);
    const rotorMast = makeMesh('main_rotor_mast', mastGeo, matDarkMetal);
    rotorMast.position.set(0, 1.64 * S, L.rotorHubZ);
    fuselagePivot.add(rotorMast);
    mastGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.rotorHubY, L.rotorHubZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 240, spinAxis: 'y' }
    }));

    const hubCapGeo = makeLatheProfile([
        [0, -0.07 * S], [L.rRotorHub, -0.06 * S], [L.rRotorHub * 1.05, 0.02 * S],
        [L.rRotorHub * 0.85, 0.09 * S], [0, 0.11 * S]
    ], 12);
    rotorMainPivot.add(makeMesh('main_rotor_hub', hubCapGeo, matTrim));
    hubCapGeo.dispose();

    const mainBladeGeo = makeLoftSurface(
        [[0.22 * S, 0, 0], [L.rRotor - 0.24 * S, -0.04 * S, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.20 * S },
            { t: 1, profile: 'airfoil', thickness: 0.026 * S, chord: 0.17 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeTipGeo = makeLoftSurface(
        [[L.rRotor - 0.25 * S, -0.04 * S, 0], [L.rRotor, -0.048 * S, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.026 * S, chord: 0.17 * S },
            { t: 1, profile: 'airfoil', thickness: 0.018 * S, chord: 0.14 * S }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    for (let i = 0; i < 4; i++) {
        const bGroup = makeGroup(`main_blade_arm_${i + 1}`);
        bGroup.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const grip = makeMesh(`blade_grip_${i + 1}`, makeRoundedBox(0.18 * S, 0.065 * S, 0.11 * S, 0.012 * S, 1, 2.6), matDarkMetal);
        grip.position.set(0.17 * S, 0, 0);
        bGroup.add(grip, makeMesh(`main_blade_${i + 1}`, mainBladeGeo, matBlade), makeMesh(`main_blade_tip_${i + 1}`, bladeTipGeo, matBladeTip));
        rotorMainPivot.add(bGroup);
    }
    mainBladeGeo.dispose();
    bladeTipGeo.dispose();

    const radarPostGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.22 * S], [0, 0.22 * S]], 10);
    const radarPost = makeMesh('radar_mast_post', radarPostGeo, matDarkMetal);
    radarPost.position.set(0, L.rotorHubY + 0.08 * S, L.rotorHubZ);
    fuselagePivot.add(radarPost);
    radarPostGeo.dispose();

    const radarDomeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.01 * S], [0.30 * S, 0.06 * S],
        [0.31 * S, 0.13 * S], [0.24 * S, 0.19 * S], [0, 0.21 * S]
    ], 16);
    const radarDome = markNamedPart(makeMesh('longbow_radar_dome', radarDomeGeo, matBody));
    radarDome.position.set(0, L.rotorHubY + 0.26 * S, L.rotorHubZ);
    fuselagePivot.add(radarDome);
    radarDomeGeo.dispose();

    const radarBandGeo = new THREE.TorusGeometry(0.308 * S, 0.016 * S, 6, 18);
    radarBandGeo.rotateX(Math.PI * 0.5);
    const radarBand = makeMesh('radar_sensor_band', radarBandGeo, matAccent);
    radarBand.position.set(0, L.rotorHubY + 0.355 * S, L.rotorHubZ);
    fuselagePivot.add(radarBand);
    radarBandGeo.dispose();

    const tailBoomGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.24 * S, -1.06 * S], [0, 1.30 * S, -1.96 * S], [0, L.tailBoomY, L.tailEndZ]],
        [
            { t: 0, profile: 'rect', scaleX: 0.32 * S, scaleY: 0.26 * S },
            { t: 0.52, profile: 'rect', scaleX: 0.22 * S, scaleY: 0.17 * S },
            { t: 1, profile: 'rect', scaleX: 0.16 * S, scaleY: 0.12 * S }
        ],
        { tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ));
    const tailBoomMesh = markNamedPart(makeMesh('tail_boom', tailBoomGeo, matBody));
    fuselagePivot.add(tailBoomMesh);
    tailBoomGeo.dispose();

    mountSurfaceDecal('stencil_boom_l', tailBoomMesh, matStencilDecal, [0.76 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.0045, offsetUV: [0.12 * S, 0], conformToSurface: 'auto' });
    mountSurfaceDecal('stencil_boom_r', tailBoomMesh, matStencilDecal, [0.76 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.0045, offsetUV: [-0.12 * S, 0], conformToSurface: 'auto' });

    const tailFinGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.28 * S, -2.56 * S], [0, 2.24 * S, -2.96 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.64 * S },
            { t: 1, profile: 'airfoil', thickness: 0.075 * S, chord: 0.38 * S }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ));
    fuselagePivot.add(markNamedPart(makeMesh('vertical_tail_fin', tailFinGeo, matBody)));
    tailFinGeo.dispose();

    const hStabGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[-0.64 * S, 1.32 * S, -2.74 * S], [0, 1.32 * S, -2.68 * S], [0.64 * S, 1.32 * S, -2.74 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.30 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.075 * S, chord: 0.38 * S },
            { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: 0.30 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    ));
    fuselagePivot.add(makeMesh('horizontal_stabilator', hStabGeo, matTrim));
    hStabGeo.dispose();

    const tailBeacon = makeMesh('tail_beacon_light', makeRoundedBox(0.05 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.6), matNavRed, false);
    tailBeacon.position.set(0, 2.27 * S, -2.96 * S);
    fuselagePivot.add(tailBeacon);

    const tailGearboxGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.14 * S], [0.065 * S, 0.18 * S], [0, 0.18 * S]], 10);
    tailGearboxGeo.rotateZ(-Math.PI * 0.5);
    const tailGearbox = makeMesh('tail_rotor_gearbox', tailGearboxGeo, matDarkMetal);
    tailGearbox.position.set(0.03 * S, 1.94 * S, -2.84 * S);
    fuselagePivot.add(tailGearbox);
    tailGearboxGeo.dispose();

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [0.22 * S, 1.94 * S, -2.84 * S], {
        role: 'rotor_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 680, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([[0, -0.04 * S], [0.075 * S, -0.04 * S], [0.075 * S, 0.04 * S], [0, 0.05 * S]], 10);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    rotorTailPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matTrim));
    tailHubGeo.dispose();

    const tailBladeGeo = makeRoundedBox(0.022 * S, L.rTailRotor * 2, 0.082 * S, 0.008 * S, 1, 2.5);
    for (const [tbIdx, ang] of [0.35, -0.35].entries()) {
        const tb = makeMesh(`tail_rotor_blade_${tbIdx + 1}`, tailBladeGeo, matBlade);
        tb.position.set((tbIdx === 0 ? -0.014 : 0.014) * S, 0, 0);
        tb.rotation.x = ang;
        rotorTailPivot.add(tb);
    }
    tailBladeGeo.dispose();

    makeStrutBetween('asymmetric_comms_antenna', [-0.26 * S, 1.56 * S, -1.16 * S], [-0.30 * S, 2.02 * S, -1.42 * S], [0.018 * S, 0.008 * S], matDarkMetal, { parent: fuselagePivot, embed: 0.025 * S });
    const satPod = makeMesh('asymmetric_satcom_pod', makeRoundedBox(0.18 * S, 0.11 * S, 0.34 * S, 0.028 * S, 2, 2.4), matTrim);
    satPod.position.set(-0.24 * S, 1.56 * S, -1.04 * S);
    const boardingStep = makeMesh('asymmetric_boarding_step', makeRoundedBox(0.16 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.6), matDarkMetal);
    boardingStep.position.set(0.68 * S, 0.66 * S, 0.64 * S);
    fuselagePivot.add(satPod, boardingStep);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`main_gear_strut_${side}`, [sgn * 0.54 * S, 0.80 * S, L.mainGearZ], [sgn * (L.mainGearX - 0.12 * S), L.rWheel + 0.02 * S, L.mainGearZ], [0.052 * S, 0.038 * S], matDarkMetal, { parent: fuselagePivot, embed: 0.025 * S });
        makeStrutBetween(`main_gear_drag_${side}`, [sgn * 0.50 * S, 0.72 * S, L.mainGearZ - 0.34 * S], [sgn * (L.mainGearX - 0.12 * S), L.rWheel + 0.02 * S, L.mainGearZ], 0.028 * S, matChrome, { parent: fuselagePivot, embed: 0.02 * S });
        makeStrutBetween(`main_gear_axle_${side}`, [sgn * (L.mainGearX - 0.14 * S), L.rWheel, L.mainGearZ], [sgn * L.mainGearX, L.rWheel, L.mainGearZ], 0.036 * S, matChrome, { parent: fuselagePivot, embed: 0.02 * S });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.rWheel, L.mainGearZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper
        });
    }

    makeStrutBetween('tail_gear_strut', [0, 1.24 * S, L.tailGearZ + 0.08 * S], [0, L.rTailWheel + 0.14 * S, L.tailGearZ], [0.038 * S, 0.028 * S], matDarkMetal, { parent: fuselagePivot, embed: 0.03 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`tail_gear_fork_${sgn > 0 ? 'l' : 'r'}`, [0, L.rTailWheel + 0.16 * S, L.tailGearZ], [sgn * 0.075 * S, L.rTailWheel, L.tailGearZ], 0.018 * S, matChrome, { parent: fuselagePivot, embed: 0.015 * S });
    }
    const tailWheelPivot = markNamedPart(mountPivotAtLocal('wheel_tail_pivot', fuselagePivot, [0, L.rTailWheel, L.tailGearZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_tail', tailWheelPivot, { scale: S, wheelR: L.rTailWheel, tireW: L.tailTireW, side: 'l', spokeCount: 4 }, {
        tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper
    });

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.83 * S, 1.46 * S, -1.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.83 * S, 1.46 * S, -1.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({ name: 'col_tail_boom', type: 'box', parentNode: fuselagePivot, center: [0, 1.56 * S, -2.14 * S], halfExtents: [0.34 * S, 0.68 * S, 0.92 * S], layer: 'vehicle' });
    addCollider({ name: 'col_stub_wings', type: 'box', parentNode: fuselagePivot, center: [0, 0.88 * S, -0.24 * S], halfExtents: [L.wingSpan * 0.52, 0.28 * S, 0.48 * S], layer: 'vehicle' });
    addCollider({ name: 'col_rotor_disc', type: 'box', parentNode: fuselagePivot, center: [0, L.rotorHubY, L.rotorHubZ], halfExtents: [L.rRotor, 0.14 * S, L.rRotor], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}