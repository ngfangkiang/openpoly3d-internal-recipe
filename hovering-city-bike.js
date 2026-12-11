// Asset: hovering_city_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban mag-lev hovering city bike with dual shrouded repulsor pods, articulated steering, 512px HUD & livery, and optional rear cargo case.

export const meta = {
    id: 'hovering_city_bike',
    name: 'Hovering City Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'hover_propulsion', 'openable_cargo'],
    sceneTags: ['vehicle', 'hoverbike', 'city_bike', 'scifi', 'urban_mobility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_mint', options: ['metro_mint', 'neo_crimson', 'midnight_taxi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 2.18, min: 1.98, max: 2.38, step: 0.10 },
        hasCargoBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Mint Commuter', values: { colorway: 'metro_mint', accentColor: '', frameLength: 2.18, hasCargoBox: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street Sport', values: { colorway: 'neo_crimson', accentColor: '', frameLength: 1.98, hasCargoBox: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Courier Open', values: { colorway: 'metro_mint', accentColor: '', frameLength: 2.38, hasCargoBox: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Neon Cruiser', values: { colorway: 'midnight_taxi', accentColor: '#00E5FF', frameLength: 2.08, hasCargoBox: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Urban Racer', values: { colorway: 'neo_crimson', accentColor: '#FF9E2C', frameLength: 2.28, hasCargoBox: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['neon_hover_charging_dock', 'cyber_metro_kiosk', 'urban_courier_rider', 'elevated_maglev_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_mint', 'neo_crimson', 'midnight_taxi'], 'metro_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 1.98, 2.38, 2.18);
    const hasCargoBox = options.hasCargoBox !== undefined ? Boolean(options.hasCargoBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasCargoBox, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_mint: { body: '#E8F4F2', secondary: '#2A333D', saddle: '#5A3A22', alloy: '#BCC8D4', glow: '#00E5FF', stripe: '#2BB59B' },
        neo_crimson: { body: '#C93B4B', secondary: '#22262E', saddle: '#3B281E', alloy: '#C6D0DA', glow: '#FF9E2C', stripe: '#F4F7FA' },
        midnight_taxi: { body: '#2B313C', secondary: '#191D24', saddle: '#4A3321', alloy: '#9AA6B4', glow: '#00E5FF', stripe: '#FFBE0B' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: frameLength * S,
        halfL: frameLength * 0.5 * S,
        bodyW: 0.44 * S,
        podY: 0.16 * S,
        rPod: 0.30 * S,
        podH: 0.15 * S,
        rRotor: 0.21 * S,
        frontPodZ: frameLength * 0.34 * S,
        rearPodZ: -frameLength * 0.34 * S,
        deckY: 0.46 * S,
        seatY: 0.78 * S,
        seatZ: -0.22 * S,
        steerY: 0.88 * S,
        steerZ: frameLength * 0.25 * S,
        barY: 1.06 * S,
        barHalfW: 0.38 * S,
        rFork: 0.028 * S,
        rGrip: 0.024 * S,
        cargoHingeY: 0.96 * S,
        cargoHingeZ: -frameLength * 0.44 * S
    });

    const matBody = makeMat('mat_bike_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.14, hdrClearcoat: 0.82
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: pal.secondary, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_bike_rubber', 'secondary_trim', {
        color: '#1D2128', roughness: 0.89, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSaddle = makeMat('mat_bike_saddle', 'cloth_accent', {
        color: pal.saddle, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matAlloy = makeMat('mat_bike_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#8D9AA8', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.15, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bike_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTail = makeMat('mat_bike_tail', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const decalHudMat = makeCanvasDecal('mat_bike_hud_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('64', 34, 122, 160);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('KM/H', 160, 118, 100);
        ctx.fillStyle = '#E8F4F2';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ALT 0.35M', 34, 186, 200);
        ctx.fillStyle = '#2BB59B';
        ctx.fillRect(300, 48, 172, 34);
        ctx.fillStyle = '#0D1520';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('BAT 94%', 322, 73, 130);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(304, 182);
        ctx.lineTo(356, 132);
        ctx.lineTo(418, 148);
        ctx.lineTo(468, 106);
        ctx.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.32,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const decalLiveryMat = makeCanvasDecal('mat_bike_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(24, 168);
        ctx.lineTo(468, 118);
        ctx.lineTo(488, 152);
        ctx.lineTo(44, 202);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.secondary;
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('METRO-09', 48, 116, 416);
        ctx.fillStyle = glowHex;
        ctx.fillRect(48, 128, 148, 10);
    }, { width: 512, height: 256, transparent: true, roughness: 0.34 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_mint;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bike_body) matByName.mat_bike_body.color.set(p.body);
        if (matByName.mat_bike_trim) matByName.mat_bike_trim.color.set(p.secondary);
        if (matByName.mat_bike_saddle) matByName.mat_bike_saddle.color.set(p.saddle);
        if (matByName.mat_bike_alloy) matByName.mat_bike_alloy.color.set(p.alloy);
        if (matByName.mat_bike_glow) {
            matByName.mat_bike_glow.color.set(gx);
            setDayEmissive(matByName.mat_bike_glow, gx, 0.35);
            setNightEmissive(matByName.mat_bike_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-14, 14] }
    }));

    const sTail = [
        [-0.08 * S, 0.08 * S], [0.08 * S, 0.08 * S], [0.14 * S, 0.02 * S],
        [0.10 * S, -0.06 * S], [-0.10 * S, -0.06 * S], [-0.14 * S, 0.02 * S]
    ];
    const sSeat = [
        [-0.14 * S, 0.14 * S], [0.14 * S, 0.14 * S], [0.21 * S, 0.03 * S],
        [0.16 * S, -0.14 * S], [-0.16 * S, -0.14 * S], [-0.21 * S, 0.03 * S]
    ];
    const sMid = [
        [-0.15 * S, 0.22 * S], [0.15 * S, 0.22 * S], [0.22 * S, 0.05 * S],
        [0.17 * S, -0.18 * S], [-0.17 * S, -0.18 * S], [-0.22 * S, 0.05 * S]
    ];
    const sNose = [
        [-0.11 * S, 0.12 * S], [0.11 * S, 0.12 * S], [0.15 * S, 0.02 * S],
        [0.11 * S, -0.10 * S], [-0.11 * S, -0.10 * S], [-0.15 * S, 0.02 * S]
    ];
    const hullGeo = makeLoftSurface(
        [
            [0, 0.74 * S, -L.halfL + 0.08 * S],
            [0, 0.64 * S, -0.24 * S],
            [0, 0.62 * S, 0.18 * S],
            [0, 0.72 * S, L.steerZ - 0.06 * S]
        ],
        [
            { t: 0.0, profile: sTail },
            { t: 0.36, profile: sSeat },
            { t: 0.68, profile: sMid },
            { t: 1.0, profile: sNose }
        ],
        { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    chassisPivot.add(markNamedPart(makeMesh('chassis_main_hull', bakeConvexEdgeHighlight(hullGeo), matBody)));
    hullGeo.dispose();

    const bellyPan = makeMesh('chassis_belly_pan', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, L.length * 0.44, 0.024 * S, 2, 2.4)), matTrim);
    bellyPan.position.set(0, L.deckY - 0.03 * S, 0.02 * S);
    chassisPivot.add(bellyPan);

    const sideFairingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.26 * S, 0.74 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bay = makeMesh(`battery_bay_${tag}`, makeRecessedPanel(0.055 * S, 0.18 * S, 0.44 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        bay.position.set(sgn * (L.bodyW * 0.48), 0.56 * S, 0.04 * S);
        const bar = makeMesh(`battery_glow_${tag}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.34 * S, 0.006 * S, 1, 2.4), matGlow, false);
        bar.position.set(sgn * (L.bodyW * 0.485), 0.56 * S, 0.04 * S);

        const cowl = makeMesh(`side_cowling_${tag}`, sideFairingGeo, matBody);
        cowl.position.set(sgn * (L.bodyW * 0.44), 0.71 * S, 0.06 * S);
        chassisPivot.add(bay, bar, cowl);

        mountSurfaceDecal(`side_livery_${tag}`, cowl, decalLiveryMat, [0.56 * S, 0.18 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });

        const ventPivot = mountPivotAtLocal(`vent_${tag}_pivot`, chassisPivot, [sgn * (L.bodyW * 0.49), 0.66 * S, -0.34 * S], {
            role: 'cooling_louver', axes: ['y'], limitsDeg: { y: [-30, 30] }
        });
        const ventOff = makeOffsetGroup(ventPivot, `vent_${tag}_offset`, { rot: [0, sgn * openAmount * 0.42, 0] });
        const ventFin = makeMesh(`cooling_vent_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.11 * S, 0.22 * S, 0.008 * S, 2, 2.4)), matAlloy);
        ventFin.position.set(0, 0, -0.09 * S);
        ventOff.add(ventFin);

        const pegBracket = makeStrutBetween(`footpeg_mount_${tag}`, [sgn * 0.16 * S, 0.44 * S, -0.10 * S], [sgn * 0.26 * S, 0.38 * S, -0.10 * S], 0.018 * S, matAlloy, { parent: chassisPivot });
        const pegBar = makeMesh(`footpeg_bar_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.048 * S, 0.008 * S, 1, 2.4), matRubber);
        pegBar.position.set(sgn * 0.30 * S, 0.38 * S, -0.10 * S);
        chassisPivot.add(pegBracket, pegBar);
    }
    sideFairingGeo.dispose();

    const saddleBase = makeMesh('saddle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.055 * S, 0.56 * S, 0.016 * S, 2, 2.4)), matTrim);
    saddleBase.position.set(0, L.seatY - 0.025 * S, L.seatZ);
    const saddleCushion = makeMesh('saddle_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.075 * S, 0.52 * S, 0.026 * S, 2, 2.5)), matSaddle);
    saddleCushion.position.set(0, L.seatY + 0.022 * S, L.seatZ);
    const saddleBackrest = makeMesh('saddle_backrest', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.075 * S, 0.020 * S, 2, 2.5)), matSaddle);
    saddleBackrest.position.set(0, L.seatY + 0.08 * S, L.seatZ - 0.24 * S);
    saddleBackrest.rotation.x = -0.22;
    chassisPivot.add(saddleBase, saddleCushion, saddleBackrest);

    const tailFairing = makeMesh('tail_fairing', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.15 * S, 0.34 * S, 0.024 * S, 2, 2.4)), matBody);
    tailFairing.position.set(0, 0.76 * S, -L.halfL + 0.18 * S);
    const tailBezel = makeMesh('taillight_bezel', makeRecessedPanel(0.24 * S, 0.075 * S, 0.055 * S, 0.014 * S, 0.024 * S, 0.005 * S, { upAxis: '-z' }), matTrim);
    tailBezel.position.set(0, 0.77 * S, -L.halfL + 0.015 * S);
    const tailLens = makeMesh('taillight_lens', makeRoundedBox(0.20 * S, 0.036 * S, 0.020 * S, 0.006 * S, 1, 2.6), matTail, false);
    tailLens.position.set(0, 0.77 * S, -L.halfL - 0.006 * S);
    chassisPivot.add(tailFairing, tailBezel, tailLens);

    const wingletGeo = makeLoftSurface(
        [[0, 0, 0], [0.16 * S, 0.03 * S, -0.05 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.24 * S },
            { t: 1, profile: 'airfoil', thickness: 0.012 * S, chord: 0.12 * S }
        ],
        { normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    for (const sgn of [-1, 1]) {
        const w = makeMesh(`aero_winglet_${sgn > 0 ? 'l' : 'r'}`, wingletGeo, matTrim);
        w.position.set(sgn * 0.14 * S, 0.74 * S, -L.halfL + 0.24 * S);
        if (sgn < 0) w.rotation.z = Math.PI;
        chassisPivot.add(w);
    }
    wingletGeo.dispose();

    const antBase = makeMesh('side_antenna_base', makeRoundedBox(0.045 * S, 0.065 * S, 0.065 * S, 0.010 * S, 1, 2.4), matTrim);
    antBase.position.set(0.16 * S, 0.80 * S, -L.halfL + 0.16 * S);
    const antMast = makeStrutBetween('side_antenna_mast', [0.17 * S, 0.82 * S, -L.halfL + 0.16 * S], [0.20 * S, 1.16 * S, -L.halfL + 0.08 * S], [0.009 * S, 0.005 * S], matAlloy, { parent: chassisPivot });
    const antTip = makeMesh('side_antenna_tip', makeRoundedBox(0.022 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.5), matGlow, false);
    antTip.position.set(0.20 * S, 1.17 * S, -L.halfL + 0.08 * S);
    chassisPivot.add(antBase, antMast, antTip);

    const swingarm = makeStrutBetween('rear_swingarm_r', [-0.14 * S, 0.46 * S, -0.18 * S], [-0.20 * S, L.podY + 0.05 * S, L.rearPodZ], [0.042 * S, 0.036 * S], matAlloy, { embed: 0.03 * S, parent: chassisPivot });
    const rearShock = makeStrutBetween('rear_shock_strut', [-0.08 * S, 0.66 * S, -0.34 * S], [-0.14 * S, L.podY + 0.10 * S, L.rearPodZ + 0.10 * S], [0.026 * S, 0.020 * S], matTrim, { embed: 0.025 * S, parent: chassisPivot });
    const rearBridge = makeStrutBetween('rear_pod_bridge', [0, 0.56 * S, L.rearPodZ + 0.24 * S], [0, L.podY + 0.08 * S, L.rearPodZ], 0.036 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });
    chassisPivot.add(swingarm, rearShock, rearBridge);

    if (hasCargoBox) {
        const rackL = makeStrutBetween('cargo_rack_l', [0.12 * S, 0.78 * S, -L.halfL + 0.22 * S], [0.13 * S, 0.85 * S, -L.halfL + 0.02 * S], 0.016 * S, matAlloy, { parent: chassisPivot });
        const rackR = makeStrutBetween('cargo_rack_r', [-0.12 * S, 0.78 * S, -L.halfL + 0.22 * S], [-0.13 * S, 0.85 * S, -L.halfL + 0.02 * S], 0.016 * S, matAlloy, { parent: chassisPivot });
        const cargoBase = makeMesh('cargo_box_base', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.34 * S, 0.020 * S, 2, 2.4)), matTrim);
        cargoBase.position.set(0, 0.90 * S, -L.halfL + 0.14 * S);
        chassisPivot.add(rackL, rackR, cargoBase);

        const cargoLidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, L.cargoHingeY, L.cargoHingeZ], {
            role: 'cargo_lid', axes: ['x'], limitsDeg: { x: [-75, 0] }
        }));
        const cargoLidOff = makeOffsetGroup(cargoLidPivot, 'cargo_lid_offset', { rot: [-openAmount * 1.15, 0, 0] });
        const lidShell = makeMesh('cargo_lid_shell', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.095 * S, 0.36 * S, 0.024 * S, 2, 2.5)), matBody);
        lidShell.position.set(0, 0.048 * S, 0.15 * S);
        const lidLatch = makeMesh('cargo_lid_latch', makeRoundedBox(0.08 * S, 0.035 * S, 0.028 * S, 0.006 * S, 1, 2.4), matAlloy);
        lidLatch.position.set(0, 0.022 * S, 0.33 * S);
        const refL = makeMesh('cargo_reflector_l', makeRoundedBox(0.055 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.4), matTail, false);
        refL.position.set(0.11 * S, 0.048 * S, -0.028 * S);
        const refR = makeMesh('cargo_reflector_r', makeRoundedBox(0.055 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.4), matTail, false);
        refR.position.set(-0.11 * S, 0.048 * S, -0.028 * S);
        cargoLidOff.add(lidShell, lidLatch, refL, refR);
    }

    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.steerY, L.steerZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));

    const steerStem = makeStrutBetween('steer_column', [0, -0.14 * S, -0.04 * S], [0, 0.18 * S, -0.08 * S], 0.034 * S, matTrim, { parent: steerPivot });
    const clampTop = makeMesh('triple_clamp_top', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.032 * S, 0.09 * S, 0.008 * S, 2, 2.4)), matAlloy);
    clampTop.position.set(0, 0.12 * S, -0.04 * S);
    const clampBot = makeMesh('triple_clamp_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.09 * S, 0.008 * S, 2, 2.4)), matAlloy);
    clampBot.position.set(0, -0.10 * S, 0.02 * S);
    steerPivot.add(steerStem, clampTop, clampBot);

    const frontPodRelZ = L.frontPodZ - L.steerZ;
    const frontPodRelY = L.podY - L.steerY;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fork = makeStrutBetween(
            `fork_tube_${tag}`,
            [sgn * 0.11 * S, 0.12 * S, -0.04 * S],
            [sgn * (L.rPod * 0.88), frontPodRelY + 0.05 * S, frontPodRelZ],
            L.rFork, matAlloy, { embed: 0.025 * S, parent: steerPivot }
        );
        const guard = makeMesh(`fork_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.24 * S, 0.075 * S, 0.012 * S, 2, 2.4)), matBody);
        guard.position.set(sgn * 0.16 * S, -0.22 * S, frontPodRelZ * 0.45);
        guard.rotation.x = 0.28;
        steerPivot.add(fork, guard);
    }

    const barGeo = makeTaperedTube(
        [[-L.barHalfW, 0.17 * S, -0.14 * S], [-0.14 * S, 0.18 * S, -0.07 * S], [0.14 * S, 0.18 * S, -0.07 * S], [L.barHalfW, 0.17 * S, -0.14 * S]],
        0.017 * S, 16, 8
    );
    steerPivot.add(makeMesh('handlebar_bar', barGeo, matAlloy));
    barGeo.dispose();

    const gripGeo = makeLatheProfile([[0, -0.065 * S], [L.rGrip, -0.065 * S], [L.rGrip, 0.065 * S], [0, 0.065 * S]], 10);
    gripGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`grip_${tag}`, gripGeo, matRubber);
        grip.position.set(sgn * (L.barHalfW - 0.04 * S), 0.17 * S, -0.13 * S);
        grip.rotation.y = sgn * 0.24;
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.10 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), matAlloy);
        lever.position.set(sgn * (L.barHalfW - 0.08 * S), 0.165 * S, -0.095 * S);
        lever.rotation.y = sgn * 0.20;

        const mArm = makeStrutBetween(`mirror_arm_${tag}`, [sgn * 0.24 * S, 0.18 * S, -0.10 * S], [sgn * 0.34 * S, 0.30 * S, -0.08 * S], 0.009 * S, matTrim, { parent: steerPivot });
        const mCap = makeMesh(`mirror_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.032 * S, 0.012 * S, 2, 2.5)), matBody);
        mCap.position.set(sgn * 0.37 * S, 0.31 * S, -0.08 * S);
        mCap.rotation.y = -sgn * 0.20;
        const mGlass = makeMesh(`mirror_glass_${tag}`, makeRoundedBox(0.092 * S, 0.048 * S, 0.008 * S, 0.004 * S, 1, 2.4), matGlass, false);
        mGlass.position.set(sgn * 0.37 * S, 0.31 * S, -0.096 * S);
        mGlass.rotation.y = -sgn * 0.20;
        steerPivot.add(grip, lever, mArm, mCap, mGlass);
    }
    gripGeo.dispose();

    const dashGroup = makeGroup('dash_cluster');
    dashGroup.position.set(0, 0.20 * S, -0.02 * S);
    dashGroup.rotation.x = -0.58;
    const dashHousing = makeMesh('dash_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.13 * S, 0.010 * S, 2, 2.4)), matTrim);
    dashGroup.add(dashHousing);
    steerPivot.add(dashGroup);
    mountSurfaceDecal('dash_hud_decal', dashHousing, decalHudMat, [0.20 * S, 0.098 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: false, parent: dashGroup
    });

    const frontCowl = makeMesh('front_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.22 * S, 0.036 * S, 2, 2.5)), matBody);
    frontCowl.position.set(0, 0.04 * S, 0.12 * S);
    frontCowl.rotation.x = 0.22;
    const windscreen = makeMesh('windscreen_glass', makeRoundedBox(0.28 * S, 0.24 * S, 0.022 * S, 0.010 * S, 2, 2.5), matGlass, false);
    windscreen.position.set(0, 0.27 * S, 0.07 * S);
    windscreen.rotation.x = -0.46;
    const hlBezel = makeMesh('headlight_bezel', makeRecessedPanel(0.24 * S, 0.095 * S, 0.06 * S, 0.016 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    hlBezel.position.set(0, 0.02 * S, 0.22 * S);
    const hlL = makeMesh('headlight_lens_l', makeRoundedBox(0.082 * S, 0.045 * S, 0.022 * S, 0.008 * S, 1, 2.6), matGlow, false);
    hlL.position.set(0.056 * S, 0.02 * S, 0.242 * S);
    const hlR = makeMesh('headlight_lens_r', makeRoundedBox(0.082 * S, 0.045 * S, 0.022 * S, 0.008 * S, 1, 2.6), matGlow, false);
    hlR.position.set(-0.056 * S, 0.02 * S, 0.242 * S);
    steerPivot.add(frontCowl, windscreen, hlBezel, hlL, hlR);

    const shroudGeo = makeLatheProfile([
        [L.rRotor + 0.015 * S, L.podH * 0.5],
        [L.rPod, L.podH * 0.42],
        [L.rPod + 0.018 * S, 0],
        [L.rPod - 0.015 * S, -L.podH * 0.5],
        [L.rRotor + 0.015 * S, -L.podH * 0.44],
        [L.rRotor + 0.015 * S, L.podH * 0.5]
    ], 20);
    const trimRingGeo = new THREE.TorusGeometry(L.rPod * 0.96, 0.016 * S, 8, 20);
    trimRingGeo.rotateX(Math.PI * 0.5);
    const glowRingGeo = new THREE.TorusGeometry(L.rRotor * 0.96, 0.014 * S, 8, 20);
    glowRingGeo.rotateX(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.045 * S], [0.068 * S, -0.045 * S], [0.075 * S, 0], [0.058 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const bladeGeo = makeRoundedBox(L.rRotor * 0.86, 0.014 * S, 0.055 * S, 0.004 * S, 1, 2.4);

    const podConfigs = [
        { tag: 'front', host: steerPivot, pos: [0, frontPodRelY, frontPodRelZ] },
        { tag: 'rear', host: chassisPivot, pos: [0, L.podY, L.rearPodZ] }
    ];
    for (const cfg of podConfigs) {
        const podGroup = makeGroup(`repulsor_pod_${cfg.tag}`);
        podGroup.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);

        const shroud = makeMesh(`pod_shroud_${cfg.tag}`, shroudGeo, matTrim);
        const upperLip = makeMesh(`pod_lip_${cfg.tag}`, trimRingGeo, matBody);
        upperLip.position.y = L.podH * 0.46;
        const glowRing = makeMesh(`pod_glow_${cfg.tag}`, glowRingGeo, matGlow, false);
        glowRing.position.y = -L.podH * 0.42;
        const coreHub = makeMesh(`pod_core_${cfg.tag}`, hubGeo, matAlloy);
        podGroup.add(shroud, upperLip, glowRing, coreHub);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const skid = makeMesh(`pod_skid_${cfg.tag}_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.042 * S, 0.24 * S, 0.010 * S, 2, 2.4)), matRubber);
            skid.position.set(sgn * (L.rPod * 0.72), -L.podH * 0.54, 0);
            const vane = makeStrutBetween(`pod_vane_${cfg.tag}_${sTag}`, [sgn * 0.05 * S, 0.02 * S, 0], [sgn * L.rPod * 0.90, 0.02 * S, 0], 0.014 * S, matAlloy, { parent: podGroup });
            podGroup.add(skid, vane);
        }
        cfg.host.add(podGroup);

        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${cfg.tag}_pivot`, cfg.host, cfg.pos, {
            role: 'hover_rotor', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 240, spinAxis: 'y' }
        }));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const blade = makeMesh(`pod_blade_${cfg.tag}_${i}`, bladeGeo, matRotor);
            blade.position.set(Math.cos(ang) * L.rRotor * 0.46, -0.008 * S, Math.sin(ang) * L.rRotor * 0.46);
            blade.rotation.set(0.28, -ang, 0);
            rotorPivot.add(blade);
        }
    }
    shroudGeo.dispose();
    trimRingGeo.dispose();
    glowRingGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.06 * S, L.seatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', steerPivot, [0, frontPodRelY - L.podH * 0.52, frontPodRelZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [0, L.podY - L.podH * 0.52, L.rearPodZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_hover_bike', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rPod.toFixed(4)),
            wheelbase: Number((L.frontPodZ - L.rearPodZ).toFixed(4))
        }
    });
}