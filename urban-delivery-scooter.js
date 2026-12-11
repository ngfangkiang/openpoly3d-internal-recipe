// Asset: urban_delivery_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Urban Delivery Scooter
// Primary: step-through monocoque, fork steering, rear thermal cargo box | Secondary: twin shocks, CVT, muffler, windscreen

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
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_cargo_box'],
    sceneTags: ['vehicle', 'scooter', 'delivery', 'urban', 'courier', 'motorcycle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_amber', options: ['express_amber', 'mint_eco', 'crimson_dash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.36, min: 1.24, max: 1.48, step: 0.06 },
        hasCargoBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Express Amber Courier',
            values: { colorway: 'express_amber', accentColor: '', wheelbase: 1.36, hasCargoBox: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Eco Commuter',
            values: { colorway: 'mint_eco', accentColor: '', wheelbase: 1.24, hasCargoBox: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Long-Range Courier Open',
            values: { colorway: 'express_amber', accentColor: '', wheelbase: 1.48, hasCargoBox: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Crimson Dash',
            values: { colorway: 'crimson_dash', accentColor: '#00E5FF', wheelbase: 1.42, hasCargoBox: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Rack Mint',
            values: { colorway: 'mint_eco', accentColor: '#FF9E2C', wheelbase: 1.30, hasCargoBox: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['city_delivery_courier', 'insulated_food_parcel', 'urban_street_kiosk', 'city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeStrutBetween, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_amber', 'mint_eco', 'crimson_dash'], 'express_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 1.24, 1.48, 1.36);
    const hasCargoBox = options.hasCargoBox !== undefined ? Boolean(options.hasCargoBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasCargoBox, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        express_amber: {
            body: '#F4A623',
            trim: '#262B34',
            seat: '#3B2C24',
            box: '#E68A1E',
            boxAccent: '#FFF6E5',
            rim: '#C4CFD9',
            caliper: '#D93B3B',
            light: '#FFE7B3',
            stripe: '#262B34',
            label: 'EXPRESS'
        },
        mint_eco: {
            body: '#3CB39B',
            trim: '#252E36',
            seat: '#4A3628',
            box: '#2E9680',
            boxAccent: '#EEF5FB',
            rim: '#D2DCE4',
            caliper: '#FF9E2C',
            light: '#D6F8FF',
            stripe: '#EEF5FB',
            label: 'ECO-GO'
        },
        crimson_dash: {
            body: '#C93B4B',
            trim: '#1E222A',
            seat: '#2B2524',
            box: '#B22E3D',
            boxAccent: '#FFF6E5',
            rim: '#B8C4D0',
            caliper: '#FFBE0B',
            light: '#FFF1CC',
            stripe: '#FFD166',
            label: 'DASH-24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.express_amber;
    const lightHex = resolveHex(accentColor, pal.light);
    const smooth = roleProfile.smoothness || 2.4;

    const halfWB = wheelbase * 0.5 * S;
    const rWheel = 0.27 * S;
    const L = strictLayout({
        S,
        halfWB,
        frontAxleZ: halfWB,
        rearAxleZ: -halfWB,
        rWheel,
        tireW: 0.13 * S,
        forkHalfW: 0.105 * S,
        floorY: 0.24 * S,
        floorW: 0.44 * S,
        apronZ: halfWB - 0.17 * S,
        apronTopY: 0.90 * S,
        steerCrownY: 0.96 * S,
        steerCrownZ: halfWB - 0.14 * S,
        handlebarY: 1.02 * S,
        handlebarHalfW: 0.36 * S,
        rearBodyFrontZ: -0.02 * S,
        rearBodyRearZ: -halfWB - 0.17 * S,
        rearDeckY: 0.72 * S,
        seatCenterZ: -halfWB * 0.44,
        seatTopY: 0.81 * S,
        rackY: 0.78 * S,
        rackFrontZ: -halfWB * 0.78,
        rackRearZ: -halfWB - 0.36 * S,
        boxW: 0.48 * S,
        boxH: 0.42 * S,
        boxD: 0.46 * S,
        boxCenterZ: -halfWB - 0.14 * S,
        boxBaseY: 0.80 * S,
        boxInteriorFloorY: 0.83 * S,
        hasCargoBox
    });

    const matBody = makeMat('mat_scooter_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.82
    });
    const matTrim = makeMat('mat_scooter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matSeat = makeMat('mat_scooter_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matBox = makeMat('mat_scooter_box', 'cloth_accent', {
        color: pal.box, roughness: 0.54, metalness: 0.04, microKind: 'cloth'
    });
    const matBoxAccent = makeMat('mat_scooter_box_accent', 'secondary_trim', {
        color: pal.boxAccent, roughness: 0.48, metalness: 0.04
    });
    const matFoil = makeMat('mat_scooter_foil', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_scooter_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_scooter_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_scooter_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_scooter_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_scooter_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkMetal = makeMat('mat_scooter_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGlass = makeMat('mat_scooter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_scooter_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_scooter_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matAmberLight = makeMat('mat_scooter_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matDecalSpeedo = makeCanvasDecal('mat_decal_speedo', (ctx, w, h) => {
        ctx.fillStyle = '#141A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.38, Math.PI * 0.82, Math.PI * 2.18);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('42', w * 0.5, h * 0.56, w * 0.65);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('KM/H  ECO', w * 0.5, h * 0.74, w * 0.72);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.9 : 0.25,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.9
    });

    const matDecalGps = makeCanvasDecal('mat_decal_gps', (ctx, w, h) => {
        ctx.fillStyle = '#182430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E4358';
        ctx.lineWidth = 10;
        for (let i = 1; i <= 4; i++) {
            ctx.beginPath();
            ctx.moveTo(0, (h / 5) * i);
            ctx.lineTo(w, (h / 5) * i);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo((w / 5) * i, 0);
            ctx.lineTo((w / 5) * i, h);
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.85);
        ctx.lineTo(w * 0.26, h * 0.45);
        ctx.lineTo(w * 0.72, h * 0.45);
        ctx.lineTo(w * 0.72, h * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.18, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('4 MIN · 1.2 KM', w * 0.5, h * 0.94, w * 0.88);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.14,
        emissive: '#8FD3F4', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.22,
        nightEmissive: '#8FD3F4', nightEmissiveIntensity: 0.85
    });

    const matDecalCargo = makeCanvasDecal('mat_decal_cargo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.boxAccent;
        ctx.fillRect(24, 48, w - 48, h - 96);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, 48, w - 48, 44);
        ctx.fillRect(24, h - 92, w - 48, 44);
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pal.label, w * 0.5, h * 0.48, w * 0.82);
        ctx.fillStyle = pal.body;
        ctx.font = 'bold 48px sans-serif';
        ctx.fillText('HOT & FRESH · 24/7', w * 0.5, h * 0.66, w * 0.82);
    }, { width: 512, height: 384, roughness: 0.46, alphaTest: 0.25 });

    const matDecalPlate = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DLV 804', w * 0.5, h * 0.68, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_amber;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_scooter_body) matByName.mat_scooter_body.color.set(p.body);
        if (matByName.mat_scooter_trim) matByName.mat_scooter_trim.color.set(p.trim);
        if (matByName.mat_scooter_seat) matByName.mat_scooter_seat.color.set(p.seat);
        if (matByName.mat_scooter_box) matByName.mat_scooter_box.color.set(p.box);
        if (matByName.mat_scooter_box_accent) matByName.mat_scooter_box_accent.color.set(p.boxAccent);
        if (matByName.mat_scooter_rim) matByName.mat_scooter_rim.color.set(p.rim);
        if (matByName.mat_scooter_caliper) matByName.mat_scooter_caliper.color.set(p.caliper);
        if (matByName.mat_scooter_headlight) {
            matByName.mat_scooter_headlight.color.set(lx);
            setDayEmissive(matByName.mat_scooter_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_scooter_headlight, lx, 1.6);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // Step-through belly pan & flat rider floorboard
    const floorLen = L.apronZ - L.rearBodyFrontZ + 0.14 * S;
    const floorCenterZ = (L.apronZ + L.rearBodyFrontZ) * 0.5;
    const bellyPan = makeMesh(
        'scooter_belly_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.floorW * 0.86, 0.10 * S, floorLen + 0.18 * S, 0.03 * S, 2, smooth, 1.12)),
        matTrim
    );
    bellyPan.position.set(0, L.floorY - 0.04 * S, floorCenterZ);

    const floorDeck = makeMesh(
        'scooter_floorboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.floorW, 0.065 * S, floorLen, 0.022 * S, 2, smooth)),
        matBody
    );
    floorDeck.position.set(0, L.floorY + 0.03 * S, floorCenterZ);

    const floorMat = makeMesh(
        'floorboard_rubber_mat',
        makeRoundedBox(L.floorW * 0.84, 0.016 * S, floorLen * 0.84, 0.006 * S, 1, 2.2),
        matTrim
    );
    floorMat.position.set(0, L.floorY + 0.068 * S, floorCenterZ);
    chassisPivot.add(bellyPan, floorDeck, floorMat);

    for (let i = -2; i <= 2; i++) {
        const rib = makeMesh(
            `floor_grip_rib_${i + 3}`,
            makeRoundedBox(0.018 * S, 0.012 * S, floorLen * 0.72, 0.004 * S, 1, 2.2),
            matDarkMetal
        );
        rib.position.set(i * 0.068 * S, L.floorY + 0.080 * S, floorCenterZ);
        chassisPivot.add(rib);
    }

    // Front leg shield / apron (sculpted tapered column clear of front wheel & fork sweep)
    const apronH = L.apronTopY - (L.floorY + 0.02 * S);
    const apronMidY = (L.apronTopY + L.floorY + 0.02 * S) * 0.5;
    const frontApron = markNamedPart(makeMesh(
        'front_leg_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, apronH, 0.16 * S, 0.055 * S, 2, smooth, 0.78)),
        matBody
    ));
    frontApron.position.set(0, apronMidY, L.apronZ);
    frontApron.rotation.x = -0.14;
    chassisPivot.add(frontApron);

    // Front nose tie & DRL grille on apron
    const frontTie = makeMesh(
        'apron_front_tie',
        makeRecessedPanel(0.14 * S, apronH * 0.62, 0.05 * S, 0.018 * S, 0.024 * S, 0.006 * S),
        matTrim
    );
    frontTie.position.set(0, apronMidY + 0.04 * S, L.apronZ + 0.072 * S);
    frontTie.rotation.x = -0.14;

    const frontDrl = makeMesh(
        'apron_drl_bar',
        makeRoundedBox(0.18 * S, 0.026 * S, 0.024 * S, 0.008 * S, 1, 2.4),
        matHeadlight,
        false
    );
    frontDrl.position.set(0, L.apronTopY - 0.10 * S, L.apronZ + 0.066 * S);
    frontDrl.rotation.x = -0.14;

    // Rider-facing inner glovebox & parcel hook
    const gloveBox = makeMesh(
        'inner_glovebox',
        makeRoundedBox(0.32 * S, 0.24 * S, 0.085 * S, 0.024 * S, 2, smooth),
        matTrim
    );
    gloveBox.position.set(0, apronMidY + 0.05 * S, L.apronZ - 0.078 * S);
    gloveBox.rotation.x = -0.14;

    const bagHook = makeMesh(
        'courier_bag_hook',
        makeRoundedBox(0.036 * S, 0.065 * S, 0.042 * S, 0.010 * S, 1, 2.2),
        matChrome
    );
    bagHook.position.set(0, apronMidY + 0.16 * S, L.apronZ - 0.125 * S);
    chassisPivot.add(frontTie, frontDrl, gloveBox, bagHook);

    // Front apron turn signals
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const blinker = makeMesh(
            `front_blinker_${tag}`,
            makeRoundedBox(0.065 * S, 0.032 * S, 0.026 * S, 0.009 * S, 1, 2.4),
            matAmberLight,
            false
        );
        blinker.position.set(sgn * 0.145 * S, apronMidY + 0.09 * S, L.apronZ + 0.068 * S);
        blinker.rotation.set(-0.14, sgn * 0.28, 0);
        chassisPivot.add(blinker);
    }

    // ---- 2. Rear Monocoque Body, Side Cowls & Saddle (Strictly Clear of Rear Tire) ----
    const rearBodyLen = L.rearBodyFrontZ - L.rearBodyRearZ;
    const rearBodyCenterZ = (L.rearBodyFrontZ + L.rearBodyRearZ) * 0.5;
    // Upper tail spine stays >= 0.58 * S (4cm above 0.54 * S rear tire top)
    const rearUpperHull = markNamedPart(makeMesh(
        'rear_upper_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, rearBodyLen, 0.055 * S, 2, smooth, 0.92)),
        matBody
    ));
    rearUpperHull.position.set(0, 0.66 * S, rearBodyCenterZ);

    // Forward vertical seat riser connecting floorboard to rear upper hull (clear ahead of rear tire)
    const seatRiser = makeMesh(
        'seat_front_riser',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.42 * S, 0.26 * S, 0.045 * S, 2, smooth)),
        matBody
    );
    seatRiser.position.set(0, 0.46 * S, L.rearBodyFrontZ - 0.12 * S);
    chassisPivot.add(rearUpperHull, seatRiser);

    // Sculpted bulbous left & right side cowls (outboard of rear tire at x = ±0.195 * S)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cowl = makeMesh(
            `rear_side_cowl_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, rearBodyLen * 0.90, 0.045 * S, 2, smooth)),
            matBody
        );
        cowl.position.set(sgn * 0.19 * S, 0.56 * S, rearBodyCenterZ + 0.02 * S);

        const vent = makeMesh(
            `side_cowl_vent_${tag}`,
            makeRecessedPanel(0.032 * S, 0.085 * S, 0.20 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        vent.position.set(sgn * 0.242 * S, 0.54 * S, rearBodyCenterZ + 0.08 * S);

        const footPeg = makeMesh(
            `passenger_peg_${tag}`,
            makeRoundedBox(0.095 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.2),
            matDarkMetal
        );
        footPeg.position.set(sgn * 0.23 * S, 0.34 * S, L.rearBodyFrontZ - 0.14 * S);
        chassisPivot.add(cowl, vent, footPeg);
    }

    // Contoured courier saddle + bolster + contrast trim
    const seatLen = rearBodyLen * 0.68;
    const seatBase = makeMesh(
        'rider_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, seatLen, 0.042 * S, 2, smooth, 0.94)),
        matSeat
    );
    seatBase.position.set(0, L.seatTopY - 0.045 * S, L.seatCenterZ);

    const seatBolster = makeMesh(
        'rider_seat_bolster',
        makeRoundedBox(0.28 * S, 0.075 * S, 0.12 * S, 0.032 * S, 2, smooth),
        matSeat
    );
    seatBolster.position.set(0, L.seatTopY + 0.015 * S, L.seatCenterZ - seatLen * 0.38);

    const seatTrim = makeMesh(
        'rider_seat_piping',
        makeRoundedBox(0.33 * S, 0.022 * S, seatLen * 0.96, 0.008 * S, 1, 2.2),
        matBoxAccent
    );
    seatTrim.position.set(0, L.seatTopY - 0.082 * S, L.seatCenterZ);
    chassisPivot.add(seatBase, seatBolster, seatTrim);

    // Rear mudguard, taillight cluster & license plate
    const rearFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.042 * S, 0.036 * S, 7, 14, Math.PI * 0.72);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    const rearFender = makeMesh('rear_mudguard', rearFenderGeo, matTrim);
    rearFender.position.set(0, L.rWheel, L.rearAxleZ);
    rearFender.rotation.x = -0.35;
    rearFenderGeo.dispose();

    const plateBracket = makeMesh(
        'rear_plate_bracket',
        makeRoundedBox(0.18 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.2),
        matTrim
    );
    plateBracket.position.set(0, 0.44 * S, L.rearBodyRearZ - 0.13 * S);
    plateBracket.rotation.x = 0.24;

    const plateMesh = makeMesh(
        'rear_license_plate',
        makeRoundedBox(0.155 * S, 0.082 * S, 0.010 * S, 0.003 * S, 1, 2.0),
        matBoxAccent
    );
    plateMesh.position.set(0, 0.44 * S, L.rearBodyRearZ - 0.144 * S);
    plateMesh.rotation.x = 0.24;
    mountSurfaceDecal('decal_rear_plate', plateMesh, matDecalPlate, [0.145 * S, 0.072 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tailBezel = makeMesh(
        'taillight_bezel',
        makeRecessedPanel(0.22 * S, 0.095 * S, 0.055 * S, 0.016 * S, 0.024 * S, 0.006 * S),
        matTrim
    );
    tailBezel.rotation.y = Math.PI;
    tailBezel.position.set(0, 0.65 * S, L.rearBodyRearZ - 0.01 * S);

    const tailLens = makeMesh(
        'taillight_lens',
        makeRoundedBox(0.17 * S, 0.058 * S, 0.022 * S, 0.008 * S, 1, 2.4),
        matTailLight,
        false
    );
    tailLens.position.set(0, 0.65 * S, L.rearBodyRearZ - 0.032 * S);
    chassisPivot.add(rearFender, plateBracket, plateMesh, tailBezel, tailLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rBlink = makeMesh(
            `rear_blinker_${tag}`,
            makeRoundedBox(0.052 * S, 0.038 * S, 0.024 * S, 0.008 * S, 1, 2.4),
            matAmberLight,
            false
        );
        rBlink.position.set(sgn * 0.145 * S, 0.64 * S, L.rearBodyRearZ - 0.02 * S);
        chassisPivot.add(rBlink);
    }

    // ---- 3. Rear Mechanicals: Swingarm, CVT, Twin Coilovers, Exhaust & Kickstand ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rear_swingarm_${tag}`,
            [sgn * 0.11 * S, 0.30 * S, L.rearBodyFrontZ - 0.12 * S],
            [sgn * 0.095 * S, L.rWheel, L.rearAxleZ],
            [0.026 * S, 0.022 * S],
            matDarkMetal,
            { embed: 0.02 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `rear_shock_strut_${tag}`,
            [sgn * 0.115 * S, 0.58 * S, L.rearAxleZ + 0.10 * S],
            [sgn * 0.105 * S, L.rWheel + 0.03 * S, L.rearAxleZ - 0.02 * S],
            [0.015 * S, 0.013 * S],
            matChrome,
            { embed: 0.015 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `rear_shock_spring_${tag}`,
            [sgn * 0.115 * S, 0.52 * S, L.rearAxleZ + 0.08 * S],
            [sgn * 0.108 * S, L.rWheel + 0.09 * S, L.rearAxleZ + 0.005 * S],
            0.026 * S,
            matCaliper,
            { embed: 0.005 * S, parent: chassisPivot }
        );
    }

    // Left-side CVT drive casing
    const cvtCase = makeMesh(
        'cvt_drive_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.15 * S, 0.40 * S, 0.035 * S, 2, smooth)),
        matDarkMetal
    );
    cvtCase.position.set(0.13 * S, L.rWheel + 0.02 * S, L.rearAxleZ + 0.18 * S);
    chassisPivot.add(cvtCase);

    // Right-side asymmetric swept exhaust muffler + chrome tip
    makeStrutBetween(
        'exhaust_header_pipe',
        [-0.08 * S, 0.22 * S, L.rearBodyFrontZ - 0.14 * S],
        [-0.145 * S, 0.28 * S, L.rearAxleZ + 0.16 * S],
        0.018 * S,
        matDarkMetal,
        { embed: 0.02 * S, parent: chassisPivot }
    );
    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0.02 * S], [0.048 * S, 0.06 * S],
        [0.048 * S, 0.34 * S], [0.036 * S, 0.38 * S], [0, 0.38 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const mufflerBody = makeMesh('exhaust_muffler', mufflerGeo, matDarkMetal);
    mufflerBody.position.set(-0.155 * S, 0.28 * S, L.rearAxleZ + 0.18 * S);
    mufflerBody.rotation.x = 0.22;
    mufflerGeo.dispose();

    const heatShield = makeMesh(
        'exhaust_heat_shield',
        makeRoundedBox(0.022 * S, 0.072 * S, 0.24 * S, 0.008 * S, 1, 2.2),
        matChrome
    );
    heatShield.position.set(-0.205 * S, 0.31 * S, L.rearAxleZ + 0.02 * S);
    heatShield.rotation.x = 0.22;
    chassisPivot.add(mufflerBody, heatShield);

    // Left-side asymmetric fold-out kickstand
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.16 * S, 0.20 * S, -0.06 * S], {
        role: 'kickstand', axes: ['z'], limitsDeg: { z: [-55, 0] }
    }));
    const ksOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.18, 0, 0.38] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0, -0.20 * S, -0.04 * S], [0.013 * S, 0.011 * S], matDarkMetal, { embed: 0.01 * S, parent: ksOffset });
    const ksPad = makeMesh('kickstand_foot_pad', makeRoundedBox(0.048 * S, 0.012 * S, 0.056 * S, 0.004 * S, 1, 2.2), matTrim);
    ksPad.position.set(0, -0.20 * S, -0.04 * S);
    ksOffset.add(ksPad);

    // Rear wheel pivot (parented under chassis_pivot)
    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRearPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'r', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 4. Rear Tubular Luggage Rack & Optional Insulated Delivery Cargo Box ----
    const rackPts = [
        [0.18 * S, L.rackY, L.rackFrontZ],
        [0.20 * S, L.rackY, L.rackRearZ],
        [-0.20 * S, L.rackY, L.rackRearZ],
        [-0.18 * S, L.rackY, L.rackFrontZ]
    ];
    const rackLoopGeo = makeTaperedTube(rackPts, 0.015 * S, 20, 8);
    const rackLoop = markNamedPart(makeMesh('rear_luggage_rack', rackLoopGeo, matChrome));
    rackLoopGeo.dispose();
    chassisPivot.add(rackLoop);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rack_support_strut_${tag}`,
            [sgn * 0.16 * S, 0.66 * S, L.rearBodyRearZ + 0.10 * S],
            [sgn * 0.19 * S, L.rackY, L.rackRearZ + 0.08 * S],
            0.013 * S,
            matChrome,
            { embed: 0.018 * S, parent: chassisPivot }
        );
    }
    for (let i = 0; i < 3; i++) {
        const zBar = L.rackFrontZ - (0.10 + i * 0.13) * S;
        makeStrutBetween(
            `rack_crossbar_${i + 1}`,
            [-0.19 * S, L.rackY, zBar],
            [0.19 * S, L.rackY, zBar],
            0.011 * S,
            matChrome,
            { embed: 0.012 * S, parent: chassisPivot }
        );
    }

    if (L.hasCargoBox) {
        const boxShellH = L.boxH * 0.80;
        const boxCenterY = L.boxBaseY + boxShellH * 0.5;
        const cargoBase = markNamedPart(makeMesh(
            'delivery_cargo_box',
            makeRecessedPanel(L.boxW, boxShellH, L.boxD, 0.036 * S, boxShellH * 0.80, 0.012 * S, { upAxis: '+y' }),
            matBox
        ));
        cargoBase.position.set(0, boxCenterY, L.boxCenterZ);

        const foilLiner = makeMesh(
            'cargo_thermal_liner',
            makeRoundedBox(L.boxW - 0.084 * S, 0.025 * S, L.boxD - 0.084 * S, 0.006 * S, 1, 2.0),
            matFoil
        );
        foilLiner.position.set(0, L.boxInteriorFloorY, L.boxCenterZ);

        const foilDivider = makeMesh(
            'cargo_thermal_divider',
            makeRoundedBox(L.boxW - 0.090 * S, boxShellH * 0.62, 0.018 * S, 0.004 * S, 1, 2.0),
            matFoil
        );
        foilDivider.position.set(0, L.boxInteriorFloorY + boxShellH * 0.32, L.boxCenterZ - 0.04 * S);
        chassisPivot.add(cargoBase, foilLiner, foilDivider);

        // High-visibility branding decals on left, right, and rear faces of cargo box
        mountSurfaceDecal('decal_cargo_l', cargoBase, matDecalCargo, [L.boxD * 0.78, boxShellH * 0.74], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('decal_cargo_r', cargoBase, matDecalCargo, [L.boxD * 0.78, boxShellH * 0.74], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('decal_cargo_rear', cargoBase, matDecalCargo, [L.boxW * 0.78, boxShellH * 0.74], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Protective corner bumpers
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bumper = makeMesh(
                    `cargo_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.052 * S, 0.068 * S, 0.052 * S, 0.014 * S, 1, 2.4),
                    matTrim
                );
                bumper.position.set(
                    sx * (L.boxW * 0.5 - 0.012 * S),
                    L.boxBaseY + 0.038 * S,
                    L.boxCenterZ + sz * (L.boxD * 0.5 - 0.012 * S)
                );
                chassisPivot.add(bumper);
            }
        }

        // Asymmetric courier accents: right-side drink pouch & left-rear safety whip flag
        const sidePouch = makeMesh(
            'cargo_side_drink_pouch',
            makeRoundedBox(0.065 * S, 0.16 * S, 0.14 * S, 0.018 * S, 2, smooth),
            matTrim
        );
        sidePouch.position.set(-L.boxW * 0.5 - 0.025 * S, L.boxBaseY + 0.11 * S, L.boxCenterZ + 0.11 * S);

        makeStrutBetween(
            'cargo_whip_antenna',
            [L.boxW * 0.44, L.boxBaseY + boxShellH * 0.85, L.boxCenterZ - L.boxD * 0.44],
            [L.boxW * 0.46, L.boxBaseY + L.boxH + 0.34 * S, L.boxCenterZ - L.boxD * 0.48],
            [0.007 * S, 0.004 * S],
            matDarkMetal,
            { embed: 0.015 * S, parent: chassisPivot }
        );
        const safetyPennant = makeMesh(
            'cargo_safety_pennant',
            makeRoundedBox(0.008 * S, 0.075 * S, 0.11 * S, 0.003 * S, 1, 2.0),
            matAmberLight,
            false
        );
        safetyPennant.position.set(L.boxW * 0.46, L.boxBaseY + L.boxH + 0.29 * S, L.boxCenterZ - L.boxD * 0.53);
        chassisPivot.add(sidePouch, safetyPennant);

        // Articulated hinged thermal cargo lid (rear hinge at -Z, opens upward via -X)
        const lidH = L.boxH * 0.22;
        const lidHingeY = L.boxBaseY + boxShellH;
        const lidHingeZ = L.boxCenterZ - L.boxD * 0.5;
        const cargoLidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, lidHingeY, lidHingeZ], {
            role: 'cargo_lid', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const lidOffset = makeOffsetGroup(cargoLidPivot, 'cargo_lid_offset', { rot: [-openAmount * 1.42, 0, 0] });

        const lidMesh = makeMesh(
            'cargo_box_lid',
            bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.024 * S, lidH, L.boxD + 0.024 * S, 0.026 * S, 2, smooth)),
            matBox
        );
        lidMesh.position.set(0, lidH * 0.5, L.boxD * 0.5);

        const lidStripe = makeMesh(
            'cargo_lid_top_stripe',
            makeRoundedBox(L.boxW * 0.82, 0.014 * S, L.boxD * 0.72, 0.006 * S, 1, 2.2),
            matBoxAccent
        );
        lidStripe.position.set(0, lidH + 0.004 * S, L.boxD * 0.5);

        const lidHandle = makeMesh(
            'cargo_lid_handle',
            makeRoundedBox(0.14 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.2),
            matTrim
        );
        lidHandle.position.set(0, lidH * 0.5, L.boxD + 0.022 * S);
        lidOffset.add(lidMesh, lidStripe, lidHandle);

        for (const sgn of [-1, 1]) {
            const clasp = makeMesh(
                `cargo_lid_clasp_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.032 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.2),
                matChrome
            );
            clasp.position.set(sgn * 0.14 * S, 0.01 * S, L.boxD + 0.016 * S);
            lidOffset.add(clasp);
        }
    } else {
        // Sleek commuter bungee cross-straps when cargo box is removed
        makeStrutBetween(
            'rack_bungee_a',
            [-0.18 * S, L.rackY + 0.012 * S, L.rackFrontZ - 0.08 * S],
            [0.18 * S, L.rackY + 0.012 * S, L.rackRearZ + 0.08 * S],
            0.009 * S,
            matCaliper,
            { embed: 0.005 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            'rack_bungee_b',
            [0.18 * S, L.rackY + 0.012 * S, L.rackFrontZ - 0.08 * S],
            [-0.18 * S, L.rackY + 0.012 * S, L.rackRearZ + 0.08 * S],
            0.009 * S,
            matCaliper,
            { embed: 0.005 * S, parent: chassisPivot }
        );
    }

    // ---- 5. Front Steering Assembly (Forks, Front Wheel, Handlebars, Headlight, Windscreen & GPS) ----
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.rWheel, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
    }));

    // Front wheel centered at local [0, 0, 0] inside steer_front_pivot
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerPivot, [0, 0, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // Local coordinates relative to steerPivot [0, L.rWheel, L.frontAxleZ]
    const crownLocalY = L.steerCrownY - L.rWheel;
    const crownLocalZ = L.steerCrownZ - L.frontAxleZ;
    const clampLocalY = 0.34 * S;
    const clampLocalZ = crownLocalZ * 0.52;

    // Front axle bridge, telescopic fork legs & triple clamps
    makeStrutBetween('front_axle_pin', [-L.forkHalfW, 0, 0], [L.forkHalfW, 0, 0], 0.018 * S, matDarkMetal, { embed: 0.01 * S, parent: steerPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `front_fork_lower_${tag}`,
            [sgn * L.forkHalfW, 0, 0],
            [sgn * L.forkHalfW, clampLocalY, clampLocalZ],
            [0.024 * S, 0.022 * S],
            matDarkMetal,
            { embed: 0.015 * S, parent: steerPivot }
        );
        makeStrutBetween(
            `front_fork_upper_${tag}`,
            [sgn * L.forkHalfW, clampLocalY - 0.02 * S, clampLocalZ],
            [sgn * L.forkHalfW, crownLocalY, crownLocalZ],
            0.018 * S,
            matChrome,
            { embed: 0.018 * S, parent: steerPivot }
        );
    }

    const lowerClamp = makeMesh('fork_lower_clamp', makeRoundedBox(L.forkHalfW * 2.25, 0.042 * S, 0.072 * S, 0.012 * S, 1, 2.2), matDarkMetal);
    lowerClamp.position.set(0, clampLocalY, clampLocalZ);
    const stemNeck = makeMesh('steering_neck_column', makeRoundedBox(0.088 * S, 0.14 * S, 0.088 * S, 0.032 * S, 2, smooth), matTrim);
    stemNeck.position.set(0, crownLocalY - 0.04 * S, crownLocalZ);
    steerPivot.add(lowerClamp, stemNeck);

    // Sculpted front mudguard (clear of front tire by 4.2 cm)
    const frontFenderGeo = new THREE.TorusGeometry(L.rWheel + 0.044 * S, 0.044 * S, 8, 16, Math.PI * 0.76);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    const frontFender = markNamedPart(makeMesh('front_mudguard', frontFenderGeo, matBody));
    frontFender.rotation.x = 0.24;
    frontFenderGeo.dispose();
    steerPivot.add(frontFender);

    // Handlebar cowl, round retro-modern headlight & digital speedometer
    const cowlY = crownLocalY + 0.06 * S;
    const cowlZ = crownLocalZ;
    const handlebarCowl = markNamedPart(makeMesh(
        'handlebar_head_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.15 * S, 0.20 * S, 0.045 * S, 2, smooth)),
        matBody
    ));
    handlebarCowl.position.set(0, cowlY, cowlZ);

    const hlBezelGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.078 * S, 0.025 * S], [0.072 * S, 0.065 * S], [0, 0.065 * S]
    ], 16);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlBezel = makeMesh('headlight_bezel', hlBezelGeo, matChrome);
    hlBezel.position.set(0, cowlY + 0.005 * S, cowlZ + 0.085 * S);
    hlBezelGeo.dispose();

    const hlLensGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.056 * S, 0.018 * S], [0, 0.024 * S]
    ], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, cowlY + 0.005 * S, cowlZ + 0.145 * S);
    hlLensGeo.dispose();

    // Speedometer dial facing rider (-Z/+Y)
    const speedoPod = makeMesh(
        'speedometer_pod',
        makeRoundedBox(0.14 * S, 0.036 * S, 0.12 * S, 0.014 * S, 2, smooth),
        matTrim
    );
    speedoPod.position.set(0, cowlY + 0.076 * S, cowlZ - 0.02 * S);
    speedoPod.rotation.x = 0.36;
    mountSurfaceDecal('decal_speedo', speedoPod, matDecalSpeedo, [0.105 * S, 0.105 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    steerPivot.add(handlebarCowl, hlBezel, hlLens, speedoPod);

    // Swept handlebars, grips, brake levers & twin rear-view mirrors
    const barY = L.handlebarY - L.rWheel;
    const barPts = [
        [-L.handlebarHalfW, barY, cowlZ - 0.09 * S],
        [-0.16 * S, barY + 0.01 * S, cowlZ - 0.02 * S],
        [0, cowlY + 0.02 * S, cowlZ],
        [0.16 * S, barY + 0.01 * S, cowlZ - 0.02 * S],
        [L.handlebarHalfW, barY, cowlZ - 0.09 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.014 * S, 20, 8);
    const handlebarMesh = makeMesh('handlebar_tube', barGeo, matChrome);
    barGeo.dispose();
    steerPivot.add(handlebarMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeRoundedBox(0.12 * S, 0.036 * S, 0.036 * S, 0.014 * S, 2, smooth), matTrim);
        grip.position.set(sgn * (L.handlebarHalfW - 0.055 * S), barY, cowlZ - 0.088 * S);
        grip.rotation.y = -sgn * 0.28;

        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.2), matChrome);
        lever.position.set(sgn * (L.handlebarHalfW - 0.085 * S), barY - 0.010 * S, cowlZ - 0.035 * S);
        lever.rotation.y = -sgn * 0.22;

        makeStrutBetween(
            `mirror_stalk_${tag}`,
            [sgn * 0.14 * S, cowlY + 0.065 * S, cowlZ - 0.01 * S],
            [sgn * 0.25 * S, cowlY + 0.24 * S, cowlZ - 0.04 * S],
            0.007 * S,
            matChrome,
            { embed: 0.012 * S, parent: steerPivot }
        );
        const mirrorCap = makeMesh(`mirror_cap_${tag}`, makeRoundedBox(0.105 * S, 0.072 * S, 0.028 * S, 0.020 * S, 2, smooth), matBody);
        mirrorCap.position.set(sgn * 0.275 * S, cowlY + 0.255 * S, cowlZ - 0.042 * S);
        mirrorCap.rotation.y = sgn * 0.18;

        const mirrorGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.088 * S, 0.056 * S, 0.008 * S, 0.012 * S, 1, 2.2), matGlass, false);
        mirrorGlass.position.set(sgn * 0.275 * S, cowlY + 0.255 * S, cowlZ - 0.058 * S);
        mirrorGlass.rotation.y = sgn * 0.18;
        steerPivot.add(grip, lever, mirrorCap, mirrorGlass);
    }

    // Delivery GPS smartphone mount on left handlebar
    makeStrutBetween(
        'gps_mount_arm',
        [0.18 * S, barY + 0.01 * S, cowlZ - 0.03 * S],
        [0.19 * S, barY + 0.085 * S, cowlZ - 0.045 * S],
        0.007 * S,
        matDarkMetal,
        { embed: 0.01 * S, parent: steerPivot }
    );
    const gpsPhone = makeMesh('delivery_gps_phone', makeRoundedBox(0.078 * S, 0.125 * S, 0.016 * S, 0.010 * S, 1, 2.2), matTrim);
    gpsPhone.position.set(0.19 * S, barY + 0.125 * S, cowlZ - 0.052 * S);
    gpsPhone.rotation.set(0.32, 0.18, 0);
    mountSurfaceDecal('decal_gps_screen', gpsPhone, matDecalGps, [0.068 * S, 0.112 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    steerPivot.add(gpsPhone);

    // Tall curved polycarbonate urban courier windscreen + twin chrome stays
    const screenPts = [
        [0, cowlY + 0.07 * S, cowlZ + 0.055 * S],
        [0, cowlY + 0.24 * S, cowlZ + 0.015 * S],
        [0, cowlY + 0.40 * S, cowlZ - 0.045 * S]
    ];
    const screenStations = [
        { t: 0, profile: 'd_trim', scaleX: 0.012 * S, scaleY: 0.18 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.012 * S, scaleY: 0.20 * S },
        { t: 1, profile: 'd_trim', scaleX: 0.010 * S, scaleY: 0.16 * S }
    ];
    const windscreenGeo = makeLoftSurface(screenPts, screenStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [1, 0, 0]
    });
    const windscreen = makeMesh('courier_windscreen', windscreenGeo, matGlass, false);
    windscreenGeo.dispose();
    steerPivot.add(windscreen);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `windscreen_stay_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.10 * S, cowlY + 0.06 * S, cowlZ + 0.03 * S],
            [sgn * 0.12 * S, cowlY + 0.22 * S, cowlZ + 0.012 * S],
            0.007 * S,
            matChrome,
            { embed: 0.012 * S, parent: steerPivot }
        );
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY, L.seatCenterZ], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.hasCargoBox ? L.boxInteriorFloorY + 0.02 * S : L.rackY + 0.02 * S, L.boxCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_scooter_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerPivot, { name: 'col_scooter_front', type: 'box', parentNode: steerPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}