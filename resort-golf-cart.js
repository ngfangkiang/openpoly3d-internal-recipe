// Asset: resort_golf_cart | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16A_wheeled_aircraft | wheeled_vehicle | Open-sided resort golf cart with fold-down windshield & twin golf bags

export const meta = {
    id: 'resort_golf_cart',
    name: 'Resort Golf Cart',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'foldable_windshield', 'cargo_rack'],
    sceneTags: ['vehicle', 'golf_cart', 'resort', 'utility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'club_ivory', options: ['club_ivory', 'emerald_fairway', 'sunset_resort'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.58, min: 2.36, max: 2.96, step: 0.15 },
        hasGolfBags: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Club Ivory', values: { colorway: 'club_ivory', accentColor: '', chassisLength: 2.58, hasGolfBags: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fairway', values: { colorway: 'emerald_fairway', accentColor: '', chassisLength: 2.36, hasGolfBags: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tour Open', values: { colorway: 'club_ivory', accentColor: '', chassisLength: 2.96, hasGolfBags: true, openAmount: 0.6, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Twilight Cruise', values: { colorway: 'emerald_fairway', accentColor: '#FF9E2C', chassisLength: 2.66, hasGolfBags: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Breeze', values: { colorway: 'sunset_resort', accentColor: '#00E5FF', chassisLength: 2.58, hasGolfBags: false, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golf_course_flagstick', 'country_club_bag_stand', 'fairway_ball_washer', 'resort_charging_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['club_ivory', 'emerald_fairway', 'sunset_resort'], 'club_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.36, 2.96, 2.58);
    const hasGolfBags = options.hasGolfBags !== undefined ? Boolean(options.hasGolfBags) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasGolfBags, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        club_ivory: {
            body: '#F4EFE4', roof: '#FAF7F0', seat: '#C69C6D', trim: '#2A3038',
            stripe: '#23593E', rim: '#C8D2DC', caliper: '#D4A24C',
            bagA: '#1F3A5F', bagB: '#8C4A2F', light: '#FFF3D1'
        },
        emerald_fairway: {
            body: '#23593E', roof: '#F5EFE2', seat: '#D8C29D', trim: '#22272E',
            stripe: '#D4A24C', rim: '#D2DBE4', caliper: '#E63946',
            bagA: '#2C2E35', bagB: '#B84B39', light: '#FFE7A8'
        },
        sunset_resort: {
            body: '#D96B43', roof: '#FFF6E8', seat: '#EFE4D2', trim: '#2D3138',
            stripe: '#2B6E8C', rim: '#DCE3EA', caliper: '#2B6E8C',
            bagA: '#2B6E8C', bagB: '#3B7A57', light: '#FFF0C2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.club_ivory;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenM = chassisLength * S;
    const fAxleZ = lenM * 0.33;
    const rAxleZ = -lenM * 0.32;
    const wBotZ = 0.42 * S;
    const wTopZ = 0.20 * S;
    const beltY = 0.68 * S;
    const rfY = 1.82 * S;
    const wsRake = Math.atan2(wBotZ - wTopZ, rfY - beltY - 0.08 * S);

    const L = strictLayout({
        S,
        length: lenM,
        width: 1.32 * S,
        groundClearance: 0.18 * S,
        floorY: 0.28 * S,
        beltlineY: beltY,
        roofY: rfY,
        rWheel: 0.26 * S,
        tireW: 0.20 * S,
        frontAxleZ: fAxleZ,
        rearAxleZ: rAxleZ,
        trackHalfW: 0.59 * S,
        cockpitFrontZ: 0.38 * S,
        cockpitRearZ: -0.34 * S,
        pillarFrontBotZ: wBotZ,
        pillarFrontTopZ: wTopZ,
        pillarRearBotZ: -0.68 * S,
        pillarRearTopZ: -0.86 * S,
        roofFrontZ: 0.44 * S,
        roofRearZ: -lenM * 0.5 + 0.04 * S,
        windshieldRake: wsRake,
        rPillar: 0.022 * S,
        rBag: 0.125 * S,
        rClub: 0.008 * S,
        hasGolfBags: hasGolfBags ? 1 : 0
    });

    const matBody = makeMat('mat_cart_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_cart_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matStripe = makeMat('mat_cart_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.36, metalness: 0.08
    });
    const matSeat = makeMat('mat_cart_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.68, metalness: 0.02, microKind: 'leather'
    });
    const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber'
    });
    const matTire = makeMat('mat_cart_tire', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_cart_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_cart_rotor', 'metal_hardware', {
        color: '#727A86', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_cart_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_cart_chrome', 'metal_hardware', {
        color: '#D5DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
        color: '#B5E2F7', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.46,
        side: THREE.FrontSide, depthWrite: false
    });
    const matBagA = makeMat('mat_cart_bag_a', 'cloth_accent', {
        color: pal.bagA, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matBagB = makeMat('mat_cart_bag_b', 'cloth_accent', {
        color: pal.bagB, roughness: 0.70, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matLight = makeMat('mat_cart_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_cart_taillight', 'emissive_core', {
        color: '#FF2D3E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2D3E', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2D3E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2D3E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matCrestDecal = makeCanvasDecal('mat_cart_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E4632';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = '#F7F1E3';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7F1E3';
        ctx.fillRect(cx - w * 0.015, cy - rad * 0.45, w * 0.03, rad * 0.85);
        ctx.fillStyle = '#E63946';
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.015, cy - rad * 0.45);
        ctx.lineTo(cx + rad * 0.42, cy - rad * 0.25);
        ctx.lineTo(cx + w * 0.015, cy - rad * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('FAIRWAY', cx, cy + rad * 0.62, rad * 1.35);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.25 });

    const matDashDecal = makeCanvasDecal('mat_cart_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('18 MPH', w * 0.34, h * 0.52, w * 0.48);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ECO DRIVE', w * 0.34, h * 0.78, w * 0.44);
        ctx.strokeStyle = '#4ADE80';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.66, h * 0.28, w * 0.24, h * 0.34);
        ctx.fillStyle = '#4ADE80';
        ctx.fillRect(w * 0.68, h * 0.32, w * 0.17, h * 0.26);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('BAT 86%', w * 0.78, h * 0.80, w * 0.28);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });

    const matRoofNumDecal = makeCanvasDecal('mat_cart_roof_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E4632';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.fillStyle = '#FFF7E8';
        ctx.font = 'bold 200px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.53, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.04 });

    const matPlateDecal = makeCanvasDecal('mat_cart_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4632';
        ctx.lineWidth = 16;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#1E4632';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLUB 07', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 512, height: 256, transparent: false, roughness: 0.34, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.club_ivory;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
        if (matByName.mat_cart_roof) matByName.mat_cart_roof.color.set(p.roof);
        if (matByName.mat_cart_seat) matByName.mat_cart_seat.color.set(p.seat);
        if (matByName.mat_cart_stripe) matByName.mat_cart_stripe.color.set(p.stripe);
        if (matByName.mat_cart_rim) matByName.mat_cart_rim.color.set(p.rim);
        if (matByName.mat_cart_caliper) matByName.mat_cart_caliper.color.set(p.caliper);
        if (matByName.mat_cart_bag_a) matByName.mat_cart_bag_a.color.set(p.bagA);
        if (matByName.mat_cart_bag_b) matByName.mat_cart_bag_b.color.set(p.bagB);
        if (matByName.mat_cart_light) {
            matByName.mat_cart_light.color.set(lx);
            setDayEmissive(matByName.mat_cart_light, lx, 0.28);
            setNightEmissive(matByName.mat_cart_light, lx, 1.55);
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
        hoodSlopeDrop: 0.13 * S,
        hoodLength: 0.62 * S,
        trunkSlopeDrop: 0.03 * S,
        trunkLength: 0.56 * S,
        bevel: 0.028 * S,
        cornerRadius: 0.06 * S,
        cockpitCutout: { zRear: L.cockpitRearZ, zFront: L.cockpitFrontZ, floorY: L.floorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.044 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.044 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('cart_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.095 * S, 0.15 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.045 * S, L.length * 0.5 + 0.03 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.10 * S, 0.16 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.05 * S, -L.length * 0.5 - 0.03 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.52, 0.19 * S, 0.07 * S, 0.020 * S, 0.038 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.22 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, rearBumper, frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.width * 0.44, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.175 + i * 0.045) * S, L.length * 0.5 + 0.008 * S);
        chassisPivot.add(slat);
    }

    const hoodCowl = makeMesh('front_hood_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.065 * S, 0.42 * S, 0.022 * S, 2, 2.4)), matBody);
    hoodCowl.position.set(0, L.beltlineY - 0.045 * S, L.length * 0.5 - 0.30 * S);
    hoodCowl.rotation.x = 0.20;
    chassisPivot.add(hoodCowl);
    mountSurfaceDecal('hood_crest_decal', hoodCowl, matCrestDecal, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.05 * S], parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripe = makeMesh(`side_accent_stripe_${tag}`, makeRoundedBox(0.018 * S, 0.042 * S, L.length * 0.24, 0.005 * S, 1, 2.5), matStripe);
        stripe.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.beltlineY - 0.07 * S, L.length * 0.5 - 0.24 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.44 * S, L.beltlineY - 0.22 * S, L.length * 0.5 - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.44 * S, L.beltlineY - 0.22 * S, L.length * 0.5 + 0.014 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.095 * S, 0.055 * S, 0.016 * S, 0.026 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.46 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.055 * S, 0.020 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.46 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.014 * S);
        const stepSill = makeMesh(`side_step_sill_${tag}`, makeRoundedBox(0.08 * S, 0.035 * S, 0.72 * S, 0.008 * S, 1, 2.4), matTrim);
        stepSill.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.floorY + 0.008 * S, 0.04 * S);
        chassisPivot.add(stripe, hlBezel, hlLens, tlBezel, tlLens, stepSill);
    }

    const plateHost = makeMesh('rear_plate_backing', makeRoundedBox(0.28 * S, 0.13 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    plateHost.position.set(0, L.groundClearance + 0.22 * S, -L.length * 0.5 - 0.008 * S);
    chassisPivot.add(plateHost);
    mountSurfaceDecal('rear_plate_decal', plateHost, matPlateDecal, [0.25 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const floorMat = makeMesh('cabin_floor_mat', makeRoundedBox(L.width * 0.84, 0.022 * S, 0.68 * S, 0.008 * S, 1, 2.5), matTrim);
    floorMat.position.set(0, L.floorY + 0.006 * S, 0.04 * S);
    const pedalGas = makeMesh('pedal_accelerator', makeRoundedBox(0.065 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.4), matTrim);
    pedalGas.position.set(0.22 * S, L.floorY + 0.075 * S, L.cockpitFrontZ - 0.04 * S);
    pedalGas.rotation.x = -0.52;
    const pedalBrake = makeMesh('pedal_brake', makeRoundedBox(0.11 * S, 0.10 * S, 0.022 * S, 0.005 * S, 1, 2.4), matTrim);
    pedalBrake.position.set(0.36 * S, L.floorY + 0.075 * S, L.cockpitFrontZ - 0.05 * S);
    pedalBrake.rotation.x = -0.52;
    chassisPivot.add(floorMat, pedalGas, pedalBrake);

    const dashConsole = markNamedPart(makeMesh('dashboard_console', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.22 * S, 0.24 * S, 0.024 * S, 2, 2.4)), matTrim));
    dashConsole.position.set(0, L.beltlineY + 0.06 * S, L.cockpitFrontZ + 0.05 * S);
    const dashCluster = makeMesh('dashboard_cluster_bezel', makeRecessedPanel(0.34 * S, 0.14 * S, 0.05 * S, 0.016 * S, 0.024 * S, 0.006 * S), matTrim);
    dashCluster.rotation.y = Math.PI;
    dashCluster.rotation.x = 0.28;
    dashCluster.position.set(0, L.beltlineY + 0.10 * S, L.cockpitFrontZ - 0.06 * S);
    chassisPivot.add(dashConsole, dashCluster);
    mountSurfaceDecal('dashboard_screen_decal', dashCluster, matDashDecal, [0.28 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    const cupGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.065 * S], [0.036 * S, 0.065 * S], [0.036 * S, 0.015 * S], [0, 0.015 * S]], 12);
    for (const cx of [-0.36 * S, -0.24 * S]) {
        const cup = makeMesh(`dash_cupholder_${cx < -0.3 * S ? 'r' : 'c'}`, cupGeo, matTrim);
        cup.position.set(cx, L.beltlineY + 0.15 * S, L.cockpitFrontZ + 0.02 * S);
        chassisPivot.add(cup);
    }
    cupGeo.dispose();

    const steerColTop = [0.28 * S, L.beltlineY + 0.24 * S, L.cockpitFrontZ - 0.22 * S];
    makeStrutBetween('steering_column', [0.28 * S, L.floorY + 0.06 * S, L.cockpitFrontZ + 0.06 * S], steerColTop, [0.028 * S, 0.024 * S], matTrim, { embed: 0.02 * S, parent: chassisPivot });
    const steerPivot = markNamedPart(mountPivotAtLocal('steering_pivot', chassisPivot, steerColTop, {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-150, 150] }
    }));
    const steerOffset = makeOffsetGroup(steerPivot, 'steering_wheel_offset', { rot: [0.48, 0, 0] });
    const steerRimGeo = new THREE.TorusGeometry(0.155 * S, 0.020 * S, 8, 20);
    const steerRim = makeMesh('steering_wheel_rim', steerRimGeo, matTrim);
    const steerHub = makeMesh('steering_wheel_hub', makeRoundedBox(0.11 * S, 0.08 * S, 0.038 * S, 0.012 * S, 1, 2.5), matTrim);
    const scoreClip = makeMesh('scorecard_clip', makeRoundedBox(0.085 * S, 0.055 * S, 0.012 * S, 0.004 * S, 1, 2.4), matRoof);
    scoreClip.position.set(0, 0, -0.022 * S);
    steerOffset.add(steerRim, steerHub, scoreClip);
    steerRimGeo.dispose();
    for (const ang of [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]) {
        const sx = Math.sin(ang) * 0.145 * S;
        const sy = Math.cos(ang) * 0.145 * S;
        makeStrutBetween(`steer_spoke_${Math.round(ang * 10)}`, [0, 0, 0], [sx, sy, 0], 0.012 * S, matChrome, { embed: 0.01 * S, parent: steerOffset });
    }

    const seatPedestal = makeMesh('seat_base_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.34 * S, 0.48 * S, 0.022 * S, 2, 2.4)), matBody);
    seatPedestal.position.set(0, L.floorY + 0.17 * S, -0.22 * S);
    const seatCushion = markNamedPart(makeMesh('bench_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.13 * S, 0.50 * S, 0.038 * S, 2, 2.2)), matSeat));
    seatCushion.position.set(0, L.floorY + 0.39 * S, -0.20 * S);
    const backrestPostL = makeStrutBetween('backrest_post_l', [0.34 * S, L.floorY + 0.38 * S, -0.42 * S], [0.34 * S, L.floorY + 0.84 * S, -0.49 * S], 0.018 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
    const backrestPostR = makeStrutBetween('backrest_post_r', [-0.34 * S, L.floorY + 0.38 * S, -0.42 * S], [-0.34 * S, L.floorY + 0.84 * S, -0.49 * S], 0.018 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
    const seatBack = markNamedPart(makeMesh('bench_seat_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.34 * S, 0.11 * S, 0.034 * S, 2, 2.2)), matSeat));
    seatBack.position.set(0, L.floorY + 0.72 * S, -0.46 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(seatPedestal, seatCushion, seatBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipPts = [
            [sgn * (L.width * 0.45), L.floorY + 0.38 * S, -0.02 * S],
            [sgn * (L.width * 0.48), L.floorY + 0.56 * S, -0.06 * S],
            [sgn * (L.width * 0.48), L.floorY + 0.56 * S, -0.36 * S],
            [sgn * (L.width * 0.45), L.floorY + 0.38 * S, -0.42 * S]
        ];
        const hipGeo = makeTaperedTube(hipPts, 0.017 * S, 14, 8);
        chassisPivot.add(makeMesh(`hip_restraint_${tag}`, hipGeo, matTrim));
        hipGeo.dispose();
    }

    const pillarXBot = L.width * 0.41;
    const pillarXTop = L.width * 0.38;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`canopy_pillar_f_${tag}`, [sgn * pillarXBot, L.beltlineY - 0.02 * S, L.pillarFrontBotZ], [sgn * pillarXTop, L.roofY - 0.04 * S, L.pillarFrontTopZ], L.rPillar, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`canopy_pillar_r_${tag}`, [sgn * pillarXBot, L.beltlineY - 0.02 * S, L.pillarRearBotZ], [sgn * pillarXTop, L.roofY - 0.04 * S, L.pillarRearTopZ], L.rPillar, matTrim, { embed: 0.025 * S, parent: chassisPivot });
    }

    const wsLowerH = (L.roofY - L.beltlineY - 0.14 * S) * 0.46;
    const wsUpperH = (L.roofY - L.beltlineY - 0.14 * S) * 0.48;
    const wsW = pillarXTop * 1.94;
    const wsMidY = L.beltlineY + 0.04 * S + wsLowerH * Math.cos(L.windshieldRake);
    const wsMidZ = L.pillarFrontBotZ - wsLowerH * Math.sin(L.windshieldRake);

    const wsLowerPane = makeMesh('windshield_lower_glass', makeRoundedBox(wsW, wsLowerH, 0.014 * S, 0.004 * S, 1, 2.5), matGlass, false);
    wsLowerPane.position.set(0, L.beltlineY + 0.04 * S + wsLowerH * 0.5 * Math.cos(L.windshieldRake), L.pillarFrontBotZ - wsLowerH * 0.5 * Math.sin(L.windshieldRake));
    wsLowerPane.rotation.x = -L.windshieldRake;
    const wsHingeBar = makeMesh('windshield_hinge_bar', makeRoundedBox(wsW + 0.02 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
    wsHingeBar.position.set(0, wsMidY, wsMidZ);
    chassisPivot.add(wsLowerPane, wsHingeBar);

    const windshieldPivot = markNamedPart(mountPivotAtLocal('windshield_pivot', chassisPivot, [0, wsMidY, wsMidZ], {
        role: 'hinge_lid', axes: ['x'], limitsDeg: { x: [0, 155] }, defaultOpenRatio: openAmount
    }));
    const wsUpperOffset = makeOffsetGroup(windshieldPivot, 'windshield_upper_offset', { rot: [openAmount * 2.55, 0, 0] });
    const wsUpperFrame = makeGroup('windshield_upper_frame');
    wsUpperFrame.rotation.x = -L.windshieldRake;
    const wsUpperGlass = makeMesh('windshield_upper_glass', makeRoundedBox(wsW, wsUpperH, 0.014 * S, 0.004 * S, 1, 2.5), matGlass, false);
    wsUpperGlass.position.set(0, wsUpperH * 0.5 + 0.012 * S, 0);
    const wsTopTrim = makeMesh('windshield_top_trim', makeRoundedBox(wsW + 0.015 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matTrim);
    wsTopTrim.position.set(0, wsUpperH + 0.014 * S, 0);
    wsUpperFrame.add(wsUpperGlass, wsTopTrim);
    wsUpperOffset.add(wsUpperFrame);

    const sideMirrorMount = [pillarXBot - 0.01 * S, L.beltlineY + 0.44 * S, L.pillarFrontBotZ - 0.08 * S];
    makeStrutBetween('driver_mirror_arm', sideMirrorMount, [sideMirrorMount[0] + 0.11 * S, sideMirrorMount[1] + 0.02 * S, sideMirrorMount[2] + 0.03 * S], 0.010 * S, matTrim, { embed: 0.012 * S, parent: chassisPivot });
    const sideMirrorCap = makeMesh('driver_side_mirror', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.045 * S, 0.012 * S, 2, 2.4)), matTrim);
    sideMirrorCap.position.set(sideMirrorMount[0] + 0.13 * S, sideMirrorMount[1] + 0.03 * S, sideMirrorMount[2] + 0.03 * S);
    const rearViewMirror = makeMesh('cabin_rearview_mirror', makeRoundedBox(0.24 * S, 0.06 * S, 0.028 * S, 0.008 * S, 1, 2.5), matTrim);
    rearViewMirror.position.set(0, L.roofY - 0.09 * S, L.pillarFrontTopZ + 0.04 * S);
    chassisPivot.add(sideMirrorCap, rearViewMirror);

    const roofLen = L.roofFrontZ - L.roofRearZ;
    const roofCenterZ = (L.roofFrontZ + L.roofRearZ) * 0.5;
    const canopyRoof = markNamedPart(makeMesh('canopy_roof_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.075 * S, roofLen, 0.026 * S, 2, 2.3)), matRoof));
    canopyRoof.position.set(0, L.roofY, roofCenterZ);
    const roofCrown = makeMesh('canopy_roof_crown', makeRoundedBox(L.width * 0.78, 0.032 * S, roofLen * 0.84, 0.014 * S, 2, 2.4), matRoof);
    roofCrown.position.set(0, L.roofY + 0.042 * S, roofCenterZ);
    const roofDomeLight = makeMesh('canopy_dome_light', makeRoundedBox(0.16 * S, 0.022 * S, 0.09 * S, 0.008 * S, 1, 2.4), matLight, false);
    roofDomeLight.position.set(0, L.roofY - 0.042 * S, -0.06 * S);
    chassisPivot.add(canopyRoof, roofCrown, roofDomeLight);

    mountSurfaceDecal('roof_number_decal', roofCrown, matRoofNumDecal, [0.34 * S, 0.34 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S], parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`roof_gutter_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.028 * S, roofLen * 0.88, 0.006 * S, 1, 2.4), matStripe);
        rail.position.set(sgn * (L.width * 0.45), L.roofY + 0.032 * S, roofCenterZ);
        chassisPivot.add(rail);
    }

    const basket = makeMesh('rear_sweater_basket', makeRecessedPanel(L.width * 0.76, 0.14 * S, 0.20 * S, 0.022 * S, 0.10 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    basket.position.set(0, L.beltlineY + 0.08 * S, -0.62 * S);
    const bagWellDeck = makeMesh('rear_bag_well_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.06 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matTrim);
    bagWellDeck.position.set(0, L.groundClearance + 0.25 * S, -L.length * 0.5 + 0.06 * S);
    const bagSupportBar = makeMesh('bag_support_bar', makeRoundedBox(L.width * 0.76, 0.045 * S, 0.045 * S, 0.010 * S, 1, 2.5), matTrim);
    bagSupportBar.position.set(0, L.beltlineY + 0.24 * S, -L.length * 0.5 + 0.18 * S);
    chassisPivot.add(basket, bagWellDeck, bagSupportBar);

    makeStrutBetween('bag_stanchion_l', [0.34 * S, L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.18 * S], [0.34 * S, L.beltlineY + 0.24 * S, -L.length * 0.5 + 0.18 * S], 0.016 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('bag_stanchion_r', [-0.34 * S, L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.18 * S], [-0.34 * S, L.beltlineY + 0.24 * S, -L.length * 0.5 + 0.18 * S], 0.016 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });

    const coolerBox = makeMesh('side_cooler_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matRoof);
    coolerBox.position.set(L.width * 0.44, L.beltlineY + 0.08 * S, -0.78 * S);
    const coolerLid = makeMesh('side_cooler_lid', makeRoundedBox(0.19 * S, 0.038 * S, 0.25 * S, 0.010 * S, 1, 2.4), matStripe);
    coolerLid.position.set(L.width * 0.44, L.beltlineY + 0.20 * S, -0.78 * S);
    const sandBottleGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.16 * S], [0.026 * S, 0.20 * S], [0.026 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const sandBottle = makeMesh('divot_sand_bottle', sandBottleGeo, matRoof);
    sandBottle.position.set(-L.width * 0.44, L.beltlineY + 0.02 * S, -0.76 * S);
    sandBottleGeo.dispose();
    chassisPivot.add(coolerBox, coolerLid, sandBottle);

    if (hasGolfBags) {
        const bagGeo = makeLatheProfile([
            [0, 0], [L.rBag * 0.92, 0], [L.rBag, 0.06 * S], [L.rBag * 0.96, 0.72 * S],
            [L.rBag * 1.04, 0.80 * S], [L.rBag * 0.88, 0.82 * S], [0, 0.82 * S]
        ], 14);
        const headcoverGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.052 * S, 0.07 * S], [0.036 * S, 0.13 * S], [0, 0.145 * S]
        ], 10);
        for (const [idx, sgn, bMat, tiltZ] of [[0, 1, matBagA, 0.04], [1, -1, matBagB, -0.05]]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.22 * S;
            const by = L.groundClearance + 0.27 * S;
            const bz = -L.length * 0.5 + 0.05 * S;
            const bagGroup = makeGroup(`golf_bag_${tag}`);
            bagGroup.position.set(bx, by, bz);
            bagGroup.rotation.set(0.08, 0, tiltZ);
            const bagBody = makeMesh(`golf_bag_body_${tag}`, bagGeo, bMat);
            const bagPocket = makeMesh(`golf_bag_pocket_${tag}`, makeRoundedBox(0.13 * S, 0.34 * S, 0.09 * S, 0.018 * S, 1, 2.4), matSeat);
            bagPocket.position.set(0, 0.34 * S, -L.rBag * 0.85);
            const bagStrap = makeMesh(`golf_bag_cinch_${tag}`, makeRoundedBox(L.rBag * 2.15, 0.045 * S, L.rBag * 2.10, 0.012 * S, 1, 2.5), matTrim);
            bagStrap.position.set(0, 0.48 * S, 0);
            bagGroup.add(bagBody, bagPocket, bagStrap);

            const clubOffsets = [
                [-0.04 * S, 0.03 * S, 0.32 * S, true],
                [0.03 * S, 0.02 * S, 0.26 * S, idx === 0],
                [-0.02 * S, -0.04 * S, 0.20 * S, false],
                [0.04 * S, -0.03 * S, 0.17 * S, false]
            ];
            for (const [ci, [ox, oz, cLen, hasCover]] of clubOffsets.entries()) {
                makeStrutBetween(`golf_club_${tag}_${ci + 1}`, [ox, 0.72 * S, oz], [ox * 1.4, 0.80 * S + cLen, oz * 1.4], L.rClub, matChrome, { embed: 0.01 * S, parent: bagGroup });
                if (hasCover) {
                    const cover = makeMesh(`club_headcover_${tag}_${ci + 1}`, headcoverGeo, ci === 0 ? matStripe : matBrass);
                    cover.position.set(ox * 1.4, 0.78 * S + cLen, oz * 1.4);
                    bagGroup.add(cover);
                } else {
                    const ironHead = makeMesh(`club_iron_${tag}_${ci + 1}`, makeRoundedBox(0.068 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
                    ironHead.position.set(ox * 1.4 + 0.025 * S, 0.80 * S + cLen, oz * 1.4);
                    bagGroup.add(ironHead);
                }
            }
            chassisPivot.add(bagGroup);
        }
        bagGeo.dispose();
        headcoverGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.032 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.034 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`suspension_arm_${axleTag}${side}`, [sgn * 0.28 * S, L.groundClearance + 0.06 * S, zPos], [sgn * (L.trackHalfW - 0.04 * S), L.rWheel, zPos], 0.018 * S, matTrim, { embed: 0.015 * S, parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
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

    addSocket('driver_seat', chassisPivot, [0.28 * S, L.floorY + 0.46 * S, -0.20 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-0.28 * S, L.floorY + 0.46 * S, -0.20 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.beltlineY + 0.14 * S, -0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_golf_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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