// Asset: luxury_stretch_limousine | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | License: MIT

export const meta = {
    id: 'luxury_stretch_limousine',
    name: 'Luxury Stretch Limousine',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'limousine', 'luxury', 'car', 'city', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_executive', options: ['obsidian_executive', 'pearl_gala', 'royal_burgundy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.8, min: 5.2, max: 6.4, step: 0.2 },
        hasMoonroofAndFlags: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Executive', values: { colorway: 'obsidian_executive', accentColor: '', chassisLength: 5.8, hasMoonroofAndFlags: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pearl Town Car', values: { colorway: 'pearl_gala', accentColor: '', chassisLength: 5.2, hasMoonroofAndFlags: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Gala Open', values: { colorway: 'obsidian_executive', accentColor: '#D4A24C', chassisLength: 6.4, hasMoonroofAndFlags: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight VIP', values: { colorway: 'obsidian_executive', accentColor: '#FF9E2C', chassisLength: 6.0, hasMoonroofAndFlags: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Burgundy Salon', values: { colorway: 'royal_burgundy', accentColor: '#FFE082', chassisLength: 5.6, hasMoonroofAndFlags: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vip_red_carpet_entrance', 'city_asphalt_boulevard', 'chauffeur_vinyl_driver', 'executive_luxury_suv'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_executive', 'pearl_gala', 'royal_burgundy'], 'obsidian_executive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 5.2, 6.4, 5.8);
    const hasMoonroofAndFlags = options.hasMoonroofAndFlags !== undefined ? Boolean(options.hasMoonroofAndFlags) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasMoonroofAndFlags, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_executive: { body: '#1C2028', trim: '#232832', interior: '#7A4B2E', rim: '#D4DCE5', caliper: '#D4A24C', flag: '#B8293D', light: '#FFF3D6', opera: '#FFAE42' },
        pearl_gala: { body: '#F2EFE9', trim: '#2C313A', interior: '#5C3A28', rim: '#DCE3EC', caliper: '#C99A3E', flag: '#244A8A', light: '#E6F7FF', opera: '#FFBE55' },
        royal_burgundy: { body: '#5C1A2A', trim: '#221E24', interior: '#D9C3A3', rim: '#D4A24C', caliper: '#A8263C', flag: '#D4A24C', light: '#FFF1CC', opera: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_executive;
    const lightHex = resolveHex(accentColor, pal.light);
    const operaHex = resolveHex(accentColor, pal.opera);

    const len = chassisLength * S;
    const frontAxleZ = len * 0.355;
    const rearAxleZ = -len * 0.355;
    const doorFrontZ = frontAxleZ - 0.62 * S;
    const doorRearZ = doorFrontZ - 0.92 * S;
    const ghFrontTopZ = doorFrontZ - 0.40 * S;
    const ghRearBotZ = rearAxleZ + 0.06 * S;
    const ghRearTopZ = ghRearBotZ + 0.38 * S;

    const L = strictLayout({
        S,
        length: len,
        halfL: len * 0.5,
        width: 1.96 * S,
        halfW: 0.98 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.88 * S,
        roofY: 1.62 * S,
        rWheel: 0.39 * S,
        tireW: 0.28 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.86 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.34 * S,
        ghFrontTopZ,
        ghRearBotZ,
        ghRearTopZ,
        cabinHalfW: 0.89 * S,
        roofHalfW: 0.74 * S,
        vipCenterZ: (doorRearZ + ghRearBotZ) * 0.5
    });

    const matBody = makeMat('mat_limo_body', 'primary_surface', { color: pal.body, roughness: 0.16, metalness: 0.18, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08 });
    const matTrim = makeMat('mat_limo_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.06, microKind: 'leather' });
    const matInterior = makeMat('mat_limo_interior', 'cloth_accent', { color: pal.interior, roughness: 0.66, metalness: 0.02, microKind: 'leather' });
    const matWood = makeMat('mat_limo_wood', 'wood_natural', { color: '#5A331E', roughness: 0.42, metalness: 0.04, microKind: 'wood' });
    const matChrome = makeMat('mat_limo_chrome', 'metal_hardware', { color: '#DDE5EE', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94 });
    const matGold = makeMat('mat_limo_gold', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFlag = makeMat('mat_limo_flag', 'cloth_accent', { color: pal.flag, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matTire = makeMat('mat_limo_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_limo_rim', 'metal_hardware', { color: pal.rim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_limo_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_limo_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.24, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_limo_glass', 'glass_clear', { color: '#5B8EA8', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_limo_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matOperaLight = makeMat('mat_limo_operalight', 'emissive_core', {
        color: operaHex, roughness: 0.16, metalness: 0.05,
        emissive: operaHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: operaHex, dayEmissiveIntensity: 0.25, nightEmissive: operaHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_limo_taillight', 'emissive_core', {
        color: '#E62238', roughness: 0.14, metalness: 0.05,
        emissive: '#E62238', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#E62238', dayEmissiveIntensity: 0.28, nightEmissive: '#E62238', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('decal_limo_plate', (ctx, w, h) => {
        ctx.fillStyle = '#15181F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F5E4B8';
        ctx.font = 'bold 108px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIP 001', w * 0.5, h * 0.54, w - 72);
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.18, transparent: false });

    const matCrestDecal = makeCanvasDecal('decal_limo_crest', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8C46A';
        ctx.font = 'bold 96px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V', w * 0.5, h * 0.53, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_executive;
        const lx = rHex(applied.accentColor, p.light);
        const ox = rHex(applied.accentColor, p.opera);
        if (matByName.mat_limo_body) matByName.mat_limo_body.color.set(p.body);
        if (matByName.mat_limo_trim) matByName.mat_limo_trim.color.set(p.trim);
        if (matByName.mat_limo_interior) matByName.mat_limo_interior.color.set(p.interior);
        if (matByName.mat_limo_rim) matByName.mat_limo_rim.color.set(p.rim);
        if (matByName.mat_limo_caliper) matByName.mat_limo_caliper.color.set(p.caliper);
        if (matByName.mat_limo_flag) matByName.mat_limo_flag.color.set(p.flag);
        if (matByName.mat_limo_headlight) {
            matByName.mat_limo_headlight.color.set(lx);
            setDayEmissive(matByName.mat_limo_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_limo_headlight, lx, 1.55);
        }
        if (matByName.mat_limo_operalight) {
            matByName.mat_limo_operalight.color.set(ox);
            setDayEmissive(matByName.mat_limo_operalight, ox, 0.25);
            setNightEmissive(matByName.mat_limo_operalight, ox, 1.4);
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
        trunkSlopeDrop: 0.04 * S,
        hoodLength: (L.halfL - L.doorFrontZ) * 0.92,
        trunkLength: (L.halfL + L.ghRearBotZ) * 0.90,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('limo_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Front formal bumper, waterfall grille & hood ornament
    const frontBumper = makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.13 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.085 * S, L.halfL - 0.01 * S);
    const frontApron = makeMesh('front_lower_apron', makeRoundedBox(L.width * 0.95, 0.075 * S, 0.18 * S, 0.016 * S, 2, 2.5), matTrim);
    frontApron.position.set(0, L.groundClearance + 0.02 * S, L.halfL - 0.05 * S);
    const grilleFrame = markNamedPart(makeMesh('front_waterfall_grille', makeRecessedPanel(0.76 * S, 0.42 * S, 0.10 * S, 0.036 * S, 0.055 * S, 0.012 * S), matChrome));
    grilleFrame.position.set(0, L.groundClearance + 0.39 * S, L.halfL - 0.01 * S);
    chassisPivot.add(frontBumper, frontApron, grilleFrame);

    for (let i = -3; i <= 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 4}`, makeRoundedBox(0.020 * S, 0.35 * S, 0.032 * S, 0.005 * S, 1, 2.4), matChrome);
        slat.position.set(i * 0.088 * S, L.groundClearance + 0.39 * S, L.halfL + 0.016 * S);
        chassisPivot.add(slat);
    }

    const ornamentBaseGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.022 * S], [0.012 * S, 0.055 * S], [0, 0.062 * S]], 10);
    const ornamentBase = makeMesh('hood_ornament_base', ornamentBaseGeo, matGold);
    ornamentBase.position.set(0, L.beltlineY - 0.055 * S, L.halfL - 0.10 * S);
    const ornamentCrest = makeMesh('hood_ornament_wings', makeRoundedBox(0.016 * S, 0.075 * S, 0.065 * S, 0.004 * S, 1, 2.4), matGold);
    ornamentCrest.position.set(0, L.beltlineY + 0.015 * S, L.halfL - 0.10 * S);
    chassisPivot.add(ornamentBase, ornamentCrest);
    ornamentBaseGeo.dispose();

    const plateFrontBack = makeMesh('front_plate_backing', makeRoundedBox(0.42 * S, 0.12 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
    plateFrontBack.position.set(0, L.groundClearance + 0.10 * S, L.halfL + 0.095 * S);
    chassisPivot.add(plateFrontBack);
    mountSurfaceDecal('front_plate_decal', plateFrontBack, matPlateDecal, [0.38 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Rear formal bumper, taillight bar, dual chrome exhausts & license recess
    const rearBumper = makeMesh('rear_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.14 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.09 * S, -L.halfL + 0.01 * S);
    const rearValance = makeMesh('rear_lower_valance', makeRoundedBox(L.width * 0.94, 0.085 * S, 0.18 * S, 0.016 * S, 2, 2.5), matTrim);
    rearValance.position.set(0, L.groundClearance + 0.025 * S, -L.halfL + 0.05 * S);
    const rearChromeStrip = makeMesh('rear_trunk_chrome_bar', makeRoundedBox(L.width * 0.86, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5), matChrome);
    rearChromeStrip.position.set(0, L.beltlineY - 0.10 * S, -L.halfL - 0.006 * S);
    const rearPlateRecess = makeMesh('rear_plate_recess', makeRecessedPanel(0.48 * S, 0.18 * S, 0.06 * S, 0.024 * S, 0.026 * S, 0.006 * S), matTrim);
    rearPlateRecess.rotation.y = Math.PI;
    rearPlateRecess.position.set(0, L.groundClearance + 0.34 * S, -L.halfL + 0.008 * S);
    const plateRearBack = makeMesh('rear_plate_backing', makeRoundedBox(0.40 * S, 0.125 * S, 0.022 * S, 0.004 * S, 1, 2.4), matChrome);
    plateRearBack.position.set(0, L.groundClearance + 0.34 * S, -L.halfL - 0.008 * S);
    chassisPivot.add(rearBumper, rearValance, rearChromeStrip, rearPlateRecess, plateRearBack);
    mountSurfaceDecal('rear_plate_decal', plateRearBack, matPlateDecal, [0.37 * S, 0.11 * S], { face: '-z', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.14 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.56 * S, L.groundClearance + 0.04 * S, -L.halfL - 0.05 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Classic Limousine Boomerang Trunk Antenna (Hero Back-3/4 & Top-Down Focal)
    const boomBase = makeMesh('boomerang_antenna_base', makeRoundedBox(0.11 * S, 0.05 * S, 0.14 * S, 0.012 * S, 1, 2.4), matChrome);
    boomBase.position.set(0, L.beltlineY - 0.015 * S, -L.halfL + 0.38 * S);
    chassisPivot.add(boomBase);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `boomerang_wing_${sgn > 0 ? 'l' : 'r'}`,
            [0, L.beltlineY + 0.025 * S, -L.halfL + 0.40 * S],
            [sgn * 0.32 * S, L.beltlineY + 0.055 * S, -L.halfL + 0.14 * S],
            [0.016 * S, 0.010 * S], matChrome, { parent: chassisPivot }
        );
    }

    // Greenhouse, Openable Front Chauffeur Doors & Side Mirrors
    const gh = buildVehicleGreenhouse('limo_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabinHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.ghFrontTopZ,
        rearBotZ: L.ghRearBotZ,
        rearTopZ: L.ghRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // Front Chauffeur Interior + Rear VIP Stretch Lounge & Privacy Divider
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.doorRearZ + 0.34 * S, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior, hardware: matChrome });

    const divZ = L.doorRearZ - 0.08 * S;
    const dividerLower = makeMesh('vip_privacy_credenza', makeRoundedBox(L.width * 0.80, 0.56 * S, 0.18 * S, 0.02 * S, 2, 2.4), matWood);
    dividerLower.position.set(0, L.groundClearance + 0.36 * S, divZ);
    const dividerGlass = makeMesh('vip_privacy_glass', makeRoundedBox(L.width * 0.72, 0.54 * S, 0.028 * S, 0.008 * S, 1, 2.4), matGlass, false);
    dividerGlass.position.set(0, L.beltlineY + 0.30 * S, divZ);
    const rearBenchBase = makeMesh('vip_rear_sofa_cushion', makeRoundedBox(L.width * 0.78, 0.24 * S, 0.58 * S, 0.045 * S, 2, 2.4), matInterior);
    rearBenchBase.position.set(0, L.groundClearance + 0.24 * S, L.ghRearBotZ + 0.44 * S);
    const rearBenchBack = makeMesh('vip_rear_sofa_backrest', makeRoundedBox(L.width * 0.78, 0.62 * S, 0.18 * S, 0.045 * S, 2, 2.4), matInterior);
    rearBenchBack.position.set(0, L.groundClearance + 0.58 * S, L.ghRearBotZ + 0.20 * S);
    const sideLounge = makeMesh('vip_side_bench', makeRoundedBox(0.42 * S, 0.24 * S, Math.max(0.8 * S, L.doorRearZ - L.ghRearBotZ - 1.05 * S), 0.04 * S, 2, 2.4), matInterior);
    sideLounge.position.set(-L.width * 0.26, L.groundClearance + 0.24 * S, L.vipCenterZ + 0.12 * S);
    const barTable = makeMesh('vip_walnut_console', makeRoundedBox(0.32 * S, 0.36 * S, 0.88 * S, 0.025 * S, 2, 2.4), matWood);
    barTable.position.set(L.width * 0.28, L.groundClearance + 0.26 * S, L.vipCenterZ + 0.14 * S);
    const bottleGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.14 * S], [0.015 * S, 0.22 * S], [0.015 * S, 0.27 * S], [0, 0.27 * S]], 10);
    const champagneBottle = makeMesh('vip_champagne_bottle', bottleGeo, matGold);
    champagneBottle.position.set(L.width * 0.28, L.groundClearance + 0.43 * S, L.vipCenterZ + 0.26 * S);
    chassisPivot.add(dividerLower, dividerGlass, rearBenchBase, rearBenchBack, sideLounge, barTable, champagneBottle);
    bottleGeo.dispose();

    // Formal Roof Landau Seam, Center Shark-Fin & Optional Panoramic Moonroof + Diplomatic Flags
    const roofSpanZ = L.ghFrontTopZ - L.ghRearTopZ;
    const roofMidZ = (L.ghFrontTopZ + L.ghRearTopZ) * 0.5;
    const landauBand = makeMesh('roof_landau_chrome_band', makeRoundedBox(L.roofHalfW * 1.98, 0.022 * S, 0.055 * S, 0.008 * S, 1, 2.4), matChrome);
    landauBand.position.set(0, L.roofY + 0.026 * S, L.doorRearZ - 0.18 * S);
    const roofFin = makeMesh('roof_shark_fin', makeRoundedBox(0.032 * S, 0.075 * S, 0.18 * S, 0.008 * S, 1, 2.4), matBody);
    roofFin.position.set(0, L.roofY + 0.048 * S, L.ghRearTopZ + 0.14 * S);
    chassisPivot.add(landauBand, roofFin);

    if (hasMoonroofAndFlags) {
        const moonW = L.roofHalfW * 1.38;
        const moonL = Math.min(roofSpanZ * 0.48, 1.32 * S);
        const moonFrame = markNamedPart(makeMesh('vip_panoramic_moonroof', makeRecessedPanel(moonW, 0.045 * S, moonL, 0.048 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matChrome));
        moonFrame.position.set(0, L.roofY + 0.026 * S, roofMidZ - 0.14 * S);
        const moonGlass = makeMesh('vip_moonroof_glass', makeRoundedBox(moonW - 0.08 * S, 0.018 * S, moonL - 0.08 * S, 0.006 * S, 1, 2.4), matGlass, false);
        moonGlass.position.set(0, L.roofY + 0.032 * S, roofMidZ - 0.14 * S);
        chassisPivot.add(moonFrame, moonGlass);

        // Diplomatic Front Fender Pennant Flagstaffs + Asymmetric Left Sat-Comm Pod
        const satPod = makeMesh('roof_satcomm_pod', makeRoundedBox(0.18 * S, 0.048 * S, 0.24 * S, 0.016 * S, 2, 2.4), matTrim);
        satPod.position.set(0.32 * S, L.roofY + 0.034 * S, L.ghRearTopZ + 0.30 * S);
        chassisPivot.add(satPod);

        const finialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.012 * S], [0, 0.028 * S]], 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * (L.halfW - 0.12 * S);
            const fz = L.halfL - 0.36 * S;
            makeStrutBetween(`diplomatic_flagpole_${tag}`, [fx, L.beltlineY - 0.07 * S, fz], [fx, L.beltlineY + 0.34 * S, fz - 0.03 * S], 0.009 * S, matChrome, { parent: chassisPivot });
            const finial = makeMesh(`flagpole_finial_${tag}`, finialGeo, matGold);
            finial.position.set(fx, L.beltlineY + 0.335 * S, fz - 0.03 * S);
            const pennant = makeMesh(`diplomatic_pennant_${tag}`, makeRoundedBox(0.012 * S, 0.13 * S, 0.21 * S, 0.004 * S, 1, 2.4), matFlag);
            pennant.position.set(fx, L.beltlineY + 0.255 * S, fz - 0.135 * S);
            chassisPivot.add(finial, pennant);
        }
        finialGeo.dispose();
    }

    // Side Chrome Coachlines, Stretch Mid-Pillars, Opera Coach Lamps, VIP Handles & Head/Taillights
    const midCoachSpan = Math.max(0.55 * S, (L.doorRearZ - 0.04 * S) - (L.rearAxleZ + L.rWheel + 0.12 * S));
    const midCoachZ = ((L.doorRearZ - 0.04 * S) + (L.rearAxleZ + L.rWheel + 0.12 * S)) * 0.5;
    const operaX = L.cabinHalfW - (L.cabinHalfW - L.roofHalfW) * 0.45;
    const operaY = L.beltlineY + (L.roofY - L.beltlineY) * 0.46;
    const medallionGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.014 * S], [0.056 * S, 0.020 * S], [0, 0.020 * S]], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Stretch coach chrome sill & beltline moldings (behind front door cutout)
        const rockerTrim = makeMesh(`side_rocker_chrome_${tag}`, makeRoundedBox(0.028 * S, 0.052 * S, midCoachSpan, 0.008 * S, 1, 2.4), matChrome);
        rockerTrim.position.set(sgn * (L.halfW + 0.008 * S), L.groundClearance + 0.095 * S, midCoachZ);
        const beltTrim = makeMesh(`side_belt_chrome_${tag}`, makeRoundedBox(0.022 * S, 0.026 * S, midCoachSpan + 0.10 * S, 0.006 * S, 1, 2.4), matChrome);
        beltTrim.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY - 0.06 * S, midCoachZ);
        const rearDoorHandle = makeMesh(`vip_door_handle_${tag}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.17 * S, 0.008 * S, 1, 2.4), matChrome);
        rearDoorHandle.position.set(sgn * (L.halfW + 0.012 * S), L.beltlineY - 0.13 * S, L.ghRearBotZ + 0.58 * S);

        // Stretch center mullion pillar + opera coach lamp + circular crest plaque
        makeStrutBetween(
            `stretch_mid_pillar_${tag}`,
            [sgn * L.cabinHalfW, L.beltlineY - 0.02 * S, L.vipCenterZ],
            [sgn * L.roofHalfW, L.roofY - 0.01 * S, L.vipCenterZ],
            0.034 * S, matTrim, { parent: chassisPivot }
        );
        const operaFrame = makeMesh(`opera_lamp_frame_${tag}`, makeRoundedBox(0.034 * S, 0.19 * S, 0.062 * S, 0.008 * S, 1, 2.4), matChrome);
        operaFrame.position.set(sgn * (operaX + 0.012 * S), operaY, L.ghRearTopZ - 0.06 * S);
        const operaLens = makeMesh(`opera_lamp_lens_${tag}`, makeRoundedBox(0.024 * S, 0.14 * S, 0.036 * S, 0.006 * S, 1, 2.4), matOperaLight, false);
        operaLens.position.set(sgn * (operaX + 0.022 * S), operaY, L.ghRearTopZ - 0.06 * S);

        const plaque = makeMesh(`c_pillar_medallion_${tag}`, medallionGeo, matGold);
        plaque.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        plaque.position.set(sgn * (L.halfW + 0.004 * S), L.beltlineY - 0.22 * S, L.ghRearBotZ + 0.24 * S);
        chassisPivot.add(rockerTrim, beltTrim, rearDoorHandle, operaFrame, operaLens, plaque);
        mountSurfaceDecal(`c_pillar_crest_${tag}`, plaque, matCrestDecal, [0.102 * S, 0.102 * S], { face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 });

        // Twin-projector headlights & formal vertical-fin taillights
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.17 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matChrome);
        hlBezel.position.set(sgn * 0.66 * S, hlY, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.31 * S, 0.105 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.66 * S, hlY, L.halfL + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.42 * S, 0.16 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.006 * S), matChrome);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.20 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.35 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.20 * S, -L.halfL - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }
    medallionGeo.dispose();

    // Axles, Chrome-Lip Fender Flares & Articulated Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.034 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matChrome);
            flare.position.set(sgn * (L.halfW + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 7 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.40 * S, L.groundClearance + 0.36 * S, L.ghRearBotZ + 0.52 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.40 * S, L.groundClearance + 0.36 * S, L.ghRearBotZ + 0.52 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', chassisPivot, [-0.48 * S, L.groundClearance + 0.36 * S, L.vipCenterZ + 0.34 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_4', chassisPivot, [-0.48 * S, L.groundClearance + 0.36 * S, L.vipCenterZ - 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    addAutoCollider(chassisPivot, { name: 'col_limo_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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