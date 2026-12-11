// Asset: urban_offroad_jeep | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero urban offroad 4x4 jeep with arch-cutout chassis, articulated L/R doors, LHD interior, 7-slot grille, bullbar winch, snorkel, spare tire + jerry can tailgate, and modular expedition roof rack.

export const meta = {
    id: 'urban_offroad_jeep',
    name: 'Urban Offroad Jeep',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_cargo'],
    sceneTags: ['vehicle', 'jeep', 'offroad', 'suv', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_olive', options: ['urban_olive', 'desert_sand', 'midnight_tactical', 'rescue_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.64, max: 4.32, step: 0.16 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Urban Olive Expedition',
            values: { colorway: 'urban_olive', accentColor: '', chassisLength: 3.96, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trail',
            values: { colorway: 'desert_sand', accentColor: '', chassisLength: 3.64, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Rescue Open',
            values: { colorway: 'rescue_ochre', accentColor: '', chassisLength: 4.32, hasRoofRack: true, openAmount: 0.7, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Tactical Night',
            values: { colorway: 'midnight_tactical', accentColor: '#FF9E2C', chassisLength: 3.96, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Desert Stripped Open',
            values: { colorway: 'desert_sand', accentColor: '#00E5FF', chassisLength: 4.12, hasRoofRack: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_cargo_trailer', 'city_asphalt_road_segment', 'urban_utility_pickup', 'offroad_camp_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_olive', 'desert_sand', 'midnight_tactical', 'rescue_ochre'], 'urban_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.64, 4.32, 3.96);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_olive: { body: '#4F6348', cladding: '#252930', rim: '#3D444E', accent: '#E06A2B', caliper: '#D9483B', light: '#FFF3D6', hud: '#00E5FF' },
        desert_sand: { body: '#C9AE82', cladding: '#2A2724', rim: '#4A433B', accent: '#C93B4B', caliper: '#E06A2B', light: '#FFF0C2', hud: '#FF9E2C' },
        midnight_tactical: { body: '#2C333D', cladding: '#1A1E24', rim: '#6C7582', accent: '#FF9E2C', caliper: '#00E5FF', light: '#DFF6FF', hud: '#00E5FF' },
        rescue_ochre: { body: '#D98A2B', cladding: '#23272E', rim: '#B8C4D0', accent: '#C93B4B', caliper: '#E63946', light: '#FFF4D8', hud: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_olive;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.30 * S,
        beltlineY: 0.96 * S,
        roofY: 1.68 * S,
        rWheel: 0.42 * S,
        rSpare: 0.38 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.32 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.34 * S,
        doorBotY: 0.44 * S,
        cabinHalfW: 1.94 * 0.44 * S,
        roofHalfW: 1.94 * 0.39 * S,
        frontTopZ: 0.34 * S,
        rearBotZ: -chassisLength * 0.44 * S,
        rearTopZ: -chassisLength * 0.40 * S,
        hasRoofRack: hasRoofRack ? 1 : 0
    });

    const matBody = makeMat('mat_jeep_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.62, weathering: 'subtle'
    });
    const matCladding = makeMat('mat_jeep_cladding', 'secondary_trim', {
        color: pal.cladding, roughness: 0.84, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_jeep_steel', 'metal_hardware', {
        color: '#8D97A4', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_jeep_dark_metal', 'metal_hardware', {
        color: '#343A42', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_jeep_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.42, metalness: 0.12
    });
    const matTire = makeMat('mat_jeep_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jeep_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jeep_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jeep_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jeep_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_jeep_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matAmber = makeMat('mat_jeep_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_jeep_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHoodMat = makeCanvasDecal('decal_jeep_hood_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 30, 36, 0.88)';
        ctx.fillRect(28, 36, w - 56, h - 72);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(42, 50, w - 84, h - 100);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4X4 TRAIL', w * 0.5, h * 0.44, w - 120);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('URBAN EXPEDITION', w * 0.5, h * 0.72, w - 120);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, transparent: true });

    const decalPlateMat = makeCanvasDecal('decal_jeep_plate', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252930';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPENPOLY 4X4', w * 0.5, 40, w - 60);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 92px monospace';
        ctx.fillText('URB-404', w * 0.5, h * 0.64, w - 64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_olive;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_jeep_body) matByName.mat_jeep_body.color.set(p.body);
        if (matByName.mat_jeep_cladding) matByName.mat_jeep_cladding.color.set(p.cladding);
        if (matByName.mat_jeep_rim) matByName.mat_jeep_rim.color.set(p.rim);
        if (matByName.mat_jeep_caliper) matByName.mat_jeep_caliper.color.set(p.caliper);
        if (matByName.mat_jeep_accent) matByName.mat_jeep_accent.color.set(ax);
        if (matByName.mat_jeep_headlight) {
            matByName.mat_jeep_headlight.color.set(lx);
            setDayEmissive(matByName.mat_jeep_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_jeep_headlight, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.03 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 1.06 * S,
        trunkLength: 0.36 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.064 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.064 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('jeep_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontZ = L.length * 0.5;
    const rearZ = -L.length * 0.5;

    // Sculpted hood power dome, latches, side vents, and top badge decal
    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.065 * S, 0.96 * S, 0.022 * S, 2, 2.4, 0.88)), matBody);
    hoodDome.position.set(0, L.beltlineY + 0.012 * S, frontZ - 0.64 * S);
    chassisPivot.add(hoodDome);
    mountSurfaceDecal('hood_badge_decal', hoodDome, decalHoodMat, [0.46 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const latch = makeMesh(`hood_latch_${tag}`, makeRoundedBox(0.045 * S, 0.095 * S, 0.055 * S, 0.010 * S, 1, 2.4), matCladding);
        latch.position.set(sgn * (L.width * 0.49), L.beltlineY - 0.05 * S, frontZ - 0.34 * S);
        const vent = makeMesh(`side_hood_vent_${tag}`, makeRecessedPanel(0.04 * S, 0.11 * S, 0.28 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCladding);
        vent.position.set(sgn * (L.width * 0.5 - 0.005 * S), L.beltlineY - 0.12 * S, frontZ - 0.88 * S);
        chassisPivot.add(latch, vent);
    }

    // Front offroad steel bumper, bash skid plate, 7-slot grille, round headlights, bullbar & winch
    const frontBumper = markNamedPart(makeMesh('front_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.18 * S, 0.24 * S, 0.024 * S, 2, 2.4)), matCladding));
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, frontZ + 0.06 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.045 * S, 0.34 * S, 0.012 * S, 2, 2.4)), matSteel);
    skidPlate.position.set(0, L.groundClearance - 0.02 * S, frontZ - 0.02 * S);
    skidPlate.rotation.x = -0.34;

    const grilleFrame = makeMesh('front_grille_frame', makeRecessedPanel(L.width * 0.52, 0.30 * S, 0.075 * S, 0.026 * S, 0.042 * S, 0.008 * S), matCladding);
    grilleFrame.position.set(0, L.beltlineY - 0.22 * S, frontZ - 0.008 * S);
    chassisPivot.add(frontBumper, skidPlate, grilleFrame);

    for (let i = 0; i < 5; i++) {
        const sx = (i - 2) * 0.15 * S;
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(0.055 * S, 0.22 * S, 0.045 * S, 0.012 * S, 1, 2.4), matDarkMetal);
        slat.position.set(sx, L.beltlineY - 0.22 * S, frontZ + 0.012 * S);
        chassisPivot.add(slat);
    }

    // Tubular bullbar hoop + fairlead winch drum + twin recovery D-ring shackles
    const bullbarGeo = makeTaperedTube([
        [-0.44 * S, L.groundClearance + 0.17 * S, frontZ + 0.10 * S],
        [-0.40 * S, L.groundClearance + 0.48 * S, frontZ + 0.15 * S],
        [-0.24 * S, L.groundClearance + 0.54 * S, frontZ + 0.16 * S],
        [0.24 * S, L.groundClearance + 0.54 * S, frontZ + 0.16 * S],
        [0.40 * S, L.groundClearance + 0.48 * S, frontZ + 0.15 * S],
        [0.44 * S, L.groundClearance + 0.17 * S, frontZ + 0.10 * S]
    ], 0.028 * S, 18, 8);
    chassisPivot.add(makeMesh('front_bullbar_hoop', bullbarGeo, matDarkMetal));
    bullbarGeo.dispose();

    const rWinch = 0.068 * S;
    const winchGeo = makeLatheProfile([
        [0, -0.14 * S], [rWinch, -0.14 * S], [rWinch, -0.11 * S], [rWinch * 0.72, -0.10 * S],
        [rWinch * 0.72, 0.10 * S], [rWinch, 0.11 * S], [rWinch, 0.14 * S], [0, 0.14 * S]
    ], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchGeo, matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.23 * S, frontZ + 0.09 * S);
    chassisPivot.add(winchDrum);
    winchGeo.dispose();

    const hlBezelGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.055 * S], [0.092 * S, 0.065 * S], [0.088 * S, 0.025 * S], [0, 0.025 * S]
    ], 14);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.024 * S], [0.072 * S, 0.036 * S], [0, 0.038 * S]
    ], 14);
    hlLensGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.21 * S;
        const hlX = sgn * 0.67 * S;
        const bezel = makeMesh(`headlight_bezel_${tag}`, hlBezelGeo, matCladding);
        bezel.position.set(hlX, hlY, frontZ - 0.02 * S);
        const lens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        lens.position.set(hlX, hlY, frontZ + 0.012 * S);

        const fogPod = makeMesh(`bumper_fog_${tag}`, makeRoundedBox(0.14 * S, 0.085 * S, 0.06 * S, 0.016 * S, 1, 2.5), matHeadlight, false);
        fogPod.position.set(sgn * 0.66 * S, L.groundClearance + 0.11 * S, frontZ + 0.16 * S);
        const marker = makeMesh(`fender_marker_${tag}`, makeRoundedBox(0.08 * S, 0.048 * S, 0.055 * S, 0.010 * S, 1, 2.5), matAmber, false);
        marker.position.set(sgn * (L.width * 0.45), L.beltlineY - 0.22 * S, frontZ + 0.005 * S);

        const shackle = makeMesh(`front_shackle_${tag}`, makeRoundedBox(0.065 * S, 0.085 * S, 0.095 * S, 0.018 * S, 1, 2.5), matAccent);
        shackle.position.set(sgn * 0.36 * S, L.groundClearance + 0.09 * S, frontZ + 0.19 * S);
        chassisPivot.add(bezel, lens, fogPod, marker, shackle);
    }
    hlBezelGeo.dispose();
    hlLensGeo.dispose();

    // Greenhouse, articulated L/R front doors, side mirrors, and LHD cabin interior
    const gh = buildVehicleGreenhouse('jeep_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cabinHalfW,
        roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ,
        rearTopZ: L.rearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCladding, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matCladding, interior: matCladding, glass: matGlass, accent: matAccent });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCladding, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: pal.hud
    }, { trim: matCladding, interior: matCladding, body: matBody, hardware: matSteel });

    // Side rock-slider steps
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepX = sgn * (L.width * 0.5 + 0.042 * S);
        const stepY = L.groundClearance + 0.045 * S;
        const slider = makeMesh(`rock_slider_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 1.48 * S, 0.018 * S, 2, 2.4)), matDarkMetal);
        slider.position.set(stepX, stepY, 0.0);
        chassisPivot.add(slider);
        for (const [idx, sz] of [-0.52 * S, 0.52 * S].entries()) {
            makeStrutBetween(`slider_mount_${tag}_${idx}`, [sgn * (L.width * 0.42), stepY + 0.02 * S, sz], [stepX, stepY, sz], 0.024 * S, matDarkMetal, { parent: chassisPivot });
        }
    }

    // Hero Asymmetry: Right A-pillar snorkel intake (-X) + Left rear whip antenna (+X)
    const snorkelX = -(L.width * 0.5 + 0.02 * S);
    const snorkelPipeGeo = makeTaperedTube([
        [snorkelX + 0.04 * S, L.beltlineY - 0.14 * S, L.doorFrontZ + 0.34 * S],
        [snorkelX - 0.02 * S, L.beltlineY - 0.06 * S, L.doorFrontZ + 0.18 * S],
        [snorkelX - 0.02 * S, L.beltlineY + 0.06 * S, L.doorFrontZ + 0.04 * S],
        [-(L.roofHalfW + 0.065 * S), L.roofY - 0.06 * S, L.frontTopZ + 0.06 * S],
        [-(L.roofHalfW + 0.065 * S), L.roofY + 0.04 * S, L.frontTopZ + 0.04 * S]
    ], 0.042 * S, 16, 8);
    const snorkelHead = makeMesh('snorkel_ram_head', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.16 * S, 0.022 * S, 2, 2.4)), matCladding);
    snorkelHead.position.set(-(L.roofHalfW + 0.065 * S), L.roofY + 0.07 * S, L.frontTopZ + 0.06 * S);
    chassisPivot.add(makeMesh('snorkel_pipe', snorkelPipeGeo, matCladding), snorkelHead);
    snorkelPipeGeo.dispose();

    const antBase = makeMesh('whip_antenna_base', makeRoundedBox(0.065 * S, 0.075 * S, 0.065 * S, 0.012 * S, 1, 2.4), matDarkMetal);
    antBase.position.set(L.width * 0.46, L.beltlineY + 0.02 * S, rearZ + 0.10 * S);
    const antMast = makeStrutBetween('whip_antenna_mast',
        [L.width * 0.46, L.beltlineY + 0.04 * S, rearZ + 0.10 * S],
        [L.width * 0.48, L.roofY + 0.36 * S, rearZ - 0.06 * S],
        [0.012 * S, 0.005 * S], matDarkMetal, { parent: chassisPivot }
    );
    chassisPivot.add(antBase, antMast);

    // Rear bumper, tow hitch, taillights, exhaust, and asymmetric tailgate spare wheel + fuel jerry can
    const rearBumper = markNamedPart(makeMesh('rear_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matCladding));
    rearBumper.position.set(0, L.groundClearance + 0.10 * S, rearZ - 0.05 * S);
    const towHitch = makeMesh('rear_tow_hitch', makeRoundedBox(0.11 * S, 0.11 * S, 0.16 * S, 0.016 * S, 1, 2.4), matDarkMetal);
    towHitch.position.set(0, L.groundClearance + 0.04 * S, rearZ - 0.16 * S);
    chassisPivot.add(rearBumper, towHitch);
    mountSurfaceDecal('rear_license_plate', rearBumper, decalPlateMat, [0.34 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [-0.46 * S, 0], conformToSurface: 'auto'
    });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.046 * S, 0.02 * S], [0.046 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.16 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tip_r', exhaustGeo, matSteel);
    exhaustPipe.position.set(-0.56 * S, L.groundClearance + 0.04 * S, rearZ - 0.12 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.26 * S, 0.075 * S, 0.022 * S, 0.032 * S, 0.008 * S), matCladding);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, rearZ + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.19 * S, 0.028 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.20 * S, rearZ - 0.024 * S);
        const rShackle = makeMesh(`rear_shackle_${tag}`, makeRoundedBox(0.062 * S, 0.08 * S, 0.09 * S, 0.016 * S, 1, 2.5), matAccent);
        rShackle.position.set(sgn * 0.34 * S, L.groundClearance + 0.09 * S, rearZ - 0.17 * S);
        chassisPivot.add(tlBezel, tlLens, rShackle);
    }

    // Tailgate-mounted spare tire (offset +X) & expedition jerry can (offset -X)
    const spareCarrier = makeMesh('spare_wheel_carrier', makeRoundedBox(0.24 * S, 0.24 * S, 0.16 * S, 0.02 * S, 1, 2.4), matDarkMetal);
    spareCarrier.position.set(0.16 * S, L.beltlineY - 0.02 * S, rearZ - 0.06 * S);
    chassisPivot.add(spareCarrier);
    const spareMount = new THREE.Group();
    spareMount.name = 'tailgate_spare_mount';
    spareMount.position.set(0.16 * S, L.beltlineY - 0.02 * S, rearZ - 0.22 * S);
    spareMount.rotation.y = Math.PI * 0.5;
    chassisPivot.add(spareMount);
    buildVehicleWheel('spare_wheel_rear', spareMount, {
        scale: S, wheelR: L.rSpare, tireW: L.tireW * 0.86, side: 'r', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const jerryBracket = makeMesh('jerrycan_bracket', makeRoundedBox(0.28 * S, 0.08 * S, 0.20 * S, 0.014 * S, 1, 2.4), matDarkMetal);
    jerryBracket.position.set(-0.48 * S, L.beltlineY - 0.24 * S, rearZ - 0.08 * S);
    const jerryCan = makeMesh('rear_jerry_can', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.40 * S, 0.15 * S, 0.026 * S, 2, 2.4)), matAccent);
    jerryCan.position.set(-0.48 * S, L.beltlineY - 0.02 * S, rearZ - 0.10 * S);
    const jerryStrap = makeMesh('jerrycan_strap', makeRoundedBox(0.26 * S, 0.045 * S, 0.17 * S, 0.008 * S, 1, 2.4), matCladding);
    jerryStrap.position.set(-0.48 * S, L.beltlineY - 0.02 * S, rearZ - 0.10 * S);
    chassisPivot.add(jerryBracket, jerryCan, jerryStrap);

    // Modular Roof Structure: Expedition Roof Rack + LED Bar + Cargo OR Clean Ribbed Hardtop
    if (hasRoofRack) {
        const rackY = L.roofY + 0.095 * S;
        const rackHalfW = L.roofHalfW - 0.04 * S;
        const rackFrontZ = L.frontTopZ - 0.08 * S;
        const rackRearZ = L.rearTopZ + 0.08 * S;
        const rackLen = rackFrontZ - rackRearZ;
        const rackMidZ = (rackFrontZ + rackRearZ) * 0.5;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideRail = makeMesh(`roof_rack_rail_${tag}`, makeRoundedBox(0.042 * S, 0.068 * S, rackLen, 0.012 * S, 1, 2.4), matDarkMetal);
            sideRail.position.set(sgn * rackHalfW, rackY, rackMidZ);
            chassisPivot.add(sideRail);
            for (const [idx, fz] of [rackFrontZ - 0.14 * S, rackRearZ + 0.14 * S].entries()) {
                const foot = makeMesh(`rack_stanchion_${tag}_${idx}`, makeRoundedBox(0.055 * S, 0.11 * S, 0.075 * S, 0.012 * S, 1, 2.4), matDarkMetal);
                foot.position.set(sgn * rackHalfW, L.roofY + 0.04 * S, fz);
                chassisPivot.add(foot);
            }
        }
        for (let i = 0; i < 4; i++) {
            const bz = rackRearZ + (rackLen / 3) * i;
            const bar = makeMesh(`roof_rack_bar_${i}`, makeRoundedBox(rackHalfW * 2.02, 0.036 * S, 0.048 * S, 0.010 * S, 1, 2.4), matDarkMetal);
            bar.position.set(0, rackY - 0.01 * S, bz);
            chassisPivot.add(bar);
        }

        const ledHousing = makeMesh('roof_led_housing', bakeConvexEdgeHighlight(makeRoundedBox(rackHalfW * 1.66, 0.072 * S, 0.095 * S, 0.016 * S, 2, 2.4)), matCladding);
        ledHousing.position.set(0, rackY + 0.04 * S, rackFrontZ + 0.02 * S);
        const ledLens = makeMesh('roof_led_lens', makeRoundedBox(rackHalfW * 1.54, 0.042 * S, 0.026 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        ledLens.position.set(0, rackY + 0.04 * S, rackFrontZ + 0.066 * S);

        const cargoCase = makeMesh('roof_cargo_case', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.18 * S, 0.86 * S, 0.028 * S, 2, 2.4)), matCladding);
        cargoCase.position.set(0.28 * S, rackY + 0.09 * S, rackMidZ - 0.08 * S);
        const caseLatch = makeMesh('roof_case_latch', makeRoundedBox(0.56 * S, 0.035 * S, 0.12 * S, 0.008 * S, 1, 2.4), matSteel);
        caseLatch.position.set(0.28 * S, rackY + 0.09 * S, rackMidZ - 0.08 * S);

        for (let i = 0; i < 2; i++) {
            const board = makeMesh(`recovery_board_${i}`, makeRoundedBox(0.28 * S, 0.032 * S, 0.92 * S, 0.010 * S, 1, 2.4), matAccent);
            board.position.set(-0.34 * S, rackY + 0.022 * S + i * 0.036 * S, rackMidZ - 0.06 * S);
            chassisPivot.add(board);
        }
        chassisPivot.add(ledHousing, ledLens, cargoCase, caseLatch);
    } else {
        const roofMidZ = (L.frontTopZ + L.rearTopZ) * 0.5;
        for (let i = 0; i < 3; i++) {
            const rx = (i - 1) * 0.36 * S;
            const rib = makeMesh(`roof_hardtop_rib_${i}`, makeRoundedBox(0.08 * S, 0.026 * S, (L.frontTopZ - L.rearTopZ) * 0.78, 0.008 * S, 1, 2.4), matCladding);
            rib.position.set(rx, L.roofY + 0.012 * S, roofMidZ);
            chassisPivot.add(rib);
        }
        const gpsPod = makeMesh('roof_gps_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.068 * S, 0.18 * S, 0.018 * S, 2, 2.4, 0.65)), matCladding);
        gpsPod.position.set(0, L.roofY + 0.032 * S, L.rearTopZ + 0.22 * S);
        chassisPivot.add(gpsPod);
    }

    // Fender flares, solid axles, differential pumpkins, coil struts, and 4 articulated wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matDarkMetal, { parent: chassisPivot });
        const diff = makeMesh(`diff_pumpkin_${axleTag}`, makeRoundedBox(0.22 * S, 0.20 * S, 0.20 * S, 0.06 * S, 2, 2.2), matDarkMetal);
        diff.position.set(axleTag === 'f' ? 0.14 * S : -0.10 * S, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCladding);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`coil_strut_${axleTag}${side}`,
                [sgn * (L.trackHalfW - 0.16 * S), L.rWheel + 0.04 * S, zPos],
                [sgn * (L.trackHalfW - 0.20 * S), L.groundClearance + 0.24 * S, zPos],
                0.036 * S, matAccent, { parent: chassisPivot }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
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

    // Standard Sockets & Analytical Collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_cargo', chassisPivot, [0, hasRoofRack ? L.roofY + 0.16 * S : L.roofY + 0.02 * S, -0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tow_hitch', chassisPivot, [0, L.groundClearance + 0.04 * S, rearZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addAutoCollider(chassisPivot, { name: 'col_jeep_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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