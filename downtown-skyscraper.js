// Asset: downtown_skyscraper | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Stepped Downtown Skyscraper
export const meta = {
    id: 'downtown_skyscraper',
    name: 'Downtown Metro Skyscraper',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'urban_skyline'],
    sceneTags: ['skyscraper', 'tower', 'downtown', 'city', 'landmark', 'architecture', 'highrise'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_steel', options: ['metro_steel', 'emerald_glass', 'art_deco_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Metro Steel Tower',
            values: { colorway: 'metro_steel', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mid-Rise Emerald',
            values: { colorway: 'emerald_glass', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Art-Deco Spire',
            values: { colorway: 'art_deco_brass', accentColor: '', spireRatio: 1.1, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Midnight Skyline',
            values: { colorway: 'metro_steel', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stepped Brass Citadel',
            values: { colorway: 'art_deco_brass', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['downtown_metro_plaza_road', 'city_transit_bus', 'rooftop_helipad_beacon', 'urban_street_lamp_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addSocketArray, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_steel', 'emerald_glass', 'art_deco_brass'], 'metro_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.1, 1.0);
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
        metro_steel: {
            stone: '#6F7784',
            facade: '#C5CED8',
            trim: '#B8C4D0',
            dark: '#353C46',
            glass: '#6EB5DB',
            glow: '#FFBE55',
            beacon: '#FF3B4E'
        },
        emerald_glass: {
            stone: '#667178',
            facade: '#B7C7C4',
            trim: '#9FB8B5',
            dark: '#2B363C',
            glass: '#4FA89B',
            glow: '#7BF2E2',
            beacon: '#FF4B5C'
        },
        art_deco_brass: {
            stone: '#7C7369',
            facade: '#DDD2BE',
            trim: '#D4A24C',
            dark: '#3D3732',
            glass: '#78AFC4',
            glow: '#FF9E2C',
            beacon: '#FF3B4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        plinthW: 11.2 * S,
        plinthD: 11.2 * S,
        plinthH: 0.72 * S,
        apronW: 12.0 * S,
        apronH: 0.28 * S,
        podiumW: 9.2 * S,
        podiumD: 9.2 * S,
        podiumH: 4.1 * S,
        shaftTotalH: 17.6 * S * spireRatio,
        baseShaftW: 7.4 * S,
        topShaftW: 4.5 * S,
        penthouseW: 3.7 * S,
        penthouseD: 3.7 * S,
        penthouseH: 2.35 * S,
        spireH: 4.2 * S * spireRatio,
        rSpireBase: 0.62 * S,
        rBeacon: 0.24 * S
    });

    const matStone = makeMat('mat_sky_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone'
    });
    const matFacade = makeMat('mat_sky_facade', 'primary_surface', {
        color: pal.facade,
        roughness: 0.56,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_sky_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matDark = makeMat('mat_sky_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.68,
        metalness: 0.18
    });
    const matGlass = makeMat('mat_sky_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.28,
        hdrMetalness: 0.55,
        transparent: true,
        opacity: 0.80,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matFoliage = makeMat('mat_sky_foliage', 'cloth_accent', {
        color: '#3B8C5A',
        roughness: 0.84,
        metalness: 0.02
    });
    const matWinLit = makeMat('mat_sky_win_lit', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sky_beacon', 'emissive_core', {
        color: pal.beacon,
        roughness: 0.12,
        metalness: 0.08,
        emissive: pal.beacon,
        emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: pal.beacon,
        dayEmissiveIntensity: 0.40,
        nightEmissive: pal.beacon,
        nightEmissiveIntensity: 1.85
    });

    const matMarquee = makeCanvasDecal('mat_sky_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO TOWER 01', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512,
        height: 144,
        transparent: false,
        roughness: 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matHelipad = makeCanvasDecal('mat_sky_helipad', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2E333B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFBE42';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 210px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.52, w * 0.55);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.78,
        metalness: 0.04,
        dayEmissive: '#FFBE42',
        dayEmissiveIntensity: 0.05,
        nightEmissive: '#FFBE42',
        nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sky_stone) matByName.mat_sky_stone.color.set(p.stone);
        if (matByName.mat_sky_facade) matByName.mat_sky_facade.color.set(p.facade);
        if (matByName.mat_sky_trim) matByName.mat_sky_trim.color.set(p.trim);
        if (matByName.mat_sky_dark) matByName.mat_sky_dark.color.set(p.dark);
        if (matByName.mat_sky_glass) matByName.mat_sky_glass.color.set(p.glass);
        if (matByName.mat_sky_win_lit) {
            matByName.mat_sky_win_lit.color.set(g);
            setDayEmissive(matByName.mat_sky_win_lit, g, 0.18);
            setNightEmissive(matByName.mat_sky_win_lit, g, 1.35);
        }
        if (matByName.mat_sky_beacon) {
            matByName.mat_sky_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_sky_beacon, p.beacon, 0.40);
            setNightEmissive(matByName.mat_sky_beacon, p.beacon, 1.85);
        }
        if (matByName.mat_sky_marquee) {
            setDayEmissive(matByName.mat_sky_marquee, g, 0.22);
            setNightEmissive(matByName.mat_sky_marquee, g, 1.20);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    // 1. Plaza Apron & Plinth Base
    const apronGeo = makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.08 * S, 1, smoothVal);
    const apron = makeMesh('skyscraper_plaza_apron', apronGeo, matDark);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);
    apronGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, smoothVal);
    const plinth = markNamedPart(makeMesh('skyscraper_plaza_plinth', plinthGeo, matStone));
    plinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const plazaTopY = L.apronH + L.plinthH - 0.04 * S;

    // 2. Grand Lobby Podium
    const podiumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.14 * S, 2, smoothVal));
    const podium = markNamedPart(makeMesh('skyscraper_lobby_podium', podiumGeo, matFacade));
    podium.position.set(0, plazaTopY + L.podiumH * 0.5 - 0.04 * S, 0);
    animGroup.add(podium);
    podiumGeo.dispose();

    const podiumTopY = plazaTopY + L.podiumH - 0.04 * S;

    const podiumCorniceGeo = makeRoundedBox(L.podiumW + 0.44 * S, 0.34 * S, L.podiumD + 0.44 * S, 0.08 * S, 1, smoothVal);
    const podiumCornice = markNamedPart(makeMesh('skyscraper_podium_cornice', podiumCorniceGeo, matTrim));
    podiumCornice.position.set(0, podiumTopY - 0.14 * S, 0);
    animGroup.add(podiumCornice);
    podiumCorniceGeo.dispose();

    const pilGeo = makeRoundedBox(0.62 * S, L.podiumH - 0.24 * S, 0.62 * S, 0.08 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`skyscraper_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStone);
            pil.position.set(sx * (L.podiumW * 0.5 - 0.18 * S), plazaTopY + L.podiumH * 0.5 - 0.08 * S, sz * (L.podiumD * 0.5 - 0.18 * S));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // Lobby Side & Rear Glazing Bands
    const podiumGlassGeo = makeRoundedBox(0.14 * S, L.podiumH * 0.62, L.podiumD * 0.72, 0.03 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
        const pGlass = makeMesh(`skyscraper_podium_glass_${sx > 0 ? 'l' : 'r'}`, podiumGlassGeo, matGlass, false);
        pGlass.position.set(sx * (L.podiumW * 0.5 + 0.04 * S), plazaTopY + L.podiumH * 0.48, 0);
        animGroup.add(pGlass);
    }
    podiumGlassGeo.dispose();

    // Front Recessed Entrance Vestibule (+Z)
    const entryW = 3.6 * S;
    const entryH = 2.65 * S;
    const entryD = 0.72 * S;
    const entryGeo = makeRecessedPanel(entryW, entryH, entryD, 0.26 * S, 0.46 * S, 0.05 * S);
    const entryPortal = markNamedPart(makeMesh('skyscraper_front_vestibule', entryGeo, matDark));
    entryPortal.position.set(0, plazaTopY + entryH * 0.5 - 0.02 * S, L.podiumD * 0.5 + entryD * 0.5 - 0.20 * S);
    animGroup.add(entryPortal);
    entryGeo.dispose();

    const lobbyDoorGeo = makeRoundedBox(entryW - 0.68 * S, entryH - 0.42 * S, 0.10 * S, 0.03 * S, 1, smoothVal);
    const lobbyDoor = makeMesh('skyscraper_lobby_glass_doors', lobbyDoorGeo, matGlass, false);
    lobbyDoor.position.set(0, plazaTopY + entryH * 0.5 - 0.02 * S, L.podiumD * 0.5 + 0.18 * S);
    animGroup.add(lobbyDoor);
    lobbyDoorGeo.dispose();

    const canopyW = 4.6 * S;
    const canopyD = 1.65 * S;
    const canopyY = plazaTopY + entryH + 0.26 * S;
    const canopyGeo = makeRoundedBox(canopyW, 0.30 * S, canopyD, 0.06 * S, 1, smoothVal);
    const canopy = markNamedPart(makeMesh('skyscraper_entry_canopy', canopyGeo, matTrim));
    canopy.position.set(0, canopyY, L.podiumD * 0.5 + canopyD * 0.5 - 0.12 * S);
    animGroup.add(canopy);
    canopyGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `skyscraper_canopy_tierod_${sx > 0 ? 'l' : 'r'}`,
            [sx * (canopyW * 0.38), canopyY + 0.85 * S, L.podiumD * 0.5 - 0.04 * S],
            [sx * (canopyW * 0.38), canopyY + 0.06 * S, L.podiumD * 0.5 + canopyD - 0.32 * S],
            0.045 * S,
            matTrim,
            { embed: 0.05 * S, parent: animGroup }
        );
    }

    mountSurfaceDecal('skyscraper_marquee_sign', canopy, matMarquee, [3.1 * S, 0.24 * S], {
        face: '+z',
        surfaceOffset: 0.018 * S,
        parent: animGroup
    });

    // Rear Service Bay (-Z Back-3/4 Polish)
    const rearBayGeo = makeRecessedPanel(2.8 * S, 2.2 * S, 0.56 * S, 0.22 * S, 0.34 * S, 0.04 * S, { upAxis: '-z' });
    const rearBay = makeMesh('skyscraper_rear_service_bay', rearBayGeo, matDark);
    rearBay.position.set(0, plazaTopY + 1.10 * S - 0.02 * S, -(L.podiumD * 0.5 + 0.14 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    // Front Plaza Planters (Seated on Plinth)
    const planterGeo = makeRoundedBox(1.55 * S, 0.58 * S, 0.82 * S, 0.08 * S, 1, smoothVal);
    const hedgeGeo = makeRoundedBox(1.32 * S, 0.44 * S, 0.62 * S, 0.14 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const planter = makeMesh(`skyscraper_plaza_planter_${sx > 0 ? 'l' : 'r'}`, planterGeo, matStone);
        placeOnPlinth(planter, plinth, { xRatio: sx * 0.70, zRatio: 0.88, margin: 0.28 * S, embed: 0.04 * S });
        animGroup.add(planter);
        const hedge = makeMesh(`skyscraper_plaza_hedge_${sx > 0 ? 'l' : 'r'}`, hedgeGeo, matFoliage);
        hedge.position.set(planter.position.x, planter.position.y + 0.42 * S, planter.position.z);
        animGroup.add(hedge);
    }
    planterGeo.dispose();
    hedgeGeo.dispose();

    // 3. Stepped Setback Tower Tiers (Driven by tierSegments: 2..4)
    const tierMeshes = [];
    let curY = podiumTopY - 0.04 * S;
    const weights = [];
    let weightSum = 0;
    for (let i = 0; i < L.tierSegments; i++) {
        const w = 1.0 - 0.18 * (i / Math.max(1, L.tierSegments - 1));
        weights.push(w);
        weightSum += w;
    }

    let midTierTopY = podiumTopY;
    let midTierHalfW = L.baseShaftW * 0.5;

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const frac = L.tierSegments === 1 ? 0 : ti / (L.tierSegments - 1);
        const tierH = L.shaftTotalH * (weights[ti] / weightSum);
        const tierW = L.baseShaftW + (L.topShaftW - L.baseShaftW) * frac;
        const tierCenterY = curY + tierH * 0.5;

        const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(tierW, tierH, tierW, 0.12 * S, 2, smoothVal));
        const core = markNamedPart(makeMesh(`skyscraper_tier_${ti + 1}_core`, coreGeo, matFacade));
        core.position.set(0, tierCenterY, 0);
        animGroup.add(core);
        tierMeshes.push(core);
        coreGeo.dispose();

        // Curtain-wall glass bays on all 4 facades (proud by +0.05*S, zero coplanar)
        const glassW = tierW * 0.74;
        const glassH = tierH * 0.84;
        const bayZGeo = makeRoundedBox(glassW, glassH, 0.10 * S, 0.03 * S, 1, smoothVal);
        const bayXGeo = makeRoundedBox(0.10 * S, glassH, glassW, 0.03 * S, 1, smoothVal);
        for (const sgn of [-1, 1]) {
            const gZ = makeMesh(`skyscraper_tier_${ti + 1}_glass_${sgn > 0 ? 'f' : 'b'}`, bayZGeo, matGlass, false);
            gZ.position.set(0, tierCenterY, sgn * (tierW * 0.5 + 0.04 * S));
            animGroup.add(gZ);

            const gX = makeMesh(`skyscraper_tier_${ti + 1}_glass_${sgn > 0 ? 'l' : 'r'}`, bayXGeo, matGlass, false);
            gX.position.set(sgn * (tierW * 0.5 + 0.04 * S), tierCenterY, 0);
            animGroup.add(gX);
        }
        bayZGeo.dispose();
        bayXGeo.dispose();

        // Corner Structural Fins (proud by +0.14*S for deep vertical relief)
        const finGeo = makeRoundedBox(0.36 * S, tierH - 0.18 * S, 0.36 * S, 0.06 * S, 1, smoothVal);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fin = makeMesh(`skyscraper_tier_${ti + 1}_fin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finGeo, matTrim);
                fin.position.set(sx * (tierW * 0.5 - 0.04 * S), tierCenterY, sz * (tierW * 0.5 - 0.04 * S));
                animGroup.add(fin);
            }
        }
        finGeo.dispose();

        // Horizontal Cornice Band (stepped +0.30*S beyond tier)
        const cornGeo = makeRoundedBox(tierW + 0.32 * S, 0.28 * S, tierW + 0.32 * S, 0.06 * S, 1, smoothVal);
        const corn = makeMesh(`skyscraper_tier_${ti + 1}_cornice`, cornGeo, matTrim);
        corn.position.set(0, curY + tierH - 0.12 * S, 0);
        animGroup.add(corn);
        cornGeo.dispose();

        // Selective Illuminated Office Strips (localized <= 10% accent rule)
        const stripGeo = makeRoundedBox(glassW * 0.42, 0.28 * S, 0.08 * S, 0.02 * S, 1, smoothVal);
        for (const [si, sz, xOff, yFrac] of [
            [1, 1, -glassW * 0.18, 0.34],
            [2, 1, glassW * 0.16, 0.68],
            [3, -1, glassW * 0.14, 0.52]
        ]) {
            const strip = makeMesh(`skyscraper_tier_${ti + 1}_lit_band_${si}`, stripGeo, matWinLit, false);
            strip.position.set(xOff, curY + tierH * yFrac, sz * (tierW * 0.5 + 0.08 * S));
            animGroup.add(strip);
        }
        stripGeo.dispose();

        if (ti === 0) {
            midTierTopY = curY + tierH;
            midTierHalfW = tierW * 0.5;
        }
        curY += tierH - 0.04 * S;
    }

    // Asymmetric Macro Focal Accent #1: +X Side Sky-Terrace Parapet & Louvered Mechanical Pod
    const terracePodGeo = makeRoundedBox(0.76 * S, 0.88 * S, 2.35 * S, 0.08 * S, 1, smoothVal);
    const terracePod = markNamedPart(makeMesh('skyscraper_side_terrace_louver', terracePodGeo, matDark));
    terracePod.position.set(midTierHalfW - 0.42 * S, midTierTopY + 0.40 * S, 0.25 * S);
    animGroup.add(terracePod);
    terracePodGeo.dispose();

    const terraceRailGeo = makeRoundedBox(0.10 * S, 0.52 * S, 2.8 * S, 0.03 * S, 1, smoothVal);
    const terraceRail = makeMesh('skyscraper_side_terrace_rail', terraceRailGeo, matGlass, false);
    terraceRail.position.set(midTierHalfW - 0.08 * S, midTierTopY + 0.26 * S, 0.25 * S);
    animGroup.add(terraceRail);
    terraceRailGeo.dispose();

    // 4. Mechanical Penthouse, Helipad & Rooftop Detail (Top-Down Polish)
    const pentY = curY + L.penthouseH * 0.5;
    const pentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.penthouseW, L.penthouseH, L.penthouseD, 0.12 * S, 2, smoothVal));
    const penthouse = markNamedPart(makeMesh('skyscraper_crown_penthouse', pentGeo, matDark));
    penthouse.position.set(0, pentY, 0);
    animGroup.add(penthouse);
    pentGeo.dispose();

    const pentTopY = curY + L.penthouseH;
    const parapetGeo = makeRoundedBox(L.penthouseW + 0.34 * S, 0.30 * S, L.penthouseD + 0.34 * S, 0.06 * S, 1, smoothVal);
    const parapet = makeMesh('skyscraper_crown_parapet', parapetGeo, matTrim);
    parapet.position.set(0, pentTopY - 0.08 * S, 0);
    animGroup.add(parapet);
    parapetGeo.dispose();

    // Helipad Pad & Circular "H" Decal on Penthouse Roof
    const heliPadGeo = makeLatheProfile([
        [0, 0],
        [1.18 * S, 0],
        [1.22 * S, 0.10 * S],
        [1.14 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 20);
    const heliPad = markNamedPart(makeMesh('skyscraper_rooftop_helipad', heliPadGeo, matDark));
    heliPad.position.set(0.32 * S, pentTopY + 0.02 * S, 0.32 * S);
    animGroup.add(heliPad);
    heliPadGeo.dispose();

    mountSurfaceDecal('skyscraper_helipad_marking', heliPad, matHelipad, [1.95 * S, 1.95 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.018 * S,
        parent: animGroup
    });

    // Rooftop HVAC Chiller Units
    const hvacGeo = makeRoundedBox(0.95 * S, 0.62 * S, 0.72 * S, 0.06 * S, 1, smoothVal);
    for (const [hi, hx, hz] of [[1, -1.05 * S, 0.95 * S], [2, 1.05 * S, -1.05 * S]]) {
        const hvac = makeMesh(`skyscraper_rooftop_hvac_${hi}`, hvacGeo, matFacade);
        hvac.position.set(hx, pentTopY + 0.28 * S, hz);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // Asymmetric Macro Focal Accent #2: Offset Rooftop Communications Mast & Dish (-X, -Z)
    const mastX = -L.penthouseW * 0.34;
    const mastZ = -L.penthouseD * 0.34;
    const mastH = 2.6 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.10 * S, mastH * 0.6],
        [0.05 * S, mastH],
        [0, mastH]
    ], 10);
    const commsMast = markNamedPart(makeMesh('skyscraper_comms_mast', mastGeo, matTrim));
    commsMast.position.set(mastX, pentTopY - 0.04 * S, mastZ);
    animGroup.add(commsMast);
    mastGeo.dispose();

    const rDish = 0.36 * S;
    const dishGeo = makeLatheProfile([
        [0, 0],
        [rDish * 0.35, 0.03 * S],
        [rDish, 0.16 * S],
        [rDish * 0.92, 0.20 * S],
        [0, 0.08 * S]
    ], 14);
    dishGeo.rotateX(Math.PI * 0.42);
    const commsDish = makeMesh('skyscraper_comms_dish', dishGeo, matFacade);
    commsDish.position.set(mastX + 0.16 * S, pentTopY + mastH * 0.64, mastZ + 0.12 * S);
    animGroup.add(commsDish);
    dishGeo.dispose();

    makeStrutBetween(
        'skyscraper_comms_brace',
        [mastX + 0.58 * S, pentTopY - 0.02 * S, mastZ + 0.42 * S],
        [mastX, pentTopY + mastH * 0.48, mastZ],
        0.04 * S,
        matDark,
        { embed: 0.05 * S, parent: animGroup }
    );

    // 5. Crown Spire, Helical Ribbon & Aviation Beacon
    const spireBaseY = pentTopY - 0.04 * S;
    const spireProfile = [
        [0, 0],
        [L.rSpireBase, 0],
        [L.rSpireBase * 0.78, L.spireH * 0.22],
        [L.rSpireBase * 0.42, L.spireH * 0.56],
        [L.rSpireBase * 0.16, L.spireH * 0.92],
        [L.rSpireBase * 0.10, L.spireH],
        [0, L.spireH]
    ];
    const spireGeo = makeLatheProfile(spireProfile, 16);
    const spire = markNamedPart(makeMesh('skyscraper_crown_spire', spireGeo, matTrim));
    spire.position.set(0, spireBaseY, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rSpireBase * (1.0 - 0.76 * t) + 0.04 * S,
        spireBaseY + 0.28 * S,
        spireBaseY + L.spireH * 0.78,
        { turns: 1.5, samples: 26, thickness: 0.08 * S, width: 0.20 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('skyscraper_spire_helix', ribbonGeo, matWinLit, false)));
    ribbonGeo.dispose();

    const crownFinGeo = makeRoundedBox(0.16 * S, 1.45 * S, 0.42 * S, 0.04 * S, 1, smoothVal);
    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5;
        const fin = makeMesh(`skyscraper_crown_fin_${fi + 1}`, crownFinGeo, matTrim);
        fin.position.set(Math.sin(ang) * (L.rSpireBase * 0.88), spireBaseY + 0.70 * S, Math.cos(ang) * (L.rSpireBase * 0.88));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    crownFinGeo.dispose();

    const spireTopY = spireBaseY + L.spireH;
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const beacon = markNamedPart(makeMesh('skyscraper_aviation_beacon', beaconGeo, matBeacon, false));
    beacon.position.set(0, spireTopY + L.rBeacon * 0.72, 0);
    animGroup.add(beacon);
    beaconGeo.dispose();

    // 6. Optional Plaza Corner Architectural Floodlights
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.46 * S, 0.72 * S, 0.46 * S, 0.07 * S, 1, smoothVal);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
            const post = makeMesh(`skyscraper_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`skyscraper_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matWinLit, false);
            lens.position.set(post.position.x, post.position.y + 0.42 * S, post.position.z);
            animGroup.add(lens);
        }
        postGeo.dispose();
        lensGeo.dispose();
    }

    // 7. Hardware Sockets, High-Rise Facade Socket Array & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plazaTopY, L.podiumD * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + L.rBeacon * 2.0 + 0.25 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, canopyY + 0.72 * S, L.podiumD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocketArray({
        baseName: 'facade_banner_slot',
        parentNode: animGroup,
        origin: [-L.baseShaftW * 0.26, podiumTopY + 2.4 * S, L.baseShaftW * 0.5 + 0.14 * S],
        step: [L.baseShaftW * 0.52, 4.2 * S, 0],
        counts: [2, 3, 1],
        rot: [0, 0, 0],
        accepts: ['prop_small'],
        description: 'Front hero facade vertical signage and banner mounting grid'
    });

    addAutoCollider([apron, plinth, podium], { name: 'col_skyscraper_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(tierMeshes, { name: 'col_skyscraper_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([penthouse, spire, commsMast], { name: 'col_skyscraper_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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