// Asset: riveted_iron_pipe | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'riveted_iron_pipe',
    name: 'Riveted Iron Pipe',
    pack: 'factory_pack',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pipe_port', 'tiling_wall'],
    sceneTags: ['industrial', 'machinery', 'modular', 'pipe', 'factory', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dark_iron', options: ['dark_iron', 'rusted_copper', 'factory_primer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeDiameter: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.56, step: 0.04 },
        flangeStyle: { type: 'select', group: 'style', default: 'heavy_bolted', options: ['heavy_bolted', 'smooth_collar', 'threaded_hub'] },
        hasStructuralBrace: { type: 'boolean', group: 'structure', default: true },
        hasPressureValve: { type: 'boolean', group: 'structure', default: false },
        valveSpinAngle: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 360.0, step: 15.0 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heavy Riveted Mainline', values: { colorway: 'dark_iron', accentColor: '', pipeDiameter: 0.44, flangeStyle: 'heavy_bolted', hasStructuralBrace: true, hasPressureValve: false, valveSpinAngle: 0.0, nightMode: false } },
        compact_min: { label: 'Bare Narrow Pipe', values: { colorway: 'dark_iron', accentColor: '', pipeDiameter: 0.32, flangeStyle: 'smooth_collar', hasStructuralBrace: false, hasPressureValve: false, valveSpinAngle: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Valve Station', values: { colorway: 'rusted_copper', accentColor: '', pipeDiameter: 0.56, flangeStyle: 'heavy_bolted', hasStructuralBrace: true, hasPressureValve: true, valveSpinAngle: 45.0, nightMode: false } },
        night_or_state: { label: 'Indicator Red Line', values: { colorway: 'dark_iron', accentColor: '#FF3B6B', pipeDiameter: 0.44, flangeStyle: 'threaded_hub', hasStructuralBrace: true, hasPressureValve: true, valveSpinAngle: 90.0, nightMode: true } },
        alt_silhouette: { label: 'Treated Primer Conduit', values: { colorway: 'factory_primer', accentColor: '#00E5FF', pipeDiameter: 0.48, flangeStyle: 'threaded_hub', hasStructuralBrace: false, hasPressureValve: true, valveSpinAngle: 180.0, nightMode: false } }
    },
    relatedAssets: ['golden_steam_turbine_gear', 'golden_dungeon_arch_wall', 'golden_spider_mech', 'golden_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dark_iron', 'rusted_copper', 'factory_primer'], 'dark_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeDiameter = clamp(options.pipeDiameter, 0.32, 0.56, 0.44);
    const flangeStyle = pick(options.flangeStyle, ['heavy_bolted', 'smooth_collar', 'threaded_hub'], 'heavy_bolted');
    const hasStructuralBrace = options.hasStructuralBrace !== undefined ? Boolean(options.hasStructuralBrace) : true;
    const hasPressureValve = options.hasPressureValve !== undefined ? Boolean(options.hasPressureValve) : false;
    const valveSpinAngle = clamp(options.valveSpinAngle, 0.0, 360.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pipeDiameter, flangeStyle, hasStructuralBrace, hasPressureValve, valveSpinAngle, nightMode });

    const PALETTES = {
        dark_iron: { metal: '#32363D', hardware: '#4A505A', base: '#22252C', glow: '#FF9E2C' },
        rusted_copper: { metal: '#9E6D55', hardware: '#5B4F48', base: '#1D1E22', glow: '#00E5FF' },
        factory_primer: { metal: '#B84E3C', hardware: '#3B4048', base: '#2A2D35', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.dark_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0, // Hard-locked modular width
        rPipe: pipeDiameter * 0.5,
        centerH: 0.55, // Height of pipe centerline from floor
        braceW: 0.38,
        braceH: 0.32,
        braceD: 0.28,
        flangeW: 0.12,
        rivetCount: 16
    });

    const matMetal = makeMat('mat_pipe_metal', 'primary_surface', { color: pal.metal, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88, microKind: 'panel_lines' });
    const matHardware = makeMat('mat_pipe_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matBase = makeMat('mat_pipe_base', 'stone_mineral', { color: pal.base, roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_pipe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dark_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_metal) matByName.mat_pipe_metal.color.set(p.metal);
        if (matByName.mat_pipe_hardware) matByName.mat_pipe_hardware.color.set(p.hardware);
        if (matByName.mat_pipe_glow) {
            matByName.mat_pipe_glow.color.set(g);
            setDayEmissive(matByName.mat_pipe_glow, g, 0.25);
            setNightEmissive(matByName.mat_pipe_glow, g, 1.45);
        }
    });

    // 1. Core Horizontal Pipe Cylinder
    // We construct the cylinder horizontally running from x = -1.0 to x = +1.0
    // Mating faces are strictly flat at x = -1.0 and x = +1.0 (no beveling/extrusion overhanging 2m width limit)
    const pipePoints = [
        [0, -1.000],
        [L.rPipe, -1.000],
        [L.rPipe, 1.000],
        [0, 1.000]
    ];
    const pipeGeo = makeLatheProfile(pipePoints, 16);
    pipeGeo.rotateZ(Math.PI * 0.5); // Align lathe profile axis along X-axis
    const pipeMesh = markNamedPart(makeMesh('pipe_conduit_body', bakeConvexEdgeHighlight(pipeGeo), matMetal));
    pipeMesh.position.set(0, L.centerH, 0);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    // 2. Structured Rivet Bands
    // Thick metal bands wrapping the pipe body with physical 1.5x chunky rivets
    const bandOffsets = [-0.58, 0, 0.58];
    const bandThick = 0.016;
    const bandW = 0.14;
    const bandGeo = makeLatheProfile([
        [L.rPipe, -bandW * 0.5],
        [L.rPipe + bandThick, -bandW * 0.5],
        [L.rPipe + bandThick, bandW * 0.5],
        [L.rPipe, bandW * 0.5]
    ], 16);
    bandGeo.rotateZ(Math.PI * 0.5);

    const rivetGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.006], [0.008, 0.010], [0, 0.010]], 8);
    rivetGeo.rotateX(Math.PI * 0.5); // Point rivet top outward (+Z)

    for (let b = 0; b < bandOffsets.length; b++) {
        const band = makeMesh(`pipe_rivet_band_${b + 1}`, bandGeo, matMetal);
        band.position.set(bandOffsets[b], L.centerH, 0);
        animGroup.add(band);

        // Place radial rivets around the band
        for (let r = 0; r < L.rivetCount; r++) {
            const angle = (r / L.rivetCount) * Math.PI * 2;
            const rX = bandOffsets[b];
            const rY = L.centerH + Math.sin(angle) * (L.rPipe + bandThick - 0.002);
            const rZ = Math.cos(angle) * (L.rPipe + bandThick - 0.002);

            const rivet = makeMesh(`pipe_band_${b + 1}_rivet_${r + 1}`, rivetGeo, matHardware);
            rivet.position.set(rX, rY, rZ);
            rivet.rotation.x = angle; // Rotate around X to point along normal vector
            animGroup.add(rivet);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // 3. Modular Tiling Flange Couplers (Placed slightly inboard of x = ±1.0 to avoid overlapping modular boundary)
    const portSgn = [-1, 1];
    let flangeGeo;
    if (flangeStyle === 'heavy_bolted') {
        flangeGeo = makeLatheProfile([
            [L.rPipe, -L.flangeW * 0.5],
            [L.rPipe + 0.08, -L.flangeW * 0.5],
            [L.rPipe + 0.08, L.flangeW * 0.5],
            [L.rPipe + 0.04, L.flangeW * 0.5],
            [L.rPipe + 0.04, L.flangeW * 0.5 + 0.03],
            [L.rPipe, L.flangeW * 0.5 + 0.03]
        ], 16);
    } else if (flangeStyle === 'smooth_collar') {
        flangeGeo = makeLatheProfile([
            [L.rPipe, -L.flangeW * 0.4],
            [L.rPipe + 0.05, -L.flangeW * 0.4],
            [L.rPipe + 0.05, L.flangeW * 0.4],
            [L.rPipe, L.flangeW * 0.4]
        ], 16);
    } else { // threaded_hub
        flangeGeo = makeLatheProfile([
            [L.rPipe, -L.flangeW * 0.6],
            [L.rPipe + 0.03, -L.flangeW * 0.6],
            [L.rPipe + 0.03, -L.flangeW * 0.2],
            [L.rPipe + 0.06, -L.flangeW * 0.2],
            [L.rPipe + 0.06, L.flangeW * 0.4],
            [L.rPipe + 0.02, L.flangeW * 0.4],
            [L.rPipe, L.flangeW * 0.4]
        ], 14);
    }
    flangeGeo.rotateZ(Math.PI * 0.5);

    const boltGeo = makeRoundedBox(0.022, 0.016, 0.022, 0.004, 1, 2.5);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of portSgn) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fX = sgn * (1.000 - L.flangeW * 0.5 - 0.002);
        const flange = markNamedPart(makeMesh(`pipe_flange_coupling_${tag}`, flangeGeo, matHardware));
        flange.position.set(fX, L.centerH, 0);
        animGroup.add(flange);

        // Bolted style gets 8 heavy coupling bolts around the flange perimeter
        if (flangeStyle === 'heavy_bolted') {
            for (let b = 0; b < 8; b++) {
                const angle = (b / 8) * Math.PI * 2;
                const bY = L.centerH + Math.sin(angle) * (L.rPipe + 0.05);
                const bZ = Math.cos(angle) * (L.rPipe + 0.05);

                const bolt = makeMesh(`pipe_flange_${tag}_bolt_${b + 1}`, boltGeo, matMetal);
                bolt.position.set(fX + sgn * 0.01, bY, bZ);
                flange.add(bolt);
            }
        }
    }
    flangeGeo.dispose();
    boltGeo.dispose();

    // 4. Structural Floor Base & Saddle Support Brace (Optional Structure Knob)
    if (hasStructuralBrace) {
        const baseSlab = markNamedPart(makeMesh(`pipe_concrete_brace_base`, makeRoundedBox(L.braceW, 0.06, L.braceD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['y'] }), matBase));
        baseSlab.position.set(0, 0.03, 0);
        animGroup.add(baseSlab);

        // Curved heavy supporting brace holding the pipe from underneath
        const bracePoints = [
            [-L.braceW * 0.4, 0],
            [-L.braceW * 0.4, L.braceH - 0.04],
            [-L.rPipe * 0.7, L.braceH - 0.01],
            [0, L.braceH - 0.005],
            [L.rPipe * 0.7, L.braceH - 0.01],
            [L.braceW * 0.4, L.braceH - 0.04],
            [L.braceW * 0.4, 0]
        ];
        const braceSaddleGeo = makeBeveledExtrude(bracePoints, L.braceD - 0.04, 0.012, { axis: 'z', cornerRadius: 0.012 });
        const supportBrace = markNamedPart(makeMesh('pipe_saddle_support', braceSaddleGeo, matMetal));
        supportBrace.position.set(0, 0.06, 0);
        animGroup.add(supportBrace);
        braceSaddleGeo.dispose();

        // Heavy tension strap passing over the top of the pipe to bolt it down
        const strapPoints = [];
        const strapR = L.rPipe + 0.008;
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
            const angle = Math.PI - (i / steps) * Math.PI; // Arch from left to right over the top hemisphere
            strapPoints.push([Math.cos(angle) * strapR, Math.sin(angle) * strapR, 0]);
        }
        const strapGeo = makeLatheProfile([
            [strapR, -0.04],
            [strapR + 0.012, -0.04],
            [strapR + 0.012, 0.04],
            [strapR, 0.04]
        ], 16, null, 15);
        strapGeo.rotateZ(Math.PI * 0.5);
        const topStrap = makeMesh('pipe_saddle_tension_strap', strapGeo, matMetal);
        topStrap.position.set(0, L.centerH, 0);
        animGroup.add(topStrap);
        strapGeo.dispose();

        // Left and right mounting brackets/bolts holding the tension strap down
        const strapBracketGeo = makeRoundedBox(0.06, 0.03, 0.10, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bracket = makeMesh(`pipe_strap_bracket_${sideTag}`, strapBracketGeo, matHardware);
            bracket.position.set(sgn * (L.rPipe + 0.024), L.centerH - 0.02, 0);
            animGroup.add(bracket);
        }
        strapBracketGeo.dispose();
    }

    // 5. Steam Pressure Valve Assembly (Optional Structure/State Knobs)
    if (hasPressureValve) {
        // T-junction pipe hub riser extending upwards from the pipe
        const riserW = 0.16;
        const riserGeo = makeLatheProfile([
            [0, L.rPipe],
            [L.rPipe * 0.6, L.rPipe],
            [L.rPipe * 0.6, L.rPipe + 0.18],
            [0, L.rPipe + 0.18]
        ], 12);
        riserGeo.rotateX(Math.PI * 0.5); // Align vertical
        const riser = markNamedPart(makeMesh('pipe_valve_riser_hub', riserGeo, matMetal));
        riser.position.set(0, L.centerH, 0);
        animGroup.add(riser);
        riserGeo.dispose();

        // Valve mounting neck collar flange
        const valveBaseY = L.centerH + L.rPipe + 0.18;
        const neckCollarGeo = makeLatheProfile([
            [L.rPipe * 0.5, 0],
            [L.rPipe * 0.72, 0],
            [L.rPipe * 0.72, 0.038],
            [L.rPipe * 0.5, 0.038]
        ], 12);
        neckCollarGeo.rotateX(Math.PI * 0.5);
        const neckCollar = makeMesh('pipe_valve_neck_collar', neckCollarGeo, matHardware);
        neckCollar.position.set(0, valveBaseY, 0);
        animGroup.add(neckCollar);
        neckCollarGeo.dispose();

        // Pressure gauge indicator dome adjacent to the valve
        const indicator = makeMesh('pipe_pressure_beacon', new THREE.SphereGeometry(0.046, 10, 8), matGlow, false);
        indicator.position.set(0, valveBaseY + 0.05, 0);
        animGroup.add(indicator);

        // Articulated turning valve pivot
        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, valveBaseY + 0.04, 0], {
            role: 'valve_wheel', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const valveOff = makeOffsetGroup(valvePivot, 'valve_rotation_offset', { rot: [0, (valveSpinAngle * Math.PI) / 180, 0] });

        // Wheel rim of the hand valve
        const valveRimR = 0.22;
        const valveRimThick = 0.024;
        const rimGeo = new THREE.TorusGeometry(valveRimR, valveRimThick, 6, 16);
        rimGeo.rotateX(Math.PI * 0.5); // Align flat horizontally
        const valveRim = makeMesh('pipe_valve_wheel_rim', rimGeo, matHardware);
        valveRim.position.set(0, 0.03, 0);
        valveOff.add(valveRim);
        rimGeo.dispose();

        // Standard 4-spoke structural wheel center
        const spokeGeo = makeRoundedBox(valveRimR * 2 - 0.02, 0.02, 0.02, 0.004, 1, 2.5);
        const spoke1 = makeMesh('pipe_valve_spoke_x', spokeGeo, matMetal);
        spoke1.position.set(0, 0.03, 0);
        const spoke2 = makeMesh('pipe_valve_spoke_z', spokeGeo, matMetal);
        spoke2.position.set(0, 0.03, 0);
        spoke2.rotation.y = Math.PI * 0.5;
        valveOff.add(spoke1, spoke2);
        spokeGeo.dispose();

        const hubCapGeo = makeLatheProfile([[0, 0], [0.04, 0], [0.03, 0.04], [0, 0.04]], 10);
        hubCapGeo.rotateX(Math.PI * 0.5);
        const hubCap = makeMesh('pipe_valve_hub_cap', hubCapGeo, matHardware);
        hubCap.position.set(0, 0.03, 0);
        valveOff.add(hubCap);
        hubCapGeo.dispose();
    }

    // 6. Seamless Grid Sockets (Align strictly to the tile boundaries for seamless piping)
    addSocket('snap_left', animGroup, [-1.000, L.centerH, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.000, L.centerH, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    // 7. Physics Colliders
    addAutoCollider(animGroup, { name: 'col_pipe_conduit', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}