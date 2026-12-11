// Asset: factory_pipe_t_junction | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism | Pivot: center

export const meta = {
    id: 'factory_pipe_t_junction',
    name: 'Factory Pipe T-Junction',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'any', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pipe_ports', 'rotary_valve', 'industrial_plumbing'],
    sceneTags: ['factory', 'pipe', 'junction', 'valve', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'copper_steam'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        runLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.3, step: 0.1 },
        flangeBolts: { type: 'number', group: 'structure', default: 8, min: 6, max: 8, step: 2 },
        hasPressureManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Tee', values: { colorway: 'hazard_yellow', accentColor: '', runLength: 1.0, flangeBolts: 8, hasPressureManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Tee', values: { colorway: 'factory_steel', accentColor: '', runLength: 0.9, flangeBolts: 6, hasPressureManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Copper Manifold', values: { colorway: 'copper_steam', accentColor: '', runLength: 1.3, flangeBolts: 8, hasPressureManifold: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Line', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', runLength: 1.1, flangeBolts: 8, hasPressureManifold: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Extended Steel Tee', values: { colorway: 'factory_steel', accentColor: '#FF9E2C', runLength: 1.2, flangeBolts: 6, hasPressureManifold: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['factory_pipe_straight_segment', 'factory_pipe_elbow_90', 'factory_pressure_boiler_tank', 'factory_conveyor_sorter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'copper_steam'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const runLength = clamp(options.runLength, 0.9, 1.3, 1.0);
    const flangeBolts = clampInt(options.flangeBolts, 6, 8, 8);
    const hasPressureManifold = options.hasPressureManifold !== undefined ? Boolean(options.hasPressureManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, runLength, flangeBolts, hasPressureManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { pipe: '#D69A2D', flange: '#3A414A', brass: '#D4A24C', wheel: '#C93B4B', rubber: '#262A30', glow: '#FF9E2C' },
        factory_steel: { pipe: '#6A7582', flange: '#343B44', brass: '#C4CCD4', wheel: '#D4A24C', rubber: '#22262C', glow: '#00E5FF' },
        copper_steam: { pipe: '#B86A42', flange: '#3E3632', brass: '#DFB15B', wheel: '#2E6F40', rubber: '#262322', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPipe: 0.125 * S,
        rBore: 0.088 * S,
        rFlange: 0.194 * S,
        rBoltRing: 0.160 * S,
        flangeThick: 0.044 * S,
        gasketThick: 0.012 * S,
        halfRun: runLength * 0.5 * S,
        branchLen: (runLength * 0.52) * S,
        hubW: 0.34 * S,
        hubH: 0.34 * S,
        hubD: 0.38 * S,
        bonnetTopY: 0.31 * S,
        wheelY: 0.41 * S,
        rWheel: 0.175 * S,
        rDial: 0.092 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matPipe = makeMat('mat_pipe_body', 'primary_surface', {
        color: pal.pipe, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFlange = makeMat('mat_pipe_flange', 'metal_hardware', {
        color: pal.flange, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWheel = makeMat('mat_valve_wheel', 'metal_hardware', {
        color: pal.wheel, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.80,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_pipe_gasket', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_pipe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.pipe);
        if (matByName.mat_pipe_flange) matByName.mat_pipe_flange.color.set(p.flange);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
        if (matByName.mat_pipe_gasket) matByName.mat_pipe_gasket.color.set(p.rubber);
        if (matByName.mat_pipe_beacon) {
            matByName.mat_pipe_beacon.color.set(g);
            setDayEmissive(matByName.mat_pipe_beacon, g, 0.30);
            setNightEmissive(matByName.mat_pipe_beacon, g, 1.55);
        }
    });

    // Main Z-axis pipe run with recessed watertight bores at both ends
    const runEndZ = L.halfRun - L.gasketThick;
    const mainPipeGeo = makeLatheProfile([
        [0, -runEndZ + 0.055 * S],
        [L.rBore, -runEndZ + 0.055 * S],
        [L.rBore, -runEndZ],
        [L.rPipe, -runEndZ],
        [L.rPipe, -L.hubD * 0.56],
        [L.rPipe * 1.12, -L.hubD * 0.50],
        [L.rPipe * 1.12, L.hubD * 0.50],
        [L.rPipe, L.hubD * 0.56],
        [L.rPipe, runEndZ],
        [L.rBore, runEndZ],
        [L.rBore, runEndZ - 0.055 * S],
        [0, runEndZ - 0.055 * S]
    ], 24);
    mainPipeGeo.rotateX(Math.PI * 0.5);
    const mainPipeMesh = markNamedPart(makeMesh('pipe_main_run', mainPipeGeo, matPipe));
    animGroup.add(mainPipeMesh);
    mainPipeGeo.dispose();

    // Side +X T-branch pipe with recessed watertight bore
    const branchEndX = L.branchLen - L.gasketThick;
    const branchPipeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.12, 0],
        [L.rPipe * 1.12, L.hubW * 0.50],
        [L.rPipe, L.hubW * 0.56],
        [L.rPipe, branchEndX],
        [L.rBore, branchEndX],
        [L.rBore, branchEndX - 0.055 * S],
        [0, branchEndX - 0.055 * S]
    ], 22);
    branchPipeGeo.rotateZ(-Math.PI * 0.5);
    const branchPipeMesh = markNamedPart(makeMesh('pipe_branch_run', branchPipeGeo, matPipe));
    animGroup.add(branchPipeMesh);
    branchPipeGeo.dispose();

    // Central cast-iron T-hub housing
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.036 * S, 2, L.smooth));
    const hubMesh = markNamedPart(makeMesh('pipe_central_hub', hubGeo, matFlange));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    // Sculpted weld-neck reinforcement collars around the 3 pipe exits
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.24, 0],
        [L.rPipe * 1.24, 0.024 * S],
        [L.rPipe * 1.14, 0.050 * S],
        [L.rPipe * 1.02, 0.056 * S],
        [0, 0.056 * S]
    ], 18);
    const collarSpecs = [
        { name: 'pipe_collar_front', pos: [0, 0, L.hubD * 0.46], rot: [Math.PI * 0.5, 0, 0] },
        { name: 'pipe_collar_rear', pos: [0, 0, -L.hubD * 0.46], rot: [-Math.PI * 0.5, 0, 0] },
        { name: 'pipe_collar_branch', pos: [L.hubW * 0.46, 0, 0], rot: [0, 0, -Math.PI * 0.5] }
    ];
    for (const c of collarSpecs) {
        const collar = makeMesh(c.name, collarGeo, matFlange);
        collar.position.set(c.pos[0], c.pos[1], c.pos[2]);
        collar.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // Shared flange disc, rubber gasket, and hex bolt geometries for all 3 ports
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.18, 0],
        [L.rFlange, 0.012 * S],
        [L.rFlange, L.flangeThick],
        [L.rBore * 1.02, L.flangeThick],
        [L.rBore * 1.02, 0.012 * S],
        [0, 0.012 * S]
    ], 24);
    const gasketGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 1.015, 0],
        [L.rFlange * 1.015, L.gasketThick],
        [L.rBore * 1.04, L.gasketThick],
        [L.rBore * 1.04, 0.003 * S],
        [0, 0.003 * S]
    ], 24);
    const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.flangeThick + 0.022 * S, 6);

    const portSpecs = [
        { tag: 'port_a', dist: L.halfRun, rot: [-Math.PI * 0.5, 0, 0], dir: [0, 0, -1] },
        { tag: 'port_b', dist: L.halfRun, rot: [Math.PI * 0.5, 0, 0], dir: [0, 0, 1] },
        { tag: 'port_c', dist: L.branchLen, rot: [0, 0, -Math.PI * 0.5], dir: [1, 0, 0] }
    ];
    for (const ps of portSpecs) {
        const flangeDist = ps.dist - L.gasketThick - L.flangeThick;
        const flangeMesh = markNamedPart(makeMesh(`pipe_flange_${ps.tag}`, flangeGeo, matFlange));
        flangeMesh.position.set(ps.dir[0] * flangeDist, ps.dir[1] * flangeDist, ps.dir[2] * flangeDist);
        flangeMesh.rotation.set(ps.rot[0], ps.rot[1], ps.rot[2]);
        animGroup.add(flangeMesh);

        const gasketDist = ps.dist - L.gasketThick;
        const gasketMesh = makeMesh(`pipe_gasket_${ps.tag}`, gasketGeo, matRubber);
        gasketMesh.position.set(ps.dir[0] * gasketDist, ps.dir[1] * gasketDist, ps.dir[2] * gasketDist);
        gasketMesh.rotation.set(ps.rot[0], ps.rot[1], ps.rot[2]);
        animGroup.add(gasketMesh);

        const boltCenterDist = flangeDist + L.flangeThick * 0.45;
        for (let bi = 0; bi < flangeBolts; bi++) {
            const ang = (bi / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
            const ca = Math.cos(ang) * L.rBoltRing;
            const sa = Math.sin(ang) * L.rBoltRing;
            const bolt = makeMesh(`pipe_bolt_${ps.tag}_${bi + 1}`, boltGeo, matBrass);
            if (ps.dir[2] !== 0) {
                bolt.position.set(ca, sa, ps.dir[2] * boltCenterDist);
                bolt.rotation.x = Math.PI * 0.5;
            } else {
                bolt.position.set(ps.dir[0] * boltCenterDist, sa, ca);
                bolt.rotation.z = Math.PI * 0.5;
            }
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    gasketGeo.dispose();

    // Top valve bonnet, packing gland, brass stem, and articulated rotary handwheel (rotor_pivot)
    const bonnetGeo = makeLatheProfile([
        [0, 0],
        [0.135 * S, 0],
        [0.135 * S, 0.032 * S],
        [0.095 * S, 0.044 * S],
        [0.082 * S, 0.118 * S],
        [0.056 * S, 0.145 * S],
        [0, 0.145 * S]
    ], 18);
    const bonnetMesh = markNamedPart(makeMesh('valve_bonnet', bonnetGeo, matFlange));
    bonnetMesh.position.set(0, L.hubH * 0.46, 0);
    animGroup.add(bonnetMesh);
    bonnetGeo.dispose();

    const glandGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.048 * S, 0.036 * S],
        [0.024 * S, 0.042 * S],
        [0.024 * S, 0.125 * S],
        [0, 0.125 * S]
    ], 12);
    const glandMesh = markNamedPart(makeMesh('valve_packing_stem', glandGeo, matBrass));
    glandMesh.position.set(0, L.bonnetTopY - 0.015 * S, 0);
    animGroup.add(glandMesh);
    glandGeo.dispose();

    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bBolt = makeMesh(`bonnet_bolt_${bi + 1}`, boltGeo, matBrass);
        bBolt.scale.set(0.85, 0.65, 0.85);
        bBolt.position.set(Math.cos(ang) * 0.112 * S, L.hubH * 0.46 + 0.022 * S, Math.sin(ang) * 0.112 * S);
        animGroup.add(bBolt);
    }
    boltGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.021 * S, 10, 24);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('valve_wheel_rim', wheelRimGeo, matWheel)));
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const spoke1 = makeMesh('valve_wheel_spoke_1', spokeGeo, matWheel);
    const spoke2 = makeMesh('valve_wheel_spoke_2', spokeGeo, matWheel);
    spoke2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(spoke1, spoke2);
    spokeGeo.dispose();

    const wheelHubGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.044 * S, -0.028 * S],
        [0.044 * S, 0.024 * S],
        [0.028 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 14);
    rotorPivot.add(makeMesh('valve_wheel_hub', wheelHubGeo, matBrass));
    wheelHubGeo.dispose();

    const nubGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.4);
    for (let ni = 0; ni < 4; ni++) {
        const ang = (ni / 4) * Math.PI * 2 + Math.PI * 0.25;
        const nub = makeMesh(`valve_grip_nub_${ni + 1}`, nubGeo, matRubber);
        nub.position.set(Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel);
        nub.rotation.y = -ang;
        rotorPivot.add(nub);
    }
    nubGeo.dispose();

    // Underside structural pipe-saddle clamp & rubber vibration-isolator pads
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.28 * S, 0.014 * S, 2, 2.5));
    const saddleMesh = markNamedPart(makeMesh('pipe_bottom_saddle', saddleGeo, matFlange));
    saddleMesh.position.set(0, -L.hubH * 0.52, 0);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    const padGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.24 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`saddle_rubber_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
        pad.position.set(sx * 0.095 * S, -L.hubH * 0.52 - 0.038 * S, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // Rear-facing cast-iron inspection hatch & brass bleed petcock for back-3/4 detail
    const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.5));
    const hatchMesh = makeMesh('hub_inspection_hatch', hatchGeo, matPipe);
    hatchMesh.position.set(0, 0.02 * S, -L.hubD * 0.5 - 0.008 * S);
    animGroup.add(hatchMesh);
    hatchGeo.dispose();

    const petcockGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.024 * S, 0.028 * S],
        [0.016 * S, 0.036 * S],
        [0.016 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 10);
    petcockGeo.rotateX(-Math.PI * 0.5);
    const petcock = makeMesh('hub_bleed_petcock', petcockGeo, matBrass);
    petcock.position.set(0.09 * S, -0.08 * S, -L.hubD * 0.5 + 0.006 * S);
    animGroup.add(petcock);
    petcockGeo.dispose();

    // Flow-direction hazard stencil nameplate mounted on central hub +Z face
    const matPlate = makeCanvasDecal('mat_pipe_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#181C22';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx + 4, 24); ctx2d.lineTo(sx - 16, 24);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 24); ctx2d.lineTo(sx + 20, h - 24);
            ctx2d.lineTo(sx + 4, h); ctx2d.lineTo(sx - 16, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('T-04  12 BAR', w * 0.5, h * 0.44, w * 0.84);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('FLOW  >>>', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.15 });
    mountSurfaceDecal('hub_flow_stencil', hubMesh, matPlate, [0.22 * S, 0.11 * S], {
        face: '+y', offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric side pressure gauge, capillary tube, and status beacon manifold on -X
    if (hasPressureManifold) {
        const tapGeo = makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.044 * S, 0.036 * S],
            [0.030 * S, 0.044 * S],
            [0.030 * S, 0.095 * S],
            [0, 0.095 * S]
        ], 12);
        tapGeo.rotateZ(Math.PI * 0.5);
        const tapMesh = markNamedPart(makeMesh('manifold_tap_boss', tapGeo, matBrass));
        tapMesh.position.set(-L.hubW * 0.46, 0.02 * S, 0);
        animGroup.add(tapMesh);
        tapGeo.dispose();

        const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.15 * S, 0.13 * S, 0.014 * S, 2, 2.4));
        const blockMesh = markNamedPart(makeMesh('manifold_block', blockGeo, matFlange));
        blockMesh.position.set(-L.hubW * 0.5 - 0.10 * S, 0.03 * S, 0);
        animGroup.add(blockMesh);
        blockGeo.dispose();

        const capTubeGeo = makeTaperedTube([
            [-L.hubW * 0.5 - 0.10 * S, 0.09 * S, 0.02 * S],
            [-L.hubW * 0.5 - 0.12 * S, 0.15 * S, 0.03 * S],
            [-L.hubW * 0.5 - 0.10 * S, 0.21 * S, 0.01 * S]
        ], [0.014 * S, 0.014 * S, 0.015 * S], 12, 8);
        animGroup.add(makeMesh('manifold_capillary_tube', capTubeGeo, matBrass));
        capTubeGeo.dispose();

        const gaugeDrumGeo = makeLatheProfile([
            [0, -0.034 * S],
            [L.rDial, -0.034 * S],
            [L.rDial, 0.034 * S],
            [0, 0.034 * S]
        ], 20);
        gaugeDrumGeo.rotateX(Math.PI * 0.5);
        const gaugeDrum = markNamedPart(makeMesh('manifold_pressure_gauge', gaugeDrumGeo, matFlange));
        gaugeDrum.position.set(-L.hubW * 0.5 - 0.10 * S, 0.27 * S, 0.01 * S);
        animGroup.add(gaugeDrum);
        gaugeDrumGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_pressure_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#F2EFE6';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#242930';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
            for (let t = 0; t <= 8; t++) {
                const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
                ctx2d.strokeStyle = '#1E232A';
                ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
                ctx2d.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * w * 0.41);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#1E232A';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BAR', cx, cy + h * 0.22, w * 0.45);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - h * 0.20); ctx2d.stroke();
            ctx2d.fillStyle = '#1E232A';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.04, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });

        const dialDiameter = L.rDial * 2 * 0.88;
        mountSurfaceDecal('pressure_gauge_face', gaugeDrum, matGaugeDial, [dialDiameter, dialDiameter], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });

        const bezelGeo = new THREE.TorusGeometry(L.rDial * 0.96, 0.012 * S, 8, 20);
        const bezelMesh = makeMesh('pressure_gauge_bezel', bezelGeo, matBrass);
        bezelMesh.position.set(-L.hubW * 0.5 - 0.10 * S, 0.27 * S, 0.046 * S);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rDial * 0.88, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
        lensGeo.rotateX(Math.PI * 0.5);
        lensGeo.scale(1, 1, 0.32);
        const lensMesh = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
        lensMesh.position.set(-L.hubW * 0.5 - 0.10 * S, 0.27 * S, 0.042 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const beaconSocketGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.036 * S, 0.024 * S],
            [0.028 * S, 0.034 * S],
            [0, 0.034 * S]
        ], 12);
        const beaconSocket = makeMesh('manifold_beacon_base', beaconSocketGeo, matBrass);
        beaconSocket.position.set(-L.hubW * 0.5 - 0.10 * S, 0.10 * S, -0.04 * S);
        animGroup.add(beaconSocket);
        beaconSocketGeo.dispose();

        const beaconDome = markNamedPart(makeMesh('manifold_status_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false));
        beaconDome.position.set(-L.hubW * 0.5 - 0.10 * S, 0.145 * S, -0.04 * S);
        animGroup.add(beaconDome);
    }

    // Standard modular pipe port sockets (+Z, -Z, +X)
    addSocket('port_a', animGroup, [0, 0, -L.halfRun], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.halfRun], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_c', animGroup, [L.branchLen, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    // Analytical physics colliders
    addAutoCollider([mainPipeMesh, hubMesh, saddleMesh], { name: 'col_pipe_main_run', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(branchPipeMesh, { name: 'col_pipe_branch', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bonnetMesh, rotorPivot], { name: 'col_valve_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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