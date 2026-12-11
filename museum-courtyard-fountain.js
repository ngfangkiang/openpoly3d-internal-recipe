// Asset: museum_courtyard_fountain | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Neoclassical vinyl-chibi museum courtyard fountain with ergonomic coping ledge,
// tiered bronze-accented marble basins, parabolic water arcs, night uplighting, and curator plaque.

export const meta = {
    id: 'museum_courtyard_fountain',
    name: 'Museum Courtyard Fountain',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['courtyard_centerpiece', 'ledge_seating', 'water_feature', 'night_illuminated'],
    sceneTags: ['museum', 'courtyard', 'fountain', 'marble', 'bronze', 'water', 'neoclassical', 'gallery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_bronze', options: ['carrara_bronze', 'travertine_gilded', 'basalt_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        tierCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3'] },
        hasCornerPlanters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carrara & Bronze Courtyard',
            values: { colorway: 'carrara_bronze', accentColor: '', basinRadius: 1.55, tierCount: '3', hasCornerPlanters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Atrium Basin',
            values: { colorway: 'travertine_gilded', accentColor: '', basinRadius: 1.25, tierCount: '2', hasCornerPlanters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Travertine Plaza',
            values: { colorway: 'travertine_gilded', accentColor: '', basinRadius: 1.85, tierCount: '3', hasCornerPlanters: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Gala Illuminated',
            values: { colorway: 'basalt_verdigris', accentColor: '#FF9E2C', basinRadius: 1.55, tierCount: '3', hasCornerPlanters: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Two-Tier Verdigris Garden',
            values: { colorway: 'basalt_verdigris', accentColor: '#00E5FF', basinRadius: 1.40, tierCount: '2', hasCornerPlanters: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['museum_vitrine_pedestal', 'gallery_velvet_bench', 'courtyard_bronze_lantern', 'neoclassical_column_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_bronze', 'travertine_gilded', 'basalt_verdigris'], 'carrara_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.25, 1.85, 1.55);
    const tierCount = pick(String(options.tierCount ?? '3'), ['2', '3'], '3');
    const hasCornerPlanters = options.hasCornerPlanters !== undefined ? Boolean(options.hasCornerPlanters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const isThreeTier = tierCount === '3';

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasCornerPlanters, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_bronze: {
            stone: '#EDE9E0', dark: '#676F7A', bronze: '#B5874B',
            water: '#6BC6E6', foam: '#EEF7FB', foliage: '#3B8C5A', glow: '#FF9E2C'
        },
        travertine_gilded: {
            stone: '#DFC9A4', dark: '#7E6B56', bronze: '#D4A24C',
            water: '#5ABCC9', foam: '#F4F7EE', foliage: '#528044', glow: '#FFB84D'
        },
        basalt_verdigris: {
            stone: '#4B5360', dark: '#2D333C', bronze: '#569484',
            water: '#4CAEE0', foam: '#E5F6FA', foliage: '#2E6F4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBase = basinRadius * S;
    const stepH = 0.11 * S;
    const basinH = 0.35 * S;
    const rimTopY = stepH + basinH;
    const pedBaseY = stepH + 0.04 * S;
    const pedTopY = pedBaseY + 0.54 * S;
    const bowl1BotY = pedTopY - 0.02 * S;
    const bowl1TopY = bowl1BotY + 0.32 * S;
    const col2BotY = bowl1TopY - 0.06 * S;
    const col2TopY = col2BotY + 0.56 * S;
    const bowl2BotY = col2TopY - 0.02 * S;
    const bowl2TopY = bowl2BotY + 0.25 * S;
    const finialBaseY = isThreeTier ? (bowl2TopY - 0.04 * S) : (bowl1TopY - 0.04 * S);
    const finialH = 0.54 * S;
    const finialTopY = finialBaseY + finialH;

    const L = strictLayout({
        S, rBase, rStep: rBase + 0.36 * S, stepH, basinH, rimTopY,
        rBasinInner: rBase - 0.21 * S,
        waterMainY: rimTopY - 0.085 * S,
        pedBaseY, pedTopY, rPedestal: 0.36 * S,
        bowl1BotY, bowl1TopY, rBowl1: rBase * 0.54,
        col2BotY, col2TopY, rCol2: 0.19 * S,
        bowl2BotY, bowl2TopY, rBowl2: rBase * 0.33,
        finialBaseY, finialH, finialTopY, rFinial: 0.17 * S,
        isThreeTier, hasCornerPlanters
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matDark = makeMat('mat_fountain_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_fountain_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matWater = makeMat('mat_fountain_water', 'glass_clear', {
        color: pal.water, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matFoam = makeMat('mat_fountain_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.42, metalness: 0.02
    });
    const matFoliage = makeMat('mat_fountain_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
        if (matByName.mat_fountain_dark) matByName.mat_fountain_dark.color.set(p.dark);
        if (matByName.mat_fountain_bronze) matByName.mat_fountain_bronze.color.set(p.bronze);
        if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
        if (matByName.mat_fountain_foam) matByName.mat_fountain_foam.color.set(p.foam);
        if (matByName.mat_fountain_foliage) matByName.mat_fountain_foliage.color.set(p.foliage);
        if (matByName.mat_fountain_glow) {
            matByName.mat_fountain_glow.color.set(g);
            setDayEmissive(matByName.mat_fountain_glow, g, 0.20);
            setNightEmissive(matByName.mat_fountain_glow, g, 1.65);
        }
    });

    // 1. Octagonal Stepped Courtyard Plinth
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rStep, Math.sin(a) * L.rStep]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.stepH, 0.022 * S, {
        axis: 'y', cornerRadius: 0.08 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('fountain_courtyard_plinth', plinthGeo, matDark));
    plinthMesh.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // 2. Main Sculpted Basin Wall with Ergonomic Bullnose Coping Ledge
    const basinSeg = lodSeg(16, 12);
    const basinProfile = [
        [0, L.stepH - 0.015 * S],
        [L.rBase + 0.02 * S, L.stepH - 0.015 * S],
        [L.rBase + 0.02 * S, L.stepH + 0.045 * S],
        [L.rBase - 0.02 * S, L.stepH + 0.065 * S],
        [L.rBase - 0.025 * S, L.rimTopY - 0.075 * S],
        [L.rBase + 0.045 * S, L.rimTopY - 0.055 * S],
        [L.rBase + 0.055 * S, L.rimTopY - 0.020 * S],
        [L.rBase + 0.032 * S, L.rimTopY],
        [L.rBasinInner + 0.018 * S, L.rimTopY],
        [L.rBasinInner - 0.012 * S, L.rimTopY - 0.028 * S],
        [L.rBasinInner, L.stepH + 0.095 * S],
        [L.rBasinInner - 0.06 * S, L.stepH + 0.055 * S],
        [0, L.stepH + 0.055 * S]
    ];
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, basinSeg));
    const basinMesh = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matStone));
    animGroup.add(basinMesh);
    basinGeo.dispose();

    // Basin floor mosaic ring & submerged bronze compass inlay
    const mosaicGeo = makeLatheProfile([
        [0, L.stepH + 0.052 * S],
        [L.rBasinInner - 0.08 * S, L.stepH + 0.052 * S],
        [L.rBasinInner - 0.09 * S, L.stepH + 0.066 * S],
        [0, L.stepH + 0.066 * S]
    ], basinSeg);
    const mosaicMesh = makeMesh('fountain_basin_mosaic_bed', mosaicGeo, matDark);
    animGroup.add(mosaicMesh);
    mosaicGeo.dispose();

    const compassRingGeo = makeLatheProfile([
        [0, L.stepH + 0.062 * S],
        [L.rBasinInner * 0.66, L.stepH + 0.062 * S],
        [L.rBasinInner * 0.66, L.stepH + 0.074 * S],
        [L.rBasinInner * 0.58, L.stepH + 0.074 * S],
        [L.rBasinInner * 0.58, L.stepH + 0.068 * S],
        [0, L.stepH + 0.068 * S]
    ], basinSeg);
    const compassMesh = makeMesh('fountain_bronze_inlay_ring', compassRingGeo, matBronze);
    animGroup.add(compassMesh);
    compassRingGeo.dispose();

    // 8 Outer Pilaster Buttresses & Bronze Medallion Studs
    const pilGeo = makeRoundedBox(0.16 * S, L.basinH - 0.05 * S, 0.10 * S, 0.020 * S, 2, smooth, 0.90);
    const studGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.046 * S, 0.016 * S], [0.028 * S, 0.026 * S], [0, 0.028 * S]
    ], 10);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const px = Math.sin(ang) * (L.rBase - 0.005 * S);
        const pz = Math.cos(ang) * (L.rBase - 0.005 * S);
        const pil = makeMesh(`fountain_basin_pilaster_${i + 1}`, pilGeo, matStone);
        pil.position.set(px, L.stepH + (L.basinH - 0.05 * S) * 0.5 + 0.01 * S, pz);
        pil.rotation.y = ang;
        animGroup.add(pil);

        const stud = makeMesh(`fountain_pilaster_medallion_${i + 1}`, studGeo, matBronze);
        stud.position.set(Math.sin(ang) * (L.rBase + 0.036 * S), L.stepH + L.basinH * 0.48, Math.cos(ang) * (L.rBase + 0.036 * S));
        stud.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(stud);
    }
    pilGeo.dispose();
    studGeo.dispose();

    // Rear (-Z) Bronze Maintenance Valve Wheel for Back 3/4 Storytelling
    const valveGroup = makeGroup('fountain_rear_service_valve');
    valveGroup.position.set(0, L.stepH + L.basinH * 0.42, -(L.rBase + 0.058 * S));
    const valveBossGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.042 * S], [0, 0.046 * S]], 10);
    const valveBoss = makeMesh('fountain_valve_boss', valveBossGeo, matBronze);
    valveBoss.rotation.x = -Math.PI * 0.5;
    valveGroup.add(valveBoss);
    valveBossGeo.dispose();
    const valveRimPts = [];
    const rValve = 0.072 * S;
    for (let vi = 0; vi <= 12; vi++) {
        const va = (vi / 12) * Math.PI * 2;
        valveRimPts.push([Math.cos(va) * rValve, Math.sin(va) * rValve, -0.036 * S]);
    }
    const valveRimGeo = makeTaperedTube(valveRimPts, 0.011 * S, 16, 6, { closed: true });
    valveGroup.add(makeMesh('fountain_valve_wheel', valveRimGeo, matBronze));
    valveRimGeo.dispose();
    makeStrutBetween('fountain_valve_spoke_h', [-rValve, 0, -0.036 * S], [rValve, 0, -0.036 * S], 0.008 * S, matBronze, { parent: valveGroup, embed: 0.006 * S });
    makeStrutBetween('fountain_valve_spoke_v', [0, -rValve, -0.036 * S], [0, rValve, -0.036 * S], 0.008 * S, matBronze, { parent: valveGroup, embed: 0.006 * S });
    animGroup.add(valveGroup);

    // 3. Main Water Surface
    const waterMainGeo = makeLatheProfile([
        [0, L.waterMainY - 0.022 * S],
        [L.rBasinInner + 0.012 * S, L.waterMainY - 0.022 * S],
        [L.rBasinInner + 0.012 * S, L.waterMainY],
        [0, L.waterMainY]
    ], basinSeg);
    const waterMainMesh = markNamedPart(makeMesh('fountain_water_pool_main', waterMainGeo, matWater, false));
    animGroup.add(waterMainMesh);
    waterMainGeo.dispose();

    // 4. Central Pedestal & Tier 1 Bowl
    const spireMeshes = [];
    const colSeg = lodSeg(14, 10);
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pedBaseY - 0.01 * S],
        [L.rPedestal * 1.16, L.pedBaseY - 0.01 * S],
        [L.rPedestal * 1.16, L.pedBaseY + 0.08 * S],
        [L.rPedestal * 0.96, L.pedBaseY + 0.14 * S],
        [L.rPedestal * 0.72, L.pedBaseY + 0.28 * S],
        [L.rPedestal * 0.66, L.pedTopY - 0.12 * S],
        [L.rPedestal * 0.84, L.pedTopY - 0.04 * S],
        [L.rPedestal * 0.88, L.pedTopY + 0.02 * S],
        [0, L.pedTopY + 0.02 * S]
    ], colSeg));
    const pedMesh = markNamedPart(makeMesh('fountain_central_pedestal', pedGeo, matStone));
    animGroup.add(pedMesh);
    spireMeshes.push(pedMesh);
    pedGeo.dispose();

    const pedCollarGeo = makeLatheProfile([
        [0, L.pedTopY - 0.13 * S],
        [L.rPedestal * 0.78, L.pedTopY - 0.13 * S],
        [L.rPedestal * 0.82, L.pedTopY - 0.08 * S],
        [L.rPedestal * 0.74, L.pedTopY - 0.05 * S],
        [0, L.pedTopY - 0.05 * S]
    ], colSeg);
    const pedCollar = makeMesh('fountain_pedestal_bronze_collar', pedCollarGeo, matBronze);
    animGroup.add(pedCollar);
    pedCollarGeo.dispose();

    const bowl1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bowl1BotY],
        [L.rPedestal * 0.82, L.bowl1BotY],
        [L.rBowl1 * 0.56, L.bowl1BotY + 0.08 * S],
        [L.rBowl1 * 0.94, L.bowl1TopY - 0.11 * S],
        [L.rBowl1 * 1.04, L.bowl1TopY - 0.04 * S],
        [L.rBowl1 * 1.02, L.bowl1TopY],
        [L.rBowl1 * 0.90, L.bowl1TopY],
        [L.rBowl1 * 0.84, L.bowl1TopY - 0.045 * S],
        [L.rBowl1 * 0.58, L.bowl1BotY + 0.11 * S],
        [0, L.bowl1BotY + 0.10 * S]
    ], basinSeg));
    const bowl1Mesh = markNamedPart(makeMesh('fountain_tier1_bowl', bowl1Geo, matStone));
    animGroup.add(bowl1Mesh);
    spireMeshes.push(bowl1Mesh);
    bowl1Geo.dispose();

    const water1Y = L.bowl1TopY - 0.042 * S;
    const water1Geo = makeLatheProfile([
        [0, water1Y - 0.015 * S],
        [L.rBowl1 * 0.89, water1Y - 0.015 * S],
        [L.rBowl1 * 0.89, water1Y],
        [0, water1Y]
    ], basinSeg);
    animGroup.add(makeMesh('fountain_water_pool_tier1', water1Geo, matWater, false));
    water1Geo.dispose();

    // 4 Bronze Spout Rosettes & Under-Lip Accent Uplights on Tier 1
    const spoutGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.025 * S], [0.024 * S, 0.095 * S], [0.018 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);
    const lipBeadGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const sp = makeMesh(`fountain_tier1_spout_${i + 1}`, spoutGeo, matBronze);
        sp.position.set(Math.sin(ang) * (L.rBowl1 * 0.96), L.bowl1TopY - 0.045 * S, Math.cos(ang) * (L.rBowl1 * 0.96));
        sp.rotation.set(Math.PI * 0.56, 0, -ang);
        animGroup.add(sp);

        const bead = makeMesh(`fountain_tier1_lip_glow_${i + 1}`, lipBeadGeo, matGlow, false);
        bead.position.set(Math.sin(ang) * (L.rBowl1 * 0.80), L.bowl1BotY + 0.095 * S, Math.cos(ang) * (L.rBowl1 * 0.80));
        animGroup.add(bead);
    }
    spoutGeo.dispose();
    lipBeadGeo.dispose();

    // 5. Optional Upper Tier 2 Column & Bowl (Structure Knob: tierCount === '3')
    if (L.isThreeTier) {
        const col2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.col2BotY],
            [L.rCol2 * 1.28, L.col2BotY],
            [L.rCol2 * 1.05, L.col2BotY + 0.10 * S],
            [L.rCol2 * 0.84, L.col2BotY + 0.28 * S],
            [L.rCol2 * 0.96, L.col2TopY - 0.08 * S],
            [L.rCol2 * 1.15, L.col2TopY + 0.02 * S],
            [0, L.col2TopY + 0.02 * S]
        ], colSeg));
        const col2Mesh = markNamedPart(makeMesh('fountain_tier2_column', col2Geo, matStone));
        animGroup.add(col2Mesh);
        spireMeshes.push(col2Mesh);
        col2Geo.dispose();

        const bowl2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.bowl2BotY],
            [L.rCol2 * 1.08, L.bowl2BotY],
            [L.rBowl2 * 0.62, L.bowl2BotY + 0.06 * S],
            [L.rBowl2 * 0.96, L.bowl2TopY - 0.08 * S],
            [L.rBowl2 * 1.05, L.bowl2TopY - 0.03 * S],
            [L.rBowl2 * 1.02, L.bowl2TopY],
            [L.rBowl2 * 0.88, L.bowl2TopY],
            [L.rBowl2 * 0.80, L.bowl2TopY - 0.04 * S],
            [0, L.bowl2BotY + 0.08 * S]
        ], colSeg));
        const bowl2Mesh = markNamedPart(makeMesh('fountain_tier2_bowl', bowl2Geo, matStone));
        animGroup.add(bowl2Mesh);
        spireMeshes.push(bowl2Mesh);
        bowl2Geo.dispose();

        const water2Y = L.bowl2TopY - 0.036 * S;
        const water2Geo = makeLatheProfile([
            [0, water2Y - 0.012 * S],
            [L.rBowl2 * 0.86, water2Y - 0.012 * S],
            [L.rBowl2 * 0.86, water2Y],
            [0, water2Y]
        ], colSeg);
        animGroup.add(makeMesh('fountain_water_pool_tier2', water2Geo, matWater, false));
        water2Geo.dispose();
    }

    // 6. Sculpted Bronze Finial Urn & Crown Plume
    const urnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.finialBaseY],
        [L.rFinial * 0.92, L.finialBaseY],
        [L.rFinial * 0.62, L.finialBaseY + 0.09 * S],
        [L.rFinial * 1.08, L.finialBaseY + 0.24 * S],
        [L.rFinial * 0.98, L.finialBaseY + 0.34 * S],
        [L.rFinial * 0.48, L.finialBaseY + 0.41 * S],
        [L.rFinial * 0.68, L.finialBaseY + 0.48 * S],
        [L.rFinial * 0.24, L.finialTopY],
        [0, L.finialTopY]
    ], colSeg));
    const urnMesh = markNamedPart(makeMesh('fountain_bronze_finial_urn', urnGeo, matBronze));
    animGroup.add(urnMesh);
    spireMeshes.push(urnMesh);
    urnGeo.dispose();

    // Twin Bronze Scroll Handles on Finial Urn
    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * L.rFinial * 0.82, L.finialBaseY + 0.16 * S, 0],
            [sgn * L.rFinial * 1.48, L.finialBaseY + 0.24 * S, 0],
            [sgn * L.rFinial * 1.38, L.finialBaseY + 0.38 * S, 0],
            [sgn * L.rFinial * 0.62, L.finialBaseY + 0.40 * S, 0]
        ];
        const hGeo = makeTaperedTube(handlePts, [0.018 * S, 0.022 * S, 0.018 * S, 0.014 * S], 10, 6);
        animGroup.add(makeMesh(`fountain_finial_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matBronze));
        hGeo.dispose();
    }

    // Central Top Water Plume & Foam Crown
    const plumeGeo = makeLatheProfile([
        [0, L.finialTopY - 0.02 * S],
        [0.032 * S, L.finialTopY - 0.02 * S],
        [0.024 * S, L.finialTopY + 0.18 * S],
        [0.075 * S, L.finialTopY + 0.32 * S],
        [0.048 * S, L.finialTopY + 0.37 * S],
        [0, L.finialTopY + 0.38 * S]
    ], 10);
    animGroup.add(makeMesh('fountain_crown_water_plume', plumeGeo, matWater, false));
    plumeGeo.dispose();

    const crownFoamGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.1, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 11 });
    const crownFoam = makeMesh('fountain_crown_foam_cap', crownFoamGeo, matFoam, false);
    crownFoam.position.set(0, L.finialTopY + 0.32 * S, 0);
    animGroup.add(crownFoam);
    crownFoamGeo.dispose();

    // 7. Parabolic Water Arcs & Foam Splash Rings
    const addWaterArc = (name, rStart, yStart, rEnd, yEnd, apexLift, angRad, rJet) => {
        const ca = Math.cos(angRad), sa = Math.sin(angRad);
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const r = rStart + (rEnd - rStart) * t;
            const y = yStart + (yEnd - yStart) * t + Math.sin(t * Math.PI) * apexLift;
            pts.push([sa * r, y, ca * r]);
        }
        const arcGeo = makeTaperedTube(pts, [rJet * 0.85, rJet * 1.0, rJet * 1.15, rJet * 1.25], 10, 6);
        animGroup.add(makeMesh(name, arcGeo, matWater, false));
        arcGeo.dispose();

        const splashGeo = makeSmoothBlob(rJet * 3.1, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.2, scaleY: 0.32, scaleZ: 1.2, seed: Math.floor(angRad * 19) + 3 });
        const splash = makeMesh(`${name}_foam`, splashGeo, matFoam, false);
        splash.position.set(sa * rEnd, yEnd + 0.008 * S, ca * rEnd);
        animGroup.add(splash);
        splashGeo.dispose();
    };

    // Upper arcs from finial to highest bowl
    const topTargetR = L.isThreeTier ? L.rBowl2 * 0.58 : L.rBowl1 * 0.56;
    const topTargetY = L.isThreeTier ? (L.bowl2TopY - 0.036 * S) : water1Y;
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        addWaterArc(`fountain_top_jet_${i + 1}`, L.rFinial * 0.35, L.finialTopY + 0.24 * S, topTargetR, topTargetY, 0.14 * S, ang, 0.017 * S);
    }

    // Mid arcs from Tier 2 bowl to Tier 1 bowl
    if (L.isThreeTier) {
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            addWaterArc(`fountain_mid_jet_${i + 1}`, L.rBowl2 * 0.94, L.bowl2TopY - 0.03 * S, L.rBowl1 * 0.64, water1Y, 0.06 * S, ang, 0.018 * S);
        }
    }

    // Main lower arcs from Tier 1 bronze spouts into main courtyard basin
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        addWaterArc(`fountain_main_jet_${i + 1}`, L.rBowl1 * 1.02, L.bowl1TopY - 0.055 * S, L.rBasinInner * 0.72, L.waterMainY, 0.08 * S, ang, 0.022 * S);
    }

    // 8. Submersible Bronze Uplights Inside Main Basin (Night Atmosphere)
    const lampBodyGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.064 * S, 0.055 * S], [0.048 * S, 0.075 * S], [0, 0.075 * S]], 10);
    const lampLensGeo = new THREE.SphereGeometry(0.038 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const rLamp = L.rPedestal * 1.55;
        const lx = Math.sin(ang) * rLamp;
        const lz = Math.cos(ang) * rLamp;
        const lamp = makeMesh(`fountain_submersible_lamp_${i + 1}`, lampBodyGeo, matBronze);
        lamp.position.set(lx, L.stepH + 0.065 * S, lz);
        lamp.rotation.set(-Math.cos(ang) * 0.28, 0, Math.sin(ang) * 0.28);
        animGroup.add(lamp);

        const lens = makeMesh(`fountain_submersible_lens_${i + 1}`, lampLensGeo, matGlow, false);
        lens.position.set(lx * 0.94, L.stepH + 0.132 * S, lz * 0.94);
        animGroup.add(lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();

    // 9. Asymmetric Floating Lotus Pads & Submerged Wishing Coins (Top-Down Storytelling)
    const padGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.14, scaleZ: 1.0, seed: 29 });
    for (const [idx, px, pz, sc] of [
        [1, -L.rBasinInner * 0.48, -L.rBasinInner * 0.36, 1.0],
        [2, -L.rBasinInner * 0.62, -L.rBasinInner * 0.20, 0.78]
    ]) {
        const pad = makeMesh(`fountain_lotus_pad_${idx}`, padGeo, matFoliage);
        pad.position.set(px, L.waterMainY + 0.004 * S, pz);
        pad.scale.setScalar(sc);
        pad.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pad);
    }
    padGeo.dispose();

    // 10. Hero Asymmetric Museum Curator Plaque Lectern (Front-Right Plinth)
    const plaqueAng = -Math.PI * 0.22;
    const plaqueDist = L.rBase + 0.18 * S;
    const plaqueGroup = markNamedPart(makeGroup('fountain_curator_plaque_stand'));
    plaqueGroup.position.set(Math.sin(plaqueAng) * plaqueDist, L.stepH - 0.01 * S, Math.cos(plaqueAng) * plaqueDist);
    plaqueGroup.rotation.y = plaqueAng;

    const standBaseGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.18 * S, 0.012 * S, 2, smooth);
    const standBase = makeMesh('fountain_plaque_base', standBaseGeo, matBronze);
    standBase.position.set(0, 0.022 * S, 0);
    plaqueGroup.add(standBase);
    standBaseGeo.dispose();

    makeStrutBetween('fountain_plaque_post', [0, 0.03 * S, 0], [0, 0.64 * S, 0], 0.022 * S, matBronze, { parent: plaqueGroup, embed: 0.015 * S });

    const plaqueHead = makeGroup('fountain_plaque_head');
    plaqueHead.position.set(0, 0.66 * S, 0.01 * S);
    plaqueHead.rotation.x = -0.58;
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.028 * S, 0.010 * S, 2, smooth));
    const plaqueFrame = makeMesh('fountain_plaque_frame', plaqueFrameGeo, matBronze);
    plaqueHead.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_fountain_plaque', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#232730';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F6E8C8';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('COURTYARD FOUNTAIN', w * 0.5, h * 0.38, w - 76);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(w * 0.24, h * 0.48, w * 0.52, 5);
        ctx2d.fillStyle = '#D0D6E0';
        ctx2d.font = '24px Georgia, serif';
        ctx2d.fillText('GALLERY WING · EST. 1894', w * 0.5, h * 0.68, w - 84);
        ctx2d.font = 'italic 20px Georgia, serif';
        ctx2d.fillText('CARRARA MARBLE & BRONZE', w * 0.5, h * 0.84, w - 84);
    }, { width: 512, height: 320, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('fountain_plaque_inscription', plaqueFrame, matPlaque, [0.32 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: plaqueHead
    });

    plaqueGroup.add(plaqueHead);
    animGroup.add(plaqueGroup);

    // 11. Optional 4 Corner Marble Urn Planters with Vinyl Cloud-Puff Topiaries (Structure Knob)
    if (L.hasCornerPlanters) {
        const planterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.15 * S, 0.05 * S], [0.095 * S, 0.13 * S],
            [0.165 * S, 0.27 * S], [0.185 * S, 0.34 * S], [0.162 * S, 0.35 * S],
            [0.140 * S, 0.31 * S], [0, 0.31 * S]
        ], 12));
        const collarGeo = makeLatheProfile([
            [0, 0.26 * S], [0.172 * S, 0.26 * S], [0.178 * S, 0.285 * S], [0.168 * S, 0.30 * S], [0, 0.30 * S]
        ], 12);
        const topiaryBaseGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 41 });
        const topiaryCapGeo = makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.0, seed: 53 });

        const rCorner = L.rBase + 0.17 * S;
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.sin(ang) * rCorner;
            const cz = Math.cos(ang) * rCorner;
            const urn = markNamedPart(makeMesh(`fountain_corner_planter_${ci + 1}`, planterGeo, matStone));
            urn.position.set(cx, L.stepH - 0.012 * S, cz);
            const col = makeMesh(`fountain_planter_collar_${ci + 1}`, collarGeo, matBronze);
            col.position.set(cx, L.stepH - 0.012 * S, cz);
            const bush = makeMesh(`fountain_planter_topiary_${ci + 1}`, topiaryBaseGeo, matFoliage);
            bush.position.set(cx, L.stepH + 0.44 * S, cz);
            bush.rotation.y = ci * 1.1;
            const cap = makeMesh(`fountain_planter_topiary_cap_${ci + 1}`, topiaryCapGeo, matFoliage);
            cap.position.set(cx, L.stepH + 0.62 * S, cz);
            cap.rotation.y = ci * 0.8 + 0.4;
            animGroup.add(urn, col, bush, cap);
        }
        planterGeo.dispose();
        collarGeo.dispose();
        topiaryBaseGeo.dispose();
        topiaryCapGeo.dispose();
    }

    // 12. Sockets & Analytical Colliders
    addSocket('seat_point_1', animGroup, [0, L.rimTopY, L.rBase - 0.09 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [0, L.rimTopY, -(L.rBase - 0.09 * S)], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.finialTopY + 0.36 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, basinMesh], { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spireMeshes, { name: 'col_fountain_spire', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}