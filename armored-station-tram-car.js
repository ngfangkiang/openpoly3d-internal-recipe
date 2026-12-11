// Asset: armored_station_tram_car | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'armored_station_tram_car',
    name: 'Armored Station Tram Car',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.1,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'tram', 'armored', 'transit', 'station', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'station_olive',
            options: ['station_olive', 'metro_cobalt', 'hazard_ochre']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasRoofPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Station Olive Patrol',
            values: { colorway: 'station_olive', accentColor: '', carLength: 5.6, hasRoofPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Diesel Shuttle',
            values: { colorway: 'hazard_ochre', accentColor: '', carLength: 4.8, hasRoofPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Heavy Tram Open',
            values: { colorway: 'station_olive', accentColor: '', carLength: 6.4, hasRoofPantograph: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Metro Interceptor',
            values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', carLength: 5.6, hasRoofPantograph: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ochre Cargo Tram Open',
            values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', carLength: 6.0, hasRoofPantograph: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'armored_station_platform_bay',
        'heavy_rail_security_gate',
        'station_rail_turret_car',
        'outpost_tram_signal_gantry'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['station_olive', 'metro_cobalt', 'hazard_ochre'], 'station_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 4.8, 6.4, 5.6);
    const hasRoofPantograph = options.hasRoofPantograph !== undefined ? Boolean(options.hasRoofPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofPantograph, openAmount, nightMode, scale: S });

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
        station_olive: {
            armor: '#556154',
            armorAccent: '#3C463B',
            trim: '#262B31',
            rim: '#9EA8B4',
            caliper: '#D4A24C',
            light: '#FF9E2C',
            livery: '#D4A24C'
        },
        metro_cobalt: {
            armor: '#365678',
            armorAccent: '#253C54',
            trim: '#1E232B',
            rim: '#B8C4D0',
            caliper: '#00E5FF',
            light: '#00E5FF',
            livery: '#EEF5FB'
        },
        hazard_ochre: {
            armor: '#C48A32',
            armorAccent: '#7D541E',
            trim: '#23272D',
            rim: '#A8B2BC',
            caliper: '#C93B4B',
            light: '#FF9E2C',
            livery: '#23272D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.station_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: carLength * S,
        halfL: carLength * 0.5 * S,
        width: 2.18 * S,
        halfW: 1.09 * S,
        groundClearance: 0.30 * S,
        beltlineY: 1.08 * S,
        roofY: 2.16 * S,
        rWheel: 0.36 * S,
        tireW: 0.24 * S,
        frontAxleZ: carLength * 0.32 * S,
        rearAxleZ: -carLength * 0.32 * S,
        trackHalfW: 0.88 * S,
        doorFrontZ: 0.72 * S,
        doorRearZ: -0.32 * S,
        doorBotY: 0.44 * S,
        hasRoofPantograph
    });

    const matArmor = makeMat('mat_tram_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.max(0.32, roleProfile.roughnessLadder.armorOrPaint || 0.36),
        metalness: 0.28,
        hdrMetalness: 0.48,
        hdrClearcoat: 0.35,
        microKind: 'panel_lines'
    });
    const matArmorSub = makeMat('mat_tram_armor_sub', 'primary_surface', {
        color: pal.armorAccent,
        roughness: 0.44,
        metalness: 0.24,
        hdrMetalness: 0.44,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tram_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_tram_interior', 'secondary_trim', {
        color: '#2D323A',
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_tram_steel', 'metal_hardware', {
        color: '#9BA6B2',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tram_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_tram_tire', 'secondary_trim', {
        color: '#1E2228',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tram_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tram_rotor', 'metal_hardware', {
        color: '#6C7582',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_tram_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.18,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tram_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.52,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_tram_headlight', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tram_taillight', 'emissive_core', {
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
    const matBeacon = makeMat('mat_tram_beacon', 'emissive_core', {
        color: '#FF9E2C',
        roughness: 0.14,
        metalness: 0.06,
        emissive: '#FF9E2C',
        emissiveIntensity: nightMode ? 1.40 : 0.26,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 1.40,
        nightUseAccent: false
    });

    const decalDestMat = makeCanvasDecal('mat_tram_dest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#14181E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // STATION', w * 0.5, h * 0.52, w - 44);
    }, {
        width: 512,
        height: 128,
        transparent: false,
        roughness: 0.22,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const decalFlankMat = makeCanvasDecal('mat_tram_flank_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.livery;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(24 + i * 38, h - 18);
            ctx.lineTo(44 + i * 38, h - 18);
            ctx.lineTo(66 + i * 38, h - 54);
            ctx.lineTo(46 + i * 38, h - 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRAM-04', 28, h * 0.38, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ARMORED TRANSIT', 28, h * 0.64, w - 56);
    }, {
        width: 512,
        height: 256,
        transparent: true,
        roughness: 0.42
    });

    const decalRoofMat = makeCanvasDecal('mat_tram_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 96px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04-A', w * 0.5, h * 0.52, w - 60);
    }, {
        width: 512,
        height: 256,
        transparent: true,
        roughness: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.station_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tram_armor) matByName.mat_tram_armor.color.set(p.armor);
        if (matByName.mat_tram_armor_sub) matByName.mat_tram_armor_sub.color.set(p.armorAccent);
        if (matByName.mat_tram_rim) matByName.mat_tram_rim.color.set(p.rim);
        if (matByName.mat_tram_caliper) matByName.mat_tram_caliper.color.set(p.caliper);
        if (matByName.mat_tram_headlight) {
            matByName.mat_tram_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tram_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_tram_headlight, lx, 1.55);
        }
        if (matByName.mat_tram_dest_decal) {
            setDayEmissive(matByName.mat_tram_dest_decal, lx, 0.24);
            setNightEmissive(matByName.mat_tram_dest_decal, lx, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: 0.48 * S,
        trunkLength: 0.46 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('tram_lower_chassis', chassisGeo, matArmor));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Front armored ram plow, grille, tow shackles & dual headlights
    const frontBeam = makeMesh(
        'front_armor_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
        matTrim
    );
    frontBeam.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.05 * S);
    const plowWedge = makeMesh(
        'front_cowcatcher_plow',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.24 * S, 0.30 * S, 0.024 * S, 2, 2.4, 0.78)),
        matArmorSub
    );
    plowWedge.rotation.x = 0.26;
    plowWedge.position.set(0, L.groundClearance + 0.04 * S, L.halfL + 0.15 * S);
    const frontGrille = makeMesh(
        'front_radiator_grille',
        makeRecessedPanel(L.width * 0.54, 0.28 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.008 * S),
        matTrim
    );
    frontGrille.position.set(0, L.groundClearance + 0.46 * S, L.halfL - 0.005 * S);
    chassisPivot.add(frontBeam, plowWedge, frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(
            `front_tow_shackle_${tag}`,
            makeRoundedBox(0.11 * S, 0.12 * S, 0.14 * S, 0.016 * S, 1, 2.6),
            matSteel
        );
        shackle.position.set(sgn * 0.58 * S, L.groundClearance + 0.14 * S, L.halfL + 0.19 * S);

        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, L.halfL - 0.005 * S);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.24 * S, 0.10 * S, 0.028 * S, 0.010 * S, 1, 2.6),
            matHeadlight,
            false
        );
        hlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, L.halfL + 0.024 * S);

        const tlBezel = makeMesh(
            `taillight_bezel_${tag}`,
            makeRecessedPanel(0.30 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.034 * S, 0.006 * S),
            matTrim
        );
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.22 * S, -L.halfL + 0.005 * S);
        const tlLens = makeMesh(
            `taillight_lens_${tag}`,
            makeRoundedBox(0.22 * S, 0.09 * S, 0.026 * S, 0.008 * S, 1, 2.6),
            matTailLight,
            false
        );
        tlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.22 * S, -L.halfL - 0.024 * S);
        chassisPivot.add(shackle, hlBezel, hlLens, tlBezel, tlLens);
    }

    // Rear armored buffer beam, heavy rail coupler, radiator bay & twin exhaust stacks
    const rearBeam = makeMesh(
        'rear_buffer_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.0, 0.22 * S, 0.22 * S, 0.020 * S, 2, 2.5)),
        matTrim
    );
    rearBeam.position.set(0, L.groundClearance + 0.15 * S, -L.halfL - 0.04 * S);
    const couplerBase = makeMesh(
        'rear_rail_coupler',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.30 * S, 0.020 * S, 2, 2.5)),
        matSteel
    );
    couplerBase.position.set(0, L.groundClearance + 0.15 * S, -L.halfL - 0.22 * S);
    const rearVent = makeMesh(
        'rear_engine_vent',
        makeRecessedPanel(L.width * 0.48, 0.34 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S),
        matTrim
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.groundClearance + 0.46 * S, -L.halfL + 0.006 * S);
    chassisPivot.add(rearBeam, couplerBase, rearVent);

    const exhaustGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.062 * S, 0.04 * S],
        [0.052 * S, 0.86 * S],
        [0.064 * S, 0.90 * S],
        [0.048 * S, 0.94 * S],
        [0, 0.94 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`rear_exhaust_stack_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        stack.position.set(sgn * 0.82 * S, L.beltlineY + 0.04 * S, -L.halfL + 0.10 * S);
        chassisPivot.add(stack);
    }
    exhaustGeo.dispose();

    // Armored greenhouse cabin with recessed openable boarding doors
    const ghFrontBotZ = L.halfL - 0.36 * S;
    const ghFrontTopZ = L.halfL - 0.62 * S;
    const ghRearBotZ = -L.halfL + 0.36 * S;
    const ghRearTopZ = -L.halfL + 0.58 * S;

    const gh = buildVehicleGreenhouse('tram_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: ghFrontBotZ,
        frontTopZ: ghFrontTopZ,
        rearBotZ: ghRearBotZ,
        rearTopZ: ghRearTopZ,
        roofThick: 0.10 * S,
        pillarRadius: 0.056 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matArmor, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmorSub, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // Armored operator cockpit, security partition cage & rear passenger benches
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: ghFrontBotZ - 0.12 * S,
        seatZ: L.halfL * 0.42,
        hudColor: lightHex,
        partitionCage: true,
        roofY: L.roofY,
        partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW,
        roofHalfW: gh.roofHalfW
    }, { trim: matTrim, interior: matInterior, body: matArmorSub, hardware: matSteel });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const benchBase = makeMesh(
            `passenger_bench_seat_${tag}`,
            makeRoundedBox(0.36 * S, 0.12 * S, L.length * 0.34, 0.018 * S, 1, 2.5),
            matInterior
        );
        benchBase.position.set(sgn * 0.64 * S, L.groundClearance + 0.34 * S, -L.length * 0.18);
        const benchBack = makeMesh(
            `passenger_bench_back_${tag}`,
            makeRoundedBox(0.10 * S, 0.44 * S, L.length * 0.34, 0.016 * S, 1, 2.5),
            matTrim
        );
        benchBack.position.set(sgn * 0.78 * S, L.groundClearance + 0.56 * S, -L.length * 0.18);
        chassisPivot.add(benchBase, benchBack);
    }

    // Side reactive armor skirts (outside door cutout & wheel arches) + flank livery decals
    const skirtSpanZ = (L.frontAxleZ - L.rWheel - 0.12 * S) - (L.rearAxleZ + L.rWheel + 0.12 * S);
    const flankPlateLen = Math.max(0.70 * S, (L.halfL - 0.42 * S) - (L.doorFrontZ + 0.10 * S));
    const rearPlateLen = Math.max(0.86 * S, Math.abs(ghRearBotZ) - Math.abs(L.doorRearZ) - 0.14 * S);
    const rearPlateCenterZ = (ghRearBotZ + L.doorRearZ) * 0.5;
    const frontPlateCenterZ = (ghFrontBotZ + L.doorFrontZ) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowerRail = makeMesh(
            `side_rub_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.11 * S, Math.max(0.8 * S, skirtSpanZ), 0.014 * S, 2, 2.5)),
            matTrim
        );
        lowerRail.position.set(sgn * (L.halfW + 0.022 * S), L.groundClearance + 0.08 * S, 0);

        const rearArmorPlate = makeMesh(
            `rear_flank_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.44 * S, rearPlateLen, 0.012 * S, 2, 2.5)),
            matArmorSub
        );
        rearArmorPlate.position.set(sgn * (L.halfW + 0.018 * S), L.beltlineY - 0.28 * S, rearPlateCenterZ);

        const frontArmorPlate = makeMesh(
            `front_flank_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.42 * S, flankPlateLen, 0.012 * S, 2, 2.5)),
            matArmorSub
        );
        frontArmorPlate.position.set(sgn * (L.halfW + 0.018 * S), L.beltlineY - 0.27 * S, frontPlateCenterZ);

        const windowBar = makeMesh(
            `armored_window_guard_${tag}`,
            makeRoundedBox(0.036 * S, 0.055 * S, rearPlateLen * 0.88, 0.008 * S, 1, 2.6),
            matSteel
        );
        windowBar.position.set(sgn * (L.width * 0.455), L.beltlineY + 0.36 * S, rearPlateCenterZ);

        chassisPivot.add(lowerRail, rearArmorPlate, frontArmorPlate, windowBar);

        mountSurfaceDecal(`decal_flank_${tag}`, rearArmorPlate, decalFlankMat, [rearPlateLen * 0.82, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005 * S,
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }

    // Hero Asymmetry: Right-flank external supply locker (-X) & Left-side comms mast + searchlight (+X)
    const sideLocker = makeMesh(
        'asym_side_supply_locker',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.46 * S, 0.62 * S, 0.016 * S, 2, 2.5)),
        matTrim
    );
    sideLocker.position.set(-L.halfW - 0.062 * S, L.beltlineY - 0.24 * S, rearPlateCenterZ - 0.16 * S);
    const lockerLatch = makeMesh(
        'asym_locker_latch',
        makeRoundedBox(0.03 * S, 0.09 * S, 0.08 * S, 0.006 * S, 1, 2.6),
        matBrass
    );
    lockerLatch.position.set(-L.halfW - 0.132 * S, L.beltlineY - 0.14 * S, rearPlateCenterZ - 0.16 * S);

    const commsBox = makeMesh(
        'asym_comms_transceiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.28 * S, 0.016 * S, 2, 2.5)),
        matTrim
    );
    commsBox.position.set(L.width * 0.37, L.roofY + 0.09 * S, -L.halfL * 0.48);
    makeStrutBetween(
        'asym_comms_whip',
        [L.width * 0.38, L.roofY + 0.18 * S, -L.halfL * 0.48],
        [L.width * 0.42, L.roofY + 0.82 * S, -L.halfL * 0.54],
        [0.018 * S, 0.007 * S],
        matSteel,
        { parent: chassisPivot }
    );

    const searchPod = makeMesh(
        'asym_roof_searchlight_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, 0.24 * S, 0.020 * S, 2, 2.5)),
        matTrim
    );
    searchPod.position.set(0.56 * S, L.roofY + 0.11 * S, ghFrontTopZ - 0.10 * S);
    const searchLens = makeMesh(
        'asym_roof_searchlight_lens',
        makeRoundedBox(0.14 * S, 0.10 * S, 0.03 * S, 0.010 * S, 1, 2.6),
        matHeadlight,
        false
    );
    searchLens.position.set(0.56 * S, L.roofY + 0.11 * S, ghFrontTopZ + 0.025 * S);
    chassisPivot.add(sideLocker, lockerLatch, commsBox, searchPod, searchLens);

    // Roof superstructure: destination signbox, armored HVAC pod, clearance beacons & optional pantograph
    const destBox = makeMesh(
        'roof_destination_signbox',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.22 * S, 0.24 * S, 0.020 * S, 2, 2.5)),
        matArmorSub
    );
    destBox.position.set(0, L.roofY + 0.10 * S, ghFrontTopZ - 0.04 * S);
    chassisPivot.add(destBox);

    mountSurfaceDecal('decal_destination_header', destBox, decalDestMat, [L.width * 0.54, 0.15 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    const hvacPod = makeMesh(
        'roof_hvac_enclosure',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.22 * S, L.length * 0.26, 0.026 * S, 2, 2.5)),
        matArmorSub
    );
    hvacPod.position.set(0, L.roofY + 0.10 * S, -L.halfL * 0.34);
    const hvacLouver = makeMesh(
        'roof_hvac_louver',
        makeRecessedPanel(L.width * 0.44, 0.06 * S, L.length * 0.18, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }),
        matTrim
    );
    hvacLouver.position.set(0, L.roofY + 0.215 * S, -L.halfL * 0.34);
    chassisPivot.add(hvacPod, hvacLouver);

    mountSurfaceDecal('decal_roof_unit_code', hvacPod, decalRoofMat, [L.width * 0.36, 0.30 * S], {
        face: '+y',
        offsetUV: [0, -0.34 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    const beaconGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.052 * S, 0.04 * S],
        [0.040 * S, 0.095 * S],
        [0, 0.105 * S]
    ], 10);
    for (const [bTag, bx, bz] of [
        ['fl', 0.66 * S, ghFrontTopZ - 0.22 * S],
        ['fr', -0.66 * S, ghFrontTopZ - 0.22 * S],
        ['rl', 0.66 * S, ghRearTopZ + 0.18 * S],
        ['rr', -0.66 * S, ghRearTopZ + 0.18 * S]
    ]) {
        const beacon = makeMesh(`roof_beacon_${bTag}`, beaconGeo, matBeacon, false);
        beacon.position.set(bx, L.roofY + 0.02 * S, bz);
        chassisPivot.add(beacon);
    }
    beaconGeo.dispose();

    if (L.hasRoofPantograph) {
        const pantoBaseY = L.roofY + 0.06 * S;
        const pantoZ = 0.26 * S;
        const pantoPlinth = makeMesh(
            'pantograph_base_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.08 * S, 0.84 * S, 0.016 * S, 2, 2.5)),
            matTrim
        );
        pantoPlinth.position.set(0, pantoBaseY, pantoZ);
        chassisPivot.add(pantoPlinth);

        const insGeo = makeLatheProfile([
            [0, 0],
            [0.055 * S, 0],
            [0.040 * S, 0.03 * S],
            [0.054 * S, 0.06 * S],
            [0.038 * S, 0.09 * S],
            [0.046 * S, 0.11 * S],
            [0, 0.11 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const ins = makeMesh(`panto_insulator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, insGeo, matBrass);
                ins.position.set(sx * 0.36 * S, pantoBaseY + 0.02 * S, pantoZ + sz * 0.30 * S);
                chassisPivot.add(ins);
            }
        }
        insGeo.dispose();

        const pantoPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, pantoBaseY + 0.11 * S, pantoZ - 0.16 * S], {
            role: 'pantograph_lift',
            axes: ['x'],
            limitsDeg: { x: [-26, 12] }
        }));
        const pantoOffset = makeOffsetGroup(pantoPivot, 'pantograph_offset', { rot: [-openAmount * 0.22, 0, 0] });
        const armH = 0.44 * S;
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `panto_lower_arm_${sideTag}`,
                [sx * 0.26 * S, 0, 0],
                [sx * 0.22 * S, armH * 0.56, 0.44 * S],
                0.022 * S,
                matSteel,
                { parent: pantoOffset }
            );
            makeStrutBetween(
                `panto_upper_arm_${sideTag}`,
                [sx * 0.22 * S, armH * 0.56, 0.44 * S],
                [sx * 0.28 * S, armH, 0.06 * S],
                0.018 * S,
                matSteel,
                { parent: pantoOffset }
            );
        }
        const collectorBow = makeMesh(
            'pantograph_collector_bow',
            bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.042 * S, 0.14 * S, 0.012 * S, 2, 2.5)),
            matBrass
        );
        collectorBow.position.set(0, armH + 0.02 * S, 0.06 * S);
        pantoOffset.add(collectorBow);
    }

    // Bogie sideframes, heavy axles & 4 flanged armored tram wheels (radial_x AO)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `bogie_axle_shaft_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            0.054 * S,
            matSteel,
            { parent: chassisPivot }
        );
        const bogieBolster = makeMesh(
            `bogie_bolster_${axleTag}`,
            makeRoundedBox(L.width * 0.72, 0.12 * S, 0.28 * S, 0.016 * S, 1, 2.5),
            matTrim
        );
        bogieBolster.position.set(0, L.rWheel + 0.08 * S, zPos);
        chassisPivot.add(bogieBolster);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`wheel_arch_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer',
                    axes: ['y'],
                    limitsDeg: { y: [-24, 24] }
                })
                : chassisPivot;

            const wPivot = mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            );
            buildVehicleWheel(
                `tram_wheel_${axleTag}${side}`,
                wPivot,
                { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 },
                { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper }
            );
        }
    }
    flareGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.36 * S, L.halfL * 0.42], [0, 0, 0], {
        accepts: ['character_driver']
    });
    const seatCoords = [
        [0.62 * S, L.groundClearance + 0.42 * S, -0.58 * S, -Math.PI * 0.5],
        [0.62 * S, L.groundClearance + 0.42 * S, -1.26 * S, -Math.PI * 0.5],
        [-0.62 * S, L.groundClearance + 0.42 * S, -0.58 * S, Math.PI * 0.5],
        [-0.62 * S, L.groundClearance + 0.42 * S, -1.26 * S, Math.PI * 0.5]
    ];
    seatCoords.forEach(([sx, sy, sz, syaw], idx) => {
        addSocket(`passenger_seat_${idx + 1}`, chassisPivot, [sx, sy, sz], [0, syaw, 0], {
            accepts: ['character_rider']
        });
    });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.22 * S, -L.halfL * 0.34], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });

    addAutoCollider(chassisPivot, {
        name: 'col_armored_tram_body',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}