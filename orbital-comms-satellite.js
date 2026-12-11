// Asset: orbital_comms_satellite | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism | Pivot: center
// Features: MLI octagonal bus, 360-deg high-gain dish turret, sun-tracking solar wings, ventral LiDAR rotor, aft ion thruster.

export const meta = {
    id: 'orbital_comms_satellite',
    name: 'Orbital Communications Satellite',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'orbital_telemetry'],
    sceneTags: ['satellite', 'space', 'orbital', 'comms', 'solar', 'radar', 'sci-fi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gold_foil', options: ['gold_foil', 'nasa_white', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        solarPanels: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasRelayDish: { type: 'boolean', group: 'structure', default: true },
        hasThrusterPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gold MLI Orbital Relay',
            values: { colorway: 'gold_foil', accentColor: '', solarPanels: 3, hasRelayDish: true, hasThrusterPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact CubeSat Probe',
            values: { colorway: 'nasa_white', accentColor: '', solarPanels: 2, hasRelayDish: false, hasThrusterPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space 4-Panel Array',
            values: { colorway: 'gold_foil', accentColor: '#FF9E2C', solarPanels: 4, hasRelayDish: true, hasThrusterPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Eclipse Telemetry Active',
            values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', solarPanels: 3, hasRelayDish: false, hasThrusterPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'NASA White Science Bus',
            values: { colorway: 'nasa_white', accentColor: '#3FB950', solarPanels: 2, hasRelayDish: true, hasThrusterPod: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lunar_surface_rover', 'orbital_docking_ring', 'space_station_solar_truss', 'deep_space_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gold_foil', 'nasa_white', 'stealth_carbon'], 'gold_foil');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const solarPanels = clampInt(options.solarPanels, 2, 4, 3);
    const hasRelayDish = options.hasRelayDish !== undefined ? Boolean(options.hasRelayDish) : true;
    const hasThrusterPod = options.hasThrusterPod !== undefined ? Boolean(options.hasThrusterPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, solarPanels, hasRelayDish, hasThrusterPod, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gold_foil: {
            foil: '#D4A24C',
            frame: '#3A414A',
            dish: '#DCE4EC',
            solarCell: '#163A70',
            solarFrame: '#2A303A',
            insulator: '#4E5664',
            glow: '#00E5FF'
        },
        nasa_white: {
            foil: '#E6ECF2',
            frame: '#363E4A',
            dish: '#F2F5F8',
            solarCell: '#1A4585',
            solarFrame: '#323A46',
            insulator: '#545D6B',
            glow: '#FF9E2C'
        },
        stealth_carbon: {
            foil: '#343A46',
            frame: '#232830',
            dish: '#8C96A4',
            solarCell: '#10284E',
            solarFrame: '#1E232B',
            insulator: '#464E5A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gold_foil;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        solarPanels,
        hasRelayDish,
        hasThrusterPod,
        busW: 0.92 * S,
        busH: 0.88 * S,
        busD: 1.04 * S,
        busHalfW: 0.46 * S,
        busHalfH: 0.44 * S,
        busHalfD: 0.52 * S,
        rDish: 0.40 * S,
        rRelay: 0.21 * S,
        rRotor: 0.22 * S,
        rNozzle: 0.16 * S,
        rTank: 0.115 * S,
        turretY: 0.58 * S,
        rotorY: -0.55 * S,
        wingRootX: 0.54 * S,
        yokeLen: 0.24 * S,
        panelW: 0.54 * S,
        panelH: 0.62 * S,
        panelT: 0.036 * S,
        panelGap: 0.048 * S
    });

    const matBusFoil = makeMat('mat_sat_foil', 'primary_surface', {
        color: pal.foil, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_sat_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matDish = makeMat('mat_sat_dish', 'metal_hardware', {
        color: pal.dish, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_sat_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSolarFrame = makeMat('mat_sat_solar_frame', 'metal_hardware', {
        color: pal.solarFrame, roughness: 0.54, metalness: 0.30, hdrMetalness: 0.65, microKind: 'carbon_weave', aoAxis: 'radial_x'
    });
    const matSolarCell = makeMat('mat_sat_solar_cell', 'primary_surface', {
        color: pal.solarCell, roughness: 0.14, metalness: 0.42, clearcoat: 0.65, clearcoatRoughness: 0.12, aoAxis: 'radial_x'
    });
    const matInsulator = makeMat('mat_sat_insulator', 'stone_mineral', {
        color: pal.insulator, roughness: 0.86, metalness: 0.04
    });
    const matOptics = makeMat('mat_sat_optics', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_sat_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matTelemetryDecal = makeCanvasDecal('mat_sat_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(28, 30, w - 56, 46);
        ctx2d.fillStyle = '#141A24';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORBITAL RELAY MK-4', w * 0.5, 62, w - 72);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i <= 16; i++) {
            const px = 40 + (i / 16) * (w - 80);
            const py = h * 0.58 + Math.sin(i * 0.9) * 38;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#9FB2C8';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('KA-BAND // 26.5 GHZ', w * 0.5, h - 38, w - 72);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matSolarGridDecal = makeCanvasDecal('mat_sat_solar_grid', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#102D5E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3D7AE0';
        ctx2d.lineWidth = 4;
        for (let c = 1; c < 4; c++) {
            const x = (c / 4) * w;
            ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
        }
        for (let r = 1; r < 6; r++) {
            const y = (r / 6) * h;
            ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C9D6E8';
        ctx2d.lineWidth = 2;
        for (let c = 0; c < 4; c++) {
            const x = (c + 0.5) / 4 * w;
            ctx2d.beginPath(); ctx2d.moveTo(x, 6); ctx2d.lineTo(x, h - 6); ctx2d.stroke();
        }
    }, { width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.40 });

    const matGaugeDecal = makeCanvasDecal('mat_sat_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, -Math.PI * 0.75, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gold_foil;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sat_foil) matByName.mat_sat_foil.color.set(p.foil);
        if (matByName.mat_sat_frame) matByName.mat_sat_frame.color.set(p.frame);
        if (matByName.mat_sat_dish) matByName.mat_sat_dish.color.set(p.dish);
        if (matByName.mat_sat_solar_cell) matByName.mat_sat_solar_cell.color.set(p.solarCell);
        if (matByName.mat_sat_solar_frame) matByName.mat_sat_solar_frame.color.set(p.solarFrame);
        if (matByName.mat_sat_insulator) matByName.mat_sat_insulator.color.set(p.insulator);
        if (matByName.mat_sat_beacon) {
            matByName.mat_sat_beacon.color.set(g);
            setDayEmissive(matByName.mat_sat_beacon, g, 0.32);
            setNightEmissive(matByName.mat_sat_beacon, g, 1.65);
        }
        if (matByName.mat_sat_telemetry) {
            setDayEmissive(matByName.mat_sat_telemetry, g, 0.22);
            setNightEmissive(matByName.mat_sat_telemetry, g, 1.25);
        }
        if (matByName.mat_sat_dial) {
            setDayEmissive(matByName.mat_sat_dial, g, 0.25);
            setNightEmissive(matByName.mat_sat_dial, g, 1.35);
        }
    });

    // Single primary structural root under animGroup
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'orbital_float',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { bobAmpMeters: 0.035, bobHz: 0.45 }
    }));

    // Primary octagonal satellite bus
    const cX = L.busHalfW * 0.64;
    const cY = L.busHalfH * 0.64;
    const octPts = [
        [-cX, -L.busHalfH], [cX, -L.busHalfH],
        [L.busHalfW, -cY], [L.busHalfW, cY],
        [cX, L.busHalfH], [-cX, L.busHalfH],
        [-L.busHalfW, cY], [-L.busHalfW, -cY]
    ];
    const busGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.busD, 0.028 * S, { axis: 'z', bevelSegments: 2 }));
    const busMesh = markNamedPart(makeMesh('sat_main_bus', busGeo, matBusFoil));
    chassisPivot.add(busMesh);

    // Structural front & aft bulkhead collars
    const collarGeo = makeRoundedBox(L.busW * 0.82, L.busH * 0.82, 0.09 * S, 0.024 * S, 2, 2.5);
    const frontBulkhead = markNamedPart(makeMesh('sat_front_bulkhead', collarGeo, matFrame));
    frontBulkhead.position.set(0, 0, L.busHalfD + 0.015 * S);
    const aftBulkhead = markNamedPart(makeMesh('sat_aft_bulkhead', collarGeo, matFrame));
    aftBulkhead.position.set(0, 0, -(L.busHalfD + 0.015 * S));
    chassisPivot.add(frontBulkhead, aftBulkhead);
    collarGeo.dispose();

    // Recessed front avionics bay (+Z) with telemetry screen decal
    const frontBay = markNamedPart(makeMesh('sat_front_avionics_bay',
        makeRecessedPanel(0.56 * S, 0.34 * S, 0.075 * S, 0.045 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' }),
        matFrame
    ));
    frontBay.position.set(0, 0.08 * S, L.busHalfD + 0.068 * S);
    chassisPivot.add(frontBay);
    mountSurfaceDecal('sat_telemetry_screen', frontBay, matTelemetryDecal, [0.44 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Front star-tracker twin optical ports below telemetry bay
    const opticBarrelGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.055 * S], [0.058 * S, 0.085 * S], [0.048 * S, 0.085 * S], [0, 0.072 * S]
    ], 14);
    opticBarrelGeo.rotateX(Math.PI * 0.5);
    const opticLensGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.018 * S], [0, 0.024 * S]], 12);
    opticLensGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const barrel = makeMesh(`sat_star_tracker_${sx > 0 ? 'l' : 'r'}`, opticBarrelGeo, matFrame);
        barrel.position.set(sx * 0.14 * S, -0.17 * S, L.busHalfD + 0.042 * S);
        const lens = makeMesh(`sat_star_lens_${sx > 0 ? 'l' : 'r'}`, opticLensGeo, matOptics, false);
        lens.position.set(sx * 0.14 * S, -0.17 * S, L.busHalfD + 0.116 * S);
        chassisPivot.add(barrel, lens);
    }
    opticBarrelGeo.dispose();
    opticLensGeo.dispose();

    // Dorsal thermal radiator louver deck (+Y)
    const radDeck = makeMesh('sat_radiator_deck', makeRoundedBox(0.54 * S, 0.055 * S, 0.62 * S, 0.014 * S, 2, 2.5), matInsulator);
    radDeck.position.set(0, L.busHalfH + 0.015 * S, 0);
    chassisPivot.add(radDeck);

    const louverGeo = makeRoundedBox(0.46 * S, 0.020 * S, 0.048 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const zOff = (-0.21 + i * 0.14) * S;
        const louver = makeMesh(`sat_dorsal_louver_${i + 1}`, louverGeo, matFrame);
        louver.position.set(0, L.busHalfH + 0.048 * S, zOff);
        chassisPivot.add(louver);
    }
    louverGeo.dispose();

    // Corner structural bumper rails & navigation strobes
    const railGeo = makeRoundedBox(0.058 * S, 0.058 * S, L.busD * 0.88, 0.014 * S, 1, 2.5);
    const strobeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rail = makeMesh(`sat_corner_rail_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, railGeo, matFrame);
            rail.position.set(sx * (L.busHalfW * 0.78), sy * (L.busHalfH * 0.78), 0);
            chassisPivot.add(rail);
        }
    }
    for (const sx of [-1, 1]) {
        const strobe = makeMesh(`sat_nav_strobe_${sx > 0 ? 'l' : 'r'}`, strobeGeo, matGlow, false);
        strobe.position.set(sx * (L.busHalfW * 0.82), -L.busHalfH * 0.78, L.busHalfD * 0.44);
        chassisPivot.add(strobe);
    }
    railGeo.dispose();
    strobeGeo.dispose();

    // Dorsal High-Gain Parabolic Dish Turret (360-deg clear yaw sweep above dorsal deck)
    const turretPedestal = makeMesh('sat_dish_pedestal', makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.045 * S], [0.105 * S, 0.075 * S], [0.105 * S, 0.14 * S], [0, 0.14 * S]
    ], 14), matFrame);
    turretPedestal.position.set(0, L.busHalfH + 0.025 * S, 0);
    chassisPivot.add(turretPedestal);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const yokeBase = makeMesh('sat_dish_yoke_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.18 * S, 0.016 * S, 2, 2.5), matFrame);
    yokeBase.position.set(0, 0.03 * S, 0);
    turretYawPivot.add(yokeBase);

    const cheekGeo = makeRoundedBox(0.044 * S, 0.18 * S, 0.12 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`sat_dish_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.105 * S, 0.11 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const dishPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.16 * S, 0], {
        role: 'dish_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));
    const dishOffset = makeOffsetGroup(dishPitchPivot, 'dish_tilt_offset', { rot: [-0.32, 0, 0], pos: [0, 0, 0] });

    // Closed watertight parabolic dish shell (aligned to +Z)
    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.09 * S, 0],
        [0.24 * S, 0.045 * S],
        [L.rDish, 0.145 * S],
        [L.rDish, 0.172 * S],
        [L.rDish * 0.94, 0.172 * S],
        [0.22 * S, 0.072 * S],
        [0.075 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 22);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('sat_high_gain_dish', bakeConvexEdgeHighlight(dishGeo), matDish));
    dishMesh.position.set(0, 0, 0.04 * S);
    dishOffset.add(dishMesh);

    // Feed-horn hub & 3 tripod struts
    const feedZ = 0.34 * S;
    const feedHorn = makeMesh('sat_dish_feed_horn', makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.036 * S, 0.065 * S], [0.048 * S, 0.088 * S], [0, 0.088 * S]
    ], 12), matFrame);
    feedHorn.rotation.x = Math.PI * 0.5;
    feedHorn.position.set(0, 0, feedZ - 0.06 * S);
    const feedTip = makeMesh('sat_dish_emitter_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    feedTip.position.set(0, 0, feedZ + 0.035 * S);
    dishOffset.add(feedHorn, feedTip);

    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
        const pRim = [Math.cos(ang) * L.rDish * 0.78, Math.sin(ang) * L.rDish * 0.78, 0.15 * S];
        const pFeed = [Math.cos(ang) * 0.025 * S, Math.sin(ang) * 0.025 * S, feedZ - 0.015 * S];
        makeStrutBetween(`sat_dish_strut_${s + 1}`, pRim, pFeed, 0.011 * S, matFrame, { embed: 0.018 * S, parent: dishOffset });
    }

    // Ventral Nadir Spinning LiDAR / Telemetry Scanner (rotor_pivot, Y-axis radial AO)
    const rotorMount = makeMesh('sat_nadir_collar', makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.20 * S, 0.055 * S], [0.16 * S, 0.11 * S], [0, 0.11 * S]
    ], 14), matFrame);
    rotorMount.rotation.x = Math.PI;
    rotorMount.position.set(0, -L.busHalfH + 0.015 * S, 0);
    chassisPivot.add(rotorMount);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorDrum = markNamedPart(makeMesh('sat_lidar_rotor_drum', makeLatheProfile([
        [0, -0.075 * S], [L.rRotor, -0.075 * S], [L.rRotor, 0.055 * S], [L.rRotor * 0.84, 0.075 * S], [0, 0.075 * S]
    ], 16), matRotor));
    rotorPivot.add(rotorDrum);

    const rotorRing = makeMesh('sat_lidar_glow_ring', new THREE.TorusGeometry(L.rRotor * 0.96, 0.015 * S, 8, 20), matGlow, false);
    rotorRing.rotation.x = Math.PI * 0.5;
    rotorRing.position.set(0, -0.02 * S, 0);
    rotorPivot.add(rotorRing);

    const lidarPodGeo = makeRoundedBox(0.095 * S, 0.085 * S, 0.11 * S, 0.016 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const pod = makeMesh(`sat_lidar_pod_${sz > 0 ? 'f' : 'b'}`, lidarPodGeo, matFrame);
        pod.position.set(0, -0.015 * S, sz * (L.rRotor * 0.88));
        rotorPivot.add(pod);
    }
    lidarPodGeo.dispose();

    mountSurfaceDecal('sat_nadir_dial', rotorDrum, matGaugeDecal, [L.rRotor * 1.55, L.rRotor * 1.55], {
        face: '-y', shape: 'circle', surfaceOffset: 0.005 * S, parent: rotorPivot
    });

    // Dual Sun-Tracking Articulated Solar Wing Arrays (left +X, right -X)
    const sadaGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.06 * S], [0.082 * S, 0.085 * S], [0.082 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    const panelFrameGeo = makeRoundedBox(L.panelW, L.panelH, L.panelT, 0.010 * S, 2, 2.5);
    const panelBedGeo = makeRoundedBox(L.panelW - 0.055 * S, L.panelH - 0.055 * S, L.panelT + 0.012 * S, 0.006 * S, 1, 2.6);
    const hingeGeo = makeRoundedBox(L.panelGap + 0.036 * S, 0.065 * S, 0.052 * S, 0.010 * S, 1, 2.5);

    const wingPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sada = makeMesh(`sat_sada_drive_${side}`, sadaGeo, matFrame);
        sada.rotation.z = -sgn * Math.PI * 0.5;
        sada.position.set(sgn * (L.busHalfW - 0.025 * S), 0, 0);
        chassisPivot.add(sada);

        const wingPivot = markNamedPart(mountPivotAtLocal(`solar_wing_${side}_pivot`, chassisPivot, [sgn * L.wingRootX, 0, 0], {
            role: 'solar_tracker', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-180, 180] }
        }));
        wingPivots[side] = wingPivot;
        const wingOffset = makeOffsetGroup(wingPivot, `solar_wing_${side}_offset`, { rot: [0.22, 0, 0], pos: [0, 0, 0] });

        const hubCap = makeMesh(`sat_wing_hub_${side}`, makeRoundedBox(0.08 * S, 0.12 * S, 0.12 * S, 0.018 * S, 2, 2.5), matSolarFrame);
        hubCap.position.set(sgn * 0.02 * S, 0, 0);
        wingOffset.add(hubCap);

        const firstPanelInnerX = sgn * L.yokeLen;
        makeStrutBetween(`sat_wing_yoke_top_${side}`, [sgn * 0.02 * S, 0.035 * S, 0], [firstPanelInnerX + sgn * 0.02 * S, L.panelH * 0.34, 0], 0.015 * S, matSolarFrame, { embed: 0.02 * S, parent: wingOffset });
        makeStrutBetween(`sat_wing_yoke_bot_${side}`, [sgn * 0.02 * S, -0.035 * S, 0], [firstPanelInnerX + sgn * 0.02 * S, -L.panelH * 0.34, 0], 0.015 * S, matSolarFrame, { embed: 0.02 * S, parent: wingOffset });

        for (let p = 0; p < L.solarPanels; p++) {
            const cx = sgn * (L.yokeLen + L.panelW * 0.5 + p * (L.panelW + L.panelGap));
            const frameMesh = makeMesh(`sat_solar_frame_${side}_${p + 1}`, panelFrameGeo, matSolarFrame);
            frameMesh.position.set(cx, 0, 0);
            const bedMesh = makeMesh(`sat_solar_cell_${side}_${p + 1}`, panelBedGeo, matSolarCell);
            bedMesh.position.set(cx, 0, 0);
            wingOffset.add(frameMesh, bedMesh);

            mountSurfaceDecal(`sat_solar_grid_f_${side}_${p + 1}`, bedMesh, matSolarGridDecal, [L.panelW - 0.075 * S, L.panelH - 0.075 * S], {
                face: '+z', surfaceOffset: 0.004 * S, parent: wingOffset
            });
            mountSurfaceDecal(`sat_solar_grid_b_${side}_${p + 1}`, bedMesh, matSolarGridDecal, [L.panelW - 0.075 * S, L.panelH - 0.075 * S], {
                face: '-z', surfaceOffset: 0.004 * S, parent: wingOffset
            });

            if (p > 0) {
                const hx = sgn * (L.yokeLen + p * (L.panelW + L.panelGap) - L.panelGap * 0.5);
                for (const sy of [-1, 1]) {
                    const hinge = makeMesh(`sat_solar_hinge_${side}_${p}_${sy > 0 ? 't' : 'b'}`, hingeGeo, matFrame);
                    hinge.position.set(hx, sy * L.panelH * 0.32, 0);
                    wingOffset.add(hinge);
                }
            }
        }
    }
    sadaGeo.dispose();
    panelFrameGeo.dispose();
    panelBedGeo.dispose();
    hingeGeo.dispose();

    // Hero Asymmetry 1: Port-aft magnetometer boom (+X, -Z, below dorsal dish sweep)
    const magBoomGeo = makeTaperedTube([
        [L.busHalfW * 0.62, -0.22 * S, -L.busHalfD * 0.62],
        [L.busHalfW * 0.96, -0.34 * S, -L.busHalfD * 1.15],
        [L.busHalfW * 1.18, -0.44 * S, -L.busHalfD * 1.48]
    ], [0.024 * S, 0.017 * S, 0.012 * S], 10, 8);
    chassisPivot.add(makeMesh('sat_magnetometer_boom', magBoomGeo, matFrame));
    const magTip = makeMesh('sat_magnetometer_tip', new THREE.SphereGeometry(0.044 * S, 10, 8), matBusFoil);
    magTip.position.set(L.busHalfW * 1.18, -0.44 * S, -L.busHalfD * 1.48);
    chassisPivot.add(magTip);

    // Hero Asymmetry 2 (structure toggle): Starboard-front Ka-band relay dish
    if (L.hasRelayDish) {
        const relayAnchor = [-L.busHalfW * 0.72, -0.14 * S, L.busHalfD * 0.42];
        const relayHeadPos = [-L.busHalfW * 1.18, -0.20 * S, L.busHalfD * 0.94];
        makeStrutBetween('sat_relay_boom', relayAnchor, relayHeadPos, 0.024 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });

        const relayBox = makeMesh('sat_relay_transceiver', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.022 * S, 2, 2.5), matBusFoil);
        relayBox.position.set(relayHeadPos[0], relayHeadPos[1], relayHeadPos[2]);
        chassisPivot.add(relayBox);

        const relayDishGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0], [L.rRelay, 0.075 * S], [L.rRelay, 0.092 * S], [L.rRelay * 0.90, 0.092 * S], [0.045 * S, 0.024 * S], [0, 0.024 * S]
        ], 16);
        relayDishGeo.rotateX(Math.PI * 0.5);
        const relayDish = markNamedPart(makeMesh('sat_relay_dish', relayDishGeo, matDish));
        relayDish.position.set(relayHeadPos[0] - 0.03 * S, relayHeadPos[1], relayHeadPos[2] + 0.065 * S);
        relayDish.rotation.y = -0.35;
        chassisPivot.add(relayDish);

        const relayTip = makeMesh('sat_relay_beacon', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        relayTip.position.set(relayHeadPos[0] - 0.08 * S, relayHeadPos[1], relayHeadPos[2] + 0.21 * S);
        chassisPivot.add(relayTip);
    }

    // Aft Ion-Thruster Propulsion Pod (structure toggle)
    if (L.hasThrusterPod) {
        const adapterRing = makeMesh('sat_thruster_adapter', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.34 * S, 0.06 * S], [0.27 * S, 0.14 * S], [0, 0.14 * S]
        ], 16), matFrame);
        adapterRing.rotation.x = -Math.PI * 0.5;
        adapterRing.position.set(0, 0, -L.busHalfD - 0.03 * S);
        chassisPivot.add(adapterRing);

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.10 * S, 0.07 * S], [L.rNozzle, 0.22 * S], [L.rNozzle * 0.90, 0.22 * S], [0.085 * S, 0.09 * S], [0, 0.09 * S]
        ], 18);
        nozzleGeo.rotateX(-Math.PI * 0.5);
        const ionNozzle = markNamedPart(makeMesh('sat_ion_thruster_nozzle', nozzleGeo, matInsulator));
        ionNozzle.position.set(0, 0, -L.busHalfD - 0.15 * S);
        chassisPivot.add(ionNozzle);

        const plasmaCore = makeMesh('sat_ion_plasma_core', makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.095 * S, 0.04 * S], [0, 0.055 * S]
        ], 14), matGlow, false);
        plasmaCore.rotation.x = -Math.PI * 0.5;
        plasmaCore.position.set(0, 0, -L.busHalfD - 0.26 * S);
        chassisPivot.add(plasmaCore);

        const tankGeo = makeLatheProfile([
            [0, -L.rTank], [L.rTank * 0.72, -L.rTank * 0.72], [L.rTank, 0], [L.rTank * 0.72, L.rTank * 0.72], [0, L.rTank]
        ], 14);
        for (let t = 0; t < 4; t++) {
            const ang = (t / 4) * Math.PI * 2 + Math.PI * 0.25;
            const tank = makeMesh(`sat_xenon_tank_${t + 1}`, tankGeo, matBusFoil);
            tank.position.set(Math.cos(ang) * 0.26 * S, Math.sin(ang) * 0.26 * S, -L.busHalfD - 0.13 * S);
            chassisPivot.add(tank);
        }
        tankGeo.dispose();

        addSocket('thruster_fx', chassisPivot, [0, 0, -L.busHalfD - 0.37 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', dishOffset, [0, 0, feedZ + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisPivot, [0, 0, -L.busHalfD - (L.hasThrusterPod ? 0.38 * S : 0.08 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0, L.rotorY - 0.10 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([busMesh, frontBulkhead, aftBulkhead, turretPedestal], { name: 'col_satellite_bus', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(wingPivots.l, { name: 'col_solar_wing_l', type: 'box', parentNode: wingPivots.l, layer: 'mechanism' });
    addAutoCollider(wingPivots.r, { name: 'col_solar_wing_r', type: 'box', parentNode: wingPivots.r, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}