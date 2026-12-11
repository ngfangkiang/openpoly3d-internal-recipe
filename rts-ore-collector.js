// Asset: rts_ore_collector | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Front: +Z | Up: +Y
// Heavy armored RTS ore harvester with articulated front rotary scoop, hydraulic tilt hopper, and glowing ore crystals.

export const meta = {
    id: 'rts_ore_collector',
    name: 'RTS Ore Collector',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'resource_harvester', 'dump_hopper'],
    sceneTags: ['vehicle', 'rts', 'ore_collector', 'harvester', 'mining', 'construction', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'tactical_olive', 'cryo_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.0, step: 0.2 },
        hasOreLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Loaded Amber Harvester', values: { colorway: 'industrial_amber', accentColor: '', chassisLength: 4.6, hasOreLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Hauler', values: { colorway: 'tactical_olive', accentColor: '', chassisLength: 4.2, hasOreLoad: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Dump Active', values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', chassisLength: 5.0, hasOreLoad: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Cryo', values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', chassisLength: 4.6, hasOreLoad: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tactical Recon Unloaded', values: { colorway: 'tactical_olive', accentColor: '#76FF03', chassisLength: 4.8, hasOreLoad: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_ore_refinery', 'rts_mineral_crystal_node', 'rts_mobile_construction_yard', 'rts_heavy_siege_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'tactical_olive', 'cryo_cobalt'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.0, 4.6);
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
        industrial_amber: { body: '#D99126', armor: '#383F48', trim: '#232830', rim: '#B8C4D0', caliper: '#E63946', ore: '#38F28B', light: '#FFBE3B' },
        tactical_olive: { body: '#5A6B47', armor: '#2F3630', trim: '#1F2421', rim: '#9BA59C', caliper: '#FF9E2C', ore: '#76FF03', light: '#00E5FF' },
        cryo_cobalt: { body: '#2F6FD6', armor: '#2A3342', trim: '#1B212C', rim: '#C6D4E2', caliper: '#00E5FF', ore: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const oreHex = resolveHex(accentColor, pal.ore);
    const lightHex = resolveHex(accentColor, pal.light);

    const halfL = chassisLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL,
        width: 2.22 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.04 * S,
        roofY: 1.82 * S,
        rWheel: 0.44 * S,
        tireW: 0.36 * S,
        frontAxleZ: halfL - 0.68 * S,
        rearAxleZ: -halfL + 0.74 * S,
        trackHalfW: 0.98 * S,
        doorFrontZ: 0.84 * S,
        doorRearZ: 0.04 * S,
        doorBotY: 0.46 * S,
        hopperHingeY: 1.00 * S,
        hopperHingeZ: -halfL + 0.34 * S,
        hopperLen: halfL - 0.24 * S,
        hopperW: 2.08 * S,
        hopperH: 0.88 * S,
        boomPivotY: 0.64 * S,
        boomPivotZ: halfL - 0.12 * S,
        rDrum: 0.24 * S,
        rExhaust: 0.068 * S,
        rBeacon: 0.085 * S,
        hasOreLoad
    });

    const matBody = makeMat('mat_harv_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.34, metalness: 0.16,
        hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_harv_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_harv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_harv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_harv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_harv_rotor', 'metal_hardware', {
        color: '#6A737F', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_harv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_harv_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_harv_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_harv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matOreRock = makeMat('mat_harv_ore_rock', 'stone_mineral', {
        color: '#3B4048', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matOreCrystal = makeMat('mat_harv_ore_crystal', 'emissive_core', {
        color: oreHex, roughness: 0.16, metalness: 0.12,
        emissive: oreHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: oreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: oreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_harv_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_harv_taillight', 'emissive_core', {
        color: '#FF3B30', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_harv_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.08,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.40,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_harv_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, h * 0.70, w, h * 0.28);
        ctx.fillStyle = '#F2B705';
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 46, h * 0.70);
            ctx.lineTo(i * 46 + 22, h * 0.70);
            ctx.lineTo(i * 46 + 4, h * 0.98);
            ctx.lineTo(i * 46 - 18, h * 0.98);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('HARV-04', 24, h * 0.44, w - 48);
        ctx.fillStyle = '#FFBE3B';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ORE COLLECTOR // CLASS-IV', 26, h * 0.62, w - 52);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.05 });

    const matRearCaution = makeCanvasDecal('mat_harv_rear_caution', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h * 0.34);
        ctx.fillStyle = '#F2B705';
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 48, 0);
            ctx.lineTo(i * 48 + 24, 0);
            ctx.lineTo(i * 48 + 6, h * 0.34);
            ctx.lineTo(i * 48 - 18, h * 0.34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION: DUMP ZONE', w * 0.5, h * 0.74, w - 36);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.04 });

    const matRoofStencil = makeCanvasDecal('mat_harv_roof_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('H-04', w * 0.5, h * 0.64, w - 64);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const ox = rHex(applied.accentColor, p.ore);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_harv_body) matByName.mat_harv_body.color.set(p.body);
        if (matByName.mat_harv_armor) matByName.mat_harv_armor.color.set(p.armor);
        if (matByName.mat_harv_trim) matByName.mat_harv_trim.color.set(p.trim);
        if (matByName.mat_harv_rim) matByName.mat_harv_rim.color.set(p.rim);
        if (matByName.mat_harv_caliper) matByName.mat_harv_caliper.color.set(p.caliper);
        if (matByName.mat_harv_ore_crystal) {
            matByName.mat_harv_ore_crystal.color.set(ox);
            setDayEmissive(matByName.mat_harv_ore_crystal, ox, 0.35);
            setNightEmissive(matByName.mat_harv_ore_crystal, ox, 1.35);
        }
        if (matByName.mat_harv_headlight) {
            matByName.mat_harv_headlight.color.set(lx);
            setDayEmissive(matByName.mat_harv_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_harv_headlight, lx, 1.50);
        }
    });

    // --- Single-Root Kinematic Tree: anim_root -> chassis_pivot ---
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: (L.halfL - L.doorFrontZ) * 0.92,
        trunkLength: 0.42 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('harvester_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // Armored nose cowling, heavy grille, rear bumper & side skirts
    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.26 * S, 0.028 * S, 2, 2.4)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL - 0.02 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.10 * S, 0.032 * S, 0.052 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.halfL - 0.01 * S);
    const rearBumper = makeMesh('rear_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.0, 0.26 * S, 0.24 * S, 0.026 * S, 2, 2.4)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.halfL + 0.02 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`grille_louver_${i + 1}`, makeRoundedBox(L.width * 0.48, 0.032 * S, 0.04 * S, 0.006 * S, 1, 2.4), matSteel);
        louver.position.set(0, L.groundClearance + (0.34 + i * 0.095) * S, L.halfL + 0.025 * S);
        chassisPivot.add(louver);
    }

    // Side armored battery/fuel tanks & step bars between axles
    const tankGeo = makeLatheProfile([[0, -0.34 * S], [0.16 * S, -0.32 * S], [0.17 * S, 0.32 * S], [0, 0.34 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tank = makeMesh(`side_fuel_tank_${tag}`, tankGeo, matArmor);
        tank.position.set(sgn * (L.width * 0.5 - 0.08 * S), L.groundClearance + 0.10 * S, -0.36 * S);
        const stepBar = makeMesh(`cab_step_bar_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.72 * S, 0.012 * S, 2, 2.4), matSteel);
        stepBar.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.groundClearance + 0.08 * S, 0.44 * S);
        chassisPivot.add(tank, stepBar);
    }
    tankGeo.dispose();

    // --- Armored Operator Cab (Greenhouse + Openable Doors + Mirrors + Interior) ---
    const gh = buildVehicleGreenhouse('harvester_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.doorRearZ - 0.14 * S,
        rearTopZ: L.doorRearZ - 0.06 * S,
        roofThick: 0.085 * S,
        pillarRadius: 0.045 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    // Cab armored visor brow, roof rollcage bars, roof stencil & work spotlights
    const cabVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.075 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matArmor);
    cabVisor.position.set(0, L.roofY + 0.01 * S, L.doorFrontZ - 0.14 * S);
    cabVisor.rotation.x = 0.24;
    chassisPivot.add(cabVisor);

    mountSurfaceDecal('decal_roof_unit', gh.roofMesh, matRoofStencil, [0.56 * S, 0.56 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0.18 * S, 0.04 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spotHousing = makeMesh(`roof_spotlight_housing_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.14 * S, 0.018 * S, 2, 2.4), matArmor);
        spotHousing.position.set(sgn * 0.52 * S, L.roofY + 0.08 * S, L.doorFrontZ - 0.26 * S);
        const spotLens = makeMesh(`roof_spotlight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.07 * S, 0.03 * S, 0.008 * S, 1, 2.5), matHeadlight, false);
        spotLens.position.set(sgn * 0.52 * S, L.roofY + 0.08 * S, L.doorFrontZ - 0.185 * S);
        chassisPivot.add(spotHousing, spotLens);
    }

    // --- Hero Asymmetry: Left Vertical Exhaust Stack (+X) & Right Ore Scanner / Hazard Beacon (-X) ---
    const exhaustPipeGeo = makeLatheProfile([
        [0, 0], [L.rExhaust, 0], [L.rExhaust, 0.88 * S], [L.rExhaust * 1.18, 0.94 * S], [L.rExhaust * 0.92, 1.02 * S], [0, 1.02 * S]
    ], 12);
    const exhaustStack = makeMesh('asymmetric_exhaust_stack_l', exhaustPipeGeo, matSteel);
    exhaustStack.position.set(L.width * 0.44, L.beltlineY - 0.04 * S, -0.06 * S);
    const exhaustShield = makeMesh('exhaust_heat_shield_l', makeRoundedBox(0.18 * S, 0.64 * S, 0.18 * S, 0.025 * S, 2, 2.3), matArmor);
    exhaustShield.position.set(L.width * 0.44, L.beltlineY + 0.38 * S, -0.06 * S);
    chassisPivot.add(exhaustStack, exhaustShield);
    exhaustPipeGeo.dispose();

    // Right-side roof hazard beacon + scanner mast
    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon, 0.05 * S], [0, 0.05 * S]], 10);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.9, 0], [L.rBeacon * 0.82, 0.09 * S], [L.rBeacon * 0.42, 0.14 * S], [0, 0.15 * S]], 12);
    const beaconBase = makeMesh('roof_beacon_base_r', beaconBaseGeo, matBrass);
    beaconBase.position.set(-0.46 * S, L.roofY + 0.035 * S, 0.24 * S);
    const beaconDome = makeMesh('roof_beacon_dome_r', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(-0.46 * S, L.roofY + 0.08 * S, 0.24 * S);
    chassisPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    const scannerMast = makeMesh('asymmetric_scanner_mast_r', makeRoundedBox(0.08 * S, 0.48 * S, 0.08 * S, 0.015 * S, 2, 2.4), matArmor);
    scannerMast.position.set(-L.width * 0.43, L.beltlineY + 0.22 * S, -0.06 * S);
    const dishGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.04 * S], [0.22 * S, 0.12 * S], [0.20 * S, 0.13 * S], [0, 0.03 * S]], 14);
    dishGeo.rotateX(Math.PI * 0.36);
    const scannerDish = makeMesh('asymmetric_ore_scanner_dish', dishGeo, matSteel);
    scannerDish.position.set(-L.width * 0.43, L.beltlineY + 0.50 * S, -0.04 * S);
    const scannerCore = makeMesh('asymmetric_scanner_emitter', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6 }), matOreCrystal, false);
    scannerCore.position.set(-L.width * 0.43, L.beltlineY + 0.54 * S, 0.03 * S);
    chassisPivot.add(scannerMast, scannerDish, scannerCore);
    dishGeo.dispose();

    // Headlights & Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.26 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, hlY, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, hlY, L.halfL + 0.02 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.36 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.36 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // --- Articulated Front Ore Harvester Scoop & Rotary Grinder Drum ---
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'harvester_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 16] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.36, 0, 0] });

    const armProfile = [
        [-0.08 * S, 0.14 * S], [0.54 * S, 0.04 * S], [0.94 * S, -0.22 * S],
        [0.88 * S, -0.38 * S], [0.42 * S, -0.14 * S], [-0.08 * S, -0.12 * S]
    ];
    const armGeo = makeBeveledExtrude(armProfile, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeMesh(`scoop_boom_arm_${tag}`, armGeo, matBody);
        arm.position.set(sgn * (L.width * 0.42), 0, 0);
        boomHost.add(arm);

        buildTelescopingPiston(
            `scoop_piston_${tag}`,
            chassisPivot, [sgn * 0.74 * S, L.beltlineY - 0.06 * S, L.halfL - 0.32 * S],
            boomHost, [sgn * 0.74 * S, 0.04 * S, 0.44 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matArmor, rod: matSteel },
            { maxStrokeRatio: 2.0 }
        );
    }
    armGeo.dispose();

    // Heavy scoop trough, back baffle, side cheek plates & cutting teeth
    const scoopFloor = makeMesh('harvester_scoop_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.11 * S, 0.72 * S, 0.018 * S, 2, 2.4)), matArmor);
    scoopFloor.position.set(0, -0.34 * S, 0.64 * S);
    const scoopBack = makeMesh('harvester_scoop_baffle', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.44 * S, 0.12 * S, 0.018 * S, 2, 2.4)), matBody);
    scoopBack.position.set(0, -0.14 * S, 0.32 * S);
    scoopBack.rotation.x = -0.22;
    const scoopCrossbeam = makeMesh('harvester_scoop_crossbeam', makeRoundedBox(L.width * 0.92, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.4), matSteel);
    scoopCrossbeam.position.set(0, 0.06 * S, 0.36 * S);
    boomHost.add(scoopFloor, scoopBack, scoopCrossbeam);

    for (let i = 0; i < 6; i++) {
        const tx = (-0.82 + i * 0.328) * S;
        const tooth = makeMesh(`scoop_blade_tooth_${i + 1}`, makeFaceted(makeRoundedBox(0.11 * S, 0.08 * S, 0.24 * S, 0.014 * S, 1, 2.2, 0.55)), matSteel);
        tooth.position.set(tx, -0.36 * S, 1.04 * S);
        tooth.rotation.x = 0.16;
        boomHost.add(tooth);
    }

    // Rotary ore grinder drum inside scoop
    const grinderDrumPivot = markNamedPart(mountPivotAtLocal('grinder_drum_pivot', boomHost, [0, -0.14 * S, 0.72 * S], {
        role: 'ore_grinder_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 34, spinAxis: 'x' }
    }));
    const drumGeo = makeLatheProfile([[0, -L.width * 0.43], [L.rDrum * 0.72, -L.width * 0.43], [L.rDrum * 0.72, L.width * 0.43], [0, L.width * 0.43]], 12);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const drumCore = makeMesh('grinder_drum_core', drumGeo, matArmor);
    grinderDrumPivot.add(drumCore);
    drumGeo.dispose();

    const spikeGeo = makeFaceted(makeRoundedBox(0.08 * S, 0.12 * S, 0.08 * S, 0.012 * S, 1, 2.0, 0.45));
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        for (let c = 0; c < 4; c++) {
            const xPos = (-0.64 + c * 0.42 + (r % 2) * 0.10) * S;
            const spike = makeMesh(`grinder_tooth_${r}_${c}`, spikeGeo, matSteel);
            spike.position.set(xPos, Math.cos(ang) * L.rDrum * 0.78, Math.sin(ang) * L.rDrum * 0.78);
            spike.rotation.x = ang;
            grinderDrumPivot.add(spike);
        }
    }
    spikeGeo.dispose();

    // --- Articulated Rear Armored Ore Hopper & Glowing Crystal Payload ---
    const hopperPivot = markNamedPart(mountPivotAtLocal('hopper_pivot', chassisPivot, [0, L.hopperHingeY, L.hopperHingeZ], {
        role: 'ore_hopper_dump', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 0] }
    }));
    const hopperHost = makeOffsetGroup(hopperPivot, 'hopper_offset', { rot: [-openAmount * 0.44, 0, 0] });

    const hopperMidZ = L.hopperLen * 0.5 - 0.28 * S;
    const hopperFloor = makeMesh('hopper_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW, 0.14 * S, L.hopperLen, 0.022 * S, 2, 2.4)), matArmor);
    hopperFloor.position.set(0, 0.07 * S, hopperMidZ);
    const hopperFrontWall = makeMesh('hopper_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW, L.hopperH * 1.06, 0.14 * S, 0.022 * S, 2, 2.4)), matBody);
    hopperFrontWall.position.set(0, L.hopperH * 0.54, L.hopperLen - 0.34 * S);
    const hopperTailgate = makeMesh('hopper_rear_tailgate', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.96, L.hopperH * 0.72, 0.13 * S, 0.020 * S, 2, 2.4)), matArmor);
    hopperTailgate.position.set(0, L.hopperH * 0.40, -0.22 * S);
    hopperTailgate.rotation.x = -0.18;
    hopperHost.add(hopperFloor, hopperFrontWall, hopperTailgate);

    mountSurfaceDecal('decal_hopper_rear_caution', hopperTailgate, matRearCaution, [L.hopperW * 0.76, L.hopperH * 0.36], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: hopperHost
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`hopper_side_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.hopperH, L.hopperLen, 0.022 * S, 2, 2.4)), matBody);
        sideWall.position.set(sgn * (L.hopperW * 0.5 - 0.07 * S), L.hopperH * 0.50, hopperMidZ);
        hopperHost.add(sideWall);

        mountSurfaceDecal(`decal_hopper_livery_${tag}`, sideWall, matSideLivery, [L.hopperLen * 0.72, L.hopperH * 0.64], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: hopperHost
        });

        for (let r = 0; r < 3; r++) {
            const rz = hopperMidZ + (-0.58 + r * 0.58) * S;
            const rib = makeMesh(`hopper_armor_rib_${tag}_${r + 1}`, makeRoundedBox(0.065 * S, L.hopperH * 0.92, 0.11 * S, 0.012 * S, 2, 2.4), matArmor);
            rib.position.set(sgn * (L.hopperW * 0.5 + 0.018 * S), L.hopperH * 0.48, rz);
            hopperHost.add(rib);
        }

        buildTelescopingPiston(
            `hopper_piston_${tag}`,
            chassisPivot, [sgn * 0.58 * S, L.groundClearance + 0.36 * S, L.hopperHingeZ + L.hopperLen * 0.58],
            hopperHost, [sgn * 0.58 * S, 0.08 * S, L.hopperLen * 0.58 - 0.18 * S],
            [0.052 * S, 0.030 * S],
            { cylinder: matArmor, rod: matSteel },
            { maxStrokeRatio: 2.2 }
        );
    }

    // Ore crystal payload (toggled cleanly by hasOreLoad structure knob)
    if (hasOreLoad) {
        const oreMoundGeo = makeFaceted(makeSmoothBlob(0.76 * S, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8,
            scaleX: L.hopperW * 0.54 / S, scaleY: 0.46, scaleZ: L.hopperLen * 0.52 / S, seed: 19
        }));
        const oreMound = makeMesh('hopper_ore_rock_mound', oreMoundGeo, matOreRock);
        oreMound.position.set(0, L.hopperH * 0.56, hopperMidZ);
        hopperHost.add(oreMound);

        const crystalGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.12 * S, 0.06 * S], [0.14 * S, 0.34 * S], [0.06 * S, 0.50 * S], [0, 0.56 * S]
        ], 6));
        const crystalCoords = [
            [-0.44, 0.72, 0.36, 0.24, -0.18, 1.05],
            [0.36, 0.78, 0.28, -0.18, 0.22, 1.18],
            [0.02, 0.84, 0.02, 0.10, -0.12, 1.28],
            [-0.38, 0.68, -0.32, -0.26, -0.24, 0.96],
            [0.42, 0.70, -0.26, 0.22, 0.28, 1.02],
            [-0.08, 0.74, -0.44, -0.14, 0.16, 0.92],
            [0.18, 0.76, 0.48, 0.28, -0.08, 0.88]
        ];
        crystalCoords.forEach(([cx, cy, cz, rx, rz, sc], idx) => {
            const cMesh = makeMesh(`ore_crystal_spire_${idx + 1}`, crystalGeo, matOreCrystal, false);
            cMesh.position.set(cx * S, L.hopperH * cy, hopperMidZ + cz * S);
            cMesh.rotation.set(rx + (rand() - 0.5) * 0.08, idx * 0.9, rz + (rand() - 0.5) * 0.08);
            cMesh.scale.setScalar(sc);
            hopperHost.add(cMesh);
        });
        crystalGeo.dispose();
    }

    // --- Heavy Off-Road Mining Wheels, Axles & Fender Flares ---
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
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

    // --- Sockets & Analytical Colliders ---
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, 0.42 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', boomHost, [0, -0.26 * S, 1.06 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'pickup']
    });
    addSocket('thruster_fx', chassisPivot, [L.width * 0.44, L.beltlineY + 0.98 * S, -0.06 * S], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(chassisPivot, { name: 'col_collector_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(boomHost, { name: 'col_harvester_scoop', type: 'box', parentNode: boomHost, layer: 'vehicle' });
    addAutoCollider(hopperHost, { name: 'col_ore_hopper', type: 'box', parentNode: hopperHost, layer: 'vehicle' });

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