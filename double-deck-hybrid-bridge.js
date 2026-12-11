// Asset: double_deck_hybrid_bridge | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D world landmark: double-deck hybrid suspension & cable-stayed bridge (upper highway + lower rail truss)
// Twin tapered H-frame pylons, parabolic main cables, radiating fan stays, marine caisson piers, asymmetric harbor control tower.

export const meta = {
    id: 'double_deck_hybrid_bridge',
    name: 'Double-Deck Suspension Cable-Stayed Bridge',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 21.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'bridge', 'suspension', 'cable_stayed', 'double_deck', 'infrastructure', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_steel', options: ['vermilion_steel', 'ivory_harbor', 'slate_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        stayPairs: { type: 'integer', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Vermilion Bay Hybrid Span',
            values: { colorway: 'vermilion_steel', accentColor: '', spireRatio: 1.0, stayPairs: 5, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Harbor Crossing',
            values: { colorway: 'ivory_harbor', accentColor: '', spireRatio: 0.92, stayPairs: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Mega-Span Landmark',
            values: { colorway: 'vermilion_steel', accentColor: '', spireRatio: 1.12, stayPairs: 6, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Cyber Harbor Night Span',
            values: { colorway: 'slate_cyber', accentColor: '#00E5FF', spireRatio: 1.04, stayPairs: 5, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ivory Cable-Stayed Spire',
            values: { colorway: 'ivory_harbor', accentColor: '#FF9E2C', spireRatio: 1.08, stayPairs: 4, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_control_lighthouse', 'elevated_metro_viaduct', 'coastal_cargo_port_crane', 'urban_highway_toll_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_steel', 'ivory_harbor', 'slate_cyber'], 'vermilion_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.92, 1.12, 1.0);
    const stayPairs = clampInt(options.stayPairs, 3, 6, 5);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, stayPairs, hasFloodlights, nightMode, scale: S });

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
        vermilion_steel: {
            tower: '#C84630',
            truss: '#8A3224',
            concrete: '#B6BDC4',
            caisson: '#7A828E',
            cable: '#B8C4D0',
            asphalt: '#2E333B',
            brass: '#D4A24C',
            glow: '#FF9E2C',
            navGreen: '#34E89E',
            navRed: '#FF3B5C'
        },
        ivory_harbor: {
            tower: '#E6E3DC',
            truss: '#5A6B7C',
            concrete: '#A6B0BA',
            caisson: '#6E7784',
            cable: '#C8D2DC',
            asphalt: '#2C3138',
            brass: '#C9A45C',
            glow: '#00E5FF',
            navGreen: '#34E89E',
            navRed: '#FF4D6D'
        },
        slate_cyber: {
            tower: '#3B4350',
            truss: '#2A303B',
            concrete: '#697280',
            caisson: '#464E5A',
            cable: '#9AA8B8',
            asphalt: '#22262E',
            brass: '#D4A24C',
            glow: '#00E5FF',
            navGreen: '#00F5B8',
            navRed: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.35;
    const totalSpan = 40.0 * S;
    const halfSpan = totalSpan * 0.5;
    const towerX = 9.8 * S;
    const abutX = 18.8 * S;
    const lowerDeckY = 7.4 * S;
    const upperDeckY = 10.6 * S;
    const towerTopY = 25.4 * S * spireRatio;
    const spireH = 2.8 * S * spireRatio;

    const L = strictLayout({
        S,
        smooth,
        totalSpan,
        halfSpan,
        towerX,
        abutX,
        caissonW: 5.4 * S,
        caissonH: 1.8 * S,
        caissonD: 11.2 * S,
        pierCapW: 4.5 * S,
        pierCapH: 1.6 * S,
        pierCapD: 9.8 * S,
        caissonTopY: 3.35 * S,
        lowerDeckY,
        lowerDeckH: 0.58 * S,
        lowerDeckD: 5.6 * S,
        upperDeckY,
        upperDeckH: 0.64 * S,
        upperDeckD: 6.8 * S,
        trussZ: 2.58 * S,
        legBaseZ: 3.62 * S,
        legTopZ: 2.88 * S,
        legW: 1.55 * S,
        legD: 1.38 * S,
        towerTopY,
        spireH,
        saddleY: towerTopY + 0.52 * S,
        cableMidY: upperDeckY + 1.55 * S,
        abutW: 3.6 * S,
        abutD: 8.4 * S,
        rCable: 0.24 * S,
        rStay: 0.085 * S,
        rHanger: 0.075 * S,
        rTruss: 0.145 * S,
        rBeacon: 0.28 * S,
        rLamp: 0.16 * S,
        stayPairs,
        hasFloodlights
    });

    const matTower = makeMat('mat_bridge_tower', 'primary_surface', {
        color: pal.tower, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.52,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matTruss = makeMat('mat_bridge_truss', 'secondary_trim', {
        color: pal.truss, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.62
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45
    });
    const matCaisson = makeMat('mat_bridge_caisson', 'stone_mineral', {
        color: pal.caisson, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.55
    });
    const matCable = makeMat('mat_bridge_cable', 'metal_hardware', {
        color: pal.cable, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.38
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matLane = makeMat('mat_bridge_lane', 'secondary_trim', {
        color: '#F4F2EA', roughness: 0.68, metalness: 0.02
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });
    const matNavRed = makeMat('mat_bridge_nav_red', 'emissive_core', {
        color: pal.navRed, roughness: 0.14, metalness: 0.08,
        emissive: pal.navRed, emissiveIntensity: nightMode ? 1.7 : 0.45,
        dayEmissive: pal.navRed, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.navRed, nightEmissiveIntensity: 1.7
    });
    const matNavGreen = makeMat('mat_bridge_nav_green', 'emissive_core', {
        color: pal.navGreen, roughness: 0.14, metalness: 0.08,
        emissive: pal.navGreen, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.navGreen, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.navGreen, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_tower) matByName.mat_bridge_tower.color.set(p.tower);
        if (matByName.mat_bridge_truss) matByName.mat_bridge_truss.color.set(p.truss);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_bridge_caisson) matByName.mat_bridge_caisson.color.set(p.caisson);
        if (matByName.mat_bridge_cable) matByName.mat_bridge_cable.color.set(p.cable);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.32);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.6);
        }
        if (matByName.mat_bridge_nav_red) {
            matByName.mat_bridge_nav_red.color.set(p.navRed);
            setDayEmissive(matByName.mat_bridge_nav_red, p.navRed, 0.45);
            setNightEmissive(matByName.mat_bridge_nav_red, p.navRed, 1.7);
        }
        if (matByName.mat_bridge_nav_green) {
            matByName.mat_bridge_nav_green.color.set(p.navGreen);
            setDayEmissive(matByName.mat_bridge_nav_green, p.navGreen, 0.35);
            setNightEmissive(matByName.mat_bridge_nav_green, p.navGreen, 1.55);
        }
    });

    // ---- 1. Marine Caisson Piers & Cutwater Prows ----
    const caissonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caissonW, L.caissonH, L.caissonD, 0.22 * S, 2, L.smooth));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.16 * S, 2, L.smooth, 0.94));
    const cutwaterPts = [
        [-L.caissonW * 0.44, 0],
        [L.caissonW * 0.44, 0],
        [0, 1.85 * S]
    ];
    const cutwaterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutwaterPts, L.caissonH - 0.18 * S, 0.08 * S, { axis: 'y', bevelSegments: 2 }));

    const caissonRefs = [];
    const pierCapRefs = [];
    for (const [ti, sx] of [-1, 1].entries()) {
        const tag = sx < 0 ? 'l' : 'r';
        const tx = sx * L.towerX;

        const caisson = markNamedPart(makeMesh(`bridge_caisson_${tag}`, caissonBaseGeo, matCaisson));
        caisson.position.set(tx, L.caissonH * 0.5, 0);
        animGroup.add(caisson);
        caissonRefs.push(caisson);

        const pierCap = markNamedPart(makeMesh(`bridge_pier_cap_${tag}`, pierCapGeo, matConcrete));
        pierCap.position.set(tx, L.caissonH + L.pierCapH * 0.5 - 0.05 * S, 0);
        animGroup.add(pierCap);
        pierCapRefs.push(pierCap);

        for (const sz of [-1, 1]) {
            const prow = makeMesh(`bridge_cutwater_${tag}_${sz > 0 ? 'f' : 'b'}`, cutwaterGeo, matCaisson);
            prow.position.set(tx, (L.caissonH - 0.18 * S) * 0.5, sz * (L.caissonD * 0.5 - 0.12 * S));
            prow.rotation.y = sz > 0 ? 0 : Math.PI;
            animGroup.add(prow);
        }
    }
    caissonBaseGeo.dispose();
    pierCapGeo.dispose();
    cutwaterGeo.dispose();

    // ---- 2. Concrete Anchorage Abutments & Recessed Inspection Portals ----
    const abutBaseH = L.upperDeckY - 0.08 * S;
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW, abutBaseH, L.abutD, 0.18 * S, 2, L.smooth, 0.92));
    const abutPlinthGeo = makeRoundedBox(L.abutW + 0.65 * S, 1.45 * S, L.abutD + 0.65 * S, 0.14 * S, 1, L.smooth);
    const abutPortalGeo = makeRecessedPanel(1.85 * S, 2.35 * S, 0.56 * S, 0.24 * S, 0.36 * S, 0.05 * S);
    const anchorBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.85 * S, 1.55 * S, 1.25 * S, 0.12 * S, 2, L.smooth, 0.88));

    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const ax = sx * L.abutX;

        const abutPlinth = makeMesh(`bridge_abut_plinth_${tag}`, abutPlinthGeo, matCaisson);
        abutPlinth.position.set(ax, 0.725 * S, 0);
        animGroup.add(abutPlinth);

        const abut = markNamedPart(makeMesh(`bridge_abutment_${tag}`, abutGeo, matConcrete));
        abut.position.set(ax, abutBaseH * 0.5, 0);
        animGroup.add(abut);

        const portal = makeMesh(`bridge_abut_portal_${tag}`, abutPortalGeo, matCaisson);
        portal.position.set(ax, 2.65 * S, L.abutD * 0.5 - 0.04 * S);
        animGroup.add(portal);

        for (const sz of [-1, 1]) {
            const saddle = makeMesh(`bridge_anchor_block_${tag}_${sz > 0 ? 'f' : 'b'}`, anchorBlockGeo, matTruss);
            saddle.position.set(ax - sx * 0.42 * S, L.upperDeckY + 0.52 * S, sz * L.legTopZ);
            animGroup.add(saddle);
        }
    }
    abutGeo.dispose();
    abutPlinthGeo.dispose();
    abutPortalGeo.dispose();
    anchorBlockGeo.dispose();

    // ---- 3. Double-Deck Superstructure (Lower Rail Deck + Upper Highway Deck) ----
    const lowerDeck = markNamedPart(makeMesh(
        'bridge_lower_deck_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalSpan, L.lowerDeckH, L.lowerDeckD, 0.10 * S, 1, L.smooth)),
        matTruss
    ));
    lowerDeck.position.set(0, L.lowerDeckY, 0);
    animGroup.add(lowerDeck);

    // Dual rail beds + 4 gleaming steel rails on lower deck
    const railBedGeo = makeRoundedBox(L.totalSpan - 0.24 * S, 0.12 * S, 1.55 * S, 0.04 * S, 1, L.smooth);
    const railGeo = makeRoundedBox(L.totalSpan - 0.18 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, L.smooth);
    for (const [ti, tz] of [-1.25 * S, 1.25 * S].entries()) {
        const bed = makeMesh(`bridge_rail_bed_${ti + 1}`, railBedGeo, matCaisson);
        bed.position.set(0, L.lowerDeckY + L.lowerDeckH * 0.5 + 0.04 * S, tz);
        animGroup.add(bed);
        for (const rz of [-0.48 * S, 0.48 * S]) {
            const rail = makeMesh(`bridge_steel_rail_${ti + 1}_${rz > 0 ? 'f' : 'b'}`, railGeo, matCable);
            rail.position.set(0, L.lowerDeckY + L.lowerDeckH * 0.5 + 0.14 * S, tz + rz);
            animGroup.add(rail);
        }
    }
    railBedGeo.dispose();
    railGeo.dispose();

    // Upper Highway Deck + Asphalt + Median + Guardrails + Lane Markings
    const upperDeck = markNamedPart(makeMesh(
        'bridge_upper_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalSpan, L.upperDeckH, L.upperDeckD, 0.12 * S, 2, L.smooth)),
        matConcrete
    ));
    upperDeck.position.set(0, L.upperDeckY, 0);
    animGroup.add(upperDeck);

    const asphaltY = L.upperDeckY + L.upperDeckH * 0.5 + 0.04 * S;
    const asphalt = markNamedPart(makeMesh(
        'bridge_upper_asphalt',
        makeRoundedBox(L.totalSpan - 0.28 * S, 0.12 * S, L.upperDeckD - 1.15 * S, 0.03 * S, 1, L.smooth),
        matAsphalt
    ));
    asphalt.position.set(0, asphaltY, 0);
    animGroup.add(asphalt);

    const median = markNamedPart(makeMesh(
        'bridge_highway_median',
        makeRoundedBox(L.totalSpan - 0.40 * S, 0.44 * S, 0.38 * S, 0.06 * S, 1, L.smooth, 0.78),
        matConcrete
    ));
    median.position.set(0, asphaltY + 0.24 * S, 0);
    animGroup.add(median);

    const guardRailGeo = makeRoundedBox(L.totalSpan - 0.20 * S, 0.22 * S, 0.16 * S, 0.04 * S, 1, L.smooth);
    const curbGeo = makeRoundedBox(L.totalSpan - 0.22 * S, 0.24 * S, 0.42 * S, 0.05 * S, 1, L.smooth);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const curb = makeMesh(`bridge_upper_curb_${tag}`, curbGeo, matConcrete);
        curb.position.set(0, L.upperDeckY + L.upperDeckH * 0.5 + 0.09 * S, sz * (L.upperDeckD * 0.5 - 0.25 * S));
        animGroup.add(curb);

        const railTop = makeMesh(`bridge_guardrail_top_${tag}`, guardRailGeo, matCable);
        railTop.position.set(0, L.upperDeckY + L.upperDeckH * 0.5 + 0.78 * S, sz * (L.upperDeckD * 0.5 - 0.16 * S));
        animGroup.add(railTop);
    }
    guardRailGeo.dispose();
    curbGeo.dispose();

    // Solid raised dashed highway lane dividers (zero polygonOffset)
    const dashGeo = makeRoundedBox(2.4 * S, 0.036 * S, 0.12 * S, 0.01 * S, 1, 2.2);
    for (let di = -3; di <= 3; di++) {
        for (const sz of [-1, 1]) {
            const dash = makeMesh(`bridge_lane_dash_${di + 4}_${sz > 0 ? 'f' : 'b'}`, dashGeo, matLane, false);
            dash.position.set(di * 5.2 * S, asphaltY + 0.068 * S, sz * 1.48 * S);
            animGroup.add(dash);
        }
    }
    dashGeo.dispose();

    // Expansion joint steel plates at tower crossings
    const expJointGeo = makeRoundedBox(0.42 * S, 0.06 * S, L.upperDeckD - 0.95 * S, 0.02 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const joint = makeMesh(`bridge_expansion_joint_${sx < 0 ? 'l' : 'r'}`, expJointGeo, matCable);
        joint.position.set(sx * L.towerX, asphaltY + 0.06 * S, 0);
        animGroup.add(joint);
    }
    expJointGeo.dispose();

    // ---- 4. Inter-Deck Warren Steel Truss (Both +Z and -Z Sides) ----
    const trussBayCount = 12;
    const trussStartX = -L.abutX + 1.4 * S;
    const trussEndX = L.abutX - 1.4 * S;
    const bayW = (trussEndX - trussStartX) / trussBayCount;
    const yBotTruss = L.lowerDeckY + L.lowerDeckH * 0.35;
    const yTopTruss = L.upperDeckY - L.upperDeckH * 0.35;

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const tz = sz * L.trussZ;
        for (let bi = 0; bi < trussBayCount; bi++) {
            const x0 = trussStartX + bi * bayW;
            const xMid = x0 + bayW * 0.5;
            const x1 = x0 + bayW;
            makeStrutBetween(`bridge_truss_diagA_${zTag}_${bi + 1}`, [x0, yBotTruss, tz], [xMid, yTopTruss, tz], L.rTruss, matTruss, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`bridge_truss_diagB_${zTag}_${bi + 1}`, [xMid, yTopTruss, tz], [x1, yBotTruss, tz], L.rTruss, matTruss, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
            if (bi > 0) {
                makeStrutBetween(`bridge_truss_post_${zTag}_${bi}`, [x0, yBotTruss, tz], [x0, yTopTruss, tz], L.rTruss * 0.92, matTower, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
            }
        }
    }

    // ---- 5. Twin Monumental Tapered H-Frame Pylon Towers ----
    const lowerLegH = L.upperDeckY - L.caissonTopY + 0.55 * S;
    const upperLegH = L.towerTopY - L.upperDeckY;
    const lowerLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, lowerLegH, L.legD, 0.14 * S, 2, L.smooth, 0.92));
    const upperLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 0.90, upperLegH, L.legD * 0.90, 0.12 * S, 2, L.smooth, 0.72));
    const collarGeo = makeRoundedBox(L.legW + 0.24 * S, 0.52 * S, L.legD + 0.24 * S, 0.08 * S, 1, L.smooth);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.85 * S, 0.95 * S, 1.28 * S, 0.14 * S, 2, L.smooth, 0.86));
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.46 * S, L.spireH, 6)));
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);

    const lowerBeamY = L.lowerDeckY - 0.55 * S;
    const midBeamY = L.upperDeckY + (L.towerTopY - L.upperDeckY) * 0.44;
    const topBeamY = L.towerTopY - 1.15 * S;
    const lowerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 1.15 * S, L.legBaseZ * 2.0 + 0.4 * S, 0.12 * S, 2, L.smooth));
    const midBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 1.25 * S, L.legTopZ * 2.0 + 0.65 * S, 0.12 * S, 2, L.smooth));
    const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 1.45 * S, L.legTopZ * 2.0 + 0.35 * S, 0.12 * S, 2, L.smooth));
    const crownPortalRecessGeo = makeRecessedPanel(1.32 * S, 0.88 * S, L.legTopZ * 1.45, 0.16 * S, 0.22 * S, 0.04 * S, { upAxis: '+x' });

    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const tx = sx * L.towerX;

        const beamLow = markNamedPart(makeMesh(`bridge_tower_beam_low_${tag}`, lowerBeamGeo, matConcrete));
        beamLow.position.set(tx, lowerBeamY, 0);
        animGroup.add(beamLow);

        const beamMid = markNamedPart(makeMesh(`bridge_tower_beam_mid_${tag}`, midBeamGeo, matTower));
        beamMid.position.set(tx, midBeamY, 0);
        animGroup.add(beamMid);

        const beamTop = markNamedPart(makeMesh(`bridge_tower_beam_top_${tag}`, topBeamGeo, matTower));
        beamTop.position.set(tx, topBeamY, 0);
        animGroup.add(beamTop);

        const crownRecess = makeMesh(`bridge_tower_crown_relief_${tag}`, crownPortalRecessGeo, matTruss);
        crownRecess.position.set(tx, topBeamY, 0);
        animGroup.add(crownRecess);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const zBase = sz * L.legBaseZ;
            const zTop = sz * L.legTopZ;

            const lowLeg = markNamedPart(makeMesh(`bridge_tower_leg_low_${tag}_${zTag}`, lowerLegGeo, matTower));
            lowLeg.position.set(tx, L.caissonTopY + lowerLegH * 0.5 - 0.15 * S, zBase);
            animGroup.add(lowLeg);

            const collar = makeMesh(`bridge_tower_collar_${tag}_${zTag}`, collarGeo, matBrass);
            collar.position.set(tx, L.upperDeckY + 0.18 * S, zBase - sz * 0.12 * S);
            animGroup.add(collar);

            const upLeg = markNamedPart(makeMesh(`bridge_tower_leg_up_${tag}_${zTag}`, upperLegGeo, matTower));
            upLeg.position.set(tx, L.upperDeckY + upperLegH * 0.5, (zBase + zTop) * 0.5);
            upLeg.rotation.x = sz * Math.atan2(L.legBaseZ - L.legTopZ, upperLegH);
            animGroup.add(upLeg);

            // Diagonal portal knee braces under mid cross-beam
            makeStrutBetween(
                `bridge_tower_knee_${tag}_${zTag}`,
                [tx, midBeamY - 1.55 * S, zTop + sz * 0.18 * S],
                [tx, midBeamY - 0.25 * S, sz * (L.legTopZ * 0.52)],
                0.24 * S,
                matTruss,
                { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );

            // Top suspension cable saddle + spire finial + aviation beacon
            const saddle = markNamedPart(makeMesh(`bridge_cable_saddle_${tag}_${zTag}`, saddleGeo, matBrass));
            saddle.position.set(tx, L.saddleY, zTop);
            animGroup.add(saddle);

            const spire = markNamedPart(makeMesh(`bridge_tower_spire_${tag}_${zTag}`, spireGeo, matCable));
            spire.position.set(tx, L.saddleY + L.spireH * 0.5 + 0.25 * S, zTop);
            animGroup.add(spire);

            const beacon = makeMesh(`bridge_aviation_beacon_${tag}_${zTag}`, beaconGeo, matNavRed, false);
            beacon.position.set(tx, L.saddleY + L.spireH + 0.32 * S, zTop);
            animGroup.add(beacon);
        }
    }
    lowerLegGeo.dispose();
    upperLegGeo.dispose();
    collarGeo.dispose();
    saddleGeo.dispose();
    spireGeo.dispose();
    beaconGeo.dispose();
    lowerBeamGeo.dispose();
    midBeamGeo.dispose();
    topBeamGeo.dispose();
    crownPortalRecessGeo.dispose();

    // ---- 6. Parabolic Main Suspension Cables + Vertical Hangers ----
    const evalMainSpanY = (x) => {
        const u = x / L.towerX;
        return L.cableMidY + (L.saddleY - L.cableMidY) * (u * u);
    };
    const evalSideSpanY = (absX) => {
        const t = clamp((absX - L.towerX) / (L.abutX - L.towerX), 0, 1, 0);
        const yAnchor = L.upperDeckY + 0.72 * S;
        const sag = 0.75 * S * Math.sin(t * Math.PI);
        return L.saddleY * (1 - t) + yAnchor * t - sag;
    };

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const cz = sz * L.legTopZ;

        // Center parabolic catenary
        const centerPts = [];
        for (let i = 0; i <= 14; i++) {
            const x = -L.towerX + (2 * L.towerX * i) / 14;
            centerPts.push([x, evalMainSpanY(x), cz]);
        }
        const mainCableGeo = makeTaperedTube(centerPts, L.rCable, 18, 8);
        animGroup.add(markNamedPart(makeMesh(`bridge_main_cable_center_${zTag}`, mainCableGeo, matCable)));
        mainCableGeo.dispose();

        // Left & Right backstay suspension cables
        for (const sx of [-1, 1]) {
            const sTag = sx < 0 ? 'l' : 'r';
            const sidePts = [];
            for (let i = 0; i <= 8; i++) {
                const absX = L.towerX + ((L.abutX - 0.35 * S - L.towerX) * i) / 8;
                sidePts.push([sx * absX, evalSideSpanY(absX), cz]);
            }
            const sideCableGeo = makeTaperedTube(sidePts, L.rCable * 0.96, 12, 8);
            animGroup.add(makeMesh(`bridge_main_cable_${sTag}_${zTag}`, sideCableGeo, matCable));
            sideCableGeo.dispose();
        }

        // Vertical suspension hangers across the central suspension zone
        for (let hi = -3; hi <= 3; hi++) {
            const hx = hi * 1.95 * S;
            const topY = evalMainSpanY(hx);
            makeStrutBetween(
                `bridge_hanger_${zTag}_${hi + 4}`,
                [hx, L.upperDeckY + 0.15 * S, cz],
                [hx, topY, cz],
                L.rHanger,
                matCable,
                { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // ---- 7. Radiating Fan Cable-Stays (Structure Knob: stayPairs 3..6) ----
    const anchorClampGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.05 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const tTag = sx < 0 ? 'l' : 'r';
        const tx = sx * L.towerX;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cz = sz * L.legTopZ;
            const deckEdgeZ = sz * (L.upperDeckD * 0.5 - 0.22 * S);

            for (let pi = 0; pi < L.stayPairs; pi++) {
                const frac = (pi + 1) / (L.stayPairs + 1);
                const towerAnchorY = L.upperDeckY + (L.towerTopY - L.upperDeckY) * (0.48 + 0.42 * frac);
                const innerX = tx - sx * (1.85 * S + pi * (5.6 * S / L.stayPairs));
                const outerX = tx + sx * (1.75 * S + pi * (5.8 * S / L.stayPairs));

                makeStrutBetween(
                    `bridge_stay_in_${tTag}_${zTag}_${pi + 1}`,
                    [tx, towerAnchorY, cz],
                    [innerX, L.upperDeckY + 0.12 * S, deckEdgeZ],
                    L.rStay,
                    matCable,
                    { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
                );
                makeStrutBetween(
                    `bridge_stay_out_${tTag}_${zTag}_${pi + 1}`,
                    [tx, towerAnchorY, cz],
                    [outerX, L.upperDeckY + 0.12 * S, deckEdgeZ],
                    L.rStay,
                    matCable,
                    { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
                );

                const clampIn = makeMesh(`bridge_stay_clamp_in_${tTag}_${zTag}_${pi + 1}`, anchorClampGeo, matBrass);
                clampIn.position.set(innerX, L.upperDeckY + 0.24 * S, deckEdgeZ);
                animGroup.add(clampIn);
            }
        }
    }
    anchorClampGeo.dispose();

    // ---- 8. Hero Asymmetry: Harbor Control Cabin (-X Tower) & Maintenance Crane (+X Abutment) ----
    const cabinW = 2.65 * S;
    const cabinH = 1.65 * S;
    const cabinD = 1.95 * S;
    const controlCabin = markNamedPart(makeMesh(
        'bridge_harbor_control_cabin',
        bakeConvexEdgeHighlight(makeRoundedBox(cabinW, cabinH, cabinD, 0.14 * S, 2, L.smooth)),
        matConcrete
    ));
    controlCabin.position.set(-L.towerX, midBeamY + 1.35 * S, L.legTopZ * 0.42);
    animGroup.add(controlCabin);

    const cabinWindow = makeMesh(
        'bridge_control_window',
        makeRoundedBox(cabinW * 0.78, cabinH * 0.42, 0.22 * S, 0.04 * S, 1, 2.2),
        matGlass,
        false
    );
    cabinWindow.position.set(-L.towerX, midBeamY + 1.45 * S, L.legTopZ * 0.42 + cabinD * 0.5 - 0.04 * S);
    animGroup.add(cabinWindow);

    const radarDome = makeMesh('bridge_radar_dome', new THREE.SphereGeometry(0.56 * S, 10, 8), matCable);
    radarDome.position.set(-L.towerX - 0.55 * S, midBeamY + 2.52 * S, L.legTopZ * 0.42);
    animGroup.add(radarDome);
    makeStrutBetween(
        'bridge_radar_mast',
        [-L.towerX - 0.55 * S, midBeamY + 2.05 * S, L.legTopZ * 0.42],
        [-L.towerX - 0.55 * S, midBeamY + 2.48 * S, L.legTopZ * 0.42],
        0.12 * S,
        matTruss,
        { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
    );

    // Maintenance Inspection Crane on +X Abutment (+Z corner)
    const craneBase = markNamedPart(makeMesh(
        'bridge_service_crane_base',
        makeRoundedBox(1.15 * S, 1.35 * S, 1.15 * S, 0.10 * S, 1, L.smooth),
        matBrass
    ));
    craneBase.position.set(L.abutX + 0.55 * S, L.upperDeckY + 0.55 * S, L.abutD * 0.34);
    animGroup.add(craneBase);
    makeStrutBetween(
        'bridge_service_crane_jib',
        [L.abutX + 0.55 * S, L.upperDeckY + 1.05 * S, L.abutD * 0.34],
        [L.abutX - 1.55 * S, L.upperDeckY + 3.45 * S, L.abutD * 0.34],
        [0.16 * S, 0.10 * S],
        matBrass,
        { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
    );

    // ---- 9. 512px Civic Monument Plaque & Channel Clearance Sign ----
    const matPlaque = makeCanvasDecal('mat_bridge_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 36, w - 72, 12);
        ctx2d.fillStyle = '#F4F2EA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAYVIEW HYBRID SPAN', w * 0.5, 108, w - 64);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('DOUBLE-DECK · 28M', w * 0.5, 152, w - 72);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('bridge_monument_plaque', pierCapRefs[1], matPlaque, [2.6 * S, 0.96 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.025 * S, parent: animGroup
    });

    const matClearance = makeCanvasDecal('mat_bridge_clearance', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.navGreen;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.navGreen;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHANNEL OK', w * 0.5, 96, w - 56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CLEARANCE 7.4M', w * 0.5, 148, w - 56);
    }, {
        width: 512, height: 192,
        dayEmissive: pal.navGreen, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.navGreen, nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('bridge_channel_sign', pierCapRefs[0], matClearance, [2.4 * S, 0.90 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // ---- 10. Floodlights, Median Highway Streetlamps & Channel Beacons ----
    if (L.hasFloodlights) {
        const floodBodyGeo = makeRoundedBox(0.56 * S, 0.72 * S, 0.56 * S, 0.08 * S, 1, L.smooth);
        const floodLensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [ci, caissonMesh] of caissonRefs.entries()) {
            const cTag = ci === 0 ? 'l' : 'r';
            for (const [fx, fz] of [[-0.82, 0.84], [0.82, 0.84], [-0.82, -0.84], [0.82, -0.84]]) {
                const housing = makeMesh(`bridge_flood_${cTag}_${fx > 0 ? 'e' : 'w'}_${fz > 0 ? 'f' : 'b'}`, floodBodyGeo, matTruss);
                placeOnPlinth(housing, caissonMesh, { xRatio: fx, zRatio: fz, margin: 0.22 * S, embed: 0.05 * S });
                animGroup.add(housing);
                const lens = makeMesh(`bridge_flood_lens_${cTag}_${fx > 0 ? 'e' : 'w'}_${fz > 0 ? 'f' : 'b'}`, floodLensGeo, matGlow, false);
                lens.position.set(housing.position.x, housing.position.y + 0.42 * S, housing.position.z);
                animGroup.add(lens);
            }
        }
        floodBodyGeo.dispose();
        floodLensGeo.dispose();

        // Median Highway Twin-Arm Streetlamps
        const lampHeadGeo = makeRoundedBox(0.42 * S, 0.16 * S, 0.34 * S, 0.04 * S, 1, 2.2);
        const lampBulbGeo = new THREE.SphereGeometry(L.rLamp, 8, 6);
        for (let li = -3; li <= 3; li++) {
            const lx = li * 5.2 * S;
            const poleBotY = asphaltY + 0.38 * S;
            const poleTopY = asphaltY + 2.85 * S;
            makeStrutBetween(`bridge_lamp_pole_${li + 4}`, [lx, poleBotY, 0], [lx, poleTopY, 0], 0.085 * S, matCable, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
            for (const sz of [-1, 1]) {
                makeStrutBetween(`bridge_lamp_arm_${li + 4}_${sz > 0 ? 'f' : 'b'}`, [lx, poleTopY - 0.12 * S, 0], [lx, poleTopY + 0.08 * S, sz * 0.88 * S], 0.055 * S, matCable, { embed: 0.04 * S, radialSeg: 6, parent: animGroup });
                const head = makeMesh(`bridge_lamp_head_${li + 4}_${sz > 0 ? 'f' : 'b'}`, lampHeadGeo, matTruss);
                head.position.set(lx, poleTopY + 0.10 * S, sz * 0.92 * S);
                animGroup.add(head);
                const bulb = makeMesh(`bridge_lamp_bulb_${li + 4}_${sz > 0 ? 'f' : 'b'}`, lampBulbGeo, matGlow, false);
                bulb.position.set(lx, poleTopY - 0.02 * S, sz * 0.92 * S);
                animGroup.add(bulb);
            }
        }
        lampHeadGeo.dispose();
        lampBulbGeo.dispose();

        // Mid-Span Marine Channel Navigation Beacons (under lower deck)
        const navPodGeo = makeRoundedBox(0.75 * S, 0.42 * S, 0.42 * S, 0.06 * S, 1, 2.2);
        const navOrbGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const sz of [-1, 1]) {
            const pod = makeMesh(`bridge_nav_pod_${sz > 0 ? 'f' : 'b'}`, navPodGeo, matTruss);
            pod.position.set(0, L.lowerDeckY - L.lowerDeckH * 0.5 - 0.18 * S, sz * (L.lowerDeckD * 0.45));
            animGroup.add(pod);
            const orb = makeMesh(`bridge_nav_orb_${sz > 0 ? 'f' : 'b'}`, navOrbGeo, matNavGreen, false);
            orb.position.set(0, L.lowerDeckY - L.lowerDeckH * 0.5 - 0.42 * S, sz * (L.lowerDeckD * 0.45));
            animGroup.add(orb);
        }
        navPodGeo.dispose();
        navOrbGeo.dispose();
    }

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.abutX, 1.5 * S, L.abutD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX, L.saddleY + L.spireH + 0.65 * S, L.legTopZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('entry_port', animGroup, [-L.halfSpan, L.upperDeckY + L.upperDeckH * 0.5, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [L.halfSpan, L.upperDeckY + L.upperDeckH * 0.5, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_bridge_superstructure',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.lowerDeckY + L.upperDeckY) * 0.5, 0],
        halfExtents: [L.halfSpan, (L.upperDeckY - L.lowerDeckY) * 0.5 + 0.55 * S, L.upperDeckD * 0.5],
        layer: 'architecture'
    });
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        addCollider({
            name: `col_bridge_tower_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sx * L.towerX, (L.towerTopY + L.spireH) * 0.5, 0],
            halfExtents: [L.caissonW * 0.5, (L.towerTopY + L.spireH) * 0.5, L.caissonD * 0.5],
            layer: 'architecture'
        });
        addCollider({
            name: `col_bridge_abutment_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sx * L.abutX, abutBaseH * 0.5, 0],
            halfExtents: [L.abutW * 0.5, abutBaseH * 0.5, L.abutD * 0.5],
            layer: 'architecture'
        });
    }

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