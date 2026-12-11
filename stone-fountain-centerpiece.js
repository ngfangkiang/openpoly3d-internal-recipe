// Asset: stone_fountain_centerpiece | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered octagonal stone plaza fountain with sculpted coping, brass spouts, parabolic water arcs, wishing coins, heraldic plaque & optional iron lanterns/moss.

export const meta = {
    id: 'stone_fountain_centerpiece',
    name: 'Stone Fountain Centerpiece',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['plaza_centerpiece', 'water_feature', 'night_lanterns'],
    sceneTags: ['fountain', 'stone', 'plaza', 'medieval', 'courtyard', 'water', 'centerpiece', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_moss', options: ['limestone_moss', 'marble_gold', 'basalt_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierStyle: { type: 'select', group: 'structure', default: 'three_tier', options: ['two_tier', 'three_tier'] },
        hasLanternsAndVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Courtyard Limestone',
            values: { colorway: 'limestone_moss', accentColor: '', basinRadius: 1.0, tierStyle: 'three_tier', hasLanternsAndVines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Village Basin',
            values: { colorway: 'limestone_moss', accentColor: '', basinRadius: 0.85, tierStyle: 'two_tier', hasLanternsAndVines: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Marble Plaza',
            values: { colorway: 'marble_gold', accentColor: '', basinRadius: 1.15, tierStyle: 'three_tier', hasLanternsAndVines: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Arcane Basin',
            values: { colorway: 'basalt_arcane', accentColor: '#00E5FF', basinRadius: 1.0, tierStyle: 'three_tier', hasLanternsAndVines: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Two-Tier Marble',
            values: { colorway: 'marble_gold', accentColor: '#FF9E2C', basinRadius: 1.1, tierStyle: 'two_tier', hasLanternsAndVines: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_cobble_plaza_tile', 'medieval_courtyard_bench', 'iron_street_lantern_post', 'stone_garden_planter_urn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_moss', 'marble_gold', 'basalt_arcane'], 'limestone_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 0.85, 1.15, 1.0);
    const tierStyle = pick(options.tierStyle, ['two_tier', 'three_tier'], 'three_tier');
    const hasLanternsAndVines = options.hasLanternsAndVines !== undefined ? Boolean(options.hasLanternsAndVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierStyle, hasLanternsAndVines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.42);
    const isThreeTier = tierStyle === 'three_tier';

    const PALETTES = {
        limestone_moss: {
            stone: '#B9B3A6', stoneDark: '#7C7A74', trim: '#CFC8B8',
            water: '#4CC3D9', foam: '#E6F7FA', moss: '#4E8F43',
            brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
        },
        marble_gold: {
            stone: '#EAE4D8', stoneDark: '#9A968E', trim: '#F5EFE2',
            water: '#56CFE1', foam: '#F0FAFC', moss: '#56A846',
            brass: '#E2B454', iron: '#434A54', glow: '#FFBE42'
        },
        basalt_arcane: {
            stone: '#48505E', stoneDark: '#2E343E', trim: '#667182',
            water: '#2BB8D6', foam: '#CCF6FF', moss: '#367A5A',
            brass: '#B8C4D0', iron: '#2A3038', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinthVal = 2.46 * S * basinRadius;
    const rStepVal = 2.16 * S * basinRadius;
    const rBasinOuterVal = 1.92 * S * basinRadius;
    const rBasinCopingVal = 2.02 * S * basinRadius;
    const rBasinInnerVal = 1.62 * S * basinRadius;
    const plinthHVal = 0.24 * S;
    const stepHVal = 0.16 * S;
    const basinBaseYVal = plinthHVal + stepHVal - 0.02 * S;
    const basinHVal = 0.68 * S;
    const basinTopYVal = basinBaseYVal + basinHVal;
    const basinFloorTopYVal = basinBaseYVal + 0.16 * S;
    const waterPoolYVal = basinTopYVal - 0.13 * S;
    const midBowlYVal = waterPoolYVal + 0.92 * S;
    const rMidBowlVal = 0.96 * S * basinRadius;
    const upperBowlYVal = midBowlYVal + 0.84 * S;
    const rUpperBowlVal = 0.56 * S * basinRadius;
    const finialBaseYVal = isThreeTier ? (upperBowlYVal + 0.22 * S) : (midBowlYVal + 0.26 * S);
    const finialHVal = 0.68 * S;
    const finialTopYVal = finialBaseYVal + finialHVal;

    const L = strictLayout({
        S,
        basinRadius,
        rPlinth: rPlinthVal,
        rStep: rStepVal,
        rBasinOuter: rBasinOuterVal,
        rBasinCoping: rBasinCopingVal,
        rBasinInner: rBasinInnerVal,
        plinthH: plinthHVal,
        stepH: stepHVal,
        basinBaseY: basinBaseYVal,
        basinH: basinHVal,
        basinTopY: basinTopYVal,
        basinFloorTopY: basinFloorTopYVal,
        waterPoolY: waterPoolYVal,
        midBowlY: midBowlYVal,
        rMidBowl: rMidBowlVal,
        upperBowlY: upperBowlYVal,
        rUpperBowl: rUpperBowlVal,
        finialBaseY: finialBaseYVal,
        finialH: finialHVal,
        finialTopY: finialTopYVal,
        octCos: Math.cos(Math.PI / 8)
    });

    const matStone = makeMat('mat_fnt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_fnt_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_fnt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'stone'
    });
    const matBrass = makeMat('mat_fnt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_fnt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_fnt_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.80, depthWrite: false, renderOrder: 2
    });
    const matFoam = makeMat('mat_fnt_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.34, metalness: 0.04
    });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_stone) matByName.mat_fnt_stone.color.set(p.stone);
        if (matByName.mat_fnt_stone_dark) matByName.mat_fnt_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fnt_trim) matByName.mat_fnt_trim.color.set(p.trim);
        if (matByName.mat_fnt_brass) matByName.mat_fnt_brass.color.set(p.brass);
        if (matByName.mat_fnt_iron) matByName.mat_fnt_iron.color.set(p.iron);
        if (matByName.mat_fnt_moss) matByName.mat_fnt_moss.color.set(p.moss);
        if (matByName.mat_fnt_water) matByName.mat_fnt_water.color.set(p.water);
        if (matByName.mat_fnt_foam) matByName.mat_fnt_foam.color.set(p.foam);
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.25);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.55);
        }
    });

    const octRotY = Math.PI / 8;

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH - 0.04 * S],
        [L.rPlinth - 0.04 * S, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthBase = markNamedPart(makeMesh('fountain_plinth_base', plinthGeo, matStoneDark));
    plinthBase.rotation.y = octRotY;
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const stepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rStep, L.plinthH - 0.02 * S],
        [L.rStep, L.plinthH + L.stepH - 0.03 * S],
        [L.rStep - 0.03 * S, L.plinthH + L.stepH],
        [0, L.plinthH + L.stepH]
    ], 8));
    const plinthStep = markNamedPart(makeMesh('fountain_plinth_step', stepGeo, matStone));
    plinthStep.rotation.y = octRotY;
    animGroup.add(plinthStep);
    stepGeo.dispose();

    const apronZ = L.rPlinth * L.octCos + 0.16 * S;
    const entryApron = markNamedPart(makeMesh(
        'fountain_entry_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S * basinRadius, 0.18 * S, 0.56 * S, 0.04 * S, 2, smooth)),
        matStoneTrim
    ));
    entryApron.position.set(0, 0.09 * S, apronZ);
    animGroup.add(entryApron);

    const basinWallGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinBaseY],
        [L.rBasinOuter + 0.04 * S, L.basinBaseY],
        [L.rBasinOuter, L.basinBaseY + 0.12 * S],
        [L.rBasinOuter - 0.02 * S, L.basinTopY - 0.14 * S],
        [L.rBasinCoping, L.basinTopY - 0.10 * S],
        [L.rBasinCoping, L.basinTopY - 0.025 * S],
        [L.rBasinCoping - 0.035 * S, L.basinTopY],
        [L.rBasinInner + 0.03 * S, L.basinTopY],
        [L.rBasinInner, L.basinTopY - 0.03 * S],
        [L.rBasinInner, L.basinFloorTopY],
        [0, L.basinFloorTopY]
    ], 8));
    const basinWall = markNamedPart(makeMesh('fountain_outer_basin', basinWallGeo, matStone));
    basinWall.rotation.y = octRotY;
    animGroup.add(basinWall);
    basinWallGeo.dispose();

    const waterPoolGeo = makeLatheProfile([
        [0, L.waterPoolY - 0.03 * S],
        [L.rBasinInner + 0.018 * S, L.waterPoolY - 0.03 * S],
        [L.rBasinInner + 0.018 * S, L.waterPoolY],
        [0, L.waterPoolY]
    ], 8);
    const waterPool = markNamedPart(makeMesh('water_surface', waterPoolGeo, matWater, false));
    waterPool.rotation.y = octRotY;
    animGroup.add(waterPool);
    waterPoolGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.basinH - 0.04 * S, 0.28 * S, 0.04 * S, 1, smooth, 0.94));
    const capBallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.12 * S, 0.34 * S, 0.035 * S, 1, smooth));
    const rCorner = L.rBasinOuter + 0.02 * S;
    for (let k = 0; k < 8; k++) {
        const ang = octRotY + (k * Math.PI) / 4;
        const px = Math.sin(ang) * rCorner;
        const pz = Math.cos(ang) * rCorner;
        const pil = makeMesh(`basin_corner_pilaster_${k + 1}`, pilasterGeo, matStoneTrim);
        pil.position.set(px, L.basinBaseY + (L.basinH - 0.04 * S) * 0.5, pz);
        pil.rotation.y = ang;
        const cap = makeMesh(`basin_corner_cap_${k + 1}`, capBallGeo, matStoneDark);
        cap.position.set(px, L.basinTopY + 0.04 * S, pz);
        cap.rotation.y = ang;
        animGroup.add(pil, cap);
    }
    pilasterGeo.dispose();
    capBallGeo.dispose();

    const rFlatWall = L.rBasinOuter * L.octCos;
    const frontTablet = markNamedPart(makeMesh(
        'fountain_front_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.46 * S, 0.12 * S, 0.025 * S, 1, smooth)),
        matStoneTrim
    ));
    frontTablet.position.set(0, L.basinBaseY + L.basinH * 0.44, rFlatWall + 0.02 * S);
    animGroup.add(frontTablet);

    const matPlaque = makeCanvasDecal('mat_fnt_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.water
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.20 });
    mountSurfaceDecal('fountain_crest_plaque', frontTablet, matPlaque, [0.36 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const sideReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.09 * S, 0.02 * S, 1, smooth));
    const bossGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
    for (const [ri, ang] of [[1, Math.PI * 0.5], [2, Math.PI], [3, -Math.PI * 0.5]]) {
        const sx = Math.sin(ang) * (rFlatWall + 0.015 * S);
        const sz = Math.cos(ang) * (rFlatWall + 0.015 * S);
        const rel = makeMesh(`basin_side_relief_${ri}`, sideReliefGeo, matStoneTrim);
        rel.position.set(sx, L.basinBaseY + L.basinH * 0.44, sz);
        rel.rotation.y = ang;
        const boss = makeMesh(`basin_side_boss_${ri}`, bossGeo, matBrass);
        boss.position.set(Math.sin(ang) * (rFlatWall + 0.062 * S), L.basinBaseY + L.basinH * 0.44, Math.cos(ang) * (rFlatWall + 0.062 * S));
        animGroup.add(rel, boss);
    }
    sideReliefGeo.dispose();
    bossGeo.dispose();

    const coinGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.018 * S, 8);
    for (let ci = 0; ci < 6; ci++) {
        const cAng = (ci * 1.12) + 0.35 + (rand() - 0.5) * 0.3;
        const cDist = (0.72 + rand() * 0.56) * S * basinRadius;
        const coin = makeMesh(`wishing_coin_${ci + 1}`, coinGeo, matBrass, false);
        coin.position.set(Math.sin(cAng) * cDist, L.basinFloorTopY + 0.012 * S, Math.cos(cAng) * cDist);
        coin.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(coin);
    }
    coinGeo.dispose();

    const pedBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinFloorTopY - 0.03 * S],
        [0.54 * S, L.basinFloorTopY - 0.03 * S],
        [0.50 * S, L.waterPoolY + 0.10 * S],
        [0.42 * S, L.waterPoolY + 0.18 * S],
        [0.36 * S, L.waterPoolY + 0.26 * S],
        [0, L.waterPoolY + 0.26 * S]
    ], 8));
    const pedBase = markNamedPart(makeMesh('fountain_pedestal_base', pedBaseGeo, matStoneDark));
    pedBase.rotation.y = octRotY;
    animGroup.add(pedBase);
    pedBaseGeo.dispose();

    const col1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.waterPoolY + 0.22 * S],
        [0.32 * S, L.waterPoolY + 0.22 * S],
        [0.35 * S, L.waterPoolY + 0.38 * S],
        [0.24 * S, L.waterPoolY + 0.62 * S],
        [0.28 * S, L.midBowlY - 0.12 * S],
        [0.38 * S, L.midBowlY - 0.02 * S],
        [0, L.midBowlY - 0.02 * S]
    ], 14));
    const lowerCol = markNamedPart(makeMesh('fountain_lower_column', col1Geo, matStone));
    animGroup.add(lowerCol);
    col1Geo.dispose();

    const collar1Geo = makeLatheProfile([
        [0, L.waterPoolY + 0.24 * S],
        [0.37 * S, L.waterPoolY + 0.24 * S],
        [0.39 * S, L.waterPoolY + 0.29 * S],
        [0.36 * S, L.waterPoolY + 0.34 * S],
        [0, L.waterPoolY + 0.34 * S]
    ], 14);
    animGroup.add(makeMesh('fountain_lower_collar', collar1Geo, matBrass));
    collar1Geo.dispose();

    const midBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.midBowlY - 0.08 * S],
        [0.38 * S, L.midBowlY - 0.08 * S],
        [L.rMidBowl * 0.72, L.midBowlY + 0.02 * S],
        [L.rMidBowl, L.midBowlY + 0.18 * S],
        [L.rMidBowl + 0.04 * S, L.midBowlY + 0.26 * S],
        [L.rMidBowl - 0.02 * S, L.midBowlY + 0.30 * S],
        [L.rMidBowl - 0.14 * S, L.midBowlY + 0.28 * S],
        [L.rMidBowl - 0.20 * S, L.midBowlY + 0.10 * S],
        [0, L.midBowlY + 0.08 * S]
    ], 16));
    const midBowl = markNamedPart(makeMesh('fountain_mid_bowl', midBowlGeo, matStoneTrim));
    animGroup.add(midBowl);
    midBowlGeo.dispose();

    const midWaterY = L.midBowlY + 0.21 * S;
    const midWaterGeo = makeLatheProfile([
        [0, midWaterY - 0.02 * S],
        [L.rMidBowl - 0.14 * S, midWaterY - 0.02 * S],
        [L.rMidBowl - 0.14 * S, midWaterY],
        [0, midWaterY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('water_mid_surface', midWaterGeo, matWater, false)));
    midWaterGeo.dispose();

    const addWaterArcAndSplash = (prefix, rStart, yStart, rEnd, yEnd, apexLift, count, phaseRad) => {
        const spoutGeo = new THREE.CylinderGeometry(0.032 * S, 0.044 * S, 0.14 * S, 8);
        const rSplash = 0.085 * S;
        const ringPts = [];
        for (let s = 0; s < 10; s++) {
            const sa = (s / 10) * Math.PI * 2;
            ringPts.push([Math.cos(sa) * rSplash, 0, Math.sin(sa) * rSplash]);
        }
        const splashGeo = makeTaperedTube(ringPts, 0.022 * S, 10, 5, { closed: true });
        for (let i = 0; i < count; i++) {
            const ang = phaseRad + (i * Math.PI * 2) / count;
            const dx = Math.sin(ang);
            const dz = Math.cos(ang);
            const spout = makeMesh(`${prefix}_spout_${i + 1}`, spoutGeo, matBrass);
            spout.position.set(dx * rStart, yStart, dz * rStart);
            spout.rotation.set(Math.PI * 0.5, 0, -ang);
            animGroup.add(spout);

            const arcPts = [];
            const arcRadii = [];
            for (let p = 0; p <= 6; p++) {
                const t = p / 6;
                const r = rStart + (rEnd - rStart) * t;
                const y = yStart + (yEnd - yStart) * t + Math.sin(t * Math.PI) * apexLift - (t * t) * 0.04 * S;
                arcPts.push([dx * r, y, dz * r]);
                arcRadii.push((0.024 + 0.010 * Math.sin(t * Math.PI)) * S);
            }
            const arcGeo = makeTaperedTube(arcPts, arcRadii, 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`${prefix}_jet_${i + 1}`, arcGeo, matWater, false));
            arcGeo.dispose();

            const splash = makeMesh(`${prefix}_splash_${i + 1}`, splashGeo, matFoam, false);
            splash.position.set(dx * rEnd, yEnd + 0.016 * S, dz * rEnd);
            animGroup.add(splash);
        }
        spoutGeo.dispose();
        splashGeo.dispose();
    };

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        makeStrutBetween(
            `mid_bowl_bracket_${i + 1}`,
            [dx * 0.26 * S, L.midBowlY - 0.34 * S, dz * 0.26 * S],
            [dx * (L.rMidBowl * 0.72), L.midBowlY + 0.02 * S, dz * (L.rMidBowl * 0.72)],
            0.055 * S, matStoneDark, { parent: animGroup, embed: 0.03 * S }
        );
    }

    addWaterArcAndSplash('lower', L.rMidBowl - 0.02 * S, L.midBowlY + 0.20 * S, L.rBasinInner * 0.78, L.waterPoolY, 0.16 * S, 4, 0);

    if (isThreeTier) {
        const col2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.midBowlY + 0.06 * S],
            [0.24 * S, L.midBowlY + 0.06 * S],
            [0.26 * S, L.midBowlY + 0.28 * S],
            [0.18 * S, L.midBowlY + 0.50 * S],
            [0.24 * S, L.upperBowlY - 0.04 * S],
            [0, L.upperBowlY - 0.04 * S]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('fountain_upper_column', col2Geo, matStone)));
        col2Geo.dispose();

        const upperBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.upperBowlY - 0.06 * S],
            [0.26 * S, L.upperBowlY - 0.06 * S],
            [L.rUpperBowl * 0.76, L.upperBowlY + 0.04 * S],
            [L.rUpperBowl, L.upperBowlY + 0.16 * S],
            [L.rUpperBowl + 0.03 * S, L.upperBowlY + 0.22 * S],
            [L.rUpperBowl - 0.02 * S, L.upperBowlY + 0.25 * S],
            [L.rUpperBowl - 0.11 * S, L.upperBowlY + 0.23 * S],
            [L.rUpperBowl - 0.15 * S, L.upperBowlY + 0.09 * S],
            [0, L.upperBowlY + 0.08 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('fountain_upper_bowl', upperBowlGeo, matStoneTrim)));
        upperBowlGeo.dispose();

        const upperWaterY = L.upperBowlY + 0.18 * S;
        const upperWaterGeo = makeLatheProfile([
            [0, upperWaterY - 0.015 * S],
            [L.rUpperBowl - 0.10 * S, upperWaterY - 0.015 * S],
            [L.rUpperBowl - 0.10 * S, upperWaterY],
            [0, upperWaterY]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('water_upper_surface', upperWaterGeo, matWater, false)));
        upperWaterGeo.dispose();

        addWaterArcAndSplash('mid', L.rUpperBowl - 0.02 * S, L.upperBowlY + 0.17 * S, L.rMidBowl * 0.72, midWaterY, 0.14 * S, 4, Math.PI * 0.25);
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.finialBaseY - 0.14 * S],
        [0.19 * S, L.finialBaseY - 0.14 * S],
        [0.22 * S, L.finialBaseY + 0.06 * S],
        [0.14 * S, L.finialBaseY + 0.24 * S],
        [0.21 * S, L.finialBaseY + 0.42 * S],
        [0.12 * S, L.finialBaseY + 0.58 * S],
        [0.06 * S, L.finialTopY - 0.04 * S],
        [0, L.finialTopY]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('fountain_finial_urn', finialGeo, matStone)));
    finialGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, L.finialTopY - 0.06 * S],
        [0.085 * S, L.finialTopY - 0.06 * S],
        [0.10 * S, L.finialTopY + 0.02 * S],
        [0.065 * S, L.finialTopY + 0.08 * S],
        [0, L.finialTopY + 0.08 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('fountain_crown_nozzle', nozzleGeo, matBrass)));
    nozzleGeo.dispose();

    const crownGem = markNamedPart(makeMesh('fountain_crown_gem', new THREE.OctahedronGeometry(0.085 * S, 0), matGlow, false));
    crownGem.position.set(0, L.finialTopY + 0.12 * S, 0);
    animGroup.add(crownGem);

    const topTargetR = isThreeTier ? (L.rUpperBowl * 0.62) : (L.rMidBowl * 0.64);
    const topTargetY = isThreeTier ? (L.upperBowlY + 0.18 * S) : midWaterY;
    addWaterArcAndSplash('top', 0.075 * S, L.finialTopY + 0.02 * S, topTargetR, topTargetY, 0.24 * S, 4, 0);

    if (hasLanternsAndVines) {
        const rLantern = L.rPlinth * 0.84;
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 1, smooth));
        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.18 * S, 0],
            [0.15 * S, 0.08 * S],
            [0.04 * S, 0.18 * S],
            [0, 0.20 * S]
        ], 6));
        const coreGeo = new THREE.CylinderGeometry(0.085 * S, 0.075 * S, 0.20 * S, 6);

        for (const [li, lAng] of [[1, Math.PI * 0.25], [2, -Math.PI * 0.75]]) {
            const lx = Math.sin(lAng) * rLantern;
            const lz = Math.cos(lAng) * rLantern;
            const inwardX = -Math.sin(lAng);
            const inwardZ = -Math.cos(lAng);

            const foot = makeMesh(`plaza_lantern_foot_${li}`, footGeo, matStoneDark);
            foot.position.set(lx, L.plinthH + 0.09 * S, lz);
            foot.rotation.y = lAng;
            animGroup.add(foot);

            const postH = 1.62 * S;
            const postBaseY = L.plinthH + 0.18 * S;
            const postTopY = postBaseY + postH;
            makeStrutBetween(
                `plaza_lantern_post_${li}`,
                [lx, postBaseY, lz],
                [lx, postTopY, lz],
                [0.045 * S, 0.032 * S], matIron, { parent: animGroup, embed: 0.03 * S }
            );

            const hx = lx + inwardX * 0.34 * S;
            const hz = lz + inwardZ * 0.34 * S;
            makeStrutBetween(
                `plaza_lantern_arm_${li}`,
                [lx, postTopY - 0.06 * S, lz],
                [hx, postTopY - 0.02 * S, hz],
                0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
            makeStrutBetween(
                `plaza_lantern_brace_${li}`,
                [lx, postTopY - 0.32 * S, lz],
                [lx + inwardX * 0.22 * S, postTopY - 0.04 * S, lz + inwardZ * 0.22 * S],
                0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );

            const hood = markNamedPart(makeMesh(`plaza_lantern_hood_${li}`, hoodGeo, matIron));
            hood.position.set(hx, postTopY - 0.18 * S, hz);
            const core = makeMesh(`plaza_lantern_glow_${li}`, coreGeo, matGlow, false);
            core.position.set(hx, postTopY - 0.28 * S, hz);
            animGroup.add(hood, core);
        }
        footGeo.dispose();
        hoodGeo.dispose();
        coreGeo.dispose();

        const mossSpecs = [
            [-0.98, L.basinTopY - 0.04 * S, 1.56, 0.22, 1.25, 0.72, 1.1],
            [-1.24, L.plinthH + L.stepH + 0.08 * S, 1.44, 0.26, 1.3, 0.78, 1.15],
            [-1.46, L.plinthH + 0.12 * S, 1.32, 0.20, 1.2, 0.70, 1.1],
            [1.36, L.plinthH + L.stepH + 0.07 * S, -1.28, 0.22, 1.25, 0.72, 1.05]
        ];
        for (let mi = 0; mi < mossSpecs.length; mi++) {
            const [mx, my, mz, mr, sx, sy, sz] = mossSpecs[mi];
            const blobGeo = makeSmoothBlob(mr * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + mi });
            const mossMesh = makeMesh(`fountain_moss_cluster_${mi + 1}`, blobGeo, matMoss);
            mossMesh.position.set(mx * S * basinRadius, my, mz * S * basinRadius);
            animGroup.add(mossMesh);
            blobGeo.dispose();
        }

        const vineGeo = makeTaperedTube([
            [-0.86 * S * basinRadius, L.basinTopY + 0.02 * S, 1.52 * S * basinRadius],
            [-1.08 * S * basinRadius, L.basinTopY - 0.14 * S, 1.62 * S * basinRadius],
            [-1.22 * S * basinRadius, L.basinBaseY + 0.22 * S, 1.52 * S * basinRadius],
            [-1.38 * S * basinRadius, L.plinthH + 0.14 * S, 1.38 * S * basinRadius]
        ], [0.028 * S, 0.036 * S, 0.032 * S, 0.020 * S], 12, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('fountain_ivy_vine', vineGeo, matMoss)));
        vineGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, apronZ + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('water_center', animGroup, [0, L.waterPoolY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_fountain_basin',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.basinTopY * 0.5, 0],
        halfExtents: [L.rPlinth * L.octCos, L.basinTopY * 0.5, L.rPlinth * L.octCos],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fountain_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (L.waterPoolY + L.finialTopY) * 0.5, 0],
        radius: L.rMidBowl * 0.72,
        height: Math.max(0.4 * S, L.finialTopY - L.waterPoolY),
        axis: 'y',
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