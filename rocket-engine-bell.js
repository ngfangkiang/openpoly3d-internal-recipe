// Asset: rocket_engine_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Space Test-Stand Bell
export const meta = {
    id: 'rocket_engine_bell',
    name: 'Rocket Engine Bell',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'engine', 'nozzle', 'bell', 'thruster', 'aerospace', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_chrome', options: ['orbital_chrome', 'cryo_cobalt', 'foundry_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasAuxManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Chrome Bell', values: { colorway: 'orbital_chrome', accentColor: '', bellFlare: 1.0, bladeCount: 8, hasAuxManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sea-Level Nozzle', values: { colorway: 'cryo_cobalt', accentColor: '', bellFlare: 0.85, bladeCount: 6, hasAuxManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vacuum High-Expansion Bell', values: { colorway: 'foundry_copper', accentColor: '', bellFlare: 1.25, bladeCount: 12, hasAuxManifold: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Static-Fire Night Test', values: { colorway: 'orbital_chrome', accentColor: '#00E5FF', bellFlare: 1.05, bladeCount: 10, hasAuxManifold: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Copper Core', values: { colorway: 'foundry_copper', accentColor: '#FF9E2C', bellFlare: 1.15, bladeCount: 8, hasAuxManifold: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cryo_propellant_tank', 'orbital_gimbal_thruster', 'rocket_launch_gantry', 'turbopump_manifold_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_chrome', 'cryo_cobalt', 'foundry_copper'], 'orbital_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.85, 1.25, 1.0);
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasAuxManifold = options.hasAuxManifold !== undefined ? Boolean(options.hasAuxManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bellFlare, bladeCount, hasAuxManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_chrome: { frame: '#3A414A', bell: '#B8C4D0', trim: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
        cryo_cobalt: { frame: '#2E3A4C', bell: '#C8D6E4', trim: '#2F6FD6', base: '#1E232B', glow: '#00E5FF' },
        foundry_copper: { frame: '#3B3430', bell: '#C88454', trim: '#D4A24C', base: '#242220', glow: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bellFlare,
        bladeCount,
        hasAuxManifold,
        baseW: 1.56 * S,
        baseH: 0.16 * S,
        baseD: 1.48 * S,
        bellExitY: 0.34 * S,
        throatY: 1.26 * S,
        chamberTopY: 1.66 * S,
        thrustRingY: 1.62 * S,
        rBellExit: 0.50 * bellFlare * S,
        rBellThroat: 0.21 * S,
        rChamber: 0.30 * S,
        rThrustRing: 0.56 * S,
        pumpX: 0.54 * S,
        pumpY: 1.24 * S,
        pumpZ: 0.08 * S,
        rRotor: 0.155 * S,
        consoleX: -0.56 * S,
        consoleY: 1.18 * S,
        consoleZ: 0.18 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_bell_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matFrame = makeMat('mat_bell_frame', 'primary_surface', { color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBell = makeMat('mat_bell_nozzle', 'metal_hardware', { color: pal.bell, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_bell_trim', 'secondary_trim', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matRotor = makeMat('mat_bell_rotor', 'metal_hardware', { color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matValve = makeMat('mat_bell_valve', 'metal_hardware', { color: pal.bell, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_bell_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bell_base) matByName.mat_bell_base.color.set(p.base);
        if (matByName.mat_bell_frame) matByName.mat_bell_frame.color.set(p.frame);
        if (matByName.mat_bell_nozzle) matByName.mat_bell_nozzle.color.set(p.bell);
        if (matByName.mat_bell_trim) matByName.mat_bell_trim.color.set(p.trim);
        if (matByName.mat_bell_rotor) matByName.mat_bell_rotor.color.set(p.trim);
        if (matByName.mat_bell_valve) matByName.mat_bell_valve.color.set(p.bell);
        if (matByName.mat_bell_plasma) {
            matByName.mat_bell_plasma.color.set(g);
            setDayEmissive(matByName.mat_bell_plasma, g, 0.35);
            setNightEmissive(matByName.mat_bell_plasma, g, 1.65);
        }
    });

    const baseSlab = markNamedPart(makeMesh('bell_test_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, smooth)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const blastConeGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.44 * S, 0.04 * S], [0.22 * S, 0.14 * S], [0.06 * S, 0.18 * S], [0, 0.19 * S]
    ], 18);
    const blastDeflector = markNamedPart(makeMesh('bell_blast_deflector', blastConeGeo, matFrame));
    blastDeflector.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(blastDeflector);
    blastConeGeo.dispose();

    const footPadGeo = makeRoundedBox(0.24 * S, 0.055 * S, 0.24 * S, 0.014 * S, 2, smooth);
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    const legTopR = L.rThrustRing - 0.05 * S;
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const botX = cs * (L.baseW * 0.42);
        const botZ = sn * (L.baseD * 0.41);
        const topX = cs * legTopR;
        const topZ = sn * legTopR;

        const pad = makeMesh(`bell_foot_pad_${i + 1}`, footPadGeo, matFrame);
        pad.position.set(botX, L.baseH + 0.02 * S, botZ);
        animGroup.add(pad);

        const bolt = makeMesh(`bell_anchor_bolt_${i + 1}`, boltGeo, matTrim);
        bolt.position.set(botX * 1.08, L.baseH + 0.042 * S, botZ * 1.08);
        animGroup.add(bolt);

        makeStrutBetween(
            `bell_gantry_leg_${i + 1}`,
            [botX, L.baseH + 0.03 * S, botZ],
            [topX, L.thrustRingY, topZ],
            [0.058 * S, 0.046 * S],
            matFrame,
            { embed: 0.035 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const frontBeam = markNamedPart(makeMesh('bell_front_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.11 * S, 0.09 * S, 0.018 * S, 2, smooth)), matFrame));
    frontBeam.position.set(0, L.baseH + 0.08 * S, L.baseD * 0.41);
    animGroup.add(frontBeam);

    const matStencil = makeCanvasDecal('mat_bell_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx - 4, h);
            ctx2d.lineTo(sx - 24, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.16, h * 0.14, w * 0.68, h * 0.72);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.16, h * 0.14, w * 0.68, h * 0.72);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV BELL', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.12 });
    mountSurfaceDecal('bell_hazard_stencil', frontBeam, matStencil, [0.58 * S, 0.085 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearBeam = makeMesh('bell_rear_tie_beam', makeRoundedBox(0.86 * S, 0.11 * S, 0.09 * S, 0.018 * S, 2, smooth), matFrame);
    rearBeam.position.set(0, L.baseH + 0.08 * S, -L.baseD * 0.41);
    animGroup.add(rearBeam);

    const thrustRingGeo = makeLatheProfile([
        [0, L.thrustRingY - 0.06 * S],
        [L.rThrustRing, L.thrustRingY - 0.06 * S],
        [L.rThrustRing + 0.03 * S, L.thrustRingY],
        [L.rThrustRing, L.thrustRingY + 0.09 * S],
        [L.rChamber + 0.08 * S, L.thrustRingY + 0.12 * S],
        [L.rChamber + 0.02 * S, L.thrustRingY + 0.22 * S],
        [0, L.thrustRingY + 0.24 * S]
    ], 24);
    const thrustRing = markNamedPart(makeMesh('bell_thrust_bulkhead', bakeConvexEdgeHighlight(thrustRingGeo), matFrame));
    animGroup.add(thrustRing);
    thrustRingGeo.dispose();

    const upperBoltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.032 * S], [0.020 * S, 0.042 * S], [0, 0.042 * S]], 6);
    const topBolts = Math.max(8, L.bladeCount);
    for (let i = 0; i < topBolts; i++) {
        const ang = (i / topBolts) * Math.PI * 2;
        const b = makeMesh(`bell_top_bolt_${i + 1}`, upperBoltGeo, matTrim);
        b.position.set(Math.cos(ang) * (L.rThrustRing - 0.065 * S), L.thrustRingY + 0.085 * S, Math.sin(ang) * (L.rThrustRing - 0.065 * S));
        animGroup.add(b);
    }
    upperBoltGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.thrustRingY + 0.27 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gimbalDomeGeo = makeLatheProfile([
        [0, -0.04 * S], [0.22 * S, -0.04 * S], [0.24 * S, 0.03 * S], [0.18 * S, 0.10 * S], [0.09 * S, 0.14 * S], [0, 0.15 * S]
    ], 18);
    valvePivot.add(markNamedPart(makeMesh('bell_gimbal_cap', gimbalDomeGeo, matValve)));
    gimbalDomeGeo.dispose();
    const valveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.bladeCount, 0.27 * S, 0.22 * S, 0.45), 0.045 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const valveCog = makeMesh('bell_injector_ring', valveCogGeo, matValve);
    valveCog.position.set(0, 0.015 * S, 0);
    valvePivot.add(valveCog);
    valveCogGeo.dispose();

    const bellPts = [[0, L.chamberTopY], [L.rChamber, L.chamberTopY], [L.rChamber * 1.03, L.chamberTopY - 0.14 * S], [L.rBellThroat, L.throatY]];
    const bellSteps = 10;
    for (let i = 1; i <= bellSteps; i++) {
        const t = i / bellSteps;
        const flare = Math.pow(t, 0.62);
        const rOut = L.rBellThroat + (L.rBellExit - L.rBellThroat) * flare;
        const yOut = L.throatY - (L.throatY - L.bellExitY) * t;
        bellPts.push([rOut, yOut]);
    }
    bellPts.push([L.rBellExit + 0.024 * S, L.bellExitY - 0.008 * S]);
    bellPts.push([L.rBellExit - 0.018 * S, L.bellExitY - 0.022 * S]);
    bellPts.push([L.rBellExit - 0.052 * S, L.bellExitY + 0.006 * S]);
    for (let i = bellSteps - 1; i >= 1; i--) {
        const t = i / bellSteps;
        const flare = Math.pow(t, 0.62);
        const rIn = (L.rBellThroat + (L.rBellExit - L.rBellThroat) * flare) - 0.048 * S;
        const yIn = L.throatY - (L.throatY - L.bellExitY) * t;
        bellPts.push([Math.max(0.08 * S, rIn), yIn]);
    }
    bellPts.push([L.rBellThroat - 0.046 * S, L.throatY]);
    bellPts.push([0, L.throatY + 0.06 * S]);

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPts, 30));
    const bellMesh = markNamedPart(makeMesh('bell_main_nozzle', bellGeo, matBell));
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const hoopFracs = [0.22, 0.50, 0.78];
    hoopFracs.forEach((t, idx) => {
        const flare = Math.pow(t, 0.62);
        const rHoop = L.rBellThroat + (L.rBellExit - L.rBellThroat) * flare;
        const yHoop = L.throatY - (L.throatY - L.bellExitY) * t;
        const hoopGeo = new THREE.TorusGeometry(rHoop + 0.008 * S, 0.022 * S, 8, 28);
        hoopGeo.rotateX(Math.PI * 0.5);
        const hoop = makeMesh(`bell_cooling_hoop_${idx + 1}`, hoopGeo, idx === 1 ? matTrim : matFrame);
        hoop.position.set(0, yHoop, 0);
        animGroup.add(hoop);
        hoopGeo.dispose();
    });

    const throatGlowGeo = makeLatheProfile([
        [0, L.throatY - 0.14 * S],
        [L.rBellThroat * 0.72, L.throatY - 0.12 * S],
        [L.rBellThroat * 0.80, L.throatY - 0.02 * S],
        [0, L.throatY + 0.02 * S]
    ], 16);
    const throatGlow = markNamedPart(makeMesh('bell_throat_glow', throatGlowGeo, matGlow, false));
    animGroup.add(throatGlow);
    throatGlowGeo.dispose();

    const pumpHousing = markNamedPart(makeMesh('bell_turbopump_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.34 * S, 0.04 * S, 2, smooth)), matFrame));
    pumpHousing.position.set(L.pumpX, L.pumpY, L.pumpZ);
    animGroup.add(pumpHousing);

    const shroudGeo = makeLatheProfile([
        [L.rRotor + 0.015 * S, 0], [L.rRotor + 0.048 * S, 0],
        [L.rRotor + 0.048 * S, 0.10 * S], [L.rRotor + 0.015 * S, 0.10 * S]
    ], 18);
    shroudGeo.rotateX(Math.PI * 0.5);
    const pumpShroud = makeMesh('bell_impeller_shroud', shroudGeo, matTrim);
    pumpShroud.position.set(L.pumpX, L.pumpY, L.pumpZ + 0.15 * S);
    animGroup.add(pumpShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pumpX, L.pumpY, L.pumpZ + 0.21 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.bladeCount, L.rRotor, L.rRotor * 0.58, 0.42), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('bell_turbopump_impeller', impellerGeo, matRotor)));
    impellerGeo.dispose();
    const rotorCapGeo = makeLatheProfile([[0, -0.04 * S], [0.062 * S, -0.04 * S], [0.056 * S, 0.045 * S], [0, 0.058 * S]], 12);
    rotorCapGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('bell_impeller_hub', rotorCapGeo, matFrame));
    rotorCapGeo.dispose();

    const pumpFeedGeo = makeTaperedTube([
        [L.pumpX, L.pumpY + 0.18 * S, L.pumpZ],
        [L.pumpX * 0.88, L.thrustRingY + 0.02 * S, L.pumpZ * 0.6],
        [L.rChamber * 0.82, L.thrustRingY - 0.02 * S, 0.02 * S]
    ], [0.052 * S, 0.048 * S, 0.046 * S], 14, 10);
    animGroup.add(makeMesh('bell_pump_upper_duct', pumpFeedGeo, matBell));
    pumpFeedGeo.dispose();

    const pumpOutGeo = makeTaperedTube([
        [L.pumpX, L.pumpY - 0.18 * S, L.pumpZ],
        [L.pumpX * 0.85, L.throatY - 0.42 * S, L.pumpZ * 0.5],
        [L.rBellThroat + (L.rBellExit - L.rBellThroat) * Math.pow(0.50, 0.62) - 0.02 * S, L.throatY - (L.throatY - L.bellExitY) * 0.50, 0]
    ], [0.048 * S, 0.044 * S, 0.040 * S], 16, 10);
    animGroup.add(makeMesh('bell_pump_regen_duct', pumpOutGeo, matTrim));
    pumpOutGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.088 * S, 0.032 * S], [0.088 * S, 0.16 * S], [0.055 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`bell_inlet_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        portMesh.rotation.x = -Math.PI * 0.5;
        portMesh.position.set(sgn * 0.24 * S, L.thrustRingY + 0.02 * S, -(L.rThrustRing - 0.06 * S));
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.38 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`bell_rear_heatsink_${f + 1}`, rearFinGeo, matFrame);
        fin.position.set(0, L.throatY + 0.08 * S + f * 0.085 * S, -(L.rChamber + 0.03 * S));
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    if (L.hasAuxManifold) {
        const consoleBox = markNamedPart(makeMesh('bell_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.34 * S, 0.24 * S, 0.03 * S, 2, smooth)), matFrame));
        consoleBox.position.set(L.consoleX, L.consoleY, L.consoleZ);
        animGroup.add(consoleBox);

        makeStrutBetween(
            'bell_telemetry_arm',
            [L.consoleX + 0.10 * S, L.consoleY + 0.08 * S, L.consoleZ - 0.04 * S],
            [-L.rChamber * 0.85, L.throatY + 0.12 * S, 0.06 * S],
            0.034 * S,
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const dialCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0.086 * S, 0.042 * S], [0, 0.042 * S]], 18);
        dialCapGeo.rotateX(Math.PI * 0.5);
        const dialBezel = makeMesh('bell_pressure_bezel', dialCapGeo, matTrim);
        dialBezel.position.set(L.consoleX, L.consoleY + 0.04 * S, L.consoleZ + 0.115 * S);
        animGroup.add(dialBezel);
        dialCapGeo.dispose();

        const matGauge = makeCanvasDecal('mat_bell_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141920';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.26); ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
        mountSurfaceDecal('bell_pressure_gauge', dialBezel, matGauge, [0.15 * S, 0.15 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

        const beaconBase = makeMesh('bell_beacon_socket', makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10), matFrame);
        beaconBase.position.set(L.consoleX, L.consoleY + 0.165 * S, L.consoleZ);
        const beaconDome = makeMesh('bell_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
        beaconDome.position.set(L.consoleX, L.consoleY + 0.22 * S, L.consoleZ);
        animGroup.add(beaconBase, beaconDome);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `bell_gimbal_actuator_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.rThrustRing * 0.80), L.thrustRingY - 0.04 * S, 0.24 * S],
                [sgn * (L.rBellThroat + 0.06 * S), L.throatY - 0.14 * S, 0.16 * S],
                [0.038 * S, 0.026 * S],
                matTrim,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const auxPipeGeo = makeTaperedTube([
            [L.consoleX, L.consoleY - 0.15 * S, L.consoleZ - 0.04 * S],
            [L.consoleX * 0.90, L.throatY - 0.46 * S, 0.02 * S],
            [-(L.rBellThroat + (L.rBellExit - L.rBellThroat) * Math.pow(0.50, 0.62) - 0.02 * S), L.throatY - (L.throatY - L.bellExitY) * 0.50, 0]
        ], [0.036 * S, 0.032 * S, 0.030 * S], 14, 8);
        animGroup.add(makeMesh('bell_aux_coolant_pipe', auxPipeGeo, matBell));
        auxPipeGeo.dispose();
    }

    addSocket('port_a', animGroup, [-0.24 * S, L.thrustRingY + 0.02 * S, -(L.rThrustRing + 0.10 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.24 * S, L.thrustRingY + 0.02 * S, -(L.rThrustRing + 0.10 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.bellExitY, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseSlab, { name: 'col_bell_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bellMesh, thrustRing, pumpHousing], { name: 'col_bell_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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