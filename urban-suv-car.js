// Asset: urban_suv_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center (+Z)
// Features: Wheel-well SUV chassis, openable front doors + mirrors, LHD interior, asymmetric roof rack & cargo pod, 512px decals

export const meta = {
    id: 'urban_suv_car',
    name: 'Urban SUV Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'suv', 'urban', 'car', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_pearl', options: ['alpine_pearl', 'sage_overland', 'midnight_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.18, min: 3.86, max: 4.50, step: 0.16 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Urban SUV', values: { colorway: 'alpine_pearl', accentColor: '', chassisLength: 4.18, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Crossover', values: { colorway: 'sage_overland', accentColor: '', chassisLength: 3.86, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Overland Open', values: { colorway: 'alpine_pearl', accentColor: '', chassisLength: 4.50, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight City Night', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', chassisLength: 4.02, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Touring Open', values: { colorway: 'sage_overland', accentColor: '#FF9E2C', chassisLength: 4.34, hasRoofRack: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_road', 'urban_ev_charger', 'compact_delivery_van', 'street_traffic_light'],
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

    const colorway = pick(options.colorway, ['alpine_pearl', 'sage_overland', 'midnight_obsidian'], 'alpine_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.86, 4.50, 4.18);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_pearl: { body: '#EDF2F7', trim: '#262B33', skid: '#B8C4D0', rim: '#C6D0DA', caliper: '#D94848', cargo: '#2F3640', light: '#EAF6FF' },
        sage_overland: { body: '#587864', trim: '#23282C', skid: '#A8B2BA', rim: '#3A414A', caliper: '#FF9E2C', cargo: '#D8CDB8', light: '#FFF2CC' },
        midnight_obsidian: { body: '#28303D', trim: '#191D24', skid: '#8C96A4', rim: '#9AA4B2', caliper: '#00E5FF', cargo: '#1E232B', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_pearl;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.98 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.98 * S,
        roofY: 1.72 * S,
        rWheel: 0.43 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.28 * S,
        doorBotY: 0.42 * S,
        cabinHalfW: 0.90 * S,
        roofHalfW: 0.74 * S,
        frontTopZ: 0.22 * S,
        rearBotZ: -chassisLength * 0.42 * S,
        rearTopZ: -chassisLength * 0.36 * S
    });

    const matBody = makeMat('mat_suv_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile?.roughnessLadder?.armorOrPaint ?? 0.20,
        metalness: 0.14, hdrClearcoat: 0.82
    });
    const matTrim = makeMat('mat_suv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'rubber'
    });
    const matSkid = makeMat('mat_suv_skid', 'metal_hardware', {
        color: pal.skid, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCargo = makeMat('mat_suv_cargo', 'secondary_trim', {
        color: pal.cargo, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.65
    });
    const matTire = makeMat('mat_suv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_suv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_suv_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_suv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_suv_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_suv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_suv_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_suv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_suv_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matPlate = makeCanvasDecal('decal_suv_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8E2EC';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(14, 14, 54, h - 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EV', 41, h * 0.5, 46);
        ctx.font = 'bold 68px sans-serif';
        ctx.fillText('URB 808', w * 0.56, h * 0.52, w - 96);
    }, { width: 512, height: 144, roughness: 0.35, metalness: 0.12 });

    const matBadge = makeCanvasDecal('decal_suv_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.45;
        ctx.fillStyle = '#202630';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8E2EC';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.48, cy + r * 0.26);
        ctx.lineTo(cx, cy - r * 0.44);
        ctx.lineTo(cx + r * 0.48, cy + r * 0.26);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.24, cy + r * 0.26);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.26);
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_pearl;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_suv_body) matByName.mat_suv_body.color.set(p.body);
        if (matByName.mat_suv_trim) matByName.mat_suv_trim.color.set(p.trim);
        if (matByName.mat_suv_skid) matByName.mat_suv_skid.color.set(p.skid);
        if (matByName.mat_suv_rim) matByName.mat_suv_rim.color.set(p.rim);
        if (matByName.mat_suv_caliper) matByName.mat_suv_caliper.color.set(p.caliper);
        if (matByName.mat_suv_cargo) matByName.mat_suv_cargo.color.set(p.cargo);
        if (matByName.mat_suv_light) {
            matByName.mat_suv_light.color.set(lx);
            setDayEmissive(matByName.mat_suv_light, lx, 0.30);
            setNightEmissive(matByName.mat_suv_light, lx, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.03 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('suv_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.24 * S, 0.24 * S, 0.036 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 - 0.02 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.13 * S, 0.14 * S, 0.018 * S, 2, 2.5)), matSkid);
    frontSkid.position.set(0, L.groundClearance + 0.06 * S, L.length * 0.5 + 0.06 * S);
    frontSkid.rotation.x = -0.22;

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.26 * S, 0.09 * S, 0.026 * S, 0.048 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.005 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille);

    for (const yOff of [-0.055, 0.055]) {
        const slat = makeMesh(`grille_slat_${yOff > 0 ? 'top' : 'bot'}`, makeRoundedBox(L.width * 0.48, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.groundClearance + (0.42 + yOff) * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    const badgeBossGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.066 * S, 0.016 * S], [0.058 * S, 0.028 * S], [0, 0.028 * S]], 16);
    badgeBossGeo.rotateX(Math.PI * 0.5);
    const badgeBoss = makeMesh('front_badge_boss', badgeBossGeo, matChrome);
    badgeBoss.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.018 * S);
    chassisPivot.add(badgeBoss);
    badgeBossGeo.dispose();
    mountSurfaceDecal('front_emblem_decal', badgeBoss, matBadge, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const frontPlatePlinth = makeMesh('front_plate_plinth', makeRoundedBox(0.46 * S, 0.13 * S, 0.036 * S, 0.008 * S, 1, 2.6), matTrim);
    frontPlatePlinth.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.095 * S);
    chassisPivot.add(frontPlatePlinth);
    mountSurfaceDecal('front_plate_decal', frontPlatePlinth, matPlate, [0.43 * S, 0.115 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const hoodLen = Math.max(0.55 * S, L.length * 0.5 - L.doorFrontZ - 0.36 * S);
    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.065 * S, hoodLen, 0.024 * S, 2, 2.4, 0.92)), matBody);
    hoodDome.position.set(0, L.beltlineY - 0.018 * S, L.doorFrontZ + hoodLen * 0.5 + 0.10 * S);
    hoodDome.rotation.x = 0.055;
    chassisPivot.add(hoodDome);

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.25 * S, 0.22 * S, 0.034 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 + 0.02 * S);
    const rearSkid = makeMesh('rear_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.58, 0.13 * S, 0.12 * S, 0.018 * S, 2, 2.5)), matSkid);
    rearSkid.position.set(0, L.groundClearance + 0.07 * S, -L.length * 0.5 - 0.05 * S);
    const rearLightbar = makeMesh('rear_lightbar_strip', makeRoundedBox(L.width * 0.72, 0.044 * S, 0.032 * S, 0.010 * S, 1, 2.6), matTailLight, false);
    rearLightbar.position.set(0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.014 * S);
    const rearPlatePlinth = makeMesh('rear_plate_plinth', makeRoundedBox(0.46 * S, 0.13 * S, 0.036 * S, 0.008 * S, 1, 2.6), matTrim);
    rearPlatePlinth.position.set(0, L.groundClearance + 0.38 * S, -L.length * 0.5 - 0.016 * S);
    chassisPivot.add(rearBumper, rearSkid, rearLightbar, rearPlatePlinth);
    mountSurfaceDecal('rear_plate_decal', rearPlatePlinth, matPlate, [0.43 * S, 0.115 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const exhaustGeo = makeLatheProfile([[0.036 * S, 0], [0.046 * S, 0.02 * S], [0.046 * S, 0.15 * S], [0.034 * S, 0.15 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.56 * S, L.groundClearance + 0.07 * S, -L.length * 0.5 - 0.06 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('suv_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const runBoardLen = Math.max(1.10 * S, (L.frontAxleZ - L.rearAxleZ) - (L.rWheel * 2 + 0.24 * S));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const board = makeMesh(`running_board_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.058 * S, runBoardLen, 0.014 * S, 2, 2.5)), matTrim);
        board.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.groundClearance + 0.042 * S, 0);
        const boardStrip = makeMesh(`running_board_strip_${tag}`, makeRoundedBox(0.032 * S, 0.022 * S, runBoardLen * 0.90, 0.006 * S, 1, 2.6), matSkid);
        boardStrip.position.set(sgn * (L.width * 0.5 + 0.092 * S), L.groundClearance + 0.046 * S, 0);

        const rearHandle = makeMesh(`rear_door_handle_${tag}`, makeRoundedBox(0.036 * S, 0.038 * S, 0.14 * S, 0.008 * S, 1, 2.6), matChrome);
        rearHandle.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.beltlineY - 0.11 * S, L.doorRearZ - 0.42 * S);

        const hlY = L.beltlineY - 0.16 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.010 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.095 * S, 0.026 * S, 0.010 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 + 0.018 * S);

        const fogBezel = makeMesh(`foglight_bezel_${tag}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.06 * S, 0.014 * S, 1, 2.5), matTrim);
        fogBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.15 * S, L.length * 0.5 + 0.072 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.6), matAmber, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.15 * S, L.length * 0.5 + 0.096 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.16 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 + 0.010 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.27 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.016 * S);

        chassisPivot.add(board, boardStrip, rearHandle, hlBezel, hlLens, fogBezel, fogLens, tlBezel, tlLens);
    }

    const fuelDoor = makeMesh('fuel_filler_door_l', makeRoundedBox(0.022 * S, 0.14 * S, 0.16 * S, 0.006 * S, 1, 2.6), matBody);
    fuelDoor.position.set(L.width * 0.5 + 0.006 * S, L.beltlineY - 0.16 * S, L.rearAxleZ - 0.08 * S);
    const rearWiper = makeMesh('rear_wiper_arm', makeRoundedBox(0.34 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5), matTrim);
    rearWiper.position.set(0.14 * S, L.beltlineY + 0.08 * S, L.rearBotZ - 0.04 * S);
    rearWiper.rotation.z = 0.14;
    chassisPivot.add(fuelDoor, rearWiper);

    const roofSpoiler = makeMesh('rear_roof_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 1.92, 0.085 * S, 0.24 * S, 0.020 * S, 2, 2.5)), matBody);
    roofSpoiler.position.set(0, L.roofY - 0.01 * S, L.rearTopZ - 0.06 * S);
    const centerBrake = makeMesh('center_brake_light', makeRoundedBox(0.36 * S, 0.030 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    centerBrake.position.set(0, L.roofY - 0.01 * S, L.rearTopZ - 0.18 * S);
    const sharkFin = makeMesh('shark_fin_antenna', makeRoundedBox(0.042 * S, 0.095 * S, 0.18 * S, 0.014 * S, 2, 2.4, 0.55), matTrim);
    sharkFin.position.set(0, L.roofY + 0.036 * S, L.rearTopZ + 0.15 * S);
    chassisPivot.add(roofSpoiler, centerBrake, sharkFin);

    if (hasRoofRack) {
        const railStartZ = L.frontTopZ - 0.18 * S;
        const railEndZ = L.rearTopZ + 0.24 * S;
        const railLen = Math.max(0.85 * S, railStartZ - railEndZ);
        const railMidZ = (railStartZ + railEndZ) * 0.5;
        const railX = L.roofHalfW - 0.08 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(`roof_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.048 * S, railLen, 0.012 * S, 2, 2.5)), matSkid);
            rail.position.set(sgn * railX, L.roofY + 0.085 * S, railMidZ);
            chassisPivot.add(rail);

            for (const [fTag, zOff] of [['f', railLen * 0.42], ['m', 0], ['r', -railLen * 0.42]]) {
                const foot = makeMesh(`roof_rail_foot_${tag}_${fTag}`, makeRoundedBox(0.058 * S, 0.082 * S, 0.085 * S, 0.010 * S, 1, 2.5), matTrim);
                foot.position.set(sgn * railX, L.roofY + 0.032 * S, railMidZ + zOff);
                chassisPivot.add(foot);
            }
        }

        const barSpan = railX * 2 + 0.04 * S;
        for (const [bTag, zPos] of [['f', railMidZ + railLen * 0.28], ['r', railMidZ - railLen * 0.26]]) {
            const bar = makeMesh(`roof_crossbar_${bTag}`, makeRoundedBox(barSpan, 0.036 * S, 0.068 * S, 0.010 * S, 1, 2.6), matTrim);
            bar.position.set(0, L.roofY + 0.105 * S, zPos);
            chassisPivot.add(bar);
        }

        const podLen = Math.min(railLen * 0.92, 1.38 * S);
        const podBase = makeMesh('roof_cargo_base', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.085 * S, podLen, 0.022 * S, 2, 2.4)), matTrim);
        podBase.position.set(-0.32 * S, L.roofY + 0.155 * S, railMidZ + 0.02 * S);
        const podLid = makeMesh('roof_cargo_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.165 * S, podLen * 0.96, 0.048 * S, 2, 2.3, 0.86)), matCargo);
        podLid.position.set(-0.32 * S, L.roofY + 0.255 * S, railMidZ + 0.02 * S);
        const podLatch = makeMesh('roof_cargo_latch', makeRoundedBox(0.026 * S, 0.045 * S, 0.14 * S, 0.006 * S, 1, 2.6), matChrome);
        podLatch.position.set(-0.565 * S, L.roofY + 0.195 * S, railMidZ + 0.02 * S);
        chassisPivot.add(podBase, podLid, podLatch);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.060 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.38 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + (hasRoofRack ? 0.13 * S : 0.02 * S), -0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(chassisPivot, { name: 'col_suv_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}