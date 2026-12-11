// Asset: tuk_tuk_auto_rickshaw | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 3-wheeled Southeast Asian Tuk Tuk Auto Rickshaw (16A_wheeled_aircraft / wheeled_vehicle)
// Hierarchy: anim_root -> chassis_pivot -> (steer_front_pivot -> wheel_front_pivot, wheel_rl/rr_pivot, door_l/r_pivot)

export const meta = {
    id: 'tuk_tuk_auto_rickshaw',
    name: 'Tuk Tuk Auto Rickshaw',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'tuktuk', 'rickshaw', 'three_wheeler', 'taxi', 'southeast_asia', 'stylized_hero'],
    region: ['southeast_asia', 'south_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bangkok_blue', options: ['bangkok_blue', 'jaipur_emerald', 'saffron_taxi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 2.88, min: 2.64, max: 3.20, step: 0.14 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bangkok Classic', values: { colorway: 'bangkok_blue', accentColor: '', chassisLength: 2.88, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Auto', values: { colorway: 'jaipur_emerald', accentColor: '', chassisLength: 2.64, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cargo Open', values: { colorway: 'saffron_taxi', accentColor: '', chassisLength: 3.20, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Market Taxi', values: { colorway: 'bangkok_blue', accentColor: '#FF9E2C', chassisLength: 3.02, hasRoofRack: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jaipur Open Air', values: { colorway: 'jaipur_emerald', accentColor: '#00E5FF', chassisLength: 2.78, hasRoofRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['street_food_noodle_cart', 'bangkok_night_market_arch', 'tropical_palm_cluster', 'vintage_delivery_scooter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bangkok_blue', 'jaipur_emerald', 'saffron_taxi'], 'bangkok_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.64, 3.20, 2.88);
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
        bangkok_blue: { body: '#1F5FD6', canopy: '#F4C93B', seat: '#C93B4B', trim: '#252B36', accent: '#FF9E2C', plate: '#FFF6E5', plateInk: '#1A3A7A' },
        jaipur_emerald: { body: '#1E7E4E', canopy: '#F2B705', seat: '#6E4726', trim: '#222830', accent: '#FF9E2C', plate: '#F9D649', plateInk: '#1E232A' },
        saffron_taxi: { body: '#DF6E21', canopy: '#FFF5E0', seat: '#284B7A', trim: '#262B34', accent: '#00E5FF', plate: '#FFF6E5', plateInk: '#8A2D12' }
    };
    const pal = PALETTES[colorway] || PALETTES.bangkok_blue;
    const glowHex = resolveHex(accentColor, pal.accent);

    const len = chassisLength * S;
    const halfL = len * 0.5;
    const rearEndZ = -halfL + 0.04 * S;
    const tubFrontZ = -0.26 * S;
    const L = strictLayout({
        S,
        length: len,
        halfL,
        width: 1.44 * S,
        halfW: 0.72 * S,
        groundClearance: 0.22 * S,
        floorY: 0.30 * S,
        beltlineY: 0.90 * S,
        roofY: 1.84 * S,
        rWheel: 0.29 * S,
        frontTireW: 0.16 * S,
        rearTireW: 0.18 * S,
        frontAxleZ: halfL - 0.40 * S,
        rearAxleZ: -halfL + 0.48 * S,
        trackHalfW: 0.63 * S,
        rearEndZ,
        tubFrontZ,
        tubLen: tubFrontZ - rearEndZ,
        tubCenterZ: (tubFrontZ + rearEndZ) * 0.5,
        cowlRearZ: 0.64 * S,
        cowlFrontZ: halfL - 0.08 * S,
        windshieldBotY: 1.12 * S,
        windshieldTopY: 1.78 * S,
        windshieldBotZ: 0.78 * S,
        windshieldTopZ: 0.52 * S,
        doorFrontZ: 0.34 * S,
        driverSeatZ: 0.18 * S,
        passSeatZ: -0.78 * S,
        rHeadlight: 0.115 * S,
        rTaillight: 0.062 * S,
        rGauge: 0.068 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_tuktuk_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.78, weathering: roleProfile.weatheringPreset
    });
    const matCanopy = makeMat('mat_tuktuk_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSeat = makeMat('mat_tuktuk_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matTrim = makeMat('mat_tuktuk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_tuktuk_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_tuktuk_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWood = makeMat('mat_tuktuk_wood', 'wood_natural', {
        color: '#A57242', roughness: 0.74, metalness: 0.03, microKind: 'woven_basket'
    });
    const matTire = makeMat('mat_tuktuk_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tuktuk_rim', 'metal_hardware', {
        color: '#CDD6E0', roughness: 0.24, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tuktuk_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_tuktuk_caliper', 'primary_surface', {
        color: pal.seat, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tuktuk_glass', 'glass_clear', {
        color: '#9BD9F5', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tuktuk_headlight', 'emissive_core', {
        color: '#FFF3D1', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_tuktuk_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmberSignal = makeMat('mat_tuktuk_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.18, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_tuktuk_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plate;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.plateInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.plateInk;
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TUK 8842', w * 0.5, h * 0.44, w - 72);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('EXPRESS TAXI', w * 0.5, h * 0.78, w - 84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.10 });

    const matSignDecal = makeCanvasDecal('mat_tuktuk_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E0';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 12;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#C93B4B';
        ctx.font = '900 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TUK-TUK', w * 0.5, h * 0.52, w - 68);
    }, {
        width: 512, height: 160, roughness: 0.24, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matSideStripe = makeCanvasDecal('mat_tuktuk_stripe_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F4C93B';
        ctx.fillRect(16, h * 0.24, w - 32, h * 0.20);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(16, h * 0.48, w - 32, h * 0.12);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.50, h * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('08', w * 0.5, h * 0.51, h * 0.42);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_tuktuk_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 6 ? '#FF4D4D' : '#FFF6E5';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#DCE4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KM/H', cx, cy + r * 0.44, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bangkok_blue;
        const gx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tuktuk_body) matByName.mat_tuktuk_body.color.set(p.body);
        if (matByName.mat_tuktuk_canopy) matByName.mat_tuktuk_canopy.color.set(p.canopy);
        if (matByName.mat_tuktuk_seat) matByName.mat_tuktuk_seat.color.set(p.seat);
        if (matByName.mat_tuktuk_caliper) matByName.mat_tuktuk_caliper.color.set(p.seat);
        if (matByName.mat_tuktuk_headlight) {
            setDayEmissive(matByName.mat_tuktuk_headlight, '#FFE8B0', 0.28);
            setNightEmissive(matByName.mat_tuktuk_headlight, gx, 1.55);
        }
        if (matByName.mat_tuktuk_sign_decal) {
            setDayEmissive(matByName.mat_tuktuk_sign_decal, '#FFE8B0', 0.16);
            setNightEmissive(matByName.mat_tuktuk_sign_decal, gx, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const rearTubGeo = makeWheelWellChassis({
        length: L.tubLen,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.0,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: 0.10 * S,
        trunkLength: 0.18 * S,
        bevel: 0.028 * S,
        cornerRadius: 0.08 * S,
        axles: [{ z: L.rearAxleZ - L.tubCenterZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.rearTireW }]
    });
    const rearTubMesh = markNamedPart(makeMesh('tuktuk_rear_tub', rearTubGeo, matBody));
    rearTubMesh.position.set(0, 0, L.tubCenterZ);
    chassisPivot.add(rearTubMesh);
    rearTubGeo.dispose();

    const floorLen = (L.cowlRearZ - L.tubFrontZ) + 0.10 * S;
    const floorPan = makeMesh('tuktuk_floor_pan', bakeConvexEdgeHighlight(
        makeRoundedBox(L.width * 0.88, 0.09 * S, floorLen, 0.018 * S, 2, 2.5)
    ), matTrim);
    floorPan.position.set(0, L.floorY - 0.045 * S, (L.tubFrontZ + L.cowlRearZ) * 0.5);
    chassisPivot.add(floorPan);

    const floorMat = makeMesh('cabin_rubber_mat', makeRoundedBox(L.width * 0.78, 0.018 * S, floorLen * 0.88, 0.008 * S, 1, 2.4), matTrim);
    floorMat.position.set(0, L.floorY + 0.006 * S, (L.tubFrontZ + L.cowlRearZ) * 0.5);
    chassisPivot.add(floorMat);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepSill = makeMesh(`side_step_sill_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.11 * S, 0.045 * S, (L.cowlRearZ - L.tubFrontZ) * 0.86, 0.012 * S, 2, 2.4)
        ), matChrome);
        stepSill.position.set(sgn * (L.halfW - 0.03 * S), L.floorY - 0.03 * S, (L.tubFrontZ + L.cowlRearZ) * 0.5);
        chassisPivot.add(stepSill);

        const stripeHost = makeMesh(`side_livery_panel_${tag}`, makeRoundedBox(0.022 * S, 0.24 * S, 0.62 * S, 0.006 * S, 1, 2.4), matBody);
        stripeHost.position.set(sgn * (L.halfW - 0.004 * S), L.beltlineY - 0.16 * S, L.tubCenterZ);
        chassisPivot.add(stripeHost);
        mountSurfaceDecal(`side_stripe_${tag}`, stripeHost, matSideStripe, [0.56 * S, 0.20 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }

    const legShield = makeMesh('front_leg_shield', bakeConvexEdgeHighlight(
        makeRoundedBox(L.width * 0.76, 0.44 * S, 0.16 * S, 0.032 * S, 2, 2.5, 0.86)
    ), matBody);
    legShield.position.set(0, L.floorY + 0.22 * S, L.cowlRearZ - 0.04 * S);
    chassisPivot.add(legShield);

    const upperNose = markNamedPart(makeMesh('front_nose_cowl', bakeConvexEdgeHighlight(
        makeRoundedBox(L.width * 0.78, 0.42 * S, (L.cowlFrontZ - L.cowlRearZ) + 0.24 * S, 0.065 * S, 3, 2.4, 0.84)
    ), matBody));
    upperNose.position.set(0, 0.91 * S, (L.cowlRearZ + L.cowlFrontZ) * 0.5 - 0.02 * S);
    chassisPivot.add(upperNose);

    const noseBrow = makeMesh('front_nose_brow', bakeConvexEdgeHighlight(
        makeRoundedBox(L.width * 0.68, 0.10 * S, 0.34 * S, 0.035 * S, 2, 2.5, 0.88)
    ), matCanopy);
    noseBrow.position.set(0, 1.11 * S, L.cowlFrontZ - 0.22 * S);
    chassisPivot.add(noseBrow);

    const frontGrille = makeMesh('front_nose_grille', makeRecessedPanel(0.46 * S, 0.16 * S, 0.06 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, 0.80 * S, L.cowlFrontZ + 0.075 * S);
    chassisPivot.add(frontGrille);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`grille_louver_${i}`, makeRoundedBox(0.38 * S, 0.016 * S, 0.025 * S, 0.004 * S, 1, 2.4), matChrome);
        louver.position.set(0, 0.755 * S + i * 0.044 * S, L.cowlFrontZ + 0.095 * S);
        chassisPivot.add(louver);
    }

    const frontPlateMesh = makeMesh('front_license_plate', makeRoundedBox(0.28 * S, 0.105 * S, 0.018 * S, 0.005 * S, 1, 2.4), matTrim);
    frontPlateMesh.position.set(0, 0.67 * S, L.cowlFrontZ + 0.04 * S);
    chassisPivot.add(frontPlateMesh);
    mountSurfaceDecal('front_plate_decal', frontPlateMesh, matPlateDecal, [0.26 * S, 0.092 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const bumperPts = [
        [-L.halfW * 0.82, 0.72 * S, L.cowlRearZ + 0.08 * S],
        [-L.halfW * 0.72, 0.71 * S, L.cowlFrontZ + 0.14 * S],
        [-0.24 * S, 0.70 * S, L.cowlFrontZ + 0.20 * S],
        [0.24 * S, 0.70 * S, L.cowlFrontZ + 0.20 * S],
        [L.halfW * 0.72, 0.71 * S, L.cowlFrontZ + 0.14 * S],
        [L.halfW * 0.82, 0.72 * S, L.cowlRearZ + 0.08 * S]
    ];
    const frontBumper = makeMesh('front_chrome_bumper', makeTaperedTube(bumperPts, 0.024 * S, 20, 8), matChrome);
    chassisPivot.add(frontBumper);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bumper_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.34 * S, 0.72 * S, L.cowlFrontZ - 0.04 * S], [sgn * 0.34 * S, 0.70 * S, L.cowlFrontZ + 0.18 * S], 0.015 * S, matChrome, { parent: chassisPivot });
    }

    const hlBezelGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.78, 0.01 * S], [L.rHeadlight, 0.06 * S],
        [L.rHeadlight * 1.06, 0.15 * S], [L.rHeadlight * 0.90, 0.16 * S], [0, 0.14 * S]
    ], 16);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlHousing = markNamedPart(makeMesh('front_headlight_housing', hlBezelGeo, matChrome));
    hlHousing.position.set(0, 0.97 * S, L.cowlFrontZ + 0.02 * S);
    chassisPivot.add(hlHousing);
    hlBezelGeo.dispose();

    const hlLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.86, 0.005 * S], [L.rHeadlight * 0.82, 0.032 * S], [0, 0.048 * S]
    ], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('front_headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, 0.97 * S, L.cowlFrontZ + 0.165 * S);
    chassisPivot.add(hlLens);
    hlLensGeo.dispose();

    const turnGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.01 * S], [0.046 * S, 0.045 * S], [0, 0.062 * S]], 12);
    turnGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const turnPod = makeMesh(`front_signal_pod_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.08 * S, 0.022 * S, 2, 2.4), matChrome);
        turnPod.position.set(sgn * 0.36 * S, 0.95 * S, L.cowlFrontZ + 0.06 * S);
        const turnLens = makeMesh(`front_signal_lens_${tag}`, turnGeo, matAmberSignal, false);
        turnLens.position.set(sgn * 0.36 * S, 0.95 * S, L.cowlFrontZ + 0.095 * S);
        chassisPivot.add(turnPod, turnLens);
    }
    turnGeo.dispose();

    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.rWheel, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_leg_${tag}`, [sgn * 0.115 * S, 0, 0], [sgn * 0.115 * S, 0.43 * S, -0.09 * S], [0.024 * S, 0.028 * S], matChrome, { parent: steerFrontPivot });
    }
    const forkCrown = makeMesh('front_fork_crown', makeRoundedBox(0.28 * S, 0.055 * S, 0.10 * S, 0.014 * S, 2, 2.4), matTrim);
    forkCrown.position.set(0, 0.42 * S, -0.09 * S);
    steerFrontPivot.add(forkCrown);
    makeStrutBetween('front_steering_stem', [0, 0.42 * S, -0.09 * S], [0, 0.56 * S, -0.14 * S], 0.032 * S, matTrim, { parent: steerFrontPivot });

    const frontFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.044 * S, 0.026 * S, 7, 16, Math.PI * 0.86);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(-Math.PI * 0.07);
    const frontFender = makeMesh('front_wheel_fender', frontFenderGeo, matBody);
    frontFender.scale.set(2.4, 1.0, 1.0);
    steerFrontPivot.add(frontFender);
    frontFenderGeo.dispose();

    const wFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, 0, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wFrontPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.frontTireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    makeStrutBetween('rear_axle_beam', [-L.trackHalfW, L.rWheel, L.rearAxleZ], [L.trackHalfW, L.rWheel, L.rearAxleZ], 0.038 * S, matTrim, { parent: chassisPivot });
    const diffHousing = makeMesh('rear_diff_housing', makeRoundedBox(0.22 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.4), matTrim);
    diffHousing.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);

    const rearFlareGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.032 * S, 6, 14, Math.PI);
    rearFlareGeo.rotateY(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`rear_shock_${side}`, [sgn * 0.44 * S, L.rWheel + 0.02 * S, L.rearAxleZ], [sgn * 0.42 * S, L.floorY + 0.26 * S, L.rearAxleZ + 0.04 * S], 0.022 * S, matBrass, { parent: chassisPivot });
        const flare = makeMesh(`rear_fender_flare_${side}`, rearFlareGeo, matTrim);
        flare.position.set(sgn * (L.halfW + 0.008 * S), L.rWheel, L.rearAxleZ);
        chassisPivot.add(flare);

        const wRearPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wRearPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.rearTireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
    rearFlareGeo.dispose();

    const dashConsole = makeMesh('driver_dash_console', bakeConvexEdgeHighlight(
        makeRoundedBox(L.width * 0.66, 0.20 * S, 0.24 * S, 0.028 * S, 2, 2.5)
    ), matTrim);
    dashConsole.position.set(0, 1.00 * S, L.cowlRearZ - 0.02 * S);
    chassisPivot.add(dashConsole);

    const gaugeBezelGeo = makeLatheProfile([[0, 0], [L.rGauge, 0.01 * S], [L.rGauge * 1.06, 0.05 * S], [0, 0.052 * S]], 16);
    gaugeBezelGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('speedometer_housing', gaugeBezelGeo, matChrome);
    gaugeHousing.position.set(0, 1.08 * S, L.cowlRearZ - 0.13 * S);
    chassisPivot.add(gaugeHousing);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('speedometer_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const steerCol = makeStrutBetween('handlebar_column', [0, 0.78 * S, L.cowlRearZ - 0.02 * S], [0, 1.02 * S, L.cowlRearZ - 0.22 * S], 0.026 * S, matChrome, { parent: chassisPivot });
    const hbarPts = [
        [-0.30 * S, 1.03 * S, L.cowlRearZ - 0.28 * S],
        [-0.14 * S, 1.05 * S, L.cowlRearZ - 0.22 * S],
        [0, 1.03 * S, L.cowlRearZ - 0.21 * S],
        [0.14 * S, 1.05 * S, L.cowlRearZ - 0.22 * S],
        [0.30 * S, 1.03 * S, L.cowlRearZ - 0.28 * S]
    ];
    chassisPivot.add(makeMesh('handlebar_tube', makeTaperedTube(hbarPts, 0.016 * S, 16, 8), matChrome));
    for (const sgn of [-1, 1]) {
        const grip = makeMesh(`handlebar_grip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.4), matTrim);
        grip.position.set(sgn * 0.27 * S, 1.03 * S, L.cowlRearZ - 0.27 * S);
        grip.rotation.y = sgn * 0.28;
        chassisPivot.add(grip);
    }

    const driverBase = makeMesh('driver_seat_base', makeRoundedBox(0.46 * S, 0.28 * S, 0.42 * S, 0.026 * S, 2, 2.4), matTrim);
    driverBase.position.set(0, L.floorY + 0.14 * S, L.driverSeatZ);
    const driverCushion = makeMesh('driver_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.12 * S, 0.46 * S, 0.036 * S, 2, 2.3)), matSeat);
    driverCushion.position.set(0, L.floorY + 0.31 * S, L.driverSeatZ);
    const driverBack = makeMesh('driver_seat_backrest', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.46 * S, 0.11 * S, 0.032 * S, 2, 2.3)), matSeat);
    driverBack.position.set(0, L.floorY + 0.54 * S, L.driverSeatZ - 0.20 * S);
    driverBack.rotation.x = -0.14;
    chassisPivot.add(driverBase, driverCushion, driverBack);

    const passBase = makeMesh('passenger_bench_base', makeRoundedBox(L.width * 0.80, 0.26 * S, 0.50 * S, 0.024 * S, 2, 2.4), matTrim);
    passBase.position.set(0, L.floorY + 0.13 * S, L.passSeatZ);
    const passCushion = makeMesh('passenger_bench_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.14 * S, 0.54 * S, 0.042 * S, 2, 2.3)), matSeat);
    passCushion.position.set(0, L.floorY + 0.30 * S, L.passSeatZ + 0.02 * S);
    const passBack = makeMesh('passenger_bench_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.52 * S, 0.13 * S, 0.040 * S, 2, 2.3)), matSeat);
    passBack.position.set(0, L.floorY + 0.58 * S, L.passSeatZ - 0.24 * S);
    passBack.rotation.x = -0.12;
    chassisPivot.add(passBase, passCushion, passBack);

    makeStrutBetween('passenger_grab_rail', [-L.halfW * 0.72, L.beltlineY + 0.04 * S, L.tubFrontZ + 0.10 * S], [L.halfW * 0.72, L.beltlineY + 0.04 * S, L.tubFrontZ + 0.10 * S], 0.016 * S, matChrome, { parent: chassisPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorLen = L.doorFrontZ - L.tubFrontZ;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.halfW - 0.04 * S), L.floorY + 0.24 * S, L.doorFrontZ], {
            role: 'vehicle_door', axes: ['y'], limitsDeg: { y: sgn > 0 ? [-72, 0] : [0, 72] }
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn > 0 ? -openAmount * 1.12 : openAmount * 1.12, 0] });
        const doorPanel = makeMesh(`door_panel_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.055 * S, 0.34 * S, doorLen, 0.014 * S, 2, 2.4)
        ), matBody);
        doorPanel.position.set(0, 0, -doorLen * 0.5);
        const doorPad = makeMesh(`door_armrest_${side}`, makeRoundedBox(0.072 * S, 0.068 * S, doorLen * 0.94, 0.022 * S, 2, 2.3), matSeat);
        doorPad.position.set(0, 0.18 * S, -doorLen * 0.5);
        const doorHandle = makeMesh(`door_latch_${side}`, makeRoundedBox(0.032 * S, 0.028 * S, 0.10 * S, 0.008 * S, 1, 2.4), matChrome);
        doorHandle.position.set(sgn * 0.028 * S, 0.06 * S, -doorLen * 0.82);
        doorOffset.add(doorPanel, doorPad, doorHandle);
    }

    const wsHalfW = L.halfW * 0.82;
    const roofHalfW = L.halfW * 0.88;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`a_pillar_${tag}`, [sgn * wsHalfW, L.windshieldBotY - 0.04 * S, L.windshieldBotZ], [sgn * roofHalfW, L.windshieldTopY, L.windshieldTopZ], 0.024 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`b_pillar_${tag}`, [sgn * (L.halfW - 0.04 * S), L.floorY, L.doorFrontZ], [sgn * roofHalfW, L.windshieldTopY, L.doorFrontZ - 0.06 * S], 0.022 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`c_pillar_${tag}`, [sgn * (L.halfW - 0.04 * S), L.beltlineY - 0.06 * S, L.rearEndZ + 0.10 * S], [sgn * roofHalfW, L.windshieldTopY - 0.02 * S, L.rearEndZ + 0.12 * S], 0.024 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween(`roof_side_rail_${tag}`, [sgn * roofHalfW, L.windshieldTopY, L.windshieldTopZ], [sgn * roofHalfW, L.windshieldTopY - 0.02 * S, L.rearEndZ + 0.12 * S], 0.020 * S, matChrome, { parent: chassisPivot });

        const mirrorArm = makeStrutBetween(`mirror_arm_${tag}`, [sgn * wsHalfW, L.windshieldBotY + 0.24 * S, L.windshieldBotZ - 0.08 * S], [sgn * (wsHalfW + 0.18 * S), L.windshieldBotY + 0.30 * S, L.windshieldBotZ - 0.04 * S], 0.010 * S, matChrome, { parent: chassisPivot });
        const mirrorCap = makeMesh(`mirror_cap_${tag}`, makeRoundedBox(0.11 * S, 0.085 * S, 0.042 * S, 0.016 * S, 2, 2.4), matChrome);
        mirrorCap.position.set(sgn * (wsHalfW + 0.20 * S), L.windshieldBotY + 0.30 * S, L.windshieldBotZ - 0.04 * S);
        chassisPivot.add(mirrorCap);
        void mirrorArm;
    }

    makeStrutBetween('ws_header_bar', [-roofHalfW, L.windshieldTopY, L.windshieldTopZ], [roofHalfW, L.windshieldTopY, L.windshieldTopZ], 0.022 * S, matChrome, { parent: chassisPivot });
    makeStrutBetween('ws_sill_bar', [-wsHalfW, L.windshieldBotY, L.windshieldBotZ], [wsHalfW, L.windshieldBotY, L.windshieldBotZ], 0.022 * S, matChrome, { parent: chassisPivot });

    const wsDz = L.windshieldBotZ - L.windshieldTopZ;
    const wsDy = L.windshieldTopY - L.windshieldBotY;
    const wsLen = Math.hypot(wsDz, wsDy);
    const wsGlass = markNamedPart(makeMesh('windshield_glass', makeRoundedBox(wsHalfW * 1.90, wsLen * 0.94, 0.016 * S, 0.006 * S, 1, 2.4), matGlass, false));
    wsGlass.position.set(0, (L.windshieldBotY + L.windshieldTopY) * 0.5, (L.windshieldBotZ + L.windshieldTopZ) * 0.5);
    wsGlass.rotation.x = -Math.atan2(wsDz, wsDy);
    chassisPivot.add(wsGlass);

    const wiperArm = makeStrutBetween('windshield_wiper', [0.10 * S, L.windshieldBotY + 0.04 * S, L.windshieldBotZ + 0.01 * S], [-0.26 * S, L.windshieldBotY + 0.34 * S, L.windshieldBotZ - 0.09 * S], 0.009 * S, matTrim, { parent: chassisPivot });
    void wiperArm;

    const canopyProfile = [
        [-roofHalfW - 0.05 * S, -0.06 * S],
        [-roofHalfW - 0.02 * S, 0.06 * S],
        [-roofHalfW * 0.62, 0.16 * S],
        [0, 0.20 * S],
        [roofHalfW * 0.62, 0.16 * S],
        [roofHalfW + 0.02 * S, 0.06 * S],
        [roofHalfW + 0.05 * S, -0.06 * S],
        [roofHalfW - 0.01 * S, -0.06 * S],
        [roofHalfW * 0.56, 0.09 * S],
        [0, 0.13 * S],
        [-roofHalfW * 0.56, 0.09 * S],
        [-roofHalfW + 0.01 * S, -0.06 * S]
    ];
    const canopyPath = [
        [0, L.windshieldTopY - 0.02 * S, L.rearEndZ + 0.04 * S],
        [0, L.windshieldTopY + 0.01 * S, (L.rearEndZ + L.windshieldTopZ) * 0.5],
        [0, L.windshieldTopY, L.windshieldTopZ + 0.10 * S]
    ];
    const canopyGeo = makeLoftSurface(canopyPath, [
        { t: 0.0, profile: canopyProfile, scaleX: 1.0, scaleY: 1.0 },
        { t: 0.5, profile: canopyProfile, scaleX: 1.02, scaleY: 1.05 },
        { t: 1.0, profile: canopyProfile, scaleX: 0.96, scaleY: 0.92 }
    ], { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    chassisPivot.add(markNamedPart(makeMesh('tuktuk_canopy_roof', canopyGeo, matCanopy)));
    canopyGeo.dispose();

    const roofSignBox = markNamedPart(makeMesh('roof_taxi_sign', bakeConvexEdgeHighlight(
        makeRoundedBox(0.56 * S, 0.16 * S, 0.14 * S, 0.028 * S, 2, 2.4)
    ), matBody));
    roofSignBox.position.set(0, L.roofY + 0.17 * S, L.windshieldTopZ - 0.06 * S);
    chassisPivot.add(roofSignBox);
    mountSurfaceDecal('roof_sign_front', roofSignBox, matSignDecal, [0.48 * S, 0.125 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });
    mountSurfaceDecal('roof_sign_back', roofSignBox, matSignDecal, [0.48 * S, 0.125 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    if (L.hasRoofRack) {
        const rackGroup = makeGroup('roof_luggage_rack');
        const rackY = L.roofY + 0.16 * S;
        const rackZ0 = L.rearEndZ + 0.24 * S;
        const rackZ1 = L.windshieldTopZ - 0.32 * S;
        const rackHW = roofHalfW * 0.72;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * rackHW, rackY + 0.09 * S, rackZ0], [sgn * rackHW, rackY + 0.09 * S, rackZ1], 0.014 * S, matChrome, { parent: rackGroup });
            for (const zFoot of [rackZ0 + 0.08 * S, rackZ1 - 0.08 * S]) {
                makeStrutBetween(`rack_foot_${sgn > 0 ? 'l' : 'r'}_${zFoot > 0 ? 'f' : 'r'}`, [sgn * rackHW, rackY - 0.06 * S, zFoot], [sgn * rackHW, rackY + 0.09 * S, zFoot], 0.013 * S, matChrome, { parent: rackGroup });
            }
        }
        makeStrutBetween('rack_bar_front', [-rackHW, rackY + 0.09 * S, rackZ1], [rackHW, rackY + 0.09 * S, rackZ1], 0.014 * S, matChrome, { parent: rackGroup });
        makeStrutBetween('rack_bar_rear', [-rackHW, rackY + 0.09 * S, rackZ0], [rackHW, rackY + 0.09 * S, rackZ0], 0.014 * S, matChrome, { parent: rackGroup });
        for (let i = 0; i < 4; i++) {
            const zSlat = rackZ0 + ((rackZ1 - rackZ0) * (i + 0.5)) / 4;
            makeStrutBetween(`rack_slat_${i}`, [-rackHW, rackY + 0.02 * S, zSlat], [rackHW, rackY + 0.02 * S, zSlat], 0.010 * S, matChrome, { parent: rackGroup });
        }

        const crate = makeMesh('roof_rattan_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.48 * S, 0.024 * S, 2, 2.4)), matWood);
        crate.position.set(0.16 * S, rackY + 0.14 * S, (rackZ0 + rackZ1) * 0.5 - 0.06 * S);
        crate.rotation.y = 0.08;
        const duffel = makeMesh('roof_cargo_parcel', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.42 * S, 0.055 * S, 2, 2.2)), matSeat);
        duffel.position.set(-0.22 * S, rackY + 0.11 * S, (rackZ0 + rackZ1) * 0.5 + 0.08 * S);
        duffel.rotation.y = -0.10;
        rackGroup.add(crate, duffel);
        chassisPivot.add(rackGroup);
    }

    const rearHatch = makeMesh('rear_engine_hatch', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.06 * S, 0.024 * S, 0.028 * S, 0.008 * S), matTrim);
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(0, L.groundClearance + 0.32 * S, L.rearEndZ - 0.01 * S);
    chassisPivot.add(rearHatch);

    const rearPlate = makeMesh('rear_license_plate', makeRoundedBox(0.28 * S, 0.105 * S, 0.018 * S, 0.005 * S, 1, 2.4), matTrim);
    rearPlate.position.set(-0.18 * S, L.groundClearance + 0.18 * S, L.rearEndZ - 0.05 * S);
    chassisPivot.add(rearPlate);
    mountSurfaceDecal('rear_plate_decal', rearPlate, matPlateDecal, [0.26 * S, 0.092 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const spareMount = makeGroup('rear_spare_wheel_mount');
    spareMount.position.set(0.26 * S, L.groundClearance + 0.42 * S, L.rearEndZ - 0.09 * S);
    spareMount.rotation.y = Math.PI * 0.5;
    buildVehicleWheel('spare_wheel', spareMount, {
        scale: S, wheelR: L.rWheel * 0.84, tireW: L.frontTireW * 0.85, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    chassisPivot.add(spareMount);

    const rearBumper = makeMesh('rear_chrome_bumper', makeRoundedBox(L.width * 0.92, 0.065 * S, 0.085 * S, 0.018 * S, 2, 2.5), matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.07 * S, L.rearEndZ - 0.06 * S);
    chassisPivot.add(rearBumper);

    const tlGeo = makeLatheProfile([[0, 0], [L.rTaillight, 0.01 * S], [L.rTaillight * 0.96, 0.042 * S], [0, 0.052 * S]], 12);
    tlGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlPod = makeMesh(`taillight_pod_${tag}`, makeRoundedBox(0.16 * S, 0.14 * S, 0.06 * S, 0.020 * S, 2, 2.4), matTrim);
        tlPod.position.set(sgn * (L.halfW - 0.14 * S), L.beltlineY - 0.24 * S, L.rearEndZ - 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, tlGeo, matTaillight, false);
        tlLens.position.set(sgn * (L.halfW - 0.14 * S), L.beltlineY - 0.24 * S, L.rearEndZ - 0.048 * S);
        chassisPivot.add(tlPod, tlLens);
    }
    tlGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.02 * S], [0.058 * S, 0.10 * S], [0.058 * S, 0.34 * S], [0.032 * S, 0.38 * S], [0.028 * S, 0.48 * S], [0, 0.48 * S]], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_muffler_r', exhaustGeo, matChrome);
    exhaustPipe.position.set(-0.44 * S, L.groundClearance + 0.06 * S, L.rearEndZ + 0.34 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const brassHorn = makeMesh('side_brass_horn', makeRoundedBox(0.065 * S, 0.065 * S, 0.12 * S, 0.024 * S, 2, 2.3), matBrass);
    brassHorn.position.set(L.halfW * 0.72, 1.04 * S, L.cowlRearZ + 0.06 * S);
    chassisPivot.add(brassHorn);

    void steerCol;

    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.35 * S, L.driverSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.28 * S, L.floorY + 0.35 * S, L.passSeatZ], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.28 * S, L.floorY + 0.35 * S, L.passSeatZ], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('exhaust_fx', chassisPivot, [-0.44 * S, L.groundClearance + 0.06 * S, L.rearEndZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_tuktuk_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}