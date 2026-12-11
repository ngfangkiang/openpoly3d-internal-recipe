// Asset: urban_park_fountain | Pack: nature | OpenPoly3D V1.0 Recipe
// Multi-tier sculpted urban park fountain with octagonal stone plaza, falling water arcs, bronze finial & park fixtures.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'urban_park_fountain',
    name: 'Urban Park Fountain',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['plaza_centerpiece', 'night_lighting', 'water_feature'],
    sceneTags: ['fountain', 'park', 'urban', 'plaza', 'water', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_bronze', options: ['limestone_bronze', 'granite_verdigris', 'terracotta_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 2.2, min: 1.85, max: 2.55, step: 0.15 },
        tierCount: { type: 'integer', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasParkFixtures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Limestone Park Fountain',
            values: { colorway: 'limestone_bronze', accentColor: '', basinRadius: 2.2, tierCount: 2, hasParkFixtures: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Courtyard Basin',
            values: { colorway: 'granite_verdigris', accentColor: '', basinRadius: 1.85, tierCount: 2, hasParkFixtures: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Three-Tier Plaza',
            values: { colorway: 'limestone_bronze', accentColor: '', basinRadius: 2.55, tierCount: 3, hasParkFixtures: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Illuminated Fountain',
            values: { colorway: 'granite_verdigris', accentColor: '#00E5FF', basinRadius: 2.2, tierCount: 3, hasParkFixtures: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terracotta Tiered Spire',
            values: { colorway: 'terracotta_brass', accentColor: '#FF9E2C', basinRadius: 2.05, tierCount: 3, hasParkFixtures: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['urban_park_bench', 'victorian_park_lamp', 'stone_park_planter', 'cobblestone_park_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_bronze', 'granite_verdigris', 'terracotta_brass'], 'limestone_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.85, 2.55, 2.2);
    const tierCount = clampInt(options.tierCount, 2, 3, 2);
    const hasParkFixtures = options.hasParkFixtures !== undefined ? Boolean(options.hasParkFixtures) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasParkFixtures, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_bronze: {
            stone: '#E5DDD0', stoneDark: '#7C828B', bronze: '#C49245', iron: '#353C45',
            wood: '#9C6B3F', water: '#5AC8E8', foam: '#E4F7FC', foliage: '#4E9F46', glow: '#FF9E2C'
        },
        granite_verdigris: {
            stone: '#9BA3AD', stoneDark: '#525A65', bronze: '#5D9B8B', iron: '#2C333B',
            wood: '#7C5432', water: '#46B8DC', foam: '#DCF4FA', foliage: '#3B8C5A', glow: '#00E5FF'
        },
        terracotta_brass: {
            stone: '#D6A57E', stoneDark: '#825B44', bronze: '#D4A24C', iron: '#3D3530',
            wood: '#8A5630', water: '#52C4D8', foam: '#EAF7F9', foliage: '#5AA448', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rPlaza = rBasin + (hasParkFixtures ? 1.32 : 0.62) * S;
    const plazaH = 0.22 * S;
    const apronH = 0.10 * S;
    const basinWallH = 0.68 * S;
    const basinBaseY = plazaH + apronH - 0.02 * S;
    const basinTopY = basinBaseY + basinWallH;
    const basinFloorY = basinBaseY + 0.14 * S;
    const waterY = basinTopY - 0.13 * S;
    const tier1Y = basinTopY + 0.56 * S;
    const tier2Y = tier1Y + 0.88 * S;
    const tier3Y = tier2Y + 0.72 * S;
    const topBowlY = tierCount === 3 ? tier3Y : tier2Y;
    const finialBaseY = topBowlY + 0.24 * S;
    const finialTopY = finialBaseY + 0.66 * S;

    const L = strictLayout({
        S, tierCount,
        rBasin, rPlaza, plazaH, apronH, basinWallH,
        basinBaseY, basinTopY, basinFloorY, waterY,
        rBowl1: rBasin * 0.48,
        rBowl2: rBasin * 0.29,
        rBowl3: rBasin * 0.18,
        tier1Y, tier2Y, tier3Y, topBowlY,
        finialBaseY, finialTopY
    });

    const matStone = makeMat('mat_fnt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matStoneDark = makeMat('mat_fnt_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.04 });
    const matBronze = makeMat('mat_fnt_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_fnt_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_fnt_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matFoliage = makeMat('mat_fnt_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matWaterArc = makeMat('mat_fnt_water_arc', 'glass_clear', {
        color: pal.foam, roughness: 0.12, metalness: 0.06,
        transparent: true, opacity: 0.86, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_stone) matByName.mat_fnt_stone.color.set(p.stone);
        if (matByName.mat_fnt_stone_dark) matByName.mat_fnt_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fnt_bronze) matByName.mat_fnt_bronze.color.set(p.bronze);
        if (matByName.mat_fnt_iron) matByName.mat_fnt_iron.color.set(p.iron);
        if (matByName.mat_fnt_wood) matByName.mat_fnt_wood.color.set(p.wood);
        if (matByName.mat_fnt_foliage) matByName.mat_fnt_foliage.color.set(p.foliage);
        if (matByName.mat_fnt_water) matByName.mat_fnt_water.color.set(p.water);
        if (matByName.mat_fnt_water_arc) matByName.mat_fnt_water_arc.color.set(p.foam);
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.22);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.55);
        }
    });

    // 1. Octagonal Stepped Plaza Plinth & Radial Cobblestone Accents
    const plazaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlaza, 0],
        [L.rPlaza, L.plazaH - 0.04 * S],
        [L.rPlaza - 0.06 * S, L.plazaH],
        [0, L.plazaH]
    ], 8));
    const plazaMesh = markNamedPart(makeMesh('fountain_plaza_plinth', plazaGeo, matStoneDark));
    plazaMesh.rotation.y = Math.PI / 8;
    animGroup.add(plazaMesh);
    plazaGeo.dispose();

    const rApron = L.rBasin + 0.28 * S;
    const apronGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plazaH - 0.02 * S],
        [rApron, L.plazaH - 0.02 * S],
        [rApron, L.plazaH + L.apronH - 0.025 * S],
        [rApron - 0.05 * S, L.plazaH + L.apronH],
        [0, L.plazaH + L.apronH]
    ], 16));
    const apronMesh = markNamedPart(makeMesh('fountain_stone_apron', apronGeo, matStone));
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const paverGeo = makeRoundedBox(0.36 * S, 0.045 * S, 0.24 * S, 0.014 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rPaver = rApron + (L.rPlaza * 0.88 - rApron) * 0.48;
        const paver = makeMesh(`plaza_cobble_accent_${i + 1}`, paverGeo, matStone);
        paver.position.set(Math.sin(ang) * rPaver, L.plazaH + 0.008 * S, Math.cos(ang) * rPaver);
        paver.rotation.set((rand() - 0.5) * 0.02, ang, (rand() - 0.5) * 0.02);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // 2. Sculpted Watertight Main Fountain Basin & Rim Pilasters
    const basinSeg = lodSeg(20, 12);
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinBaseY],
        [L.rBasin + 0.06 * S, L.basinBaseY],
        [L.rBasin + 0.06 * S, L.basinBaseY + 0.12 * S],
        [L.rBasin - 0.02 * S, L.basinBaseY + 0.22 * S],
        [L.rBasin, L.basinTopY - 0.14 * S],
        [L.rBasin + 0.14 * S, L.basinTopY - 0.06 * S],
        [L.rBasin + 0.14 * S, L.basinTopY],
        [L.rBasin - 0.14 * S, L.basinTopY],
        [L.rBasin - 0.16 * S, L.basinTopY - 0.08 * S],
        [L.rBasin - 0.18 * S, L.basinFloorY],
        [0, L.basinFloorY]
    ], basinSeg));
    const basinMesh = markNamedPart(makeMesh('fountain_outer_basin', basinGeo, matStone));
    animGroup.add(basinMesh);
    basinGeo.dispose();

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.basinWallH - 0.12 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    const bossGeo = new THREE.SphereGeometry(0.085 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const sx = Math.sin(ang), cz = Math.cos(ang);
        const pil = makeMesh(`basin_pilaster_${i + 1}`, pilGeo, matStoneDark);
        pil.position.set(sx * (L.rBasin + 0.02 * S), L.basinBaseY + L.basinWallH * 0.46, cz * (L.rBasin + 0.02 * S));
        pil.rotation.y = ang;
        animGroup.add(pil);

        const boss = makeMesh(`basin_bronze_rosette_${i + 1}`, bossGeo, matBronze);
        boss.position.set(sx * (L.rBasin + 0.11 * S), L.basinBaseY + L.basinWallH * 0.56, cz * (L.rBasin + 0.11 * S));
        boss.scale.set(1.0, 1.0, 0.55);
        boss.rotation.y = ang;
        animGroup.add(boss);
    }
    pilGeo.dispose();
    bossGeo.dispose();

    // Front Civic Dedication Plaque (+Z)
    const plaqueStand = markNamedPart(makeMesh('fountain_plaque_stand', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.52 * S, 0.24 * S, 0.03 * S, 2, 2.5, 0.92)), matStoneDark));
    plaqueStand.position.set(0, L.basinBaseY + 0.30 * S, L.rBasin + 0.12 * S);
    animGroup.add(plaqueStand);

    const matPlaque = makeCanvasDecal('mat_fnt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2F36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CENTRAL PARK', w * 0.5, h * 0.38, w - 84);
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillStyle = '#E5DDD0';
        ctx2d.fillText('CIVIC FOUNTAIN · EST. 1924', w * 0.5, h * 0.68, w - 84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.38 });
    mountSurfaceDecal('fountain_front_plaque', plaqueStand, matPlaque, [0.58 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 3. Main Pool Water Surface, Submerged Uplights & Splash Foam Rings
    const rWater = L.rBasin - 0.15 * S;
    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.03 * S],
        [rWater, L.waterY - 0.03 * S],
        [rWater, L.waterY],
        [rWater * 0.72, L.waterY + 0.014 * S],
        [rWater * 0.45, L.waterY - 0.008 * S],
        [rWater * 0.22, L.waterY + 0.010 * S],
        [0, L.waterY]
    ], basinSeg);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterSurface);
    waterGeo.dispose();

    const lightBaseGeo = makeRoundedBox(0.22 * S, 0.10 * S, 0.22 * S, 0.025 * S, 1, 2.5);
    const lightLensGeo = new THREE.SphereGeometry(0.08 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rLight = L.rBasin * 0.52;
        const lx = Math.sin(ang) * rLight, lz = Math.cos(ang) * rLight;
        const pod = makeMesh(`pool_uplight_pod_${i + 1}`, lightBaseGeo, matIron);
        pod.position.set(lx, L.basinFloorY + 0.04 * S, lz);
        pod.rotation.y = ang;
        const lens = makeMesh(`pool_uplight_lens_${i + 1}`, lightLensGeo, matGlow, false);
        lens.position.set(lx, L.basinFloorY + 0.095 * S, lz);
        lens.scale.set(1.0, 0.45, 1.0);
        animGroup.add(pod, lens);
    }
    lightBaseGeo.dispose();
    lightLensGeo.dispose();

    // Helper: Build sculpted bowl tier + inner water disc + 4 bronze spouts + 4 parabolic water arcs
    const buildFountainTier = (idx, rBowl, yRim, yTargetWater, rSplashTarget) => {
        const bowlH = 0.32 * S;
        const yBot = yRim - bowlH;
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yBot],
            [rBowl * 0.36, yBot],
            [rBowl * 0.62, yBot + bowlH * 0.28],
            [rBowl * 0.92, yBot + bowlH * 0.68],
            [rBowl + 0.06 * S, yRim - 0.04 * S],
            [rBowl + 0.06 * S, yRim],
            [rBowl - 0.07 * S, yRim],
            [rBowl - 0.10 * S, yBot + bowlH * 0.45],
            [0, yBot + bowlH * 0.40]
        ], lodSeg(18, 12)));
        const bowlMesh = markNamedPart(makeMesh(`fountain_bowl_tier${idx}`, bowlGeo, matStone));
        animGroup.add(bowlMesh);
        bowlGeo.dispose();

        const tierWaterGeo = makeLatheProfile([
            [0, yRim - 0.07 * S],
            [rBowl - 0.07 * S, yRim - 0.07 * S],
            [rBowl - 0.07 * S, yRim - 0.045 * S],
            [0, yRim - 0.040 * S]
        ], lodSeg(16, 10));
        const tierWater = makeMesh(`water_tier${idx}`, tierWaterGeo, matWater, false);
        animGroup.add(tierWater);
        tierWaterGeo.dispose();

        const spoutGeo = makeLatheProfile([
            [0, 0],
            [0.055 * S, 0],
            [0.042 * S, 0.07 * S],
            [0.032 * S, 0.13 * S],
            [0, 0.13 * S]
        ], 8);
        const splashRingGeo = makeTaperedTube(
            [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
                const a = (k / 8) * Math.PI * 2;
                return [Math.cos(a) * 0.13 * S, 0, Math.sin(a) * 0.13 * S];
            }),
            0.022 * S, 12, 6, { closed: true }
        );

        const angOffset = idx % 2 === 0 ? Math.PI * 0.25 : 0;
        for (let s = 0; s < 4; s++) {
            const ang = (s / 4) * Math.PI * 2 + angOffset;
            const dx = Math.sin(ang), dz = Math.cos(ang);
            const rStart = rBowl + 0.02 * S;
            const spout = makeMesh(`tier${idx}_spout_${s + 1}`, spoutGeo, matBronze);
            spout.position.set(dx * (rBowl - 0.02 * S), yRim - 0.045 * S, dz * (rBowl - 0.02 * S));
            spout.rotation.set(0, ang, 0);
            spout.rotateX(Math.PI * 0.5);
            animGroup.add(spout);

            const arcPts = [];
            const arcRadii = [];
            const rEnd = rSplashTarget;
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const rr = rStart + 0.07 * S + (rEnd - (rStart + 0.07 * S)) * t;
                const yy = (yRim - 0.045 * S) * (1 - t * t) + (yTargetWater - 0.03 * S) * (t * t) + Math.sin(t * Math.PI) * 0.10 * S;
                arcPts.push([dx * rr, yy, dz * rr]);
                arcRadii.push((0.022 + 0.016 * t) * S);
            }
            const arcGeo = makeTaperedTube(arcPts, arcRadii, 12, 6);
            const arcMesh = makeMesh(`water_arc_t${idx}_${s + 1}`, arcGeo, matWaterArc, false);
            animGroup.add(arcMesh);
            arcGeo.dispose();

            const ring = makeMesh(`water_splash_ring_t${idx}_${s + 1}`, splashRingGeo, matWaterArc, false);
            ring.position.set(dx * rEnd, yTargetWater + 0.008 * S, dz * rEnd);
            animGroup.add(ring);
        }
        spoutGeo.dispose();
        splashRingGeo.dispose();
    };

    // 4. Central Multi-Tier Pedestal Column, Bowls & Sculpted Finial
    const ped1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinFloorY - 0.04 * S],
        [L.rBasin * 0.30, L.basinFloorY - 0.04 * S],
        [L.rBasin * 0.28, L.basinFloorY + 0.18 * S],
        [L.rBasin * 0.21, L.basinFloorY + 0.34 * S],
        [L.rBasin * 0.26, L.basinTopY + 0.04 * S],
        [L.rBasin * 0.18, L.tier1Y - 0.28 * S],
        [L.rBasin * 0.22, L.tier1Y - 0.18 * S],
        [0, L.tier1Y - 0.18 * S]
    ], lodSeg(16, 10)));
    animGroup.add(markNamedPart(makeMesh('fountain_pedestal_lower', ped1Geo, matStone)));
    ped1Geo.dispose();

    buildFountainTier(1, L.rBowl1, L.tier1Y, L.waterY, L.rBasin * 0.72);

    const ped2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tier1Y - 0.14 * S],
        [L.rBowl1 * 0.32, L.tier1Y - 0.14 * S],
        [L.rBowl1 * 0.24, L.tier1Y + 0.12 * S],
        [L.rBowl1 * 0.28, L.tier1Y + 0.36 * S],
        [L.rBowl1 * 0.18, L.tier2Y - 0.26 * S],
        [0, L.tier2Y - 0.26 * S]
    ], lodSeg(14, 10)));
    animGroup.add(markNamedPart(makeMesh('fountain_pedestal_mid', ped2Geo, matStone)));
    ped2Geo.dispose();

    buildFountainTier(2, L.rBowl2, L.tier2Y, L.tier1Y - 0.045 * S, L.rBowl1 * 0.72);

    if (L.tierCount === 3) {
        const ped3Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.tier2Y - 0.12 * S],
            [L.rBowl2 * 0.36, L.tier2Y - 0.12 * S],
            [L.rBowl2 * 0.28, L.tier2Y + 0.18 * S],
            [L.rBowl2 * 0.22, L.tier3Y - 0.24 * S],
            [0, L.tier3Y - 0.24 * S]
        ], lodSeg(12, 8)));
        animGroup.add(markNamedPart(makeMesh('fountain_pedestal_upper', ped3Geo, matStone)));
        ped3Geo.dispose();

        buildFountainTier(3, L.rBowl3, L.tier3Y, L.tier2Y - 0.045 * S, L.rBowl2 * 0.68);
    }

    // Bronze Crown Finial & Vertical Water Plume
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topBowlY - 0.10 * S],
        [0.16 * S, L.topBowlY - 0.10 * S],
        [0.12 * S, L.finialBaseY],
        [0.20 * S, L.finialBaseY + 0.18 * S],
        [0.18 * S, L.finialBaseY + 0.34 * S],
        [0.09 * S, L.finialBaseY + 0.50 * S],
        [0.05 * S, L.finialTopY],
        [0, L.finialTopY]
    ], lodSeg(14, 10)));
    animGroup.add(markNamedPart(makeMesh('fountain_bronze_finial', finialGeo, matBronze)));
    finialGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, L.finialTopY - 0.04 * S],
        [0.038 * S, L.finialTopY - 0.04 * S],
        [0.052 * S, L.finialTopY + 0.22 * S],
        [0.13 * S, L.finialTopY + 0.44 * S],
        [0.08 * S, L.finialTopY + 0.56 * S],
        [0, L.finialTopY + 0.58 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('water_crown_plume', plumeGeo, matWaterArc, false)));
    plumeGeo.dispose();

    // Asymmetric Bronze Park Bird Perched on Front-Right Basin Lip (Hero Asymmetry)
    const birdAng = 0.58;
    const birdX = Math.sin(birdAng) * (L.rBasin + 0.02 * S);
    const birdZ = Math.cos(birdAng) * (L.rBasin + 0.02 * S);
    const birdBody = markNamedPart(makeMesh('fountain_rim_bird', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.9, scaleY: 0.85, scaleZ: 1.35 }), matBronze));
    birdBody.position.set(birdX, L.basinTopY + 0.055 * S, birdZ);
    birdBody.rotation.y = birdAng - 1.15;
    animGroup.add(birdBody);
    const birdHead = makeMesh('fountain_rim_bird_head', new THREE.SphereGeometry(0.052 * S, 8, 6), matBronze);
    birdHead.position.set(birdX - 0.055 * S, L.basinTopY + 0.12 * S, birdZ + 0.045 * S);
    animGroup.add(birdHead);

    // 5. Optional Urban Park Fixtures: Benches, Globe Lamp Posts & Asymmetric Planter
    if (hasParkFixtures) {
        const rFixture = L.rBasin + 0.64 * S;

        // Twin Classic Cast-Iron & Oak Park Benches
        const slatGeo = makeRoundedBox(1.18 * S, 0.045 * S, 0.11 * S, 0.012 * S, 1, 2.4);
        const legGeo = makeRoundedBox(0.065 * S, 0.42 * S, 0.44 * S, 0.018 * S, 1, 2.5);
        const armGeo = makeRoundedBox(0.075 * S, 0.055 * S, 0.42 * S, 0.016 * S, 1, 2.5);
        for (const [bi, bAng] of [[1, -2.22], [2, 2.22]]) {
            const bx = Math.sin(bAng) * rFixture;
            const bz = Math.cos(bAng) * rFixture;
            const benchPivot = new THREE.Group();
            benchPivot.name = `park_bench_grp_${bi}`;
            benchPivot.position.set(bx, L.plazaH - 0.01 * S, bz);
            benchPivot.rotation.y = bAng + Math.PI;
            animGroup.add(benchPivot);

            for (const sx of [-0.46 * S, 0.46 * S]) {
                const leg = makeMesh(`bench_${bi}_leg_${sx > 0 ? 'l' : 'r'}`, legGeo, matIron);
                leg.position.set(sx, 0.21 * S, 0);
                const arm = makeMesh(`bench_${bi}_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matIron);
                arm.position.set(sx, 0.56 * S, -0.02 * S);
                benchPivot.add(leg, arm);
                makeStrutBetween(`bench_${bi}_backpost_${sx > 0 ? 'l' : 'r'}`, [sx, 0.40 * S, -0.18 * S], [sx, 0.84 * S, -0.26 * S], 0.024 * S, matIron, { parent: benchPivot, embed: 0.02 * S });
            }
            for (let si = 0; si < 3; si++) {
                const seat = makeMesh(`bench_${bi}_seat_${si + 1}`, slatGeo, matWood);
                seat.position.set(0, 0.42 * S, (-0.13 + si * 0.13) * S);
                benchPivot.add(seat);
            }
            for (let ki = 0; ki < 2; ki++) {
                const back = makeMesh(`bench_${bi}_back_${ki + 1}`, slatGeo, matWood);
                back.position.set(0, (0.62 + ki * 0.15) * S, (-0.21 - ki * 0.03) * S);
                back.rotation.x = 1.38;
                benchPivot.add(back);
            }
            markNamedPart(benchPivot);
        }
        slatGeo.dispose();
        legGeo.dispose();
        armGeo.dispose();

        // Twin Classic Urban Globe Lamp Posts
        const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.16 * S, 0],
            [0.14 * S, 0.18 * S],
            [0.095 * S, 0.44 * S],
            [0.055 * S, 1.92 * S],
            [0.105 * S, 2.02 * S],
            [0.075 * S, 2.12 * S],
            [0, 2.12 * S]
        ], 10));
        const globeGeo = new THREE.SphereGeometry(0.19 * S, 12, 10);
        const capGeo = makeLatheProfile([
            [0, 0],
            [0.13 * S, 0],
            [0.08 * S, 0.06 * S],
            [0.02 * S, 0.14 * S],
            [0, 0.14 * S]
        ], 10);
        for (const [li, lAng] of [[1, -0.96], [2, 1.05]]) {
            const lx = Math.sin(lAng) * (rFixture + 0.06 * S);
            const lz = Math.cos(lAng) * (rFixture + 0.06 * S);
            const post = markNamedPart(makeMesh(`park_lamp_post_${li}`, postGeo, matIron));
            post.position.set(lx, L.plazaH - 0.015 * S, lz);
            const globe = makeMesh(`park_lamp_globe_${li}`, globeGeo, matGlow, false);
            globe.position.set(lx, L.plazaH + 2.26 * S, lz);
            const cap = makeMesh(`park_lamp_cap_${li}`, capGeo, matBronze);
            cap.position.set(lx, L.plazaH + 2.42 * S, lz);
            animGroup.add(post, globe, cap);
        }
        postGeo.dispose();
        globeGeo.dispose();
        capGeo.dispose();

        // Asymmetric Stone Planter Box & Vinyl Boxwood Shrub
        const pAng = -0.44;
        const px = Math.sin(pAng) * (L.rBasin + 0.60 * S);
        const pz = Math.cos(pAng) * (L.rBasin + 0.60 * S);
        const planterPot = markNamedPart(makeMesh('park_hero_planter', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.04 * S, 2, 2.5, 1.12)), matStone));
        planterPot.position.set(px, L.plazaH + 0.21 * S, pz);
        planterPot.rotation.y = pAng;
        const planterRim = makeMesh('park_hero_planter_rim', makeRoundedBox(0.64 * S, 0.08 * S, 0.64 * S, 0.025 * S, 1, 2.5), matStoneDark);
        planterRim.position.set(px, L.plazaH + 0.43 * S, pz);
        planterRim.rotation.y = pAng;
        animGroup.add(planterPot, planterRim);

        const shrubOffsets = [[0, 0.56 * S, 0, 0.25 * S], [0.11 * S, 0.52 * S, 0.08 * S, 0.18 * S], [-0.10 * S, 0.50 * S, -0.07 * S, 0.19 * S]];
        for (const [si, [ox, oy, oz, rLeaf]] of shrubOffsets.entries()) {
            const puffGeo = makeSmoothBlob(rLeaf, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.1, scaleY: 0.92, scaleZ: 1.05, seed: 41 + si * 7 });
            const puff = makeMesh(`park_planter_shrub_${si + 1}`, puffGeo, matFoliage);
            puff.position.set(px + ox, L.plazaH + oy, pz + oz);
            animGroup.add(puff);
            puffGeo.dispose();
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plazaH, L.rBasin + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY + 0.58 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_fountain_plaza',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plazaH + L.basinWallH) * 0.5, 0],
        halfExtents: [L.rPlaza * 0.92, (L.plazaH + L.basinWallH) * 0.5, L.rPlaza * 0.92],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fountain_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.basinTopY + L.finialTopY) * 0.5, 0],
        halfExtents: [L.rBowl1, (L.finialTopY - L.basinTopY) * 0.5 + 0.15 * S, L.rBowl1],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}