// Asset: tiered_stone_fountain | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Sculpted octagonal 2-to-3 tier stone plaza fountain with vaulted water basins, parabolic water arcs, bronze spouts, lantern bollards, and mossy diorama accents.
// Rig: static_diorama (water_surface + sockets front_entry, roof_mount, vfx_emitter) | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'tiered_stone_fountain',
    name: 'Tiered Stone Fountain',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['plaza_centerpiece', 'water_feature', 'night_lights'],
    sceneTags: ['fountain', 'stone', 'tiered', 'water', 'plaza', 'medieval', 'courtyard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_moss', options: ['limestone_moss', 'marble_gold', 'basalt_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 2.05, min: 1.75, max: 2.35, step: 0.15 },
        tierCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasLanternsAndSpouts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Limestone Plaza Fountain',
            values: { colorway: 'limestone_moss', accentColor: '', basinRadius: 2.05, tierCount: 3, hasLanternsAndSpouts: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Courtyard Two-Tier Basin',
            values: { colorway: 'limestone_moss', accentColor: '', basinRadius: 1.75, tierCount: 2, hasLanternsAndSpouts: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Marble Fountain',
            values: { colorway: 'marble_gold', accentColor: '', basinRadius: 2.35, tierCount: 3, hasLanternsAndSpouts: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Courtyard',
            values: { colorway: 'basalt_jade', accentColor: '#FF9E2C', basinRadius: 2.20, tierCount: 3, hasLanternsAndSpouts: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low Garden Fountain',
            values: { colorway: 'marble_gold', accentColor: '#00E5FF', basinRadius: 1.90, tierCount: 2, hasLanternsAndSpouts: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_cobble_plaza_tile', 'ornate_courtyard_bench', 'wrought_iron_street_lantern', 'carved_stone_planter_urn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_moss', 'marble_gold', 'basalt_jade'], 'limestone_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.75, 2.35, 2.05);
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const hasLanternsAndSpouts = options.hasLanternsAndSpouts !== undefined ? Boolean(options.hasLanternsAndSpouts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasLanternsAndSpouts, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_moss: {
            stone: '#C8C1B4', stoneDark: '#7F848C', trim: '#E0D9CA',
            bronze: '#B88940', water: '#46B5D1', stream: '#A8E4F2',
            moss: '#569E46', glow: '#FF9E2C', crestBg: '#5C646E'
        },
        marble_gold: {
            stone: '#EAE4D8', stoneDark: '#8F8A82', trim: '#F6F2EA',
            bronze: '#D4A24C', water: '#4DC4DC', stream: '#BCECF7',
            moss: '#4E8F4A', glow: '#FFBE42', crestBg: '#3D4858'
        },
        basalt_jade: {
            stone: '#5E6672', stoneDark: '#3A414A', trim: '#8B94A2',
            bronze: '#C99B4E', water: '#32A89C', stream: '#9BE8DD',
            moss: '#3E824F', glow: '#00E5FF', crestBg: '#272D36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const step1H = 0.20 * S;
    const step2H = 0.18 * S;
    const basinBaseY = step1H + step2H - 0.03 * S;
    const basinWallH = 0.72 * S;
    const basinTopY = basinBaseY + basinWallH;
    const basinFloorY = basinBaseY + 0.14 * S;
    const mainWaterY = basinTopY - 0.14 * S;

    const ped1TopY = basinTopY + 0.78 * S;
    const tier1BowlH = 0.34 * S;
    const tier1TopY = ped1TopY + tier1BowlH;
    const tier1WaterY = tier1TopY - 0.07 * S;

    const ped2TopY = tier1TopY + 0.62 * S;
    const tier2BowlH = 0.28 * S;
    const tier2TopY = ped2TopY + tier2BowlH;
    const tier2WaterY = tier2TopY - 0.06 * S;

    const ped3TopY = tier2TopY + 0.50 * S;
    const tier3BowlH = 0.22 * S;
    const tier3TopY = ped3TopY + tier3BowlH;
    const tier3WaterY = tier3TopY - 0.05 * S;

    const L = strictLayout({
        S,
        rStep1: rBasin + 0.44 * S,
        rStep2: rBasin + 0.20 * S,
        rBasinOuter: rBasin,
        rBasinInner: rBasin - 0.26 * S,
        step1H, step2H, basinBaseY, basinWallH, basinTopY, basinFloorY, mainWaterY,
        rPed1Base: Math.min(0.54 * S, rBasin * 0.27),
        rPed1Waist: Math.min(0.32 * S, rBasin * 0.16),
        ped1TopY, tier1BowlH, tier1TopY, tier1WaterY,
        rTier1: rBasin * 0.54,
        rPed2Waist: Math.min(0.24 * S, rBasin * 0.12),
        ped2TopY, tier2BowlH, tier2TopY, tier2WaterY,
        rTier2: rBasin * 0.36,
        rPed3Waist: Math.min(0.17 * S, rBasin * 0.085),
        ped3TopY, tier3BowlH, tier3TopY, tier3WaterY,
        rTier3: rBasin * 0.23,
        finialBaseY: tierCount >= 3 ? tier3WaterY - 0.05 * S : tier2WaterY - 0.05 * S,
        finialH: 0.52 * S,
        rFinial: 0.16 * S,
        tierCount,
        hasLanternsAndSpouts
    });

    const matStone = makeMat('mat_fnt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_fnt_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_fnt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_fnt_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.86, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0.05, 0.04], pulseHz: 0.35, pulseAmpRange: [0.88, 1.0] });

    const matWaterStream = makeMat('mat_fnt_stream', 'glass_clear', {
        color: pal.stream, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWaterStream, { scrollUV: [0, -0.45] });

    const matMoss = makeMat('mat_fnt_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_stone) matByName.mat_fnt_stone.color.set(p.stone);
        if (matByName.mat_fnt_stone_dark) matByName.mat_fnt_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fnt_trim) matByName.mat_fnt_trim.color.set(p.trim);
        if (matByName.mat_fnt_bronze) matByName.mat_fnt_bronze.color.set(p.bronze);
        if (matByName.mat_fnt_water) matByName.mat_fnt_water.color.set(p.water);
        if (matByName.mat_fnt_stream) matByName.mat_fnt_stream.color.set(p.stream);
        if (matByName.mat_fnt_moss) matByName.mat_fnt_moss.color.set(p.moss);
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.22);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.55);
        }
    });

    const octRot = Math.PI / 8;

    const step1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStep1, 0], [L.rStep1, L.step1H * 0.78], [L.rStep1 - 0.04 * S, L.step1H], [0, L.step1H]
    ], 8));
    const step1 = markNamedPart(makeMesh('fountain_plinth_step1', step1Geo, matStoneDark));
    step1.rotation.y = octRot;
    animGroup.add(step1);

    const step2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.step1H - 0.02 * S], [L.rStep2, L.step1H - 0.02 * S], [L.rStep2, L.step1H + L.step2H * 0.80],
        [L.rStep2 - 0.035 * S, L.step1H + L.step2H], [0, L.step1H + L.step2H]
    ], 8));
    const step2 = markNamedPart(makeMesh('fountain_plinth_step2', step2Geo, matStone));
    step2.rotation.y = octRot;
    animGroup.add(step2);

    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinBaseY],
        [L.rBasinOuter + 0.04 * S, L.basinBaseY],
        [L.rBasinOuter + 0.04 * S, L.basinBaseY + 0.11 * S],
        [L.rBasinOuter - 0.04 * S, L.basinBaseY + 0.16 * S],
        [L.rBasinOuter - 0.02 * S, L.basinTopY - 0.14 * S],
        [L.rBasinOuter + 0.09 * S, L.basinTopY - 0.08 * S],
        [L.rBasinOuter + 0.09 * S, L.basinTopY - 0.02 * S],
        [L.rBasinOuter + 0.03 * S, L.basinTopY],
        [L.rBasinInner + 0.02 * S, L.basinTopY],
        [L.rBasinInner, L.basinTopY - 0.05 * S],
        [L.rBasinInner - 0.03 * S, L.basinFloorY + 0.04 * S],
        [L.rBasinInner - 0.08 * S, L.basinFloorY],
        [0, L.basinFloorY]
    ], 8));
    const mainBasin = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matStone));
    mainBasin.rotation.y = octRot;
    animGroup.add(mainBasin);

    const copingTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinTopY - 0.015 * S],
        [L.rBasinOuter + 0.06 * S, L.basinTopY - 0.015 * S],
        [L.rBasinOuter + 0.06 * S, L.basinTopY + 0.025 * S],
        [L.rBasinInner + 0.03 * S, L.basinTopY + 0.025 * S],
        [L.rBasinInner + 0.03 * S, L.basinTopY - 0.015 * S],
        [0, L.basinTopY - 0.015 * S]
    ], 8));
    const copingTrim = makeMesh('fountain_coping_trim', copingTrimGeo, matStoneTrim);
    copingTrim.rotation.y = octRot;
    animGroup.add(copingTrim);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.basinWallH + 0.06 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.94));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.08 * S, 0.38 * S, 0.02 * S, 1, 2.5));
    const rPil = L.rBasinOuter * Math.cos(octRot) + 0.02 * S;
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI / 4) + octRot;
        const px = Math.sin(ang) * (L.rBasinOuter - 0.03 * S);
        const pz = Math.cos(ang) * (L.rBasinOuter - 0.03 * S);
        const pil = makeMesh(`fountain_basin_pilaster_${i + 1}`, pilGeo, matStoneDark);
        pil.position.set(px, L.basinBaseY + L.basinWallH * 0.5 + 0.01 * S, pz);
        pil.rotation.y = ang;
        const cap = makeMesh(`fountain_pilaster_cap_${i + 1}`, pilCapGeo, matStoneTrim);
        cap.position.set(px, L.basinTopY + 0.055 * S, pz);
        cap.rotation.y = ang;
        animGroup.add(pil, cap);
    }
    pilGeo.dispose();
    pilCapGeo.dispose();

    const plaqueBlock = markNamedPart(makeMesh(
        'fountain_front_plaque_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.16 * S, 0.03 * S, 2, 2.5)),
        matStoneTrim
    ));
    plaqueBlock.position.set(0, L.basinBaseY + L.basinWallH * 0.48, rPil + 0.03 * S);
    animGroup.add(plaqueBlock);

    const heraldryMat = makeCanvasDecal('mat_fnt_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.bronze, accentColor: pal.trim
        });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.22 });
    mountSurfaceDecal('fountain_heraldic_crest', plaqueBlock, heraldryMat, [0.38 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const mainWaterGeo = makeLatheProfile([
        [0, L.mainWaterY - 0.04 * S],
        [L.rBasinInner - 0.015 * S, L.mainWaterY - 0.04 * S],
        [L.rBasinInner - 0.015 * S, L.mainWaterY],
        [0, L.mainWaterY]
    ], 16);
    const waterSurface = markNamedPart(makeMesh('water_surface', mainWaterGeo, matWater, false));
    waterSurface.rotation.y = octRot;
    animGroup.add(waterSurface);

    for (const [ri, rRing] of [[1, L.rTier1 + 0.18 * S], [2, L.rPed1Base + 0.34 * S]]) {
        const ripGeo = new THREE.TorusGeometry(rRing, 0.022 * S, 6, 20);
        ripGeo.rotateX(Math.PI * 0.5);
        ripGeo.scale(1, 0.35, 1);
        const rip = makeMesh(`fountain_water_ripple_${ri}`, ripGeo, matWaterStream, false);
        rip.position.set(0, L.mainWaterY + 0.008 * S, 0);
        animGroup.add(rip);
        ripGeo.dispose();
    }

    const uplightHousingGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]
    ], 8);
    const uplightLensGeo = new THREE.SphereGeometry(0.068 * S, 8, 6);
    const rUplight = L.rPed1Base + 0.28 * S;
    for (let u = 0; u < 4; u++) {
        const a = u * Math.PI * 0.5 + Math.PI * 0.25;
        const ux = Math.sin(a) * rUplight;
        const uz = Math.cos(a) * rUplight;
        const housing = makeMesh(`fountain_uplight_base_${u + 1}`, uplightHousingGeo, matBronze);
        housing.position.set(ux, L.basinFloorY - 0.01 * S, uz);
        const lens = makeMesh(`fountain_uplight_lens_${u + 1}`, uplightLensGeo, matGlow, false);
        lens.scale.set(1, 0.55, 1);
        lens.position.set(ux, L.basinFloorY + 0.075 * S, uz);
        animGroup.add(housing, lens);
    }
    uplightHousingGeo.dispose();
    uplightLensGeo.dispose();

    const ped1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.basinFloorY - 0.04 * S],
        [L.rPed1Base, L.basinFloorY - 0.04 * S],
        [L.rPed1Base, L.basinFloorY + 0.16 * S],
        [L.rPed1Base * 0.78, L.basinFloorY + 0.28 * S],
        [L.rPed1Waist, L.basinTopY + 0.12 * S],
        [L.rPed1Waist * 1.18, L.basinTopY + 0.38 * S],
        [L.rPed1Waist * 0.92, L.ped1TopY - 0.14 * S],
        [L.rPed1Base * 0.86, L.ped1TopY + 0.04 * S],
        [0, L.ped1TopY + 0.04 * S]
    ], 12));
    const ped1 = markNamedPart(makeMesh('fountain_pedestal_base', ped1Geo, matStoneDark));
    animGroup.add(ped1);

    const collar1Geo = new THREE.TorusGeometry(L.rPed1Waist * 1.16, 0.036 * S, 8, 16);
    collar1Geo.rotateX(Math.PI * 0.5);
    const collar1 = makeMesh('fountain_pedestal_collar_1', collar1Geo, matBronze);
    collar1.position.set(0, L.basinTopY + 0.38 * S, 0);
    animGroup.add(collar1);
    collar1Geo.dispose();

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.30 * S, 0.03 * S, 2, 2.4, 1.15));
    for (let c = 0; c < 4; c++) {
        const a = c * Math.PI * 0.5;
        const cx = Math.sin(a) * (L.rPed1Waist + 0.10 * S);
        const cz = Math.cos(a) * (L.rPed1Waist + 0.10 * S);
        const corbel = makeMesh(`fountain_tier1_corbel_${c + 1}`, corbelGeo, matStoneTrim);
        corbel.position.set(cx, L.ped1TopY - 0.10 * S, cz);
        corbel.rotation.y = a;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const tier1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ped1TopY - 0.02 * S],
        [L.rPed1Base * 0.72, L.ped1TopY - 0.02 * S],
        [L.rTier1 * 0.74, L.ped1TopY + L.tier1BowlH * 0.36],
        [L.rTier1 * 0.96, L.tier1TopY - 0.09 * S],
        [L.rTier1 + 0.05 * S, L.tier1TopY - 0.04 * S],
        [L.rTier1 + 0.05 * S, L.tier1TopY],
        [L.rTier1 - 0.08 * S, L.tier1TopY],
        [L.rTier1 - 0.12 * S, L.tier1TopY - 0.06 * S],
        [L.rTier1 * 0.52, L.ped1TopY + 0.11 * S],
        [0, L.ped1TopY + 0.11 * S]
    ], 16));
    const tier1Bowl = markNamedPart(makeMesh('fountain_tier1_bowl', tier1Geo, matStone));
    animGroup.add(tier1Bowl);

    const tier1WaterGeo = makeLatheProfile([
        [0, L.tier1WaterY - 0.03 * S],
        [L.rTier1 - 0.11 * S, L.tier1WaterY - 0.03 * S],
        [L.rTier1 - 0.11 * S, L.tier1WaterY],
        [0, L.tier1WaterY]
    ], 16);
    animGroup.add(makeMesh('fountain_tier1_water', tier1WaterGeo, matWater, false));

    const ped2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ped1TopY + 0.08 * S],
        [L.rPed2Waist * 1.45, L.ped1TopY + 0.08 * S],
        [L.rPed2Waist * 1.20, L.tier1TopY + 0.08 * S],
        [L.rPed2Waist, L.tier1TopY + 0.24 * S],
        [L.rPed2Waist * 1.15, L.tier1TopY + 0.40 * S],
        [L.rPed2Waist * 0.88, L.ped2TopY - 0.08 * S],
        [L.rPed2Waist * 1.35, L.ped2TopY + 0.03 * S],
        [0, L.ped2TopY + 0.03 * S]
    ], 12));
    const ped2 = markNamedPart(makeMesh('fountain_pedestal_mid', ped2Geo, matStoneDark));
    animGroup.add(ped2);

    const collar2Geo = new THREE.TorusGeometry(L.rPed2Waist * 1.14, 0.028 * S, 8, 16);
    collar2Geo.rotateX(Math.PI * 0.5);
    const collar2 = makeMesh('fountain_pedestal_collar_2', collar2Geo, matBronze);
    collar2.position.set(0, L.tier1TopY + 0.40 * S, 0);
    animGroup.add(collar2);
    collar2Geo.dispose();

    const tier2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ped2TopY - 0.02 * S],
        [L.rPed2Waist * 1.25, L.ped2TopY - 0.02 * S],
        [L.rTier2 * 0.72, L.ped2TopY + L.tier2BowlH * 0.38],
        [L.rTier2 * 0.96, L.tier2TopY - 0.07 * S],
        [L.rTier2 + 0.04 * S, L.tier2TopY - 0.03 * S],
        [L.rTier2 + 0.04 * S, L.tier2TopY],
        [L.rTier2 - 0.06 * S, L.tier2TopY],
        [L.rTier2 - 0.09 * S, L.tier2TopY - 0.05 * S],
        [L.rTier2 * 0.48, L.ped2TopY + 0.09 * S],
        [0, L.ped2TopY + 0.09 * S]
    ], 16));
    const tier2Bowl = markNamedPart(makeMesh('fountain_tier2_bowl', tier2Geo, matStone));
    animGroup.add(tier2Bowl);

    const tier2WaterGeo = makeLatheProfile([
        [0, L.tier2WaterY - 0.025 * S],
        [L.rTier2 - 0.085 * S, L.tier2WaterY - 0.025 * S],
        [L.rTier2 - 0.085 * S, L.tier2WaterY],
        [0, L.tier2WaterY]
    ], 16);
    animGroup.add(makeMesh('fountain_tier2_water', tier2WaterGeo, matWater, false));

    if (L.tierCount >= 3) {
        const ped3Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.ped2TopY + 0.06 * S],
            [L.rPed3Waist * 1.42, L.ped2TopY + 0.06 * S],
            [L.rPed3Waist * 1.05, L.tier2TopY + 0.14 * S],
            [L.rPed3Waist * 0.92, L.ped3TopY - 0.06 * S],
            [L.rPed3Waist * 1.30, L.ped3TopY + 0.02 * S],
            [0, L.ped3TopY + 0.02 * S]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('fountain_pedestal_upper', ped3Geo, matStoneDark)));

        const tier3Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.ped3TopY - 0.02 * S],
            [L.rPed3Waist * 1.20, L.ped3TopY - 0.02 * S],
            [L.rTier3 * 0.76, L.ped3TopY + L.tier3BowlH * 0.40],
            [L.rTier3 + 0.03 * S, L.tier3TopY - 0.025 * S],
            [L.rTier3 + 0.03 * S, L.tier3TopY],
            [L.rTier3 - 0.05 * S, L.tier3TopY],
            [L.rTier3 - 0.07 * S, L.tier3TopY - 0.04 * S],
            [L.rTier3 * 0.45, L.ped3TopY + 0.07 * S],
            [0, L.ped3TopY + 0.07 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('fountain_tier3_bowl', tier3Geo, matStone)));

        const tier3WaterGeo = makeLatheProfile([
            [0, L.tier3WaterY - 0.02 * S],
            [L.rTier3 - 0.065 * S, L.tier3WaterY - 0.02 * S],
            [L.rTier3 - 0.065 * S, L.tier3WaterY],
            [0, L.tier3WaterY]
        ], 14);
        animGroup.add(makeMesh('fountain_tier3_water', tier3WaterGeo, matWater, false));
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.finialBaseY],
        [L.rFinial * 1.15, L.finialBaseY],
        [L.rFinial * 0.72, L.finialBaseY + L.finialH * 0.24],
        [L.rFinial * 0.96, L.finialBaseY + L.finialH * 0.50],
        [L.rFinial * 0.88, L.finialBaseY + L.finialH * 0.72],
        [L.rFinial * 0.42, L.finialBaseY + L.finialH * 0.92],
        [0, L.finialBaseY + L.finialH]
    ], 12));
    const finial = markNamedPart(makeMesh('fountain_finial_pinecone', finialGeo, matStoneTrim));
    animGroup.add(finial);

    const finialCollarGeo = new THREE.TorusGeometry(L.rFinial * 0.76, 0.024 * S, 8, 14);
    finialCollarGeo.rotateX(Math.PI * 0.5);
    const finialCollar = makeMesh('fountain_finial_collar', finialCollarGeo, matBronze);
    finialCollar.position.set(0, L.finialBaseY + L.finialH * 0.26, 0);
    animGroup.add(finialCollar);
    finialCollarGeo.dispose();

    const finialTopY = L.finialBaseY + L.finialH;
    const plumeGeo = makeLatheProfile([
        [0, finialTopY - 0.04 * S],
        [0.032 * S, finialTopY - 0.04 * S],
        [0.048 * S, finialTopY + 0.14 * S],
        [0.072 * S, finialTopY + 0.26 * S],
        [0.028 * S, finialTopY + 0.34 * S],
        [0, finialTopY + 0.36 * S]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('fountain_crown_plume', plumeGeo, matWaterStream, false)));

    const topPoolR = L.tierCount >= 3 ? L.rTier3 * 0.65 : L.rTier2 * 0.62;
    const topPoolY = L.tierCount >= 3 ? L.tier3WaterY : L.tier2WaterY;
    for (let j = 0; j < 4; j++) {
        const a = j * Math.PI * 0.5 + Math.PI * 0.25;
        const sx = Math.sin(a);
        const sz = Math.cos(a);
        const pts = [
            [sx * 0.02 * S, finialTopY + 0.26 * S, sz * 0.02 * S],
            [sx * (topPoolR * 0.45), finialTopY + 0.28 * S, sz * (topPoolR * 0.45)],
            [sx * (topPoolR * 0.85), finialTopY + 0.06 * S, sz * (topPoolR * 0.85)],
            [sx * topPoolR, topPoolY - 0.02 * S, sz * topPoolR]
        ];
        const jetGeo = makeTaperedTube(pts, [0.024 * S, 0.022 * S, 0.026 * S, 0.032 * S], 10, 6);
        animGroup.add(makeMesh(`fountain_crown_jet_${j + 1}`, jetGeo, matWaterStream, false));
    }

    const cascadePairs = [
        { tag: 'tier1', rFrom: L.rTier1 - 0.01 * S, yFrom: L.tier1TopY - 0.02 * S, rTo: L.rTier1 + 0.18 * S, yTo: L.mainWaterY - 0.03 * S, rad: 0.030 * S, phase: 0 },
        { tag: 'tier2', rFrom: L.rTier2 - 0.01 * S, yFrom: L.tier2TopY - 0.02 * S, rTo: L.rTier1 * 0.68, yTo: L.tier1WaterY - 0.03 * S, rad: 0.025 * S, phase: Math.PI * 0.25 }
    ];
    if (L.tierCount >= 3) {
        cascadePairs.push({
            tag: 'tier3', rFrom: L.rTier3 - 0.01 * S, yFrom: L.tier3TopY - 0.015 * S, rTo: L.rTier2 * 0.66, yTo: L.tier2WaterY - 0.025 * S, rad: 0.021 * S, phase: 0
        });
    }
    for (const c of cascadePairs) {
        for (let k = 0; k < 4; k++) {
            const a = k * Math.PI * 0.5 + c.phase;
            const sx = Math.sin(a);
            const sz = Math.cos(a);
            const rMid = (c.rFrom + c.rTo) * 0.56;
            const yMid = c.yFrom * 0.72 + c.yTo * 0.28;
            const pts = [
                [sx * (c.rFrom - 0.03 * S), c.yFrom, sz * (c.rFrom - 0.03 * S)],
                [sx * (c.rFrom + 0.06 * S), c.yFrom - 0.03 * S, sz * (c.rFrom + 0.06 * S)],
                [sx * rMid, yMid, sz * rMid],
                [sx * c.rTo, c.yTo, sz * c.rTo]
            ];
            const arcGeo = makeTaperedTube(pts, [c.rad * 0.85, c.rad, c.rad * 1.05, c.rad * 1.25], 10, 6);
            animGroup.add(makeMesh(`fountain_stream_${c.tag}_${k + 1}`, arcGeo, matWaterStream, false));
        }
    }

    if (L.hasLanternsAndSpouts) {
        const spoutPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.12 * S, 0.03 * S, 2, 2.4));
        const spoutNozzleGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.036 * S, 0.14 * S], [0.044 * S, 0.16 * S], [0, 0.16 * S]
        ], 8);
        spoutNozzleGeo.rotateX(Math.PI * 0.5);
        const spoutY = L.basinTopY + 0.20 * S;
        for (let s = 0; s < 4; s++) {
            const a = s * Math.PI * 0.5 + Math.PI * 0.25;
            const sx = Math.sin(a);
            const sz = Math.cos(a);
            const rMount = L.rPed1Waist + 0.03 * S;
            const plate = makeMesh(`fountain_bronze_spout_plate_${s + 1}`, spoutPlateGeo, matBronze);
            plate.position.set(sx * rMount, spoutY, sz * rMount);
            plate.rotation.y = a;
            const nozzle = makeMesh(`fountain_bronze_spout_nozzle_${s + 1}`, spoutNozzleGeo, matBronze);
            nozzle.position.set(sx * (rMount + 0.04 * S), spoutY - 0.02 * S, sz * (rMount + 0.04 * S));
            nozzle.rotation.y = a;
            animGroup.add(plate, nozzle);

            const rStart = rMount + 0.16 * S;
            const rEnd = L.rPed1Base + 0.34 * S;
            const pts = [
                [sx * rStart, spoutY - 0.02 * S, sz * rStart],
                [sx * (rStart + 0.16 * S), spoutY - 0.05 * S, sz * (rStart + 0.16 * S)],
                [sx * (rEnd - 0.08 * S), (spoutY + L.mainWaterY) * 0.48, sz * (rEnd - 0.08 * S)],
                [sx * rEnd, L.mainWaterY - 0.03 * S, sz * rEnd]
            ];
            const spGeo = makeTaperedTube(pts, [0.020 * S, 0.022 * S, 0.026 * S, 0.030 * S], 10, 6);
            animGroup.add(makeMesh(`fountain_spout_arc_${s + 1}`, spGeo, matWaterStream, false));
        }
        spoutPlateGeo.dispose();
        spoutNozzleGeo.dispose();

        const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.24 * S, 0.03 * S, 1, 2.5));
        const lanCoreGeo = makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.05 * S], [0.04 * S, 0.14 * S], [0, 0.16 * S]
        ], 4));
        lanCapGeo.rotateY(Math.PI * 0.25);

        for (let b = 0; b < 4; b++) {
            const ang = b * Math.PI * 0.5 + octRot;
            const bx = Math.sin(ang) * (L.rBasinOuter - 0.03 * S);
            const bz = Math.cos(ang) * (L.rBasinOuter - 0.03 * S);
            const baseY = L.basinTopY + 0.08 * S;

            const lBase = markNamedPart(makeMesh(`fountain_lantern_base_${b + 1}`, lanBaseGeo, matBronze));
            lBase.position.set(bx, baseY + 0.08 * S, bz);
            lBase.rotation.y = ang;

            const lCore = makeMesh(`fountain_lantern_core_${b + 1}`, lanCoreGeo, matGlow, false);
            lCore.position.set(bx, baseY + 0.26 * S, bz);
            lCore.rotation.y = ang;

            const lCap = makeMesh(`fountain_lantern_cap_${b + 1}`, lanCapGeo, matBronze);
            lCap.position.set(bx, baseY + 0.35 * S, bz);
            lCap.rotation.y = ang;

            animGroup.add(lBase, lCore, lCap);
            for (const sx of [-0.075 * S, 0.075 * S]) {
                for (const sz of [-0.075 * S, 0.075 * S]) {
                    const rx = bx + sx * Math.cos(ang) + sz * Math.sin(ang);
                    const rz = bz - sx * Math.sin(ang) + sz * Math.cos(ang);
                    makeStrutBetween(
                        `fountain_lantern_strut_${b + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                        [rx, baseY + 0.15 * S, rz],
                        [rx, baseY + 0.37 * S, rz],
                        0.012 * S, matBronze, { parent: animGroup, embed: 0.015 * S }
                    );
                }
            }
        }
        lanBaseGeo.dispose();
        lanCoreGeo.dispose();
        lanCapGeo.dispose();
    }

    const mossPositions = [
        { x: L.rStep2 * 0.62, y: L.step1H + 0.06 * S, z: L.rStep2 * 0.68, r: 0.22 * S, sx: 1.35, sy: 0.62, sz: 1.15 },
        { x: L.rStep2 * 0.74, y: L.step1H + 0.04 * S, z: L.rStep2 * 0.48, r: 0.16 * S, sx: 1.20, sy: 0.58, sz: 1.10 },
        { x: -L.rBasinOuter * 0.68, y: L.basinTopY + 0.04 * S, z: -L.rBasinOuter * 0.62, r: 0.14 * S, sx: 1.25, sy: 0.50, sz: 1.05 }
    ];
    for (const [mi, m] of mossPositions.entries()) {
        const mGeo = makeSmoothBlob(m.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: 41 + mi * 7 });
        const moss = makeMesh(`fountain_moss_tuft_${mi + 1}`, mGeo, matMoss);
        moss.position.set(m.x, m.y, m.z);
        moss.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(moss);
        mGeo.dispose();
    }

    const stoneGeo1 = bakeConvexEdgeHighlight(makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.05, seed: 19 }));
    const accentStone = makeMesh('fountain_accent_cobble_1', stoneGeo1, matStoneDark);
    accentStone.position.set(L.rStep2 * 0.50, L.step1H + 0.07 * S, L.rStep2 * 0.76);
    accentStone.rotation.set(0.04, 0.35, -0.05);
    animGroup.add(accentStone);
    stoneGeo1.dispose();

    const birdAng = -Math.PI * 0.75;
    const birdX = Math.sin(birdAng) * (L.rBasinOuter - 0.12 * S);
    const birdZ = Math.cos(birdAng) * (L.rBasinOuter - 0.12 * S);
    const birdBodyGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 0.88, scaleZ: 1.35, seed: 7 });
    const birdBody = markNamedPart(makeMesh('fountain_bronze_bird_body', birdBodyGeo, matBronze));
    birdBody.position.set(birdX, L.basinTopY + 0.085 * S, birdZ);
    birdBody.rotation.y = birdAng + Math.PI * 0.85;
    const birdHeadGeo = new THREE.SphereGeometry(0.052 * S, 8, 6);
    const birdHead = makeMesh('fountain_bronze_bird_head', birdHeadGeo, matBronze);
    birdHead.position.set(birdX + Math.sin(birdBody.rotation.y) * 0.075 * S, L.basinTopY + 0.155 * S, birdZ + Math.cos(birdBody.rotation.y) * 0.075 * S);
    animGroup.add(birdBody, birdHead);
    birdBodyGeo.dispose();
    birdHeadGeo.dispose();

    addSocket('front_entry', animGroup, [0, 0, L.rStep1 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, finialTopY + 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, finialTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([step1, step2, mainBasin], { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([ped1, tier1Bowl, ped2, tier2Bowl, finial], { name: 'col_fountain_column', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}