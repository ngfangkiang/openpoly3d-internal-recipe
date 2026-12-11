// Asset: aerospike_rocket_nozzle | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'aerospike_rocket_nozzle',
    name: 'Aerospike Rocket Nozzle',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['aerospike', 'rocket', 'nozzle', 'thruster', 'engine', 'space', 'propulsion', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_cryo', options: ['copper_cryo', 'titanium_flight', 'orbital_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        combustorCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        spikeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasTurbopump: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Copper Cryo Test Stand',
            values: { colorway: 'copper_cryo', accentColor: '', combustorCount: 12, spikeLength: 1.0, hasTurbopump: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Truncated Plug',
            values: { colorway: 'titanium_flight', accentColor: '', combustorCount: 8, spikeLength: 0.8, hasTurbopump: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital 16-Cell',
            values: { colorway: 'orbital_ceramic', accentColor: '', combustorCount: 16, spikeLength: 1.25, hasTurbopump: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Hot-Fire Ignition',
            values: { colorway: 'copper_cryo', accentColor: '#00E5FF', combustorCount: 12, spikeLength: 1.05, hasTurbopump: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Titanium Flight Core',
            values: { colorway: 'titanium_flight', accentColor: '#FF9E2C', combustorCount: 14, spikeLength: 1.15, hasTurbopump: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryogenic_fuel_tank', 'orbital_gantry_crane', 'ion_thruster_pod', 'launch_telemetry_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_cryo', 'titanium_flight', 'orbital_ceramic'], 'copper_cryo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const combustorCount = clampInt(options.combustorCount, 8, 16, 12);
    const spikeLength = clamp(options.spikeLength, 0.8, 1.25, 1.0);
    const hasTurbopump = options.hasTurbopump !== undefined ? Boolean(options.hasTurbopump) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, combustorCount, spikeLength, hasTurbopump, nightMode, scale: S });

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
        copper_cryo: {
            spike: '#C97B4B',
            frame: '#3A414A',
            pipes: '#B8C4D0',
            rotor: '#D4A24C',
            plinth: '#262B34',
            rubber: '#1E222A',
            glow: '#00E5FF'
        },
        titanium_flight: {
            spike: '#8E9AA8',
            frame: '#2E343E',
            pipes: '#DCE4EC',
            rotor: '#D4A24C',
            plinth: '#22262E',
            rubber: '#1B1F26',
            glow: '#FF9E2C'
        },
        orbital_ceramic: {
            spike: '#525B68',
            frame: '#DCE4EC',
            pipes: '#B8C4D0',
            rotor: '#D4A24C',
            plinth: '#2A303A',
            rubber: '#20242C',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_cryo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spikeH = 0.72 * spikeLength * S;
    const plinthH = 0.16 * S;
    const deflectorH = 0.13 * S;
    const spikeTipY = plinthH + deflectorH + 0.16 * S;
    const throatY = spikeTipY + spikeH;
    const collarY = throatY + 0.14 * S;
    const domeBaseY = collarY + 0.10 * S;
    const portY = domeBaseY + 0.18 * S;
    const impellerY = domeBaseY + 0.36 * S;

    const L = strictLayout({
        S,
        combustorCount,
        spikeLength,
        hasTurbopump,
        plinthH,
        deflectorH,
        rPlinthBot: 0.76 * S,
        rPlinthTop: 0.70 * S,
        spikeH,
        spikeTipY,
        throatY,
        collarY,
        domeBaseY,
        portY,
        impellerY,
        rSpikeTop: 0.405 * S,
        rSpikeTip: 0.088 * S,
        rCollarOuter: 0.56 * S,
        rCollarInner: 0.43 * S,
        rDome: 0.40 * S,
        rShroud: 0.25 * S,
        rRotor: 0.205 * S,
        rValve: 0.14 * S
    });

    const matPlinth = makeMat('mat_aero_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_aero_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.80,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matFrame = makeMat('mat_aero_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matSpike = makeMat('mat_aero_spike', 'primary_surface', {
        color: pal.spike,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matPipes = makeMat('mat_aero_pipes', 'metal_hardware', {
        color: pal.pipes,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_aero_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matValveGear = makeMat('mat_aero_valve_gear', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_aero_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_cryo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aero_spike) matByName.mat_aero_spike.color.set(p.spike);
        if (matByName.mat_aero_frame) matByName.mat_aero_frame.color.set(p.frame);
        if (matByName.mat_aero_pipes) matByName.mat_aero_pipes.color.set(p.pipes);
        if (matByName.mat_aero_rotor) matByName.mat_aero_rotor.color.set(p.rotor);
        if (matByName.mat_aero_valve_gear) matByName.mat_aero_valve_gear.color.set(p.rotor);
        if (matByName.mat_aero_plinth) matByName.mat_aero_plinth.color.set(p.plinth);
        if (matByName.mat_aero_glow) {
            matByName.mat_aero_glow.color.set(g);
            setDayEmissive(matByName.mat_aero_glow, g, 0.28);
            setNightEmissive(matByName.mat_aero_glow, g, 1.65);
        }
    });

    const segMed = lodSeg(24, 14);
    const segSm = lodSeg(14, 8);

    // 1. Blast Test Plinth & Conical Flame Deflector
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.65],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], segMed));
    const plinthMesh = markNamedPart(makeMesh('aero_blast_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const deflectorGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [0.42 * S, L.plinthH - 0.015 * S],
        [0.34 * S, L.plinthH + 0.03 * S],
        [0.14 * S, L.plinthH + L.deflectorH * 0.72],
        [0.045 * S, L.plinthH + L.deflectorH],
        [0, L.plinthH + L.deflectorH]
    ], segMed);
    const deflectorMesh = markNamedPart(makeMesh('aero_flame_deflector', deflectorGeo, matFrame));
    animGroup.add(deflectorMesh);
    deflectorGeo.dispose();

    // 2. 4-Leg Test Stand Gantry Frame + Foot Pads + Mid-Brace Ring
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const footPadGeo = makeRoundedBox(0.18 * S, 0.055 * S, 0.18 * S, 0.014 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    const clampGeo = makeRoundedBox(0.13 * S, 0.14 * S, 0.13 * S, 0.016 * S, 2, 2.4);

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rFoot = 0.59 * S;
        const rTop = L.rCollarOuter - 0.03 * S;

        const pad = makeMesh(`aero_gantry_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(ca * rFoot, L.plinthH + 0.02 * S, sa * rFoot);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        const bolt = makeMesh(`aero_gantry_bolt_${i + 1}`, boltGeo, matPipes);
        bolt.position.set(ca * (rFoot + 0.06 * S), L.plinthH + 0.042 * S, sa * (rFoot + 0.06 * S));
        animGroup.add(bolt);

        makeStrutBetween(
            `aero_gantry_leg_${i + 1}`,
            [ca * rFoot, L.plinthH + 0.02 * S, sa * rFoot],
            [ca * rTop, L.collarY, sa * rTop],
            [0.044 * S, 0.036 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );

        const clamp = makeMesh(`aero_collar_clamp_${i + 1}`, clampGeo, matPipes);
        clamp.position.set(ca * (L.rCollarOuter - 0.01 * S), L.collarY, sa * (L.rCollarOuter - 0.01 * S));
        clamp.rotation.y = -ang;
        animGroup.add(clamp);
    }
    footPadGeo.dispose();
    boltGeo.dispose();
    clampGeo.dispose();

    const midBraceY = L.plinthH + (L.collarY - L.plinthH) * 0.42;
    const rMidBrace = 0.59 * S - (0.59 - 0.53) * 0.42 * S;
    const braceRingGeo = new THREE.TorusGeometry(rMidBrace, 0.024 * S, 8, segMed);
    braceRingGeo.rotateX(Math.PI * 0.5);
    const braceRing = markNamedPart(makeMesh('aero_gantry_brace_ring', braceRingGeo, matFrame));
    braceRing.position.set(0, midBraceY, 0);
    animGroup.add(braceRing);
    braceRingGeo.dispose();

    // 3. Concave Parabolic Aerospike Plug (Central Spike) + Base-Bleed Core
    const spikePts = [[0, L.spikeTipY]];
    const spikeSteps = 12;
    for (let s = 0; s <= spikeSteps; s++) {
        const t = s / spikeSteps;
        const y = L.spikeTipY + t * (L.spikeH + 0.06 * S);
        const r = L.rSpikeTip + (L.rSpikeTop - L.rSpikeTip) * Math.pow(t, 1.85);
        spikePts.push([r, y]);
    }
    spikePts.push([0, L.throatY + 0.06 * S]);
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile(spikePts, segMed));
    const spikeMesh = markNamedPart(makeMesh('aero_parabolic_spike', spikeGeo, matSpike));
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    const baseBleedGeo = makeLatheProfile([
        [0, L.spikeTipY - 0.008 * S],
        [L.rSpikeTip * 0.62, L.spikeTipY - 0.008 * S],
        [L.rSpikeTip * 0.68, L.spikeTipY + 0.012 * S],
        [0, L.spikeTipY + 0.012 * S]
    ], segSm);
    const baseBleed = markNamedPart(makeMesh('aero_base_bleed_core', baseBleedGeo, matGlow, false));
    animGroup.add(baseBleed);
    baseBleedGeo.dispose();

    // 4. Toroidal Combustion Cowl, Structural Thrust Collar & Throat Glow Ring
    const cowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.throatY + 0.02 * S],
        [L.rSpikeTop + 0.02 * S, L.throatY - 0.04 * S],
        [L.rCollarOuter - 0.05 * S, L.throatY - 0.01 * S],
        [L.rCollarOuter, L.collarY - 0.07 * S],
        [L.rCollarOuter, L.collarY + 0.08 * S],
        [L.rCollarInner + 0.02 * S, L.domeBaseY + 0.02 * S],
        [0, L.domeBaseY + 0.02 * S]
    ], segMed));
    const cowlMesh = markNamedPart(makeMesh('aero_thrust_collar', cowlGeo, matFrame));
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    const throatGlowGeo = new THREE.TorusGeometry(L.rSpikeTop + 0.016 * S, 0.018 * S, 8, segMed);
    throatGlowGeo.rotateX(Math.PI * 0.5);
    const throatGlow = markNamedPart(makeMesh('aero_throat_igniter_ring', throatGlowGeo, matGlow, false));
    throatGlow.position.set(0, L.throatY - 0.022 * S, 0);
    animGroup.add(throatGlow);
    throatGlowGeo.dispose();

    // 5. Segmented Toroidal Combustor Thruster Cells
    const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.19 * S, 0.125 * S, 0.02 * S, 2, 2.4));
    const capGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.044 * S, 0.04 * S],
        [0.032 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 10);
    for (let c = 0; c < L.combustorCount; c++) {
        const ang = (c / L.combustorCount) * Math.PI * 2;
        const rCell = L.rCollarOuter - 0.035 * S;
        const cell = makeMesh(`aero_combustor_cell_${c + 1}`, cellGeo, matSpike);
        cell.position.set(Math.cos(ang) * rCell, L.collarY + 0.02 * S, Math.sin(ang) * rCell);
        cell.rotation.y = -ang;
        animGroup.add(cell);

        const cap = makeMesh(`aero_injector_cap_${c + 1}`, capGeo, matPipes);
        cap.position.set(Math.cos(ang) * rCell, L.collarY + 0.105 * S, Math.sin(ang) * rCell);
        animGroup.add(cap);
    }
    cellGeo.dispose();
    capGeo.dispose();

    // 6. Upper Propellant Manifold Dome & Impeller Shroud
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.domeBaseY - 0.02 * S],
        [L.rDome, L.domeBaseY - 0.02 * S],
        [L.rDome, L.domeBaseY + 0.22 * S],
        [L.rDome * 0.86, L.domeBaseY + 0.30 * S],
        [L.rShroud + 0.03 * S, L.impellerY + 0.05 * S],
        [L.rShroud, L.impellerY + 0.05 * S],
        [L.rShroud, L.impellerY - 0.06 * S],
        [0, L.impellerY - 0.06 * S]
    ], segMed));
    const domeMesh = markNamedPart(makeMesh('aero_manifold_dome', domeGeo, matFrame));
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const shroudLipGeo = new THREE.TorusGeometry(L.rShroud + 0.015 * S, 0.022 * S, 8, segMed);
    shroudLipGeo.rotateX(Math.PI * 0.5);
    const shroudLip = markNamedPart(makeMesh('aero_impeller_shroud_lip', shroudLipGeo, matPipes));
    shroudLip.position.set(0, L.impellerY + 0.055 * S, 0);
    animGroup.add(shroudLip);
    shroudLipGeo.dispose();

    // 7. Continuous Rotary Cryogenic Turbopump Inducer Rotor (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.impellerY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubConeGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.088 * S, -0.06 * S],
        [0.082 * S, 0.02 * S],
        [0.036 * S, 0.11 * S],
        [0, 0.13 * S]
    ], segSm);
    rotorPivot.add(markNamedPart(makeMesh('aero_rotor_hub_cone', hubConeGeo, matRotor)));
    hubConeGeo.dispose();

    const bladeGeo = makeRoundedBox(0.12 * S, 0.065 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    const bladeCount = 8;
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const blade = makeMesh(`aero_impeller_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * 0.125 * S, 0.01 * S, Math.sin(ang) * 0.125 * S);
        blade.rotation.set(0.45, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 8. Side Cryogenic Intake Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.036 * S],
        [0.105 * S, 0.036 * S],
        [0.105 * S, 0.18 * S],
        [0, 0.18 * S]
    ], segSm);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`aero_cryo_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matPipes));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDome - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 9. Front (+Z) Cryo Telemetry Console, Circular Pressure Gauge & Status Beacon
    const consoleBox = markNamedPart(makeMesh(
        'aero_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.16 * S, 0.022 * S, 2, 2.4)),
        matFrame
    ));
    consoleBox.position.set(0, midBraceY + 0.08 * S, rMidBrace + 0.04 * S);
    animGroup.add(consoleBox);

    makeStrutBetween(
        'aero_console_mount_strut',
        [0, midBraceY, rMidBrace - 0.02 * S],
        [0, midBraceY + 0.06 * S, rMidBrace + 0.04 * S],
        0.028 * S,
        matPipes,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const matGauge = makeCanvasDecal('mat_aero_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF3B6B' : '#9EB0C4';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.5 + Math.sin(a) * h * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('aero_pressure_gauge_decal', consoleBox, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.084 * S, 0.012 * S, 8, 18);
    const gaugeRim = makeMesh('aero_gauge_bezel', gaugeRimGeo, matPipes);
    gaugeRim.position.set(0, midBraceY + 0.08 * S, rMidBrace + 0.122 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const beaconBase = makeMesh(
        'aero_beacon_base',
        makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.025 * S], [0.036 * S, 0.04 * S], [0, 0.04 * S]], 10),
        matPipes
    );
    beaconBase.position.set(0.08 * S, midBraceY + 0.195 * S, rMidBrace + 0.04 * S);
    const beaconDome = markNamedPart(makeMesh('aero_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false));
    beaconDome.position.set(0.08 * S, midBraceY + 0.24 * S, rMidBrace + 0.04 * S);
    animGroup.add(beaconBase, beaconDome);

    // 10. Rear (-Z) Heat-Exchanger Cooling Fin Bank & Purge Umbilical (Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.34 * S, 0.024 * S, 0.08 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`aero_rear_cooling_fin_${f + 1}`, finGeo, matPipes);
        fin.position.set(0, L.domeBaseY + 0.05 * S + f * 0.062 * S, -(L.rDome + 0.018 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const purgeLoopGeo = makeTaperedTube([
        [-0.14 * S, L.domeBaseY + 0.18 * S, -(L.rDome - 0.02 * S)],
        [-0.18 * S, L.collarY + 0.04 * S, -(L.rCollarOuter + 0.04 * S)],
        [0, L.collarY - 0.14 * S, -(L.rCollarOuter + 0.05 * S)],
        [0.18 * S, L.collarY + 0.04 * S, -(L.rCollarOuter + 0.04 * S)],
        [0.14 * S, L.domeBaseY + 0.18 * S, -(L.rDome - 0.02 * S)]
    ], 0.026 * S, 16, 8);
    animGroup.add(makeMesh('aero_rear_purge_duct', purgeLoopGeo, matPipes));
    purgeLoopGeo.dispose();

    // 11. Asymmetric Side Cryogenic Turbopump Preburner & Valve Wheel (hasTurbopump)
    if (L.hasTurbopump) {
        const podX = L.rCollarOuter + 0.12 * S;
        const podZ = 0.22 * S;
        const podBotY = L.collarY - 0.16 * S;
        const podTopY = L.domeBaseY + 0.28 * S;

        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, podBotY],
            [0.11 * S, podBotY],
            [0.135 * S, podBotY + 0.04 * S],
            [0.135 * S, podTopY - 0.05 * S],
            [0.105 * S, podTopY],
            [0, podTopY]
        ], segSm));
        const podMesh = markNamedPart(makeMesh('aero_turbopump_preburner', podGeo, matSpike));
        podMesh.position.set(podX, 0, podZ);
        animGroup.add(podMesh);
        podGeo.dispose();

        makeStrutBetween(
            'aero_preburner_mount_top',
            [L.rDome - 0.02 * S, L.domeBaseY + 0.16 * S, 0.10 * S],
            [podX, L.domeBaseY + 0.16 * S, podZ],
            0.03 * S,
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'aero_preburner_mount_bot',
            [L.rCollarOuter - 0.04 * S, L.collarY - 0.04 * S, 0.12 * S],
            [podX, L.collarY - 0.04 * S, podZ],
            0.032 * S,
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const feedPipeGeo = makeTaperedTube([
            [podX, podTopY - 0.02 * S, podZ],
            [podX - 0.04 * S, podTopY + 0.11 * S, podZ * 0.72],
            [L.rDome * 0.78, L.domeBaseY + 0.26 * S, 0.06 * S]
        ], 0.036 * S, 12, 8);
        animGroup.add(makeMesh('aero_lox_feed_pipe', feedPipeGeo, matPipes));
        feedPipeGeo.dispose();

        const bypassPipeGeo = makeTaperedTube([
            [podX, podBotY + 0.04 * S, podZ],
            [podX - 0.05 * S, podBotY - 0.08 * S, podZ * 0.9],
            [L.rCollarOuter - 0.06 * S, L.throatY + 0.05 * S, 0.16 * S]
        ], 0.032 * S, 12, 8);
        animGroup.add(makeMesh('aero_combustor_feed_pipe', bypassPipeGeo, matPipes));
        bypassPipeGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [podX, L.collarY + 0.06 * S, podZ + 0.16 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
        valvePivot.add(markNamedPart(makeMesh('aero_cryo_valve_rim', valveRimGeo, matValveGear)));
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.02 * S, 0.02 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('aero_cryo_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('aero_cryo_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const stemGeo = makeLatheProfile([[0, -0.07 * S], [0.036 * S, -0.07 * S], [0.036 * S, 0.025 * S], [0, 0.025 * S]], 10);
        stemGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('aero_cryo_valve_hub', stemGeo, matPipes));
        stemGeo.dispose();
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rDome + 0.16 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDome + 0.16 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.spikeTipY, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(plinthMesh, { name: 'col_aero_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_aero_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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