// Asset: toy_dump_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Chunky articulated toy dump truck with tilting bed, swinging tailgate, telescoping lift pistons, openable doors, and removable cargo blocks.
export const meta = {
    id: 'toy_dump_truck',
    name: 'Toy Dump Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tilting_dump_bed'],
    sceneTags: ['vehicle', 'truck', 'dump_truck', 'toy', 'construction', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tonka_yellow', options: ['tonka_yellow', 'safety_orange', 'playroom_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.52, max: 4.16, step: 0.16 },
        hasCargoBlocks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Yellow Loaded', values: { colorway: 'tonka_yellow', accentColor: '', chassisLength: 3.84, hasCargoBlocks: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Dumper', values: { colorway: 'safety_orange', accentColor: '', chassisLength: 3.52, hasCargoBlocks: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Dumper Tipped', values: { colorway: 'tonka_yellow', accentColor: '', chassisLength: 4.16, hasCargoBlocks: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Site Duty', values: { colorway: 'safety_orange', accentColor: '#FF9E2C', chassisLength: 3.84, hasCargoBlocks: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Playroom Blue Tipped', values: { colorway: 'playroom_blue', accentColor: '#00E5FF', chassisLength: 4.0, hasCargoBlocks: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['toy_front_loader', 'toy_excavator_digger', 'toy_cement_mixer', 'construction_traffic_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tonka_yellow', 'safety_orange', 'playroom_blue'], 'tonka_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.52, 4.16, 3.84);
    const hasCargoBlocks = options.hasCargoBlocks !== undefined ? Boolean(options.hasCargoBlocks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasCargoBlocks, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tonka_yellow: { body: '#F6C324', bed: '#F2A918', trim: '#2A303A', rim: '#EEF3F8', caliper: '#E63946', light: '#FFF3C4', beacon: '#FF9E2C' },
        safety_orange: { body: '#F26B21', bed: '#E05219', trim: '#242932', rim: '#D8E0E8', caliper: '#F6C324', light: '#FFF0C2', beacon: '#FF9E2C' },
        playroom_blue: { body: '#3B8CE2', bed: '#F6C324', trim: '#28303E', rim: '#FFF6E5', caliper: '#E63946', light: '#D8F5FF', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tonka_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headlightHex = resolveHex(accentColor, pal.light);

    const rWheel = 0.44 * S;
    const frontAxleZ = chassisLength * 0.34 * S;
    const rearAxleZ = -chassisLength * 0.30 * S;
    const doorFrontZ = frontAxleZ - rWheel - 0.08 * S;
    const doorRearZ = doorFrontZ - 0.78 * S;
    const bedFrontZ = doorRearZ - 0.22 * S;
    const bedRearZ = -(chassisLength * 0.5 + 0.08) * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.96 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.04 * S,
        roofY: 1.78 * S,
        rWheel,
        tireW: 0.34 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.86 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.42 * S,
        cabRearBotZ: doorRearZ - 0.14 * S,
        cabRearTopZ: doorRearZ - 0.08 * S,
        bedFrontZ,
        bedRearZ,
        bedLength: bedFrontZ - bedRearZ,
        bedWidth: 1.88 * S,
        bedWallH: 0.76 * S,
        bedBaseY: 1.08 * S,
        bedHingeZ: bedRearZ + 0.20 * S,
        hasCargoBlocks,
        decalRes: roleProfile.decalRes || 512
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.82 });
    const matBed = makeMat('mat_truck_bed', 'primary_surface', { color: pal.bed, roughness: 0.28, metalness: 0.08, hdrClearcoat: 0.74 });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'panel_lines' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F232B', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: headlightHex, roughness: 0.12, metalness: 0.04,
        emissive: headlightHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: headlightHex, dayEmissiveIntensity: 0.28, nightEmissive: headlightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matSand = makeMat('mat_cargo_sand', 'stone_mineral', { color: '#E2C285', roughness: 0.90, metalness: 0.0, microKind: 'stone' });
    const matBlockRed = makeMat('mat_block_red', 'cloth_accent', { color: '#D9414E', roughness: 0.38, metalness: 0.02 });
    const matBlockBlue = makeMat('mat_block_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.38, metalness: 0.02 });
    const matBlockGreen = makeMat('mat_block_green', 'cloth_accent', { color: '#43A047', roughness: 0.38, metalness: 0.02 });
    const matBlockCream = makeMat('mat_block_cream', 'wood_natural', { color: '#F5E4C3', roughness: 0.62, metalness: 0.02, microKind: 'wood' });

    const sideDecalMat = makeCanvasDecal('mat_bed_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A34';
        ctx.beginPath();
        ctx.roundRect(14, 24, w - 28, h - 48, 22);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#F6C324';
        for (let i = 0; i < 6; i++) {
            const x0 = 36 + i * 76;
            ctx.beginPath();
            ctx.moveTo(x0, h - 38);
            ctx.lineTo(x0 + 34, h - 38);
            ctx.lineTo(x0 + 54, h - 78);
            ctx.lineTo(x0 + 20, h - 78);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DUMP-01', w * 0.5, h * 0.42, w - 72);
    }, { width: L.decalRes, height: Math.round(L.decalRes * 0.5), roughness: 0.36, metalness: 0.04 });

    const hazardDecalMat = makeCanvasDecal('mat_tailgate_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#22262E';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = '#F6C324';
        for (let i = -2; i < 10; i++) {
            const x0 = i * 64;
            ctx.beginPath();
            ctx.moveTo(x0, h - 14);
            ctx.lineTo(x0 + 32, h - 14);
            ctx.lineTo(x0 + 78, 14);
            ctx.lineTo(x0 + 46, 14);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#22262E';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 14, w - 20, h - 28);
    }, { width: L.decalRes, height: Math.round(L.decalRes * 0.28), roughness: 0.42, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tonka_yellow;
        const hx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_bed) matByName.mat_truck_bed.color.set(p.bed);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(hx);
            setDayEmissive(matByName.mat_truck_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_truck_headlight, hx, 1.5);
        }
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S, hoodLength: 0.72 * S, trunkSlopeDrop: 0.0, trunkLength: 0.18 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.24 * S, 0.26 * S, 0.06 * S, 2, 2.3)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.06 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.20 * S, 0.20 * S, 0.045 * S, 2, 2.3)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.04 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.52, 0.34 * S, 0.09 * S, 0.03 * S, 0.048 * S, 0.012 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    const hoodScoop = makeMesh('hood_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 0.52 * S, 0.03 * S, 2, 2.3)), matBed);
    hoodScoop.position.set(0, L.beltlineY - 0.04 * S, L.doorFrontZ + 0.44 * S);
    chassisPivot.add(frontBumper, rearBumper, grille, hoodScoop);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.width * 0.44, 0.034 * S, 0.036 * S, 0.012 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.34 + i * 0.10) * S, L.length * 0.5 + 0.02 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.14 * S, 0.03 * S, 1, 2.4), matCaliper);
        towHook.position.set(sgn * 0.44 * S, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.17 * S);
        const step = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.18 * S, 0.06 * S, 0.72 * S, 0.02 * S, 1, 2.4), matTrim);
        step.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.36 * S, 0.28 * S, 0.04 * S, 0.012 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.08 * S, L.rearAxleZ - L.rWheel - 0.08 * S);

        const hlY = L.groundClearance + 0.46 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.22 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.01 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.14 * S, 0.03 * S, 0.02 * S, 1, 2.5), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 + 0.022 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.68 * S, L.groundClearance + 0.24 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.08 * S, 0.028 * S, 0.01 * S, 1, 2.5), matTaillight, false);
        tlLens.position.set(sgn * 0.68 * S, L.groundClearance + 0.24 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(towHook, step, mudflap, hlBezel, hlLens, tlBezel, tlLens);
    }

    // Asymmetric chassis hardware (right fuel cylinder & vertical exhaust stack, left tool chest & antenna)
    const fuelTankGeo = makeLatheProfile([[0, -0.26 * S], [0.14 * S, -0.24 * S], [0.15 * S, 0.24 * S], [0, 0.26 * S]], 12);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTankR = makeMesh('side_fuel_tank_r', fuelTankGeo, matChrome);
    fuelTankR.position.set(-(L.width * 0.5 - 0.02 * S), L.groundClearance + 0.22 * S, L.cabRearBotZ - 0.22 * S);
    fuelTankGeo.dispose();

    const toolboxL = makeMesh('side_toolbox_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.44 * S, 0.03 * S, 2, 2.3)), matTrim);
    toolboxL.position.set(L.width * 0.5 - 0.04 * S, L.groundClearance + 0.22 * S, L.cabRearBotZ - 0.22 * S);

    const stackGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.01 * S], [0.068 * S, 0.88 * S], [0.056 * S, 0.96 * S], [0, 0.96 * S]], 10);
    const exhaustStackR = makeMesh('exhaust_stack_r', stackGeo, matChrome);
    exhaustStackR.position.set(-(L.width * 0.44), L.beltlineY - 0.06 * S, L.cabRearBotZ - 0.05 * S);
    stackGeo.dispose();
    const stackGuard = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.16 * S, 0.52 * S, 0.16 * S, 0.04 * S, 1, 2.3), matTrim);
    stackGuard.position.set(-(L.width * 0.44), L.beltlineY + 0.34 * S, L.cabRearBotZ - 0.05 * S);
    chassisPivot.add(fuelTankR, toolboxL, exhaustStackR, stackGuard);

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ, doorRearTopZ: L.doorRearZ - 0.04 * S
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount: openAmount * 0.75
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S, hudColor: beaconHex
    }, { trim: matTrim });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.12 * S, 0.01 * S], [0.105 * S, 0.07 * S], [0, 0.07 * S]], 12);
    const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0, L.roofY + 0.015 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S);
    beaconBaseGeo.dispose();
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.01 * S], [0.092 * S, 0.11 * S], [0.062 * S, 0.155 * S], [0, 0.17 * S]], 12);
    const beaconDome = makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(0, L.roofY + 0.075 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S);
    beaconDomeGeo.dispose();
    const roofAntenna = makeMesh('cab_roof_antenna_l', makeRoundedBox(0.032 * S, 0.34 * S, 0.032 * S, 0.012 * S, 1, 2.4), matTrim);
    roofAntenna.position.set(0.56 * S, L.roofY + 0.16 * S, L.cabRearTopZ + 0.06 * S);
    roofAntenna.rotation.x = -0.16;
    chassisPivot.add(beaconBase, beaconDome, roofAntenna);

    // Articulated tilting dump bed
    const dumpBedPivot = markNamedPart(mountPivotAtLocal('dump_bed_pivot', chassisPivot, [0, L.bedBaseY, L.bedHingeZ], {
        role: 'dump_bed', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }, defaultOpenRatio: openAmount
    }));
    const dumpBedOffset = makeOffsetGroup(dumpBedPivot, 'dump_bed_offset', { rot: [-openAmount * 0.62, 0, 0] });

    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5 - L.bedHingeZ;
    const bedLocalFrontZ = L.bedFrontZ - L.bedHingeZ;
    const bedLocalRearZ = L.bedRearZ - L.bedHingeZ;
    const wallT = 0.11 * S;

    const bedFloor = markNamedPart(makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedWidth, 0.12 * S, L.bedLength, 0.03 * S, 2, 2.3)), matBed));
    bedFloor.position.set(0, 0.06 * S, bedCenterZ);

    const bedHeadboard = makeMesh('dump_bed_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedWidth, L.bedWallH + 0.18 * S, wallT, 0.032 * S, 2, 2.3)), matBed);
    bedHeadboard.position.set(0, (L.bedWallH + 0.18 * S) * 0.5 + 0.04 * S, bedLocalFrontZ - wallT * 0.5);

    const cabVisor = makeMesh('dump_bed_cab_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedWidth * 0.96, 0.10 * S, 0.44 * S, 0.032 * S, 2, 2.3)), matBed);
    cabVisor.position.set(0, L.bedWallH + 0.18 * S, bedLocalFrontZ + 0.14 * S);
    cabVisor.rotation.x = 0.12;
    dumpBedOffset.add(bedFloor, bedHeadboard, cabVisor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bedWidth * 0.5 - wallT * 0.5);
        const sideWall = makeMesh(`bed_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallT, L.bedWallH, L.bedLength, 0.03 * S, 2, 2.3)), matBed);
        sideWall.position.set(wallX, L.bedWallH * 0.5 + 0.06 * S, bedCenterZ);
        const topRail = makeMesh(`bed_top_rail_${tag}`, makeRoundedBox(wallT + 0.04 * S, 0.08 * S, L.bedLength + 0.02 * S, 0.028 * S, 1, 2.4), matTrim);
        topRail.position.set(wallX, L.bedWallH + 0.08 * S, bedCenterZ);
        dumpBedOffset.add(sideWall, topRail);

        for (const [ribIdx, zFrac] of [-0.42, 0.42].entries()) {
            const rib = makeMesh(`bed_rib_${tag}_${ribIdx + 1}`, makeRoundedBox(0.06 * S, L.bedWallH * 0.84, 0.10 * S, 0.02 * S, 1, 2.3), matBed);
            rib.position.set(sgn * (L.bedWidth * 0.5 + 0.018 * S), L.bedWallH * 0.5 + 0.05 * S, bedCenterZ + zFrac * L.bedLength);
            dumpBedOffset.add(rib);
        }

        mountSurfaceDecal(`bed_livery_${tag}`, sideWall, sideDecalMat, [L.bedLength * 0.56, L.bedWallH * 0.62], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: dumpBedOffset
        });

        const hingeBracket = makeMesh(`bed_hinge_bracket_${tag}`, makeRoundedBox(0.10 * S, 0.16 * S, 0.18 * S, 0.025 * S, 1, 2.4), matTrim);
        hingeBracket.position.set(sgn * 0.54 * S, L.bedBaseY - 0.06 * S, L.bedHingeZ);
        chassisPivot.add(hingeBracket);
    }

    // Swinging rear tailgate
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', dumpBedOffset, [0, L.bedWallH + 0.04 * S, bedLocalRearZ + wallT * 0.5], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.56, 0, 0] });
    const tailgatePanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedWidth - wallT * 1.9, L.bedWallH - 0.06 * S, wallT * 0.9, 0.028 * S, 2, 2.3)), matBed);
    tailgatePanel.position.set(0, -(L.bedWallH - 0.06 * S) * 0.5, 0);
    tailgateOffset.add(tailgatePanel);
    mountSurfaceDecal('tailgate_hazard_decal', tailgatePanel, hazardDecalMat, [L.bedWidth * 0.72, L.bedWallH * 0.36], {
        face: '-z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: tailgateOffset
    });
    for (const sgn of [-1, 1]) {
        const latch = makeMesh(`tailgate_hinge_pin_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.10 * S, 0.025 * S, 1, 2.4), matChrome);
        latch.position.set(sgn * (L.bedWidth * 0.42), 0, -0.02 * S);
        tailgateOffset.add(latch);
    }

    // Twin hydraulic lift pistons (coupled look_at_pair across chassis_pivot and dump_bed_offset)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `dump_piston_${tag}`,
            chassisPivot,
            [sgn * 0.38 * S, L.groundClearance + 0.18 * S, L.bedHingeZ + 0.54 * S],
            dumpBedOffset,
            [sgn * 0.38 * S, 0.02 * S, 0.74 * S],
            [0.056 * S, 0.036 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    // Optional playful toy cargo blocks & sand mound inside dump bed
    if (L.hasCargoBlocks) {
        const sandGeo = makeSmoothBlob(0.54 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.4, scaleX: 1.38, scaleY: 0.58, scaleZ: 1.32, seed: 42 });
        const sandMound = makeMesh('cargo_sand_mound', sandGeo, matSand);
        sandMound.position.set(0, 0.28 * S, bedCenterZ + 0.04 * S);
        dumpBedOffset.add(sandMound);

        const blockSpecs = [
            { name: 'cargo_block_red', pos: [-0.32 * S, 0.52 * S, bedCenterZ + 0.28 * S], size: [0.34 * S, 0.26 * S, 0.34 * S], mat: matBlockRed, rotY: 0.28 },
            { name: 'cargo_block_blue', pos: [0.30 * S, 0.54 * S, bedCenterZ + 0.14 * S], size: [0.36 * S, 0.24 * S, 0.30 * S], mat: matBlockBlue, rotY: -0.35 },
            { name: 'cargo_block_green', pos: [-0.14 * S, 0.50 * S, bedCenterZ - 0.30 * S], size: [0.40 * S, 0.24 * S, 0.28 * S], mat: matBlockGreen, rotY: 0.18 },
            { name: 'cargo_block_cream', pos: [0.16 * S, 0.72 * S, bedCenterZ + 0.24 * S], size: [0.28 * S, 0.24 * S, 0.28 * S], mat: matBlockCream, rotY: 0.52 }
        ];
        for (const blk of blockSpecs) {
            const m = makeMesh(blk.name, bakeConvexEdgeHighlight(makeRoundedBox(blk.size[0], blk.size[1], blk.size[2], 0.036 * S, 2, 2.2)), blk.mat);
            m.position.set(blk.pos[0], blk.pos[1], blk.pos[2]);
            m.rotation.set((rand() - 0.5) * 0.08, blk.rotY, (rand() - 0.5) * 0.08);
            dumpBedOffset.add(m);
        }
    }

    // Wheels, steering knuckles, axles, and chunky fender flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_bed', dumpBedOffset, [0, 0.14 * S, bedCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(dumpBedOffset, { name: 'col_dump_bed', type: 'box', parentNode: dumpBedOffset, layer: 'vehicle' });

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