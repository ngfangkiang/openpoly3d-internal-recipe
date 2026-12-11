// Asset: rts_mining_truck | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Heavy RTS Ore Harvester

export const meta = {
    id: 'rts_mining_truck',
    name: 'RTS Mining Truck',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_dump_bed', 'resource_harvester'],
    sceneTags: ['vehicle', 'truck', 'mining', 'rts', 'harvester', 'construction', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caterpillar_amber', options: ['caterpillar_amber', 'ore_cobalt', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.80, min: 4.20, max: 5.40, step: 0.20 },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasOreScoop: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '6x6 Amber Harvester', values: { colorway: 'caterpillar_amber', accentColor: '', chassisLength: 4.80, axleCount: 3, hasOreScoop: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Cobalt Hauler', values: { colorway: 'ore_cobalt', accentColor: '', chassisLength: 4.20, axleCount: 2, hasOreScoop: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: '6x6 Grand Dump', values: { colorway: 'caterpillar_amber', accentColor: '', chassisLength: 5.40, axleCount: 3, hasOreScoop: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Syndicate Shift', values: { colorway: 'crimson_syndicate', accentColor: '#00E5FF', chassisLength: 4.80, axleCount: 3, hasOreScoop: false, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '4x4 Scoop Active', values: { colorway: 'ore_cobalt', accentColor: '#FF9E2C', chassisLength: 4.60, axleCount: 2, hasOreScoop: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_ore_refinery', 'rts_crystal_deposit', 'rts_combat_engineer', 'rts_mobile_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caterpillar_amber', 'ore_cobalt', 'crimson_syndicate'], 'caterpillar_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.20, 5.40, 4.80);
    const axleCount = clampInt(options.axleCount, 2, 3, 3);
    const hasOreScoop = options.hasOreScoop !== undefined ? Boolean(options.hasOreScoop) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, hasOreScoop, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caterpillar_amber: { body: '#E5A823', trim: '#2E333B', steel: '#5B6470', rim: '#C89B2B', caliper: '#D94826', crystal: '#00E5FF', beacon: '#FF9E2C', unitCode: 'HV-07' },
        ore_cobalt: { body: '#2F6FD6', trim: '#232830', steel: '#647080', rim: '#B8C4D0', caliper: '#FF9E2C', crystal: '#4DFF88', beacon: '#00E5FF', unitCode: 'AL-12' },
        crimson_syndicate: { body: '#B8323F', trim: '#22252C', steel: '#525964', rim: '#8E96A0', caliper: '#FFBE0B', crystal: '#FF3B6B', beacon: '#FF9E2C', unitCode: 'SY-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.caterpillar_amber;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const length = chassisLength * S;
    const rWheel = 0.44 * S;
    const frontAxleZ = length * 0.31;
    const rearAxleZ = -length * 0.34;
    const midAxleZ = rearAxleZ + rWheel * 2.32;
    const cabFrontZ = length * 0.48;
    const cabRearZ = cabFrontZ - 1.44 * S;
    const dumpHingeZ = -length * 0.44;
    const bedFrontZ = cabRearZ - 0.14 * S;

    const L = strictLayout({
        S, length, width: 2.24 * S, groundClearance: 0.30 * S,
        beltlineY: 1.24 * S, roofY: 2.04 * S, rWheel, tireW: 0.34 * S,
        frontAxleZ, midAxleZ, rearAxleZ, trackHalfW: 0.96 * S,
        cabFrontZ, cabRearZ,
        doorFrontZ: cabFrontZ - 0.12 * S, doorRearZ: cabRearZ + 0.14 * S,
        doorBotY: rWheel * 2.0 + 0.08 * S,
        bedBaseY: 1.00 * S, dumpHingeZ, bedFrontZ,
        bedLen: bedFrontZ - dumpHingeZ + 0.22 * S,
        bedWidth: 2.16 * S, bedWallH: 0.92 * S,
        axleCount, hasOreScoop
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.34,
        metalness: 0.22, hdrClearcoat: 0.35, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matOreRock = makeMat('mat_ore_rock', 'stone_mineral', {
        color: '#464C54', roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.30, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40, nightEmissive: beaconHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_ore_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.35, nightEmissive: crystalHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const sideDecalMat = makeCanvasDecal('mat_bed_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#F2B705';
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, h - 18);
            ctx.lineTo(i * 44 + 22, h - 18);
            ctx.lineTo(i * 44 + 42, h - 56);
            ctx.lineTo(i * 44 + 20, h - 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode + ' // ORE', w * 0.5, h * 0.42, w - 72);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08 });

    const roofDecalMat = makeCanvasDecal('mat_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caterpillar_amber;
        const cx = rHex(applied.accentColor, p.crystal);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_steel) matByName.mat_truck_steel.color.set(p.steel);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_ore_crystal) {
            matByName.mat_ore_crystal.color.set(cx);
            setDayEmissive(matByName.mat_ore_crystal, cx, 0.35);
            setNightEmissive(matByName.mat_ore_crystal, cx, 1.35);
        }
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.40);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
        ...(L.axleCount === 3 ? [{ z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }] : []),
        { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
    ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S, hoodLength: 0.24 * S,
        trunkSlopeDrop: 0.26 * S, trunkLength: L.length * 0.56,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.28 * S, 0.26 * S, 0.03 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.02 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.58, 0.42 * S, 0.09 * S, 0.03 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.56 * S, L.length * 0.5 - 0.008 * S);
    const rearBumper = makeMesh('rear_bumper_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.22 * S, 0.20 * S, 0.025 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 + 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.80 * S, L.groundClearance + 0.56 * S, L.length * 0.5 - 0.006 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.80 * S, L.groundClearance + 0.56 * S, L.length * 0.5 + 0.024 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.44 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.23 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.44 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.40,
        frontBotZ: L.cabFrontZ, frontTopZ: L.cabFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.06 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5,
            openAmount: openAmount * 0.45
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance + 0.42 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.14 * S, hudColor: crystalHex
    }, { trim: matTrim, hardware: matSteel });

    const roofRack = makeMesh('cab_roof_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.06 * S, 0.26 * S, 0.015 * S, 2, 2.5)), matTrim);
    roofRack.position.set(0, L.roofY + 0.045 * S, L.cabFrontZ - 0.34 * S);
    const beaconDome = makeMesh('cab_warning_beacon', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.11 * S], [0.07 * S, 0.16 * S], [0, 0.17 * S]], 12), matBeacon, false);
    beaconDome.position.set(0, L.roofY + 0.07 * S, L.cabFrontZ - 0.34 * S);
    chassisPivot.add(roofRack, beaconDome);

    mountSurfaceDecal('decal_cab_roof_id', gh.roofMesh, roofDecalMat, [0.82 * S, 0.42 * S], {
        face: '+y', offsetUV: [0, 0.22 * S], surfaceOffset: 0.005 * S
    });

    // Macro Asymmetry: Right-side vertical chrome exhaust stack + perforated guard
    const stackX = -L.width * 0.46;
    const stackZ = L.cabRearZ - 0.06 * S;
    const exhaustPipe = makeMesh('exhaust_stack_r', makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 1.38 * S], [0.078 * S, 1.46 * S], [0.052 * S, 1.46 * S], [0, 1.42 * S]
    ], 12), matChrome);
    exhaustPipe.position.set(stackX, L.bedBaseY - 0.10 * S, stackZ);
    const heatShield = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.18 * S, 0.86 * S, 0.18 * S, 0.03 * S, 2, 2.2), matSteel);
    heatShield.position.set(stackX, L.bedBaseY + 0.48 * S, stackZ);
    chassisPivot.add(exhaustPipe, heatShield);

    // Macro Asymmetry: Left-side boarding ladder, tool chest & roof ore-scanner antenna
    const chestL = makeMesh('side_tool_chest_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.68 * S, 0.025 * S, 2, 2.4)), matSteel);
    chestL.position.set(L.width * 0.48, L.groundClearance + 0.26 * S, L.cabRearZ - 0.22 * S);
    chassisPivot.add(chestL);
    for (const rungY of [L.groundClearance + 0.16 * S, L.groundClearance + 0.42 * S, L.groundClearance + 0.68 * S]) {
        const rung = makeMesh(`boarding_step_${Math.round(rungY * 100)}`, makeRoundedBox(0.14 * S, 0.035 * S, 0.42 * S, 0.008 * S, 1, 2.4), matSteel);
        rung.position.set(L.width * 0.51, rungY, L.cabFrontZ - 0.86 * S);
        chassisPivot.add(rung);
    }
    const antBase = makeMesh('scanner_mast_base_l', makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.4), matTrim);
    antBase.position.set(L.width * 0.34, L.roofY + 0.05 * S, L.cabRearZ + 0.22 * S);
    const antWhip = makeStrutBetween('scanner_mast_whip_l',
        [L.width * 0.34, L.roofY + 0.08 * S, L.cabRearZ + 0.22 * S],
        [L.width * 0.36, L.roofY + 0.82 * S, L.cabRearZ + 0.16 * S],
        [0.018 * S, 0.009 * S], matChrome, { parent: chassisPivot });
    const antTip = makeMesh('scanner_mast_tip_l', makeLatheProfile([[0, 0], [0.032 * S, 0.02 * S], [0.028 * S, 0.07 * S], [0, 0.09 * S]], 8), matCrystal, false);
    antTip.position.set(L.width * 0.36, L.roofY + 0.80 * S, L.cabRearZ + 0.16 * S);
    chassisPivot.add(antBase, antTip);

    // Articulated Heavy Dump Bed (hinged at rear -Z, lifts front +Z via negative -X rotation)
    const dumpBedPivot = markNamedPart(mountPivotAtLocal('dump_bed_pivot', chassisPivot, [0, L.bedBaseY, L.dumpHingeZ], {
        role: 'dump_bed_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 0] }
    }));
    const dumpBedOffset = makeOffsetGroup(dumpBedPivot, 'dump_bed_offset', { rot: [-openAmount * 0.62, 0, 0] });

    const bedFloor = makeMesh('dump_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.bedWidth, 0.14 * S, L.bedLen, 0.025 * S, 2, 2.4)), matSteel);
    bedFloor.position.set(0, 0.07 * S, L.bedLen * 0.5 - 0.22 * S);
    const bedBulkhead = makeMesh('dump_bed_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bedWidth, L.bedWallH + 0.12 * S, 0.16 * S, 0.025 * S, 2, 2.4)), matBody);
    bedBulkhead.position.set(0, 0.08 * S + (L.bedWallH + 0.12 * S) * 0.5, L.bedLen - 0.30 * S);
    dumpBedOffset.add(bedFloor, bedBulkhead);

    const sideWallLen = L.bedLen - 0.16 * S;
    const sideWallZ = L.bedLen * 0.5 - 0.22 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`dump_bed_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.bedWallH, sideWallLen, 0.024 * S, 2, 2.4)), matBody);
        wall.position.set(sgn * (L.bedWidth * 0.5 - 0.07 * S), 0.10 * S + L.bedWallH * 0.5, sideWallZ);
        dumpBedOffset.add(wall);

        mountSurfaceDecal(`decal_bed_livery_${tag}`, wall, sideDecalMat, [Math.min(1.48 * S, sideWallLen * 0.66), 0.54 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, parent: dumpBedOffset
        });

        for (let r = 0; r < 3; r++) {
            const ribZ = sideWallZ - sideWallLen * 0.34 + r * (sideWallLen * 0.34);
            const rib = makeMesh(`bed_rib_${tag}_${r}`, makeRoundedBox(0.06 * S, L.bedWallH * 0.90, 0.10 * S, 0.012 * S, 1, 2.4), matTrim);
            rib.position.set(sgn * (L.bedWidth * 0.5 + 0.015 * S), 0.10 * S + L.bedWallH * 0.5, ribZ);
            dumpBedOffset.add(rib);
        }
    }

    // Rear hinged tailgate
    const tailgatePivot = mountPivotAtLocal('tailgate_pivot', dumpBedOffset, [0, 0.10 * S + L.bedWallH * 0.92, -0.20 * S], {
        role: 'tailgate_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 52] }
    });
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.72, 0, 0] });
    const tailgateMesh = makeMesh('dump_tailgate_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.bedWidth - 0.24 * S, L.bedWallH * 0.86, 0.10 * S, 0.02 * S, 2, 2.4)), matTrim);
    tailgateMesh.position.set(0, -L.bedWallH * 0.43, 0);
    tailgateOffset.add(tailgateMesh);

    // RTS Mineral Ore Cargo Mound + Faceted Glowing Crystals
    const oreMound = makeMesh('ore_cargo_mound', makeSmoothBlob(0.86 * S, {
        wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.2,
        scaleX: (L.bedWidth * 0.44) / (0.86 * S), scaleY: 0.52, scaleZ: (sideWallLen * 0.42) / (0.86 * S), seed: 17
    }), matOreRock);
    oreMound.position.set(0, 0.58 * S, sideWallZ + 0.06 * S);
    dumpBedOffset.add(oreMound);

    const crystalSpecs = [
        [0.18 * S, 0.86 * S, sideWallZ + 0.24 * S, 0.14 * S, 0.42 * S, 0.18, -0.22],
        [-0.26 * S, 0.82 * S, sideWallZ - 0.14 * S, 0.12 * S, 0.36 * S, -0.24, 0.16],
        [0.34 * S, 0.78 * S, sideWallZ - 0.32 * S, 0.10 * S, 0.30 * S, 0.32, 0.28],
        [-0.08 * S, 0.90 * S, sideWallZ + 0.46 * S, 0.11 * S, 0.34 * S, -0.14, -0.18]
    ];
    for (const [idx, [cx, cy, cz, cr, ch, rx, rz]] of crystalSpecs.entries()) {
        const cGeo = makeFaceted(makeLatheProfile([[0, 0], [cr, ch * 0.24], [cr * 0.82, ch * 0.72], [0, ch]], 6));
        const shard = makeMesh(`ore_crystal_${idx}`, cGeo, matCrystal, false);
        shard.position.set(cx, cy, cz);
        shard.rotation.set(rx, idx * 0.9, rz);
        dumpBedOffset.add(shard);
        cGeo.dispose();
    }

    // Twin Coupled Hydraulic Dump Pistons (chassisPivot -> dumpBedOffset)
    const rPistonCyl = 0.056 * S;
    const rPistonRod = 0.034 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `dump_piston_${tag}`,
            chassisPivot, [sgn * 0.56 * S, L.groundClearance + 0.28 * S, L.dumpHingeZ + 1.15 * S],
            dumpBedOffset, [sgn * 0.56 * S, 0.18 * S, 1.38 * S],
            [rPistonCyl, rPistonRod],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.35 }
        );
    }

    // Optional Front RTS Ore Harvester Scoop / Dozer Blade
    if (L.hasOreScoop) {
        const scoopPivot = markNamedPart(mountPivotAtLocal('scoop_pivot', chassisPivot, [0, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.06 * S], {
            role: 'harvester_scoop', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
        }));
        const scoopOffset = makeOffsetGroup(scoopPivot, 'scoop_offset', { rot: [-openAmount * 0.24, 0, 0] });
        const bladeProfile = [
            [0.0, -0.22 * S], [0.36 * S, -0.20 * S], [0.46 * S, -0.10 * S],
            [0.24 * S, 0.08 * S], [0.20 * S, 0.44 * S], [0.06 * S, 0.50 * S], [0.0, 0.42 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, L.width * 1.06, 0.02 * S, { axis: 'x', cornerRadius: 0.025 * S }));
        const bladeMesh = makeMesh('harvester_scoop_blade', bladeGeo, matBody);
        bladeMesh.position.set(0, 0.02 * S, 0.26 * S);
        scoopOffset.add(bladeMesh);
        bladeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`scoop_arm_${tag}`, [sgn * 0.68 * S, 0.04 * S, -0.14 * S], [sgn * 0.68 * S, 0.10 * S, 0.34 * S], 0.055 * S, matTrim, { parent: scoopOffset });
            const cheek = makeMesh(`scoop_cheek_${tag}`, makeRoundedBox(0.08 * S, 0.62 * S, 0.48 * S, 0.015 * S, 1, 2.4), matTrim);
            cheek.position.set(sgn * (L.width * 0.54), 0.12 * S, 0.44 * S);
            scoopOffset.add(cheek);
        }
        for (let t = -2; t <= 2; t++) {
            const tooth = makeMesh(`scoop_tooth_${t + 2}`, makeRoundedBox(0.12 * S, 0.07 * S, 0.22 * S, 0.012 * S, 1, 2.4), matSteel);
            tooth.position.set(t * 0.46 * S, -0.17 * S, 0.68 * S);
            scoopOffset.add(tooth);
        }
    }

    // Heavy Mining Wheels, Steerable Front Axle & Fender Flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.045 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleEntries = [
        ['f', L.frontAxleZ, true],
        ...(L.axleCount === 3 ? [['m', L.midAxleZ, false]] : []),
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleEntries) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.065 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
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

    // Hardware Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.80 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', dumpBedOffset, [0, 0.72 * S, sideWallZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx', chassisPivot, [stackX, L.bedBaseY + 1.38 * S, stackZ], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(dumpBedOffset, { name: 'col_truck_dump_bed', type: 'box', parentNode: dumpBedOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}