// Asset: burj_khalifa | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Iconic Y-plan stepped supertall landmark with spiral setbacks, reflecting pools, and telescopic spire.
export const meta = {
    id: 'burj_khalifa',
    name: 'Burj Khalifa Supertall Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'observation_deck'],
    sceneTags: ['landmark', 'skyscraper', 'burj_khalifa', 'dubai', 'tower', 'city', 'architecture'],
    region: ['middle_east'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_azure', options: ['silver_azure', 'desert_champagne', 'midnight_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        tierSegments: { type: 'number', group: 'structure', default: 6, min: 4, max: 7, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.06, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Silver Azure Supertall', values: { colorway: 'silver_azure', accentColor: '', spireRatio: 1.0, tierSegments: 6, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Compact Spire', values: { colorway: 'desert_champagne', accentColor: '', spireRatio: 0.9, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.94 } },
        grand_max: { label: 'Grand Skyline Pinnacle', values: { colorway: 'silver_azure', accentColor: '', spireRatio: 1.12, tierSegments: 7, hasFloodlights: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Dubai Night Lightshow', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 6, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Champagne Minimalist', values: { colorway: 'desert_champagne', accentColor: '#FF9E2C', spireRatio: 0.96, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['dubai_fountain_promenade', 'emirates_twin_towers', 'city_asphalt_boulevard', 'downtown_metro_station'],
    trademarkNotice: 'Inspired by iconic Y-plan stepped supertall architecture.'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_azure', 'desert_champagne', 'midnight_obsidian'], 'silver_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 4, 7, 6);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.06, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silver_azure: {
            stone: '#DDD6C8', dark: '#3A4452', metal: '#C6D2DE',
            glass: '#4B7FA8', water: '#38A3C7', glow: '#00E5FF', beacon: '#FF3B5C'
        },
        desert_champagne: {
            stone: '#E5D3B3', dark: '#4A423A', metal: '#D4B475',
            glass: '#5B7C8D', water: '#3C9CB0', glow: '#FF9E2C', beacon: '#FF4D4D'
        },
        midnight_obsidian: {
            stone: '#363D4A', dark: '#1E232C', metal: '#9AA8B8',
            glass: '#253D5B', water: '#1E6F8C', glow: '#00E5FF', beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        stepW: 11.4 * S,
        stepH: 0.42 * S,
        plinthW: 9.8 * S,
        plinthH: 1.18 * S,
        rPodium: 4.15 * S,
        podiumH: 1.08 * S,
        rCore: 1.32 * S,
        baseWingLen: 3.15 * S,
        baseWingW: 1.56 * S,
        towerH: 18.2 * S * spireRatio,
        pinnacleH: 3.2 * S * spireRatio,
        spireH: 4.8 * S * spireRatio,
        rDeck: 1.72 * S,
        rSpireBase: 0.42 * S,
        rBeacon: 0.24 * S
    });

    const matStone = makeMat('mat_bk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_bk_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.74, metalness: 0.12, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_bk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bk_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.38, hdrMetalness: 0.62,
        emissive: pal.glass, emissiveIntensity: nightMode ? 0.28 : 0.0,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28
    });
    const matWater = makeMat('mat_bk_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.22
    });
    const matGlow = makeMat('mat_bk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bk_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bk_stone) matByName.mat_bk_stone.color.set(p.stone);
        if (matByName.mat_bk_dark) matByName.mat_bk_dark.color.set(p.dark);
        if (matByName.mat_bk_metal) matByName.mat_bk_metal.color.set(p.metal);
        if (matByName.mat_bk_water) matByName.mat_bk_water.color.set(p.water);
        if (matByName.mat_bk_glass) {
            matByName.mat_bk_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_bk_glass, p.glass, 0.0);
            setNightEmissive(matByName.mat_bk_glass, g, 0.28);
        }
        if (matByName.mat_bk_glow) {
            matByName.mat_bk_glow.color.set(g);
            setDayEmissive(matByName.mat_bk_glow, g, 0.30);
            setNightEmissive(matByName.mat_bk_glow, g, 1.65);
        }
        if (matByName.mat_bk_beacon) {
            matByName.mat_bk_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_bk_beacon, p.beacon, 0.45);
            setNightEmissive(matByName.mat_bk_beacon, p.beacon, 1.85);
        }
    });

    // 1. Stepped Plaza Plinth & Hexagonal Podium Base
    const baseStep = markNamedPart(makeMesh(
        'bk_plaza_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.12 * S, 1, 2.4),
        matStone
    ));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthBaseY = L.stepH - 0.02 * S;
    const plinth = markNamedPart(makeMesh(
        'bk_plaza_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.45),
        matDark
    ));
    plinth.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const podiumBaseY = plinthBaseY + L.plinthH - 0.04 * S;
    const podiumGeo = makeLatheProfile([
        [0, 0],
        [L.rPodium, 0],
        [L.rPodium * 0.98, L.podiumH * 0.85],
        [L.rPodium * 0.92, L.podiumH],
        [0, L.podiumH]
    ], 6, null, 40);
    const podium = markNamedPart(makeMesh('bk_podium_deck', bakeConvexEdgeHighlight(podiumGeo), matStone));
    podium.position.set(0, podiumBaseY, 0);
    animGroup.add(podium);
    podiumGeo.dispose();

    // Perimeter podium pilasters (6 corners)
    const pilGeo = makeRoundedBox(0.36 * S, L.podiumH * 0.88, 0.36 * S, 0.06 * S, 1, 2.4);
    for (let pi = 0; pi < 6; pi++) {
        const ang = (pi * Math.PI) / 3;
        const px = Math.sin(ang) * (L.rPodium * 0.93);
        const pz = Math.cos(ang) * (L.rPodium * 0.93);
        const pil = makeMesh(`bk_podium_pilaster_${pi + 1}`, pilGeo, matMetal);
        pil.position.set(px, podiumBaseY + L.podiumH * 0.44, pz);
        pil.rotation.y = ang;
        animGroup.add(pil);
    }
    pilGeo.dispose();

    // 3 Reflecting Pools nested in the concave Y-bays (60, 180, 300 deg)
    const poolCopingGeo = makeRoundedBox(2.55 * S, 0.24 * S, 1.45 * S, 0.08 * S, 1, 2.4);
    const poolWaterGeo = makeRoundedBox(2.26 * S, 0.12 * S, 1.18 * S, 0.04 * S, 1, 2.4);
    for (let bi = 0; bi < 3; bi++) {
        const bayAng = Math.PI / 3 + (bi * 2 * Math.PI) / 3;
        const bx = Math.sin(bayAng) * (L.plinthW * 0.34);
        const bz = Math.cos(bayAng) * (L.plinthW * 0.34);
        const coping = makeMesh(`bk_reflecting_coping_${bi + 1}`, poolCopingGeo, matStone);
        coping.position.set(bx, podiumBaseY + 0.12 * S, bz);
        coping.rotation.y = bayAng;
        animGroup.add(coping);

        const water = makeMesh(`bk_reflecting_water_${bi + 1}`, poolWaterGeo, matWater, false);
        water.position.set(bx, podiumBaseY + 0.20 * S, bz);
        water.rotation.y = bayAng;
        animGroup.add(water);
    }
    poolCopingGeo.dispose();
    poolWaterGeo.dispose();

    // Grand Recessed Entry Portal (+Z) with Cantilevered Canopy & Struts
    const entryZ = L.rPodium * 0.94;
    const entryPortal = markNamedPart(makeMesh(
        'bk_entry_portal',
        makeRecessedPanel(2.35 * S, 1.45 * S, 0.62 * S, 0.24 * S, 0.40 * S, 0.05 * S),
        matDark
    ));
    entryPortal.position.set(0, podiumBaseY + 0.68 * S, entryZ);
    animGroup.add(entryPortal);

    const canopy = markNamedPart(makeMesh(
        'bk_entry_canopy',
        makeRoundedBox(2.85 * S, 0.14 * S, 1.35 * S, 0.05 * S, 1, 2.4),
        matMetal
    ));
    canopy.position.set(0, podiumBaseY + 1.32 * S, entryZ + 0.56 * S);
    animGroup.add(canopy);

    for (const sx of [-1, 1]) {
        const strut = makeStrutBetween(
            `bk_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.05 * S, podiumBaseY + 1.98 * S, entryZ - 0.18 * S],
            [sx * 1.05 * S, podiumBaseY + 1.34 * S, entryZ + 1.02 * S],
            [0.05 * S, 0.04 * S],
            matMetal,
            { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(strut);
    }

    // 512px Monument Signage Plaque
    const matPlaque = makeCanvasDecal('mat_bk_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BURJ KHALIFA', w * 0.5, h * 0.40, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('828M · DOWNTOWN LANDMARK', w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('bk_plaque_sign', plinth, matPlaque, [3.1 * S, 0.84 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    // 2. Central Hexagonal Structural Core
    const towerBaseY = podiumBaseY + L.podiumH - 0.06 * S;
    const coreH = L.towerH + L.pinnacleH * 0.35;
    const coreGeo = makeLatheProfile([
        [0, 0],
        [L.rCore, 0],
        [L.rCore * 0.88, coreH * 0.45],
        [L.rCore * 0.68, coreH * 0.82],
        [L.rCore * 0.52, coreH],
        [0, coreH]
    ], 6, null, 42);
    const coreMesh = markNamedPart(makeMesh('bk_central_core', bakeConvexEdgeHighlight(coreGeo), matGlass));
    coreMesh.position.set(0, towerBaseY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 3. Spiraling Stepped Y-Wings (Hymenocallis 3-Wing Setback Architecture)
    const WING_ANGLES = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
    const tierH = L.towerH / L.tierSegments;

    for (let t = 0; t < L.tierSegments; t++) {
        const yBot = towerBaseY + t * tierH - 0.03 * S;
        const segH = tierH + 0.06 * S;
        const yCenter = yBot + segH * 0.5;

        for (let wIdx = 0; wIdx < 3; wIdx++) {
            const ang = WING_ANGLES[wIdx];
            const spiralOrder = (t * 3 + wIdx) / (L.tierSegments * 3 + 1.2);
            const wingLen = L.baseWingLen * (1 - 0.68 * spiralOrder);
            const wingW = L.baseWingW * (1 - 0.46 * spiralOrder);
            const cornerR = Math.min(wingW * 0.42, segH * 0.32);

            const wingGeo = makeRoundedBox(wingW, segH, wingLen, cornerR, 2, 2.38);
            const wingMesh = makeMesh(`bk_wing_t${t + 1}_w${wIdx + 1}`, wingGeo, matGlass);
            const dist = L.rCore * (0.48 - 0.14 * (t / L.tierSegments)) + wingLen * 0.46;
            wingMesh.position.set(Math.sin(ang) * dist, yCenter, Math.cos(ang) * dist);
            wingMesh.rotation.y = ang;
            animGroup.add(wingMesh);
            wingGeo.dispose();

            // Vertical brushed-metal spine mullion fin along outer wing nose
            const finDist = dist + wingLen * 0.5 + 0.03 * S;
            const finGeo = makeRoundedBox(0.16 * S, segH - 0.10 * S, 0.22 * S, 0.04 * S, 1, 2.4);
            const finMesh = makeMesh(`bk_wing_fin_t${t + 1}_w${wIdx + 1}`, finGeo, matMetal);
            finMesh.position.set(Math.sin(ang) * finDist, yCenter, Math.cos(ang) * finDist);
            finMesh.rotation.y = ang;
            animGroup.add(finMesh);
            finGeo.dispose();

            // Setback cornice cap & localized night LED accent bar on alternating tiers
            const capGeo = makeRoundedBox(wingW + 0.08 * S, 0.14 * S, wingLen + 0.08 * S, 0.05 * S, 1, 2.4);
            const capMesh = makeMesh(`bk_wing_cap_t${t + 1}_w${wIdx + 1}`, capGeo, matMetal);
            capMesh.position.set(Math.sin(ang) * dist, yBot + segH - 0.04 * S, Math.cos(ang) * dist);
            capMesh.rotation.y = ang;
            animGroup.add(capMesh);
            capGeo.dispose();

            if (t % 2 === 0) {
                const ledGeo = makeRoundedBox(0.10 * S, segH * 0.62, 0.10 * S, 0.03 * S, 1, 2.4);
                const ledMesh = makeMesh(`bk_wing_led_t${t + 1}_w${wIdx + 1}`, ledGeo, matGlow, false);
                const ledDist = finDist + 0.08 * S;
                ledMesh.position.set(Math.sin(ang) * ledDist, yCenter, Math.cos(ang) * ledDist);
                ledMesh.rotation.y = ang;
                animGroup.add(ledMesh);
                ledGeo.dispose();
            }
        }
    }

    // 4. Mechanical Sky-Lobby Bands & Cantilevered Observation Deck ("At The Top")
    for (let mi = 1; mi <= 3; mi++) {
        const frac = mi * 0.24;
        const rBand = L.rCore * (1 - 0.36 * frac) + 0.22 * S;
        const bandGeo = makeLatheProfile([
            [0, 0], [rBand, 0], [rBand, 0.32 * S], [0, 0.32 * S]
        ], 6, null, 45);
        const bandMesh = makeMesh(`bk_mech_skylobby_${mi}`, bandGeo, matDark);
        bandMesh.position.set(0, towerBaseY + L.towerH * frac, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const deckY = towerBaseY + L.towerH * 0.64;
    const deckFloorGeo = makeLatheProfile([
        [0, 0], [L.rDeck * 0.78, 0], [L.rDeck, 0.26 * S], [L.rDeck, 0.44 * S], [0, 0.44 * S]
    ], 12, null, 35);
    const deckFloor = markNamedPart(makeMesh('bk_observation_deck', deckFloorGeo, matMetal));
    deckFloor.position.set(0, deckY, 0);
    animGroup.add(deckFloor);
    deckFloorGeo.dispose();

    const deckGlowGeo = makeLatheProfile([
        [0, 0], [L.rDeck + 0.05 * S, 0], [L.rDeck + 0.05 * S, 0.12 * S], [0, 0.12 * S]
    ], 12, null, 35);
    const deckGlow = makeMesh('bk_observation_ring', deckGlowGeo, matGlow, false);
    deckGlow.position.set(0, deckY + 0.30 * S, 0);
    animGroup.add(deckGlow);
    deckGlowGeo.dispose();

    // 5. Upper Telescopic Pinnacle, Helical Ribbon & Aviation Spire
    const pinnacleBaseY = towerBaseY + L.towerH - 0.04 * S;
    const pinStage1Geo = makeLatheProfile([
        [0, 0],
        [L.rCore * 0.66, 0],
        [L.rCore * 0.56, L.pinnacleH * 0.55],
        [0, L.pinnacleH * 0.55]
    ], 6, null, 40);
    const pinStage1 = markNamedPart(makeMesh('bk_pinnacle_stage1', bakeConvexEdgeHighlight(pinStage1Geo), matMetal));
    pinStage1.position.set(0, pinnacleBaseY, 0);
    animGroup.add(pinStage1);
    pinStage1Geo.dispose();

    const pinStage2Geo = makeLatheProfile([
        [0, 0],
        [L.rCore * 0.48, 0],
        [L.rSpireBase, L.pinnacleH * 0.52],
        [0, L.pinnacleH * 0.52]
    ], 12, null, 35);
    const pinStage2 = markNamedPart(makeMesh('bk_pinnacle_stage2', pinStage2Geo, matDark));
    pinStage2.position.set(0, pinnacleBaseY + L.pinnacleH * 0.50, 0);
    animGroup.add(pinStage2);
    pinStage2Geo.dispose();

    const spireBaseY = pinnacleBaseY + L.pinnacleH - 0.04 * S;
    const spireGeo = makeLatheProfile([
        [0, 0],
        [L.rSpireBase * 0.82, 0],
        [L.rSpireBase * 0.50, L.spireH * 0.35],
        [L.rSpireBase * 0.24, L.spireH * 0.78],
        [L.rSpireBase * 0.14, L.spireH],
        [0, L.spireH]
    ], 12, null, 35);
    const spire = markNamedPart(makeMesh('bk_telescopic_spire', spireGeo, matMetal));
    spire.position.set(0, spireBaseY, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    // 3 Spire Crown Stabilizer Fins
    const crownFinGeo = makeRoundedBox(0.14 * S, 1.45 * S, 0.36 * S, 0.04 * S, 1, 2.4);
    for (let fi = 0; fi < 3; fi++) {
        const ang = WING_ANGLES[fi];
        const fin = makeMesh(`bk_spire_crown_fin_${fi + 1}`, crownFinGeo, matMetal);
        fin.position.set(Math.sin(ang) * (L.rSpireBase * 0.85), spireBaseY + 0.55 * S, Math.cos(ang) * (L.rSpireBase * 0.85));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    crownFinGeo.dispose();

    // Helical Light Ribbon hugging the upper spire transition
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.rCore * 0.64) * (1 - 0.56 * t) + 0.06 * S,
        pinnacleBaseY + 0.25 * S,
        spireBaseY + L.spireH * 0.38,
        { turns: 1.75, samples: 28, thickness: 0.08 * S, width: 0.20 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('bk_spire_helical_ribbon', ribbonGeo, matGlow, false)));
    ribbonGeo.dispose();

    // Aviation Beacon at Spire Tip
    const beaconTipY = spireBaseY + L.spireH;
    const beacon = markNamedPart(makeMesh('bk_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false));
    beacon.position.set(0, beaconTipY + L.rBeacon * 0.55, 0);
    animGroup.add(beacon);

    // 6. Optional Promenade Floodlights & Reflecting Pool Fountain Jets
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.46 * S, 0.82 * S, 0.46 * S, 0.07 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`bk_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`bk_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        postGeo.dispose();
        lensGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.10 * S, 0.28 * S], [0.05 * S, 0.65 * S], [0, 0.65 * S]
        ], 8, null, 30);
        for (let bi = 0; bi < 3; bi++) {
            const bayAng = Math.PI / 3 + (bi * 2 * Math.PI) / 3;
            const jet = makeMesh(`bk_fountain_jet_${bi + 1}`, nozzleGeo, matGlow, false);
            jet.position.set(Math.sin(bayAng) * (L.plinthW * 0.34), podiumBaseY + 0.22 * S, Math.cos(bayAng) * (L.plinthW * 0.34));
            animGroup.add(jet);
        }
        nozzleGeo.dispose();
    }

    // 7. Standard Landmark Sockets & Tiered Analytical Colliders
    addSocket('front_entry', animGroup, [0, podiumBaseY, entryZ + 1.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, beaconTipY + L.rBeacon * 1.6, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_bk_podium', type: 'box', parentNode: animGroup,
        center: [0, (L.stepH + L.plinthH + L.podiumH) * 0.5, 0],
        halfExtents: [L.stepW * 0.5, (L.stepH + L.plinthH + L.podiumH) * 0.5, L.stepW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bk_tower_lower', type: 'box', parentNode: animGroup,
        center: [0, towerBaseY + L.towerH * 0.32, 0],
        halfExtents: [L.baseWingLen * 0.95, L.towerH * 0.32, L.baseWingLen * 0.95],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bk_tower_upper', type: 'box', parentNode: animGroup,
        center: [0, towerBaseY + L.towerH * 0.82 + L.pinnacleH * 0.5, 0],
        halfExtents: [L.rDeck, L.towerH * 0.18 + L.pinnacleH * 0.5, L.rDeck],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bk_spire', type: 'box', parentNode: animGroup,
        center: [0, spireBaseY + L.spireH * 0.5, 0],
        halfExtents: [L.rSpireBase * 1.1, L.spireH * 0.5, L.rSpireBase * 1.1],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'auto-bottom', rigMetrics: {}
    });
}