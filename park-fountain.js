// Asset: park_fountain | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tiered stone park fountain on a rounded diorama plaza with parabolic water jets, brass spouts, underwater uplights, civic plaque, and optional wrought-iron lantern + flower planters.
export const meta = {
    id: 'park_fountain',
    name: 'Park Fountain',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'night_uplights', 'plaza_centerpiece', 'equippable_sockets'],
    sceneTags: ['fountain', 'park', 'water', 'plaza', 'garden', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_park', options: ['limestone_park', 'verdigris_bronze', 'rose_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.85, step: 0.15 },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasLanternAndPlanters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Limestone Park Fountain', values: { colorway: 'limestone_park', accentColor: '', basinRadius: 1.55, tierCount: 2, hasLanternAndPlanters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Courtyard Basin', values: { colorway: 'limestone_park', accentColor: '', basinRadius: 1.30, tierCount: 1, hasLanternAndPlanters: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Rose Marble Plaza', values: { colorway: 'rose_marble', accentColor: '', basinRadius: 1.85, tierCount: 3, hasLanternAndPlanters: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Verdigris', values: { colorway: 'verdigris_bronze', accentColor: '#FF9E2C', basinRadius: 1.70, tierCount: 3, hasLanternAndPlanters: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Twin-Tier Basin', values: { colorway: 'rose_marble', accentColor: '#00E5FF', basinRadius: 1.45, tierCount: 2, hasLanternAndPlanters: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['park_wooden_bench', 'wrought_iron_street_lamp', 'stone_garden_planter', 'park_gazebo_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_park', 'verdigris_bronze', 'rose_marble'], 'limestone_park');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.30, 1.85, 1.55);
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasLanternAndPlanters = options.hasLanternAndPlanters !== undefined ? Boolean(options.hasLanternAndPlanters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasLanternAndPlanters, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_park: { stone: '#DDD6C7', trim: '#8F969E', brass: '#D4A24C', iron: '#353C45', water: '#4EC5E8', flower: '#FF7A8A', glow: '#FF9E2C' },
        verdigris_bronze: { stone: '#A9B5B0', trim: '#5B706B', brass: '#6FA695', iron: '#2C383B', water: '#38B8C8', flower: '#F5C451', glow: '#FF9E2C' },
        rose_marble: { stone: '#E6D2CE', trim: '#A88986', brass: '#E0B45C', iron: '#3C353C', water: '#5FD0F0', flower: '#FFF1C9', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_park;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierCount,
        hasLanternAndPlanters: hasLanternAndPlanters ? 1 : 0,
        rBasin: basinRadius * S,
        rApron: (basinRadius + 0.34) * S,
        plazaW: (basinRadius * 2 + (hasLanternAndPlanters ? 1.48 : 0.96)) * S,
        plazaD: (basinRadius * 2 + (hasLanternAndPlanters ? 1.48 : 0.96)) * S,
        plazaH: 0.18 * S,
        apronH: 0.09 * S,
        basinH: 0.58 * S,
        waterLevelH: 0.44 * S,
        tierStepH: 0.64 * S,
        pedestalBaseH: 0.62 * S
    });

    const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.04, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_fountain_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'stone',
        aoMode: 'warm', aoBottom: 0.54, aoTop: 1.02
    });
    const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matIron = makeMat('mat_fountain_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matWater = makeMat('mat_fountain_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false, clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matWaterJet = makeMat('mat_fountain_water_jet', 'glass_clear', {
        color: '#DEF7FF', roughness: 0.12, metalness: 0.06,
        transparent: true, opacity: 0.84, depthWrite: false
    });
    const matGrass = makeMat('mat_fountain_moss', 'primary_surface', {
        color: '#56A846', roughness: 0.82, metalness: 0.02, aoMode: 'warm', aoBottom: 0.52, aoTop: 1.05
    });
    const matFlower = makeMat('mat_fountain_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.46, metalness: 0.02
    });
    const matDuck = makeMat('mat_fountain_duck', 'organic_skin', {
        color: '#F6C84C', roughness: 0.42, metalness: 0.02
    });
    const matBeak = makeMat('mat_fountain_beak', 'cloth_accent', {
        color: '#E87338', roughness: 0.44, metalness: 0.02
    });
    const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_park;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
        if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
        if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
        if (matByName.mat_fountain_iron) matByName.mat_fountain_iron.color.set(p.iron);
        if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
        if (matByName.mat_fountain_flower) matByName.mat_fountain_flower.color.set(p.flower);
        if (matByName.mat_fountain_glow) {
            matByName.mat_fountain_glow.color.set(g);
            setDayEmissive(matByName.mat_fountain_glow, g, 0.18);
            setNightEmissive(matByName.mat_fountain_glow, g, 1.55);
        }
    });

    const baseGroupMeshes = [];
    const spireGroupMeshes = [];

    const plazaBase = markNamedPart(makeMesh('fountain_plaza_base', makeRoundedBox(L.plazaW, L.plazaH, L.plazaD, 0.10 * S, 2, 2.4), matTrim));
    plazaBase.position.set(0, L.plazaH * 0.5, 0);
    animGroup.add(plazaBase);
    baseGroupMeshes.push(plazaBase);

    const apronY = L.plazaH - 0.015 * S;
    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron, L.apronH * 0.72],
        [L.rApron - 0.04 * S, L.apronH],
        [0, L.apronH]
    ], 8);
    const apronMesh = markNamedPart(makeMesh('fountain_apron_step', apronGeo, matStone));
    apronMesh.position.set(0, apronY, 0);
    apronMesh.rotation.y = Math.PI / 8;
    animGroup.add(apronMesh);
    baseGroupMeshes.push(apronMesh);

    const basinBaseY = apronY + L.apronH - 0.015 * S;
    const basinSeg = lodSeg(24, 14);
    const basinGeo = makeLatheProfile([
        [0, 0],
        [L.rBasin * 0.96, 0],
        [L.rBasin * 1.02, 0.07 * S],
        [L.rBasin * 0.94, 0.13 * S],
        [L.rBasin * 0.96, L.basinH - 0.12 * S],
        [L.rBasin * 1.06, L.basinH - 0.06 * S],
        [L.rBasin * 1.05, L.basinH],
        [L.rBasin * 0.88, L.basinH],
        [L.rBasin * 0.85, L.basinH - 0.05 * S],
        [L.rBasin * 0.82, 0.13 * S],
        [0, 0.13 * S]
    ], basinSeg);
    const basinMesh = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matStone));
    basinMesh.position.set(0, basinBaseY, 0);
    animGroup.add(basinMesh);
    baseGroupMeshes.push(basinMesh);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.basinH * 0.84, 0.16 * S, 0.03 * S, 2, 2.5));
    const bossGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.10 * S, 0.03 * S], [0.065 * S, 0.05 * S], [0, 0.055 * S]
    ], lodSeg(12, 8));
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const px = Math.sin(ang) * (L.rBasin * 0.96);
        const pz = Math.cos(ang) * (L.rBasin * 0.96);
        const pil = makeMesh(`basin_pilaster_${i + 1}`, pilasterGeo, matTrim);
        pil.position.set(px, basinBaseY + L.basinH * 0.43, pz);
        pil.rotation.y = ang;
        animGroup.add(pil);
        if (i % 2 === 0) {
            const boss = makeMesh(`basin_brass_boss_${i / 2 + 1}`, bossGeo, matBrass);
            boss.position.set(Math.sin(ang) * (L.rBasin * 1.02), basinBaseY + L.basinH * 0.52, Math.cos(ang) * (L.rBasin * 1.02));
            boss.rotation.set(Math.PI * 0.5, 0, -ang);
            animGroup.add(boss);
        }
    }
    pilasterGeo.dispose();
    bossGeo.dispose();

    const poolFloorY = basinBaseY + 0.13 * S;
    const rWater = L.rBasin * 0.835;
    const waterGeo = makeLatheProfile([
        [0, 0], [rWater, 0], [rWater, 0.04 * S], [0, 0.04 * S]
    ], basinSeg);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterSurface.position.set(0, basinBaseY + L.waterLevelH, 0);
    animGroup.add(waterSurface);

    const rippleGeo1 = makeLatheProfile([
        [L.rBasin * 0.40, 0], [L.rBasin * 0.44, 0.012 * S], [L.rBasin * 0.48, 0], [L.rBasin * 0.44, -0.004 * S], [L.rBasin * 0.40, 0]
    ], basinSeg);
    const rippleMesh = makeMesh('water_ripple_ring', rippleGeo1, matWaterJet, false);
    rippleMesh.position.set(0, basinBaseY + L.waterLevelH + 0.036 * S, 0);
    animGroup.add(rippleMesh);

    const uplightBaseGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.08 * S, 0.08 * S], [0, 0.08 * S]], lodSeg(10, 8));
    const uplightLensGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.052 * S, 0.032 * S], [0, 0.038 * S]], lodSeg(10, 8));
    for (let u = 0; u < 4; u++) {
        const uAng = Math.PI * 0.25 + u * Math.PI * 0.5;
        const rUplight = L.rBasin * 0.56;
        const ux = Math.sin(uAng) * rUplight;
        const uz = Math.cos(uAng) * rUplight;
        const uBase = makeMesh(`fountain_uplight_housing_${u + 1}`, uplightBaseGeo, matIron);
        uBase.position.set(ux, poolFloorY - 0.01 * S, uz);
        const uLens = makeMesh(`fountain_uplight_lens_${u + 1}`, uplightLensGeo, matGlow, false);
        uLens.position.set(ux, poolFloorY + 0.068 * S, uz);
        animGroup.add(uBase, uLens);
    }
    uplightBaseGeo.dispose();
    uplightLensGeo.dispose();

    const pedBaseGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.46 * S, 0.09 * S],
        [0.36 * S, 0.16 * S],
        [0.29 * S, 0.30 * S],
        [0.35 * S, 0.48 * S],
        [0.26 * S, L.pedestalBaseH - 0.06 * S],
        [0.32 * S, L.pedestalBaseH],
        [0, L.pedestalBaseH]
    ], lodSeg(18, 12));
    const pedBase = markNamedPart(makeMesh('fountain_pedestal_base', pedBaseGeo, matStone));
    pedBase.position.set(0, poolFloorY - 0.02 * S, 0);
    animGroup.add(pedBase);
    spireGroupMeshes.push(pedBase);

    let currentTopY = poolFloorY - 0.02 * S + L.pedestalBaseH;
    const poolWaterY = basinBaseY + L.waterLevelH + 0.035 * S;
    let prevBowlWaterY = poolWaterY;
    let prevBowlRadius = L.rBasin * 0.72;

    const spoutGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.08 * S], [0.024 * S, 0.12 * S], [0, 0.12 * S]], lodSeg(10, 6));

    for (let t = 0; t < L.tierCount; t++) {
        const rBowl = L.rBasin * (0.48 - t * 0.115);
        const bowlH = (0.24 - t * 0.02) * S;
        const bowlBaseY = currentTopY - 0.02 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [rBowl * 0.36, 0],
            [rBowl * 0.72, bowlH * 0.32],
            [rBowl * 0.98, bowlH * 0.74],
            [rBowl * 1.04, bowlH * 0.88],
            [rBowl * 1.01, bowlH],
            [rBowl * 0.86, bowlH],
            [rBowl * 0.82, bowlH * 0.86],
            [rBowl * 0.62, bowlH * 0.46],
            [0, bowlH * 0.42]
        ], lodSeg(20, 12));
        const bowlMesh = markNamedPart(makeMesh(`fountain_tier_bowl_${t + 1}`, bowlGeo, matStone));
        bowlMesh.position.set(0, bowlBaseY, 0);
        animGroup.add(bowlMesh);
        spireGroupMeshes.push(bowlMesh);

        const collarGeo = makeLatheProfile([
            [0, 0], [rBowl * 0.44, 0], [rBowl * 0.48, 0.04 * S], [rBowl * 0.40, 0.08 * S], [0, 0.08 * S]
        ], lodSeg(16, 10));
        const collarMesh = makeMesh(`fountain_tier_collar_${t + 1}`, collarGeo, matBrass);
        collarMesh.position.set(0, bowlBaseY - 0.04 * S, 0);
        animGroup.add(collarMesh);

        const tierWaterY = bowlBaseY + bowlH * 0.80;
        const tierWaterGeo = makeLatheProfile([
            [0, 0], [rBowl * 0.81, 0], [rBowl * 0.81, 0.025 * S], [0, 0.025 * S]
        ], lodSeg(18, 10));
        const tierWater = makeMesh(`fountain_tier_water_${t + 1}`, tierWaterGeo, matWater, false);
        tierWater.position.set(0, tierWaterY, 0);
        animGroup.add(tierWater);

        const arcCount = 4;
        const angOffset = t % 2 === 0 ? 0 : Math.PI * 0.25;
        for (let a = 0; a < arcCount; a++) {
            const ang = angOffset + (a * Math.PI * 2) / arcCount;
            const ca = Math.sin(ang), sa = Math.cos(ang);
            const rSpout = rBowl * 0.96;
            const spoutY = bowlBaseY + bowlH * 0.72;
            const spout = makeMesh(`fountain_spout_t${t + 1}_${a + 1}`, spoutGeo, matBrass);
            spout.position.set(ca * (rSpout - 0.02 * S), spoutY, sa * (rSpout - 0.02 * S));
            spout.rotation.set(0, ang, 0);
            spout.rotateX(Math.PI * 0.55);
            animGroup.add(spout);

            const rLand = Math.min(prevBowlRadius * 0.82, rSpout + (0.28 + (L.tierCount - t) * 0.06) * S);
            const jetPts = [
                [ca * (rSpout + 0.06 * S), spoutY - 0.01 * S, sa * (rSpout + 0.06 * S)],
                [ca * (rSpout + (rLand - rSpout) * 0.42), spoutY - (spoutY - prevBowlWaterY) * 0.16, sa * (rSpout + (rLand - rSpout) * 0.42)],
                [ca * (rSpout + (rLand - rSpout) * 0.78), spoutY - (spoutY - prevBowlWaterY) * 0.56, sa * (rSpout + (rLand - rSpout) * 0.78)],
                [ca * rLand, prevBowlWaterY - 0.02 * S, sa * rLand]
            ];
            const jetGeo = makeTaperedTube(jetPts, [0.022 * S, 0.026 * S, 0.030 * S, 0.036 * S], lodSeg(12, 8), lodSeg(8, 6));
            const jetMesh = makeMesh(`fountain_water_arc_t${t + 1}_${a + 1}`, jetGeo, matWaterJet, false);
            animGroup.add(jetMesh);
        }

        prevBowlWaterY = tierWaterY + 0.02 * S;
        prevBowlRadius = rBowl * 0.78;

        const nextShaftH = t < L.tierCount - 1 ? L.tierStepH : 0.34 * S;
        const rShaft = (0.22 - t * 0.035) * S;
        const shaftGeo = makeLatheProfile([
            [0, 0],
            [rShaft * 1.25, 0],
            [rShaft * 1.10, nextShaftH * 0.22],
            [rShaft * 0.82, nextShaftH * 0.52],
            [rShaft * 0.96, nextShaftH * 0.84],
            [rShaft * 1.14, nextShaftH],
            [0, nextShaftH]
        ], lodSeg(16, 10));
        const shaftMesh = makeMesh(`fountain_tier_shaft_${t + 1}`, shaftGeo, matStone);
        shaftMesh.position.set(0, bowlBaseY + bowlH * 0.40, 0);
        animGroup.add(shaftMesh);
        spireGroupMeshes.push(shaftMesh);

        currentTopY = bowlBaseY + bowlH * 0.40 + nextShaftH;
    }
    spoutGeo.dispose();

    const finialBaseY = currentTopY - 0.02 * S;
    const finialH = 0.42 * S;
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.19 * S, 0.07 * S],
        [0.12 * S, 0.16 * S],
        [0.15 * S, 0.26 * S],
        [0.08 * S, 0.36 * S],
        [0.045 * S, finialH],
        [0, finialH]
    ], lodSeg(16, 10));
    const finialMesh = markNamedPart(makeMesh('fountain_crown_finial', finialGeo, matBrass));
    finialMesh.position.set(0, finialBaseY, 0);
    animGroup.add(finialMesh);
    spireGroupMeshes.push(finialMesh);

    const topFinialY = finialBaseY + finialH;
    const plumeGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.048 * S, 0.16 * S], [0.095 * S, 0.32 * S], [0.060 * S, 0.42 * S], [0, 0.44 * S]
    ], lodSeg(12, 8));
    const plumeMesh = markNamedPart(makeMesh('fountain_crown_plume', plumeGeo, matWaterJet, false));
    plumeMesh.position.set(0, topFinialY - 0.02 * S, 0);
    animGroup.add(plumeMesh);

    for (let s = 0; s < 4; s++) {
        const sAng = Math.PI * 0.25 + s * Math.PI * 0.5;
        const sc = Math.sin(sAng), ss = Math.cos(sAng);
        const rTarget = prevBowlRadius * 0.65;
        const crownArcGeo = makeTaperedTube([
            [sc * 0.02 * S, topFinialY + 0.04 * S, ss * 0.02 * S],
            [sc * (rTarget * 0.45), topFinialY + 0.32 * S, ss * (rTarget * 0.45)],
            [sc * (rTarget * 0.85), topFinialY + 0.10 * S, ss * (rTarget * 0.85)],
            [sc * rTarget, prevBowlWaterY - 0.02 * S, ss * rTarget]
        ], [0.016 * S, 0.020 * S, 0.022 * S, 0.028 * S], lodSeg(12, 8), lodSeg(6, 6));
        animGroup.add(makeMesh(`fountain_crown_spray_${s + 1}`, crownArcGeo, matWaterJet, false));
    }

    const plaquePedZ = Math.min(L.plazaD * 0.5 - 0.24 * S, L.rApron + 0.12 * S);
    const plaquePed = markNamedPart(makeMesh('fountain_plaque_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.42 * S, 0.26 * S, 0.03 * S, 2, 2.4, 0.92)), matTrim));
    plaquePed.position.set(0, L.plazaH + 0.19 * S, plaquePedZ);
    animGroup.add(plaquePed);

    const plaqueMat = makeCanvasDecal('mat_fountain_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#2E353E', primaryColor: '#E8BC5A', accentColor: '#4EC5E8' });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PARK', w * 0.5, h * 0.40, w * 0.72);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('FOUNTAIN', w * 0.5, h * 0.62, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.38 });
    mountSurfaceDecal('fountain_plaque_decal', plaquePed, plaqueMat, [0.42 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const duckAng = -Math.PI * 0.22;
    const duckX = Math.sin(duckAng) * (L.rBasin * 0.96);
    const duckZ = Math.cos(duckAng) * (L.rBasin * 0.96);
    const duckY = basinBaseY + L.basinH - 0.01 * S;
    const duckBody = markNamedPart(makeMesh('fountain_vinyl_duck_body', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 0.85, scaleZ: 1.25 }), matDuck));
    duckBody.position.set(duckX, duckY + 0.075 * S, duckZ);
    duckBody.rotation.y = duckAng + 0.55;
    const duckHead = makeMesh('fountain_vinyl_duck_head', makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.05 }), matDuck);
    duckHead.position.set(duckX + Math.sin(duckAng + 0.55) * 0.08 * S, duckY + 0.18 * S, duckZ + Math.cos(duckAng + 0.55) * 0.08 * S);
    const duckBeak = makeMesh('fountain_vinyl_duck_beak', makeRoundedBox(0.055 * S, 0.028 * S, 0.065 * S, 0.012 * S, 1, 2.4), matBeak);
    duckBeak.position.set(duckHead.position.x + Math.sin(duckAng + 0.55) * 0.068 * S, duckY + 0.168 * S, duckHead.position.z + Math.cos(duckAng + 0.55) * 0.068 * S);
    duckBeak.rotation.y = duckAng + 0.55;
    animGroup.add(duckBody, duckHead, duckBeak);

    if (hasLanternAndPlanters) {
        const cornerOff = L.plazaW * 0.5 - 0.42 * S;
        const lampX = cornerOff;
        const lampZ = cornerOff;
        const lampPlinth = makeMesh('park_lantern_plinth', makeRoundedBox(0.38 * S, 0.24 * S, 0.38 * S, 0.04 * S, 2, 2.4, 0.88), matTrim);
        lampPlinth.position.set(lampX, L.plazaH + 0.10 * S, lampZ);
        animGroup.add(lampPlinth);

        const poleH = 2.05 * S;
        const poleGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.12 * S, 0.14 * S], [0.065 * S, 0.32 * S], [0.048 * S, poleH * 0.88], [0.072 * S, poleH], [0, poleH]
        ], lodSeg(12, 8));
        const poleMesh = markNamedPart(makeMesh('park_lantern_pole', poleGeo, matIron));
        poleMesh.position.set(lampX, L.plazaH + 0.20 * S, lampZ);
        animGroup.add(poleMesh);

        const armTopY = L.plazaH + 0.20 * S + poleH;
        const armPts = [
            [lampX, armTopY - 0.14 * S, lampZ],
            [lampX - 0.14 * S, armTopY + 0.14 * S, lampZ - 0.14 * S],
            [lampX - 0.32 * S, armTopY + 0.10 * S, lampZ - 0.32 * S],
            [lampX - 0.34 * S, armTopY - 0.05 * S, lampZ - 0.34 * S]
        ];
        animGroup.add(makeMesh('park_lantern_arm', makeTaperedTube(armPts, [0.032 * S, 0.026 * S, 0.024 * S, 0.022 * S], lodSeg(10, 6), lodSeg(8, 6)), matIron));
        makeStrutBetween('park_lantern_scroll_brace', [lampX, armTopY - 0.34 * S, lampZ], [lampX - 0.20 * S, armTopY + 0.08 * S, lampZ - 0.20 * S], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const headX = lampX - 0.34 * S;
        const headZ = lampZ - 0.34 * S;
        const headY = armTopY - 0.22 * S;
        const lanternCap = makeMesh('park_lantern_cap', makeLatheProfile([[0, 0], [0.17 * S, 0], [0.13 * S, 0.08 * S], [0.03 * S, 0.16 * S], [0, 0.18 * S]], 6), matIron);
        lanternCap.position.set(headX, headY + 0.12 * S, headZ);
        const lanternCore = markNamedPart(makeMesh('park_lantern_glow_core', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.115 * S, 0.14 * S], [0.095 * S, 0.22 * S], [0, 0.22 * S]], 6), matGlow, false));
        lanternCore.position.set(headX, headY - 0.09 * S, headZ);
        const lanternBot = makeMesh('park_lantern_base_cup', makeLatheProfile([[0, 0], [0.03 * S, 0], [0.10 * S, 0.05 * S], [0, 0.06 * S]], 6), matBrass);
        lanternBot.position.set(headX, headY - 0.14 * S, headZ);
        animGroup.add(lanternCap, lanternCore, lanternBot);

        const planterBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.34 * S, 0.60 * S, 0.04 * S, 2, 2.4, 1.08));
        const planterLipGeo = makeRoundedBox(0.68 * S, 0.08 * S, 0.68 * S, 0.03 * S, 2, 2.5);
        const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.15 });
        const flowerGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1 });

        const planterCorners = [
            [-cornerOff, cornerOff],
            [cornerOff, -cornerOff],
            [-cornerOff, -cornerOff]
        ];
        for (const [idx, [cx, cz]] of planterCorners.entries()) {
            const pBox = makeMesh(`park_planter_box_${idx + 1}`, planterBoxGeo, matStone);
            pBox.position.set(cx, L.plazaH + 0.15 * S, cz);
            const pLip = makeMesh(`park_planter_lip_${idx + 1}`, planterLipGeo, matTrim);
            pLip.position.set(cx, L.plazaH + 0.33 * S, cz);
            const pShrub = makeMesh(`park_planter_shrub_${idx + 1}`, shrubGeo, matGrass);
            pShrub.position.set(cx, L.plazaH + 0.48 * S, cz);
            pShrub.rotation.y = rand() * Math.PI;
            animGroup.add(pBox, pLip, pShrub);

            for (let f = 0; f < 2; f++) {
                const fAng = idx * 1.7 + f * 2.6;
                const fl = makeMesh(`park_planter_flower_${idx + 1}_${f + 1}`, flowerGeo, matFlower);
                fl.position.set(cx + Math.sin(fAng) * 0.14 * S, L.plazaH + 0.63 * S, cz + Math.cos(fAng) * 0.14 * S);
                animGroup.add(fl);
            }
        }
        planterBoxGeo.dispose();
        planterLipGeo.dispose();
        shrubGeo.dispose();
        flowerGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plazaH, L.plazaD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topFinialY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('water_fx', animGroup, [0, topFinialY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(baseGroupMeshes, { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spireGroupMeshes, { name: 'col_fountain_spire', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}