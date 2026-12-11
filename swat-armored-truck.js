// Asset: swat_armored_truck | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Tactical 4x4 SWAT armored rescue truck with openable cab & rear troop doors, interior partition cage,
// roof cupola turret hatch, breaching ram bullbar, 512px tactical liveries, and dual-zone emergency strobes.

export const meta = {
    id: 'swat_armored_truck',
    name: 'SWAT Armored Truck',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tactical_hatch'],
    sceneTags: ['vehicle', 'truck', 'swat', 'armored', 'tactical', 'emergency', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_navy', options: ['tactical_navy', 'urban_stealth', 'desert_response'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.56, min: 4.2, max: 4.96, step: 0.19 },
        tacticalPackage: { type: 'select', group: 'structure', default: 'full_assault', options: ['full_assault', 'breacher_ram', 'command_recon'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Full Assault SWAT', values: { colorway: 'tactical_navy', accentColor: '', chassisLength: 4.56, tacticalPackage: 'full_assault', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Command', values: { colorway: 'urban_stealth', accentColor: '', chassisLength: 4.2, tacticalPackage: 'command_recon', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Assault Open', values: { colorway: 'tactical_navy', accentColor: '', chassisLength: 4.96, tacticalPackage: 'full_assault', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Breacher', values: { colorway: 'urban_stealth', accentColor: '#00E5FF', chassisLength: 4.56, tacticalPackage: 'breacher_ram', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Breacher Open', values: { colorway: 'desert_response', accentColor: '#FF9E2C', chassisLength: 4.75, tacticalPackage: 'breacher_ram', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['police_patrol_interceptor', 'tactical_roadblock_barrier', 'swat_breacher_trooper', 'mobile_command_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_navy', 'urban_stealth', 'desert_response'], 'tactical_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 4.96, 4.56);
    const tacticalPackage = pick(options.tacticalPackage, ['full_assault', 'breacher_ram', 'command_recon'], 'full_assault');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, tacticalPackage, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_navy: { body: '#242D3B', trim: '#191E26', hardware: '#6C7684', rim: '#3B4350', caliper: '#D63845', strobe: '#00B8FF', stripe: '#E4ECF5' },
        urban_stealth: { body: '#2C3037', trim: '#171A1F', hardware: '#5E6672', rim: '#2A2F37', caliper: '#00E5FF', strobe: '#00E5FF', stripe: '#9AA7B8' },
        desert_response: { body: '#9B8A6E', trim: '#292520', hardware: '#5C5449', rim: '#3D3831', caliper: '#FF9E2C', strobe: '#FF9E2C', stripe: '#22201C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_navy;
    const strobeHex = resolveHex(accentColor, pal.strobe);

    const hasRam = tacticalPackage === 'full_assault' || tacticalPackage === 'breacher_ram';
    const hasTurretHatch = tacticalPackage === 'full_assault';
    const hasRadarDome = tacticalPackage === 'command_recon';
    const hasRoofLadder = tacticalPackage === 'breacher_ram';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.12 * S,
        groundClearance: 0.36 * S,
        beltlineY: 1.22 * S,
        roofY: 2.10 * S,
        rWheel: 0.48 * S,
        tireW: 0.34 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.90 * S,
        doorFrontZ: 0.80 * S,
        doorRearZ: -0.18 * S,
        doorBotY: 0.48 * S,
        cabinHalfW: 1.00 * S,
        roofHalfW: 0.88 * S,
        rearEndZ: -chassisLength * 0.5 * S,
        frontEndZ: chassisLength * 0.5 * S,
        rCupola: 0.44 * S,
        hasRam,
        hasTurretHatch,
        hasRadarDome,
        hasRoofLadder
    });

    const matBody = makeMat('mat_swat_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.16, hdrClearcoat: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_swat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_swat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_swat_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_swat_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_swat_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_swat_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_swat_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_swat_glass', 'glass_clear', {
        color: '#6D9BB5', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.58,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_swat_headlight', 'emissive_core', {
        color: '#EAF6FF', roughness: 0.10, metalness: 0.06,
        emissive: '#D8F2FF', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#D8F2FF', dayEmissiveIntensity: 0.28, nightEmissive: '#EAF6FF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matStrobeBlue = makeMat('mat_swat_strobe_blue', 'emissive_core', {
        color: strobeHex, roughness: 0.12, metalness: 0.05,
        emissive: strobeHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: strobeHex, dayEmissiveIntensity: 0.35, nightEmissive: strobeHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matStrobeRed = makeMat('mat_swat_strobe_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matAmber = makeMat('mat_swat_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.2 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.2, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('mat_swat_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.66, w - 32, 16);
        ctx.fillStyle = strobeHex;
        ctx.fillRect(16, h * 0.66 + 22, w - 32, 8);
        ctx.fillStyle = pal.stripe;
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWAT', 24, h * 0.38, w * 0.56);
        ctx.font = '700 34px sans-serif';
        ctx.fillText('RESCUE // 04', w * 0.60, h * 0.42, w * 0.34);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05 });

    const roofDecalMat = makeCanvasDecal('mat_swat_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.stripe;
        ctx.font = '900 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWAT-04', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 224, roughness: 0.48, metalness: 0.04 });

    const rearChevronMat = makeCanvasDecal('mat_swat_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FF9E2C';
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 74, h);
            ctx.lineTo(i * 74 + 34, h);
            ctx.lineTo(i * 74 + 70, 0);
            ctx.lineTo(i * 74 + 36, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(w * 0.28, h * 0.18, w * 0.44, h * 0.64);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWAT-04', w * 0.5, h * 0.52, w * 0.40);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_navy;
        const sx = rHex(applied.accentColor, p.strobe);
        if (matByName.mat_swat_body) matByName.mat_swat_body.color.set(p.body);
        if (matByName.mat_swat_trim) matByName.mat_swat_trim.color.set(p.trim);
        if (matByName.mat_swat_hardware) matByName.mat_swat_hardware.color.set(p.hardware);
        if (matByName.mat_swat_rim) matByName.mat_swat_rim.color.set(p.rim);
        if (matByName.mat_swat_caliper) matByName.mat_swat_caliper.color.set(p.caliper);
        if (matByName.mat_swat_strobe_blue) {
            matByName.mat_swat_strobe_blue.color.set(sx);
            setDayEmissive(matByName.mat_swat_strobe_blue, sx, 0.35);
            setNightEmissive(matByName.mat_swat_strobe_blue, sx, 1.6);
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
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.frontEndZ - L.doorFrontZ,
        trunkLength: 0.16 * S,
        bevel: 0.028 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('swat_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const gh = buildVehicleGreenhouse('swat_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabinHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.32 * S,
        rearBotZ: L.rearEndZ + 0.05 * S,
        rearTopZ: L.rearEndZ + 0.16 * S,
        roofThick: 0.095 * S,
        pillarRadius: 0.055 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5,
            doorThick: 0.085 * S, recessDepth: 0.16 * S, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: strobeHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW, partitionBars: 5
    }, { trim: matTrim, hardware: matHardware });

    // Armored troop compartment flank armor plates + recessed ballistic gunports
    const flankLen = Math.max(1.25 * S, (L.doorRearZ - 0.06 * S) - (L.rearEndZ + 0.16 * S));
    const flankCenterZ = (L.doorRearZ - 0.06 * S + L.rearEndZ + 0.16 * S) * 0.5;
    const flankH = (L.roofY - L.beltlineY) * 0.86;
    const flankCenterY = L.beltlineY + flankH * 0.5;
    const flankTilt = Math.atan2(L.cabinHalfW - L.roofHalfW, L.roofY - L.beltlineY);
    const flankMidX = (L.cabinHalfW + L.roofHalfW) * 0.5 + 0.015 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankPlate = makeMesh(
            `troop_flank_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, flankH, flankLen, 0.016 * S, 2, 2.5)),
            matBody
        );
        flankPlate.position.set(sgn * flankMidX, flankCenterY, flankCenterZ);
        flankPlate.rotation.z = sgn * flankTilt;
        chassisPivot.add(flankPlate);

        // Two recessed ballistic gunports per side using upAxis: '+x' | '-x'
        for (const [idx, zOff] of [-0.26, 0.24].entries()) {
            const portFrame = makeMesh(
                `gunport_frame_${tag}_${idx + 1}`,
                makeRecessedPanel(0.065 * S, 0.22 * S, 0.42 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matTrim
            );
            portFrame.position.set(sgn * (flankMidX + 0.022 * S), flankCenterY + 0.12 * S, flankCenterZ + zOff * flankLen);
            portFrame.rotation.z = sgn * flankTilt;
            const portGlass = makeMesh(
                `gunport_glass_${tag}_${idx + 1}`,
                makeRoundedBox(0.020 * S, 0.14 * S, 0.34 * S, 0.005 * S, 1, 2.4),
                matGlass,
                false
            );
            portGlass.position.set(sgn * (flankMidX + 0.018 * S), flankCenterY + 0.12 * S, flankCenterZ + zOff * flankLen);
            portGlass.rotation.z = sgn * flankTilt;
            chassisPivot.add(portFrame, portGlass);
        }

        // Side tactical SWAT livery decal on lower troop hull
        const lowerFlankMount = makeMesh(
            `side_armor_belt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.42 * S, flankLen * 0.94, 0.012 * S, 2, 2.5)),
            matBody
        );
        lowerFlankMount.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.24 * S, flankCenterZ);
        chassisPivot.add(lowerFlankMount);
        mountSurfaceDecal(`decal_swat_side_${tag}`, lowerFlankMount, sideDecalMat, [flankLen * 0.78, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Side tactical running board step rail between wheel arches
        const boardLen = Math.max(1.10 * S, (L.frontAxleZ - L.rWheel - 0.10 * S) - (L.rearAxleZ + L.rWheel + 0.10 * S));
        const boardZ = ((L.frontAxleZ - L.rWheel) + (L.rearAxleZ + L.rWheel)) * 0.5;
        const stepBoard = makeMesh(
            `running_board_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, boardLen, 0.012 * S, 2, 2.5)),
            matTrim
        );
        stepBoard.position.set(sgn * (L.width * 0.5 + 0.06 * S), L.groundClearance + 0.04 * S, boardZ);
        chassisPivot.add(stepBoard);
        for (const bz of [-0.36, 0.36]) {
            makeStrutBetween(
                `board_bracket_${tag}_${bz > 0 ? 'f' : 'r'}`,
                [sgn * (L.width * 0.44), L.groundClearance + 0.06 * S, boardZ + bz * boardLen],
                [sgn * (L.width * 0.5 + 0.08 * S), L.groundClearance + 0.04 * S, boardZ + bz * boardLen],
                0.022 * S, matHardware, { parent: chassisPivot }
            );
        }
    }

    // Hood armored louver intake & latches
    const hoodZ = (L.frontEndZ + L.doorFrontZ) * 0.5;
    const hoodLouver = makeMesh(
        'hood_armored_louver',
        makeRecessedPanel(0.92 * S, 0.06 * S, 0.48 * S, 0.036 * S, 0.032 * S, 0.010 * S, { upAxis: '+y' }),
        matTrim
    );
    hoodLouver.position.set(0, L.beltlineY - 0.03 * S, hoodZ - 0.04 * S);
    hoodLouver.rotation.x = 0.08;
    chassisPivot.add(hoodLouver);

    // Front fascia: grille, headlights, turn markers, skid plate & optional breaching ram
    const frontGrille = makeMesh(
        'front_armored_grille',
        makeRecessedPanel(L.width * 0.52, 0.34 * S, 0.09 * S, 0.032 * S, 0.052 * S, 0.010 * S),
        matTrim
    );
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.frontEndZ - 0.01 * S);
    const frontSkid = makeMesh(
        'front_skid_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.06 * S, 0.34 * S, 0.014 * S, 2, 2.5)),
        matHardware
    );
    frontSkid.position.set(0, L.groundClearance + 0.02 * S, L.frontEndZ - 0.06 * S);
    frontSkid.rotation.x = -0.32;
    const frontBumper = makeMesh(
        'front_steel_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.26 * S, 0.022 * S, 2, 2.5)),
        matTrim
    );
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.frontEndZ + 0.07 * S);
    chassisPivot.add(frontGrille, frontSkid, frontBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.50 * S;
        const hlBezel = makeMesh(
            `headlight_bezel_${tag}`,
            makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.024 * S, 0.042 * S, 0.008 * S),
            matTrim
        );
        hlBezel.position.set(sgn * 0.74 * S, hlY, L.frontEndZ - 0.008 * S);
        const hlLens = makeMesh(
            `headlight_lens_${tag}`,
            makeRoundedBox(0.24 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.6),
            matHeadlight, false
        );
        hlLens.position.set(sgn * 0.74 * S, hlY, L.frontEndZ + 0.022 * S);
        const markerLens = makeMesh(
            `front_marker_${tag}`,
            makeRoundedBox(0.14 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.4),
            matAmber, false
        );
        markerLens.position.set(sgn * 0.88 * S, L.groundClearance + 0.22 * S, L.frontEndZ + 0.19 * S);
        const shackle = makeMesh(
            `tow_shackle_${tag}`,
            makeRoundedBox(0.08 * S, 0.11 * S, 0.09 * S, 0.018 * S, 2, 2.4),
            matCaliper
        );
        shackle.position.set(sgn * 0.50 * S, L.groundClearance + 0.14 * S, L.frontEndZ + 0.21 * S);
        chassisPivot.add(hlBezel, hlLens, markerLens, shackle);
    }

    if (L.hasRam) {
        const ramGroup = markNamedPart(makeMesh(
            'breaching_ram_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.14 * S, 0.14 * S, 0.020 * S, 2, 2.5)),
            matHardware
        ));
        ramGroup.position.set(0, L.groundClearance + 0.56 * S, L.frontEndZ + 0.26 * S);
        const ramTip = makeMesh(
            'breaching_ram_nose',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.20 * S, 0.22 * S, 0.024 * S, 2, 2.4)),
            matTrim
        );
        ramTip.position.set(0, L.groundClearance + 0.42 * S, L.frontEndZ + 0.34 * S);
        chassisPivot.add(ramGroup, ramTip);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(
                `ram_upright_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.56 * S, 0.16 * S, 0.016 * S, 2, 2.4)),
                matTrim
            );
            upright.position.set(sgn * 0.48 * S, L.groundClearance + 0.42 * S, L.frontEndZ + 0.19 * S);
            chassisPivot.add(upright);
            makeStrutBetween(
                `ram_brace_${tag}`,
                [sgn * 0.48 * S, L.groundClearance + 0.62 * S, L.frontEndZ + 0.16 * S],
                [sgn * 0.86 * S, L.groundClearance + 0.24 * S, L.frontEndZ + 0.14 * S],
                0.032 * S, matHardware, { parent: chassisPivot }
            );
        }
    }

    // Rear fascia: recessed troop bay, articulated twin rear doors, taillights, bumper, exhausts
    const rearBumper = makeMesh(
        'rear_step_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.18 * S, 0.26 * S, 0.020 * S, 2, 2.5)),
        matTrim
    );
    rearBumper.position.set(0, L.groundClearance + 0.10 * S, L.rearEndZ - 0.06 * S);
    chassisPivot.add(rearBumper);

    mountSurfaceDecal('decal_rear_chevron', rearBumper, rearChevronMat, [L.width * 0.86, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearBayW = 1.12 * S;
    const rearBayH = (L.roofY - (L.groundClearance + 0.24 * S)) * 0.90;
    const rearBayCenterY = L.groundClearance + 0.24 * S + rearBayH * 0.5;
    const rearRecess = makeMesh(
        'rear_troop_doorframe',
        makeRecessedPanel(rearBayW + 0.12 * S, rearBayH + 0.10 * S, 0.14 * S, 0.06 * S, 0.11 * S, 0.012 * S, { upAxis: '-z' }),
        matTrim
    );
    rearRecess.position.set(0, rearBayCenterY, L.rearEndZ + 0.03 * S);
    chassisPivot.add(rearRecess);

    const rearDoorW = rearBayW * 0.485;
    const rearOpenRad = openAmount * 1.15;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rDoorPivot = markNamedPart(mountPivotAtLocal(
            `rear_door_${side}_pivot`,
            chassisPivot,
            [sgn * rearBayW * 0.5, rearBayCenterY, L.rearEndZ - 0.01 * S],
            { role: 'door_hinge', axes: ['y'], limitsDeg: { y: sgn > 0 ? [0, 110] : [-110, 0] } }
        ));
        const rDoorHost = makeOffsetGroup(rDoorPivot, `rear_door_${side}_offset`, { rot: [0, sgn * rearOpenRad, 0] });
        const panel = makeMesh(
            `rear_door_panel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearBayH - 0.02 * S, 0.075 * S, 0.016 * S, 2, 2.5)),
            matBody
        );
        panel.position.set(-sgn * rearDoorW * 0.5, 0, -0.02 * S);
        const vpFrame = makeMesh(
            `rear_door_viewport_${side}`,
            makeRecessedPanel(rearDoorW * 0.64, 0.30 * S, 0.045 * S, 0.024 * S, 0.025 * S, 0.006 * S, { upAxis: '-z' }),
            matTrim
        );
        vpFrame.position.set(-sgn * rearDoorW * 0.5, rearBayH * 0.24, -0.048 * S);
        const vpGlass = makeMesh(
            `rear_door_glass_${side}`,
            makeRoundedBox(rearDoorW * 0.52, 0.22 * S, 0.018 * S, 0.004 * S, 1, 2.4),
            matGlass, false
        );
        vpGlass.position.set(-sgn * rearDoorW * 0.5, rearBayH * 0.24, -0.056 * S);
        const handle = makeMesh(
            `rear_door_handle_${side}`,
            makeRoundedBox(0.036 * S, 0.16 * S, 0.048 * S, 0.008 * S, 1, 2.4),
            matHardware
        );
        handle.position.set(-sgn * (rearDoorW - 0.08 * S), -0.08 * S, -0.068 * S);
        rDoorHost.add(panel, vpFrame, vpGlass, handle);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(
            `taillight_bezel_${tag}`,
            makeRecessedPanel(0.18 * S, 0.34 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S, { upAxis: '-z' }),
            matTrim
        );
        tlBezel.position.set(sgn * 0.82 * S, L.groundClearance + 0.56 * S, L.rearEndZ + 0.01 * S);
        const tlRed = makeMesh(
            `taillight_red_${tag}`,
            makeRoundedBox(0.11 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.4),
            matStrobeRed, false
        );
        tlRed.position.set(sgn * 0.82 * S, L.groundClearance + 0.62 * S, L.rearEndZ - 0.020 * S);
        const tlAmber = makeMesh(
            `taillight_amber_${tag}`,
            makeRoundedBox(0.11 * S, 0.09 * S, 0.022 * S, 0.006 * S, 1, 2.4),
            matAmber, false
        );
        tlAmber.position.set(sgn * 0.82 * S, L.groundClearance + 0.48 * S, L.rearEndZ - 0.020 * S);
        chassisPivot.add(tlBezel, tlRed, tlAmber);
    }

    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.18 * S], [0, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.68 * S, L.groundClearance + 0.04 * S, L.rearEndZ - 0.16 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Hero asymmetry: right-rear tactical boarding ladder (-X), left-rear comms whip antenna (+X), right A-pillar snorkel (-X)
    const ladderX = -0.82 * S;
    const ladderZ = L.rearEndZ - 0.09 * S;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(
            `rear_ladder_rail_${dx > 0 ? 'in' : 'out'}`,
            [ladderX + dx, L.groundClearance + 0.20 * S, ladderZ],
            [ladderX + dx, L.roofY + 0.08 * S, ladderZ + 0.06 * S],
            0.018 * S, matHardware, { parent: chassisPivot }
        );
    }
    for (let r = 0; r < 5; r++) {
        const ry = L.groundClearance + 0.42 * S + r * 0.34 * S;
        const rz = ladderZ + (r / 4) * 0.05 * S;
        makeStrutBetween(
            `rear_ladder_rung_${r + 1}`,
            [ladderX - 0.14 * S, ry, rz],
            [ladderX + 0.14 * S, ry, rz],
            0.014 * S, matHardware, { parent: chassisPivot }
        );
    }

    // Left-rear tactical comms antenna (+X)
    const antBase = makeMesh(
        'comms_antenna_base',
        makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.09 * S], [0.022 * S, 0.12 * S], [0, 0.12 * S]], 10),
        matTrim
    );
    antBase.position.set(L.roofHalfW - 0.10 * S, L.roofY + 0.01 * S, L.rearEndZ + 0.28 * S);
    chassisPivot.add(antBase);
    makeStrutBetween(
        'comms_antenna_whip',
        [L.roofHalfW - 0.10 * S, L.roofY + 0.10 * S, L.rearEndZ + 0.28 * S],
        [L.roofHalfW - 0.12 * S, L.roofY + 0.96 * S, L.rearEndZ + 0.22 * S],
        [0.012 * S, 0.005 * S], matHardware, { parent: chassisPivot }
    );

    // Right A-pillar tactical snorkel intake (-X)
    makeStrutBetween(
        'snorkel_intake_pipe',
        [-(L.cabinHalfW + 0.02 * S), L.beltlineY - 0.04 * S, L.doorFrontZ + 0.08 * S],
        [-(L.roofHalfW + 0.04 * S), L.roofY - 0.04 * S, L.doorFrontZ - 0.24 * S],
        0.044 * S, matTrim, { parent: chassisPivot }
    );
    const snorkelHead = makeMesh(
        'snorkel_intake_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.18 * S, 0.018 * S, 2, 2.4)),
        matTrim
    );
    snorkelHead.position.set(-(L.roofHalfW + 0.04 * S), L.roofY + 0.01 * S, L.doorFrontZ - 0.24 * S);
    chassisPivot.add(snorkelHead);

    // Roof tactical rails, front dual-zone LED lightbar & roof unit ID decal
    const roofFrontZ = L.doorFrontZ - 0.34 * S;
    const roofRearZ = L.rearEndZ + 0.22 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.roofHalfW - 0.06 * S);
        makeStrutBetween(`roof_rail_${tag}`, [rx, L.roofY + 0.10 * S, roofRearZ], [rx, L.roofY + 0.10 * S, roofFrontZ - 0.18 * S], 0.020 * S, matHardware, { parent: chassisPivot });
        for (const [idx, pz] of [roofRearZ + 0.04 * S, (roofRearZ + roofFrontZ) * 0.5, roofFrontZ - 0.22 * S].entries()) {
            makeStrutBetween(`roof_rail_post_${tag}_${idx + 1}`, [rx, L.roofY - 0.01 * S, pz], [rx, L.roofY + 0.10 * S, pz], 0.018 * S, matTrim, { parent: chassisPivot });
        }
    }

    const lightbarZ = roofFrontZ - 0.12 * S;
    const lbHousing = makeMesh(
        'roof_lightbar_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.085 * S, 0.22 * S, 0.018 * S, 2, 2.5)),
        matTrim
    );
    lbHousing.position.set(0, L.roofY + 0.08 * S, lightbarZ);
    const lbBlue = makeMesh(
        'roof_lightbar_blue',
        makeRoundedBox(0.50 * S, 0.062 * S, 0.18 * S, 0.012 * S, 1, 2.5),
        matStrobeBlue, false
    );
    lbBlue.position.set(0.32 * S, L.roofY + 0.085 * S, lightbarZ + 0.012 * S);
    const lbRed = makeMesh(
        'roof_lightbar_red',
        makeRoundedBox(0.50 * S, 0.062 * S, 0.18 * S, 0.012 * S, 1, 2.5),
        matStrobeRed, false
    );
    lbRed.position.set(-0.32 * S, L.roofY + 0.085 * S, lightbarZ + 0.012 * S);
    chassisPivot.add(lbHousing, lbBlue, lbRed);

    // Roof unit ID decal mounted aft of lightbar (+V = -Z on face '+y')
    mountSurfaceDecal('decal_roof_unit_id', gh.roofMesh, roofDecalMat, [1.05 * S, 0.44 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.72 * S]
    });

    // Structural tactical package on roof
    const turretZ = -0.34 * S;
    if (L.hasTurretHatch) {
        const cupolaGeo = makeLatheProfile([
            [0, 0], [L.rCupola + 0.05 * S, 0], [L.rCupola + 0.04 * S, 0.08 * S],
            [L.rCupola, 0.14 * S], [0, 0.14 * S]
        ], 16);
        const cupolaRing = markNamedPart(makeMesh('roof_cupola_ring', cupolaGeo, matTrim));
        cupolaRing.position.set(0, L.roofY + 0.02 * S, turretZ);
        chassisPivot.add(cupolaRing);
        cupolaGeo.dispose();

        // Hinged armored roof hatch lid (opens backward/upward via -X)
        const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.roofY + 0.15 * S, turretZ - L.rCupola * 0.85], {
            role: 'lid_hinge', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.25, 0, 0] });
        const lidGeo = makeLatheProfile([
            [0, 0], [L.rCupola * 0.94, 0], [L.rCupola * 0.90, 0.065 * S], [0, 0.065 * S]
        ], 16);
        const lidMesh = makeMesh('roof_hatch_lid', lidGeo, matBody);
        lidMesh.position.set(0, 0, L.rCupola * 0.85);
        const lidHandle = makeMesh('roof_hatch_handle', makeRoundedBox(0.22 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.4), matHardware);
        lidHandle.position.set(0, 0.075 * S, L.rCupola * 1.32);
        hatchHost.add(lidMesh, lidHandle);
        lidGeo.dispose();

        // Forward ballistic gun shield mounted on cupola front
        const gunShield = makeMesh(
            'cupola_ballistic_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.055 * S, 0.012 * S, 2, 2.4)),
            matBody
        );
        gunShield.position.set(0, L.roofY + 0.30 * S, turretZ + L.rCupola * 0.92);
        gunShield.rotation.x = -0.18;
        const shieldGlass = makeMesh(
            'cupola_shield_viewport',
            makeRoundedBox(0.26 * S, 0.09 * S, 0.028 * S, 0.005 * S, 1, 2.4),
            matGlass, false
        );
        shieldGlass.position.set(0, L.roofY + 0.34 * S, turretZ + L.rCupola * 0.95);
        shieldGlass.rotation.x = -0.18;
        chassisPivot.add(gunShield, shieldGlass);
    } else if (L.hasRadarDome) {
        const domeGeo = makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.40 * S, 0.14 * S], [0.28 * S, 0.24 * S], [0, 0.28 * S]
        ], 16);
        const radarDome = markNamedPart(makeMesh('command_radar_dome', domeGeo, matTrim));
        radarDome.position.set(0, L.roofY + 0.02 * S, turretZ);
        const commsBox = makeMesh(
            'roof_comms_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.20 * S, 0.52 * S, 0.022 * S, 2, 2.5)),
            matHardware
        );
        commsBox.position.set(0, L.roofY + 0.12 * S, turretZ - 0.78 * S);
        chassisPivot.add(radarDome, commsBox);
        domeGeo.dispose();
    } else if (L.hasRoofLadder) {
        const ladderLen = 1.95 * S;
        const ladderZCenter = turretZ - 0.18 * S;
        for (const dx of [-0.22 * S, 0.22 * S]) {
            const rail = makeMesh(
                `assault_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.085 * S, ladderLen, 0.010 * S, 1, 2.4)),
                matHardware
            );
            rail.position.set(dx, L.roofY + 0.11 * S, ladderZCenter);
            chassisPivot.add(rail);
        }
        for (let i = 0; i < 6; i++) {
            const rz = ladderZCenter - ladderLen * 0.42 + i * (ladderLen * 0.84 / 5);
            makeStrutBetween(`assault_ladder_rung_${i + 1}`, [-0.22 * S, L.roofY + 0.11 * S, rz], [0.22 * S, L.roofY + 0.11 * S, rz], 0.015 * S, matChrome, { parent: chassisPivot });
        }
    }

    // Axles, differential pumpkins, fender flares, and steered/driven wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const diffGeo = makeLatheProfile([[0, -0.14 * S], [0.13 * S, -0.09 * S], [0.14 * S, 0.09 * S], [0, 0.14 * S]], 10);
    diffGeo.rotateZ(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        const diff = makeMesh(`axle_diff_${axleTag}`, diffGeo, matHardware);
        diff.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(
                `suspension_strut_${axleTag}${side}`,
                [sgn * (L.trackHalfW - 0.24 * S), L.rWheel + 0.04 * S, zPos],
                [sgn * (L.trackHalfW - 0.30 * S), L.groundClearance + 0.28 * S, zPos],
                0.036 * S, matHardware, { parent: chassisPivot }
            );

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
    diffGeo.dispose();

    // Sockets & analytical colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.44 * S, 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.42 * S, L.groundClearance + 0.44 * S, 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    if (L.hasTurretHatch) {
        addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.36 * S, turretZ + L.rCupola * 0.72], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_swat_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (L.hasRam) {
        addCollider({
            name: 'col_swat_ram',
            type: 'box',
            parentNode: chassisPivot,
            center: [0, L.groundClearance + 0.42 * S, L.frontEndZ + 0.24 * S],
            halfExtents: [0.64 * S, 0.28 * S, 0.18 * S],
            layer: 'vehicle'
        });
    }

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