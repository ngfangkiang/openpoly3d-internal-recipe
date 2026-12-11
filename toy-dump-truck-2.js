// Asset: toy_dump_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Chunky Toy Dump Truck with Hydraulic Tilting Bed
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
        colorway: { type: 'select', group: 'style', default: 'tonka_yellow', options: ['tonka_yellow', 'candy_red', 'mint_builder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.6, max: 4.36, step: 0.16 },
        hasRoofBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Yellow Hauler', values: { colorway: 'tonka_yellow', accentColor: '', chassisLength: 3.96, hasRoofBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Candy Tipper', values: { colorway: 'candy_red', accentColor: '', chassisLength: 3.6, hasRoofBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Mega Dumper Tilted', values: { colorway: 'tonka_yellow', accentColor: '', chassisLength: 4.36, hasRoofBeacon: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Builder', values: { colorway: 'mint_builder', accentColor: '#00E5FF', chassisLength: 4.12, hasRoofBeacon: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Red Tipper Dumping', values: { colorway: 'candy_red', accentColor: '#FF9E2C', chassisLength: 3.8, hasRoofBeacon: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['toy_front_loader', 'toy_excavator_digger', 'construction_safety_cone_set', 'toy_wooden_block_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tonka_yellow', 'candy_red', 'mint_builder'], 'tonka_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.6, 4.36, 3.96);
    const hasRoofBeacon = options.hasRoofBeacon !== undefined ? Boolean(options.hasRoofBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofBeacon, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tonka_yellow: { body: '#F4B41A', bed: '#F7C631', trim: '#2B303A', rim: '#EEF5FB', caliper: '#E63946', light: '#FFF1B8', cargoA: '#2F6FD6', cargoB: '#E63946', cargoC: '#56A846' },
        candy_red: { body: '#D93848', bed: '#E84A58', trim: '#252A34', rim: '#FFF6E5', caliper: '#F4B41A', light: '#FFE4A3', cargoA: '#F4B41A', cargoB: '#2F6FD6', cargoC: '#3B8C5A' },
        mint_builder: { body: '#36B58B', bed: '#47C99E', trim: '#28313B', rim: '#F2F7FA', caliper: '#FF9E2C', light: '#C4F7FF', cargoA: '#FF9E2C', cargoB: '#C93B4B', cargoC: '#F4B41A' }
    };
    const pal = PALETTES[colorway] || PALETTES.tonka_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const lengthVal = chassisLength * S;
    const rWheelVal = 0.42 * S;
    const frontAxleZVal = lengthVal * 0.34;
    const rearAxleZVal = -lengthVal * 0.28;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.08 * S;
    const doorRearZVal = doorFrontZVal - 0.78 * S;
    const cabRearBotZVal = doorRearZVal - 0.12 * S;
    const bedFrontZVal = cabRearBotZVal - 0.12 * S;
    const bedPivotZVal = -lengthVal * 0.46;

    const L = strictLayout({
        S,
        length: lengthVal,
        width: 1.96 * S,
        groundClearance: 0.26 * S,
        beltlineY: 0.98 * S,
        roofY: 1.78 * S,
        rWheel: rWheelVal,
        tireW: 0.34 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.85 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        cabRearBotZ: cabRearBotZVal,
        bedFrontZ: bedFrontZVal,
        bedPivotZ: bedPivotZVal,
        bedLen: Math.max(1.36 * S, bedFrontZVal - bedPivotZVal),
        bedBaseY: 1.04 * S,
        bedW: 1.88 * S,
        bedH: 0.86 * S,
        bedWallT: 0.095 * S,
        rHeadlight: 0.115 * S,
        rPistonCyl: 0.052 * S,
        rPistonRod: 0.030 * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.14 });
    const matBed = makeMat('mat_truck_bed', 'primary_surface', { color: pal.bed, roughness: 0.26, metalness: 0.10, hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.16 });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#22262E', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matCargoA = makeMat('mat_cargo_a', 'wood_natural', { color: pal.cargoA, roughness: 0.52, metalness: 0.04 });
    const matCargoB = makeMat('mat_cargo_b', 'wood_natural', { color: pal.cargoB, roughness: 0.56, metalness: 0.04 });
    const matCargoC = makeMat('mat_cargo_c', 'wood_natural', { color: pal.cargoC, roughness: 0.60, metalness: 0.04 });
    const matLight = makeMat('mat_truck_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.3, nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.35, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHazardMat = makeCanvasDecal('decal_truck_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F4B41A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        const stripe = w / 8;
        for (let i = -2; i < 10; i += 2) {
            ctx.beginPath();
            ctx.moveTo(i * stripe, 0);
            ctx.lineTo((i + 1) * stripe, 0);
            ctx.lineTo((i + 0.35) * stripe, h);
            ctx.lineTo((i - 0.65) * stripe, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

    const decalSideBadgeMat = makeCanvasDecal('decal_truck_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A34';
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 26);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#F4B41A';
        ctx.font = '900 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TONK-01', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '700 28px sans-serif';
        ctx.fillText('HEAVY TOY HAULER', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.06, transparent: true });

    const decalPlateMat = makeCanvasDecal('decal_truck_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#252A34';
        ctx.font = '900 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DUMP-01', w * 0.5, h * 0.54, w - 40);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tonka_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_bed) matByName.mat_truck_bed.color.set(p.bed);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_cargo_a) matByName.mat_cargo_a.color.set(p.cargoA);
        if (matByName.mat_cargo_b) matByName.mat_cargo_b.color.set(p.cargoB);
        if (matByName.mat_cargo_c) matByName.mat_cargo_c.color.set(p.cargoC);
        if (matByName.mat_truck_light) {
            matByName.mat_truck_light.color.set(lx);
            setDayEmissive(matByName.mat_truck_light, lx, 0.3);
            setNightEmissive(matByName.mat_truck_light, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S, trunkSlopeDrop: 0.02 * S,
        hoodLength: Math.max(0.65 * S, L.length * 0.5 - L.doorFrontZ),
        trunkLength: Math.max(0.95 * S, L.cabRearBotZ + L.length * 0.5),
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.35)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.05 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.012 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.006 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.10 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    mountSurfaceDecal('decal_front_plate', frontBumper, decalPlateMat, [0.46 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto' });

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.46, 0.034 * S, 0.04 * S, 0.01 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, slatGeo, matChrome);
        slat.position.set(0, L.groundClearance + 0.33 * S + i * 0.072 * S, L.length * 0.5 + 0.022 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    const hlBezelGeo = makeLatheProfile([[0, 0], [L.rHeadlight * 1.18, 0], [L.rHeadlight * 1.22, 0.035 * S], [L.rHeadlight * 1.05, 0.09 * S], [0, 0.09 * S]], 14);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([[0, 0], [L.rHeadlight * 0.88, 0], [L.rHeadlight * 0.92, 0.025 * S], [L.rHeadlight * 0.65, 0.048 * S], [0, 0.055 * S]], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const towGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.075 * S, 0.12 * S, 0.02 * S, 1, 2.3));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_housing_${tag}`, hlBezelGeo, matChrome);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.03 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matLight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 + 0.042 * S);

        const tow = makeMesh(`tow_hook_${tag}`, towGeo, matCaliper);
        tow.position.set(sgn * 0.58 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.18 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.13 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.095 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.075 * S, 0.026 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.125 * S);

        chassisPivot.add(hlBezel, hlLens, tow, tlBezel, tlLens);
    }
    hlBezelGeo.dispose();
    hlLensGeo.dispose();
    towGeo.dispose();

    const gh = buildVehicleGreenhouse('truck_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearBotZ + 0.05 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ, doorRearTopZ: L.doorRearZ + 0.04 * S
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const doorOpenRatio = openAmount * 0.45;
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount: doorOpenRatio, maxOpenDeg: 58
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S, hudColor: lightHex
    }, { trim: matTrim });

    const exhaustZ = (L.cabRearBotZ + L.bedFrontZ) * 0.5;
    const stackGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 1.12 * S], [0.064 * S, 1.22 * S], [0.046 * S, 1.24 * S], [0, 1.24 * S]], 12);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_r', stackGeo, matChrome));
    exhaustStack.position.set(-L.width * 0.43, L.groundClearance + 0.42 * S, exhaustZ);
    stackGeo.dispose();
    const heatShield = makeMesh('exhaust_shield_r', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.56 * S, 0.14 * S, 0.03 * S, 2, 2.3)), matTrim);
    heatShield.position.set(-L.width * 0.43, L.groundClearance + 0.88 * S, exhaustZ);
    chassisPivot.add(exhaustStack, heatShield);

    const fuelTank = markNamedPart(makeMesh('fuel_tank_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.56 * S, 0.05 * S, 2, 2.3)), matChrome));
    fuelTank.position.set(L.width * 0.44, L.groundClearance + 0.14 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    const cabStepL = makeMesh('cab_step_l', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.055 * S, 0.52 * S, 0.016 * S, 1, 2.4)), matTrim);
    cabStepL.position.set(L.width * 0.52, L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    const antennaBase = makeMesh('toy_antenna_base_l', makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.02 * S, 1, 2.3), matTrim);
    antennaBase.position.set(L.width * 0.40, L.beltlineY + 0.015 * S, L.doorFrontZ + 0.26 * S);
    const antennaRod = makeStrutBetween('toy_antenna_rod_l', [L.width * 0.40, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.26 * S], [L.width * 0.44, L.roofY + 0.16 * S, L.doorFrontZ + 0.14 * S], [0.016 * S, 0.010 * S], matChrome, { parent: chassisPivot });
    const antennaBall = makeMesh('toy_antenna_ball_l', makeLatheProfile([[0, 0], [0.038 * S, 0.02 * S], [0.038 * S, 0.055 * S], [0, 0.075 * S]], 10), matCaliper);
    antennaBall.position.set(L.width * 0.44, L.roofY + 0.14 * S, L.doorFrontZ + 0.14 * S);
    chassisPivot.add(fuelTank, cabStepL, antennaBase, antennaBall);
    void antennaRod;

    if (hasRoofBeacon) {
        const beaconZ = (L.doorFrontZ - 0.22 * S + L.cabRearBotZ) * 0.5 + 0.04 * S;
        const beaconBase = markNamedPart(makeMesh('roof_beacon_base', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.075 * S, 0.24 * S, 0.022 * S, 2, 2.35)), matTrim));
        beaconBase.position.set(0, L.roofY + 0.045 * S, beaconZ);
        chassisPivot.add(beaconBase);
        const domeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.092 * S, 0.07 * S], [0.068 * S, 0.125 * S], [0, 0.14 * S]], 14);
        for (const sgn of [-1, 1]) {
            const dome = makeMesh(`roof_beacon_dome_${sgn > 0 ? 'l' : 'r'}`, domeGeo, matBeacon, false);
            dome.position.set(sgn * 0.28 * S, L.roofY + 0.075 * S, beaconZ);
            chassisPivot.add(dome);
        }
        domeGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`bed_hinge_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.16 * S, 0.22 * S, 0.022 * S, 1, 2.4)), matTrim);
        bracket.position.set(sgn * 0.52 * S, L.bedBaseY - 0.04 * S, L.bedPivotZ);
        chassisPivot.add(bracket);
    }

    const dumpBedPivot = markNamedPart(mountPivotAtLocal('dump_bed_pivot', chassisPivot, [0, L.bedBaseY, L.bedPivotZ], {
        role: 'dump_bed_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-44, 0] }, defaultOpenRatio: openAmount
    }));
    const dumpBedHost = makeOffsetGroup(dumpBedPivot, 'dump_bed_offset', { rot: [-openAmount * 0.68, 0, 0] });

    const bedFloor = markNamedPart(makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.12 * S, L.bedLen, 0.028 * S, 2, 2.4)), matBed));
    bedFloor.position.set(0, 0.06 * S, L.bedLen * 0.5);
    dumpBedHost.add(bedFloor);

    const subBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, L.bedLen * 0.92, 0.02 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const beam = makeMesh(`bed_subframe_${sgn > 0 ? 'l' : 'r'}`, subBeamGeo, matTrim);
        beam.position.set(sgn * 0.52 * S, -0.02 * S, L.bedLen * 0.48);
        dumpBedHost.add(beam);
    }
    subBeamGeo.dispose();

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedWallT, L.bedH, L.bedLen, 0.026 * S, 2, 2.35));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedWallT * 1.38, 0.095 * S, L.bedLen + 0.04 * S, 0.03 * S, 2, 2.3));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.bedH * 0.84, 0.085 * S, 0.018 * S, 1, 2.3));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bedW * 0.5 - L.bedWallT * 0.5);
        const wall = markNamedPart(makeMesh(`dump_bed_wall_${tag}`, sideWallGeo, matBed));
        wall.position.set(wallX, L.bedH * 0.5 + 0.08 * S, L.bedLen * 0.5);
        const rail = makeMesh(`dump_bed_rail_${tag}`, topRailGeo, matBody);
        rail.position.set(wallX, L.bedH + 0.095 * S, L.bedLen * 0.5);
        dumpBedHost.add(wall, rail);

        for (let i = 0; i < 3; i++) {
            const ribZ = L.bedLen * (0.20 + i * 0.30);
            const rib = makeMesh(`dump_bed_rib_${tag}_${i}`, ribGeo, matBody);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.015 * S), L.bedH * 0.48 + 0.08 * S, ribZ);
            dumpBedHost.add(rib);
        }

        mountSurfaceDecal(`decal_bed_side_${tag}`, wall, decalSideBadgeMat, [0.72 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto'
        });
    }
    sideWallGeo.dispose();
    topRailGeo.dispose();
    ribGeo.dispose();

    const frontWall = markNamedPart(makeMesh('dump_bed_front_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.02 * S, L.bedH + 0.06 * S, L.bedWallT * 1.1, 0.028 * S, 2, 2.35)), matBed));
    frontWall.position.set(0, L.bedH * 0.5 + 0.11 * S, L.bedLen - L.bedWallT * 0.5);
    const cabGuard = makeMesh('dump_bed_cab_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.90, 0.085 * S, 0.34 * S, 0.026 * S, 2, 2.35)), matBody);
    cabGuard.position.set(0, L.bedH + 0.13 * S, L.bedLen + 0.10 * S);
    cabGuard.rotation.x = 0.10;
    dumpBedHost.add(frontWall, cabGuard);

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', dumpBedHost, [0, L.bedH + 0.02 * S, 0.045 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.72, 0, 0] });

    const tailgateH = L.bedH - 0.04 * S;
    const tailgateSlab = markNamedPart(makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.bedWallT * 2.15, tailgateH, 0.085 * S, 0.024 * S, 2, 2.35)), matBed));
    tailgateSlab.position.set(0, -tailgateH * 0.5, 0);
    tailgateHost.add(tailgateSlab);

    for (let i = 0; i < 2; i++) {
        const tgRib = makeMesh(`tailgate_rib_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.bedWallT * 2.5, 0.065 * S, 0.04 * S, 0.014 * S, 1, 2.3)), matBody);
        tgRib.position.set(0, -tailgateH * (0.28 + i * 0.44), -0.042 * S);
        tailgateHost.add(tgRib);
    }
    for (const sgn of [-1, 1]) {
        const tgHinge = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.11 * S, 0.02 * S, 1, 2.3), matChrome);
        tgHinge.position.set(sgn * (L.bedW * 0.5 - L.bedWallT * 1.1), 0, 0);
        tailgateHost.add(tgHinge);
    }
    mountSurfaceDecal('decal_tailgate_hazard', tailgateSlab, decalHazardMat, [L.bedW * 0.66, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.04 * S], conformToSurface: 'auto'
    });

    const blockA = makeMesh('toy_cargo_block_a', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.06 * S, 2, 2.25)), matCargoA);
    blockA.position.set(-0.34 * S, 0.29 * S, L.bedLen * 0.62);
    blockA.rotation.y = 0.22;
    const blockB = makeMesh('toy_cargo_block_b', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.42 * S, 0.055 * S, 2, 2.25)), matCargoB);
    blockB.position.set(0.32 * S, 0.27 * S, L.bedLen * 0.48);
    blockB.rotation.y = -0.31;
    const blockC = makeMesh('toy_cargo_block_c', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.38 * S, 0.05 * S, 2, 2.25)), matCargoC);
    blockC.position.set(-0.04 * S, 0.56 * S, L.bedLen * 0.56);
    blockC.rotation.y = 0.44;
    dumpBedHost.add(blockA, blockB, blockC);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `bed_piston_${tag}`,
            chassisPivot, [sgn * 0.34 * S, L.bedBaseY - 0.32 * S, L.bedPivotZ + L.bedLen * 0.38],
            dumpBedHost, [sgn * 0.34 * S, 0.04 * S, L.bedLen * 0.62],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.5 }
        );
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.045 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', dumpBedHost, [0, 0.12 * S, L.bedLen * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(dumpBedHost, { name: 'col_dump_bed', type: 'box', parentNode: dumpBedHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}