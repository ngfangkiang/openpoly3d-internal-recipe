// Asset: manual_dish_radar_tower | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot + rotor_pivot)
// Proportions: Chunky industrial outpost lattice tower with manual hand-crank azimuth/elevation parabolic dish

export const meta = {
    id: 'manual_dish_radar_tower',
    name: 'Manual Dish Radar Tower',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'pipe_ports'],
    sceneTags: ['radar', 'dish', 'tower', 'manual', 'crank', 'factory', 'industrial', 'machinery', 'comms'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_outpost', options: ['olive_outpost', 'hazard_industrial', 'arctic_relay'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.5, min: 1.1, max: 1.9, step: 0.2 },
        hasHandCrank: { type: 'boolean', group: 'structure', default: true },
        hasWeatherShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Outpost Field Radar',
            values: { colorway: 'olive_outpost', accentColor: '', dishDiameter: 1.5, hasHandCrank: true, hasWeatherShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Arctic Relay',
            values: { colorway: 'arctic_relay', accentColor: '', dishDiameter: 1.1, hasHandCrank: false, hasWeatherShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Scan Array',
            values: { colorway: 'hazard_industrial', accentColor: '', dishDiameter: 1.9, hasHandCrank: true, hasWeatherShield: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Sweep',
            values: { colorway: 'olive_outpost', accentColor: '#00E5FF', dishDiameter: 1.5, hasHandCrank: true, hasWeatherShield: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Automated Hazard Dish',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', dishDiameter: 1.7, hasHandCrank: false, hasWeatherShield: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['field_generator_unit', 'comms_relay_console', 'armored_cable_junction', 'industrial_watch_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_outpost', 'hazard_industrial', 'arctic_relay'], 'olive_outpost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.1, 1.9, 1.5);
    const hasHandCrank = options.hasHandCrank !== undefined ? Boolean(options.hasHandCrank) : true;
    const hasWeatherShield = options.hasWeatherShield !== undefined ? Boolean(options.hasWeatherShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, hasHandCrank, hasWeatherShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_outpost: { paint: '#4C5E48', dish: '#D2D8D2', iron: '#3A414A', brass: '#D4A24C', concrete: '#6A717B', rubber: '#262A30', glow: '#00E5FF' },
        hazard_industrial: { paint: '#C98A2E', dish: '#DCE2E8', iron: '#343A44', brass: '#B8C4D0', concrete: '#5E646E', rubber: '#23272D', glow: '#FF9E2C' },
        arctic_relay: { paint: '#DCE4EC', dish: '#EEF5FB', iron: '#45505E', brass: '#D4A24C', concrete: '#7A8490', rubber: '#2B313A', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_outpost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishDiameter * 0.5 * S;
    const baseH = 0.22 * S;
    const towerH = 1.65 * S;
    const deckY = baseH + towerH;
    const slewY = deckY + 0.14 * S;
    const trunnionLocalY = 0.44 * S;

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH,
        baseD: 1.56 * S,
        rTowerBot: 0.58 * S,
        rTowerTop: 0.34 * S,
        towerH,
        deckY,
        slewY,
        rSlew: 0.34 * S,
        trunnionLocalY,
        yokeHalfW: 0.24 * S,
        rDish,
        dishDepth: rDish * 0.34,
        feedZ: rDish * 0.72,
        rFeed: 0.095 * S,
        rCrank: 0.19 * S,
        cabW: 0.62 * S,
        cabH: 0.58 * S,
        cabD: 0.46 * S,
        cabY: baseH + 0.29 * S,
        cabZ: -0.06 * S,
        sm: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_radar_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.04 });
    const matPaint = makeMat('mat_radar_paint', 'primary_surface', { color: pal.paint, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.35, microKind: 'panel_lines' });
    const matDish = makeMat('mat_radar_dish', 'metal_hardware', { color: pal.dish, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matIron = makeMat('mat_radar_iron', 'secondary_trim', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrassY = makeMat('mat_radar_brass_y', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matBrassX = makeMat('mat_radar_brass_x', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_radar_chrome', 'metal_hardware', { color: '#C6D2DE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_outpost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_paint) matByName.mat_radar_paint.color.set(p.paint);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_iron) matByName.mat_radar_iron.color.set(p.iron);
        if (matByName.mat_radar_brass_y) matByName.mat_radar_brass_y.color.set(p.brass);
        if (matByName.mat_radar_brass_x) matByName.mat_radar_brass_x.color.set(p.brass);
        if (matByName.mat_radar_concrete) matByName.mat_radar_concrete.color.set(p.concrete);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.28);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
    });

    // ---- 1. Foundation Plinth & Lower Transceiver Cabinet ----
    const baseGroup = makeGroup('radar_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('radar_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, L.sm)), matConcrete));
    plinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(plinth);

    const plinthRim = makeMesh('radar_plinth_collar', makeRoundedBox(L.baseW - 0.14 * S, 0.05 * S, L.baseD - 0.14 * S, 0.02 * S, 2, L.sm), matIron);
    plinthRim.position.set(0, L.baseH + 0.02 * S, 0);
    baseGroup.add(plinthRim);

    const footGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.015 * S, 2, L.sm);
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    const cornerSigns = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
        const [sx, sz] = cornerSigns[i];
        const fx = sx * L.rTowerBot;
        const fz = sz * L.rTowerBot;
        const foot = makeMesh(`radar_foot_plate_${i + 1}`, footGeo, matIron);
        foot.position.set(fx, L.baseH + 0.035 * S, fz);
        baseGroup.add(foot);
        const bolt = makeMesh(`radar_anchor_bolt_${i + 1}`, boltGeo, matBrassY);
        bolt.position.set(fx + sx * 0.075 * S, L.baseH + 0.072 * S, fz + sz * 0.075 * S);
        baseGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const cabinet = markNamedPart(makeMesh('radar_power_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.032 * S, 2, L.sm)), matPaint));
    cabinet.position.set(0, L.cabY, L.cabZ);
    baseGroup.add(cabinet);

    const matDial = makeCanvasDecal('mat_radar_signal_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#2E6F40';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.12, h * 0.5); ctx2d.lineTo(w * 0.88, h * 0.5); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.12); ctx2d.lineTo(w * 0.5, h * 0.88); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.24); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SIG-01', w * 0.5, h * 0.82, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('radar_signal_scope', cabinet, matDial, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.11 * S, 0.06 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const dialBezelGeo = new THREE.TorusGeometry(0.118 * S, 0.014 * S, 8, 18);
    const dialBezel = makeMesh('radar_scope_bezel', dialBezelGeo, matBrassY);
    dialBezel.position.set(-0.11 * S, L.cabY + 0.06 * S, L.cabZ + L.cabD * 0.5 + 0.008 * S);
    baseGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const finGeo = makeRoundedBox(L.cabW * 0.76, 0.03 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`radar_cab_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.13 * S, L.cabZ - L.cabD * 0.5 - 0.02 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([[0.075 * S, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S], [0.105 * S, 0.036 * S], [0.105 * S, 0.15 * S], [0.075 * S, 0.15 * S]], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.cabW * 0.48), L.cabY - 0.06 * S, L.cabZ);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    // Asymmetric status beacon mounted on plinth corner (well below turret sweep)
    const beaconPed = makeMesh('radar_status_post', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.055 * S, 0.16 * S], [0, 0.16 * S]], 10), matIron);
    beaconPed.position.set(0.46 * S, L.baseH + 0.02 * S, 0.46 * S);
    const beaconDome = makeMesh('radar_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.46 * S, L.baseH + 0.21 * S, 0.46 * S);
    baseGroup.add(beaconPed, beaconDome);

    // ---- 2. Tapered Steel Lattice Tower ----
    const towerGroup = makeGroup('radar_tower_group');
    animGroup.add(towerGroup);

    const legBotY = L.baseH + 0.04 * S;
    const legTopY = L.deckY - 0.02 * S;
    const midY = legBotY + (legTopY - legBotY) * 0.50;
    const rMid = L.rTowerBot + (L.rTowerTop - L.rTowerBot) * 0.50;

    for (let i = 0; i < 4; i++) {
        const [sx, sz] = cornerSigns[i];
        const [nx, nz] = cornerSigns[(i + 1) % 4];
        const pBot = [sx * L.rTowerBot, legBotY, sz * L.rTowerBot];
        const pTop = [sx * L.rTowerTop, legTopY, sz * L.rTowerTop];
        const pMidA = [sx * rMid, midY, sz * rMid];
        const pMidB = [nx * rMid, midY, nz * rMid];
        const pBotB = [nx * L.rTowerBot, legBotY, nz * L.rTowerBot];
        const pTopB = [nx * L.rTowerTop, legTopY, nz * L.rTowerTop];

        makeStrutBetween(`radar_leg_${i + 1}`, pBot, pTop, [0.048 * S, 0.040 * S], matPaint, { embed: 0.02 * S, radialSeg: 8, parent: towerGroup });
        makeStrutBetween(`radar_girth_mid_${i + 1}`, pMidA, pMidB, 0.028 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: towerGroup });
        makeStrutBetween(`radar_girth_top_${i + 1}`, pTop, pTopB, 0.032 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: towerGroup });

        // Offset diagonal X-braces slightly in thickness to guarantee zero coplanar Z-fighting
        makeStrutBetween(`radar_brace_lo_a_${i + 1}`, pBot, pMidB, 0.022 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: towerGroup });
        makeStrutBetween(`radar_brace_lo_b_${i + 1}`, pBotB, pMidA, 0.018 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: towerGroup });
        makeStrutBetween(`radar_brace_hi_a_${i + 1}`, pMidA, pTopB, 0.022 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: towerGroup });
        makeStrutBetween(`radar_brace_hi_b_${i + 1}`, pMidB, pTop, 0.018 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: towerGroup });
    }

    const conduitGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, L.deckY - L.cabY], [0, L.deckY - L.cabY]], 12);
    const centerConduit = makeMesh('radar_central_conduit', conduitGeo, matIron);
    centerConduit.position.set(0, L.cabY + 0.04 * S, 0);
    towerGroup.add(centerConduit);
    conduitGeo.dispose();

    const deckGeo = makeLatheProfile([[0, 0], [0.54 * S, 0], [0.56 * S, 0.04 * S], [0.54 * S, 0.11 * S], [0.38 * S, 0.13 * S], [0, 0.13 * S]], 16);
    const upperDeck = markNamedPart(makeMesh('radar_turntable_deck', bakeConvexEdgeHighlight(deckGeo), matPaint));
    upperDeck.position.set(0, L.deckY - 0.02 * S, 0);
    towerGroup.add(upperDeck);
    deckGeo.dispose();

    if (hasWeatherShield) {
        const collarGeo = makeLatheProfile([[0, 0], [0.59 * S, 0], [0.62 * S, 0.08 * S], [0.56 * S, 0.14 * S], [0, 0.14 * S]], 16);
        const weatherCollar = markNamedPart(makeMesh('radar_weather_collar', collarGeo, matIron));
        weatherCollar.position.set(0, L.deckY - 0.12 * S, 0);
        towerGroup.add(weatherCollar);
        collarGeo.dispose();

        // Service access ladder on -X side strictly below upper deck (zero sweep collision)
        const ladBotX = -L.rTowerBot - 0.05 * S;
        const ladTopX = -L.rTowerTop - 0.14 * S;
        const ladTopY = L.deckY - 0.06 * S;
        for (const sz of [-1, 1]) {
            const rz = sz * 0.14 * S;
            makeStrutBetween(`radar_ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladBotX, L.baseH + 0.02 * S, rz], [ladTopX, ladTopY, rz], 0.018 * S, matBrassY, { embed: 0.015 * S, radialSeg: 6, parent: towerGroup });
        }
        for (let r = 0; r < 5; r++) {
            const t = (r + 0.6) / 5.4;
            const rx = ladBotX + (ladTopX - ladBotX) * t;
            const ry = (L.baseH + 0.02 * S) + (ladTopY - (L.baseH + 0.02 * S)) * t;
            makeStrutBetween(`radar_ladder_rung_${r + 1}`, [rx, ry, -0.14 * S], [rx, ry, 0.14 * S], 0.014 * S, matIron, { embed: 0.01 * S, radialSeg: 6, parent: towerGroup });
        }
    }

    // ---- 3. Azimuth Slew-Ring & Turret Yoke (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.84, 0.45), 0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('radar_slew_gear', slewGearGeo, matBrassY));
    slewGear.position.set(0, -0.02 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turretHubGeo = makeLatheProfile([[0, 0], [0.36 * S, 0], [0.38 * S, 0.06 * S], [0.35 * S, 0.16 * S], [0, 0.16 * S]], 16);
    const turretHub = markNamedPart(makeMesh('radar_azimuth_hub', turretHubGeo, matPaint));
    turretHub.position.set(0, 0.04 * S, 0);
    turretYawPivot.add(turretHub);
    turretHubGeo.dispose();

    // Rear transceiver counterweight box for back_34 visual richness
    const counterBox = markNamedPart(makeMesh('radar_transceiver_box', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.32 * S, 0.028 * S, 2, L.sm)), matIron));
    counterBox.position.set(0, 0.22 * S, -0.28 * S);
    turretYawPivot.add(counterBox);

    const rearFinGeo = makeRoundedBox(0.30 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const rfin = makeMesh(`radar_rear_fin_${f + 1}`, rearFinGeo, matBrassY);
        rfin.position.set(0, 0.14 * S + f * 0.075 * S, -0.45 * S);
        turretYawPivot.add(rfin);
    }
    rearFinGeo.dispose();

    // Twin U-shaped trunnion cheeks supporting the elevation axle
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.44 * S, 0.26 * S, 0.024 * S, 2, L.sm, 0.78));
    const gussetGeo = makeRoundedBox(0.06 * S, 0.16 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`radar_trunnion_cheek_${tag}`, cheekGeo, matPaint));
        cheek.position.set(sgn * L.yokeHalfW, 0.30 * S, 0);
        turretYawPivot.add(cheek);

        const gusset = makeMesh(`radar_cheek_gusset_${tag}`, gussetGeo, matIron);
        gusset.position.set(sgn * (L.yokeHalfW + 0.055 * S), 0.16 * S, 0);
        turretYawPivot.add(gusset);
    }
    cheekGeo.dispose();
    gussetGeo.dispose();

    // Optional Manual Hand-Crank Gearbox & Spoked Wheel on +X side of turret
    if (hasHandCrank) {
        const gearBox = markNamedPart(makeMesh('radar_crank_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.20 * S, 0.022 * S, 2, L.sm)), matIron));
        gearBox.position.set(L.yokeHalfW + 0.11 * S, L.trunnionLocalY - 0.12 * S, 0.04 * S);
        turretYawPivot.add(gearBox);

        const matQuad = makeCanvasDecal('mat_radar_elev_quadrant', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E242B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ELV 0-90', w * 0.5, h * 0.44, w * 0.8);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillText('MANUAL', w * 0.5, h * 0.78, w * 0.8);
        }, { width: 256, height: 128 });
        mountSurfaceDecal('radar_elev_plate', gearBox, matQuad, [0.14 * S, 0.07 * S], {
            face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
        });

        const crankPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [L.yokeHalfW + 0.24 * S, L.trunnionLocalY - 0.12 * S, 0.04 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const crankRimGeo = new THREE.TorusGeometry(L.rCrank, 0.024 * S, 8, 18);
        crankRimGeo.rotateY(Math.PI * 0.5);
        crankPivot.add(markNamedPart(makeMesh('radar_crank_rim', crankRimGeo, matBrassX)));
        crankRimGeo.dispose();

        const crankHubGeo = makeLatheProfile([[0, -0.07 * S], [0.055 * S, -0.07 * S], [0.055 * S, 0.05 * S], [0, 0.05 * S]], 10);
        crankHubGeo.rotateZ(-Math.PI * 0.5);
        crankPivot.add(makeMesh('radar_crank_hub', crankHubGeo, matIron));
        crankHubGeo.dispose();

        const spGeo = makeRoundedBox(0.022 * S, L.rCrank * 1.9, 0.028 * S, 0.006 * S, 1, 2.5);
        const spA = makeMesh('radar_crank_spoke_1', spGeo, matIron);
        const spB = makeMesh('radar_crank_spoke_2', spGeo, matIron);
        spB.rotation.x = Math.PI * 0.5;
        crankPivot.add(spA, spB);
        spGeo.dispose();

        const handleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.04 * S], [0.030 * S, 0.12 * S], [0.020 * S, 0.14 * S], [0, 0.14 * S]], 10);
        handleGeo.rotateZ(-Math.PI * 0.5);
        const handle = makeMesh('radar_crank_handle', handleGeo, matRubber);
        handle.position.set(0.015 * S, L.rCrank * 0.88, 0);
        crankPivot.add(handle);
        handleGeo.dispose();
    }

    // ---- 4. Elevation Cradle & Parabolic Radar Dish (barrel_pitch_pivot) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 15] }
    }));

    // Sink heroic 18° sky-scanning elevation tilt into offset group while keeping pivot zeroed
    const dishOffset = makeOffsetGroup(pitchPivot, 'dish_pitch_offset', { rot: [-0.32, 0, 0], pos: [0, 0, 0] });

    const axleLen = (L.yokeHalfW + 0.09 * S) * 2;
    const axleGeo = makeLatheProfile([[0, -axleLen * 0.5], [0.055 * S, -axleLen * 0.5], [0.055 * S, axleLen * 0.5], [0, axleLen * 0.5]], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    dishOffset.add(markNamedPart(makeMesh('radar_elev_axle', axleGeo, matChrome)));
    axleGeo.dispose();

    const cradleHub = markNamedPart(makeMesh('radar_dish_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.24 * S, 0.03 * S, 2, L.sm)), matIron));
    cradleHub.position.set(0, 0, 0.04 * S);
    dishOffset.add(cradleHub);

    // Sculpted double-walled watertight parabolic dish shell opening toward +Z
    const dishPts = [];
    const segP = 10;
    const wallT = 0.042 * S;
    dishPts.push([0, 0.14 * S]);
    for (let i = 1; i <= segP; i++) {
        const u = i / segP;
        const r = u * L.rDish;
        const zFront = 0.14 * S + u * u * L.dishDepth;
        dishPts.push([r, zFront]);
    }
    // Rolled outer rim lip
    dishPts.push([L.rDish + 0.025 * S, 0.14 * S + L.dishDepth + 0.015 * S]);
    dishPts.push([L.rDish + 0.020 * S, 0.14 * S + L.dishDepth - wallT]);
    for (let i = segP - 1; i >= 1; i--) {
        const u = i / segP;
        const r = u * L.rDish;
        const zBack = 0.14 * S + u * u * L.dishDepth - wallT * (1.0 + (1 - u) * 0.65);
        dishPts.push([r, zBack]);
    }
    dishPts.push([0, 0.14 * S - wallT * 1.65]);

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPts, 24));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    // Rear dish structural stiffening ribs (6 radial ribs for rich back_34 silhouette)
    const ribLen = L.rDish * 0.78;
    const ribGeo = makeRoundedBox(0.036 * S, ribLen, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rib = makeMesh(`radar_dish_rib_${i + 1}`, ribGeo, matPaint);
        const midR = L.rDish * 0.42;
        rib.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, 0.10 * S + (midR / L.rDish) * (midR / L.rDish) * L.dishDepth * 0.85);
        rib.rotation.z = ang - Math.PI * 0.5;
        rib.rotation.x = 0.16;
        dishOffset.add(rib);
    }
    ribGeo.dispose();

    // Central waveguide feed horn & 3 tripod support struts
    const feedBodyGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rFeed * 0.72, -0.06 * S], [L.rFeed, 0.02 * S],
        [L.rFeed * 0.85, 0.16 * S], [L.rFeed * 0.45, 0.22 * S], [0, 0.22 * S]
    ], 14);
    feedBodyGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feed_horn', feedBodyGeo, matIron));
    feedHorn.position.set(0, 0, L.feedZ);
    dishOffset.add(feedHorn);
    feedBodyGeo.dispose();

    const feedCollarGeo = new THREE.TorusGeometry(L.rFeed * 0.92, 0.016 * S, 8, 16);
    const feedCollar = makeMesh('radar_feed_collar', feedCollarGeo, matBrassY);
    feedCollar.position.set(0, 0, L.feedZ + 0.03 * S);
    dishOffset.add(feedCollar);
    feedCollarGeo.dispose();

    const feedBeacon = makeMesh('radar_feed_emitter', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
    feedBeacon.position.set(0, 0, L.feedZ + 0.22 * S);
    dishOffset.add(feedBeacon);

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const rAnchor = L.rDish * 0.78;
        const zAnchor = 0.14 * S + 0.78 * 0.78 * L.dishDepth - 0.01 * S;
        const pDish = [Math.cos(ang) * rAnchor, Math.sin(ang) * rAnchor, zAnchor];
        const pFeed = [Math.cos(ang) * (L.rFeed * 0.65), Math.sin(ang) * (L.rFeed * 0.65), L.feedZ + 0.04 * S];
        makeStrutBetween(`radar_tripod_strut_${i + 1}`, pDish, pFeed, 0.020 * S, matChrome, { embed: 0.02 * S, radialSeg: 6, parent: dishOffset });
    }

    // Coupled hydraulic elevation actuator bridging turret deck to pitching dish cradle
    buildTelescopingPiston(
        'radar_elev_piston',
        turretYawPivot, [0, 0.14 * S, -0.18 * S],
        dishOffset, [0, -0.14 * S, -0.06 * S],
        [0.032 * S, 0.018 * S],
        { cylinder: matIron, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.5 }
    );

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', dishOffset, [0, 0, L.feedZ + 0.25 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.cabW * 0.48 + 0.15 * S), L.cabY - 0.06 * S, L.cabZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.cabW * 0.48 + 0.15 * S), L.cabY - 0.06 * S, L.cabZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerGroup, { name: 'col_radar_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_dish', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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