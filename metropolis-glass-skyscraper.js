// Asset: metropolis_glass_skyscraper | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24–34m Stepped Glass Skyscraper

export const meta = {
    id: 'metropolis_glass_skyscraper',
    name: 'Metropolis Glass Skyscraper',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'architectural_focal'],
    sceneTags: ['skyscraper', 'tower', 'landmark', 'city', 'architecture', 'glass'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_steel', options: ['azure_steel', 'obsidian_gold', 'ivory_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Azure Steel Tower',
            values: { colorway: 'azure_steel', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Midtown Twin-Tier',
            values: { colorway: 'ivory_emerald', accentColor: '', spireRatio: 0.85, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.94 }
        },
        grand_max: {
            label: 'Grand Sovereign Spire',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.04 }
        },
        night_or_state: {
            label: 'Midnight Neon Skyline',
            values: { colorway: 'azure_steel', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Executive',
            values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', spireRatio: 1.1, tierSegments: 2, hasFloodlights: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['city_asphalt_boulevard', 'city_subway_entrance', 'city_plaza_fountain', 'city_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeLatheProfile, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addSocketArray, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_steel', 'obsidian_gold', 'ivory_emerald'], 'azure_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.05, 1.0);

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
        azure_steel: {
            stone: '#6B7380',
            facade: '#4C5A6B',
            trim: '#B8C4D0',
            dark: '#2B323C',
            glass: '#7CC6EB',
            glow: '#00E5FF',
            beacon: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#424752',
            facade: '#2C313A',
            trim: '#D4A24C',
            dark: '#1D2026',
            glass: '#597A94',
            glow: '#FF9E2C',
            beacon: '#FF3B6B'
        },
        ivory_emerald: {
            stone: '#C9C4B8',
            facade: '#DCE2E6',
            trim: '#3B8C5A',
            dark: '#3A414A',
            glass: '#7FD4B8',
            glow: '#FFBE42',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        tierSegments,
        hasFloodlights,
        plazaW: 11.0 * S,
        plazaD: 10.2 * S,
        plazaH: 0.55 * S,
        podiumW: 9.0 * S,
        podiumD: 8.2 * S,
        podiumH: 3.8 * S,
        baseShaftW: 6.8 * S,
        baseShaftD: 6.2 * S,
        shaftTotalH: 19.0 * S * spireRatio,
        crownH: 2.1 * S,
        spireH: 4.2 * S * spireRatio,
        rSpireBase: 0.36 * S,
        rBeacon: 0.28 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const bev = roleProfile.bevelSegments || 2;

    const matStone = makeMat('mat_sky_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matFacade = makeMat('mat_sky_facade', 'primary_surface', {
        color: pal.facade, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_sky_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matDark = makeMat('mat_sky_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.12, microTexture: true, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_sky_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.24, hdrMetalness: 0.45,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matWindowGlow = makeMat('mat_sky_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sky_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_steel;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_sky_stone) matByName.mat_sky_stone.color.set(p.stone);
        if (matByName.mat_sky_facade) matByName.mat_sky_facade.color.set(p.facade);
        if (matByName.mat_sky_trim) matByName.mat_sky_trim.color.set(p.trim);
        if (matByName.mat_sky_dark) matByName.mat_sky_dark.color.set(p.dark);
        if (matByName.mat_sky_glass) matByName.mat_sky_glass.color.set(p.glass);
        if (matByName.mat_sky_window_glow) {
            matByName.mat_sky_window_glow.color.set(gHex);
            setDayEmissive(matByName.mat_sky_window_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_sky_window_glow, gHex, 1.45);
        }
        if (matByName.mat_sky_beacon) {
            matByName.mat_sky_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_sky_beacon, bHex, 0.38);
            setNightEmissive(matByName.mat_sky_beacon, bHex, 1.85);
        }
    });

    // 1. Plaza Plinth & Stepped Apron
    const plazaStep = markNamedPart(makeMesh(
        'tower_plaza_step',
        makeRoundedBox(L.plazaW + 0.90 * S, 0.26 * S, L.plazaD + 0.90 * S, 0.08 * S, 1, sm),
        matStone
    ));
    plazaStep.position.set(0, 0.13 * S, 0);
    animGroup.add(plazaStep);

    const plazaBase = markNamedPart(makeMesh(
        'tower_plaza_base',
        makeRoundedBox(L.plazaW, L.plazaH, L.plazaD, 0.12 * S, bev, sm),
        matDark
    ));
    plazaBase.position.set(0, 0.24 * S + L.plazaH * 0.5, 0);
    animGroup.add(plazaBase);

    const plazaTopY = 0.24 * S + L.plazaH;

    // 2. Monumental Podium, Recessed Lobby Vestibule & Cantilevered Marquee
    const podium = markNamedPart(makeMesh(
        'tower_podium_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.14 * S, bev, sm, 0.97)),
        matFacade
    ));
    podium.position.set(0, plazaTopY + L.podiumH * 0.5 - 0.04 * S, 0);
    animGroup.add(podium);

    const podiumTopY = plazaTopY + L.podiumH - 0.04 * S;

    const podiumCornice = markNamedPart(makeMesh(
        'tower_podium_cornice',
        makeRoundedBox(L.podiumW + 0.36 * S, 0.38 * S, L.podiumD + 0.36 * S, 0.08 * S, 1, sm),
        matTrim
    ));
    podiumCornice.position.set(0, podiumTopY - 0.10 * S, 0);
    animGroup.add(podiumCornice);

    const pilasterGeo = makeRoundedBox(0.58 * S, L.podiumH - 0.24 * S, 0.58 * S, 0.08 * S, 1, sm);
    const bollardGeo = makeRoundedBox(0.36 * S, 0.78 * S, 0.36 * S, 0.06 * S, 1, sm);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`tower_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
            pil.position.set(sx * (L.podiumW * 0.47), plazaTopY + L.podiumH * 0.5 - 0.06 * S, sz * (L.podiumD * 0.47));
            animGroup.add(pil);

            const bol = makeMesh(`tower_plaza_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTrim);
            placeOnPlinth(bol, plazaBase, { xRatio: sx * 0.86, zRatio: sz * 0.86, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
    }
    pilasterGeo.dispose();
    bollardGeo.dispose();

    const lobbyPortal = markNamedPart(makeMesh(
        'tower_front_vestibule',
        makeRecessedPanel(3.4 * S, 2.55 * S, 0.82 * S, 0.32 * S, 0.52 * S, 0.06 * S),
        matDark
    ));
    lobbyPortal.position.set(0, plazaTopY + 1.24 * S, L.podiumD * 0.5 + 0.08 * S);
    animGroup.add(lobbyPortal);

    const lobbyGlass = makeMesh(
        'tower_lobby_glazing',
        makeRoundedBox(2.65 * S, 2.05 * S, 0.14 * S, 0.03 * S, 1, sm),
        matWindowGlow,
        false
    );
    lobbyGlass.position.set(0, plazaTopY + 1.18 * S, L.podiumD * 0.5 + 0.02 * S);
    animGroup.add(lobbyGlass);

    const entryCanopy = markNamedPart(makeMesh(
        'tower_entry_canopy',
        makeRoundedBox(4.35 * S, 0.24 * S, 1.55 * S, 0.05 * S, 1, sm),
        matTrim
    ));
    entryCanopy.position.set(0, plazaTopY + 2.68 * S, L.podiumD * 0.5 + 0.72 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tower_canopy_tie_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.65 * S, plazaTopY + 3.45 * S, L.podiumD * 0.5 - 0.05 * S],
            [sx * 1.65 * S, plazaTopY + 2.72 * S, L.podiumD * 0.5 + 1.25 * S],
            0.055 * S,
            matTrim,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const matSign = makeCanvasDecal('mat_sky_marquee_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX TOWER 01', w * 0.5, h * 0.52, w - 72);
    }, {
        width: 512, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('tower_marquee_plaque', entryCanopy, matSign, [3.5 * S, 0.22 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Rear (-Z) Service Loading Bay & External Vertical Elevator Core Spine
    const rearServiceBay = markNamedPart(makeMesh(
        'tower_rear_service_bay',
        makeRecessedPanel(2.8 * S, 2.2 * S, 0.72 * S, 0.28 * S, 0.44 * S, 0.05 * S, { face: '-z' }),
        matDark
    ));
    rearServiceBay.position.set(0, plazaTopY + 1.08 * S, -L.podiumD * 0.5 - 0.06 * S);
    animGroup.add(rearServiceBay);

    const rearSpineH = L.shaftTotalH * 0.78;
    const rearSpine = markNamedPart(makeMesh(
        'tower_rear_elevator_spine',
        makeRoundedBox(1.55 * S, rearSpineH, 0.88 * S, 0.10 * S, 1, sm),
        matFacade
    ));
    rearSpine.position.set(0, podiumTopY + rearSpineH * 0.5 - 0.12 * S, -L.baseShaftD * 0.5 - 0.18 * S);
    animGroup.add(rearSpine);

    // 3. Stepped Curtain-Wall Tower Tiers
    let curY = podiumTopY - 0.05 * S;
    let topTierW = L.baseShaftW;
    let topTierD = L.baseShaftD;
    let skyTerraceY = curY;
    let skyTerraceAnchorX = L.baseShaftW * 0.5;

    const finGeoBase = makeRoundedBox(0.28 * S, 1, 0.28 * S, 0.05 * S, 1, sm);
    const glowStripGeo = makeRoundedBox(1, 0.24 * S, 1, 0.04 * S, 1, sm);

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const weight = 1.18 - ti * 0.14;
        const normSum = L.tierSegments * (1.18 - (L.tierSegments - 1) * 0.07);
        const tH = L.shaftTotalH * (weight / normSum);
        const shrink = 1 - ti * 0.15;
        const tW = L.baseShaftW * shrink;
        const tD = L.baseShaftD * shrink;

        const core = markNamedPart(makeMesh(
            `tower_tier_${ti + 1}_core`,
            makeRoundedBox(tW - 0.24 * S, tH, tD - 0.24 * S, 0.12 * S, 1, sm),
            matDark
        ));
        core.position.set(0, curY + tH * 0.5, 0);
        animGroup.add(core);

        const glassShell = markNamedPart(makeMesh(
            `tower_tier_${ti + 1}_curtain_glass`,
            makeRoundedBox(tW, tH - 0.18 * S, tD, 0.14 * S, bev, sm),
            matGlass,
            false
        ));
        glassShell.position.set(0, curY + tH * 0.5, 0);
        animGroup.add(glassShell);

        const ledge = makeMesh(
            `tower_tier_${ti + 1}_cornice`,
            makeRoundedBox(tW + 0.34 * S, 0.32 * S, tD + 0.34 * S, 0.07 * S, 1, sm),
            matTrim
        );
        ledge.position.set(0, curY + tH - 0.12 * S, 0);
        animGroup.add(ledge);

        const midSpandrel = makeMesh(
            `tower_tier_${ti + 1}_spandrel`,
            makeRoundedBox(tW + 0.16 * S, 0.26 * S, tD + 0.16 * S, 0.05 * S, 1, sm),
            matFacade
        );
        midSpandrel.position.set(0, curY + tH * 0.5, 0);
        animGroup.add(midSpandrel);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fin = makeMesh(`tower_tier_${ti + 1}_fin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finGeoBase, matTrim);
                fin.scale.set(1, tH - 0.22 * S, 1);
                fin.position.set(sx * (tW * 0.49 + 0.05 * S), curY + tH * 0.5, sz * (tD * 0.49 + 0.05 * S));
                animGroup.add(fin);
            }
        }

        for (const frac of [0.26, 0.74]) {
            const band = makeMesh(`tower_tier_${ti + 1}_glow_${frac < 0.5 ? 'low' : 'high'}`, glowStripGeo, matWindowGlow, false);
            band.scale.set(tW + 0.06 * S, 1, tD + 0.06 * S);
            band.position.set(0, curY + tH * frac, 0);
            animGroup.add(band);
        }

        if (ti === 0) {
            skyTerraceY = curY + tH - 0.08 * S;
            skyTerraceAnchorX = tW * 0.5;
        }
        curY += tH - 0.05 * S;
        topTierW = tW;
        topTierD = tD;
    }
    finGeoBase.dispose();
    glowStripGeo.dispose();

    // 4. Hero Asymmetric Cantilevered Sky-Terrace Wing (+X)
    const terraceW = 2.05 * S;
    const terraceD = 3.25 * S;
    const terraceDeck = markNamedPart(makeMesh(
        'tower_sky_terrace_wing',
        makeRoundedBox(terraceW, 0.36 * S, terraceD, 0.07 * S, 1, sm),
        matTrim
    ));
    terraceDeck.position.set(skyTerraceAnchorX + terraceW * 0.42, skyTerraceY, 0.42 * S);
    animGroup.add(terraceDeck);

    const terraceParapet = makeMesh(
        'tower_sky_terrace_glass',
        makeRoundedBox(terraceW - 0.14 * S, 0.72 * S, terraceD - 0.14 * S, 0.04 * S, 1, sm),
        matGlass,
        false
    );
    terraceParapet.position.set(terraceDeck.position.x + 0.04 * S, skyTerraceY + 0.48 * S, terraceDeck.position.z);
    animGroup.add(terraceParapet);

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `tower_terrace_brace_${sz > 0 ? 'f' : 'b'}`,
            [skyTerraceAnchorX - 0.08 * S, skyTerraceY - 2.15 * S, 0.42 * S + sz * 1.15 * S],
            [skyTerraceAnchorX + terraceW * 0.72, skyTerraceY - 0.04 * S, 0.42 * S + sz * 1.15 * S],
            0.12 * S,
            matTrim,
            { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 5. Crown Penthouse, Top-Down Rooftop Mechanical Detail & Helical Spire
    const crownBaseY = curY;
    const crownW = topTierW * 0.78;
    const crownD = topTierD * 0.78;

    const crownBox = markNamedPart(makeMesh(
        'tower_crown_penthouse',
        bakeConvexEdgeHighlight(makeRoundedBox(crownW, L.crownH, crownD, 0.12 * S, bev, sm, 0.84)),
        matFacade
    ));
    crownBox.position.set(0, crownBaseY + L.crownH * 0.5, 0);
    animGroup.add(crownBox);

    const crownGlowRing = makeMesh(
        'tower_crown_uplight_ring',
        makeRoundedBox(crownW * 0.94, 0.24 * S, crownD * 0.94, 0.05 * S, 1, sm),
        matWindowGlow,
        false
    );
    crownGlowRing.position.set(0, crownBaseY + L.crownH - 0.34 * S, 0);
    animGroup.add(crownGlowRing);

    const roofDeckY = crownBaseY + L.crownH - 0.04 * S;

    const skylight = markNamedPart(makeMesh(
        'tower_roof_skylight',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(crownW * 0.26, 0.65 * S, 4))),
        matGlass,
        false
    ));
    skylight.rotation.y = Math.PI * 0.25;
    skylight.position.set(0, roofDeckY + 0.30 * S, crownD * 0.20);
    animGroup.add(skylight);

    const hvacGeo = makeRoundedBox(0.82 * S, 0.58 * S, 0.72 * S, 0.06 * S, 1, sm);
    for (const sx of [-1, 1]) {
        const hvac = makeMesh(`tower_roof_hvac_${sx > 0 ? 'l' : 'r'}`, hvacGeo, matDark);
        hvac.position.set(sx * crownW * 0.22, roofDeckY + 0.26 * S, -crownD * 0.22);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // Asymmetric Side Telemetry Mast (-X / -Z corner of crown)
    const commMast = markNamedPart(makeMesh(
        'tower_side_comm_mast',
        makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.11 * S, 1.45 * S], [0.05 * S, 2.75 * S], [0, 2.82 * S]
        ], 10),
        matTrim
    ));
    commMast.position.set(-crownW * 0.32, roofDeckY - 0.05 * S, -crownD * 0.28);
    animGroup.add(commMast);

    // Central Tapered Spire & Helical Ribbon
    const spireMast = markNamedPart(makeMesh(
        'tower_central_spire',
        makeLatheProfile([
            [0, 0],
            [L.rSpireBase * 1.35, 0],
            [L.rSpireBase, 0.55 * S],
            [L.rSpireBase * 0.58, L.spireH * 0.48],
            [L.rSpireBase * 0.22, L.spireH * 0.92],
            [0.05 * S, L.spireH],
            [0, L.spireH + 0.06 * S]
        ], 12),
        matTrim
    ));
    spireMast.position.set(0, roofDeckY - 0.06 * S, 0);
    animGroup.add(spireMast);

    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rSpireBase * (1.08 - 0.72 * t) + 0.05 * S,
        roofDeckY + 0.35 * S,
        roofDeckY + L.spireH * 0.78,
        { turns: 1.75, samples: 28, thickness: 0.06 * S, width: 0.16 * S, embed: 0.015 * S }
    );
    animGroup.add(markNamedPart(makeMesh('tower_spire_helical_ribbon', spireRibbonGeo, matFacade)));
    spireRibbonGeo.dispose();

    const spireFinGeo = makeRoundedBox(0.16 * S, 1.45 * S, 0.42 * S, 0.04 * S, 1, sm, 0.55);
    for (const [fi, fx, fz, fy] of [
        [1, 0, L.rSpireBase * 1.2, 0],
        [2, 0, -L.rSpireBase * 1.2, Math.PI],
        [3, L.rSpireBase * 1.2, 0, Math.PI * 0.5],
        [4, -L.rSpireBase * 1.2, 0, -Math.PI * 0.5]
    ]) {
        const sFin = makeMesh(`tower_spire_fin_${fi}`, spireFinGeo, matFacade);
        sFin.position.set(fx, roofDeckY + 0.68 * S, fz);
        sFin.rotation.y = fy;
        animGroup.add(sFin);
    }
    spireFinGeo.dispose();

    const spireTipY = roofDeckY + L.spireH;
    const beaconOrb = markNamedPart(makeMesh(
        'tower_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, 10, 8),
        matBeacon,
        false
    ));
    beaconOrb.position.set(0, spireTipY + L.rBeacon * 0.75, 0);
    animGroup.add(beaconOrb);

    // 6. Optional Architectural Uplight Fixtures (hasFloodlights structure toggle)
    if (L.hasFloodlights) {
        const lampHousingGeo = makeRoundedBox(0.52 * S, 0.68 * S, 0.52 * S, 0.07 * S, 1, sm);
        const lampLensGeo = new THREE.SphereGeometry(0.19 * S, 8, 6);
        for (const [fx, fz] of [[-0.68, 0.88], [0.68, 0.88], [-0.68, -0.88], [0.68, -0.88]]) {
            const fixture = makeMesh(`tower_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampHousingGeo, matDark);
            placeOnPlinth(fixture, plazaBase, { xRatio: fx, zRatio: fz, margin: 0.25 * S, embed: 0.04 * S });
            animGroup.add(fixture);

            const lens = makeMesh(`tower_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampLensGeo, matBeacon, false);
            lens.position.set(fixture.position.x, fixture.position.y + 0.38 * S, fixture.position.z);
            animGroup.add(lens);
        }
        lampHousingGeo.dispose();
        lampLensGeo.dispose();
    }

    // 7. Standard Sockets, High-Rise Facade SocketArray & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plazaTopY, L.podiumD * 0.5 + 0.95 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, spireTipY + L.rBeacon * 1.8, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('wall_mount', animGroup, [0, plazaTopY + 3.1 * S, L.podiumD * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });
    addSocketArray({
        baseName: 'facade_slot',
        parent: animGroup,
        origin: [-L.baseShaftW * 0.26, podiumTopY + 2.2 * S, L.baseShaftD * 0.5 + 0.06 * S],
        step: [L.baseShaftW * 0.26, (L.shaftTotalH / L.tierSegments) * 0.85, 0],
        counts: [3, L.tierSegments, 1],
        rot: [0, 0, 0],
        accepts: ['prop_small'],
        description: 'Repeating front curtain-wall signage and lighting anchor grid'
    });

    addAutoCollider([plazaStep, plazaBase, podium], {
        name: 'col_tower_podium',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, podiumTopY + L.shaftTotalH * 0.5, 0],
        halfExtents: [L.baseShaftW * 0.52, L.shaftTotalH * 0.5, L.baseShaftD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_crown_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, crownBaseY + (L.crownH + L.spireH) * 0.5, 0],
        halfExtents: [crownW * 0.52, (L.crownH + L.spireH) * 0.52, crownD * 0.52],
        layer: 'architecture'
    });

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