// Asset: engineering_center | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Modern Civic Engineering Hub
// Features: Stepped curtain-wall tiers, cantilevered lab wing, external telemetry core, 512px signage, rooftop dish & spire

export const meta = {
    id: 'engineering_center',
    name: 'Civic Engineering Center',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'civic_hub'],
    sceneTags: ['landmark', 'engineering', 'center', 'tower', 'city', 'architecture', 'research'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_steel', options: ['civic_steel', 'obsidian_cyan', 'sandstone_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Civic Steel Hub', values: { colorway: 'civic_steel', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Regional Annex', values: { colorway: 'sandstone_brass', accentColor: '', spireRatio: 0.85, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Metro Flagship HQ', values: { colorway: 'civic_steel', accentColor: '', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Telemetry HQ', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Research Tower', values: { colorway: 'obsidian_cyan', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['smart_grid_substation', 'autonomous_transit_plaza', 'orbital_comms_relay', 'civic_data_pavilion'],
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

    const colorway = pick(options.colorway, ['civic_steel', 'obsidian_cyan', 'sandstone_brass'], 'civic_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_steel: { stone: '#DDE3EA', dark: '#39424E', steel: '#7D8B9B', trim: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF', win: '#FFF2CC' },
        obsidian_cyan: { stone: '#363E4D', dark: '#20252E', steel: '#5B6778', trim: '#B8C4D0', glass: '#6FC3EB', glow: '#00E5FF', win: '#8CEEFF' },
        sandstone_brass: { stone: '#DDD0BA', dark: '#4A433B', steel: '#8B7D6B', trim: '#C9963E', glass: '#9ACFE2', glow: '#FF9E2C', win: '#FFE5B4' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        stepW: 15.6 * S,
        stepD: 13.8 * S,
        stepH: 0.48 * S,
        plinthW: 14.4 * S,
        plinthD: 12.6 * S,
        plinthH: 1.50 * S,
        podiumW: 11.4 * S,
        podiumD: 9.8 * S,
        podiumH: 5.20 * S,
        tierBaseW: 8.8 * S,
        tierBaseD: 7.6 * S,
        tierH: 4.10 * S,
        tierStepInset: 0.72 * S,
        crownH: 2.50 * S,
        spireH: 5.80 * S * spireRatio,
        wingW: 3.4 * S,
        wingH: 3.3 * S,
        wingD: 4.8 * S,
        coreShaftW: 2.0 * S,
        coreShaftD: 2.6 * S,
        rCooler: 0.68 * S,
        rDish: 1.05 * S,
        rBeacon: 0.30 * S,
        rLens: 0.20 * S
    });

    const matStone = makeMat('mat_ec_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_ec_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_ec_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ec_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_ec_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ec_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_ec_window_glow', 'emissive_core', {
        color: pal.win, roughness: 0.22, metalness: 0.06,
        emissive: pal.win, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: pal.win, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.win, nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ec_stone) matByName.mat_ec_stone.color.set(p.stone);
        if (matByName.mat_ec_dark) matByName.mat_ec_dark.color.set(p.dark);
        if (matByName.mat_ec_steel) matByName.mat_ec_steel.color.set(p.steel);
        if (matByName.mat_ec_trim) matByName.mat_ec_trim.color.set(p.trim);
        if (matByName.mat_ec_glass) matByName.mat_ec_glass.color.set(p.glass);
        if (matByName.mat_ec_beacon) {
            matByName.mat_ec_beacon.color.set(g);
            setDayEmissive(matByName.mat_ec_beacon, g, 0.30);
            setNightEmissive(matByName.mat_ec_beacon, g, 1.55);
        }
        if (matByName.mat_ec_window_glow) {
            matByName.mat_ec_window_glow.color.set(p.win);
            setDayEmissive(matByName.mat_ec_window_glow, p.win, 0.08);
            setNightEmissive(matByName.mat_ec_window_glow, p.win, 0.85);
        }
    });

    // 1. Plinth & Base Step
    const baseStep = markNamedPart(makeMesh('ec_base_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.12 * S, 2, 2.45), matStone));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('ec_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.45), matDark));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    const plinthTopY = L.stepH + L.plinthH - 0.04 * S;

    const bollardGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`ec_plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.45), plinthTopY + 0.44 * S, sz * (L.plinthD * 0.44));
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // 2. Grand Podium & Recessed Entrance Vestibule (+Z)
    const podium = markNamedPart(makeMesh(
        'ec_podium_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.18 * S, 2, 2.45, 0.96)),
        matStone
    ));
    podium.position.set(0, plinthTopY + L.podiumH * 0.5 - 0.04 * S, 0);
    animGroup.add(podium);
    const podiumTopY = plinthTopY + L.podiumH - 0.04 * S;

    const podiumCornice = markNamedPart(makeMesh(
        'ec_podium_cornice',
        makeRoundedBox(L.podiumW + 0.36 * S, 0.38 * S, L.podiumD + 0.36 * S, 0.08 * S, 2, 2.45),
        matSteel
    ));
    podiumCornice.position.set(0, podiumTopY - 0.14 * S, 0);
    animGroup.add(podiumCornice);

    const entryPortal = markNamedPart(makeMesh(
        'ec_entry_vestibule',
        makeRecessedPanel(3.8 * S, 3.0 * S, 0.80 * S, 0.32 * S, 0.56 * S, 0.06 * S, { face: '+z' }),
        matDark
    ));
    entryPortal.position.set(0, plinthTopY + 1.50 * S, L.podiumD * 0.5 + 0.06 * S);
    animGroup.add(entryPortal);

    const entryGlass = makeMesh('ec_entry_glass', makeRoundedBox(3.05 * S, 2.28 * S, 0.10 * S, 0.02 * S, 1, 2.4), matGlass, false);
    entryGlass.position.set(0, plinthTopY + 1.48 * S, L.podiumD * 0.5 + 0.04 * S);
    animGroup.add(entryGlass);

    const entryAwning = markNamedPart(makeMesh('ec_entry_awning', makeRoundedBox(4.8 * S, 0.28 * S, 1.65 * S, 0.06 * S, 2, 2.45), matSteel));
    entryAwning.position.set(0, plinthTopY + 3.24 * S, L.podiumD * 0.5 + 0.72 * S);
    animGroup.add(entryAwning);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ec_awning_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.95 * S, plinthTopY + 4.35 * S, L.podiumD * 0.48],
            [sx * 1.95 * S, plinthTopY + 3.28 * S, L.podiumD * 0.5 + 1.32 * S],
            0.09 * S,
            matTrim,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 512px Illuminated Signage Plaque (+Z)
    const matSignPlaque = makeCanvasDecal('mat_ec_sign_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, h - 30, w - 56, 8);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ENGINEERING CENTER', w * 0.5, h * 0.46, w - 64);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('ec_front_signage', podium, matSignPlaque, [4.6 * S, 1.12 * S], {
        face: '+z', offsetUV: [0, 1.55 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // Rear Mechanical Service Bay & Exhaust Stacks (-Z back_34 detail)
    const rearBay = markNamedPart(makeMesh(
        'ec_rear_service_bay',
        makeRecessedPanel(4.2 * S, 2.8 * S, 0.72 * S, 0.30 * S, 0.46 * S, 0.05 * S, { face: '-z' }),
        matDark
    ));
    rearBay.position.set(0, plinthTopY + 1.45 * S, -L.podiumD * 0.5 - 0.05 * S);
    animGroup.add(rearBay);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 3.8 * S], [0.40 * S, 3.95 * S], [0.30 * S, 4.15 * S], [0, 4.15 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const stack = makeMesh(`ec_rear_exhaust_${sx > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        stack.position.set(sx * 3.1 * S, plinthTopY + 0.15 * S, -L.podiumD * 0.5 - 0.36 * S);
        animGroup.add(stack);
    }
    exhaustGeo.dispose();

    // 3. Stepped Engineering Tower Tiers (tierSegments = 2..4)
    const towerGroup = [];
    let curY = podiumTopY - 0.04 * S;
    let lastTierW = L.tierBaseW;
    let lastTierD = L.tierBaseD;
    let tier1MidY = curY + L.tierH * 0.5;
    let tier1HalfW = L.tierBaseW * 0.5;

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const tw = L.tierBaseW - ti * L.tierStepInset;
        const td = L.tierBaseD - ti * L.tierStepInset;
        const th = L.tierH;
        const midY = curY + th * 0.5;
        if (ti === 0) {
            tier1MidY = midY;
            tier1HalfW = tw * 0.5;
        }

        const tierCore = markNamedPart(makeMesh(
            `ec_tier_${ti + 1}_core`,
            bakeConvexEdgeHighlight(makeRoundedBox(tw, th, td, 0.14 * S, 2, 2.45)),
            matStone
        ));
        tierCore.position.set(0, midY, 0);
        animGroup.add(tierCore);
        towerGroup.push(tierCore);

        const tierCornice = makeMesh(
            `ec_tier_${ti + 1}_cornice`,
            makeRoundedBox(tw + 0.32 * S, 0.30 * S, td + 0.32 * S, 0.07 * S, 1, 2.4),
            matSteel
        );
        tierCornice.position.set(0, curY + th - 0.12 * S, 0);
        animGroup.add(tierCornice);

        // Curtain-wall glass & backlit interior bands on all 4 facades
        const winH = th * 0.52;
        const frontGlassGeo = makeRoundedBox(tw - 0.96 * S, winH, 0.08 * S, 0.02 * S, 1, 2.4);
        const sideGlassGeo = makeRoundedBox(0.08 * S, winH, td - 0.96 * S, 0.02 * S, 1, 2.4);
        for (const sz of [-1, 1]) {
            const gMesh = makeMesh(`ec_tier_${ti + 1}_glass_${sz > 0 ? 'f' : 'b'}`, frontGlassGeo, matGlass, false);
            gMesh.position.set(0, midY, sz * (td * 0.5 + 0.05 * S));
            animGroup.add(gMesh);
        }
        for (const sx of [-1, 1]) {
            const gMesh = makeMesh(`ec_tier_${ti + 1}_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
            gMesh.position.set(sx * (tw * 0.5 + 0.05 * S), midY, 0);
            animGroup.add(gMesh);
        }
        frontGlassGeo.dispose();
        sideGlassGeo.dispose();

        const glowStrip = makeMesh(
            `ec_tier_${ti + 1}_win_glow`,
            makeRoundedBox(tw - 1.10 * S, winH * 0.72, td + 0.03 * S, 0.02 * S, 1, 2.4),
            matWinGlow,
            false
        );
        glowStrip.position.set(0, midY, 0);
        animGroup.add(glowStrip);

        // Corner structural pilasters
        const pilGeo = makeRoundedBox(0.42 * S, th - 0.24 * S, 0.42 * S, 0.06 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pil = makeMesh(`ec_tier_${ti + 1}_pil_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
                pil.position.set(sx * (tw * 0.5 + 0.06 * S), midY, sz * (td * 0.5 + 0.06 * S));
                animGroup.add(pil);
            }
        }
        pilGeo.dispose();

        curY += th - 0.04 * S;
        lastTierW = tw;
        lastTierD = td;
    }

    // 4. Hero Asymmetry A: Cantilevered Structural Lab Wing (+X)
    const wingX = tier1HalfW + L.wingW * 0.46;
    const wingY = tier1MidY + 0.65 * S;
    const labWing = markNamedPart(makeMesh(
        'ec_cantilever_lab_wing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.14 * S, 2, 2.45)),
        matSteel
    ));
    labWing.position.set(wingX, wingY, 0.35 * S);
    animGroup.add(labWing);

    const labGlass = makeMesh('ec_lab_wing_glass', makeRoundedBox(L.wingW * 0.72, L.wingH * 0.56, L.wingD + 0.08 * S, 0.03 * S, 1, 2.4), matGlass, false);
    labGlass.position.set(wingX + 0.14 * S, wingY, 0.35 * S);
    animGroup.add(labGlass);

    const labRoofCap = makeMesh('ec_lab_wing_roof', makeRoundedBox(L.wingW + 0.22 * S, 0.24 * S, L.wingD + 0.22 * S, 0.06 * S, 1, 2.4), matTrim);
    labRoofCap.position.set(wingX, wingY + L.wingH * 0.5 + 0.08 * S, 0.35 * S);
    animGroup.add(labRoofCap);

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `ec_lab_vstrut_${sz > 0 ? 'f' : 'b'}`,
            [tier1HalfW + 0.15 * S, podiumTopY - 0.05 * S, 0.35 * S + sz * 1.45 * S],
            [wingX + L.wingW * 0.28, wingY - L.wingH * 0.45, 0.35 * S + sz * 1.45 * S],
            0.18 * S,
            matTrim,
            { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 5. Hero Asymmetry B: External Telemetry & Elevator Core Shaft (-X)
    const coreH = (curY - podiumTopY) + 1.45 * S;
    const coreX = -(L.tierBaseW * 0.5 + L.coreShaftW * 0.34);
    const coreShaft = markNamedPart(makeMesh(
        'ec_telemetry_core_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreShaftW, coreH, L.coreShaftD, 0.12 * S, 2, 2.45)),
        matDark
    ));
    coreShaft.position.set(coreX, podiumTopY + coreH * 0.5 - 0.04 * S, -0.45 * S);
    animGroup.add(coreShaft);

    const coreStrip = makeMesh(
        'ec_telemetry_core_strip',
        makeRoundedBox(0.24 * S, coreH * 0.84, 0.16 * S, 0.03 * S, 1, 2.4),
        matGlow,
        false
    );
    coreStrip.position.set(coreX - L.coreShaftW * 0.5 - 0.02 * S, podiumTopY + coreH * 0.5, -0.45 * S);
    animGroup.add(coreStrip);

    const coreCap = makeMesh('ec_telemetry_core_cap', makeRoundedBox(L.coreShaftW + 0.24 * S, 0.30 * S, L.coreShaftD + 0.24 * S, 0.06 * S, 1, 2.4), matTrim);
    coreCap.position.set(coreX, podiumTopY + coreH + 0.06 * S, -0.45 * S);
    animGroup.add(coreCap);

    // 6. Mechanical Penthouse & Rooftop Engineering Deck (top_down detail)
    const crownW = lastTierW * 0.72;
    const crownD = lastTierD * 0.72;
    const penthouse = markNamedPart(makeMesh(
        'ec_penthouse_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(crownW, L.crownH, crownD, 0.14 * S, 2, 2.45, 0.92)),
        matSteel
    ));
    penthouse.position.set(0, curY + L.crownH * 0.5 - 0.04 * S, 0);
    animGroup.add(penthouse);
    const crownTopY = curY + L.crownH - 0.04 * S;

    const penthouseTrim = makeMesh('ec_penthouse_cornice', makeRoundedBox(crownW + 0.28 * S, 0.28 * S, crownD + 0.28 * S, 0.06 * S, 1, 2.4), matTrim);
    penthouseTrim.position.set(0, crownTopY - 0.10 * S, 0);
    animGroup.add(penthouseTrim);

    // Rooftop Cooling Units (closed watertight lathe)
    const coolerGeo = makeLatheProfile([
        [0, 0], [L.rCooler, 0], [L.rCooler, 1.05 * S], [L.rCooler * 0.86, 1.25 * S], [0, 1.25 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const cooler = makeMesh(`ec_roof_cooler_${sx > 0 ? 'l' : 'r'}`, coolerGeo, matDark);
        cooler.position.set(sx * (crownW * 0.28), crownTopY - 0.04 * S, -crownD * 0.22);
        animGroup.add(cooler);
    }
    coolerGeo.dispose();

    // Rooftop Solar Louver Array (+Z side of crown)
    const solarGeo = makeRoundedBox(crownW * 0.34, 0.14 * S, 1.10 * S, 0.03 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`ec_roof_solar_${sx > 0 ? 'l' : 'r'}`, solarGeo, matGlass);
        panel.position.set(sx * (crownW * 0.24), crownTopY + 0.38 * S, crownD * 0.24);
        panel.rotation.x = 0.28;
        animGroup.add(panel);
    }
    solarGeo.dispose();

    // Rooftop Telemetry Dish (+X corner)
    const dishPedestal = makeMesh('ec_dish_pedestal', makeRoundedBox(0.55 * S, 0.95 * S, 0.55 * S, 0.06 * S, 1, 2.4), matDark);
    dishPedestal.position.set(crownW * 0.28, crownTopY + 0.44 * S, 0.10 * S);
    animGroup.add(dishPedestal);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.04 * S], [L.rDish * 0.65, 0.22 * S], [L.rDish, 0.48 * S],
        [L.rDish * 0.94, 0.52 * S], [0.18 * S, 0.12 * S], [0, 0.08 * S]
    ], 16);
    const radarDish = markNamedPart(makeMesh('ec_rooftop_radar_dish', dishGeo, matStone));
    radarDish.position.set(crownW * 0.28, crownTopY + 0.92 * S, 0.10 * S);
    radarDish.rotation.set(0.65, 0.35, -0.25);
    animGroup.add(radarDish);
    dishGeo.dispose();

    // 7. Engineering Telemetry Spire & Aviation Beacon
    const spireMast = markNamedPart(makeMesh(
        'ec_telemetry_spire',
        bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, L.spireH, 1.15 * S, 0.10 * S, 2, 2.45, 0.38)),
        matSteel
    ));
    spireMast.position.set(0, crownTopY + L.spireH * 0.5 - 0.06 * S, 0);
    animGroup.add(spireMast);
    const spireTopY = crownTopY + L.spireH - 0.06 * S;

    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.64 * S) * (1 - 0.58 * t) + 0.08 * S,
        crownTopY + 0.45 * S,
        spireTopY - 0.55 * S,
        { turns: 1.5, samples: 24, thickness: 0.10 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('ec_spire_helical_trim', spireRibbonGeo, matTrim)));
    spireRibbonGeo.dispose();

    for (const [idx, frac] of [[1, 0.36], [2, 0.70]]) {
        const ringW = (1.15 * S) * (1 - 0.58 * frac) + 0.52 * S;
        const ring = makeMesh(`ec_spire_ring_${idx}`, makeRoundedBox(ringW, 0.18 * S, ringW, 0.04 * S, 1, 2.4), matTrim);
        ring.position.set(0, crownTopY + L.spireH * frac, 0);
        animGroup.add(ring);
    }

    const beacon = markNamedPart(makeMesh('ec_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, spireTopY + L.rBeacon * 0.85, 0);
    animGroup.add(beacon);

    // 8. Perimeter Floodlights (Conditional Structure Knob)
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.88 * S, 0.56 * S, 0.08 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(L.rLens, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`ec_floodlight_${fx}_${fz}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`ec_flood_lens_${fx}_${fz}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.podiumD * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + L.rBeacon * 2.0 + 0.25 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseStep, plinth, podium], { name: 'col_ec_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([...towerGroup, penthouse, spireMast], { name: 'col_ec_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([labWing, coreShaft], { name: 'col_ec_wings', type: 'box', parentNode: animGroup, layer: 'architecture' });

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