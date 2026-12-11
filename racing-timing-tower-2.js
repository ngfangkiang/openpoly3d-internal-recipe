// Asset: racing_timing_tower | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'racing_timing_tower',
    name: 'Grand Prix Racing Timing Tower',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'race_telemetry'],
    sceneTags: ['racing', 'timing_tower', 'leaderboard', 'motorsport', 'landmark', 'circuit', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_crimson', options: ['gp_crimson', 'apex_cobalt', 'endurance_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Prix Crimson Tower', values: { colorway: 'gp_crimson', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Club Circuit Pylon', values: { colorway: 'apex_cobalt', accentColor: '', spireRatio: 0.92, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.94 } },
        grand_max: { label: 'Endurance Championship Tower', values: { colorway: 'endurance_gold', accentColor: '', spireRatio: 1.12, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Night Race Telemetry Tower', values: { colorway: 'apex_cobalt', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sprint Aero Pylon', values: { colorway: 'gp_crimson', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gp_start_finish_gantry', 'pit_lane_garage_bay', 'circuit_apex_curb_road', 'formula_gt_racecar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_crimson', 'apex_cobalt', 'endurance_gold'], 'gp_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_crimson: {
            panel: '#EEF2F7', livery: '#C93B4B', dark: '#2A303A',
            concrete: '#6E7682', steel: '#B8C4D0', glow: '#FF3B4E', beacon: '#FF9E2C'
        },
        apex_cobalt: {
            panel: '#E8EEF5', livery: '#2F6FD6', dark: '#222833',
            concrete: '#66707D', steel: '#C2CDD9', glow: '#00E5FF', beacon: '#FF4B5C'
        },
        endurance_gold: {
            panel: '#EFECE4', livery: '#D4A24C', dark: '#272A30',
            concrete: '#6B6E75', steel: '#C8C2B4', glow: '#FF9E2C', beacon: '#FF3B4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const apronH = 0.48 * S;
    const plinthH = 1.45 * S;
    const podiumH = 1.15 * S;
    const controlH = 3.55 * S;
    const shaftH = (12.2 + tierSegments * 0.85) * S * spireRatio;
    const crownH = 1.55 * S;
    const spireH = 4.4 * S * spireRatio;

    const L = strictLayout({
        S, spireRatio, tierSegments, hasFloodlights,
        apronW: 10.2 * S, apronD: 9.2 * S, apronH,
        plinthW: 8.4 * S, plinthD: 7.4 * S, plinthH,
        podiumW: 6.8 * S, podiumD: 6.0 * S, podiumH,
        controlW: 6.0 * S, controlD: 5.0 * S, controlH,
        controlBaseY: apronH + plinthH + podiumH - 0.08 * S,
        shaftW: 3.9 * S, shaftD: 3.1 * S, shaftH,
        shaftBaseY: apronH + plinthH + podiumH + controlH - 0.14 * S,
        crownW: 4.8 * S, crownD: 3.9 * S, crownH,
        spireH,
        rSpireBase: 0.42 * S, rSpireTip: 0.07 * S, rBeacon: 0.28 * S, rDish: 0.72 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const spireBaseY = L.shaftBaseY + L.shaftH + L.crownH - 0.12 * S;
    const spireTopY = spireBaseY + L.spireH;

    const matConcrete = makeMat('mat_rt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matPanel = makeMat('mat_rt_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.44, metalness: 0.12, microTexture: true, microKind: 'panel_lines'
    });
    const matLivery = makeMat('mat_rt_livery', 'secondary_trim', {
        color: pal.livery, roughness: 0.36, metalness: 0.16, microTexture: true, microKind: 'carbon_weave'
    });
    const matDark = makeMat('mat_rt_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.52, metalness: 0.22, microTexture: true, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_rt_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_rt_glass', 'glass_clear', {
        color: '#6BB8E0', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_rt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignal = makeMat('mat_rt_signal', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_rt_panel) matByName.mat_rt_panel.color.set(p.panel);
        if (matByName.mat_rt_livery) matByName.mat_rt_livery.color.set(p.livery);
        if (matByName.mat_rt_dark) matByName.mat_rt_dark.color.set(p.dark);
        if (matByName.mat_rt_concrete) matByName.mat_rt_concrete.color.set(p.concrete);
        if (matByName.mat_rt_steel) matByName.mat_rt_steel.color.set(p.steel);
        if (matByName.mat_rt_glow) {
            matByName.mat_rt_glow.color.set(g);
            setDayEmissive(matByName.mat_rt_glow, g, 0.38);
            setNightEmissive(matByName.mat_rt_glow, g, 1.55);
        }
        if (matByName.mat_rt_signal) {
            matByName.mat_rt_signal.color.set(b);
            setDayEmissive(matByName.mat_rt_signal, b, 0.45);
            setNightEmissive(matByName.mat_rt_signal, b, 1.75);
        }
    });

    const plinthGroup = makeGroup('tower_plinth_group');
    const shaftGroup = makeGroup('tower_shaft_group');
    const spireGroup = makeGroup('tower_spire_group');
    animGroup.add(plinthGroup, shaftGroup, spireGroup);

    // ---- 1. Stepped Circuit Plinth, Apex Kerbs & Entry Vestibule ----
    const apron = markNamedPart(makeMesh('tower_plinth_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.12 * S, 2, L.smoothness), matDark));
    apron.position.set(0, L.apronH * 0.5, 0);
    plinthGroup.add(apron);

    const kerbGeoX = makeRoundedBox(1.18 * S, 0.24 * S, 0.42 * S, 0.05 * S, 1, 2.4);
    for (let ki = 0; ki < 7; ki++) {
        const kx = (-3.6 + ki * 1.2) * S;
        const kMat = ki % 2 === 0 ? matLivery : matPanel;
        for (const sz of [-1, 1]) {
            const kerb = makeMesh(`tower_apron_kerb_${sz > 0 ? 'f' : 'b'}_${ki + 1}`, kerbGeoX, kMat);
            kerb.position.set(kx, L.apronH + 0.09 * S, sz * (L.apronD * 0.5 - 0.30 * S));
            plinthGroup.add(kerb);
        }
    }
    kerbGeoX.dispose();

    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, L.smoothness, 0.96), matConcrete));
    plinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.04 * S, 0);
    plinthGroup.add(plinth);

    const podium = markNamedPart(makeMesh('tower_podium_deck', makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.14 * S, 2, L.smoothness, 0.95), matPanel));
    podium.position.set(0, L.apronH + L.plinthH + L.podiumH * 0.5 - 0.06 * S, 0);
    plinthGroup.add(podium);

    const podiumCornice = makeMesh('tower_podium_cornice', makeRoundedBox(L.podiumW + 0.34 * S, 0.24 * S, L.podiumD + 0.34 * S, 0.06 * S, 1, 2.4), matLivery);
    podiumCornice.position.set(0, L.apronH + L.plinthH + L.podiumH - 0.16 * S, 0);
    plinthGroup.add(podiumCornice);

    const entryPortal = markNamedPart(makeMesh('tower_entry_vestibule', makeRecessedPanel(2.6 * S, 2.05 * S, 0.72 * S, 0.28 * S, 0.46 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, L.apronH + 1.02 * S, L.plinthD * 0.5 + 0.06 * S);
    plinthGroup.add(entryPortal);

    const entryGlass = makeMesh('tower_entry_glass', makeRoundedBox(1.88 * S, 1.52 * S, 0.12 * S, 0.03 * S, 1, 2.3), matGlass, false);
    entryGlass.position.set(0, L.apronH + 0.98 * S, L.plinthD * 0.5 + 0.04 * S);
    plinthGroup.add(entryGlass);

    const entryAwning = markNamedPart(makeMesh('tower_entry_awning', makeRoundedBox(3.4 * S, 0.24 * S, 1.45 * S, 0.06 * S, 2, 2.4), matLivery));
    entryAwning.position.set(0, L.apronH + 2.18 * S, L.plinthD * 0.5 + 0.62 * S);
    plinthGroup.add(entryAwning);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tower_awning_tie_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.45 * S, L.apronH + 2.86 * S, L.podiumD * 0.5 - 0.05 * S],
            [sx * 1.45 * S, L.apronH + 2.24 * S, L.plinthD * 0.5 + 1.15 * S],
            0.065 * S, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: plinthGroup }
        );
    }

    const bollardGeo = makeRoundedBox(0.36 * S, 0.82 * S, 0.36 * S, 0.06 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const bol = makeMesh(`tower_entry_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matSteel);
        placeOnPlinth(bol, apron, { xRatio: sx * 0.36, zRatio: 0.82, margin: 0.25 * S, embed: 0.03 * S });
        plinthGroup.add(bol);
    }
    bollardGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_rt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C212A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.livery;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const sq = 22;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F7FA' : '#1C212A';
                ctx2d.fillRect(24 + c * sq, 28 + r * sq, sq, sq);
                ctx2d.fillRect(w - 24 - (c + 1) * sq, 28 + r * sq, sq, sq);
            }
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RACE CONTROL', w * 0.5, 72, w - 240);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(92, h - 54, w - 184, 18);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('tower_entry_plaque', podium, matPlaque, [3.1 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.022 * S, parent: plinthGroup
    });

    // ---- 2. Race Control Observation Pod & Catwalk Balcony ----
    const controlBody = markNamedPart(makeMesh(
        'tower_control_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(L.controlW, L.controlH, L.controlD, 0.18 * S, 2, L.smoothness, 1.08)),
        matPanel
    ));
    controlBody.position.set(0, L.controlBaseY + L.controlH * 0.5, 0);
    shaftGroup.add(controlBody);

    const glassBandY = L.controlBaseY + L.controlH * 0.58;
    const glassBand = markNamedPart(makeMesh('tower_control_glass_band', makeRoundedBox(L.controlW + 0.14 * S, 1.38 * S, L.controlD + 0.14 * S, 0.14 * S, 2, 2.4, 1.03), matGlass, false));
    glassBand.position.set(0, glassBandY, 0);
    shaftGroup.add(glassBand);

    const interiorCore = makeMesh('tower_control_monitors_core', makeRoundedBox(L.controlW - 0.65 * S, 0.95 * S, L.controlD - 0.65 * S, 0.10 * S, 1, 2.3), matDark);
    interiorCore.position.set(0, glassBandY - 0.12 * S, 0);
    shaftGroup.add(interiorCore);

    const monitorGlowStrip = makeMesh('tower_control_monitor_glow', makeRoundedBox(L.controlW - 0.52 * S, 0.26 * S, L.controlD - 0.52 * S, 0.04 * S, 1, 2.3), matGlow, false);
    monitorGlowStrip.position.set(0, glassBandY - 0.04 * S, 0);
    shaftGroup.add(monitorGlowStrip);

    const mullionGeo = makeRoundedBox(0.18 * S, 1.56 * S, 0.18 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mul = makeMesh(`tower_control_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matDark);
            mul.position.set(sx * (L.controlW * 0.5 + 0.08 * S), glassBandY, sz * (L.controlD * 0.5 + 0.08 * S));
            shaftGroup.add(mul);
        }
    }
    mullionGeo.dispose();

    const controlRoofCap = makeMesh('tower_control_roof_overhang', makeRoundedBox(L.controlW + 0.72 * S, 0.42 * S, L.controlD + 0.72 * S, 0.10 * S, 2, 2.45), matDark);
    controlRoofCap.position.set(0, L.controlBaseY + L.controlH - 0.12 * S, 0);
    shaftGroup.add(controlRoofCap);

    const catwalkDeck = markNamedPart(makeMesh('tower_catwalk_deck', makeRoundedBox(L.controlW + 1.18 * S, 0.26 * S, L.controlD + 1.18 * S, 0.08 * S, 1, 2.4), matSteel));
    catwalkDeck.position.set(0, L.controlBaseY + 0.22 * S, 0);
    shaftGroup.add(catwalkDeck);

    const cwHalfX = (L.controlW + 1.06 * S) * 0.5;
    const cwHalfZ = (L.controlD + 1.06 * S) * 0.5;
    const railY = L.controlBaseY + 1.12 * S;
    const railXGeo = makeRoundedBox(cwHalfX * 2 - 0.16 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.3);
    const railZGeo = makeRoundedBox(0.09 * S, 0.09 * S, cwHalfZ * 2 - 0.16 * S, 0.02 * S, 1, 2.3);
    for (const sz of [-1, 1]) {
        const rx = makeMesh(`tower_catwalk_rail_${sz > 0 ? 'f' : 'b'}`, railXGeo, matSteel);
        rx.position.set(0, railY, sz * cwHalfZ);
        shaftGroup.add(rx);
    }
    for (const sx of [-1, 1]) {
        const rz = makeMesh(`tower_catwalk_rail_${sx > 0 ? 'l' : 'r'}`, railZGeo, matSteel);
        rz.position.set(sx * cwHalfX, railY + 0.025 * S, 0);
        shaftGroup.add(rz);
    }
    railXGeo.dispose(); railZGeo.dispose();

    const postGeo = makeRoundedBox(0.11 * S, 0.94 * S, 0.11 * S, 0.025 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`tower_catwalk_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDark);
            p.position.set(sx * cwHalfX, L.controlBaseY + 0.72 * S, sz * cwHalfZ);
            shaftGroup.add(p);
        }
    }
    postGeo.dispose();

    // Rear (-Z) HVAC Chiller Units on Control Roof & Plinth Back
    const hvacGeo = makeRoundedBox(1.15 * S, 0.78 * S, 0.85 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const hvac = makeMesh(`tower_rear_hvac_${sx > 0 ? 'l' : 'r'}`, hvacGeo, matSteel);
        hvac.position.set(sx * 1.45 * S, L.apronH + L.plinthH + 0.35 * S, -(L.podiumD * 0.5 + 0.32 * S));
        plinthGroup.add(hvac);
    }
    hvacGeo.dispose();

    // ---- 3. Monumental Leaderboard Shaft & Modular LED Timing Bays ----
    const shaftCore = markNamedPart(makeMesh(
        'tower_leaderboard_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.16 * S, 2, L.smoothness, 0.86)),
        matDark
    ));
    shaftCore.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    shaftGroup.add(shaftCore);

    // Side sculpted aero wings (Beveled Extrude) flanking the shaft
    const finPts = [
        [0, 0],
        [0.82 * S, 0.65 * S],
        [0.64 * S, L.shaftH * 0.78],
        [0.24 * S, L.shaftH * 0.92],
        [0, L.shaftH * 0.92]
    ];
    const finGeo = makeBeveledExtrude(finPts, 0.28 * S, 0.04 * S, { axis: 'z', bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const fin = markNamedPart(makeMesh(`tower_aero_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matLivery));
        fin.position.set(sx * (L.shaftW * 0.44), L.shaftBaseY + 0.35 * S, -0.14 * S);
        if (sx < 0) fin.rotation.y = Math.PI;
        shaftGroup.add(fin);
    }
    finGeo.dispose();

    // High-contrast 512px Front Leaderboard Decal
    const matLeaderboard = makeCanvasDecal('mat_rt_leaderboard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.livery;
        ctx2d.fillRect(0, 0, w, 64);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LIVE TIMING · LAP 42/56', w * 0.5, 44, w - 32);

        const rows = [
            ['1', 'VER', '1:27.418', '#FF3B4E', '#A855F7'],
            ['2', 'NOR', '+0.284', '#FF9E2C', '#22C55E'],
            ['3', 'LEC', '+0.612', '#EF4444', '#22C55E'],
            ['4', 'HAM', '+1.045', '#00E5FF', '#EAB308'],
            ['5', 'PIA', '+1.490', '#FF9E2C', '#22C55E'],
            ['6', 'RUS', '+2.118', '#38BDF8', '#EAB308']
        ];
        rows.forEach((row, idx) => {
            const ry = 82 + idx * 68;
            ctx2d.fillStyle = idx % 2 === 0 ? '#171E28' : '#121821';
            ctx2d.fillRect(16, ry, w - 32, 56);
            ctx2d.fillStyle = row[3];
            ctx2d.fillRect(22, ry + 8, 12, 40);
            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(row[0], 48, ry + 40, 44);
            ctx2d.fillText(row[1], 104, ry + 40, 110);
            ctx2d.fillStyle = glowHex;
            ctx2d.textAlign = 'right';
            ctx2d.fillText(row[2], w - 58, ry + 40, 210);
            ctx2d.fillStyle = row[4];
            ctx2d.fillRect(w - 42, ry + 12, 18, 32);
        });
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
    });

    // Rear (-Z) Lap & Sector Clock Display Decal
    const matRearClock = makeCanvasDecal('mat_rt_rear_clock', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SECTOR TELEMETRY', w * 0.5, 58, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 72px monospace';
        ctx2d.fillText('42 / 56', w * 0.5, 146, w - 48);
        ctx2d.fillStyle = '#22C55E';
        ctx2d.fillRect(48, 182, 120, 28);
        ctx2d.fillStyle = '#A855F7';
        ctx2d.fillRect(196, 182, 120, 28);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(344, 182, 120, 28);
    }, {
        width: 512, height: 240, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.88
    });

    // Modular Stacked LED Display Bays (driven by tierSegments)
    const usableH = L.shaftH - 1.4 * S;
    const bayStride = usableH / L.tierSegments;
    const bayH = bayStride * 0.78;
    for (let bi = 0; bi < L.tierSegments; bi++) {
        const u = (bi + 0.5) / L.tierSegments;
        const taperFactor = 1.0 - 0.14 * u;
        const bw = (L.shaftW + 0.42 * S) * taperFactor;
        const bd = (L.shaftD + 0.36 * S) * taperFactor;
        const by = L.shaftBaseY + 0.70 * S + (bi + 0.5) * bayStride;

        const bayHousing = markNamedPart(makeMesh(
            `tower_timing_bay_${bi + 1}`,
            makeRoundedBox(bw, bayH, bd, 0.12 * S, 2, 2.45),
            matPanel
        ));
        bayHousing.position.set(0, by, 0);
        shaftGroup.add(bayHousing);

        // Collar fin separating tiers (inset cleanly in Y, proud in X/Z)
        const collar = makeMesh(
            `tower_tier_collar_${bi + 1}`,
            makeRoundedBox(bw + 0.28 * S, 0.22 * S, bd + 0.28 * S, 0.05 * S, 1, 2.4),
            bi % 2 === 0 ? matLivery : matSteel
        );
        collar.position.set(0, by + bayH * 0.5 + 0.14 * S, 0);
        shaftGroup.add(collar);

        // Front LED recessed screen bezel
        const screenW = bw * 0.78;
        const screenH = bayH * 0.78;
        const screenFrame = makeMesh(
            `tower_led_frame_f_${bi + 1}`,
            makeRecessedPanel(screenW, screenH, 0.26 * S, 0.12 * S, 0.14 * S, 0.03 * S),
            matDark
        );
        screenFrame.position.set(0, by, bd * 0.5 + 0.04 * S);
        shaftGroup.add(screenFrame);

        mountSurfaceDecal(`tower_led_screen_f_${bi + 1}`, bayHousing, matLeaderboard, [screenW * 0.86, screenH * 0.84], {
            face: '+z', surfaceOffset: 0.18 * S, parent: shaftGroup
        });

        // Rear (-Z) telemetry display on upper bays, louvered cooling vent on lower bay
        if (bi >= L.tierSegments - 2) {
            mountSurfaceDecal(`tower_rear_clock_${bi + 1}`, bayHousing, matRearClock, [screenW * 0.82, screenH * 0.68], {
                face: '-z', surfaceOffset: 0.022 * S, parent: shaftGroup
            });
        } else {
            const vent = makeMesh(
                `tower_rear_vent_${bi + 1}`,
                makeRecessedPanel(screenW * 0.72, screenH * 0.62, 0.22 * S, 0.11 * S, 0.12 * S, 0.03 * S),
                matDark
            );
            vent.position.set(0, by, -(bd * 0.5 + 0.04 * S));
            vent.rotation.y = Math.PI;
            shaftGroup.add(vent);
        }
    }

    // Rear (-Z) Vertical Telemetry Conduit & Service Ladder
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tower_rear_conduit_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.62 * S, L.controlBaseY + L.controlH - 0.1 * S, -(L.shaftD * 0.5 + 0.26 * S)],
            [sx * 0.52 * S, L.shaftBaseY + L.shaftH + 0.2 * S, -(L.shaftD * 0.44 + 0.24 * S)],
            0.095 * S, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: shaftGroup }
        );
    }

    // ---- 4. Hero Asymmetric Focal Accents: Broadcast Pod (-X) & Helical Ribbon ----
    const podY = L.shaftBaseY + L.shaftH * 0.42;
    const podX = -(L.shaftW * 0.5 + 1.15 * S);
    const broadcastPod = markNamedPart(makeMesh(
        'tower_broadcast_pod_r',
        bakeConvexEdgeHighlight(makeRoundedBox(1.65 * S, 1.85 * S, 1.95 * S, 0.16 * S, 2, 2.45)),
        matPanel
    ));
    broadcastPod.position.set(podX, podY, 0.12 * S);
    shaftGroup.add(broadcastPod);

    const podWindow = makeMesh('tower_broadcast_pod_glass', makeRoundedBox(1.18 * S, 0.78 * S, 0.16 * S, 0.04 * S, 1, 2.3), matGlass, false);
    podWindow.position.set(podX, podY + 0.12 * S, 1.06 * S);
    shaftGroup.add(podWindow);

    const podStripe = makeMesh('tower_broadcast_pod_stripe', makeRoundedBox(1.74 * S, 0.24 * S, 2.04 * S, 0.05 * S, 1, 2.4), matLivery);
    podStripe.position.set(podX, podY - 0.56 * S, 0.12 * S);
    shaftGroup.add(podStripe);

    for (const sz of [-0.55 * S, 0.55 * S]) {
        makeStrutBetween(
            `tower_pod_brace_lower_${sz > 0 ? 'f' : 'b'}`,
            [-(L.shaftW * 0.44), podY - 2.15 * S, sz],
            [podX + 0.25 * S, podY - 0.78 * S, sz + 0.10 * S],
            0.13 * S, matSteel, { embed: 0.05 * S, radialSeg: 8, parent: shaftGroup }
        );
        makeStrutBetween(
            `tower_pod_brace_upper_${sz > 0 ? 'f' : 'b'}`,
            [-(L.shaftW * 0.44), podY + 0.55 * S, sz],
            [podX + 0.35 * S, podY + 0.55 * S, sz + 0.10 * S],
            0.12 * S, matSteel, { embed: 0.05 * S, radialSeg: 8, parent: shaftGroup }
        );
    }

    // Watertight Satellite Telemetry Dish on Broadcast Pod
    const dishProfile = [
        [0, 0],
        [L.rDish * 0.22, 0.02 * S],
        [L.rDish * 0.65, 0.12 * S],
        [L.rDish, 0.32 * S],
        [L.rDish * 0.94, 0.36 * S],
        [L.rDish * 0.52, 0.18 * S],
        [0, 0.10 * S]
    ];
    const dishMesh = markNamedPart(makeMesh('tower_telemetry_dish', makeLatheProfile(dishProfile, 14), matSteel));
    dishMesh.position.set(podX - 0.15 * S, podY + 1.28 * S, 0.25 * S);
    dishMesh.rotation.set(0.75, 0, 0.35);
    shaftGroup.add(dishMesh);

    makeStrutBetween(
        'tower_dish_pedestal',
        [podX - 0.15 * S, podY + 0.85 * S, 0.25 * S],
        [podX - 0.15 * S, podY + 1.32 * S, 0.25 * S],
        0.11 * S, matDark, { embed: 0.04 * S, radialSeg: 8, parent: shaftGroup }
    );

    // Swept Helical Telemetry Trim hugging upper shaft
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.shaftW * 0.54) * (1 - 0.14 * t) + 0.16 * S,
        L.shaftBaseY + L.shaftH * 0.58,
        L.shaftBaseY + L.shaftH - 0.45 * S,
        { turns: 0.75, samples: 24, thickness: 0.11 * S, width: 0.26 * S, embed: 0.02 * S, startDeg: 25 }
    );
    shaftGroup.add(markNamedPart(makeMesh('tower_aero_ribbon', ribbonGeo, matLivery)));
    ribbonGeo.dispose();

    // ---- 5. FIA-Style 5-Light Start/Flag Crown & Roof Penthouse ----
    const crownY = L.shaftBaseY + L.shaftH + L.crownH * 0.5 - 0.08 * S;
    const crownBox = markNamedPart(makeMesh(
        'tower_signal_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.16 * S, 2, L.smoothness)),
        matDark
    ));
    crownBox.position.set(0, crownY, 0);
    shaftGroup.add(crownBox);

    const crownTrim = makeMesh('tower_crown_top_trim', makeRoundedBox(L.crownW + 0.26 * S, 0.24 * S, L.crownD + 0.26 * S, 0.06 * S, 1, 2.4), matLivery);
    crownTrim.position.set(0, crownY + L.crownH * 0.5 - 0.06 * S, 0);
    shaftGroup.add(crownTrim);

    // 5 Start-Light Pods on Front (+Z) & Rear (-Z) of Crown
    const podHousingGeo = new THREE.CylinderGeometry(0.28 * S, 0.28 * S, 0.28 * S, 10);
    podHousingGeo.rotateX(Math.PI * 0.5);
    const lensGeo = new THREE.SphereGeometry(0.21 * S, 10, 8);
    for (let li = 0; li < 5; li++) {
        const lx = (-1.52 + li * 0.76) * S;
        for (const sz of [-1, 1]) {
            const pHood = makeMesh(`tower_start_light_hood_${sz > 0 ? 'f' : 'b'}_${li + 1}`, podHousingGeo, matSteel);
            pHood.position.set(lx, crownY, sz * (L.crownD * 0.5 + 0.06 * S));
            shaftGroup.add(pHood);

            const pLens = makeMesh(`tower_start_light_lens_${sz > 0 ? 'f' : 'b'}_${li + 1}`, lensGeo, matSignal, false);
            pLens.position.set(lx, crownY, sz * (L.crownD * 0.5 + 0.16 * S));
            shaftGroup.add(pLens);
        }
    }
    podHousingGeo.dispose(); lensGeo.dispose();

    // Top-Down Roof Penthouse Detail (Hatch, Radar Radome, Perimeter Curb)
    const roofPenthouse = markNamedPart(makeMesh('tower_roof_penthouse', makeRoundedBox(2.45 * S, 0.76 * S, 2.05 * S, 0.10 * S, 2, 2.4), matPanel));
    roofPenthouse.position.set(0, spireBaseY + 0.32 * S, 0);
    spireGroup.add(roofPenthouse);

    const radome = makeMesh('tower_roof_radome', new THREE.SphereGeometry(0.42 * S, 12, 8), matPanel);
    radome.position.set(1.42 * S, spireBaseY + 0.36 * S, -0.82 * S);
    spireGroup.add(radome);

    // ---- 6. Tapered Motorsport Spire & Aviation Beacon ----
    const spireProfile = [
        [0, 0],
        [L.rSpireBase * 1.45, 0],
        [L.rSpireBase * 1.25, 0.55 * S],
        [L.rSpireBase * 0.85, 0.68 * S],
        [L.rSpireBase * 0.65, L.spireH * 0.42],
        [L.rSpireBase * 0.35, L.spireH * 0.75],
        [L.rSpireTip, L.spireH],
        [0, L.spireH]
    ];
    const spireMesh = markNamedPart(makeMesh('tower_antenna_spire', makeLatheProfile(spireProfile, 12), matSteel));
    spireMesh.position.set(0, spireBaseY + 0.52 * S, 0);
    spireGroup.add(spireMesh);

    const spireCollarGeo = makeRoundedBox(0.95 * S, 0.22 * S, 0.95 * S, 0.05 * S, 1, 2.4);
    for (let si = 0; si < 2; si++) {
        const sc = makeMesh(`tower_spire_collar_${si + 1}`, spireCollarGeo, matLivery);
        const sScale = 1.0 - si * 0.32;
        sc.scale.set(sScale, 1, sScale);
        sc.position.set(0, spireBaseY + (1.45 + si * 1.35) * S * spireRatio, 0);
        spireGroup.add(sc);
    }
    spireCollarGeo.dispose();

    const aviationBeacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matSignal, false));
    aviationBeacon.position.set(0, spireTopY + 0.58 * S, 0);
    spireGroup.add(aviationBeacon);

    // ---- 7. Optional Perimeter Circuit Floodlights (Structure Knob) ----
    if (hasFloodlights) {
        const poleGeo = makeRoundedBox(0.32 * S, 2.45 * S, 0.32 * S, 0.05 * S, 1, 2.4);
        const headGeo = makeRoundedBox(0.92 * S, 0.46 * S, 0.36 * S, 0.06 * S, 1, 2.4);
        const bulbGeo = makeRoundedBox(0.76 * S, 0.28 * S, 0.12 * S, 0.03 * S, 1, 2.3);
        for (const [fx, fz] of [[-0.84, 0.82], [0.84, 0.82], [-0.84, -0.82], [0.84, -0.82]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const pole = makeMesh(`tower_flood_pole_${tag}`, poleGeo, matDark);
            placeOnPlinth(pole, apron, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
            plinthGroup.add(pole);

            const head = makeMesh(`tower_flood_head_${tag}`, headGeo, matSteel);
            head.position.set(pole.position.x, pole.position.y + 1.24 * S, pole.position.z);
            head.rotation.y = Math.atan2(-fx, -fz);
            head.rotation.x = -0.45;
            plinthGroup.add(head);

            const bulb = makeMesh(`tower_flood_lens_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(0, 0, 0.16 * S);
            head.add(bulb);
        }
        poleGeo.dispose(); headGeo.dispose(); bulbGeo.dispose();
    }

    // ---- 8. Mandatory Landmark Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.apronH, L.plinthD * 0.5 + 0.85 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider']
    });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.92 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, L.controlBaseY + L.controlH * 0.5, L.controlD * 0.5 + 0.28 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(plinthGroup, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spireGroup, { name: 'col_tower_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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