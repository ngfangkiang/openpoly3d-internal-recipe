// Asset: rickshaw_hand_pulled | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rickshaw_hand_pulled',
    name: 'Hand-Pulled Rickshaw',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'foldable_canopy', 'lantern_light'],
    sceneTags: ['vehicle', 'rickshaw', 'historical', 'hand_pulled', 'carriage', 'stylized_hero'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_lacquer', options: ['crimson_lacquer', 'imperial_jade', 'midnight_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.80, step: 0.10 },
        hasLuggageRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Lacquer', values: { colorway: 'crimson_lacquer', accentColor: '', shaftLength: 1.55, hasLuggageRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Runner', values: { colorway: 'imperial_jade', accentColor: '', shaftLength: 1.30, hasLuggageRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Open', values: { colorway: 'crimson_lacquer', accentColor: '', shaftLength: 1.80, hasLuggageRack: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Lantern Patrol', values: { colorway: 'midnight_ebony', accentColor: '#FF9E2C', shaftLength: 1.65, hasLuggageRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Air Convertible', values: { colorway: 'imperial_jade', accentColor: '#FFD166', shaftLength: 1.45, hasLuggageRack: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_street_lantern', 'wooden_tea_cart', 'pagoda_market_stall', 'bamboo_delivery_bicycle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_lacquer', 'imperial_jade', 'midnight_ebony'], 'crimson_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.30, 1.80, 1.55);
    const hasLuggageRack = options.hasLuggageRack !== undefined ? Boolean(options.hasLuggageRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftLength, hasLuggageRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_lacquer: { body: '#A82630', canopy: '#2B2524', leather: '#5A2D24', wood: '#7A4B28', brass: '#D4A24C', glow: '#FF9E2C' },
        imperial_jade: { body: '#246B57', canopy: '#EFE6D5', leather: '#6B4226', wood: '#8B5A2B', brass: '#D9AE59', glow: '#FFB74D' },
        midnight_ebony: { body: '#252932', canopy: '#3A2E39', leather: '#7A2832', wood: '#5C3A21', brass: '#CFA049', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.56 * S,
        rTireTube: 0.032 * S,
        rFelloeTube: 0.022 * S,
        rHub: 0.068 * S,
        rSpoke: 0.010 * S,
        trackHalfW: 0.58 * S,
        axleZ: -0.16 * S,
        cabHalfW: 0.42 * S,
        cabFloorY: 0.54 * S,
        cabFrontZ: 0.34 * S,
        cabRearZ: -0.58 * S,
        backTopY: 1.14 * S,
        seatY: 0.72 * S,
        shaftTipZ: shaftLength * S,
        shaftTipY: 0.84 * S,
        shaftHalfW: 0.33 * S,
        rShaft: 0.025 * S,
        canopyPivotY: 1.04 * S,
        canopyPivotZ: -0.48 * S,
        rCanopyArch: 0.74 * S,
        hasLuggageRack
    });

    const matLacquer = makeMat('mat_rickshaw_lacquer', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.10,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
    });
    const matCanopy = makeMat('mat_rickshaw_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_rickshaw_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_rickshaw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWicker = makeMat('mat_rickshaw_wicker', 'wood_natural', {
        color: '#B88952', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_rickshaw_iron', 'metal_hardware', {
        color: '#2E333B', roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_rickshaw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_rickshaw_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelWood = makeMat('mat_rickshaw_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_rickshaw_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_rickshaw_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_rickshaw_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.8 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });

    const matRearEmblem = makeCanvasDecal('mat_rickshaw_rear_emblem', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.body, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, w - 72, h - 72);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.22 });

    const matPlateDecal = makeCanvasDecal('mat_rickshaw_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 188', w * 0.5, h * 0.54, w - 48);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rickshaw_lacquer) matByName.mat_rickshaw_lacquer.color.set(p.body);
        if (matByName.mat_rickshaw_canopy) matByName.mat_rickshaw_canopy.color.set(p.canopy);
        if (matByName.mat_rickshaw_leather) matByName.mat_rickshaw_leather.color.set(p.leather);
        if (matByName.mat_rickshaw_wood) matByName.mat_rickshaw_wood.color.set(p.wood);
        if (matByName.mat_rickshaw_wheel_wood) matByName.mat_rickshaw_wheel_wood.color.set(p.wood);
        if (matByName.mat_rickshaw_brass) matByName.mat_rickshaw_brass.color.set(p.brass);
        if (matByName.mat_rickshaw_wheel_brass) matByName.mat_rickshaw_wheel_brass.color.set(p.brass);
        if (matByName.mat_rickshaw_lantern_glow) {
            matByName.mat_rickshaw_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_rickshaw_lantern_glow, gx, 0.28);
            setNightEmissive(matByName.mat_rickshaw_lantern_glow, gx, 1.8);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-6, 6] }
    }));

    const cabGroup = makeGroup('cab_assembly');
    chassisPivot.add(cabGroup);

    // ---- 1. Underframe, Axle & Elliptical Leaf Springs ----
    makeStrutBetween('axle_shaft', [-L.trackHalfW - 0.02 * S, L.rWheel, L.axleZ], [L.trackHalfW + 0.02 * S, L.rWheel, L.axleZ], 0.022 * S, matIron, { parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = makeMesh(`chassis_sill_${tag}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.94 * S, 0.010 * S, 2, 2.5), matIron);
        sill.position.set(sgn * (L.cabHalfW - 0.07 * S), L.cabFloorY - 0.036 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);
        cabGroup.add(sill);

        const springX = sgn * (L.cabHalfW + 0.032 * S);
        const upperLeaf = makeMesh(`leaf_spring_top_${tag}`, makeTaperedTube([
            [springX, L.rWheel + 0.04 * S, L.axleZ - 0.30 * S],
            [springX, L.rWheel + 0.11 * S, L.axleZ],
            [springX, L.rWheel + 0.04 * S, L.axleZ + 0.30 * S]
        ], 0.015 * S, 12, 6, { profile: 'rect', aspect: 0.45, normalHint: [0, 1, 0] }), matIron);
        const lowerLeaf = makeMesh(`leaf_spring_bot_${tag}`, makeTaperedTube([
            [springX, L.rWheel + 0.04 * S, L.axleZ - 0.30 * S],
            [springX, L.rWheel - 0.03 * S, L.axleZ],
            [springX, L.rWheel + 0.04 * S, L.axleZ + 0.30 * S]
        ], 0.015 * S, 12, 6, { profile: 'rect', aspect: 0.45, normalHint: [0, 1, 0] }), matIron);
        const uBolt = makeMesh(`axle_clamp_${tag}`, makeRoundedBox(0.058 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, 2.5), matBrass);
        uBolt.position.set(springX, L.rWheel, L.axleZ);
        makeStrutBetween(`spring_mount_${tag}`, [springX, L.rWheel + 0.10 * S, L.axleZ], [sgn * (L.cabHalfW - 0.06 * S), L.cabFloorY - 0.02 * S, L.axleZ], 0.016 * S, matIron, { parent: chassisPivot, embed: 0.015 * S });
        chassisPivot.add(upperLeaf, lowerLeaf, uBolt);
    }

    for (const zCross of [L.cabRearZ + 0.10 * S, L.axleZ, L.cabFrontZ - 0.06 * S]) {
        const cross = makeMesh('chassis_crossbar', makeRoundedBox(L.cabHalfW * 1.92, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.5), matIron);
        cross.position.set(0, L.cabFloorY - 0.042 * S, zCross);
        cabGroup.add(cross);
    }

    // ---- 2. Cab Floor, Sweeping Side Walls, Seat & Rear Lacquer Plaque ----
    const cabFloor = makeMesh('cab_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.94, 0.048 * S, (L.cabFrontZ - L.cabRearZ), 0.012 * S, 2, 2.5)), matWood);
    cabFloor.position.set(0, L.cabFloorY, (L.cabFrontZ + L.cabRearZ) * 0.5);
    cabGroup.add(cabFloor);

    const frontApron = makeMesh('front_footwell_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.92, 0.24 * S, 0.042 * S, 0.012 * S, 2, 2.4)), matLacquer);
    frontApron.position.set(0, L.cabFloorY + 0.11 * S, L.cabFrontZ + 0.02 * S);
    frontApron.rotation.x = 0.26;
    const apronTrim = makeMesh('front_apron_brass_lip', makeRoundedBox(L.cabHalfW * 1.96, 0.026 * S, 0.048 * S, 0.008 * S, 1, 2.5), matBrass);
    apronTrim.position.set(0, L.cabFloorY + 0.22 * S, L.cabFrontZ + 0.052 * S);
    apronTrim.rotation.x = 0.26;
    cabGroup.add(frontApron, apronTrim);

    const stepPlate = makeMesh('boarding_step', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.026 * S, 0.14 * S, 0.008 * S, 2, 2.4)), matBrass);
    stepPlate.position.set(0, L.cabFloorY - 0.14 * S, L.cabFrontZ + 0.10 * S);
    cabGroup.add(stepPlate);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`step_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.14 * S, L.cabFloorY - 0.03 * S, L.cabFrontZ - 0.02 * S], [sgn * 0.14 * S, L.cabFloorY - 0.14 * S, L.cabFrontZ + 0.09 * S], 0.012 * S, matIron, { parent: cabGroup, embed: 0.014 * S });
    }

    const sideProfile2D = [
        [L.cabRearZ, L.cabFloorY],
        [L.cabFrontZ, L.cabFloorY],
        [L.cabFrontZ + 0.03 * S, L.cabFloorY + 0.22 * S],
        [0.14 * S, L.cabFloorY + 0.24 * S],
        [0.04 * S, L.cabFloorY + 0.36 * S],
        [-0.22 * S, L.cabFloorY + 0.42 * S],
        [L.cabRearZ - 0.04 * S, L.backTopY],
        [L.cabRearZ - 0.06 * S, L.cabFloorY + 0.06 * S]
    ];
    const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile2D, 0.044 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`cab_side_wall_${tag}`, sideWallGeo, matLacquer);
        wall.position.set(sgn * (L.cabHalfW - 0.022 * S), 0, 0);
        cabGroup.add(wall);

        const recessPanel = makeMesh(`cab_side_panel_${tag}`, makeRecessedPanel(0.026 * S, 0.24 * S, 0.40 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBrass);
        recessPanel.position.set(sgn * (L.cabHalfW + 0.006 * S), L.cabFloorY + 0.20 * S, -0.24 * S);
        cabGroup.add(recessPanel);

        const armrest = makeMesh(`cab_armrest_${tag}`, makeRoundedBox(0.072 * S, 0.056 * S, 0.46 * S, 0.022 * S, 2, 2.3), matLeather);
        armrest.position.set(sgn * (L.cabHalfW - 0.024 * S), L.cabFloorY + 0.40 * S, -0.26 * S);
        armrest.rotation.x = 0.08;
        cabGroup.add(armrest);

        const grabRail = makeMesh(`side_grab_rail_${tag}`, makeTaperedTube([
            [sgn * (L.cabHalfW - 0.01 * S), L.cabFloorY + 0.24 * S, 0.16 * S],
            [sgn * (L.cabHalfW - 0.01 * S), L.cabFloorY + 0.34 * S, 0.08 * S],
            [sgn * (L.cabHalfW - 0.01 * S), L.cabFloorY + 0.41 * S, -0.02 * S]
        ], 0.011 * S, 10, 6), matBrass);
        cabGroup.add(grabRail);
    }
    sideWallGeo.dispose();

    const rearBackShell = markNamedPart(makeMesh('cab_rear_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.cabHalfW * 1.96, 0.62 * S, 0.056 * S, 0.018 * S, 2, 2.4)), matLacquer));
    rearBackShell.position.set(0, L.cabFloorY + 0.30 * S, L.cabRearZ - 0.02 * S);
    rearBackShell.rotation.x = -0.14;
    cabGroup.add(rearBackShell);

    const rearPlaque = makeMesh('rear_emblem_plaque', makeRoundedBox(0.56 * S, 0.38 * S, 0.024 * S, 0.010 * S, 2, 2.5), matLacquer);
    rearPlaque.position.set(0, L.cabFloorY + 0.34 * S, L.cabRearZ - 0.052 * S);
    rearPlaque.rotation.x = -0.14;
    cabGroup.add(rearPlaque);
    mountSurfaceDecal('decal_rear_emblem', rearPlaque, matRearEmblem, [0.50 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cabGroup });

    const licensePlate = makeMesh('rear_license_plate', makeRoundedBox(0.24 * S, 0.11 * S, 0.016 * S, 0.004 * S, 1, 2.6), matIron);
    licensePlate.position.set(0, L.cabFloorY + 0.08 * S, L.cabRearZ - 0.024 * S);
    cabGroup.add(licensePlate);
    mountSurfaceDecal('decal_rear_plate', licensePlate, matPlateDecal, [0.22 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cabGroup });

    // Passenger bench & tufted backrest
    const seatBox = makeMesh('seat_riser', makeRoundedBox(L.cabHalfW * 1.82, 0.16 * S, 0.46 * S, 0.014 * S, 2, 2.5), matWood);
    seatBox.position.set(0, L.cabFloorY + 0.09 * S, -0.30 * S);
    const seatCushion = makeMesh('seat_cushion', makeRoundedBox(L.cabHalfW * 1.80, 0.11 * S, 0.48 * S, 0.042 * S, 3, 2.2), matLeather);
    seatCushion.position.set(0, L.seatY, -0.28 * S);
    const backCushion = makeMesh('back_cushion', makeRoundedBox(L.cabHalfW * 1.78, 0.46 * S, 0.10 * S, 0.038 * S, 3, 2.2), matLeather);
    backCushion.position.set(0, L.seatY + 0.24 * S, L.cabRearZ + 0.05 * S);
    backCushion.rotation.x = -0.15;
    cabGroup.add(seatBox, seatCushion, backCushion);

    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(`back_tuft_rib_${i + 2}`, makeRoundedBox(0.18 * S, 0.36 * S, 0.032 * S, 0.014 * S, 2, 2.2), matLeather);
        rib.position.set(i * 0.22 * S, L.seatY + 0.24 * S, L.cabRearZ + 0.092 * S);
        rib.rotation.x = -0.15;
        cabGroup.add(rib);
    }

    // ---- 3. Pulling Shafts, Crossbar, Grips, Skid Props & Brass Call Bell ----
    const ferruleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.02 * S], [0.024 * S, 0.09 * S], [0.018 * S, 0.11 * S], [0, 0.11 * S]], 10);
    ferruleGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shaftPts = [
            [sgn * (L.cabHalfW - 0.06 * S), L.cabFloorY - 0.038 * S, L.cabRearZ + 0.16 * S],
            [sgn * (L.cabHalfW - 0.05 * S), L.cabFloorY - 0.01 * S, L.cabFrontZ + 0.06 * S],
            [sgn * (L.shaftHalfW + 0.02 * S), L.cabFloorY + 0.14 * S, (L.cabFrontZ + L.shaftTipZ) * 0.52],
            [sgn * L.shaftHalfW, L.shaftTipY, L.shaftTipZ]
        ];
        const shaft = markNamedPart(makeMesh(`pull_shaft_${tag}`, makeTaperedTube(shaftPts, [L.rShaft * 1.08, L.rShaft, L.rShaft * 0.92, L.rShaft * 0.80], 18, 10), matWood));
        chassisPivot.add(shaft);

        const ferrule = makeMesh(`shaft_ferrule_${tag}`, ferruleGeo, matBrass);
        ferrule.position.set(sgn * L.shaftHalfW, L.shaftTipY, L.shaftTipZ - 0.01 * S);
        chassisPivot.add(ferrule);

        const grip = makeMesh(`shaft_grip_${tag}`, makeTaperedTube([
            [sgn * L.shaftHalfW, L.shaftTipY - 0.028 * S, L.shaftTipZ - 0.30 * S],
            [sgn * L.shaftHalfW, L.shaftTipY - 0.004 * S, L.shaftTipZ - 0.02 * S]
        ], L.rShaft * 0.96, 8, 10), matLeather);
        chassisPivot.add(grip);

        // Underside iron rest leg near front sill
        makeStrutBetween(`rest_skid_${tag}`, [sgn * (L.cabHalfW - 0.06 * S), L.cabFloorY - 0.03 * S, L.cabFrontZ + 0.02 * S], [sgn * (L.cabHalfW - 0.06 * S), L.cabFloorY - 0.24 * S, L.cabFrontZ + 0.16 * S], 0.012 * S, matIron, { parent: chassisPivot, embed: 0.012 * S });
    }
    ferruleGeo.dispose();

    const frontCrossbar = makeMesh('front_yoke_bar', makeTaperedTube([
        [-L.shaftHalfW, L.shaftTipY - 0.012 * S, L.shaftTipZ - 0.12 * S],
        [0, L.shaftTipY - 0.025 * S, L.shaftTipZ - 0.06 * S],
        [L.shaftHalfW, L.shaftTipY - 0.012 * S, L.shaftTipZ - 0.12 * S]
    ], 0.016 * S, 12, 8), matWood);
    chassisPivot.add(frontCrossbar);

    // Asymmetric right-side brass runner call bell
    const bellGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.030 * S, 0.022 * S], [0.018 * S, 0.036 * S], [0, 0.040 * S]], 12);
    const runnerBell = makeMesh('runner_brass_bell', bellGeo, matBrass);
    runnerBell.position.set(-L.shaftHalfW - 0.015 * S, L.cabFloorY + 0.12 * S, L.cabFrontZ + 0.36 * S);
    chassisPivot.add(runnerBell);
    bellGeo.dispose();

    // ---- 4. Spoked Wheels & Curved Brass-Trimmed Mudguards ----
    const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, 10, 28);
    tireGeo.rotateY(Math.PI * 0.5);
    const felloeGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube * 2.05, L.rFelloeTube, 8, 28);
    felloeGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rHub * 0.72, -0.055 * S], [L.rHub, -0.025 * S],
        [L.rHub, 0.025 * S], [L.rHub * 0.78, 0.055 * S], [L.rHub * 0.45, 0.072 * S], [0, 0.078 * S]
    ], 14);

    const mudR = L.rWheel + 0.048 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        wPivot.add(makeMesh(`wheel_tire_${side}`, tireGeo, matTire));
        wPivot.add(makeMesh(`wheel_felloe_${side}`, felloeGeo, matWheelWood));

        const hub = makeMesh(`wheel_hub_${side}`, hubGeo, matWheelBrass);
        hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        wPivot.add(hub);

        const spokeCount = 12;
        const spokeOuterR = L.rWheel - L.rTireTube * 2.0;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const xOff = (i % 2 === 0 ? 1 : -1) * 0.014 * S;
            makeStrutBetween(`wheel_spoke_${side}_${i}`, [xOff, 0, 0], [0, Math.sin(ang) * spokeOuterR, Math.cos(ang) * spokeOuterR], L.rSpoke, matWheelWood, { parent: wPivot, embed: 0.008 * S, radialSeg: 6 });
        }

        // Curved mudguard over wheel
        const mudPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = (-52 + k * 13) * Math.PI / 180;
            mudPts.push([sgn * L.trackHalfW, L.rWheel + Math.cos(a) * mudR, L.axleZ + Math.sin(a) * mudR]);
        }
        const mudguard = makeMesh(`mudguard_${side}`, makeTaperedTube(mudPts, 0.056 * S, 16, 8, { profile: 'rect', aspect: 0.20, normalHint: [0, 1, 0] }), matLacquer);
        chassisPivot.add(mudguard);

        for (const aDeg of [-36, 36]) {
            const rad = aDeg * Math.PI / 180;
            makeStrutBetween(`mudguard_stay_${side}_${aDeg > 0 ? 'f' : 'r'}`, [sgn * L.cabHalfW, L.cabFloorY + 0.16 * S, L.axleZ + Math.sin(rad) * 0.24 * S], [sgn * (L.trackHalfW - 0.01 * S), L.rWheel + Math.cos(rad) * (mudR - 0.01 * S), L.axleZ + Math.sin(rad) * (mudR - 0.01 * S)], 0.010 * S, matIron, { parent: chassisPivot, embed: 0.012 * S });
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();

    // ---- 5. Articulated Folding Accordion Canopy Hood ----
    const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', chassisPivot, [0, L.canopyPivotY, L.canopyPivotZ], {
        role: 'canopy_fold', axes: ['x'], limitsDeg: { x: [-55, 10] }
    }));
    const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_offset', { rot: [-openAmount * 0.85, 0, 0] });

    const bowAnglesDeg = [-16, 12, 40, 68];
    const canopyHalfW = L.cabHalfW + 0.04 * S;
    const canopyStations = [];
    const canopyPath = [];

    for (let idx = 0; idx < bowAnglesDeg.length; idx++) {
        const deg = bowAnglesDeg[idx];
        const rad = deg * Math.PI / 180;
        const bowR = L.rCanopyArch * (idx === 3 ? 1.02 : 1.0);
        const yTop = Math.cos(rad) * bowR;
        const zTop = Math.sin(rad) * bowR;
        const archPts = [];
        const steps = 8;
        for (let j = 0; j <= steps; j++) {
            const u = -1 + (2 * j) / steps;
            const ax = u * canopyHalfW;
            const crownDrop = (u * u) * 0.11 * S;
            archPts.push([ax, yTop - crownDrop, zTop]);
        }
        const bowMesh = makeMesh(`canopy_bow_${idx}`, makeTaperedTube(archPts, 0.013 * S, 14, 6), matBrass);
        canopyOffset.add(bowMesh);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`canopy_rib_arm_${idx}_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.cabHalfW + 0.012 * S), 0, 0], [sgn * canopyHalfW, yTop - 0.11 * S, zTop], 0.010 * S, matIron, { parent: canopyOffset, embed: 0.010 * S });
        }

        canopyPath.push([0, yTop, zTop]);
        canopyStations.push({
            t: idx / (bowAnglesDeg.length - 1),
            profile: [
                [-canopyHalfW - 0.01 * S, -0.14 * S],
                [-canopyHalfW * 0.72, -0.05 * S],
                [-canopyHalfW * 0.35, 0.005 * S],
                [0, 0.025 * S],
                [canopyHalfW * 0.35, 0.005 * S],
                [canopyHalfW * 0.72, -0.05 * S],
                [canopyHalfW + 0.01 * S, -0.14 * S],
                [canopyHalfW - 0.02 * S, -0.16 * S],
                [0, -0.01 * S],
                [-canopyHalfW + 0.02 * S, -0.16 * S]
            ],
            scaleX: 1,
            scaleY: 1
        });
    }

    const canopyShell = markNamedPart(makeMesh('canopy_fabric_shell', makeLoftSurface(canopyPath, canopyStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }), matCanopy));
    canopyOffset.add(canopyShell);

    // Scalloped front brow valance + brass side scissor struts + rear peek window
    const frontRad = bowAnglesDeg[3] * Math.PI / 180;
    const valance = makeMesh('canopy_front_valance', makeRoundedBox(canopyHalfW * 2.02, 0.075 * S, 0.022 * S, 0.008 * S, 2, 2.4), matBrass);
    valance.position.set(0, Math.cos(frontRad) * L.rCanopyArch - 0.09 * S, Math.sin(frontRad) * L.rCanopyArch + 0.02 * S);
    canopyOffset.add(valance);

    const rearRad = bowAnglesDeg[0] * Math.PI / 180;
    const peekBezel = makeMesh('canopy_rear_window_bezel', makeRoundedBox(0.26 * S, 0.14 * S, 0.026 * S, 0.036 * S, 2, 2.2), matBrass);
    peekBezel.position.set(0, Math.cos(rearRad) * (L.rCanopyArch * 0.62), Math.sin(rearRad) * (L.rCanopyArch * 0.62) - 0.02 * S);
    const peekGlass = makeMesh('canopy_rear_window_glass', makeRoundedBox(0.20 * S, 0.088 * S, 0.012 * S, 0.022 * S, 1, 2.2), matGlass, false);
    peekGlass.position.set(0, Math.cos(rearRad) * (L.rCanopyArch * 0.62), Math.sin(rearRad) * (L.rCanopyArch * 0.62) - 0.024 * S);
    canopyOffset.add(peekBezel, peekGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeBoss = makeMesh(`canopy_hinge_boss_${tag}`, makeRoundedBox(0.038 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.4), matBrass);
        hingeBoss.position.set(sgn * (L.cabHalfW + 0.014 * S), 0, 0);
        canopyOffset.add(hingeBoss);

        makeStrutBetween(`canopy_scissor_a_${tag}`, [sgn * (L.cabHalfW + 0.032 * S), 0.02 * S, 0.02 * S], [sgn * (L.cabHalfW + 0.045 * S), 0.22 * S, 0.14 * S], 0.009 * S, matBrass, { parent: canopyOffset, embed: 0.008 * S });
        makeStrutBetween(`canopy_scissor_b_${tag}`, [sgn * (L.cabHalfW + 0.045 * S), 0.22 * S, 0.14 * S], [sgn * (L.cabHalfW + 0.032 * S), 0.34 * S, 0.30 * S], 0.009 * S, matBrass, { parent: canopyOffset, embed: 0.008 * S });
    }

    // ---- 6. Asymmetric Left-Side Hanging Brass Oil Lantern ----
    const lanternAnchor = [L.cabHalfW + 0.14 * S, 1.08 * S, 0.20 * S];
    const lanternArm = makeMesh('lantern_bracket_l', makeTaperedTube([
        [L.cabHalfW - 0.01 * S, L.cabFloorY + 0.26 * S, 0.16 * S],
        [L.cabHalfW + 0.10 * S, L.cabFloorY + 0.42 * S, 0.18 * S],
        [lanternAnchor[0], lanternAnchor[1] + 0.02 * S, lanternAnchor[2]]
    ], 0.011 * S, 12, 6), matIron);
    chassisPivot.add(lanternArm);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, lanternAnchor, {
        role: 'lantern_sway', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.020 * S, -0.012 * S], [0.056 * S, -0.048 * S], [0.064 * S, -0.062 * S], [0, -0.062 * S]
    ], 12);
    const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
    const lanternBaseGeo = makeLatheProfile([
        [0, -0.22 * S], [0.046 * S, -0.22 * S], [0.058 * S, -0.185 * S], [0.052 * S, -0.175 * S], [0, -0.175 * S]
    ], 12);
    const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
    const lanternGlass = makeMesh('lantern_glass', makeRoundedBox(0.088 * S, 0.115 * S, 0.088 * S, 0.018 * S, 2, 2.4), matGlass, false);
    lanternGlass.position.set(0, -0.12 * S, 0);
    const lanternCore = makeMesh('lantern_wick_glow', makeRoundedBox(0.036 * S, 0.056 * S, 0.036 * S, 0.014 * S, 2, 2.2), matLanternGlow, false);
    lanternCore.position.set(0, -0.125 * S, 0);
    lanternPivot.add(lanternCap, lanternBase, lanternGlass, lanternCore);
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();

    // ---- 7. Optional Rear Luggage Rack & Wicker Travel Trunk ----
    if (L.hasLuggageRack) {
        const rackZ = L.cabRearZ - 0.19 * S;
        const rackY = L.cabFloorY + 0.04 * S;
        const rackFrame = makeMesh('luggage_rack_frame', makeRoundedBox(0.68 * S, 0.026 * S, 0.28 * S, 0.008 * S, 2, 2.5), matIron);
        rackFrame.position.set(0, rackY, rackZ);
        chassisPivot.add(rackFrame);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`luggage_rack_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.28 * S, L.cabFloorY - 0.03 * S, L.cabRearZ + 0.02 * S], [sgn * 0.28 * S, rackY, rackZ - 0.10 * S], 0.011 * S, matIron, { parent: chassisPivot, embed: 0.012 * S });
        }

        const trunk = markNamedPart(makeMesh('rear_wicker_trunk', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.24 * S, 0.028 * S, 2, 2.3)), matWicker));
        trunk.position.set(0, rackY + 0.15 * S, rackZ);
        chassisPivot.add(trunk);

        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`trunk_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.295 * S, 0.256 * S, 0.008 * S, 1, 2.4), matLeather);
            strap.position.set(sgn * 0.16 * S, rackY + 0.15 * S, rackZ);
            chassisPivot.add(strap);
        }
        const trunkClasp = makeMesh('trunk_brass_clasp', makeRoundedBox(0.068 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
        trunkClasp.position.set(0, rackY + 0.18 * S, rackZ - 0.122 * S);
        chassisPivot.add(trunkClasp);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.06 * S, -0.26 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', chassisPivot, [0, L.shaftTipY - 0.02 * S, L.shaftTipZ - 0.06 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.cabFloorY + 0.04 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(cabGroup, { name: 'col_rickshaw_cab', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_rickshaw_shafts',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.cabFloorY + L.shaftTipY) * 0.5, (L.cabFrontZ + L.shaftTipZ) * 0.5],
        rot: [-0.22, 0, 0],
        halfExtents: [L.shaftHalfW + 0.04 * S, 0.08 * S, (L.shaftTipZ - L.cabFrontZ) * 0.52],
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
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.shaftTipZ - L.axleZ).toFixed(4))
        }
    });
}