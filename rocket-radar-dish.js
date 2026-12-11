// Asset: rocket_radar_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Azimuth Yaw + Dish Pitch + Telescoping Elevation Piston)

export const meta = {
    id: 'rocket_radar_dish',
    name: 'Rocket Telemetry Radar Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_tracking', 'pipe_ports'],
    sceneTags: ['rocket', 'radar', 'dish', 'space', 'telemetry', 'antenna', 'machinery', 'launchpad'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_cream', options: ['nasa_cream', 'orbital_navy', 'launch_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasSideTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        hasFeedArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Launchpad Deep-Space', values: { colorway: 'nasa_cream', accentColor: '', dishRadius: 1.0, hasSideTelemetryPod: true, hasFeedArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Relay', values: { colorway: 'orbital_navy', accentColor: '', dishRadius: 0.80, hasSideTelemetryPod: false, hasFeedArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Orbital Array', values: { colorway: 'launch_hazard', accentColor: '', dishRadius: 1.25, hasSideTelemetryPod: true, hasFeedArray: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Telemetry Lock', values: { colorway: 'orbital_navy', accentColor: '#00E5FF', dishRadius: 1.05, hasSideTelemetryPod: true, hasFeedArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean High-Gain Dish', values: { colorway: 'launch_hazard', accentColor: '#FF9E2C', dishRadius: 1.15, hasSideTelemetryPod: false, hasFeedArray: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rocket_launch_gantry', 'orbital_fuel_tank', 'mission_control_console', 'lunar_rover_probe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, buildTelescopingPiston,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_cream', 'orbital_navy', 'launch_hazard'], 'nasa_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.80, 1.25, 1.0);
    const hasSideTelemetryPod = options.hasSideTelemetryPod !== undefined ? Boolean(options.hasSideTelemetryPod) : true;
    const hasFeedArray = options.hasFeedArray !== undefined ? Boolean(options.hasFeedArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, hasSideTelemetryPod, hasFeedArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nasa_cream: { dish: '#EEF2F6', housing: '#3E4652', trim: '#E05A2B', chrome: '#C4D0DC', base: '#626A75', rubber: '#262B33', glow: '#00E5FF' },
        orbital_navy: { dish: '#DCE6F2', housing: '#2A3950', trim: '#2F6FD6', chrome: '#B8C6D6', base: '#4E5663', rubber: '#202630', glow: '#00E5FF' },
        launch_hazard: { dish: '#E8E4D8', housing: '#363B44', trim: '#E69F24', chrome: '#C8B89A', base: '#585E68', rubber: '#242830', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishVal = 0.78 * dishRadius * S;
    const dishDepthVal = 0.28 * dishRadius * S;
    const trunnionLocalYVal = Math.max(0.72 * S, rDishVal + 0.24 * S);
    const dishOffsetZVal = 0.20 * S;
    const feedTipZVal = dishOffsetZVal + dishDepthVal + 0.48 * rDishVal;

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        baseW: 1.56 * S,
        baseH: 0.20 * S,
        baseD: 1.56 * S,
        pedTopY: 0.88 * S,
        slewY: 0.88 * S,
        rPedBot: 0.56 * S,
        rPedTop: 0.44 * S,
        rSlew: 0.47 * S,
        deckH: 0.14 * S,
        yokeHalfW: 0.39 * S,
        trunnionLocalY: trunnionLocalYVal,
        rDish: rDishVal,
        dishDepth: dishDepthVal,
        dishOffsetZ: dishOffsetZVal,
        feedTipZ: feedTipZVal,
        pitchRestRad: -0.48,
        hasSideTelemetryPod,
        hasFeedArray
    });

    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_radar_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.46
    });
    const matChrome = makeMat('mat_radar_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_radar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_housing) matByName.mat_radar_housing.color.set(p.housing);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_chrome) matByName.mat_radar_chrome.color.set(p.chrome);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_rubber) matByName.mat_radar_rubber.color.set(p.rubber);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.35);
            setNightEmissive(matByName.mat_radar_glow, g, 1.65);
        }
    });

    // ---- 1. Static Foundation & Pedestal (animGroup) ----
    const baseSlab = markNamedPart(makeMesh(
        'radar_concrete_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, L.smoothness)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const baseRim = makeMesh(
        'radar_base_trim_plinth',
        makeRoundedBox(L.baseW * 0.86, 0.06 * S, L.baseD * 0.86, 0.02 * S, 2, L.smoothness),
        matHousing
    );
    baseRim.position.set(0, L.baseH + 0.02 * S, 0);
    animGroup.add(baseRim);

    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`radar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.018 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pedSeg = lodSeg(20, 12);
    const pedDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedBot, 0],
        [L.rPedBot, 0.08 * S],
        [L.rPedBot * 0.88, 0.14 * S],
        [L.rPedTop, 0.58 * S],
        [L.rSlew, 0.62 * S],
        [L.rSlew, 0.68 * S],
        [0, 0.68 * S]
    ], pedSeg));
    const pedDrum = markNamedPart(makeMesh('radar_pedestal_drum', pedDrumGeo, matHousing));
    pedDrum.position.set(0, L.baseH, 0);
    animGroup.add(pedDrum);

    const buttressPts = [
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.08 * S],
        [0.06 * S, 0.52 * S],
        [0, 0.52 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.10 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`radar_pedestal_buttress_${i + 1}`, buttressGeo, matHousing);
        fin.rotation.y = ang;
        fin.position.set(Math.sin(ang) * (L.rPedTop - 0.04 * S), L.baseH + 0.01 * S, Math.cos(ang) * (L.rPedTop - 0.04 * S));
        animGroup.add(fin);
    }
    buttressGeo.dispose();

    const frontBay = markNamedPart(makeMesh(
        'radar_front_control_bay',
        makeRecessedPanel(0.42 * S, 0.36 * S, 0.14 * S, 0.036 * S, 0.04 * S, 0.012 * S, { upAxis: '+z' }),
        matHousing
    ));
    frontBay.position.set(0, L.baseH + 0.34 * S, L.rPedTop + 0.05 * S);
    animGroup.add(frontBay);

    const matStatusScreen = makeCanvasDecal('mat_radar_status_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = 'rgba(0,229,255,0.45)';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.52);
        ctx2d.lineTo(w * 0.44, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('DS-09', w * 0.55, h * 0.38, w * 0.38);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LOCK OK', w * 0.55, h * 0.58, w * 0.38);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.55, h * 0.68, w * 0.32, 16);
    }, {
        width: 512, height: 384, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('radar_status_decal', frontBay, matStatusScreen, [0.32 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.04 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.16 * S], [0.06 * S, 0.16 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedTop + 0.02 * S), L.baseH + 0.28 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const rearVent = makeMesh(
        'radar_pedestal_rear_vent',
        makeRecessedPanel(0.36 * S, 0.28 * S, 0.12 * S, 0.03 * S, 0.035 * S, 0.01 * S, { upAxis: '-z' }),
        matHousing
    );
    rearVent.position.set(0, L.baseH + 0.34 * S, -(L.rPedTop + 0.04 * S));
    animGroup.add(rearVent);

    if (L.hasSideTelemetryPod) {
        const podBox = markNamedPart(makeMesh(
            'radar_side_telemetry_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.40 * S, 0.028 * S, 2, L.smoothness)),
            matHousing
        ));
        podBox.position.set(0.56 * S, L.baseH + 0.21 * S, -0.34 * S);
        animGroup.add(podBox);

        const podCap = makeMesh(
            'radar_side_pod_cap',
            makeRoundedBox(0.34 * S, 0.05 * S, 0.42 * S, 0.014 * S, 2, L.smoothness),
            matTrim
        );
        podCap.position.set(0.56 * S, L.baseH + 0.44 * S, -0.34 * S);
        animGroup.add(podCap);

        const podCableGeo = makeTaperedTube([
            [0.44 * S, L.baseH + 0.28 * S, -0.30 * S],
            [0.40 * S, L.baseH + 0.16 * S, -0.22 * S],
            [0.34 * S, L.baseH + 0.24 * S, -0.14 * S]
        ], 0.032 * S, 12, 8);
        animGroup.add(makeMesh('radar_side_pod_cable', podCableGeo, matRubber));
        podCableGeo.dispose();

        const dialCapGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.035 * S], [0.075 * S, 0.045 * S], [0, 0.045 * S]], 14);
        const dialCap = makeMesh('radar_side_pod_dial', dialCapGeo, matChrome);
        dialCap.rotation.x = Math.PI * 0.5;
        dialCap.position.set(0.56 * S, L.baseH + 0.28 * S, -0.14 * S);
        animGroup.add(dialCap);
        dialCapGeo.dispose();

        const matDial = makeCanvasDecal('mat_radar_pod_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181E28';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE6F2';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('radar_pod_dial_face', dialCap, matDial, [0.13 * S, 0.13 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Rotating Azimuth Turret (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew * 1.04, L.rSlew * 0.90, 0.48),
        0.07 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }
    ));
    slewGearGeo.rotateX(Math.PI * 0.5);
    const slewGear = markNamedPart(makeMesh('radar_slew_gear', slewGearGeo, matChrome));
    slewGear.position.set(0, 0.03 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.05 * S],
        [L.rSlew * 0.96, 0.05 * S],
        [L.rSlew * 0.96, L.deckH],
        [L.rSlew * 0.88, L.deckH + 0.03 * S],
        [0, L.deckH + 0.03 * S]
    ], pedSeg));
    const turretDeck = markNamedPart(makeMesh('radar_turret_deck', deckGeo, matHousing));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    const yokePts = [
        [-0.26 * S, 0.08 * S],
        [0.24 * S, 0.08 * S],
        [0.16 * S, L.trunnionLocalY + 0.12 * S],
        [-0.16 * S, L.trunnionLocalY + 0.12 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.13 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const bearingGeo = makeLatheProfile([
        [0, -0.09 * S], [0.14 * S, -0.09 * S], [0.15 * S, -0.04 * S],
        [0.15 * S, 0.04 * S], [0.14 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    bearingGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`radar_yoke_arm_${tag}`, yokeGeo, matDish));
        arm.position.set(sgn * L.yokeHalfW, 0, 0);
        turretYawPivot.add(arm);

        const stripe = makeMesh(
            `radar_yoke_stripe_${tag}`,
            makeRoundedBox(0.145 * S, 0.08 * S, 0.32 * S, 0.012 * S, 1, 2.5),
            matTrim
        );
        stripe.position.set(sgn * L.yokeHalfW, L.deckH + 0.24 * S, 0);
        turretYawPivot.add(stripe);

        const bearing = makeMesh(`radar_trunnion_bearing_${tag}`, bearingGeo, matChrome);
        bearing.position.set(sgn * L.yokeHalfW, L.trunnionLocalY, 0);
        turretYawPivot.add(bearing);
    }
    yokeGeo.dispose();
    bearingGeo.dispose();

    const rearMotor = markNamedPart(makeMesh(
        'radar_azimuth_motor_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.32 * S, 0.03 * S, 2, L.smoothness)),
        matHousing
    ));
    rearMotor.position.set(0, L.deckH + 0.14 * S, -0.34 * S);
    turretYawPivot.add(rearMotor);

    const finGeo = makeRoundedBox(0.46 * S, 0.026 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`radar_motor_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.deckH + 0.06 * S + f * 0.058 * S, -0.50 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const mastBase = makeMesh(
        'radar_beacon_mast_base',
        makeRoundedBox(0.10 * S, 0.08 * S, 0.12 * S, 0.015 * S, 1, 2.5),
        matHousing
    );
    mastBase.position.set(L.yokeHalfW + 0.09 * S, L.trunnionLocalY - 0.06 * S, -0.10 * S);
    turretYawPivot.add(mastBase);

    const whipMast = makeStrutBetween(
        'radar_asymmetric_whip_mast',
        [L.yokeHalfW + 0.09 * S, L.trunnionLocalY - 0.04 * S, -0.10 * S],
        [L.yokeHalfW + 0.12 * S, L.trunnionLocalY + 0.52 * S, -0.14 * S],
        [0.022 * S, 0.010 * S],
        matChrome,
        { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot }
    );
    const whipBeacon = makeMesh('radar_obstruction_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    whipBeacon.position.set(L.yokeHalfW + 0.12 * S, L.trunnionLocalY + 0.54 * S, -0.14 * S);
    turretYawPivot.add(whipBeacon);

    // ---- 3. Elevating Dish Assembly (barrel_pitch_pivot -> dish_pitch_offset) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 10] }
    }));
    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [L.pitchRestRad, 0, 0] });

    const trunnionAxle = makeStrutBetween(
        'radar_trunnion_axle',
        [-L.yokeHalfW, 0, 0],
        [L.yokeHalfW, 0, 0],
        0.065 * S,
        matChrome,
        { embed: 0.02 * S, radialSeg: 10, parent: dishOffset }
    );

    const cradleBox = markNamedPart(makeMesh(
        'radar_dish_receiver_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.38 * S, 0.34 * S, 0.036 * S, 2, L.smoothness)),
        matHousing
    ));
    cradleBox.position.set(0, 0, 0.02 * S);
    dishOffset.add(cradleBox);

    const rearCounterweight = makeMesh(
        'radar_dish_counterweight',
        makeRoundedBox(0.38 * S, 0.24 * S, 0.16 * S, 0.024 * S, 2, L.smoothness),
        matTrim
    );
    rearCounterweight.position.set(0, -0.02 * S, -0.18 * S);
    dishOffset.add(rearCounterweight);

    const dishPairs = [];
    const steps = 8;
    const shellThick = 0.048 * S;
    dishPairs.push([0, -shellThick]);
    for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const r = u * L.rDish;
        const y = u * u * L.dishDepth - shellThick * (1 - 0.25 * u);
        dishPairs.push([r, y]);
    }
    dishPairs.push([L.rDish + 0.026 * S, L.dishDepth + 0.015 * S]);
    dishPairs.push([L.rDish + 0.014 * S, L.dishDepth + 0.048 * S]);
    dishPairs.push([L.rDish - 0.024 * S, L.dishDepth + 0.042 * S]);
    for (let i = steps - 1; i >= 1; i--) {
        const u = i / steps;
        const r = u * L.rDish;
        const y = u * u * L.dishDepth + 0.008 * S;
        dishPairs.push([r, y]);
    }
    dishPairs.push([0, 0.012 * S]);

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPairs, lodSeg(24, 16)));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, 0, L.dishOffsetZ);
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    const rimBandGeo = new THREE.TorusGeometry(L.rDish + 0.012 * S, 0.028 * S, 8, lodSeg(24, 16));
    const rimBand = makeMesh('radar_dish_rim_trim', rimBandGeo, matTrim);
    rimBand.position.set(0, 0, L.dishOffsetZ + L.dishDepth + 0.028 * S);
    dishOffset.add(rimBand);
    rimBandGeo.dispose();

    const centerCapGeo = makeLatheProfile([
        [0, 0], [0.22 * L.rDish, 0], [0.20 * L.rDish, 0.045 * S], [0, 0.045 * S]
    ], 16);
    centerCapGeo.rotateX(Math.PI * 0.5);
    const centerCap = makeMesh('radar_dish_center_cap', centerCapGeo, matHousing);
    centerCap.position.set(0, 0, L.dishOffsetZ + 0.004 * S);
    dishOffset.add(centerCap);
    centerCapGeo.dispose();

    const matDishTarget = makeCanvasDecal('mat_radar_dish_target', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242B35';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF2F6';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TELEMETRY', w * 0.5, h * 0.54, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('radar_center_emblem', centerCap, matDishTarget, [0.34 * L.rDish, 0.34 * L.rDish], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: dishOffset
    });

    const ribPts = [
        [0.14 * L.rDish, -0.08 * S],
        [0.86 * L.rDish, L.dishDepth * 0.72 - 0.05 * S],
        [0.86 * L.rDish, L.dishDepth * 0.72 + 0.01 * S],
        [0.14 * L.rDish, 0.01 * S]
    ];
    const ribGeo = makeBeveledExtrude(ribPts, 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 });
    ribGeo.rotateY(Math.PI * 0.5);
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        const rib = makeMesh(`radar_back_rib_${r + 1}`, ribGeo, matHousing);
        rib.rotation.z = ang;
        rib.position.set(0, 0, L.dishOffsetZ - 0.01 * S);
        dishOffset.add(rib);
    }
    ribGeo.dispose();

    // ---- 4. Focal Feed Horn & Tripod Struts ----
    const feedBaseZ = L.feedTipZ - 0.22 * S;
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.5;
        const anchorR = 0.68 * L.rDish;
        const anchorZ = L.dishOffsetZ + 0.68 * 0.68 * L.dishDepth;
        makeStrutBetween(
            `radar_feed_strut_${k + 1}`,
            [Math.cos(ang) * anchorR, Math.sin(ang) * anchorR, anchorZ],
            [Math.cos(ang) * 0.07 * S, Math.sin(ang) * 0.07 * S, feedBaseZ + 0.06 * S],
            [0.026 * S, 0.018 * S],
            matChrome,
            { embed: 0.02 * S, radialSeg: 8, parent: dishOffset }
        );
    }

    const feedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.115 * S, 0.05 * S],
        [0.115 * S, 0.14 * S],
        [0.08 * S, 0.18 * S],
        [0.08 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14));
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feed_horn', feedGeo, matHousing));
    feedHorn.position.set(0, 0, feedBaseZ);
    dishOffset.add(feedHorn);
    feedGeo.dispose();

    const feedCollarGeo = new THREE.TorusGeometry(0.116 * S, 0.018 * S, 8, 16);
    const feedCollar = makeMesh('radar_feed_collar', feedCollarGeo, matTrim);
    feedCollar.position.set(0, 0, feedBaseZ + 0.095 * S);
    dishOffset.add(feedCollar);
    feedCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, L.feedTipZ - 0.01 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterLens = makeMesh('radar_feed_emitter_lens', new THREE.SphereGeometry(0.062 * S, 12, 10), matGlow, false);
    emitterLens.scale.set(1, 1, 0.65);
    corePivot.add(emitterLens);

    if (L.hasFeedArray) {
        const podGeo = makeRoundedBox(0.10 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (let p = 0; p < 4; p++) {
            const ang = (p / 4) * Math.PI * 2;
            const px = Math.cos(ang) * (L.rDish + 0.01 * S);
            const py = Math.sin(ang) * (L.rDish + 0.01 * S);
            const sensor = makeMesh(`radar_rim_sensor_${p + 1}`, podGeo, matHousing);
            sensor.position.set(px, py, L.dishOffsetZ + L.dishDepth + 0.01 * S);
            sensor.rotation.z = ang;
            dishOffset.add(sensor);
        }
        podGeo.dispose();

        const subArm = makeStrutBetween(
            'radar_aux_transponder_arm',
            [-(L.rDish * 0.78), 0.18 * S, L.dishOffsetZ + L.dishDepth * 0.55],
            [-(L.rDish + 0.18 * S), 0.24 * S, L.dishOffsetZ + L.dishDepth + 0.06 * S],
            0.026 * S,
            matChrome,
            { embed: 0.02 * S, radialSeg: 8, parent: dishOffset }
        );
        const auxPod = markNamedPart(makeMesh(
            'radar_aux_transponder_pod',
            makeRoundedBox(0.14 * S, 0.16 * S, 0.22 * S, 0.024 * S, 2, L.smoothness),
            matTrim
        ));
        auxPod.position.set(-(L.rDish + 0.20 * S), 0.24 * S, L.dishOffsetZ + L.dishDepth + 0.08 * S);
        dishOffset.add(auxPod);

        const auxLens = makeMesh('radar_aux_transponder_lens', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
        auxLens.position.set(-(L.rDish + 0.20 * S), 0.24 * S, L.dishOffsetZ + L.dishDepth + 0.19 * S);
        dishOffset.add(auxLens);
    }

    // ---- 5. Coupled Telescoping Elevation Hydraulic Piston ----
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot,
        [0, L.deckH + 0.02 * S, 0.28 * S],
        dishOffset,
        [0, -0.18 * S, 0.14 * S],
        [0.044 * S, 0.026 * S],
        { cylinder: matHousing, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.65 }
    );

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', dishOffset, [0, 0, L.feedTipZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.rPedTop + 0.18 * S), L.baseH + 0.28 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedTop + 0.18 * S, L.baseH + 0.28 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, pedDrum], { name: 'col_radar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(dishOffset, { name: 'col_radar_dish', type: 'box', parentNode: dishOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}