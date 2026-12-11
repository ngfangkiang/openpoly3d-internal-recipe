// Asset: rocket_engine_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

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
    sceneTags: ['rocket', 'engine', 'nozzle', 'bell', 'thruster', 'space', 'propulsion', 'turbopump', 'aerospace'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aerospace_alloy', options: ['aerospace_alloy', 'orbital_copper', 'carbon_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellExpansion: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        ribCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasTurbopump: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aerospace Alloy Engine',
            values: { colorway: 'aerospace_alloy', accentColor: '', bellExpansion: 1.0, ribCount: 12, hasTurbopump: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sea-Level Bell',
            values: { colorway: 'carbon_stealth', accentColor: '', bellExpansion: 0.85, ribCount: 8, hasTurbopump: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Vacuum Nozzle',
            values: { colorway: 'orbital_copper', accentColor: '', bellExpansion: 1.2, ribCount: 16, hasTurbopump: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Static-Fire Hot Test',
            values: { colorway: 'aerospace_alloy', accentColor: '#FF9E2C', bellExpansion: 1.05, ribCount: 12, hasTurbopump: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Vacuum Thruster',
            values: { colorway: 'orbital_copper', accentColor: '#00E5FF', bellExpansion: 1.15, ribCount: 10, hasTurbopump: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryogenic_fuel_tank', 'launch_gantry_tower', 'orbital_docking_ring', 'lunar_lander_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aerospace_alloy', 'orbital_copper', 'carbon_stealth'], 'aerospace_alloy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellExpansion = clamp(options.bellExpansion, 0.85, 1.2, 1.0);
    const ribCount = clampInt(options.ribCount, 8, 16, 12);
    const hasTurbopump = options.hasTurbopump !== undefined ? Boolean(options.hasTurbopump) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bellExpansion, ribCount, hasTurbopump, nightMode, scale: S });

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
        aerospace_alloy: { bell: '#9BA7B4', chamber: '#3A414A', hardware: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
        orbital_copper: { bell: '#B8734B', chamber: '#323842', hardware: '#DCE4EC', base: '#22262E', glow: '#00E5FF' },
        carbon_stealth: { bell: '#474F5C', chamber: '#2A2F38', hardware: '#D4A24C', base: '#1E222A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aerospace_alloy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bellExpansion,
        ribCount,
        baseH: 0.14 * S,
        rBase: (0.78 * bellExpansion + 0.14) * S,
        bellBotY: 0.24 * S,
        throatY: 1.26 * S,
        chamberTopY: 1.66 * S,
        gimbalTopY: 1.84 * S,
        turbineY: 1.94 * S,
        rExit: 0.62 * bellExpansion * S,
        rMidBell: 0.44 * bellExpansion * S,
        rThroat: 0.25 * S,
        rChamber: 0.36 * S,
        rTurbine: 0.26 * S,
        wallThick: 0.042 * S,
        pumpX: (0.36 + 0.27) * S,
        pumpY: 1.44 * S,
        pumpZ: 0.16 * S,
        rGear: 0.145 * S
    });

    const matBell = makeMat('mat_bell_alloy', 'primary_surface', {
        color: pal.bell, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matChamber = makeMat('mat_chamber_iron', 'secondary_trim', {
        color: pal.chamber, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_machined_trim', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorY = makeMat('mat_rotor_y', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGearZ = makeMat('mat_gear_z', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_stand_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_thruster_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aerospace_alloy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bell_alloy) matByName.mat_bell_alloy.color.set(p.bell);
        if (matByName.mat_chamber_iron) matByName.mat_chamber_iron.color.set(p.chamber);
        if (matByName.mat_machined_trim) matByName.mat_machined_trim.color.set(p.hardware);
        if (matByName.mat_rotor_y) matByName.mat_rotor_y.color.set(p.hardware);
        if (matByName.mat_gear_z) matByName.mat_gear_z.color.set(p.hardware);
        if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.base);
        if (matByName.mat_thruster_glow) {
            matByName.mat_thruster_glow.color.set(g);
            setDayEmissive(matByName.mat_thruster_glow, g, 0.32);
            setNightEmissive(matByName.mat_thruster_glow, g, 1.65);
        }
    });

    const evalBellRadius = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const p0 = L.rExit;
        const p1 = L.rMidBell * 1.12;
        const p2 = L.rThroat;
        const inv = 1 - u;
        return inv * inv * p0 + 2 * inv * u * p1 + u * u * p2;
    };
    const evalBellY = (t) => L.bellBotY + (L.throatY - L.bellBotY) * t;

    // 1. Static-Fire Cradle Base & Flame Deflector Cone (y = 0)
    const baseRingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.72],
        [L.rBase - 0.04 * S, L.baseH],
        [L.rBase * 0.56, L.baseH],
        [L.rBase * 0.48, L.baseH * 0.45],
        [0, L.baseH * 0.45]
    ], lodSeg(24, 16));
    const basePlinth = markNamedPart(makeMesh('engine_test_stand_base', bakeConvexEdgeHighlight(baseRingGeo), matBase));
    animGroup.add(basePlinth);
    baseRingGeo.dispose();

    const deflectorGeo = makeLatheProfile([
        [0, L.baseH * 0.42],
        [L.rBase * 0.42, L.baseH * 0.42],
        [L.rBase * 0.24, L.baseH * 1.12],
        [0, L.baseH * 1.38]
    ], lodSeg(18, 12));
    const deflector = makeMesh('engine_flame_deflector', deflectorGeo, matChamber);
    animGroup.add(deflector);
    deflectorGeo.dispose();

    const footPadGeo = makeRoundedBox(0.20 * S, 0.06 * S, 0.22 * S, 0.015 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.045 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const padX = ca * (L.rBase - 0.06 * S);
        const padZ = sa * (L.rBase - 0.06 * S);
        const pad = makeMesh(`engine_stand_pad_${i + 1}`, footPadGeo, matChamber);
        pad.position.set(padX, L.baseH + 0.022 * S, padZ);
        pad.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pad);

        const bolt = makeMesh(`engine_stand_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(ca * (L.rBase - 0.02 * S), L.baseH + 0.056 * S, sa * (L.rBase - 0.02 * S));
        animGroup.add(bolt);

        const rAttach = evalBellRadius(0.24);
        const yAttach = evalBellY(0.24);
        makeStrutBetween(
            `engine_stand_strut_${i + 1}`,
            [padX * 0.94, L.baseH + 0.03 * S, padZ * 0.94],
            [ca * (rAttach + 0.015 * S), yAttach, sa * (rAttach + 0.015 * S)],
            [0.034 * S, 0.028 * S],
            matChamber,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();

    // 2. Primary Parabolic De Laval Nozzle Bell & Combustion Chamber (Watertight Double-Walled Lathe)
    const bellPts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        bellPts.push([evalBellRadius(t), evalBellY(t)]);
    }
    bellPts.push([L.rThroat + 0.04 * S, L.throatY + 0.08 * S]);
    bellPts.push([L.rChamber, L.throatY + 0.16 * S]);
    bellPts.push([L.rChamber, L.chamberTopY - 0.04 * S]);
    bellPts.push([L.rChamber * 0.86, L.chamberTopY]);
    bellPts.push([0, L.chamberTopY]);
    const innerPts = [
        [0, L.throatY + 0.18 * S],
        [L.rThroat - L.wallThick, L.throatY + 0.02 * S],
        [L.rThroat - L.wallThick, L.throatY - 0.04 * S],
        [evalBellRadius(0.55) - L.wallThick, evalBellY(0.55)],
        [evalBellRadius(0.22) - L.wallThick, evalBellY(0.22)],
        [L.rExit - L.wallThick, L.bellBotY],
        [L.rExit, L.bellBotY]
    ];
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([...bellPts, ...innerPts], lodSeg(28, 20)));
    const nozzleBell = markNamedPart(makeMesh('engine_nozzle_bell', nozzleGeo, matBell));
    animGroup.add(nozzleBell);
    nozzleGeo.dispose();

    // Throat Hot-Fire Emissive Core Ring (recessed inside throat)
    const glowRingGeo = makeLatheProfile([
        [0, L.throatY + 0.14 * S],
        [L.rThroat - L.wallThick * 0.88, L.throatY + 0.14 * S],
        [L.rThroat - L.wallThick * 0.92, L.throatY - 0.02 * S],
        [0, L.throatY - 0.02 * S]
    ], lodSeg(16, 12));
    const throatCore = markNamedPart(makeMesh('engine_throat_glow_core', glowRingGeo, matGlow, false));
    animGroup.add(throatCore);
    glowRingGeo.dispose();

    // 3. Circumferential Stiffener Bands & Regenerative Cooling Manifold Hoops
    const hoopSpecs = [
        { name: 'engine_exit_stiffener_ring', t: 0.03, tubeR: 0.032 * S, mat: matChamber },
        { name: 'engine_mid_manifold_ring', t: 0.42, tubeR: 0.036 * S, mat: matHardware },
        { name: 'engine_throat_collar_ring', t: 0.96, tubeR: 0.042 * S, mat: matChamber }
    ];
    for (const h of hoopSpecs) {
        const rH = evalBellRadius(h.t) + h.tubeR * 0.55;
        const yH = evalBellY(h.t);
        const hGeo = new THREE.TorusGeometry(rH, h.tubeR, 8, lodSeg(26, 18));
        hGeo.rotateX(Math.PI * 0.5);
        const hMesh = markNamedPart(makeMesh(h.name, hGeo, h.mat));
        hMesh.position.set(0, yH, 0);
        animGroup.add(hMesh);
        hGeo.dispose();
    }

    // 4. Regenerative Cooling Ribs (ribCount radial ribs following parabolic contour)
    const ribSamples = 6;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [];
        const rads = [];
        for (let k = 0; k <= ribSamples; k++) {
            const t = 0.04 + (k / ribSamples) * 0.90;
            const r = evalBellRadius(t) + 0.012 * S;
            pts.push([ca * r, evalBellY(t), sa * r]);
            rads.push((0.018 - 0.004 * (k / ribSamples)) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, 8, 5, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`engine_cooling_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matChamber : matBell));
        ribGeo.dispose();
    }

    // 5. Combustion Chamber Collar, Gimbal Crown & Spec Stencil
    const chamberBand = markNamedPart(makeMesh(
        'engine_chamber_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rChamber * 1.92, 0.24 * S, L.rChamber * 1.92, 0.055 * S, 2, 2.4)),
        matChamber
    ));
    chamberBand.position.set(0, L.throatY + 0.28 * S, 0);
    animGroup.add(chamberBand);

    const matStencil = makeCanvasDecal('mat_engine_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(10, 10, w - 20, 22);
        ctx2d.fillStyle = '#181C24';
        for (let sx = 18; sx < w - 28; sx += 34) {
            ctx2d.fillRect(sx, 10, 16, 22);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LOX / CH4', w * 0.5, 92, w - 36);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('320 BAR · MK-IV', w * 0.5, 134, w - 36);
    }, { width: 256, height: 160, roughness: 0.45, metalness: 0.1 });
    mountSurfaceDecal('engine_spec_plate', chamberBand, matStencil, [0.34 * S, 0.18 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gimbalFlangeGeo = makeLatheProfile([
        [0, L.chamberTopY - 0.02 * S],
        [L.rChamber * 1.12, L.chamberTopY - 0.02 * S],
        [L.rChamber * 1.12, L.chamberTopY + 0.06 * S],
        [L.rChamber * 0.88, L.chamberTopY + 0.09 * S],
        [L.rChamber * 0.72, L.gimbalTopY],
        [0, L.gimbalTopY]
    ], lodSeg(20, 14));
    const gimbalFlange = markNamedPart(makeMesh('engine_gimbal_crown', bakeConvexEdgeHighlight(gimbalFlangeGeo), matHardware));
    animGroup.add(gimbalFlange);
    gimbalFlangeGeo.dispose();

    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bMesh = makeMesh(`engine_gimbal_bolt_${b + 1}`, boltGeo, matChamber);
        bMesh.position.set(Math.cos(ang) * L.rChamber * 0.98, L.chamberTopY + 0.07 * S, Math.sin(ang) * L.rChamber * 0.98);
        animGroup.add(bMesh);
    }
    boltGeo.dispose();

    // 6. Coaxial Preburner Turbine Rotor (Mandatory rotary_mechanism rotor_pivot, aoAxis: radial_y)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.turbineY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.10 * S],
        [0.10 * S, -0.10 * S],
        [0.11 * S, 0.04 * S],
        [0.06 * S, 0.12 * S],
        [0, 0.14 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('engine_rotor_hub', rotorHubGeo, matRotorY)));
    rotorHubGeo.dispose();

    const rotorShroudGeo = new THREE.TorusGeometry(L.rTurbine, 0.022 * S, 8, lodSeg(20, 14));
    rotorShroudGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('engine_rotor_shroud', rotorShroudGeo, matRotorY));
    rotorShroudGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rTurbine * 0.92, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const blade = makeMesh(`engine_rotor_blade_${i + 1}`, bladeGeo, matRotorY);
        blade.position.set(Math.cos(ang) * L.rTurbine * 0.52, 0, Math.sin(ang) * L.rTurbine * 0.52);
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 7. Twin Gimbal Hydraulic Actuators (Front-Left & Front-Right) + Cryogenic Downcomer Pipes
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const topPt = [sgn * (L.rChamber * 0.96), L.chamberTopY + 0.03 * S, 0.22 * S];
        const midR = evalBellRadius(0.42) + 0.03 * S;
        const botPt = [sgn * (midR * 0.86), evalBellY(0.42), midR * 0.52];
        const midPt = [
            topPt[0] * 0.55 + botPt[0] * 0.45,
            topPt[1] * 0.55 + botPt[1] * 0.45,
            topPt[2] * 0.55 + botPt[2] * 0.45
        ];
        makeStrutBetween(`engine_actuator_cyl_${sideTag}`, topPt, midPt, 0.042 * S, matChamber, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`engine_actuator_rod_${sideTag}`, midPt, botPt, 0.024 * S, matHardware, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

        // Side Cryogenic Propellant Feed Port Flange (port_a / port_b)
        const flangeGeo = makeLatheProfile([
            [0.055 * S, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S],
            [0.08 * S, 0.032 * S], [0.08 * S, 0.14 * S], [0.055 * S, 0.14 * S]
        ], 12);
        const portFlange = markNamedPart(makeMesh(`engine_feed_flange_${sideTag}`, flangeGeo, matHardware));
        portFlange.rotation.z = -sgn * Math.PI * 0.5;
        portFlange.position.set(sgn * (L.rChamber * 0.96), L.throatY + 0.28 * S, -0.06 * S);
        animGroup.add(portFlange);
        flangeGeo.dispose();

        // Curved Cryogenic Cooling Downcomer Pipe from chamber to mid-bell manifold
        const pipePts = [
            [sgn * (L.rChamber * 0.94), L.throatY + 0.22 * S, -0.14 * S],
            [sgn * (L.rChamber * 1.18), L.throatY + 0.02 * S, -0.22 * S],
            [sgn * (evalBellRadius(0.62) + 0.10 * S), evalBellY(0.62), -0.20 * S],
            [sgn * (evalBellRadius(0.42) + 0.02 * S), evalBellY(0.42), -0.10 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.034 * S, 12, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`engine_cryo_downcomer_${sideTag}`, pipeGeo, matBell));
        pipeGeo.dispose();
    }

    // 8. Rear Auxiliary Bleed Pipe & Heat Exchanger (Back-3/4 Polish)
    const rearHeatBox = makeMesh(
        'engine_rear_heat_exchanger',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.18 * S, 0.025 * S, 1, 2.5)),
        matChamber
    );
    rearHeatBox.position.set(0, L.throatY + 0.26 * S, -(L.rChamber + 0.07 * S));
    animGroup.add(rearHeatBox);

    const bleedPts = [
        [0, L.throatY + 0.20 * S, -(L.rChamber + 0.10 * S)],
        [0.10 * S, L.throatY - 0.12 * S, -(evalBellRadius(0.75) + 0.16 * S)],
        [0.06 * S, evalBellY(0.34), -(evalBellRadius(0.34) + 0.10 * S)],
        [0, evalBellY(0.16), -(evalBellRadius(0.16) + 0.05 * S)]
    ];
    const bleedGeo = makeTaperedTube(bleedPts, [0.036 * S, 0.034 * S, 0.032 * S, 0.044 * S], 12, 8, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('engine_rear_bleed_exhaust', bleedGeo, matHardware));
    bleedGeo.dispose();

    // 9. Optional Side-Mounted Cryogenic Turbopump Assembly (Hero Asymmetry + Secondary Rotary Gear)
    let pumpGroup = null;
    if (hasTurbopump) {
        pumpGroup = markNamedPart(makeMesh(
            'engine_turbopump_volute',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.30 * S, 0.045 * S, 2, 2.4)),
            matChamber
        ));
        pumpGroup.position.set(L.pumpX, L.pumpY, L.pumpZ);
        animGroup.add(pumpGroup);

        // Two solid transfer ducts bridging turbopump to combustion chamber & mid-bell manifold
        makeStrutBetween(
            'engine_pump_upper_duct',
            [L.rChamber * 0.85, L.pumpY + 0.05 * S, L.pumpZ * 0.5],
            [L.pumpX, L.pumpY + 0.04 * S, L.pumpZ],
            0.052 * S,
            matBell,
            { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
        );
        const pumpFeedPts = [
            [L.pumpX, L.pumpY - 0.12 * S, L.pumpZ],
            [L.pumpX + 0.06 * S, L.throatY - 0.12 * S, L.pumpZ * 0.7],
            [evalBellRadius(0.42) + 0.03 * S, evalBellY(0.42), 0.12 * S]
        ];
        const pumpFeedGeo = makeTaperedTube(pumpFeedPts, 0.038 * S, 10, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('engine_pump_discharge_duct', pumpFeedGeo, matHardware));
        pumpFeedGeo.dispose();

        // Spinning Turbopump Drive Gear (gear_pivot, aoAxis: radial_z)
        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.pumpX, L.pumpY, L.pumpZ + 0.18 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
            0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
        ));
        gearPivot.add(markNamedPart(makeMesh('engine_pump_drive_gear', cogGeo, matGearZ)));
        cogGeo.dispose();

        const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.055 * S, -0.045 * S], [0.055 * S, 0.045 * S], [0, 0.045 * S]], 12);
        gearHubGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('engine_pump_gear_hub', gearHubGeo, matChamber));
        gearHubGeo.dispose();

        // Circular Chamber Pressure Gauge on outer +X flank of turbopump
        const gaugeHousingGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0.088 * S, 0.042 * S], [0, 0.042 * S]
        ], 16);
        gaugeHousingGeo.rotateZ(-Math.PI * 0.5);
        const gaugeHousing = makeMesh('engine_pump_gauge_body', gaugeHousingGeo, matHardware);
        gaugeHousing.position.set(L.pumpX + 0.13 * S, L.pumpY + 0.02 * S, L.pumpZ);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_pump_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.28); ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('engine_pump_pressure_dial', gaugeHousing, matGauge, [0.155 * S, 0.155 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Telemetry Status Beacon atop turbopump
        const beaconBaseGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.032 * S], [0.04 * S, 0.048 * S], [0, 0.048 * S]], 10);
        const beaconBase = makeMesh('engine_pump_beacon_base', beaconBaseGeo, matHardware);
        beaconBase.position.set(L.pumpX, L.pumpY + 0.165 * S, L.pumpZ);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconOrb = markNamedPart(makeMesh('engine_pump_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
        beaconOrb.position.set(L.pumpX, L.pumpY + 0.225 * S, L.pumpZ);
        animGroup.add(beaconOrb);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rChamber * 0.96 + 0.14 * S), L.throatY + 0.28 * S, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rChamber * 0.96 + 0.14 * S, L.throatY + 0.28 * S, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.bellBotY, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([basePlinth, nozzleBell, chamberBand, gimbalFlange], {
        name: 'col_rocket_engine_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism'
    });
    if (pumpGroup) {
        addAutoCollider(pumpGroup, {
            name: 'col_rocket_turbopump', type: 'box', parentNode: animGroup, layer: 'mechanism'
        });
    }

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