// Asset: racing_timing_tower | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | 24-34m Motorsport Landmark
// Blueprint: Stepped concrete plinth -> tapered timing pylon + 512x1024 LED leaderboards -> cantilevered race-control glass deck -> telemetry spire.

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
    placement: { surface: 'floor', clearanceRadius: 5.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'race_timing_display'],
    sceneTags: ['racing', 'motorsport', 'timing_tower', 'landmark', 'leaderboard', 'grand_prix', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_crimson', options: ['gp_crimson', 'carbon_cyan', 'heritage_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Grand Prix Crimson Tower',
            values: { colorway: 'gp_crimson', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Club Circuit Pylon',
            values: { colorway: 'heritage_gold', accentColor: '', spireRatio: 0.88, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Championship Grand Spire',
            values: { colorway: 'gp_crimson', accentColor: '#FF3B4E', spireRatio: 1.18, tierSegments: 6, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Endurance Control',
            values: { colorway: 'carbon_cyan', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 5, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Carbon Telemetry Spire',
            values: { colorway: 'carbon_cyan', accentColor: '#FF9E2C', spireRatio: 1.10, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['racing_start_gantry', 'racing_pit_garage', 'racing_gt_supercar', 'racing_chicane_track'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_crimson', 'carbon_cyan', 'heritage_gold'], 'gp_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.18, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 6, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gp_crimson: {
            primary: '#EAECEF',
            accentBand: '#C93B4B',
            concrete: '#6F7682',
            darkFrame: '#2C323B',
            metal: '#B8C4D0',
            glass: '#7CC6EB',
            glow: '#FF3B4E',
            statusGreen: '#2CE580',
            statusAmber: '#FF9E2C'
        },
        carbon_cyan: {
            primary: '#353C48',
            accentBand: '#1F6FD6',
            concrete: '#4E5562',
            darkFrame: '#1D222B',
            metal: '#C2CDD8',
            glass: '#64D2F5',
            glow: '#00E5FF',
            statusGreen: '#00E5A8',
            statusAmber: '#FF9E2C'
        },
        heritage_gold: {
            primary: '#ECE6DA',
            accentBand: '#2E6F40',
            concrete: '#7B776F',
            darkFrame: '#33363B',
            metal: '#D4A24C',
            glass: '#89C8DE',
            glow: '#FF9E2C',
            statusGreen: '#4CE07A',
            statusAmber: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        step0W: 10.2 * S,
        step0D: 8.4 * S,
        step0H: 0.46 * S,
        plinthW: 9.2 * S,
        plinthD: 7.4 * S,
        plinthH: 1.45 * S,
        tier2W: 7.2 * S,
        tier2D: 5.8 * S,
        tier2H: 2.55 * S,
        shaftW: 4.5 * S,
        shaftD: 3.4 * S,
        shaftH: 14.8 * S * spireRatio,
        shaftTaper: 0.76,
        deckW: 6.4 * S,
        deckD: 5.4 * S,
        deckH: 0.56 * S,
        deckOffsetX: 0.48 * S,
        deckOffsetZ: 0.36 * S,
        cabinW: 5.3 * S,
        cabinD: 4.4 * S,
        cabinH: 2.75 * S,
        roofW: 6.7 * S,
        roofD: 5.7 * S,
        roofH: 0.44 * S,
        mastH: 4.8 * S * spireRatio,
        rMastBase: 0.38 * S,
        rMastTop: 0.12 * S,
        rBeacon: 0.30 * S
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matPrimary = makeMat('mat_tower_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matAccentBand = makeMat('mat_tower_accent_band', 'primary_surface', {
        color: pal.accentBand, roughness: 0.42, metalness: 0.12
    });
    const matDarkFrame = makeMat('mat_tower_dark_frame', 'secondary_trim', {
        color: pal.darkFrame, roughness: 0.56, metalness: 0.28, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_tower_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.66, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matStatusGreen = makeMat('mat_tower_status_green', 'emissive_core', {
        color: pal.statusGreen, roughness: 0.14, metalness: 0.08,
        emissive: pal.statusGreen, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: pal.statusGreen, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.statusGreen, nightEmissiveIntensity: 1.55
    });
    const matStatusAmber = makeMat('mat_tower_status_amber', 'emissive_core', {
        color: pal.statusAmber, roughness: 0.14, metalness: 0.08,
        emissive: pal.statusAmber, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.statusAmber, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.statusAmber, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_primary) matByName.mat_tower_primary.color.set(p.primary);
        if (matByName.mat_tower_accent_band) matByName.mat_tower_accent_band.color.set(p.accentBand);
        if (matByName.mat_tower_dark_frame) matByName.mat_tower_dark_frame.color.set(p.darkFrame);
        if (matByName.mat_tower_metal) matByName.mat_tower_metal.color.set(p.metal);
        if (matByName.mat_tower_glass) matByName.mat_tower_glass.color.set(p.glass);
        if (matByName.mat_tower_beacon) {
            matByName.mat_tower_beacon.color.set(g);
            setDayEmissive(matByName.mat_tower_beacon, g, 0.42);
            setNightEmissive(matByName.mat_tower_beacon, g, 1.75);
        }
        if (matByName.mat_tower_status_green) {
            matByName.mat_tower_status_green.color.set(p.statusGreen);
            setDayEmissive(matByName.mat_tower_status_green, p.statusGreen, 0.45);
            setNightEmissive(matByName.mat_tower_status_green, p.statusGreen, 1.55);
        }
        if (matByName.mat_tower_status_amber) {
            matByName.mat_tower_status_amber.color.set(p.statusAmber);
            setDayEmissive(matByName.mat_tower_status_amber, p.statusAmber, 0.35);
            setNightEmissive(matByName.mat_tower_status_amber, p.statusAmber, 1.45);
        }
    });

    // 1. Stepped Foundation Plinth & Race-Control Ground Vestibule
    const step0 = markNamedPart(makeMesh('tower_plinth_step0', makeRoundedBox(L.step0W, L.step0H, L.step0D, 0.10 * S, 2, 2.4), matConcrete));
    step0.position.set(0, L.step0H * 0.5, 0);
    animGroup.add(step0);

    const plinthY = L.step0H - 0.02 * S;
    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45), matDarkFrame));
    plinth.position.set(0, plinthY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2BaseY = plinthY + L.plinthH - 0.03 * S;
    const tier2 = markNamedPart(makeMesh('tower_podium_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.14 * S, 2, 2.45, 0.94), matPrimary));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(tier2);

    const tier2Cornice = makeMesh('tower_podium_cornice', makeRoundedBox(L.tier2W + 0.34 * S, 0.28 * S, L.tier2D + 0.34 * S, 0.07 * S, 1, 2.4), matAccentBand);
    tier2Cornice.position.set(0, tier2BaseY + L.tier2H - 0.08 * S, 0);
    animGroup.add(tier2Cornice);

    const entryPortal = markNamedPart(makeMesh('tower_entry_vestibule', makeRecessedPanel(2.65 * S, 2.15 * S, 0.62 * S, 0.26 * S, 0.42 * S, 0.05 * S), matDarkFrame));
    entryPortal.position.set(0, tier2BaseY + 1.06 * S, L.tier2D * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    const doorGeo = makeRoundedBox(0.96 * S, 1.72 * S, 0.08 * S, 0.03 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const doorLeaf = makeMesh(`tower_entry_door_${sx > 0 ? 'l' : 'r'}`, doorGeo, matGlass, false);
        doorLeaf.position.set(sx * 0.52 * S, tier2BaseY + 0.96 * S, L.tier2D * 0.5 + 0.12 * S);
        animGroup.add(doorLeaf);
    }
    doorGeo.dispose();

    const entryCanopy = makeMesh('tower_entry_canopy', makeRoundedBox(3.4 * S, 0.20 * S, 1.25 * S, 0.06 * S, 1, 2.4), matMetal);
    entryCanopy.position.set(0, tier2BaseY + 2.24 * S, L.tier2D * 0.5 + 0.54 * S);
    animGroup.add(entryCanopy);

    const rearBay = makeMesh('tower_rear_service_bay', makeRecessedPanel(2.4 * S, 1.7 * S, 0.46 * S, 0.22 * S, 0.28 * S, 0.04 * S, { upAxis: '-z' }), matDarkFrame);
    rearBay.position.set(0, tier2BaseY + 0.96 * S, -L.tier2D * 0.5 - 0.06 * S);
    animGroup.add(rearBay);

    const pilGeo = makeRoundedBox(0.58 * S, L.tier2H - 0.24 * S, 0.58 * S, 0.08 * S, 1, 2.4);
    const kerbGeo = makeRoundedBox(0.46 * S, 0.72 * S, 0.46 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`tower_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDarkFrame);
            pil.position.set(sx * (L.tier2W * 0.46), tier2BaseY + L.tier2H * 0.5 - 0.05 * S, sz * (L.tier2D * 0.46));
            animGroup.add(pil);
            const kerb = makeMesh(`tower_kerb_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, kerbGeo, (sx * sz > 0) ? matAccentBand : matPrimary);
            kerb.position.set(sx * (L.plinthW * 0.44), plinthY + L.plinthH + 0.30 * S, sz * (L.plinthD * 0.43));
            animGroup.add(kerb);
        }
    }
    pilGeo.dispose();
    kerbGeo.dispose();

    const matFasciaPlaque = makeCanvasDecal('mat_tower_fascia_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        const sq = 24;
        for (let x = 0; x < w; x += sq) {
            ctx2d.fillStyle = ((x / sq) % 2 === 0) ? '#F2F4F8' : '#181C24';
            ctx2d.fillRect(x, 0, sq, 22);
            ctx2d.fillRect(x, h - 22, sq, 22);
        }
        ctx2d.fillStyle = pal.accentBand;
        ctx2d.fillRect(20, 34, 14, h - 68);
        ctx2d.fillRect(w - 34, 34, 14, h - 68);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RACE CONTROL · TIMING', w * 0.5, h * 0.5, w - 96);
    }, {
        width: 512, height: 192, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('tower_fascia_sign', tier2, matFasciaPlaque, [3.1 * S, 0.78 * S], {
        face: '+z', offsetUV: [0, 0.88 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 2. Monolithic Tapered Timing Pylon & Dual 512x1024 LED Leaderboards
    const shaftBaseY = tier2BaseY + L.tier2H - 0.06 * S;
    const shaft = markNamedPart(makeMesh('tower_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.18 * S, 2, 2.45, L.shaftTaper)), matPrimary));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const spineGeo = makeRoundedBox(0.38 * S, L.shaftH * 0.94, 0.38 * S, 0.06 * S, 1, 2.4, L.shaftTaper);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const spine = makeMesh(`tower_shaft_spine_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spineGeo, matDarkFrame);
            spine.position.set(sx * (L.shaftW * 0.45), shaftBaseY + L.shaftH * 0.49, sz * (L.shaftD * 0.45));
            animGroup.add(spine);
        }
    }
    spineGeo.dispose();

    const matLeaderboard = makeCanvasDecal('mat_tower_leaderboard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1017';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accentBand;
        ctx2d.fillRect(0, 0, w, 108);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LAP 52 / 58', w * 0.5, 56, w - 48);

        const rows = [
            ['1', 'VER', '1:18.42', '#A855F7'],
            ['2', 'HAM', '+0.184', '#2CE580'],
            ['3', 'LEC', '+0.412', '#2CE580'],
            ['4', 'NOR', '+0.695', '#FF9E2C'],
            ['5', 'ALO', '+1.038', '#FF9E2C'],
            ['6', 'PIA', '+1.490', '#38BDF8'],
            ['7', 'RUS', '+1.825', '#38BDF8']
        ];
        const startY = 148;
        const rowH = 114;
        rows.forEach((row, idx) => {
            const ry = startY + idx * rowH;
            ctx2d.fillStyle = idx % 2 === 0 ? '#151B26' : '#10141D';
            ctx2d.fillRect(18, ry, w - 36, rowH - 12);
            ctx2d.fillStyle = row[3];
            ctx2d.fillRect(18, ry, 18, rowH - 12);

            ctx2d.fillStyle = '#FFD166';
            ctx2d.font = 'bold 46px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(row[0], 54, ry + 50, 52);

            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.fillText(row[1], 122, ry + 50, 140);

            ctx2d.fillStyle = idx === 0 ? '#E879F9' : '#E2E8F0';
            ctx2d.font = 'bold 40px monospace';
            ctx2d.textAlign = 'right';
            ctx2d.fillText(row[2], w - 36, ry + 50, 210);
        });

        ctx2d.fillStyle = pal.statusGreen;
        ctx2d.fillRect(24, h - 68, w - 48, 36);
        ctx2d.fillStyle = '#0D1017';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TRACK CLEAR · DRS ENABLED', w * 0.5, h - 49, w - 64);
    }, {
        width: 512, height: 1024, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const boardH = L.shaftH * 0.72;
    const boardW = L.shaftW * 0.66;
    const boardCenterY = shaftBaseY + L.shaftH * 0.50;
    const midDepthAtBoard = L.shaftD * (1 - (1 - L.shaftTaper) * 0.50);
    for (const [sideTag, sz, faceDir] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
        const boardBox = markNamedPart(makeMesh(`tower_leaderboard_box_${sideTag}`, makeRoundedBox(boardW + 0.34 * S, boardH + 0.34 * S, 0.34 * S, 0.07 * S, 1, 2.4), matDarkFrame));
        boardBox.position.set(0, boardCenterY, sz * (midDepthAtBoard * 0.5 + 0.14 * S));
        animGroup.add(boardBox);
        mountSurfaceDecal(`tower_leaderboard_screen_${sideTag}`, boardBox, matLeaderboard, [boardW, boardH], {
            face: faceDir, surfaceOffset: 0.018 * S, parent: animGroup
        });
    }

    const collarGeo = makeRoundedBox(1, 0.30 * S, 1, 0.06 * S, 1, 2.4);
    const sideStripGeo = makeRoundedBox(0.14 * S, 0.92 * S, 0.34 * S, 0.03 * S, 1, 2.4);
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const u = ti / (L.tierSegments + 1);
        const taperScale = 1 - (1 - L.shaftTaper) * u;
        const cy = shaftBaseY + L.shaftH * u;
        const collar = makeMesh(`tower_shaft_collar_${ti}`, collarGeo, (ti % 2 === 0) ? matMetal : matAccentBand);
        collar.scale.set(L.shaftW * taperScale + 0.30 * S, 1, L.shaftD * taperScale + 0.24 * S);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);

        for (const sx of [-1, 1]) {
            const strip = makeMesh(`tower_side_strip_${ti}_${sx > 0 ? 'l' : 'r'}`, sideStripGeo, (ti === L.tierSegments) ? matStatusGreen : matGlow, false);
            strip.position.set(sx * (L.shaftW * 0.5 * taperScale + 0.08 * S), cy + 0.55 * S, 0);
            animGroup.add(strip);
        }
    }
    collarGeo.dispose();
    sideStripGeo.dispose();

    // Asymmetric Side Aero Fin & Telemetry Cable Spine (+X flank)
    const finMesh = markNamedPart(makeMesh('tower_side_aero_fin', makeRoundedBox(0.95 * S, L.shaftH * 0.62, 0.26 * S, 0.06 * S, 1, 2.4, 0.72), matAccentBand));
    finMesh.position.set(L.shaftW * 0.46 + 0.42 * S, shaftBaseY + L.shaftH * 0.56, -0.25 * S);
    animGroup.add(finMesh);

    const conduitGeo = makeRoundedBox(0.24 * S, L.shaftH * 0.92, 0.24 * S, 0.05 * S, 1, 2.4);
    for (const cx of [-0.52 * S, 0.52 * S]) {
        const conduit = makeMesh(`tower_side_conduit_${cx > 0 ? 'a' : 'b'}`, conduitGeo, matMetal);
        conduit.position.set(-L.shaftW * 0.45 - 0.12 * S, shaftBaseY + L.shaftH * 0.48, cx);
        animGroup.add(conduit);
    }
    conduitGeo.dispose();

    // 3. Cantilevered Race-Control Observation Deck & Panoramic Cabin
    const deckBaseY = shaftBaseY + L.shaftH - 0.06 * S;
    const deckSlab = markNamedPart(makeMesh('tower_control_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.12 * S, 2, 2.45), matDarkFrame));
    deckSlab.position.set(L.deckOffsetX, deckBaseY + L.deckH * 0.5, L.deckOffsetZ);
    animGroup.add(deckSlab);

    const deckTrim = makeMesh('tower_deck_trim', makeRoundedBox(L.deckW + 0.24 * S, 0.18 * S, L.deckD + 0.24 * S, 0.05 * S, 1, 2.4), matAccentBand);
    deckTrim.position.set(L.deckOffsetX, deckBaseY + L.deckH - 0.08 * S, L.deckOffsetZ);
    animGroup.add(deckTrim);

    const topShaftW = L.shaftW * L.shaftTaper;
    const topShaftD = L.shaftD * L.shaftTaper;
    for (const [si, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const pA = [sx * (topShaftW * 0.42), deckBaseY - 2.2 * S, sz * (topShaftD * 0.42)];
        const pB = [L.deckOffsetX + sx * (L.deckW * 0.42), deckBaseY + 0.12 * S, L.deckOffsetZ + sz * (L.deckD * 0.42)];
        makeStrutBetween(`tower_deck_strut_${si}`, pA, pB, 0.16 * S, matMetal, { embed: 0.06 * S, parent: animGroup });
    }

    const cabinBaseY = deckBaseY + L.deckH - 0.03 * S;
    const cabinConsole = makeMesh('tower_cabin_console', makeRoundedBox(L.cabinW * 0.72, 1.05 * S, L.cabinD * 0.68, 0.08 * S, 1, 2.4), matDarkFrame);
    cabinConsole.position.set(L.deckOffsetX, cabinBaseY + 0.52 * S, L.deckOffsetZ);
    animGroup.add(cabinConsole);

    const cabinWindowFront = markNamedPart(makeMesh('tower_cabin_glass_f', makeRoundedBox(L.cabinW - 0.16 * S, L.cabinH - 0.18 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlass, false));
    cabinWindowFront.position.set(L.deckOffsetX, cabinBaseY + L.cabinH * 0.5, L.deckOffsetZ + L.cabinD * 0.5 - 0.08 * S);
    const cabinWindowBack = makeMesh('tower_cabin_glass_b', makeRoundedBox(L.cabinW - 0.16 * S, L.cabinH - 0.18 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlass, false);
    cabinWindowBack.position.set(L.deckOffsetX, cabinBaseY + L.cabinH * 0.5, L.deckOffsetZ - L.cabinD * 0.5 + 0.08 * S);
    const cabinWindowL = makeMesh('tower_cabin_glass_l', makeRoundedBox(0.12 * S, L.cabinH - 0.18 * S, L.cabinD - 0.24 * S, 0.03 * S, 1, 2.4), matGlass, false);
    cabinWindowL.position.set(L.deckOffsetX + L.cabinW * 0.5 - 0.08 * S, cabinBaseY + L.cabinH * 0.5, L.deckOffsetZ);
    const cabinWindowR = makeMesh('tower_cabin_glass_r', makeRoundedBox(0.12 * S, L.cabinH - 0.18 * S, L.cabinD - 0.24 * S, 0.03 * S, 1, 2.4), matGlass, false);
    cabinWindowR.position.set(L.deckOffsetX - L.cabinW * 0.5 + 0.08 * S, cabinBaseY + L.cabinH * 0.5, L.deckOffsetZ);
    animGroup.add(cabinWindowFront, cabinWindowBack, cabinWindowL, cabinWindowR);

    const mullionGeo = makeRoundedBox(0.24 * S, L.cabinH + 0.04 * S, 0.24 * S, 0.05 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mullion = makeMesh(`tower_cabin_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matDarkFrame);
            mullion.position.set(L.deckOffsetX + sx * (L.cabinW * 0.49), cabinBaseY + L.cabinH * 0.5, L.deckOffsetZ + sz * (L.cabinD * 0.49));
            animGroup.add(mullion);
        }
    }
    mullionGeo.dispose();

    const railPostGeo = makeRoundedBox(0.10 * S, 0.96 * S, 0.10 * S, 0.02 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`tower_rail_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railPostGeo, matMetal);
            post.position.set(L.deckOffsetX + sx * (L.deckW * 0.47), cabinBaseY + 0.46 * S, L.deckOffsetZ + sz * (L.deckD * 0.47));
            animGroup.add(post);
        }
    }
    railPostGeo.dispose();

    const railFrontBackGeo = makeRoundedBox(L.deckW * 0.94, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.3);
    for (const sz of [-1, 1]) {
        const railFB = makeMesh(`tower_rail_fb_${sz > 0 ? 'f' : 'b'}`, railFrontBackGeo, matMetal);
        railFB.position.set(L.deckOffsetX, cabinBaseY + 0.90 * S, L.deckOffsetZ + sz * (L.deckD * 0.47));
        animGroup.add(railFB);
    }
    railFrontBackGeo.dispose();

    const railSideGeo = makeRoundedBox(0.09 * S, 0.09 * S, L.deckD * 0.92, 0.02 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        const railLR = makeMesh(`tower_rail_lr_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matMetal);
        railLR.position.set(L.deckOffsetX + sx * (L.deckW * 0.47), cabinBaseY + 0.82 * S, L.deckOffsetZ);
        animGroup.add(railLR);
    }
    railSideGeo.dispose();

    const roofBaseY = cabinBaseY + L.cabinH - 0.04 * S;
    const roofCanopy = markNamedPart(makeMesh('tower_control_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.12 * S, 2, 2.45, 0.92)), matPrimary));
    roofCanopy.position.set(L.deckOffsetX, roofBaseY + L.roofH * 0.5, L.deckOffsetZ);
    animGroup.add(roofCanopy);

    const roofBand = makeMesh('tower_roof_fascia', makeRoundedBox(L.roofW + 0.16 * S, 0.16 * S, L.roofD + 0.16 * S, 0.04 * S, 1, 2.4), matAccentBand);
    roofBand.position.set(L.deckOffsetX, roofBaseY + 0.14 * S, L.deckOffsetZ);
    animGroup.add(roofBand);

    // Top-Down Roof Utility Detail (HVAC + Telemetry Dome)
    const roofTopY = roofBaseY + L.roofH - 0.02 * S;
    const roofHvac = makeMesh('tower_roof_hvac', makeRoundedBox(1.45 * S, 0.62 * S, 1.15 * S, 0.08 * S, 1, 2.4), matDarkFrame);
    roofHvac.position.set(L.deckOffsetX - 1.75 * S, roofTopY + 0.30 * S, L.deckOffsetZ - 1.25 * S);
    const roofDome = makeMesh('tower_roof_sat_dome', new THREE.SphereGeometry(0.56 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matPrimary);
    roofDome.position.set(L.deckOffsetX + 1.85 * S, roofTopY - 0.04 * S, L.deckOffsetZ - 1.15 * S);
    animGroup.add(roofHvac, roofDome);

    // 5-Pod Track Status / Start Light Bar on Front Roof Fascia
    const lightBarHousing = markNamedPart(makeMesh('tower_start_light_bar', makeRoundedBox(3.4 * S, 0.44 * S, 0.36 * S, 0.06 * S, 1, 2.4), matDarkFrame));
    lightBarHousing.position.set(L.deckOffsetX, roofBaseY + 0.24 * S, L.deckOffsetZ + L.roofD * 0.5 + 0.18 * S);
    animGroup.add(lightBarHousing);

    const podGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
    for (let pi = 0; pi < 5; pi++) {
        const px = L.deckOffsetX + (pi - 2) * 0.62 * S;
        const podMat = pi === 2 ? matStatusGreen : (pi === 1 || pi === 3 ? matStatusAmber : matGlow);
        const pod = makeMesh(`tower_start_pod_${pi + 1}`, podGeo, podMat, false);
        pod.position.set(px, roofBaseY + 0.24 * S, L.deckOffsetZ + L.roofD * 0.5 + 0.36 * S);
        animGroup.add(pod);
    }
    podGeo.dispose();

    // 4. Communications Spire, Helical Ribbon & Aviation Beacon
    const mastPedestal = makeMesh('tower_mast_pedestal', makeRoundedBox(1.55 * S, 0.68 * S, 1.55 * S, 0.10 * S, 1, 2.4, 0.82), matDarkFrame);
    mastPedestal.position.set(L.deckOffsetX, roofTopY + 0.32 * S, L.deckOffsetZ);
    animGroup.add(mastPedestal);

    const mastBaseY = roofTopY + 0.62 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMastBase, 0],
        [L.rMastBase * 0.85, L.mastH * 0.28],
        [L.rMastBase * 0.56, L.mastH * 0.65],
        [L.rMastTop, L.mastH],
        [0, L.mastH]
    ], 14);
    const mast = markNamedPart(makeMesh('tower_comms_mast', mastGeo, matMetal));
    mast.position.set(L.deckOffsetX, mastBaseY, L.deckOffsetZ);
    animGroup.add(mast);
    mastGeo.dispose();

    const spireRibbonGeo = wrapRibbonOnSurface((y, t) => L.rMastBase * (1 - 0.68 * t) + 0.06 * S, mastBaseY + 0.35 * S, mastBaseY + L.mastH - 0.55 * S, {
        turns: 2.0, samples: 26, thickness: 0.06 * S, width: 0.16 * S, embed: 0.02 * S
    });
    const spireRibbon = makeMesh('tower_mast_helix', spireRibbonGeo, matAccentBand);
    spireRibbon.position.set(L.deckOffsetX, 0, L.deckOffsetZ);
    animGroup.add(spireRibbon);
    spireRibbonGeo.dispose();

    const relayGeo = makeRoundedBox(1.35 * S, 0.18 * S, 0.22 * S, 0.04 * S, 1, 2.4);
    for (const [ri, ryOff, rotY] of [[1, 0.44, 0], [2, 0.68, Math.PI * 0.5]]) {
        const relay = makeMesh(`tower_relay_boom_${ri}`, relayGeo, matDarkFrame);
        relay.position.set(L.deckOffsetX, mastBaseY + L.mastH * ryOff, L.deckOffsetZ);
        relay.rotation.y = rotY;
        animGroup.add(relay);
    }
    relayGeo.dispose();

    const beaconTopY = mastBaseY + L.mastH + L.rBeacon * 0.72;
    const beacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(L.deckOffsetX, beaconTopY, L.deckOffsetZ);
    animGroup.add(beacon);

    // 5. Optional Trackside Floodlight Stanchions & Broadcast Telemetry Dish (Structure Toggle)
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.42 * S, 1.35 * S, 0.42 * S, 0.06 * S, 1, 2.4);
        const hoodGeo = makeRoundedBox(0.76 * S, 0.44 * S, 0.54 * S, 0.06 * S, 1, 2.4);
        const lensGeo = makeRoundedBox(0.62 * S, 0.28 * S, 0.12 * S, 0.03 * S, 1, 2.3);
        for (const [fi, fx, fz, yaw] of [
            [1, -0.82, 0.80, -Math.PI * 0.25],
            [2, 0.82, 0.80, Math.PI * 0.25],
            [3, -0.82, -0.80, -Math.PI * 0.75],
            [4, 0.82, -0.80, Math.PI * 0.75]
        ]) {
            const stanchion = makeMesh(`tower_flood_post_${fi}`, postGeo, matDarkFrame);
            placeOnPlinth(stanchion, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.05 * S });
            animGroup.add(stanchion);

            const hood = makeMesh(`tower_flood_hood_${fi}`, hoodGeo, matMetal);
            hood.position.set(stanchion.position.x, stanchion.position.y + 0.76 * S, stanchion.position.z);
            hood.rotation.set(-0.42, yaw, 0);
            animGroup.add(hood);

            const lens = makeMesh(`tower_flood_lens_${fi}`, lensGeo, matGlow, false);
            lens.position.set(stanchion.position.x, stanchion.position.y + 0.84 * S, stanchion.position.z);
            lens.rotation.set(-0.42, yaw, 0);
            animGroup.add(lens);
        }
        postGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();

        const rDish = 0.72 * S;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [rDish * 0.22, 0.04 * S],
            [rDish * 0.68, 0.14 * S],
            [rDish, 0.34 * S],
            [rDish * 0.94, 0.38 * S],
            [rDish * 0.56, 0.20 * S],
            [0, 0.10 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('tower_telemetry_dish', dishGeo, matPrimary));
        dish.position.set(L.deckOffsetX + L.roofW * 0.34, roofTopY + 0.78 * S, L.deckOffsetZ + 1.15 * S);
        dish.rotation.set(Math.PI * 0.36, 0.28, -0.22);
        animGroup.add(dish);
        dishGeo.dispose();

        makeStrutBetween('tower_dish_mount', [L.deckOffsetX + L.roofW * 0.34, roofTopY - 0.02 * S, L.deckOffsetZ + 1.15 * S], [L.deckOffsetX + L.roofW * 0.34, roofTopY + 0.74 * S, L.deckOffsetZ + 1.15 * S], 0.12 * S, matDarkFrame, { embed: 0.04 * S, parent: animGroup });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, tier2BaseY, L.tier2D * 0.5 + 0.72 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', animGroup, [L.deckOffsetX, beaconTopY + L.rBeacon + 0.25 * S, L.deckOffsetZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, tier2BaseY + 2.38 * S, L.tier2D * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([step0, plinth, tier2], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckSlab, roofCanopy], { name: 'col_tower_cabin', type: 'box', parentNode: animGroup, layer: 'architecture' });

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