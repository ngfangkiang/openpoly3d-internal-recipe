// Asset: factory_pipe_straight | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16C Precision Machinery | Straight flanged industrial pipe (OD 0.25m, Z-axis) with sight-glass impeller & valve/gauge assembly.
// Rig: rotary_mechanism (rotor_pivot impeller + optional valve_wheel_pivot) | Sockets: port_a (-Z), port_b (+Z)

export const meta = {
    id: 'factory_pipe_straight',
    name: 'Factory Pipe Straight',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pipe_ports', 'rotary_machinery', 'industrial_conduit'],
    sceneTags: ['factory', 'pipe', 'straight', 'industrial', 'machinery', 'flange', 'valve'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'factory_brass', 'chemical_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeLength: { type: 'number', group: 'proportion', default: 2.0, min: 1.2, max: 2.8, step: 0.4 },
        flangeBolts: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Valve Pipe', values: { colorway: 'hazard_steel', accentColor: '', pipeLength: 2.0, flangeBolts: 8, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Bare Conduit', values: { colorway: 'hazard_steel', accentColor: '', pipeLength: 1.2, flangeBolts: 6, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long Brass High-Flow', values: { colorway: 'factory_brass', accentColor: '', pipeLength: 2.8, flangeBolts: 12, hasValveWheel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Coolant', values: { colorway: 'chemical_green', accentColor: '#00E5FF', pipeLength: 2.0, flangeBolts: 10, hasValveWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Brass Inline', values: { colorway: 'factory_brass', accentColor: '#FF9E2C', pipeLength: 2.4, flangeBolts: 8, hasValveWheel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['factory_pipe_elbow_90', 'factory_pipe_t_junction', 'factory_pressure_tank', 'factory_steam_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'factory_brass', 'chemical_green'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeLength = clamp(options.pipeLength, 1.2, 2.8, 2.0);
    const flangeBolts = clampInt(options.flangeBolts, 6, 12, 8);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pipeLength, flangeBolts, hasValveWheel, nightMode, scale: S });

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
        hazard_steel: { pipe: '#525B68', flange: '#343B45', machined: '#C4CFD9', valve: '#C93B4B', rubber: '#23272E', glow: '#FF9E2C' },
        factory_brass: { pipe: '#8A6738', flange: '#3E3832', machined: '#D4A24C', valve: '#B83A2D', rubber: '#242220', glow: '#FF9E2C' },
        chemical_green: { pipe: '#356652', flange: '#2C3836', machined: '#BCC8D0', valve: '#E09B2D', rubber: '#1F2625', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        halfL: (pipeLength * 0.5) * S,
        rPipe: 0.125 * S,
        rBore: 0.088 * S,
        rFlange: 0.215 * S,
        rBoltRing: 0.172 * S,
        flangeThick: 0.052 * S,
        gasketThick: 0.012 * S,
        sightHalfL: 0.175 * S,
        rGlass: 0.118 * S,
        rCollar: 0.162 * S,
        collarThick: 0.046 * S,
        clampZ: Math.max(0.38, pipeLength * 0.31) * S,
        valveZ: -Math.min(0.36, pipeLength * 0.22) * S,
        gaugeZ: Math.min(0.36, pipeLength * 0.22) * S,
        valveWheelY: 0.355 * S,
        rValve: 0.165 * S,
        rGauge: 0.086 * S
    });

    const matPipe = makeMat('mat_pipe_body', 'primary_surface', {
        color: pal.pipe, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFlange = makeMat('mat_pipe_flange', 'metal_hardware', {
        color: pal.flange, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82,
        weathering: roleProfile.weatheringPreset
    });
    const matMachined = makeMat('mat_pipe_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_pipe_valve', 'secondary_trim', {
        color: pal.valve, roughness: 0.28, metalness: 0.40, hdrMetalness: 0.68,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_pipe_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
        color: '#A8E2F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pipe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.pipe);
        if (matByName.mat_pipe_flange) matByName.mat_pipe_flange.color.set(p.flange);
        if (matByName.mat_pipe_machined) matByName.mat_pipe_machined.color.set(p.machined);
        if (matByName.mat_pipe_valve) matByName.mat_pipe_valve.color.set(p.valve);
        if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
        if (matByName.mat_pipe_glow) {
            matByName.mat_pipe_glow.color.set(g);
            setDayEmissive(matByName.mat_pipe_glow, g, 0.35);
            setNightEmissive(matByName.mat_pipe_glow, g, 1.6);
        }
    });

    const barrelStart = L.sightHalfL + L.collarThick * 0.5;
    const barrelEnd = L.halfL - L.flangeThick - L.gasketThick;
    const barrelLen = Math.max(0.18 * S, barrelEnd - barrelStart);
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 0.96, 0],
        [L.rPipe, 0.012 * S],
        [L.rPipe, barrelLen - 0.012 * S],
        [L.rPipe * 0.96, barrelLen],
        [0, barrelLen]
    ], 20);
    barrelGeo.rotateX(Math.PI * 0.5);

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.022 * S],
        [L.rBore, 0.022 * S],
        [L.rBore, 0],
        [L.rFlange - 0.012 * S, 0],
        [L.rFlange, 0.010 * S],
        [L.rFlange, L.flangeThick - 0.010 * S],
        [L.rFlange - 0.012 * S, L.flangeThick],
        [L.rPipe + 0.024 * S, L.flangeThick],
        [L.rPipe + 0.012 * S, L.flangeThick + 0.036 * S],
        [0, L.flangeThick + 0.036 * S]
    ], 24));
    flangeGeo.rotateX(Math.PI * 0.5);

    const gasketGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rBore, 0.004 * S],
        [L.rBore, 0],
        [L.rFlange * 0.91, 0],
        [L.rFlange * 0.91, L.gasketThick],
        [0, L.gasketThick]
    ], 20);
    gasketGeo.rotateX(Math.PI * 0.5);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar - 0.010 * S, 0],
        [L.rCollar, 0.008 * S],
        [L.rCollar, L.collarThick - 0.008 * S],
        [L.rCollar - 0.010 * S, L.collarThick],
        [0, L.collarThick]
    ], 20));
    collarGeo.rotateX(Math.PI * 0.5);

    const boltGeo = makeRoundedBox(0.028 * S, 0.028 * S, L.flangeThick + 0.036 * S, 0.006 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const barrel = markNamedPart(makeMesh(`pipe_barrel_${tag}`, barrelGeo, matPipe));
        barrel.position.set(0, 0, sgn > 0 ? barrelStart : -barrelEnd);
        animGroup.add(barrel);

        const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matFlange));
        if (sgn > 0) {
            flange.rotation.y = Math.PI;
            flange.position.set(0, 0, L.halfL - L.gasketThick);
        } else {
            flange.position.set(0, 0, -L.halfL + L.gasketThick);
        }
        animGroup.add(flange);

        const gasket = makeMesh(`pipe_gasket_${tag}`, gasketGeo, matRubber);
        gasket.position.set(0, 0, sgn > 0 ? L.halfL - L.gasketThick : -L.halfL);
        animGroup.add(gasket);

        const collar = makeMesh(`pipe_sight_collar_${tag}`, collarGeo, matFlange);
        collar.position.set(0, 0, sgn > 0 ? L.sightHalfL - 0.006 * S : -L.sightHalfL - L.collarThick + 0.006 * S);
        animGroup.add(collar);

        for (let i = 0; i < flangeBolts; i++) {
            const ang = (i / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
            const bolt = makeMesh(`pipe_bolt_${tag}_${i + 1}`, boltGeo, matMachined);
            bolt.position.set(
                Math.cos(ang) * L.rBoltRing,
                Math.sin(ang) * L.rBoltRing,
                sgn * (L.halfL - L.gasketThick - L.flangeThick * 0.5)
            );
            bolt.rotation.z = ang;
            animGroup.add(bolt);
        }
    }
    barrelGeo.dispose();
    flangeGeo.dispose();
    gasketGeo.dispose();
    collarGeo.dispose();
    boltGeo.dispose();

    const glassGeo = makeLatheProfile([
        [L.rGlass, -L.sightHalfL - 0.004 * S],
        [L.rGlass, L.sightHalfL + 0.004 * S]
    ], 22);
    glassGeo.rotateX(Math.PI * 0.5);
    const sightGlass = markNamedPart(makeMesh('pipe_sight_glass', glassGeo, matGlass, false));
    sightGlass.renderOrder = 4;
    animGroup.add(sightGlass);
    glassGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rGlass * 0.64, 0.012 * S, 8, 18);
    const flowCore = markNamedPart(makeMesh('pipe_flow_core', coreRingGeo, matGlow, false));
    animGroup.add(flowCore);
    coreRingGeo.dispose();

    const guardGeo = makeRoundedBox(0.020 * S, 0.020 * S, L.sightHalfL * 2 + L.collarThick * 1.4, 0.005 * S, 1, 2.5);
    for (let g = 0; g < 4; g++) {
        const ang = (g * Math.PI) * 0.5 + Math.PI * 0.25;
        const guard = makeMesh(`pipe_sight_guard_${g + 1}`, guardGeo, matFlange);
        guard.position.set(Math.cos(ang) * (L.rCollar - 0.018 * S), Math.sin(ang) * (L.rCollar - 0.018 * S), 0);
        guard.rotation.z = ang;
        animGroup.add(guard);
    }
    guardGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.065 * S],
        [0.036 * S, -0.065 * S],
        [0.042 * S, -0.045 * S],
        [0.042 * S, 0.045 * S],
        [0.036 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pipe_impeller_hub', hubGeo, matMachined)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.11 * S, 0.004 * S, 1, 2.4);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5;
        const blade = makeMesh(`pipe_impeller_blade_${b + 1}`, bladeGeo, matMachined);
        blade.position.set(Math.cos(ang) * 0.064 * S, Math.sin(ang) * 0.064 * S, 0);
        blade.rotation.z = ang;
        blade.rotation.x = 0.36;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const clampRingGeo = new THREE.TorusGeometry(L.rPipe + 0.022 * S, 0.022 * S, 8, 20);
    const padGeo = makeRoundedBox(0.24 * S, 0.024 * S, 0.12 * S, 0.006 * S, 1, 2.5);
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.062 * S, 0.10 * S, 0.010 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const zPos = sgn * L.clampZ;
        const clampMesh = markNamedPart(makeMesh(`pipe_saddle_clamp_${tag}`, clampRingGeo, matFlange));
        clampMesh.position.set(0, 0, zPos);
        animGroup.add(clampMesh);

        const foot = makeMesh(`pipe_mount_foot_${tag}`, footGeo, matFlange);
        foot.position.set(0, -(L.rPipe + 0.052 * S), zPos);
        animGroup.add(foot);

        const pad = makeMesh(`pipe_rubber_pad_${tag}`, padGeo, matRubber);
        pad.position.set(0, -(L.rPipe + 0.088 * S), zPos);
        animGroup.add(pad);
    }
    clampRingGeo.dispose();
    padGeo.dispose();
    footGeo.dispose();

    const matFlowStencil = makeCanvasDecal('mat_pipe_flow_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(0, 0, w, 20);
        ctx2d.fillRect(0, h - 20, w, 20);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLOW >> 12 BAR', w * 0.5, h * 0.58, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

    const plateGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.22 * S, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`pipe_nameplate_${tag}`, plateGeo, matFlange);
        plate.position.set(sgn * (L.rPipe + 0.004 * S), 0.015 * S, L.clampZ * 0.55);
        animGroup.add(plate);
        mountSurfaceDecal(`pipe_stencil_${tag}`, plate, matFlowStencil, [0.19 * S, 0.058 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });
    }
    plateGeo.dispose();

    if (hasValveWheel) {
        const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.088 * S, 0],
            [0.088 * S, 0.036 * S],
            [0.062 * S, 0.068 * S],
            [0.056 * S, 0.155 * S],
            [0.068 * S, 0.175 * S],
            [0.044 * S, 0.195 * S],
            [0, 0.195 * S]
        ], 16));
        const bonnet = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matFlange));
        bonnet.position.set(0, L.rPipe - 0.018 * S, L.valveZ);
        animGroup.add(bonnet);
        bonnetGeo.dispose();

        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.020 * S, 0],
            [0.020 * S, 0.085 * S],
            [0, 0.085 * S]
        ], 10);
        const stem = makeMesh('pipe_valve_stem', stemGeo, matMachined);
        stem.position.set(0, L.rPipe + 0.165 * S, L.valveZ);
        animGroup.add(stem);
        stemGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveWheelY, L.valveZ], {
            role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 20);
        wheelRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('pipe_valve_rim', wheelRimGeo, matValve)));
        wheelRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5);
        const spoke1 = makeMesh('pipe_valve_spoke_1', spokeGeo, matValve);
        const spoke2 = makeMesh('pipe_valve_spoke_2', spokeGeo, matValve);
        spoke2.rotation.y = Math.PI * 0.5;
        valvePivot.add(spoke1, spoke2);
        spokeGeo.dispose();

        const nutGeo = makeLatheProfile([[0, -0.018 * S], [0.036 * S, -0.018 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]], 8);
        valvePivot.add(makeMesh('pipe_valve_locknut', nutGeo, matMachined));
        nutGeo.dispose();

        const gaugeStemGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.11 * S], [0, 0.11 * S]], 10);
        const gaugeStem = makeMesh('pipe_gauge_stem', gaugeStemGeo, matMachined);
        gaugeStem.position.set(0, L.rPipe - 0.015 * S, L.gaugeZ);
        animGroup.add(gaugeStem);
        gaugeStemGeo.dispose();

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.034 * S],
            [L.rGauge, -0.034 * S],
            [L.rGauge, 0.034 * S],
            [0, 0.034 * S]
        ], 18);
        gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('pipe_gauge_body', gaugeBodyGeo, matFlange));
        gaugeBody.position.set(0, L.rPipe + 0.145 * S, L.gaugeZ);
        animGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.011 * S, 8, 18);
        bezelGeo.rotateY(Math.PI * 0.5);
        const bezel = makeMesh('pipe_gauge_bezel', bezelGeo, matMachined);
        bezel.position.set(0.034 * S, L.rPipe + 0.145 * S, L.gaugeZ);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#181D24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#E04848';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.42, Math.PI * 1.9, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', cx, cy + 56, w * 0.5);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22);
            ctx2d.stroke();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('pipe_gauge_dial_decal', gaugeBody, matGaugeDial, [L.rGauge * 1.78, L.rGauge * 1.78], {
            face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const ledGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const led = makeMesh('pipe_status_led', ledGeo, matGlow, false);
        led.position.set(0, L.rPipe + 0.145 * S + L.rGauge + 0.014 * S, L.gaugeZ);
        animGroup.add(led);
        ledGeo.dispose();
    }

    addSocket('port_a', animGroup, [0, 0, -L.halfL], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.halfL], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider(animGroup, { name: 'col_pipe_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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