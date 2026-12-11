// Asset: aircraft_landing_wheel | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'aircraft_landing_wheel',
    name: 'Aircraft Landing Wheel',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['aircraft', 'landing_gear', 'wheel', 'aviation', 'airport', 'hydraulic', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'commercial_white', options: ['commercial_white', 'tactical_olive', 'safety_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        twinWheel: { type: 'boolean', group: 'structure', default: true },
        hasTaxiLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Twin Nose Gear Assembly', values: { colorway: 'commercial_white', accentColor: '', spokeCount: 8, twinWheel: true, hasTaxiLight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Strut', values: { colorway: 'tactical_olive', accentColor: '', spokeCount: 6, twinWheel: false, hasTaxiLight: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Twin Widebody Gear', values: { colorway: 'safety_yellow', accentColor: '', spokeCount: 10, twinWheel: true, hasTaxiLight: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Runway Taxi Active', values: { colorway: 'commercial_white', accentColor: '#FFF3C4', spokeCount: 8, twinWheel: true, hasTaxiLight: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Single Heavy Fighter Gear', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', spokeCount: 10, twinWheel: false, hasTaxiLight: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_tow_tractor', 'jet_turbine_engine_stand', 'runway_guidance_beacon', 'hangar_hydraulic_jack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['commercial_white', 'tactical_olive', 'safety_yellow'], 'commercial_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 6, 10, 8);
    const twinWheel = options.twinWheel !== undefined ? Boolean(options.twinWheel) : true;
    const hasTaxiLight = options.hasTaxiLight !== undefined ? Boolean(options.hasTaxiLight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, twinWheel, hasTaxiLight, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        commercial_white: { strut: '#DCE4EC', trim: '#3A414A', rim: '#C4CFD9', caliper: '#C93B4B', glow: '#FFF3C4' },
        tactical_olive: { strut: '#4F5D4E', trim: '#2E333B', rim: '#8A949E', caliper: '#D4A24C', glow: '#FF9E2C' },
        safety_yellow: { strut: '#E0A82E', trim: '#2E333B', rim: '#B8C4D0', caliper: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.commercial_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTireVal = 0.44 * S;
    const tireWVal = (twinWheel ? 0.23 : 0.29) * S;
    const L = strictLayout({
        S,
        rTire: rTireVal,
        rRim: rTireVal * 0.54,
        rHub: rTireVal * 0.24,
        rRotor: rTireVal * 0.45,
        tireW: tireWVal,
        wheelOffsetX: twinWheel ? (0.14 * S + tireWVal * 0.5) : 0,
        axleY: rTireVal,
        rPiston: 0.068 * S,
        rStrut: 0.105 * S,
        pistonTopY: rTireVal + 0.56 * S,
        strutBotY: rTireVal + 0.52 * S,
        strutTopY: rTireVal + 1.28 * S,
        trunnionY: rTireVal + 1.32 * S,
        trunnionW: 0.56 * S,
        rGauge: 0.068 * S
    });

    const matTire = makeMat('mat_wheel_tire', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wheel_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_brake_rotor', 'metal_hardware', {
        color: '#525964', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matStrut = makeMat('mat_strut_paint', 'primary_surface', {
        color: pal.strut, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_cast_iron', 'metal_hardware', {
        color: pal.trim, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_oleo_chrome', 'metal_hardware', {
        color: '#E6EEF5', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCaliper = makeMat('mat_brake_caliper', 'cloth_accent', {
        color: pal.caliper, roughness: 0.36, metalness: 0.35, hdrMetalness: 0.62
    });
    const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHose = makeMat('mat_hydraulic_hose', 'secondary_trim', {
        color: '#1E2229', roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.commercial_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_strut_paint) matByName.mat_strut_paint.color.set(p.strut);
        if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.trim);
        if (matByName.mat_wheel_rim) matByName.mat_wheel_rim.color.set(p.rim);
        if (matByName.mat_brake_caliper) matByName.mat_brake_caliper.color.set(p.caliper);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.75);
        }
    });

    // ---- 1. Rotary Wheel Assembly (rotor_pivot centered at axleY, spins around X) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hw = L.tireW * 0.5;
    const tirePairs = [
        [0, -hw * 0.72],
        [L.rRim * 0.96, -hw * 0.72],
        [L.rRim * 1.02, -hw * 0.88],
        [L.rTire * 0.82, -hw * 1.02],
        [L.rTire * 0.95, -hw * 0.86],
        [L.rTire * 0.995, -hw * 0.56],
        [L.rTire * 0.968, -hw * 0.44],
        [L.rTire * 1.0, -hw * 0.32],
        [L.rTire * 0.968, -hw * 0.14],
        [L.rTire * 1.0, 0],
        [L.rTire * 0.968, hw * 0.14],
        [L.rTire * 1.0, hw * 0.32],
        [L.rTire * 0.968, hw * 0.44],
        [L.rTire * 0.995, hw * 0.56],
        [L.rTire * 0.95, hw * 0.86],
        [L.rTire * 0.82, hw * 1.02],
        [L.rRim * 1.02, hw * 0.88],
        [L.rRim * 0.96, hw * 0.72],
        [0, hw * 0.72]
    ];
    const tireGeo = makeLatheProfile(tirePairs, 28, null, 28);
    tireGeo.rotateZ(-Math.PI * 0.5);

    const rimPairs = [
        [0, -hw * 0.78],
        [L.rRim * 0.98, -hw * 0.78],
        [L.rRim * 1.03, -hw * 0.84],
        [L.rRim * 1.03, -hw * 0.64],
        [L.rRim * 0.84, -hw * 0.58],
        [L.rRim * 0.80, -hw * 0.24],
        [L.rRim * 0.80, hw * 0.24],
        [L.rRim * 0.84, hw * 0.58],
        [L.rRim * 1.03, hw * 0.64],
        [L.rRim * 1.03, hw * 0.84],
        [L.rRim * 0.98, hw * 0.78],
        [0, hw * 0.78]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimPairs, 24, null, 26));
    rimGeo.rotateZ(-Math.PI * 0.5);

    const hubCapPairs = [
        [0, -hw * 0.96],
        [L.rHub * 0.72, -hw * 0.96],
        [L.rHub * 1.0, -hw * 0.84],
        [L.rHub * 1.0, hw * 0.84],
        [L.rHub * 0.72, hw * 0.96],
        [0, hw * 0.96]
    ];
    const hubCapGeo = makeLatheProfile(hubCapPairs, 16, null, 28);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const rotorDiscPairs = [
        [0, -0.022 * S],
        [L.rRotor, -0.022 * S],
        [L.rRotor, 0.022 * S],
        [0, 0.022 * S]
    ];
    const rotorDiscGeo = makeLatheProfile(rotorDiscPairs, 20, null, 25);
    rotorDiscGeo.rotateZ(-Math.PI * 0.5);

    const lugGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.072 * S, 0.006 * S, 1, 2.5);
    const wheelSides = twinWheel ? [-1, 1] : [0];

    for (const sideSgn of wheelSides) {
        const tag = sideSgn === 0 ? 'c' : (sideSgn > 0 ? 'l' : 'r');
        const wx = sideSgn * L.wheelOffsetX;

        const tire = markNamedPart(makeMesh(`landing_tire_${tag}`, tireGeo, matTire));
        tire.position.set(wx, 0, 0);
        rotorPivot.add(tire);

        const rim = markNamedPart(makeMesh(`landing_rim_${tag}`, rimGeo, matRim));
        rim.position.set(wx, 0, 0);
        rotorPivot.add(rim);

        const hubCap = makeMesh(`landing_hubcap_${tag}`, hubCapGeo, matIron);
        hubCap.position.set(wx, 0, 0);
        rotorPivot.add(hubCap);

        const inboardSgn = sideSgn === 0 ? -1 : -sideSgn;
        const disc = makeMesh(`brake_rotor_${tag}`, rotorDiscGeo, matRotor);
        disc.position.set(wx + inboardSgn * (hw * 0.82), 0, 0);
        rotorPivot.add(disc);

        const outFaceSgn = sideSgn === 0 ? 1 : sideSgn;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const rib = makeMesh(`rim_rib_${tag}_${i + 1}`, lugGeo, matRim);
            const rMid = L.rRim * 0.62;
            rib.position.set(wx + outFaceSgn * (hw * 0.64), Math.sin(ang) * rMid, Math.cos(ang) * rMid);
            rib.rotation.x = -ang;
            rotorPivot.add(rib);
        }
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubCapGeo.dispose();
    rotorDiscGeo.dispose();
    lugGeo.dispose();

    // ---- 2. Static Axle, Forks, Calipers & Oleo-Pneumatic Shock Strut ----
    const axleSpan = twinWheel ? (L.wheelOffsetX * 2 + L.tireW * 0.65) : (L.tireW + 0.22 * S);
    const axleGeo = makeLatheProfile([
        [0, -axleSpan * 0.5],
        [0.056 * S, -axleSpan * 0.5],
        [0.056 * S, axleSpan * 0.5],
        [0, axleSpan * 0.5]
    ], 14);
    axleGeo.rotateZ(-Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('gear_axle_shaft', axleGeo, matIron));
    axleShaft.position.set(0, L.axleY, 0);
    animGroup.add(axleShaft);
    axleGeo.dispose();

    const caliperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.13 * S, 0.15 * S, 0.014 * S, 2, 2.4));
    for (const sideSgn of wheelSides) {
        const tag = sideSgn === 0 ? 'c' : (sideSgn > 0 ? 'l' : 'r');
        const wx = sideSgn * L.wheelOffsetX;
        const inboardSgn = sideSgn === 0 ? -1 : -sideSgn;
        const cal = markNamedPart(makeMesh(`brake_caliper_${tag}`, caliperGeo, matCaliper));
        cal.position.set(wx + inboardSgn * (hw * 0.82), L.axleY + 0.04 * S, -L.rRotor * 0.72);
        animGroup.add(cal);
    }
    caliperGeo.dispose();

    if (twinWheel) {
        const axleYoke = markNamedPart(makeMesh('gear_axle_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.18 * S, 0.19 * S, 0.025 * S, 2, 2.4)), matStrut));
        axleYoke.position.set(0, L.axleY + 0.03 * S, 0);
        animGroup.add(axleYoke);
    } else {
        const forkCrown = markNamedPart(makeMesh('gear_fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.tireW + 0.20 * S, 0.11 * S, 0.16 * S, 0.022 * S, 2, 2.4)), matStrut));
        forkCrown.position.set(0, L.axleY + L.rTire + 0.09 * S, 0);
        animGroup.add(forkCrown);
        const legX = L.tireW * 0.5 + 0.065 * S;
        const forkL = makeStrutBetween('gear_fork_leg_l', [legX, L.axleY, 0], [legX * 0.85, L.axleY + L.rTire + 0.09 * S, 0], [0.048 * S, 0.042 * S], matStrut, { embed: 0.02 * S, parent: animGroup });
        const forkR = makeStrutBetween('gear_fork_leg_r', [-legX, L.axleY, 0], [-legX * 0.85, L.axleY + L.rTire + 0.09 * S, 0], [0.048 * S, 0.042 * S], matStrut, { embed: 0.02 * S, parent: animGroup });
        markNamedPart(forkL);
        markNamedPart(forkR);
    }

    const pistonBotY = twinWheel ? (L.axleY + 0.06 * S) : (L.axleY + L.rTire + 0.08 * S);
    const pistonGeo = makeLatheProfile([
        [0, pistonBotY],
        [L.rPiston, pistonBotY],
        [L.rPiston, L.pistonTopY + 0.08 * S],
        [0, L.pistonTopY + 0.08 * S]
    ], 18);
    const oleoPiston = markNamedPart(makeMesh('oleo_chrome_piston', pistonGeo, matChrome));
    animGroup.add(oleoPiston);
    pistonGeo.dispose();

    const sealCollarGeo = makeLatheProfile([
        [0, L.strutBotY - 0.035 * S],
        [L.rStrut * 1.18, L.strutBotY - 0.035 * S],
        [L.rStrut * 1.24, L.strutBotY - 0.015 * S],
        [L.rStrut * 1.24, L.strutBotY + 0.045 * S],
        [L.rStrut * 1.12, L.strutBotY + 0.065 * S],
        [0, L.strutBotY + 0.065 * S]
    ], 18);
    animGroup.add(makeMesh('oleo_seal_collar', sealCollarGeo, matIron));
    sealCollarGeo.dispose();

    const strutCylGeo = makeLatheProfile([
        [0, L.strutBotY],
        [L.rStrut, L.strutBotY],
        [L.rStrut, L.strutBotY + 0.28 * S],
        [L.rStrut * 1.12, L.strutBotY + 0.30 * S],
        [L.rStrut * 1.12, L.strutBotY + 0.38 * S],
        [L.rStrut * 1.04, L.strutBotY + 0.40 * S],
        [L.rStrut * 1.04, L.strutTopY],
        [0, L.strutTopY]
    ], 20);
    const mainStrut = markNamedPart(makeMesh('oleo_main_cylinder', strutCylGeo, matStrut));
    animGroup.add(mainStrut);
    strutCylGeo.dispose();

    // ---- 3. Upper Wing-Bay Trunnion Beam, Flanges & Diagonal Drag Brace ----
    const trunnionBeam = markNamedPart(makeMesh('gear_trunnion_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.trunnionW, 0.13 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matStrut));
    trunnionBeam.position.set(0, L.trunnionY, 0);
    animGroup.add(trunnionBeam);

    const flangeGeo = makeRoundedBox(0.055 * S, 0.19 * S, 0.24 * S, 0.014 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fl = makeMesh(`trunnion_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        fl.position.set(sx * (L.trunnionW * 0.48), L.trunnionY, 0);
        animGroup.add(fl);
        for (const sz of [-1, 1]) {
            const b = makeMesh(`trunnion_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            b.position.set(sx * (L.trunnionW * 0.48), L.trunnionY + 0.095 * S, sz * 0.075 * S);
            animGroup.add(b);
        }
    }
    flangeGeo.dispose();
    boltGeo.dispose();

    const dragBrace = markNamedPart(makeStrutBetween(
        'gear_drag_brace',
        [0, L.strutBotY + 0.14 * S, -L.rStrut * 0.8],
        [-0.20 * S, L.trunnionY - 0.02 * S, -0.34 * S],
        [0.032 * S, 0.028 * S],
        matIron,
        { embed: 0.02 * S, parent: animGroup }
    ));
    const dragClevis = makeMesh('drag_brace_clevis', makeRoundedBox(0.095 * S, 0.095 * S, 0.11 * S, 0.016 * S, 1, 2.4), matStrut);
    dragClevis.position.set(-0.20 * S, L.trunnionY - 0.02 * S, -0.35 * S);
    animGroup.add(dragClevis);

    // ---- 4. Scissor Torque Links (Aft -Z of Oleo Strut) ----
    const tqBotY = twinWheel ? (L.axleY + 0.24 * S) : (L.axleY + L.rTire + 0.18 * S);
    const tqTopY = L.strutBotY + 0.12 * S;
    const tqMidY = (tqBotY + tqTopY) * 0.5;
    const tqApexZ = -L.rStrut - 0.20 * S;

    const lowerLug = makeMesh('torque_lug_lower', makeRoundedBox(0.08 * S, 0.065 * S, 0.12 * S, 0.012 * S, 1, 2.4), matIron);
    lowerLug.position.set(0, tqBotY, -L.rPiston * 1.15);
    const upperLug = makeMesh('torque_lug_upper', makeRoundedBox(0.09 * S, 0.065 * S, 0.12 * S, 0.012 * S, 1, 2.4), matIron);
    upperLug.position.set(0, tqTopY, -L.rStrut * 1.05);
    animGroup.add(lowerLug, upperLug);

    markNamedPart(makeStrutBetween('torque_link_lower', [0, tqBotY, -L.rPiston * 1.3], [0, tqMidY, tqApexZ], [0.024 * S, 0.022 * S], matStrut, { embed: 0.015 * S, parent: animGroup }));
    markNamedPart(makeStrutBetween('torque_link_upper', [0, tqTopY, -L.rStrut * 1.15], [0, tqMidY, tqApexZ], [0.024 * S, 0.022 * S], matStrut, { embed: 0.015 * S, parent: animGroup }));

    const apexPinGeo = makeLatheProfile([[0, -0.055 * S], [0.028 * S, -0.055 * S], [0.028 * S, 0.055 * S], [0, 0.055 * S]], 12);
    apexPinGeo.rotateZ(-Math.PI * 0.5);
    const apexPin = makeMesh('torque_apex_pin', apexPinGeo, matBrass);
    apexPin.position.set(0, tqMidY, tqApexZ);
    animGroup.add(apexPin);
    apexPinGeo.dispose();

    // ---- 5. Asymmetric Hydraulic Manifold, Pressure Gauge, Braided Hose & Spec Stencil ----
    const manifoldY = L.strutBotY + 0.44 * S;
    const manifold = markNamedPart(makeMesh('hydraulic_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.15 * S, 0.016 * S, 2, 2.4)), matIron));
    manifold.position.set(L.rStrut + 0.045 * S, manifoldY, 0.02 * S);
    animGroup.add(manifold);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.08, 0],
        [L.rGauge * 1.08, 0.036 * S],
        [L.rGauge * 0.96, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.rStrut + 0.055 * S, manifoldY + 0.01 * S, 0.088 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_psi_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.65, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('220 PSI', w * 0.5, h * 0.78, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('pressure_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hosePts = [
        [L.rStrut + 0.05 * S, manifoldY - 0.07 * S, -0.02 * S],
        [L.rStrut + 0.09 * S, L.strutBotY - 0.06 * S, -0.09 * S],
        [L.rPiston + 0.07 * S, tqMidY, -0.14 * S],
        [twinWheel ? 0.06 * S : -0.06 * S, L.axleY + 0.08 * S, -L.rRotor * 0.66]
    ];
    const hoseGeo = makeTaperedTube(hosePts, [0.015 * S, 0.015 * S, 0.015 * S, 0.014 * S], 18, 8);
    animGroup.add(makeMesh('hydraulic_brake_hose', hoseGeo, matHose));
    hoseGeo.dispose();

    const stencilPlate = makeMesh('strut_stencil_plate', makeRoundedBox(0.11 * S, 0.20 * S, 0.018 * S, 0.004 * S, 1, 2.5), matIron);
    stencilPlate.position.set(0, L.strutBotY + 0.54 * S, L.rStrut + 0.004 * S);
    animGroup.add(stencilPlate);

    const matStencil = makeCanvasDecal('mat_strut_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A82E';
        ctx2d.fillRect(10, 10, w - 20, 46);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NO STEP', w * 0.5, 43, w - 30);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('OLEO N2', w * 0.5, 118, w - 30);
        ctx2d.fillText('220 PSI', w * 0.5, 168, w - 30);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(24, 200, w - 48, 22);
    }, { width: 256, height: 256, transparent: false });
    mountSurfaceDecal('strut_spec_decal', stencilPlate, matStencil, [0.096 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const towLug = makeMesh('gear_towing_lug', makeRoundedBox(0.055 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.4), matCaliper);
    towLug.position.set(-L.rStrut * 0.85, L.strutBotY + 0.06 * S, 0.06 * S);
    animGroup.add(towLug);

    // ---- 6. Optional Front Dual-LED Taxi / Landing Light Pod ----
    if (hasTaxiLight) {
        const podY = L.strutBotY + 0.22 * S;
        const bracket = makeMesh('taxi_light_bracket', makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.4), matIron);
        bracket.position.set(0, podY, L.rStrut + 0.05 * S);
        animGroup.add(bracket);

        const housingGeo = makeLatheProfile([
            [0, -0.055 * S],
            [0.058 * S, -0.055 * S],
            [0.066 * S, 0.045 * S],
            [0, 0.045 * S]
        ], 14);
        housingGeo.rotateX(Math.PI * 0.5);

        const coreGeo = new THREE.SphereGeometry(0.044 * S, 12, 8);
        const lensGeo = new THREE.SphereGeometry(0.052 * S, 12, 8);

        for (const sx of [-1, 1]) {
            const lx = sx * 0.072 * S;
            const lz = L.rStrut + 0.115 * S;
            const pod = markNamedPart(makeMesh(`taxi_lamp_housing_${sx > 0 ? 'l' : 'r'}`, housingGeo, matIron));
            pod.position.set(lx, podY, lz);
            animGroup.add(pod);

            const emitter = makeMesh(`taxi_lamp_core_${sx > 0 ? 'l' : 'r'}`, coreGeo, matGlow, false);
            emitter.scale.set(1, 1, 0.35);
            emitter.position.set(lx, podY, lz + 0.036 * S);
            animGroup.add(emitter);

            const lens = makeMesh(`taxi_lamp_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            lens.scale.set(1, 1, 0.38);
            lens.position.set(lx, podY, lz + 0.046 * S);
            animGroup.add(lens);
        }
        housingGeo.dispose();
        coreGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 7. Hydraulic Pipe Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.rStrut + 0.12 * S, manifoldY + 0.04 * S, -0.02 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rStrut + 0.12 * S, manifoldY - 0.04 * S, -0.02 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(rotorPivot, { name: 'col_wheel_assembly', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    addAutoCollider([mainStrut, trunnionBeam, dragClevis], { name: 'col_strut_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}