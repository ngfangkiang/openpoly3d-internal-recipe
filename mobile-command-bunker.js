// Asset: mobile_command_bunker | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Armored 6x6 Mobile Command Bunker with articulated cab doors, rear command ramp, and rotating tactical radar array.
// Spec: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Align: auto-bottom (+Z forward)

export const meta = {
    id: 'mobile_command_bunker',
    name: 'Mobile Command Bunker',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'radar_command', 'deployable_bunker'],
    sceneTags: ['vehicle', 'military', 'bunker', 'command', 'tactical', 'armored', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.4, max: 5.2, step: 0.2 },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Command 6x6', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.8, hasRadarArray: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Bunker', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 4.4, hasRadarArray: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Deployed Heavy HQ', values: { colorway: 'olive_drab', accentColor: '#FF9E2C', chassisLength: 5.2, hasRadarArray: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Command', values: { colorway: 'arctic_tactical', accentColor: '#00E5FF', chassisLength: 5.0, hasRadarArray: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Low-Profile', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.6, hasRadarArray: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_radar_trailer', 'armored_recon_buggy', 'field_comms_tower', 'modular_sandbag_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_tactical'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.4, 5.2, 4.8);
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRadarArray, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4A5D3F', armor: '#384630', trim: '#252A2E', rim: '#5A6354', caliper: '#D4A24C', light: '#00E5FF', decalBg: '#2F3B28', decalFg: '#E2D4A8' },
        desert_sand: { body: '#C2A878', armor: '#9C8359', trim: '#2E2A26', rim: '#7D6E55', caliper: '#C93B4B', light: '#FF9E2C', decalBg: '#7A6542', decalFg: '#FFF6E5' },
        arctic_tactical: { body: '#CBD5DF', armor: '#8A99A8', trim: '#232A33', rim: '#6C7886', caliper: '#2F6FD6', light: '#00E5FF', decalBg: '#3A4654', decalFg: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenM = chassisLength * S;
    const frontAxleZ = lenM * 0.36;
    const rearAxleZ = -lenM * 0.37;
    const midAxleZ = rearAxleZ + 1.06 * S;
    const doorFrontZ = frontAxleZ - 0.56 * S;
    const doorRearZ = doorFrontZ - 0.84 * S;
    const bunkerFrontZ = doorRearZ - 0.06 * S;
    const bunkerRearZ = -lenM * 0.47;

    const L = strictLayout({
        S,
        length: lenM,
        width: 2.22 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.12 * S,
        doorBotY: 0.48 * S,
        roofY: 1.94 * S,
        bunkerRoofY: 2.12 * S,
        rWheel: 0.44 * S,
        tireW: 0.32 * S,
        trackHalfW: 0.96 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        doorFrontZ,
        doorRearZ,
        bunkerFrontZ,
        bunkerRearZ,
        bunkerLen: bunkerFrontZ - bunkerRearZ,
        bunkerCenterZ: (bunkerFrontZ + bunkerRearZ) * 0.5,
        bunkerW: 2.14 * S,
        hasRadarArray
    });

    const roughArmor = roleProfile?.roughnessLadder?.armorOrPaint ?? 0.56;
    const matBody = makeMat('mat_bunker_body', 'primary_surface', { color: pal.body, roughness: roughArmor, metalness: 0.14, microKind: 'panel_lines' });
    const matArmor = makeMat('mat_bunker_armor', 'secondary_trim', { color: pal.armor, roughness: 0.62, metalness: 0.18, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave' });
    const matTire = makeMat('mat_bunker_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bunker_rim', 'metal_hardware', { color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bunker_rotor', 'metal_hardware', { color: '#646C76', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bunker_caliper', 'metal_hardware', { color: pal.caliper, roughness: 0.28, metalness: 0.45, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', { color: '#9BA6B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', { color: '#6FB8D6', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matOptic = makeMat('mat_bunker_optic', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matAmber = makeMat('mat_bunker_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_bunker_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matSideDecal = makeCanvasDecal('mat_bunker_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(12, 18, w - 24, h - 36);
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 26, w - 40, h - 52);
        ctx.fillStyle = pal.decalFg;
        ctx.fillRect(36, 48, 42, h - 96);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(88, 48, 12, h - 96);
        ctx.fillStyle = pal.decalFg;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CMD-04', 118, h * 0.40, w - 150);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MOBILE BUNKER // HQ', 118, h * 0.68, w - 150);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.08 });

    const matRoofDecal = makeCanvasDecal('mat_bunker_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.decalFg;
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HQ-04', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bunker_body) matByName.mat_bunker_body.color.set(p.body);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_rim) matByName.mat_bunker_rim.color.set(p.rim);
        if (matByName.mat_bunker_caliper) matByName.mat_bunker_caliper.color.set(p.caliper);
        if (matByName.mat_bunker_optic) {
            matByName.mat_bunker_optic.color.set(lx);
            setDayEmissive(matByName.mat_bunker_optic, lx, 0.28);
            setNightEmissive(matByName.mat_bunker_optic, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Lower Armored Hull with 6x6 Wheel Arch Cutouts
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.length * 0.24,
        trunkLength: 0.12 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('bunker_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // 2. Front Heavy Bullbar, Armored Grille, Skid Plate & Winch
    const frontZ = L.length * 0.5;
    const bullbar = makeMesh('front_bullbar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.26 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matTrim);
    bullbar.position.set(0, L.groundClearance + 0.16 * S, frontZ + 0.04 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.66, 0.08 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matSteel);
    skidPlate.position.set(0, L.groundClearance - 0.01 * S, frontZ - 0.08 * S);
    skidPlate.rotation.x = 0.28;
    const grille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.32 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.44 * S, frontZ - 0.01 * S);
    chassisPivot.add(bullbar, skidPlate, grille);

    const winchGeo = makeLatheProfile([[0, -0.18 * S], [0.095 * S, -0.18 * S], [0.095 * S, -0.14 * S], [0.068 * S, -0.14 * S], [0.068 * S, 0.14 * S], [0.095 * S, 0.14 * S], [0.095 * S, 0.18 * S], [0, 0.18 * S]], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchGeo, matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.18 * S, frontZ + 0.14 * S);
    chassisPivot.add(winchDrum);
    winchGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brushBar = makeMesh(`bullbar_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.34 * S, 0.12 * S, 0.018 * S, 2, 2.4)), matTrim);
        brushBar.position.set(sgn * L.width * 0.34, L.groundClearance + 0.38 * S, frontZ + 0.09 * S);
        const towHook = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.12 * S, 0.016 * S, 1, 2.4), matSteel);
        towHook.position.set(sgn * 0.46 * S, L.groundClearance + 0.12 * S, frontZ + 0.16 * S);
        const stepRail = makeMesh(`side_step_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.07 * S, 0.88 * S, 0.014 * S, 2, 2.4)), matTrim);
        stepRail.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(brushBar, towHook, stepRail);
    }

    // 3. Forward Armored Command Cab (Greenhouse + Openable Doors + Mirrors + Interior)
    const gh = buildVehicleGreenhouse('bunker_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ + 0.10 * S,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.doorRearZ - 0.04 * S,
        rearTopZ: L.doorRearZ - 0.04 * S,
        roofThick: 0.10 * S,
        pillarRadius: 0.052 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matTrim, glass: matGlass });

    const browVisor = makeMesh('cab_blast_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.085 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matArmor);
    browVisor.position.set(0, L.roofY - 0.02 * S, L.doorFrontZ - 0.16 * S);
    browVisor.rotation.x = 0.22;
    chassisPivot.add(browVisor);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.04 * S, hudColor: lightHex
    }, { trim: matTrim });

    // 4. Rear Armored Command Bunker Superstructure (Sloped Walls + Side Visors + Asymmetric Gear)
    const bunkerH = L.bunkerRoofY - L.beltlineY;
    const bunkerMain = markNamedPart(makeMesh(
        'bunker_command_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, bunkerH, L.bunkerLen, 0.06 * S, { segments: 2, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom' })),
        matBody
    ));
    bunkerMain.position.set(0, L.beltlineY + bunkerH * 0.5 - 0.02 * S, L.bunkerCenterZ);
    chassisPivot.add(bunkerMain);

    const bunkerRoofCap = makeMesh(
        'bunker_roof_armor_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.86, 0.10 * S, L.bunkerLen * 0.94, 0.025 * S, 2, 2.35)),
        matArmor
    );
    bunkerRoofCap.position.set(0, L.bunkerRoofY + 0.02 * S, L.bunkerCenterZ);
    chassisPivot.add(bunkerRoofCap);

    // Side Observation Slits, Reactive Armor Skirts & Tactical Liveries
    const slitLen = L.bunkerLen * 0.42;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideX = sgn * (L.bunkerW * 0.48);
        const visorFrame = makeMesh(
            `bunker_side_visor_${tag}`,
            makeRecessedPanel(0.08 * S, 0.24 * S, slitLen, 0.03 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        visorFrame.position.set(sideX, L.beltlineY + bunkerH * 0.66, L.bunkerCenterZ + L.bunkerLen * 0.12);
        const visorGlass = makeMesh(
            `bunker_side_glass_${tag}`,
            makeRoundedBox(0.025 * S, 0.14 * S, slitLen - 0.08 * S, 0.006 * S, 1, 2.6),
            matOptic,
            false
        );
        visorGlass.position.set(sideX + sgn * 0.018 * S, L.beltlineY + bunkerH * 0.66, L.bunkerCenterZ + L.bunkerLen * 0.12);

        const armorSkirt = makeMesh(
            `bunker_side_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.34 * S, L.bunkerLen * 0.78, 0.016 * S, 2, 2.4)),
            matArmor
        );
        armorSkirt.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.beltlineY - 0.04 * S, L.bunkerCenterZ);
        chassisPivot.add(visorFrame, visorGlass, armorSkirt);

        mountSurfaceDecal(`livery_bunker_${tag}`, bunkerMain, matSideDecal, [L.bunkerLen * 0.44, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.006 * S,
            offsetUV: [0, -0.14 * S],
            conformToSurface: 'auto',
            parent: chassisPivot
        });
    }

    // Hero Asymmetry: Left (+X) Tactical HVAC/Generator Pack & Right (-X) Armored Fuel/Comms Canister Rack
    const hvacPack = makeMesh(
        'bunker_left_hvac_pack',
        makeRecessedPanel(0.22 * S, 0.48 * S, 0.68 * S, 0.036 * S, 0.05 * S, 0.012 * S, { upAxis: '+x' }),
        matArmor
    );
    hvacPack.position.set(L.bunkerW * 0.49 + 0.06 * S, L.beltlineY + bunkerH * 0.50, L.bunkerRearZ + 0.56 * S);
    chassisPivot.add(hvacPack);

    const rackFrame = makeMesh('bunker_right_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.42 * S, 0.64 * S, 0.018 * S, 2, 2.4)), matTrim);
    rackFrame.position.set(-(L.bunkerW * 0.49 + 0.04 * S), L.beltlineY + bunkerH * 0.46, L.bunkerRearZ + 0.54 * S);
    chassisPivot.add(rackFrame);

    const canGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.082 * S, 0.03 * S], [0.082 * S, 0.34 * S], [0.064 * S, 0.38 * S], [0, 0.38 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const can = makeMesh(`bunker_comms_canister_${i + 1}`, canGeo, i === 1 ? matSteel : matArmor);
        can.position.set(-(L.bunkerW * 0.49 + 0.08 * S), L.beltlineY + bunkerH * 0.28, L.bunkerRearZ + 0.36 * S + i * 0.18 * S);
        chassisPivot.add(can);
    }
    canGeo.dispose();

    // 5. Rear Heavy Bumper + Articulated Command Access Ramp (Opens with openAmount)
    const rearZ = -L.length * 0.5;
    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.20 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, rearZ - 0.02 * S);
    chassisPivot.add(rearBumper);

    const rearVestibule = makeMesh('rear_ramp_vestibule', makeRecessedPanel(1.12 * S, 1.18 * S, 0.16 * S, 0.05 * S, 0.12 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    rearVestibule.position.set(0, L.groundClearance + 0.84 * S, L.bunkerRearZ + 0.02 * S);
    chassisPivot.add(rearVestibule);

    const rearRampPivot = markNamedPart(mountPivotAtLocal('rear_ramp_pivot', chassisPivot, [0, L.groundClearance + 0.28 * S, L.bunkerRearZ - 0.04 * S], {
        role: 'cargo_ramp', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const rearRampOffset = makeOffsetGroup(rearRampPivot, 'rear_ramp_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const rearRampDoor = makeMesh('rear_command_ramp', bakeConvexEdgeHighlight(makeRoundedBox(1.04 * S, 1.10 * S, 0.09 * S, 0.02 * S, 2, 2.4)), matArmor);
    rearRampDoor.position.set(0, 0.55 * S, -0.02 * S);
    const rampHandle = makeMesh('rear_ramp_latch', makeRoundedBox(0.28 * S, 0.07 * S, 0.06 * S, 0.012 * S, 1, 2.4), matSteel);
    rampHandle.position.set(0, 0.92 * S, -0.08 * S);
    rearRampOffset.add(rearRampDoor, rampHandle);

    // 6. Roof Equipment: Armored Hatch, HVAC Louver, Whip Antenna & Radar Array (Structure Knob)
    const roofHatchPivot = markNamedPart(mountPivotAtLocal('roof_hatch_pivot', chassisPivot, [0, L.bunkerRoofY + 0.07 * S, L.bunkerFrontZ - 0.42 * S], {
        role: 'roof_hatch', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const roofHatchOffset = makeOffsetGroup(roofHatchPivot, 'roof_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const roofHatchLid = makeMesh('roof_command_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.07 * S, 0.58 * S, 0.018 * S, 2, 2.4)), matArmor);
    roofHatchLid.position.set(0, 0.02 * S, 0.26 * S);
    roofHatchOffset.add(roofHatchLid);

    const roofAcUnit = makeMesh('roof_ac_condenser', makeRecessedPanel(0.76 * S, 0.14 * S, 0.52 * S, 0.04 * S, 0.05 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    roofAcUnit.position.set(-0.36 * S, L.bunkerRoofY + 0.12 * S, L.bunkerRearZ + 0.42 * S);
    chassisPivot.add(roofAcUnit);

    const whipBase = makeMesh('whip_antenna_base', makeRoundedBox(0.10 * S, 0.12 * S, 0.10 * S, 0.016 * S, 1, 2.4), matTrim);
    whipBase.position.set(-L.bunkerW * 0.38, L.bunkerRoofY + 0.08 * S, L.bunkerRearZ + 0.18 * S);
    chassisPivot.add(whipBase);
    makeStrutBetween('whip_antenna_mast', [-L.bunkerW * 0.38, L.bunkerRoofY + 0.12 * S, L.bunkerRearZ + 0.18 * S], [-L.bunkerW * 0.40, L.bunkerRoofY + 1.18 * S, L.bunkerRearZ + 0.06 * S], [0.018 * S, 0.007 * S], matSteel, { parent: chassisPivot });

    if (L.hasRadarArray) {
        const radarZ = L.bunkerCenterZ - 0.16 * S;
        const radarBaseY = L.bunkerRoofY + 0.07 * S;
        const radarBase = makeMesh('radar_pedestal_base', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.56 * S, 0.025 * S, 2, 2.4)), matTrim);
        radarBase.position.set(0.18 * S, radarBaseY + 0.06 * S, radarZ);
        chassisPivot.add(radarBase);

        const radarYawPivot = markNamedPart(mountPivotAtLocal('radar_yaw_pivot', chassisPivot, [0.18 * S, radarBaseY + 0.14 * S, radarZ], {
            role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'y' }
        }));
        const turretBox = makeMesh('radar_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.34 * S, 0.024 * S, 2, 2.4)), matArmor);
        turretBox.position.set(0, 0.12 * S, 0);
        radarYawPivot.add(turretBox);

        const radarPitchPivot = markNamedPart(mountPivotAtLocal('radar_pitch_pivot', radarYawPivot, [0, 0.24 * S, 0], {
            role: 'radar_pitch', axes: ['x'], limitsDeg: { x: [-40, 25] }, defaultOpenRatio: openAmount
        }));
        const radarPitchOffset = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', { rot: [-0.28 - openAmount * 0.35, 0, 0] });

        const rDish = 0.46 * S;
        const dishGeo = makeLatheProfile([
            [0, -0.05 * S], [rDish * 0.38, -0.04 * S], [rDish * 0.78, 0.02 * S], [rDish, 0.11 * S],
            [rDish * 0.96, 0.13 * S], [rDish * 0.72, 0.05 * S], [rDish * 0.32, 0.0], [0, -0.01 * S]
        ], 18);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = makeMesh('radar_parabolic_dish', dishGeo, matArmor);
        dishMesh.position.set(0, 0.28 * S, 0.04 * S);
        radarPitchOffset.add(dishMesh);
        dishGeo.dispose();

        const feedHead = makeMesh('radar_feedhorn_tip', makeRoundedBox(0.08 * S, 0.08 * S, 0.12 * S, 0.018 * S, 1, 2.5), matOptic, false);
        feedHead.position.set(0, 0.28 * S, 0.34 * S);
        radarPitchOffset.add(feedHead);
        for (const [fx, fy] of [[0, 0.28 * S + rDish * 0.72], [-rDish * 0.62, 0.28 * S - rDish * 0.36], [rDish * 0.62, 0.28 * S - rDish * 0.36]]) {
            makeStrutBetween('radar_feed_strut', [fx, fy, 0.08 * S], [0, 0.28 * S, 0.32 * S], 0.011 * S, matSteel, { parent: radarPitchOffset });
        }
    } else {
        const domeGeo = makeLatheProfile([[0, 0], [0.42 * S, 0], [0.40 * S, 0.08 * S], [0.28 * S, 0.18 * S], [0, 0.22 * S]], 16);
        const sensorDome = makeMesh('roof_lowprofile_radome', domeGeo, matArmor);
        sensorDome.position.set(0.14 * S, L.bunkerRoofY + 0.06 * S, L.bunkerCenterZ - 0.16 * S);
        chassisPivot.add(sensorDome);
        domeGeo.dispose();
    }

    mountSurfaceDecal('roof_unit_id_decal', bunkerRoofCap, matRoofDecal, [0.88 * S, 0.44 * S], {
        face: '+y',
        surfaceOffset: 0.006 * S,
        offsetUV: [0.34 * S, 0.58 * S],
        parent: chassisPivot
    });

    // 7. Front Armored Headlights, Cab Clearance Lights & Rear Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.46 * S, frontZ - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.09 * S, 0.024 * S, 0.01 * S, 1, 2.6), matOptic, false);
        hlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.46 * S, frontZ + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.80 * S, L.groundClearance + 0.44 * S, rearZ + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.08 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.80 * S, L.groundClearance + 0.44 * S, rearZ - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }
    for (let i = -1; i <= 1; i++) {
        const marker = makeMesh(`cab_clearance_light_${i + 2}`, makeRoundedBox(0.09 * S, 0.045 * S, 0.06 * S, 0.01 * S, 1, 2.6), matAmber, false);
        marker.position.set(i * 0.34 * S, L.roofY + 0.06 * S, L.doorFrontZ - 0.24 * S);
        chassisPivot.add(marker);
    }

    // 8. 6x6 Articulated Wheels, Steering Pivots, Axles & Armored Fender Flares
    const rFlare = L.rWheel + 0.06 * S;
    const flareGeo = new THREE.TorusGeometry(rFlare, 0.046 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axles = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axles) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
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

    // 9. Hardware Interface Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.38 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('pintle_mount', chassisPivot, [0, L.bunkerRoofY + 0.10 * S, L.bunkerFrontZ - 0.24 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.groundClearance + 0.34 * S, L.bunkerRearZ + 0.45 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_bunker_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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