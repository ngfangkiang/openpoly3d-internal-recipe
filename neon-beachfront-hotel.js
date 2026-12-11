// Asset: neon_beachfront_hotel | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 28m Miami Art Deco / Cyberpunk Neon Beachfront Hotel Landmark (16D_world_landmark)
// Massing: Stepped promenade plinth + recessed lobby alcove + cantilevered balcony tower + offset neon fin & sky-deck

export const meta = {
    id: 'neon_beachfront_hotel',
    name: 'Neon Beachfront Hotel',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'neon_signage'],
    sceneTags: ['landmark', 'hotel', 'beachfront', 'neon', 'art_deco', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'miami_coral', options: ['miami_coral', 'cyber_cobalt', 'sunset_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasBeachPalms: { type: 'boolean', group: 'structure', default: true },
        hasRooftopLounge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Miami Coral Resort',
            values: { colorway: 'miami_coral', accentColor: '', spireRatio: 1.0, hasBeachPalms: true, hasRooftopLounge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Boutique Coastal Tower',
            values: { colorway: 'sunset_gold', accentColor: '', spireRatio: 0.92, hasBeachPalms: false, hasRooftopLounge: false, nightMode: false, scale: 0.94 }
        },
        grand_max: {
            label: 'Grand Oceanfront Spire',
            values: { colorway: 'miami_coral', accentColor: '', spireRatio: 1.12, hasBeachPalms: true, hasRooftopLounge: true, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Midnight Neon Strip',
            values: { colorway: 'cyber_cobalt', accentColor: '#FF3B6B', spireRatio: 1.05, hasBeachPalms: true, hasRooftopLounge: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Cyber Sky-Deck',
            values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', spireRatio: 1.0, hasBeachPalms: false, hasRooftopLounge: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['neon_boardwalk_promenade', 'beachfront_cabana_lounge', 'retro_convertible_cruiser', 'cyber_palm_streetlamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeStrutBetween, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['miami_coral', 'cyber_cobalt', 'sunset_gold'], 'miami_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasBeachPalms = options.hasBeachPalms !== undefined ? Boolean(options.hasBeachPalms) : true;
    const hasRooftopLounge = options.hasRooftopLounge !== undefined ? Boolean(options.hasRooftopLounge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasBeachPalms, hasRooftopLounge, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        miami_coral: {
            stucco: '#F4ECE1', trim: '#E86A78', stone: '#DDD0BC', dark: '#2A3342',
            metal: '#D4A24C', glass: '#6EC4E8', neonA: '#FF3B6B', neonB: '#00E5FF',
            warm: '#FFE0A3', pool: '#29C7D9', wood: '#9C6B3F', palm: '#3B8C5A'
        },
        cyber_cobalt: {
            stucco: '#313B4F', trim: '#2E8B99', stone: '#465062', dark: '#1D222E',
            metal: '#B8C4D0', glass: '#4BA8D8', neonA: '#00E5FF', neonB: '#FF3B6B',
            warm: '#FFD08A', pool: '#1BBBD6', wood: '#7D5434', palm: '#2E7D5B'
        },
        sunset_gold: {
            stucco: '#EFE3CE', trim: '#D98A3C', stone: '#CDB898', dark: '#3A322C',
            metal: '#D4A24C', glass: '#78CBE6', neonA: '#FF9E2C', neonB: '#FF3B6B',
            warm: '#FFE6B0', pool: '#32C2CC', wood: '#8F5F36', palm: '#468F4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.miami_coral;
    const neonPrimaryHex = resolveHex(accentColor, pal.neonA);
    const neonSecondaryHex = pal.neonB;

    const L = strictLayout({
        S,
        plinthW: 12.6 * S, plinthD: 11.4 * S, plinthH: 1.15 * S,
        podiumW: 10.4 * S, podiumD: 9.0 * S, podiumH: 3.6 * S,
        lowerW: 8.2 * S, lowerD: 6.6 * S, lowerH: 8.8 * S * spireRatio,
        upperW: 6.2 * S, upperD: 5.2 * S, upperH: 7.2 * S * spireRatio,
        crownW: 4.4 * S, crownD: 3.8 * S, crownH: 3.2 * S * spireRatio,
        spireH: 4.2 * S * spireRatio,
        finX: 4.48 * S,
        balconyProj: 0.62 * S,
        hasBeachPalms,
        hasRooftopLounge
    });

    const matStucco = makeMat('mat_hotel_stucco', 'primary_surface', {
        color: pal.stucco, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_hotel_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.08
    });
    const matStone = makeMat('mat_hotel_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDark = makeMat('mat_hotel_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.84, metalness: 0.06
    });
    const matMetal = makeMat('mat_hotel_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_hotel_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.32, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matWood = makeMat('mat_hotel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matPalm = makeMat('mat_hotel_palm', 'cloth_accent', {
        color: pal.palm, roughness: 0.62, metalness: 0.02
    });
    const matPool = makeMat('mat_hotel_pool', 'glass_clear', {
        color: pal.pool, roughness: 0.12, metalness: 0.18
    });
    const matNeonPrimary = makeMat('mat_hotel_neon_primary', 'emissive_core', {
        color: neonPrimaryHex, roughness: 0.14, metalness: 0.08,
        emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.40,
        nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matNeonSecondary = makeMat('mat_hotel_neon_secondary', 'emissive_core', {
        color: neonSecondaryHex, roughness: 0.14, metalness: 0.08,
        emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.60
    });
    const matWarmGlow = makeMat('mat_hotel_warm_glow', 'emissive_core', {
        color: pal.warm, roughness: 0.18, metalness: 0.05,
        emissive: pal.warm, emissiveIntensity: nightMode ? 1.15 : 0.14,
        dayEmissive: pal.warm, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.warm, nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.miami_coral;
        const nA = rHex(applied.accentColor, p.neonA);
        if (matByName.mat_hotel_stucco) matByName.mat_hotel_stucco.color.set(p.stucco);
        if (matByName.mat_hotel_trim) matByName.mat_hotel_trim.color.set(p.trim);
        if (matByName.mat_hotel_stone) matByName.mat_hotel_stone.color.set(p.stone);
        if (matByName.mat_hotel_dark) matByName.mat_hotel_dark.color.set(p.dark);
        if (matByName.mat_hotel_metal) matByName.mat_hotel_metal.color.set(p.metal);
        if (matByName.mat_hotel_glass) matByName.mat_hotel_glass.color.set(p.glass);
        if (matByName.mat_hotel_wood) matByName.mat_hotel_wood.color.set(p.wood);
        if (matByName.mat_hotel_palm) matByName.mat_hotel_palm.color.set(p.palm);
        if (matByName.mat_hotel_pool) matByName.mat_hotel_pool.color.set(p.pool);
        if (matByName.mat_hotel_neon_primary) {
            matByName.mat_hotel_neon_primary.color.set(nA);
            setDayEmissive(matByName.mat_hotel_neon_primary, nA, 0.40);
            setNightEmissive(matByName.mat_hotel_neon_primary, nA, 1.85);
        }
        if (matByName.mat_hotel_neon_secondary) {
            matByName.mat_hotel_neon_secondary.color.set(p.neonB);
            setDayEmissive(matByName.mat_hotel_neon_secondary, p.neonB, 0.35);
            setNightEmissive(matByName.mat_hotel_neon_secondary, p.neonB, 1.60);
        }
        if (matByName.mat_hotel_warm_glow) {
            matByName.mat_hotel_warm_glow.color.set(p.warm);
            setDayEmissive(matByName.mat_hotel_warm_glow, p.warm, 0.14);
            setNightEmissive(matByName.mat_hotel_warm_glow, p.warm, 1.15);
        }
    });

    const smooth = roleProfile.smoothness || 2.45;
    const bev = roleProfile.bevelSegments || 2;

    // 1. Promenade Plinth & Front Entry Steps (stepped >= 0.04m to prevent Z-fighting)
    const plinth = markNamedPart(makeMesh(
        'hotel_promenade_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.18 * S, bev, smooth),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const boardwalkDeck = markNamedPart(makeMesh(
        'hotel_boardwalk_deck',
        makeRoundedBox(L.plinthW - 0.55 * S, 0.16 * S, 2.2 * S, 0.04 * S, 1, 2.4),
        matWood
    ));
    boardwalkDeck.position.set(0, L.plinthH + 0.06 * S, L.plinthD * 0.5 - 1.35 * S);
    animGroup.add(boardwalkDeck);

    const stepLow = makeMesh('hotel_entry_step_low', makeRoundedBox(4.8 * S, 0.38 * S, 0.95 * S, 0.06 * S, 1, 2.4), matStone);
    stepLow.position.set(0, 0.19 * S, L.plinthD * 0.5 + 0.38 * S);
    const stepMid = makeMesh('hotel_entry_step_mid', makeRoundedBox(4.2 * S, 0.74 * S, 0.52 * S, 0.06 * S, 1, 2.4), matStone);
    stepMid.position.set(0, 0.37 * S, L.plinthD * 0.5 + 0.16 * S);
    animGroup.add(stepLow, stepMid);

    // Front reflecting pool basins flanking the entry steps
    const basinFrameGeo = makeRoundedBox(3.1 * S, 0.24 * S, 1.35 * S, 0.05 * S, 1, 2.4);
    const basinWaterGeo = makeRoundedBox(2.74 * S, 0.12 * S, 1.02 * S, 0.03 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.plinthW * 0.32);
        const bz = L.plinthD * 0.5 - 1.25 * S;
        const bFrame = makeMesh(`hotel_reflect_basin_${tag}`, basinFrameGeo, matStucco);
        bFrame.position.set(bx, L.plinthH + 0.14 * S, bz);
        const bWater = makeMesh(`hotel_reflect_water_${tag}`, basinWaterGeo, matPool, false);
        bWater.position.set(bx, L.plinthH + 0.22 * S, bz);
        animGroup.add(bFrame, bWater);
    }
    basinFrameGeo.dispose();
    basinWaterGeo.dispose();

    // 2. Resort Podium & Recessed Grand Lobby Alcove
    const podiumBaseY = L.plinthH - 0.04 * S;
    const podium = markNamedPart(makeMesh(
        'hotel_resort_podium',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.22 * S, bev, smooth)),
        matStucco
    ));
    podium.position.set(0, podiumBaseY + L.podiumH * 0.5, -0.35 * S);
    animGroup.add(podium);

    const podiumCornice = markNamedPart(makeMesh(
        'hotel_podium_cornice',
        makeRoundedBox(L.podiumW + 0.55 * S, 0.38 * S, L.podiumD + 0.55 * S, 0.10 * S, 1, 2.5),
        matTrim
    ));
    podiumCornice.position.set(0, podiumBaseY + L.podiumH - 0.12 * S, -0.35 * S);
    animGroup.add(podiumCornice);

    const podiumFrontZ = -0.35 * S + L.podiumD * 0.5;
    const lobbyAlcove = markNamedPart(makeMesh(
        'hotel_lobby_alcove',
        makeRecessedPanel(3.8 * S, 2.75 * S, 0.85 * S, 0.34 * S, 0.58 * S, 0.06 * S),
        matDark
    ));
    lobbyAlcove.position.set(0, podiumBaseY + 1.40 * S, podiumFrontZ + 0.18 * S);
    animGroup.add(lobbyAlcove);

    const lobbyGlass = makeMesh(
        'hotel_lobby_glass_doors',
        makeRoundedBox(3.05 * S, 2.25 * S, 0.12 * S, 0.03 * S, 1, 2.4),
        matGlass, false
    );
    lobbyGlass.position.set(0, podiumBaseY + 1.32 * S, podiumFrontZ + 0.08 * S);
    const lobbyGlowBack = makeMesh(
        'hotel_lobby_warm_backing',
        makeRoundedBox(2.90 * S, 2.10 * S, 0.08 * S, 0.02 * S, 1, 2.4),
        matWarmGlow, false
    );
    lobbyGlowBack.position.set(0, podiumBaseY + 1.32 * S, podiumFrontZ - 0.06 * S);
    animGroup.add(lobbyGlass, lobbyGlowBack);

    // Cantilevered Art Deco Porte-Cochere Awning + Neon Fascia
    const awningY = podiumBaseY + 2.95 * S;
    const awning = markNamedPart(makeMesh(
        'hotel_lobby_awning',
        makeRoundedBox(4.9 * S, 0.36 * S, 2.1 * S, 0.12 * S, bev, smooth),
        matTrim
    ));
    awning.position.set(0, awningY, podiumFrontZ + 0.95 * S);
    const awningNeon = makeMesh(
        'hotel_awning_neon_strip',
        makeRoundedBox(4.78 * S, 0.09 * S, 2.02 * S, 0.03 * S, 1, 2.4),
        matNeonSecondary, false
    );
    awningNeon.position.set(0, awningY - 0.16 * S, podiumFrontZ + 0.97 * S);
    animGroup.add(awning, awningNeon);

    // Awning tension struts embedded into podium wall and canopy
    for (const sx of [-1, 1]) {
        const strut = makeStrutBetween(
            `hotel_awning_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.95 * S, awningY + 0.65 * S, podiumFrontZ - 0.08 * S],
            [sx * 1.95 * S, awningY + 0.10 * S, podiumFrontZ + 1.72 * S],
            0.06 * S, matMetal, { embed: 0.05 * S, parent: animGroup }
        );
        strut.castShadow = true;
    }

    // 512px Lobby Marquee Sign Decal mounted on awning front face
    const matLobbySign = makeCanvasDecal('mat_hotel_lobby_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2230';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = neonPrimaryHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PALM BAY HOTEL', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 128,
        dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('hotel_lobby_marquee_decal', awning, matLobbySign, [4.2 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // Podium Flanking Lounge Windows
    const podWinGeo = makeRecessedPanel(2.1 * S, 1.85 * S, 0.34 * S, 0.18 * S, 0.20 * S, 0.04 * S);
    const podGlassGeo = makeRoundedBox(1.72 * S, 1.48 * S, 0.08 * S, 0.02 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.podiumW * 0.33);
        const pw = makeMesh(`hotel_podium_win_${tag}`, podWinGeo, matDark);
        pw.position.set(wx, podiumBaseY + 1.65 * S, podiumFrontZ + 0.04 * S);
        const pg = makeMesh(`hotel_podium_glass_${tag}`, podGlassGeo, matGlass, false);
        pg.position.set(wx, podiumBaseY + 1.65 * S, podiumFrontZ + 0.06 * S);
        animGroup.add(pw, pg);
    }
    podWinGeo.dispose();
    podGlassGeo.dispose();

    // 3. Lower Hotel Tower + Cantilevered Art Deco Balconies & Recessed Glass Curtain Bays
    const lowerBaseY = podiumBaseY + L.podiumH - 0.04 * S;
    const towerZ = -0.55 * S;
    const lowerTower = markNamedPart(makeMesh(
        'hotel_lower_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.26 * S, bev, smooth)),
        matStucco
    ));
    lowerTower.position.set(0, lowerBaseY + L.lowerH * 0.5, towerZ);
    animGroup.add(lowerTower);

    // Front & side recessed glass curtain wall bays on lower tower
    const frontBayGeo = makeRecessedPanel(L.lowerW * 0.68, L.lowerH * 0.86, 0.36 * S, 0.22 * S, 0.22 * S, 0.04 * S);
    const frontBay = makeMesh('hotel_lower_front_bay', frontBayGeo, matDark);
    frontBay.position.set(0, lowerBaseY + L.lowerH * 0.50, towerZ + L.lowerD * 0.5 + 0.05 * S);
    const frontGlass = makeMesh(
        'hotel_lower_front_glass',
        makeRoundedBox(L.lowerW * 0.62, L.lowerH * 0.80, 0.10 * S, 0.03 * S, 1, 2.4),
        matGlass, false
    );
    frontGlass.position.set(0, lowerBaseY + L.lowerH * 0.50, towerZ + L.lowerD * 0.5 + 0.08 * S);
    animGroup.add(frontBay, frontGlass);
    frontBayGeo.dispose();

    // 4 cantilevered wrap-around Art Deco balcony tiers with subtle neon under-piping
    const balcSlabGeo = makeRoundedBox(L.lowerW + L.balconyProj * 2, 0.28 * S, L.lowerD + L.balconyProj * 2, 0.14 * S, 1, 2.5);
    const balcRailGeo = makeRoundedBox(L.lowerW + L.balconyProj * 1.88, 0.34 * S, L.lowerD + L.balconyProj * 1.88, 0.12 * S, 1, 2.5);
    const balcNeonGeo = makeRoundedBox(L.lowerW + L.balconyProj * 2.04, 0.06 * S, L.lowerD + L.balconyProj * 2.04, 0.03 * S, 1, 2.4);
    for (let bi = 1; bi <= 4; bi++) {
        const by = lowerBaseY + (L.lowerH * bi) / 4.25;
        const slab = makeMesh(`hotel_balcony_slab_${bi}`, balcSlabGeo, matStucco);
        slab.position.set(0, by, towerZ);
        const rail = makeMesh(`hotel_balcony_rail_${bi}`, balcRailGeo, matTrim);
        rail.position.set(0, by + 0.26 * S, towerZ);
        animGroup.add(slab, rail);
        if (bi === 2 || bi === 4) {
            const neon = makeMesh(`hotel_balcony_neon_${bi}`, balcNeonGeo, bi === 4 ? matNeonPrimary : matNeonSecondary, false);
            neon.position.set(0, by - 0.12 * S, towerZ);
            animGroup.add(neon);
        }
    }
    balcSlabGeo.dispose();
    balcRailGeo.dispose();
    balcNeonGeo.dispose();

    // Rear (-Z) Service Elevator Core Spine (Back-3/4 visual richness)
    const rearCoreH = L.lowerH + L.upperH * 0.85;
    const rearCore = markNamedPart(makeMesh(
        'hotel_rear_elevator_core',
        makeRoundedBox(2.4 * S, rearCoreH, 1.35 * S, 0.16 * S, bev, smooth),
        matDark
    ));
    rearCore.position.set(-0.85 * S, lowerBaseY + rearCoreH * 0.5 - 0.04 * S, towerZ - L.lowerD * 0.5 - 0.38 * S);
    const rearNeonSpine = makeMesh(
        'hotel_rear_neon_spine',
        makeRoundedBox(0.18 * S, rearCoreH * 0.86, 0.14 * S, 0.04 * S, 1, 2.4),
        matNeonSecondary, false
    );
    rearNeonSpine.position.set(-0.85 * S, lowerBaseY + rearCoreH * 0.50, towerZ - L.lowerD * 0.5 - 1.06 * S);
    animGroup.add(rearCore, rearNeonSpine);

    // 4. Upper Setback Tower + Corner Art Deco Fluted Pilasters
    const upperBaseY = lowerBaseY + L.lowerH - 0.05 * S;
    const upperTower = markNamedPart(makeMesh(
        'hotel_upper_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.24 * S, bev, smooth)),
        matStucco
    ));
    upperTower.position.set(0, upperBaseY + L.upperH * 0.5, towerZ - 0.25 * S);
    animGroup.add(upperTower);

    const upperBay = makeMesh(
        'hotel_upper_front_bay',
        makeRecessedPanel(L.upperW * 0.66, L.upperH * 0.82, 0.34 * S, 0.20 * S, 0.20 * S, 0.04 * S),
        matDark
    );
    upperBay.position.set(0, upperBaseY + L.upperH * 0.50, towerZ - 0.25 * S + L.upperD * 0.5 + 0.05 * S);
    const upperGlass = makeMesh(
        'hotel_upper_front_glass',
        makeRoundedBox(L.upperW * 0.60, L.upperH * 0.76, 0.10 * S, 0.03 * S, 1, 2.4),
        matGlass, false
    );
    upperGlass.position.set(0, upperBaseY + L.upperH * 0.50, towerZ - 0.25 * S + L.upperD * 0.5 + 0.08 * S);
    animGroup.add(upperBay, upperGlass);

    // Upper tower setback balcony bands
    const upBandGeo = makeRoundedBox(L.upperW + 0.75 * S, 0.26 * S, L.upperD + 0.75 * S, 0.10 * S, 1, 2.5);
    for (let ui = 1; ui <= 3; ui++) {
        const uy = upperBaseY + (L.upperH * ui) / 3.2;
        const uBand = makeMesh(`hotel_upper_band_${ui}`, upBandGeo, ui === 3 ? matTrim : matStucco);
        uBand.position.set(0, uy, towerZ - 0.25 * S);
        animGroup.add(uBand);
    }
    upBandGeo.dispose();

    // Vertical Art Deco corner pilasters on upper tower
    const pilGeo = makeRoundedBox(0.46 * S, L.upperH + 0.45 * S, 0.46 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`hotel_upper_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matMetal);
            pil.position.set(sx * (L.upperW * 0.48), upperBaseY + L.upperH * 0.52, towerZ - 0.25 * S + sz * (L.upperD * 0.48));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // 5. Asymmetric Hero Accent: Towering Vertical Neon Blade Sign Fin (+X side)
    const bladeH = L.lowerH + L.upperH * 0.72;
    const bladeBaseY = lowerBaseY + 0.65 * S;
    const bladeHousing = markNamedPart(makeMesh(
        'hotel_neon_blade_fin',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, bladeH, 1.55 * S, 0.12 * S, bev, smooth)),
        matDark
    ));
    bladeHousing.position.set(L.finX, bladeBaseY + bladeH * 0.5, towerZ + 1.65 * S);
    animGroup.add(bladeHousing);

    const bladeEdgeNeon = makeMesh(
        'hotel_blade_edge_neon',
        makeRoundedBox(0.14 * S, bladeH - 0.35 * S, 0.14 * S, 0.04 * S, 1, 2.4),
        matNeonPrimary, false
    );
    bladeEdgeNeon.position.set(L.finX, bladeBaseY + bladeH * 0.5, towerZ + 2.45 * S);
    animGroup.add(bladeEdgeNeon);

    // Structural steel brackets anchoring blade sign into the main tower
    for (let si = 0; si < 3; si++) {
        const sy = bladeBaseY + bladeH * (0.18 + si * 0.32);
        makeStrutBetween(
            `hotel_blade_bracket_${si + 1}`,
            [L.lowerW * 0.44, sy, towerZ + 1.55 * S],
            [L.finX - 0.15 * S, sy, towerZ + 1.55 * S],
            0.12 * S, matMetal, { embed: 0.08 * S, parent: animGroup }
        );
    }

    // 512px Vertical "HOTEL" Marquee Decal on both sides of the blade fin
    const matBladeDecal = makeCanvasDecal('mat_hotel_blade_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E2B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = neonSecondaryHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        const letters = ['H', 'O', 'T', 'E', 'L'];
        ctx2d.fillStyle = neonPrimaryHex;
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < letters.length; i++) {
            ctx2d.fillText(letters[i], w * 0.5, h * (0.14 + i * 0.18), w - 44);
        }
    }, {
        width: 192, height: 512,
        dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.40,
        nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    mountSurfaceDecal('hotel_blade_sign_outer', bladeHousing, matBladeDecal, [1.25 * S, bladeH * 0.84], {
        face: '+x', surfaceOffset: 0.020 * S, parent: animGroup
    });
    mountSurfaceDecal('hotel_blade_sign_inner', bladeHousing, matBladeDecal, [1.25 * S, bladeH * 0.84], {
        face: '-x', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // 6. Penthouse Crown, Rooftop Infinity Pool & Art Deco Spire
    const crownBaseY = upperBaseY + L.upperH - 0.05 * S;
    const crown = markNamedPart(makeMesh(
        'hotel_penthouse_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.22 * S, bev, smooth, 0.88)),
        matStucco
    ));
    crown.position.set(0, crownBaseY + L.crownH * 0.5, towerZ - 0.35 * S);
    animGroup.add(crown);

    const crownGlowBand = makeMesh(
        'hotel_penthouse_glow_band',
        makeRoundedBox(L.crownW + 0.14 * S, 0.55 * S, L.crownD + 0.14 * S, 0.08 * S, 1, 2.4),
        matWarmGlow, false
    );
    crownGlowBand.position.set(0, crownBaseY + L.crownH * 0.55, towerZ - 0.35 * S);
    const crownRimNeon = makeMesh(
        'hotel_crown_neon_rim',
        makeRoundedBox(L.crownW + 0.32 * S, 0.14 * S, L.crownD + 0.32 * S, 0.05 * S, 1, 2.4),
        matNeonPrimary, false
    );
    crownRimNeon.position.set(0, crownBaseY + L.crownH - 0.16 * S, towerZ - 0.35 * S);
    animGroup.add(crownGlowBand, crownRimNeon);

    // Top-down rooftop infinity pool on the lower-tower front setback terrace
    const terraceY = upperBaseY;
    const poolFrame = markNamedPart(makeMesh(
        'hotel_terrace_pool_frame',
        makeRoundedBox(4.4 * S, 0.36 * S, 1.35 * S, 0.08 * S, 1, 2.4),
        matWood
    ));
    poolFrame.position.set(-0.35 * S, terraceY + 0.16 * S, towerZ + L.upperD * 0.5 + 0.58 * S);
    const poolWater = makeMesh(
        'hotel_terrace_pool_water',
        makeRoundedBox(3.95 * S, 0.14 * S, 0.98 * S, 0.04 * S, 1, 2.4),
        matPool, false
    );
    poolWater.position.set(-0.35 * S, terraceY + 0.30 * S, towerZ + L.upperD * 0.5 + 0.58 * S);
    animGroup.add(poolFrame, poolWater);

    // Rooftop HVAC chiller units (top-down realism)
    const hvacGeo = makeRoundedBox(1.15 * S, 0.65 * S, 0.85 * S, 0.06 * S, 1, 2.4);
    for (let hi = 0; hi < 2; hi++) {
        const hvac = makeMesh(`hotel_rooftop_hvac_${hi + 1}`, hvacGeo, matDark);
        hvac.position.set((-0.85 + hi * 1.55) * S, crownBaseY + L.crownH + 0.28 * S, towerZ - 1.15 * S);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // Art Deco Stepped Spire & Aviation Beacon
    const spireBaseY = crownBaseY + L.crownH - 0.06 * S;
    const spirePedestal = makeMesh(
        'hotel_spire_pedestal',
        makeRoundedBox(1.85 * S, 0.85 * S, 1.85 * S, 0.14 * S, 1, 2.5, 0.78),
        matTrim
    );
    spirePedestal.position.set(0, spireBaseY + 0.42 * S, towerZ - 0.25 * S);
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.34 * S, L.spireH * 0.25],
        [0.20 * S, L.spireH * 0.62],
        [0.06 * S, L.spireH * 0.96],
        [0, L.spireH]
    ], 12));
    const spire = markNamedPart(makeMesh('hotel_art_deco_spire', spireGeo, matMetal));
    spire.position.set(0, spireBaseY + 0.78 * S, towerZ - 0.25 * S);
    spireGeo.dispose();

    const spireTipY = spireBaseY + 0.78 * S + L.spireH;
    const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(0.28 * S, 1));
    const beacon = markNamedPart(makeMesh('hotel_aviation_beacon', beaconGeo, matNeonPrimary, false));
    beacon.position.set(0, spireTipY + 0.14 * S, towerZ - 0.25 * S);
    beaconGeo.dispose();
    animGroup.add(spirePedestal, spire, beacon);

    // 7. Structure Knob A: Rooftop Sky-Lounge Pergola & Neon Halo Ring
    if (L.hasRooftopLounge) {
        const ringGeo = new THREE.TorusGeometry(1.05 * S, 0.08 * S, 8, 20);
        ringGeo.rotateX(Math.PI * 0.5);
        const neonRing = markNamedPart(makeMesh('hotel_spire_neon_ring', ringGeo, matNeonSecondary, false));
        neonRing.position.set(0, spireBaseY + 1.85 * S, towerZ - 0.25 * S);
        ringGeo.dispose();
        animGroup.add(neonRing);

        const pergX = 1.05 * S;
        const pergZ = towerZ + 0.65 * S;
        const pergY = crownBaseY + L.crownH;
        const pergRoof = markNamedPart(makeMesh(
            'hotel_sky_lounge_pergola',
            makeRoundedBox(1.95 * S, 0.16 * S, 1.45 * S, 0.04 * S, 1, 2.4),
            matWood
        ));
        pergRoof.position.set(pergX, pergY + 1.18 * S, pergZ);
        animGroup.add(pergRoof);

        const postGeo = makeRoundedBox(0.14 * S, 1.24 * S, 0.14 * S, 0.03 * S, 1, 2.4);
        for (const px of [-0.82 * S, 0.82 * S]) {
            for (const pz of [-0.56 * S, 0.56 * S]) {
                const post = makeMesh(`hotel_pergola_post_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, postGeo, matMetal);
                post.position.set(pergX + px, pergY + 0.58 * S, pergZ + pz);
                animGroup.add(post);
            }
        }
        postGeo.dispose();
    }

    // 8. Structure Knob B: Beachfront Promenade Palms & Floodlight Bollards
    if (L.hasBeachPalms) {
        const planterGeo = makeRoundedBox(1.15 * S, 0.62 * S, 1.15 * S, 0.10 * S, 1, 2.4);
        const trunkGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 1.6 * S], [0.12 * S, 3.1 * S], [0, 3.25 * S]
        ], 8);
        const frondGeo = makeRoundedBox(0.46 * S, 0.08 * S, 1.65 * S, 0.03 * S, 1, 2.4, 0.65);
        const bollardGeo = makeRoundedBox(0.32 * S, 0.88 * S, 0.32 * S, 0.06 * S, 1, 2.4);
        const bollardCapGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.24 * S, 0.04 * S, 1, 2.4);

        const palmSpots = [
            { tag: 'fl', xr: 0.84, zr: 0.78 },
            { tag: 'fr', xr: -0.84, zr: 0.78 },
            { tag: 'bl', xr: 0.86, zr: -0.76 },
            { tag: 'br', xr: -0.86, zr: -0.76 }
        ];
        for (const sp of palmSpots) {
            const planter = makeMesh(`hotel_palm_planter_${sp.tag}`, planterGeo, matStucco);
            placeOnPlinth(planter, plinth, { xRatio: sp.xr, zRatio: sp.zr, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(planter);

            const px = planter.position.x;
            const py = planter.position.y + 0.24 * S;
            const pz = planter.position.z;

            const trunk = makeMesh(`hotel_palm_trunk_${sp.tag}`, trunkGeo, matWood);
            trunk.position.set(px, py, pz);
            trunk.rotation.z = (sp.xr > 0 ? -0.08 : 0.08);
            animGroup.add(trunk);

            const crownX = px + (sp.xr > 0 ? 0.24 * S : -0.24 * S);
            const crownY = py + 3.08 * S;
            for (let fi = 0; fi < 5; fi++) {
                const ang = (fi / 5) * Math.PI * 2 + (sp.xr > 0 ? 0.3 : 0.9);
                const frond = makeMesh(`hotel_palm_frond_${sp.tag}_${fi + 1}`, frondGeo, matPalm);
                frond.position.set(crownX + Math.sin(ang) * 0.68 * S, crownY - 0.12 * S, pz + Math.cos(ang) * 0.68 * S);
                frond.rotation.set(0.32, ang, 0);
                animGroup.add(frond);
            }

            const bol = makeMesh(`hotel_neon_bollard_${sp.tag}`, bollardGeo, matDark);
            bol.position.set(px * 0.74, L.plinthH + 0.40 * S, pz * 0.94);
            const cap = makeMesh(`hotel_neon_bollard_cap_${sp.tag}`, bollardCapGeo, matNeonSecondary, false);
            cap.position.set(bol.position.x, bol.position.y + 0.44 * S, bol.position.z);
            animGroup.add(bol, cap);
        }
        planterGeo.dispose();
        trunkGeo.dispose();
        frondGeo.dispose();
        bollardGeo.dispose();
        bollardCapGeo.dispose();
    }

    // 9. Hardware Interface: Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, podiumFrontZ + 1.85 * S], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + 0.45 * S, towerZ - 0.25 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, awningY + 0.25 * S, podiumFrontZ + 2.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, podium], { name: 'col_hotel_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerTower, upperTower], { name: 'col_hotel_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crown, spire], { name: 'col_hotel_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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