// Asset: gimbal_rocket_engine | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (2-Axis TVC Gimbal + Turbopump Rotor)
export const meta = {
    id: 'gimbal_rocket_engine',
    name: 'Gimbal Rocket Engine',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'tvc_gimbal'],
    sceneTags: ['rocket', 'engine', 'gimbal', 'thruster', 'aerospace', 'space', 'machinery', 'turbopump'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'methalox_copper', 'apollo_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasTurbopump: { type: 'boolean', group: 'structure', default: true },
        hasThermalShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Titanium Flight Spec', values: { colorway: 'orbital_titanium', accentColor: '', nozzleLength: 1.0, hasTurbopump: true, hasThermalShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sea-Level Core', values: { colorway: 'methalox_copper', accentColor: '', nozzleLength: 0.8, hasTurbopump: false, hasThermalShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vacuum Bell Heavy Spec', values: { colorway: 'apollo_gold', accentColor: '', nozzleLength: 1.25, hasTurbopump: true, hasThermalShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Static-Fire Hot Test', values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', nozzleLength: 1.05, hasTurbopump: true, hasThermalShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Copper Testbed', values: { colorway: 'methalox_copper', accentColor: '#FF9E2C', nozzleLength: 1.15, hasTurbopump: true, hasThermalShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_cryo_tank', 'launch_gantry_arm', 'rcs_thruster_quad', 'turbopump_manifold_skid'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'methalox_copper', 'apollo_gold'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleLength = clamp(options.nozzleLength, 0.8, 1.25, 1.0);
    const hasTurbopump = options.hasTurbopump !== undefined ? Boolean(options.hasTurbopump) : true;
    const hasThermalShield = options.hasThermalShield !== undefined ? Boolean(options.hasThermalShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleLength, hasTurbopump, hasThermalShield, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: { frame: '#363E4A', nozzle: '#8C99A8', chamber: '#B8784A', foil: '#D4A24C', base: '#262B34', glow: '#00E5FF' },
        methalox_copper: { frame: '#2E3540', nozzle: '#6E7784', chamber: '#C46D42', foil: '#DCE4EC', base: '#22262E', glow: '#FF9E2C' },
        apollo_gold: { frame: '#3C424C', nozzle: '#9DA8B4', chamber: '#9E6838', foil: '#E0B24C', base: '#2A2E36', glow: '#FF7A2F' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bellSpan = 0.82 * nozzleLength * S;
    const L = strictLayout({
        S,
        nozzleLength,
        baseW: 1.54 * S,
        baseH: 0.16 * S,
        baseD: 1.54 * S,
        deflectorH: 0.22 * S,
        thrustRingY: (1.68 + 0.82 * (nozzleLength - 1.0)) * S,
        gimbalY: (1.62 + 0.82 * (nozzleLength - 1.0)) * S,
        rThrustRing: 0.66 * S,
        rThrustBore: 0.40 * S,
        rChamber: 0.24 * S,
        rThroat: 0.145 * S,
        rNozzleExit: (0.35 + 0.08 * (nozzleLength - 1.0)) * S,
        throatLocalY: -0.34 * S,
        nozzleExitLocalY: -(0.34 * S + bellSpan),
        bellSpan,
        rImpeller: 0.115 * S,
        rGauge: 0.105 * S
    });

    const matBase = makeMat('mat_eng_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matFrame = makeMat('mat_eng_frame', 'metal_hardware', { color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matNozzle = makeMat('mat_eng_nozzle', 'primary_surface', { color: pal.nozzle, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matChamber = makeMat('mat_eng_chamber', 'secondary_trim', { color: pal.chamber, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoil = makeMat('mat_eng_foil', 'cloth_accent', { color: pal.foil, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, microKind: 'cloth_fold' });
    const matChrome = makeMat('mat_eng_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matImpeller = makeMat('mat_eng_impeller', 'metal_hardware', { color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matRubber = makeMat('mat_eng_rubber', 'secondary_trim', { color: '#242830', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_eng_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eng_frame) matByName.mat_eng_frame.color.set(p.frame);
        if (matByName.mat_eng_nozzle) matByName.mat_eng_nozzle.color.set(p.nozzle);
        if (matByName.mat_eng_chamber) matByName.mat_eng_chamber.color.set(p.chamber);
        if (matByName.mat_eng_foil) matByName.mat_eng_foil.color.set(p.foil);
        if (matByName.mat_eng_base) matByName.mat_eng_base.color.set(p.base);
        if (matByName.mat_eng_glow) {
            matByName.mat_eng_glow.color.set(g);
            setDayEmissive(matByName.mat_eng_glow, g, 0.28);
            setNightEmissive(matByName.mat_eng_glow, g, 1.85);
        }
    });

    // 1. Static-Fire Test Stand Base & Blast Deflector
    const baseSlab = markNamedPart(makeMesh('eng_test_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.03 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`eng_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * 0.62 * S, L.baseH + 0.016 * S, sz * 0.62 * S);
            animGroup.add(pad);
            const bolt = makeMesh(`eng_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.68 * S, L.baseH + 0.032 * S, sz * 0.68 * S);
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const deflectorGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.42 * S, 0.045 * S],
        [0.32 * S, 0.075 * S],
        [0.14 * S, 0.16 * S],
        [0.04 * S, L.deflectorH],
        [0, L.deflectorH]
    ], 16);
    const deflector = markNamedPart(makeMesh('eng_blast_deflector', deflectorGeo, matFrame));
    deflector.position.set(0, L.baseH - 0.012 * S, 0);
    animGroup.add(deflector);
    deflectorGeo.dispose();

    const matStencil = makeCanvasDecal('mat_eng_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 26);
            ctx2d.lineTo(i * 48 - 34, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TVC-09 STATIC STAND', w * 0.5, h * 0.74, w * 0.90);
    }, { width: 512, height: 128, transparent: false, roughness: 0.45 });
    mountSurfaceDecal('eng_base_stencil_front', baseSlab, matStencil, [0.56 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    mountSurfaceDecal('eng_base_stencil_rear', baseSlab, matStencil, [0.56 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 2. 4-Post Gantry Thrust Frame & Upper Thrust Ring
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rThrustRing, Math.sin(a) * L.rThrustRing]);
    }
    const boreHole = [];
    for (let i = 0; i < 16; i++) {
        const a = -(i / 16) * Math.PI * 2;
        boreHole.push([Math.cos(a) * L.rThrustBore, Math.sin(a) * L.rThrustBore]);
    }
    const thrustRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.14 * S, 0.018 * S, { axis: 'y', bevelSegments: 2, holes: [boreHole] }));
    const thrustRing = markNamedPart(makeMesh('eng_thrust_ring', thrustRingGeo, matFrame));
    thrustRing.position.set(0, L.thrustRingY, 0);
    animGroup.add(thrustRing);
    thrustRingGeo.dispose();

    const ringBoltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0, 0.026 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rB = 0.53 * S;
        const rb = makeMesh(`eng_ring_bolt_${i + 1}`, ringBoltGeo, matChrome);
        rb.position.set(Math.cos(a) * rB, L.thrustRingY + 0.068 * S, Math.sin(a) * rB);
        animGroup.add(rb);
    }
    ringBoltGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const legName = `eng_gantry_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                legName,
                [sx * 0.62 * S, L.baseH + 0.01 * S, sz * 0.62 * S],
                [sx * 0.44 * S, L.thrustRingY - 0.02 * S, sz * 0.44 * S],
                [0.052 * S, 0.042 * S],
                matFrame,
                { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    makeStrutBetween('eng_cross_brace_rear', [-0.55 * S, L.baseH + 0.58 * S, -0.55 * S], [0.55 * S, L.baseH + 0.58 * S, -0.55 * S], 0.028 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

    // Telemetry Control Box + Circular Pressure Gauge + Status Beacon
    const consoleBox = markNamedPart(makeMesh('eng_telemetry_box', makeRecessedPanel(0.32 * S, 0.28 * S, 0.16 * S, 0.026 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' }), matFrame));
    consoleBox.position.set(-0.56 * S, L.baseH + 0.36 * S, 0.52 * S);
    animGroup.add(consoleBox);
    makeStrutBetween('eng_telemetry_mount', [-0.56 * S, L.baseH + 0.01 * S, 0.52 * S], [-0.56 * S, L.baseH + 0.24 * S, 0.52 * S], 0.032 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

    const gaugeDialGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.032 * S], [L.rGauge * 0.94, 0.038 * S], [0, 0.038 * S]], 16);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeDial = markNamedPart(makeMesh('eng_pressure_dial', gaugeDialGeo, matChrome));
    gaugeDial.position.set(-0.56 * S, L.baseH + 0.36 * S, 0.588 * S);
    animGroup.add(gaugeDial);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_eng_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.42);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('eng_pressure_gauge_face', gaugeDial, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const beaconBase = makeMesh('eng_beacon_base', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.04 * S], [0.044 * S, 0.06 * S], [0, 0.06 * S]], 10), matFrame);
    beaconBase.position.set(0.46 * S, L.thrustRingY + 0.065 * S, -0.32 * S);
    const beaconDome = makeMesh('eng_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.46 * S, L.thrustRingY + 0.13 * S, -0.32 * S);
    animGroup.add(beaconBase, beaconDome);

    // Upper Propellant Inlet Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S], [0.095 * S, 0.036 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]], 12);
    for (const sgn of [-1, 1]) {
        const inlet = makeMesh(`eng_inlet_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        inlet.rotation.z = -sgn * Math.PI * 0.5;
        inlet.position.set(sgn * 0.58 * S, L.thrustRingY, 0);
        animGroup.add(inlet);
    }
    flangeGeo.dispose();

    // 3. 2-Axis Gimbal Mechanism (ring_outer_pivot -> ring_inner_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'gimbal_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
    }));
    const outerGimbalGeo = new THREE.TorusGeometry(0.34 * S, 0.036 * S, 10, 24);
    outerGimbalGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('eng_gimbal_outer_ring', outerGimbalGeo, matChrome)));
    outerGimbalGeo.dispose();

    const trunnionGeo = makeLatheProfile([[0, -0.09 * S], [0.032 * S, -0.09 * S], [0.032 * S, 0.09 * S], [0, 0.09 * S]], 10);
    trunnionGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`eng_gimbal_trunnion_x_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matFrame);
        pin.position.set(sx * 0.37 * S, 0, 0);
        ringOuterPivot.add(pin);
    }
    trunnionGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'gimbal_roll', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    }));

    const pinZGeo = makeLatheProfile([[0, -0.07 * S], [0.028 * S, -0.07 * S], [0.028 * S, 0.07 * S], [0, 0.07 * S]], 10);
    pinZGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const pinZ = makeMesh(`eng_gimbal_trunnion_z_${sz > 0 ? 'f' : 'b'}`, pinZGeo, matChrome);
        pinZ.position.set(0, 0, sz * 0.30 * S);
        ringInnerPivot.add(pinZ);
    }
    pinZGeo.dispose();

    // 4. Gimbaled Rocket Engine: Injector Dome, Chamber, Double-Walled Parabolic Bell Nozzle
    const domeGeo = makeLatheProfile([
        [0, 0.22 * S],
        [0.14 * S, 0.20 * S],
        [0.24 * S, 0.12 * S],
        [0.27 * S, 0.02 * S],
        [0.25 * S, -0.10 * S],
        [0, -0.10 * S]
    ], 20);
    const domeMesh = markNamedPart(makeMesh('eng_injector_dome', domeGeo, matFrame));
    ringInnerPivot.add(domeMesh);
    domeGeo.dispose();

    const chamberGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.25 * S, -0.06 * S],
        [0.26 * S, -0.18 * S],
        [0.21 * S, -0.27 * S],
        [L.rThroat + 0.022 * S, L.throatLocalY],
        [0, L.throatLocalY]
    ], 20);
    const chamberMesh = markNamedPart(makeMesh('eng_combustion_chamber', chamberGeo, matChamber));
    ringInnerPivot.add(chamberMesh);
    chamberGeo.dispose();

    const bellPts = [];
    const bellSteps = 8;
    for (let i = 0; i <= bellSteps; i++) {
        const t = i / bellSteps;
        const y = L.throatLocalY - t * L.bellSpan;
        const rOuter = L.rThroat + (L.rNozzleExit - L.rThroat) * Math.pow(t, 0.68);
        bellPts.push([rOuter, y]);
    }
    bellPts.push([L.rNozzleExit - 0.026 * S, L.nozzleExitLocalY]);
    for (let i = bellSteps - 1; i >= 0; i--) {
        const t = i / bellSteps;
        const y = L.throatLocalY - t * L.bellSpan;
        const rInner = Math.max(0.05 * S, L.rThroat + (L.rNozzleExit - L.rThroat) * Math.pow(t, 0.68) - 0.026 * S);
        bellPts.push([rInner, y]);
    }
    bellPts.push([0, L.throatLocalY + 0.04 * S]);
    bellPts.push([0, L.throatLocalY + 0.06 * S]);
    const nozzleGeo = makeLatheProfile(bellPts, 24, null, 38);
    const nozzleMesh = markNamedPart(makeMesh('eng_bell_nozzle', nozzleGeo, matNozzle));
    ringInnerPivot.add(nozzleMesh);
    nozzleGeo.dispose();

    // Regenerative Cooling Hoop Bands & Longitudinal Stiffeners
    const hoopCount = 5;
    for (let i = 0; i < hoopCount; i++) {
        const t = 0.14 + (i / (hoopCount - 1)) * 0.78;
        const y = L.throatLocalY - t * L.bellSpan;
        const rBand = L.rThroat + (L.rNozzleExit - L.rThroat) * Math.pow(t, 0.68) + 0.008 * S;
        const hoopGeo = new THREE.TorusGeometry(rBand, 0.015 * S, 8, 22);
        hoopGeo.rotateX(Math.PI * 0.5);
        const hoop = makeMesh(`eng_cooling_hoop_${i + 1}`, hoopGeo, i === hoopCount - 1 ? matChrome : matChamber);
        hoop.position.set(0, y, 0);
        ringInnerPivot.add(hoop);
        hoopGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rTop = L.rThroat + 0.01 * S;
        const rBot = L.rNozzleExit - 0.01 * S;
        makeStrutBetween(
            `eng_bell_rib_${i + 1}`,
            [Math.cos(ang) * rTop, L.throatLocalY - 0.04 * S, Math.sin(ang) * rTop],
            [Math.cos(ang) * rBot, L.nozzleExitLocalY + 0.05 * S, Math.sin(ang) * rBot],
            [0.014 * S, 0.016 * S],
            matFrame,
            { embed: 0.015 * S, radialSeg: 6, parent: ringInnerPivot }
        );
    }

    // Internal Combustion Throat Glow Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, L.throatLocalY - 0.04 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const throatCoreGeo = makeLatheProfile([[0, 0.05 * S], [L.rThroat * 0.72, 0.03 * S], [L.rThroat * 0.85, -0.06 * S], [0, -0.10 * S]], 14);
    corePivot.add(markNamedPart(makeMesh('eng_throat_plasma_core', throatCoreGeo, matGlow, false)));
    throatCoreGeo.dispose();

    // Optional Gold/Ceramic MLI Thermal Shield Collar
    if (hasThermalShield) {
        const shieldGeo = makeLatheProfile([
            [0, 0.02 * S],
            [0.285 * S, 0.01 * S],
            [0.295 * S, -0.14 * S],
            [0.26 * S, -0.26 * S],
            [0, -0.26 * S]
        ], 18);
        const shieldMesh = markNamedPart(makeMesh('eng_thermal_shield', shieldGeo, matFoil));
        ringInnerPivot.add(shieldMesh);
        shieldGeo.dispose();
    }

    // Optional Asymmetric Side-Mounted LOX/Fuel Turbopump + Spinning Impeller (rotor_pivot)
    if (hasTurbopump) {
        const pumpHousing = markNamedPart(makeMesh('eng_turbopump_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matFrame));
        pumpHousing.position.set(0.36 * S, -0.16 * S, 0.04 * S);
        ringInnerPivot.add(pumpHousing);

        makeStrutBetween('eng_turbopump_bracket', [0.22 * S, -0.16 * S, 0.04 * S], [0.34 * S, -0.16 * S, 0.04 * S], 0.042 * S, matChrome, { embed: 0.02 * S, radialSeg: 8, parent: ringInnerPivot });

        const upperFeedGeo = makeTaperedTube([
            [0.14 * S, 0.14 * S, 0.04 * S],
            [0.34 * S, 0.10 * S, 0.04 * S],
            [0.36 * S, -0.02 * S, 0.04 * S]
        ], [0.042 * S, 0.042 * S, 0.048 * S], 12, 10, { capEnds: true });
        ringInnerPivot.add(makeMesh('eng_lox_feed_duct', upperFeedGeo, matChrome));
        upperFeedGeo.dispose();

        const lowerFeedGeo = makeTaperedTube([
            [0.36 * S, -0.28 * S, 0.04 * S],
            [0.34 * S, -0.46 * S, 0.04 * S],
            [0.22 * S, -0.54 * S, 0.02 * S]
        ], [0.044 * S, 0.038 * S, 0.036 * S], 12, 10, { capEnds: true });
        ringInnerPivot.add(makeMesh('eng_regen_feed_duct', lowerFeedGeo, matChamber));
        lowerFeedGeo.dispose();

        const shroudGeo = new THREE.TorusGeometry(L.rImpeller + 0.02 * S, 0.018 * S, 8, 18);
        const shroud = makeMesh('eng_impeller_shroud', shroudGeo, matChrome);
        shroud.position.set(0.36 * S, -0.16 * S, 0.16 * S);
        ringInnerPivot.add(shroud);
        shroudGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ringInnerPivot, [0.36 * S, -0.16 * S, 0.165 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 45, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const impGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rImpeller, L.rImpeller * 0.72, 0.44), 0.042 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
        rotorPivot.add(markNamedPart(makeMesh('eng_turbopump_impeller', impGeo, matImpeller)));
        impGeo.dispose();
        const impCapGeo = makeLatheProfile([[0, -0.025 * S], [0.042 * S, -0.025 * S], [0.042 * S, 0.032 * S], [0, 0.042 * S]], 10);
        impCapGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(makeMesh('eng_impeller_cap', impCapGeo, matFrame));
        impCapGeo.dispose();
    }

    // Rear Gas-Generator Exhaust Stub (Asymmetric Back-3/4 Detail)
    const ggPipeGeo = makeTaperedTube([
        [-0.16 * S, -0.12 * S, -0.18 * S],
        [-0.24 * S, -0.34 * S, -0.26 * S],
        [-0.28 * S, -0.68 * S, -0.28 * S]
    ], [0.046 * S, 0.048 * S, 0.056 * S], 12, 10, { capEnds: true });
    ringInnerPivot.add(markNamedPart(makeMesh('eng_gg_exhaust_pipe', ggPipeGeo, matNozzle)));
    ggPipeGeo.dispose();

    // 5. Orthogonal Telescoping Hydraulic TVC Actuators (look_at_pair)
    buildTelescopingPiston(
        'tvc_pitch_actuator',
        animGroup, [0, L.thrustRingY - 0.05 * S, 0.54 * S],
        ringInnerPivot, [0, -0.28 * S, 0.24 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.45 }
    );
    buildTelescopingPiston(
        'tvc_roll_actuator',
        animGroup, [-0.54 * S, L.thrustRingY - 0.05 * S, 0],
        ringInnerPivot, [-0.24 * S, -0.28 * S, 0],
        [0.036 * S, 0.020 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.45 }
    );

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.72 * S, L.thrustRingY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.72 * S, L.thrustRingY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', ringInnerPivot, [0, L.nozzleExitLocalY, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseSlab, { name: 'col_eng_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(thrustRing, { name: 'col_eng_thrust_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(nozzleMesh, { name: 'col_eng_nozzle', type: 'capsule', parentNode: ringInnerPivot, layer: 'mechanism' });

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