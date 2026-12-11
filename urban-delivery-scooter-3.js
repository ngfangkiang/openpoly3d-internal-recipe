// Asset: urban_delivery_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero urban delivery moped with articulated front fork, hollow thermal cargo box, and asymmetric courier hardware.
// Rig: wheeled_vehicle | Single-root chassis_pivot -> steer_front_pivot -> wheel_f_pivot, wheel_r_pivot, kickstand_pivot, cargo_lid_pivot.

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
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_cargo', 'courier_delivery'],
    sceneTags: ['vehicle', 'scooter', 'moped', 'delivery', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_mint', options: ['express_mint', 'crimson_dash', 'volt_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasCargoBox: { type: 'boolean', group: 'structure', default: true },
        hasWindshield: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Express Mint Courier', values: { colorway: 'express_mint', accentColor: '', hasCargoBox: true, hasWindshield: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Moped', values: { colorway: 'crimson_dash', accentColor: '', hasCargoBox: false, hasWindshield: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Courier Open', values: { colorway: 'volt_amber', accentColor: '', hasCargoBox: true, hasWindshield: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Runner', values: { colorway: 'express_mint', accentColor: '#00E5FF', hasCargoBox: true, hasWindshield: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Commuter', values: { colorway: 'crimson_dash', accentColor: '#FF9E2C', hasCargoBox: false, hasWindshield: true, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['delivery_courier_rider', 'golden_city_asphalt_road', 'thermal_food_delivery_bag', 'street_charging_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeStrutBetween, buildVehicleWheel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_mint', 'crimson_dash', 'volt_amber'], 'express_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasCargoBox = options.hasCargoBox !== undefined ? Boolean(options.hasCargoBox) : true;
    const hasWindshield = options.hasWindshield !== undefined ? Boolean(options.hasWindshield) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasCargoBox, hasWindshield, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_mint: { body: '#2FB59B', trim: '#252B33', cargo: '#EEF5FB', stripe: '#FF9E2C', seat: '#3D2B22', caliper: '#FF5E3A', light: '#FFF4D6', brand: '#188570' },
        crimson_dash: { body: '#C93B4B', trim: '#23272F', cargo: '#FFF6E5', stripe: '#F4B942', seat: '#4A3122', caliper: '#FFBE0B', light: '#FFF4D6', brand: '#A42333' },
        volt_amber: { body: '#F0A824', trim: '#22262E', cargo: '#2B313B', stripe: '#00E5FF', seat: '#2D2F36', caliper: '#00E5FF', light: '#E8FAFF', brand: '#D9820B' }
    };
    const pal = PALETTES[colorway] || PALETTES.express_mint;
    const lightHex = resolveHex(accentColor, pal.light);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        hasCargoBox,
        hasWindshield,
        wheelbase: 1.38 * S,
        frontAxleZ: 0.72 * S,
        rearAxleZ: -0.66 * S,
        rWheel: 0.26 * S,
        tireW: 0.135 * S,
        groundClearance: 0.19 * S,
        floorTopY: 0.30 * S,
        legShieldW: 0.54 * S,
        rearBodyW: 0.50 * S,
        seatY: 0.77 * S,
        seatZ: -0.22 * S,
        headTubeY: 0.84 * S,
        headTubeZ: 0.56 * S,
        barY: 1.05 * S,
        barZ: 0.48 * S,
        barHalfW: 0.35 * S,
        rackY: 0.76 * S,
        cargoW: 0.48 * S,
        cargoH: 0.44 * S,
        cargoD: 0.46 * S,
        cargoZ: -0.78 * S,
        cargoTopY: 1.21 * S,
        cargoRearZ: -1.01 * S
    });

    const matBody = makeMat('mat_scooter_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.82 });
    const matTrim = makeMat('mat_scooter_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber' });
    const matCargo = makeMat('mat_cargo_shell', 'primary_surface', { color: pal.cargo, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45 });
    const matStripe = makeMat('mat_cargo_stripe', 'cloth_accent', { color: stripeHex, roughness: 0.42, metalness: 0.08 });
    const matSeat = makeMat('mat_scooter_seat', 'cloth_accent', { color: pal.seat, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matFoil = makeMat('mat_thermal_foil', 'metal_hardware', { color: '#C8D4DF', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85 });
    const matBag = makeMat('mat_delivery_bag', 'wood_natural', { color: '#C59A6B', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matTire = makeMat('mat_scooter_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_scooter_rim', 'metal_hardware', { color: '#BFCAD5', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_scooter_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_scooter_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_scooter_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matSteel = makeMat('mat_scooter_steel', 'metal_hardware', { color: '#4B535E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matGlass = makeMat('mat_scooter_glass', 'glass_clear', { color: '#A6DCF7', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_scooter_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_scooter_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_scooter_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matSpeedoDecal = makeCanvasDecal('decal_scooter_speedo', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38E8D0';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.78, Math.PI * 2.22);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.92, Math.PI * 2.22);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('42', w * 0.5, h * 0.46, w * 0.65);
        ctx.fillStyle = '#8FA4B8';
        ctx.font = `bold ${Math.round(h * 0.10)}px sans-serif`;
        ctx.fillText('KM/H', w * 0.5, h * 0.66, w * 0.60);
        ctx.fillStyle = '#56E39F';
        ctx.fillRect(w * 0.34, h * 0.76, w * 0.32, h * 0.06);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16,
        emissive: '#58E6D9', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#58E6D9', dayEmissiveIntensity: 0.22, nightEmissive: '#58E6D9', nightEmissiveIntensity: 0.95
    });

    const matGpsDecal = makeCanvasDecal('decal_scooter_gps', (ctx, w, h) => {
        ctx.fillStyle = '#14202C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#273A4D';
        ctx.lineWidth = 10;
        for (let i = 1; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(0, (h * i) / 4);
            ctx.lineTo(w, (h * i) / 4);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo((w * i) / 4, 0);
            ctx.lineTo((w * i) / 4, h);
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h * 0.84);
        ctx.lineTo(w * 0.25, h * 0.46);
        ctx.lineTo(w * 0.72, h * 0.46);
        ctx.lineTo(w * 0.72, h * 0.20);
        ctx.stroke();
        ctx.fillStyle = '#FF5E3A';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.20, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('2 MIN', w * 0.5, h * 0.92, w * 0.82);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.14,
        emissive: '#3BD9F5', emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#3BD9F5', dayEmissiveIntensity: 0.25, nightEmissive: '#3BD9F5', nightEmissiveIntensity: 0.85
    });

    const matPlateDecal = makeCanvasDecal('decal_scooter_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#23272F';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2FB59B';
        ctx.fillRect(14, 14, w - 28, h * 0.24);
        ctx.fillStyle = '#1D222A';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXP 88', w * 0.5, h * 0.64, w * 0.82);
    }, { width: 256, height: 144, transparent: false, roughness: 0.45 });

    const matCargoLivery = makeCanvasDecal('decal_cargo_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.brand;
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.88, h * 0.68);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.24);
        ctx.lineTo(w * 0.32, h * 0.24);
        ctx.lineTo(w * 0.25, h * 0.48);
        ctx.lineTo(w * 0.34, h * 0.48);
        ctx.lineTo(w * 0.17, h * 0.76);
        ctx.lineTo(w * 0.23, h * 0.54);
        ctx.lineTo(w * 0.15, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXPRESS', w * 0.38, h * 0.42, w * 0.52);
        ctx.fillStyle = '#D9F4EE';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.fillText('HOT & FRESH', w * 0.38, h * 0.64, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.34 });

    const matRearSafetyDecal = makeCanvasDecal('decal_cargo_safety', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FF9E2C';
        for (let i = -1; i < 7; i++) {
            const x0 = i * (w / 6);
            ctx.beginPath();
            ctx.moveTo(x0, h);
            ctx.lineTo(x0 + w * 0.08, h);
            ctx.lineTo(x0 + w * 0.16, 0);
            ctx.lineTo(x0 + w * 0.08, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, {
        width: 512, height: 96, transparent: false, roughness: 0.28,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.55 : 0.05,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.05, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_mint;
        const lx = rHex(applied.accentColor, p.light);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_scooter_body) matByName.mat_scooter_body.color.set(p.body);
        if (matByName.mat_cargo_shell) matByName.mat_cargo_shell.color.set(p.cargo);
        if (matByName.mat_cargo_stripe) matByName.mat_cargo_stripe.color.set(sx);
        if (matByName.mat_scooter_seat) matByName.mat_scooter_seat.color.set(p.seat);
        if (matByName.mat_scooter_caliper) matByName.mat_scooter_caliper.color.set(p.caliper);
        if (matByName.mat_scooter_headlight) {
            matByName.mat_scooter_headlight.color.set(lx);
            setDayEmissive(matByName.mat_scooter_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_scooter_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-18, 18] }
    }));

    const keelProfile = [
        [-0.78 * S, 0.52 * S], [-0.46 * S, 0.30 * S], [-0.14 * S, 0.20 * S],
        [0.34 * S, 0.20 * S], [0.54 * S, 0.34 * S], [0.64 * S, 0.78 * S],
        [0.46 * S, 0.84 * S], [0.34 * S, 0.33 * S], [-0.14 * S, 0.32 * S],
        [-0.26 * S, 0.64 * S], [-0.82 * S, 0.68 * S]
    ];
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelProfile, 0.38 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    chassisPivot.add(markNamedPart(makeMesh('scooter_main_frame', keelGeo, matBody)));
    keelGeo.dispose();

    const floorDeck = makeMesh('floorboard_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.055 * S, 0.52 * S, 0.016 * S, 2, 2.5)), matTrim);
    floorDeck.position.set(0, L.floorTopY + 0.012 * S, 0.09 * S);
    chassisPivot.add(floorDeck);

    for (const xOff of [-0.15 * S, -0.05 * S, 0.05 * S, 0.15 * S]) {
        const rib = makeMesh(`floor_tread_${Math.round(xOff * 100)}`, makeRoundedBox(0.032 * S, 0.014 * S, 0.40 * S, 0.005 * S, 1, 2.4), matSteel);
        rib.position.set(xOff, L.floorTopY + 0.044 * S, 0.09 * S);
        chassisPivot.add(rib);
    }

    const apron = markNamedPart(makeMesh('front_leg_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.legShieldW, 0.52 * S, 0.14 * S, 0.036 * S, 2, 2.4, 0.88)), matBody));
    apron.position.set(0, 0.62 * S, 0.56 * S);
    apron.rotation.x = -0.24;
    chassisPivot.add(apron);

    const noseTie = makeMesh('front_nose_tie', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.38 * S, 0.06 * S, 0.022 * S, 2, 2.4)), matCargo);
    noseTie.position.set(0, 0.62 * S, 0.62 * S);
    noseTie.rotation.x = -0.24;
    chassisPivot.add(noseTie);

    const hornGrille = makeMesh('front_horn_grille', makeRecessedPanel(0.11 * S, 0.11 * S, 0.045 * S, 0.016 * S, 0.022 * S, 0.006 * S), matTrim);
    hornGrille.position.set(0, 0.56 * S, 0.65 * S);
    hornGrille.rotation.x = -0.24;
    chassisPivot.add(hornGrille);

    const gloveBox = makeMesh('inner_glove_box', makeRecessedPanel(0.36 * S, 0.22 * S, 0.08 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
    gloveBox.rotation.y = Math.PI;
    gloveBox.rotation.x = 0.24;
    gloveBox.position.set(0, 0.64 * S, 0.48 * S);
    chassisPivot.add(gloveBox);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cowl = makeMesh(`rear_side_cowl_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.72 * S, 0.042 * S, 2, 2.4)), matBody);
        cowl.position.set(sgn * 0.20 * S, 0.58 * S, -0.46 * S);
        cowl.rotation.y = -sgn * 0.06;
        const trimRail = makeMesh(`side_chrome_trim_${tag}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.58 * S, 0.010 * S, 1, 2.4), matChrome);
        trimRail.position.set(sgn * 0.275 * S, 0.56 * S, -0.46 * S);
        trimRail.rotation.y = -sgn * 0.06;
        const turnFront = makeMesh(`turn_signal_front_${tag}`, makeRoundedBox(0.065 * S, 0.036 * S, 0.035 * S, 0.010 * S, 1, 2.6), matAmber, false);
        turnFront.position.set(sgn * 0.20 * S, 0.70 * S, 0.61 * S);
        turnFront.rotation.x = -0.24;
        const footPeg = makeMesh(`passenger_peg_${tag}`, makeRoundedBox(0.09 * S, 0.024 * S, 0.038 * S, 0.008 * S, 1, 2.4), matSteel);
        footPeg.position.set(sgn * 0.26 * S, 0.34 * S, -0.22 * S);
        chassisPivot.add(cowl, trimRail, turnFront, footPeg);
    }

    const seatBase = makeMesh('saddle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.08 * S, 0.64 * S, 0.028 * S, 2, 2.4)), matTrim);
    seatBase.position.set(0, L.seatY - 0.065 * S, L.seatZ - 0.04 * S);
    const seatCushion = markNamedPart(makeMesh('saddle_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S, 0.11 * S, 0.62 * S, 0.046 * S, 2, 2.2)), matSeat));
    seatCushion.position.set(0, L.seatY - 0.005 * S, L.seatZ - 0.04 * S);
    const seatStrap = makeMesh('saddle_strap', makeRoundedBox(0.362 * S, 0.018 * S, 0.048 * S, 0.006 * S, 1, 2.4), matTrim);
    seatStrap.position.set(0, L.seatY + 0.044 * S, L.seatZ - 0.08 * S);
    chassisPivot.add(seatBase, seatCushion, seatStrap);

    const tailBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.24 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.008 * S), matTrim);
    tailBezel.rotation.y = Math.PI;
    tailBezel.position.set(0, 0.62 * S, -0.84 * S);
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.18 * S, 0.052 * S, 0.024 * S, 0.010 * S, 1, 2.6), matTailLight, false);
    tailLens.position.set(0, 0.62 * S, -0.865 * S);
    chassisPivot.add(tailBezel, tailLens);

    for (const sgn of [-1, 1]) {
        const rearInd = makeMesh(`turn_signal_rear_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.052 * S, 0.036 * S, 0.030 * S, 0.008 * S, 1, 2.6), matAmber, false);
        rearInd.position.set(sgn * 0.155 * S, 0.62 * S, -0.85 * S);
        chassisPivot.add(rearInd);
    }

    const rearFender = makeMesh('rear_mudguard', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.045 * S, 0.012 * S, 2, 2.4)), matTrim);
    rearFender.position.set(0, 0.44 * S, -0.89 * S);
    rearFender.rotation.x = 0.28;
    chassisPivot.add(rearFender);
    mountSurfaceDecal('decal_license_plate', rearFender, matPlateDecal, [0.155 * S, 0.088 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const cvtCase = makeMesh('cvt_swingarm_l', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.14 * S, 0.46 * S, 0.028 * S, 2, 2.4)), matSteel);
    cvtCase.position.set(0.13 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.18 * S);
    const shockCoil = makeMesh('rear_shock_spring', makeLatheProfile([[0, 0], [0.030 * S, 0.01 * S], [0.034 * S, 0.05 * S], [0.024 * S, 0.08 * S], [0.034 * S, 0.11 * S], [0.024 * S, 0.14 * S], [0.034 * S, 0.17 * S], [0.030 * S, 0.21 * S], [0, 0.22 * S]], 10), matCaliper);
    shockCoil.position.set(0.13 * S, L.rWheel + 0.08 * S, L.rearAxleZ + 0.04 * S);
    shockCoil.rotation.x = 0.20;
    chassisPivot.add(cvtCase, shockCoil);
    makeStrutBetween('rear_axle_bridge', [0.14 * S, L.rWheel, L.rearAxleZ], [-0.14 * S, L.rWheel, L.rearAxleZ], 0.028 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('swingarm_arm_r', [-0.13 * S, L.rWheel, L.rearAxleZ], [-0.13 * S, L.rWheel + 0.04 * S, L.rearAxleZ + 0.36 * S], 0.024 * S, matSteel, { parent: chassisPivot });

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0.01 * S], [0.058 * S, 0.06 * S],
        [0.064 * S, 0.34 * S], [0.042 * S, 0.40 * S], [0.036 * S, 0.43 * S], [0, 0.43 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matTrim));
    muffler.position.set(-0.20 * S, L.rWheel + 0.03 * S, L.rearAxleZ + 0.12 * S);
    muffler.rotation.x = -0.14;
    mufflerGeo.dispose();
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.022 * S, 0.075 * S, 0.24 * S, 0.008 * S, 1, 2.4), matChrome);
    heatShield.position.set(-0.258 * S, L.rWheel + 0.05 * S, L.rearAxleZ - 0.06 * S);
    heatShield.rotation.x = -0.14;
    chassisPivot.add(muffler, heatShield);
    makeStrutBetween('exhaust_header', [-0.12 * S, L.rWheel - 0.02 * S, L.rearAxleZ + 0.30 * S], [-0.20 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.10 * S], 0.020 * S, matSteel, { parent: chassisPivot });

    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_r', wheelRPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW * 1.12, side: 'r', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.16 * S, L.groundClearance + 0.03 * S, -0.10 * S], {
        role: 'kickstand_hinge', axes: ['z'], limitsDeg: { z: [0, 48] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0, 0, openAmount > 0.1 ? 0.42 : 0.04] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.08 * S, -0.17 * S, -0.06 * S], 0.013 * S, matSteel, { parent: kickstandOffset });
    const standFoot = makeMesh('kickstand_foot', makeRoundedBox(0.055 * S, 0.016 * S, 0.065 * S, 0.005 * S, 1, 2.4), matTrim);
    standFoot.position.set(0.085 * S, -0.175 * S, -0.062 * S);
    kickstandOffset.add(standFoot);

    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headTubeY, L.headTubeZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const axleRelY = L.rWheel - L.headTubeY;
    const axleRelZ = L.frontAxleZ - L.headTubeZ;

    const forkCrown = makeMesh('front_fork_crown', makeRoundedBox(0.24 * S, 0.055 * S, 0.09 * S, 0.014 * S, 2, 2.4), matSteel);
    forkCrown.position.set(0, -0.18 * S, 0.04 * S);
    steerPivot.add(forkCrown);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_upper_${tag}`, [sgn * 0.095 * S, -0.18 * S, 0.04 * S], [sgn * 0.095 * S, axleRelY + 0.16 * S, axleRelZ - 0.04 * S], 0.022 * S, matChrome, { parent: steerPivot });
        makeStrutBetween(`front_fork_lower_${tag}`, [sgn * 0.095 * S, axleRelY + 0.18 * S, axleRelZ - 0.04 * S], [sgn * 0.095 * S, axleRelY, axleRelZ], 0.026 * S, matSteel, { parent: steerPivot });
    }
    makeStrutBetween('front_axle_pin', [-0.10 * S, axleRelY, axleRelZ], [0.10 * S, axleRelY, axleRelZ], 0.020 * S, matChrome, { parent: steerPivot });

    const frontFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.048 * S, 8, 16, Math.PI * 0.72);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(-Math.PI * 0.14);
    const frontFender = makeMesh('front_mudguard', frontFenderGeo, matBody);
    frontFender.scale.set(1.35, 1.0, 1.0);
    frontFender.position.set(0, axleRelY, axleRelZ);
    steerPivot.add(frontFender);
    frontFenderGeo.dispose();

    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerPivot, [0, axleRelY, axleRelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    const barRelY = L.barY - L.headTubeY;
    const barRelZ = L.barZ - L.headTubeZ;
    makeStrutBetween('steering_stem', [0, -0.18 * S, 0.04 * S], [0, barRelY, barRelZ], 0.028 * S, matSteel, { parent: steerPivot });

    const headsetPod = markNamedPart(makeMesh('headset_cowling', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.14 * S, 0.18 * S, 0.044 * S, 2, 2.3)), matBody));
    headsetPod.position.set(0, barRelY + 0.02 * S, barRelZ + 0.03 * S);
    steerPivot.add(headsetPod);

    const hlHousingGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.01 * S], [0.088 * S, 0.05 * S], [0.088 * S, 0.11 * S], [0.072 * S, 0.12 * S], [0, 0.12 * S]], 16);
    hlHousingGeo.rotateX(Math.PI * 0.5);
    const hlHousing = makeMesh('headlight_housing', hlHousingGeo, matChrome);
    hlHousing.position.set(0, barRelY + 0.02 * S, barRelZ + 0.08 * S);
    hlHousingGeo.dispose();
    const hlLensGeo = makeLatheProfile([[0, 0], [0.070 * S, 0.005 * S], [0.068 * S, 0.022 * S], [0.042 * S, 0.032 * S], [0, 0.034 * S]], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, barRelY + 0.02 * S, barRelZ + 0.185 * S);
    hlLensGeo.dispose();
    steerPivot.add(hlHousing, hlLens);

    const gaugeGeo = makeLatheProfile([[0, 0], [0.054 * S, 0.005 * S], [0.054 * S, 0.028 * S], [0, 0.028 * S]], 16);
    const gaugePod = makeMesh('speedometer_pod', gaugeGeo, matTrim);
    gaugePod.position.set(0, barRelY + 0.086 * S, barRelZ + 0.005 * S);
    gaugePod.rotation.x = -0.35;
    steerPivot.add(gaugePod);
    gaugeGeo.dispose();
    mountSurfaceDecal('decal_speedometer', gaugePod, matSpeedoDecal, [0.092 * S, 0.092 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const barTubeGeo = makeTaperedTube([
        [-L.barHalfW, barRelY + 0.01 * S, barRelZ - 0.04 * S],
        [-0.16 * S, barRelY + 0.02 * S, barRelZ + 0.01 * S],
        [0, barRelY + 0.01 * S, barRelZ + 0.02 * S],
        [0.16 * S, barRelY + 0.02 * S, barRelZ + 0.01 * S],
        [L.barHalfW, barRelY + 0.01 * S, barRelZ - 0.04 * S]
    ], 0.014 * S, 16, 8);
    steerPivot.add(makeMesh('handlebar_tube', barTubeGeo, matChrome));
    barTubeGeo.dispose();

    const gripGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.006 * S], [0.021 * S, 0.115 * S], [0.024 * S, 0.125 * S], [0, 0.125 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matTrim);
        grip.rotation.z = -sgn * Math.PI * 0.5;
        grip.rotation.y = sgn * 0.24;
        grip.position.set(sgn * 0.23 * S, barRelY + 0.012 * S, barRelZ - 0.01 * S);
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), matChrome);
        lever.position.set(sgn * 0.26 * S, barRelY + 0.008 * S, barRelZ + 0.036 * S);
        lever.rotation.y = sgn * 0.18;
        steerPivot.add(grip, lever);

        const mirBase = [sgn * 0.17 * S, barRelY + 0.06 * S, barRelZ + 0.01 * S];
        const mirTip = [sgn * 0.30 * S, barRelY + 0.22 * S, barRelZ - 0.02 * S];
        makeStrutBetween(`mirror_stalk_${tag}`, mirBase, mirTip, 0.008 * S, matChrome, { parent: steerPivot });
        const mirHead = makeMesh(`mirror_head_${tag}`, makeRoundedBox(0.105 * S, 0.072 * S, 0.028 * S, 0.016 * S, 2, 2.4), matChrome);
        mirHead.position.set(mirTip[0], mirTip[1], mirTip[2]);
        mirHead.rotation.y = sgn * 0.22;
        const mirGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.088 * S, 0.056 * S, 0.008 * S, 0.010 * S, 1, 2.4), matGlass, false);
        mirGlass.position.set(mirTip[0], mirTip[1], mirTip[2] - 0.013 * S);
        mirGlass.rotation.y = sgn * 0.22;
        steerPivot.add(mirHead, mirGlass);
    }
    gripGeo.dispose();

    makeStrutBetween('phone_mount_arm', [-0.14 * S, barRelY + 0.03 * S, barRelZ + 0.01 * S], [-0.15 * S, barRelY + 0.12 * S, barRelZ - 0.03 * S], 0.009 * S, matTrim, { parent: steerPivot });
    const phoneCradle = markNamedPart(makeMesh('gps_phone_mount', makeRoundedBox(0.088 * S, 0.142 * S, 0.018 * S, 0.010 * S, 2, 2.4), matTrim));
    phoneCradle.position.set(-0.15 * S, barRelY + 0.15 * S, barRelZ - 0.04 * S);
    phoneCradle.rotation.x = -0.38;
    phoneCradle.rotation.y = -0.18;
    steerPivot.add(phoneCradle);
    mountSurfaceDecal('decal_gps_screen', phoneCradle, matGpsDecal, [0.074 * S, 0.124 * S], { face: '-z', surfaceOffset: 0.0045 });

    if (L.hasWindshield) {
        const wsGeo = makeCurvedPatch(0.42 * S, 0.34 * S, 0.012 * S, 0.10 * S, 0.02 * S, { segX: 10, segY: 6, oval: 0.28 });
        const wsMesh = markNamedPart(makeMesh('front_windshield', wsGeo, matGlass, false));
        wsMesh.position.set(0, barRelY + 0.25 * S, barRelZ + 0.11 * S);
        wsMesh.rotation.x = -0.26;
        steerPivot.add(wsMesh);
        wsGeo.dispose();
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`windshield_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.12 * S, barRelY + 0.06 * S, barRelZ + 0.04 * S], [sgn * 0.14 * S, barRelY + 0.19 * S, barRelZ + 0.10 * S], 0.009 * S, matChrome, { parent: steerPivot });
        }
    }

    if (L.hasCargoBox) {
        const rackPlate = makeMesh('cargo_rack_plate', makeRoundedBox(0.44 * S, 0.032 * S, 0.44 * S, 0.010 * S, 2, 2.4), matSteel);
        rackPlate.position.set(0, L.rackY, L.cargoZ);
        chassisPivot.add(rackPlate);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_stay_front_${tag}`, [sgn * 0.16 * S, 0.64 * S, -0.58 * S], [sgn * 0.18 * S, L.rackY, L.cargoZ + 0.16 * S], 0.014 * S, matSteel, { parent: chassisPivot });
            makeStrutBetween(`rack_stay_rear_${tag}`, [sgn * 0.15 * S, 0.60 * S, -0.78 * S], [sgn * 0.18 * S, L.rackY, L.cargoZ - 0.15 * S], 0.014 * S, matSteel, { parent: chassisPivot });
        }

        const cargoTubGeo = makeRecessedPanel(L.cargoW, L.cargoH, L.cargoD, 0.042 * S, L.cargoH * 0.78, 0.018 * S, { upAxis: '+y' });
        const cargoTub = markNamedPart(makeMesh('thermal_cargo_box', cargoTubGeo, matCargo));
        cargoTub.position.set(0, L.rackY + L.cargoH * 0.5 + 0.012 * S, L.cargoZ);
        chassisPivot.add(cargoTub);
        cargoTubGeo.dispose();

        const foilLiner = makeMesh('cargo_thermal_liner', makeRoundedBox(L.cargoW - 0.095 * S, 0.025 * S, L.cargoD - 0.095 * S, 0.006 * S, 1, 2.4), matFoil);
        foilLiner.position.set(0, L.rackY + 0.11 * S, L.cargoZ);
        const orderBag = makeMesh('cargo_order_bag', makeRoundedBox(0.18 * S, 0.22 * S, 0.15 * S, 0.018 * S, 2, 2.4), matBag);
        orderBag.position.set(0.06 * S, L.rackY + 0.23 * S, L.cargoZ + 0.02 * S);
        orderBag.rotation.y = 0.14;
        const drinkBox = makeMesh('cargo_drink_box', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.014 * S, 2, 2.4), matStripe);
        drinkBox.position.set(-0.10 * S, L.rackY + 0.20 * S, L.cargoZ - 0.03 * S);
        chassisPivot.add(foilLiner, orderBag, drinkBox);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bumper = makeMesh(`cargo_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.048 * S, L.cargoH * 0.88, 0.048 * S, 0.012 * S, 2, 2.4), matTrim);
                bumper.position.set(sx * (L.cargoW * 0.5 - 0.012 * S), L.rackY + L.cargoH * 0.5 + 0.012 * S, L.cargoZ + sz * (L.cargoD * 0.5 - 0.012 * S));
                chassisPivot.add(bumper);
            }
        }

        mountSurfaceDecal('decal_cargo_l', cargoTub, matCargoLivery, [0.36 * S, 0.19 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('decal_cargo_r', cargoTub, matCargoLivery, [0.36 * S, 0.19 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('decal_cargo_back_logo', cargoTub, matCargoLivery, [0.34 * S, 0.17 * S], { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.06 * S], conformToSurface: 'auto' });
        mountSurfaceDecal('decal_cargo_safety_strip', cargoTub, matRearSafetyDecal, [0.38 * S, 0.065 * S], { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.13 * S], conformToSurface: 'auto' });

        const cargoLidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, L.cargoTopY, L.cargoRearZ], {
            role: 'lid_hinge', axes: ['x'], limitsDeg: { x: [-105, 0] }
        }));
        const cargoLidOffset = makeOffsetGroup(cargoLidPivot, 'cargo_lid_offset', { rot: [-openAmount * 1.28, 0, 0] });
        const lidShell = makeMesh('cargo_lid_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoW + 0.018 * S, 0.075 * S, L.cargoD + 0.018 * S, 0.022 * S, 2, 2.3)), matCargo);
        lidShell.position.set(0, 0.036 * S, L.cargoD * 0.5);
        const lidBand = makeMesh('cargo_lid_band', makeRoundedBox(L.cargoW + 0.026 * S, 0.022 * S, L.cargoD + 0.026 * S, 0.008 * S, 1, 2.4), matStripe);
        lidBand.position.set(0, 0.014 * S, L.cargoD * 0.5);
        const lidLatch = makeMesh('cargo_lid_latch', makeRoundedBox(0.08 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.4), matChrome);
        lidLatch.position.set(0, 0.012 * S, L.cargoD + 0.016 * S);
        cargoLidOffset.add(lidShell, lidBand, lidLatch);
        for (const sgn of [-1, 1]) {
            const hinge = makeMesh(`cargo_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4), matChrome);
            hinge.position.set(sgn * 0.14 * S, 0.005 * S, -0.006 * S);
            cargoLidOffset.add(hinge);
        }
    } else {
        const grabRailGeo = makeTaperedTube([
            [0.18 * S, 0.72 * S, -0.52 * S],
            [0.20 * S, 0.78 * S, -0.76 * S],
            [0, 0.80 * S, -0.84 * S],
            [-0.20 * S, 0.78 * S, -0.76 * S],
            [-0.18 * S, 0.72 * S, -0.52 * S]
        ], 0.016 * S, 18, 8);
        chassisPivot.add(markNamedPart(makeMesh('rear_grab_rail', grabRailGeo, matChrome)));
        grabRailGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.04 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', chassisPivot, [0, L.hasCargoBox ? L.cargoTopY + 0.08 * S : L.rackY + 0.04 * S, L.cargoZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx', chassisPivot, [-0.20 * S, L.rWheel + 0.04 * S, L.rearAxleZ - 0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_scooter_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}