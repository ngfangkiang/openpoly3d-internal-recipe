// Asset: parabolic_dish_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Azimuth Yaw + Elevation Pitch + Coupled Hydraulic Actuator)
// Features: Double-walled parabolic reflector, quadripod Cassegrain feed horn, backing truss, optional radome shroud & LNA telemetry pod.

export const meta = {
    id: 'parabolic_dish_antenna',
    name: 'Parabolic Dish Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_tracking', 'signal_relay', 'pipe_ports'],
    sceneTags: ['antenna', 'parabolic', 'dish', 'radar', 'satellite', 'space', 'machinery', 'comms'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'deep_space_white', options: ['deep_space_white', 'orbital_navy', 'desert_telemetry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.95, min: 0.72, max: 1.22, step: 0.05 },
        elevationDeg: { type: 'number', group: 'state', default: 32, min: 10, max: 65, step: 5 },
        hasRadomeShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Deep Space Relay', values: { colorway: 'deep_space_white', accentColor: '', dishRadius: 0.95, elevationDeg: 32, hasRadomeShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Dish', values: { colorway: 'orbital_navy', accentColor: '', dishRadius: 0.75, elevationDeg: 20, hasRadomeShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Telemetry Array', values: { colorway: 'desert_telemetry', accentColor: '', dishRadius: 1.2, elevationDeg: 42, hasRadomeShroud: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Uplink', values: { colorway: 'orbital_navy', accentColor: '#00E5FF', dishRadius: 1.0, elevationDeg: 48, hasRadomeShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Rim Dish', values: { colorway: 'deep_space_white', accentColor: '#FF9E2C', dishRadius: 1.08, elevationDeg: 18, hasRadomeShroud: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_comms_terminal', 'solar_array_tracker', 'radar_control_shelter', 'cryo_coolant_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['deep_space_white', 'orbital_navy', 'desert_telemetry'], 'deep_space_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadiusRaw = clamp(options.dishRadius, 0.72, 1.22, 0.95);
    const elevationDeg = clamp(options.elevationDeg, 10, 65, 32);
    const hasRadomeShroud = options.hasRadomeShroud !== undefined ? Boolean(options.hasRadomeShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius: dishRadiusRaw, elevationDeg, hasRadomeShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        deep_space_white: { dish: '#EEF3F8', frame: '#454F5E', gear: '#C8A252', base: '#2B303A', rubber: '#22262E', glow: '#00E5FF' },
        orbital_navy: { dish: '#DCE4EE', frame: '#293B52', gear: '#B8C4D0', base: '#1E242E', rubber: '#1C2026', glow: '#38BDF8' },
        desert_telemetry: { dish: '#E8DEC8', frame: '#5C5142', gear: '#D4A24C', base: '#38332E', rubber: '#262320', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.deep_space_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishRadiusRaw * S;
    const focalLen = rDish * 0.64;
    const dishDepth = (rDish * rDish) / (4 * focalLen);

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH: 0.22 * S,
        baseD: 1.56 * S,
        rPedestal: 0.42 * S,
        slewY: 1.02 * S,
        rSlew: 0.46 * S,
        yokeH: 0.88 * S,
        yokeSpanX: 0.44 * S,
        rDish,
        focalLen,
        dishDepth,
        rHub: Math.max(0.24 * S, rDish * 0.27),
        rFeed: 0.085 * S,
        rSub: Math.max(0.11 * S, rDish * 0.13),
        elevRad: (elevationDeg * Math.PI) / 180,
        hasRadomeShroud
    });

    const matBase = makeMat('mat_dish_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matDish = makeMat('mat_dish_reflector', 'primary_surface', {
        color: pal.dish, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_dish_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matGear = makeMat('mat_dish_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_dish_chrome', 'metal_hardware', {
        color: '#D0DCE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_dish_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_dish_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.deep_space_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dish_reflector) matByName.mat_dish_reflector.color.set(p.dish);
        if (matByName.mat_dish_frame) matByName.mat_dish_frame.color.set(p.frame);
        if (matByName.mat_dish_gear) matByName.mat_dish_gear.color.set(p.gear);
        if (matByName.mat_dish_base) matByName.mat_dish_base.color.set(p.base);
        if (matByName.mat_dish_rubber) matByName.mat_dish_rubber.color.set(p.rubber);
        if (matByName.mat_dish_beacon) {
            matByName.mat_dish_beacon.color.set(g);
            setDayEmissive(matByName.mat_dish_beacon, g, 0.32);
            setNightEmissive(matByName.mat_dish_beacon, g, 1.55);
        }
    });

    const evalParabolaZ = (r) => (r * r) / (4 * L.focalLen);

    // 1. Static Pedestal Base & Ground Telemetry Control Box
    const plinth = markNamedPart(makeMesh('dish_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, 2.45), matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const boltPadGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.055 * S, 0.035 * S], [0.055 * S, 0.075 * S], [0, 0.075 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`dish_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltPadGeo, matGear);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.012 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltPadGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.24, 0],
        [L.rPedestal * 1.24, 0.08 * S],
        [L.rPedestal * 1.04, 0.14 * S],
        [L.rPedestal * 0.88, L.slewY - L.baseH - 0.12 * S],
        [L.rPedestal * 1.06, L.slewY - L.baseH - 0.04 * S],
        [L.rPedestal * 1.06, L.slewY - L.baseH + 0.02 * S],
        [0, L.slewY - L.baseH + 0.02 * S]
    ], lodSeg(20, 12));
    const pedestalCol = markNamedPart(makeMesh('dish_pedestal_column', pedGeo, matFrame));
    pedestalCol.position.set(0, L.baseH - 0.02 * S, 0);
    animGroup.add(pedestalCol);
    pedGeo.dispose();

    const gussetPts = [[0, 0], [0.28 * S, 0], [0.22 * S, 0.07 * S], [0.05 * S, 0.42 * S], [0, 0.42 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const gusset = makeMesh(`dish_pedestal_gusset_${i + 1}`, gussetGeo, matFrame);
        gusset.position.set(Math.cos(ang) * L.rPedestal * 0.84, L.baseH - 0.015 * S, Math.sin(ang) * L.rPedestal * 0.84);
        gusset.rotation.y = -ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.125 * S, 0], [0.125 * S, 0.032 * S],
        [0.095 * S, 0.032 * S], [0.095 * S, 0.14 * S], [0.065 * S, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`dish_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matGear);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.90), L.baseH + 0.24 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const ctrlBox = markNamedPart(makeMesh('dish_ground_ctrl_box', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.28 * S, 0.028 * S, 2, 2.5)), matFrame));
    ctrlBox.position.set(0.46 * S, L.baseH + 0.155 * S, 0.42 * S);
    animGroup.add(ctrlBox);

    const cableGeo = makeTaperedTube([
        [0.34 * S, L.baseH + 0.24 * S, 0.34 * S],
        [0.26 * S, L.baseH + 0.30 * S, 0.20 * S],
        [0.24 * S, L.baseH + 0.38 * S, 0.04 * S]
    ], 0.032 * S, 10, 8);
    animGroup.add(makeMesh('dish_ctrl_conduit', cableGeo, matRubber));
    cableGeo.dispose();

    const matScreen = makeCanvasDecal('mat_dish_ctrl_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        for (let i = 0; i <= 18; i++) {
            const px = 26 + (i / 18) * (w - 52);
            const py = h * 0.58 + Math.sin(i * 0.72) * (h * 0.16);
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2F1FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('LINK LOCK', 26, 54, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('AZ 360 / EL OK', 26, h - 30, w - 52);
    }, { width: 256, height: 192, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('dish_ctrl_screen_decal', ctrlBox, matScreen, [0.27 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Azimuth Rotary Turret & Twin Yoke Assembly
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(22, L.rSlew, L.rSlew * 0.87, 0.46), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    turretYawPivot.add(markNamedPart(makeMesh('dish_slew_gear', slewCogGeo, matGear)));
    slewCogGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0.03 * S], [L.rSlew * 0.96, 0.03 * S], [L.rSlew * 1.02, 0.09 * S],
        [L.rSlew * 0.96, 0.20 * S], [0, 0.20 * S]
    ], lodSeg(20, 12));
    const turntableDeck = markNamedPart(makeMesh('dish_turntable_deck', deckGeo, matFrame));
    turretYawPivot.add(turntableDeck);
    deckGeo.dispose();

    const yokePts = [
        [-0.17 * S, 0], [0.17 * S, 0], [0.13 * S, L.yokeH - 0.10 * S],
        [0.09 * S, L.yokeH + 0.08 * S], [-0.09 * S, L.yokeH + 0.08 * S],
        [-0.14 * S, L.yokeH - 0.10 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.12 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const yokeArmL = markNamedPart(makeMesh('dish_yoke_arm_l', yokeGeo, matFrame));
    yokeArmL.position.set(L.yokeSpanX, 0.14 * S, 0);
    const yokeArmR = markNamedPart(makeMesh('dish_yoke_arm_r', yokeGeo, matFrame));
    yokeArmR.position.set(-L.yokeSpanX, 0.14 * S, 0);
    turretYawPivot.add(yokeArmL, yokeArmR);
    yokeGeo.dispose();

    const trunCapGeo = makeLatheProfile([[0, -0.05 * S], [0.115 * S, -0.05 * S], [0.115 * S, 0.05 * S], [0.085 * S, 0.075 * S], [0, 0.075 * S]], 14);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`dish_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunCapGeo, matGear);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeSpanX + 0.055 * S), L.yokeH, 0);
        turretYawPivot.add(cap);
    }
    trunCapGeo.dispose();

    const motorPod = makeMesh('dish_elev_motor_pod', makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.025 * S, 2, 2.5), matFrame);
    motorPod.position.set(-(L.yokeSpanX + 0.11 * S), L.yokeH * 0.54, -0.02 * S);
    turretYawPivot.add(motorPod);

    const rearRack = markNamedPart(makeMesh('dish_turret_rear_rack', makeRoundedBox(0.56 * S, 0.30 * S, 0.24 * S, 0.026 * S, 2, 2.5), matFrame));
    rearRack.position.set(0, 0.30 * S, -0.34 * S);
    turretYawPivot.add(rearRack);

    const finGeo = makeRoundedBox(0.44 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`dish_rack_fin_${f + 1}`, finGeo, matRubber);
        fin.position.set(0, 0.22 * S + f * 0.075 * S, -0.465 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const dialPodGeo = makeLatheProfile([[0, -0.03 * S], [0.095 * S, -0.03 * S], [0.095 * S, 0.03 * S], [0, 0.03 * S]], 16);
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = makeMesh('dish_az_dial_pod', dialPodGeo, matGear);
    dialPod.position.set(0.20 * S, 0.36 * S, -0.465 * S);
    turretYawPivot.add(dialPod);
    dialPodGeo.dispose();

    const matDial = makeCanvasDecal('mat_dish_az_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.24); ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AZ', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('dish_az_dial_face', dialPod, matDial, [0.165 * S, 0.165 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.044 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBase = makeMesh('dish_yoke_beacon_base', beaconBaseGeo, matGear);
    beaconBase.position.set(L.yokeSpanX, L.yokeH + 0.20 * S, 0);
    const beaconDome = makeMesh('dish_yoke_beacon_dome', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.yokeSpanX, L.yokeH + 0.265 * S, 0);
    turretYawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 3. Elevation Pitch Assembly (Zeroed Pivot + Offset Sink)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.yokeH, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_elev_offset', { rot: [-L.elevRad, 0, 0] });

    const axleBar = makeMesh('dish_trunnion_axle', makeRoundedBox(L.yokeSpanX * 2.15, 0.12 * S, 0.12 * S, 0.025 * S, 2, 2.5), matChrome);
    dishOffset.add(axleBar);

    // Double-walled watertight parabolic reflector (revolved around +Y then rotated +X 90 deg -> concave faces +Z)
    const dishPairs = [];
    const ringSteps = 10;
    const wallCenter = 0.048 * S;
    const wallRim = 0.028 * S;
    dishPairs.push([0, -wallCenter]);
    for (let i = 1; i <= ringSteps; i++) {
        const u = i / ringSteps;
        const r = u * L.rDish;
        const tW = wallCenter + (wallRim - wallCenter) * u;
        dishPairs.push([r, evalParabolaZ(r) - tW]);
    }
    dishPairs.push([L.rDish + 0.024 * S, L.dishDepth]);
    dishPairs.push([L.rDish + 0.016 * S, L.dishDepth + 0.030 * S]);
    dishPairs.push([L.rDish - 0.018 * S, L.dishDepth + 0.024 * S]);
    for (let i = ringSteps - 1; i >= 1; i--) {
        const u = i / ringSteps;
        const r = u * L.rDish;
        dishPairs.push([r, evalParabolaZ(r)]);
    }
    dishPairs.push([0, 0]);
    const dishGeo = makeLatheProfile(dishPairs, lodSeg(28, 18), null, 42);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('dish_parabolic_reflector', dishGeo, matDish));
    dishMesh.position.set(0, 0, 0.18 * S);
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    // Rear Backing Hub, Stiffening Ring & 6 Structural Ribs
    const backHubGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rHub * 0.88, -0.24 * S], [L.rHub, -0.18 * S],
        [L.rHub * 1.06, 0.02 * S], [0, 0.02 * S]
    ], lodSeg(18, 12));
    backHubGeo.rotateX(Math.PI * 0.5);
    const backHub = markNamedPart(makeMesh('dish_backing_hub', backHubGeo, matFrame));
    backHub.position.set(0, 0, 0.16 * S);
    dishOffset.add(backHub);
    backHubGeo.dispose();

    const rearBay = makeMesh('dish_rear_service_bay', makeRecessedPanel(L.rHub * 1.12, L.rHub * 0.82, 0.08 * S, 0.032 * S, 0.04 * S, 0.008 * S, { face: '-z' }), matRubber);
    rearBay.position.set(0, 0, -0.08 * S);
    dishOffset.add(rearBay);

    const matHubEmblem = makeCanvasDecal('mat_dish_hub_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DSN-07', w * 0.5, h * 0.56, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.90 });
    mountSurfaceDecal('dish_hub_emblem_decal', backHub, matHubEmblem, [L.rHub * 1.45, L.rHub * 1.45], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: dishOffset });

    const rRing = L.rDish * 0.64;
    const zRing = 0.18 * S + evalParabolaZ(rRing) - 0.055 * S;
    const stiffRingGeo = new THREE.TorusGeometry(rRing, 0.026 * S, 8, lodSeg(24, 16));
    const stiffRing = makeMesh('dish_backing_stiff_ring', stiffRingGeo, matFrame);
    stiffRing.position.set(0, 0, zRing);
    dishOffset.add(stiffRing);
    stiffRingGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const pA = [Math.cos(ang) * L.rHub * 0.78, Math.sin(ang) * L.rHub * 0.78, 0.02 * S];
        const pB = [Math.cos(ang) * rRing, Math.sin(ang) * rRing, zRing];
        makeStrutBetween(`dish_backing_rib_${i + 1}`, pA, pB, [0.024 * S, 0.018 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: dishOffset });
    }

    // Coupled Hydraulic Elevation Actuator (Turret Deck -> Dish Backing Hub)
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot, [0, 0.18 * S, 0.30 * S],
        dishOffset, [0, -L.rHub * 0.92, 0.06 * S],
        [0.044 * S, 0.026 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.85 }
    );

    // 4. Primary Feed Horn, Quadripod Struts & Cassegrain Sub-Reflector Core
    const feedGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rFeed * 1.35, -0.02 * S], [L.rFeed * 1.2, 0.06 * S],
        [L.rFeed * 0.78, 0.14 * S], [L.rFeed * 1.02, 0.17 * S],
        [L.rFeed * 0.72, 0.24 * S], [L.rFeed * 0.90, 0.28 * S], [0, 0.28 * S]
    ], 16);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('dish_primary_feed_horn', feedGeo, matChrome));
    feedHorn.position.set(0, 0, 0.17 * S);
    dishOffset.add(feedHorn);
    feedGeo.dispose();

    const focalZ = 0.18 * S + L.focalLen;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, focalZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));

    const subGeo = makeLatheProfile([
        [0, -0.07 * S], [L.rSub * 0.55, -0.05 * S], [L.rSub, 0.01 * S],
        [L.rSub * 0.94, 0.075 * S], [L.rSub * 0.62, 0.11 * S], [0, 0.11 * S]
    ], 16);
    subGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('dish_sub_reflector', subGeo, matFrame)));
    subGeo.dispose();

    const emitterGeo = makeLatheProfile([[0, -0.04 * S], [L.rSub * 0.42, -0.03 * S], [L.rSub * 0.36, 0.04 * S], [0, 0.055 * S]], 12);
    emitterGeo.rotateX(Math.PI * 0.5);
    const emitterCore = makeMesh('dish_rf_emitter_core', emitterGeo, matGlow, false);
    emitterCore.position.set(0, 0, 0.095 * S);
    corePivot.add(emitterCore);
    emitterGeo.dispose();

    const rAnchor = L.rDish * 0.72;
    const zAnchor = 0.18 * S + evalParabolaZ(rAnchor);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const pBase = [Math.cos(ang) * rAnchor, Math.sin(ang) * rAnchor, zAnchor];
        const pTip = [Math.cos(ang) * L.rSub * 0.78, Math.sin(ang) * L.rSub * 0.78, focalZ + 0.02 * S];
        makeStrutBetween(`dish_quadripod_strut_${i + 1}`, pBase, pTip, [0.022 * S, 0.016 * S], matChrome, { embed: 0.022 * S, radialSeg: 8, parent: dishOffset });
    }

    // 5. Optional Structure Knob: Perimeter RF Radome Shroud & Asymmetric LNA Telemetry Pod
    if (L.hasRadomeShroud) {
        const shroudGeo = makeLatheProfile([
            [L.rDish + 0.008 * S, L.dishDepth + 0.008 * S],
            [L.rDish + 0.042 * S, L.dishDepth + 0.014 * S],
            [L.rDish + 0.046 * S, L.dishDepth + 0.125 * S],
            [L.rDish + 0.012 * S, L.dishDepth + 0.135 * S],
            [L.rDish - 0.006 * S, L.dishDepth + 0.095 * S],
            [L.rDish + 0.008 * S, L.dishDepth + 0.008 * S]
        ], lodSeg(28, 18), null, 38);
        shroudGeo.rotateX(Math.PI * 0.5);
        const shroudRing = markNamedPart(makeMesh('dish_radome_shroud_ring', shroudGeo, matFrame));
        shroudRing.position.set(0, 0, 0.18 * S);
        dishOffset.add(shroudRing);
        shroudGeo.dispose();

        const rimGussetGeo = makeRoundedBox(0.055 * S, 0.08 * S, 0.12 * S, 0.012 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const gMesh = makeMesh(`dish_shroud_bracket_${i + 1}`, rimGussetGeo, matGear);
            gMesh.position.set(Math.cos(ang) * (L.rDish + 0.02 * S), Math.sin(ang) * (L.rDish + 0.02 * S), 0.18 * S + L.dishDepth + 0.06 * S);
            gMesh.rotation.z = ang;
            dishOffset.add(gMesh);
        }
        rimGussetGeo.dispose();

        const lnaPod = markNamedPart(makeMesh('dish_lna_transceiver_pod', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.024 * S, 2, 2.5), matGear));
        lnaPod.position.set(L.rHub * 1.18, 0.06 * S, 0.04 * S);
        dishOffset.add(lnaPod);

        const lnaCableGeo = makeTaperedTube([
            [L.rHub * 1.12, 0.14 * S, 0.04 * S],
            [L.rHub * 0.85, 0.20 * S, -0.02 * S],
            [L.rHub * 0.36, 0.12 * S, -0.04 * S]
        ], 0.018 * S, 8, 6);
        dishOffset.add(makeMesh('dish_lna_feed_cable', lnaCableGeo, matRubber));
        lnaCableGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', dishOffset, [0, 0, focalZ + 0.15 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.rPedestal * 0.90 + 0.14 * S), L.baseH + 0.24 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.90 + 0.14 * S, L.baseH + 0.24 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, pedestalCol, ctrlBox], { name: 'col_dish_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntableDeck, yokeArmL, yokeArmR], { name: 'col_dish_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([dishMesh, backHub, feedHorn], { name: 'col_dish_reflector', type: 'box', parentNode: dishOffset, layer: 'mechanism' });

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