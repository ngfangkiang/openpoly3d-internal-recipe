// Asset: marine_outboard_motor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Marine Outboard Motor — 16C_precision_machinery (rotary_mechanism, Z-axis propeller, folding tiller, transom clamp)
export const meta = {
    id: 'marine_outboard_motor',
    name: 'Marine Outboard Motor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'marine_propulsion'],
    sceneTags: ['outboard', 'motor', 'marine', 'boat', 'propeller', 'engine', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marine_navy', options: ['marine_navy', 'rescue_orange', 'classic_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 5, step: 1 },
        hasPropGuard: { type: 'boolean', group: 'structure', default: true },
        hasTillerArm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marine Navy 40HP', values: { colorway: 'marine_navy', accentColor: '', bladeCount: 3, hasPropGuard: true, hasTillerArm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Remote-Helm', values: { colorway: 'classic_ivory', accentColor: '', bladeCount: 3, hasPropGuard: false, hasTillerArm: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 5-Blade Commercial', values: { colorway: 'rescue_orange', accentColor: '', bladeCount: 5, hasPropGuard: true, hasTillerArm: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Patrol Outboard', values: { colorway: 'marine_navy', accentColor: '#00E5FF', bladeCount: 4, hasPropGuard: true, hasTillerArm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Prop Sport Racer', values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', bladeCount: 4, hasPropGuard: false, hasTillerArm: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['marine_fuel_tank_portable', 'dock_winch_capstan', 'harbor_bilge_pump', 'inflatable_dinghy_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marine_navy', 'rescue_orange', 'classic_ivory'], 'marine_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 5, 3);
    const hasPropGuard = options.hasPropGuard !== undefined ? Boolean(options.hasPropGuard) : true;
    const hasTillerArm = options.hasTillerArm !== undefined ? Boolean(options.hasTillerArm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasPropGuard, hasTillerArm, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        marine_navy: { cowl: '#263850', housing: '#3B4552', accent: '#E0483E', prop: '#C8D2DC', rubber: '#22262C', glow: '#00E5FF', badge: '40 HP' },
        rescue_orange: { cowl: '#D9532F', housing: '#3A414A', accent: '#F2C94C', prop: '#D4A24C', rubber: '#1F2329', glow: '#FF9E2C', badge: '60 HP' },
        classic_ivory: { cowl: '#EAE5D8', housing: '#4A5564', accent: '#2F6FD6', prop: '#B8C4D0', rubber: '#262A30', glow: '#3FB950', badge: '25 HP' }
    };
    const pal = PALETTES[colorway] || PALETTES.marine_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gearcaseY: 0.24 * S,
        rGearcase: 0.072 * S,
        rProp: 0.138 * S,
        rPropHub: 0.056 * S,
        rGuard: 0.156 * S,
        propZ: -0.215 * S,
        cavPlateY: 0.405 * S,
        cavPlateW: 0.25 * S,
        cavPlateD: 0.42 * S,
        legBotY: 0.25 * S,
        legTopY: 0.94 * S,
        panY: 0.955 * S,
        panW: 0.40 * S,
        panH: 0.12 * S,
        panD: 0.54 * S,
        cowlW: 0.43 * S,
        cowlH: 0.37 * S,
        cowlD: 0.58 * S,
        cowlY: 1.185 * S,
        clampY: 0.77 * S,
        clampZ: 0.21 * S,
        tillerX: 0.15 * S,
        tillerY: 0.955 * S,
        tillerZ: 0.24 * S,
        tillerLen: 0.46 * S,
        shiftX: -0.205 * S,
        shiftY: 0.955 * S,
        shiftZ: 0.08 * S,
        rGauge: 0.054 * S,
        bladeCount,
        hasPropGuard,
        hasTillerArm
    });

    const matCowl = makeMat('mat_ob_cowling', 'primary_surface', {
        color: pal.cowl,
        roughness: 0.28,
        metalness: 0.14,
        clearcoat: 0.62,
        clearcoatRoughness: 0.18,
        hdrMetalness: 0.24,
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_ob_housing', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_ob_accent', 'secondary_trim', {
        color: pal.accent,
        roughness: 0.34,
        metalness: 0.16,
        clearcoat: 0.35
    });
    const matProp = makeMat('mat_ob_prop', 'metal_hardware', {
        color: pal.prop,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_ob_chrome', 'metal_hardware', {
        color: '#D2DCE6',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_ob_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_ob_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marine_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ob_cowling) matByName.mat_ob_cowling.color.set(p.cowl);
        if (matByName.mat_ob_housing) matByName.mat_ob_housing.color.set(p.housing);
        if (matByName.mat_ob_accent) matByName.mat_ob_accent.color.set(p.accent);
        if (matByName.mat_ob_prop) matByName.mat_ob_prop.color.set(p.prop);
        if (matByName.mat_ob_beacon) {
            matByName.mat_ob_beacon.color.set(g);
            setDayEmissive(matByName.mat_ob_beacon, g, 0.28);
            setNightEmissive(matByName.mat_ob_beacon, g, 1.55);
        }
    });

    // 1. Lower Gearcase Torpedo + Ventral Skeg + Skeg Shoe (grounded cleanly at y = 0)
    const torpedoGeo = makeLatheProfile([
        [0, -0.20 * S],
        [L.rPropHub * 0.96, -0.20 * S],
        [L.rGearcase * 0.92, -0.10 * S],
        [L.rGearcase, 0.04 * S],
        [L.rGearcase * 0.86, 0.16 * S],
        [L.rGearcase * 0.45, 0.24 * S],
        [0, 0.275 * S]
    ], 16);
    torpedoGeo.rotateX(Math.PI * 0.5);
    const gearcase = markNamedPart(makeMesh('ob_lower_gearcase', torpedoGeo, matHousing));
    gearcase.position.set(0, L.gearcaseY, 0);
    animGroup.add(gearcase);
    torpedoGeo.dispose();

    const skegPts = [
        [-0.14 * S, 0.018 * S],
        [0.06 * S, 0.018 * S],
        [0.16 * S, 0.215 * S],
        [-0.12 * S, 0.225 * S]
    ];
    const skegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skegPts, 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const skeg = markNamedPart(makeMesh('ob_ventral_skeg', skegGeo, matHousing));
    animGroup.add(skeg);
    skegGeo.dispose();

    const skegShoe = markNamedPart(makeMesh('ob_skeg_guard_shoe', makeRoundedBox(0.062 * S, 0.026 * S, 0.235 * S, 0.009 * S, 2, 2.4), matRubber));
    skegShoe.position.set(0, 0.013 * S, -0.035 * S);
    animGroup.add(skegShoe);

    const intakeGrille = makeMesh('ob_water_intake_grille', makeRecessedPanel(0.092 * S, 0.042 * S, 0.08 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' }), matRubber);
    intakeGrille.position.set(0.038 * S, L.gearcaseY + 0.075 * S, 0.055 * S);
    animGroup.add(intakeGrille);
    const intakeGrilleR = makeMesh('ob_water_intake_grille_r', makeRecessedPanel(0.092 * S, 0.042 * S, 0.08 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' }), matRubber);
    intakeGrilleR.position.set(-0.038 * S, L.gearcaseY + 0.075 * S, 0.055 * S);
    animGroup.add(intakeGrilleR);

    // 2. Midsection Driveshaft Leg + Anti-Ventilation Cavitation Plate + Exhaust Snout
    const legH = L.legTopY - L.legBotY;
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, legH, 0.255 * S, 0.036 * S, 2, 2.45, 1.18));
    const midLeg = markNamedPart(makeMesh('ob_midsection_leg', legGeo, matHousing));
    midLeg.position.set(0, L.legBotY + legH * 0.5, 0.015 * S);
    animGroup.add(midLeg);

    const cavPlate = markNamedPart(makeMesh('ob_cavitation_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.cavPlateW, 0.026 * S, L.cavPlateD, 0.009 * S, 2, 2.5)), matHousing));
    cavPlate.position.set(0, L.cavPlateY, -0.055 * S);
    animGroup.add(cavPlate);

    const trimTabGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.012 * S, 0.052 * S], [0, 0.052 * S]], 10);
    trimTabGeo.rotateX(Math.PI);
    const trimTab = makeMesh('ob_anode_trim_tab', trimTabGeo, matChrome);
    trimTab.position.set(0, L.cavPlateY - 0.006 * S, -0.205 * S);
    animGroup.add(trimTab);
    trimTabGeo.dispose();

    const exhaustSnout = makeMesh('ob_exhaust_relief_port', makeRoundedBox(0.095 * S, 0.058 * S, 0.065 * S, 0.012 * S, 2, 2.5), matRubber);
    exhaustSnout.position.set(0, 0.78 * S, -0.115 * S);
    animGroup.add(exhaustSnout);

    const legCollar = makeMesh('ob_swivel_collar', makeRoundedBox(0.205 * S, 0.075 * S, 0.295 * S, 0.022 * S, 2, 2.4), matAccent);
    legCollar.position.set(0, 0.875 * S, 0.025 * S);
    animGroup.add(legCollar);

    // 3. Rotary Propeller Assembly (Centered at local [0, 0, 0] on rotor_pivot, aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.gearcaseY, L.propZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const propHubGeo = makeLatheProfile([
        [0, -0.068 * S],
        [L.rPropHub * 0.45, -0.064 * S],
        [L.rPropHub * 0.82, -0.042 * S],
        [L.rPropHub, -0.005 * S],
        [L.rPropHub * 0.96, 0.042 * S],
        [0, 0.042 * S]
    ], 16);
    propHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ob_prop_hub', propHubGeo, matProp)));
    propHubGeo.dispose();

    const propNutGeo = makeLatheProfile([
        [0, -0.088 * S],
        [0.022 * S, -0.082 * S],
        [0.026 * S, -0.062 * S],
        [0, -0.062 * S]
    ], 6);
    propNutGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('ob_prop_spinner_nut', propNutGeo, matChrome));
    propNutGeo.dispose();

    const bladePts = [
        [0.000 * S, 0.032 * S],
        [0.026 * S, 0.056 * S],
        [0.044 * S, 0.105 * S],
        [0.034 * S, 0.136 * S],
        [0.006 * S, 0.142 * S],
        [-0.026 * S, 0.122 * S],
        [-0.032 * S, 0.072 * S],
        [-0.014 * S, 0.034 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.011 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `ob_blade_mount_${i + 1}`;
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`ob_prop_blade_${i + 1}`, bladeGeo, matProp);
        blade.rotation.y = 0.44;
        blade.position.set(0, 0, -0.006 * S);
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Optional Propeller Safety Guard Ring (Structure Knob)
    if (L.hasPropGuard) {
        const guardRingGeo = makeLatheProfile([
            [L.rGuard - 0.012 * S, -0.055 * S],
            [L.rGuard + 0.006 * S, -0.052 * S],
            [L.rGuard + 0.010 * S, 0.000 * S],
            [L.rGuard + 0.006 * S, 0.052 * S],
            [L.rGuard - 0.012 * S, 0.055 * S],
            [L.rGuard - 0.014 * S, 0.000 * S],
            [L.rGuard - 0.012 * S, -0.055 * S]
        ], 24);
        guardRingGeo.rotateX(Math.PI * 0.5);
        const guardRing = markNamedPart(makeMesh('ob_prop_guard_ring', guardRingGeo, matAccent));
        guardRing.position.set(0, L.gearcaseY, L.propZ - 0.004 * S);
        animGroup.add(guardRing);
        guardRingGeo.dispose();

        const guardTopMount = makeMesh('ob_prop_guard_top_lug', makeRoundedBox(0.068 * S, 0.036 * S, 0.088 * S, 0.008 * S, 1, 2.5), matHousing);
        guardTopMount.position.set(0, L.cavPlateY - 0.012 * S, L.propZ);
        animGroup.add(guardTopMount);

        makeStrutBetween('ob_prop_guard_strut_l', [0.03 * S, L.gearcaseY, -0.07 * S], [L.rGuard * 0.94, L.gearcaseY, L.propZ + 0.02 * S], 0.014 * S, matHousing, { embed: 0.016 * S, parent: animGroup });
        makeStrutBetween('ob_prop_guard_strut_r', [-0.03 * S, L.gearcaseY, -0.07 * S], [-L.rGuard * 0.94, L.gearcaseY, L.propZ + 0.02 * S], 0.014 * S, matHousing, { embed: 0.016 * S, parent: animGroup });
        makeStrutBetween('ob_prop_guard_strut_bot', [0, 0.085 * S, -0.06 * S], [0, L.gearcaseY - L.rGuard + 0.006 * S, L.propZ + 0.01 * S], 0.015 * S, matHousing, { embed: 0.016 * S, parent: animGroup });
    }

    // 4. Transom Mounting Clamp Bracket, Screw Handles & Hydraulic Trim Piston (+Z front)
    const swivelTube = markNamedPart(makeMesh('ob_swivel_bracket', makeRoundedBox(0.145 * S, 0.34 * S, 0.135 * S, 0.024 * S, 2, 2.4), matHousing));
    swivelTube.position.set(0, L.clampY - 0.08 * S, 0.145 * S);
    animGroup.add(swivelTube);

    const clampHead = markNamedPart(makeMesh('ob_transom_clamp_head', bakeConvexEdgeHighlight(makeRoundedBox(0.245 * S, 0.115 * S, 0.145 * S, 0.020 * S, 2, 2.45)), matHousing));
    clampHead.position.set(0, L.clampY + 0.055 * S, L.clampZ + 0.035 * S);
    animGroup.add(clampHead);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jaw = makeMesh(`ob_clamp_jaw_${tag}`, makeRoundedBox(0.048 * S, 0.24 * S, 0.072 * S, 0.012 * S, 2, 2.4), matHousing);
        jaw.position.set(sgn * 0.092 * S, L.clampY - 0.045 * S, L.clampZ + 0.075 * S);
        animGroup.add(jaw);

        const screwShaft = makeMesh(`ob_clamp_screw_${tag}`, makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.11 * S], [0, 0.11 * S]], 10), matChrome);
        screwShaft.rotation.x = Math.PI * 0.5;
        screwShaft.position.set(sgn * 0.092 * S, L.clampY - 0.085 * S, L.clampZ + 0.065 * S);
        animGroup.add(screwShaft);

        const tHandle = makeMesh(`ob_clamp_thandle_${tag}`, makeRoundedBox(0.088 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5), matRubber);
        tHandle.position.set(sgn * 0.092 * S, L.clampY - 0.085 * S, L.clampZ + 0.175 * S);
        animGroup.add(tHandle);
    }

    const tiltPin = makeMesh('ob_tilt_lock_pin', makeLatheProfile([[0, -0.11 * S], [0.013 * S, -0.11 * S], [0.013 * S, 0.11 * S], [0, 0.11 * S]], 10), matChrome);
    tiltPin.rotation.z = Math.PI * 0.5;
    tiltPin.position.set(0, L.clampY - 0.145 * S, L.clampZ + 0.055 * S);
    animGroup.add(tiltPin);

    makeStrutBetween('ob_trim_cylinder_barrel', [0, L.clampY - 0.12 * S, L.clampZ + 0.03 * S], [0, L.clampY - 0.25 * S, 0.07 * S], [0.026 * S, 0.024 * S], matHousing, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('ob_trim_cylinder_rod', [0, L.clampY - 0.22 * S, 0.095 * S], [0, 0.48 * S, 0.05 * S], 0.014 * S, matChrome, { embed: 0.018 * S, parent: animGroup });

    // 5. Lower Cowling Pan + Sculpted Aero Powerhead Cowling + Intake Scoop + Latches
    const lowerPan = markNamedPart(makeMesh('ob_lower_cowling_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.panW, L.panH, L.panD, 0.036 * S, 2, 2.4, 1.08)), matHousing));
    lowerPan.position.set(0, L.panY, -0.015 * S);
    animGroup.add(lowerPan);

    const cowlSeal = makeMesh('ob_cowl_rubber_gasket', makeRoundedBox(L.cowlW + 0.012 * S, 0.028 * S, L.cowlD + 0.012 * S, 0.010 * S, 2, 2.4), matRubber);
    cowlSeal.position.set(0, L.panY + L.panH * 0.5 + 0.004 * S, -0.015 * S);
    animGroup.add(cowlSeal);

    const cowling = markNamedPart(makeMesh('ob_powerhead_cowling', bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW, L.cowlH, L.cowlD, 0.075 * S, 3, 2.35, 0.84)), matCowl));
    cowling.position.set(0, L.cowlY, -0.022 * S);
    animGroup.add(cowling);

    const crownCap = markNamedPart(makeMesh('ob_cowling_crown_cap', makeRoundedBox(L.cowlW * 0.72, 0.052 * S, L.cowlD * 0.72, 0.022 * S, 2, 2.4, 0.88), matAccent));
    crownCap.position.set(0, L.cowlY + L.cowlH * 0.5 + 0.008 * S, -0.032 * S);
    animGroup.add(crownCap);

    const airScoop = markNamedPart(makeMesh('ob_top_air_scoop', makeRecessedPanel(0.21 * S, 0.078 * S, 0.24 * S, 0.024 * S, 0.032 * S, 0.012 * S, { upAxis: '-z' }), matHousing));
    airScoop.position.set(0, L.cowlY + L.cowlH * 0.5 + 0.026 * S, -0.145 * S);
    animGroup.add(airScoop);

    const carryHandleGeo = makeTaperedTube([
        [-0.085 * S, 0, 0.01 * S],
        [-0.075 * S, 0.048 * S, 0.00 * S],
        [0.075 * S, 0.048 * S, 0.00 * S],
        [0.085 * S, 0, 0.01 * S]
    ], 0.015 * S, 12, 8);
    const carryHandle = makeMesh('ob_rear_carry_handle', carryHandleGeo, matRubber);
    carryHandle.position.set(0, L.cowlY + L.cowlH * 0.45, -0.255 * S);
    carryHandle.rotation.x = -0.52;
    animGroup.add(carryHandle);
    carryHandleGeo.dispose();

    const cowlLatch = makeMesh('ob_rear_cowl_latch', makeRoundedBox(0.074 * S, 0.056 * S, 0.036 * S, 0.010 * S, 1, 2.5), matChrome);
    cowlLatch.position.set(0, L.panY + 0.042 * S, -0.295 * S);
    animGroup.add(cowlLatch);

    // Side Louvers (Back-3/4 & Side Silhouette Depth)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`ob_side_louver_${tag}`, makeRecessedPanel(0.036 * S, 0.085 * S, 0.16 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matRubber);
        louver.position.set(sgn * (L.cowlW * 0.46), L.cowlY + 0.065 * S, -0.135 * S);
        animGroup.add(louver);
    }

    // Front Telemetry Gauge Bezel + Circular Canvas Decal + Status Beacon LED
    const gaugeHousingGeo = makeLatheProfile([
        [0, -0.025 * S],
        [L.rGauge + 0.012 * S, -0.025 * S],
        [L.rGauge + 0.012 * S, 0.024 * S],
        [L.rGauge + 0.004 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('ob_tach_gauge_bezel', gaugeHousingGeo, matChrome));
    gaugeHousing.position.set(0, L.cowlY + 0.035 * S, L.cowlD * 0.465);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_ob_tach_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#E0483E';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.95, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.52); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.52);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const dialDiam = (L.rGauge * 2) * 0.90;
    mountSurfaceDecal('ob_tach_gauge_face', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Side Cowling Horsepower Graphic Decals (+X and -X)
    const matSideBadge = makeCanvasDecal('mat_ob_side_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.beginPath();
        ctx2d.moveTo(24, h * 0.18);
        ctx2d.lineTo(w - 18, h * 0.18);
        ctx2d.lineTo(w - 42, h * 0.82);
        ctx2d.lineTo(8, h * 0.82);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.badge, w * 0.5, h * 0.52, w * 0.76);
    }, { width: 512, height: 192, transparent: true, alphaTest: 0.25, roughness: 0.32 });
    mountSurfaceDecal('ob_cowl_badge_l', cowling, matSideBadge, [0.34 * S, 0.125 * S], {
        face: '+x',
        offsetUV: [0.02 * S, -0.025 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });
    mountSurfaceDecal('ob_cowl_badge_r', cowling, matSideBadge, [0.34 * S, 0.125 * S], {
        face: '-x',
        offsetUV: [-0.02 * S, -0.025 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const ledBase = makeMesh('ob_status_led_bezel', makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5), matHousing);
    ledBase.position.set(-0.095 * S, L.cowlY + L.cowlH * 0.5 + 0.028 * S, 0.08 * S);
    const ledLamp = markNamedPart(makeMesh('ob_status_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false));
    ledLamp.position.set(-0.095 * S, L.cowlY + L.cowlH * 0.5 + 0.044 * S, 0.08 * S);
    animGroup.add(ledBase, ledLamp);

    // 6. Hero Asymmetric Hardware: Recoil Starter (+X front), Shift Lever (-X), Fuel Coupler (-X)
    const recoilCup = makeMesh('ob_recoil_cup', makeRoundedBox(0.072 * S, 0.054 * S, 0.042 * S, 0.010 * S, 1, 2.5), matHousing);
    recoilCup.position.set(0.115 * S, L.cowlY - 0.055 * S, L.cowlD * 0.455);
    const recoilGrip = makeMesh('ob_recoil_pull_handle', makeRoundedBox(0.092 * S, 0.026 * S, 0.028 * S, 0.009 * S, 1, 2.4), matRubber);
    recoilGrip.position.set(0.115 * S, L.cowlY - 0.055 * S, L.cowlD * 0.495);
    animGroup.add(recoilCup, recoilGrip);

    const shiftPivot = markNamedPart(mountPivotAtLocal('shift_lever_pivot', animGroup, [L.shiftX, L.shiftY, L.shiftZ], {
        role: 'gear_shift',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-30, 30] }
    }));
    const shiftHub = makeMesh('ob_shift_hub', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 10), matChrome);
    shiftHub.rotation.z = Math.PI * 0.5;
    shiftPivot.add(shiftHub);
    const shiftArm = makeMesh('ob_shift_arm', makeRoundedBox(0.020 * S, 0.026 * S, 0.135 * S, 0.007 * S, 1, 2.5), matHousing);
    shiftArm.position.set(-0.024 * S, 0, 0.055 * S);
    const shiftKnob = makeMesh('ob_shift_knob', makeRoundedBox(0.042 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.3), matAccent);
    shiftKnob.position.set(-0.030 * S, 0, 0.125 * S);
    shiftPivot.add(shiftArm, shiftKnob);

    const fuelPortGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.015 * S, 0.016 * S], [0.015 * S, 0.048 * S], [0, 0.048 * S]], 10);
    fuelPortGeo.rotateZ(Math.PI * 0.5);
    const fuelCoupler = markNamedPart(makeMesh('ob_fuel_quick_coupler', fuelPortGeo, matChrome));
    fuelCoupler.position.set(-L.panW * 0.48, L.panY - 0.015 * S, -0.095 * S);
    animGroup.add(fuelCoupler);
    fuelPortGeo.dispose();

    // 7. Optional Articulated Steering Tiller Arm (Structure Knob) vs Remote-Helm Steering Bracket
    if (L.hasTillerArm) {
        const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', animGroup, [L.tillerX, L.tillerY, L.tillerZ], {
            role: 'tiller_fold',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-75, 12] }
        }));
        const tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_rest_offset', { rot: [-0.14, 0.10, 0] });

        const tillerKnuckle = makeMesh('ob_tiller_knuckle', makeRoundedBox(0.072 * S, 0.072 * S, 0.088 * S, 0.016 * S, 2, 2.4), matHousing);
        tillerKnuckle.position.set(0, 0, 0.02 * S);
        tillerOffset.add(tillerKnuckle);

        const armBeam = makeMesh('ob_tiller_arm_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.048 * S, L.tillerLen * 0.62, 0.014 * S, 2, 2.45)), matHousing);
        armBeam.position.set(0, 0, L.tillerLen * 0.34);
        tillerOffset.add(armBeam);

        const throttleCollar = makeMesh('ob_throttle_collar', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 12), matAccent);
        throttleCollar.rotation.x = Math.PI * 0.5;
        throttleCollar.position.set(0, 0, L.tillerLen * 0.62);
        tillerOffset.add(throttleCollar);

        const gripGeo = makeLatheProfile([
            [0, 0],
            [0.028 * S, 0],
            [0.031 * S, 0.04 * S],
            [0.030 * S, 0.14 * S],
            [0.024 * S, 0.175 * S],
            [0, 0.18 * S]
        ], 14);
        gripGeo.rotateX(Math.PI * 0.5);
        const grip = markNamedPart(makeMesh('ob_tiller_twist_grip', gripGeo, matRubber));
        grip.position.set(0, 0, L.tillerLen * 0.66);
        tillerOffset.add(grip);
        gripGeo.dispose();

        const killSwitch = makeMesh('ob_kill_switch_cap', makeRoundedBox(0.026 * S, 0.028 * S, 0.026 * S, 0.008 * S, 1, 2.5), matAccent);
        killSwitch.position.set(0, 0.034 * S, L.tillerLen * 0.54);
        tillerOffset.add(killSwitch);
    } else {
        const steerBracket = markNamedPart(makeMesh('ob_remote_steer_bracket', makeRoundedBox(0.28 * S, 0.046 * S, 0.068 * S, 0.012 * S, 2, 2.5), matChrome));
        steerBracket.position.set(0, L.panY - 0.02 * S, L.clampZ + 0.08 * S);
        animGroup.add(steerBracket);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.panW * 0.56, L.panY - 0.015 * S, -0.095 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.clampY, L.clampZ + 0.14 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([cowling, lowerPan, crownCap], { name: 'col_ob_powerhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([midLeg, gearcase, skeg, clampHead], { name: 'col_ob_lower_unit', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_ob_propeller', type: 'sphere', parentNode: rotorPivot, layer: 'mechanism' });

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