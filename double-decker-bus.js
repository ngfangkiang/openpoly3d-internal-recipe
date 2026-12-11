// Asset: double_decker_bus | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Deck Transit & Open-Top Tour Modes
// Features: Wheel-well chassis, recessed boarding vestibules + articulated doors, 2-deck seating, 512px LED matrix & livery

export const meta = {
    id: 'double_decker_bus',
    name: 'Double Decker City Bus',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'bus', 'double_decker', 'transit', 'city', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'london_crimson', options: ['london_crimson', 'metro_cobalt', 'eco_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        busLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.8, max: 8.6, step: 0.45 },
        openTopDeck: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'London Crimson', values: { colorway: 'london_crimson', accentColor: '', busLength: 7.6, openTopDeck: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sightseer', values: { colorway: 'eco_emerald', accentColor: '#00E5FF', busLength: 6.8, openTopDeck: true, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Metro Open', values: { colorway: 'metro_cobalt', accentColor: '', busLength: 8.6, openTopDeck: false, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Express', values: { colorway: 'london_crimson', accentColor: '#FF9E2C', busLength: 7.6, openTopDeck: false, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Tour Bus', values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', busLength: 8.05, openTopDeck: true, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_bus_stop_shelter', 'urban_asphalt_road_straight', 'city_traffic_light_pole', 'commuter_vinyl_passenger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addSocketArray, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['london_crimson', 'metro_cobalt', 'eco_emerald'], 'london_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const busLength = clamp(options.busLength, 6.8, 8.6, 7.6);
    const openTopDeck = Boolean(options.openTopDeck);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, busLength, openTopDeck, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        london_crimson: { body: '#C92A38', stripe: '#FFF4E0', seat: '#2F486E', trim: '#232832', rim: '#C6D0DA', caliper: '#E63946', led: '#FF9E2C', route: '42', dest: 'CENTRAL STATION' },
        metro_cobalt: { body: '#265CC5', stripe: '#EEF5FB', seat: '#364152', trim: '#1E242E', rim: '#CFD8E3', caliper: '#00E5FF', led: '#00E5FF', route: '88', dest: 'HARBOR EXPRESS' },
        eco_emerald: { body: '#2E8B57', stripe: '#F4F8EC', seat: '#2B4C3F', trim: '#222A28', rim: '#D2DCE4', caliper: '#56A846', led: '#FFB703', route: '15', dest: 'BOTANIC LOOP' }
    };
    const pal = PALETTES[colorway] || PALETTES.london_crimson;
    const ledHex = resolveHex(accentColor, pal.led);

    const len = busLength * S;
    const halfL = len * 0.5;
    const width = 2.28 * S;
    const halfW = width * 0.5;
    const rWheel = 0.46 * S;
    const tireW = 0.30 * S;
    const frontAxleZ = len * 0.295;
    const rearAxleZ = -len * 0.285;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        width,
        halfW,
        groundClearance: 0.26 * S,
        lowerFloorY: 0.36 * S,
        lowerBeltY: 1.14 * S,
        midDeckY: 2.18 * S,
        upperFloorY: 2.26 * S,
        upperBeltY: 2.66 * S,
        roofY: 3.68 * S,
        rWheel,
        tireW,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: halfW - tireW * 0.44,
        frontDoorFrontZ: halfL - 0.24 * S,
        frontDoorRearZ: frontAxleZ + rWheel + 0.14 * S,
        midDoorFrontZ: 0.38 * S,
        midDoorRearZ: -0.44 * S,
        openTopDeck
    });

    const matBody = makeMat('mat_bus_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.78 });
    const matStripe = makeMat('mat_bus_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.34, metalness: 0.06 });
    const matTrim = makeMat('mat_bus_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matInterior = makeMat('mat_bus_interior', 'secondary_trim', { color: '#39404A', roughness: 0.82, metalness: 0.04 });
    const matSeat = makeMat('mat_bus_seat', 'cloth_accent', { color: pal.seat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matHandrail = makeMat('mat_bus_handrail', 'metal_hardware', { color: '#E8B923', roughness: 0.30, metalness: 0.45, hdrMetalness: 0.75 });
    const matChrome = makeMat('mat_bus_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92 });
    const matTire = makeMat('mat_bus_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bus_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bus_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bus_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_bus_glass', 'glass_clear', { color: '#8CCCE8', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_bus_headlight', 'emissive_core', {
        color: '#FFF6E0', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matAmberLight = makeMat('mat_bus_amber', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.26, nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bus_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLamp = makeMat('mat_bus_cabin_lamp', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.20, metalness: 0.04,
        emissive: '#FFE5B4', emissiveIntensity: nightMode ? 0.95 : 0.08,
        dayEmissive: '#FFE5B4', dayEmissiveIntensity: 0.08, nightEmissive: '#FFE5B4', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });

    const decalRouteFront = makeCanvasDecal('decal_bus_route_front', (ctx, w, h) => {
        ctx.fillStyle = '#12151B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#333A46';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, 26, h * 0.54, 110);
        ctx.font = 'bold 42px monospace';
        ctx.fillText(pal.dest, 152, h * 0.54, w - 176);
    }, {
        width: 512, height: 128, roughness: 0.20, metalness: 0.05, transparent: false,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.2 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35, nightEmissive: ledHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    const decalRouteRear = makeCanvasDecal('decal_bus_route_rear', (ctx, w, h) => {
        ctx.fillStyle = '#12151B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#333A46';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, w * 0.5, h * 0.54, w - 32);
    }, {
        width: 256, height: 128, roughness: 0.20, metalness: 0.05, transparent: false,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.32, nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const decalLiverySide = makeCanvasDecal('decal_bus_livery', (ctx, w, h) => {
        ctx.fillStyle = '#1D2533';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.body;
        ctx.fillRect(0, 0, 118, h);
        ctx.fillStyle = '#FFF4E0';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, 59, h * 0.52, 98);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('METRO CITY LINE', 138, h * 0.38, w - 156);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(openTopDeck ? 'OPEN-TOP PANORAMA TOUR' : 'DIRECT EXPRESS SERVICE', 138, h * 0.72, w - 156);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.04, transparent: false });

    const decalDash = makeCanvasDecal('decal_bus_dash', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        for (const cx of [140, 260, 380]) {
            ctx.strokeStyle = '#6C7A89';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(cx, h * 0.52, 42, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = ledHex;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.52);
            ctx.lineTo(cx + 22, h * 0.52 - 22);
            ctx.stroke();
        }
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TRANSIT SYS OK', w * 0.5, 28, w - 40);
    }, {
        width: 512, height: 160, roughness: 0.22, metalness: 0.05, transparent: false,
        emissive: ledHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22, nightEmissive: ledHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const decalPlate = makeCanvasDecal('decal_bus_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F8D448';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`OP3D-${pal.route}`, w * 0.5, h * 0.54, w - 32);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.london_crimson;
        const lx = rHex(applied.accentColor, p.led);
        if (matByName.mat_bus_body) matByName.mat_bus_body.color.set(p.body);
        if (matByName.mat_bus_stripe) matByName.mat_bus_stripe.color.set(p.stripe);
        if (matByName.mat_bus_seat) matByName.mat_bus_seat.color.set(p.seat);
        if (matByName.mat_bus_rim) matByName.mat_bus_rim.color.set(p.rim);
        if (matByName.mat_bus_caliper) matByName.mat_bus_caliper.color.set(p.caliper);
        if (matByName.mat_bus_amber) {
            matByName.mat_bus_amber.color.set(lx);
            setDayEmissive(matByName.mat_bus_amber, lx, 0.26);
            setNightEmissive(matByName.mat_bus_amber, lx, 1.35);
        }
        if (matByName.decal_bus_route_front) {
            setDayEmissive(matByName.decal_bus_route_front, lx, 0.35);
            setNightEmissive(matByName.decal_bus_route_front, lx, 1.2);
        }
        if (matByName.decal_bus_route_rear) {
            setDayEmissive(matByName.decal_bus_route_rear, lx, 0.32);
            setNightEmissive(matByName.decal_bus_route_rear, lx, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.lowerBeltY,
        hoodSlopeDrop: 0,
        trunkSlopeDrop: 0,
        hoodLength: 0.08 * S,
        trunkLength: 0.08 * S,
        bevel: 0.04 * S,
        cornerRadius: 0.08 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('bus_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Bumpers, grille, headlights, taillights, rear engine bay & exhausts
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.halfL + 0.04 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.04 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.46, 0.30 * S, 0.08 * S, 0.025 * S, 0.045 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.46 * S, L.halfL + 0.01 * S);
    chassisPivot.add(frontBumper, rearBumper, frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.40, 0.022 * S, 0.025 * S, 0.006 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.groundClearance + (0.37 + i * 0.085) * S, L.halfL + 0.032 * S);
        chassisPivot.add(slat);
    }

    mountSurfaceDecal('plate_front', frontBumper, decalPlate, [0.42 * S, 0.13 * S], { face: '+z', surfaceOffset: 0.005 * S });
    mountSurfaceDecal('plate_rear', rearBumper, decalPlate, [0.42 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.005 * S });

    const rearEnginePanel = makeMesh('rear_engine_louver', makeRecessedPanel(L.width * 0.62, 0.42 * S, 0.07 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: '-z' }), matTrim);
    rearEnginePanel.position.set(0, L.groundClearance + 0.50 * S, -L.halfL - 0.008 * S);
    chassisPivot.add(rearEnginePanel);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.02 * S], [0.046 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.16 * S]], lodSeg(10, 8));
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.62 * S, L.groundClearance + 0.06 * S, -L.halfL - 0.09 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.48 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.07 * S, 0.022 * S, 0.035 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, hlY, L.halfL + 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.026 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, hlY, L.halfL + 0.036 * S);
        const turnLens = makeMesh(`turn_signal_f_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.5), matAmberLight, false);
        turnLens.position.set(sgn * 0.98 * S, hlY + 0.02 * S, L.halfL + 0.024 * S);

        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.20 * S, 0.44 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlHousing.position.set(sgn * 0.94 * S, L.groundClearance + 0.56 * S, -L.halfL - 0.008 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.13 * S, 0.22 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTailLight, false);
        tlRed.position.set(sgn * 0.94 * S, L.groundClearance + 0.64 * S, -L.halfL - 0.032 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.13 * S, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.5), matAmberLight, false);
        tlAmber.position.set(sgn * 0.94 * S, L.groundClearance + 0.44 * S, -L.halfL - 0.032 * S);
        chassisPivot.add(hlBezel, hlLens, turnLens, tlHousing, tlRed, tlAmber);
    }

    // Side rubber rub-rails segmented strictly clear of wheel wells
    const midRailLen = Math.max(0.4 * S, (L.frontAxleZ - L.rWheel - 0.14 * S) - (L.rearAxleZ + L.rWheel + 0.14 * S));
    const midRailZ = ((L.frontAxleZ - L.rWheel) + (L.rearAxleZ + L.rWheel)) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railMid = makeMesh(`side_rub_rail_mid_${tag}`, makeRoundedBox(0.036 * S, 0.075 * S, midRailLen, 0.01 * S, 1, 2.4), matTrim);
        railMid.position.set(sgn * (L.halfW + 0.012 * S), L.groundClearance + 0.24 * S, midRailZ);
        chassisPivot.add(railMid);
    }

    // Mid-deck fascia band & iconic cream stripe (separates lower and upper deck cleanly)
    const midBandH = L.upperBeltY - L.midDeckY;
    const midBand = markNamedPart(makeMesh('bus_mid_deck_band', bakeConvexEdgeHighlight(makeRoundedBox(L.width, midBandH, L.length, 0.045 * S, 2, 2.4)), matBody));
    midBand.position.set(0, L.midDeckY + midBandH * 0.5, 0);
    const midStripe = makeMesh('bus_mid_stripe', makeRoundedBox(L.width + 0.022 * S, 0.11 * S, L.length + 0.016 * S, 0.018 * S, 1, 2.5), matStripe);
    midStripe.position.set(0, L.midDeckY + 0.08 * S, 0);
    chassisPivot.add(midBand, midStripe);

    // 512px illuminated front route matrix, rear route number & side livery boards
    const routeBoxF = makeMesh('route_matrix_front', makeRecessedPanel(L.width * 0.72, 0.28 * S, 0.09 * S, 0.026 * S, 0.03 * S, 0.01 * S), matTrim);
    routeBoxF.position.set(0, L.midDeckY + midBandH * 0.58, L.halfL + 0.022 * S);
    chassisPivot.add(routeBoxF);
    mountSurfaceDecal('route_display_front', routeBoxF, decalRouteFront, [L.width * 0.64, 0.20 * S], { face: '+z', surfaceOffset: 0.005 * S });

    const routeBoxR = makeMesh('route_matrix_rear', makeRecessedPanel(0.64 * S, 0.26 * S, 0.08 * S, 0.022 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    routeBoxR.position.set(0, L.midDeckY + midBandH * 0.58, -L.halfL - 0.016 * S);
    chassisPivot.add(routeBoxR);
    mountSurfaceDecal('route_display_rear', routeBoxR, decalRouteRear, [0.54 * S, 0.19 * S], { face: '-z', surfaceOffset: 0.005 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const adBoard = makeMesh(`livery_board_${tag}`, makeRoundedBox(0.032 * S, 0.34 * S, L.length * 0.52, 0.01 * S, 1, 2.5), matTrim);
        adBoard.position.set(sgn * (L.halfW + 0.012 * S), L.midDeckY + midBandH * 0.56, -0.05 * S);
        chassisPivot.add(adBoard);
        mountSurfaceDecal(`livery_decal_${tag}`, adBoard, decalLiverySide, [L.length * 0.49, 0.28 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S });
    }

    // Lower deck structural pillars, panoramic glazing & interior
    const lowerWinH = L.midDeckY - L.lowerBeltY;
    const lowerWinMidY = L.lowerBeltY + lowerWinH * 0.5;
    const pillarZList = [L.halfL - 0.10 * S, L.frontDoorRearZ, L.midDoorFrontZ, L.midDoorRearZ, -L.halfL + 0.10 * S];
    for (const [idx, pz] of pillarZList.entries()) {
        for (const sgn of [-1, 1]) {
            const pMesh = makeMesh(`lower_pillar_${idx}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, lowerWinH + 0.04 * S, 0.14 * S, 0.02 * S, 1, 2.4), matBody);
            pMesh.position.set(sgn * (L.halfW - 0.055 * S), lowerWinMidY, pz);
            chassisPivot.add(pMesh);
        }
    }

    const lowerFrontGlass = makeMesh('lower_front_windshield', makeRoundedBox(L.width - 0.22 * S, lowerWinH - 0.04 * S, 0.04 * S, 0.012 * S, 1, 2.6), matGlass, false);
    lowerFrontGlass.position.set(0, lowerWinMidY, L.halfL - 0.04 * S);
    const lowerRearGlass = makeMesh('lower_rear_window', makeRoundedBox(L.width - 0.30 * S, lowerWinH - 0.12 * S, 0.04 * S, 0.012 * S, 1, 2.6), matGlass, false);
    lowerRearGlass.position.set(0, lowerWinMidY + 0.02 * S, -L.halfL + 0.04 * S);
    chassisPivot.add(lowerFrontGlass, lowerRearGlass);

    // Windshield wipers
    for (const wx of [-0.42 * S, 0.42 * S]) {
        makeStrutBetween(`wiper_arm_${wx > 0 ? 'l' : 'r'}`, [wx, L.lowerBeltY + 0.04 * S, L.halfL + 0.01 * S], [wx + 0.34 * S, L.lowerBeltY + 0.36 * S, L.halfL + 0.02 * S], 0.014 * S, matTrim, { parent: chassisPivot });
    }

    // Left (+X) continuous lower side glazing; Right (-X) glazing between boarding door apertures
    const leftLowerGlass = makeMesh('lower_side_glass_l', makeRoundedBox(0.035 * S, lowerWinH - 0.04 * S, L.length - 0.32 * S, 0.01 * S, 1, 2.5), matGlass, false);
    leftLowerGlass.position.set(L.halfW - 0.045 * S, lowerWinMidY, 0);
    chassisPivot.add(leftLowerGlass);

    const rightGlassSegs = [
        [L.midDoorFrontZ + 0.06 * S, L.frontDoorRearZ - 0.06 * S, 'lower_side_glass_r_fwd'],
        [-L.halfL + 0.16 * S, L.midDoorRearZ - 0.06 * S, 'lower_side_glass_r_aft']
    ];
    for (const [z0, z1, gName] of rightGlassSegs) {
        if (z1 - z0 > 0.18 * S) {
            const gMesh = makeMesh(gName, makeRoundedBox(0.035 * S, lowerWinH - 0.04 * S, z1 - z0, 0.01 * S, 1, 2.5), matGlass, false);
            gMesh.position.set(-L.halfW + 0.045 * S, lowerWinMidY, (z0 + z1) * 0.5);
            chassisPivot.add(gMesh);
        }
    }

    // Curb-side (-X) recessed boarding vestibules & articulated swing doors (door_front_pivot & door_mid_pivot)
    const doorSpecs = [
        { name: 'door_front', zFront: L.frontDoorFrontZ, zRear: L.frontDoorRearZ },
        { name: 'door_mid', zFront: L.midDoorFrontZ, zRear: L.midDoorRearZ }
    ];
    for (const ds of doorSpecs) {
        const dW = Math.max(0.56 * S, ds.zFront - ds.zRear);
        const dH = L.midDeckY - L.lowerFloorY - 0.06 * S;
        const dMidY = L.lowerFloorY + dH * 0.5 + 0.02 * S;
        const dMidZ = (ds.zFront + ds.zRear) * 0.5;

        const jamb = makeMesh(`${ds.name}_vestibule`, makeRecessedPanel(0.24 * S, dH, dW, 0.04 * S, 0.19 * S, 0.01 * S, { upAxis: '-x' }), matInterior);
        jamb.position.set(-L.halfW + 0.11 * S, dMidY, dMidZ);
        const stepSill = makeMesh(`${ds.name}_step`, makeRoundedBox(0.22 * S, 0.05 * S, dW - 0.06 * S, 0.01 * S, 1, 2.4), matHandrail);
        stepSill.position.set(-L.halfW + 0.12 * S, L.lowerFloorY + 0.01 * S, dMidZ);
        chassisPivot.add(jamb, stepSill);

        const dPivot = markNamedPart(mountPivotAtLocal(`${ds.name}_pivot`, chassisPivot, [-L.halfW - 0.01 * S, dMidY, ds.zFront - 0.02 * S], {
            role: 'vehicle_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 82] }, defaultOpenRatio: openAmount
        }));
        const dOffset = makeOffsetGroup(dPivot, `${ds.name}_offset`, { rot: [0, openAmount * 1.24, 0] });

        const lowerLeafH = dH * 0.44;
        const upperLeafH = dH * 0.50;
        const leafLower = makeMesh(`${ds.name}_panel_lower`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, lowerLeafH, dW - 0.04 * S, 0.014 * S, 2, 2.5)), matBody);
        leafLower.position.set(0.02 * S, -dH * 0.5 + lowerLeafH * 0.5 + 0.02 * S, -(dW - 0.04 * S) * 0.5);
        const leafFrame = makeMesh(`${ds.name}_frame_upper`, makeRecessedPanel(0.06 * S, upperLeafH, dW - 0.04 * S, 0.055 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
        leafFrame.position.set(0.02 * S, dH * 0.5 - upperLeafH * 0.5 - 0.02 * S, -(dW - 0.04 * S) * 0.5);
        const leafGlass = makeMesh(`${ds.name}_glass`, makeRoundedBox(0.024 * S, upperLeafH - 0.09 * S, dW - 0.14 * S, 0.006 * S, 1, 2.4), matGlass, false);
        leafGlass.position.set(0.02 * S, dH * 0.5 - upperLeafH * 0.5 - 0.02 * S, -(dW - 0.04 * S) * 0.5);
        const leafHandle = makeMesh(`${ds.name}_handle`, makeRoundedBox(0.035 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.4), matChrome);
        leafHandle.position.set(-0.022 * S, -0.04 * S, -(dW - 0.16 * S));
        dOffset.add(leafLower, leafFrame, leafGlass, leafHandle);
    }

    // Tall bus wing mirrors on tubular brackets
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mX = sgn * (L.halfW + 0.22 * S);
        const mY = L.lowerBeltY + 0.56 * S;
        const mZ = L.halfL + 0.12 * S;
        makeStrutBetween(`mirror_arm_top_${tag}`, [sgn * (L.halfW - 0.02 * S), mY + 0.16 * S, L.halfL - 0.06 * S], [mX, mY + 0.12 * S, mZ], 0.018 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`mirror_arm_bot_${tag}`, [sgn * (L.halfW - 0.02 * S), mY - 0.18 * S, L.halfL - 0.06 * S], [mX, mY - 0.12 * S, mZ], 0.018 * S, matTrim, { parent: chassisPivot });
        const mHead = makeMesh(`side_mirror_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.34 * S, 0.14 * S, 0.022 * S, 2, 2.4)), matTrim);
        mHead.position.set(mX, mY, mZ);
        const mGlass = makeMesh(`side_mirror_glass_${tag}`, makeRoundedBox(0.02 * S, 0.28 * S, 0.10 * S, 0.006 * S, 1, 2.4), matChrome);
        mGlass.position.set(mX, mY, mZ - 0.066 * S);
        chassisPivot.add(mHead, mGlass);
    }

    // Lower deck floor, driver cockpit, seats, handrails & rear staircase
    const lowerFloor = makeMesh('lower_deck_floor', makeRoundedBox(L.width - 0.16 * S, 0.08 * S, L.length - 0.20 * S, 0.015 * S, 1, 2.4), matInterior);
    lowerFloor.position.set(0, L.lowerFloorY, 0);
    chassisPivot.add(lowerFloor);

    const driverX = 0.56 * S;
    const driverZ = L.halfL - 0.78 * S;
    const dashConsole = makeMesh('driver_dashboard', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.38 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matTrim);
    dashConsole.position.set(driverX - 0.04 * S, L.lowerBeltY - 0.12 * S, L.halfL - 0.28 * S);
    chassisPivot.add(dashConsole);
    mountSurfaceDecal('driver_dash_gauges', dashConsole, decalDash, [0.74 * S, 0.19 * S], { face: '-z', surfaceOffset: 0.005 * S });

    const steerWheel = makeMesh('steering_wheel', new THREE.TorusGeometry(0.18 * S, 0.024 * S, 8, 16), matTrim);
    steerWheel.rotation.x = Math.PI * 0.28;
    steerWheel.position.set(driverX, L.lowerBeltY - 0.02 * S, L.halfL - 0.50 * S);
    makeStrutBetween('steering_column', [driverX, L.lowerBeltY - 0.24 * S, L.halfL - 0.34 * S], [driverX, L.lowerBeltY - 0.02 * S, L.halfL - 0.50 * S], 0.028 * S, matChrome, { parent: chassisPivot });

    const driverSeatBase = makeMesh('driver_seat_cushion', makeRoundedBox(0.46 * S, 0.12 * S, 0.44 * S, 0.03 * S, 1, 2.5), matSeat);
    driverSeatBase.position.set(driverX, L.lowerFloorY + 0.36 * S, driverZ);
    const driverSeatBack = makeMesh('driver_seat_back', makeRoundedBox(0.44 * S, 0.56 * S, 0.11 * S, 0.03 * S, 1, 2.5), matSeat);
    driverSeatBack.position.set(driverX, L.lowerFloorY + 0.66 * S, driverZ - 0.18 * S);
    chassisPivot.add(steerWheel, driverSeatBase, driverSeatBack);

    const seatGeoCushion = makeRoundedBox(0.68 * S, 0.11 * S, 0.42 * S, 0.028 * S, 1, 2.4);
    const seatGeoBack = makeRoundedBox(0.68 * S, 0.48 * S, 0.095 * S, 0.024 * S, 1, 2.4);
    for (let r = 0; r < 4; r++) {
        const sz = (1.35 - r * 1.15) * S;
        for (const sgn of [-1, 1]) {
            if (sgn < 0 && sz > L.midDoorRearZ - 0.15 * S && sz < L.midDoorFrontZ + 0.15 * S) continue;
            const sx = sgn * (L.halfW - 0.46 * S);
            const cMesh = makeMesh(`lower_seat_c_${r}_${sgn > 0 ? 'l' : 'r'}`, seatGeoCushion, matSeat);
            cMesh.position.set(sx, L.lowerFloorY + 0.34 * S, sz);
            const bMesh = makeMesh(`lower_seat_b_${r}_${sgn > 0 ? 'l' : 'r'}`, seatGeoBack, matSeat);
            bMesh.position.set(sx, L.lowerFloorY + 0.60 * S, sz - 0.17 * S);
            chassisPivot.add(cMesh, bMesh);
        }
        makeStrutBetween(`lower_pole_${r}`, [0.24 * S, L.lowerFloorY + 0.02 * S, sz], [0.24 * S, L.midDeckY + 0.02 * S, sz], 0.020 * S, matHandrail, { parent: chassisPivot });
    }

    const stairCore = makeMesh('internal_staircase', makeRoundedBox(0.62 * S, L.midDeckY - L.lowerFloorY, 1.10 * S, 0.03 * S, 1, 2.4), matInterior);
    stairCore.position.set(L.halfW - 0.44 * S, (L.lowerFloorY + L.midDeckY) * 0.5, -L.halfL + 1.05 * S);
    chassisPivot.add(stairCore);

    // Upper deck floor & passenger seats
    const upperFloor = makeMesh('upper_deck_floor', makeRoundedBox(L.width - 0.16 * S, 0.08 * S, L.length - 0.20 * S, 0.015 * S, 1, 2.4), matInterior);
    upperFloor.position.set(0, L.upperFloorY, 0);
    chassisPivot.add(upperFloor);

    for (let r = 0; r < 5; r++) {
        const sz = (L.halfL - 1.05 * S) - r * ((L.length - 2.1 * S) / 4);
        for (const sgn of [-1, 1]) {
            const sx = sgn * (L.halfW - 0.46 * S);
            const cMesh = makeMesh(`upper_seat_c_${r}_${sgn > 0 ? 'l' : 'r'}`, seatGeoCushion, matSeat);
            cMesh.position.set(sx, L.upperFloorY + 0.34 * S, sz);
            const bMesh = makeMesh(`upper_seat_b_${r}_${sgn > 0 ? 'l' : 'r'}`, seatGeoBack, matSeat);
            bMesh.position.set(sx, L.upperFloorY + 0.60 * S, sz - 0.17 * S);
            chassisPivot.add(cMesh, bMesh);
        }
    }
    seatGeoCushion.dispose();
    seatGeoBack.dispose();

    // Upper deck superstructure: enclosed roof + HVAC vs. open-top sightseeing rails + wind deflector
    const upperWinH = L.roofY - L.upperBeltY;
    const upperWinMidY = L.upperBeltY + upperWinH * 0.5;
    if (!openTopDeck) {
        const upperPillarCount = 6;
        for (let i = 0; i < upperPillarCount; i++) {
            const pz = -L.halfL + 0.12 * S + (i / (upperPillarCount - 1)) * (L.length - 0.24 * S);
            for (const sgn of [-1, 1]) {
                const upPillar = makeMesh(`upper_pillar_${i}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, upperWinH + 0.04 * S, 0.12 * S, 0.018 * S, 1, 2.4), matBody);
                upPillar.position.set(sgn * (L.halfW - 0.055 * S), upperWinMidY, pz);
                chassisPivot.add(upPillar);
            }
        }
        const upFrontGlass = makeMesh('upper_front_windshield', makeRoundedBox(L.width - 0.20 * S, upperWinH - 0.06 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlass, false);
        upFrontGlass.position.set(0, upperWinMidY, L.halfL - 0.04 * S);
        const upRearGlass = makeMesh('upper_rear_window', makeRoundedBox(L.width - 0.26 * S, upperWinH - 0.10 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlass, false);
        upRearGlass.position.set(0, upperWinMidY, -L.halfL + 0.04 * S);
        chassisPivot.add(upFrontGlass, upRearGlass);

        for (const sgn of [-1, 1]) {
            const upSideGlass = makeMesh(`upper_side_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.035 * S, upperWinH - 0.06 * S, L.length - 0.28 * S, 0.01 * S, 1, 2.5), matGlass, false);
            upSideGlass.position.set(sgn * (L.halfW - 0.045 * S), upperWinMidY, 0);
            chassisPivot.add(upSideGlass);
        }

        const roofShell = markNamedPart(makeMesh('bus_roof_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.02 * S, 0.22 * S, L.length + 0.02 * S, 0.075 * S, 2, 2.2)), matBody));
        roofShell.position.set(0, L.roofY + 0.08 * S, 0);
        const cabinStrip = makeMesh('upper_cabin_light_strip', makeRoundedBox(0.28 * S, 0.03 * S, L.length * 0.72, 0.008 * S, 1, 2.5), matCabinLamp, false);
        cabinStrip.position.set(0, L.roofY - 0.04 * S, 0);
        chassisPivot.add(roofShell, cabinStrip);

        for (const [idx, acZ] of [L.length * 0.14, -L.length * 0.18].entries()) {
            const acPod = makeMesh(`roof_hvac_pod_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.22 * S, 1.24 * S, 0.05 * S, 2, 2.3)), matStripe);
            acPod.position.set(0, L.roofY + 0.25 * S, acZ);
            const acVent = makeMesh(`roof_hvac_vent_${idx}`, makeRecessedPanel(1.06 * S, 0.05 * S, 0.86 * S, 0.04 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
            acVent.position.set(0, L.roofY + 0.36 * S, acZ);
            chassisPivot.add(acPod, acVent);
        }

        // Corner roof clearance markers & high-mount rear brake lamp
        for (const sgn of [-1, 1]) {
            const fMark = makeMesh(`roof_marker_f_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.05 * S, 0.01 * S, 1, 2.5), matAmberLight, false);
            fMark.position.set(sgn * (L.halfW - 0.18 * S), L.roofY + 0.10 * S, L.halfL + 0.015 * S);
            const rMark = makeMesh(`roof_marker_r_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTailLight, false);
            rMark.position.set(sgn * (L.halfW - 0.18 * S), L.roofY + 0.10 * S, -L.halfL - 0.015 * S);
            chassisPivot.add(fMark, rMark);
        }
        const highBrake = makeMesh('rear_high_brake_light', makeRoundedBox(0.56 * S, 0.06 * S, 0.04 * S, 0.01 * S, 1, 2.5), matTailLight, false);
        highBrake.position.set(0, L.roofY + 0.08 * S, -L.halfL - 0.016 * S);
        chassisPivot.add(highBrake);

        // Hero asymmetric rooftop transit antenna on +X aft roof
        const antBase = makeMesh('roof_antenna_base', makeRoundedBox(0.10 * S, 0.06 * S, 0.14 * S, 0.015 * S, 1, 2.4), matTrim);
        antBase.position.set(0.66 * S, L.roofY + 0.19 * S, -L.halfL + 0.62 * S);
        chassisPivot.add(antBase);
        makeStrutBetween('roof_antenna_whip', [0.66 * S, L.roofY + 0.21 * S, -L.halfL + 0.62 * S], [0.66 * S, L.roofY + 0.72 * S, -L.halfL + 0.44 * S], [0.012 * S, 0.005 * S], matTrim, { parent: chassisPivot });
    } else {
        // Open-top sightseeing tour deck: swept glass wind deflector + chrome safety guardrails
        const windDeflector = markNamedPart(makeMesh('open_top_wind_deflector', makeRoundedBox(L.width - 0.14 * S, 0.52 * S, 0.045 * S, 0.016 * S, 1, 2.4), matGlass, false));
        windDeflector.rotation.x = -0.34;
        windDeflector.position.set(0, L.upperBeltY + 0.22 * S, L.halfL - 0.14 * S);
        const deflectorTrim = makeMesh('open_top_deflector_trim', makeRoundedBox(L.width - 0.10 * S, 0.055 * S, 0.07 * S, 0.014 * S, 1, 2.4), matChrome);
        deflectorTrim.position.set(0, L.upperBeltY + 0.02 * S, L.halfL - 0.06 * S);
        chassisPivot.add(windDeflector, deflectorTrim);

        const railTopY = L.upperBeltY + 0.44 * S;
        const railMidY = L.upperBeltY + 0.24 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.halfW - 0.06 * S);
            makeStrutBetween(`tour_rail_top_${tag}`, [rx, railTopY, L.halfL - 0.24 * S], [rx, railTopY, -L.halfL + 0.08 * S], 0.020 * S, matChrome, { parent: chassisPivot });
            makeStrutBetween(`tour_rail_mid_${tag}`, [rx, railMidY, L.halfL - 0.24 * S], [rx, railMidY, -L.halfL + 0.08 * S], 0.015 * S, matChrome, { parent: chassisPivot });
            for (let i = 0; i < 6; i++) {
                const pz = -L.halfL + 0.08 * S + (i / 5) * (L.length - 0.34 * S);
                makeStrutBetween(`tour_post_${tag}_${i}`, [rx, L.upperBeltY - 0.02 * S, pz], [rx, railTopY, pz], 0.018 * S, matChrome, { parent: chassisPivot });
            }
        }
        makeStrutBetween('tour_rail_rear_top', [-L.halfW + 0.06 * S, railTopY, -L.halfL + 0.08 * S], [L.halfW - 0.06 * S, railTopY, -L.halfL + 0.08 * S], 0.020 * S, matChrome, { parent: chassisPivot });
        makeStrutBetween('tour_rail_rear_mid', [-L.halfW + 0.06 * S, railMidY, -L.halfL + 0.08 * S], [L.halfW - 0.06 * S, railMidY, -L.halfL + 0.08 * S], 0.015 * S, matChrome, { parent: chassisPivot });

        // Asymmetric tour-guide flag/audio mast on +X front corner
        makeStrutBetween('tour_audio_mast', [L.halfW - 0.14 * S, L.upperBeltY - 0.02 * S, L.halfL - 0.32 * S], [L.halfW - 0.14 * S, L.upperBeltY + 0.88 * S, L.halfL - 0.32 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        const tourBeacon = makeMesh('tour_audio_beacon', makeRoundedBox(0.12 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.4), matAmberLight, false);
        tourBeacon.position.set(L.halfW - 0.14 * S, L.upperBeltY + 0.90 * S, L.halfL - 0.32 * S);
        chassisPivot.add(tourBeacon);
    }

    // Axles, fender flares & steerable/rolling wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.036 * S, 6, lodSeg(14, 10), Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Sockets, high-capacity passenger seat arrays & physics collider
    addSocket('driver_seat', chassisPivot, [driverX, L.lowerFloorY + 0.42 * S, driverZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocketArray({
        baseName: 'passenger_seat_lower',
        parentNode: chassisPivot,
        origin: [-(L.halfW - 0.46 * S), L.lowerFloorY + 0.40 * S, -2.10 * S],
        step: [2 * (L.halfW - 0.46 * S), 0, 1.15 * S],
        counts: [2, 1, 4],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Lower deck passenger seating rows'
    });
    addSocketArray({
        baseName: 'passenger_seat_upper',
        parentNode: chassisPivot,
        origin: [-(L.halfW - 0.46 * S), L.upperFloorY + 0.40 * S, -(L.halfL - 1.05 * S)],
        step: [2 * (L.halfW - 0.46 * S), 0, (L.length - 2.1 * S) / 4],
        counts: [2, 1, 5],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Upper deck passenger seating rows'
    });

    addAutoCollider(chassisPivot, { name: 'col_bus_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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