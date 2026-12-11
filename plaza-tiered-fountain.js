// Asset: plaza_tiered_fountain | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical multi-tiered octagonal plaza fountain with cascading water arcs, bronze spouts, and asymmetric diorama accents.

export const meta = {
    id: 'plaza_tiered_fountain',
    name: 'Classical Tiered Plaza Fountain',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'plaza_centerpiece', 'night_uplights'],
    sceneTags: ['fountain', 'plaza', 'greco_roman', 'water', 'marble', 'monument', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_bronze', options: ['carrara_bronze', 'travertine_gold', 'basalt_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.15 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasLanternAndFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Bronze Plaza', values: { colorway: 'carrara_bronze', accentColor: '', basinRadius: 1.85, tierCount: 3, hasLanternAndFlora: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Courtyard 2-Tier Basin', values: { colorway: 'travertine_gold', accentColor: '', basinRadius: 1.55, tierCount: 2, hasLanternAndFlora: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Grand Fountain', values: { colorway: 'carrara_bronze', accentColor: '', basinRadius: 2.15, tierCount: 3, hasLanternAndFlora: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Basalt Oasis', values: { colorway: 'basalt_jade', accentColor: '#00E5FF', basinRadius: 1.85, tierCount: 3, hasLanternAndFlora: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Garden 2-Tier', values: { colorway: 'travertine_gold', accentColor: '#FF9E2C', basinRadius: 2.0, tierCount: 2, hasLanternAndFlora: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_marble_column', 'plaza_stone_bench', 'classical_street_lantern', 'terracotta_olive_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_bronze', 'travertine_gold', 'basalt_jade'], 'carrara_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.55, 2.15, 1.85);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasLanternAndFlora = options.hasLanternAndFlora !== undefined ? Boolean(options.hasLanternAndFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasLanternAndFlora, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_bronze: {
            stone: '#EAE4D8', stoneDark: '#7C848F', metal: '#B88944',
            water: '#48C6E8', foam: '#E6F9FF', terra: '#C46D45', foliage: '#4B9642', glow: '#FF9E2C'
        },
        travertine_gold: {
            stone: '#DFC9A4', stoneDark: '#8D7B63', metal: '#D4A24C',
            water: '#42BCD6', foam: '#EEF8FA', terra: '#B85D3B', foliage: '#569E46', glow: '#FFBE42'
        },
        basalt_jade: {
            stone: '#4B5461', stoneDark: '#2E343D', metal: '#5DA694',
            water: '#2CD4C8', foam: '#D8FFF9', terra: '#8E6248', foliage: '#3B8456', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rPlinthBase = (basinRadius + 0.54) * S;
    const rPlinthTop = (basinRadius + 0.30) * S;
    const plinthBaseH = 0.16 * S;
    const plinthTopH = 0.14 * S;
    const plinthY = plinthBaseH + plinthTopH;
    const basinH = 0.64 * S;
    const basinWallT = 0.22 * S;
    const waterY = plinthY + basinH - 0.14 * S;
    const midPedH = 1.18 * S;
    const midBowlY = plinthY + 0.14 * S + midPedH;
    const rMidBowl = Math.max(0.72 * S, rBasin * 0.44);
    const upperPedH = tierCount >= 3 ? 0.84 * S : 0;
    const upperBowlY = midBowlY + 0.20 * S + upperPedH;
    const rUpperBowl = rMidBowl * 0.56;
    const crownBaseY = tierCount >= 3 ? (upperBowlY + 0.16 * S) : (midBowlY + 0.18 * S);

    const L = strictLayout({
        S, tierCount,
        rBasin, rPlinthBase, rPlinthTop, plinthBaseH, plinthTopH, plinthY,
        basinH, basinWallT, waterY,
        midPedH, midBowlY, rMidBowl,
        upperPedH, upperBowlY, rUpperBowl, crownBaseY
    });

    const matStone = makeMat('mat_fnt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_fnt_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone' });
    const matBronze = makeMat('mat_fnt_bronze', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.84, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0, -0.35] });

    const matFoam = makeMat('mat_fnt_foam', 'primary_surface', {
        color: pal.foam, roughness: 0.36, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.22 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });
    const matTerra = makeMat('mat_fnt_terracotta', 'secondary_trim', { color: pal.terra, roughness: 0.54, metalness: 0.04 });
    const matFoliage = makeMat('mat_fnt_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_stone) matByName.mat_fnt_stone.color.set(p.stone);
        if (matByName.mat_fnt_stone_dark) matByName.mat_fnt_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fnt_bronze) matByName.mat_fnt_bronze.color.set(p.metal);
        if (matByName.mat_fnt_water) matByName.mat_fnt_water.color.set(p.water);
        if (matByName.mat_fnt_terracotta) matByName.mat_fnt_terracotta.color.set(p.terra);
        if (matByName.mat_fnt_foliage) matByName.mat_fnt_foliage.color.set(p.foliage);
        if (matByName.mat_fnt_foam) {
            matByName.mat_fnt_foam.color.set(p.foam);
            setDayEmissive(matByName.mat_fnt_foam, '#000000', 0.0);
            setNightEmissive(matByName.mat_fnt_foam, g, 0.22);
        }
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.22);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.65);
        }
    });

    const segOct = 8;
    const segRound = lodSeg(16, 12);
    const octYaw = Math.PI / 8;

    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinthBase, 0], [L.rPlinthBase, L.plinthBaseH * 0.78],
        [L.rPlinthBase - 0.04 * S, L.plinthBaseH], [0, L.plinthBaseH]
    ], segOct);
    plinthBaseGeo.rotateY(octYaw);
    const plinthBase = markNamedPart(makeMesh('fountain_plinth_base', plinthBaseGeo, matStoneDark));
    animGroup.add(plinthBase);

    const plinthTopGeo = makeLatheProfile([
        [0, L.plinthBaseH - 0.015 * S], [L.rPlinthTop, L.plinthBaseH - 0.015 * S],
        [L.rPlinthTop, L.plinthY - 0.02 * S], [L.rPlinthTop - 0.035 * S, L.plinthY], [0, L.plinthY]
    ], segOct);
    plinthTopGeo.rotateY(octYaw);
    const plinthTop = markNamedPart(makeMesh('fountain_plinth_upper', plinthTopGeo, matStone));
    animGroup.add(plinthTop);

    const rInnerBasin = L.rBasin - L.basinWallT;
    const basinFloorY = L.plinthY + 0.14 * S;
    const basinTopY = L.plinthY + L.basinH;
    const basinGeo = makeLatheProfile([
        [0, L.plinthY - 0.02 * S],
        [L.rBasin + 0.08 * S, L.plinthY - 0.02 * S],
        [L.rBasin + 0.06 * S, L.plinthY + 0.12 * S],
        [L.rBasin - 0.02 * S, L.plinthY + 0.22 * S],
        [L.rBasin, basinTopY - 0.14 * S],
        [L.rBasin + 0.09 * S, basinTopY - 0.06 * S],
        [L.rBasin + 0.07 * S, basinTopY],
        [rInnerBasin - 0.02 * S, basinTopY],
        [rInnerBasin, basinTopY - 0.08 * S],
        [rInnerBasin, basinFloorY + 0.04 * S],
        [rInnerBasin - 0.05 * S, basinFloorY],
        [0, basinFloorY]
    ], segOct);
    basinGeo.rotateY(octYaw);
    const basinMesh = markNamedPart(makeMesh('fountain_main_basin', bakeConvexEdgeHighlight(basinGeo), matStone));
    animGroup.add(basinMesh);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.basinH - 0.06 * S, 0.24 * S, 0.035 * S, 2, 2.45));
    const pilCapGeo = makeRoundedBox(0.30 * S, 0.09 * S, 0.30 * S, 0.025 * S, 1, 2.5);
    const pilR = (L.rBasin - 0.01 * S) * Math.cos(Math.PI / 8) / Math.cos(Math.PI / 8);
    for (let i = 0; i < 8; i++) {
        const ang = octYaw + (i * Math.PI) / 4;
        const px = Math.cos(ang) * pilR;
        const pz = Math.sin(ang) * pilR;
        const pil = makeMesh(`basin_pilaster_${i + 1}`, pilasterGeo, matStoneDark);
        pil.position.set(px, L.plinthY + L.basinH * 0.48, pz);
        pil.rotation.y = -ang;
        const cap = makeMesh(`basin_pilaster_cap_${i + 1}`, pilCapGeo, matStone);
        cap.position.set(px, basinTopY + 0.02 * S, pz);
        cap.rotation.y = -ang;
        animGroup.add(pil, cap);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    const waterDiscGeo = makeLatheProfile([
        [0, L.waterY - 0.02 * S],
        [rInnerBasin + 0.03 * S, L.waterY - 0.02 * S],
        [rInnerBasin + 0.03 * S, L.waterY],
        [rInnerBasin * 0.65, L.waterY + 0.012 * S],
        [rInnerBasin * 0.35, L.waterY - 0.008 * S],
        [0, L.waterY + 0.006 * S]
    ], segOct);
    waterDiscGeo.rotateY(octYaw);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterDiscGeo, matWater, false));
    animGroup.add(waterSurface);

    const plaqueZ = L.rBasin * Math.cos(octYaw) + 0.04 * S;
    const plaqueTablet = markNamedPart(makeMesh('fountain_plaque_tablet', makeRoundedBox(0.68 * S, 0.36 * S, 0.14 * S, 0.025 * S, 2, 2.5), matStoneDark));
    plaqueTablet.position.set(0, L.plinthY + L.basinH * 0.48, plaqueZ);
    animGroup.add(plaqueTablet);

    const matPlaque = makeCanvasDecal('mat_fnt_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#2B303A', primaryColor: pal.metal, accentColor: glowHex
        });
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('fountain_crest_decal', plaqueTablet, matPlaque, [0.54 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const pedBaseGeo = makeLatheProfile([
        [0, basinFloorY - 0.04 * S],
        [0.52 * S, basinFloorY - 0.04 * S],
        [0.48 * S, basinFloorY + 0.14 * S],
        [0.36 * S, basinFloorY + 0.28 * S],
        [0.24 * S, basinFloorY + 0.56 * S],
        [0.30 * S, basinFloorY + 0.84 * S],
        [0.22 * S, L.midBowlY - 0.12 * S],
        [0.34 * S, L.midBowlY + 0.04 * S],
        [0, L.midBowlY + 0.04 * S]
    ], segRound);
    const centerPed = markNamedPart(makeMesh('fountain_center_pedestal', bakeConvexEdgeHighlight(pedBaseGeo), matStone));
    animGroup.add(centerPed);

    const pedCollarGeo = makeLatheProfile([
        [0.23 * S, basinFloorY + 0.78 * S],
        [0.34 * S, basinFloorY + 0.82 * S],
        [0.34 * S, basinFloorY + 0.90 * S],
        [0.23 * S, basinFloorY + 0.94 * S]
    ], segRound);
    const pedCollar = makeMesh('fountain_pedestal_collar', pedCollarGeo, matBronze);
    animGroup.add(pedCollar);

    const centerFoamGeo = makeLatheProfile([
        [0.36 * S, L.waterY - 0.01 * S],
        [0.56 * S, L.waterY + 0.025 * S],
        [0.64 * S, L.waterY - 0.005 * S],
        [0.36 * S, L.waterY - 0.01 * S]
    ], segRound);
    animGroup.add(makeMesh('fountain_center_foam', centerFoamGeo, matFoam, false));

    const midBowlGeo = makeLatheProfile([
        [0, L.midBowlY - 0.04 * S],
        [0.32 * S, L.midBowlY - 0.04 * S],
        [L.rMidBowl * 0.72, L.midBowlY + 0.06 * S],
        [L.rMidBowl, L.midBowlY + 0.22 * S],
        [L.rMidBowl + 0.05 * S, L.midBowlY + 0.28 * S],
        [L.rMidBowl - 0.05 * S, L.midBowlY + 0.29 * S],
        [L.rMidBowl - 0.10 * S, L.midBowlY + 0.14 * S],
        [0.24 * S, L.midBowlY + 0.08 * S],
        [0, L.midBowlY + 0.08 * S]
    ], segRound);
    const midBowl = markNamedPart(makeMesh('fountain_mid_bowl', bakeConvexEdgeHighlight(midBowlGeo), matStone));
    animGroup.add(midBowl);

    const midWaterY = L.midBowlY + 0.22 * S;
    const midWaterGeo = makeLatheProfile([
        [0, midWaterY - 0.015 * S],
        [L.rMidBowl - 0.06 * S, midWaterY - 0.015 * S],
        [L.rMidBowl - 0.06 * S, midWaterY],
        [0, midWaterY + 0.008 * S]
    ], segRound);
    animGroup.add(makeMesh('fountain_mid_water', midWaterGeo, matWater, false));

    const spoutMedGeo = makeRoundedBox(0.16 * S, 0.16 * S, 0.08 * S, 0.025 * S, 1, 2.5);
    const splashRingGeo = makeLatheProfile([
        [0.06 * S, L.waterY - 0.005 * S],
        [0.18 * S, L.waterY + 0.028 * S],
        [0.24 * S, L.waterY - 0.004 * S],
        [0.06 * S, L.waterY - 0.005 * S]
    ], 10);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);

        const med = makeMesh(`mid_spout_medallion_${i + 1}`, spoutMedGeo, matBronze);
        med.position.set(cx * (L.rMidBowl - 0.01 * S), L.midBowlY + 0.17 * S, cz * (L.rMidBowl - 0.01 * S));
        med.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(med);

        const spoutPts = [
            [cx * (L.rMidBowl - 0.05 * S), L.midBowlY + 0.19 * S, cz * (L.rMidBowl - 0.05 * S)],
            [cx * (L.rMidBowl + 0.09 * S), L.midBowlY + 0.17 * S, cz * (L.rMidBowl + 0.09 * S)],
            [cx * (L.rMidBowl + 0.15 * S), L.midBowlY + 0.12 * S, cz * (L.rMidBowl + 0.15 * S)]
        ];
        animGroup.add(makeMesh(`mid_bronze_spout_${i + 1}`, makeTaperedTube(spoutPts, [0.042 * S, 0.032 * S, 0.024 * S], 6, 8), matBronze));

        const landR = Math.min(rInnerBasin - 0.26 * S, L.rMidBowl + 0.54 * S);
        const arcPts = [
            [cx * (L.rMidBowl + 0.12 * S), L.midBowlY + 0.13 * S, cz * (L.rMidBowl + 0.12 * S)],
            [cx * (L.rMidBowl + 0.30 * S), L.midBowlY + 0.02 * S, cz * (L.rMidBowl + 0.30 * S)],
            [cx * (landR * 0.90), (L.midBowlY + L.waterY) * 0.52, cz * (landR * 0.90)],
            [cx * landR, L.waterY - 0.03 * S, cz * landR]
        ];
        animGroup.add(makeMesh(`mid_water_arc_${i + 1}`, makeTaperedTube(arcPts, [0.022 * S, 0.028 * S, 0.036 * S, 0.044 * S], 10, 8), matWater, false));

        const splash = makeMesh(`basin_splash_ring_${i + 1}`, splashRingGeo, matFoam, false);
        splash.position.set(cx * landR, 0, cz * landR);
        animGroup.add(splash);
    }
    spoutMedGeo.dispose();
    splashRingGeo.dispose();

    if (L.tierCount >= 3) {
        const upPedGeo = makeLatheProfile([
            [0, L.midBowlY + 0.06 * S],
            [0.24 * S, L.midBowlY + 0.06 * S],
            [0.18 * S, L.midBowlY + 0.30 * S],
            [0.14 * S, L.midBowlY + 0.54 * S],
            [0.19 * S, L.upperBowlY - 0.04 * S],
            [0.22 * S, L.upperBowlY + 0.04 * S],
            [0, L.upperBowlY + 0.04 * S]
        ], segRound);
        animGroup.add(markNamedPart(makeMesh('fountain_upper_pedestal', bakeConvexEdgeHighlight(upPedGeo), matStone)));

        const upBowlGeo = makeLatheProfile([
            [0, L.upperBowlY - 0.02 * S],
            [0.20 * S, L.upperBowlY - 0.02 * S],
            [L.rUpperBowl * 0.78, L.upperBowlY + 0.05 * S],
            [L.rUpperBowl, L.upperBowlY + 0.16 * S],
            [L.rUpperBowl + 0.035 * S, L.upperBowlY + 0.21 * S],
            [L.rUpperBowl - 0.04 * S, L.upperBowlY + 0.21 * S],
            [L.rUpperBowl - 0.07 * S, L.upperBowlY + 0.11 * S],
            [0.14 * S, L.upperBowlY + 0.07 * S],
            [0, L.upperBowlY + 0.07 * S]
        ], segRound);
        animGroup.add(markNamedPart(makeMesh('fountain_upper_bowl', bakeConvexEdgeHighlight(upBowlGeo), matStone)));

        const upWaterY = L.upperBowlY + 0.16 * S;
        const upWaterGeo = makeLatheProfile([
            [0, upWaterY - 0.012 * S],
            [L.rUpperBowl - 0.045 * S, upWaterY - 0.012 * S],
            [L.rUpperBowl - 0.045 * S, upWaterY],
            [0, upWaterY + 0.006 * S]
        ], segRound);
        animGroup.add(makeMesh('fountain_upper_water', upWaterGeo, matWater, false));

        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + (i * Math.PI) / 2;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            const uLandR = L.rMidBowl * 0.68;
            const uArcPts = [
                [cx * (L.rUpperBowl - 0.01 * S), L.upperBowlY + 0.17 * S, cz * (L.rUpperBowl - 0.01 * S)],
                [cx * (L.rUpperBowl + 0.14 * S), L.upperBowlY + 0.11 * S, cz * (L.rUpperBowl + 0.14 * S)],
                [cx * uLandR, midWaterY - 0.02 * S, cz * uLandR]
            ];
            animGroup.add(makeMesh(`upper_water_arc_${i + 1}`, makeTaperedTube(uArcPts, [0.018 * S, 0.022 * S, 0.028 * S], 8, 8), matWater, false));
        }
    }

    const finialGeo = makeLatheProfile([
        [0, L.crownBaseY - 0.04 * S],
        [0.16 * S, L.crownBaseY - 0.04 * S],
        [0.12 * S, L.crownBaseY + 0.10 * S],
        [0.18 * S, L.crownBaseY + 0.26 * S],
        [0.14 * S, L.crownBaseY + 0.42 * S],
        [0.06 * S, L.crownBaseY + 0.54 * S],
        [0.08 * S, L.crownBaseY + 0.60 * S],
        [0, L.crownBaseY + 0.64 * S]
    ], segRound);
    const crownFinial = markNamedPart(makeMesh('fountain_crown_finial', bakeConvexEdgeHighlight(finialGeo), matBronze));
    animGroup.add(crownFinial);

    const plumeTopY = L.crownBaseY + 1.06 * S;
    const plumePts = [
        [0, L.crownBaseY + 0.58 * S, 0],
        [0, L.crownBaseY + 0.84 * S, 0],
        [0, plumeTopY, 0]
    ];
    animGroup.add(makeMesh('fountain_crown_plume', makeTaperedTube(plumePts, [0.032 * S, 0.042 * S, 0.022 * S], 6, 8), matFoam, false));

    const crownTargetY = L.tierCount >= 3 ? (L.upperBowlY + 0.14 * S) : (L.midBowlY + 0.20 * S);
    const crownTargetR = L.tierCount >= 3 ? (L.rUpperBowl * 0.65) : (L.rMidBowl * 0.58);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const jetPts = [
            [0, plumeTopY - 0.04 * S, 0],
            [cx * (crownTargetR * 0.48), plumeTopY + 0.05 * S, cz * (crownTargetR * 0.48)],
            [cx * (crownTargetR * 0.86), (plumeTopY + crownTargetY) * 0.52, cz * (crownTargetR * 0.86)],
            [cx * crownTargetR, crownTargetY - 0.02 * S, cz * crownTargetR]
        ];
        animGroup.add(makeMesh(`crown_water_jet_${i + 1}`, makeTaperedTube(jetPts, [0.016 * S, 0.020 * S, 0.024 * S, 0.028 * S], 8, 6), matWater, false));
    }

    const uplightBoxGeo = makeRoundedBox(0.16 * S, 0.12 * S, 0.18 * S, 0.025 * S, 1, 2.5);
    const uplightLensGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);
    const uplightR = Math.min(rInnerBasin - 0.24 * S, 0.88 * S);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + (i * Math.PI) / 2;
        const ux = Math.cos(ang) * uplightR;
        const uz = Math.sin(ang) * uplightR;
        const housing = makeMesh(`uplight_housing_${i + 1}`, uplightBoxGeo, matBronze);
        housing.position.set(ux, basinFloorY + 0.05 * S, uz);
        housing.rotation.y = -ang + Math.PI * 0.5;
        const lens = makeMesh(`uplight_lens_${i + 1}`, uplightLensGeo, matGlow, false);
        lens.position.set(ux, basinFloorY + 0.11 * S, uz);
        animGroup.add(housing, lens);
    }
    uplightBoxGeo.dispose();
    uplightLensGeo.dispose();

    if (hasLanternAndFlora) {
        const lampAng = Math.PI * 0.72;
        const lampR = L.rPlinthTop - 0.18 * S;
        const lx = Math.cos(lampAng) * lampR;
        const lz = Math.sin(lampAng) * lampR;

        const lampBase = markNamedPart(makeMesh('plaza_lantern_base', makeRoundedBox(0.30 * S, 0.22 * S, 0.30 * S, 0.03 * S, 2, 2.5), matStoneDark));
        lampBase.position.set(lx, L.plinthY + 0.09 * S, lz);
        const lampShaftGeo = makeLatheProfile([
            [0, L.plinthY + 0.18 * S], [0.075 * S, L.plinthY + 0.18 * S],
            [0.052 * S, L.plinthY + 1.05 * S], [0.044 * S, L.plinthY + 1.72 * S],
            [0.09 * S, L.plinthY + 1.82 * S], [0, L.plinthY + 1.82 * S]
        ], 10);
        const lampShaft = makeMesh('plaza_lantern_shaft', lampShaftGeo, matBronze);
        lampShaft.position.set(lx, 0, lz);
        const lampCage = makeMesh('plaza_lantern_cage', makeRoundedBox(0.24 * S, 0.32 * S, 0.24 * S, 0.03 * S, 1, 2.4), matBronze);
        lampCage.position.set(lx, L.plinthY + 1.96 * S, lz);
        const lampCore = makeMesh('plaza_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.02 * S, 1, 2.4), matGlow, false);
        lampCore.position.set(lx, L.plinthY + 1.96 * S, lz);
        const lampCapGeo = makeLatheProfile([
            [0, L.plinthY + 2.10 * S], [0.22 * S, L.plinthY + 2.10 * S],
            [0.14 * S, L.plinthY + 2.22 * S], [0.03 * S, L.plinthY + 2.34 * S], [0, L.plinthY + 2.38 * S]
        ], 8);
        const lampCap = makeMesh('plaza_lantern_cap', lampCapGeo, matBronze);
        lampCap.position.set(lx, 0, lz);
        animGroup.add(lampBase, lampShaft, lampCage, lampCore, lampCap);

        const ampAng = -Math.PI * 0.26;
        const ampR = L.rPlinthTop - 0.20 * S;
        const ax = Math.cos(ampAng) * ampR;
        const az = Math.sin(ampAng) * ampR;
        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.14 * S], [0.21 * S, 0.32 * S],
            [0.13 * S, 0.46 * S], [0.09 * S, 0.56 * S], [0.13 * S, 0.62 * S],
            [0.09 * S, 0.63 * S], [0, 0.58 * S]
        ], 12);
        const amphora = markNamedPart(makeMesh('plaza_terracotta_amphora', amphoraGeo, matTerra));
        amphora.position.set(ax, L.plinthY - 0.015 * S, az);
        amphora.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(amphora);

        for (const sgn of [-1, 1]) {
            const hPts = [
                [ax + sgn * 0.10 * S, L.plinthY + 0.54 * S, az],
                [ax + sgn * 0.22 * S, L.plinthY + 0.48 * S, az],
                [ax + sgn * 0.17 * S, L.plinthY + 0.30 * S, az]
            ];
            animGroup.add(makeMesh(`amphora_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hPts, 0.022 * S, 6, 6), matTerra));
        }

        const shrubSpecs = [
            { ang: -Math.PI * 0.34, r: L.rPlinthTop - 0.20 * S, rad: 0.24 * S, sx: 1.2, sy: 0.78, sz: 1.1 },
            { ang: -Math.PI * 0.18, r: L.rPlinthTop - 0.22 * S, rad: 0.18 * S, sx: 1.15, sy: 0.72, sz: 1.05 },
            { ang: Math.PI * 0.24, r: L.rPlinthTop - 0.20 * S, rad: 0.22 * S, sx: 1.25, sy: 0.74, sz: 1.05 },
            { ang: Math.PI * 0.80, r: L.rPlinthTop - 0.22 * S, rad: 0.17 * S, sx: 1.1, sy: 0.70, sz: 1.1 }
        ];
        shrubSpecs.forEach((sp, idx) => {
            const sGeo = makeSmoothBlob(sp.rad, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: idx + 11 });
            const shrub = makeMesh(`plaza_moss_shrub_${idx + 1}`, sGeo, matFoliage);
            shrub.position.set(Math.cos(sp.ang) * sp.r, L.plinthY + sp.rad * sp.sy * 0.55, Math.sin(sp.ang) * sp.r);
            shrub.rotation.y = rand() * Math.PI * 2;
            animGroup.add(shrub);
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthY, L.rPlinthBase + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, plumeTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider([plinthBase, plinthTop, basinMesh], { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([centerPed, midBowl, crownFinial], { name: 'col_fountain_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}