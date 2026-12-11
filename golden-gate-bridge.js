// Asset: golden_gate_bridge | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Iconic Art Deco suspension bridge landmark with twin stepped towers, catenary cables, truss deck, and coastal piers.
export const meta = {
    id: 'golden_gate_bridge',
    name: 'Golden Gate Suspension Bridge',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 22.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'bridge', 'suspension', 'art_deco', 'city', 'architecture'],
    region: ['north_america'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_orange', options: ['international_orange', 'bay_steel_blue', 'gilded_sunset'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 },
        hasLampPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'International Orange',
            values: { colorway: 'international_orange', accentColor: '', towerRatio: 1.0, spanRatio: 1.0, hasLampPosts: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bay Span',
            values: { colorway: 'international_orange', accentColor: '', towerRatio: 0.9, spanRatio: 0.88, hasLampPosts: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Strait Monument',
            values: { colorway: 'gilded_sunset', accentColor: '', towerRatio: 1.15, spanRatio: 1.12, hasLampPosts: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Bay Illumination',
            values: { colorway: 'international_orange', accentColor: '#FF9E2C', towerRatio: 1.05, spanRatio: 1.0, hasLampPosts: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Steel Mist Variant',
            values: { colorway: 'bay_steel_blue', accentColor: '#00E5FF', towerRatio: 1.1, spanRatio: 0.94, hasLampPosts: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['san_francisco_cable_car', 'bay_harbor_lighthouse', 'art_deco_toll_plaza', 'coastal_ferry_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_orange', 'bay_steel_blue', 'gilded_sunset'], 'international_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerRatio = clamp(options.towerRatio, 0.9, 1.15, 1.0);
    const spanRatio = clamp(options.spanRatio, 0.88, 1.12, 1.0);
    const hasLampPosts = options.hasLampPosts !== undefined ? Boolean(options.hasLampPosts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerRatio, spanRatio, hasLampPosts, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        international_orange: {
            steel: '#C8432B', steelDark: '#9A2E1C', cable: '#D65A3F',
            concrete: '#C8C2B8', asphalt: '#2E333B', water: '#255B78',
            trim: '#D4A24C', lamp: '#FF9E2C', beacon: '#FF3B30'
        },
        bay_steel_blue: {
            steel: '#4A6984', steelDark: '#30475E', cable: '#9FB3C4',
            concrete: '#D2D6DC', asphalt: '#2B3038', water: '#1E4663',
            trim: '#B8C4D0', lamp: '#00E5FF', beacon: '#FF5252'
        },
        gilded_sunset: {
            steel: '#B83B28', steelDark: '#7E2417', cable: '#D48A4C',
            concrete: '#D6C7B2', asphalt: '#31343C', water: '#2A4E6E',
            trim: '#E0AE52', lamp: '#FFBE42', beacon: '#FF453A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.international_orange;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const bridgeLen = 40.0 * S * spanRatio;
    const towerX = 10.6 * S * spanRatio;
    const deckW = 5.4 * S;
    const deckY = 7.6 * S;
    const towerLegZ = deckW * 0.5 + 0.62 * S;
    const waterH = 0.85 * S;
    const pierH = 3.6 * S;
    const towerBaseY = waterH + pierH - 0.14 * S;
    const towerH = 21.0 * S * towerRatio;
    const towerTopY = towerBaseY + towerH;

    const L = strictLayout({
        S, bridgeLen, towerX, deckW, deckY, towerLegZ,
        waterH, pierH, towerBaseY, towerH, towerTopY,
        waterD: 11.6 * S,
        anchorW: 4.2 * S,
        anchorH: 8.8 * S,
        anchorD: deckW + 3.2 * S,
        deckThick: 0.52 * S,
        trussH: 1.35 * S,
        rCable: 0.24 * S,
        rSuspender: 0.055 * S,
        rBeacon: 0.28 * S
    });

    const matSteel = makeMat('mat_ggb_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62,
        microTexture: true, microKind: 'panel_lines'
    });
    const matSteelDark = makeMat('mat_ggb_steel_dark', 'secondary_trim', {
        color: pal.steelDark, roughness: 0.48, metalness: 0.32, hdrMetalness: 0.58
    });
    const matCable = makeMat('mat_ggb_cable', 'metal_hardware', {
        color: pal.cable, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matConcrete = makeMat('mat_ggb_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02
    });
    const matAsphalt = makeMat('mat_ggb_asphalt', 'secondary_trim', {
        color: pal.asphalt, roughness: 0.84, metalness: 0.03
    });
    const matWater = makeMat('mat_ggb_water', 'glass_clear', {
        color: pal.water, roughness: 0.14, metalness: 0.16, surfaceFinish: 'glossy'
    });
    const matTrim = makeMat('mat_ggb_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLamp = makeMat('mat_ggb_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_ggb_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_orange;
        const g = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_ggb_steel) matByName.mat_ggb_steel.color.set(p.steel);
        if (matByName.mat_ggb_steel_dark) matByName.mat_ggb_steel_dark.color.set(p.steelDark);
        if (matByName.mat_ggb_cable) matByName.mat_ggb_cable.color.set(p.cable);
        if (matByName.mat_ggb_concrete) matByName.mat_ggb_concrete.color.set(p.concrete);
        if (matByName.mat_ggb_water) matByName.mat_ggb_water.color.set(p.water);
        if (matByName.mat_ggb_trim) matByName.mat_ggb_trim.color.set(p.trim);
        if (matByName.mat_ggb_lamp) {
            matByName.mat_ggb_lamp.color.set(g);
            setDayEmissive(matByName.mat_ggb_lamp, g, 0.28);
            setNightEmissive(matByName.mat_ggb_lamp, g, 1.65);
        }
        if (matByName.mat_ggb_beacon) {
            matByName.mat_ggb_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_ggb_beacon, p.beacon, 0.42);
            setNightEmissive(matByName.mat_ggb_beacon, p.beacon, 1.85);
        }
    });

    // 1. Bay Water Diorama Plinth & Coastal Concrete Anchorages
    const waterPlinth = markNamedPart(makeMesh(
        'bridge_bay_water_plinth',
        makeRoundedBox(L.bridgeLen + 3.2 * S, L.waterH, L.waterD, 0.18 * S, 2, 2.4),
        matWater
    ));
    waterPlinth.position.set(0, L.waterH * 0.5, 0);
    animGroup.add(waterPlinth);

    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.anchorW, L.anchorH, L.anchorD, 0.16 * S, 2, 2.5, 0.94));
    const anchorCapGeo = makeRoundedBox(L.anchorW + 0.36 * S, 0.44 * S, L.anchorD + 0.36 * S, 0.08 * S, 1, 2.5);
    const pylonGeo = makeRoundedBox(1.15 * S, 2.6 * S, 1.25 * S, 0.10 * S, 1, 2.5, 0.88);
    const portalGeo = makeRecessedPanel(1.8 * S, 2.2 * S, 0.52 * S, 0.24 * S, 0.30 * S, 0.05 * S);

    for (const [sideTag, sx] of [['w', -1], ['e', 1]]) {
        const ax = sx * (L.bridgeLen * 0.5 - L.anchorW * 0.36);
        const anchor = markNamedPart(makeMesh(`bridge_anchorage_${sideTag}`, anchorGeo, matConcrete));
        anchor.position.set(ax, L.waterH + L.anchorH * 0.5 - 0.12 * S, 0);
        animGroup.add(anchor);

        const cap = makeMesh(`bridge_anchorage_cap_${sideTag}`, anchorCapGeo, matConcrete);
        cap.position.set(ax, L.waterH + L.anchorH - 0.18 * S, 0);
        animGroup.add(cap);

        for (const [zTag, sz] of [['n', -1], ['s', 1]]) {
            const pylon = makeMesh(`bridge_anchor_pylon_${sideTag}_${zTag}`, pylonGeo, matConcrete);
            pylon.position.set(ax - sx * 0.6 * S, L.waterH + L.anchorH + 1.15 * S, sz * (L.towerLegZ));
            animGroup.add(pylon);
        }

        const portal = makeMesh(`bridge_anchor_portal_${sideTag}`, portalGeo, matConcrete);
        portal.position.set(ax, L.waterH + 2.8 * S, L.anchorD * 0.5 + 0.04 * S);
        animGroup.add(portal);
    }
    anchorGeo.dispose(); anchorCapGeo.dispose(); pylonGeo.dispose(); portalGeo.dispose();

    // 2. Roadway Deck, Sidewalks, Under-Deck Stiffening Trusses & Guardrails
    const roadSpan = L.bridgeLen - L.anchorW * 0.45;
    const deckRoad = markNamedPart(makeMesh(
        'bridge_roadway_deck',
        makeRoundedBox(roadSpan, L.deckThick, L.deckW, 0.08 * S, 1, 2.5),
        matAsphalt
    ));
    deckRoad.position.set(0, L.deckY, 0);
    animGroup.add(deckRoad);

    const matRoadLines = makeCanvasDecal('mat_ggb_road_lines', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B638';
        ctx2d.fillRect(0, h * 0.455, w, h * 0.032);
        ctx2d.fillRect(0, h * 0.513, w, h * 0.032);
        ctx2d.fillStyle = '#F2F4F8';
        for (let i = 0; i < 16; i++) {
            const rx = i * (w / 16) + 8;
            ctx2d.fillRect(rx, h * 0.24, (w / 16) * 0.52, h * 0.028);
            ctx2d.fillRect(rx, h * 0.732, (w / 16) * 0.52, h * 0.028);
        }
    }, { width: 512, height: 128 });
    mountSurfaceDecal('bridge_road_markings', deckRoad, matRoadLines, [roadSpan * 0.94, L.deckW * 0.78], {
        face: '+y', surfaceOffset: 0.018 * S, parent: animGroup
    });

    const walkGeo = makeRoundedBox(roadSpan - 0.12 * S, 0.24 * S, 0.62 * S, 0.05 * S, 1, 2.5);
    const girderTopGeo = makeRoundedBox(roadSpan - 0.08 * S, 0.34 * S, 0.32 * S, 0.05 * S, 1, 2.5);
    const girderBotGeo = makeRoundedBox(roadSpan - 0.16 * S, 0.28 * S, 0.28 * S, 0.05 * S, 1, 2.5);
    const railGeo = makeRoundedBox(roadSpan - 0.16 * S, 0.16 * S, 0.14 * S, 0.04 * S, 1, 2.5);
    for (const [zTag, sz] of [['n', -1], ['s', 1]]) {
        const walk = makeMesh(`bridge_sidewalk_${zTag}`, walkGeo, matConcrete);
        walk.position.set(0, L.deckY + L.deckThick * 0.5 + 0.08 * S, sz * (L.deckW * 0.5 - 0.34 * S));
        animGroup.add(walk);

        const gTop = markNamedPart(makeMesh(`bridge_truss_chord_top_${zTag}`, girderTopGeo, matSteel));
        gTop.position.set(0, L.deckY - 0.08 * S, sz * (L.deckW * 0.5 + 0.10 * S));
        animGroup.add(gTop);

        const gBot = makeMesh(`bridge_truss_chord_bot_${zTag}`, girderBotGeo, matSteelDark);
        gBot.position.set(0, L.deckY - L.trussH, sz * (L.deckW * 0.5 + 0.08 * S));
        animGroup.add(gBot);

        const rail = makeMesh(`bridge_guardrail_${zTag}`, railGeo, matSteel);
        rail.position.set(0, L.deckY + L.deckThick * 0.5 + 0.68 * S, sz * (L.deckW * 0.5 + 0.06 * S));
        animGroup.add(rail);
    }
    walkGeo.dispose(); girderTopGeo.dispose(); girderBotGeo.dispose(); railGeo.dispose();

    const underBeamGeo = makeRoundedBox(0.36 * S, L.trussH - 0.16 * S, L.deckW + 0.26 * S, 0.04 * S, 1, 2.4);
    for (let bi = -4; bi <= 4; bi++) {
        const bx = bi * (roadSpan / 10);
        const beam = makeMesh(`bridge_under_crossbeam_${bi + 5}`, underBeamGeo, matSteelDark);
        beam.position.set(bx, L.deckY - L.trussH * 0.52, 0);
        animGroup.add(beam);
    }
    underBeamGeo.dispose();

    // 3. Twin Stepped Art Deco Towers, Piers & Commemorative Plaque
    const pierFenderGeo = makeRoundedBox(3.8 * S, 1.35 * S, L.deckW + 5.2 * S, 0.18 * S, 2, 2.4);
    const pierBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.1 * S, L.pierH, L.deckW + 4.1 * S, 0.14 * S, 2, 2.5, 0.94));
    const pierCollarGeo = makeRoundedBox(3.38 * S, 0.42 * S, L.deckW + 4.38 * S, 0.08 * S, 1, 2.5);
    const saddleGeo = makeRoundedBox(1.18 * S, 0.62 * S, 0.96 * S, 0.10 * S, 1, 2.5);
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const beaconStemGeo = new THREE.CylinderGeometry(0.08 * S, 0.11 * S, 0.55 * S, 8);

    const tierFracs = [
        { hFrac: 0.28, w: 1.56 * S, d: 1.44 * S },
        { hFrac: 0.26, w: 1.34 * S, d: 1.24 * S },
        { hFrac: 0.24, w: 1.12 * S, d: 1.04 * S },
        { hFrac: 0.22, w: 0.92 * S, d: 0.86 * S }
    ];
    let westPierRef = null;

    for (const [sideTag, sx] of [['w', -1], ['e', 1]]) {
        const tx = sx * L.towerX;

        const fender = makeMesh(`bridge_pier_fender_${sideTag}`, pierFenderGeo, matConcrete);
        fender.position.set(tx, L.waterH + 0.58 * S, 0);
        animGroup.add(fender);

        const pier = markNamedPart(makeMesh(`bridge_tower_pier_${sideTag}`, pierBodyGeo, matConcrete));
        pier.position.set(tx, L.waterH + L.pierH * 0.5 - 0.10 * S, 0);
        animGroup.add(pier);
        if (sideTag === 'w') westPierRef = pier;

        const collar = makeMesh(`bridge_pier_collar_${sideTag}`, pierCollarGeo, matConcrete);
        collar.position.set(tx, L.waterH + L.pierH - 0.18 * S, 0);
        animGroup.add(collar);

        for (const [zTag, sz] of [['n', -1], ['s', 1]]) {
            const tz = sz * L.towerLegZ;
            let curY = L.towerBaseY;
            for (let ti = 0; ti < tierFracs.length; ti++) {
                const tf = tierFracs[ti];
                const th = L.towerH * tf.hFrac + 0.12 * S;
                const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(tf.w, th, tf.d, 0.08 * S, 1, 2.5, 0.95));
                const legMesh = markNamedPart(makeMesh(`bridge_tower_${sideTag}_leg_${zTag}_t${ti + 1}`, legGeo, matSteel));
                legMesh.position.set(tx, curY + th * 0.5 - 0.06 * S, tz);
                animGroup.add(legMesh);
                legGeo.dispose();

                const ribGeo = makeRoundedBox(tf.w * 0.34, th - 0.18 * S, tf.d + 0.16 * S, 0.04 * S, 1, 2.5);
                const ribMesh = makeMesh(`bridge_tower_${sideTag}_rib_${zTag}_t${ti + 1}`, ribGeo, matSteelDark);
                ribMesh.position.set(tx, curY + th * 0.5 - 0.06 * S, tz);
                animGroup.add(ribMesh);
                ribGeo.dispose();

                curY += L.towerH * tf.hFrac;
            }

            const saddle = markNamedPart(makeMesh(`bridge_cable_saddle_${sideTag}_${zTag}`, saddleGeo, matSteelDark));
            saddle.position.set(tx, L.towerTopY + 0.24 * S, tz);
            animGroup.add(saddle);

            const stem = makeMesh(`bridge_beacon_stem_${sideTag}_${zTag}`, beaconStemGeo, matTrim);
            stem.position.set(tx, L.towerTopY + 0.72 * S, tz);
            animGroup.add(stem);

            const beacon = makeMesh(`bridge_aviation_beacon_${sideTag}_${zTag}`, beaconGeo, matBeacon, false);
            beacon.position.set(tx, L.towerTopY + 1.08 * S, tz);
            animGroup.add(beacon);
        }

        // Art Deco horizontal cross-struts (1 below deck + 4 above deck)
        const strutYs = [
            L.deckY - L.trussH - 0.45 * S,
            L.towerBaseY + L.towerH * 0.36,
            L.towerBaseY + L.towerH * 0.58,
            L.towerBaseY + L.towerH * 0.79,
            L.towerTopY - 0.62 * S
        ];
        for (let si = 0; si < strutYs.length; si++) {
            const sw = (si === 0 ? 1.05 : 0.88 - si * 0.07) * S;
            const sh = (si === 0 ? 0.95 : 1.08 - si * 0.06) * S;
            const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, L.towerLegZ * 2 - 0.45 * S, 0.07 * S, 1, 2.5));
            const strut = markNamedPart(makeMesh(`bridge_tower_${sideTag}_strut_${si + 1}`, strutGeo, matSteel));
            strut.position.set(tx, strutYs[si], 0);
            animGroup.add(strut);
            strutGeo.dispose();

            const trimGeo = makeRoundedBox(sw + 0.14 * S, 0.16 * S, L.towerLegZ * 2 - 0.75 * S, 0.03 * S, 1, 2.5);
            const trimBar = makeMesh(`bridge_tower_${sideTag}_strut_trim_${si + 1}`, trimGeo, matSteelDark);
            trimBar.position.set(tx, strutYs[si] + sh * 0.36, 0);
            animGroup.add(trimBar);
            trimGeo.dispose();
        }
    }
    pierFenderGeo.dispose(); pierBodyGeo.dispose(); pierCollarGeo.dispose();
    saddleGeo.dispose(); beaconGeo.dispose(); beaconStemGeo.dispose();

    // 512px Art Deco Landmark Plaque on West Pier (+Z face)
    if (westPierRef) {
        const matPlaque = makeCanvasDecal('mat_ggb_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#20242C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = pal.trim;
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('GOLDEN GATE', w * 0.5, h * 0.46, w - 72);
            ctx2d.fillStyle = lampHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('EST. 1937 · SAN FRANCISCO', w * 0.5, h * 0.76, w - 84);
        }, { width: 512, height: 192, dayEmissive: lampHex, dayEmissiveIntensity: 0.22, nightEmissive: lampHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('bridge_landmark_plaque', westPierRef, matPlaque, [2.4 * S, 0.90 * S], {
            face: '+z', offsetUV: [0, 0.18 * S], surfaceOffset: 0.022 * S, parent: animGroup
        });
    }

    // 4. Sweeping Catenary Suspension Cables & Vertical Suspender Ropes
    const anchorX = L.bridgeLen * 0.5 - L.anchorW * 0.32;
    const anchorCableY = L.waterH + L.anchorH + 0.35 * S;
    const saddleY = L.towerTopY + 0.30 * S;
    const midSagY = L.deckY + 1.55 * S;

    const evalCableY = (x) => {
        const ax = Math.abs(x);
        if (ax <= L.towerX) {
            const u = ax / L.towerX;
            return midSagY + (saddleY - midSagY) * (u * u);
        }
        const sideLen = Math.max(0.1, anchorX - L.towerX);
        const u = clamp((ax - L.towerX) / sideLen, 0, 1, 0);
        return saddleY - (saddleY - anchorCableY) * Math.pow(u, 0.84);
    };

    for (const [zTag, sz] of [['n', -1], ['s', 1]]) {
        const cz = sz * L.towerLegZ;
        const pts = [];
        const samples = 36;
        for (let i = 0; i <= samples; i++) {
            const x = -anchorX + (2 * anchorX * i) / samples;
            pts.push([x, evalCableY(x), cz]);
        }
        const cableGeo = makeTaperedTube(pts, L.rCable, { tubularSeg: 42, radialSeg: 8, capEnds: true });
        animGroup.add(markNamedPart(makeMesh(`bridge_main_cable_${zTag}`, cableGeo, matCable)));
        cableGeo.dispose();

        // Center-span vertical suspenders (7 stations)
        for (let i = -3; i <= 3; i++) {
            const sx = i * (L.towerX * 0.25);
            const topY = evalCableY(sx);
            makeStrutBetween(
                `bridge_suspender_mid_${zTag}_${i + 4}`,
                [sx, topY, cz],
                [sx, L.deckY - 0.08 * S, sz * (L.deckW * 0.5 + 0.12 * S)],
                L.rSuspender, matCable,
                { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
            );
        }

        // Side-span vertical suspenders (2 stations per side)
        for (const [sideTag, sgn] of [['w', -1], ['e', 1]]) {
            for (let k = 1; k <= 2; k++) {
                const frac = k / 3;
                const sx = sgn * (L.towerX + (anchorX - L.towerX) * frac);
                const topY = evalCableY(sx);
                makeStrutBetween(
                    `bridge_suspender_${sideTag}_${zTag}_${k}`,
                    [sx, topY, cz],
                    [sx, L.deckY - 0.08 * S, sz * (L.deckW * 0.5 + 0.12 * S)],
                    L.rSuspender, matCable,
                    { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    // 5. Hero Asymmetry: West Pier Foghorn Navigation House & East Anchorage Maritime Mast
    if (westPierRef) {
        const fogHouse = markNamedPart(makeMesh(
            'bridge_west_foghorn_house',
            makeRoundedBox(1.55 * S, 1.35 * S, 1.35 * S, 0.08 * S, 1, 2.5),
            matConcrete
        ));
        placeOnPlinth(fogHouse, westPierRef, { xRatio: -0.22, zRatio: 0.72, margin: 0.18 * S, embed: 0.05 * S });
        animGroup.add(fogHouse);

        const fogRoof = makeMesh(
            'bridge_west_foghorn_roof',
            makeRoundedBox(1.75 * S, 0.28 * S, 1.55 * S, 0.06 * S, 1, 2.5),
            matSteel
        );
        fogRoof.position.set(fogHouse.position.x, fogHouse.position.y + 0.78 * S, fogHouse.position.z);
        animGroup.add(fogRoof);

        const fogLantern = makeMesh('bridge_west_foghorn_lantern', new THREE.SphereGeometry(0.24 * S, 8, 6), matLamp, false);
        fogLantern.position.set(fogHouse.position.x, fogHouse.position.y + 1.12 * S, fogHouse.position.z);
        animGroup.add(fogLantern);
    }

    const mastX = L.bridgeLen * 0.5 - L.anchorW * 0.42;
    const mastPole = makeMesh('bridge_east_maritime_mast', new THREE.CylinderGeometry(0.08 * S, 0.12 * S, 3.4 * S, 8), matTrim);
    mastPole.position.set(mastX, L.waterH + L.anchorH + 1.55 * S, L.towerLegZ + 0.32 * S);
    animGroup.add(mastPole);
    const mastLight = makeMesh('bridge_east_mast_beacon', new THREE.SphereGeometry(0.20 * S, 8, 6), matBeacon, false);
    mastLight.position.set(mastX, L.waterH + L.anchorH + 3.30 * S, L.towerLegZ + 0.32 * S);
    animGroup.add(mastLight);

    // 6. Optional Structure: Art Deco Roadway Lamp Posts & Tower Uplights
    if (hasLampPosts) {
        const poleGeo = new THREE.CylinderGeometry(0.06 * S, 0.09 * S, 1.95 * S, 6);
        const globeGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        const lampXs = [-L.towerX * 1.42, -L.towerX * 0.56, 0, L.towerX * 0.56, L.towerX * 1.42];
        for (let li = 0; li < lampXs.length; li++) {
            const lx = lampXs[li];
            for (const [zTag, sz] of [['n', -1], ['s', 1]]) {
                const lz = sz * (L.deckW * 0.5 - 0.18 * S);
                const pole = makeMesh(`bridge_lamp_pole_${zTag}_${li + 1}`, poleGeo, matSteelDark);
                pole.position.set(lx, L.deckY + L.deckThick * 0.5 + 0.96 * S, lz);
                animGroup.add(pole);

                const globe = makeMesh(`bridge_lamp_globe_${zTag}_${li + 1}`, globeGeo, matLamp, false);
                globe.position.set(lx, L.deckY + L.deckThick * 0.5 + 1.98 * S, lz);
                animGroup.add(globe);
            }
        }
        poleGeo.dispose(); globeGeo.dispose();

        const floodGeo = makeRoundedBox(0.44 * S, 0.52 * S, 0.44 * S, 0.06 * S, 1, 2.5);
        const floodLensGeo = new THREE.SphereGeometry(0.17 * S, 8, 6);
        for (const [sideTag, sx] of [['w', -1], ['e', 1]]) {
            for (const [zTag, sz] of [['n', -1], ['s', 1]]) {
                const fx = sx * (L.towerX - 1.15 * S);
                const fz = sz * (L.towerLegZ + 0.92 * S);
                const housing = makeMesh(`bridge_uplight_${sideTag}_${zTag}`, floodGeo, matSteelDark);
                housing.position.set(fx, L.waterH + L.pierH + 0.16 * S, fz);
                animGroup.add(housing);
                const lens = makeMesh(`bridge_uplight_lens_${sideTag}_${zTag}`, floodLensGeo, matLamp, false);
                lens.position.set(fx, L.waterH + L.pierH + 0.46 * S, fz);
                animGroup.add(lens);
            }
        }
        floodGeo.dispose(); floodLensGeo.dispose();
    }

    // 7. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY + L.deckThick * 0.5, L.deckW * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });
    addSocket('roof_mount', animGroup, [-L.towerX, L.towerTopY + 1.42 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_beacon_e', animGroup, [L.towerX, L.towerTopY + 1.42 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(waterPlinth, { name: 'col_bridge_bay_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY - 0.35 * S, 0],
        halfExtents: [L.bridgeLen * 0.5, 1.15 * S, L.deckW * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_west',
        type: 'box',
        parentNode: animGroup,
        center: [-L.towerX, L.towerBaseY + L.towerH * 0.5, 0],
        halfExtents: [1.2 * S, L.towerH * 0.52, L.towerLegZ + 0.9 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_east',
        type: 'box',
        parentNode: animGroup,
        center: [L.towerX, L.towerBaseY + L.towerH * 0.5, 0],
        halfExtents: [1.2 * S, L.towerH * 0.52, L.towerLegZ + 0.9 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading,
        alignMode: 'auto-bottom', rigMetrics: {}
    });
}