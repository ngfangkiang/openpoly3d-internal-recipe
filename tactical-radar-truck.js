// Asset: tactical_radar_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical 6x6/4x4 Mobile Radar Truck with Articulated Elevation Mast & Rotating Phased-Array Dish

export const meta = {
    id: 'tactical_radar_truck',
    name: 'Tactical Mobile Radar Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_radar', 'deployable_mast'],
    sceneTags: ['vehicle', 'truck', 'radar', 'military', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.8, max: 5.8, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive 6x6 Patrol',
            values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 5.2, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert 4x4 Scout',
            values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.8, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy 6x6 Deployed',
            values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 5.8, axleCount: '6x6', openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Sweep',
            values: { colorway: 'arctic_recon', accentColor: '#00E5FF', chassisLength: 5.4, axleCount: '6x6', openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert 4x4 Active',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 5.0, axleCount: '4x4', openAmount: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_armored_apc', 'mobile_sam_launcher', 'field_command_shelter', 'military_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_recon'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 5.8, 5.2);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { body: '#526148', shelter: '#46543D', trim: '#252A30', rim: '#6D7668', caliper: '#D4A24C', dish: '#64735A', light: '#FF9E2C' },
        desert_sand: { body: '#C7AE82', shelter: '#B69C70', trim: '#2B2824', rim: '#8C7B5F', caliper: '#C93B4B', dish: '#D4BE96', light: '#FF9E2C' },
        arctic_recon: { body: '#DCE5EE', shelter: '#C3D0DC', trim: '#262E38', rim: '#8A98A8', caliper: '#00E5FF', dish: '#EAF1F8', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const lightHex = resolveHex(accentColor, pal.light);
    const is6x6 = axleCount === '6x6';

    const length = chassisLength * S;
    const rWheel = 0.50 * S;
    const frontAxleZ = length * 0.33;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.88 * S;
    const shelterFrontZ = doorRearZ - 0.24 * S;
    const shelterRearZ = -length * 0.5 + 0.14 * S;
    const shelterLen = shelterFrontZ - shelterRearZ;
    const beltlineY = 1.24 * S;
    const shelterH = 0.92 * S;

    const L = strictLayout({
        S,
        length,
        width: 2.24 * S,
        groundClearance: 0.38 * S,
        beltlineY,
        roofY: 2.12 * S,
        rWheel,
        tireW: 0.36 * S,
        trackHalfW: 0.95 * S,
        frontAxleZ,
        midAxleZ: -length * 0.12,
        rearAxleZ: is6x6 ? -length * 0.365 : -length * 0.30,
        is6x6,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.62 * S,
        shelterFrontZ,
        shelterRearZ,
        shelterLen,
        shelterW: 2.12 * S,
        shelterH,
        shelterCenterZ: (shelterFrontZ + shelterRearZ) * 0.5,
        shelterTopY: beltlineY + shelterH - 0.02 * S,
        radarZ: shelterRearZ + shelterLen * 0.48,
        mastLen: 0.88 * S,
        dishW: 1.56 * S,
        dishH: 0.84 * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.46, roleProfile.roughnessLadder.armorOrPaint + 0.16),
        metalness: 0.12, microKind: 'panel_lines'
    });
    const matShelter = makeMat('mat_truck_shelter', 'primary_surface', {
        color: pal.shelter, roughness: 0.52, metalness: 0.10, microKind: 'panel_lines'
    });
    const matDish = makeMat('mat_radar_dish', 'secondary_trim', {
        color: pal.dish, roughness: 0.42, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'metal_hardware', {
        color: pal.caliper, roughness: 0.28, metalness: 0.45, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideDecal = makeCanvasDecal('mat_radar_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 34, 30, 0.86)';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(36 + i * 22, h - 54, 12, 18);
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(98, h * 0.44, 44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(98, h * 0.44, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(98, h * 0.44);
        ctx.lineTo(132, h * 0.44 - 28);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('RADAR-04', 166, h * 0.46, w - 200);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('EW RECON // ACTIVE ARRAY', 166, h * 0.68, w - 200);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.08 });

    const matDishDecal = makeCanvasDecal('mat_radar_dish_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(30, 38, 44, 0.68)';
        ctx.lineWidth = 5;
        for (let x = 32; x < w; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 18);
            ctx.lineTo(x, h - 18);
            ctx.stroke();
        }
        for (let y = 32; y < h; y += 44) {
            ctx.beginPath();
            ctx.moveTo(18, y);
            ctx.lineTo(w - 18, y);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('RF HAZARD', w * 0.34, h - 30, w * 0.4);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_shelter) matByName.mat_truck_shelter.color.set(p.shelter);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(lx);
            setDayEmissive(matByName.mat_truck_beacon, lx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axlesSpec = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
        ...(L.is6x6 ? [{ z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }] : []),
        { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
    ];
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.16 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: Math.max(0.8 * S, L.length * 0.5 - L.doorFrontZ),
        trunkLength: 0.2 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesSpec
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.28 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.02 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.68, 0.08 * S, 0.34 * S, 0.015 * S, 2, 2.5)), matSteel);
    skidPlate.position.set(0, L.groundClearance + 0.02 * S, L.length * 0.5 - 0.10 * S);
    skidPlate.rotation.x = 0.28;
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.34 * S, 0.10 * S, 0.03 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.52 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper, skidPlate, frontGrille, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_upright_${tag}`, [sgn * 0.46 * S, L.groundClearance + 0.24 * S, L.length * 0.5 + 0.08 * S], [sgn * 0.44 * S, L.beltlineY - 0.14 * S, L.length * 0.5 + 0.06 * S], 0.028 * S, matTrim, { parent: chassisPivot });
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.14 * S, 0.018 * S, 1, 2.4), matSteel);
        towHook.position.set(sgn * 0.48 * S, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.15 * S);
        const stepSill = makeMesh(`cab_step_sill_${tag}`, makeRoundedBox(0.18 * S, 0.07 * S, 0.78 * S, 0.014 * S, 1, 2.4), matTrim);
        stepSill.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.04 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.52 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.52 * S, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.18 * S, -L.length * 0.5 - 0.11 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.18 * S, -L.length * 0.5 - 0.136 * S);

        const jackHousing = makeMesh(`outrigger_jack_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matTrim);
        jackHousing.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.24 * S, -L.length * 0.5 + 0.12 * S);
        const jackFoot = makeMesh(`outrigger_foot_${tag}`, makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.012 * S, 1, 2.4), matSteel);
        jackFoot.position.set(sgn * (L.width * 0.44), L.groundClearance - 0.06 * S, -L.length * 0.5 + 0.12 * S);
        chassisPivot.add(towHook, stepSill, hlBezel, hlLens, tlBezel, tlLens, jackHousing, jackFoot);
    }
    makeStrutBetween('bullbar_top_rail', [-0.46 * S, L.beltlineY - 0.16 * S, L.length * 0.5 + 0.06 * S], [0.46 * S, L.beltlineY - 0.16 * S, L.length * 0.5 + 0.06 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('bullbar_mid_rail', [-0.46 * S, L.groundClearance + 0.48 * S, L.length * 0.5 + 0.07 * S], [0.46 * S, L.groundClearance + 0.48 * S, L.length * 0.5 + 0.07 * S], 0.022 * S, matTrim, { parent: chassisPivot });

    const fuelDrumGeo = makeLatheProfile([[0, -0.34 * S], [0.18 * S, -0.34 * S], [0.20 * S, -0.30 * S], [0.20 * S, 0.30 * S], [0.18 * S, 0.34 * S], [0, 0.34 * S]], 12);
    fuelDrumGeo.rotateX(Math.PI * 0.5);
    const fuelDrum = makeMesh('side_fuel_drum_r', fuelDrumGeo, matTrim);
    fuelDrum.position.set(-(L.width * 0.46), L.groundClearance + 0.22 * S, L.doorRearZ - 0.18 * S);
    fuelDrumGeo.dispose();
    const batteryBox = makeMesh('side_battery_locker_l', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.36 * S, 0.62 * S, 0.02 * S, 2, 2.4)), matTrim);
    batteryBox.position.set(L.width * 0.44, L.groundClearance + 0.22 * S, L.doorRearZ - 0.18 * S);
    chassisPivot.add(fuelDrum, batteryBox);

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.18 * S,
        rearBotZ: L.doorRearZ - 0.10 * S,
        rearTopZ: L.doorRearZ - 0.06 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh,
            doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const roofRack = makeMesh('cab_roof_rack', makeRecessedPanel(L.width * 0.72, 0.08 * S, 0.68 * S, 0.05 * S, 0.04 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    roofRack.position.set(0, L.roofY + 0.04 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S);
    const beaconBase = makeMesh('cab_beacon_base', makeRoundedBox(0.56 * S, 0.05 * S, 0.16 * S, 0.012 * S, 1, 2.4), matTrim);
    beaconBase.position.set(0, L.roofY + 0.045 * S, L.doorFrontZ - 0.24 * S);
    const beaconLens = makeMesh('cab_beacon_lens', makeRoundedBox(0.46 * S, 0.08 * S, 0.12 * S, 0.018 * S, 2, 2.4), matBeacon, false);
    beaconLens.position.set(0, L.roofY + 0.095 * S, L.doorFrontZ - 0.24 * S);
    chassisPivot.add(roofRack, beaconBase, beaconLens);

    makeStrutBetween('exhaust_stack_r', [-(L.width * 0.48), L.groundClearance + 0.36 * S, L.doorRearZ - 0.12 * S], [-(L.width * 0.48), L.roofY + 0.18 * S, L.doorRearZ - 0.12 * S], 0.045 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('comms_whip_antenna_l', [L.width * 0.38, L.roofY - 0.02 * S, L.doorRearZ - 0.02 * S], [L.width * 0.42, L.roofY + 0.85 * S, L.doorRearZ - 0.08 * S], [0.018 * S, 0.008 * S], matTrim, { parent: chassisPivot });

    const shelterBox = markNamedPart(makeMesh(
        'radar_equipment_shelter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW, L.shelterH, L.shelterLen, 0.04 * S, 2, 2.4)),
        matShelter
    ));
    shelterBox.position.set(0, L.beltlineY + L.shelterH * 0.5 - 0.02 * S, L.shelterCenterZ);
    chassisPivot.add(shelterBox);

    const shelterRoofTrim = makeMesh('shelter_roof_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW * 0.96, 0.07 * S, L.shelterLen * 0.96, 0.02 * S, 2, 2.4)), matTrim);
    shelterRoofTrim.position.set(0, L.shelterTopY + 0.025 * S, L.shelterCenterZ);
    chassisPivot.add(shelterRoofTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(
            `shelter_louver_${tag}`,
            makeRecessedPanel(0.08 * S, 0.42 * S, 0.68 * S, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        louver.position.set(sgn * (L.shelterW * 0.5 - 0.01 * S), L.beltlineY + L.shelterH * 0.52, L.shelterRearZ + 0.56 * S);
        chassisPivot.add(louver);

        mountSurfaceDecal(`shelter_livery_${tag}`, shelterBox, matSideDecal, [0.96 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S,
            offsetUV: [sgn > 0 ? -0.34 * S : 0.34 * S, 0.02 * S]
        });
    }

    const cableReelGeo = makeLatheProfile([[0, -0.07 * S], [0.22 * S, -0.07 * S], [0.22 * S, -0.04 * S], [0.13 * S, -0.04 * S], [0.13 * S, 0.04 * S], [0.22 * S, 0.04 * S], [0.22 * S, 0.07 * S], [0, 0.07 * S]], 12);
    cableReelGeo.rotateZ(-Math.PI * 0.5);
    const cableReel = makeMesh('shelter_cable_reel_l', cableReelGeo, matTrim);
    cableReel.position.set(L.shelterW * 0.5 + 0.06 * S, L.beltlineY + 0.36 * S, L.shelterFrontZ - 0.36 * S);
    cableReelGeo.dispose();
    chassisPivot.add(cableReel);

    const rearHatch = makeMesh('shelter_rear_hatch', makeRecessedPanel(0.84 * S, 0.72 * S, 0.08 * S, 0.036 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    rearHatch.position.set(0.18 * S, L.beltlineY + L.shelterH * 0.48, L.shelterRearZ - 0.01 * S);
    const rearStatusLed = makeMesh('shelter_rear_status_led', makeRoundedBox(0.14 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.4), matBeacon, false);
    rearStatusLed.position.set(0.18 * S, L.beltlineY + L.shelterH * 0.88, L.shelterRearZ - 0.02 * S);
    chassisPivot.add(rearHatch, rearStatusLed);

    for (const xOff of [-0.68 * S, -0.38 * S]) {
        makeStrutBetween(`rear_ladder_rail_${xOff > -0.5 ? 'in' : 'out'}`, [xOff, L.groundClearance + 0.24 * S, L.shelterRearZ - 0.08 * S], [xOff, L.shelterTopY + 0.08 * S, L.shelterRearZ - 0.08 * S], 0.018 * S, matSteel, { parent: chassisPivot });
    }
    for (let i = 0; i < 4; i++) {
        const yRung = L.groundClearance + (0.42 + i * 0.36) * S;
        makeStrutBetween(`rear_ladder_rung_${i + 1}`, [-0.68 * S, yRung, L.shelterRearZ - 0.08 * S], [-0.38 * S, yRung, L.shelterRearZ - 0.08 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    }

    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.44 * S, 0.14 * S], [0.34 * S, 0.20 * S], [0, 0.20 * S]
    ], 14);
    const radarPedestal = makeMesh('radar_mast_pedestal', pedestalGeo, matTrim);
    radarPedestal.position.set(0, L.shelterTopY + 0.02 * S, L.radarZ);
    pedestalGeo.dispose();
    chassisPivot.add(radarPedestal);

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.shelterTopY + 0.16 * S, L.radarZ - 0.26 * S], {
        role: 'radar_mast_lift', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.72, 0, 0] });

    const mastArm = makeMesh('radar_mast_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.mastLen, 0.24 * S, 0.025 * S, 2, 2.4)), matTrim);
    mastArm.position.set(0, L.mastLen * 0.5, 0.14 * S);
    mastArm.rotation.x = 0.26;
    const mastCradle = makeMesh('radar_mast_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.02 * S, 2, 2.4)), matSteel);
    mastCradle.position.set(0, L.mastLen + 0.02 * S, 0.26 * S);
    boomHost.add(mastArm, mastCradle);

    buildTelescopingPiston(
        'radar_lift_piston',
        chassisPivot, [0, L.shelterTopY + 0.14 * S, L.radarZ + 0.34 * S],
        boomHost, [0, L.mastLen * 0.62, 0.22 * S],
        [0.048 * S, 0.030 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', boomHost, [0, L.mastLen + 0.12 * S, 0.26 * S], {
        role: 'radar_slew', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.30 * S, 0], [0.32 * S, 0.08 * S], [0.28 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const slewRing = makeMesh('radar_slew_ring', slewRingGeo, matSteel);
    slewRingGeo.dispose();
    const yokeBase = makeMesh('radar_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.12 * S, 0.38 * S, 0.02 * S, 2, 2.4)), matTrim);
    yokeBase.position.set(0, 0.20 * S, 0);
    turretPivot.add(slewRing, yokeBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`radar_yoke_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.36 * S, 0.28 * S, 0.018 * S, 2, 2.4)), matTrim);
        cheek.position.set(sgn * 0.28 * S, 0.36 * S, 0);
        turretPivot.add(cheek);
    }

    const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', turretPivot, [0, 0.48 * S, 0], {
        role: 'radar_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 15] }
    }));
    const radarDishHost = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', { rot: [-0.14 - openAmount * 0.12, 0, 0] });

    const dishBackplate = makeMesh('radar_dish_backing', bakeConvexEdgeHighlight(makeRoundedBox(L.dishW * 0.92, L.dishH * 0.86, 0.14 * S, 0.024 * S, 2, 2.4)), matTrim);
    dishBackplate.position.set(0, 0.10 * S, -0.06 * S);
    const dishFaceGeo = makeCurvedPatch(L.dishW, L.dishH, 0.07 * S, 0.28, 0.12, { segX: 12, segY: 8, oval: 0.16 });
    const dishFace = markNamedPart(makeMesh('radar_phased_array', dishFaceGeo, matDish));
    dishFace.position.set(0, 0.10 * S, 0.04 * S);
    dishFaceGeo.dispose();

    const feedPod = makeMesh('radar_feed_horn', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matSteel);
    feedPod.position.set(0, 0.10 * S, 0.34 * S);
    const radarBeacon = makeMesh('radar_top_beacon', makeRoundedBox(0.18 * S, 0.06 * S, 0.09 * S, 0.014 * S, 1, 2.4), matBeacon, false);
    radarBeacon.position.set(0, L.dishH * 0.5 + 0.12 * S, 0.0);
    radarDishHost.add(dishBackplate, dishFace, feedPod, radarBeacon);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`radar_feed_strut_${tag}`, [sgn * 0.38 * S, 0.06 * S, 0.04 * S], [sgn * 0.08 * S, 0.10 * S, 0.32 * S], 0.018 * S, matSteel, { parent: radarDishHost });
        const counterweight = makeMesh(`radar_counterweight_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.28 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matBody);
        counterweight.position.set(sgn * 0.44 * S, 0.04 * S, -0.18 * S);
        radarDishHost.add(counterweight);
    }

    mountSurfaceDecal('radar_array_grid_decal', dishFace, matDishDecal, [L.dishW * 0.86, L.dishH * 0.80], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.046 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleConfigs = [
        ['f', L.frontAxleZ, true],
        ...(L.is6x6 ? [['m', L.midAxleZ, false]] : []),
        ['r', L.rearAxleZ, false]
    ];

    for (const [axleTag, zPos, canSteer] of axleConfigs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.52 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('radar_emitter', radarDishHost, [0, 0.10 * S, 0.46 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('roof_cargo', chassisPivot, [0, L.roofY + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_radar_shelter', type: 'box', parentNode: chassisPivot,
        center: [0, L.beltlineY + L.shelterH * 0.5, L.shelterCenterZ],
        halfExtents: [L.shelterW * 0.5, L.shelterH * 0.5, L.shelterLen * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_radar_array', type: 'box', parentNode: turretPivot,
        center: [0, 0.58 * S, 0.05 * S],
        halfExtents: [L.dishW * 0.5, L.dishH * 0.5, 0.28 * S],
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
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}