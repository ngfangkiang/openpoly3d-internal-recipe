// Asset: urban_delivery_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Two-wheeled stylized urban delivery scooter with steering fork, radial-AO wheels,
// openable hollow thermal cargo box, GPS phone mount, kickstand, and 512px delivery livery.

export const meta = {
    id: 'urban_delivery_scooter',
    name: 'Urban Delivery Scooter',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_cargo_box', 'kickstand'],
    sceneTags: ['vehicle', 'scooter', 'delivery', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_mint', options: ['express_mint', 'bistro_crimson', 'volt_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoStyle: { type: 'select', group: 'structure', default: 'thermal_box', options: ['compact_rack', 'thermal_box', 'xl_insulated'] },
        hasWindscreen: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Express Thermal',
            values: { colorway: 'express_mint', accentColor: '', cargoStyle: 'thermal_box', hasWindscreen: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Basket',
            values: { colorway: 'bistro_crimson', accentColor: '', cargoStyle: 'compact_rack', hasWindscreen: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'XL Cargo Open',
            values: { colorway: 'volt_amber', accentColor: '', cargoStyle: 'xl_insulated', hasWindscreen: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Courier',
            values: { colorway: 'express_mint', accentColor: '#00E5FF', cargoStyle: 'thermal_box', hasWindscreen: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Bistro XL',
            values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', cargoStyle: 'xl_insulated', hasWindscreen: false, openAmount: 0.6, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['delivery_rider_chibi', 'urban_charging_kiosk', 'city_asphalt_street', 'insulated_takeout_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_mint', 'bistro_crimson', 'volt_amber'], 'express_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoStyle = pick(options.cargoStyle, ['compact_rack', 'thermal_box', 'xl_insulated'], 'thermal_box');
    const hasWindscreen = options.hasWindscreen !== undefined ? Boolean(options.hasWindscreen) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoStyle, hasWindscreen, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_mint: { body: '#2EC4B6', box: '#1F9E92', trim: '#252B33', seat: '#4A3426', rim: '#C2CDD8', caliper: '#FF6B4A', light: '#FFF3D6', accent: '#00E5FF', badge: '#FF9E2C' },
        bistro_crimson: { body: '#C93B4B', box: '#A82C3B', trim: '#22262E', seat: '#5A3A22', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FFF3D6', accent: '#FF9E2C', badge: '#FFF6E5' },
        volt_amber: { body: '#F4A236', box: '#D9821E', trim: '#232830', seat: '#353942', rim: '#B8C4D0', caliper: '#2EC4B6', light: '#FFF5E0', accent: '#00E5FF', badge: '#232830' }
    };
    const pal = PALETTES[colorway] || PALETTES.express_mint;
    const accentHex = resolveHex(accentColor, pal.accent);

    const isBoxCargo = cargoStyle !== 'compact_rack';
    const isXlCargo = cargoStyle === 'xl_insulated';

    const L = strictLayout({
        S,
        rWheel: 0.27 * S,
        tireW: 0.135 * S,
        frontAxleZ: 0.68 * S,
        rearAxleZ: -0.68 * S,
        groundClearance: 0.19 * S,
        deckY: 0.28 * S,
        deckW: 0.45 * S,
        deckFrontZ: 0.36 * S,
        deckRearZ: -0.14 * S,
        apronW: 0.48 * S,
        steerHeadY: 0.96 * S,
        steerHeadZ: 0.48 * S,
        handlebarHalfW: 0.35 * S,
        seatY: 0.77 * S,
        seatZ: -0.22 * S,
        rearBodyY: 0.56 * S,
        rearBodyW: 0.48 * S,
        rackY: 0.78 * S,
        rackZ: -0.74 * S,
        boxW: (isXlCargo ? 0.56 : 0.48) * S,
        boxH: (isXlCargo ? 0.50 : 0.40) * S,
        boxD: (isXlCargo ? 0.52 : 0.44) * S,
        hasWindscreen,
        isBoxCargo,
        isXlCargo
    });

    const matBody = makeMat('mat_scooter_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.14, hdrClearcoat: 0.82
    });
    const matBox = makeMat('mat_cargo_box', 'primary_surface', {
        color: pal.box, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_scooter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_scooter_grip', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_scooter_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.89, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_scooter_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_scooter_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_scooter_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_scooter_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkSteel = makeMat('mat_scooter_steel', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matSeat = makeMat('mat_scooter_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matFoil = makeMat('mat_thermal_foil', 'metal_hardware', {
        color: '#C9D3DC', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matKraft = makeMat('mat_parcel_kraft', 'wood_natural', {
        color: '#C79B68', roughness: 0.82, metalness: 0.02
    });
    const matGlass = makeMat('mat_scooter_glass', 'glass_clear', {
        color: '#A2DBF5', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matMirrorGlass = makeMat('mat_mirror_glass', 'glass_clear', {
        color: '#D8ECF8', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.90
    });
    const matHeadlight = makeMat('mat_headlight', 'emissive_core', {
        color: pal.light, roughness: 0.10, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.35, nightEmissive: pal.light, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matAmber = makeMat('mat_turn_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.2,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.2, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matAccentLed = makeMat('mat_accent_led', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22, nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matLiveryDecal = makeCanvasDecal('mat_delivery_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(14, 18, w - 28, 30);
        ctx.fillRect(14, h - 48, w - 28, 30);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXPRESS 24', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#D9483B';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HOT & FRESH', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.05 });

    const matPlateDecal = makeCanvasDecal('mat_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#222831';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(16, 16, w - 32, 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO COURIER', w * 0.5, 42, w - 48);
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 84px monospace';
        ctx.fillText('DLV 808', w * 0.5, h * 0.64, w - 44);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.08 });

    const matDashDecal = makeCanvasDecal('mat_dash_screen', (ctx, w, h) => {
        ctx.fillStyle = '#111822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('42', w * 0.36, h * 0.50, w * 0.5);
        ctx.fillStyle = '#B8D4E8';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('KM/H', w * 0.36, h * 0.78, w * 0.45);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(w * 0.66, h * 0.30, w * 0.22, h * 0.40);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('94%', w * 0.77, h * 0.52, w * 0.2);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35, nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGpsDecal = makeCanvasDecal('mat_gps_screen', (ctx, w, h) => {
        ctx.fillStyle = '#182430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#33485E';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.32); ctx.lineTo(w, h * 0.32);
        ctx.moveTo(0, h * 0.68); ctx.lineTo(w, h * 0.68);
        ctx.moveTo(w * 0.45, 0); ctx.lineTo(w * 0.45, h);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.45, h * 0.88);
        ctx.lineTo(w * 0.45, h * 0.32);
        ctx.lineTo(w * 0.82, h * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#FF5A5F';
        ctx.beginPath();
        ctx.arc(w * 0.82, h * 0.32, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('2 MIN', w * 0.5, h * 0.14, w - 32);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.12, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.0 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.0, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_mint;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_scooter_body) matByName.mat_scooter_body.color.set(p.body);
        if (matByName.mat_cargo_box) matByName.mat_cargo_box.color.set(p.box);
        if (matByName.mat_scooter_seat) matByName.mat_scooter_seat.color.set(p.seat);
        if (matByName.mat_scooter_rim) matByName.mat_scooter_rim.color.set(p.rim);
        if (matByName.mat_scooter_caliper) matByName.mat_scooter_caliper.color.set(p.caliper);
        if (matByName.mat_accent_led) {
            matByName.mat_accent_led.color.set(ax);
            setDayEmissive(matByName.mat_accent_led, ax, 0.22);
            setNightEmissive(matByName.mat_accent_led, ax, 1.35);
        }
        if (matByName.mat_dash_screen) {
            setDayEmissive(matByName.mat_dash_screen, ax, 0.35);
            setNightEmissive(matByName.mat_dash_screen, ax, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // 1. Step-through underbody frame, battery tub & floorboard
    const underTray = makeMesh('underbody_battery_tray', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.72 * S, 0.025 * S, 2, 2.4)), matTrim);
    underTray.position.set(0, L.groundClearance + 0.045 * S, 0.08 * S);
    const floorDeck = markNamedPart(makeMesh('floorboard_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.055 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matBody));
    floorDeck.position.set(0, L.deckY, 0.12 * S);
    chassisPivot.add(underTray, floorDeck);

    for (const xOff of [-0.14 * S, 0, 0.14 * S]) {
        const tread = makeMesh(`floor_tread_${xOff === 0 ? 'c' : (xOff > 0 ? 'l' : 'r')}`, makeRoundedBox(0.068 * S, 0.014 * S, 0.42 * S, 0.004 * S, 1, 2.4), matRubber);
        tread.position.set(xOff, L.deckY + 0.032 * S, 0.12 * S);
        chassisPivot.add(tread);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_rocker_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.095 * S, 0.62 * S, 0.018 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.deckW * 0.5 - 0.01 * S), L.deckY - 0.03 * S, 0.06 * S);
        chassisPivot.add(skirt);
    }

    // 2. Sculpted front leg shield & nose fairing (clear of front tire arc)
    const legShield = markNamedPart(makeMesh('front_leg_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, 0.64 * S, 0.14 * S, 0.042 * S, 3, 2.4, 0.92)), matBody));
    legShield.position.set(0, 0.59 * S, 0.37 * S);
    legShield.rotation.x = -0.22;
    const innerGlove = makeMesh('inner_glovebox', makeRecessedPanel(0.32 * S, 0.24 * S, 0.09 * S, 0.022 * S, 0.035 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    innerGlove.position.set(0, 0.66 * S, 0.31 * S);
    innerGlove.rotation.x = -0.22;
    const bagHook = makeMesh('grocery_bag_hook', makeRoundedBox(0.042 * S, 0.065 * S, 0.045 * S, 0.010 * S, 2, 2.4), matChrome);
    bagHook.position.set(0, 0.53 * S, 0.28 * S);

    const noseCowl = makeMesh('front_nose_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.26 * S, 0.055 * S, 3, 2.4, 0.86)), matBody);
    noseCowl.position.set(0, 0.78 * S, 0.52 * S);
    noseCowl.rotation.x = -0.18;
    const noseGrille = makeMesh('front_nose_grille', makeRecessedPanel(0.18 * S, 0.16 * S, 0.05 * S, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    noseGrille.position.set(0, 0.77 * S, 0.64 * S);
    noseGrille.rotation.x = -0.18;
    const noseBadge = makeMesh('front_accent_bar', makeRoundedBox(0.12 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4), matAccentLed, false);
    noseBadge.position.set(0, 0.88 * S, 0.62 * S);
    noseBadge.rotation.x = -0.18;
    chassisPivot.add(legShield, innerGlove, bagHook, noseCowl, noseGrille, noseBadge);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sigHousing = makeMesh(`front_signal_bezel_${tag}`, makeRoundedBox(0.065 * S, 0.095 * S, 0.055 * S, 0.014 * S, 2, 2.4), matTrim);
        sigHousing.position.set(sgn * 0.175 * S, 0.78 * S, 0.60 * S);
        sigHousing.rotation.y = sgn * 0.32;
        const sigLens = makeMesh(`front_signal_lens_${tag}`, makeRoundedBox(0.044 * S, 0.068 * S, 0.026 * S, 0.008 * S, 1, 2.6), matAmber, false);
        sigLens.position.set(sgn * 0.182 * S, 0.78 * S, 0.62 * S);
        sigLens.rotation.y = sgn * 0.32;
        chassisPivot.add(sigHousing, sigLens);
    }

    // 3. Rear body hull, teardrop side cowls, side intakes, tail & license plate
    const rearSpine = markNamedPart(makeMesh('rear_chassis_hull', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.78 * S, 0.045 * S, 3, 2.4)), matBody));
    rearSpine.position.set(0, 0.56 * S, -0.34 * S);
    const seatRiser = makeMesh('seat_riser_front', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.16 * S, 0.032 * S, 2, 2.4)), matTrim);
    seatRiser.position.set(0, 0.47 * S, -0.04 * S);
    chassisPivot.add(rearSpine, seatRiser);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideCowl = makeMesh(`rear_side_cowl_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.30 * S, 0.76 * S, 0.052 * S, 3, 2.4, 0.88)), matBody);
        sideCowl.position.set(sgn * 0.185 * S, 0.58 * S, -0.44 * S);
        sideCowl.rotation.x = 0.08;
        const sideVent = makeMesh(`rear_side_vent_${tag}`, makeRecessedPanel(0.032 * S, 0.11 * S, 0.24 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * 0.252 * S, 0.56 * S, -0.36 * S);
        const sideReflector = makeMesh(`side_reflector_${tag}`, makeRoundedBox(0.018 * S, 0.028 * S, 0.095 * S, 0.006 * S, 1, 2.4), matAmber, false);
        sideReflector.position.set(sgn * 0.254 * S, 0.54 * S, -0.66 * S);
        chassisPivot.add(sideCowl, sideVent, sideReflector);
    }

    const tailBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.24 * S, 0.11 * S, 0.065 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
    tailBezel.position.set(0, 0.62 * S, -0.82 * S);
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.18 * S, 0.062 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTaillight, false);
    tailLens.position.set(0, 0.62 * S, -0.848 * S);
    const rearMudguard = makeMesh('rear_mudguard', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.26 * S, 0.055 * S, 0.014 * S, 2, 2.4)), matTrim);
    rearMudguard.position.set(0, 0.44 * S, -0.92 * S);
    rearMudguard.rotation.x = 0.34;
    const plateMesh = makeMesh('license_plate', makeRoundedBox(0.19 * S, 0.11 * S, 0.016 * S, 0.004 * S, 1, 2.4), matChrome);
    plateMesh.position.set(0, 0.43 * S, -0.955 * S);
    plateMesh.rotation.x = 0.34;
    chassisPivot.add(tailBezel, tailLens, rearMudguard, plateMesh);
    mountSurfaceDecal('license_plate_decal', plateMesh, matPlateDecal, [0.175 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rSig = makeMesh(`rear_signal_${tag}`, makeRoundedBox(0.055 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.4), matAmber, false);
        rSig.position.set(sgn * 0.145 * S, 0.56 * S, -0.84 * S);
        chassisPivot.add(rSig);
    }

    // 4. Sculpted two-tone saddle & grab rail
    const seatBase = makeMesh('saddle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.065 * S, 0.56 * S, 0.024 * S, 2, 2.4)), matTrim);
    seatBase.position.set(0, L.seatY - 0.05 * S, L.seatZ);
    const seatCushion = markNamedPart(makeMesh('saddle_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.11 * S, 0.52 * S, 0.046 * S, 3, 2.3, 0.88)), matSeat));
    seatCushion.position.set(0, L.seatY + 0.015 * S, L.seatZ);
    const seatStrap = makeMesh('saddle_stitch_band', makeRoundedBox(0.346 * S, 0.024 * S, 0.055 * S, 0.008 * S, 1, 2.4), matTrim);
    seatStrap.position.set(0, L.seatY + 0.058 * S, L.seatZ - 0.04 * S);
    chassisPivot.add(seatBase, seatCushion, seatStrap);

    // 5. Rear swingarm, dual coil shocks, right-side muffler (asymmetry) & rear wheel
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_swingarm_${tag}`, [sgn * 0.135 * S, 0.25 * S, -0.18 * S], [sgn * 0.105 * S, L.rWheel, L.rearAxleZ], [0.028 * S, 0.024 * S], matDarkSteel, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`rear_shock_rod_${tag}`, [sgn * 0.125 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.08 * S], [sgn * 0.145 * S, 0.60 * S, -0.46 * S], 0.015 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`rear_shock_spring_${tag}`, [sgn * 0.132 * S, L.rWheel + 0.10 * S, L.rearAxleZ + 0.12 * S], [sgn * 0.142 * S, 0.54 * S, -0.50 * S], 0.032 * S, matCaliper, { embed: 0.01 * S, parent: chassisPivot });
    }
    makeStrutBetween('rear_axle_shaft', [-0.115 * S, L.rWheel, L.rearAxleZ], [0.115 * S, L.rWheel, L.rearAxleZ], 0.022 * S, matChrome, { parent: chassisPivot });

    // Asymmetric right-side (-X) compact exhaust muffler & chrome heat shield
    const mufflerGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.015 * S], [0.056 * S, 0.06 * S], [0.054 * S, 0.34 * S], [0.032 * S, 0.38 * S], [0, 0.38 * S]], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = makeMesh('exhaust_muffler_r', mufflerGeo, matDarkSteel);
    muffler.position.set(-0.175 * S, 0.29 * S, -0.38 * S);
    muffler.rotation.x = 0.16;
    mufflerGeo.dispose();
    const mufflerShield = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.022 * S, 0.068 * S, 0.24 * S, 0.008 * S, 2, 2.4), matChrome);
    mufflerShield.position.set(-0.228 * S, 0.32 * S, -0.56 * S);
    mufflerShield.rotation.x = 0.16;
    makeStrutBetween('exhaust_header_pipe', [-0.11 * S, 0.23 * S, -0.16 * S], [-0.175 * S, 0.28 * S, -0.40 * S], 0.020 * S, matDarkSteel, { embed: 0.015 * S, parent: chassisPivot });
    chassisPivot.add(muffler, mufflerShield);

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'r', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    // Asymmetric left-side (+X) articulated kickstand
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.18 * S, L.groundClearance + 0.03 * S, -0.06 * S], {
        role: 'kickstand', axes: ['x', 'z'], limitsDeg: { x: [-75, 5], z: [-25, 25] }
    }));
    const ksOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.42, 0, 0.24] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.04 * S, -0.19 * S, -0.06 * S], [0.016 * S, 0.013 * S], matDarkSteel, { embed: 0.012 * S, parent: ksOffset });
    const ksFoot = makeMesh('kickstand_foot_pad', makeRoundedBox(0.055 * S, 0.018 * S, 0.075 * S, 0.005 * S, 1, 2.4), matDarkSteel);
    ksFoot.position.set(0.04 * S, -0.195 * S, -0.06 * S);
    ksOffset.add(ksFoot);

    // 6. Front steering column, telescopic fork, handlebars, dash, GPS phone & front wheel
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.steerHeadY, L.steerHeadZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const fxLocalY = L.rWheel - L.steerHeadY;
    const fxLocalZ = L.frontAxleZ - L.steerHeadZ;

    const steerNeck = makeMesh('steer_column_neck', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.032 * S, 2, 2.4), matBody);
    steerNeck.position.set(0, 0.02 * S, 0);
    const upperClamp = makeMesh('fork_upper_clamp', makeRoundedBox(0.25 * S, 0.045 * S, 0.095 * S, 0.014 * S, 2, 2.4), matDarkSteel);
    upperClamp.position.set(0, -0.06 * S, 0.02 * S);
    const lowerClamp = makeMesh('fork_lower_clamp', makeRoundedBox(0.25 * S, 0.042 * S, 0.095 * S, 0.014 * S, 2, 2.4), matDarkSteel);
    lowerClamp.position.set(0, -0.26 * S, 0.07 * S);
    steerPivot.add(steerNeck, upperClamp, lowerClamp);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_upper_${tag}`, [sgn * 0.105 * S, -0.05 * S, 0.02 * S], [sgn * 0.105 * S, -0.38 * S, 0.10 * S], 0.024 * S, matChrome, { embed: 0.018 * S, parent: steerPivot });
        makeStrutBetween(`front_fork_lower_${tag}`, [sgn * 0.105 * S, -0.34 * S, 0.09 * S], [sgn * 0.105 * S, fxLocalY, fxLocalZ], 0.029 * S, matDarkSteel, { embed: 0.018 * S, parent: steerPivot });
    }
    makeStrutBetween('front_axle_shaft', [-0.115 * S, fxLocalY, fxLocalZ], [0.115 * S, fxLocalY, fxLocalZ], 0.022 * S, matChrome, { parent: steerPivot });

    // Sculpted front mudguard arched cleanly above front wheel
    const fenderCurve = [];
    for (let i = 0; i <= 8; i++) {
        const ang = -0.35 + (i / 8) * 1.95;
        const rArch = L.rWheel + 0.048 * S;
        fenderCurve.push([0, fxLocalY + Math.sin(ang) * rArch, fxLocalZ + Math.cos(ang) * rArch]);
    }
    const frontFenderGeo = makeTaperedTube(fenderCurve, 0.088 * S, 16, 10, { profile: 'd_trim', aspect: 0.34, normalHint: [0, 1, 0] });
    const frontFender = markNamedPart(makeMesh('front_mudguard', frontFenderGeo, matBody));
    frontFenderGeo.dispose();
    steerPivot.add(frontFender);

    // Round retro-modern LED headlight pod on steering head
    const hlHousingGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.096 * S, 0.065 * S], [0.098 * S, 0.13 * S], [0.086 * S, 0.13 * S], [0, 0.11 * S]], 16);
    hlHousingGeo.rotateX(Math.PI * 0.5);
    const hlHousing = makeMesh('headlight_housing', hlHousingGeo, matBody);
    hlHousing.position.set(0, 0.03 * S, 0.05 * S);
    hlHousingGeo.dispose();
    const hlRimGeo = makeLatheProfile([[0.082 * S, 0], [0.102 * S, 0], [0.102 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0]], 16);
    hlRimGeo.rotateX(Math.PI * 0.5);
    const hlRim = makeMesh('headlight_chrome_rim', hlRimGeo, matChrome);
    hlRim.position.set(0, 0.03 * S, 0.165 * S);
    hlRimGeo.dispose();
    const hlLensGeo = makeLatheProfile([[0, 0], [0.084 * S, 0], [0.084 * S, 0.018 * S], [0.062 * S, 0.034 * S], [0, 0.038 * S]], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, 0.03 * S, 0.172 * S);
    hlLensGeo.dispose();
    steerPivot.add(hlHousing, hlRim, hlLens);

    // Swept handlebars, grips, brake levers, dash pod & mirrors
    const barPts = [
        [-L.handlebarHalfW, 0.10 * S, -0.10 * S],
        [-0.18 * S, 0.12 * S, -0.02 * S],
        [0, 0.11 * S, 0.01 * S],
        [0.18 * S, 0.12 * S, -0.02 * S],
        [L.handlebarHalfW, 0.10 * S, -0.10 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.018 * S, 16, 10);
    const handlebar = markNamedPart(makeMesh('handlebar_tube', barGeo, matChrome));
    barGeo.dispose();
    const dashPod = makeMesh('dashboard_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.105 * S, 0.085 * S, 0.022 * S, 2, 2.4)), matTrim);
    dashPod.position.set(0, 0.135 * S, 0.035 * S);
    dashPod.rotation.x = -0.45;
    steerPivot.add(handlebar, dashPod);
    mountSurfaceDecal('dashboard_screen_decal', dashPod, matDashDecal, [0.165 * S, 0.082 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S], [0.025 * S, 0.125 * S], [0.028 * S, 0.138 * S], [0, 0.138 * S]], 12);
        gripGeo.rotateZ(sgn * Math.PI * 0.5);
        const grip = makeMesh(`handle_grip_${tag}`, gripGeo, matRubber);
        grip.position.set(sgn * (L.handlebarHalfW - 0.12 * S), 0.104 * S, -0.09 * S);
        grip.rotation.y = sgn * 0.34;
        gripGeo.dispose();
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4), matChrome);
        lever.position.set(sgn * (L.handlebarHalfW - 0.06 * S), 0.095 * S, -0.025 * S);
        lever.rotation.y = sgn * 0.42;
        makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.19 * S, 0.12 * S, -0.02 * S], [sgn * 0.29 * S, 0.29 * S, -0.01 * S], 0.008 * S, matChrome, { embed: 0.01 * S, parent: steerPivot });
        const mirCap = makeMesh(`mirror_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.036 * S, 0.022 * S, 2, 2.4)), matBody);
        mirCap.position.set(sgn * 0.31 * S, 0.30 * S, -0.01 * S);
        mirCap.rotation.y = -sgn * 0.22;
        const mirGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.098 * S, 0.056 * S, 0.008 * S, 0.012 * S, 1, 2.4), matMirrorGlass, false);
        mirGlass.position.set(sgn * 0.31 * S, 0.30 * S, -0.028 * S);
        mirGlass.rotation.y = -sgn * 0.22;
        steerPivot.add(grip, lever, mirCap, mirGlass);
    }

    // Asymmetric left-side (+X) GPS delivery smartphone cradle
    makeStrutBetween('gps_mount_arm', [0.135 * S, 0.115 * S, -0.01 * S], [0.165 * S, 0.175 * S, -0.035 * S], 0.009 * S, matDarkSteel, { embed: 0.01 * S, parent: steerPivot });
    const phoneBody = makeMesh('gps_phone_body', makeRoundedBox(0.078 * S, 0.132 * S, 0.018 * S, 0.008 * S, 2, 2.4), matTrim);
    phoneBody.position.set(0.168 * S, 0.195 * S, -0.042 * S);
    phoneBody.rotation.set(-0.32, -0.22, 0);
    steerPivot.add(phoneBody);
    mountSurfaceDecal('gps_phone_screen', phoneBody, matGpsDecal, [0.068 * S, 0.118 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Optional tinted polycarbonate windscreen
    if (L.hasWindscreen) {
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`windscreen_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.11 * S, 0.12 * S, 0.03 * S], [sgn * 0.14 * S, 0.22 * S, 0.11 * S], 0.009 * S, matChrome, { embed: 0.01 * S, parent: steerPivot });
        }
        const screenMesh = markNamedPart(makeMesh('front_windscreen', makeRoundedBox(0.42 * S, 0.34 * S, 0.014 * S, 0.045 * S, 3, 2.4, 0.90), matGlass, false));
        screenMesh.position.set(0, 0.33 * S, 0.105 * S);
        screenMesh.rotation.x = -0.24;
        const screenTrim = makeMesh('windscreen_lower_trim', makeRoundedBox(0.34 * S, 0.035 * S, 0.022 * S, 0.008 * S, 1, 2.4), matTrim);
        screenTrim.position.set(0, 0.18 * S, 0.142 * S);
        screenTrim.rotation.x = -0.24;
        steerPivot.add(screenMesh, screenTrim);
    }

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerPivot, [0, fxLocalY, fxLocalZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    // 7. Heavy-duty rear cargo carrier rack + selectable cargo assembly
    const rackPlate = markNamedPart(makeMesh('rear_cargo_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.032 * S, 0.44 * S, 0.010 * S, 2, 2.4)), matDarkSteel));
    rackPlate.position.set(0, L.rackY, L.rackZ);
    chassisPivot.add(rackPlate);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rack_strut_front_${tag}`, [sgn * 0.16 * S, 0.66 * S, -0.52 * S], [sgn * 0.18 * S, L.rackY, L.rackZ + 0.16 * S], 0.014 * S, matDarkSteel, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`rack_strut_rear_${tag}`, [sgn * 0.15 * S, 0.64 * S, -0.76 * S], [sgn * 0.18 * S, L.rackY, L.rackZ - 0.16 * S], 0.014 * S, matDarkSteel, { embed: 0.015 * S, parent: chassisPivot });
    }

    if (L.isBoxCargo) {
        const boxCenterY = L.rackY + 0.014 * S + L.boxH * 0.5;
        const cargoBox = markNamedPart(makeMesh('thermal_cargo_box', makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.038 * S, L.boxH * 0.72, 0.016 * S, { upAxis: '+y' }), matBox));
        cargoBox.position.set(0, boxCenterY, L.rackZ);
        chassisPivot.add(cargoBox);

        // Foil thermal liner floor + takeout meal parcels inside hollow cavity
        const linerFloor = makeMesh('thermal_liner_floor', makeRoundedBox(L.boxW - 0.085 * S, 0.016 * S, L.boxD - 0.085 * S, 0.004 * S, 1, 2.4), matFoil);
        linerFloor.position.set(0, L.rackY + 0.014 * S + L.boxH * 0.28, L.rackZ);
        const parcelA = makeMesh('takeout_parcel_a', makeRoundedBox(0.18 * S, 0.15 * S, 0.18 * S, 0.014 * S, 2, 2.4), matKraft);
        parcelA.position.set(0.08 * S, L.rackY + 0.014 * S + L.boxH * 0.28 + 0.082 * S, L.rackZ + 0.05 * S);
        parcelA.rotation.y = 0.12;
        const parcelB = makeMesh('takeout_parcel_b', makeRoundedBox(0.15 * S, 0.19 * S, 0.15 * S, 0.014 * S, 2, 2.4), matKraft);
        parcelB.position.set(-0.09 * S, L.rackY + 0.014 * S + L.boxH * 0.28 + 0.102 * S, L.rackZ - 0.06 * S);
        parcelB.rotation.y = -0.18;
        chassisPivot.add(linerFloor, parcelA, parcelB);

        // 512px branded delivery decals on unobstructed outer faces (+X, -X, -Z)
        mountSurfaceDecal('cargo_livery_l', cargoBox, matLiveryDecal, [L.boxD * 0.76, L.boxH * 0.56], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('cargo_livery_r', cargoBox, matLiveryDecal, [L.boxD * 0.76, L.boxH * 0.56], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('cargo_livery_rear', cargoBox, matLiveryDecal, [L.boxW * 0.76, L.boxH * 0.56], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        // Rear reflective safety bar + XL corner bumpers
        const rearReflectorBar = makeMesh('cargo_rear_led_strip', makeRoundedBox(L.boxW * 0.74, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTaillight, false);
        rearReflectorBar.position.set(0, L.rackY + 0.075 * S, L.rackZ - L.boxD * 0.5 - 0.008 * S);
        chassisPivot.add(rearReflectorBar);

        if (L.isXlCargo) {
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const bumper = makeMesh(`xl_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.055 * S, L.boxH * 0.88, 0.055 * S, 0.014 * S, 2, 2.4), matTrim);
                    bumper.position.set(sx * (L.boxW * 0.5 - 0.008 * S), boxCenterY, L.rackZ + sz * (L.boxD * 0.5 - 0.008 * S));
                    chassisPivot.add(bumper);
                }
            }
        }

        // Hinged thermal box lid (opens upward around rear edge via -X rotation)
        const lidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, L.rackY + 0.014 * S + L.boxH, L.rackZ - L.boxD * 0.5 + 0.015 * S], {
            role: 'cargo_lid', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const lidOffset = makeOffsetGroup(lidPivot, 'cargo_lid_offset', { rot: [-openAmount * 1.45, 0, 0] });
        const lidShell = markNamedPart(makeMesh('cargo_lid_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, 0.072 * S, L.boxD + 0.016 * S, 0.024 * S, 3, 2.4, 0.94)), matBox));
        lidShell.position.set(0, 0.034 * S, L.boxD * 0.5 - 0.015 * S);
        const lidGasket = makeMesh('cargo_lid_gasket', makeRoundedBox(L.boxW + 0.022 * S, 0.018 * S, L.boxD + 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
        lidGasket.position.set(0, 0.004 * S, L.boxD * 0.5 - 0.015 * S);
        const lidClasp = makeMesh('cargo_lid_clasp', makeRoundedBox(0.085 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, 2.4), matChrome);
        lidClasp.position.set(0, 0.012 * S, L.boxD - 0.004 * S);
        const lidTopAccent = makeMesh('cargo_lid_top_stripe', makeRoundedBox(L.boxW * 0.62, 0.014 * S, L.boxD * 0.42, 0.005 * S, 1, 2.4), matTrim);
        lidTopAccent.position.set(0, 0.072 * S, L.boxD * 0.5 - 0.015 * S);
        lidOffset.add(lidShell, lidGasket, lidClasp, lidTopAccent);

        for (const sgn of [-1, 1]) {
            const hinge = makeMesh(`cargo_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChrome);
            hinge.position.set(sgn * L.boxW * 0.30, 0.005 * S, -0.012 * S);
            lidOffset.add(hinge);
        }
    } else {
        // Compact open tubular delivery basket + strapped takeout parcel
        const basket = markNamedPart(makeMesh('compact_delivery_basket', makeRecessedPanel(0.42 * S, 0.22 * S, 0.40 * S, 0.028 * S, 0.17 * S, 0.010 * S, { upAxis: '+y' }), matDarkSteel));
        basket.position.set(0, L.rackY + 0.12 * S, L.rackZ);
        const parcel = makeMesh('compact_takeout_bag', makeRoundedBox(0.24 * S, 0.22 * S, 0.22 * S, 0.018 * S, 2, 2.4), matKraft);
        parcel.position.set(0, L.rackY + 0.16 * S, L.rackZ);
        parcel.rotation.y = 0.08;
        const bungee = makeMesh('basket_bungee_strap', makeRoundedBox(0.43 * S, 0.022 * S, 0.035 * S, 0.006 * S, 1, 2.4), matCaliper);
        bungee.position.set(0, L.rackY + 0.24 * S, L.rackZ);
        chassisPivot.add(basket, parcel, bungee);
    }

    // 8. Standard Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.06 * S, L.seatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot', chassisPivot, [0, L.rackY + (L.isBoxCargo ? L.boxH * 0.38 : 0.14 * S), L.rackZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_scooter_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (L.isBoxCargo) {
        addCollider({
            name: 'col_cargo_box', type: 'box', parentNode: chassisPivot,
            center: [0, L.rackY + L.boxH * 0.55, L.rackZ],
            halfExtents: [L.boxW * 0.52, L.boxH * 0.58, L.boxD * 0.52],
            layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}