// Asset: geyser | Pack: nature | OpenPoly3D V1.0 Recipe
// Geothermal geyser miniature diorama with travertine sinter terraces, glowing hot spring pool,
// dynamic pressurized water/steam eruption plume, fumarole side vent, and warning signboard.

export const meta = {
    id: 'geyser',
    name: 'Geothermal Geyser',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['geothermal_hazard', 'erupting_plume', 'night_glow', 'vfx_emitter'],
    sceneTags: ['geyser', 'hot_spring', 'geothermal', 'nature', 'volcanic', 'water', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mineral_turquoise', options: ['mineral_turquoise', 'basalt_sulfur', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumeHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.2, max: 3.6, step: 0.4 },
        eruptionActive: { type: 'boolean', group: 'structure', default: true },
        hasSideVentsAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Erupting Mineral Geyser', values: { colorway: 'mineral_turquoise', accentColor: '', plumeHeight: 2.4, eruptionActive: true, hasSideVentsAndRocks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Simmering Hot Spring', values: { colorway: 'mineral_turquoise', accentColor: '', plumeHeight: 1.2, eruptionActive: false, hasSideVentsAndRocks: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Volcanic Gusher', values: { colorway: 'basalt_sulfur', accentColor: '', plumeHeight: 3.6, eruptionActive: true, hasSideVentsAndRocks: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Night Spring', values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', plumeHeight: 2.8, eruptionActive: true, hasSideVentsAndRocks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sulfur Fumarole Basin', values: { colorway: 'basalt_sulfur', accentColor: '#FF9E2C', plumeHeight: 1.6, eruptionActive: false, hasSideVentsAndRocks: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hot_spring_pool', 'volcanic_rock_cluster', 'wooden_boardwalk_bridge', 'steam_fumarole_vent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeErodedVortexGeo, makeShockwaveRingGeo, makeVfxAlphaGradient,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mineral_turquoise', 'basalt_sulfur', 'arctic_cobalt'], 'mineral_turquoise');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumeHeight = clamp(options.plumeHeight, 1.2, 3.6, 2.4);
    const eruptionActive = options.eruptionActive !== undefined ? Boolean(options.eruptionActive) : true;
    const hasSideVentsAndRocks = options.hasSideVentsAndRocks !== undefined ? Boolean(options.hasSideVentsAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, plumeHeight, eruptionActive, hasSideVentsAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mineral_turquoise: {
            basalt: '#525964', sinter: '#D8CDB8', sulfur: '#E2A84B',
            water: '#22C8D8', jet: '#9BEBF4', steam: '#F4F8FB',
            crystal: '#4DE2E8', moss: '#56A846', glow: '#00E5FF'
        },
        basalt_sulfur: {
            basalt: '#3A414A', sinter: '#7A766E', sulfur: '#D9B63E',
            water: '#2CA8B8', jet: '#B5E8EC', steam: '#EEF2F5',
            crystal: '#F5B83D', moss: '#6B8C42', glow: '#FF9E2C'
        },
        arctic_cobalt: {
            basalt: '#4B5868', sinter: '#DCE7F0', sulfur: '#8FB9D4',
            water: '#2F88E6', jet: '#B8E5FF', steam: '#F6FAFF',
            crystal: '#6CE2FF', moss: '#4A8B7A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mineral_turquoise;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 1.92 * S,
        plinthH: 0.26 * S,
        rTerraceMid: 1.48 * S,
        terraceMidH: 0.24 * S,
        rConeBot: 1.12 * S,
        rConeTop: 0.56 * S,
        coneH: 0.84 * S,
        craterBaseY: 0.44 * S,
        craterTopY: 1.28 * S,
        poolY: 1.10 * S,
        rPool: 0.44 * S,
        plumeH: plumeHeight * S,
        rJetBot: 0.16 * S,
        rJetTop: 0.24 * S,
        sideVentX: -1.04 * S,
        sideVentZ: -0.78 * S,
        signX: -0.96 * S,
        signZ: 0.94 * S
    });

    const matBasalt = makeMat('mat_geyser_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSinter = makeMat('mat_geyser_sinter', 'primary_surface', {
        color: pal.sinter, roughness: 0.82, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matSulfur = makeMat('mat_geyser_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.78, metalness: 0.04,
        microKind: 'stone'
    });
    const matWood = makeMat('mat_geyser_wood', 'wood_natural', {
        color: '#8A5E36', roughness: 0.74, metalness: 0.02,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_geyser_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_geyser_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matSteam = makeMat('mat_geyser_steam', 'cloth_accent', {
        color: pal.steam, roughness: 0.46, metalness: 0.02,
        aoBottom: 0.78, aoTop: 1.0
    });
    const matWater = makeMat('mat_geyser_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matJetCore = makeMat('mat_geyser_jet_core', 'primary_surface', {
        color: pal.jet, roughness: 0.14, metalness: 0.10,
        dayEmissive: pal.jet, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.50, nightUseAccent: true
    });
    const sprayTex = makeVfxAlphaGradient('vertical_fade', { size: 128, wrap: 'repeat', seed: 19 });
    const matSpray = makeMat('mat_geyser_spray', 'glass_clear', {
        color: pal.steam, map: sprayTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.04,
        dayEmissive: pal.jet, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_geyser_crystal', 'secondary_trim', {
        color: pal.crystal, roughness: 0.16, metalness: 0.20,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    const matVentGlow = makeMat('mat_geyser_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerMaterialEffect(matVentGlow, { pulseHz: 0.65, pulseAmpRange: [0.65, 1.15] });
    registerMaterialEffect(matSpray, { scrollUV: [0.15, -1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mineral_turquoise;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_geyser_basalt) matByName.mat_geyser_basalt.color.set(p.basalt);
        if (matByName.mat_geyser_sinter) matByName.mat_geyser_sinter.color.set(p.sinter);
        if (matByName.mat_geyser_sulfur) matByName.mat_geyser_sulfur.color.set(p.sulfur);
        if (matByName.mat_geyser_steam) matByName.mat_geyser_steam.color.set(p.steam);
        if (matByName.mat_geyser_moss) matByName.mat_geyser_moss.color.set(p.moss);
        if (matByName.mat_geyser_water) {
            matByName.mat_geyser_water.color.set(p.water);
            setDayEmissive(matByName.mat_geyser_water, p.water, 0.12);
            setNightEmissive(matByName.mat_geyser_water, g, 0.55);
        }
        if (matByName.mat_geyser_jet_core) {
            matByName.mat_geyser_jet_core.color.set(p.jet);
            setDayEmissive(matByName.mat_geyser_jet_core, p.jet, 0.14);
            setNightEmissive(matByName.mat_geyser_jet_core, g, 0.50);
        }
        if (matByName.mat_geyser_crystal) {
            matByName.mat_geyser_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_geyser_crystal, p.crystal, 0.14);
            setNightEmissive(matByName.mat_geyser_crystal, g, 0.75);
        }
        if (matByName.mat_geyser_vent_glow) {
            matByName.mat_geyser_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_geyser_vent_glow, g, 0.38);
            setNightEmissive(matByName.mat_geyser_vent_glow, g, 1.65);
        }
    });

    const segRadial = lodSeg(22, 14);

    // 1. Primary Diorama Plinth & Stepped Travertine Sinter Terraces
    const plinthPts = [
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase, L.plinthH * 0.32],
        [L.rBase * 0.97, L.plinthH * 0.84],
        [L.rBase * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('geyser_plinth', makeLatheProfile(plinthPts, segRadial, [1.04, 1.0, 0.96]), matBasalt));
    animGroup.add(plinthMesh);

    const terraceMidPts = [
        [0, L.plinthH - 0.03 * S],
        [L.rTerraceMid * 1.02, L.plinthH - 0.03 * S],
        [L.rTerraceMid, L.plinthH + L.terraceMidH * 0.52],
        [L.rTerraceMid * 0.92, L.plinthH + L.terraceMidH],
        [0, L.plinthH + L.terraceMidH]
    ];
    const terraceMid = markNamedPart(makeMesh('geyser_terrace_mid', makeLatheProfile(terraceMidPts, segRadial, [1.05, 1.0, 0.94]), matSinter));
    terraceMid.position.set(0.06 * S, 0, 0.04 * S);
    animGroup.add(terraceMid);

    // Mineral sulfur apron terrace offset toward front-left (+X, +Z)
    const terraceSulfurPts = [
        [0, L.plinthH + L.terraceMidH - 0.04 * S],
        [L.rConeBot * 1.08, L.plinthH + L.terraceMidH - 0.04 * S],
        [L.rConeBot * 1.02, L.plinthH + L.terraceMidH + 0.14 * S],
        [L.rConeBot * 0.92, L.plinthH + L.terraceMidH + 0.19 * S],
        [0, L.plinthH + L.terraceMidH + 0.19 * S]
    ];
    const terraceSulfur = makeMesh('geyser_sulfur_apron', makeLatheProfile(terraceSulfurPts, segRadial, [1.08, 1.0, 0.95]), matSulfur);
    terraceSulfur.position.set(0.14 * S, 0, 0.16 * S);
    animGroup.add(terraceSulfur);

    // 2. Sculpted Central Geothermal Caldera Cone (watertight concave crater bowl)
    const conePts = [
        [0, L.craterBaseY],
        [L.rConeBot, L.craterBaseY],
        [L.rConeBot * 0.96, L.craterBaseY + L.coneH * 0.24],
        [L.rConeBot * 0.78, L.craterBaseY + L.coneH * 0.58],
        [L.rConeTop * 1.12, L.craterBaseY + L.coneH * 0.88],
        [L.rConeTop, L.craterTopY],
        [L.rConeTop * 0.82, L.craterTopY - 0.03 * S],
        [L.rPool * 0.96, L.poolY - 0.18 * S],
        [L.rPool * 0.42, L.poolY - 0.34 * S],
        [0, L.poolY - 0.36 * S]
    ];
    const craterCone = markNamedPart(makeMesh('geyser_cone', makeLatheProfile(conePts, segRadial, [1.03, 1.0, 0.97]), matSinter));
    animGroup.add(craterCone);

    // Sulfur crust collar hugging the upper crater lip
    const lipCollarPts = [
        [L.rConeTop * 0.78, L.craterTopY - 0.05 * S],
        [L.rConeTop * 1.04, L.craterTopY + 0.015 * S],
        [L.rConeTop * 1.16, L.craterTopY - 0.08 * S],
        [L.rConeTop * 1.05, L.craterTopY - 0.16 * S],
        [L.rConeTop * 0.78, L.craterTopY - 0.05 * S]
    ];
    const lipCollar = makeMesh('geyser_crater_collar', makeLatheProfile(lipCollarPts, segRadial, [1.03, 1.0, 0.97]), matSulfur);
    animGroup.add(lipCollar);

    // 3. Glowing Geothermal Throat & Hot Spring Pool
    const ventGlowGeo = makeLatheProfile([
        [0, L.poolY - 0.32 * S],
        [L.rPool * 0.58, L.poolY - 0.26 * S],
        [L.rPool * 0.48, L.poolY - 0.14 * S],
        [0, L.poolY - 0.11 * S]
    ], lodSeg(14, 10));
    const ventGlow = markNamedPart(makeMesh('geyser_vent_core', ventGlowGeo, matVentGlow, false));
    animGroup.add(ventGlow);

    const waterDiscGeo = makeLatheProfile([
        [0, L.poolY - 0.04 * S],
        [L.rPool * 0.96, L.poolY - 0.04 * S],
        [L.rPool * 0.98, L.poolY],
        [0, L.poolY + 0.015 * S]
    ], segRadial);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterDiscGeo, matWater, false));
    animGroup.add(waterSurface);

    // Front-left overflow hot spring terrace pool & runoff channel
    const overflowX = 0.86 * S, overflowZ = 0.72 * S, overflowY = L.plinthH + L.terraceMidH + 0.02 * S;
    const overflowBasin = makeMesh('geyser_overflow_basin', makeLatheProfile([
        [0, overflowY - 0.08 * S],
        [0.44 * S, overflowY - 0.08 * S],
        [0.46 * S, overflowY + 0.04 * S],
        [0.36 * S, overflowY + 0.05 * S],
        [0.32 * S, overflowY - 0.01 * S],
        [0, overflowY - 0.01 * S]
    ], lodSeg(16, 10), [1.15, 1.0, 0.88]), matSulfur);
    overflowBasin.position.set(overflowX, 0, overflowZ);
    animGroup.add(overflowBasin);

    const overflowWater = makeMesh('geyser_overflow_water', makeLatheProfile([
        [0, overflowY - 0.01 * S],
        [0.34 * S, overflowY - 0.01 * S],
        [0.34 * S, overflowY + 0.02 * S],
        [0, overflowY + 0.025 * S]
    ], lodSeg(16, 10), [1.14, 1.0, 0.87]), matWater, false);
    overflowWater.position.set(overflowX, 0, overflowZ);
    animGroup.add(overflowWater);

    const runoffPts = [
        [0.34 * S, L.craterTopY - 0.04 * S, 0.28 * S],
        [0.54 * S, L.craterTopY - 0.24 * S, 0.45 * S],
        [0.72 * S, overflowY + 0.14 * S, 0.59 * S],
        [0.84 * S, overflowY + 0.01 * S, 0.70 * S]
    ];
    const runoffMesh = makeMesh('geyser_runoff_stream', makeTaperedTube(runoffPts, [0.11 * S, 0.13 * S, 0.15 * S, 0.12 * S], 12, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }), matWater, false);
    animGroup.add(runoffMesh);

    // 4. Dynamic Eruption Plume OR Simmering Hot Spring Bubbles
    let jetCoreMesh = null;
    if (eruptionActive) {
        const jBotY = L.poolY - 0.10 * S;
        const jTopY = L.craterTopY + L.plumeH;
        const jH = jTopY - jBotY;
        const jetCorePts = [
            [0, jBotY],
            [L.rJetBot * 1.15, jBotY],
            [L.rJetBot * 0.92, jBotY + jH * 0.22],
            [L.rJetBot * 1.18, jBotY + jH * 0.48],
            [L.rJetTop * 0.92, jBotY + jH * 0.76],
            [L.rJetTop * 1.12, jBotY + jH * 0.92],
            [L.rJetTop * 0.55, jTopY],
            [0, jTopY + 0.06 * S]
        ];
        jetCoreMesh = markNamedPart(makeMesh('geyser_plume_core', makeLatheProfile(jetCorePts, lodSeg(16, 10)), matJetCore, false));
        animGroup.add(jetCoreMesh);

        const vortexGeo = makeErodedVortexGeo(L.rJetBot * 1.45, L.rJetTop * 1.75, jH * 0.92, {
            radialSeg: lodSeg(16, 10), heightSeg: 10, twistTurns: 1.15, waistPinch: 0.78
        });
        const spraySheath = makeMesh('geyser_spray_sheath', vortexGeo, matSpray, false);
        spraySheath.position.set(0, jBotY + jH * 0.48, 0);
        animGroup.add(spraySheath);

        const splashRingGeo = makeShockwaveRingGeo(L.rJetBot * 0.95, L.rPool * 0.95, 0.18 * S, {
            radialSeg: lodSeg(18, 12), ringSeg: 4, waveCount: 7, waveAmp: 0.05 * S
        });
        const splashRing = makeMesh('geyser_splash_collar', splashRingGeo, matSteam, false);
        splashRing.position.set(0, L.poolY + 0.08 * S, 0);
        animGroup.add(splashRing);

        // Plump vinyl_chibi steam cloud crown + drifting upper puffs
        const puffSpecs = [
            [0.0, jTopY - 0.02 * S, 0.0, 0.42 * S, 1.18, 0.92, 1.12, false],
            [0.26 * S, jTopY - 0.14 * S, 0.16 * S, 0.30 * S, 1.15, 0.88, 1.05, false],
            [-0.24 * S, jTopY - 0.10 * S, -0.18 * S, 0.32 * S, 1.12, 0.90, 1.08, false],
            [0.14 * S, jTopY + 0.20 * S, -0.14 * S, 0.28 * S, 1.10, 0.94, 1.10, false],
            [-0.18 * S, jTopY + 0.38 * S, 0.20 * S, 0.22 * S, 1.15, 0.88, 1.05, true],
            [0.32 * S, jTopY + 0.56 * S, 0.28 * S, 0.16 * S, 1.10, 0.90, 1.08, true]
        ];
        for (const [idx, [px, py, pz, rPuff, sx, sy, sz, allowFloat]] of puffSpecs.entries()) {
            const pGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + idx * 7 });
            const puff = makeMesh(`geyser_steam_puff_${idx + 1}`, pGeo, matSteam, false);
            puff.position.set(px, py, pz);
            if (allowFloat) puff.userData.allowFloat = true;
            animGroup.add(puff);
        }
    } else {
        // Simmering state: plump surface foam bubbles + low hovering steam wisps
        const bubbleSpecs = [
            [0.0, L.poolY + 0.03 * S, 0.0, 0.16 * S],
            [0.18 * S, L.poolY + 0.02 * S, 0.10 * S, 0.11 * S],
            [-0.16 * S, L.poolY + 0.02 * S, -0.12 * S, 0.10 * S],
            [-0.08 * S, L.poolY + 0.015 * S, 0.18 * S, 0.08 * S]
        ];
        for (const [idx, [bx, by, bz, rBub]] of bubbleSpecs.entries()) {
            const bGeo = makeSmoothBlob(rBub, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.08, scaleY: 0.72, scaleZ: 1.05, seed: 50 + idx });
            const bub = makeMesh(`geyser_foam_bubble_${idx + 1}`, bGeo, matSteam, false);
            bub.position.set(bx, by, bz);
            animGroup.add(bub);
        }
        for (const [idx, [wx, wy, wz, rWisp]] of [
            [0.04 * S, L.craterTopY + 0.22 * S, -0.04 * S, 0.24 * S],
            [-0.14 * S, L.craterTopY + 0.44 * S, 0.10 * S, 0.18 * S]
        ].entries()) {
            const wGeo = makeSmoothBlob(rWisp, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.22, scaleY: 0.76, scaleZ: 1.12, seed: 70 + idx });
            const wisp = makeMesh(`geyser_simmer_wisp_${idx + 1}`, wGeo, matSteam, false);
            wisp.position.set(wx, wy, wz);
            wisp.userData.allowFloat = true;
            animGroup.add(wisp);
        }
    }

    // 5. Perimeter Basalt Boulders, Crater Rim Stones & Heat-Tolerant Moss Pads
    const rimStoneSpecs = [
        [0.48 * S, L.craterTopY - 0.02 * S, 0.18 * S, 0.16 * S, 1.2, 0.85, 1.0],
        [-0.44 * S, L.craterTopY - 0.03 * S, 0.26 * S, 0.15 * S, 1.1, 0.80, 1.15],
        [-0.22 * S, L.craterTopY - 0.02 * S, -0.46 * S, 0.18 * S, 1.25, 0.90, 0.95],
        [0.36 * S, L.craterTopY - 0.04 * S, -0.38 * S, 0.14 * S, 1.05, 0.82, 1.12]
    ];
    for (const [idx, [rx, ry, rz, rStone, sx, sy, sz]] of rimStoneSpecs.entries()) {
        const sGeo = makeSmoothBlob(rStone, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 91 + idx * 5 });
        const stone = makeMesh(`geyser_rim_stone_${idx + 1}`, sGeo, matBasalt);
        stone.position.set(rx, ry, rz);
        stone.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        animGroup.add(stone);
    }

    const perimeterSpecs = [
        [1.42 * S, 0.18 * S, 0.34 * S, 0.34 * S, 1.25, 0.78, 1.05],
        [1.18 * S, 0.16 * S, -0.96 * S, 0.32 * S, 1.15, 0.82, 1.20],
        [0.12 * S, 0.19 * S, -1.46 * S, 0.36 * S, 1.30, 0.86, 1.00],
        [-1.38 * S, 0.17 * S, 0.16 * S, 0.30 * S, 1.10, 0.80, 1.22],
        [-0.36 * S, 0.16 * S, 1.44 * S, 0.28 * S, 1.22, 0.74, 1.06],
        [0.38 * S, 0.15 * S, 1.36 * S, 0.24 * S, 1.18, 0.70, 1.02]
    ];
    for (const [idx, [bx, by, bz, rRock, sx, sy, sz]] of perimeterSpecs.entries()) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 120 + idx * 9 })));
        const boulder = makeMesh(`geyser_boulder_${idx + 1}`, bGeo, matBasalt);
        boulder.position.set(bx, Math.max(rRock * sy * 0.82, by), bz);
        boulder.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(boulder);
    }

    const mossSpecs = [
        [1.12 * S, L.plinthH + 0.04 * S, -0.42 * S, 0.22 * S],
        [-0.58 * S, L.plinthH + L.terraceMidH + 0.02 * S, 1.02 * S, 0.20 * S],
        [0.52 * S, L.plinthH + 0.04 * S, -1.16 * S, 0.24 * S]
    ];
    for (const [idx, [mx, my, mz, rMoss]] of mossSpecs.entries()) {
        const mGeo = makeSmoothBlob(rMoss, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.32, scaleY: 0.42, scaleZ: 1.18, seed: 180 + idx * 3 });
        const moss = makeMesh(`geyser_moss_pad_${idx + 1}`, mGeo, matMoss);
        moss.position.set(mx, my, mz);
        animGroup.add(moss);
    }

    // 6. Hero Asymmetric Storytelling: Side Fumarole Vent, Mineral Crystals & Warning Signboard
    if (hasSideVentsAndRocks) {
        const svY = L.plinthH + L.terraceMidH - 0.04 * S;
        const svH = 0.52 * S;
        const svPts = [
            [0, svY],
            [0.42 * S, svY],
            [0.36 * S, svY + svH * 0.48],
            [0.24 * S, svY + svH],
            [0.14 * S, svY + svH - 0.08 * S],
            [0, svY + svH - 0.12 * S]
        ];
        const sideVent = markNamedPart(makeMesh('geyser_side_vent', makeLatheProfile(svPts, lodSeg(14, 10)), matBasalt));
        sideVent.position.set(L.sideVentX, 0, L.sideVentZ);
        animGroup.add(sideVent);

        const sideGlow = makeMesh('geyser_side_vent_glow', makeLatheProfile([
            [0, svY + svH - 0.10 * S],
            [0.13 * S, svY + svH - 0.09 * S],
            [0.11 * S, svY + svH - 0.03 * S],
            [0, svY + svH - 0.02 * S]
        ], 10), matVentGlow, false);
        sideGlow.position.set(L.sideVentX, 0, L.sideVentZ);
        animGroup.add(sideGlow);

        for (const [idx, [dx, dy, dz, rPuff]] of [
            [0, svY + svH + 0.12 * S, 0, 0.18 * S],
            [-0.08 * S, svY + svH + 0.32 * S, -0.06 * S, 0.14 * S]
        ].entries()) {
            const spGeo = makeSmoothBlob(rPuff, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.1, seed: 210 + idx });
            const sp = makeMesh(`geyser_side_steam_${idx + 1}`, spGeo, matSteam, false);
            sp.position.set(L.sideVentX + dx, dy, L.sideVentZ + dz);
            sp.userData.allowFloat = true;
            animGroup.add(sp);
        }

        // Faceted geothermal mineral crystal clusters
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.09 * S, 0.02 * S], [0.10 * S, 0.32 * S], [0, 0.46 * S]
        ], 6)));
        const crystalSpecs = [
            [0.92 * S, L.plinthH + L.terraceMidH - 0.04 * S, -0.36 * S, 1.0, 0.18, 0.35, -0.24],
            [1.04 * S, L.plinthH + L.terraceMidH - 0.05 * S, -0.24 * S, 0.72, 0.28, 1.10, -0.38],
            [0.84 * S, L.plinthH + L.terraceMidH - 0.05 * S, -0.48 * S, 0.64, -0.22, 2.20, 0.30],
            [-0.74 * S, L.plinthH + L.terraceMidH - 0.04 * S, -0.98 * S, 0.88, -0.24, 0.80, 0.22],
            [-0.64 * S, L.plinthH + L.terraceMidH - 0.05 * S, -1.08 * S, 0.62, -0.34, 1.85, 0.34]
        ];
        for (const [idx, [cx, cy, cz, sc, rx, ry, rz]] of crystalSpecs.entries()) {
            const crys = makeMesh(`geyser_crystal_${idx + 1}`, crystalGeo, matCrystal);
            crys.position.set(cx, cy, cz);
            crys.scale.set(sc, sc, sc);
            crys.rotation.set(rx, ry, rz);
            animGroup.add(crys);
        }
        crystalGeo.dispose();

        // Geothermal Warning Post & 512px Decal Signboard (clamped strictly inside plinth)
        const postBaseY = L.plinthH + L.terraceMidH - 0.04 * S;
        const postH = 0.78 * S;
        const signPost = makeMesh('geyser_warning_post', makeRoundedBox(0.11 * S, postH, 0.11 * S, 0.02 * S, 1, 2.5), matWood);
        signPost.position.set(L.signX, postBaseY + postH * 0.5, L.signZ);
        signPost.rotation.set(0.04, 0.58, -0.05);
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('geyser_warning_board', makeRoundedBox(0.56 * S, 0.38 * S, 0.07 * S, 0.02 * S, 2, 2.5), matWood));
        signBoard.position.set(L.signX + 0.04 * S, postBaseY + postH * 0.84, L.signZ + 0.05 * S);
        signBoard.rotation.set(-0.08, 0.58, -0.04);
        animGroup.add(signBoard);

        const ironClamp = makeMesh('geyser_sign_clamp', makeRoundedBox(0.16 * S, 0.10 * S, 0.14 * S, 0.015 * S, 1, 2.5), matIron);
        ironClamp.position.set(L.signX + 0.01 * S, postBaseY + postH * 0.56, L.signZ + 0.01 * S);
        ironClamp.rotation.set(0.04, 0.58, -0.05);
        animGroup.add(ironClamp);

        makeStrutBetween('geyser_sign_brace', [L.signX, postBaseY + postH * 0.42, L.signZ], [L.signX + 0.05 * S, postBaseY + postH * 0.74, L.signZ + 0.06 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const signDecalMat = makeCanvasDecal('mat_geyser_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6E7C8';
            ctx2d.fillRect(14, 14, w - 28, h - 28);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.strokeStyle = '#22A8B8';
            ctx2d.lineWidth = 14;
            ctx2d.lineCap = 'round';
            for (const ox of [-58, 0, 58]) {
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5 + ox, h * 0.62);
                ctx2d.bezierCurveTo(w * 0.5 + ox - 24, h * 0.48, w * 0.5 + ox + 24, h * 0.36, w * 0.5 + ox, h * 0.22);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#3A414A';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HOT STEAM', w * 0.5, h * 0.80, w - 80);
        }, { width: 512, height: 384, roughness: 0.48, metalness: 0.04 });

        mountSurfaceDecal('geyser_warning_plaque', signBoard, signDecalMat, [0.48 * S, 0.32 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rBase * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.craterTopY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, eruptionActive ? L.craterTopY + L.plumeH : L.craterTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, terraceMid, craterCone], { name: 'col_geyser_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (jetCoreMesh) {
        addAutoCollider(jetCoreMesh, { name: 'col_geyser_plume', type: 'capsule', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}