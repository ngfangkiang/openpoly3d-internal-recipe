// Asset: insulated_steam_pipe | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (locked, Z-axis)
// Flanged industrial steam conduit with ribbed thermal cladding, rotary valve wheel, pressure gauge, and dual pipe_port sockets.

export const meta = {
    id: 'insulated_steam_pipe',
    name: 'Insulated Steam Pipe',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'steam_valve'],
    sceneTags: ['pipe', 'steam', 'insulated', 'factory', 'industrial', 'machinery', 'valve'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_clad', options: ['industrial_clad', 'steampunk_brass', 'hazard_steam'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flangeBolts: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Clad Steam Pipe', values: { colorway: 'industrial_clad', accentColor: '', flangeBolts: 8, hasValveWheel: true, hasPressureGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Conduit', values: { colorway: 'hazard_steam', accentColor: '', flangeBolts: 6, hasValveWheel: false, hasPressureGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Brass Manifold', values: { colorway: 'steampunk_brass', accentColor: '', flangeBolts: 12, hasValveWheel: true, hasPressureGauge: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Pressurized Line', values: { colorway: 'industrial_clad', accentColor: '#FF9E2C', flangeBolts: 10, hasValveWheel: true, hasPressureGauge: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Hazard Gauged Line', values: { colorway: 'hazard_steam', accentColor: '#00E5FF', flangeBolts: 8, hasValveWheel: false, hasPressureGauge: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steam_pressure_boiler', 'flanged_elbow_pipe', 'industrial_vent_stack', 'factory_control_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_clad', 'steampunk_brass', 'hazard_steam'], 'industrial_clad');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flangeBolts = clampInt(options.flangeBolts, 6, 12, 8);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flangeBolts, hasValveWheel, hasPressureGauge, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_clad: { jacket: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', rubber: '#262B32', valve: '#C93B4B', glow: '#FF9E2C', stencilBg: '#232830', stencilInk: '#F5E6C8' },
        steampunk_brass: { jacket: '#B98C52', iron: '#3B3430', brass: '#E2B45A', rubber: '#2C2521', valve: '#2E6F40', glow: '#FFB84D', stencilBg: '#2B221C', stencilInk: '#FCE8B8' },
        hazard_steam: { jacket: '#D8A236', iron: '#323842', brass: '#C0CAD4', rubber: '#20242B', valve: '#C93B4B', glow: '#00E5FF', stencilBg: '#1D2128', stencilInk: '#FFD447' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_clad;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: 1.60 * S,
        halfLen: 0.80 * S,
        rPipe: 0.125 * S,
        rBore: 0.088 * S,
        rJacket: 0.178 * S,
        rBand: 0.190 * S,
        rFlange: 0.215 * S,
        flangeThick: 0.056 * S,
        rBoltRing: 0.176 * S,
        valveZ: -0.14 * S,
        valveBonnetTopY: 0.34 * S,
        valveWheelY: 0.415 * S,
        rWheel: 0.175 * S,
        gaugeX: 0.275 * S,
        gaugeY: 0.245 * S,
        gaugeZ: 0.24 * S,
        rGauge: 0.092 * S,
        drainZ: 0.18 * S,
        saddleZ: 0.44 * S
    });

    const matJacket = makeMat('mat_pipe_jacket', 'primary_surface', {
        color: pal.jacket, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pipe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pipe_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_pipe_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matValve = makeMat('mat_pipe_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.78,
        aoAxis: 'radial_y'
    });
    const matValveBrass = makeMat('mat_pipe_valve_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pipe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_clad;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_jacket) matByName.mat_pipe_jacket.color.set(p.jacket);
        if (matByName.mat_pipe_iron) matByName.mat_pipe_iron.color.set(p.iron);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
        if (matByName.mat_pipe_valve) matByName.mat_pipe_valve.color.set(p.valve);
        if (matByName.mat_pipe_valve_brass) matByName.mat_pipe_valve_brass.color.set(p.brass);
        if (matByName.mat_pipe_beacon) {
            matByName.mat_pipe_beacon.color.set(g);
            setDayEmissive(matByName.mat_pipe_beacon, g, 0.28);
            setNightEmissive(matByName.mat_pipe_beacon, g, 1.55);
        }
    });

    const segRadial = lodSeg(20, 12);

    // 1. Primary Inner Steam Pipe Core with Recessed Watertight End Bores
    const coreGeo = makeLatheProfile([
        [0, -L.halfLen + 0.09 * S],
        [L.rBore, -L.halfLen + 0.09 * S],
        [L.rBore, -L.halfLen],
        [L.rPipe, -L.halfLen],
        [L.rPipe, L.halfLen],
        [L.rBore, L.halfLen],
        [L.rBore, L.halfLen - 0.09 * S],
        [0, L.halfLen - 0.09 * S]
    ], segRadial);
    coreGeo.rotateX(Math.PI * 0.5);
    animGroup.add(markNamedPart(makeMesh('pipe_inner_core', coreGeo, matIron)));
    coreGeo.dispose();

    // 2. Stepped Thermal Insulation Cladding Segments (3-section ribbed jacket)
    const makeJacketSegGeo = (z0, z1, rOuter, rStep) => {
        const g = makeLatheProfile([
            [0, z0],
            [L.rPipe * 0.92, z0],
            [rStep, z0 + 0.014 * S],
            [rOuter, z0 + 0.026 * S],
            [rOuter, z1 - 0.026 * S],
            [rStep, z1 - 0.014 * S],
            [L.rPipe * 0.92, z1],
            [0, z1]
        ], segRadial);
        g.rotateX(Math.PI * 0.5);
        return bakeConvexEdgeHighlight(g);
    };
    const jacketSpecs = [
        ['pipe_jacket_rear', -0.66 * S, -0.26 * S, L.rJacket, L.rJacket - 0.012 * S],
        ['pipe_jacket_mid', -0.275 * S, 0.275 * S, L.rJacket + 0.008 * S, L.rJacket - 0.006 * S],
        ['pipe_jacket_front', 0.26 * S, 0.66 * S, L.rJacket, L.rJacket - 0.012 * S]
    ];
    for (const [jName, z0, z1, rOut, rSt] of jacketSpecs) {
        const jGeo = makeJacketSegGeo(z0, z1, rOut, rSt);
        animGroup.add(markNamedPart(makeMesh(jName, jGeo, matJacket)));
        jGeo.dispose();
    }

    // 3. Rubber Thermal Expansion Bellows Collars at Jacket Ends
    const collarGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rPipe + 0.018 * S, -0.042 * S],
        [L.rPipe + 0.036 * S, -0.022 * S],
        [L.rPipe + 0.024 * S, 0],
        [L.rPipe + 0.036 * S, 0.022 * S],
        [L.rPipe + 0.018 * S, 0.042 * S],
        [0, 0.042 * S]
    ], segRadial);
    collarGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const collar = makeMesh(`pipe_bellows_${sgn > 0 ? 'front' : 'rear'}`, collarGeo, matRubber);
        collar.position.set(0, 0, sgn * 0.695 * S);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // 4. Heavy Bolted End Flanges & Hex Bolt Rings
    const flangeGeo = makeLatheProfile([
        [0, -L.flangeThick * 0.5],
        [L.rFlange - 0.012 * S, -L.flangeThick * 0.5],
        [L.rFlange, -L.flangeThick * 0.34],
        [L.rFlange, L.flangeThick * 0.34],
        [L.rFlange - 0.012 * S, L.flangeThick * 0.5],
        [0, L.flangeThick * 0.5]
    ], segRadial);
    flangeGeo.rotateX(Math.PI * 0.5);
    const boltGeo = makeLatheProfile([
        [0, -0.044 * S],
        [0.017 * S, -0.044 * S],
        [0.017 * S, -0.028 * S],
        [0.011 * S, -0.028 * S],
        [0.011 * S, 0.028 * S],
        [0.017 * S, 0.028 * S],
        [0.017 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const zFlange = sgn * (L.halfLen - L.flangeThick * 0.5 - 0.008 * S);
        const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matIron));
        flange.position.set(0, 0, zFlange);
        animGroup.add(flange);

        for (let i = 0; i < flangeBolts; i++) {
            const ang = (i / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
            const bolt = makeMesh(`pipe_bolt_${tag}_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(Math.cos(ang) * L.rBoltRing, Math.sin(ang) * L.rBoltRing, zFlange);
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    boltGeo.dispose();

    // 5. Insulation Clamping Bands & Side Tension Buckles
    const bandGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rBand, -0.018 * S],
        [L.rBand + 0.004 * S, -0.012 * S],
        [L.rBand + 0.004 * S, 0.012 * S],
        [L.rBand, 0.018 * S],
        [0, 0.018 * S]
    ], segRadial);
    bandGeo.rotateX(Math.PI * 0.5);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.046 * S, 0.008 * S, 1, 2.5));
    const bandZs = [-0.54 * S, -0.265 * S, 0.265 * S, 0.54 * S];
    for (let i = 0; i < bandZs.length; i++) {
        const bz = bandZs[i];
        const band = makeMesh(`pipe_clamp_band_${i + 1}`, bandGeo, matBrass);
        band.position.set(0, 0, bz);
        animGroup.add(band);

        const bSide = i % 2 === 0 ? 1 : -1;
        const buckle = makeMesh(`pipe_clamp_buckle_${i + 1}`, buckleGeo, matIron);
        buckle.position.set(bSide * (L.rBand + 0.006 * S), 0.012 * S, bz);
        animGroup.add(buckle);
    }
    bandGeo.dispose();
    buckleGeo.dispose();

    // 6. Underside Saddle Support Cradles (Back/Bottom Engineering Detail)
    const saddleFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 2.5));
    const saddleWebGeo = makeRoundedBox(0.20 * S, 0.095 * S, 0.068 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const sz = sgn * L.saddleZ;
        const web = makeMesh(`pipe_saddle_web_${tag}`, saddleWebGeo, matIron);
        web.position.set(0, -L.rJacket - 0.012 * S, sz);
        const foot = markNamedPart(makeMesh(`pipe_saddle_foot_${tag}`, saddleFootGeo, matIron));
        foot.position.set(0, -L.rFlange + 0.018 * S, sz);
        animGroup.add(web, foot);
    }
    saddleFootGeo.dispose();
    saddleWebGeo.dispose();

    // 7. Riveted Nameplate Plaque & Steam Flow Stencil Decal (+X Hero Side)
    const idPlaque = markNamedPart(makeMesh('pipe_id_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.105 * S, 0.30 * S, 0.005 * S, 1, 2.5)), matIron));
    idPlaque.position.set(L.rJacket + 0.008 * S, -0.01 * S, 0);
    animGroup.add(idPlaque);

    const matStencil = makeCanvasDecal('mat_pipe_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stencilBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencilInk;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.stencilInk;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STEAM · 180 PSI', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('▶ HOT LINE ▶', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 192, transparent: false, roughness: 0.42, metalness: 0.25 });
    mountSurfaceDecal('pipe_id_stencil', idPlaque, matStencil, [0.27 * S, 0.086 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Top Steam Control Valve Bonnet & Rotary Handwheel Pivot (rotor_pivot)
    const bonnetGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.088 * S, 0.045 * S],
        [0.064 * S, 0.075 * S],
        [0.056 * S, 0.145 * S],
        [0.068 * S, 0.165 * S],
        [0.068 * S, 0.195 * S],
        [0, 0.195 * S]
    ], lodSeg(14, 10));
    const bonnet = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matIron));
    bonnet.position.set(0, L.rJacket - 0.025 * S, L.valveZ);
    animGroup.add(bonnet);
    bonnetGeo.dispose();

    const glandGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.044 * S, 0.036 * S],
        [0.020 * S, 0.036 * S],
        [0.020 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 8);
    const gland = makeMesh('pipe_valve_gland', glandGeo, matBrass);
    gland.position.set(0, L.valveBonnetTopY - 0.01 * S, L.valveZ);
    animGroup.add(gland);
    glandGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveWheelY, L.valveZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: hasValveWheel ? 8 : 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const capGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.038 * S, -0.022 * S],
        [0.038 * S, 0.020 * S],
        [0.022 * S, 0.034 * S],
        [0, 0.034 * S]
    ], 6);
    valvePivot.add(markNamedPart(makeMesh('pipe_valve_cap', capGeo, matValveBrass)));
    capGeo.dispose();

    const indicatorBar = makeMesh('pipe_valve_indicator', makeRoundedBox(0.11 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.5), matValve);
    indicatorBar.position.set(0, 0.014 * S, 0);
    valvePivot.add(indicatorBar);

    if (hasValveWheel) {
        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, lodSeg(20, 12));
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('pipe_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.94, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const spoke1 = makeMesh('pipe_valve_spoke_1', spokeGeo, matValve);
        const spoke2 = makeMesh('pipe_valve_spoke_2', spokeGeo, matValve);
        spoke2.rotation.y = Math.PI * 0.5;
        valvePivot.add(spoke1, spoke2);
        spokeGeo.dispose();

        const gripGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.055 * S], [0.012 * S, 0.068 * S], [0, 0.068 * S]], 8);
        const grip = makeMesh('pipe_valve_handle', gripGeo, matValveBrass);
        grip.position.set(L.rWheel, 0.010 * S, 0);
        valvePivot.add(grip);
        gripGeo.dispose();
    }

    // 9. Opposite-Side Condensate Drain Trap & Brass Petcock (-X Asymmetric Detail)
    const drainGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.038 * S, -0.055 * S],
        [0.048 * S, -0.035 * S],
        [0.048 * S, 0.040 * S],
        [0.034 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 12);
    const drainBody = markNamedPart(makeMesh('pipe_drain_trap', drainGeo, matIron));
    drainBody.position.set(-(L.rJacket + 0.055 * S), -0.045 * S, L.drainZ);
    animGroup.add(drainBody);
    drainGeo.dispose();
    animGroup.add(makeStrutBetween('pipe_drain_neck', [-L.rJacket + 0.02 * S, -0.02 * S, L.drainZ], [-(L.rJacket + 0.055 * S), -0.02 * S, L.drainZ], 0.024 * S, matBrass, { embed: 0.015 * S }));

    const petcock = makeMesh('pipe_drain_petcock', makeRoundedBox(0.058 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
    petcock.position.set(-(L.rJacket + 0.055 * S), -0.105 * S, L.drainZ);
    animGroup.add(petcock);

    // 10. Status Thermal Beacon (Localized Night-Mode Emissive Accent)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.028 * S], [0.034 * S, 0.044 * S], [0, 0.044 * S]], 10);
    const beaconBase = makeMesh('pipe_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(0, L.rJacket - 0.010 * S, 0.38 * S);
    const beaconDome = markNamedPart(makeMesh('pipe_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false));
    beaconDome.position.set(0, L.rJacket + 0.042 * S, 0.38 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 11. Optional Side-Mounted Pressure Gauge & Siphon Coil (Structural Knob)
    if (hasPressureGauge) {
        const siphonPts = [
            [L.rJacket * 0.80, 0.05 * S, L.gaugeZ],
            [L.rJacket + 0.065 * S, 0.07 * S, L.gaugeZ],
            [L.gaugeX + 0.025 * S, 0.125 * S, L.gaugeZ],
            [L.gaugeX, L.gaugeY - L.rGauge * 0.72, L.gaugeZ]
        ];
        const siphonGeo = makeTaperedTube(siphonPts, 0.016 * S, 12, 8);
        animGroup.add(markNamedPart(makeMesh('pipe_gauge_siphon', siphonGeo, matBrass)));
        siphonGeo.dispose();

        const gaugePod = makeGroup('pipe_gauge_pod');
        gaugePod.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
        gaugePod.rotation.set(0, Math.PI * 0.24, 0);
        animGroup.add(gaugePod);

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.032 * S],
            [L.rGauge * 0.88, -0.032 * S],
            [L.rGauge, -0.018 * S],
            [L.rGauge, 0.026 * S],
            [L.rGauge * 0.90, 0.032 * S],
            [0, 0.032 * S]
        ], lodSeg(18, 12));
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('pipe_gauge_body', gaugeBodyGeo, matBrass));
        gaugePod.add(gaugeBody);
        gaugeBodyGeo.dispose();

        const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.011 * S, 8, lodSeg(18, 12));
        const bezel = makeMesh('pipe_gauge_bezel', bezelGeo, matIron);
        bezel.position.set(0, 0, 0.032 * S);
        gaugePod.add(bezel);
        bezelGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F4EFE4';
            ctx2d.fillRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.42;
            ctx2d.strokeStyle = '#242933';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.80, -Math.PI * 0.35, Math.PI * 0.15);
            ctx2d.stroke();
            for (let t = 0; t <= 8; t++) {
                const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
                ctx2d.strokeStyle = '#242933';
                ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
                ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#242933';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BAR', cx, cy + r * 0.42, r * 0.9);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 9;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36);
            ctx2d.stroke();
            ctx2d.fillStyle = '#242933';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.14,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95
        });
        mountSurfaceDecal('pipe_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gaugePod
        });

        const lensGeo = makeLatheProfile([
            [0, 0.012 * S],
            [L.rGauge * 0.45, 0.010 * S],
            [L.rGauge * 0.86, 0],
            [0, 0]
        ], lodSeg(16, 10));
        lensGeo.rotateX(Math.PI * 0.5);
        const lens = makeMesh('pipe_gauge_lens', lensGeo, matGlass, false);
        lens.position.set(0, 0, 0.036 * S);
        gaugePod.add(lens);
        lensGeo.dispose();
    }

    // 12. Standard Pipe Port Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, 0, -L.halfLen], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.halfLen], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(animGroup, { name: 'col_steam_pipe_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hasValveWheel) {
        addAutoCollider(valvePivot, { name: 'col_steam_valve_wheel', type: 'capsule', axis: 'y', parentNode: valvePivot, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}