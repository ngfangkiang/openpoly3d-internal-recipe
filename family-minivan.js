// Asset: family_minivan | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized-hero 3-row family MPV with wheel-well chassis, articulated front doors, sliding-door tracks, 2nd-row bench, optional asymmetric roof cargo box, and 512px license/badging decals.
// Rig: wheeled_vehicle (chassis_pivot -> steer_fl/fr_pivot -> wheel_fl/fr_pivot, wheel_rl/rr_pivot, door_l/r_pivot)

export const meta = {
    id: 'family_minivan',
    name: 'Family Minivan',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'multi_passenger'],
    sceneTags: ['vehicle', 'minivan', 'mpv', 'family_car', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_silver', options: ['pearl_silver', 'coastal_teal', 'burgundy_tourer', 'midnight_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.32, min: 3.96, max: 4.68, step: 0.18 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pearl Tourer', values: { colorway: 'pearl_silver', accentColor: '', chassisLength: 4.32, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coastal', values: { colorway: 'coastal_teal', accentColor: '', chassisLength: 3.96, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tourer Open', values: { colorway: 'burgundy_tourer', accentColor: '', chassisLength: 4.68, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Cruiser', values: { colorway: 'midnight_indigo', accentColor: '#00E5FF', chassisLength: 4.5, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean City MPV', values: { colorway: 'coastal_teal', accentColor: '#FF9E2C', chassisLength: 4.14, hasRoofRack: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_road', 'suburban_bus_stop', 'vinyl_commuter_driver', 'compact_delivery_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_silver', 'coastal_teal', 'burgundy_tourer', 'midnight_indigo'], 'pearl_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.96, 4.68, 4.32);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pearl_silver: { body: '#DDE5EE', trim: '#2A303A', cargo: '#3A424E', seat: '#5A6370', rim: '#C4CFD9', caliper: '#D4A24C', light: '#FFF3D6', plate: 'MPV-2026' },
        coastal_teal: { body: '#3A8E96', trim: '#252B34', cargo: '#ECE8DF', seat: '#4D5764', rim: '#CBD5DF', caliper: '#FF9E2C', light: '#FFF5DD', plate: 'CST-408' },
        burgundy_tourer: { body: '#8C2D3C', trim: '#22262E', cargo: '#353B45', seat: '#6B584C', rim: '#D4A24C', caliper: '#E63946', light: '#FFEFC8', plate: 'TRR-882' },
        midnight_indigo: { body: '#2B3A55', trim: '#1B2029', cargo: '#2F3644', seat: '#434C5C', rim: '#B4C0CC', caliper: '#00E5FF', light: '#D8F6FF', plate: 'MDN-901' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_silver;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = chassisLength * S;
    const wid = 1.98 * S;
    const rWh = 0.39 * S;
    const fAxleZ = len * 0.32;
    const rAxleZ = -len * 0.31;
    const dFrontZ = fAxleZ - rWh - 0.12 * S;
    const dRearZ = dFrontZ - 0.92 * S;
    const rearBotZ = -len * 0.46;

    const L = strictLayout({
        S,
        length: len,
        width: wid,
        groundClearance: 0.22 * S,
        beltlineY: 0.94 * S,
        roofY: 1.78 * S,
        rWheel: rWh,
        tireW: 0.28 * S,
        frontAxleZ: fAxleZ,
        rearAxleZ: rAxleZ,
        trackHalfW: 0.86 * S,
        doorFrontZ: dFrontZ,
        doorRearZ: dRearZ,
        doorBotY: 0.36 * S,
        frontTopZ: dFrontZ - 0.48 * S,
        rearBotZ,
        rearTopZ: rearBotZ + 0.22 * S,
        cabinHalfW: wid * 0.46,
        roofHalfW: wid * 0.40,
        hasRoofRack
    });

    const smoothVal = roleProfile?.smoothness || 2.5;
    const matBody = makeMat('mat_van_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.14, hdrClearcoat: 0.82
    });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matCargo = makeMat('mat_van_cargo', 'secondary_trim', {
        color: pal.cargo, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.45
    });
    const matSeat = makeMat('mat_van_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_van_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_van_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('decal_van_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A8A';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1D4ED8';
        ctx.fillRect(16, 16, 74, h - 32);
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(53, h * 0.5, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.plate, w * 0.57, h * 0.54, w * 0.72);
    }, { width: 512, height: 160, transparent: false, roughness: 0.35 });

    const matBadgeDecal = makeCanvasDecal('decal_van_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.5, w * 0.44, h * 0.40, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.fillStyle = '#E8F0F8';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MPV', w * 0.5, h * 0.53, w * 0.68);
    }, { width: 512, height: 256, roughness: 0.24, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_silver;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_trim) matByName.mat_van_trim.color.set(p.trim);
        if (matByName.mat_van_cargo) matByName.mat_van_cargo.color.set(p.cargo);
        if (matByName.mat_van_seat) matByName.mat_van_seat.color.set(p.seat);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_headlight) {
            matByName.mat_van_headlight.color.set(lx);
            setDayEmissive(matByName.mat_van_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_van_headlight, lx, 1.55);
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
        hoodLength: Math.max(0.55 * S, L.length * 0.5 - L.doorFrontZ),
        hoodSlopeDrop: 0.14 * S,
        trunkLength: 0.14 * S,
        trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('minivan_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper_valance', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.16 * S, 0.22 * S, 0.028 * S, 2, smoothVal)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.07 * S, L.length * 0.5 - 0.03 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.28 * S, 0.08 * S, 0.026 * S, 0.044 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_chrome_slat_${i + 1}`, makeRoundedBox(L.width * 0.52, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.26 + i * 0.078) * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    const rearBumper = makeMesh('rear_bumper_step', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.18 * S, 0.22 * S, 0.028 * S, 2, smoothVal)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.03 * S);
    const rearGarnish = makeMesh('rear_tailgate_garnish', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.10 * S, 0.045 * S, 0.012 * S, 2, 2.4)), matChrome);
    rearGarnish.position.set(0, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.012 * S);
    const rearTowCap = makeMesh('rear_tow_eye_cap', makeRoundedBox(0.085 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.4), matBody);
    rearTowCap.position.set(-0.56 * S, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.072 * S);
    chassisPivot.add(rearBumper, rearGarnish, rearTowCap);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.17 * S], [0.032 * S, 0.17 * S], [0.026 * S, 0.04 * S], [0, 0.04 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tip_r', exhaustGeo, matChrome);
    exhaustPipe.position.set(-0.58 * S, L.groundClearance + 0.05 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('minivan_greenhouse', chassisPivot, {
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
    }, { body: matBody, trim: matTrim, glass: matGlass });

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
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: lightHex
    }, { trim: matTrim, interior: matSeat });

    const row2Z = L.doorRearZ - 0.56 * S;
    const row2Base = makeMesh('row2_bench_base', makeRoundedBox(L.width * 0.68, 0.16 * S, 0.46 * S, 0.03 * S, 2, 2.5), matSeat);
    row2Base.position.set(0, L.groundClearance + 0.30 * S, row2Z);
    const row2Back = makeMesh('row2_bench_back', makeRoundedBox(L.width * 0.66, 0.52 * S, 0.14 * S, 0.03 * S, 2, 2.5), matSeat);
    row2Back.position.set(0, L.groundClearance + 0.62 * S, row2Z - 0.20 * S);
    row2Back.rotation.x = -0.14;
    chassisPivot.add(row2Base, row2Back);
    for (const sgn of [-1, 1]) {
        const hr = makeMesh(`row2_headrest_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.22 * S, 0.18 * S, 0.10 * S, 0.028 * S, 2, 2.5), matSeat);
        hr.position.set(sgn * 0.38 * S, L.groundClearance + 0.96 * S, row2Z - 0.24 * S);
        chassisPivot.add(hr);
    }

    const trackLen = Math.max(0.65 * S, Math.abs(L.rearAxleZ - L.doorRearZ) - 0.16 * S);
    const trackMidZ = (L.doorRearZ + L.rearAxleZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const track = makeMesh(`sliding_door_track_${tag}`, makeRecessedPanel(0.032 * S, 0.055 * S, trackLen, 0.010 * S, 0.018 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        track.position.set(sgn * (L.width * 0.5 - 0.004 * S), L.beltlineY - 0.08 * S, trackMidZ);

        const sHandle = makeMesh(`sliding_door_handle_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.16 * S, 0.010 * S, 2, 2.4), matChrome);
        sHandle.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.beltlineY - 0.16 * S, L.doorRearZ - 0.14 * S);

        const rocker = makeMesh(`side_rocker_sill_${tag}`, makeRoundedBox(0.065 * S, 0.11 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.25, 0.016 * S, 2, 2.4), matTrim);
        rocker.position.set(sgn * (L.width * 0.5 - 0.006 * S), L.groundClearance + 0.055 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);

        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.66 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.095 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.66 * S, hlY, L.length * 0.5 + 0.016 * S);

        const fogBezel = makeMesh(`foglight_bezel_${tag}`, makeRecessedPanel(0.20 * S, 0.09 * S, 0.06 * S, 0.016 * S, 0.024 * S, 0.006 * S), matTrim);
        fogBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.18 * S, L.length * 0.5 - 0.01 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.048 * S, 0.022 * S, 0.008 * S, 1, 2.4), matHeadlight, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.34 * S, 0.075 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.06 * S, -L.length * 0.5 + 0.014 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.27 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.06 * S, -L.length * 0.5 - 0.016 * S);

        chassisPivot.add(track, sHandle, rocker, hlBezel, hlLens, fogBezel, fogLens, tlBezel, tlLens);
    }

    const fuelDoor = makeMesh('fuel_filler_door_l', makeRoundedBox(0.022 * S, 0.16 * S, 0.18 * S, 0.008 * S, 1, 2.4), matBody);
    fuelDoor.position.set(L.width * 0.5 + 0.004 * S, L.beltlineY - 0.24 * S, L.rearAxleZ - 0.16 * S);
    chassisPivot.add(fuelDoor);

    const spoiler = makeMesh('rear_roof_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 1.94, 0.08 * S, 0.24 * S, 0.018 * S, 2, 2.5)), matBody);
    spoiler.position.set(0, L.roofY - 0.01 * S, L.rearTopZ - 0.10 * S);
    const stopLamp = makeMesh('high_mount_stop_lamp', makeRoundedBox(0.46 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTaillight, false);
    stopLamp.position.set(0, L.roofY - 0.01 * S, L.rearTopZ - 0.215 * S);
    const antenna = makeMesh('roof_shark_fin_antenna', makeRoundedBox(0.055 * S, 0.10 * S, 0.20 * S, 0.014 * S, 2, 2.4, 0.55), matTrim);
    antenna.position.set(0, L.roofY + 0.045 * S, L.rearTopZ + 0.18 * S);
    chassisPivot.add(spoiler, stopLamp, antenna);

    if (L.hasRoofRack) {
        const railLen = (L.frontTopZ - L.rearTopZ) * 0.74;
        const railMidZ = (L.frontTopZ + L.rearTopZ) * 0.5 + 0.04 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(`roof_rail_${tag}`, makeRoundedBox(0.055 * S, 0.055 * S, railLen, 0.012 * S, 2, 2.4), matTrim);
            rail.position.set(sgn * (L.roofHalfW - 0.10 * S), L.roofY + 0.052 * S, railMidZ);
            chassisPivot.add(rail);
            for (const endSgn of [-1, 1]) {
                const foot = makeMesh(`roof_rail_foot_${tag}_${endSgn > 0 ? 'f' : 'r'}`, makeRoundedBox(0.062 * S, 0.065 * S, 0.11 * S, 0.010 * S, 1, 2.2), matTrim);
                foot.position.set(sgn * (L.roofHalfW - 0.10 * S), L.roofY + 0.022 * S, railMidZ + endSgn * (railLen * 0.44));
                chassisPivot.add(foot);
            }
        }
        for (const [barTag, zOff] of [['f', railLen * 0.26], ['r', -railLen * 0.26]]) {
            const bar = makeMesh(`roof_crossbar_${barTag}`, makeRoundedBox((L.roofHalfW - 0.10 * S) * 2.02, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.4), matChrome);
            bar.position.set(0, L.roofY + 0.088 * S, railMidZ + zOff);
            chassisPivot.add(bar);
        }
        const cargoBox = makeMesh('roof_cargo_box_r', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.28 * S, railLen * 0.88, 0.065 * S, 2, 2.6, 0.82)), matCargo);
        cargoBox.position.set(-0.26 * S, L.roofY + 0.22 * S, railMidZ + 0.02 * S);
        const cargoTrim = makeMesh('roof_cargo_box_trim', makeRoundedBox(0.65 * S, 0.032 * S, railLen * 0.86, 0.010 * S, 1, 2.4), matTrim);
        cargoTrim.position.set(-0.26 * S, L.roofY + 0.14 * S, railMidZ + 0.02 * S);
        chassisPivot.add(cargoBox, cargoTrim);
    }

    mountSurfaceDecal('decal_front_plate', frontBumper, matPlateDecal, [0.44 * S, 0.12 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_rear_plate', rearBumper, matPlateDecal, [0.44 * S, 0.12 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_front_badge', frontGrille, matBadgeDecal, [0.18 * S, 0.09 * S], { face: '+z', surfaceOffset: 0.022, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_rear_badge', rearGarnish, matBadgeDecal, [0.16 * S, 0.08 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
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
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.36 * S, L.doorFrontZ - 0.52 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.38 * S, L.groundClearance + 0.40 * S, row2Z + 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.38 * S, L.groundClearance + 0.40 * S, row2Z + 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(chassisPivot, { name: 'col_minivan_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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