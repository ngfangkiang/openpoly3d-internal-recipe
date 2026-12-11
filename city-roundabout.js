// Asset: city_roundabout | Pack: city_pack | OpenPoly3D V1.0 Recipe
// 6.0m x 6.0m modular 4-way urban roundabout with sculpted corner sidewalks, mountable truck apron, recessed storm drains, and swappable centerpiece.
export const meta = {
    id: 'city_roundabout',
    name: 'City Roundabout',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'four_way_junction'],
    sceneTags: ['road', 'roundabout', 'city', 'street', 'asphalt', 'intersection', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'cyber_highway', 'historic_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        islandRadius: { type: 'number', group: 'proportion', default: 1.25, min: 1.05, max: 1.45, step: 0.10 },
        centerpiece: { type: 'select', group: 'structure', default: 'obelisk_fountain', options: ['obelisk_fountain', 'pine_garden', 'bollard_plaza'] },
        hasStreetFurniture: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Civic Monument Roundabout',
            values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.16, islandRadius: 1.25, centerpiece: 'obelisk_fountain', hasStreetFurniture: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Plaza Circle',
            values: { colorway: 'civic_asphalt', accentColor: '', curbHeight: 0.12, islandRadius: 1.05, centerpiece: 'bollard_plaza', hasStreetFurniture: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Park Roundabout',
            values: { colorway: 'historic_cobble', accentColor: '', curbHeight: 0.22, islandRadius: 1.45, centerpiece: 'pine_garden', hasStreetFurniture: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Traffic Circle',
            values: { colorway: 'cyber_highway', accentColor: '#00E5FF', curbHeight: 0.16, islandRadius: 1.35, centerpiece: 'obelisk_fountain', hasStreetFurniture: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Minimal Garden Circle',
            values: { colorway: 'historic_cobble', accentColor: '#FF9E2C', curbHeight: 0.18, islandRadius: 1.25, centerpiece: 'pine_garden', hasStreetFurniture: false, nightMode: false }
        }
    },
    relatedAssets: ['city_asphalt_road_straight', 'city_crosswalk_intersection', 'city_bus_stop_shelter', 'city_traffic_light_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_asphalt', 'cyber_highway', 'historic_cobble'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.22, 0.16);
    const islandRadius = clamp(options.islandRadius, 1.05, 1.45, 1.25);
    const centerpiece = pick(options.centerpiece, ['obelisk_fountain', 'pine_garden', 'bollard_plaza'], 'obelisk_fountain');
    const hasStreetFurniture = options.hasStreetFurniture !== undefined ? Boolean(options.hasStreetFurniture) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, islandRadius, centerpiece, hasStreetFurniture, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_asphalt: {
            road: '#2E333B', curb: '#8B929E', apron: '#6D7480', stripe: '#F2C94C',
            metal: '#4B5461', brass: '#D4A24C', turf: '#56A846', foliage: '#2E6F40',
            bark: '#6E4726', stone: '#B9BFC8', water: '#5AC4E8', sign: '#2F6FD6', glow: '#FF9E2C'
        },
        cyber_highway: {
            road: '#1D222B', curb: '#3A414A', apron: '#2D3440', stripe: '#00E5FF',
            metal: '#5E6B7B', brass: '#7FA8C9', turf: '#2B7A68', foliage: '#1F5950',
            bark: '#3B424D', stone: '#4B5566', water: '#00C4E8', sign: '#1A4B8C', glow: '#00E5FF'
        },
        historic_cobble: {
            road: '#555A63', curb: '#9C907E', apron: '#827768', stripe: '#EFE5D4',
            metal: '#3E4652', brass: '#C9963E', turf: '#5DA648', foliage: '#34723D',
            bark: '#754C29', stone: '#C4B8A5', water: '#62BDD6', sign: '#2E5E99', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.4,
        sidewalkW: 0.8,
        deckH: 0.18,
        curbH: curbHeight,
        rIsland: islandRadius,
        rApron: islandRadius + 0.34,
        rLane: (islandRadius + 0.34 + 2.52) * 0.5,
        rCorner: 0.80,
        cornerOuter: 2.986,
        cornerInner: 2.20,
        islandTopY: 0.18 + curbHeight + 0.04
    });

    const matRoad = makeMat('mat_roundabout_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCurb = makeMat('mat_roundabout_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matApron = makeMat('mat_roundabout_apron', 'stone_mineral', {
        color: pal.apron, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_roundabout_monument', 'stone_mineral', {
        color: pal.stone, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStripe = makeMat('mat_roundabout_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matSign = makeMat('mat_roundabout_sign', 'primary_surface', {
        color: pal.sign, roughness: 0.42, metalness: 0.12
    });
    const matTurf = makeMat('mat_roundabout_turf', 'secondary_trim', {
        color: pal.turf, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matFoliage = makeMat('mat_roundabout_foliage', 'secondary_trim', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matBark = makeMat('mat_roundabout_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matMetal = makeMat('mat_roundabout_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_roundabout_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWater = makeMat('mat_roundabout_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.84, depthWrite: false
    });
    const matGlow = makeMat('mat_roundabout_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const arrowDecalMat = makeCanvasDecal('mat_roundabout_arrow_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5F7FA';
        ctx.fillStyle = '#F5F7FA';
        ctx.lineWidth = w * 0.11;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.85, w * 0.42, Math.PI * 1.18, Math.PI * 1.72, false);
        ctx.stroke();
        const tipX = w * 0.5 + Math.cos(Math.PI * 1.78) * w * 0.42;
        const tipY = h * 0.85 + Math.sin(Math.PI * 1.78) * w * 0.42;
        ctx.beginPath();
        ctx.moveTo(tipX + w * 0.08, tipY + h * 0.02);
        ctx.lineTo(tipX - w * 0.16, tipY - h * 0.16);
        ctx.lineTo(tipX - w * 0.14, tipY + h * 0.14);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.65, transparent: true, polygonOffset: true });

    const chevronDecalMat = makeCanvasDecal('mat_roundabout_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1F5CB8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(h * 0.07, h * 0.07, w - h * 0.14, h - h * 0.14);
        ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < 3; i++) {
            const cx = w * (0.24 + i * 0.26);
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.07, h * 0.24);
            ctx.lineTo(cx + w * 0.04, h * 0.24);
            ctx.lineTo(cx + w * 0.13, h * 0.50);
            ctx.lineTo(cx + w * 0.04, h * 0.76);
            ctx.lineTo(cx - w * 0.07, h * 0.76);
            ctx.lineTo(cx + w * 0.02, h * 0.50);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 256, height: 128, roughness: 0.38, transparent: false, polygonOffset: true });

    const compassDecalMat = makeCanvasDecal('mat_roundabout_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#38404B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = i === 0 ? '#E85C4A' : '#D4A24C';
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.72);
            ctx.lineTo(r * 0.13, 0);
            ctx.lineTo(-r * 0.13, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#F5F0E1';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.34, metalness: 0.35, clipCircle: true, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roundabout_asphalt) matByName.mat_roundabout_asphalt.color.set(p.road);
        if (matByName.mat_roundabout_curb) matByName.mat_roundabout_curb.color.set(p.curb);
        if (matByName.mat_roundabout_apron) matByName.mat_roundabout_apron.color.set(p.apron);
        if (matByName.mat_roundabout_monument) matByName.mat_roundabout_monument.color.set(p.stone);
        if (matByName.mat_roundabout_stripe) matByName.mat_roundabout_stripe.color.set(p.stripe);
        if (matByName.mat_roundabout_sign) matByName.mat_roundabout_sign.color.set(p.sign);
        if (matByName.mat_roundabout_turf) matByName.mat_roundabout_turf.color.set(p.turf);
        if (matByName.mat_roundabout_foliage) matByName.mat_roundabout_foliage.color.set(p.foliage);
        if (matByName.mat_roundabout_bark) matByName.mat_roundabout_bark.color.set(p.bark);
        if (matByName.mat_roundabout_metal) matByName.mat_roundabout_metal.color.set(p.metal);
        if (matByName.mat_roundabout_brass) matByName.mat_roundabout_brass.color.set(p.brass);
        if (matByName.mat_roundabout_water) matByName.mat_roundabout_water.color.set(p.water);
        if (matByName.mat_roundabout_glow) {
            matByName.mat_roundabout_glow.color.set(g);
            setDayEmissive(matByName.mat_roundabout_glow, g, 0.25);
            setNightEmissive(matByName.mat_roundabout_glow, g, 1.50);
        }
    });

    // 1. Primary Asphalt Deck Slab (strict 6.0m x 6.0m flush seams)
    const roadDeck = markNamedPart(makeMesh(
        'roundabout_deck_slab',
        makeRoundedBox(L.snap, L.deckH, L.snap, 0.015, { segments: 1, smoothness: roleProfile.smoothness || 2.5, flatAxes: ['x', 'z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // 2. Sculpted 4 Corner Sidewalks with Smooth Concave Inner Curb Arcs
    const arcSteps = lodSeg(8, 5);
    const cornerPts = [[L.cornerOuter, L.cornerOuter], [L.cornerInner, L.cornerOuter]];
    for (let i = 1; i < arcSteps; i++) {
        const a = Math.PI * 0.5 - (i / arcSteps) * (Math.PI * 0.5);
        cornerPts.push([L.cornerInner + Math.cos(a) * L.rCorner, L.cornerInner + Math.sin(a) * L.rCorner]);
    }
    cornerPts.push([L.cornerOuter, L.cornerInner]);

    const cornerH = L.curbH + 0.016;
    const cornerGeo = makeBeveledExtrude(cornerPts, cornerH, 0.012, { axis: 'y', bevelSegments: 2 });
    const cornerDefs = [
        { tag: 'ne', rotY: 0 },
        { tag: 'se', rotY: -Math.PI * 0.5 },
        { tag: 'sw', rotY: Math.PI },
        { tag: 'nw', rotY: Math.PI * 0.5 }
    ];
    for (const c of cornerDefs) {
        const curb = markNamedPart(makeMesh(`roundabout_corner_curb_${c.tag}`, cornerGeo, matCurb));
        curb.rotation.y = c.rotY;
        curb.position.set(0, L.deckH - 0.016 + cornerH * 0.5, 0);
        animGroup.add(curb);
    }
    cornerGeo.dispose();

    // 3. Central Mountable Truck Apron & Raised Island Curb
    const radialSeg = lodSeg(24, 14);
    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron, 0.022],
        [L.rApron - 0.05, 0.056],
        [L.rIsland - 0.04, 0.068],
        [0, 0.068]
    ], radialSeg);
    const truckApron = markNamedPart(makeMesh('roundabout_truck_apron', apronGeo, matApron));
    truckApron.position.set(0, L.deckH - 0.014, 0);
    animGroup.add(truckApron);

    const islandCurbGeo = makeLatheProfile([
        [0, 0],
        [L.rIsland, 0],
        [L.rIsland, L.curbH + 0.032],
        [L.rIsland - 0.045, L.curbH + 0.056],
        [L.rIsland - 0.14, L.curbH + 0.056],
        [L.rIsland - 0.14, L.curbH + 0.018],
        [0, L.curbH + 0.018]
    ], radialSeg);
    const islandCurb = markNamedPart(makeMesh('roundabout_island_curb', islandCurbGeo, matCurb));
    islandCurb.position.set(0, L.deckH - 0.016, 0);
    animGroup.add(islandCurb);

    // 4. Centerpiece Assembly (Swappable via `centerpiece` knob)
    const islandGroup = makeGroup('roundabout_centerpiece_group');
    animGroup.add(islandGroup);

    const rInner = L.rIsland - 0.13;
    if (centerpiece === 'obelisk_fountain') {
        const basinRimGeo = makeLatheProfile([
            [0, 0],
            [rInner, 0],
            [rInner, 0.14],
            [rInner - 0.08, 0.16],
            [rInner - 0.11, 0.06],
            [0, 0.06]
        ], radialSeg);
        const basinRim = markNamedPart(makeMesh('fountain_basin_rim', basinRimGeo, matStone));
        basinRim.position.set(0, L.islandTopY - 0.02, 0);
        islandGroup.add(basinRim);

        const waterGeo = makeLatheProfile([
            [0, 0],
            [rInner - 0.095, 0],
            [rInner - 0.095, 0.045],
            [0, 0.048]
        ], radialSeg);
        const waterDisc = markNamedPart(makeMesh('fountain_water_surface', waterGeo, matWater, false));
        waterDisc.position.set(0, L.islandTopY + 0.065, 0);
        islandGroup.add(waterDisc);

        const plinthH = 0.28;
        const plinth = markNamedPart(makeMesh(
            'monument_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, plinthH, 0.56, 0.028, { segments: 1, smoothness: 2.4, taper: 0.88 })),
            matStone
        ));
        plinth.position.set(0, L.islandTopY + 0.04 + plinthH * 0.5, 0);
        islandGroup.add(plinth);

        const obeliskH = 1.18;
        const obelisk = markNamedPart(makeMesh(
            'monument_obelisk_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, obeliskH, 0.36, 0.022, { segments: 1, smoothness: 2.3, taper: 0.46 })),
            matStone
        ));
        obelisk.position.set(0, L.islandTopY + 0.04 + plinthH - 0.02 + obeliskH * 0.5, 0);
        islandGroup.add(obelisk);

        const glowCollar = markNamedPart(makeMesh(
            'monument_lantern_collar',
            makeRoundedBox(0.24, 0.08, 0.24, 0.012, 1, 2.5),
            matGlow, false
        ));
        glowCollar.position.set(0, L.islandTopY + 0.04 + plinthH + obeliskH - 0.04, 0);
        islandGroup.add(glowCollar);

        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.14, 0],
            [0.11, 0.08],
            [0.05, 0.24],
            [0.075, 0.29],
            [0.02, 0.36],
            [0, 0.39]
        ], lodSeg(12, 8));
        const finial = markNamedPart(makeMesh('monument_brass_finial', finialGeo, matBrass));
        finial.position.set(0, L.islandTopY + 0.04 + plinthH + obeliskH - 0.01, 0);
        islandGroup.add(finial);

        const shrubGeo = makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleY: 0.85, seed: 17 });
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const d = rInner * 0.68;
            const shrub = makeMesh(`fountain_shrub_${i + 1}`, shrubGeo, matFoliage);
            shrub.position.set(Math.cos(ang) * d, L.islandTopY + 0.17, Math.sin(ang) * d);
            islandGroup.add(shrub);
        }
        shrubGeo.dispose();
    } else if (centerpiece === 'pine_garden') {
        const turfGeo = makeLatheProfile([
            [0, 0],
            [rInner, 0],
            [rInner, 0.05],
            [rInner * 0.62, 0.14],
            [0, 0.19]
        ], radialSeg);
        const turf = markNamedPart(makeMesh('island_garden_turf', turfGeo, matTurf));
        turf.position.set(0, L.islandTopY - 0.02, 0);
        islandGroup.add(turf);

        const trunkGeo = makeLatheProfile([
            [0, 0],
            [0.18, 0],
            [0.14, 0.22],
            [0.11, 0.62],
            [0.07, 0.92],
            [0, 0.95]
        ], lodSeg(10, 8));
        const trunk = markNamedPart(makeMesh('island_pine_trunk', trunkGeo, matBark));
        trunk.position.set(0.06, L.islandTopY + 0.12, -0.05);
        islandGroup.add(trunk);

        const tierSpecs = [
            { y: 0.48, rBot: 0.62, rTop: 0.14, h: 0.58 },
            { y: 0.92, rBot: 0.48, rTop: 0.10, h: 0.52 },
            { y: 1.30, rBot: 0.34, rTop: 0.02, h: 0.46 }
        ];
        for (let t = 0; t < tierSpecs.length; t++) {
            const ts = tierSpecs[t];
            const tierGeo = makeLatheProfile([
                [0, 0],
                [ts.rBot * 0.72, 0],
                [ts.rBot, 0.06],
                [ts.rBot * 0.68, ts.h * 0.55],
                [ts.rTop, ts.h],
                [0, ts.h + 0.03]
            ], lodSeg(12, 8));
            const tier = markNamedPart(makeMesh(`island_pine_tier_${t + 1}`, tierGeo, matFoliage));
            tier.position.set(0.06, L.islandTopY + ts.y, -0.05);
            islandGroup.add(tier);
        }

        const bushGeo = makeSmoothBlob(0.24, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleY: 0.78, seed: 31 });
        const rockGeo = makeFaceted(makeSmoothBlob(0.18, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.1, scaleY: 0.68, seed: 47 }));
        const gardenOffsets = [
            { x: -0.46, z: 0.36, type: 'bush', s: 1.05 },
            { x: 0.48, z: 0.42, type: 'bush', s: 0.88 },
            { x: -0.44, z: -0.42, type: 'bush', s: 0.92 },
            { x: 0.42, z: -0.44, type: 'rock', s: 1.0 },
            { x: -0.14, z: 0.56, type: 'rock', s: 0.85 }
        ];
        for (let i = 0; i < gardenOffsets.length; i++) {
            const go = gardenOffsets[i];
            const m = makeMesh(
                `island_garden_${go.type}_${i + 1}`,
                go.type === 'bush' ? bushGeo : rockGeo,
                go.type === 'bush' ? matTurf : matStone
            );
            m.scale.setScalar(go.s);
            m.position.set(go.x, L.islandTopY + (go.type === 'bush' ? 0.20 : 0.14), go.z);
            islandGroup.add(m);
        }
        bushGeo.dispose();
        rockGeo.dispose();
    } else {
        const plazaGeo = makeLatheProfile([
            [0, 0],
            [rInner, 0],
            [rInner, 0.075],
            [rInner - 0.03, 0.092],
            [0, 0.092]
        ], radialSeg);
        const plazaDisc = markNamedPart(makeMesh('island_plaza_medallion', plazaGeo, matStone));
        plazaDisc.position.set(0, L.islandTopY - 0.02, 0);
        islandGroup.add(plazaDisc);

        const dialPlinthGeo = makeLatheProfile([
            [0, 0],
            [0.36, 0],
            [0.34, 0.14],
            [0.31, 0.165],
            [0, 0.165]
        ], lodSeg(16, 10));
        const dialPlinth = markNamedPart(makeMesh('plaza_compass_plinth', dialPlinthGeo, matCurb));
        dialPlinth.position.set(0, L.islandTopY + 0.055, 0);
        islandGroup.add(dialPlinth);

        mountSurfaceDecal('plaza_compass_decal', dialPlinth, compassDecalMat, [0.54, 0.54], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const pBollardGeo = makeLatheProfile([
            [0, 0],
            [0.068, 0],
            [0.062, 0.34],
            [0.052, 0.42],
            [0, 0.44]
        ], lodSeg(10, 8));
        const pCapGeo = makeLatheProfile([
            [0, 0],
            [0.056, 0],
            [0.056, 0.055],
            [0, 0.062]
        ], lodSeg(10, 8));
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const bx = Math.cos(ang) * (rInner - 0.16);
            const bz = Math.sin(ang) * (rInner - 0.16);
            const bol = makeMesh(`plaza_bollard_${i + 1}`, pBollardGeo, matMetal);
            bol.position.set(bx, L.islandTopY + 0.055, bz);
            islandGroup.add(bol);

            const cap = makeMesh(`plaza_bollard_glow_${i + 1}`, pCapGeo, matGlow, false);
            cap.position.set(bx, L.islandTopY + 0.38, bz);
            islandGroup.add(cap);
        }
        pBollardGeo.dispose();
        pCapGeo.dispose();
    }

    // 5. Raised Solid Road Markings (>= 0.014m, zero polygonOffset) & Painted Arrow Decals
    const dashGeo = makeRoundedBox(0.11, 0.016, 0.44, 0.003, 1, 2.6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const dash = makeMesh(`roundabout_ring_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(Math.cos(ang) * L.rLane, L.deckH + 0.007, Math.sin(ang) * L.rLane);
        dash.rotation.y = -ang;
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const approachDashGeo = makeRoundedBox(0.13, 0.016, 0.54, 0.003, 1, 2.6);
    const yieldToothGeo = makeRoundedBox(0.24, 0.016, 0.16, 0.003, 1, 2.6);
    const cardinalDirs = [
        { tag: 'n', x: 0, z: -1, rotY: 0 },
        { tag: 's', x: 0, z: 1, rotY: Math.PI },
        { tag: 'e', x: 1, z: 0, rotY: Math.PI * 0.5 },
        { tag: 'w', x: -1, z: 0, rotY: -Math.PI * 0.5 }
    ];
    for (const dir of cardinalDirs) {
        const ad = makeMesh(`approach_center_dash_${dir.tag}`, approachDashGeo, matStripe);
        ad.position.set(dir.x * 2.66, L.deckH + 0.007, dir.z * 2.66);
        ad.rotation.y = dir.rotY;
        animGroup.add(ad);

        for (const offset of [-0.52, 0.52]) {
            const tx = dir.x * 2.48 + (dir.z !== 0 ? offset : 0);
            const tz = dir.z * 2.48 + (dir.x !== 0 ? offset : 0);
            const yt = makeMesh(`yield_line_${dir.tag}_${offset > 0 ? 'a' : 'b'}`, yieldToothGeo, matStripe);
            yt.position.set(tx, L.deckH + 0.007, tz);
            yt.rotation.y = dir.rotY;
            animGroup.add(yt);
        }

        mountSurfaceDecal(`roundabout_arrow_${dir.tag}`, roadDeck, arrowDecalMat, [0.58, 0.58], {
            face: '+y',
            surfaceOffset: 0.0045,
            offsetUV: [dir.x * L.rLane, -dir.z * L.rLane],
            rollDeg: dir.rotY * (180 / Math.PI)
        });
    }
    approachDashGeo.dispose();
    yieldToothGeo.dispose();

    // 6. Recessed Storm Drains & Cat's-Eye Reflectors
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.42, 0.036, 0.034, 0.005, { upAxis: '+y' });
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const drain = markNamedPart(makeMesh(`roundabout_storm_drain_${i + 1}`, drainGeo, matMetal));
        drain.position.set(Math.cos(ang) * 2.52, L.deckH - 0.017, Math.sin(ang) * 2.52);
        drain.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const catEyeGeo = makeRoundedBox(0.08, 0.022, 0.08, 0.006, 1, 2.6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const ce = makeMesh(`roundabout_cateye_${i + 1}`, catEyeGeo, matGlow, false);
        ce.position.set(Math.cos(ang) * (L.rApron + 0.04), L.deckH + 0.010, Math.sin(ang) * (L.rApron + 0.04));
        ce.rotation.y = -ang;
        animGroup.add(ce);
    }
    catEyeGeo.dispose();

    // 7. Corner Street Furniture (Asymmetric Streetlamps, Chevron Signs & Safety Bollards)
    if (hasStreetFurniture) {
        const swTopY = L.deckH + L.curbH;
        const lampPoleGeo = makeLatheProfile([
            [0, 0],
            [0.095, 0],
            [0.082, 0.26],
            [0.052, 0.34],
            [0.036, 2.25],
            [0, 2.27]
        ], lodSeg(10, 8));
        const armCurve = makeTaperedTube([
            [0, 2.18, 0],
            [-0.14, 2.38, -0.14],
            [-0.42, 2.42, -0.42]
        ], [0.032, 0.028, 0.024], 8, 8);
        const lampHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.09, 0.32, 0.016, 1, 2.5));
        const lampGlowGeo = makeRoundedBox(0.18, 0.045, 0.24, 0.010, 1, 2.4);

        const lampCorners = [
            { tag: 'ne', x: 2.74, z: 2.74, rotY: 0 },
            { tag: 'sw', x: -2.74, z: -2.74, rotY: Math.PI }
        ];
        for (const lc of lampCorners) {
            const lampGrp = makeGroup(`roundabout_streetlamp_${lc.tag}`);
            lampGrp.position.set(lc.x, swTopY - 0.02, lc.z);
            lampGrp.rotation.y = lc.rotY;
            animGroup.add(lampGrp);

            lampGrp.add(markNamedPart(makeMesh(`streetlamp_pole_${lc.tag}`, lampPoleGeo, matMetal)));
            lampGrp.add(makeMesh(`streetlamp_arm_${lc.tag}`, armCurve, matMetal));

            const head = makeMesh(`streetlamp_head_${lc.tag}`, lampHeadGeo, matMetal);
            head.position.set(-0.44, 2.41, -0.44);
            head.rotation.y = Math.PI * 0.25;
            lampGrp.add(head);

            const lens = makeMesh(`streetlamp_glow_${lc.tag}`, lampGlowGeo, matGlow, false);
            lens.position.set(-0.44, 2.36, -0.44);
            lens.rotation.y = Math.PI * 0.25;
            lampGrp.add(lens);
        }
        lampPoleGeo.dispose();
        armCurve.dispose();
        lampHeadGeo.dispose();
        lampGlowGeo.dispose();

        const signPostGeo = makeLatheProfile([
            [0, 0],
            [0.042, 0],
            [0.032, 0.92],
            [0, 0.93]
        ], lodSeg(8, 6));
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.28, 0.045, 0.008, 1, 2.6));
        const signCorners = [
            { tag: 'nw', x: -2.72, z: 2.72, rotY: Math.PI * 0.25 },
            { tag: 'se', x: 2.72, z: -2.72, rotY: -Math.PI * 0.75 }
        ];
        for (const sc of signCorners) {
            const sGrp = makeGroup(`roundabout_chevron_sign_${sc.tag}`);
            sGrp.position.set(sc.x, swTopY - 0.02, sc.z);
            sGrp.rotation.y = sc.rotY;
            animGroup.add(sGrp);

            sGrp.add(makeMesh(`chevron_post_${sc.tag}`, signPostGeo, matMetal));
            const board = markNamedPart(makeMesh(`chevron_board_${sc.tag}`, signBoardGeo, matSign));
            board.position.set(0, 0.84, 0.01);
            sGrp.add(board);

            mountSurfaceDecal(`chevron_face_${sc.tag}`, board, chevronDecalMat, [0.54, 0.24], {
                face: '+z', surfaceOffset: 0.0045
            });
        }
        signPostGeo.dispose();
        signBoardGeo.dispose();

        const cornerBollardGeo = makeLatheProfile([
            [0, 0],
            [0.056, 0],
            [0.048, 0.56],
            [0.042, 0.62],
            [0, 0.64]
        ], lodSeg(8, 6));
        const bollardCoords = [
            { tag: 'ne', x: 2.54, z: 2.86 },
            { tag: 'nw', x: -2.54, z: 2.86 },
            { tag: 'se', x: 2.54, z: -2.86 },
            { tag: 'sw', x: -2.54, z: -2.86 }
        ];
        for (const bc of bollardCoords) {
            const cb = makeMesh(`corner_safety_bollard_${bc.tag}`, cornerBollardGeo, matMetal);
            cb.position.set(bc.x, swTopY - 0.02, bc.z);
            animGroup.add(cb);
        }
        cornerBollardGeo.dispose();
    }

    // 8. Modular 4-Way Road Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('snap_left', animGroup, [L.halfSnap, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });
    addSocket('snap_right', animGroup, [-L.halfSnap, L.deckH, 0], [0, -Math.PI * 0.5, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.islandTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(roadDeck, { name: 'col_roundabout_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(islandGroup, { name: 'col_roundabout_island', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}