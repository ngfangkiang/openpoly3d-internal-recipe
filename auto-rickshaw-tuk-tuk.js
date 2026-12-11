// Asset: auto_rickshaw_tuk_tuk | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 3-wheeled stylized hero auto rickshaw (tuk tuk) with steerable front fork, recessed rear wheel wells,
// sculpted passenger bench, switchable canopy styles, optional roof cargo rack, and localized night signage.

export const meta = {
    id: 'auto_rickshaw_tuk_tuk',
    name: 'Auto Rickshaw Tuk Tuk',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'passenger_transport', 'openable_hatch'],
    sceneTags: ['vehicle', 'tuk_tuk', 'auto_rickshaw', 'three_wheeler', 'southeast_asia', 'urban_transit'],
    region: ['southeast_asia', 'south_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bangkok_cobalt', options: ['bangkok_cobalt', 'mumbai_gold', 'emerald_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.76, min: 2.52, max: 3.06, step: 0.09 },
        canopyStyle: { type: 'select', group: 'structure', default: 'canvas_arched', options: ['canvas_arched', 'hardtop_visor', 'open_frame'] },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bangkok Cobalt',
            values: { colorway: 'bangkok_cobalt', accentColor: '', bodyLength: 2.76, canopyStyle: 'canvas_arched', hasRoofRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Air',
            values: { colorway: 'mumbai_gold', accentColor: '', bodyLength: 2.52, canopyStyle: 'open_frame', hasRoofRack: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Hardtop Cargo',
            values: { colorway: 'emerald_express', accentColor: '#FF9E2C', bodyLength: 3.06, canopyStyle: 'hardtop_visor', hasRoofRack: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Market Taxi',
            values: { colorway: 'bangkok_cobalt', accentColor: '#00E5FF', bodyLength: 2.85, canopyStyle: 'canvas_arched', hasRoofRack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mumbai Visor Express',
            values: { colorway: 'mumbai_gold', accentColor: '#FF3B6B', bodyLength: 2.67, canopyStyle: 'hardtop_visor', hasRoofRack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['thai_street_food_cart', 'tropical_scooter_taxi', 'night_market_lantern_stall', 'urban_asphalt_street_6m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bangkok_cobalt', 'mumbai_gold', 'emerald_express'], 'bangkok_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 2.52, 3.06, 2.76);
    const canopyStyle = pick(options.canopyStyle, ['canvas_arched', 'hardtop_visor', 'open_frame'], 'canvas_arched');
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, canopyStyle, hasRoofRack, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bangkok_cobalt: {
            body: '#2458B8', secondary: '#E8B931', canopy: '#1E3A78',
            seat: '#B8333D', trim: '#262B34', rim: '#C8D2DC', caliper: '#E63946',
            sign: '#FFE066', light: '#FFF2C2', stripe: '#F4C430'
        },
        mumbai_gold: {
            body: '#E5A924', secondary: '#22262E', canopy: '#2B303A',
            seat: '#6E3B26', trim: '#22262E', rim: '#B8C4D0', caliper: '#D9483B',
            sign: '#FFB703', light: '#FFE8A3', stripe: '#22262E'
        },
        emerald_express: {
            body: '#247A4C', secondary: '#F2C14E', canopy: '#1A5236',
            seat: '#9E3232', trim: '#232830', rim: '#D4A24C', caliper: '#F26419',
            sign: '#64DFDF', light: '#FFF4D2', stripe: '#F2C14E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bangkok_cobalt;
    const signHex = resolveHex(accentColor, pal.sign);

    const len = bodyLength * S;
    const L = strictLayout({
        S,
        length: len,
        width: 1.44 * S,
        groundClearance: 0.23 * S,
        beltlineY: 0.86 * S,
        roofY: 1.80 * S,
        rWheel: 0.28 * S,
        tireW: 0.16 * S,
        frontAxleZ: len * 0.365,
        rearAxleZ: -len * 0.305,
        rearTrackHalfW: 0.62 * S,
        rearTubLen: len * 0.56,
        rearTubCenterZ: -len * 0.22,
        frontCowlZ: len * 0.30,
        windshieldBotY: 0.92 * S,
        windshieldTopY: 1.72 * S,
        windshieldTopZ: len * 0.16,
        rearPillarZ: -len * 0.44,
        midPillarZ: -len * 0.04,
        driverSeatZ: len * 0.05,
        benchSeatZ: -len * 0.27,
        rHeadlight: 0.115 * S,
        rTailLight: 0.055 * S,
        rGauge: 0.068 * S,
        rMuffler: 0.058 * S
    });

    const matBody = makeMat('mat_tuktuk_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.72
    });
    const matSecondary = makeMat('mat_tuktuk_secondary', 'primary_surface', {
        color: pal.secondary, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matCanopy = makeMat('mat_tuktuk_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSeat = makeMat('mat_tuktuk_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.62, metalness: 0.04, microKind: 'leather'
    });
    const matTrim = makeMat('mat_tuktuk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_tuktuk_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_tuktuk_steel', 'metal_hardware', {
        color: '#5C6572', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_tuktuk_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBasket = makeMat('mat_tuktuk_basket', 'wood_natural', {
        color: '#B5834C', roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matParcel = makeMat('mat_tuktuk_parcel', 'cloth_accent', {
        color: '#D96B43', roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matTire = makeMat('mat_tuktuk_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tuktuk_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tuktuk_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_tuktuk_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_tuktuk_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tuktuk_headlight', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.light, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matSign = makeMat('mat_tuktuk_sign', 'emissive_core', {
        color: signHex, roughness: 0.16, metalness: 0.04,
        emissive: signHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: signHex, dayEmissiveIntensity: 0.28,
        nightEmissive: signHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_tuktuk_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_tuktuk_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalTaxiSign = makeCanvasDecal('mat_decal_taxi_sign', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6D6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2430';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAXI', w * 0.5, h * 0.48, w * 0.82);
        ctx.fillStyle = '#1E2430';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('TUK TUK', w * 0.5, h * 0.80, w * 0.78);
    }, {
        width: 512, height: 224, roughness: 0.22, metalness: 0.04,
        emissive: signHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: signHex, dayEmissiveIntensity: 0.20,
        nightEmissive: signHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalPlate = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3E3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#202632';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2458B8';
        ctx.fillRect(18, 18, w - 36, 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO TRANSIT', w * 0.5, 42, w * 0.82);
        ctx.fillStyle = '#1A1F28';
        ctx.font = 'bold 84px monospace';
        ctx.fillText('TK-889', w * 0.5, h * 0.65, w * 0.84);
    }, { width: 512, height: 240, roughness: 0.42, metalness: 0.12 });

    const matDecalSpeedo = makeCanvasDecal('mat_decal_speedo', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#181E28';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8E1EA';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = (0.75 + (i / 8) * 1.5) * Math.PI;
            ctx.strokeStyle = i >= 6 ? '#FF4D5A' : '#EEF5FB';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (r * 0.72), cy + Math.sin(ang) * (r * 0.72));
            ctx.lineTo(cx + Math.cos(ang) * (r * 0.88), cy + Math.sin(ang) * (r * 0.88));
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('KM/H', cx, cy + r * 0.52, r * 1.1);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
        emissive: '#64DFDF', emissiveIntensity: nightMode ? 0.95 : 0.10,
        dayEmissive: '#64DFDF', dayEmissiveIntensity: 0.10,
        nightEmissive: '#64DFDF', nightEmissiveIntensity: 0.95
    });

    const matDecalSideLivery = makeCanvasDecal('mat_decal_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.22, w, h * 0.24);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, h * 0.52, w, h * 0.10);
        ctx.fillStyle = '#1C222D';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXPRESS 07', w * 0.5, h * 0.82, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bangkok_cobalt;
        const sx = rHex(applied.accentColor, p.sign);
        if (matByName.mat_tuktuk_body) matByName.mat_tuktuk_body.color.set(p.body);
        if (matByName.mat_tuktuk_secondary) matByName.mat_tuktuk_secondary.color.set(p.secondary);
        if (matByName.mat_tuktuk_canopy) matByName.mat_tuktuk_canopy.color.set(p.canopy);
        if (matByName.mat_tuktuk_seat) matByName.mat_tuktuk_seat.color.set(p.seat);
        if (matByName.mat_tuktuk_rim) matByName.mat_tuktuk_rim.color.set(p.rim);
        if (matByName.mat_tuktuk_caliper) matByName.mat_tuktuk_caliper.color.set(p.caliper);
        if (matByName.mat_tuktuk_sign) {
            matByName.mat_tuktuk_sign.color.set(sx);
            setDayEmissive(matByName.mat_tuktuk_sign, sx, 0.28);
            setNightEmissive(matByName.mat_tuktuk_sign, sx, 1.55);
        }
        if (matByName.mat_decal_taxi_sign) {
            setDayEmissive(matByName.mat_decal_taxi_sign, sx, 0.20);
            setNightEmissive(matByName.mat_decal_taxi_sign, sx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Rear Lower Tub with Carved Wheel Arches + Step-Through Floorpan
    const rearTubGeo = makeWheelWellChassis({
        length: L.rearTubLen,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodLength: 0.08 * S,
        trunkLength: 0.16 * S,
        hoodSlopeDrop: 0.02 * S,
        trunkSlopeDrop: 0.04 * S,
        cockpitCutout: { zRear: -L.rearTubLen * 0.34, zFront: L.rearTubLen * 0.48, floorY: L.groundClearance + 0.11 * S },
        axles: [{ z: L.rearAxleZ - L.rearTubCenterZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }]
    });
    const rearTub = markNamedPart(makeMesh('tuktuk_rear_tub', rearTubGeo, matBody));
    rearTub.position.set(0, 0, L.rearTubCenterZ);
    chassisPivot.add(rearTub);
    rearTubGeo.dispose();

    const floorDeck = markNamedPart(makeMesh(
        'driver_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.10 * S, L.length * 0.44, 0.022 * S, 2, 2.4)),
        matTrim
    ));
    floorDeck.position.set(0, L.groundClearance + 0.05 * S, L.length * 0.12);
    chassisPivot.add(floorDeck);

    const floorMat = makeMesh(
        'passenger_floor_mat',
        makeRoundedBox(L.width * 0.72, 0.024 * S, L.length * 0.30, 0.008 * S, 1, 2.6),
        matSteel
    );
    floorMat.position.set(0, L.groundClearance + 0.112 * S, -L.length * 0.05);
    chassisPivot.add(floorMat);

    // Sculpted side sills & accent trim strips
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = makeMesh(
            `side_step_sill_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, L.length * 0.40, 0.02 * S, 2, 2.4)),
            matSecondary
        );
        sill.position.set(sgn * (L.width * 0.44), L.groundClearance + 0.065 * S, L.length * 0.09);
        chassisPivot.add(sill);

        const flankPanel = makeMesh(
            `rear_flank_accent_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.24 * S, L.rearTubLen * 0.66, 0.012 * S, 2, 2.4)),
            matSecondary
        );
        flankPanel.position.set(sgn * (L.width * 0.50 + 0.008 * S), L.beltlineY - 0.16 * S, L.rearTubCenterZ - 0.02 * S);
        chassisPivot.add(flankPanel);

        mountSurfaceDecal(`side_livery_${tag}`, flankPanel, matDecalSideLivery, [0.46 * S, 0.19 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });
    }

    // 2. Iconic Sculpted Front Nose Cowl, Bull-Bar Bumper & Cyclops Headlamp
    const noseLower = markNamedPart(makeMesh(
        'front_nose_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.56 * S, 0.44 * S, 0.085 * S, 3, 2.35, 0.84)),
        matBody
    ));
    noseLower.position.set(0, L.groundClearance + 0.34 * S, L.frontCowlZ);
    chassisPivot.add(noseLower);

    const noseApron = makeMesh(
        'front_nose_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.52, 0.38 * S, 0.12 * S, 0.032 * S, 2, 2.3)),
        matSecondary
    );
    noseApron.position.set(0, L.groundClearance + 0.38 * S, L.frontCowlZ + 0.19 * S);
    chassisPivot.add(noseApron);

    const noseGrille = makeMesh(
        'front_vent_grille',
        makeRecessedPanel(L.width * 0.38, 0.16 * S, 0.06 * S, 0.018 * S, 0.03 * S, 0.006 * S),
        matTrim
    );
    noseGrille.position.set(0, L.groundClearance + 0.19 * S, L.frontCowlZ + 0.21 * S);
    chassisPivot.add(noseGrille);

    // Chrome wrap-around front bull-bar bumper
    const frontBumperGeo = makeTaperedTube([
        [-L.width * 0.44, L.groundClearance + 0.15 * S, L.frontCowlZ + 0.02 * S],
        [-L.width * 0.40, L.groundClearance + 0.14 * S, L.frontCowlZ + 0.36 * S],
        [0, L.groundClearance + 0.14 * S, L.frontCowlZ + 0.44 * S],
        [L.width * 0.40, L.groundClearance + 0.14 * S, L.frontCowlZ + 0.36 * S],
        [L.width * 0.44, L.groundClearance + 0.15 * S, L.frontCowlZ + 0.02 * S]
    ], 0.028 * S, 18, 8);
    const frontBumper = markNamedPart(makeMesh('front_chrome_bumper', frontBumperGeo, matChrome));
    chassisPivot.add(frontBumper);
    frontBumperGeo.dispose();

    // Central round cyclops headlamp + twin amber turn signals
    const hlBezelGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.85, 0], [L.rHeadlight * 1.08, 0.035 * S],
        [L.rHeadlight * 1.06, 0.12 * S], [L.rHeadlight * 0.90, 0.13 * S], [0, 0.13 * S]
    ], 16);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlHousing = markNamedPart(makeMesh('cyclops_headlamp_housing', hlBezelGeo, matChrome));
    hlHousing.position.set(0, L.groundClearance + 0.46 * S, L.frontCowlZ + 0.22 * S);
    chassisPivot.add(hlHousing);
    hlBezelGeo.dispose();

    const hlLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.88, 0], [L.rHeadlight * 0.84, 0.028 * S], [0, 0.044 * S]
    ], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('cyclops_headlamp_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, L.groundClearance + 0.46 * S, L.frontCowlZ + 0.342 * S);
    chassisPivot.add(hlLens);
    hlLensGeo.dispose();

    const blinkGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.046 * S, 0.045 * S], [0.036 * S, 0.072 * S], [0, 0.08 * S]
    ], 10);
    blinkGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const blink = makeMesh(`front_blinker_${tag}`, blinkGeo, matAmber, false);
        blink.position.set(sgn * 0.34 * S, L.groundClearance + 0.47 * S, L.frontCowlZ + 0.22 * S);
        chassisPivot.add(blink);
    }
    blinkGeo.dispose();

    // 3. Windshield Frame, Glass, Wiper & Side Mirrors
    const wsHalfW = L.width * 0.40;
    const wsTopHalfW = L.width * 0.36;
    const wsBotZ = L.frontCowlZ + 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `a_pillar_${tag}`,
            [sgn * wsHalfW, L.windshieldBotY - 0.14 * S, wsBotZ],
            [sgn * wsTopHalfW, L.windshieldTopY + 0.04 * S, L.windshieldTopZ],
            0.024 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S }
        );
        // Side mirrors mounted on A-pillars
        makeStrutBetween(
            `mirror_arm_${tag}`,
            [sgn * (wsHalfW - 0.01 * S), L.windshieldBotY + 0.26 * S, (wsBotZ + L.windshieldTopZ) * 0.56],
            [sgn * (wsHalfW + 0.14 * S), L.windshieldBotY + 0.30 * S, (wsBotZ + L.windshieldTopZ) * 0.58],
            0.012 * S, matChrome, { parent: chassisPivot, embed: 0.01 * S }
        );
        const mirrorCap = makeMesh(
            `side_mirror_${tag}`,
            makeRoundedBox(0.11 * S, 0.14 * S, 0.045 * S, 0.016 * S, 2, 2.4),
            matTrim
        );
        mirrorCap.position.set(sgn * (wsHalfW + 0.17 * S), L.windshieldBotY + 0.31 * S, (wsBotZ + L.windshieldTopZ) * 0.58);
        chassisPivot.add(mirrorCap);
    }
    makeStrutBetween(
        'windshield_top_bar',
        [-wsTopHalfW - 0.02 * S, L.windshieldTopY + 0.02 * S, L.windshieldTopZ],
        [wsTopHalfW + 0.02 * S, L.windshieldTopY + 0.02 * S, L.windshieldTopZ],
        0.024 * S, matChrome, { parent: chassisPivot }
    );
    makeStrutBetween(
        'windshield_bot_bar',
        [-wsHalfW, L.windshieldBotY - 0.02 * S, wsBotZ],
        [wsHalfW, L.windshieldBotY - 0.02 * S, wsBotZ],
        0.024 * S, matChrome, { parent: chassisPivot }
    );

    const wsDz = wsBotZ - L.windshieldTopZ;
    const wsDy = L.windshieldTopY - L.windshieldBotY;
    const wsSlopeLen = Math.hypot(wsDz, wsDy);
    const wsTiltX = -Math.atan2(wsDz, wsDy);
    const windshieldGlass = markNamedPart(makeMesh(
        'windshield_glass',
        makeRoundedBox(wsHalfW * 1.88, wsSlopeLen * 0.96, 0.018 * S, 0.006 * S, 1, 2.6),
        matGlass, false
    ));
    windshieldGlass.position.set(0, (L.windshieldBotY + L.windshieldTopY) * 0.5, (wsBotZ + L.windshieldTopZ) * 0.5);
    windshieldGlass.rotation.x = wsTiltX;
    chassisPivot.add(windshieldGlass);

    const wiperBlade = makeMesh('windshield_wiper', makeRoundedBox(0.024 * S, 0.34 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTrim);
    wiperBlade.position.set(0.06 * S, L.windshieldBotY + 0.17 * S, wsBotZ - 0.04 * S);
    wiperBlade.rotation.set(wsTiltX, 0, -0.35);
    chassisPivot.add(wiperBlade);

    // 4. Driver Cockpit: Dashboard, Speedometer Dial, Asymmetric Fare Meter, Driver Seat
    const dashHousing = markNamedPart(makeMesh(
        'driver_dash_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.68, 0.16 * S, 0.24 * S, 0.026 * S, 2, 2.4)),
        matTrim
    ));
    dashHousing.position.set(0, L.beltlineY - 0.02 * S, L.frontCowlZ - 0.16 * S);
    chassisPivot.add(dashHousing);

    const speedoPodGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.06 * S], [L.rGauge * 1.0, 0.068 * S], [0, 0.068 * S]
    ], 16);
    const speedoPod = makeMesh('speedometer_pod', speedoPodGeo, matChrome);
    speedoPod.position.set(0, L.beltlineY + 0.055 * S, L.frontCowlZ - 0.17 * S);
    speedoPod.rotation.x = -0.52;
    chassisPivot.add(speedoPod);
    speedoPodGeo.dispose();

    mountSurfaceDecal('speedometer_dial_decal', speedoPod, matDecalSpeedo, [L.rGauge * 1.80, L.rGauge * 1.80], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S
    });

    // Asymmetric hero detail #1: Left-side fare meter box + brass horn
    const fareMeter = markNamedPart(makeMesh(
        'taxi_fare_meter',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.10 * S, 0.016 * S, 2, 2.4)),
        matSecondary
    ));
    fareMeter.position.set(0.28 * S, L.beltlineY + 0.10 * S, L.frontCowlZ - 0.16 * S);
    fareMeter.rotation.y = -0.22;
    chassisPivot.add(fareMeter);

    const meterLed = makeMesh('fare_meter_display', makeRoundedBox(0.11 * S, 0.048 * S, 0.016 * S, 0.004 * S, 1, 2.8), matSign, false);
    meterLed.position.set(0.28 * S, L.beltlineY + 0.105 * S, L.frontCowlZ - 0.212 * S);
    meterLed.rotation.y = -0.22;
    chassisPivot.add(meterLed);

    // Driver pedestal seat + backrest
    const driverPedestal = makeMesh('driver_seat_pedestal', makeRoundedBox(0.38 * S, 0.28 * S, 0.34 * S, 0.03 * S, 2, 2.4), matTrim);
    driverPedestal.position.set(0, L.groundClearance + 0.22 * S, L.driverSeatZ);
    const driverCushion = markNamedPart(makeMesh(
        'driver_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.40 * S, 0.04 * S, 2, 2.2)),
        matSeat
    ));
    driverCushion.position.set(0, L.groundClearance + 0.40 * S, L.driverSeatZ);
    const driverBack = makeMesh(
        'driver_seat_backrest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.36 * S, 0.10 * S, 0.035 * S, 2, 2.2)),
        matSeat
    );
    driverBack.position.set(0, L.groundClearance + 0.60 * S, L.driverSeatZ - 0.18 * S);
    driverBack.rotation.x = -0.14;
    chassisPivot.add(driverPedestal, driverCushion, driverBack);

    // 5. Passenger Cabin: Tufted Rear Bench Seat, Armrests & Chrome Side Guard Rails
    const benchBase = makeMesh('passenger_bench_base', makeRoundedBox(L.width * 0.84, 0.28 * S, 0.46 * S, 0.03 * S, 2, 2.4), matTrim);
    benchBase.position.set(0, L.groundClearance + 0.24 * S, L.benchSeatZ);
    const benchCushion = markNamedPart(makeMesh(
        'passenger_bench_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.13 * S, 0.48 * S, 0.045 * S, 2, 2.2)),
        matSeat
    ));
    benchCushion.position.set(0, L.groundClearance + 0.43 * S, L.benchSeatZ + 0.02 * S);
    const benchBack = markNamedPart(makeMesh(
        'passenger_bench_backrest',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.54 * S, 0.13 * S, 0.045 * S, 2, 2.2)),
        matSeat
    ));
    benchBack.position.set(0, L.groundClearance + 0.72 * S, L.benchSeatZ - 0.20 * S);
    benchBack.rotation.x = -0.16;
    chassisPivot.add(benchBase, benchCushion, benchBack);

    // Cabin structural B/C pillars & iconic curved side guard rails
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.width * 0.455);
        makeStrutBetween(
            `c_pillar_${tag}`,
            [railX, L.beltlineY - 0.06 * S, L.rearPillarZ],
            [sgn * (L.width * 0.38), L.roofY - 0.06 * S, L.rearPillarZ + 0.06 * S],
            0.022 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            `b_pillar_${tag}`,
            [railX, L.groundClearance + 0.08 * S, L.midPillarZ],
            [sgn * (L.width * 0.39), L.roofY - 0.06 * S, L.midPillarZ],
            0.020 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            `roof_side_rail_${tag}`,
            [sgn * wsTopHalfW, L.windshieldTopY + 0.02 * S, L.windshieldTopZ],
            [sgn * (L.width * 0.38), L.roofY - 0.06 * S, L.rearPillarZ + 0.06 * S],
            0.022 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S }
        );
        const sideGuardGeo = makeTaperedTube([
            [railX, L.groundClearance + 0.36 * S, L.midPillarZ],
            [railX + sgn * 0.03 * S, L.groundClearance + 0.50 * S, L.midPillarZ - 0.14 * S],
            [railX + sgn * 0.02 * S, L.beltlineY - 0.04 * S, L.rearPillarZ + 0.22 * S]
        ], 0.018 * S, 12, 8);
        chassisPivot.add(makeMesh(`passenger_guard_rail_${tag}`, sideGuardGeo, matChrome));
        sideGuardGeo.dispose();
    }
    makeStrutBetween(
        'passenger_grab_bar',
        [-L.width * 0.38, L.roofY - 0.24 * S, L.midPillarZ],
        [L.width * 0.38, L.roofY - 0.24 * S, L.midPillarZ],
        0.016 * S, matChrome, { parent: chassisPivot }
    );

    // 6. Roof Canopy (Structure Knob: canvas_arched | hardtop_visor | open_frame)
    const roofFrontZ = L.windshieldTopZ + 0.10 * S;
    const roofRearZ = L.rearPillarZ - 0.04 * S;
    const roofHalfW = L.width * 0.42;

    if (canopyStyle === 'canvas_arched') {
        const archPts = [
            [-1.0, 0.0], [-0.88, 0.42], [-0.55, 0.84], [0.0, 1.0],
            [0.55, 0.84], [0.88, 0.42], [1.0, 0.0],
            [0.92, -0.08], [0.55, 0.72], [0.0, 0.88], [-0.55, 0.72], [-0.92, -0.08]
        ];
        const canopyGeo = makeLoftSurface(
            [[0, L.roofY - 0.10 * S, roofRearZ], [0, L.roofY - 0.08 * S, (roofRearZ + roofFrontZ) * 0.5], [0, L.roofY - 0.12 * S, roofFrontZ]],
            [
                { t: 0, profile: archPts, scaleX: roofHalfW * 0.96, scaleY: 0.18 * S },
                { t: 0.5, profile: archPts, scaleX: roofHalfW, scaleY: 0.21 * S },
                { t: 1, profile: archPts, scaleX: roofHalfW * 0.92, scaleY: 0.15 * S }
            ],
            { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        chassisPivot.add(markNamedPart(makeMesh('canopy_canvas_roof', canopyGeo, matCanopy)));
        canopyGeo.dispose();

        // Rear canvas valance flap
        const rearFlap = makeMesh(
            'canopy_rear_valance',
            makeRoundedBox(roofHalfW * 1.84, 0.24 * S, 0.036 * S, 0.012 * S, 2, 2.4),
            matCanopy
        );
        rearFlap.position.set(0, L.roofY - 0.18 * S, roofRearZ + 0.04 * S);
        chassisPivot.add(rearFlap);
    } else if (canopyStyle === 'hardtop_visor') {
        const hardtop = markNamedPart(makeMesh(
            'canopy_hardtop_shell',
            bakeConvexEdgeHighlight(makeRoundedBox(roofHalfW * 2.02, 0.14 * S, roofFrontZ - roofRearZ + 0.14 * S, 0.055 * S, 3, 2.3)),
            matSecondary
        ));
        hardtop.position.set(0, L.roofY - 0.01 * S, (roofFrontZ + roofRearZ) * 0.5 + 0.04 * S);
        chassisPivot.add(hardtop);

        const visor = makeMesh(
            'hardtop_sun_visor',
            bakeConvexEdgeHighlight(makeRoundedBox(roofHalfW * 1.88, 0.042 * S, 0.28 * S, 0.014 * S, 2, 2.4)),
            matBody
        );
        visor.position.set(0, L.roofY - 0.05 * S, roofFrontZ + 0.18 * S);
        visor.rotation.x = 0.22;
        chassisPivot.add(visor);
    } else {
        // open_frame: exposed chrome roll hoops + slim front sun visor
        for (const [idx, zRib] of [roofRearZ + 0.06 * S, L.midPillarZ, L.windshieldTopZ].entries()) {
            const hoopGeo = makeTaperedTube([
                [-roofHalfW * 0.92, L.roofY - 0.08 * S, zRib],
                [-roofHalfW * 0.62, L.roofY + 0.03 * S, zRib],
                [0, L.roofY + 0.06 * S, zRib],
                [roofHalfW * 0.62, L.roofY + 0.03 * S, zRib],
                [roofHalfW * 0.92, L.roofY - 0.08 * S, zRib]
            ], 0.020 * S, 12, 8);
            chassisPivot.add(makeMesh(`open_roll_hoop_${idx + 1}`, hoopGeo, matChrome));
            hoopGeo.dispose();
        }
        const openVisor = makeMesh(
            'open_frame_visor',
            bakeConvexEdgeHighlight(makeRoundedBox(roofHalfW * 1.72, 0.038 * S, 0.24 * S, 0.012 * S, 2, 2.4)),
            matSecondary
        );
        openVisor.position.set(0, L.roofY - 0.04 * S, roofFrontZ + 0.08 * S);
        openVisor.rotation.x = 0.18;
        chassisPivot.add(openVisor);
    }

    // Illuminated TAXI roof sign box (localized night accent)
    const signBaseY = canopyStyle === 'open_frame' ? L.roofY + 0.07 * S : L.roofY + 0.11 * S;
    const taxiSignBox = markNamedPart(makeMesh(
        'roof_taxi_sign',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.15 * S, 0.028 * S, 2, 2.4)),
        matSign, false
    ));
    taxiSignBox.position.set(0, signBaseY, L.windshieldTopZ + 0.02 * S);
    chassisPivot.add(taxiSignBox);

    mountSurfaceDecal('roof_taxi_sign_front', taxiSignBox, matDecalTaxiSign, [0.38 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045 * S
    });
    mountSurfaceDecal('roof_taxi_sign_back', taxiSignBox, matDecalTaxiSign, [0.38 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045 * S
    });

    // 7. Optional Roof Luggage Rack & Asymmetric Woven Cargo (Structure Knob: hasRoofRack)
    if (hasRoofRack) {
        const rackY = canopyStyle === 'open_frame' ? L.roofY + 0.08 * S : L.roofY + 0.13 * S;
        const rackW = roofHalfW * 1.56;
        const rackFront = L.midPillarZ + 0.12 * S;
        const rackRear = roofRearZ + 0.12 * S;
        const rackCenterZ = (rackFront + rackRear) * 0.5;
        const rackLen = rackFront - rackRear;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_rail_${tag}`, [sgn * rackW * 0.5, rackY, rackRear], [sgn * rackW * 0.5, rackY, rackFront], 0.015 * S, matChrome, { parent: chassisPivot });
            makeStrutBetween(`rack_foot_f_${tag}`, [sgn * rackW * 0.48, rackY - 0.12 * S, rackFront - 0.06 * S], [sgn * rackW * 0.5, rackY, rackFront - 0.06 * S], 0.013 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S });
            makeStrutBetween(`rack_foot_r_${tag}`, [sgn * rackW * 0.48, rackY - 0.12 * S, rackRear + 0.06 * S], [sgn * rackW * 0.5, rackY, rackRear + 0.06 * S], 0.013 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S });
        }
        for (let i = 0; i < 4; i++) {
            const zBar = rackRear + (rackLen * i) / 3;
            makeStrutBetween(`rack_cross_${i + 1}`, [-rackW * 0.5, rackY - 0.015 * S, zBar], [rackW * 0.5, rackY - 0.015 * S, zBar], 0.012 * S, matChrome, { parent: chassisPivot });
        }

        // Asymmetric hero detail #2: Offset woven cargo basket + rolled parcel on roof rack
        const basket = markNamedPart(makeMesh(
            'roof_woven_basket',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.36 * S, 0.036 * S, 2, 2.3)),
            matBasket
        ));
        basket.position.set(0.16 * S, rackY + 0.11 * S, rackCenterZ - 0.02 * S);
        basket.rotation.y = 0.08;
        chassisPivot.add(basket);

        const rollGeo = makeLatheProfile([
            [0, -0.26 * S], [0.085 * S, -0.26 * S], [0.092 * S, -0.22 * S],
            [0.092 * S, 0.22 * S], [0.085 * S, 0.26 * S], [0, 0.26 * S]
        ], 12);
        rollGeo.rotateX(Math.PI * 0.5);
        const parcelRoll = makeMesh('roof_parcel_roll', rollGeo, matParcel);
        parcelRoll.position.set(-0.24 * S, rackY + 0.085 * S, rackCenterZ + 0.03 * S);
        parcelRoll.rotation.y = -0.10;
        chassisPivot.add(parcelRoll);
        rollGeo.dispose();
    }

    // 8. Back-3/4 Detail: Hinged Rear Engine Hatch, Taillights, License Plate, Chrome Bumper & Asymmetric Muffler
    const rearWallZ = L.rearTubCenterZ - L.rearTubLen * 0.5;
    const engineHatchPivot = markNamedPart(mountPivotAtLocal(
        'engine_hatch_pivot', chassisPivot, [0, L.beltlineY - 0.06 * S, rearWallZ + 0.01 * S],
        { role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-75, 0] } }
    ));
    const hatchPanel = makeMesh(
        'rear_engine_hatch',
        makeRecessedPanel(L.width * 0.56, 0.34 * S, 0.06 * S, 0.026 * S, 0.028 * S, 0.008 * S),
        matSecondary
    );
    hatchPanel.rotation.y = Math.PI;
    hatchPanel.position.set(0, -0.18 * S, -0.015 * S);
    engineHatchPivot.add(hatchPanel);

    mountSurfaceDecal('rear_license_plate', hatchPanel, matDecalPlate, [0.34 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S]
    });

    // Rear chrome bumper + taillights
    const rearBumperGeo = makeTaperedTube([
        [-L.width * 0.46, L.groundClearance + 0.11 * S, rearWallZ + 0.08 * S],
        [-L.width * 0.44, L.groundClearance + 0.11 * S, rearWallZ - 0.11 * S],
        [0, L.groundClearance + 0.11 * S, rearWallZ - 0.14 * S],
        [L.width * 0.44, L.groundClearance + 0.11 * S, rearWallZ - 0.11 * S],
        [L.width * 0.46, L.groundClearance + 0.11 * S, rearWallZ + 0.08 * S]
    ], 0.026 * S, 16, 8);
    chassisPivot.add(markNamedPart(makeMesh('rear_chrome_bumper', rearBumperGeo, matChrome)));
    rearBumperGeo.dispose();

    const tlGeo = makeLatheProfile([
        [0, 0], [L.rTailLight, 0], [L.rTailLight * 1.04, 0.032 * S], [L.rTailLight * 0.86, 0.046 * S], [0, 0.050 * S]
    ], 12);
    tlGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tl = makeMesh(`rear_taillight_${tag}`, tlGeo, matTailLight, false);
        tl.position.set(sgn * (L.width * 0.37), L.beltlineY - 0.22 * S, rearWallZ - 0.015 * S);
        const rearBlink = makeMesh(`rear_blinker_${tag}`, tlGeo, matAmber, false);
        rearBlink.scale.setScalar(0.76);
        rearBlink.position.set(sgn * (L.width * 0.37), L.beltlineY - 0.34 * S, rearWallZ - 0.015 * S);
        chassisPivot.add(tl, rearBlink);
    }
    tlGeo.dispose();

    // Asymmetric hero detail #3: Right-rear underslung chrome 2-stroke exhaust muffler + left-rear whip antenna
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.08 * S], [L.rMuffler, 0.12 * S],
        [L.rMuffler, 0.46 * S], [0.030 * S, 0.52 * S], [0.030 * S, 0.62 * S], [0, 0.62 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('exhaust_muffler_r', mufflerGeo, matChrome));
    muffler.position.set(-L.width * 0.34, L.groundClearance + 0.03 * S, rearWallZ + 0.44 * S);
    chassisPivot.add(muffler);
    mufflerGeo.dispose();

    makeStrutBetween(
        'rear_whip_antenna',
        [L.width * 0.42, L.beltlineY - 0.02 * S, rearWallZ + 0.06 * S],
        [L.width * 0.48, L.roofY + 0.24 * S, rearWallZ - 0.06 * S],
        [0.010 * S, 0.005 * S], matBrass, { parent: chassisPivot, embed: 0.02 * S }
    );

    // 9. Steerable Front Fork, Handlebar, Mudguard & Front Wheel (`steer_f_pivot -> wheel_f_pivot`)
    const steerFPivot = markNamedPart(mountPivotAtLocal(
        'steer_f_pivot', chassisPivot, [0, L.rWheel, L.frontAxleZ],
        { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] } }
    ));
    const wheelFPivot = markNamedPart(mountPivotAtLocal(
        'wheel_f_pivot', steerFPivot, [0, 0, 0],
        { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
    ));
    buildVehicleWheel('wheel_f', wheelFPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // Front telescopic fork tubes, fender & handlebar mounted on steer_f_pivot
    const forkTopY = L.beltlineY - L.rWheel + 0.08 * S;
    const forkTopZ = -0.18 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `front_fork_tube_${tag}`,
            [sgn * 0.115 * S, 0, 0],
            [sgn * 0.105 * S, forkTopY, forkTopZ],
            0.024 * S, matChrome, { parent: steerFPivot, embed: 0.02 * S }
        );
    }
    makeStrutBetween('front_axle_pin', [-0.125 * S, 0, 0], [0.125 * S, 0, 0], 0.020 * S, matSteel, { parent: steerFPivot });
    makeStrutBetween('front_steering_stem', [0, forkTopY - 0.10 * S, forkTopZ + 0.02 * S], [0, forkTopY + 0.10 * S, forkTopZ - 0.06 * S], 0.028 * S, matSteel, { parent: steerFPivot, embed: 0.02 * S });

    const frontFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.045 * S, 0.062 * S, 8, 16, Math.PI * 0.78);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(0.32);
    const frontFender = makeMesh('front_wheel_fender', frontFenderGeo, matSecondary);
    frontFender.scale.set(1.45, 0.75, 1.0);
    steerFPivot.add(frontFender);
    frontFenderGeo.dispose();

    const handlebarGeo = makeTaperedTube([
        [-0.36 * S, forkTopY + 0.06 * S, forkTopZ - 0.16 * S],
        [-0.18 * S, forkTopY + 0.09 * S, forkTopZ - 0.08 * S],
        [0, forkTopY + 0.08 * S, forkTopZ - 0.05 * S],
        [0.18 * S, forkTopY + 0.09 * S, forkTopZ - 0.08 * S],
        [0.36 * S, forkTopY + 0.06 * S, forkTopZ - 0.16 * S]
    ], 0.017 * S, 14, 8);
    steerFPivot.add(markNamedPart(makeMesh('driver_handlebar', handlebarGeo, matChrome)));
    handlebarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripGeo = makeLatheProfile([
            [0, -0.065 * S], [0.024 * S, -0.065 * S], [0.025 * S, 0.065 * S], [0, 0.065 * S]
        ], 10);
        gripGeo.rotateZ(Math.PI * 0.5);
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matTrim);
        grip.position.set(sgn * 0.34 * S, forkTopY + 0.062 * S, forkTopZ - 0.155 * S);
        grip.rotation.y = sgn * -0.35;
        steerFPivot.add(grip);
        gripGeo.dispose();
    }

    // 10. Rear Axle, Coil Shocks, Fender Flares & Rear Wheels (`wheel_rl_pivot`, `wheel_rr_pivot`)
    makeStrutBetween(
        'rear_axle_shaft',
        [-L.rearTrackHalfW, L.rWheel, L.rearAxleZ],
        [L.rearTrackHalfW, L.rWheel, L.rearAxleZ],
        0.034 * S, matSteel, { parent: chassisPivot }
    );
    const diffHousing = makeMesh('rear_differential', makeRoundedBox(0.22 * S, 0.18 * S, 0.22 * S, 0.05 * S, 2, 2.2), matSteel);
    diffHousing.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(diffHousing);

    const rearFlareGeo = new THREE.TorusGeometry(L.rWheel + 0.050 * S, 0.032 * S, 6, 14, Math.PI);
    rearFlareGeo.rotateY(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flare = makeMesh(`rear_fender_flare_${side}`, rearFlareGeo, matTrim);
        flare.position.set(sgn * (L.width * 0.50 + 0.012 * S), L.rWheel, L.rearAxleZ);
        chassisPivot.add(flare);

        makeStrutBetween(
            `rear_shock_${side}`,
            [sgn * (L.rearTrackHalfW - 0.14 * S), L.rWheel + 0.02 * S, L.rearAxleZ],
            [sgn * (L.rearTrackHalfW - 0.20 * S), L.groundClearance + 0.32 * S, L.rearAxleZ + 0.04 * S],
            0.024 * S, matBrass, { parent: chassisPivot, embed: 0.02 * S }
        );

        const wPivot = markNamedPart(mountPivotAtLocal(
            `wheel_r${side}_pivot`, chassisPivot, [sgn * L.rearTrackHalfW, L.rWheel, L.rearAxleZ],
            { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));
        buildVehicleWheel(`wheel_r${side}`, wPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
    rearFlareGeo.dispose();

    // 11. Sockets & Analytical Physics Collider
    addSocket('driver_seat', chassisPivot, [0, L.groundClearance + 0.45 * S, L.driverSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.28 * S, L.groundClearance + 0.48 * S, L.benchSeatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.28 * S, L.groundClearance + 0.48 * S, L.benchSeatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('exhaust_fx', chassisPivot, [-L.width * 0.34, L.groundClearance + 0.03 * S, rearWallZ - 0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(chassisPivot, { name: 'col_tuktuk_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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