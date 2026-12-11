// Asset: rocket_dish_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Azimuth + Elevation + Telescoping Pistons)
// Massing: Octagonal launchpad plinth -> finned rocket pedestal -> U-yoke turntable -> parabolic dish & rocket-nosecone feed horn

export const meta = {
    id: 'rocket_dish_antenna',
    name: 'Rocket Dish Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'telemetry_dish', 'pipe_ports'],
    sceneTags: ['space', 'rocket', 'dish', 'antenna', 'radar', 'telemetry', 'launchpad', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_white', options: ['nasa_white', 'orbital_orange', 'deep_space_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        hasTelemetryRack: { type: 'boolean', group: 'structure', default: true },
        hasFeedShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Launchpad Telemetry White',
            values: { colorway: 'nasa_white', accentColor: '', dishRadius: 1.05, hasTelemetryRack: true, hasFeedShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Dish',
            values: { colorway: 'deep_space_navy', accentColor: '', dishRadius: 0.85, hasTelemetryRack: false, hasFeedShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Orbital Array',
            values: { colorway: 'orbital_orange', accentColor: '', dishRadius: 1.25, hasTelemetryRack: true, hasFeedShroud: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Lock',
            values: { colorway: 'nasa_white', accentColor: '#00E5FF', dishRadius: 1.10, hasTelemetryRack: true, hasFeedShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Field Dish',
            values: { colorway: 'orbital_orange', accentColor: '#FF9E2C', dishRadius: 1.00, hasTelemetryRack: false, hasFeedShroud: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rocket_launch_pad', 'space_telemetry_console', 'orbital_fuel_tank', 'lunar_rover_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_white', 'orbital_orange', 'deep_space_navy'], 'nasa_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.85, 1.25, 1.05);
    const hasTelemetryRack = options.hasTelemetryRack !== undefined ? Boolean(options.hasTelemetryRack) : true;
    const hasFeedShroud = options.hasFeedShroud !== undefined ? Boolean(options.hasFeedShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, hasTelemetryRack, hasFeedShroud, nightMode, scale: S });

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
        nasa_white: {
            hull: '#E6ECF2',
            pedestal: '#D5DEE8',
            accent: '#E05A2B',
            frame: '#3A414A',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            concrete: '#5C636E',
            glow: '#00E5FF'
        },
        orbital_orange: {
            hull: '#E8E4DC',
            pedestal: '#D9642A',
            accent: '#F0A830',
            frame: '#2E343D',
            metal: '#B4C0CC',
            brass: '#D4A24C',
            concrete: '#525862',
            glow: '#FF9E2C'
        },
        deep_space_navy: {
            hull: '#CBD6E2',
            pedestal: '#2D4363',
            accent: '#3B8FD9',
            frame: '#242B36',
            metal: '#B8C4D0',
            brass: '#C89B46',
            concrete: '#49505C',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.92 * S,
        plinthH: 0.22 * S,
        rPedestalBot: 0.44 * S,
        rPedestalTop: 0.34 * S,
        pedestalH: 1.08 * S,
        slewY: 1.30 * S,
        rSlew: 0.38 * S,
        rTurntable: 0.46 * S,
        turntableH: 0.14 * S,
        yokeHalfW: 0.40 * S,
        trunnionLocalY: 0.78 * S,
        rDish: dishRadius * S,
        dishDepth: 0.30 * dishRadius * S,
        dishWall: 0.045 * S,
        rHub: 0.24 * S,
        feedZ: (0.72 * dishRadius + 0.18) * S,
        rFeed: 0.13 * S,
        hasTelemetryRack,
        hasFeedShroud
    });

    const matDishHull = makeMat('mat_antenna_dish', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        aoAxis: 'radial_z',
        weathering: roleProfile.weatheringPreset
    });
    const matPedestal = makeMat('mat_antenna_pedestal', 'primary_surface', {
        color: pal.pedestal,
        roughness: 0.46,
        metalness: 0.10,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matAccent = makeMat('mat_antenna_accent', 'secondary_trim', {
        color: pal.accent,
        roughness: 0.36,
        metalness: 0.12
    });
    const matFrame = makeMat('mat_antenna_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matMetalY = makeMat('mat_antenna_metal_y', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_antenna_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_antenna_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matConcrete = makeMat('mat_antenna_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matRubber = makeMat('mat_antenna_rubber', 'secondary_trim', {
        color: '#252A32',
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_antenna_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_antenna_dish) matByName.mat_antenna_dish.color.set(p.hull);
        if (matByName.mat_antenna_pedestal) matByName.mat_antenna_pedestal.color.set(p.pedestal);
        if (matByName.mat_antenna_accent) matByName.mat_antenna_accent.color.set(p.accent);
        if (matByName.mat_antenna_frame) matByName.mat_antenna_frame.color.set(p.frame);
        if (matByName.mat_antenna_metal_y) matByName.mat_antenna_metal_y.color.set(p.metal);
        if (matByName.mat_antenna_concrete) matByName.mat_antenna_concrete.color.set(p.concrete);
        if (matByName.mat_antenna_beacon) {
            matByName.mat_antenna_beacon.color.set(g);
            setDayEmissive(matByName.mat_antenna_beacon, g, 0.35);
            setNightEmissive(matByName.mat_antenna_beacon, g, 1.65);
        }
    });

    // 1. Octagonal Launchpad Plinth & Rocket Stabilizer Outriggers
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.94, L.plinthH * 0.56],
        [L.rPlinth * 0.94, L.plinthH * 0.88],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('antenna_launchpad_plinth', plinthGeo, matConcrete));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const footGeo = makeRoundedBox(0.30 * S, 0.14 * S, 0.38 * S, 0.025 * S, 2, 2.5);
    const padGeo = makeRoundedBox(0.32 * S, 0.04 * S, 0.40 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);
        const foot = makeMesh(`antenna_outrigger_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(cx * (L.rPlinth * 0.98), 0.09 * S, cz * (L.rPlinth * 0.98));
        foot.rotation.y = ang;
        animGroup.add(foot);

        const pad = makeMesh(`antenna_outrigger_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(cx * (L.rPlinth * 0.98), 0.02 * S, cz * (L.rPlinth * 0.98));
        pad.rotation.y = ang;
        animGroup.add(pad);

        const bolt = makeMesh(`antenna_outrigger_bolt_${i + 1}`, boltGeo, matMetalY);
        bolt.position.set(cx * (L.rPlinth * 1.05), 0.175 * S, cz * (L.rPlinth * 1.05));
        bolt.rotation.y = ang;
        animGroup.add(bolt);

        makeStrutBetween(
            `antenna_outrigger_gusset_${i + 1}`,
            [cx * (L.rPlinth * 0.92), 0.15 * S, cz * (L.rPlinth * 0.92)],
            [cx * (L.rPedestalBot * 0.88), L.plinthH + 0.34 * S, cz * (L.rPedestalBot * 0.88)],
            [0.055 * S, 0.045 * S],
            matAccent,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    // Conduit pipe ports on left & right of plinth
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`antenna_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rPlinth * 0.86), L.plinthH * 0.52, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 2. Finned Aerospace Pedestal Tower & Slew-Ring Collar
    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestalBot * 1.12, 0],
        [L.rPedestalBot * 1.12, 0.08 * S],
        [L.rPedestalBot, 0.14 * S],
        [L.rPedestalTop * 1.04, L.pedestalH * 0.78],
        [L.rPedestalTop, L.pedestalH * 0.90],
        [L.rPedestalTop * 1.10, L.pedestalH * 0.94],
        [L.rPedestalTop * 1.10, L.pedestalH],
        [0, L.pedestalH]
    ], lodSeg(20, 12)));
    const pedestalMesh = markNamedPart(makeMesh('antenna_pedestal_tower', pedestalGeo, matPedestal));
    pedestalMesh.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(pedestalMesh);

    const stripeBandGeo = makeLatheProfile([
        [0, 0], [L.rPedestalTop * 1.08, 0], [L.rPedestalTop * 1.06, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(20, 12));
    const stripeBand = makeMesh('antenna_pedestal_stripe', stripeBandGeo, matAccent);
    stripeBand.position.set(0, L.plinthH + L.pedestalH * 0.62, 0);
    animGroup.add(stripeBand);

    // Front recessed service hatch on pedestal
    const hatchGeo = makeRecessedPanel(0.32 * S, 0.42 * S, 0.10 * S, 0.04 * S, 0.03 * S, 0.014 * S, { upAxis: '+z' });
    const hatchMesh = markNamedPart(makeMesh('antenna_service_hatch', hatchGeo, matFrame));
    hatchMesh.position.set(0, L.plinthH + 0.40 * S, L.rPedestalBot * 0.88);
    animGroup.add(hatchMesh);

    const matMissionDecal = makeCanvasDecal('mat_antenna_mission_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SAT-09', w * 0.5, h * 0.42, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('TELEMETRY', w * 0.5, h * 0.68, w - 44);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(36, h * 0.78, w - 72, 16);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('antenna_hatch_screen', hatchMesh, matMissionDecal, [0.22 * S, 0.26 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.03 * S,
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Slew-ring gear collar at L.slewY
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlew * 1.08, L.rSlew * 0.94, 0.48),
        0.09 * S,
        0.012 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('antenna_slew_ring', slewGeo, matMetalY));
    slewRing.position.set(0, L.slewY - 0.04 * S, 0);
    animGroup.add(slewRing);

    // Optional asymmetric side telemetry rack (strictly below dish sweep envelope)
    if (L.hasTelemetryRack) {
        const rackX = -L.rPlinth * 0.68;
        const rackZ = -L.rPlinth * 0.52;
        const rackH = 0.44 * S;
        const rackBox = markNamedPart(makeMesh(
            'antenna_telemetry_rack',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, rackH, 0.30 * S, 0.025 * S, 2, 2.5)),
            matFrame
        ));
        rackBox.position.set(rackX, L.plinthH + rackH * 0.5 - 0.01 * S, rackZ);
        rackBox.rotation.y = 0.38;
        animGroup.add(rackBox);

        const rackCap = makeMesh('antenna_rack_cap', makeRoundedBox(0.41 * S, 0.045 * S, 0.33 * S, 0.012 * S, 1, 2.5), matAccent);
        rackCap.position.set(rackX, L.plinthH + rackH + 0.01 * S, rackZ);
        rackCap.rotation.y = 0.38;
        animGroup.add(rackCap);

        const beaconBase = makeMesh('antenna_rack_beacon_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10), matMetalY);
        beaconBase.position.set(rackX, L.plinthH + rackH + 0.03 * S, rackZ);
        const beaconOrb = makeMesh('antenna_rack_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
        beaconOrb.position.set(rackX, L.plinthH + rackH + 0.085 * S, rackZ);
        animGroup.add(beaconBase, beaconOrb);

        makeStrutBetween(
            'antenna_rack_conduit',
            [rackX + 0.14 * S, L.plinthH + 0.18 * S, rackZ + 0.08 * S],
            [-L.rPedestalBot * 0.72, L.plinthH + 0.24 * S, -L.rPedestalBot * 0.42],
            0.032 * S,
            matRubber,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 3. Azimuth Turret Assembly (turret_yaw_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turntableGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTurntable, 0],
        [L.rTurntable, L.turntableH * 0.72],
        [L.rTurntable * 0.92, L.turntableH],
        [0, L.turntableH]
    ], lodSeg(20, 12)));
    const turntableMesh = markNamedPart(makeMesh('antenna_turntable_deck', turntableGeo, matFrame));
    turretYaw.add(turntableMesh);

    // Twin U-yoke trunnion arms
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.trunnionLocalY + 0.04 * S, 0.28 * S, 0.026 * S, 2, 2.4));
    const trunnionCapGeo = makeLatheProfile([
        [0, -0.10 * S], [0.135 * S, -0.10 * S], [0.135 * S, 0.10 * S], [0, 0.10 * S]
    ], lodSeg(16, 10));
    trunnionCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`antenna_yoke_arm_${sideTag}`, yokeArmGeo, matPedestal));
        arm.position.set(sgn * L.yokeHalfW, L.turntableH * 0.5 + L.trunnionLocalY * 0.46, 0);
        turretYaw.add(arm);

        const cap = makeMesh(`antenna_trunnion_housing_${sideTag}`, trunnionCapGeo, matMetalY);
        cap.position.set(sgn * L.yokeHalfW, L.trunnionLocalY, 0);
        turretYaw.add(cap);

        makeStrutBetween(
            `antenna_yoke_brace_${sideTag}`,
            [sgn * (L.yokeHalfW * 0.92), L.turntableH + 0.34 * S, 0.02 * S],
            [sgn * (L.rTurntable * 0.42), L.turntableH * 0.65, 0.02 * S],
            0.04 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYaw }
        );
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    // Rear azimuth drive motor & cooling fins (back_34 hero detail)
    const motorGeo = makeLatheProfile([
        [0, -0.22 * S], [0.14 * S, -0.22 * S], [0.16 * S, -0.18 * S],
        [0.16 * S, 0.18 * S], [0.14 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(14, 10));
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('antenna_azimuth_motor', motorGeo, matFrame));
    motorMesh.position.set(0, L.turntableH + 0.16 * S, -0.34 * S);
    turretYaw.add(motorMesh);

    const motorFinGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`antenna_motor_fin_${f + 1}`, motorFinGeo, matMetalY);
        fin.position.set(0, L.turntableH + 0.09 * S + f * 0.07 * S, -0.49 * S);
        turretYaw.add(fin);
    }
    motorFinGeo.dispose();

    // 4. Elevation Dish Assembly (barrel_pitch_pivot -> dish_pitch_offset)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-45, 12] }
    }));

    const dishPitchHost = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [-0.46, 0, 0] });

    // Central elevation trunnion axle & backing receiver hub
    makeStrutBetween(
        'antenna_trunnion_axle',
        [-L.yokeHalfW, 0, 0],
        [L.yokeHalfW, 0, 0],
        0.065 * S,
        matChrome,
        { embed: 0.04 * S, radialSeg: 10, parent: dishPitchHost }
    );

    const hubBox = markNamedPart(makeMesh(
        'antenna_dish_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.40 * S, 0.36 * S, 0.036 * S, 2, 2.4)),
        matFrame
    ));
    hubBox.position.set(0, 0, -0.04 * S);
    dishPitchHost.add(hubBox);

    // Rear rocket-style counterweight drum (back_34 silhouette)
    const cwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.26 * S],
        [0.14 * S, -0.26 * S],
        [0.21 * S, -0.18 * S],
        [0.21 * S, 0.04 * S],
        [0.16 * S, 0.08 * S],
        [0, 0.08 * S]
    ], lodSeg(16, 10)));
    cwGeo.rotateX(Math.PI * 0.5);
    const counterweight = markNamedPart(makeMesh('antenna_counterweight_drum', cwGeo, matAccent));
    counterweight.position.set(0, 0, -0.22 * S);
    dishPitchHost.add(counterweight);

    // Parabolic dish reflector (watertight double-walled lathe profile, opening toward +Z)
    const dishPts = [];
    const steps = 8;
    dishPts.push([0, 0]);
    for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const r = t * L.rDish;
        const zBack = t * t * L.dishDepth;
        dishPts.push([r, zBack]);
    }
    dishPts.push([L.rDish + 0.025 * S, L.dishDepth + 0.015 * S]);
    dishPts.push([L.rDish + 0.025 * S, L.dishDepth + L.dishWall + 0.015 * S]);
    dishPts.push([L.rDish * 0.97, L.dishDepth + L.dishWall + 0.025 * S]);
    for (let i = steps - 1; i >= 1; i--) {
        const t = i / steps;
        const r = t * L.rDish * 0.96;
        const zFront = t * t * L.dishDepth + L.dishWall;
        dishPts.push([r, zFront]);
    }
    dishPts.push([0, L.dishWall]);

    const dishGeo = makeLatheProfile(dishPts, lodSeg(28, 16));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('antenna_parabolic_dish', dishGeo, matDishHull));
    dishMesh.position.set(0, 0, 0.10 * S);
    dishPitchHost.add(dishMesh);

    // 6 radial structural backing ribs behind the dish
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const rx = Math.cos(ang);
        const ry = Math.sin(ang);
        makeStrutBetween(
            `antenna_dish_rib_${i + 1}`,
            [rx * 0.18 * S, ry * 0.18 * S, 0.02 * S],
            [rx * (L.rDish * 0.92), ry * (L.rDish * 0.92), 0.10 * S + L.dishDepth * 0.84],
            [0.036 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: dishPitchHost }
        );
    }

    // Center reflector hub cap + circular telemetry target decal
    const centerCapGeo = makeLatheProfile([
        [0, 0], [L.rHub, 0], [L.rHub * 0.92, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(18, 12));
    centerCapGeo.rotateX(Math.PI * 0.5);
    const centerCap = markNamedPart(makeMesh('antenna_dish_center_cap', centerCapGeo, matFrame));
    centerCap.position.set(0, 0, 0.10 * S + L.dishWall - 0.01 * S);
    dishPitchHost.add(centerCap);

    const matDishDial = makeCanvasDecal('mat_antenna_dish_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A222E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.5); ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.16); ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('antenna_dish_target_decal', centerCap, matDishDial, [L.rHub * 1.65, L.rHub * 1.65], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: dishPitchHost
    });

    // Optional perimeter rim clamps & rocket-fin feed shroud
    if (L.hasFeedShroud) {
        const clampGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.10 * S, 0.016 * S, 1, 2.5);
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const clampMesh = makeMesh(`antenna_rim_clamp_${i + 1}`, clampGeo, matAccent);
            clampMesh.position.set(
                Math.cos(ang) * (L.rDish + 0.01 * S),
                Math.sin(ang) * (L.rDish + 0.01 * S),
                0.10 * S + L.dishDepth + L.dishWall * 0.55
            );
            clampMesh.rotation.z = ang;
            dishPitchHost.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // 5. Quadrapod Struts & Rocket-Nosecone Feed Horn
    const anchorR = L.rDish * 0.66;
    const anchorZ = 0.10 * S + 0.66 * 0.66 * L.dishDepth + L.dishWall;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ax = Math.cos(ang);
        const ay = Math.sin(ang);
        makeStrutBetween(
            `antenna_quadrapod_strut_${i + 1}`,
            [ax * anchorR, ay * anchorR, anchorZ - 0.01 * S],
            [ax * (L.rFeed * 0.72), ay * (L.rFeed * 0.72), L.feedZ],
            [0.026 * S, 0.020 * S],
            matMetalY,
            { embed: 0.02 * S, radialSeg: 8, parent: dishPitchHost }
        );
    }

    const feedBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.14 * S],
        [L.rFeed * 0.75, -0.14 * S],
        [L.rFeed * 1.15, -0.06 * S],
        [L.rFeed * 1.05, 0.12 * S],
        [L.rFeed * 0.72, 0.24 * S],
        [L.rFeed * 0.36, 0.32 * S],
        [0, 0.34 * S]
    ], lodSeg(18, 12)));
    feedBodyGeo.rotateX(Math.PI * 0.5);
    const feedBody = markNamedPart(makeMesh('antenna_rocket_feed_horn', feedBodyGeo, matPedestal));
    feedBody.position.set(0, 0, L.feedZ);
    dishPitchHost.add(feedBody);

    const waveguideGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rFeed * 1.24, -0.04 * S], [L.rFeed * 1.24, 0.04 * S], [0, 0.04 * S]
    ], lodSeg(16, 10));
    waveguideGeo.rotateX(Math.PI * 0.5);
    const waveguideCollar = makeMesh('antenna_feed_collar', waveguideGeo, matBrass);
    waveguideCollar.position.set(0, 0, L.feedZ + 0.02 * S);
    dishPitchHost.add(waveguideCollar);

    if (L.hasFeedShroud) {
        const finGeo = makeRoundedBox(0.028 * S, 0.16 * S, 0.20 * S, 0.008 * S, 1, 2.5);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
            const fin = makeMesh(`antenna_rocket_feed_fin_${i + 1}`, finGeo, matAccent);
            fin.position.set(
                Math.cos(ang) * (L.rFeed * 1.08),
                Math.sin(ang) * (L.rFeed * 1.08),
                L.feedZ - 0.02 * S
            );
            fin.rotation.z = ang - Math.PI * 0.5;
            dishPitchHost.add(fin);
        }
        finGeo.dispose();
    }

    // Standard Energy/Telemetry Emitter Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishPitchHost, [0, 0, L.feedZ + 0.32 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterTip = makeMesh('antenna_signal_emitter', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false);
    corePivot.add(emitterTip);
    const emitterRingGeo = new THREE.TorusGeometry(0.082 * S, 0.016 * S, 8, 16);
    corePivot.add(makeMesh('antenna_signal_ring', emitterRingGeo, matGlow, false));
    emitterRingGeo.dispose();

    // 6. Coupled Twin Hydraulic Elevation Actuators (buildTelescopingPiston)
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `antenna_elev_piston_${sideTag}`,
            turretYaw,
            [sgn * 0.24 * S, L.turntableH + 0.08 * S, -0.26 * S],
            dishPitchHost,
            [sgn * 0.24 * S, -0.14 * S, -0.16 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.5 }
        );
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rPlinth * 0.86 + 0.16 * S), L.plinthH * 0.52, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPlinth * 0.86 + 0.16 * S, L.plinthH * 0.52, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishPitchHost, [0, 0, L.feedZ + 0.36 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthMesh, pedestalMesh], { name: 'col_antenna_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_antenna_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(dishPitchHost, { name: 'col_antenna_dish', type: 'sphere', parentNode: dishPitchHost, layer: 'mechanism' });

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