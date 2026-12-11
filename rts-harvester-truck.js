// Asset: rts_harvester_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (6x6 Heavy RTS Ore Harvester)
// Articulated cab doors, dumping ore hopper, rotary intake scoop, dual hydraulic piston pairs.

export const meta = {
    id: 'rts_harvester_truck',
    name: 'RTS Ore Harvester Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'resource_harvester', 'dump_hopper'],
    sceneTags: ['vehicle', 'truck', 'harvester', 'rts', 'industrial', 'mining', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'faction_cobalt', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.2, step: 0.2 },
        hasOreLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Harvester', values: { colorway: 'industrial_amber', accentColor: '', chassisLength: 4.6, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Rig', values: { colorway: 'faction_cobalt', accentColor: '', chassisLength: 4.2, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Dump Cycle', values: { colorway: 'industrial_amber', accentColor: '', chassisLength: 5.2, hasOreLoad: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Syndicate', values: { colorway: 'crimson_syndicate', accentColor: '#00E5FF', chassisLength: 4.6, hasOreLoad: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cobalt Unloading', values: { colorway: 'faction_cobalt', accentColor: '#FF9E2C', chassisLength: 4.8, hasOreLoad: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_ore_refinery', 'rts_crystal_deposit', 'rts_assault_tank', 'rts_command_center'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'faction_cobalt', 'crimson_syndicate'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.2, 4.6);
    const hasOreLoad = options.hasOreLoad !== undefined ? Boolean(options.hasOreLoad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasOreLoad, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_amber: { body: '#D99B26', armor: '#343A44', rim: '#B4BFC9', caliper: '#E63946', ore: '#00E5FF', light: '#FFF0C2' },
        faction_cobalt: { body: '#2F6FD6', armor: '#2A313D', rim: '#C2CDD8', caliper: '#FF9E2C', ore: '#3BFF9C', light: '#D6F5FF' },
        crimson_syndicate: { body: '#B8323F', armor: '#252930', rim: '#9BA5B2', caliper: '#FFBE0B', ore: '#00E5FF', light: '#FFE4B5' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const oreHex = resolveHex(accentColor, pal.ore);
    const headLightHex = resolveHex(accentColor, pal.light);

    const rWheel = 0.42 * S;
    const frontAxleZ = chassisLength * 0.34 * S;
    const midAxleZ = -chassisLength * 0.11 * S;
    const rearAxleZ = -chassisLength * 0.36 * S;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.86 * S;
    const cabRearBotZ = doorRearZ - 0.08 * S;
    const hopperFrontZ = cabRearBotZ - 0.12 * S;
    const hopperRearZ = -chassisLength * 0.49 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.18 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.06 * S,
        roofY: 1.92 * S,
        rWheel,
        tireW: 0.34 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        trackHalfW: 0.96 * S,
        doorFrontZ,
        doorRearZ,
        cabFrontTopZ: doorFrontZ - 0.28 * S,
        cabRearBotZ,
        cabRearTopZ: doorRearZ - 0.02 * S,
        doorBotY: 0.46 * S,
        hopperFrontZ,
        hopperRearZ,
        hopperLen: hopperFrontZ - hopperRearZ,
        hopperW: 2.12 * S,
        hopperH: 0.94 * S,
        hopperHingeY: 0.94 * S,
        hopperHingeZ: hopperRearZ + 0.18 * S,
        scoopPivotY: 0.56 * S,
        scoopPivotZ: chassisLength * 0.46 * S,
        scoopW: 2.04 * S,
        rDrum: 0.21 * S,
        rStack: 0.068 * S,
        rTank: 0.13 * S,
        hasOreLoad
    });

    const roughPaint = roleProfile?.roughnessLadder?.armorOrPaint ?? 0.34;
    const roughFrame = roleProfile?.roughnessLadder?.innerFrame ?? 0.68;
    const roughRubber = roleProfile?.roughnessLadder?.rubberTire ?? 0.88;
    const roughGlass = roleProfile?.roughnessLadder?.glassCanopy ?? 0.10;

    const matBody = makeMat('mat_harv_body', 'primary_surface', {
        color: pal.body, roughness: roughPaint, metalness: 0.16,
        hdrClearcoat: 0.42, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_harv_armor', 'secondary_trim', {
        color: pal.armor, roughness: roughFrame, metalness: 0.24,
        hdrMetalness: 0.56, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_harv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: roughRubber, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_harv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54,
        hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_harv_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.36, metalness: 0.52,
        hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_harv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_harv_steel', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteelRadial = makeMat('mat_harv_steel_radial', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.55,
        hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_harv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: roughGlass, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_harv_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.04,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_harv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_harv_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matOre = makeMat('mat_harv_ore', 'emissive_core', {
        color: oreHex, roughness: 0.18, metalness: 0.16,
        emissive: oreHex, emissiveIntensity: nightMode ? 1.35 : 0.36,
        dayEmissive: oreHex, dayEmissiveIntensity: 0.36,
        nightEmissive: oreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalHazardMat = makeCanvasDecal('decal_harv_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        const stripeW = 34;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.55, 0);
            ctx.lineTo(x + h * 0.55, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(26, 30, 38, 0.92)';
        ctx.fillRect(w * 0.14, h * 0.20, w * 0.72, h * 0.60);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.14, h * 0.20, w * 0.72, h * 0.60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARVESTER-07', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.08 });

    const decalRoofMat = makeCanvasDecal('decal_harv_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-07', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const ox = rHex(applied.accentColor, p.ore);
        const hx = rHex(applied.accentColor, p.light);
        if (matByName.mat_harv_body) matByName.mat_harv_body.color.set(p.body);
        if (matByName.mat_harv_armor) matByName.mat_harv_armor.color.set(p.armor);
        if (matByName.mat_harv_rim) matByName.mat_harv_rim.color.set(p.rim);
        if (matByName.mat_harv_caliper) matByName.mat_harv_caliper.color.set(p.caliper);
        if (matByName.mat_harv_ore) {
            matByName.mat_harv_ore.color.set(ox);
            setDayEmissive(matByName.mat_harv_ore, ox, 0.36);
            setNightEmissive(matByName.mat_harv_ore, ox, 1.35);
        }
        if (matByName.mat_harv_headlight) {
            matByName.mat_harv_headlight.color.set(hx);
            setDayEmissive(matByName.mat_harv_headlight, hx, 0.32);
            setNightEmissive(matByName.mat_harv_headlight, hx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('harvester_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.26 * S, 0.024 * S, 2, 2.4)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 - 0.02 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.58, 0.36 * S, 0.09 * S, 0.032 * S, 0.052 * S, 0.010 * S), matArmor);
    frontGrille.position.set(0, L.groundClearance + 0.48 * S, L.length * 0.5 - 0.015 * S);
    const hoodBulge = makeMesh('hood_engine_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.54, 0.12 * S, (L.length * 0.46 - L.doorFrontZ) * 0.78, 0.022 * S, 2, 2.4)), matArmor);
    hoodBulge.position.set(0, L.beltlineY + 0.02 * S, (L.doorFrontZ + L.length * 0.46) * 0.5);
    const rearBumper = makeMesh('rear_bumper_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.20 * S, 0.020 * S, 2, 2.4)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(frontBumper, frontGrille, hoodBulge, rearBumper);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.46, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.5), matSteel);
        slat.position.set(0, L.groundClearance + (0.38 + i * 0.10) * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    const gh = buildVehicleGreenhouse('harvester_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        roofThick: 0.085 * S,
        pillarRadius: 0.048 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matArmor, glass: matGlass });

    mountSurfaceDecal('decal_roof_unit', gh.roofMesh, decalRoofMat, [0.78 * S, 0.39 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.06 * S], conformToSurface: 'auto'
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matArmor, interior: matArmor, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matArmor, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.92, groundClearance: L.groundClearance + 0.08 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: oreHex
    }, { trim: matArmor });

    const roofVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.065 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matArmor);
    roofVisor.position.set(0, L.roofY - 0.01 * S, L.cabFrontTopZ + 0.08 * S);
    roofVisor.rotation.x = 0.22;
    chassisPivot.add(roofVisor);

    const roofRack = makeMesh('cab_roof_rack', makeRecessedPanel(L.width * 0.68, 0.075 * S, 0.44 * S, 0.038 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }), matArmor);
    roofRack.position.set(0, L.roofY + 0.045 * S, (L.cabFrontTopZ + L.cabRearTopZ) * 0.5);
    chassisPivot.add(roofRack);

    const beaconBase = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, 0.04 * S], [0, 0.04 * S]], 12), matArmor);
    beaconBase.position.set(-0.42 * S, L.roofY + 0.075 * S, L.cabFrontTopZ - 0.14 * S);
    const beaconDome = makeMesh('roof_beacon_dome', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.09 * S], [0.045 * S, 0.13 * S], [0, 0.14 * S]], 12), matBeacon, false);
    beaconDome.position.set(-0.42 * S, L.roofY + 0.11 * S, L.cabFrontTopZ - 0.14 * S);
    chassisPivot.add(beaconBase, beaconDome);

    const radarMastBase = makeMesh('roof_scanner_base', makeRoundedBox(0.16 * S, 0.12 * S, 0.16 * S, 0.018 * S, 2, 2.4), matArmor);
    radarMastBase.position.set(0.46 * S, L.roofY + 0.09 * S, L.cabRearTopZ + 0.08 * S);
    const radarMastRod = makeStrutBetween('roof_comms_antenna', [0.46 * S, L.roofY + 0.12 * S, L.cabRearTopZ + 0.08 * S], [0.46 * S, L.roofY + 0.72 * S, L.cabRearTopZ + 0.04 * S], [0.018 * S, 0.008 * S], matSteel, { parent: chassisPivot });
    const radarDish = makeMesh('roof_scanner_dish', makeLatheProfile([[0, 0], [0.16 * S, 0.04 * S], [0.15 * S, 0.065 * S], [0, 0.025 * S]], 12), matBody);
    radarDish.position.set(0.46 * S, L.roofY + 0.34 * S, L.cabRearTopZ + 0.10 * S);
    radarDish.rotation.x = Math.PI * 0.42;
    chassisPivot.add(radarMastBase, radarMastRod, radarDish);

    const stackGeo = makeLatheProfile([[0, 0], [L.rStack, 0], [L.rStack, 1.06 * S], [L.rStack * 0.84, 1.18 * S], [0, 1.18 * S]], 10);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_l', stackGeo, matSteel));
    exhaustStack.position.set(L.width * 0.48, L.beltlineY - 0.08 * S, L.cabRearBotZ - 0.02 * S);
    stackGeo.dispose();
    const stackGuard = makeMesh('exhaust_heat_shield', makeRoundedBox(0.18 * S, 0.64 * S, 0.18 * S, 0.03 * S, 2, 2.4), matArmor);
    stackGuard.position.set(L.width * 0.48, L.beltlineY + 0.34 * S, L.cabRearBotZ - 0.02 * S);
    chassisPivot.add(exhaustStack, stackGuard);

    const tankGeo = makeLatheProfile([[0, 0], [L.rTank, 0.04 * S], [L.rTank, 0.62 * S], [0, 0.66 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const hydroTank = makeMesh('hydraulic_tank_r', tankGeo, matArmor);
    hydroTank.position.set(-L.width * 0.47, L.groundClearance + 0.36 * S, (L.doorRearZ + L.midAxleZ) * 0.5);
    tankGeo.dispose();
    chassisPivot.add(hydroTank);

    const stepRailL = makeMesh('cab_step_rail_l', makeRoundedBox(0.12 * S, 0.055 * S, 0.72 * S, 0.012 * S, 2, 2.5), matSteel);
    stepRailL.position.set(L.width * 0.51, L.groundClearance + 0.16 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    chassisPivot.add(stepRailL);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.038 * S, 0.008 * S), matArmor);
        hlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.028 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, L.length * 0.5 + 0.016 * S);

        const roofPod = makeMesh(`roof_worklight_${tag}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.12 * S, 0.014 * S, 2, 2.5), matArmor);
        roofPod.position.set(sgn * 0.48 * S, L.roofY + 0.075 * S, L.cabFrontTopZ + 0.02 * S);
        const roofLens = makeMesh(`roof_worklight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.8), matHeadlight, false);
        roofLens.position.set(sgn * 0.48 * S, L.roofY + 0.075 * S, L.cabFrontTopZ + 0.075 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matArmor);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 - 0.014 * S);

        chassisPivot.add(hlBezel, hlLens, roofPod, roofLens, tlBezel, tlLens);
    }

    const hopperPivot = markNamedPart(mountPivotAtLocal('hopper_pivot', chassisPivot, [0, L.hopperHingeY, L.hopperHingeZ], {
        role: 'dump_hopper_tilt', axes: ['x'], limitsDeg: { x: [-42, 0] }, defaultOpenRatio: openAmount
    }));
    const hopperOffset = makeOffsetGroup(hopperPivot, 'hopper_offset', { rot: [-openAmount * 0.36, 0, 0] });

    const hopperCenterZ = ((L.hopperFrontZ + L.hopperRearZ) * 0.5) - L.hopperHingeZ;
    const hopperBaseY = (L.beltlineY - L.hopperHingeY) + 0.08 * S;
    const hopperFloor = makeMesh('hopper_floor_bed', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.94, 0.14 * S, L.hopperLen * 0.96, 0.020 * S, 2, 2.4)), matArmor);
    hopperFloor.position.set(0, hopperBaseY, hopperCenterZ);
    hopperOffset.add(hopperFloor);

    const wallThick = 0.12 * S;
    const wallY = hopperBaseY + L.hopperH * 0.5;
    let hopperWallL = null;
    let hopperWallR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`hopper_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(wallThick, L.hopperH, L.hopperLen, 0.022 * S, 2, 2.4)), matBody);
        sideWall.position.set(sgn * (L.hopperW * 0.5 - wallThick * 0.5), wallY, hopperCenterZ);
        hopperOffset.add(sideWall);
        if (sgn > 0) hopperWallL = sideWall;
        else hopperWallR = sideWall;

        const topRail = makeMesh(`hopper_top_rail_${tag}`, makeRoundedBox(wallThick * 1.24, 0.09 * S, L.hopperLen * 1.02, 0.016 * S, 2, 2.5), matArmor);
        topRail.position.set(sgn * (L.hopperW * 0.5 - wallThick * 0.46), hopperBaseY + L.hopperH + 0.02 * S, hopperCenterZ);
        hopperOffset.add(topRail);

        for (let r = 0; r < 3; r++) {
            const zFrac = -0.34 + r * 0.34;
            const rib = makeMesh(`hopper_rib_${tag}_${r}`, makeRoundedBox(0.065 * S, L.hopperH * 0.88, 0.10 * S, 0.012 * S, 2, 2.5), matArmor);
            rib.position.set(sgn * (L.hopperW * 0.5 + 0.02 * S), wallY, hopperCenterZ + zFrac * L.hopperLen);
            hopperOffset.add(rib);
        }
    }

    if (hopperWallL) {
        mountSurfaceDecal('decal_hopper_hazard_l', hopperWallL, decalHazardMat, [L.hopperLen * 0.62, 0.24 * S], {
            face: '+x', surfaceOffset: 0.005, offsetUV: [0, -0.06 * S], conformToSurface: 'auto'
        });
    }
    if (hopperWallR) {
        mountSurfaceDecal('decal_hopper_hazard_r', hopperWallR, decalHazardMat, [L.hopperLen * 0.62, 0.24 * S], {
            face: '-x', surfaceOffset: 0.005, offsetUV: [0, -0.06 * S], conformToSurface: 'auto'
        });
    }

    const hopperFrontWall = makeMesh('hopper_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW, L.hopperH * 1.06, wallThick, 0.022 * S, 2, 2.4)), matBody);
    hopperFrontWall.position.set(0, wallY + 0.03 * S, L.hopperFrontZ - L.hopperHingeZ - wallThick * 0.5);
    const hopperTailgate = makeMesh('hopper_tailgate', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.92, L.hopperH * 0.84, wallThick, 0.020 * S, 2, 2.4)), matArmor);
    hopperTailgate.position.set(0, wallY - 0.04 * S, L.hopperRearZ - L.hopperHingeZ + wallThick * 0.5);
    hopperOffset.add(hopperFrontWall, hopperTailgate);

    if (L.hasOreLoad) {
        const oreMound = makeMesh('hopper_ore_bed', bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.76 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: 1.05, scaleY: 0.42, scaleZ: (L.hopperLen * 0.44) / (0.76 * S), seed: 19
        }))), matArmor);
        oreMound.position.set(0, hopperBaseY + L.hopperH * 0.58, hopperCenterZ);
        hopperOffset.add(oreMound);

        const crystalOffsets = [
            [0.0, 0.18, 0.12, 0.34, 0.56, 0.12, -0.14],
            [-0.44, 0.10, -0.26, 0.28, 0.44, -0.22, 0.18],
            [0.46, 0.12, -0.18, 0.26, 0.46, 0.25, 0.16],
            [-0.28, 0.12, 0.42, 0.24, 0.40, -0.18, -0.22],
            [0.32, 0.10, 0.36, 0.22, 0.38, 0.20, -0.18],
            [0.04, 0.08, -0.52, 0.26, 0.42, -0.10, 0.24]
        ];
        for (const [idx, [ox, oy, oz, cr, ch, rx, rz]] of crystalOffsets.entries()) {
            const cGeo = makeLatheProfile([[0, 0], [cr * S, 0.08 * ch * S], [cr * 0.82 * S, 0.68 * ch * S], [0, ch * S]], 6);
            const shard = makeMesh(`ore_crystal_${idx}`, bakeConvexEdgeHighlight(makeFaceted(cGeo)), matOre);
            shard.position.set(ox * S, hopperBaseY + L.hopperH * 0.64 + oy * S, hopperCenterZ + oz * S);
            shard.rotation.set(rx + (rand() - 0.5) * 0.12, rand() * Math.PI, rz + (rand() - 0.5) * 0.12);
            hopperOffset.add(shard);
            cGeo.dispose();
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `hopper_piston_${tag}`,
            chassisPivot, [sgn * 0.54 * S, L.groundClearance + 0.34 * S, L.hopperFrontZ - 0.58 * S],
            hopperOffset, [sgn * 0.54 * S, (L.beltlineY + 0.04 * S) - L.hopperHingeY, (L.hopperFrontZ - 0.24 * S) - L.hopperHingeZ],
            [0.056 * S, 0.034 * S],
            { cylinder: matArmor, rod: matSteel },
            { maxStrokeRatio: 2.2 }
        );
    }

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.scoopPivotY, L.scoopPivotZ], {
        role: 'harvester_scoop_pitch', axes: ['x'], limitsDeg: { x: [-30, 12] }, defaultOpenRatio: openAmount
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.28, 0, 0] });

    const scoopArmL = makeMesh('scoop_arm_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.68 * S, 0.020 * S, 2, 2.4)), matArmor);
    scoopArmL.position.set(L.scoopW * 0.44, -0.02 * S, 0.34 * S);
    const scoopArmR = makeMesh('scoop_arm_r', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.68 * S, 0.020 * S, 2, 2.4)), matArmor);
    scoopArmR.position.set(-L.scoopW * 0.44, -0.02 * S, 0.34 * S);
    const scoopHood = makeMesh('scoop_intake_shroud', bakeConvexEdgeHighlight(makeRoundedBox(L.scoopW, 0.12 * S, 0.56 * S, 0.020 * S, 2, 2.4)), matBody);
    scoopHood.position.set(0, 0.26 * S, 0.46 * S);
    scoopHood.rotation.x = 0.24;
    const scoopBladePts = [[0, 0], [0.58 * S, 0], [0.68 * S, 0.06 * S], [0.16 * S, 0.14 * S], [0, 0.10 * S]];
    const scoopLipGeo = makeBeveledExtrude(scoopBladePts, L.scoopW * 0.94, 0.014 * S, { axis: 'x', bevelSegments: 2 });
    const scoopLip = makeMesh('scoop_bottom_blade', bakeConvexEdgeHighlight(scoopLipGeo), matArmor);
    scoopLip.position.set(0, -0.26 * S, 0.24 * S);
    scoopLipGeo.dispose();
    boomOffset.add(scoopArmL, scoopArmR, scoopHood, scoopLip);

    const crusherPivot = markNamedPart(mountPivotAtLocal('crusher_drum_pivot', boomOffset, [0, -0.02 * S, 0.56 * S], {
        role: 'rotor_spin', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x' }
    }));
    const drumGeo = makeLatheProfile([[0, -L.scoopW * 0.41], [L.rDrum, -L.scoopW * 0.41], [L.rDrum, L.scoopW * 0.41], [0, L.scoopW * 0.41]], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const drumMesh = makeMesh('crusher_drum_core', drumGeo, matSteelRadial);
    crusherPivot.add(drumMesh);
    drumGeo.dispose();

    for (let t = 0; t < 6; t++) {
        const ang = (t / 6) * Math.PI * 2;
        const bar = makeMesh(`crusher_tooth_bar_${t}`, makeRoundedBox(L.scoopW * 0.78, 0.055 * S, 0.055 * S, 0.010 * S, 1, 2.5), matArmor);
        bar.position.set(0, Math.cos(ang) * L.rDrum, Math.sin(ang) * L.rDrum);
        bar.rotation.x = ang;
        crusherPivot.add(bar);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `scoop_piston_${tag}`,
            chassisPivot, [sgn * 0.68 * S, L.beltlineY - 0.12 * S, L.length * 0.44],
            boomOffset, [sgn * 0.68 * S, 0.20 * S, 0.36 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matArmor, rod: matSteel },
            { maxStrokeRatio: 2.0 }
        );
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matArmor, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomOffset, [0, -0.02 * S, 0.78 * S], [0, 0, 0], { accepts: ['vfx_impact', 'pickup'] });
    addSocket('cargo_slot_1', hopperOffset, [0, hopperBaseY + L.hopperH * 0.78, hopperCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('thruster_fx', chassisPivot, [L.width * 0.48, L.beltlineY + 1.12 * S, L.cabRearBotZ - 0.02 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_harvester_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hopperOffset, { name: 'col_harvester_hopper', type: 'box', parentNode: hopperOffset, layer: 'vehicle' });
    addAutoCollider(boomOffset, { name: 'col_harvester_scoop', type: 'box', parentNode: boomOffset, layer: 'vehicle' });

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