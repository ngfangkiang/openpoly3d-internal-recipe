// Asset: ore_harvester_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// 6x6 Heavy Ore Harvester Truck with openable cab doors, hydraulic tipping dump bed, glowing ore cargo, and front rotary harvester drum.

export const meta = {
    id: 'ore_harvester_truck',
    name: 'Ore Harvester Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tippable_ore_bed', 'rotary_ore_harvester'],
    sceneTags: ['vehicle', 'truck', 'mining', 'harvester', 'construction', 'heavy_machinery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quarry_amber', options: ['quarry_amber', 'titanium_ore', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.2, step: 0.2 },
        hasHarvesterDrum: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quarry Harvester', values: { colorway: 'quarry_amber', accentColor: '', chassisLength: 4.6, hasHarvesterDrum: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hauler', values: { colorway: 'titanium_ore', accentColor: '', chassisLength: 4.2, hasHarvesterDrum: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Rig Dumping', values: { colorway: 'quarry_amber', accentColor: '', chassisLength: 5.2, hasHarvesterDrum: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Cobalt', values: { colorway: 'deep_cobalt', accentColor: '#00E5FF', chassisLength: 4.8, hasHarvesterDrum: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dump Truck Unloading', values: { colorway: 'titanium_ore', accentColor: '#FF9E2C', chassisLength: 4.6, hasHarvesterDrum: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mobile_ore_crusher', 'quarry_conveyor_loader', 'mining_drill_crawler', 'heavy_fuel_tanker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quarry_amber', 'titanium_ore', 'deep_cobalt'], 'quarry_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.2, 4.6);
    const hasHarvesterDrum = options.hasHarvesterDrum !== undefined ? Boolean(options.hasHarvesterDrum) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasHarvesterDrum, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        quarry_amber: { body: '#E59B28', trim: '#2A2F38', steel: '#9AA6B4', brass: '#D4A24C', ore: '#00E5FF', light: '#FF9E2C', decalBg: '#1F242C' },
        titanium_ore: { body: '#C8CFD8', trim: '#2B303A', steel: '#8B96A4', brass: '#D4A24C', ore: '#FF9E2C', light: '#00E5FF', decalBg: '#232832' },
        deep_cobalt: { body: '#2E5C9A', trim: '#212630', steel: '#A6B4C2', brass: '#D4A24C', ore: '#00E5FF', light: '#00E5FF', decalBg: '#1A202A' }
    };
    const pal = PALETTES[colorway] || PALETTES.quarry_amber;
    const lightHex = resolveHex(accentColor, pal.light);
    const oreGlowHex = resolveHex(accentColor, pal.ore);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.18 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.24 * S,
        roofY: 2.02 * S,
        rWheel: 0.43 * S,
        tireW: 0.34 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        midAxleZ: -chassisLength * 0.11 * S,
        rearAxleZ: -chassisLength * 0.36 * S,
        trackHalfW: 0.96 * S,
        doorFrontZ: chassisLength * 0.34 * S,
        doorRearZ: chassisLength * 0.08 * S,
        doorBotY: 0.94 * S,
        cabFrontTopZ: chassisLength * 0.27 * S,
        cabRearBotZ: chassisLength * 0.02 * S,
        cabRearTopZ: chassisLength * 0.05 * S,
        bedFrontZ: -0.02 * S,
        bedRearZ: -chassisLength * 0.50 * S,
        bedHingeZ: -chassisLength * 0.42 * S,
        bedHingeY: 1.28 * S,
        bedW: 2.24 * S,
        bedH: 0.86 * S,
        rDrum: 0.30 * S,
        drumW: 1.92 * S
    });

    const smooth = roleProfile?.smoothness || 2.35;
    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.16,
        hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.28, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#636B76', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: '#D9483B', roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matDrumSteel = makeMat('mat_drum_steel', 'metal_hardware', {
        color: '#525A66', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matOreRock = makeMat('mat_ore_rock', 'stone_mineral', {
        color: '#4B5058', roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_truck_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOreGlow = makeMat('mat_ore_glow', 'emissive_core', {
        color: oreGlowHex, roughness: 0.16, metalness: 0.12,
        emissive: oreGlowHex, emissiveIntensity: nightMode ? 1.4 : 0.45,
        dayEmissive: oreGlowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: oreGlowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matSideLivery = makeCanvasDecal('mat_bed_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B830';
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h - 44);
            ctx.lineTo(x + stripeW, h - 44);
            ctx.lineTo(x + stripeW + 32, h);
            ctx.lineTo(x + 32, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2B830';
        ctx.fillRect(22, 22, 16, h - 88);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORE-07', 58, h * 0.36, w - 80);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('HEAVY HARVESTER DIVISION', 60, h * 0.66, w - 84);
    }, { width: 512, height: 224, roughness: 0.44, metalness: 0.08, transparent: true });

    const matRoofBadge = makeCanvasDecal('mat_cab_roof_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2B830';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#20252E';
        ctx.fillRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H-07', w * 0.5, h * 0.52, w - 70);
    }, { width: 256, height: 160, roughness: 0.42, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quarry_amber;
        const lx = rHex(applied.accentColor, p.light);
        const ox = rHex(applied.accentColor, p.ore);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_steel) matByName.mat_truck_steel.color.set(p.steel);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.steel);
        if (matByName.mat_truck_light) {
            matByName.mat_truck_light.color.set(lx);
            setDayEmissive(matByName.mat_truck_light, lx, 0.35);
            setNightEmissive(matByName.mat_truck_light, lx, 1.55);
        }
        if (matByName.mat_ore_glow) {
            matByName.mat_ore_glow.color.set(ox);
            setDayEmissive(matByName.mat_ore_glow, ox, 0.45);
            setNightEmissive(matByName.mat_ore_glow, ox, 1.4);
        }
    });

    // 1. Single-root chassis hierarchy
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S, trunkSlopeDrop: 0.02 * S, hoodLength: 0.48 * S, trunkLength: 0.20 * S,
        bevel: 0.032 * S, cornerRadius: 0.08 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Heavy front bumper, skid plate, grille, and tow shackles
    const frontZ = L.length * 0.5;
    const rearZ = -L.length * 0.5;
    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.24 * S, 0.28 * S, 0.028 * S, 2, smooth)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, frontZ + 0.04 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.68, 0.08 * S, 0.36 * S, 0.016 * S, 2, smooth)), matSteel);
    skidPlate.position.set(0, L.groundClearance - 0.01 * S, frontZ - 0.04 * S);
    skidPlate.rotation.x = 0.28;
    const grille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.62, 0.38 * S, 0.10 * S, 0.036 * S, 0.055 * S, 0.012 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.48 * S, frontZ - 0.006 * S);
    chassisPivot.add(frontBumper, skidPlate, grille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.52, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.5), matSteel);
        slat.position.set(0, L.groundClearance + (0.36 + i * 0.075) * S, frontZ + 0.018 * S);
        chassisPivot.add(slat);
    }

    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.22 * S, 0.024 * S, 2, smooth)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, rearZ - 0.02 * S);
    chassisPivot.add(rearBumper);

    // Headlights, taillights & tow hooks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.17 * S, 0.09 * S, 0.026 * S, 0.042 * S, 0.010 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.50 * S, frontZ - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.030 * S, 0.010 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.50 * S, frontZ + 0.022 * S);
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.12 * S, 0.016 * S, 2, 2.4), matBrass);
        shackle.position.set(sgn * 0.56 * S, L.groundClearance + 0.10 * S, frontZ + 0.18 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.16 * S, rearZ - 0.10 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.16 * S, rearZ - 0.128 * S);

        // Boarding step box between front and mid axle
        const stepZ = (L.frontAxleZ + L.midAxleZ) * 0.5 + 0.18 * S;
        const stepBox = makeMesh(`side_step_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.58 * S, 0.02 * S, 2, smooth)), matTrim);
        stepBox.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.12 * S, stepZ);
        chassisPivot.add(hlBezel, hlLens, shackle, tlBezel, tlLens, stepBox);
    }

    // Asymmetric hero mechanical packs: right-side diesel tank (-X) + left-side exhaust stack & air filter (+X)
    const tankGeo = makeLatheProfile([
        [0, -0.34 * S], [0.16 * S, -0.34 * S], [0.18 * S, -0.28 * S],
        [0.18 * S, 0.28 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('side_fuel_tank_r', tankGeo, matSteel);
    fuelTank.position.set(-(L.width * 0.5 + 0.06 * S), L.groundClearance + 0.38 * S, (L.frontAxleZ + L.midAxleZ) * 0.5 - 0.04 * S);
    chassisPivot.add(fuelTank);
    tankGeo.dispose();

    const hydroBox = makeMesh('hydraulic_reservoir_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.44 * S, 0.026 * S, 2, smooth)), matBrass);
    hydroBox.position.set(L.width * 0.5 + 0.04 * S, L.groundClearance + 0.40 * S, (L.frontAxleZ + L.midAxleZ) * 0.5 - 0.08 * S);
    chassisPivot.add(hydroBox);

    const stackGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 1.05 * S], [0.082 * S, 1.12 * S], [0.056 * S, 1.24 * S], [0, 1.24 * S]
    ], 12);
    const exhaustStack = makeMesh('vertical_exhaust_stack_l', stackGeo, matChrome);
    exhaustStack.position.set(L.width * 0.46, L.beltlineY - 0.10 * S, L.cabRearBotZ - 0.04 * S);
    const heatShield = makeMesh('exhaust_heat_shield_l', makeRoundedBox(0.18 * S, 0.74 * S, 0.18 * S, 0.024 * S, 2, 2.4), matTrim);
    heatShield.position.set(L.width * 0.46, L.beltlineY + 0.36 * S, L.cabRearBotZ - 0.04 * S);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    // 2. Armored cab greenhouse, openable doors, mirrors & LHD interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        roofThick: 0.10 * S, pillarRadius: 0.048 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance + 0.24 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S, hudColor: lightHex
    }, { trim: matTrim });

    // Cab roof visor, beacon lightbar, asymmetric comms mast & roof unit badge
    const roofVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.07 * S, 0.24 * S, 0.016 * S, 2, smooth)), matTrim);
    roofVisor.position.set(0, L.roofY + 0.01 * S, L.cabFrontTopZ + 0.08 * S);
    roofVisor.rotation.x = 0.16;
    const beaconBase = makeMesh('roof_beacon_bar', makeRoundedBox(1.16 * S, 0.07 * S, 0.18 * S, 0.018 * S, 2, 2.4), matTrim);
    beaconBase.position.set(0, L.roofY + 0.075 * S, L.cabFrontTopZ - 0.12 * S);
    const beaconL = makeMesh('roof_beacon_l', makeRoundedBox(0.24 * S, 0.10 * S, 0.14 * S, 0.022 * S, 2, 2.4), matLight, false);
    beaconL.position.set(0.42 * S, L.roofY + 0.14 * S, L.cabFrontTopZ - 0.12 * S);
    const beaconR = makeMesh('roof_beacon_r', makeRoundedBox(0.24 * S, 0.10 * S, 0.14 * S, 0.022 * S, 2, 2.4), matLight, false);
    beaconR.position.set(-0.42 * S, L.roofY + 0.14 * S, L.cabFrontTopZ - 0.12 * S);
    const commsBase = makeMesh('roof_comms_base_r', makeRoundedBox(0.12 * S, 0.08 * S, 0.12 * S, 0.018 * S, 2, 2.4), matSteel);
    commsBase.position.set(-0.62 * S, L.roofY + 0.06 * S, L.cabRearTopZ + 0.08 * S);
    makeStrutBetween('roof_comms_whip_r', [-0.62 * S, L.roofY + 0.08 * S, L.cabRearTopZ + 0.08 * S], [-0.68 * S, L.roofY + 0.68 * S, L.cabRearTopZ - 0.04 * S], [0.014 * S, 0.006 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(roofVisor, beaconBase, beaconL, beaconR, commsBase);

    mountSurfaceDecal('cab_roof_badge_decal', gh.roofMesh, matRoofBadge, [0.56 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.16 * S], parent: chassisPivot
    });

    // 3. Articulated rear ore dump bed + glowing ore cargo + dual hydraulic lift pistons
    const dumpBedPivot = markNamedPart(mountPivotAtLocal('dump_bed_pivot', chassisPivot, [0, L.bedHingeY, L.bedHingeZ], {
        role: 'dump_bed', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }
    }));
    const bedTipRad = openAmount * 0.56;
    const dumpBedHost = makeOffsetGroup(dumpBedPivot, 'dump_bed_offset', { rot: [-bedTipRad, 0, 0] });

    const bedLen = L.bedFrontZ - L.bedRearZ;
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5 - L.bedHingeZ;
    const bedFrontLocalZ = L.bedFrontZ - L.bedHingeZ;
    const bedRearLocalZ = L.bedRearZ - L.bedHingeZ;
    const wallThick = 0.11 * S;

    const bedFloor = makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.14 * S, bedLen, 0.024 * S, 2, smooth)), matTrim);
    bedFloor.position.set(0, 0.08 * S, bedCenterZ);
    const bedFrontWall = makeMesh('dump_bed_front_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, wallThick, 0.024 * S, 2, smooth)), matBody);
    bedFrontWall.position.set(0, 0.14 * S + L.bedH * 0.5, bedFrontLocalZ - wallThick * 0.5);
    const cabCanopyGuard = makeMesh('dump_bed_cab_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.09 * S, 0.62 * S, 0.02 * S, 2, smooth)), matBody);
    cabCanopyGuard.position.set(0, 0.14 * S + L.bedH + 0.04 * S, bedFrontLocalZ + 0.24 * S);
    cabCanopyGuard.rotation.x = -0.10;
    const bedTailgate = makeMesh('dump_bed_tailgate', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - wallThick * 2.1, L.bedH * 0.68, wallThick * 0.9, 0.02 * S, 2, smooth)), matSteel);
    bedTailgate.position.set(0, 0.14 * S + L.bedH * 0.34, bedRearLocalZ + wallThick * 0.55);
    dumpBedHost.add(bedFloor, bedFrontWall, cabCanopyGuard, bedTailgate);

    const sideWallMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`dump_bed_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick, L.bedH, bedLen, 0.024 * S, 2, smooth)), matBody);
        sideWall.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.5), 0.14 * S + L.bedH * 0.5, bedCenterZ);
        dumpBedHost.add(sideWall);
        sideWallMeshes[tag] = sideWall;

        const railTop = makeMesh(`dump_bed_rail_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, bedLen + 0.04 * S, 0.018 * S, 2, 2.5), matTrim);
        railTop.position.set(sgn * (L.bedW * 0.5 - wallThick * 0.42), 0.14 * S + L.bedH + 0.02 * S, bedCenterZ);
        dumpBedHost.add(railTop);

        for (let r = 0; r < 4; r++) {
            const ribZ = bedRearLocalZ + (0.14 + r * 0.24) * bedLen;
            const rib = makeMesh(`dump_bed_rib_${tag}_${r}`, makeRoundedBox(0.06 * S, L.bedH * 0.88, 0.09 * S, 0.012 * S, 1, 2.4), matSteel);
            rib.position.set(sgn * (L.bedW * 0.5 + 0.015 * S), 0.14 * S + L.bedH * 0.48, ribZ);
            dumpBedHost.add(rib);
        }
    }

    mountSurfaceDecal('bed_livery_l', sideWallMeshes.l, matSideLivery, [bedLen * 0.72, L.bedH * 0.68], {
        face: '+x', surfaceOffset: 0.006 * S, parent: dumpBedHost
    });
    mountSurfaceDecal('bed_livery_r', sideWallMeshes.r, matSideLivery, [bedLen * 0.72, L.bedH * 0.68], {
        face: '-x', surfaceOffset: 0.006 * S, parent: dumpBedHost
    });

    // Sculpted crushed-ore bed mound + faceted ore boulders + glowing crystal veins
    const moundGeo = makeFaceted(makeSmoothBlob(0.55 * S, {
        wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.8,
        scaleX: (L.bedW * 0.42) / (0.55 * S), scaleY: 0.62, scaleZ: (bedLen * 0.44) / (0.55 * S), seed: 19
    }));
    const oreMound = makeMesh('ore_cargo_mound', moundGeo, matOreRock);
    oreMound.position.set(0, 0.36 * S, bedCenterZ + 0.02 * S);
    dumpBedHost.add(oreMound);

    const rockOffsets = [
        [-0.44, 0.66, 0.36, 0.24], [0.42, 0.68, 0.26, 0.26], [0.02, 0.76, 0.04, 0.30],
        [-0.36, 0.62, -0.34, 0.23], [0.38, 0.64, -0.42, 0.22], [-0.06, 0.66, 0.56, 0.22], [0.10, 0.58, -0.62, 0.20]
    ];
    for (let i = 0; i < rockOffsets.length; i++) {
        const [ox, oy, oz, r] = rockOffsets[i];
        const bGeo = makeFaceted(makeSmoothBlob(r * S, { wSeg: 7, hSeg: 5, amp: 0.22, freq: 3.1, seed: 31 + i * 7 }));
        const boulder = makeMesh(`ore_boulder_${i}`, bGeo, matOreRock);
        boulder.position.set(ox * S, oy * S, bedCenterZ + oz * S);
        boulder.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
        dumpBedHost.add(boulder);
    }

    const crystalOffsets = [
        [0.14, 0.84, 0.12, 0.11, 0.24], [-0.26, 0.78, -0.14, 0.09, 0.20],
        [0.32, 0.76, -0.28, 0.08, 0.18], [-0.12, 0.78, 0.42, 0.09, 0.19]
    ];
    for (let i = 0; i < crystalOffsets.length; i++) {
        const [cx, cy, cz, cr, ch] = crystalOffsets[i];
        const cGeo = makeFaceted(makeLatheProfile([
            [0, 0], [cr * S, 0.04 * S], [cr * 0.82 * S, ch * 0.72 * S], [0, ch * S]
        ], 6));
        const crystal = makeMesh(`ore_crystal_${i}`, cGeo, matOreGlow, false);
        crystal.position.set(cx * S, cy * S, bedCenterZ + cz * S);
        crystal.rotation.set((rand() - 0.5) * 0.45, rand() * 3.14, (rand() - 0.5) * 0.45);
        dumpBedHost.add(crystal);
    }

    // Dual telescoping hydraulic lift rams bridging chassisPivot -> dumpBedHost
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `bed_lift_piston_${tag}`,
            chassisPivot, [sgn * 0.46 * S, L.groundClearance + 0.32 * S, L.bedFrontZ - 0.26 * S],
            dumpBedHost, [sgn * 0.46 * S, 0.06 * S, bedFrontLocalZ - 0.36 * S],
            [0.055 * S, 0.034 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.5 }
        );
    }

    // 4. Front Articulated Rotary Ore Harvester Drum (structure knob)
    let harvesterArmPivot = null;
    let harvesterArmHost = null;
    if (hasHarvesterDrum) {
        harvesterArmPivot = markNamedPart(mountPivotAtLocal('harvester_arm_pivot', chassisPivot, [0, L.groundClearance + 0.34 * S, frontZ - 0.02 * S], {
            role: 'harvester_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 22] }
        }));
        harvesterArmHost = makeOffsetGroup(harvesterArmPivot, 'harvester_arm_offset', { rot: [-openAmount * 0.30, 0, 0] });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mountLug = makeMesh(`harvester_lug_${tag}`, makeRoundedBox(0.14 * S, 0.26 * S, 0.24 * S, 0.02 * S, 2, 2.4), matSteel);
            mountLug.position.set(sgn * (L.drumW * 0.5 + 0.08 * S), L.groundClearance + 0.34 * S, frontZ - 0.02 * S);
            chassisPivot.add(mountLug);

            const armBeam = makeMesh(`harvester_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.18 * S, 0.86 * S, 0.022 * S, 2, smooth)), matBody);
            armBeam.position.set(sgn * (L.drumW * 0.5 + 0.08 * S), -0.02 * S, 0.38 * S);
            const drivePod = makeMesh(`harvester_drive_pod_${tag}`, makeRoundedBox(0.18 * S, 0.30 * S, 0.30 * S, 0.028 * S, 2, 2.4), matTrim);
            drivePod.position.set(sgn * (L.drumW * 0.5 + 0.08 * S), -0.06 * S, 0.78 * S);
            harvesterArmHost.add(armBeam, drivePod);

            buildTelescopingPiston(
                `harvester_piston_${tag}`,
                chassisPivot, [sgn * 0.72 * S, L.groundClearance + 0.64 * S, frontZ - 0.04 * S],
                harvesterArmHost, [sgn * 0.72 * S, 0.08 * S, 0.46 * S],
                [0.042 * S, 0.026 * S],
                { cylinder: matTrim, rod: matChrome },
                { maxStrokeRatio: 2.2 }
            );
        }

        const crossBeam = makeMesh('harvester_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.drumW + 0.22 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, smooth)), matTrim);
        crossBeam.position.set(0, 0.14 * S, 0.44 * S);
        const deflectorHood = makeMesh('harvester_deflector_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.drumW + 0.06 * S, 0.08 * S, 0.54 * S, 0.018 * S, 2, smooth)), matBody);
        deflectorHood.position.set(0, 0.26 * S, 0.66 * S);
        deflectorHood.rotation.x = 0.22;
        harvesterArmHost.add(crossBeam, deflectorHood);

        const drumPivot = markNamedPart(mountPivotAtLocal('harvester_drum_pivot', harvesterArmHost, [0, -0.06 * S, 0.78 * S], {
            role: 'rotary_harvester', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 36, spinAxis: 'x' }
        }));

        const drumHalfW = L.drumW * 0.5;
        const drumGeo = makeLatheProfile([
            [0, -drumHalfW], [L.rDrum * 0.88, -drumHalfW], [L.rDrum, -drumHalfW + 0.06 * S],
            [L.rDrum, drumHalfW - 0.06 * S], [L.rDrum * 0.88, drumHalfW], [0, drumHalfW]
        ], 16);
        drumGeo.rotateZ(-Math.PI * 0.5);
        drumPivot.add(markNamedPart(makeMesh('harvester_drum_core', drumGeo, matDrumSteel)));
        drumGeo.dispose();

        const pickGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.052 * S, 0.01 * S], [0.036 * S, 0.09 * S], [0, 0.14 * S]
        ], 6));
        const rings = 5;
        const picksPerRing = 6;
        for (let rIdx = 0; rIdx < rings; rIdx++) {
            const xPos = (-0.76 + (rIdx / (rings - 1)) * 1.52) * drumHalfW;
            const phase = rIdx * 0.52;
            for (let pIdx = 0; pIdx < picksPerRing; pIdx++) {
                const ang = phase + (pIdx / picksPerRing) * Math.PI * 2;
                const pickMesh = makeMesh(`drum_pick_${rIdx}_${pIdx}`, pickGeo, matBrass);
                const rBase = L.rDrum - 0.018 * S;
                pickMesh.position.set(xPos, Math.sin(ang) * rBase, Math.cos(ang) * rBase);
                pickMesh.rotation.x = Math.PI * 0.5 - ang;
                drumPivot.add(pickMesh);
            }
        }
        pickGeo.dispose();
    }

    // 5. 6x6 Heavy Mining Wheels, Axles & Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axles = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axles) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matTrim, { parent: chassisPivot });
        const diffPod = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.4), matTrim);
        diffPod.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffPod);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 6. Strongly-Bound Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.44 * S, L.groundClearance + 0.56 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], {
        accepts: ['character_driver']
    });
    if (harvesterArmHost) {
        addSocket('claw_tip', harvesterArmHost, [0, -0.06 * S, 1.08 * S], [0, 0, 0], {
            accepts: ['vfx_impact']
        });
    } else {
        addSocket('claw_tip', chassisPivot, [0, L.groundClearance + 0.16 * S, frontZ + 0.22 * S], [0, 0, 0], {
            accepts: ['vfx_impact']
        });
    }
    addSocket('cargo_slot_1', dumpBedHost, [0, 0.92 * S, bedCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_harvester_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(dumpBedHost, { name: 'col_harvester_bed', type: 'box', parentNode: dumpBedHost, layer: 'vehicle' });
    if (harvesterArmHost) {
        addAutoCollider(harvesterArmHost, { name: 'col_harvester_drum', type: 'box', parentNode: harvesterArmHost, layer: 'vehicle' });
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
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}