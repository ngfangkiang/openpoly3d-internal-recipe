// Asset: mobile_command_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Hero 6x6/4x4 armored mobile command truck with openable cab doors, recessed rear comms alcove & rotating radar array.

export const meta = {
    id: 'mobile_command_truck',
    name: 'Mobile Command Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'radar_scanner'],
    sceneTags: ['vehicle', 'truck', 'military', 'command', 'radar', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'desert_sand', 'rescue_white', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.0, max: 6.4, step: 0.2 },
        axleCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '6x6 Tactical Command', values: { colorway: 'tactical_olive', accentColor: '', chassisLength: 5.8, axleCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Field Scout', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 5.0, axleCount: 2, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: '6x6 Deployed Ops', values: { colorway: 'rescue_white', accentColor: '#FF9E2C', chassisLength: 6.4, axleCount: 3, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Recon Rig', values: { colorway: 'night_ops', accentColor: '#00E5FF', chassisLength: 5.6, axleCount: 3, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '4x4 Open Command', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 5.4, axleCount: 2, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_recon_humvee', 'portable_radar_trailer', 'tactical_comms_bunker', 'field_command_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'desert_sand', 'rescue_white', 'night_ops'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.0, 6.4, 5.8);
    const axleCount = clampInt(options.axleCount, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { body: '#4D5D46', armor: '#384434', trim: '#25292E', rim: '#5A6158', caliper: '#D4A24C', dish: '#D8DED4', beacon: '#FF9E2C', stripe: '#D4A24C' },
        desert_sand: { body: '#C8B088', armor: '#9E8762', trim: '#2B2825', rim: '#7C705C', caliper: '#C93B4B', dish: '#EAE3D2', beacon: '#FF9E2C', stripe: '#3A3228' },
        rescue_white: { body: '#EBF0F5', armor: '#C93B4B', trim: '#262C34', rim: '#B8C4D0', caliper: '#C93B4B', dish: '#F4F7FA', beacon: '#FF9E2C', stripe: '#C93B4B' },
        night_ops: { body: '#2C333D', armor: '#1E242C', trim: '#161A20', rim: '#4E5866', caliper: '#00E5FF', dish: '#4A5564', beacon: '#00E5FF', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const lenS = chassisLength * S;
    const halfL = lenS * 0.5;
    const rWheel = 0.48 * S;
    const rearAxleZ = -halfL + 0.92 * S;
    const cabRearZ = halfL - 1.78 * S;
    const shelterFrontZ = cabRearZ - 0.14 * S;
    const shelterRearZ = -halfL + 0.08 * S;

    const L = strictLayout({
        S,
        length: lenS,
        halfL,
        width: 2.24 * S,
        halfW: 1.12 * S,
        groundClearance: 0.38 * S,
        beltlineY: 1.38 * S,
        cabRoofY: 2.26 * S,
        shelterRoofY: 2.66 * S,
        rWheel,
        tireW: 0.34 * S,
        trackHalfW: 0.96 * S,
        frontAxleZ: halfL - 1.12 * S,
        rearAxleZ,
        midAxleZ: rearAxleZ + 1.16 * S,
        doorFrontZ: halfL - 0.68 * S,
        doorRearZ: halfL - 1.66 * S,
        doorBotY: rWheel * 2 + 0.08 * S,
        cabRearZ,
        shelterFrontZ,
        shelterRearZ,
        shelterLen: shelterFrontZ - shelterRearZ,
        shelterCenterZ: (shelterFrontZ + shelterRearZ) * 0.5,
        shelterW: 2.16 * S,
        shelterH: 2.66 * S - 1.34 * S,
        radarBaseZ: shelterRearZ + (shelterFrontZ - shelterRearZ) * 0.42,
        rDish: 0.54 * S,
        axleCount
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset });
    const matArmor = makeMat('mat_truck_armor', 'secondary_trim', { color: pal.armor, roughness: 0.58, metalness: 0.24, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'rubber' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', { color: '#9AA6B2', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDish = makeMat('mat_truck_dish', 'primary_surface', { color: pal.dish, roughness: 0.36, metalness: 0.18 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4DC', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4DC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('mat_truck_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, Math.floor(h * 0.68), w - 32, Math.floor(h * 0.12));
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CMD-01', 28, Math.floor(h * 0.48), w - 56);
        ctx.fillStyle = beaconHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('MOBILE TACTICAL OPS', 28, Math.floor(h * 0.62), w - 56);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

    const roofDecalMat = makeCanvasDecal('mat_truck_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F5F8';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('C-01', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.05 });

    const statusPanelDecal = makeCanvasDecal('mat_truck_status_ui', (ctx, w, h) => {
        ctx.fillStyle = '#111820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = beaconHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = beaconHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SATCOM LINK: ACTIVE', 24, 54, w - 48);
        ctx.fillStyle = '#56E39F';
        ctx.fillRect(24, 82, Math.floor((w - 48) * 0.72), 20);
        ctx.fillStyle = '#8FA4B8';
        ctx.font = '22px monospace';
        ctx.fillText('GRID 34.05N 118.24W', 24, 142, w - 48);
        ctx.fillText('PWR 98% // CH-04', 24, 184, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 0.95 : 0.2,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.2, nightEmissive: beaconHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_armor) matByName.mat_truck_armor.color.set(p.armor);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_dish) matByName.mat_truck_dish.color.set(p.dish);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.65);
        }
        if (matByName.mat_truck_status_ui) {
            setDayEmissive(matByName.mat_truck_status_ui, bx, 0.2);
            setNightEmissive(matByName.mat_truck_status_ui, bx, 0.95);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = [{ z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW }];
    if (L.axleCount === 3) {
        axleSpecs.push({ z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW });
    }
    axleSpecs.push({ z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW });

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.0, hoodLength: 0.56 * S, trunkLength: 0.20 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axleSpecs
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matArmor)));
    chassisGeo.dispose();

    // Heavy armored front bumper, bullbar, winch & recessed grille
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.30 * S, 0.025 * S, 2, smooth)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.halfL + 0.05 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.54, 0.42 * S, 0.10 * S, 0.032 * S, 0.055 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.54 * S, L.halfL - 0.01 * S);
    const winchDrumGeo = makeLatheProfile([[0, -0.18 * S], [0.095 * S, -0.18 * S], [0.095 * S, 0.18 * S], [0, 0.18 * S]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.24 * S, L.halfL + 0.14 * S);
    winchDrumGeo.dispose();
    chassisPivot.add(frontBumper, frontGrille, winchDrum);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.46 * S, L.groundClearance + 0.20 * S, L.halfL + 0.14 * S], [sgn * 0.42 * S, L.beltlineY - 0.14 * S, L.halfL + 0.16 * S], 0.028 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_${tag}`, [sgn * 0.42 * S, L.beltlineY - 0.22 * S, L.halfL + 0.16 * S], [sgn * 0.96 * S, L.beltlineY - 0.26 * S, L.halfL + 0.08 * S], 0.024 * S, matTrim, { parent: chassisPivot });
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.groundClearance + 0.46 * S, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.028 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, L.groundClearance + 0.46 * S, L.halfL + 0.018 * S);
        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.12 * S, 0.016 * S, 1, 2.4), matSteel);
        towHook.position.set(sgn * 0.56 * S, L.groundClearance + 0.12 * S, L.halfL + 0.20 * S);
        chassisPivot.add(hlBezel, hlLens, towHook);
    }
    makeStrutBetween('bullbar_top_rail', [-0.42 * S, L.beltlineY - 0.14 * S, L.halfL + 0.16 * S], [0.42 * S, L.beltlineY - 0.14 * S, L.halfL + 0.16 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('bullbar_mid_rail', [-0.44 * S, L.groundClearance + 0.52 * S, L.halfL + 0.15 * S], [0.44 * S, L.groundClearance + 0.52 * S, L.halfL + 0.15 * S], 0.022 * S, matTrim, { parent: chassisPivot });

    // Cab greenhouse, openable doors, side mirrors, sun visor & LHD interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.cabRoofY,
        cabinHalfW: L.halfW * 0.92, roofHalfW: L.halfW * 0.84,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.06 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance + 0.36 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatOffsetX: 0.44 * S, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    const cabVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.06 * S, 0.26 * S, 0.012 * S, 2, 2.5)), matArmor);
    cabVisor.position.set(0, L.cabRoofY - 0.02 * S, L.doorFrontZ - 0.14 * S);
    cabVisor.rotation.x = 0.24;
    chassisPivot.add(cabVisor);
    for (const mx of [-0.42 * S, 0, 0.42 * S]) {
        const marker = makeMesh(`cab_clearance_light_${mx < 0 ? 'r' : mx > 0 ? 'l' : 'c'}`, makeRoundedBox(0.11 * S, 0.045 * S, 0.07 * S, 0.010 * S, 1, 2.5), matBeacon, false);
        marker.position.set(mx, L.cabRoofY + 0.03 * S, L.doorFrontZ - 0.28 * S);
        chassisPivot.add(marker);
    }

    // Armored rear command shelter module
    const shelterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW, L.shelterH, L.shelterLen, 0.065 * S, 2, smooth));
    const shelterBody = markNamedPart(makeMesh('command_shelter_body', shelterGeo, matBody));
    shelterBody.position.set(0, L.beltlineY - 0.04 * S + L.shelterH * 0.5, L.shelterCenterZ);
    chassisPivot.add(shelterBody);

    const roofCrown = makeMesh('shelter_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW * 0.90, 0.08 * S, L.shelterLen * 0.92, 0.024 * S, 2, smooth)), matArmor);
    roofCrown.position.set(0, L.shelterRoofY + 0.035 * S, L.shelterCenterZ);
    chassisPivot.add(roofCrown);

    // Side armored windows, underbody storage lockers & 512px tactical liveries
    const winZ = L.shelterFrontZ - L.shelterLen * 0.30;
    const midTankZ = L.axleCount === 3 ? (L.frontAxleZ + L.midAxleZ) * 0.5 : (L.frontAxleZ + L.rearAxleZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWinFrame = makeMesh(`shelter_window_frame_${tag}`, makeRecessedPanel(0.08 * S, 0.38 * S, 0.72 * S, 0.035 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideWinFrame.position.set(sgn * (L.shelterW * 0.5 - 0.01 * S), L.beltlineY + 0.78 * S, winZ);
        const sideWinGlass = makeMesh(`shelter_window_glass_${tag}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.62 * S, 0.006 * S, 1, 2.5), matGlass, false);
        sideWinGlass.position.set(sgn * (L.shelterW * 0.5 + 0.008 * S), L.beltlineY + 0.78 * S, winZ);

        const storageBox = makeMesh(`underbody_locker_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.88 * S, 0.022 * S, 2, 2.5)), matArmor);
        storageBox.position.set(sgn * (L.halfW - 0.18 * S), L.groundClearance + 0.26 * S, midTankZ);

        const cornerPost = makeMesh(`shelter_corner_bumper_${tag}`, makeRoundedBox(0.09 * S, L.shelterH * 0.94, 0.12 * S, 0.018 * S, 1, 2.4), matTrim);
        cornerPost.position.set(sgn * (L.shelterW * 0.5 - 0.01 * S), L.beltlineY - 0.04 * S + L.shelterH * 0.5, L.shelterRearZ + 0.06 * S);
        chassisPivot.add(sideWinFrame, sideWinGlass, storageBox, cornerPost);

        mountSurfaceDecal(`livery_side_${tag}`, shelterBody, sideDecalMat, [1.28 * S, 0.52 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [sgn > 0 ? 0.22 * S : -0.22 * S, -0.20 * S]
        });
    }

    // Hero Asymmetry: Left (+X) rear ladder + comms mast; Right (-X) HVAC condenser + tactical status UI bay
    const ladderX = L.shelterW * 0.5 + 0.055 * S;
    const ladderZ1 = L.shelterRearZ + 0.26 * S;
    const ladderZ2 = L.shelterRearZ + 0.60 * S;
    makeStrutBetween('side_ladder_rail_a', [ladderX, L.groundClearance + 0.28 * S, ladderZ1], [ladderX, L.shelterRoofY + 0.18 * S, ladderZ1], 0.018 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('side_ladder_rail_b', [ladderX, L.groundClearance + 0.28 * S, ladderZ2], [ladderX, L.shelterRoofY + 0.18 * S, ladderZ2], 0.018 * S, matSteel, { parent: chassisPivot });
    for (let i = 0; i < 6; i++) {
        const ry = L.groundClearance + (0.48 + i * 0.34) * S;
        makeStrutBetween(`side_ladder_rung_${i}`, [ladderX, ry, ladderZ1], [ladderX, ry, ladderZ2], 0.014 * S, matSteel, { parent: chassisPivot });
    }
    const mastGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.55 * S], [0.032 * S, 0.58 * S], [0.032 * S, 1.35 * S], [0.018 * S, 1.38 * S], [0.018 * S, 1.95 * S], [0, 1.98 * S]], 10);
    const commsMast = makeMesh('telescopic_comms_mast', mastGeo, matSteel);
    commsMast.position.set(L.shelterW * 0.5 + 0.05 * S, L.beltlineY + 0.10 * S, L.shelterFrontZ - 0.24 * S);
    mastGeo.dispose();
    chassisPivot.add(commsMast);

    const hvacUnit = makeMesh('right_hvac_condenser', makeRecessedPanel(0.18 * S, 0.54 * S, 0.68 * S, 0.036 * S, 0.05 * S, 0.010 * S, { upAxis: '-x' }), matArmor);
    hvacUnit.position.set(-L.shelterW * 0.5 - 0.07 * S, L.beltlineY + 0.86 * S, L.shelterFrontZ - 0.42 * S);
    const statusHousing = makeMesh('right_status_console_box', makeRecessedPanel(0.12 * S, 0.40 * S, 0.68 * S, 0.028 * S, 0.035 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    statusHousing.position.set(-L.shelterW * 0.5 - 0.04 * S, L.beltlineY + 0.26 * S, L.shelterRearZ + 0.68 * S);
    chassisPivot.add(hvacUnit, statusHousing);
    mountSurfaceDecal('right_status_screen', statusHousing, statusPanelDecal, [0.56 * S, 0.28 * S], {
        face: '-x', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.022 * S
    });

    // Rear recessed command vestibule alcove & hinged rear access door (BLIND_SEALED_DOOR compliant)
    const rearAlcove = makeMesh('rear_command_alcove', makeRecessedPanel(0.92 * S, 1.24 * S, 0.22 * S, 0.055 * S, 0.18 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    rearAlcove.position.set(0, L.beltlineY + 0.62 * S, L.shelterRearZ + 0.02 * S);
    chassisPivot.add(rearAlcove);

    const rearDoorPivot = markNamedPart(mountPivotAtLocal('rear_door_pivot', chassisPivot, [-0.42 * S, L.beltlineY + 0.62 * S, L.shelterRearZ - 0.07 * S], {
        role: 'rear_hatch_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 110] }, defaultOpenRatio: 0
    }));
    const rearDoorOffset = makeOffsetGroup(rearDoorPivot, 'rear_door_offset', { rot: [0, openAmount * 1.48, 0] });
    const rearDoorLeaf = makeMesh('rear_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 1.14 * S, 0.065 * S, 0.016 * S, 2, 2.5)), matArmor);
    rearDoorLeaf.position.set(0.41 * S, 0, 0);
    const rearDoorWin = makeMesh('rear_door_porthole', makeRoundedBox(0.36 * S, 0.30 * S, 0.076 * S, 0.012 * S, 1, 2.5), matGlass, false);
    rearDoorWin.position.set(0.41 * S, 0.24 * S, 0);
    const rearDoorHandle = makeMesh('rear_door_handle', makeRoundedBox(0.06 * S, 0.16 * S, 0.05 * S, 0.010 * S, 1, 2.4), matSteel);
    rearDoorHandle.position.set(0.72 * S, -0.04 * S, -0.045 * S);
    rearDoorOffset.add(rearDoorLeaf, rearDoorWin, rearDoorHandle);

    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.18 * S, 0.24 * S, 0.020 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.16 * S, -L.halfL + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTaillight, false);
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.16 * S, -L.halfL - 0.016 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Rooftop equipment: perimeter rails, front AC/comms pods, roof ID stencil & articulated radar array
    const roofTopY = L.shelterRoofY + 0.075 * S;
    const railTopY = roofTopY + 0.16 * S;
    const railHalfX = L.shelterW * 0.44;
    const railFrontZ = L.shelterFrontZ - 0.18 * S;
    const railRearZ = L.shelterRearZ + 0.18 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`roof_rail_${tag}`, [sgn * railHalfX, railTopY, railRearZ], [sgn * railHalfX, railTopY, railFrontZ], 0.018 * S, matTrim, { parent: chassisPivot });
        for (const [idx, rz] of [railRearZ, L.shelterCenterZ, railFrontZ].entries()) {
            makeStrutBetween(`roof_post_${tag}_${idx}`, [sgn * railHalfX, roofTopY - 0.02 * S, rz], [sgn * railHalfX, railTopY, rz], 0.018 * S, matTrim, { parent: chassisPivot });
        }
    }
    const roofAc = makeMesh('roof_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.22 * S, 0.64 * S, 0.030 * S, 2, 2.5)), matArmor);
    roofAc.position.set(0, roofTopY + 0.10 * S, L.shelterFrontZ - 0.56 * S);
    const roofBeaconBar = makeMesh('roof_strobe_beacon', makeRoundedBox(0.56 * S, 0.09 * S, 0.16 * S, 0.020 * S, 2, 2.5), matBeacon, false);
    roofBeaconBar.position.set(0, roofTopY + 0.23 * S, L.shelterFrontZ - 0.34 * S);
    chassisPivot.add(roofAc, roofBeaconBar);

    mountSurfaceDecal('roof_id_stencil', roofCrown, roofDecalMat, [0.96 * S, 0.48 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, L.shelterLen * 0.24]
    });

    // Articulated rotating & elevating roof radar dish (turret sweep clear of AC & antennas)
    const pedestalGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.24 * S, 0.14 * S], [0.18 * S, 0.22 * S], [0, 0.22 * S]], 14);
    const radarPedestal = makeMesh('radar_pedestal', pedestalGeo, matTrim);
    radarPedestal.position.set(0, roofTopY - 0.01 * S, L.radarBaseZ);
    pedestalGeo.dispose();
    chassisPivot.add(radarPedestal);

    const radarYawPivot = markNamedPart(mountPivotAtLocal('radar_yaw_pivot', chassisPivot, [0, roofTopY + 0.21 * S, L.radarBaseZ], {
        role: 'radar_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));
    const yokeBase = makeMesh('radar_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.28 * S, 0.022 * S, 2, 2.5)), matArmor);
    yokeBase.position.set(0, 0.06 * S, 0);
    radarYawPivot.add(yokeBase);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.34 * S, 0.18 * S, 0.014 * S, 1, 2.5), matSteel);
        cheek.position.set(sgn * 0.15 * S, 0.22 * S, 0);
        radarYawPivot.add(cheek);
    }

    const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', radarYawPivot, [0, 0.36 * S, 0], {
        role: 'radar_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }, defaultOpenRatio: 0
    }));
    const radarPitchOffset = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', { rot: [-(0.26 + openAmount * 0.52), 0, 0] });
    const dishGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.015 * S], [0.36 * S, 0.075 * S], [L.rDish, 0.18 * S],
        [L.rDish, 0.21 * S], [0.36 * S, 0.11 * S], [0.16 * S, 0.055 * S], [0, 0.04 * S]
    ], 18);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, 0.04 * S, 0.06 * S);
    dishGeo.dispose();

    const feedPodGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.02 * S], [0.045 * S, 0.11 * S], [0, 0.13 * S]], 10);
    feedPodGeo.rotateX(Math.PI * 0.5);
    const feedPod = makeMesh('radar_feed_horn', feedPodGeo, matBeacon, false);
    feedPod.position.set(0, 0.04 * S, 0.44 * S);
    feedPodGeo.dispose();
    radarPitchOffset.add(dishMesh, feedPod);

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        makeStrutBetween(
            `radar_feed_strut_${i}`,
            [Math.cos(ang) * L.rDish * 0.72, 0.04 * S + Math.sin(ang) * L.rDish * 0.72, 0.18 * S],
            [0, 0.04 * S, 0.44 * S],
            0.010 * S, matSteel, { parent: radarPitchOffset }
        );
    }

    // Wheels, steered front knuckles, axles & heavy fender flares
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.045 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleList = [['f', L.frontAxleZ, true]];
    if (L.axleCount === 3) axleList.push(['m', L.midAxleZ, false]);
    axleList.push(['r', L.rearAxleZ, false]);

    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.44 * S, L.groundClearance + 0.68 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, roofTopY + 0.02 * S, L.shelterRearZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('rear_entry', chassisPivot, [0, L.groundClearance + 0.24 * S, -L.halfL - 0.18 * S], [0, Math.PI, 0], { accepts: ['character_rider'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_command_shelter', type: 'box', parentNode: chassisPivot,
        center: [0, L.beltlineY + L.shelterH * 0.5, L.shelterCenterZ],
        halfExtents: [L.shelterW * 0.52, L.shelterH * 0.52, L.shelterLen * 0.52],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}