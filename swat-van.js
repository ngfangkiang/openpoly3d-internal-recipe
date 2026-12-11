// Asset: swat_van | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Tactical SWAT Armored Van — 16A_wheeled_aircraft | wheeled_vehicle | Hero-Stylized 2.15:1 Proportions

export const meta = {
    id: 'swat_van',
    name: 'Tactical SWAT Armored Van',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'armored_transport'],
    sceneTags: ['vehicle', 'van', 'swat', 'tactical', 'emergency', 'armored', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_noir', options: ['tactical_noir', 'metro_navy', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.48, min: 4.16, max: 4.80, step: 0.16 },
        hasTacticalKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Noir SWAT', values: { colorway: 'tactical_noir', accentColor: '', chassisLength: 4.48, hasTacticalKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Urban Van', values: { colorway: 'urban_slate', accentColor: '', chassisLength: 4.16, hasTacticalKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Response Open', values: { colorway: 'metro_navy', accentColor: '', chassisLength: 4.80, hasTacticalKit: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Raid Strobe', values: { colorway: 'tactical_noir', accentColor: '#00E5FF', chassisLength: 4.64, hasTacticalKit: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unmarked Transport', values: { colorway: 'urban_slate', accentColor: '#FF9E2C', chassisLength: 4.32, hasTacticalKit: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['police_interceptor_cruiser', 'emergency_command_truck', 'tactical_riot_barrier', 'rescue_medevac_heli'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_noir', 'metro_navy', 'urban_slate'], 'tactical_noir');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.16, 4.80, 4.48);
    const hasTacticalKit = options.hasTacticalKit !== undefined ? Boolean(options.hasTacticalKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasTacticalKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_noir: { body: '#272D36', armor: '#1D222A', trim: '#171B21', rim: '#5E6875', caliper: '#E63946', stripe: '#E8EEF5', light: '#00E5FF' },
        metro_navy: { body: '#1E3148', armor: '#172536', trim: '#191E26', rim: '#8C9AA8', caliper: '#FF9E2C', stripe: '#F4F7FA', light: '#2F8CFF' },
        urban_slate: { body: '#49525E', armor: '#343B45', trim: '#1E232A', rim: '#9DA9B6', caliper: '#FFBE0B', stripe: '#FFF6E5', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_noir;
    const lightHex = resolveHex(accentColor, pal.light);

    const rWheelVal = 0.44 * S;
    const frontAxleZVal = chassisLength * 0.32 * S;
    const rearAxleZVal = -chassisLength * 0.30 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.09 * S;
    const doorRearZVal = doorFrontZVal - 0.88 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.08 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.04 * S,
        roofY: 2.04 * S,
        rWheel: rWheelVal,
        tireW: 0.33 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.90 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.42 * S,
        rearWallZ: -chassisLength * 0.485 * S,
        hasTacticalKit
    });

    const matBody = makeMat('mat_swat_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.20, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_swat_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.55, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_swat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_swat_steel', 'metal_hardware', {
        color: '#8D99A6', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_swat_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_swat_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_swat_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_swat_rotor', 'metal_hardware', {
        color: '#6C7580', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_swat_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_swat_glass', 'glass_clear', {
        color: '#6EA8C8', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_swat_headlight', 'emissive_core', {
        color: '#EEF7FF', roughness: 0.10, metalness: 0.05,
        emissive: '#D8F0FF', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#D8F0FF', dayEmissiveIntensity: 0.28, nightEmissive: '#D8F0FF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matStrobeBlue = makeMat('mat_swat_strobe_blue', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matStrobeRed = makeMat('mat_swat_strobe_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.32, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.60, nightUseAccent: false
    });
    const matAmber = makeMat('mat_swat_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const decalRes = roleProfile?.decalRes || 512;
    const matSideDecal = makeCanvasDecal('mat_swat_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.72, w - 32, h * 0.10);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(16, h * 0.84, w - 32, h * 0.06);
        ctx.font = `900 ${Math.round(h * 0.44)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('SWAT', 22, h * 0.38, w * 0.62);
        ctx.font = `700 ${Math.round(h * 0.17)}px monospace`;
        ctx.textAlign = 'right';
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText('UNIT-04', w - 22, h * 0.34, w * 0.32);
        ctx.fillText('TACTICAL', w - 22, h * 0.56, w * 0.32);
    }, { width: decalRes, height: Math.round(decalRes * 0.38), roughness: 0.42, metalness: 0.08 });

    const matRoofDecal = makeCanvasDecal('mat_swat_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.font = `900 ${Math.round(h * 0.52)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = pal.stripe;
        ctx.fillText('04', w * 0.5, h * 0.46, w - 64);
        ctx.font = `700 ${Math.round(h * 0.16)}px monospace`;
        ctx.fillStyle = '#B8C4D0';
        ctx.fillText('SWAT RESPONSE', w * 0.5, h * 0.80, w - 64);
    }, { width: decalRes, height: Math.round(decalRes * 0.65), roughness: 0.46, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_noir;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_swat_body) matByName.mat_swat_body.color.set(p.body);
        if (matByName.mat_swat_armor) matByName.mat_swat_armor.color.set(p.armor);
        if (matByName.mat_swat_trim) matByName.mat_swat_trim.color.set(p.trim);
        if (matByName.mat_swat_rim) matByName.mat_swat_rim.color.set(p.rim);
        if (matByName.mat_swat_caliper) matByName.mat_swat_caliper.color.set(p.caliper);
        if (matByName.mat_swat_strobe_blue) {
            matByName.mat_swat_strobe_blue.color.set(lx);
            setDayEmissive(matByName.mat_swat_strobe_blue, lx, 0.35);
            setNightEmissive(matByName.mat_swat_strobe_blue, lx, 1.65);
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
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.length * 0.24,
        trunkLength: 0.12 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('swat_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.26 * S, 0.022 * S, 2, 2.4)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.02 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.10 * S, 0.28 * S, 0.012 * S, 2, 2.4)), matSteel);
    frontSkid.rotation.x = 0.38;
    frontSkid.position.set(0, L.groundClearance + 0.01 * S, L.length * 0.5 - 0.04 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.48 * S, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille);

    for (let i = -2; i <= 2; i++) {
        const bar = makeMesh(`grille_slat_${i + 3}`, makeRoundedBox(0.024 * S, 0.28 * S, 0.030 * S, 0.005 * S, 1, 2.4), matSteel);
        bar.position.set(i * 0.20 * S, L.groundClearance + 0.48 * S, L.length * 0.5 + 0.022 * S);
        chassisPivot.add(bar);
    }

    const hoodIntake = makeMesh('hood_louver_scoop', makeRecessedPanel(0.74 * S, 0.055 * S, 0.42 * S, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matArmor);
    hoodIntake.position.set(0, L.beltlineY - 0.03 * S, L.frontAxleZ + 0.08 * S);
    hoodIntake.rotation.x = 0.09;
    chassisPivot.add(hoodIntake);

    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.28 * S, 0.020 * S, 2, 2.4)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.03 * S);
    const rearTread = makeMesh('rear_step_tread', makeRoundedBox(L.width * 0.82, 0.024 * S, 0.18 * S, 0.006 * S, 1, 2.4), matSteel);
    rearTread.position.set(0, L.groundClearance + 0.225 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(rearBumper, rearTread);

    const exhaustGeo = makeLatheProfile([[0.036 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.18 * S], [0.034 * S, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.58 * S, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.09 * S);
        const shackle = makeMesh(`rear_tow_shackle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.11 * S, 0.015 * S, 1, 2.4), matSteel);
        shackle.position.set(sgn * 0.42 * S, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.18 * S);
        chassisPivot.add(pipe, shackle);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('swat_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.475,
        roofHalfW: L.width * 0.445,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.34 * S,
        rearBotZ: L.rearWallZ,
        rearTopZ: L.rearWallZ + 0.06 * S,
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
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW
    }, { trim: matTrim, hardware: matSteel });

    const rearBayLen = Math.max(0.8 * S, L.doorRearZ - L.rearWallZ - 0.18 * S);
    const rearBayCenterZ = (L.doorRearZ + L.rearWallZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const bench = makeMesh(`rear_tactical_bench_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.36 * S, 0.10 * S, rearBayLen * 0.86, 0.018 * S, 2, 2.4), matTrim);
        bench.position.set(sgn * (L.width * 0.32), L.groundClearance + 0.36 * S, rearBayCenterZ);
        chassisPivot.add(bench);
    }

    const ghHeight = L.roofY - L.beltlineY;
    const flankMidY = (L.beltlineY + L.roofY) * 0.5;
    const flankMidX = (gh.cabinHalfW + gh.roofHalfW) * 0.5;
    const rearFlankLen = L.doorRearZ - L.rearWallZ - 0.04 * S;
    const rearFlankZ = (L.doorRearZ + L.rearWallZ) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankPlate = markNamedPart(makeMesh(
            `armored_flank_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, ghHeight * 0.92, rearFlankLen, 0.014 * S, 2, 2.4)),
            matBody
        ));
        flankPlate.position.set(sgn * (flankMidX + 0.032 * S), flankMidY, rearFlankZ);
        flankPlate.rotation.z = sgn * gh.tumbleRad;
        chassisPivot.add(flankPlate);

        const lowerSkirt = makeMesh(`lower_armor_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.34 * S, rearFlankLen * 0.52, 0.010 * S, 2, 2.4)), matArmor);
        lowerSkirt.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.beltlineY - 0.22 * S, L.doorRearZ - rearFlankLen * 0.28);
        chassisPivot.add(lowerSkirt);

        for (let pIdx = 0; pIdx < 2; pIdx++) {
            const portZ = rearFlankZ + (pIdx === 0 ? 0.44 * S : -0.44 * S);
            const portBezel = makeMesh(`gunport_bezel_${tag}_${pIdx + 1}`, makeRecessedPanel(0.065 * S, 0.26 * S, 0.46 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmor);
            portBezel.position.set(sgn * (flankMidX + 0.062 * S), flankMidY + 0.16 * S, portZ);
            portBezel.rotation.z = sgn * gh.tumbleRad;
            const portGlass = makeMesh(`gunport_glass_${tag}_${pIdx + 1}`, makeRoundedBox(0.022 * S, 0.15 * S, 0.34 * S, 0.006 * S, 1, 2.6), matGlass, false);
            portGlass.position.set(sgn * (flankMidX + 0.070 * S), flankMidY + 0.16 * S, portZ);
            portGlass.rotation.z = sgn * gh.tumbleRad;
            chassisPivot.add(portBezel, portGlass);
        }

        mountSurfaceDecal(`swat_livery_${tag}`, flankPlate, matSideDecal, [Math.min(1.55 * S, rearFlankLen * 0.78), 0.44 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005,
            offsetUV: [0, -0.18 * S],
            conformToSurface: 'auto',
            parent: flankPlate
        });
    }

    const rearDoorH = L.roofY - L.beltlineY + 0.44 * S;
    const rearDoorMidY = L.beltlineY + (L.roofY - L.beltlineY) * 0.5 - 0.22 * S;
    const rearDoorW = L.width * 0.42;
    const rearOpenRad = openAmount * 1.45;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rDoorPivot = markNamedPart(mountPivotAtLocal(`rear_door_${side}_pivot`, chassisPivot, [sgn * rearDoorW, rearDoorMidY, L.rearWallZ - 0.025 * S], {
            role: 'door_hinge', axes: ['y'], limitsDeg: { y: side === 'l' ? [-110, 0] : [0, 110] }, defaultOpenRatio: openAmount
        }));
        const rDoorHost = makeOffsetGroup(rDoorPivot, `rear_door_${side}_offset`, { rot: [0, side === 'l' ? -rearOpenRad : rearOpenRad, 0] });
        const leaf = makeMesh(`rear_door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW * 0.96, rearDoorH, 0.075 * S, 0.016 * S, 2, 2.4)), matBody);
        leaf.position.set(-sgn * rearDoorW * 0.5, 0, -0.02 * S);
        const rWinBezel = makeMesh(`rear_door_win_bezel_${side}`, makeRecessedPanel(rearDoorW * 0.62, 0.34 * S, 0.055 * S, 0.022 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' }), matArmor);
        rWinBezel.position.set(-sgn * rearDoorW * 0.5, rearDoorH * 0.20, -0.055 * S);
        const rWinGlass = makeMesh(`rear_door_win_glass_${side}`, makeRoundedBox(rearDoorW * 0.48, 0.22 * S, 0.020 * S, 0.006 * S, 1, 2.6), matGlass, false);
        rWinGlass.position.set(-sgn * rearDoorW * 0.5, rearDoorH * 0.20, -0.064 * S);
        const rHandle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.045 * S, 0.20 * S, 0.055 * S, 0.008 * S, 1, 2.4), matSteel);
        rHandle.position.set(-sgn * (rearDoorW - 0.10 * S), -0.06 * S, -0.075 * S);
        rDoorHost.add(leaf, rWinBezel, rWinGlass, rHandle);
        for (const hY of [-rearDoorH * 0.30, rearDoorH * 0.28]) {
            const hinge = makeMesh(`rear_door_hinge_${side}_${hY > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.09 * S, 0.07 * S, 0.06 * S, 0.010 * S, 1, 2.4), matSteel);
            hinge.position.set(-sgn * 0.04 * S, hY, -0.065 * S);
            rDoorHost.add(hinge);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.50 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matArmor);
        hlBezel.position.set(sgn * 0.76 * S, hlY, L.length * 0.5 - 0.010 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.76 * S, hlY, L.length * 0.5 + 0.018 * S);

        const fogLens = makeMesh(`fog_lamp_${tag}`, makeRoundedBox(0.16 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.6), matAmber, false);
        fogLens.position.set(sgn * 0.70 * S, L.groundClearance + 0.13 * S, L.length * 0.5 + 0.14 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.14 * S, 0.36 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matArmor);
        tlBezel.position.set(sgn * (L.width * 0.45), L.beltlineY - 0.24 * S, -L.length * 0.5 + 0.010 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.08 * S, 0.26 * S, 0.024 * S, 0.008 * S, 1, 2.6), matStrobeRed, false);
        tlLens.position.set(sgn * (L.width * 0.45), L.beltlineY - 0.24 * S, -L.length * 0.5 - 0.018 * S);

        chassisPivot.add(hlBezel, hlLens, fogLens, tlBezel, tlLens);
    }

    for (let m = -1; m <= 1; m++) {
        const marker = makeMesh(`roof_marker_led_${m + 2}`, makeRoundedBox(0.08 * S, 0.034 * S, 0.045 * S, 0.008 * S, 1, 2.4), matAmber, false);
        marker.position.set(m * 0.28 * S, L.roofY + 0.025 * S, gh.frontTopZ - 0.02 * S);
        chassisPivot.add(marker);
    }

    const hatchCenterZ = rearFlankZ + 0.20 * S;
    const hatchLen = 0.66 * S;
    const hatchCoaming = makeMesh('roof_hatch_coaming', makeRecessedPanel(0.74 * S, 0.085 * S, hatchLen + 0.08 * S, 0.045 * S, 0.045 * S, 0.010 * S, { upAxis: '+y' }), matArmor);
    hatchCoaming.position.set(0, L.roofY + 0.035 * S, hatchCenterZ);
    chassisPivot.add(hatchCoaming);

    const roofHatchPivot = markNamedPart(mountPivotAtLocal('roof_hatch_pivot', chassisPivot, [0, L.roofY + 0.082 * S, hatchCenterZ - hatchLen * 0.5], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const roofHatchHost = makeOffsetGroup(roofHatchPivot, 'roof_hatch_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const hatchLid = makeMesh('roof_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.055 * S, hatchLen, 0.014 * S, 2, 2.4)), matBody);
    hatchLid.position.set(0, 0.024 * S, hatchLen * 0.5);
    const hatchHandle = makeMesh('roof_hatch_handle', makeRoundedBox(0.24 * S, 0.032 * S, 0.040 * S, 0.008 * S, 1, 2.4), matSteel);
    hatchHandle.position.set(0, 0.062 * S, hatchLen - 0.10 * S);
    roofHatchHost.add(hatchLid, hatchHandle);

    const acPod = makeMesh('roof_nbc_filtration_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.58 * S, 0.024 * S, 2, 2.4)), matArmor);
    acPod.position.set(-0.34 * S, L.roofY + 0.072 * S, L.rearWallZ + 0.52 * S);
    chassisPivot.add(acPod);

    mountSurfaceDecal('swat_roof_unit_id', gh.roofMesh, matRoofDecal, [0.96 * S, 0.62 * S], {
        face: '+y',
        surfaceOffset: 0.005,
        offsetUV: [0, 0.78 * S],
        conformToSurface: 'auto',
        parent: gh.roofMesh
    });

    const whipPts = [
        [-gh.roofHalfW + 0.06 * S, L.roofY + 0.01 * S, L.rearWallZ + 0.24 * S],
        [-gh.roofHalfW + 0.04 * S, L.roofY + 0.44 * S, L.rearWallZ + 0.20 * S],
        [-gh.roofHalfW + 0.02 * S, L.roofY + 0.86 * S, L.rearWallZ + 0.10 * S]
    ];
    const whipAntenna = makeMesh('comms_whip_antenna_r', makeTaperedTube(whipPts, [0.018 * S, 0.010 * S, 0.005 * S], 8, 6), matSteel);
    const antennaBase = makeMesh('comms_antenna_base_r', makeRoundedBox(0.08 * S, 0.07 * S, 0.08 * S, 0.014 * S, 1, 2.4), matArmor);
    antennaBase.position.set(-gh.roofHalfW + 0.06 * S, L.roofY + 0.03 * S, L.rearWallZ + 0.24 * S);
    chassisPivot.add(whipAntenna, antennaBase);

    if (hasTacticalKit) {
        const ramZ = L.length * 0.5 + 0.22 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`ram_bumper_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.52 * S, 0.16 * S, 0.014 * S, 2, 2.4)), matArmor);
            upright.position.set(sgn * 0.44 * S, L.groundClearance + 0.34 * S, ramZ);
            makeStrutBetween(`ram_brace_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.46 * S, L.length * 0.5 - 0.02 * S], [sgn * 0.44 * S, L.groundClearance + 0.46 * S, ramZ], 0.026 * S, matSteel, { parent: chassisPivot });
            chassisPivot.add(upright);
        }
        const ramUpperBar = makeMesh('ram_crossbar_upper', makeRoundedBox(1.12 * S, 0.068 * S, 0.085 * S, 0.016 * S, 2, 2.4), matArmor);
        ramUpperBar.position.set(0, L.groundClearance + 0.52 * S, ramZ + 0.04 * S);
        const ramLowerBar = makeMesh('ram_crossbar_lower', makeRoundedBox(1.24 * S, 0.085 * S, 0.11 * S, 0.018 * S, 2, 2.4), matArmor);
        ramLowerBar.position.set(0, L.groundClearance + 0.24 * S, ramZ + 0.05 * S);
        const ramNose = makeMesh('ram_battering_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.22 * S, 0.12 * S, 0.016 * S, 2, 2.4)), matSteel);
        ramNose.position.set(0, L.groundClearance + 0.38 * S, ramZ + 0.09 * S);
        chassisPivot.add(ramUpperBar, ramLowerBar, ramNose);

        const browVisor = makeMesh('windshield_armored_visor', bakeConvexEdgeHighlight(makeRoundedBox(gh.roofHalfW * 1.96, 0.065 * S, 0.24 * S, 0.014 * S, 2, 2.4)), matArmor);
        browVisor.position.set(0, L.roofY - 0.01 * S, gh.frontTopZ + 0.08 * S);
        browVisor.rotation.x = 0.22;
        chassisPivot.add(browVisor);

        const barZ = gh.frontTopZ - 0.26 * S;
        const barFrame = makeMesh('roof_lightbar_frame', makeRoundedBox(1.26 * S, 0.095 * S, 0.22 * S, 0.018 * S, 2, 2.4), matArmor);
        barFrame.position.set(0, L.roofY + 0.068 * S, barZ);
        const strobeL = makeMesh('roof_strobe_l', makeRoundedBox(0.46 * S, 0.072 * S, 0.19 * S, 0.016 * S, 2, 2.6), matStrobeBlue, false);
        strobeL.position.set(0.36 * S, L.roofY + 0.076 * S, barZ);
        const strobeR = makeMesh('roof_strobe_r', makeRoundedBox(0.46 * S, 0.072 * S, 0.19 * S, 0.016 * S, 2, 2.6), matStrobeRed, false);
        strobeR.position.set(-0.36 * S, L.roofY + 0.076 * S, barZ);
        const strobeMid = makeMesh('roof_strobe_center', makeRoundedBox(0.22 * S, 0.074 * S, 0.18 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        strobeMid.position.set(0, L.roofY + 0.076 * S, barZ);
        chassisPivot.add(barFrame, strobeL, strobeR, strobeMid);

        const searchPod = makeMesh('roof_searchlight_housing_l', makeRoundedBox(0.18 * S, 0.15 * S, 0.20 * S, 0.026 * S, 2, 2.4), matArmor);
        searchPod.position.set(gh.roofHalfW - 0.16 * S, L.roofY + 0.095 * S, gh.frontTopZ - 0.06 * S);
        const searchLens = makeMesh('roof_searchlight_lens_l', makeRoundedBox(0.13 * S, 0.10 * S, 0.03 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        searchLens.position.set(gh.roofHalfW - 0.16 * S, L.roofY + 0.095 * S, gh.frontTopZ + 0.048 * S);
        chassisPivot.add(searchPod, searchLens);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const boardLen = (L.frontAxleZ - L.rWheel) - (L.rearAxleZ + L.rWheel) - 0.16 * S;
            const boardZ = (L.frontAxleZ + L.rearAxleZ) * 0.5;
            const runBoard = makeMesh(`side_running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.060 * S, boardLen, 0.012 * S, 2, 2.4)), matSteel);
            runBoard.position.set(sgn * (L.width * 0.5 + 0.085 * S), L.groundClearance + 0.04 * S, boardZ);
            chassisPivot.add(runBoard);

            makeStrutBetween(`roof_grab_rail_${tag}`, [sgn * (gh.roofHalfW + 0.04 * S), L.roofY + 0.08 * S, L.doorRearZ + 0.12 * S], [sgn * (gh.roofHalfW + 0.04 * S), L.roofY + 0.08 * S, L.rearWallZ + 0.18 * S], 0.018 * S, matSteel, { parent: chassisPivot });
            for (const postZ of [L.doorRearZ + 0.06 * S, rearFlankZ, L.rearWallZ + 0.22 * S]) {
                makeStrutBetween(`roof_rail_post_${tag}_${postZ > 0 ? 'f' : postZ > -1 ? 'm' : 'r'}`, [sgn * (gh.roofHalfW - 0.04 * S), L.roofY - 0.01 * S, postZ], [sgn * (gh.roofHalfW + 0.04 * S), L.roofY + 0.08 * S, postZ], 0.016 * S, matArmor, { parent: chassisPivot });
            }
            makeStrutBetween(`flank_grab_handle_${tag}`, [sgn * (flankMidX + 0.095 * S), L.roofY - 0.18 * S, L.doorRearZ - 0.16 * S], [sgn * (flankMidX + 0.095 * S), L.roofY - 0.18 * S, L.rearWallZ + 0.26 * S], 0.016 * S, matSteel, { parent: chassisPivot });
        }

        const ladderX = L.width * 0.34;
        const ladderZ = L.rearWallZ - 0.14 * S;
        for (const railOff of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`rear_ladder_rail_${railOff > 0 ? 'o' : 'i'}`, [ladderX + railOff, L.groundClearance + 0.24 * S, ladderZ], [ladderX + railOff, L.roofY + 0.06 * S, ladderZ], 0.016 * S, matSteel, { parent: chassisPivot });
        }
        for (let r = 0; r < 5; r++) {
            const ry = L.groundClearance + 0.42 * S + r * 0.36 * S;
            makeStrutBetween(`rear_ladder_rung_${r + 1}`, [ladderX - 0.14 * S, ry, ladderZ], [ladderX + 0.14 * S, ry, ladderZ], 0.013 * S, matSteel, { parent: chassisPivot });
        }

        const gearCrate = makeMesh('rear_breaching_crate_r', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.38 * S, 0.18 * S, 0.018 * S, 2, 2.4)), matArmor);
        gearCrate.position.set(-L.width * 0.30, L.groundClearance + 0.50 * S, L.rearWallZ - 0.12 * S);
        chassisPivot.add(gearCrate);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.054 * S, matArmor, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.40 * S, L.doorFrontZ - 0.58 * S], [0, 0, 0], { accepts: ['character_driver'] });
    const seatZOffsets = [rearBayCenterZ + 0.36 * S, rearBayCenterZ - 0.36 * S];
    let pSeatNum = 1;
    for (const sgn of [1, -1]) {
        for (const sz of seatZOffsets) {
            addSocket(`passenger_seat_${pSeatNum}`, chassisPivot, [sgn * (L.width * 0.28), L.groundClearance + 0.44 * S, sz], [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0], { accepts: ['character_rider'] });
            pSeatNum++;
        }
    }
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.09 * S, hatchCenterZ], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_swat_van_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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