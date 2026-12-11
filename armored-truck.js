// Asset: armored_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero-Stylized Armored Cash Truck
export const meta = {
    id: 'armored_truck',
    name: 'Armored Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'armored_vault'],
    sceneTags: ['vehicle', 'truck', 'armored', 'security', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bank_navy', options: ['bank_navy', 'tactical_slate', 'gold_bullion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        truckLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.8, max: 5.8, step: 0.2 },
        armorKit: { type: 'select', group: 'structure', default: 'heavy_ram', options: ['standard', 'heavy_ram', 'convoy_escort'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bank Navy Heavy', values: { colorway: 'bank_navy', accentColor: '', truckLength: 5.2, armorKit: 'heavy_ram', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Standard', values: { colorway: 'tactical_slate', accentColor: '', truckLength: 4.8, armorKit: 'standard', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Bullion Convoy Open', values: { colorway: 'gold_bullion', accentColor: '', truckLength: 5.8, armorKit: 'convoy_escort', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Tactical', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', truckLength: 5.4, armorKit: 'heavy_ram', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Convoy Escort Open', values: { colorway: 'gold_bullion', accentColor: '#FF9E2C', truckLength: 5.2, armorKit: 'convoy_escort', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_bank_vault_prop', 'tactical_security_barrier', 'city_asphalt_road_straight', 'vinyl_security_guard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bank_navy', 'tactical_slate', 'gold_bullion'], 'bank_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const truckLength = clamp(options.truckLength, 4.8, 5.8, 5.2);
    const armorKit = pick(options.armorKit, ['standard', 'heavy_ram', 'convoy_escort'], 'heavy_ram');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, truckLength, armorKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bank_navy: { body: '#273B59', armor: '#384B66', trim: '#232830', stripe: '#D4A24C', rim: '#B8C4D0', caliper: '#D4A24C', light: '#00E5FF', beacon: '#FF9E2C' },
        tactical_slate: { body: '#3C444F', armor: '#2D333B', trim: '#1C2026', stripe: '#7A8694', rim: '#8C96A4', caliper: '#E63946', light: '#00E5FF', beacon: '#3B82F6' },
        gold_bullion: { body: '#E8EDF2', armor: '#2B3544', trim: '#22272F', stripe: '#D4A24C', rim: '#D4A24C', caliper: '#C93B4B', light: '#FF9E2C', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.bank_navy;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const hasBullbar = armorKit === 'heavy_ram' || armorKit === 'convoy_escort';
    const hasEscortRack = armorKit === 'convoy_escort';
    const lenScaled = truckLength * S;
    const frontAxleZVal = lenScaled * 0.32;
    const rWheelVal = 0.48 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.14 * S;
    const doorRearZVal = doorFrontZVal - 0.92 * S;
    const vaultFrontZVal = doorRearZVal - 0.05 * S;
    const vaultRearZVal = -lenScaled * 0.5 + 0.04 * S;

    const L = strictLayout({
        S,
        length: lenScaled,
        width: 2.16 * S,
        groundClearance: 0.30 * S,
        beltlineY: 1.18 * S,
        cabRoofY: 2.02 * S,
        vaultRoofY: 2.30 * S,
        rWheel: rWheelVal,
        tireW: 0.34 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: -lenScaled * 0.28,
        trackHalfW: 0.94 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.46 * S,
        vaultFrontZ: vaultFrontZVal,
        vaultRearZ: vaultRearZVal,
        vaultLen: vaultFrontZVal - vaultRearZVal,
        vaultH: 2.30 * S - 1.14 * S,
        vaultWallT: 0.13 * S,
        hasBullbar: hasBullbar ? 1 : 0,
        hasEscortRack: hasEscortRack ? 1 : 0
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.32, metalness: 0.22,
        hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_truck_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.46, metalness: 0.32, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_truck_interior', 'secondary_trim', {
        color: '#2B3038', roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: pal.stripe, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#EEF8FF', roughness: 0.12, metalness: 0.05,
        emissive: '#EEF8FF', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#EEF8FF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#EEF8FF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('decal_armored_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.68, w - 32, 22);
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(16, h * 0.68 + 26, w - 32, 7);

        ctx.save();
        ctx.translate(92, h * 0.38);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(0, -48);
        ctx.lineTo(40, -34);
        ctx.lineTo(34, 18);
        ctx.lineTo(0, 48);
        ctx.lineTo(-34, 18);
        ctx.lineTo(-40, -34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E2736';
        ctx.beginPath();
        ctx.moveTo(0, -36);
        ctx.lineTo(28, -25);
        ctx.lineTo(24, 12);
        ctx.lineTo(0, 34);
        ctx.lineTo(-24, 12);
        ctx.lineTo(-28, -25);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A7', 0, -2, 52);
        ctx.restore();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARMORED', 156, h * 0.28, 330);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('BULLION TRANSIT · 07', 156, h * 0.50, 330);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });

    const matRoofId = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-07', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.05 });

    const matPlate = makeCanvasDecal('decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARM-704', w * 0.5, h * 0.54, w - 32);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bank_navy;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_armor) matByName.mat_truck_armor.color.set(p.armor);
        if (matByName.mat_truck_brass) matByName.mat_truck_brass.color.set(p.stripe);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodLength: L.length * 0.5 - L.doorFrontZ,
        hoodSlopeDrop: 0.10 * S,
        trunkLength: 0.10 * S,
        trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.24 * S, 0.26 * S, 0.025 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.06 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.56, 0.44 * S, 0.09 * S, 0.036 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.52 * S, L.length * 0.5 - 0.01 * S);
    const hoodPowerBulge = makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.08 * S, (L.length * 0.5 - L.doorFrontZ) * 0.72, 0.018 * S, 2, 2.4)), matArmor);
    hoodPowerBulge.position.set(0, L.beltlineY - 0.015 * S, (L.length * 0.5 + L.doorFrontZ) * 0.5);
    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.20 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(frontBumper, frontGrille, hoodPowerBulge, rearBumper);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.48, 0.032 * S, 0.035 * S, 0.008 * S, 1, 2.6), matSteel);
        slat.position.set(0, L.groundClearance + (0.38 + i * 0.095) * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    if (hasBullbar) {
        const bullMain = makeMesh('bullbar_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.085 * S, 0.085 * S, 0.02 * S, 2, 2.4)), matSteel);
        bullMain.position.set(0, L.groundClearance + 0.62 * S, L.length * 0.5 + 0.17 * S);
        const bullLower = makeMesh('bullbar_lower_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.07 * S, 0.075 * S, 0.018 * S, 2, 2.4)), matSteel);
        bullLower.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 + 0.18 * S);
        const winchBox = makeMesh('front_winch_housing', makeRoundedBox(0.42 * S, 0.16 * S, 0.18 * S, 0.02 * S, 2, 2.5), matArmor);
        winchBox.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.5 + 0.12 * S);
        chassisPivot.add(bullMain, bullLower, winchBox);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`bullbar_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.52 * S, 0.12 * S, 0.016 * S, 2, 2.5)), matTrim);
            upright.position.set(sgn * 0.36 * S, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.14 * S);
            const guardWing = makeMesh(`bullbar_wing_${tag}`, makeRoundedBox(0.32 * S, 0.055 * S, 0.065 * S, 0.014 * S, 2, 2.4), matSteel);
            guardWing.position.set(sgn * 0.72 * S, L.groundClearance + 0.48 * S, L.length * 0.5 + 0.15 * S);
            chassisPivot.add(upright, guardWing);
        }
    }

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.47,
        roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.doorRearZ - 0.06 * S,
        rearTopZ: L.doorRearZ - 0.06 * S,
        roofThick: 0.09 * S,
        pillarRadius: 0.048 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const windshieldBrow = makeMesh('cab_armored_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.09 * S, 0.22 * S, 0.018 * S, 2, 2.4)), matArmor);
    windshieldBrow.position.set(0, L.cabRoofY - 0.02 * S, L.doorFrontZ - 0.18 * S);
    windshieldBrow.rotation.x = 0.24;
    chassisPivot.add(windshieldBrow);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh,
            doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass, accent: matBrass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });

        const stepBoard = makeMesh(`running_board_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.065 * S, 1.06 * S, 0.014 * S, 2, 2.5)), matTrim);
        stepBoard.position.set(sgn * (L.width * 0.5 + 0.06 * S), L.groundClearance + 0.04 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBoard);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: lightHex, partitionCage: true, roofY: L.cabRoofY,
        partitionZ: L.doorRearZ - 0.03 * S, cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matSteel });

    const vaultMidZ = (L.vaultFrontZ + L.vaultRearZ) * 0.5;
    const vaultCenterY = L.beltlineY - 0.04 * S + L.vaultH * 0.5;
    const vaultWallL = markNamedPart(makeMesh('vault_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.vaultWallT, L.vaultH, L.vaultLen, 0.022 * S, 2, 2.4)), matBody));
    vaultWallL.position.set(L.width * 0.5 - L.vaultWallT * 0.5, vaultCenterY, vaultMidZ);
    const vaultWallR = markNamedPart(makeMesh('vault_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.vaultWallT, L.vaultH, L.vaultLen, 0.022 * S, 2, 2.4)), matBody));
    vaultWallR.position.set(-(L.width * 0.5 - L.vaultWallT * 0.5), vaultCenterY, vaultMidZ);
    const vaultFrontWall = makeMesh('vault_bulkhead_front', bakeConvexEdgeHighlight(makeRoundedBox(L.width - L.vaultWallT * 1.4, L.vaultH, 0.14 * S, 0.02 * S, 2, 2.4)), matArmor);
    vaultFrontWall.position.set(0, vaultCenterY, L.vaultFrontZ - 0.06 * S);
    const vaultRoof = markNamedPart(makeMesh('vault_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.12 * S, L.vaultLen, 0.024 * S, 2, 2.4)), matArmor));
    vaultRoof.position.set(0, L.vaultRoofY - 0.04 * S, vaultMidZ);
    const vaultFloor = makeMesh('vault_interior_floor', makeRoundedBox(L.width - L.vaultWallT * 1.6, 0.08 * S, L.vaultLen - 0.12 * S, 0.01 * S, 1, 2.6), matInterior);
    vaultFloor.position.set(0, L.beltlineY - 0.06 * S, vaultMidZ);
    const vaultBrow = makeMesh('vault_front_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.28 * S, 0.36 * S, 0.03 * S, 2, 2.4)), matArmor);
    vaultBrow.position.set(0, L.cabRoofY + 0.12 * S, L.vaultFrontZ + 0.06 * S);
    vaultBrow.rotation.x = 0.42;
    chassisPivot.add(vaultWallL, vaultWallR, vaultFrontWall, vaultRoof, vaultFloor, vaultBrow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const safeBox = makeMesh(`vault_bullion_crate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.42 * S, 0.72 * S, 0.02 * S, 2, 2.5)), matBrass);
        safeBox.position.set(sgn * 0.46 * S, L.beltlineY + 0.18 * S, vaultMidZ - 0.12 * S);
        const portFrame = makeMesh(`vault_gunport_${tag}`, makeRecessedPanel(0.06 * S, 0.24 * S, 0.46 * S, 0.03 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        portFrame.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY + 0.62 * S, vaultMidZ + 0.42 * S);
        const portGlass = makeMesh(`vault_port_glass_${tag}`, makeRoundedBox(0.02 * S, 0.14 * S, 0.34 * S, 0.006 * S, 1, 2.6), matGlass, false);
        portGlass.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.beltlineY + 0.62 * S, vaultMidZ + 0.42 * S);
        const rubRail = makeMesh(`armor_rub_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.11 * S, L.vaultLen * 0.94, 0.012 * S, 2, 2.5)), matTrim);
        rubRail.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.beltlineY + 0.04 * S, vaultMidZ);
        chassisPivot.add(safeBox, portFrame, portGlass, rubRail);
    }

    mountSurfaceDecal('livery_side_l', vaultWallL, matSideLivery, [L.vaultLen * 0.58, L.vaultH * 0.48], {
        face: '+x', surfaceOffset: 0.006, offsetUV: [-0.14 * S, -0.06 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('livery_side_r', vaultWallR, matSideLivery, [L.vaultLen * 0.58, L.vaultH * 0.48], {
        face: '-x', surfaceOffset: 0.006, offsetUV: [0.14 * S, -0.06 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('roof_unit_decal', vaultRoof, matRoofId, [0.96 * S, 0.50 * S], {
        face: '+y', surfaceOffset: 0.006, offsetUV: [0, 0.36 * S], parent: chassisPivot
    });

    const rearDoorW = (L.width - L.vaultWallT * 2.1) * 0.495;
    const rearDoorH = L.vaultH - 0.12 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.width * 0.5 - L.vaultWallT);
        const rdPivot = markNamedPart(mountPivotAtLocal(`rear_door_${side}_pivot`, chassisPivot, [hingeX, vaultCenterY - 0.02 * S, L.vaultRearZ], {
            role: 'vault_door', axes: ['y'], limitsDeg: { y: sgn > 0 ? [-125, 0] : [0, 125] }
        }));
        const rdOffset = makeOffsetGroup(rdPivot, `rear_door_${side}_offset`, { rot: [0, sgn > 0 ? -openAmount * 1.45 : openAmount * 1.45, 0] });
        const doorLeaf = makeMesh(`rear_door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.10 * S, 0.018 * S, 2, 2.4)), matBody);
        doorLeaf.position.set(-sgn * rearDoorW * 0.5, 0, -0.02 * S);
        const lockBar = makeMesh(`rear_door_lockbar_${side}`, makeRoundedBox(0.042 * S, rearDoorH * 0.86, 0.045 * S, 0.01 * S, 1, 2.6), matSteel);
        lockBar.position.set(-sgn * (rearDoorW - 0.11 * S), 0, -0.08 * S);
        const doorWin = makeMesh(`rear_door_viewport_${side}`, makeRecessedPanel(0.32 * S, 0.24 * S, 0.05 * S, 0.028 * S, 0.025 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        doorWin.position.set(-sgn * rearDoorW * 0.5, rearDoorH * 0.22, -0.065 * S);
        const doorGlass = makeMesh(`rear_door_glass_${side}`, makeRoundedBox(0.24 * S, 0.16 * S, 0.02 * S, 0.006 * S, 1, 2.6), matGlass, false);
        doorGlass.position.set(-sgn * rearDoorW * 0.5, rearDoorH * 0.22, -0.068 * S);
        rdOffset.add(doorLeaf, lockBar, doorWin, doorGlass);

        for (const hy of [-0.34, 0.34]) {
            const hinge = makeMesh(`rear_hinge_${side}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.07 * S, 0.016 * S, 1, 2.5), matSteel);
            hinge.position.set(-sgn * 0.03 * S, hy * rearDoorH, -0.065 * S);
            rdOffset.add(hinge);
        }
        if (side === 'l') {
            mountSurfaceDecal('rear_license_plate', doorLeaf, matPlate, [0.36 * S, 0.16 * S], {
                face: '-z', surfaceOffset: 0.006, offsetUV: [0, -0.26 * S], parent: rdOffset
            });
        }
    }

    const escapeHatch = makeMesh('vault_escape_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.09 * S, 0.72 * S, 0.02 * S, 2, 2.5)), matTrim);
    escapeHatch.position.set(0, L.vaultRoofY + 0.045 * S, vaultMidZ + 0.54 * S);
    const acPod = makeMesh('vault_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.14 * S, 0.56 * S, 0.028 * S, 2, 2.4)), matSteel);
    acPod.position.set(0.38 * S, L.vaultRoofY + 0.07 * S, vaultMidZ - 0.74 * S);
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.96 * S, 0.05 * S, 0.20 * S, 0.014 * S, 2, 2.5), matTrim);
    beaconBase.position.set(0, L.vaultRoofY + 0.035 * S, L.vaultFrontZ - 0.18 * S);
    const beaconBar = makeMesh('roof_beacon_bar', makeRoundedBox(0.84 * S, 0.085 * S, 0.15 * S, 0.022 * S, 2, 2.4), matBeacon, false);
    beaconBar.position.set(0, L.vaultRoofY + 0.085 * S, L.vaultFrontZ - 0.18 * S);
    chassisPivot.add(escapeHatch, acPod, beaconBase, beaconBar);

    const snorkelGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.058 * S, 0.96 * S], [0.045 * S, 1.02 * S], [0, 1.02 * S]], 10);
    const snorkel = makeMesh('air_intake_snorkel_r', snorkelGeo, matTrim);
    snorkel.position.set(-(L.width * 0.5 + 0.035 * S), L.beltlineY - 0.06 * S, L.doorFrontZ + 0.08 * S);
    const snorkelHead = makeMesh('air_intake_head_r', makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.5), matTrim);
    snorkelHead.position.set(-(L.width * 0.5 + 0.035 * S), L.beltlineY + 0.96 * S, L.doorFrontZ + 0.05 * S);
    chassisPivot.add(snorkel, snorkelHead);
    snorkelGeo.dispose();

    if (hasEscortRack) {
        const rackY = L.vaultRoofY + 0.14 * S;
        const rackLen = L.vaultLen * 0.76;
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`roof_rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.05 * S, rackLen, 0.012 * S, 1, 2.5), matTrim);
            rail.position.set(sgn * (L.width * 0.44), rackY, vaultMidZ);
            chassisPivot.add(rail);
            for (const fz of [-0.42, 0.0, 0.42]) {
                const foot = makeMesh(`roof_rack_foot_${sgn > 0 ? 'l' : 'r'}_${fz}`, makeRoundedBox(0.06 * S, 0.14 * S, 0.07 * S, 0.01 * S, 1, 2.5), matSteel);
                foot.position.set(sgn * (L.width * 0.44), L.vaultRoofY + 0.07 * S, vaultMidZ + fz * rackLen);
                chassisPivot.add(foot);
            }
        }
        const cargoCase = makeMesh('roof_pelican_case', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.22 * S, 0.84 * S, 0.024 * S, 2, 2.4)), matBrass);
        cargoCase.position.set(-0.34 * S, L.vaultRoofY + 0.12 * S, vaultMidZ - 0.62 * S);
        const antennaGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.012 * S, 0.88 * S], [0, 0.90 * S]], 8);
        const whipAntenna = makeMesh('comms_whip_antenna_l', antennaGeo, matSteel);
        whipAntenna.position.set(L.width * 0.44, L.vaultRoofY + 0.06 * S, L.vaultRearZ + 0.22 * S);
        antennaGeo.dispose();
        chassisPivot.add(cargoCase, whipAntenna);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.34 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.11 * S, 0.028 * S, 0.01 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, hlY, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.34 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * (L.width * 0.5 - 0.08 * S), L.beltlineY - 0.28 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.26 * S, 0.026 * S, 0.008 * S, 1, 2.8), matTaillight, false);
        tlLens.position.set(sgn * (L.width * 0.5 - 0.08 * S), L.beltlineY - 0.28 * S, -L.length * 0.5 - 0.016 * S);

        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 0.96, 0.32 * S, 0.032 * S, 0.008 * S, 1, 2.6), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.04 * S, L.rearAxleZ - L.rWheel - 0.08 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, mudflap);
    }

    const exhaustGeo = makeLatheProfile([[0.04 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.22 * S], [0.036 * S, 0.22 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_pipe_l', exhaustGeo, matSteel);
    exhaustPipe.position.set(0.62 * S, L.groundClearance + 0.05 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.56 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.beltlineY + 0.02 * S, vaultMidZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', chassisPivot, [0, L.vaultRoofY + 0.08 * S, vaultMidZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_armored_truck', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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