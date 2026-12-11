// Asset: crane_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// 3-Axle Heavy Mobile Hydraulic Crane Truck with Articulated Cab, Slewing Turret, Telescoping Boom & Outriggers

export const meta = {
    id: 'crane_truck',
    name: 'Heavy Hydraulic Crane Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'slewing_crane', 'telescoping_boom'],
    sceneTags: ['vehicle', 'truck', 'crane', 'construction', 'heavy_machinery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_amber', options: ['cat_amber', 'safety_orange', 'port_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomExtension: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Lift Amber', values: { colorway: 'cat_amber', accentColor: '', boomExtension: 0.45, hasOutriggers: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Road Transit Stowed', values: { colorway: 'safety_orange', accentColor: '', boomExtension: 0.0, hasOutriggers: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Full Reach Deployed', values: { colorway: 'cat_amber', accentColor: '', boomExtension: 1.0, hasOutriggers: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Port Shift', values: { colorway: 'port_cobalt', accentColor: '#FF9E2C', boomExtension: 0.6, hasOutriggers: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rapid Mobile Boom', values: { colorway: 'safety_orange', accentColor: '#00E5FF', boomExtension: 0.75, hasOutriggers: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['excavator_crawler', 'dump_truck_heavy', 'concrete_mixer_truck', 'construction_site_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_amber', 'safety_orange', 'port_cobalt'], 'cat_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomExtension = clamp(options.boomExtension, 0.0, 1.0, 0.45);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomExtension, hasOutriggers, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_amber: { body: '#E5A91A', dark: '#2A2F38', rim: '#C2CDD8', caliper: '#D94336', light: '#FF9E2C' },
        safety_orange: { body: '#E86124', dark: '#252A32', rim: '#BCC6D1', caliper: '#F4B400', light: '#FF9E2C' },
        port_cobalt: { body: '#2F6FD6', dark: '#232830', rim: '#CED7E0', caliper: '#E63946', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_amber;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: 5.40 * S,
        width: 2.16 * S,
        groundClearance: 0.34 * S,
        deckTopY: 1.00 * S,
        cabBeltlineY: 1.48 * S,
        cabRoofY: 2.08 * S,
        rWheel: 0.42 * S,
        tireW: 0.30 * S,
        trackHalfW: 0.94 * S,
        frontAxleZ: 1.72 * S,
        midAxleZ: -0.94 * S,
        rearAxleZ: -1.94 * S,
        cabFrontZ: 2.66 * S,
        cabRearZ: 1.04 * S,
        doorFrontZ: 2.34 * S,
        doorRearZ: 1.36 * S,
        doorBotY: 0.94 * S,
        turretZ: -0.86 * S,
        pedestalH: 0.24 * S,
        turretBaseY: 1.24 * S,
        boomPivotY: 1.04 * S,
        boomPivotZ: -0.58 * S,
        boomOuterLen: 2.56 * S,
        maxTeleStroke: 1.65 * S,
        boomAngleRad: -(0.32 + openAmount * 0.28),
        boomExtension,
        hasOutriggers
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_crane_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.28, rl.armorOrPaint), metalness: 0.14, hdrClearcoat: 0.55, weathering: 'subtle'
    });
    const matDarkSteel = makeMat('mat_crane_steel', 'secondary_trim', {
        color: pal.dark, roughness: 0.62, metalness: 0.24, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTire = makeMat('mat_crane_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_crane_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_crane_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_crane_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matBrass = makeMat('mat_crane_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_crane_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_crane_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.08,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_crane_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h, h);
            ctx.lineTo(x - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.18, h * 0.24, w * 0.64, h * 0.52);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.18, h * 0.24, w * 0.64, h * 0.52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION · 80T', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

    const decalBoom = makeCanvasDecal('decal_crane_boom', (ctx, w, h) => {
        ctx.fillStyle = '#22262E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A91A';
        ctx.fillRect(0, 0, w, 16);
        ctx.fillRect(0, h - 16, w, 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HYDRA-80T', 26, h * 0.52, w * 0.62);
        ctx.fillStyle = '#E5A91A';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('MAX 42M', w - 24, h * 0.52, w * 0.28);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_amber;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_crane_body) matByName.mat_crane_body.color.set(p.body);
        if (matByName.mat_crane_steel) matByName.mat_crane_steel.color.set(p.dark);
        if (matByName.mat_crane_rim) matByName.mat_crane_rim.color.set(p.rim);
        if (matByName.mat_crane_caliper) matByName.mat_crane_caliper.color.set(p.caliper);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(lx);
            setDayEmissive(matByName.mat_crane_beacon, lx, 0.35);
            setNightEmissive(matByName.mat_crane_beacon, lx, 1.65);
        }
    });

    // ---- 1. Single-Root Carrier Chassis & 3-Axle Wheel Wells ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.deckTopY,
        hoodSlopeDrop: 0, trunkSlopeDrop: 0, hoodLength: 0.30 * S, trunkLength: 0.30 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('carrier_lower_chassis', chassisGeo, matDarkSteel)));
    chassisGeo.dispose();

    const deckPlate = makeMesh('carrier_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.08 * S, L.length * 0.66, 0.016 * S, 2, 2.5)), matBody);
    deckPlate.position.set(0, L.deckTopY + 0.02 * S, -0.82 * S);
    chassisPivot.add(deckPlate);

    // Front Heavy Bumper, Grille, Tow Hooks & Headlights
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matDarkSteel);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.02 * S);
    chassisPivot.add(frontBumper);
    mountSurfaceDecal('decal_front_bumper', frontBumper, decalHazard, [0.92 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.0045 });

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.64, 0.36 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.deckTopY + 0.16 * S, L.cabFrontZ - 0.01 * S);
    chassisPivot.add(frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.54, 0.032 * S, 0.03 * S, 0.008 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.deckTopY + (0.06 + i * 0.10) * S, L.cabFrontZ + 0.015 * S);
        chassisPivot.add(slat);
    }

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.20 * S, 0.18 * S, 0.020 * S, 2, 2.5)), matDarkSteel);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.15 * S, 0.07 * S, 0.022 * S, 0.034 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.36 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.28 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.28 * S, -L.length * 0.5 - 0.018 * S);

        const stepBar = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.045 * S, 0.52 * S, 0.010 * S, 1, 2.5), matChrome);
        stepBar.position.set(sgn * (L.width * 0.5 - 0.04 * S), L.groundClearance + 0.22 * S, 1.12 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, stepBar);
    }

    // ---- 2. Cab-Over Truck Cabin, Greenhouse, Articulated Doors & Interior ----
    const cabFrontWall = makeMesh('cab_lower_front', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.54 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matBody);
    cabFrontWall.position.set(0, L.deckTopY + 0.22 * S, L.cabFrontZ - 0.18 * S);
    const cabRearWall = makeMesh('cab_lower_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.54 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matBody);
    cabRearWall.position.set(0, L.deckTopY + 0.22 * S, L.cabRearZ + 0.16 * S);
    const cabFloor = makeMesh('cab_floor_pan', makeRoundedBox(L.width * 0.78, 0.08 * S, 1.40 * S, 0.015 * S, 1, 2.5), matTrim);
    cabFloor.position.set(0, L.doorBotY + 0.02 * S, 1.84 * S);
    chassisPivot.add(cabFrontWall, cabRearWall, cabFloor);

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.cabBeltlineY, roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.48, roofHalfW: L.width * 0.43,
        frontBotZ: L.cabFrontZ - 0.04 * S, frontTopZ: L.cabFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ + 0.04 * S, rearTopZ: L.cabRearZ + 0.12 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.cabBeltlineY, bodyHalfW: L.width * 0.49, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.94, groundClearance: L.doorBotY - 0.04 * S,
        beltlineY: L.cabBeltlineY, doorFrontZ: L.doorFrontZ, seatZ: 1.72 * S, hudColor: lightHex
    }, { trim: matTrim });

    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.06 * S, 0.24 * S, 0.015 * S, 2, 2.5)), matDarkSteel);
    sunVisor.position.set(0, L.cabRoofY - 0.02 * S, L.cabFrontZ - 0.16 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    // ---- 3. Structure Knob: Outrigger Stabilizers & Roof Beacons vs Stowed Toolboxes ----
    if (L.hasOutriggers) {
        const beaconGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0.058 * S, 0.04 * S], [0.052 * S, 0.12 * S], [0, 0.135 * S]], 12);
        for (const sgn of [-1, 1]) {
            const beacon = makeMesh(`cab_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matBeacon, false);
            beacon.position.set(sgn * 0.56 * S, L.cabRoofY + 0.02 * S, 1.98 * S);
            chassisPivot.add(beacon);
        }
        beaconGeo.dispose();

        for (const [oTag, zPos] of [['f', 0.64 * S], ['r', -2.42 * S]]) {
            const beamHousing = makeMesh(`outrigger_box_${oTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.06, 0.26 * S, 0.30 * S, 0.022 * S, 2, 2.5)), matDarkSteel);
            beamHousing.position.set(0, L.groundClearance + 0.36 * S, zPos);
            chassisPivot.add(beamHousing);

            for (const sgn of [-1, 1]) {
                const sTag = `${oTag}${sgn > 0 ? 'l' : 'r'}`;
                const arm = makeMesh(`outrigger_arm_${sTag}`, makeRoundedBox(0.56 * S, 0.18 * S, 0.20 * S, 0.016 * S, 1, 2.5), matBody);
                arm.position.set(sgn * (L.width * 0.5 + 0.22 * S), L.groundClearance + 0.36 * S, zPos);
                const jackCyl = makeMesh(`outrigger_cyl_${sTag}`, makeRoundedBox(0.18 * S, 0.44 * S, 0.18 * S, 0.024 * S, 2, 2.5), matDarkSteel);
                jackCyl.position.set(sgn * (L.width * 0.5 + 0.44 * S), L.groundClearance + 0.28 * S, zPos);
                const jackRod = makeMesh(`outrigger_rod_${sTag}`, makeRoundedBox(0.10 * S, 0.38 * S, 0.10 * S, 0.02 * S, 1, 2.6), matChrome);
                jackRod.position.set(sgn * (L.width * 0.5 + 0.44 * S), 0.24 * S, zPos);
                const jackPad = makeMesh(`outrigger_pad_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.07 * S, 0.36 * S, 0.016 * S, 2, 2.5)), matTrim);
                jackPad.position.set(sgn * (L.width * 0.5 + 0.44 * S), 0.035 * S, zPos);
                chassisPivot.add(arm, jackCyl, jackRod, jackPad);
            }
        }
    } else {
        for (const sgn of [-1, 1]) {
            const toolbox = makeMesh(`side_toolbox_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.24 * S, 0.34 * S, 1.12 * S, 0.028 * S, 0.032 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkSteel);
            toolbox.position.set(sgn * (L.width * 0.5 - 0.10 * S), L.groundClearance + 0.34 * S, 0.22 * S);
            chassisPivot.add(toolbox);
        }
    }

    // ---- 4. 3-Axle Heavy Wheels, Steerable Front Knuckles & Fender Flares ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // ---- 5. Slewing Ring Pedestal & Partitioned Crane Turret Superstructure ----
    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [0.68 * S, 0], [0.68 * S, 0.08 * S], [0.58 * S, 0.12 * S],
        [0.58 * S, 0.20 * S], [0.64 * S, 0.22 * S], [0.64 * S, L.pedestalH + 0.02 * S], [0, L.pedestalH + 0.02 * S]
    ], 18);
    const slewPedestal = makeMesh('slew_ring_pedestal', slewPedestalGeo, matDarkSteel);
    slewPedestal.position.set(0, L.deckTopY - 0.02 * S, L.turretZ);
    chassisPivot.add(slewPedestal);
    slewPedestalGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretDeck = makeMesh('turret_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.96 * S, 0.16 * S, 2.26 * S, 0.024 * S, 2, 2.5)), matDarkSteel);
    turretDeck.position.set(0, 0.07 * S, -0.32 * S);
    turretPivot.add(turretDeck);

    // Rear Counterweight (z <= -0.96*S)
    const counterweight = makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.78 * S, 0.56 * S, 0.045 * S, 2, 2.4)), matBody);
    counterweight.position.set(0, 0.53 * S, -1.24 * S);
    turretPivot.add(counterweight);
    mountSurfaceDecal('decal_counterweight_hazard', counterweight, decalHazard, [1.56 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const cwLight = makeMesh(`cw_worklight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.10 * S, 0.06 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        cwLight.position.set(sgn * 0.72 * S, 0.84 * S, -1.53 * S);
        turretPivot.add(cwLight);
    }

    // Lane 1 (+X Left): Asymmetric Crane Operator Control Cab (x in [+0.36*S, +0.94*S])
    const opCabBase = makeMesh('operator_cab_base', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.44 * S, 1.06 * S, 0.032 * S, 2, 2.4)), matBody);
    opCabBase.position.set(0.65 * S, 0.36 * S, 0.12 * S);
    const opCabRoof = makeMesh('operator_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.08 * S, 1.08 * S, 0.022 * S, 2, 2.4)), matDarkSteel);
    opCabRoof.position.set(0.65 * S, 1.24 * S, 0.10 * S);
    const opCabGlass = makeMesh('operator_cab_glass', makeRoundedBox(0.52 * S, 0.64 * S, 0.96 * S, 0.025 * S, 1, 2.6), matGlass, false);
    opCabGlass.userData.aoOccluder = false;
    opCabGlass.position.set(0.65 * S, 0.89 * S, 0.12 * S);
    const opSeat = makeMesh('operator_seat', makeRoundedBox(0.32 * S, 0.42 * S, 0.34 * S, 0.04 * S, 1, 2.4), matTrim);
    opSeat.position.set(0.65 * S, 0.68 * S, -0.08 * S);
    turretPivot.add(opCabBase, opCabRoof, opCabGlass, opSeat);

    for (const [px, pz] of [[0.38, 0.60], [0.92, 0.60], [0.38, -0.36], [0.92, -0.36]]) {
        makeStrutBetween(`op_cab_pillar_${px}_${pz}`, [px * S, 0.56 * S, pz * S], [px * S, 1.22 * S, pz * S], 0.026 * S, matDarkSteel, { parent: turretPivot });
    }

    // Lane 2 (-X Right): Hydraulic Engine Cowling, Cooling Louver, Exhaust Stack & Winch Drum
    const engineHood = makeMesh('turret_engine_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.70 * S, 1.24 * S, 0.04 * S, 2, 2.4)), matBody);
    engineHood.position.set(-0.65 * S, 0.49 * S, -0.28 * S);
    const sideLouver = makeMesh('engine_side_louver', makeRecessedPanel(0.08 * S, 0.38 * S, 0.72 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    sideLouver.position.set(-0.92 * S, 0.52 * S, -0.26 * S);
    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.42 * S], [0.042 * S, 0.46 * S], [0.042 * S, 0.74 * S], [0, 0.74 * S]], 10);
    const exhaustStack = makeMesh('turret_exhaust_stack', exhaustPipeGeo, matChrome);
    exhaustStack.position.set(-0.78 * S, 0.80 * S, -0.74 * S);
    exhaustPipeGeo.dispose();

    const winchDrumGeo = makeLatheProfile([[0, -0.18 * S], [0.22 * S, -0.18 * S], [0.22 * S, -0.14 * S], [0.16 * S, -0.14 * S], [0.16 * S, 0.14 * S], [0.22 * S, 0.14 * S], [0.22 * S, 0.18 * S], [0, 0.18 * S]], 14);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('turret_winch_drum', winchDrumGeo, matBrass);
    winchDrum.position.set(0, 0.46 * S, -0.82 * S);
    winchDrumGeo.dispose();
    turretPivot.add(engineHood, sideLouver, exhaustStack, winchDrum);

    // Lane 3 (Center X): Boom A-Frame Trunnion Cheeks & Articulated Boom Chain
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`boom_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.98 * S, 0.54 * S, 0.022 * S, 2, 2.5)), matDarkSteel);
        cheek.position.set(sgn * 0.26 * S, 0.62 * S, L.boomPivotZ);
        turretPivot.add(cheek);
    }
    const hingePinGeo = makeLatheProfile([[0, -0.34 * S], [0.075 * S, -0.34 * S], [0.075 * S, 0.34 * S], [0, 0.34 * S]], 12);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    const hingePin = makeMesh('boom_hinge_pin', hingePinGeo, matBrass);
    hingePin.position.set(0, L.boomPivotY, L.boomPivotZ);
    hingePinGeo.dispose();
    turretPivot.add(hingePin);

    // ---- 6. Articulated Boom, Telescoping Extension, Hook Pendulum & Coupled Luffing Piston ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_luff', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_luff_offset', { rot: [L.boomAngleRad, 0, 0] });

    const boomOuter = makeMesh('boom_outer_girder', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.38 * S, L.boomOuterLen, 0.032 * S, 2, 2.4)), matBody);
    boomOuter.position.set(0, 0, L.boomOuterLen * 0.44);
    const boomCollar = makeMesh('boom_tip_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.47 * S, 0.43 * S, 0.18 * S, 0.024 * S, 2, 2.5)), matDarkSteel);
    boomCollar.position.set(0, 0, L.boomOuterLen * 0.92);
    boomOffset.add(boomOuter, boomCollar);

    mountSurfaceDecal('decal_boom_l', boomOuter, decalBoom, [1.56 * S, 0.26 * S], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_boom_r', boomOuter, decalBoom, [1.56 * S, 0.26 * S], { face: '-x', surfaceOffset: 0.0045 });

    // Coupled Hydraulic Luffing Piston (look_at_pair across boom_pivot)
    buildTelescopingPiston(
        'luff_piston',
        turretPivot, [0, 0.26 * S, 0.44 * S],
        boomOffset, [0, -0.18 * S, 1.06 * S],
        [0.068 * S, 0.042 * S],
        { cylinder: matDarkSteel, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // Prismatic Telescoping Inner Boom
    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0, 1.24 * S], {
        role: 'boom_telescope', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.maxTeleStroke] }, defaultOpenRatio: boomExtension
    }));
    const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, boomExtension * L.maxTeleStroke] });

    const boomInner = makeMesh('boom_inner_stage', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.29 * S, 1.72 * S, 0.024 * S, 2, 2.4)), matDarkSteel);
    boomInner.position.set(0, 0, 0.80 * S);
    const boomHead = makeMesh('boom_sheave_head', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.42 * S, 0.40 * S, 0.03 * S, 2, 2.4)), matBody);
    boomHead.position.set(0, -0.02 * S, 1.72 * S);
    const sheaveGeo = makeLatheProfile([[0, -0.06 * S], [0.16 * S, -0.06 * S], [0.16 * S, -0.025 * S], [0.13 * S, 0], [0.16 * S, 0.025 * S], [0.16 * S, 0.06 * S], [0, 0.06 * S]], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheaveWheel = makeMesh('boom_head_sheave', sheaveGeo, matBrass);
    sheaveWheel.position.set(0, -0.08 * S, 1.84 * S);
    sheaveGeo.dispose();
    const headBeacon = makeMesh('boom_tip_beacon', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.025 * S, 1, 2.6), matBeacon, false);
    headBeacon.position.set(0, 0.24 * S, 1.72 * S);
    boomTeleOffset.add(boomInner, boomHead, sheaveWheel, headBeacon);

    // Gravity-Plumb Hanging Hook Block
    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', boomTeleOffset, [0, -0.16 * S, 1.84 * S], {
        role: 'hook_pendulum', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-35, 35] }
    }));
    const hookOffset = makeOffsetGroup(hookPivot, 'hook_plumb_offset', { rot: [-L.boomAngleRad, 0, 0] });

    const cableLen = 0.72 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hoist_cable_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.045 * S, 0.02 * S, 0], [sgn * 0.045 * S, -cableLen, 0], 0.014 * S, matChrome, { parent: hookOffset });
    }
    const hookBlock = makeMesh('hook_pulley_block', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.16 * S, 0.026 * S, 2, 2.4)), matBody);
    hookBlock.position.set(0, -cableLen - 0.12 * S, 0);
    const hookShank = makeMesh('hook_swivel_shank', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.6), matDarkSteel);
    hookShank.position.set(0, -cableLen - 0.30 * S, 0);

    const hookPts = [
        [0, -cableLen - 0.32 * S, 0],
        [0, -cableLen - 0.40 * S, -0.05 * S],
        [0, -cableLen - 0.50 * S, -0.04 * S],
        [0, -cableLen - 0.56 * S, 0.04 * S],
        [0, -cableLen - 0.50 * S, 0.12 * S],
        [0, -cableLen - 0.42 * S, 0.11 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.036 * S, 0.042 * S, 0.046 * S, 0.044 * S, 0.034 * S, 0.022 * S], 14, 10, { capEnds: true });
    const hookMesh = makeMesh('forged_crane_hook', hookGeo, matDarkSteel);
    hookGeo.dispose();
    hookOffset.add(hookBlock, hookShank, hookMesh);

    // ---- 7. Standard Sockets & Tight Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.doorBotY + 0.34 * S, 1.72 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', hookOffset, [0, -cableLen - 0.50 * S, 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({ name: 'col_crane_carrier', type: 'box', parentNode: chassisPivot, center: [0, 0.92 * S, 0], halfExtents: [L.width * 0.52, 0.92 * S, L.length * 0.51], layer: 'vehicle' });
    addCollider({ name: 'col_crane_turret', type: 'box', parentNode: turretPivot, center: [0, 0.62 * S, -0.42 * S], halfExtents: [0.98 * S, 0.62 * S, 1.16 * S], layer: 'vehicle' });
    addCollider({ name: 'col_crane_boom', type: 'box', parentNode: boomOffset, center: [0, 0, (L.boomOuterLen + boomExtension * L.maxTeleStroke) * 0.55], halfExtents: [0.24 * S, 0.24 * S, (L.boomOuterLen + boomExtension * L.maxTeleStroke) * 0.55], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}