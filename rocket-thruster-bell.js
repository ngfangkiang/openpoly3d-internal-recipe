// Asset: rocket_thruster_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Parabolic de Laval rocket thruster bell on cryogenic test-stand plinth with gimbal actuators & rotary turbopump.
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_thruster_bell',
    name: 'Rocket Thruster Bell',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['rocket', 'thruster', 'nozzle', 'bell', 'engine', 'space', 'machinery', 'propulsion'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'lunar_ceramic', 'copper_regenerative'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellExpansion: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        coolingBands: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasGimbalRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Hero',
            values: { colorway: 'orbital_titanium', accentColor: '', bellExpansion: 1.0, coolingBands: 3, hasGimbalRig: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ceramic Nozzle',
            values: { colorway: 'lunar_ceramic', accentColor: '', bellExpansion: 0.85, coolingBands: 2, hasGimbalRig: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Copper Vacuum Bell',
            values: { colorway: 'copper_regenerative', accentColor: '', bellExpansion: 1.25, coolingBands: 5, hasGimbalRig: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Static-Fire Test',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', bellExpansion: 1.05, coolingBands: 4, hasGimbalRig: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Lunar Upper-Stage',
            values: { colorway: 'lunar_ceramic', accentColor: '#FF9E2C', bellExpansion: 1.15, coolingBands: 2, hasGimbalRig: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'cryo_turbopump_unit',
        'orbital_fuel_tank',
        'rcs_attitude_thruster_pod',
        'launch_pad_umbilical_tower'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'lunar_ceramic', 'copper_regenerative'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellExpansion = clamp(options.bellExpansion, 0.85, 1.25, 1.0);
    const coolingBands = clampInt(options.coolingBands, 2, 5, 3);
    const hasGimbalRig = options.hasGimbalRig !== undefined ? Boolean(options.hasGimbalRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bellExpansion, coolingBands, hasGimbalRig, nightMode, scale: S });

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
        orbital_titanium: { bell: '#7C8A99', cradle: '#3A414A', hardware: '#D4A24C', base: '#2B3038', pipe: '#B8C4D0', glow: '#00E5FF' },
        lunar_ceramic: { bell: '#DCE4EC', cradle: '#464F5C', hardware: '#E29E3B', base: '#30353E', pipe: '#9AA6B5', glow: '#FF9E2C' },
        copper_regenerative: { bell: '#C4774A', cradle: '#323842', hardware: '#D8B25C', base: '#252932', pipe: '#A8B6C4', glow: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rExitVal = 0.48 * bellExpansion * S;
    const rBaseVal = Math.max(0.74 * S, rExitVal + 0.24 * S);
    const L = strictLayout({
        S,
        bellExpansion,
        coolingBands,
        baseH: 0.16 * S,
        rBase: rBaseVal,
        exitY: 0.24 * S,
        throatY: 1.16 * S,
        chamberTopY: 1.46 * S,
        gimbalY: 1.52 * S,
        yokeY: 1.58 * S,
        rExit: rExitVal,
        rThroat: 0.22 * S,
        rChamber: 0.30 * S,
        rYoke: 0.50 * S,
        rRotor: 0.23 * S,
        rGear: 0.125 * S,
        rDial: 0.105 * S
    });

    const evalBellOuterR = (yWorld) => {
        const t = Math.max(0, Math.min(1, (yWorld - L.exitY) / (L.throatY - L.exitY)));
        return L.rThroat + (L.rExit - L.rThroat) * Math.pow(1 - t, 0.72);
    };

    const matBell = makeMat('mat_thruster_bell', 'primary_surface', {
        color: pal.bell, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matCradle = makeMat('mat_thruster_cradle', 'secondary_trim', {
        color: pal.cradle, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_thruster_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPipe = makeMat('mat_thruster_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBase = makeMat('mat_thruster_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matRotorY = makeMat('mat_thruster_rotor_y', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGearZ = makeMat('mat_thruster_gear_z', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_thruster_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_bell) matByName.mat_thruster_bell.color.set(p.bell);
        if (matByName.mat_thruster_cradle) matByName.mat_thruster_cradle.color.set(p.cradle);
        if (matByName.mat_thruster_hardware) matByName.mat_thruster_hardware.color.set(p.hardware);
        if (matByName.mat_thruster_pipe) matByName.mat_thruster_pipe.color.set(p.pipe);
        if (matByName.mat_thruster_base) matByName.mat_thruster_base.color.set(p.base);
        if (matByName.mat_thruster_rotor_y) matByName.mat_thruster_rotor_y.color.set(p.hardware);
        if (matByName.mat_thruster_gear_z) matByName.mat_thruster_gear_z.color.set(p.hardware);
        if (matByName.mat_thruster_plasma) {
            matByName.mat_thruster_plasma.color.set(g);
            setDayEmissive(matByName.mat_thruster_plasma, g, 0.35);
            setNightEmissive(matByName.mat_thruster_plasma, g, 1.65);
        }
    });

    // 1. Heavy Test-Stand Plinth with Recessed Blast Deflector Pit
    const plinthPts = [
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.68],
        [L.rBase - 0.04 * S, L.baseH],
        [L.rExit * 0.88, L.baseH],
        [L.rExit * 0.80, L.baseH * 0.42],
        [0, L.baseH * 0.42]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, 24));
    const plinthMesh = markNamedPart(makeMesh('thruster_test_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const blastConeGeo = makeLatheProfile([
        [0, L.baseH * 0.40],
        [L.rExit * 0.44, L.baseH * 0.40],
        [L.rExit * 0.22, L.baseH * 0.72],
        [0, L.baseH * 0.76]
    ], 16);
    const blastCone = makeMesh('thruster_blast_deflector', blastConeGeo, matCradle);
    animGroup.add(blastCone);
    blastConeGeo.dispose();

    // Front Telemetry Console Block + Stencil Decal
    const frontConsole = markNamedPart(makeMesh(
        'thruster_front_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.16 * S, 0.022 * S, 2, 2.5)),
        matCradle
    ));
    frontConsole.position.set(0, L.baseH * 0.62, L.rBase - 0.04 * S);
    animGroup.add(frontConsole);

    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, 42);
            ctx2d.lineTo(i * 48 - 34, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 52, w - 28, h - 66);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RS-25 CRYO', w * 0.5, 134, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('LOX / LH2 · 2200 kN', w * 0.5, 198, w - 56);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('thruster_spec_plate', frontConsole, matStencil, [0.36 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Rear Service Bay (Back-3/4 Polish)
    const rearPanelGeo = makeRecessedPanel(0.42 * S, 0.24 * S, 0.14 * S, 0.04 * S, 0.035 * S, 0.012 * S, { upAxis: '-z' });
    const rearConsole = markNamedPart(makeMesh('thruster_rear_service_bay', rearPanelGeo, matCradle));
    rearConsole.position.set(0, L.baseH * 0.65, -(L.rBase - 0.04 * S));
    animGroup.add(rearConsole);
    rearPanelGeo.dispose();

    // 2. Upper Thrust-Mount Yoke Ring & 4 Grounded Cradle Struts
    const yokeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rYoke - 0.09 * S, -0.065 * S],
        [L.rYoke + 0.06 * S, -0.065 * S],
        [L.rYoke + 0.08 * S, -0.03 * S],
        [L.rYoke + 0.08 * S, 0.04 * S],
        [L.rYoke + 0.05 * S, 0.075 * S],
        [L.rYoke - 0.09 * S, 0.075 * S],
        [L.rYoke - 0.11 * S, 0.04 * S],
        [L.rYoke - 0.11 * S, -0.03 * S],
        [L.rYoke - 0.09 * S, -0.065 * S]
    ], 24));
    const yokeRing = markNamedPart(makeMesh('thruster_yoke_ring', yokeGeo, matCradle));
    yokeRing.position.set(0, L.yokeY, 0);
    animGroup.add(yokeRing);
    yokeGeo.dispose();

    const footPadGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.016 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.010 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const footPos = [ca * (L.rBase - 0.10 * S), L.baseH - 0.01 * S, sa * (L.rBase - 0.10 * S)];
        const yokePos = [ca * L.rYoke, L.yokeY, sa * L.rYoke];

        const foot = makeMesh(`thruster_cradle_foot_${i + 1}`, footPadGeo, matCradle);
        foot.position.set(footPos[0], L.baseH + 0.02 * S, footPos[2]);
        foot.rotation.y = -ang;
        animGroup.add(foot);

        const footBolt = makeMesh(`thruster_foot_bolt_${i + 1}`, boltGeo, matHardware);
        footBolt.position.set(ca * (L.rBase - 0.05 * S), L.baseH + 0.052 * S, sa * (L.rBase - 0.05 * S));
        animGroup.add(footBolt);

        makeStrutBetween(`thruster_cradle_leg_${i + 1}`, footPos, yokePos, [0.054 * S, 0.042 * S], matCradle, {
            embed: 0.025 * S, radialSeg: 10, parent: animGroup
        });

        // Cross-ring collar halfway up each strut
        const midPos = [
            footPos[0] * 0.45 + yokePos[0] * 0.55,
            footPos[1] * 0.45 + yokePos[1] * 0.55,
            footPos[2] * 0.45 + yokePos[2] * 0.55
        ];
        const braceBolt = makeMesh(`thruster_strut_clamp_${i + 1}`, boltGeo, matHardware);
        braceBolt.position.set(midPos[0], midPos[1], midPos[2]);
        braceBolt.scale.set(1.5, 1.5, 1.5);
        animGroup.add(braceBolt);
    }
    footPadGeo.dispose();

    // Top-Down Flange Bolts (8 radial bolts around upper yoke)
    for (let b = 0; b < 8; b++) {
        const ang = (b * Math.PI) / 4;
        const yBolt = makeMesh(`thruster_yoke_bolt_${b + 1}`, boltGeo, matHardware);
        yBolt.position.set(Math.cos(ang) * (L.rYoke - 0.01 * S), L.yokeY + 0.082 * S, Math.sin(ang) * (L.rYoke - 0.01 * S));
        animGroup.add(yBolt);
    }
    boltGeo.dispose();

    // Side Cryo-Propellant Port Flanges (port_a on -X, port_b on +X)
    const portGeo = makeLatheProfile([
        [0.055 * S, 0], [0.13 * S, 0], [0.13 * S, 0.038 * S],
        [0.092 * S, 0.038 * S], [0.092 * S, 0.16 * S], [0.055 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`thruster_cryo_port_${sgn < 0 ? 'a' : 'b'}`, portGeo, matPipe));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rYoke + 0.04 * S), L.yokeY, 0);
        animGroup.add(portMesh);
    }
    portGeo.dispose();

    // 3. Articulated Gimbal Pivot & Watertight Parabolic De Laval Rocket Bell
    const bellPivot = markNamedPart(mountPivotAtLocal('bell_gimbal_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'gimbal_nozzle', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const wallThick = 0.042 * S;
    const bellPts = [];
    // Inner injector plate -> inner chamber -> inner throat -> inner bell
    bellPts.push([0, L.chamberTopY - 0.10 * S - L.gimbalY]);
    bellPts.push([L.rChamber - wallThick * 1.15, L.chamberTopY - 0.10 * S - L.gimbalY]);
    bellPts.push([L.rChamber - wallThick * 1.15, L.throatY + 0.08 * S - L.gimbalY]);
    bellPts.push([L.rThroat - wallThick, L.throatY - L.gimbalY]);
    const bellSteps = 10;
    for (let k = 1; k <= bellSteps; k++) {
        const yW = L.throatY - (k / bellSteps) * (L.throatY - L.exitY);
        const rIn = Math.max(0.08 * S, evalBellOuterR(yW) - wallThick);
        bellPts.push([rIn, yW - L.gimbalY]);
    }
    // Rolled exit lip
    bellPts.push([L.rExit - 0.015 * S, L.exitY - 0.012 * S - L.gimbalY]);
    bellPts.push([L.rExit + 0.014 * S, L.exitY - 0.008 * S - L.gimbalY]);
    bellPts.push([L.rExit + 0.018 * S, L.exitY + 0.022 * S - L.gimbalY]);
    // Outer parabolic bell up to throat
    for (let k = 1; k <= bellSteps; k++) {
        const yW = L.exitY + (k / bellSteps) * (L.throatY - L.exitY);
        bellPts.push([evalBellOuterR(yW), yW - L.gimbalY]);
    }
    // Outer combustion chamber & domed injector head
    bellPts.push([L.rChamber, L.throatY + 0.09 * S - L.gimbalY]);
    bellPts.push([L.rChamber, L.chamberTopY - L.gimbalY]);
    bellPts.push([L.rChamber * 0.72, L.chamberTopY + 0.065 * S - L.gimbalY]);
    bellPts.push([0, L.chamberTopY + 0.085 * S - L.gimbalY]);

    const bellGeo = makeLatheProfile(bellPts, 28, null, 38);
    const bellMesh = markNamedPart(makeMesh('thruster_nozzle_bell', bellGeo, matBell));
    bellPivot.add(bellMesh);
    bellGeo.dispose();

    // Localized Internal Plasma Core Plate (<= 10% emissive accent)
    const coreGeo = makeLatheProfile([
        [0, 0], [L.rThroat * 0.74, 0], [L.rThroat * 0.66, -0.05 * S], [0, -0.065 * S]
    ], 16);
    const plasmaCore = markNamedPart(makeMesh('thruster_plasma_injector', coreGeo, matGlow, false));
    plasmaCore.position.set(0, L.throatY + 0.02 * S - L.gimbalY, 0);
    bellPivot.add(plasmaCore);
    coreGeo.dispose();

    // Throat Stiffening Collar
    const throatCollarGeo = new THREE.TorusGeometry(L.rThroat + 0.018 * S, 0.032 * S, 10, 22);
    throatCollarGeo.rotateX(Math.PI * 0.5);
    const throatCollar = makeMesh('thruster_throat_collar', throatCollarGeo, matCradle);
    throatCollar.position.set(0, L.throatY - L.gimbalY, 0);
    bellPivot.add(throatCollar);
    throatCollarGeo.dispose();

    // Parametric Regenerative Cooling Bands (structure knob: 2..5 rings)
    for (let b = 0; b < L.coolingBands; b++) {
        const frac = (b + 0.5) / L.coolingBands;
        const yBand = L.exitY + 0.08 * S + frac * (L.throatY - L.exitY - 0.16 * S);
        const rBand = evalBellOuterR(yBand);
        const bandGeo = new THREE.TorusGeometry(rBand + 0.008 * S, 0.022 * S, 8, 24);
        bandGeo.rotateX(Math.PI * 0.5);
        const bandMesh = makeMesh(`thruster_cooling_band_${b + 1}`, bandGeo, b % 2 === 0 ? matHardware : matCradle);
        bandMesh.position.set(0, yBand - L.gimbalY, 0);
        bellPivot.add(bandMesh);
        bandGeo.dispose();
    }

    // Axial Cooling-Channel Ribs (6 external regenerative ducts)
    const ribCount = 6;
    for (let r = 0; r < ribCount; r++) {
        const ang = (r * Math.PI * 2) / ribCount;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const ribPts = [];
        for (let s = 0; s <= 5; s++) {
            const yW = L.exitY + 0.05 * S + (s / 5) * (L.throatY - L.exitY - 0.08 * S);
            const rSurf = evalBellOuterR(yW) + 0.006 * S;
            ribPts.push([ca * rSurf, yW - L.gimbalY, sa * rSurf]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.018 * S, 0.015 * S, 0.013 * S], 10, 6, { capEnds: true });
        bellPivot.add(makeMesh(`thruster_cooling_rib_${r + 1}`, ribGeo, matPipe));
        ribGeo.dispose();
    }

    // 4. Top Crown & Mandatory Rotary Mechanism (`rotor_pivot`, Y-axis Impeller)
    const crownBridge = markNamedPart(makeMesh(
        'thruster_crown_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rYoke * 1.92, 0.11 * S, 0.24 * S, 0.024 * S, 2, 2.5)),
        matCradle
    ));
    crownBridge.position.set(0, L.yokeY + 0.10 * S, 0);
    animGroup.add(crownBridge);

    const rotorHousingGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.08 * S], [0.16 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    const rotorHousing = makeMesh('thruster_impeller_housing', rotorHousingGeo, matCradle);
    rotorHousing.position.set(0, L.yokeY + 0.14 * S, 0);
    animGroup.add(rotorHousing);
    rotorHousingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.yokeY + 0.28 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.09 * S, -0.05 * S], [0.09 * S, 0.055 * S], [0.05 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('thruster_impeller_hub', hubGeo, matRotorY)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.15 * S, 0.048 * S, 0.024 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const blade = makeMesh(`thruster_impeller_blade_${i + 1}`, bladeGeo, matRotorY);
        blade.position.set(Math.cos(ang) * 0.14 * S, 0, Math.sin(ang) * 0.14 * S);
        blade.rotation.y = -ang;
        blade.rotation.x = 0.38;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rRotor, 0.020 * S, 8, 22);
    shroudGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('thruster_impeller_shroud', shroudGeo, matRotorY));
    shroudGeo.dispose();

    // Front Analog Cryo-Pressure Gauge (Circular Decal on Lathe Cap)
    const dialGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rDial, -0.045 * S], [L.rDial, 0.032 * S], [L.rDial * 0.92, 0.042 * S], [0, 0.042 * S]
    ], 18);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialMesh = markNamedPart(makeMesh('thruster_pressure_dial', dialGeo, matHardware));
    dialMesh.position.set(0.24 * S, L.yokeY + 0.10 * S, 0.13 * S);
    animGroup.add(dialMesh);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_thruster_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.45);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('thruster_gauge_face', dialMesh, matGauge, [L.rDial * 1.66, L.rDial * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Status Beacon & Sensor Mast on +X Shoulder (outside rotor_pivot sweep)
    const beaconBase = makeMesh('thruster_beacon_base', makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.044 * S, 0.056 * S], [0, 0.056 * S]
    ], 10), matCradle);
    beaconBase.position.set(L.rYoke - 0.02 * S, L.yokeY + 0.15 * S, 0.04 * S);
    const beaconLens = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconLens.position.set(L.rYoke - 0.02 * S, L.yokeY + 0.22 * S, 0.04 * S);
    animGroup.add(beaconBase, beaconLens);

    // 5. Optional Gimbal Actuators & Asymmetric Side Turbopump (`hasGimbalRig`)
    if (hasGimbalRig) {
        // Dual Telescoping Gimbal Pistons (look_at_pair across bell_gimbal_pivot)
        for (const sgn of [-1, 1]) {
            const lugYWorld = L.throatY + 0.04 * S;
            const ptA = [sgn * (L.rYoke - 0.02 * S), L.yokeY - 0.02 * S, 0.16 * S];
            const ptBLocal = [sgn * (L.rThroat + 0.02 * S), lugYWorld - L.gimbalY, 0.10 * S];
            buildTelescopingPiston(
                `gimbal_piston_${sgn < 0 ? 'r' : 'l'}`,
                animGroup, ptA,
                bellPivot, ptBLocal,
                [0.036 * S, 0.022 * S],
                { cylinder: matCradle, rod: matHardware },
                { embed: 0.018 * S, maxStrokeRatio: 0.35 }
            );
        }

        // Hero Asymmetric Side Turbopump Housing (-X flank) + Z-Axis Drive Gear (`gear_pivot`)
        const pumpHousing = markNamedPart(makeMesh(
            'thruster_turbopump_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.26 * S, 0.03 * S, 2, 2.5)),
            matCradle
        ));
        pumpHousing.position.set(-(L.rYoke + 0.12 * S), L.throatY + 0.08 * S, -0.02 * S);
        animGroup.add(pumpHousing);

        // Structural bracket tying turbopump cleanly to yoke
        makeStrutBetween(
            'thruster_pump_bracket',
            [-(L.rYoke - 0.04 * S), L.yokeY - 0.02 * S, -0.02 * S],
            [-(L.rYoke + 0.12 * S), L.throatY + 0.22 * S, -0.02 * S],
            0.042 * S, matCradle, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-(L.rYoke + 0.12 * S), L.throatY + 0.08 * S, 0.145 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.45), 0.055 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }));
        gearPivot.add(markNamedPart(makeMesh('thruster_pump_gear', cogGeo, matGearZ)));
        cogGeo.dispose();

        // Cryo-Feed Manifold Pipe curving from Turbopump into Rear Preburner / Chamber
        const feedPts = [
            [-(L.rYoke + 0.12 * S), L.throatY - 0.06 * S, -0.04 * S],
            [-(L.rYoke + 0.08 * S), L.throatY - 0.26 * S, -0.22 * S],
            [-0.24 * S, L.throatY - 0.22 * S, -0.34 * S],
            [0, L.throatY + 0.04 * S, -(L.rChamber - 0.02 * S)]
        ];
        const feedGeo = makeTaperedTube(feedPts, 0.044 * S, 16, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('thruster_cryo_manifold', feedGeo, matPipe)));
        feedGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rYoke + 0.20 * S), L.yokeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rYoke + 0.20 * S, L.yokeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', bellPivot, [0, L.exitY - L.gimbalY, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(plinthMesh, { name: 'col_thruster_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_thruster_assembly', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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