// Asset: road_roller | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle

export const meta = {
    id: 'road_roller',
    name: 'Heavy Vibratory Road Roller',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_ripper'],
    sceneTags: ['vehicle', 'construction', 'roller', 'compactor', 'heavy_machinery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'asphalt_orange', 'civic_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.64, max: 4.28, step: 0.16 },
        hasRearRipper: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Site Compactor Pro',
            values: { colorway: 'safety_yellow', accentColor: '', chassisLength: 3.96, hasRearRipper: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Urban Tandem Compact',
            values: { colorway: 'civic_teal', accentColor: '', chassisLength: 3.64, hasRearRipper: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Highway Heavy Scarifier',
            values: { colorway: 'safety_yellow', accentColor: '', chassisLength: 4.28, hasRearRipper: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Paving Shift',
            values: { colorway: 'asphalt_orange', accentColor: '#FF9E2C', chassisLength: 3.96, hasRearRipper: false, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Municipal Heavy Duty',
            values: { colorway: 'asphalt_orange', accentColor: '#00E5FF', chassisLength: 4.12, hasRearRipper: true, openAmount: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_excavator_crawler', 'asphalt_paver_rig', 'site_dump_truck', 'modular_highway_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'asphalt_orange', 'civic_teal'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.64, 4.28, 3.96);
    const hasRearRipper = options.hasRearRipper !== undefined ? Boolean(options.hasRearRipper) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRearRipper, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: {
            body: '#E5A922',
            secondary: '#2B3038',
            iron: '#3A414A',
            drum: '#B8C4D0',
            rim: '#D4A24C',
            caliper: '#C93B4B',
            tank: '#2F6FD6',
            light: '#FF9E2C'
        },
        asphalt_orange: {
            body: '#D95D24',
            secondary: '#252A32',
            iron: '#353B44',
            drum: '#C2CDD8',
            rim: '#E2C285',
            caliper: '#FF9E2C',
            tank: '#3B8C5A',
            light: '#00E5FF'
        },
        civic_teal: {
            body: '#2C8C99',
            secondary: '#232830',
            iron: '#3A414A',
            drum: '#B8C4D0',
            rim: '#D4A24C',
            caliper: '#E63946',
            tank: '#E2C285',
            light: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const beaconHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.35,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.92 * S,
        roofY: 1.64 * S,
        rDrum: 0.52 * S,
        drumHalfW: 0.43 * S,
        drumSpanX: 0.45 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.82 * S,
        doorFrontZ: 0.42 * S,
        doorRearZ: -0.34 * S,
        doorBotY: 0.42 * S,
        yokeBarZ: (chassisLength * 0.31 + 0.62) * S,
        hoodRearZ: -chassisLength * 0.5 * S + 0.04 * S,
        ripperPivotY: 0.40 * S,
        ripperPivotZ: -chassisLength * 0.5 * S - 0.04 * S
    });

    const matBody = makeMat('mat_roller_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.28,
        metalness: 0.14,
        hdrClearcoat: 0.65,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_roller_trim', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.76,
        metalness: 0.08,
        microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_roller_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.46,
        metalness: 0.48,
        hdrMetalness: 0.78,
        weathering: 'subtle'
    });
    const matDrumSteel = makeMat('mat_roller_drum', 'metal_hardware', {
        color: pal.drum,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matDrumHub = makeMat('mat_roller_drum_hub', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.52,
        metalness: 0.38,
        aoAxis: 'radial_y'
    });
    const matTire = makeMat('mat_roller_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_roller_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_roller_rotor', 'metal_hardware', {
        color: '#6E7682',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_roller_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.20,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_roller_chrome', 'metal_hardware', {
        color: '#D8E2EC',
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_roller_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWaterTank = makeMat('mat_roller_tank', 'cloth_accent', {
        color: pal.tank,
        roughness: 0.42,
        metalness: 0.06
    });
    const matGlass = makeMat('mat_roller_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.52,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_roller_headlight', 'emissive_core', {
        color: '#FFF6E5',
        roughness: 0.12,
        metalness: 0.05,
        emissive: '#FFF6E5',
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matBeacon = makeMat('mat_roller_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_roller_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('decal_roller_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(16, 24, w - 32, h - 48);
        ctx.strokeStyle = '#E5A922';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 30, w - 44, h - 60);

        ctx.fillStyle = '#E5A922';
        for (let i = 0; i < 6; i++) {
            const x0 = 36 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, h - 42);
            ctx.lineTo(x0 + 36, h - 42);
            ctx.lineTo(x0 + 58, h - 92);
            ctx.lineTo(x0 + 22, h - 92);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HD-900 VIBRO', 42, 112, w - 84);

        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('COMPACT-PRO // 14T', 42, 174, w - 84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });

    const matRoofSerialDecal = makeCanvasDecal('decal_roller_roof_serial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(24, 32, w - 48, h - 64);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.strokeRect(30, 38, w - 60, h - 76);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CR-09', w * 0.5, h * 0.5, w - 96);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const bx = rHex(applied.accentColor, p.light);
        if (matByName.mat_roller_body) matByName.mat_roller_body.color.set(p.body);
        if (matByName.mat_roller_trim) matByName.mat_roller_trim.color.set(p.secondary);
        if (matByName.mat_roller_iron) matByName.mat_roller_iron.color.set(p.iron);
        if (matByName.mat_roller_drum) matByName.mat_roller_drum.color.set(p.drum);
        if (matByName.mat_roller_rim) matByName.mat_roller_rim.color.set(p.rim);
        if (matByName.mat_roller_caliper) matByName.mat_roller_caliper.color.set(p.caliper);
        if (matByName.mat_roller_tank) matByName.mat_roller_tank.color.set(p.tank);
        if (matByName.mat_roller_beacon) {
            matByName.mat_roller_beacon.color.set(bx);
            setDayEmissive(matByName.mat_roller_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_roller_beacon, bx, 1.65);
        }
    });

    // 1. Primary Single-Root Kinematic Host: chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Arch-cutout chassis clearing both the large front vibratory drum and rear drive tires
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.08 * S,
        hoodLength: 1.18 * S,
        trunkLength: 1.24 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rDrum, clearance: 0.075 * S, tireWidth: L.width * 0.96 },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('roller_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // 2. Heavy Front Articulated Yoke Frame, Scraper Blade & Pressurized Water Sprinkler System
    const yokeArchW = L.width + 0.14 * S;
    const yokeCrossbeam = markNamedPart(makeMesh(
        'front_yoke_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(yokeArchW, 0.16 * S, 0.22 * S, 0.028 * S, 2, L.smoothness)),
        matIron
    ));
    yokeCrossbeam.position.set(0, L.rDrum + 0.06 * S, L.yokeBarZ);
    chassisPivot.add(yokeCrossbeam);

    // Articulation kingpin turret bridge linking front yoke to mid-frame
    const kingpinHousing = makeMesh(
        'articulation_kingpin_housing',
        makeLatheProfile([
            [0, 0],
            [0.22 * S, 0],
            [0.24 * S, 0.12 * S],
            [0.20 * S, 0.34 * S],
            [0, 0.34 * S]
        ], 14),
        matIron
    );
    kingpinHousing.position.set(0, L.groundClearance + 0.08 * S, L.frontAxleZ - 0.56 * S);
    chassisPivot.add(kingpinHousing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideArm = makeMesh(
            `yoke_side_arm_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.88 * S, 0.024 * S, 2, L.smoothness)),
            matIron
        );
        sideArm.position.set(sgn * (L.width * 0.5 + 0.025 * S), L.rDrum, L.frontAxleZ + 0.24 * S);
        chassisPivot.add(sideArm);

        const bearingBlock = makeMesh(
            `drum_bearing_block_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.28 * S, 0.025 * S, 2, L.smoothness)),
            matTrim
        );
        bearingBlock.position.set(sgn * (L.width * 0.5 + 0.035 * S), L.rDrum, L.frontAxleZ);
        chassisPivot.add(bearingBlock);

        // Dual hydraulic steering cylinders bridging chassis mid-frame to front yoke arms
        makeStrutBetween(
            `yoke_steer_cylinder_${tag}`,
            [sgn * 0.58 * S, L.groundClearance + 0.16 * S, L.frontAxleZ - 0.52 * S],
            [sgn * (L.width * 0.46), L.rDrum - 0.04 * S, L.frontAxleZ - 0.06 * S],
            [0.042 * S, 0.028 * S],
            matChrome,
            { embed: 0.025 * S, parent: chassisPivot }
        );
    }

    // Front drum mud scraper bar & urethane blade
    const scraperBar = makeMesh(
        'drum_scraper_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.075 * S, 0.065 * S, 0.012 * S, 2, L.smoothness)),
        matTrim
    );
    scraperBar.position.set(0, L.rDrum - 0.18 * S, L.yokeBarZ - 0.05 * S);
    scraperBar.rotation.x = 0.28;
    chassisPivot.add(scraperBar);

    // Front pressurized water sprinkler manifold pipe + 5 brass spray nozzles
    const rRollerPipe = 0.022 * S;
    const sprinklerPipeGeo = makeTaperedTube(
        [[-L.width * 0.46, 0, 0], [0, 0, 0], [L.width * 0.46, 0, 0]],
        rRollerPipe,
        8,
        8,
        { capEnds: true }
    );
    const sprinklerPipe = makeMesh('water_sprinkler_manifold', sprinklerPipeGeo, matChrome);
    sprinklerPipe.position.set(0, L.rDrum + 0.19 * S, L.yokeBarZ - 0.03 * S);
    chassisPivot.add(sprinklerPipe);
    sprinklerPipeGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.018 * S, 0.032 * S],
        [0.012 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 8);
    for (let i = -2; i <= 2; i++) {
        const noz = makeMesh(`sprinkler_nozzle_${i + 3}`, nozzleGeo, matBrass);
        noz.position.set(i * 0.38 * S, L.rDrum + 0.15 * S, L.yokeBarZ - 0.03 * S);
        chassisPivot.add(noz);
    }
    nozzleGeo.dispose();

    // 3. Twin Split Front Vibratory Compactor Drums (steer_fl/fr_pivot -> wheel_fl/fr_pivot)
    const drumHalfProfile = [
        [0, -L.drumHalfW],
        [L.rDrum * 0.96, -L.drumHalfW],
        [L.rDrum, -L.drumHalfW * 0.92],
        [L.rDrum, L.drumHalfW * 0.92],
        [L.rDrum * 0.96, L.drumHalfW],
        [L.rDrum * 0.76, L.drumHalfW],
        [L.rDrum * 0.72, L.drumHalfW * 0.72],
        [0, L.drumHalfW * 0.72]
    ];
    const drumGeoBase = makeLatheProfile(drumHalfProfile, 28);
    drumGeoBase.rotateZ(-Math.PI * 0.5);

    const vibroHubGeo = makeLatheProfile([
        [0, -L.drumHalfW * 0.78],
        [L.rDrum * 0.48, -L.drumHalfW * 0.78],
        [L.rDrum * 0.48, L.drumHalfW * 0.78],
        [0, L.drumHalfW * 0.78]
    ], 16);
    vibroHubGeo.rotateZ(-Math.PI * 0.5);

    makeStrutBetween(
        'front_drum_main_axle',
        [-L.width * 0.49, L.rDrum, L.frontAxleZ],
        [L.width * 0.49, L.rDrum, L.frontAxleZ],
        0.068 * S,
        matIron,
        { parent: chassisPivot }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steerPivot = mountPivotAtLocal(
            `steer_f${side}_pivot`,
            chassisPivot,
            [sgn * L.drumSpanX, L.rDrum, L.frontAxleZ],
            { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] } }
        );
        const drumPivot = markNamedPart(mountPivotAtLocal(
            `wheel_f${side}_pivot`,
            steerPivot,
            [0, 0, 0],
            { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));
        const drumRollMesh = markNamedPart(makeMesh(`compactor_drum_${side}`, drumGeoBase, matDrumSteel));
        const drumHubMesh = makeMesh(`compactor_vibro_hub_${side}`, vibroHubGeo, matDrumHub);
        drumPivot.add(drumRollMesh, drumHubMesh);
    }
    drumGeoBase.dispose();
    vibroHubGeo.dispose();

    // 4. ROPS Operator Cabin Greenhouse, Articulated Doors, Mirrors & Full LHD Interior
    const gh = buildVehicleGreenhouse('cabin_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.38,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.26 * S,
        rearBotZ: -0.68 * S,
        rearTopZ: -0.56 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const doorRes = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, doorRes, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        // Side boarding ladder steps below cabin door
        const sgn = side === 'l' ? 1 : -1;
        const stepBox = makeMesh(
            `cab_boarding_step_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.42 * S, 0.016 * S, 2, L.smoothness)),
            matIron
        );
        stepBox.position.set(sgn * (L.width * 0.5 - 0.03 * S), L.groundClearance + 0.08 * S, 0.04 * S);
        chassisPivot.add(stepBox);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: beaconHex
    }, { trim: matTrim });

    // 5. Rear Diesel Engine Hood, Cooling Louvers, Counterweight & Asymmetric Hero Details
    const engineHood = markNamedPart(makeMesh(
        'rear_engine_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.44 * S, 1.12 * S, 0.048 * S, 2, L.smoothness, 0.92)),
        matBody
    ));
    engineHood.position.set(0, L.beltlineY + 0.16 * S, -1.24 * S);
    chassisPivot.add(engineHood);

    // Top radiator recessed intake grille on engine hood
    const topRadiatorGrille = makeMesh(
        'engine_top_radiator_grille',
        makeRecessedPanel(L.width * 0.54, 0.06 * S, 0.58 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    );
    topRadiatorGrille.position.set(0, L.beltlineY + 0.36 * S, -1.22 * S);
    chassisPivot.add(topRadiatorGrille);

    // Side recessed cooling louvers (+x and -x using native upAxis so thickness stays along X)
    for (const [side, faceTag, sgn] of [['l', '+x', 1], ['r', '-x', -1]]) {
        const sideLouver = makeMesh(
            `engine_side_louver_${side}`,
            makeRecessedPanel(0.06 * S, 0.24 * S, 0.56 * S, 0.022 * S, 0.026 * S, 0.006 * S, { upAxis: faceTag }),
            matTrim
        );
        sideLouver.position.set(sgn * (L.width * 0.44 - 0.015 * S), L.beltlineY + 0.16 * S, -1.24 * S);
        chassisPivot.add(sideLouver);
    }

    // Rear recessed radiator louver grille
    const rearGrille = makeMesh(
        'rear_radiator_grille',
        makeRecessedPanel(L.width * 0.58, 0.28 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: '-z' }),
        matTrim
    );
    rearGrille.position.set(0, L.beltlineY + 0.14 * S, -1.78 * S);
    chassisPivot.add(rearGrille);

    // Heavy cast-iron rear counterweight bumper + tow hitch clevis
    const counterweight = markNamedPart(makeMesh(
        'rear_counterweight_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.32 * S, 0.26 * S, 0.036 * S, 2, L.smoothness)),
        matIron
    ));
    counterweight.position.set(0, L.groundClearance + 0.18 * S, -L.length * 0.5 + 0.08 * S);
    chassisPivot.add(counterweight);

    const towHitch = makeMesh(
        'rear_tow_hitch_clevis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.16 * S, 0.020 * S, 2, L.smoothness)),
        matBrass
    );
    towHitch.position.set(0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(towHitch);

    // ASYMMETRY #1 (Right Side -X): Diesel vertical exhaust muffler, heat-shielded stack & weather cap
    const exhaustMuffler = markNamedPart(makeMesh(
        'asymmetric_exhaust_muffler_r',
        makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.105 * S, 0.04 * S],
            [0.105 * S, 0.38 * S],
            [0.085 * S, 0.42 * S],
            [0, 0.42 * S]
        ], 12),
        matIron
    ));
    exhaustMuffler.position.set(-0.56 * S, L.beltlineY + 0.32 * S, -0.92 * S);

    const exhaustPipeGeo = makeTaperedTube(
        [
            [-0.56 * S, L.beltlineY + 0.70 * S, -0.92 * S],
            [-0.56 * S, L.roofY + 0.10 * S, -0.92 * S],
            [-0.56 * S, L.roofY + 0.22 * S, -0.98 * S]
        ],
        [0.042 * S, 0.038 * S, 0.036 * S],
        8,
        10,
        { capEnds: true }
    );
    const exhaustStack = markNamedPart(makeMesh('asymmetric_exhaust_stack_r', exhaustPipeGeo, matChrome));
    exhaustPipeGeo.dispose();

    const rainCap = makeMesh(
        'exhaust_rain_flapper_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, L.smoothness)),
        matBrass
    );
    rainCap.position.set(-0.56 * S, L.roofY + 0.235 * S, -0.98 * S);
    rainCap.rotation.x = -0.25;
    chassisPivot.add(exhaustMuffler, exhaustStack, rainCap);

    // ASYMMETRY #2 (Left Side +X): Pressurized Water Tank Pod + Brass Filler Cap + Roof GPS Grade Mast
    const waterTankPod = markNamedPart(makeMesh(
        'asymmetric_water_tank_pod_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.54 * S, 0.042 * S, 2, L.smoothness)),
        matWaterTank
    ));
    waterTankPod.position.set(L.width * 0.44 + 0.04 * S, L.beltlineY - 0.14 * S, 0.62 * S);

    const tankFillerCap = makeMesh(
        'water_tank_filler_cap_l',
        makeLatheProfile([
            [0, 0],
            [0.048 * S, 0],
            [0.048 * S, 0.045 * S],
            [0, 0.045 * S]
        ], 10),
        matBrass
    );
    tankFillerCap.position.set(L.width * 0.44 + 0.06 * S, L.beltlineY + 0.01 * S, 0.72 * S);

    const gpsMastPole = makeStrutBetween(
        'asymmetric_gps_mast_l',
        [L.width * 0.34, L.roofY - 0.02 * S, 0.18 * S],
        [L.width * 0.34, L.roofY + 0.32 * S, 0.18 * S],
        0.020 * S,
        matChrome,
        { parent: chassisPivot }
    );
    const gpsReceiverDome = markNamedPart(makeMesh(
        'asymmetric_gps_receiver_dome_l',
        makeLatheProfile([
            [0, 0],
            [0.085 * S, 0],
            [0.095 * S, 0.035 * S],
            [0.065 * S, 0.075 * S],
            [0, 0.085 * S]
        ], 14),
        matBeacon
    ));
    gpsReceiverDome.position.set(L.width * 0.34, L.roofY + 0.30 * S, 0.18 * S);
    chassisPivot.add(waterTankPod, tankFillerCap, gpsReceiverDome);

    // 6. Roof ROPS Hazard Beacon Bar, Front Work Lights & Rear Taillights
    const roofBeaconBase = makeMesh(
        'roof_beacon_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.055 * S, 0.22 * S, 0.014 * S, 2, L.smoothness)),
        matTrim
    );
    roofBeaconBase.position.set(0, L.roofY + 0.022 * S, -0.04 * S);

    const roofBeaconLens = markNamedPart(makeMesh(
        'roof_amber_lightbar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.78 * S, 0.075 * S, 0.16 * S, 0.022 * S, 2, L.smoothness)),
        matBeacon,
        false
    ));
    roofBeaconLens.position.set(0, L.roofY + 0.075 * S, -0.04 * S);
    chassisPivot.add(roofBeaconBase, roofBeaconLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(
            `front_worklight_bezel_${tag}`,
            makeRecessedPanel(0.24 * S, 0.13 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '+z' }),
            matTrim
        );
        hlBezel.position.set(sgn * 0.64 * S, L.rDrum + 0.06 * S, L.yokeBarZ + 0.095 * S);

        const hlLens = makeMesh(
            `front_worklight_lens_${tag}`,
            makeRoundedBox(0.18 * S, 0.078 * S, 0.024 * S, 0.008 * S, 1, L.smoothness),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * 0.64 * S, L.rDrum + 0.06 * S, L.yokeBarZ + 0.118 * S);

        const tlBezel = makeMesh(
            `rear_taillight_bezel_${tag}`,
            makeRecessedPanel(0.26 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }),
            matTrim
        );
        tlBezel.position.set(sgn * 0.66 * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.025 * S);

        const tlLens = makeMesh(
            `rear_taillight_lens_${tag}`,
            makeRoundedBox(0.20 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, L.smoothness),
            matTailLight,
            false
        );
        tlLens.position.set(sgn * 0.66 * S, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.048 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // 7. Rear Heavy-Duty Drive Axle & Deep-Tread Compaction Tires (wheel_rl_pivot, wheel_rr_pivot)
    makeStrutBetween(
        'rear_drive_axle_shaft',
        [-L.trackHalfW, L.rWheel, L.rearAxleZ],
        [L.trackHalfW, L.rWheel, L.rearAxleZ],
        0.056 * S,
        matIron,
        { parent: chassisPivot }
    );

    const rearFlareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    rearFlareGeo.rotateY(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flare = makeMesh(`rear_fender_flare_${side}`, rearFlareGeo, matTrim);
        flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, L.rearAxleZ);
        chassisPivot.add(flare);

        const wPivot = markNamedPart(mountPivotAtLocal(
            `wheel_r${side}_pivot`,
            chassisPivot,
            [sgn * L.trackHalfW, L.rWheel, L.rearAxleZ],
            { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));
        buildVehicleWheel(`wheel_r${side}`, wPivot, {
            scale: S,
            wheelR: L.rWheel,
            tireW: L.tireW,
            side,
            spokeCount: 6
        }, {
            tire: matTire,
            rim: matRim,
            rotor: matRotor,
            caliper: matCaliper
        });
    }
    rearFlareGeo.dispose();

    // 8. Structure Knob: Articulated Rear Asphalt Scarifier / Ripper Boom + Hydraulic Piston
    let ripperPivot = null;
    if (hasRearRipper) {
        ripperPivot = markNamedPart(mountPivotAtLocal(
            'ripper_boom_pivot',
            chassisPivot,
            [0, L.ripperPivotY, L.ripperPivotZ],
            { role: 'tool_pitch', axes: ['x'], limitsDeg: { x: [-28, 22] } }
        ));
        const ripperHost = makeOffsetGroup(ripperPivot, 'ripper_boom_offset', {
            rot: [(openAmount - 0.3) * 0.38, 0, 0],
            pos: [0, 0, 0]
        });

        const ripperToolbar = markNamedPart(makeMesh(
            'ripper_cross_toolbar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.13 * S, 0.14 * S, 0.022 * S, 2, L.smoothness)),
            matIron
        ));
        ripperToolbar.position.set(0, -0.04 * S, -0.26 * S);
        ripperHost.add(ripperToolbar);

        for (const sgn of [-1, 1]) {
            const linkArm = makeMesh(
                `ripper_swing_arm_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.10 * S, 0.32 * S, 0.016 * S, 2, L.smoothness)),
                matBody
            );
            linkArm.position.set(sgn * 0.48 * S, -0.02 * S, -0.13 * S);
            ripperHost.add(linkArm);
        }

        const shankProfile = [
            [-0.18 * S, 0.04 * S],
            [-0.32 * S, 0.04 * S],
            [-0.36 * S, -0.18 * S],
            [-0.24 * S, -0.26 * S],
            [-0.18 * S, -0.12 * S]
        ];
        const shankGeo = makeBeveledExtrude(shankProfile, 0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
        for (const [idx, xOff] of [-0.52 * S, 0, 0.52 * S].entries()) {
            const shank = makeMesh(`ripper_shank_tooth_${idx + 1}`, shankGeo, matBrass);
            shank.position.set(xOff, 0, 0);
            ripperHost.add(shank);
        }
        shankGeo.dispose();

        // Coupled hydraulic actuator connecting rear counterweight to articulated ripper toolbar
        buildTelescopingPiston(
            'ripper_actuator',
            chassisPivot,
            [0, L.groundClearance + 0.34 * S, -L.length * 0.5 + 0.04 * S],
            ripperHost,
            [0, 0.03 * S, -0.24 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matIron, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.8 }
        );
    }

    // 9. 512px Livery & Roof Identification Decals
    mountSurfaceDecal('decal_hood_livery_l', engineHood, matLiveryDecal, [0.46 * S, 0.16 * S], {
        face: '+x',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.08 * S],
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_hood_livery_r', engineHood, matLiveryDecal, [0.46 * S, 0.16 * S], {
        face: '-x',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.08 * S],
        conformToSurface: 'auto'
    });
    if (gh && gh.roofMesh) {
        mountSurfaceDecal('decal_cabin_roof_id', gh.roofMesh, matRoofSerialDecal, [0.48 * S, 0.24 * S], {
            face: '+y',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0.20 * S],
            conformToSurface: 'auto'
        });
    }

    // 10. Hardware Interface Sockets & Analytical Physics Colliders
    addSocket(
        'driver_seat',
        chassisPivot,
        interior?.driverSeatPos || [0.34 * S, L.groundClearance + 0.38 * S, 0.04 * S],
        [0, 0, 0],
        { accepts: ['character_driver'] }
    );
    addSocket(
        'thruster_fx',
        chassisPivot,
        [-0.56 * S, L.roofY + 0.25 * S, -0.98 * S],
        [-Math.PI * 0.5, 0, 0],
        { accepts: ['vfx_trail', 'vfx_thruster'] }
    );
    addSocket(
        'pintle_mount',
        chassisPivot,
        [0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.08 * S],
        [0, Math.PI, 0],
        { accepts: ['tool', 'prop_small'] }
    );

    addAutoCollider(chassisPivot, {
        name: 'col_roller_chassis',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_front_drum',
        type: 'capsule',
        parentNode: chassisPivot,
        center: [0, L.rDrum, L.frontAxleZ],
        radius: L.rDrum,
        height: L.width * 0.96,
        axis: 'x',
        layer: 'vehicle'
    });
    if (hasRearRipper && ripperPivot) {
        addCollider({
            name: 'col_rear_ripper',
            type: 'box',
            parentNode: ripperPivot,
            center: [0, -0.10 * S, -0.22 * S],
            halfExtents: [L.width * 0.40, 0.16 * S, 0.18 * S],
            rot: [0, 0, 0],
            layer: 'vehicle'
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
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}