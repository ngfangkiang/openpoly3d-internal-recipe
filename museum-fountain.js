// Asset: museum_fountain | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered octagonal marble atrium fountain with brass spouts, arcing water jets, armillary finial, curator plaque & rear service hatch.

export const meta = {
    id: 'museum_fountain',
    name: 'Museum Atrium Fountain',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['museum_centerpiece', 'water_feature', 'surface_placement', 'night_uplight'],
    sceneTags: ['museum', 'fountain', 'gallery', 'atrium', 'marble', 'sculpture', 'water', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_brass', options: ['carrara_brass', 'travertine_bronze', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        tierCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Atrium Fountain', values: { colorway: 'carrara_brass', accentColor: '', basinRadius: 1.35, tierCount: 2, hasLanternPosts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gallery Basin', values: { colorway: 'travertine_bronze', accentColor: '', basinRadius: 1.05, tierCount: 1, hasLanternPosts: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Three-Tier Centerpiece', values: { colorway: 'carrara_brass', accentColor: '', basinRadius: 1.65, tierCount: 3, hasLanternPosts: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Gala Illuminated', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', basinRadius: 1.50, tierCount: 3, hasLanternPosts: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Spire Fountain', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', basinRadius: 1.20, tierCount: 3, hasLanternPosts: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_vitrine_case', 'museum_velvet_bench', 'museum_marble_bust_plinth', 'museum_info_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, inferSpatialPropRoleProfile,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_brass', 'travertine_bronze', 'obsidian_gold'], 'carrara_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.05, 1.65, 1.35);
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasLanternPosts, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_brass: {
            marble: '#EFEAE0', stoneDark: '#686E78', brass: '#D4A24C', iron: '#343A44',
            water: '#4CC2DA', poolBed: '#2B7D94', foam: '#E6F7FA', velvet: '#8B2635', glow: '#FF9E2C'
        },
        travertine_bronze: {
            marble: '#DFC9A6', stoneDark: '#6A5B4B', brass: '#B8844A', iron: '#3B3028',
            water: '#52B8B8', poolBed: '#2F6F74', foam: '#EBF6F2', velvet: '#2E5A4C', glow: '#FFBE55'
        },
        obsidian_gold: {
            marble: '#3A404B', stoneDark: '#232730', brass: '#E2B456', iron: '#1B1F26',
            water: '#38C8E8', poolBed: '#1B5B74', foam: '#D8F5FF', velvet: '#26437A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rBasinInner = (basinRadius - 0.19) * S;
    const rPlinth = (basinRadius + 0.30) * S;
    const plinthH = 0.12 * S;
    const riserH = 0.10 * S;
    const basinWallH = 0.48 * S;
    const basinBaseY = plinthH + riserH - 0.015 * S;
    const basinTopY = basinBaseY + basinWallH;
    const poolFloorY = basinBaseY + 0.08 * S;
    const waterY = basinTopY - 0.09 * S;
    const tier1Y = basinTopY + 0.56 * S;
    const tier2Y = tier1Y + 0.56 * S;
    const tier3Y = tier2Y + 0.46 * S;
    const topBowlY = tierCount === 1 ? tier1Y : (tierCount === 2 ? tier2Y : tier3Y);

    const L = strictLayout({
        S, rBasin, rBasinInner, rPlinth, plinthH, riserH, basinWallH,
        basinBaseY, basinTopY, poolFloorY, waterY,
        rColBase: 0.28 * S, rTier1: Math.min(0.68 * S, rBasinInner * 0.62),
        rTier2: Math.min(0.46 * S, rBasinInner * 0.44),
        rTier3: Math.min(0.30 * S, rBasinInner * 0.30),
        tier1Y, tier2Y, tier3Y, topBowlY,
        finialTopY: topBowlY + 0.62 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matMarble = makeMat('mat_fnt_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.85, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_fnt_granite', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_fnt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_fnt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPoolBed = makeMat('mat_fnt_pool_bed', 'secondary_trim', {
        color: pal.poolBed, roughness: 0.42, metalness: 0.06, microKind: 'stone'
    });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide, renderOrder: 4
    });
    registerMaterialEffect(matWater, { scrollUV: [0.025, 0.018] });

    const matFoam = makeMat('mat_fnt_foam', 'primary_surface', {
        color: pal.foam, roughness: 0.26, metalness: 0.04
    });
    const matVelvet = makeMat('mat_fnt_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_marble) matByName.mat_fnt_marble.color.set(p.marble);
        if (matByName.mat_fnt_granite) matByName.mat_fnt_granite.color.set(p.stoneDark);
        if (matByName.mat_fnt_brass) matByName.mat_fnt_brass.color.set(p.brass);
        if (matByName.mat_fnt_iron) matByName.mat_fnt_iron.color.set(p.iron);
        if (matByName.mat_fnt_water) matByName.mat_fnt_water.color.set(p.water);
        if (matByName.mat_fnt_pool_bed) matByName.mat_fnt_pool_bed.color.set(p.poolBed);
        if (matByName.mat_fnt_velvet) matByName.mat_fnt_velvet.color.set(p.velvet);
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.22);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.55);
        }
    });

    const OCT_ROT = Math.PI / 8;

    // 1. Stepped Octagonal Plinth & Riser
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.03 * S, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinth = markNamedPart(makeMesh('fountain_plinth_base', plinthGeo, matStoneDark));
    plinth.rotation.y = OCT_ROT;
    animGroup.add(plinth);
    plinthGeo.dispose();

    const rRiser = L.rBasin + 0.12 * S;
    const riserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.015 * S], [rRiser, L.plinthH - 0.015 * S],
        [rRiser, L.plinthH + L.riserH * 0.75], [rRiser - 0.025 * S, L.plinthH + L.riserH],
        [0, L.plinthH + L.riserH]
    ], 8));
    const riser = markNamedPart(makeMesh('fountain_plinth_riser', riserGeo, matMarble));
    riser.rotation.y = OCT_ROT;
    animGroup.add(riser);
    riserGeo.dispose();

    // 2. Sculpted Hollow Octagonal Basin Wall
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinBaseY],
        [L.rBasin + 0.04 * S, L.basinBaseY],
        [L.rBasin + 0.04 * S, L.basinBaseY + 0.07 * S],
        [L.rBasin - 0.02 * S, L.basinBaseY + 0.13 * S],
        [L.rBasin - 0.02 * S, L.basinTopY - 0.11 * S],
        [L.rBasin + 0.065 * S, L.basinTopY - 0.055 * S],
        [L.rBasin + 0.065 * S, L.basinTopY],
        [L.rBasinInner - 0.02 * S, L.basinTopY],
        [L.rBasinInner, L.basinTopY - 0.045 * S],
        [L.rBasinInner, L.poolFloorY],
        [0, L.poolFloorY]
    ], 8));
    const basin = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matMarble));
    basin.rotation.y = OCT_ROT;
    animGroup.add(basin);
    basinGeo.dispose();

    // 3. Basin Floor Bed, Translucent Water Surface & Concentric Ripple Rings
    const bedGeo = makeLatheProfile([
        [0, L.poolFloorY + 0.008 * S],
        [L.rBasinInner - 0.015 * S, L.poolFloorY + 0.008 * S],
        [L.rBasinInner - 0.015 * S, L.poolFloorY + 0.024 * S],
        [0, L.poolFloorY + 0.024 * S]
    ], 8);
    const poolBed = makeMesh('fountain_pool_bed', bedGeo, matPoolBed);
    poolBed.rotation.y = OCT_ROT;
    animGroup.add(poolBed);
    bedGeo.dispose();

    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.018 * S],
        [L.rBasinInner - 0.01 * S, L.waterY - 0.018 * S],
        [L.rBasinInner - 0.01 * S, L.waterY],
        [0, L.waterY]
    ], 8);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterSurface.rotation.y = OCT_ROT;
    animGroup.add(waterSurface);
    waterGeo.dispose();

    for (const [idx, rRip] of [0.46 * S, 0.74 * S].entries()) {
        if (rRip < L.rBasinInner - 0.14 * S) {
            const ripGeo = makeLatheProfile([
                [rRip - 0.025 * S, L.waterY + 0.004 * S],
                [rRip, L.waterY + 0.014 * S],
                [rRip + 0.025 * S, L.waterY + 0.004 * S],
                [rRip, L.waterY - 0.004 * S],
                [rRip - 0.025 * S, L.waterY + 0.004 * S]
            ], 20);
            const rip = makeMesh(`fountain_water_ripple_${idx + 1}`, ripGeo, matFoam, false);
            animGroup.add(rip);
            ripGeo.dispose();
        }
    }

    // 4. Eight Corner Pilasters & Eight Brass Rosettes on Basin Exterior
    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.basinWallH - 0.06 * S, 0.11 * S, 0.018 * S, 2, L.smooth, 0.90));
    const rosGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.058 * S, 0.018 * S],
        [0.032 * S, 0.030 * S], [0, 0.034 * S]
    ], 10);
    rosGeo.rotateX(Math.PI * 0.5);

    const apothem = (L.rBasin - 0.02 * S) * Math.cos(OCT_ROT);
    for (let i = 0; i < 8; i++) {
        const cornerAng = OCT_ROT + (i * Math.PI) / 4;
        const px = Math.sin(cornerAng) * (L.rBasin - 0.015 * S);
        const pz = Math.cos(cornerAng) * (L.rBasin - 0.015 * S);
        const pil = makeMesh(`fountain_basin_pilaster_${i + 1}`, pilGeo, matStoneDark);
        pil.position.set(px, L.basinBaseY + L.basinWallH * 0.5, pz);
        pil.rotation.y = cornerAng;
        animGroup.add(pil);

        const faceAng = (i * Math.PI) / 4;
        if (i !== 0 && i !== 4) {
            const rx = Math.sin(faceAng) * (apothem - 0.008 * S);
            const rz = Math.cos(faceAng) * (apothem - 0.008 * S);
            const ros = makeMesh(`fountain_basin_rosette_${i + 1}`, rosGeo, matBrass);
            ros.position.set(rx, L.basinBaseY + L.basinWallH * 0.48, rz);
            ros.rotation.y = faceAng;
            animGroup.add(ros);
        }
    }
    pilGeo.dispose();
    rosGeo.dispose();

    // 5. Four Submerged Underwater Uplight Pods (Localized Night Emissives)
    const podGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.068 * S, 0.055 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);
    const podLensGeo = new THREE.SphereGeometry(0.044 * S, 10, 6);
    const rPod = Math.max(0.44 * S, L.rBasinInner * 0.54);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + (i * Math.PI) / 2;
        const ux = Math.sin(ang) * rPod;
        const uz = Math.cos(ang) * rPod;
        const pod = makeMesh(`fountain_uplight_pod_${i + 1}`, podGeo, matBrass);
        pod.position.set(ux, L.poolFloorY + 0.012 * S, uz);
        const lens = makeMesh(`fountain_uplight_lens_${i + 1}`, podLensGeo, matGlow, false);
        lens.scale.set(1, 0.48, 1);
        lens.position.set(ux, L.poolFloorY + 0.075 * S, uz);
        animGroup.add(pod, lens);
    }
    podGeo.dispose();
    podLensGeo.dispose();

    // 6. Central Fluted Pedestal Column & 4 Cardinal Brass Spout Jets
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.poolFloorY - 0.02 * S],
        [L.rColBase + 0.08 * S, L.poolFloorY - 0.02 * S],
        [L.rColBase + 0.08 * S, L.poolFloorY + 0.08 * S],
        [L.rColBase, L.poolFloorY + 0.16 * S],
        [L.rColBase * 0.86, L.waterY + 0.06 * S],
        [L.rColBase * 0.72, L.tier1Y - 0.24 * S],
        [L.rColBase * 0.88, L.tier1Y - 0.14 * S],
        [L.rColBase * 0.68, L.tier1Y - 0.06 * S],
        [0, L.tier1Y - 0.06 * S]
    ], 14));
    const centralPedestal = markNamedPart(makeMesh('fountain_central_pedestal', pedGeo, matMarble));
    animGroup.add(centralPedestal);
    pedGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rColBase * 0.74, L.waterY + 0.05 * S],
        [L.rColBase * 0.94, L.waterY + 0.08 * S],
        [L.rColBase * 0.94, L.waterY + 0.14 * S],
        [L.rColBase * 0.74, L.waterY + 0.16 * S],
        [L.rColBase * 0.74, L.waterY + 0.05 * S]
    ], 14);
    animGroup.add(makeMesh('fountain_pedestal_brass_collar', collarGeo, matBrass));
    collarGeo.dispose();

    const spoutHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.11 * S, 0.09 * S, 0.018 * S, 2, L.smooth));
    const spoutY = L.waterY + 0.24 * S;
    const rJetLand = Math.min(L.rBasinInner - 0.20 * S, L.rColBase + 0.56 * S);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const rStart = L.rColBase * 0.78;
        const housing = makeMesh(`fountain_spout_mask_${i + 1}`, spoutHousingGeo, matBrass);
        housing.position.set(dx * rStart, spoutY, dz * rStart);
        housing.rotation.y = ang;
        animGroup.add(housing);

        const nozzleGeo = makeTaperedTube([
            [dx * (rStart - 0.01 * S), spoutY, dz * (rStart - 0.01 * S)],
            [dx * (rStart + 0.09 * S), spoutY + 0.01 * S, dz * (rStart + 0.09 * S)],
            [dx * (rStart + 0.13 * S), spoutY - 0.02 * S, dz * (rStart + 0.13 * S)]
        ], [0.028 * S, 0.022 * S, 0.018 * S], 6, 8);
        animGroup.add(makeMesh(`fountain_spout_nozzle_${i + 1}`, nozzleGeo, matBrass));
        nozzleGeo.dispose();

        const arcPts = [];
        for (let s = 0; s <= 7; s++) {
            const t = s / 7;
            const rCur = (rStart + 0.11 * S) + (rJetLand - (rStart + 0.11 * S)) * t;
            const yCur = (spoutY - 0.02 * S) * (1 - t) + (L.waterY - 0.02 * S) * t + Math.sin(t * Math.PI) * 0.14 * S;
            arcPts.push([dx * rCur, yCur, dz * rCur]);
        }
        const jetGeo = makeTaperedTube(arcPts, [0.014 * S, 0.018 * S, 0.020 * S, 0.022 * S, 0.024 * S, 0.026 * S, 0.028 * S, 0.032 * S], 10, 6);
        animGroup.add(makeMesh(`fountain_base_water_jet_${i + 1}`, jetGeo, matWater, false));
        jetGeo.dispose();
    }
    spoutHousingGeo.dispose();

    // 7. Tiered Sculpted Bowls & Cascading Water Streams (1..3 Tiers)
    const tierSpecs = [
        { idx: 1, y: L.tier1Y, rOuter: L.rTier1, hBowl: 0.17 * S, dropY: L.waterY - 0.02 * S, rDrop: L.rTier1 + 0.14 * S, stemFromY: null },
        { idx: 2, y: L.tier2Y, rOuter: L.rTier2, hBowl: 0.15 * S, dropY: L.tier1Y - 0.03 * S, rDrop: L.rTier2 + 0.11 * S, stemFromY: L.tier1Y - 0.08 * S },
        { idx: 3, y: L.tier3Y, rOuter: L.rTier3, hBowl: 0.13 * S, dropY: L.tier2Y - 0.03 * S, rDrop: L.rTier3 + 0.09 * S, stemFromY: L.tier2Y - 0.07 * S }
    ];

    for (let ti = 0; ti < tierCount; ti++) {
        const ts = tierSpecs[ti];
        if (ts.stemFromY !== null) {
            const rStem = ts.rOuter * 0.34;
            const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, ts.stemFromY],
                [rStem * 1.25, ts.stemFromY],
                [rStem * 0.90, ts.stemFromY + 0.10 * S],
                [rStem * 0.78, ts.y - ts.hBowl - 0.06 * S],
                [rStem * 1.15, ts.y - ts.hBowl + 0.02 * S],
                [0, ts.y - ts.hBowl + 0.02 * S]
            ], 12));
            animGroup.add(makeMesh(`fountain_tier${ts.idx}_stem`, stemGeo, matMarble));
            stemGeo.dispose();
        }

        const rIn = ts.rOuter - 0.065 * S;
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ts.y - ts.hBowl],
            [ts.rOuter * 0.36, ts.y - ts.hBowl],
            [ts.rOuter * 0.72, ts.y - ts.hBowl * 0.62],
            [ts.rOuter, ts.y - 0.03 * S],
            [ts.rOuter + 0.028 * S, ts.y],
            [rIn, ts.y],
            [rIn * 0.88, ts.y - ts.hBowl * 0.56],
            [0, ts.y - ts.hBowl * 0.62]
        ], 16));
        const bowlMesh = markNamedPart(makeMesh(`fountain_tier${ts.idx}_bowl`, bowlGeo, matMarble));
        animGroup.add(bowlMesh);
        bowlGeo.dispose();

        const rimGeo = makeLatheProfile([
            [ts.rOuter - 0.01 * S, ts.y - 0.025 * S],
            [ts.rOuter + 0.036 * S, ts.y - 0.015 * S],
            [ts.rOuter + 0.036 * S, ts.y + 0.008 * S],
            [ts.rOuter - 0.01 * S, ts.y + 0.008 * S],
            [ts.rOuter - 0.01 * S, ts.y - 0.025 * S]
        ], 16);
        animGroup.add(makeMesh(`fountain_tier${ts.idx}_brass_rim`, rimGeo, matBrass));
        rimGeo.dispose();

        const tWaterGeo = makeLatheProfile([
            [0, ts.y - 0.036 * S], [rIn - 0.008 * S, ts.y - 0.036 * S],
            [rIn - 0.008 * S, ts.y - 0.022 * S], [0, ts.y - 0.022 * S]
        ], 14);
        animGroup.add(makeMesh(`fountain_tier${ts.idx}_water`, tWaterGeo, matWater, false));
        tWaterGeo.dispose();

        const angOff = ti % 2 === 0 ? Math.PI * 0.25 : 0;
        for (let si = 0; si < 4; si++) {
            const ang = angOff + (si * Math.PI) / 2;
            const dx = Math.sin(ang), dz = Math.cos(ang);
            const cascadePts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const rCur = (ts.rOuter + 0.01 * S) + (ts.rDrop - (ts.rOuter + 0.01 * S)) * Math.pow(t, 0.75);
                const yCur = (ts.y - 0.015 * S) * (1 - t * t) + ts.dropY * (t * t) + Math.sin(t * Math.PI) * 0.035 * S;
                cascadePts.push([dx * rCur, yCur, dz * rCur]);
            }
            const cGeo = makeTaperedTube(cascadePts, [0.014 * S, 0.016 * S, 0.018 * S, 0.020 * S, 0.022 * S, 0.024 * S, 0.026 * S], 8, 6);
            animGroup.add(makeMesh(`fountain_tier${ts.idx}_stream_${si + 1}`, cGeo, matWater, false));
            cGeo.dispose();
        }
    }

    // 8. Hero Crown Sculpture: Gilded Celestial Armillary & Lotus Finial
    const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topBowlY - 0.06 * S],
        [0.13 * S, L.topBowlY - 0.06 * S],
        [0.10 * S, L.topBowlY + 0.05 * S],
        [0.065 * S, L.topBowlY + 0.16 * S],
        [0.095 * S, L.topBowlY + 0.21 * S],
        [0, L.topBowlY + 0.24 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('fountain_finial_pedestal', finialBaseGeo, matBrass)));
    finialBaseGeo.dispose();

    const orbY = L.topBowlY + 0.36 * S;
    const armRingGeo = new THREE.TorusGeometry(0.15 * S, 0.016 * S, 8, 18);
    const armRing1 = markNamedPart(makeMesh('fountain_armillary_ring_a', armRingGeo, matBrass));
    armRing1.position.set(0, orbY, 0);
    armRing1.rotation.set(0.32, 0.35, 0);
    const armRing2 = makeMesh('fountain_armillary_ring_b', armRingGeo, matBrass);
    armRing2.position.set(0, orbY, 0);
    armRing2.rotation.set(-0.32, Math.PI * 0.5 + 0.35, 0.22);
    animGroup.add(armRing1, armRing2);
    armRingGeo.dispose();

    const coreOrb = markNamedPart(makeMesh('fountain_finial_orb', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false));
    coreOrb.position.set(0, orbY, 0);
    animGroup.add(coreOrb);

    const plumeGeo = makeLatheProfile([
        [0, orbY + 0.05 * S],
        [0.016 * S, orbY + 0.06 * S],
        [0.022 * S, orbY + 0.22 * S],
        [0.072 * S, orbY + 0.30 * S],
        [0.048 * S, orbY + 0.34 * S],
        [0, orbY + 0.36 * S]
    ], 12);
    animGroup.add(makeMesh('fountain_crown_plume', plumeGeo, matFoam, false));
    plumeGeo.dispose();

    // 9. Front (+Z) Museum Curator Brass Plaque Pedestal & 512px Decal
    const plaqueZ = apothem + 0.20 * S;
    const plaqueStand = markNamedPart(makeMesh('fountain_plaque_stand', makeRoundedBox(0.10 * S, 0.44 * S, 0.10 * S, 0.015 * S, 2, L.smooth, 0.85), matIron));
    plaqueStand.position.set(0, L.plinthH + 0.21 * S, plaqueZ);
    const plaqueFoot = makeMesh('fountain_plaque_foot', makeRoundedBox(0.24 * S, 0.05 * S, 0.20 * S, 0.012 * S, 2, L.smooth), matBrass);
    plaqueFoot.position.set(0, L.plinthH + 0.02 * S, plaqueZ);
    const plaqueFrame = markNamedPart(makeMesh('fountain_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.23 * S, 0.036 * S, 0.010 * S, 2, L.smooth)), matBrass));
    plaqueFrame.position.set(0, L.plinthH + 0.44 * S, plaqueZ + 0.02 * S);
    plaqueFrame.rotation.x = -0.34;
    animGroup.add(plaqueStand, plaqueFoot, plaqueFrame);

    const matPlaque = makeCanvasDecal('mat_fnt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.45)';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);
        ctx2d.fillStyle = '#F5E7C8';
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText('FOUNTAIN OF LUMINA', w * 0.5, h * 0.44, w - 96);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 22px Georgia, serif';
        ctx2d.fillText('GALLERY ATRIUM · EST. 1894', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: pal.brass, nightEmissiveIntensity: 0.28 });
    mountSurfaceDecal('fountain_plaque_decal', plaqueFrame, matPlaque, [0.36 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: plaqueFrame
    });

    // 10. Rear (-Z) Recessed Pump Inspection Hatch & Brass Valve Wheel (Back 3/4 Detail)
    const hatchZ = -(apothem + 0.018 * S);
    const rearHatch = markNamedPart(makeMesh('fountain_rear_service_hatch', makeRecessedPanel(0.38 * S, 0.28 * S, 0.055 * S, 0.042 * S, 0.022 * S, 0.008 * S, { face: '-z' }), matIron));
    rearHatch.position.set(0, L.basinBaseY + L.basinWallH * 0.48, hatchZ);
    const valveRimGeo = new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 14);
    const valveRim = makeMesh('fountain_rear_valve_wheel', valveRimGeo, matBrass);
    valveRim.position.set(0, L.basinBaseY + L.basinWallH * 0.48, hatchZ - 0.024 * S);
    const valveHub = makeMesh('fountain_rear_valve_hub', makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, L.smooth), matBrass);
    valveHub.position.set(0, L.basinBaseY + L.basinWallH * 0.48, hatchZ - 0.020 * S);
    animGroup.add(rearHatch, valveRim, valveHub);
    valveRimGeo.dispose();

    // 11. Optional Corner Gallery Lantern Posts & Draped Velvet Stanchion Cords
    if (hasLanternPosts) {
        const rPost = L.rPlinth - 0.14 * S;
        const postH = 0.86 * S;
        const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.plinthH - 0.02 * S],
            [0.095 * S, L.plinthH - 0.02 * S],
            [0.088 * S, L.plinthH + 0.05 * S],
            [0.052 * S, L.plinthH + 0.14 * S],
            [0.036 * S, L.plinthH + postH - 0.12 * S],
            [0.068 * S, L.plinthH + postH - 0.04 * S],
            [0.058 * S, L.plinthH + postH],
            [0, L.plinthH + postH]
        ], 10));
        const globeGeo = new THREE.SphereGeometry(0.088 * S, 12, 10);
        const capGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.048 * S, 0.035 * S], [0.014 * S, 0.075 * S], [0, 0.085 * S]
        ], 10);

        const postCoords = [];
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + (i * Math.PI) / 2;
            const lx = Math.sin(ang) * rPost;
            const lz = Math.cos(ang) * rPost;
            postCoords.push([lx, lz]);

            const post = markNamedPart(makeMesh(`fountain_lantern_post_${i + 1}`, postGeo, matIron));
            post.position.set(lx, 0, lz);
            const globe = makeMesh(`fountain_lantern_globe_${i + 1}`, globeGeo, matGlow, false);
            globe.position.set(lx, L.plinthH + postH + 0.075 * S, lz);
            const cap = makeMesh(`fountain_lantern_cap_${i + 1}`, capGeo, matBrass);
            cap.position.set(lx, L.plinthH + postH + 0.145 * S, lz);
            animGroup.add(post, globe, cap);
        }
        postGeo.dispose();
        globeGeo.dispose();
        capGeo.dispose();

        // Draped velvet stanchion ropes on left (+X: posts 0->1) and right (-X: posts 2->3) flanks
        for (const [ci, idxA, idxB] of [[1, 0, 1], [2, 2, 3]]) {
            const [ax, az] = postCoords[idxA];
            const [bx, bz] = postCoords[idxB];
            const yCord = L.plinthH + postH * 0.72;
            const cordPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const sag = Math.sin(t * Math.PI) * 0.16 * S;
                cordPts.push([ax + (bx - ax) * t, yCord - sag, az + (bz - az) * t]);
            }
            const cordGeo = makeTaperedTube(cordPts, 0.018 * S, 10, 6);
            animGroup.add(makeMesh(`fountain_stanchion_rope_${ci}`, cordGeo, matVelvet));
            cordGeo.dispose();
        }
    }

    // 12. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.basinTopY, apothem - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.35 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_fountain_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}