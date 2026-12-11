// Asset: offroad_jeep | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 4x4 Expedition Offroad Jeep
export const meta = {
    id: 'offroad_jeep',
    name: 'Offroad Expedition Jeep',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_rack_cargo'],
    sceneTags: ['vehicle', 'jeep', 'offroad', 'suv', 'expedition', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'desert_sand', 'rescue_crimson', 'expedition_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.68, max: 4.28, step: 0.12 },
        hasExpeditionGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Expedition', values: { colorway: 'ranger_olive', accentColor: '', chassisLength: 3.96, hasExpeditionGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trail', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 3.68, hasExpeditionGear: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Overland Max Open', values: { colorway: 'rescue_crimson', accentColor: '', chassisLength: 4.28, hasExpeditionGear: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Recon', values: { colorway: 'expedition_navy', accentColor: '#FF9E2C', chassisLength: 4.04, hasExpeditionGear: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Cruiser Open', values: { colorway: 'desert_sand', accentColor: '#00E5FF', chassisLength: 3.80, hasExpeditionGear: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['expedition_camp_trailer', 'dirt_trail_road_segment', 'vinyl_trail_ranger', 'offroad_recovery_winch_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'desert_sand', 'rescue_crimson', 'expedition_navy'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.68, 4.28, 3.96);
    const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasExpeditionGear, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ranger_olive: { body: '#4A6343', trim: '#252930', steel: '#363C45', rim: '#474E59', gear: '#E06D2B', caliper: '#E06D2B', light: '#FFF1C9' },
        desert_sand: { body: '#C9B182', trim: '#282B31', steel: '#3A3E46', rim: '#3D424B', gear: '#C93B4B', caliper: '#C93B4B', light: '#FFF1C9' },
        rescue_crimson: { body: '#C4383F', trim: '#23272E', steel: '#343A43', rim: '#BCC6D1', gear: '#F4B426', caliper: '#F4B426', light: '#E6F9FF' },
        expedition_navy: { body: '#2E4663', trim: '#1E232B', steel: '#2F3640', rim: '#9AA6B4', gear: '#FF9E2C', caliper: '#FF9E2C', light: '#D8F5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const lightHex = resolveHex(accentColor, pal.light);
    const gearHex = resolveHex(accentColor, pal.gear);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.02 * S,
        roofY: 1.72 * S,
        rWheel: 0.44 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.52 * S,
        doorRearZ: -0.34 * S,
        doorBotY: 0.46 * S,
        ghFrontTopZ: 0.28 * S,
        ghRearBotZ: -chassisLength * 0.44 * S,
        ghRearTopZ: -chassisLength * 0.40 * S,
        hasExpeditionGear
    });

    const matBody = makeMat('mat_jeep_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.24, roleProfile.roughnessLadder.armorOrPaint), metalness: 0.16,
        hdrClearcoat: 0.62, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_jeep_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.05, microKind: 'rubber', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_jeep_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_jeep_chrome', 'metal_hardware', {
        color: '#CDD7E2', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_jeep_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jeep_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jeep_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jeep_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGear = makeMat('mat_jeep_gear', 'cloth_accent', {
        color: gearHex, roughness: 0.44, metalness: 0.06
    });
    const matGlass = makeMat('mat_jeep_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_jeep_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_jeep_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_jeep_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matHoodDecal = makeCanvasDecal('mat_jeep_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 30, 36, 0.88)';
        ctx.fillRect(24, 16, w - 48, h - 32);
        ctx.strokeStyle = gearHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(32, 24, w - 64, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.5 + 56, h * 0.62);
        ctx.lineTo(w * 0.5 + 14, h * 0.62);
        ctx.lineTo(w * 0.5, h * 0.42);
        ctx.lineTo(w * 0.5 - 14, h * 0.62);
        ctx.lineTo(w * 0.5 - 56, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = gearHex;
        ctx.fillText('4X4 TRAIL', w * 0.5, h - 44, w - 96);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.05, transparent: true });

    const matPlateDecal = makeCanvasDecal('mat_jeep_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2F4F7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252930';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = gearHex;
        ctx.fillRect(16, 16, w - 32, 42);
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#1E232B';
        ctx.fillText('EXPEDITION', w * 0.5, 47, w - 48);
        ctx.font = 'bold 92px monospace';
        ctx.fillStyle = '#1C2026';
        ctx.fillText('OP-404', w * 0.5, h - 52, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const lx = rHex(applied.accentColor, p.light);
        const gx = rHex(applied.accentColor, p.gear);
        if (matByName.mat_jeep_body) matByName.mat_jeep_body.color.set(p.body);
        if (matByName.mat_jeep_trim) matByName.mat_jeep_trim.color.set(p.trim);
        if (matByName.mat_jeep_steel) matByName.mat_jeep_steel.color.set(p.steel);
        if (matByName.mat_jeep_rim) matByName.mat_jeep_rim.color.set(p.rim);
        if (matByName.mat_jeep_gear) matByName.mat_jeep_gear.color.set(gx);
        if (matByName.mat_jeep_caliper) matByName.mat_jeep_caliper.color.set(gx);
        if (matByName.mat_jeep_headlight) {
            matByName.mat_jeep_headlight.color.set(lx);
            setDayEmissive(matByName.mat_jeep_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_jeep_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.035 * S, trunkSlopeDrop: 0.015 * S,
        hoodLength: L.length * 0.34, trunkLength: 0.18 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('jeep_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const gh = buildVehicleGreenhouse('jeep_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.455, roofHalfW: L.width * 0.415,
        frontBotZ: L.doorFrontZ, frontTopZ: L.ghFrontTopZ,
        rearBotZ: L.ghRearBotZ, rearTopZ: L.ghRearTopZ,
        roofThick: 0.075 * S, pillarRadius: 0.042 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: gearHex
    }, { trim: matTrim });

    // Front Bumper, Skid Plate, Winch & 7-Slot Jeep Grille
    const frontZ = L.length * 0.5;
    const rearZ = -L.length * 0.5;
    const frontBumper = markNamedPart(makeMesh('front_offroad_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.20 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matSteel));
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, frontZ + 0.04 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.05 * S, 0.36 * S, 0.012 * S, 2, 2.5)), matChrome);
    skidPlate.position.set(0, L.groundClearance + 0.01 * S, frontZ - 0.04 * S);
    skidPlate.rotation.x = 0.42;

    const grillePanel = markNamedPart(makeMesh('front_grille_panel', makeRecessedPanel(L.width * 0.54, 0.36 * S, 0.08 * S, 0.026 * S, 0.044 * S, 0.008 * S), matTrim));
    grillePanel.position.set(0, L.groundClearance + 0.46 * S, frontZ - 0.01 * S);
    chassisPivot.add(frontBumper, skidPlate, grillePanel);

    const slatGeo = makeRoundedBox(0.036 * S, 0.28 * S, 0.034 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 7; i++) {
        const sx = (-0.36 + i * 0.12) * S;
        const slat = makeMesh(`grille_slat_${i + 1}`, slatGeo, matBody);
        slat.position.set(sx, L.groundClearance + 0.46 * S, frontZ + 0.014 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    const winchDrumGeo = makeLatheProfile([[0, -0.14 * S], [0.068 * S, -0.14 * S], [0.068 * S, -0.11 * S], [0.046 * S, -0.10 * S], [0.046 * S, 0.10 * S], [0.068 * S, 0.11 * S], [0.068 * S, 0.14 * S], [0, 0.14 * S]], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matChrome);
    winchDrum.position.set(0, L.groundClearance + 0.26 * S, frontZ + 0.06 * S);
    const fairlead = makeMesh('winch_fairlead', makeRoundedBox(0.24 * S, 0.065 * S, 0.045 * S, 0.01 * S, 1, 2.6), matChrome);
    fairlead.position.set(0, L.groundClearance + 0.18 * S, frontZ + 0.16 * S);
    chassisPivot.add(winchDrum, fairlead);
    winchDrumGeo.dispose();

    const bullbarGeo = makeTaperedTube([
        [-0.44 * S, L.groundClearance + 0.20 * S, frontZ + 0.06 * S],
        [-0.36 * S, L.groundClearance + 0.56 * S, frontZ + 0.12 * S],
        [0, L.groundClearance + 0.60 * S, frontZ + 0.13 * S],
        [0.36 * S, L.groundClearance + 0.56 * S, frontZ + 0.12 * S],
        [0.44 * S, L.groundClearance + 0.20 * S, frontZ + 0.06 * S]
    ], 0.032 * S, 18, 8);
    chassisPivot.add(makeMesh('front_bullbar', bullbarGeo, matSteel));
    bullbarGeo.dispose();

    // Round Iconic Headlights, Amber Markers & Front Tow Shackles
    const hlRingGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.122 * S, 0.03 * S], [0.115 * S, 0.065 * S], [0.088 * S, 0.065 * S], [0.088 * S, 0.018 * S], [0, 0.018 * S]], 14);
    hlRingGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.086 * S, 0], [0.084 * S, 0.022 * S], [0.045 * S, 0.036 * S], [0, 0.038 * S]], 12);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const shackleGeo = new THREE.TorusGeometry(0.048 * S, 0.015 * S, 6, 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlX = sgn * 0.68 * S;
        const hlY = L.groundClearance + 0.48 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, hlRingGeo, matTrim);
        hlBezel.position.set(hlX, hlY, frontZ - 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        hlLens.position.set(hlX, hlY, frontZ + 0.014 * S);
        const marker = makeMesh(`front_amber_marker_${tag}`, makeRoundedBox(0.11 * S, 0.045 * S, 0.032 * S, 0.008 * S, 1, 2.6), matAmber, false);
        marker.position.set(hlX, hlY - 0.16 * S, frontZ + 0.008 * S);

        const towMount = makeMesh(`front_tow_mount_${tag}`, makeRoundedBox(0.065 * S, 0.085 * S, 0.08 * S, 0.01 * S, 1, 2.5), matSteel);
        towMount.position.set(sgn * 0.48 * S, L.groundClearance + 0.14 * S, frontZ + 0.15 * S);
        const shackle = makeMesh(`front_tow_shackle_${tag}`, shackleGeo, matGear);
        shackle.position.set(sgn * 0.48 * S, L.groundClearance + 0.11 * S, frontZ + 0.18 * S);
        shackle.rotation.y = Math.PI * 0.5;

        const latch = makeMesh(`hood_latch_${tag}`, makeRoundedBox(0.036 * S, 0.08 * S, 0.045 * S, 0.008 * S, 1, 2.6), matTrim);
        latch.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.beltlineY - 0.06 * S, frontZ - 0.34 * S);

        const slider = makeMesh(`rock_slider_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.075 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.016 * S, 2, 2.5)), matSteel);
        slider.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance + 0.02 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);

        chassisPivot.add(hlBezel, hlLens, marker, towMount, shackle, latch, slider);
    }
    hlRingGeo.dispose();
    hlLensGeo.dispose();

    // Sculpted Hood Power Dome + Hood Expedition Decal + Wipers
    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.075 * S, L.length * 0.27, 0.024 * S, { segments: 2, smoothness: 2.5, taper: 0.84 })), matBody);
    hoodDome.position.set(0, L.beltlineY + 0.012 * S, L.doorFrontZ + L.length * 0.165);
    chassisPivot.add(hoodDome);
    mountSurfaceDecal('hood_expedition_decal', hoodDome, matHoodDecal, [0.58 * S, 0.34 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const wx of [-0.34 * S, 0.26 * S]) {
        makeStrutBetween(`wiper_blade_${wx > 0 ? 'l' : 'r'}`, [wx, L.beltlineY + 0.035 * S, L.doorFrontZ + 0.02 * S], [wx + 0.36 * S, L.beltlineY + 0.08 * S, L.doorFrontZ - 0.01 * S], 0.011 * S, matTrim, { parent: chassisPivot });
    }

    // Rear Bumper, Taillights, Exhaust, License Plate & Tailgate Spare Tire
    const rearBumper = markNamedPart(makeMesh('rear_offroad_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.19 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matSteel));
    rearBumper.position.set(0, L.groundClearance + 0.13 * S, rearZ - 0.03 * S);
    const hitch = makeMesh('rear_tow_hitch', makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.012 * S, 1, 2.5), matSteel);
    hitch.position.set(0, L.groundClearance + 0.08 * S, rearZ - 0.13 * S);
    chassisPivot.add(rearBumper, hitch);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.18 * S], [0.036 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaust = makeMesh('rear_exhaust_tip', exhaustGeo, matChrome);
    exhaust.position.set(-0.56 * S, L.groundClearance + 0.05 * S, rearZ - 0.10 * S);
    chassisPivot.add(exhaust);
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.26 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.44 * S, rearZ + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.105 * S, 0.19 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.44 * S, rearZ - 0.022 * S);
        const rearShackle = makeMesh(`rear_tow_shackle_${tag}`, shackleGeo, matGear);
        rearShackle.position.set(sgn * 0.52 * S, L.groundClearance + 0.10 * S, rearZ - 0.15 * S);
        rearShackle.rotation.y = Math.PI * 0.5;
        chassisPivot.add(tlBezel, tlLens, rearShackle);
    }
    shackleGeo.dispose();

    const plateMount = makeMesh('rear_plate_mount', makeRoundedBox(0.38 * S, 0.19 * S, 0.028 * S, 0.006 * S, 1, 2.6), matTrim);
    plateMount.position.set(0.46 * S, L.groundClearance + 0.36 * S, rearZ - 0.015 * S);
    chassisPivot.add(plateMount);
    mountSurfaceDecal('rear_license_plate', plateMount, matPlateDecal, [0.34 * S, 0.165 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Full-Size Tailgate Spare Tire (Asymmetrically offset -X to balance rear jerry can / plate)
    const spareCarrier = makeGroup('rear_spare_carrier');
    spareCarrier.position.set(-0.18 * S, L.beltlineY - 0.02 * S, rearZ - L.tireW * 0.54);
    const spareMountArm = makeMesh('spare_carrier_arm', makeRoundedBox(0.18 * S, 0.18 * S, L.tireW * 0.65, 0.016 * S, 1, 2.5), matSteel);
    spareMountArm.position.set(0, 0, L.tireW * 0.32);
    spareCarrier.add(spareMountArm);
    const spareWheelWrap = makeGroup('spare_wheel_wrap');
    spareWheelWrap.rotation.y = Math.PI * 0.5;
    buildVehicleWheel('wheel_spare', spareWheelWrap, { scale: S, wheelR: L.rWheel * 0.94, tireW: L.tireW * 0.92, side: 'l' }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matSteel });
    spareCarrier.add(spareWheelWrap);
    chassisPivot.add(spareCarrier);

    // Asymmetric Fuel Cap (+X) & CB Whip Antenna (+X rear)
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.062 * S, 0.024 * S], [0, 0.024 * S]], 12);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCap = makeMesh('fuel_filler_cap', fuelCapGeo, matTrim);
    fuelCap.position.set(L.width * 0.5 - 0.004 * S, L.beltlineY - 0.14 * S, L.rearAxleZ - 0.16 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const antennaGeo = makeTaperedTube([
        [L.width * 0.45, L.beltlineY - 0.02 * S, rearZ + 0.06 * S],
        [L.width * 0.47, L.roofY + 0.24 * S, rearZ - 0.02 * S],
        [L.width * 0.48, L.roofY + 0.62 * S, rearZ - 0.14 * S]
    ], [0.016 * S, 0.009 * S, 0.004 * S], 10, 6);
    chassisPivot.add(makeMesh('cb_whip_antenna', antennaGeo, matSteel));
    antennaGeo.dispose();

    // Roof Ribbing (Always present for clean top-down silhouette)
    const ribGeo = makeRoundedBox(0.055 * S, 0.022 * S, (L.ghFrontTopZ - L.ghRearTopZ) * 0.82, 0.008 * S, 1, 2.5);
    for (const rx of [-0.36 * S, 0, 0.36 * S]) {
        const rib = makeMesh(`roof_rib_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`, ribGeo, matBody);
        rib.position.set(rx, L.roofY + 0.036 * S, (L.ghFrontTopZ + L.ghRearTopZ) * 0.5);
        chassisPivot.add(rib);
    }
    ribGeo.dispose();

    // Structural Toggle: Expedition Roof Rack, LED Bar, Recovery Boards, Cargo Case, Jerry Can & Safari Snorkel
    if (L.hasExpeditionGear) {
        const rackLen = (L.ghFrontTopZ - L.ghRearTopZ) * 0.88;
        const rackW = L.width * 0.74;
        const rackMidZ = (L.ghFrontTopZ + L.ghRearTopZ) * 0.5 - 0.04 * S;
        const rackY = L.roofY + 0.12 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideRail = makeMesh(`roof_rack_rail_${tag}`, makeRoundedBox(0.042 * S, 0.045 * S, rackLen, 0.012 * S, 1, 2.5), matSteel);
            sideRail.position.set(sgn * rackW * 0.5, rackY, rackMidZ);
            chassisPivot.add(sideRail);
            for (const fz of [rackMidZ + rackLen * 0.36, rackMidZ - rackLen * 0.36]) {
                makeStrutBetween(`rack_post_${tag}_${fz > rackMidZ ? 'f' : 'r'}`, [sgn * rackW * 0.48, L.roofY + 0.01 * S, fz], [sgn * rackW * 0.5, rackY, fz], 0.022 * S, matSteel, { parent: chassisPivot });
            }
        }
        for (let i = 0; i < 4; i++) {
            const cz = rackMidZ - rackLen * 0.44 + (i / 3) * rackLen * 0.88;
            const crossbar = makeMesh(`roof_rack_bar_${i + 1}`, makeRoundedBox(rackW, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5), matSteel);
            crossbar.position.set(0, rackY - 0.012 * S, cz);
            chassisPivot.add(crossbar);
        }

        // Forward Roof LED Lightbar
        const ledHousing = makeMesh('roof_led_housing', bakeConvexEdgeHighlight(makeRoundedBox(rackW * 0.86, 0.075 * S, 0.10 * S, 0.016 * S, 2, 2.5)), matSteel);
        ledHousing.position.set(0, L.roofY + 0.095 * S, L.ghFrontTopZ - 0.06 * S);
        const ledLens = makeMesh('roof_led_strip', makeRoundedBox(rackW * 0.78, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        ledLens.position.set(0, L.roofY + 0.095 * S, L.ghFrontTopZ - 0.005 * S);
        chassisPivot.add(ledHousing, ledLens);

        // Asymmetric Roof Cargo: Recovery Boards (+X) & Hard Cargo Case (-X)
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.038 * S, 0.96 * S, 0.01 * S, 2, 2.5));
        for (let b = 0; b < 2; b++) {
            const board = makeMesh(`recovery_board_${b + 1}`, boardGeo, matGear);
            board.position.set(rackW * 0.24, rackY + (0.022 + b * 0.044) * S, rackMidZ - 0.04 * S);
            chassisPivot.add(board);
        }
        boardGeo.dispose();

        const cargoCase = makeMesh('roof_cargo_case', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.18 * S, 0.84 * S, 0.024 * S, 2, 2.4)), matTrim);
        cargoCase.position.set(-rackW * 0.20, rackY + 0.088 * S, rackMidZ - 0.08 * S);
        chassisPivot.add(cargoCase);
        for (const lz of [-0.22 * S, 0.22 * S]) {
            const clasp = makeMesh(`cargo_clasp_${lz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.03 * S, 0.065 * S, 0.055 * S, 0.006 * S, 1, 2.6), matChrome);
            clasp.position.set(-rackW * 0.20 - 0.275 * S, rackY + 0.095 * S, rackMidZ - 0.08 * S + lz);
            chassisPivot.add(clasp);
        }

        // Asymmetric Right-Side Safari Snorkel (-X A-pillar)
        const snorkelGeo = makeTaperedTube([
            [-L.width * 0.46, L.beltlineY - 0.10 * S, L.doorFrontZ + 0.28 * S],
            [-L.width * 0.51, L.beltlineY - 0.04 * S, L.doorFrontZ + 0.10 * S],
            [-L.width * 0.48, L.beltlineY + 0.18 * S, L.doorFrontZ - 0.02 * S],
            [-L.width * 0.45, L.roofY - 0.02 * S, L.ghFrontTopZ + 0.02 * S],
            [-L.width * 0.45, L.roofY + 0.06 * S, L.ghFrontTopZ + 0.05 * S]
        ], [0.042 * S, 0.038 * S, 0.036 * S, 0.036 * S, 0.046 * S], 18, 8);
        const snorkelHead = makeMesh('snorkel_ram_head', makeRoundedBox(0.095 * S, 0.095 * S, 0.14 * S, 0.018 * S, 1, 2.5), matTrim);
        snorkelHead.position.set(-L.width * 0.45, L.roofY + 0.075 * S, L.ghFrontTopZ + 0.075 * S);
        chassisPivot.add(makeMesh('safari_snorkel_tube', snorkelGeo, matTrim), snorkelHead);
        snorkelGeo.dispose();

        // Asymmetric Left Rear 20L Jerry Can (+X tailgate)
        const jerryCan = makeMesh('rear_jerry_can', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matGear);
        jerryCan.position.set(0.56 * S, L.beltlineY - 0.12 * S, rearZ - 0.15 * S);
        jerryCan.rotation.y = Math.PI * 0.5;
        const jerryStrap = makeMesh('jerry_can_strap', makeRoundedBox(0.36 * S, 0.045 * S, 0.20 * S, 0.008 * S, 1, 2.5), matSteel);
        jerryStrap.position.set(0.56 * S, L.beltlineY - 0.12 * S, rearZ - 0.15 * S);
        chassisPivot.add(jerryCan, jerryStrap);
    }

    // Axles, Differential Pumpkins, Coilover Shocks, Fender Flares & Articulated Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.052 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const diffGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.1 });

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matSteel, { parent: chassisPivot });
        const diff = makeMesh(`axle_diff_${axleTag}`, diffGeo, matSteel);
        diff.position.set(axleTag === 'f' ? -0.14 * S : 0.08 * S, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.rWheel + 0.01 * S, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`coilover_shock_${axleTag}${side}`, [sgn * (L.trackHalfW - 0.24 * S), L.rWheel + 0.04 * S, zPos], [sgn * (L.trackHalfW - 0.30 * S), L.groundClearance + 0.30 * S, zPos], 0.036 * S, matGear, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();
    diffGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.36 * S, 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', chassisPivot, [0, L.roofY + (L.hasExpeditionGear ? 0.16 : 0.05) * S, (L.ghFrontTopZ + L.ghRearTopZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('pintle_mount', chassisPivot, [0, L.groundClearance + 0.08 * S, rearZ - 0.20 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_jeep_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}