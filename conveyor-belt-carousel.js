// Asset: conveyor_belt_carousel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Rotary industrial & baggage-claim conveyor belt carousel with articulated slats, drive pinion, console & optional intake chute.
export const meta = {
    id: 'conveyor_belt_carousel',
    name: 'Conveyor Belt Carousel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'conveyor_carousel', 'pipe_ports'],
    sceneTags: ['conveyor', 'carousel', 'baggage', 'sorting', 'factory', 'machinery', 'industrial', 'logistics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_hazard', options: ['factory_hazard', 'airport_slate', 'clean_logistics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slatCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 20, step: 2 },
        hasIntakeChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Factory Hazard Carousel', values: { colorway: 'factory_hazard', accentColor: '', slatCount: 16, hasIntakeChute: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 12-Slat Ring', values: { colorway: 'airport_slate', accentColor: '', slatCount: 12, hasIntakeChute: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 20-Slat Logistics', values: { colorway: 'clean_logistics', accentColor: '', slatCount: 20, hasIntakeChute: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'factory_hazard', accentColor: '#00E5FF', slatCount: 18, hasIntakeChute: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Island Turntable', values: { colorway: 'airport_slate', accentColor: '#FF9E2C', slatCount: 14, hasIntakeChute: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['automated_sorting_gantry', 'factory_roller_conveyor', 'industrial_pallet_stacker', 'baggage_scanner_tunnel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_hazard', 'airport_slate', 'clean_logistics'], 'factory_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slatCount = clampInt(options.slatCount, 12, 20, 16);
    const hasIntakeChute = options.hasIntakeChute !== undefined ? Boolean(options.hasIntakeChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, slatCount, hasIntakeChute, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_hazard: { housing: '#3B434E', steel: '#BCC8D4', brass: '#D4A24C', belt: '#282D35', base: '#21252C', caution: '#E8A828', glow: '#FF9E2C' },
        airport_slate: { housing: '#435060', steel: '#CBD5DF', brass: '#9AA8B8', belt: '#242930', base: '#1E232A', caution: '#2F6FD6', glow: '#00E5FF' },
        clean_logistics: { housing: '#345B52', steel: '#D8E2EA', brass: '#D4A24C', belt: '#2B3038', base: '#22272E', caution: '#E07A2F', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, slatCount, hasIntakeChute,
        rBase: 1.48 * S, baseH: 0.14 * S,
        rSkirt: 1.42 * S, skirtBotY: 0.12 * S, skirtTopY: 0.48 * S,
        rHub: 0.60 * S, hubTopY: 0.98 * S,
        beltY: 0.50 * S, rBeltInner: 0.66 * S, rBeltOuter: 1.35 * S, rBeltMid: 1.005 * S,
        slatTopY: 0.595 * S,
        rGear: 0.24 * S, rRoller: 0.048 * S, rGauge: 0.082 * S,
        motorX: -1.58 * S, motorY: 0.42 * S, motorZ: -0.78 * S,
        consoleX: 1.66 * S, consoleZ: 0.64 * S, consoleH: 1.06 * S,
        chuteZNear: -1.20 * S, chuteZFar: -2.02 * S, chuteNearY: 0.68 * S, chuteFarY: 1.18 * S
    });

    const matBase = makeMat('mat_conv_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matHousing = makeMat('mat_conv_housing', 'primary_surface', { color: pal.housing, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_conv_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_conv_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matBelt = makeMat('mat_conv_belt', 'secondary_trim', { color: pal.belt, roughness: 0.84, metalness: 0.03, microKind: 'rubber', aoAxis: 'radial_y' });
    const matRoller = makeMat('mat_conv_roller', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matCaution = makeMat('mat_conv_caution', 'cloth_accent', { color: pal.caution, roughness: 0.48, metalness: 0.12 });
    const matStopRed = makeMat('mat_conv_estop', 'cloth_accent', { color: '#C93B4B', roughness: 0.34, metalness: 0.08 });
    const matGlass = makeMat('mat_conv_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, depthWrite: false });
    const matGlow = makeMat('mat_conv_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_housing) matByName.mat_conv_housing.color.set(p.housing);
        if (matByName.mat_conv_steel) matByName.mat_conv_steel.color.set(p.steel);
        if (matByName.mat_conv_roller) matByName.mat_conv_roller.color.set(p.steel);
        if (matByName.mat_conv_brass) matByName.mat_conv_brass.color.set(p.brass);
        if (matByName.mat_conv_caution) matByName.mat_conv_caution.color.set(p.caution);
        if (matByName.mat_conv_beacon) {
            matByName.mat_conv_beacon.color.set(g);
            setDayEmissive(matByName.mat_conv_beacon, g, 0.30);
            setNightEmissive(matByName.mat_conv_beacon, g, 1.55);
        }
    });

    // ---- 1. Primary Carousel Base Plinth, Outer Skirt & Anchor Feet ----
    const carouselStatic = makeGroup('carousel_static_frame');
    animGroup.add(carouselStatic);

    const baseGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.72], [L.rBase - 0.03 * S, L.baseH], [0, L.baseH]
    ], 28);
    carouselStatic.add(markNamedPart(makeMesh('conv_base_plinth', baseGeo, matBase)));
    baseGeo.dispose();

    const skirtGeo = makeLatheProfile([
        [0, L.skirtBotY], [L.rSkirt, L.skirtBotY], [L.rSkirt, L.skirtTopY - 0.03 * S],
        [L.rSkirt - 0.025 * S, L.skirtTopY], [L.rBeltInner - 0.02 * S, L.skirtTopY],
        [L.rBeltInner - 0.02 * S, L.skirtBotY], [0, L.skirtBotY]
    ], 28);
    carouselStatic.add(markNamedPart(makeMesh('conv_outer_skirt', skirtGeo, matHousing)));
    skirtGeo.dispose();

    const bumperGeo = makeLatheProfile([
        [L.rSkirt - 0.01 * S, 0.25 * S], [L.rSkirt + 0.032 * S, 0.26 * S],
        [L.rSkirt + 0.036 * S, 0.30 * S], [L.rSkirt + 0.032 * S, 0.34 * S],
        [L.rSkirt - 0.01 * S, 0.35 * S], [L.rSkirt - 0.01 * S, 0.25 * S]
    ], 28);
    carouselStatic.add(makeMesh('conv_bumper_guard', bumperGeo, matCaution));
    bumperGeo.dispose();

    const lipGeo = makeLatheProfile([
        [L.rSkirt - 0.035 * S, L.skirtTopY - 0.015 * S], [L.rSkirt + 0.012 * S, L.skirtTopY - 0.015 * S],
        [L.rSkirt + 0.012 * S, L.skirtTopY + 0.028 * S], [L.rSkirt - 0.035 * S, L.skirtTopY + 0.028 * S],
        [L.rSkirt - 0.035 * S, L.skirtTopY - 0.015 * S]
    ], 28);
    carouselStatic.add(makeMesh('conv_outer_retainer_lip', lipGeo, matSteel));
    lipGeo.dispose();

    const footGeo = makeRoundedBox(0.16 * S, 0.065 * S, 0.20 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const foot = makeMesh(`conv_anchor_foot_${i + 1}`, footGeo, matSteel);
        foot.position.set(Math.sin(ang) * (L.rBase - 0.02 * S), 0.032 * S, Math.cos(ang) * (L.rBase - 0.02 * S));
        foot.rotation.y = ang;
        carouselStatic.add(foot);
    }
    footGeo.dispose();

    // ---- 2. Central Static Drive Island & Signage Pylon ----
    const hubGeo = makeLatheProfile([
        [0, L.skirtBotY], [L.rHub, L.skirtBotY], [L.rHub, 0.64 * S],
        [L.rHub - 0.04 * S, 0.68 * S], [L.rHub - 0.06 * S, 0.92 * S],
        [L.rHub - 0.12 * S, L.hubTopY], [0, L.hubTopY]
    ], 24);
    const hubMesh = markNamedPart(makeMesh('conv_central_hub', hubGeo, matHousing));
    carouselStatic.add(hubMesh);
    hubGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, L.hubTopY - 0.015 * S], [L.rHub - 0.10 * S, L.hubTopY - 0.015 * S],
        [L.rHub - 0.12 * S, L.hubTopY + 0.04 * S], [L.rHub - 0.24 * S, L.hubTopY + 0.065 * S],
        [0, L.hubTopY + 0.065 * S]
    ], 24);
    carouselStatic.add(makeMesh('conv_hub_cap', hubCapGeo, matSteel));
    hubCapGeo.dispose();

    const hubRibGeo = makeRoundedBox(0.055 * S, 0.34 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`conv_hub_rib_${i + 1}`, hubRibGeo, matSteel);
        rib.position.set(Math.sin(ang) * (L.rHub - 0.02 * S), 0.78 * S, Math.cos(ang) * (L.rHub - 0.02 * S));
        rib.rotation.y = ang;
        carouselStatic.add(rib);
    }
    hubRibGeo.dispose();

    const signPylon = markNamedPart(makeMesh('conv_sign_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.28 * S, 0.20 * S, 0.026 * S, 2, 2.5)), matHousing));
    signPylon.position.set(0, L.hubTopY + 0.19 * S, 0);
    carouselStatic.add(signPylon);

    const signGlowStrip = makeMesh('conv_hub_led_ring', makeLatheProfile([
        [L.rHub - 0.07 * S, 0.905 * S], [L.rHub - 0.042 * S, 0.905 * S],
        [L.rHub - 0.042 * S, 0.935 * S], [L.rHub - 0.07 * S, 0.935 * S],
        [L.rHub - 0.07 * S, 0.905 * S]
    ], 24), matGlow, false);
    carouselStatic.add(signGlowStrip);

    const matSignDecal = makeCanvasDecal('mat_conv_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.caution;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAROUSEL 01', w * 0.5, h * 0.44, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ACTIVE • BAY A', w * 0.5, h * 0.74, w * 0.86);
    }, { width: 512, height: 224, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('conv_sign_front', signPylon, matSignDecal, [0.54 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: carouselStatic });
    mountSurfaceDecal('conv_sign_back', signPylon, matSignDecal, [0.54 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: carouselStatic });

    // ---- 3. Rotating Conveyor Carousel Ring (rotor_pivot, radial_y AO) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.beltY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const trackRingGeo = makeLatheProfile([
        [L.rBeltInner, 0], [L.rBeltOuter, 0], [L.rBeltOuter, 0.042 * S],
        [L.rBeltInner, 0.042 * S], [L.rBeltInner, 0]
    ], 28);
    rotorPivot.add(markNamedPart(makeMesh('conv_drive_ring', trackRingGeo, matBelt)));
    trackRingGeo.dispose();

    const chordPerSlat = (2 * Math.PI * L.rBeltMid) / slatCount;
    const slatChordW = chordPerSlat * 0.86;
    const slatRadialD = (L.rBeltOuter - L.rBeltInner) * 0.94;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatChordW, 0.052 * S, slatRadialD, 0.012 * S, 1, 2.4));
    const ribGeo = makeRoundedBox(slatChordW * 0.16, 0.018 * S, slatRadialD * 0.86, 0.005 * S, 1, 2.5);
    const cleatGeo = makeRoundedBox(slatChordW * 0.34, 0.016 * S, 0.045 * S, 0.004 * S, 1, 2.5);

    for (let i = 0; i < slatCount; i++) {
        const ang = (i / slatCount) * Math.PI * 2;
        const slatHolder = makeGroup(`conv_slat_grp_${i + 1}`);
        slatHolder.rotation.y = ang;
        const slat = makeMesh(`conv_slat_${i + 1}`, slatGeo, matBelt);
        slat.position.set(0, 0.064 * S, L.rBeltMid);
        const rib = makeMesh(`conv_slat_rib_${i + 1}`, ribGeo, matRoller);
        rib.position.set(0, 0.094 * S, L.rBeltMid);
        const cleat = makeMesh(`conv_slat_cleat_${i + 1}`, cleatGeo, matRoller);
        cleat.position.set(0, 0.092 * S, L.rBeltOuter - 0.045 * S);
        slatHolder.add(slat, rib, cleat);
        rotorPivot.add(slatHolder);
    }
    slatGeo.dispose();
    ribGeo.dispose();
    cleatGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rRoller, -0.04 * S], [L.rRoller, 0.04 * S], [0, 0.04 * S]
    ], 10);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const roller = makeMesh(`conv_inner_roller_${i + 1}`, rollerGeo, matRoller);
        roller.position.set(Math.sin(ang) * (L.rBeltInner - 0.012 * S), 0.058 * S, Math.cos(ang) * (L.rBeltInner - 0.012 * S));
        rotorPivot.add(roller);
    }
    rollerGeo.dispose();

    // ---- 4. Rear-Left Drive Motor & Visible Pinion Gear (gear_pivot, radial_z AO) ----
    const motorGroup = makeGroup('conv_drive_motor_assembly');
    animGroup.add(motorGroup);

    const motorBase = makeMesh('conv_motor_plinth', makeRoundedBox(0.68 * S, 0.14 * S, 0.56 * S, 0.02 * S, 1, 2.5), matBase);
    motorBase.position.set(L.motorX, 0.07 * S, L.motorZ);
    motorGroup.add(motorBase);

    const motorBody = markNamedPart(makeMesh('conv_motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matHousing));
    motorBody.position.set(L.motorX, L.motorY, L.motorZ);
    motorGroup.add(motorBody);

    const finGeo = makeRoundedBox(0.46 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`conv_motor_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(L.motorX, 0.28 * S + f * 0.095 * S, L.motorZ - 0.23 * S);
        motorGroup.add(fin);
    }
    finGeo.dispose();

    makeStrutBetween('conv_drive_shaft_duct', [L.motorX + 0.24 * S, 0.34 * S, L.motorZ + 0.10 * S], [-1.18 * S, 0.34 * S, -0.56 * S], 0.085 * S, matSteel, { embed: 0.04 * S, radialSeg: 12, parent: motorGroup });

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.085 * S, 0.032 * S], [0.085 * S, 0.13 * S], [0.055 * S, 0.13 * S]
    ], 12);
    const portA = makeMesh('conv_pipe_flange_a', flangeGeo, matSteel);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(L.motorX - 0.28 * S, L.motorY, L.motorZ);
    motorGroup.add(portA);

    const portB = makeMesh('conv_pipe_flange_b', flangeGeo, matSteel);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.rSkirt + 0.01 * S, 0.30 * S, -0.58 * S);
    carouselStatic.add(portB);
    flangeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.motorX, L.motorY, L.motorZ + 0.28 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('conv_drive_pinion', cogGeo, matBrass)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.082 * S, -0.055 * S], [0.082 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('conv_drive_pinion_hub', gearHubGeo, matHousing));
    gearHubGeo.dispose();

    // ---- 5. Asymmetric Side Operator Control Pedestal (Strictly Outside Sweep Radius) ----
    const consoleGroup = makeGroup('conv_control_pedestal');
    animGroup.add(consoleGroup);

    const consoleBase = makeMesh('conv_console_base', makeRoundedBox(0.42 * S, 0.08 * S, 0.42 * S, 0.018 * S, 1, 2.5), matBase);
    consoleBase.position.set(L.consoleX, 0.04 * S, L.consoleZ);
    const consolePost = makeMesh('conv_console_post', makeRoundedBox(0.18 * S, 0.78 * S, 0.18 * S, 0.02 * S, 1, 2.5), matHousing);
    consolePost.position.set(L.consoleX, 0.45 * S, L.consoleZ);
    const consoleHead = markNamedPart(makeMesh('conv_console_head', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.30 * S, 0.026 * S, 2, 2.5)), matHousing));
    consoleHead.position.set(L.consoleX, L.consoleH - 0.12 * S, L.consoleZ);
    consoleGroup.add(consoleBase, consolePost, consoleHead);

    makeStrutBetween('conv_console_conduit', [L.consoleX - 0.14 * S, 0.08 * S, L.consoleZ - 0.05 * S], [1.26 * S, 0.10 * S, 0.48 * S], 0.036 * S, matSteel, { embed: 0.03 * S, radialSeg: 10, parent: consoleGroup });

    const matScreen = makeCanvasDecal('mat_conv_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RPM: 08.0', 26, 62, w - 52);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.fillText('LOAD: 64%', 26, 108, w - 52);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(26, 136, (w - 52) * 0.72, 24);
    }, { width: 256, height: 192, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('conv_console_screen', consoleHead, matScreen, [0.24 * S, 0.18 * S], { face: '+z', offsetUV: [-0.08 * S, 0.02 * S], surfaceOffset: 0.005 * S, parent: consoleGroup });

    const gaugePodGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.04 * S], [L.rGauge * 0.92, 0.048 * S], [0, 0.048 * S]], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = makeMesh('conv_pressure_gauge_pod', gaugePodGeo, matSteel);
    gaugePod.position.set(L.consoleX + 0.13 * S, L.consoleH - 0.10 * S, L.consoleZ + 0.145 * S);
    consoleGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const matGauge = makeCanvasDecal('mat_conv_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('conv_pressure_gauge_dial', gaugePod, matGauge, [L.rGauge * 1.65, L.rGauge * 1.65], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: consoleGroup });

    const estopCollar = makeMesh('conv_estop_collar', makeRoundedBox(0.11 * S, 0.03 * S, 0.11 * S, 0.008 * S, 1, 2.5), matCaution);
    estopCollar.position.set(L.consoleX + 0.13 * S, L.consoleH + 0.055 * S, L.consoleZ);
    const estopCapGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.025 * S], [0.034 * S, 0.048 * S], [0, 0.052 * S]], 12);
    const estopCap = makeMesh('conv_estop_button', estopCapGeo, matStopRed);
    estopCap.position.set(L.consoleX + 0.13 * S, L.consoleH + 0.068 * S, L.consoleZ);
    consoleGroup.add(estopCollar, estopCap);
    estopCapGeo.dispose();

    const ventPanel = makeMesh('conv_console_back_vent', makeRecessedPanel(0.32 * S, 0.20 * S, 0.04 * S, 0.035 * S, 0.02 * S, 0.006 * S, { upAxis: '-z' }), matSteel);
    ventPanel.position.set(L.consoleX, L.consoleH - 0.12 * S, L.consoleZ - 0.15 * S);
    consoleGroup.add(ventPanel);

    // ---- 6. Optional Rear Intake Feed Chute & Overhead Scanner Gantry ----
    let chuteGroup = null;
    if (hasIntakeChute) {
        chuteGroup = makeGroup('conv_intake_chute_assembly');
        animGroup.add(chuteGroup);

        const dz = L.chuteZFar - L.chuteZNear;
        const dy = L.chuteFarY - L.chuteNearY;
        const chuteLen = Math.hypot(dz, dy);
        const chutePitch = Math.atan2(dy, Math.abs(dz));
        const chuteMidY = (L.chuteNearY + L.chuteFarY) * 0.5;
        const chuteMidZ = (L.chuteZNear + L.chuteZFar) * 0.5;

        const chuteDeck = markNamedPart(makeMesh('conv_chute_bed', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.065 * S, chuteLen, 0.016 * S, 1, 2.5)), matSteel));
        chuteDeck.position.set(0, chuteMidY, chuteMidZ);
        chuteDeck.rotation.x = chutePitch;
        chuteGroup.add(chuteDeck);

        const wallGeo = makeRoundedBox(0.065 * S, 0.24 * S, chuteLen, 0.014 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const wall = makeMesh(`conv_chute_wall_${sgn > 0 ? 'l' : 'r'}`, wallGeo, matHousing);
            wall.position.set(sgn * 0.42 * S, chuteMidY + 0.10 * S, chuteMidZ);
            wall.rotation.x = chutePitch;
            chuteGroup.add(wall);
        }
        wallGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`conv_chute_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.40 * S, 0, L.chuteZFar + 0.14 * S], [sgn * 0.40 * S, L.chuteFarY - 0.02 * S, L.chuteZFar + 0.14 * S], 0.048 * S, matHousing, { embed: 0.02 * S, radialSeg: 10, parent: chuteGroup });
            const legPad = makeMesh(`conv_chute_foot_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.5), matBase);
            legPad.position.set(sgn * 0.40 * S, 0.025 * S, L.chuteZFar + 0.14 * S);
            chuteGroup.add(legPad);
        }

        const gantryZ = L.chuteZNear - 0.16 * S;
        const gantryTopY = 1.48 * S;
        const postGeo = makeRoundedBox(0.08 * S, 0.66 * S, 0.08 * S, 0.014 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`conv_gantry_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matCaution);
            post.position.set(sgn * 0.44 * S, gantryTopY - 0.34 * S, gantryZ);
            chuteGroup.add(post);
        }
        postGeo.dispose();

        const header = markNamedPart(makeMesh('conv_gantry_header', bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matHousing));
        header.position.set(0, gantryTopY, gantryZ);
        chuteGroup.add(header);

        const scannerBar = makeMesh('conv_scanner_led_bar', makeRoundedBox(0.76 * S, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.5), matGlow, false);
        scannerBar.position.set(0, gantryTopY - 0.085 * S, gantryZ + 0.06 * S);
        chuteGroup.add(scannerBar);

        const flapGeo = makeRoundedBox(0.135 * S, 0.28 * S, 0.018 * S, 0.004 * S, 1, 2.6);
        for (let f = 0; f < 5; f++) {
            const flap = makeMesh(`conv_curtain_flap_${f + 1}`, flapGeo, matBase);
            flap.position.set((-0.30 + f * 0.15) * S, gantryTopY - 0.22 * S, gantryZ - 0.03 * S);
            chuteGroup.add(flap);
        }
        flapGeo.dispose();

        const beaconBase = makeMesh('conv_beacon_base', makeLatheProfile([[0.075 * S, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 12), matSteel);
        beaconBase.position.set(0.32 * S, gantryTopY + 0.075 * S, gantryZ);
        const beaconCore = makeMesh('conv_beacon_core', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        beaconCore.position.set(0.32 * S, gantryTopY + 0.155 * S, gantryZ);
        const beaconDome = makeMesh('conv_beacon_dome', new THREE.SphereGeometry(0.076 * S, 12, 10), matGlass, false);
        beaconDome.position.set(0.32 * S, gantryTopY + 0.158 * S, gantryZ);
        chuteGroup.add(beaconBase, beaconCore, beaconDome);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.motorX - 0.41 * S, L.motorY, L.motorZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rSkirt + 0.14 * S, 0.30 * S, -0.58 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        addSocket(`cargo_slot_${i + 1}`, rotorPivot, [Math.sin(ang) * L.rBeltMid, 0.105 * S, Math.cos(ang) * L.rBeltMid], [0, ang, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(carouselStatic, { name: 'col_carousel_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleGroup, { name: 'col_control_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(motorGroup, { name: 'col_drive_motor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (chuteGroup) {
        addAutoCollider(chuteGroup, { name: 'col_intake_chute', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}