// Asset: dish_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Deep-Space Parabolic Dish Antenna (16C_precision_machinery / rotary_mechanism)

export const meta = {
    id: 'dish_antenna',
    name: 'Dish Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'signal_emitter'],
    sceneTags: ['antenna', 'dish', 'radar', 'satellite', 'space', 'machinery', 'comms', 'telemetry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        elevationDeg: { type: 'number', group: 'state', default: 32, min: 15, max: 60, step: 5 },
        hasAuxArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White DSN', values: { colorway: 'orbital_white', accentColor: '', dishDiameter: 1.6, elevationDeg: 32, hasAuxArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Dish', values: { colorway: 'tactical_slate', accentColor: '', dishDiameter: 1.2, elevationDeg: 20, hasAuxArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Space Gold Array', values: { colorway: 'deep_space_gold', accentColor: '', dishDiameter: 2.0, elevationDeg: 45, hasAuxArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Lock', values: { colorway: 'orbital_white', accentColor: '#00E5FF', dishDiameter: 1.6, elevationDeg: 50, hasAuxArray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low-Horizon Scanner', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', dishDiameter: 1.8, elevationDeg: 15, hasAuxArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_relay_tower', 'solar_array_tracker', 'lunar_rover_drone', 'cryo_comm_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'deep_space_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.2, 2.0, 1.6);
    const elevationDeg = clamp(options.elevationDeg, 15, 60, 32);
    const hasAuxArray = options.hasAuxArray !== undefined ? Boolean(options.hasAuxArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, elevationDeg, hasAuxArray, nightMode, scale: S });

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
        orbital_white: { dish: '#E8EEF4', frame: '#3A434E', metal: '#C4CDD6', plinth: '#525964', accent: '#E07A2F', glow: '#00E5FF' },
        tactical_slate: { dish: '#7B8794', frame: '#2E353E', metal: '#B0BAC4', plinth: '#3E454F', accent: '#D4A24C', glow: '#FF9E2C' },
        deep_space_gold: { dish: '#D8B35C', frame: '#343A46', metal: '#E2E8F0', plinth: '#4A505C', accent: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishRaw = dishDiameter * 0.5 * S;
    const dishDepthRaw = Math.max(0.22 * S, rDishRaw * 0.34);
    const yokeHRaw = Math.max(0.56 * S, rDishRaw * 0.72);
    const slewYRaw = 0.92 * S;

    const L = strictLayout({
        S,
        rPlinth: 0.76 * S,
        plinthH: 0.22 * S,
        rPedestalBot: 0.36 * S,
        rPedestalTop: 0.28 * S,
        slewY: slewYRaw,
        rSlew: 0.34 * S,
        yokeH: yokeHRaw,
        yokeHalfW: 0.36 * S,
        trunnionY: slewYRaw + yokeHRaw,
        rDish: rDishRaw,
        dishDepth: dishDepthRaw,
        dishWallT: 0.042 * S,
        dishOffsetZ: 0.16 * S,
        rCanister: 0.22 * S,
        canisterD: 0.30 * S,
        focalZ: 0.16 * S + dishDepthRaw + rDishRaw * 0.52,
        rFeed: 0.095 * S,
        elevationRad: (elevationDeg * Math.PI) / 180,
        hasAuxArray
    });

    const matPlinth = makeMat('mat_dish_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matDish = makeMat('mat_dish_reflector', 'primary_surface', {
        color: pal.dish, roughness: 0.36, metalness: 0.20, hdrMetalness: 0.42,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_dish_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matMachined = makeMat('mat_dish_machined', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_dish_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.55,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_dish_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.95
    });
    const matGlow = makeMat('mat_dish_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dish_reflector) matByName.mat_dish_reflector.color.set(p.dish);
        if (matByName.mat_dish_frame) matByName.mat_dish_frame.color.set(p.frame);
        if (matByName.mat_dish_machined) matByName.mat_dish_machined.color.set(p.metal);
        if (matByName.mat_dish_plinth) matByName.mat_dish_plinth.color.set(p.plinth);
        if (matByName.mat_dish_accent) matByName.mat_dish_accent.color.set(p.accent);
        if (matByName.mat_dish_beacon) {
            matByName.mat_dish_beacon.color.set(g);
            setDayEmissive(matByName.mat_dish_beacon, g, 0.32);
            setNightEmissive(matByName.mat_dish_beacon, g, 1.60);
        }
    });

    // ---- 1. Static Ground Plinth & Pedestal (animGroup) ----
    const plinthPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        plinthPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.025 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('dish_concrete_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const padGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.015 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.032 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(ang) * (L.rPlinth * 0.72);
        const pz = Math.sin(ang) * (L.rPlinth * 0.72);
        const pad = makeMesh(`dish_anchor_pad_${i + 1}`, padGeo, matFrame);
        pad.position.set(px, L.plinthH + 0.018 * S, pz);
        pad.rotation.y = -ang;
        const bolt = makeMesh(`dish_anchor_bolt_${i + 1}`, boltGeo, matMachined);
        bolt.position.set(px, L.plinthH + 0.042 * S, pz);
        animGroup.add(pad, bolt);
    }
    padGeo.dispose();
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalBot + 0.06 * S, 0],
        [L.rPedestalBot + 0.06 * S, 0.06 * S],
        [L.rPedestalBot, 0.10 * S],
        [L.rPedestalTop + 0.02 * S, L.slewY - L.plinthH - 0.12 * S],
        [L.rPedestalTop + 0.06 * S, L.slewY - L.plinthH - 0.06 * S],
        [L.rPedestalTop + 0.06 * S, L.slewY - L.plinthH],
        [0, L.slewY - L.plinthH]
    ], lodSeg(20, 12));
    const pedMesh = markNamedPart(makeMesh('dish_pedestal_column', pedGeo, matFrame));
    pedMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const gussetGeo = makeBeveledExtrude([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.05 * S, 0.34 * S], [0, 0.34 * S]
    ], 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const gMesh = makeMesh(`dish_pedestal_gusset_${i + 1}`, gussetGeo, matFrame);
        gMesh.position.set(Math.cos(ang) * (L.rPedestalBot - 0.03 * S), L.plinthH - 0.01 * S, Math.sin(ang) * (L.rPedestalBot - 0.03 * S));
        gMesh.rotation.y = -ang;
        animGroup.add(gMesh);
    }
    gussetGeo.dispose();

    const idPlate = makeMesh('dish_id_plate', makeRoundedBox(0.36 * S, 0.20 * S, 0.06 * S, 0.012 * S, 2, 2.5), matFrame);
    idPlate.position.set(0, L.plinthH + 0.30 * S, L.rPedestalBot - 0.02 * S);
    animGroup.add(idPlate);

    const matIdStencil = makeCanvasDecal('mat_dish_id_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillStyle = '#181C24';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx + 4, 34); ctx2d.lineTo(sx - 16, 34);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#6B7785';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 42, w - 16, h - 50);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DSN-07', w * 0.5, 118, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('X-BAND DEEP SPACE', w * 0.5, 168, w - 40);
        ctx2d.fillStyle = '#9AA5B1';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('360 AZ // HIGH GAIN', w * 0.5, 212, w - 40);
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('dish_id_stencil', idPlate, matIdStencil, [0.32 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.088 * S, 0.032 * S], [0.088 * S, 0.14 * S], [0.065 * S, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`dish_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPlinth * 0.78), L.plinthH * 0.52, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('dish_slew_ring_collar', slewCogGeo, matMachined));
    slewRing.position.set(0, L.slewY - 0.035 * S, 0);
    animGroup.add(slewRing);
    slewCogGeo.dispose();

    if (L.hasAuxArray) {
        const consoleBox = markNamedPart(makeMesh('dish_telemetry_box', makeRoundedBox(0.24 * S, 0.28 * S, 0.22 * S, 0.02 * S, 2, 2.5), matAccent));
        consoleBox.position.set(0.42 * S, L.plinthH + 0.15 * S, 0.04 * S);
        animGroup.add(consoleBox);

        const conduitGeo = makeTaperedTube([
            [0.42 * S, L.plinthH + 0.28 * S, 0.04 * S],
            [0.42 * S, L.plinthH + 0.42 * S, 0.04 * S],
            [0.28 * S, L.plinthH + 0.44 * S, 0.02 * S]
        ], 0.026 * S, 10, 8);
        animGroup.add(makeMesh('dish_power_conduit', conduitGeo, matMachined));
        conduitGeo.dispose();

        const ledDot = makeMesh('dish_console_led', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        ledDot.position.set(0.46 * S, L.plinthH + 0.22 * S, 0.15 * S);
        animGroup.add(ledDot);
    }

    // ---- 2. Azimuth Turntable & Yoke (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 0.94, 0],
        [L.rSlew * 0.98, 0.05 * S],
        [L.rSlew * 0.90, 0.11 * S],
        [0, 0.11 * S]
    ], lodSeg(20, 12));
    const deckMesh = markNamedPart(makeMesh('dish_turntable_deck', deckGeo, matFrame));
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    const yokeCross = makeMesh('dish_yoke_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.15, 0.13 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matFrame);
    yokeCross.position.set(0, 0.14 * S, 0);
    turretYawPivot.add(yokeCross);

    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.12 * S, 0], [0.12 * S, 0], [0.085 * S, L.yokeH - 0.04 * S], [-0.085 * S, L.yokeH - 0.04 * S]
    ], 0.10 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionGeo = makeLatheProfile([
        [0, -0.075 * S], [0.11 * S, -0.075 * S], [0.125 * S, -0.04 * S],
        [0.125 * S, 0.04 * S], [0.11 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    trunnionGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`dish_yoke_arm_${tag}`, yokeArmGeo, matFrame));
        arm.position.set(sgn * L.yokeHalfW, 0.10 * S, 0);
        const hub = makeMesh(`dish_trunnion_hub_${tag}`, trunnionGeo, matMachined);
        hub.position.set(sgn * L.yokeHalfW, L.yokeH, 0);
        turretYawPivot.add(arm, hub);
    }
    yokeArmGeo.dispose();
    trunnionGeo.dispose();

    const driveBox = markNamedPart(makeMesh('dish_drive_housing', makeRoundedBox(0.38 * S, 0.22 * S, 0.26 * S, 0.025 * S, 2, 2.5), matAccent));
    driveBox.position.set(0, 0.18 * S, -0.24 * S);
    turretYawPivot.add(driveBox);

    const driveFinGeo = makeRoundedBox(0.30 * S, 0.022 * S, 0.045 * S, 0.005 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`dish_drive_fin_${f + 1}`, driveFinGeo, matFrame);
        fin.position.set(0, 0.12 * S + f * 0.06 * S, -0.375 * S);
        turretYawPivot.add(fin);
    }
    driveFinGeo.dispose();

    const beaconMast = makeMesh('dish_yaw_beacon_mast', makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.026 * S, 0.14 * S], [0, 0.14 * S]
    ], 10), matMachined);
    beaconMast.position.set(L.yokeHalfW, L.yokeH + 0.09 * S, -0.02 * S);
    const beaconBulb = makeMesh('dish_yaw_beacon_bulb', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(L.yokeHalfW, L.yokeH + 0.25 * S, -0.02 * S);
    turretYawPivot.add(beaconMast, beaconBulb);

    // ---- 3. Elevation Pitch Assembly (barrel_pitch_pivot -> dish_pitch_offset) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.yokeH, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 10] }
    }));
    const pitchOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [-L.elevationRad, 0, 0] });

    const axleGeo = makeLatheProfile([
        [0, -(L.yokeHalfW + 0.09 * S)],
        [0.062 * S, -(L.yokeHalfW + 0.09 * S)],
        [0.062 * S, +(L.yokeHalfW + 0.09 * S)],
        [0, +(L.yokeHalfW + 0.09 * S)]
    ], 14);
    axleGeo.rotateZ(Math.PI * 0.5);
    pitchOffset.add(markNamedPart(makeMesh('dish_trunnion_axle', axleGeo, matMachined)));
    axleGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, -L.canisterD * 0.5],
        [L.rCanister * 0.90, -L.canisterD * 0.5],
        [L.rCanister, -L.canisterD * 0.38],
        [L.rCanister, L.canisterD * 0.42],
        [L.rCanister * 0.86, L.canisterD * 0.5],
        [0, L.canisterD * 0.5]
    ], lodSeg(18, 12));
    canisterGeo.rotateX(Math.PI * 0.5);
    const canisterMesh = markNamedPart(makeMesh('dish_receiver_canister', canisterGeo, matFrame));
    canisterMesh.position.set(0, 0, L.dishOffsetZ - L.canisterD * 0.46);
    pitchOffset.add(canisterMesh);
    canisterGeo.dispose();

    const matSignalGauge = makeCanvasDecal('mat_dish_signal_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#334155';
        ctx2d.lineWidth = 4;
        for (const rFrac of [0.16, 0.28, 0.38]) {
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * rFrac, 0, Math.PI * 2); ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.10, h * 0.5); ctx2d.lineTo(w * 0.90, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.10); ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.72, h * 0.34, 11, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('dish_signal_gauge', canisterMesh, matSignalGauge, [L.rCanister * 1.48, L.rCanister * 1.48], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: pitchOffset
    });

    const canisterRimGeo = new THREE.TorusGeometry(L.rCanister * 0.80, 0.014 * S, 8, 18);
    const canisterRim = makeMesh('dish_canister_gauge_rim', canisterRimGeo, matMachined);
    canisterRim.position.set(0, 0, L.dishOffsetZ - L.canisterD * 0.95);
    pitchOffset.add(canisterRim);
    canisterRimGeo.dispose();

    const backFinGeo = makeRoundedBox(0.032 * S, 0.14 * S, 0.18 * S, 0.006 * S, 1, 2.6);
    for (let i = -1; i <= 1; i++) {
        const bf = makeMesh(`dish_canister_fin_${i + 2}`, backFinGeo, matMachined);
        bf.position.set(i * 0.07 * S, L.rCanister + 0.03 * S, L.dishOffsetZ - L.canisterD * 0.45);
        pitchOffset.add(bf);
    }
    backFinGeo.dispose();

    // Parabolic Reflector Bowl (double-walled watertight lathe rotated +90 deg X so concave face opens +Z)
    const dishProfile = [[0, -L.dishWallT]];
    const dishSteps = 8;
    for (let i = 1; i <= dishSteps; i++) {
        const t = i / dishSteps;
        const r = L.rDish * t;
        const yBack = L.dishDepth * t * t - L.dishWallT * (1.0 - 0.35 * t);
        dishProfile.push([r, yBack]);
    }
    dishProfile.push([L.rDish + 0.022 * S, L.dishDepth]);
    dishProfile.push([L.rDish, L.dishDepth + 0.018 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const t = i / dishSteps;
        const r = L.rDish * t;
        const yFront = L.dishDepth * t * t;
        dishProfile.push([r, yFront]);
    }
    dishProfile.push([0, 0]);

    const dishGeo = makeLatheProfile(dishProfile, lodSeg(28, 18));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('dish_parabolic_reflector', dishGeo, matDish));
    dishMesh.position.set(0, 0, L.dishOffsetZ);
    pitchOffset.add(dishMesh);
    dishGeo.dispose();

    const outerRimGeo = new THREE.TorusGeometry(L.rDish + 0.012 * S, 0.026 * S, 8, lodSeg(28, 18));
    const outerRim = markNamedPart(makeMesh('dish_outer_rim', outerRimGeo, matAccent));
    outerRim.position.set(0, 0, L.dishOffsetZ + L.dishDepth + 0.006 * S);
    pitchOffset.add(outerRim);
    outerRimGeo.dispose();

    const innerRingR = L.rDish * 0.46;
    const innerRingZ = L.dishOffsetZ + L.dishDepth * (0.46 * 0.46) + 0.008 * S;
    const innerRingGeo = new THREE.TorusGeometry(innerRingR, 0.012 * S, 8, lodSeg(24, 14));
    const innerRing = makeMesh('dish_inner_calib_ring', innerRingGeo, matMachined);
    innerRing.position.set(0, 0, innerRingZ);
    pitchOffset.add(innerRing);
    innerRingGeo.dispose();

    // 6 Radial Rear Structural Backing Ribs (back_34 detail)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const pStart = [
            Math.cos(ang) * (L.rCanister * 0.85),
            Math.sin(ang) * (L.rCanister * 0.85),
            L.dishOffsetZ - L.dishWallT * 1.4
        ];
        const pEnd = [
            Math.cos(ang) * (L.rDish * 0.90),
            Math.sin(ang) * (L.rDish * 0.90),
            L.dishOffsetZ + L.dishDepth * 0.78 - L.dishWallT * 0.6
        ];
        makeStrutBetween(`dish_backing_rib_${i + 1}`, pStart, pEnd, [0.028 * S, 0.018 * S], matFrame, {
            embed: 0.02 * S, radialSeg: 8, parent: pitchOffset
        });
    }

    // Quadrupod Feed Support Struts & Focal Feed Horn
    const feedGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rFeed * 0.70, -0.14 * S],
        [L.rFeed * 0.95, -0.06 * S],
        [L.rFeed, 0.08 * S],
        [L.rFeed * 0.72, 0.16 * S],
        [L.rFeed * 0.42, 0.22 * S],
        [0, 0.22 * S]
    ], 16);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('dish_feed_horn', feedGeo, matMachined));
    feedHorn.position.set(0, 0, L.focalZ);
    pitchOffset.add(feedHorn);
    feedGeo.dispose();

    const feedCoreGeo = new THREE.TorusGeometry(L.rFeed * 0.88, 0.016 * S, 8, 16);
    const feedCore = makeMesh('dish_feed_core_ring', feedCoreGeo, matGlow, false);
    feedCore.position.set(0, 0, L.focalZ - 0.04 * S);
    pitchOffset.add(feedCore);
    feedCoreGeo.dispose();

    const apexCapGeo = makeLatheProfile([
        [0, 0], [L.rFeed * 1.25, 0], [L.rFeed * 1.05, 0.055 * S], [L.rFeed * 0.55, 0.085 * S], [0, 0.095 * S]
    ], 14);
    apexCapGeo.rotateX(Math.PI * 0.5);
    const apexCap = makeMesh('dish_apex_subreflector', apexCapGeo, matFrame);
    apexCap.position.set(0, 0, L.dishOffsetZ - 0.01 * S);
    pitchOffset.add(apexCap);
    apexCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rMount = L.rDish * 0.72;
        const zMount = L.dishOffsetZ + L.dishDepth * (0.72 * 0.72);
        makeStrutBetween(
            `dish_feed_strut_${i + 1}`,
            [Math.cos(ang) * rMount, Math.sin(ang) * rMount, zMount],
            [Math.cos(ang) * (L.rFeed * 0.65), Math.sin(ang) * (L.rFeed * 0.65), L.focalZ + 0.02 * S],
            [0.022 * S, 0.016 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: pitchOffset }
        );
    }

    if (L.hasAuxArray) {
        const dipoleRingGeo = new THREE.TorusGeometry(L.rFeed * 1.75, 0.014 * S, 8, 20);
        const dipoleRing = makeMesh('dish_focal_dipole_ring', dipoleRingGeo, matAccent);
        dipoleRing.position.set(0, 0, L.focalZ + 0.04 * S);
        pitchOffset.add(dipoleRing);
        dipoleRingGeo.dispose();

        const dipoleGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.14 * S], [0, 0.15 * S]], 8);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const dip = makeMesh(`dish_focal_dipole_${i + 1}`, dipoleGeo, matChrome);
            dip.position.set(Math.cos(ang) * (L.rFeed * 1.75), Math.sin(ang) * (L.rFeed * 1.75), L.focalZ + 0.04 * S);
            dip.rotation.z = ang - Math.PI * 0.5;
            pitchOffset.add(dip);
        }
        dipoleGeo.dispose();

        const calibPod = markNamedPart(makeMesh('dish_calib_transceiver', makeRoundedBox(0.09 * S, 0.11 * S, 0.16 * S, 0.016 * S, 2, 2.5), matAccent));
        calibPod.position.set(-(L.rDish + 0.045 * S), 0.10 * S, L.dishOffsetZ + L.dishDepth - 0.02 * S);
        const calibLens = makeMesh('dish_calib_lens', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        calibLens.position.set(-(L.rDish + 0.045 * S), 0.10 * S, L.dishOffsetZ + L.dishDepth + 0.065 * S);
        pitchOffset.add(calibPod, calibLens);
    }

    // Coupled Hydraulic Elevation Actuator (turret_yaw_pivot -> pitchOffset)
    buildTelescopingPiston(
        'dish_elev_piston',
        turretYawPivot, [0, 0.18 * S, 0.24 * S],
        pitchOffset, [0, -0.22 * S, L.dishOffsetZ + 0.02 * S],
        [0.040 * S, 0.022 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.65 }
    );

    // ---- 4. Sockets & Colliders ----
    addSocket('port_a', animGroup, [-L.rPlinth * 0.96, L.plinthH * 0.52, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPlinth * 0.96, L.plinthH * 0.52, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', pitchOffset, [0, 0, L.focalZ + 0.24 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthMesh, pedMesh], { name: 'col_dish_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_dish_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(pitchOffset, { name: 'col_dish_reflector', type: 'box', parentNode: pitchOffset, layer: 'mechanism' });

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