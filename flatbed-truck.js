// Asset: flatbed_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle

export const meta = {
    id: 'flatbed_truck',
    name: 'Flatbed Utility Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_carrier'],
    sceneTags: ['vehicle', 'truck', 'flatbed', 'utility', 'commercial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'fleet_cobalt', 'timber_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.55, min: 2.15, max: 3.05, step: 0.15 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Amber', values: { colorway: 'industrial_amber', accentColor: '', bedLength: 2.55, hasSideRails: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short-Bed Flatbed', values: { colorway: 'fleet_cobalt', accentColor: '', bedLength: 2.15, hasSideRails: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Bed Unloading', values: { colorway: 'industrial_amber', accentColor: '', bedLength: 3.05, hasSideRails: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Highway Fleet', values: { colorway: 'fleet_cobalt', accentColor: '#FF9E2C', bedLength: 2.70, hasSideRails: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Deck Ranger', values: { colorway: 'timber_olive', accentColor: '#00E5FF', bedLength: 2.85, hasSideRails: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cargo_wooden_crate', 'heavy_forklift', 'city_asphalt_road', 'construction_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'fleet_cobalt', 'timber_olive'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.15, 3.05, 2.55);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasSideRails, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_amber: { body: '#D9822B', trim: '#2A303A', steel: '#4B535E', rim: '#C4CFD9', caliper: '#C93B4B', wood: '#9C6B3F', beacon: '#FF9E2C', unitCode: 'RD-402' },
        fleet_cobalt: { body: '#2F6FD6', trim: '#232933', steel: '#454D59', rim: '#CED7E0', caliper: '#FF9E2C', wood: '#8F6238', beacon: '#FF9E2C', unitCode: 'FL-118' },
        timber_olive: { body: '#3B6E4C', trim: '#262B28', steel: '#484E4A', rim: '#B8C0B4', caliper: '#D4A24C', wood: '#7D5430', beacon: '#FFB703', unitCode: 'TM-709' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const cabLen = 2.26 * S;
    const bedLen = bedLength * S;
    const totalLen = cabLen + bedLen;
    const zFront = totalLen * 0.5;
    const zRear = -totalLen * 0.5;
    const cabRearZ = zFront - cabLen;
    const cabCenterZ = (zFront + cabRearZ) * 0.5;
    const bedFrontZ = cabRearZ - 0.06 * S;
    const bedRearZ = zRear;
    const bedCenterZ = (bedFrontZ + bedRearZ) * 0.5;
    const rWheel = 0.44 * S;
    const frontAxleZ = zFront - 0.64 * S;
    const rearAxleZ = bedRearZ + bedLen * 0.36;

    const L = strictLayout({
        S,
        cabLen,
        bedLen,
        totalLen,
        zFront,
        zRear,
        cabRearZ,
        cabCenterZ,
        bedFrontZ,
        bedRearZ,
        bedCenterZ,
        cabW: 1.96 * S,
        bedW: 2.04 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.06 * S,
        roofY: 1.84 * S,
        doorBotY: 0.46 * S,
        doorFrontZ: frontAxleZ - rWheel - 0.16 * S,
        doorRearZ: cabRearZ + 0.14 * S,
        rWheel,
        tireW: 0.30 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.85 * S,
        frameY: 0.58 * S,
        frameHalfX: 0.48 * S,
        deckBotY: rWheel * 2 + 0.10 * S,
        deckThick: 0.12 * S,
        deckTopY: rWheel * 2 + 0.22 * S,
        railTopY: rWheel * 2 + 0.72 * S,
        hasSideRails,
        smoothness: roleProfile?.smoothness || 2.35
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_truck_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const doorDecalMat = makeCanvasDecal('decal_door_fleet', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(16, 48, w - 32, h - 96);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 56, w - 48, h - 112);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(38, 72, 42, h - 144);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, 102, h * 0.42, w - 140);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HEAVY UTILITY', 102, h * 0.68, w - 140);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const hazardDecalMat = makeCanvasDecal('decal_tailgate_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2129';
        const stripeW = 48;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h * 0.6, h);
            ctx.lineTo(x - h * 0.6, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D2129';
        ctx.fillRect(w * 0.34, h * 0.16, w * 0.32, h * 0.68);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.34, h * 0.16, w * 0.32, h * 0.68);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.52, w * 0.28);
    }, { width: 512, height: 128, roughness: 0.46, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_steel) matByName.mat_truck_steel.color.set(p.steel);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_wood) matByName.mat_truck_wood.color.set(p.wood);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Cab Lower Chassis (Arch-Cutout)
    const cabChassisGeo = makeWheelWellChassis({
        length: L.cabLen,
        width: L.cabW,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodLength: 0.74 * S,
        hoodSlopeDrop: 0.08 * S,
        trunkLength: 0.06 * S,
        trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ - L.cabCenterZ, zFront: L.doorFrontZ - L.cabCenterZ, botY: L.doorBotY },
        axles: [{ z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }]
    });
    const cabLower = markNamedPart(makeMesh('truck_cab_lower', cabChassisGeo, matBody));
    cabLower.position.set(0, 0, L.cabCenterZ);
    chassisPivot.add(cabLower);
    cabChassisGeo.dispose();

    // 2. Cab Greenhouse, Openable Doors, Mirrors & Interior
    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabW * 0.46,
        roofHalfW: L.cabW * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ + 0.04 * S,
        rearTopZ: L.cabRearZ + 0.12 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.cabW * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_fleet_decal_${side}`, door.outerPanel, doorDecalMat, [0.46 * S, 0.23 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.cabW,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.04 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    // 3. Front Bumper, Grille, Headlights, Steps & Cab Roof Lights
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.02, 0.22 * S, 0.20 * S, 0.022 * S, 2, L.smoothness)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.zFront + 0.04 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.cabW * 0.58, 0.36 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.44 * S, L.zFront - 0.005 * S);
    chassisPivot.add(frontBumper, grille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.cabW * 0.52, 0.028 * S, 0.03 * S, 0.006 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.groundClearance + (0.34 + i * 0.10) * S, L.zFront + 0.022 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hook = makeMesh(`tow_hook_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.12 * S, 0.012 * S, 1, 2.4), matSteel);
        hook.position.set(sgn * 0.46 * S, L.groundClearance + 0.06 * S, L.zFront + 0.14 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.18 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.42 * S, L.zFront - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.12 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.42 * S, L.zFront + 0.018 * S);
        const step = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.16 * S, 0.045 * S, 0.68 * S, 0.010 * S, 1, 2.4), matSteel);
        step.position.set(sgn * (L.cabW * 0.5 + 0.04 * S), L.groundClearance + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(hook, hlBezel, hlLens, step);
    }

    for (const mx of [-0.34 * S, 0, 0.34 * S]) {
        const marker = makeMesh('cab_roof_marker', makeRoundedBox(0.085 * S, 0.042 * S, 0.065 * S, 0.010 * S, 1, 2.5), matBeacon, false);
        marker.position.set(mx, L.roofY + 0.035 * S, L.doorFrontZ - 0.30 * S);
        chassisPivot.add(marker);
    }

    // 4. Roof Beacon Bar & Asymmetric CB Antenna
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.76 * S, 0.04 * S, 0.18 * S, 0.010 * S, 1, 2.4), matTrim);
    beaconBase.position.set(0, L.roofY + 0.035 * S, L.cabRearZ + 0.42 * S);
    const beaconLens = makeMesh('roof_beacon_lens', makeRoundedBox(0.68 * S, 0.085 * S, 0.14 * S, 0.018 * S, 2, 2.5), matBeacon, false);
    beaconLens.position.set(0, L.roofY + 0.095 * S, L.cabRearZ + 0.42 * S);
    const antBase = makeMesh('cb_antenna_base', makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.010 * S, 1, 2.4), matTrim);
    antBase.position.set(-0.56 * S, L.roofY + 0.035 * S, L.cabRearZ + 0.24 * S);
    const antWhip = makeStrutBetween('cb_antenna_whip', [-0.56 * S, L.roofY + 0.04 * S, L.cabRearZ + 0.24 * S], [-0.62 * S, L.roofY + 0.56 * S, L.cabRearZ + 0.14 * S], [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot, embed: 0.01 * S });
    chassisPivot.add(beaconBase, beaconLens, antBase);

    // 5. Heavy Twin-Rail Ladder Frame & Underbody Asymmetry (Fuel Tank L + Toolbox R)
    const railLen = L.cabCenterZ - L.bedRearZ - 0.10 * S;
    const railMidZ = (L.cabCenterZ + L.bedRearZ + 0.10 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`ladder_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, railLen, 0.014 * S, 1, 2.4)), matSteel);
        rail.position.set(sgn * L.frameHalfX, L.frameY, railMidZ);
        chassisPivot.add(rail);
    }
    for (let i = 0; i < 4; i++) {
        const cz = L.bedRearZ + 0.24 * S + (i / 3) * (L.bedLen - 0.36 * S);
        const cross = makeMesh(`ladder_cross_${i}`, makeRoundedBox(L.frameHalfX * 2.02, 0.11 * S, 0.10 * S, 0.012 * S, 1, 2.4), matSteel);
        cross.position.set(0, L.frameY, cz);
        chassisPivot.add(cross);
    }

    const rFuel = 0.16 * S;
    const fuelLen = 0.68 * S;
    const fuelGeo = makeLatheProfile([[0, 0], [rFuel * 0.92, 0.02 * S], [rFuel, 0.06 * S], [rFuel, fuelLen - 0.06 * S], [rFuel * 0.92, fuelLen - 0.02 * S], [0, fuelLen]], 14);
    fuelGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('underbody_fuel_tank', fuelGeo, matChrome);
    fuelTank.position.set(L.frameHalfX + 0.22 * S, L.frameY - 0.04 * S, L.bedFrontZ - 0.78 * S);
    chassisPivot.add(fuelTank);
    fuelGeo.dispose();

    for (const dz of [-0.20 * S, 0.20 * S]) {
        const strap = makeMesh('fuel_tank_strap', makeRoundedBox(0.36 * S, 0.35 * S, 0.04 * S, 0.008 * S, 1, 2.4), matTrim);
        strap.position.set(L.frameHalfX + 0.22 * S, L.frameY - 0.04 * S, L.bedFrontZ - 0.44 * S + dz);
        chassisPivot.add(strap);
    }

    const toolbox = makeMesh('underbody_toolbox', makeRecessedPanel(0.34 * S, 0.34 * S, 0.66 * S, 0.032 * S, 0.025 * S, 0.010 * S, { upAxis: '-x' }), matSteel);
    toolbox.position.set(-(L.frameHalfX + 0.22 * S), L.frameY - 0.02 * S, L.bedFrontZ - 0.44 * S);
    const tbLatch = makeMesh('toolbox_latch', makeRoundedBox(0.035 * S, 0.07 * S, 0.10 * S, 0.006 * S, 1, 2.4), matChrome);
    tbLatch.position.set(-(L.frameHalfX + 0.39 * S), L.frameY + 0.02 * S, L.bedFrontZ - 0.44 * S);
    chassisPivot.add(toolbox, tbLatch);

    // Asymmetric Vertical Chrome Exhaust Stack (Left Rear of Cab)
    const rPipe = 0.052 * S;
    const stackH = L.roofY - L.frameY + 0.24 * S;
    const stackGeo = makeLatheProfile([[0, 0], [rPipe, 0], [rPipe, stackH * 0.88], [rPipe * 1.12, stackH * 0.92], [rPipe * 0.82, stackH], [0, stackH]], 12);
    const exhaustStack = markNamedPart(makeMesh('vertical_exhaust_stack', stackGeo, matChrome));
    exhaustStack.position.set(L.cabW * 0.46, L.frameY, L.cabRearZ - 0.01 * S);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.14 * S, stackH * 0.52, 0.14 * S, 0.024 * S, 1, 2.5), matSteel);
    heatShield.position.set(L.cabW * 0.46, L.frameY + stackH * 0.44, L.cabRearZ - 0.01 * S);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    // 6. Flatbed Deck, Timber Planks, Rub Rails & Stake Pockets
    const bedGroup = markNamedPart(makeGroup('flatbed_deck_group'));
    chassisPivot.add(bedGroup);

    const deckFrame = makeMesh('flatbed_steel_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.deckThick, L.bedLen, 0.016 * S, 2, L.smoothness)), matSteel);
    deckFrame.position.set(0, L.deckBotY + L.deckThick * 0.5, L.bedCenterZ);
    bedGroup.add(deckFrame);

    const deckSupportH = L.deckBotY - (L.frameY + 0.06 * S);
    for (let i = 0; i < 4; i++) {
        const sz = L.bedRearZ + 0.24 * S + (i / 3) * (L.bedLen - 0.40 * S);
        const riser = makeMesh(`bed_riser_${i}`, makeRoundedBox(L.bedW * 0.86, deckSupportH + 0.04 * S, 0.10 * S, 0.010 * S, 1, 2.4), matSteel);
        riser.position.set(0, L.frameY + 0.06 * S + deckSupportH * 0.5, sz);
        bedGroup.add(riser);
    }

    const plankCount = 7;
    const innerDeckW = L.bedW - 0.16 * S;
    const plankW = innerDeckW / plankCount - 0.016 * S;
    for (let i = 0; i < plankCount; i++) {
        const px = -innerDeckW * 0.5 + (i + 0.5) * (innerDeckW / plankCount);
        const plank = makeMesh(`deck_plank_${i}`, makeRoundedBox(plankW, 0.032 * S, L.bedLen - 0.14 * S, 0.006 * S, 1, 2.4), matWood);
        plank.position.set(px, L.deckTopY + 0.008 * S, L.bedCenterZ);
        bedGroup.add(plank);
    }

    const stakeCount = 4;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`rub_rail_${tag}`, makeRoundedBox(0.055 * S, 0.075 * S, L.bedLen - 0.06 * S, 0.010 * S, 1, 2.4), matTrim);
        rubRail.position.set(sgn * (L.bedW * 0.5 + 0.018 * S), L.deckBotY + L.deckThick * 0.5, L.bedCenterZ);
        bedGroup.add(rubRail);

        for (let i = 0; i < stakeCount; i++) {
            const pz = L.bedFrontZ - 0.18 * S - (i / (stakeCount - 1)) * (L.bedLen - 0.36 * S);
            const pocket = makeMesh(`stake_pocket_${tag}_${i}`, makeRoundedBox(0.068 * S, 0.10 * S, 0.08 * S, 0.008 * S, 1, 2.4), matSteel);
            pocket.position.set(sgn * (L.bedW * 0.5 + 0.015 * S), L.deckBotY + L.deckThick * 0.5, pz);
            bedGroup.add(pocket);

            if (L.hasSideRails) {
                const postH = L.railTopY - L.deckTopY + 0.06 * S;
                const post = makeMesh(`side_rail_post_${tag}_${i}`, makeRoundedBox(0.052 * S, postH, 0.056 * S, 0.008 * S, 1, 2.4), matSteel);
                post.position.set(sgn * (L.bedW * 0.5 - 0.03 * S), L.deckTopY + postH * 0.5 - 0.03 * S, pz);
                bedGroup.add(post);
            }
        }

        if (L.hasSideRails) {
            for (const [rIdx, rY] of [L.deckTopY + 0.22 * S, L.deckTopY + 0.44 * S].entries()) {
                const railBar = makeMesh(`side_rail_slat_${tag}_${rIdx}`, makeRoundedBox(0.038 * S, 0.12 * S, L.bedLen - 0.20 * S, 0.008 * S, 1, 2.4), matWood);
                railBar.position.set(sgn * (L.bedW * 0.5 - 0.058 * S), rY, L.bedCenterZ);
                bedGroup.add(railBar);
            }
        }
    }

    // 7. Headache Rack (Cab Guard) + Work Lights
    const rackH = L.roofY - L.deckTopY + 0.14 * S;
    const rackZ = L.bedFrontZ - 0.06 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rPost = makeMesh(`headache_post_${tag}`, makeRoundedBox(0.075 * S, rackH + 0.06 * S, 0.075 * S, 0.012 * S, 1, 2.4), matSteel);
        rPost.position.set(sgn * (L.bedW * 0.44), L.deckTopY + rackH * 0.5 - 0.03 * S, rackZ);
        const wPod = makeMesh(`work_light_pod_${tag}`, makeRoundedBox(0.14 * S, 0.09 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
        wPod.position.set(sgn * (L.bedW * 0.34), L.deckTopY + rackH + 0.04 * S, rackZ - 0.02 * S);
        const wLens = makeMesh(`work_light_lens_${tag}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.025 * S, 0.006 * S, 1, 2.5), matHeadlight, false);
        wLens.position.set(sgn * (L.bedW * 0.34), L.deckTopY + rackH + 0.04 * S, rackZ - 0.055 * S);
        bedGroup.add(rPost, wPod, wLens);
    }
    const rackTop = makeMesh('headache_header', makeRoundedBox(L.bedW * 0.96, 0.075 * S, 0.075 * S, 0.012 * S, 1, 2.4), matSteel);
    rackTop.position.set(0, L.deckTopY + rackH - 0.03 * S, rackZ);
    bedGroup.add(rackTop);

    for (let i = 0; i < 4; i++) {
        const ly = L.deckTopY + 0.18 * S + i * 0.18 * S;
        if (ly < L.deckTopY + rackH - 0.10 * S) {
            const louver = makeMesh(`headache_louver_${i}`, makeRoundedBox(L.bedW * 0.84, 0.036 * S, 0.042 * S, 0.006 * S, 1, 2.4), matSteel);
            louver.position.set(0, ly, rackZ);
            bedGroup.add(louver);
        }
    }

    // 8. Articulated Rear Tailgate (tailgate_pivot -> tailgate_offset)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.deckTopY, L.bedRearZ + 0.035 * S], {
        role: 'tailgate_hinge', axes: ['x'], limitsDeg: { x: [-115, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const tgH = 0.42 * S;
    const tgPanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.10 * S, tgH, 0.065 * S, 0.012 * S, 2, L.smoothness)), matSteel);
    tgPanel.position.set(0, tgH * 0.5, 0);
    tailgateHost.add(tgPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hinge = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.07 * S, 0.07 * S, 0.09 * S, 0.012 * S, 1, 2.4), matChrome);
        hinge.position.set(sgn * (L.bedW * 0.36), 0.01 * S, 0.01 * S);
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.045 * S, 0.10 * S, 0.08 * S, 0.008 * S, 1, 2.4), matChrome);
        latch.position.set(sgn * (L.bedW * 0.48), tgH * 0.72, 0);
        tailgateHost.add(hinge, latch);
    }
    mountSurfaceDecal('tailgate_hazard_decal', tgPanel, hazardDecalMat, [L.bedW * 0.84, 0.20 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 9. Rear Bumper, Taillights, Tow Hitch & Mudflaps
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.96, 0.16 * S, 0.18 * S, 0.018 * S, 2, L.smoothness)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.20 * S, L.bedRearZ + 0.02 * S);
    const hitch = makeMesh('rear_tow_hitch', makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.014 * S, 1, 2.4), matSteel);
    hitch.position.set(0, L.groundClearance + 0.14 * S, L.bedRearZ - 0.08 * S);
    chassisPivot.add(rearBumper, hitch);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.bedW * 0.36), L.deckBotY + 0.055 * S, L.bedRearZ + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.bedW * 0.36), L.deckBotY + 0.055 * S, L.bedRearZ - 0.018 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.15, 0.42 * S, 0.028 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheel * 0.85, L.rearAxleZ - L.rWheel - 0.12 * S);
        const leafSpring = makeMesh(`rear_leaf_spring_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.88 * S, 0.010 * S, 1, 2.4), matSteel);
        leafSpring.position.set(sgn * L.frameHalfX, L.rWheel + 0.06 * S, L.rearAxleZ);
        chassisPivot.add(tlBezel, tlLens, mudflap, leafSpring);
    }

    // 10. Axles, Fender Flares & Articulated Wheels (Radial X AO)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
                flare.position.set(sgn * (L.cabW * 0.5 + 0.014 * S), L.rWheel, zPos);
                chassisPivot.add(flare);
            }
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 11. Standard Sockets & Physics Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckTopY + 0.025 * S, L.bedFrontZ - L.bedLen * 0.28], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.deckTopY + 0.025 * S, L.bedFrontZ - L.bedLen * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('pintle_mount', chassisPivot, [0, L.groundClearance + 0.14 * S, L.bedRearZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_flatbed_truck', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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