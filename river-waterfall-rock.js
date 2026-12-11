// Asset: river_waterfall_rock | Pack: nature | OpenPoly3D V1.0 Recipe
// Diorama waterfall cliff with carved plunge pool, layered cascade sheets, seafoam puffs, moss caps, and optional bonsai pine & stone lantern.
// Strict V1.0 static_diorama contract · bottom-center pivot · 5-tier PBR roughness ladder · 4-view polish.

export const meta = {
    id: 'river_waterfall_rock',
    name: 'River Waterfall Rock',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'biome_focal_rock', 'night_glow_accents', 'equippable_sockets'],
    sceneTags: ['nature', 'river', 'waterfall', 'rock', 'cliff', 'pond', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_spring', options: ['emerald_spring', 'autumn_maple', 'mystic_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        cascadeTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPineAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Spring Cascade',
            values: { colorway: 'emerald_spring', accentColor: '', cliffHeight: 2.6, cascadeTiers: 2, hasPineAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stream Boulder Drop',
            values: { colorway: 'emerald_spring', accentColor: '', cliffHeight: 2.0, cascadeTiers: 1, hasPineAndLantern: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Autumn Gorge Falls',
            values: { colorway: 'autumn_maple', accentColor: '', cliffHeight: 3.4, cascadeTiers: 3, hasPineAndLantern: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Jade Shrine',
            values: { colorway: 'mystic_jade', accentColor: '#00E5FF', cliffHeight: 2.8, cascadeTiers: 2, hasPineAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terraced Canyon Falls',
            values: { colorway: 'autumn_maple', accentColor: '#FF9E2C', cliffHeight: 2.4, cascadeTiers: 3, hasPineAndLantern: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mossy_river_stepping_stones', 'stylized_wooden_footbridge', 'gnarled_riverside_pine', 'stone_shrine_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeSubdividedSheet, makeShockwaveRingGeo,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, inferWorldTerrainRoleProfile,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_spring', 'autumn_maple', 'mystic_jade'], 'emerald_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 2.0, 3.4, 2.6);
    const cascadeTiers = clampInt(options.cascadeTiers, 1, 3, 2);
    const hasPineAndLantern = options.hasPineAndLantern !== undefined ? Boolean(options.hasPineAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cliffHeight, cascadeTiers, hasPineAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_spring: {
            stone: '#7B848E', wetStone: '#545E69', moss: '#52A347', canopy: '#3F8C42',
            bark: '#6E4A2E', water: '#39B8D6', waterCore: '#2A8FB3', foam: '#F1FAFC',
            lotus: '#FF7EA5', glow: '#FF9E2C'
        },
        autumn_maple: {
            stone: '#807975', wetStone: '#59524E', moss: '#7E9643', canopy: '#D65A31',
            bark: '#5C3B24', water: '#42AEC7', waterCore: '#2B83A1', foam: '#FFF6EB',
            lotus: '#FFB347', glow: '#FF9E2C'
        },
        mystic_jade: {
            stone: '#66757D', wetStone: '#435059', moss: '#3B9E7E', canopy: '#2C7A68',
            bark: '#56433A', water: '#2AD1C6', waterCore: '#1D8F96', foam: '#E8FFFD',
            lotus: '#9E7BFF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.65 * S,
        plinthH: 0.30 * S,
        plinthD: 3.45 * S,
        poolY: 0.27 * S,
        poolR: 1.18 * S,
        poolZ: 0.42 * S,
        cliffH: cliffHeight * S,
        cliffW: 2.65 * S,
        cliffD: 1.85 * S,
        cliffZ: -0.58 * S,
        chuteW: 0.78 * S,
        lipZ: 0.24 * S,
        cascadeTiers,
        hasPineAndLantern: hasPineAndLantern ? 1 : 0
    });

    const matStone = makeMat('mat_wf_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWetStone = makeMat('mat_wf_wet_stone', 'secondary_trim', {
        color: pal.wetStone, roughness: 0.56, metalness: 0.04, microKind: 'stone'
    });
    const matMoss = makeMat('mat_wf_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matCanopy = makeMat('mat_wf_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.76, metalness: 0.02
    });
    const matBark = makeMat('mat_wf_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark'
    });
    const matWaterCore = makeMat('mat_wf_water_core', 'primary_surface', {
        color: pal.waterCore, roughness: 0.20, metalness: 0.06
    });
    const matWaterSurface = makeMat('mat_wf_water_surface', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.18 : 0.04,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04, nightEmissive: pal.water, nightEmissiveIntensity: 0.18
    });
    registerMaterialEffect(matWaterSurface, { scrollUV: [0, -0.45], pulseHz: 0.65, pulseAmpRange: [0.85, 1.05] });

    const matFoam = makeMat('mat_wf_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.44, metalness: 0.02
    });
    const matBronze = makeMat('mat_wf_bronze', 'metal_hardware', {
        color: '#C6964B', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_wf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLotus = makeMat('mat_wf_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.36, metalness: 0.02,
        emissive: pal.lotus, emissiveIntensity: nightMode ? 0.65 : 0.05,
        dayEmissive: pal.lotus, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.lotus, nightEmissiveIntensity: 0.65
    });
    const reedTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: '#2E6F40', tipColor: pal.moss });
    const matReed = makeMat('mat_wf_reed', 'primary_surface', {
        color: '#FFFFFF', map: reedTex, alphaTest: 0.35, roughness: 0.78, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    const glyphDecalMat = makeCanvasDecal('mat_wf_river_glyph', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5B6570';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#9FE6F5';
        ctx2d.lineWidth = w * 0.042;
        ctx2d.lineCap = 'round';
        for (let r = 0; r < 3; r++) {
            const wy = h * (0.37 + r * 0.13);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.24, wy);
            ctx2d.quadraticCurveTo(w * 0.37, wy - h * 0.06, w * 0.50, wy);
            ctx2d.quadraticCurveTo(w * 0.63, wy + h * 0.06, w * 0.76, wy);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_stone) matByName.mat_wf_stone.color.set(p.stone);
        if (matByName.mat_wf_wet_stone) matByName.mat_wf_wet_stone.color.set(p.wetStone);
        if (matByName.mat_wf_moss) matByName.mat_wf_moss.color.set(p.moss);
        if (matByName.mat_wf_canopy) matByName.mat_wf_canopy.color.set(p.canopy);
        if (matByName.mat_wf_bark) matByName.mat_wf_bark.color.set(p.bark);
        if (matByName.mat_wf_water_core) matByName.mat_wf_water_core.color.set(p.waterCore);
        if (matByName.mat_wf_water_surface) {
            matByName.mat_wf_water_surface.color.set(p.water);
            setDayEmissive(matByName.mat_wf_water_surface, p.water, 0.04);
            setNightEmissive(matByName.mat_wf_water_surface, p.water, 0.18);
        }
        if (matByName.mat_wf_foam) matByName.mat_wf_foam.color.set(p.foam);
        if (matByName.mat_wf_lotus) {
            matByName.mat_wf_lotus.color.set(p.lotus);
            setDayEmissive(matByName.mat_wf_lotus, p.lotus, 0.05);
            setNightEmissive(matByName.mat_wf_lotus, p.lotus, 0.65);
        }
        if (matByName.mat_wf_glow) {
            matByName.mat_wf_glow.color.set(g);
            setDayEmissive(matByName.mat_wf_glow, g, 0.22);
            setNightEmissive(matByName.mat_wf_glow, g, 1.55);
        }
    });

    const baseGroup = [];
    const cliffGroup = [];

    // 1. Riverbed Diorama Plinth & Plunge Pool Basin
    const plinth = markNamedPart(makeMesh(
        'riverbed_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.13 * S, 2, 2.35, 0.94)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseGroup.push(plinth);

    const bankRimGeo = makeLatheProfile([
        [0, 0], [L.poolR + 0.34 * S, 0], [L.poolR + 0.30 * S, 0.12 * S],
        [L.poolR + 0.16 * S, 0.15 * S], [L.poolR - 0.02 * S, 0.10 * S], [0, 0.08 * S]
    ], lodSeg(22, 14), [1.14, 1.0, 0.92]);
    const bankRim = markNamedPart(makeMesh('riverbed_basin_rim', bankRimGeo, matWetStone));
    bankRim.position.set(0, L.plinthH - 0.04 * S, L.poolZ);
    animGroup.add(bankRim);
    baseGroup.push(bankRim);

    const poolBedGeo = makeLatheProfile([
        [0, 0], [L.poolR * 1.02, 0], [L.poolR * 0.96, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(20, 12), [1.12, 1.0, 0.90]);
    const poolBed = makeMesh('plunge_pool_bed', poolBedGeo, matWaterCore);
    poolBed.position.set(0, L.poolY - 0.02 * S, L.poolZ);
    animGroup.add(poolBed);

    const poolWaterGeo = makeLatheProfile([
        [0, 0], [L.poolR * 0.98, 0], [L.poolR * 0.95, 0.03 * S], [0, 0.03 * S]
    ], lodSeg(20, 12), [1.10, 1.0, 0.88]);
    const poolWater = markNamedPart(makeMesh('plunge_pool_water', poolWaterGeo, matWaterSurface, false));
    poolWater.position.set(0, L.poolY + 0.035 * S, L.poolZ);
    animGroup.add(poolWater);

    const rippleGeo = makeShockwaveRingGeo(0.22 * S, 0.72 * S, 0.015 * S, {
        radialSeg: lodSeg(20, 12), ringSeg: 3, waveCount: 5, waveAmp: 0.012 * S
    });
    const poolRipple = makeMesh('plunge_pool_ripple', rippleGeo, matFoam, false);
    poolRipple.position.set(0, L.poolY + 0.072 * S, L.lipZ + 0.16 * S);
    animGroup.add(poolRipple);

    // 2. Sculpted Porous Hero Waterfall Cliff (makeImplicitBlob with carved waterfall chute)
    const cliffTopY = L.plinthH + L.cliffH;
    const implicitGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, L.cliffH * 0.34, 0], r: [1.05 * S, L.cliffH * 0.42, 0.78 * S] },
        { op: 'add', pos: [-0.68 * S, L.cliffH * 0.56, -0.06 * S], r: [0.68 * S, L.cliffH * 0.46, 0.64 * S] },
        { op: 'add', pos: [0.72 * S, L.cliffH * 0.64, -0.10 * S], r: [0.72 * S, L.cliffH * 0.48, 0.66 * S] },
        { op: 'add', pos: [0, L.cliffH * 0.76, -0.22 * S], r: [0.82 * S, L.cliffH * 0.30, 0.62 * S] },
        { op: 'add', pos: [-0.22 * S, L.cliffH * 0.45, -0.52 * S], r: [0.74 * S, L.cliffH * 0.44, 0.52 * S] },
        { op: 'add', pos: [0.36 * S, L.cliffH * 0.40, -0.48 * S], r: [0.68 * S, L.cliffH * 0.40, 0.50 * S] },
        { op: 'sub', a: [0, L.cliffH * 0.18, 0.76 * S], b: [0, L.cliffH * 0.92, 0.58 * S], r: 0.42 * S, k: 0.18 },
        { op: 'sub', pos: [0, L.cliffH * 0.98, 0.06 * S], r: [0.46 * S, 0.24 * S, 0.56 * S], k: 0.14 }
    ], { resolution: 22, blend: 0.22, noiseAmp: 0.032 * S, noiseFreq: 2.2, creaseAO: 0.34, seed: 17 }));

    const cliffMain = markNamedPart(makeMesh('cliff_hero_mass', implicitGeo, matStone));
    cliffMain.position.set(0, L.plinthH - 0.06 * S, L.cliffZ);
    animGroup.add(cliffMain);
    cliffGroup.push(cliffMain);

    // Stratified Flanking & Rear Buttress Boulders (guarantees rich back_34 & top_down silhouette)
    const flankSpecs = [
        ['cliff_flank_l', 1.12 * S, L.plinthH + L.cliffH * 0.24, -0.18 * S, 0.62 * S, L.cliffH * 0.52, 0.68 * S, 0.04, 0.18, -0.05],
        ['cliff_flank_r', -1.10 * S, L.plinthH + L.cliffH * 0.20, -0.10 * S, 0.58 * S, L.cliffH * 0.44, 0.64 * S, -0.03, -0.22, 0.04],
        ['cliff_back_buttress_l', 0.56 * S, L.plinthH + L.cliffH * 0.30, -1.16 * S, 0.64 * S, L.cliffH * 0.62, 0.56 * S, 0.05, 0.12, -0.04],
        ['cliff_back_buttress_r', -0.58 * S, L.plinthH + L.cliffH * 0.26, -1.12 * S, 0.60 * S, L.cliffH * 0.54, 0.54 * S, -0.04, -0.15, 0.05]
    ];
    for (const [bName, bx, by, bz, bw, bh, bd, rx, ry, rz] of flankSpecs) {
        const bMesh = makeMesh(bName, bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, bd, 0.12 * S, 2, 2.25, 0.84)), matStone);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set(rx, ry, rz);
        animGroup.add(bMesh);
        cliffGroup.push(bMesh);
    }

    // Wet Dark Chute Backing & Upper Stream Basin
    const chuteBack = makeMesh(
        'waterfall_chute_wet_rock',
        makeRoundedBox(L.chuteW + 0.18 * S, L.cliffH * 0.90, 0.26 * S, 0.06 * S, 2, 2.4),
        matWetStone
    );
    chuteBack.position.set(0, L.plinthH + L.cliffH * 0.45, L.lipZ - 0.24 * S);
    animGroup.add(chuteBack);

    const upperPoolBed = makeMesh(
        'upper_stream_bed',
        makeRoundedBox(L.chuteW + 0.12 * S, 0.10 * S, 0.88 * S, 0.03 * S, 2, 2.4),
        matWaterCore
    );
    upperPoolBed.position.set(0, cliffTopY - 0.26 * S, L.cliffZ + 0.26 * S);
    animGroup.add(upperPoolBed);

    const upperPoolWater = markNamedPart(makeMesh(
        'upper_stream_water',
        makeRoundedBox(L.chuteW + 0.04 * S, 0.05 * S, 0.86 * S, 0.02 * S, 2, 2.5),
        matWaterSurface,
        false
    ));
    upperPoolWater.position.set(0, cliffTopY - 0.19 * S, L.cliffZ + 0.28 * S);
    animGroup.add(upperPoolWater);

    // 3. Waterfall Cascade Curtains (1..3 Stepped Tiers controlled by cascadeTiers)
    const cascadeTopY = cliffTopY - 0.18 * S;
    const cascadeBotY = L.poolY + 0.01 * S;
    const totalDropH = cascadeTopY - cascadeBotY;
    const tierStepH = totalDropH / cascadeTiers;

    const foamGeoBase = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.12 });
    const ledgeGeoBase = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.36 * S, 0.24 * S, 0.46 * S, 0.07 * S, 2, 2.35, 0.88));

    for (let t = 0; t < cascadeTiers; t++) {
        const segTopY = cascadeTopY - t * tierStepH;
        const segBotY = segTopY - tierStepH - 0.05 * S;
        const segH = segTopY - segBotY;
        const segW = L.chuteW * (0.94 + t * 0.09);
        const segZ = L.lipZ - 0.08 * S + t * 0.16 * S;

        const coreSheet = makeMesh(
            `waterfall_core_tier_${t + 1}`,
            makeSubdividedSheet(segW * 0.92, segH, 0.06 * S, {
                segX: 8, segY: 8, topWidthRatio: 0.90, bottomWidthRatio: 1.06,
                curveZ: 0.14 * S, slopeZ: 0.12 * S, pleatAmp: 0.015 * S, pleatCount: 4, centered: false
            }),
            matWaterCore
        );
        coreSheet.position.set(0, segTopY, segZ - 0.04 * S);
        animGroup.add(coreSheet);

        const veilSheet = markNamedPart(makeMesh(
            `waterfall_veil_tier_${t + 1}`,
            makeSubdividedSheet(segW, segH + 0.03 * S, 0.03 * S, {
                segX: 10, segY: 10, topWidthRatio: 0.92, bottomWidthRatio: 1.10,
                curveZ: 0.16 * S, slopeZ: 0.13 * S, pleatAmp: 0.022 * S, pleatCount: 5, centered: false
            }),
            matWaterSurface,
            false
        ));
        veilSheet.position.set(0, segTopY + 0.01 * S, segZ + 0.015 * S);
        animGroup.add(veilSheet);

        // Crest foam roll at top of each cascade tier
        const crestFoam = makeMesh(`waterfall_crest_foam_${t + 1}`, foamGeoBase, matFoam);
        crestFoam.position.set(0, segTopY - 0.02 * S, segZ + 0.04 * S);
        crestFoam.scale.set(segW / (0.42 * S), 0.55, 0.62);
        animGroup.add(crestFoam);

        // Intermediate rocky step ledge between tiers
        if (t < cascadeTiers - 1) {
            const stepLedge = markNamedPart(makeMesh(`cliff_cascade_ledge_${t + 1}`, ledgeGeoBase, matWetStone));
            stepLedge.position.set((t % 2 === 0 ? 0.06 : -0.06) * S, segBotY - 0.02 * S, segZ + 0.04 * S);
            stepLedge.rotation.y = (t % 2 === 0 ? 0.08 : -0.08);
            animGroup.add(stepLedge);

            const stepFoam = makeMesh(`cascade_step_foam_${t + 1}`, foamGeoBase, matFoam);
            stepFoam.position.set(0, segBotY + 0.08 * S, segZ + 0.16 * S);
            stepFoam.scale.set(1.35, 0.62, 0.85);
            animGroup.add(stepFoam);
        }
    }
    ledgeGeoBase.dispose();

    // Plunge Pool Impact Seafoam Cluster
    const plungeZ = L.lipZ + (cascadeTiers - 1) * 0.16 * S + 0.16 * S;
    const foamCluster = [
        [0, L.poolY + 0.10 * S, plungeZ, 1.35, 0.95, 1.05],
        [-0.32 * S, L.poolY + 0.08 * S, plungeZ + 0.06 * S, 0.95, 0.78, 0.90],
        [0.34 * S, L.poolY + 0.08 * S, plungeZ + 0.04 * S, 1.02, 0.82, 0.92],
        [-0.16 * S, L.poolY + 0.06 * S, plungeZ + 0.24 * S, 0.76, 0.58, 0.76],
        [0.20 * S, L.poolY + 0.06 * S, plungeZ + 0.22 * S, 0.72, 0.56, 0.74]
    ];
    for (let fi = 0; fi < foamCluster.length; fi++) {
        const [fx, fy, fz, sx, sy, sz] = foamCluster[fi];
        const fm = makeMesh(`plunge_foam_puff_${fi + 1}`, foamGeoBase, matFoam);
        fm.position.set(fx, fy, fz);
        fm.scale.set(sx, sy, sz);
        fm.rotation.y = rand() * Math.PI;
        animGroup.add(fm);
    }
    foamGeoBase.dispose();

    // 4. Chunky Vinyl Moss Caps on Cliff Shoulders & Top Shelf
    const mossGeo = makeSmoothBlob(0.46 * S, { wSeg: 12, hSeg: 9, amp: 0.10, scaleX: 1.35, scaleY: 0.44, scaleZ: 1.12 });
    const mossSpecs = [
        ['moss_cap_crown_l', 0.74 * S, cliffTopY - 0.14 * S, L.cliffZ - 0.08 * S, 1.15, 0.95, 1.05, 0.06],
        ['moss_cap_crown_r', -0.72 * S, cliffTopY - 0.24 * S, L.cliffZ - 0.04 * S, 1.05, 0.88, 1.00, -0.05],
        ['moss_cap_flank_l', 1.12 * S, L.plinthH + L.cliffH * 0.48, -0.18 * S, 0.85, 0.75, 0.88, 0.10],
        ['moss_cap_flank_r', -1.08 * S, L.plinthH + L.cliffH * 0.40, -0.10 * S, 0.82, 0.72, 0.84, -0.08],
        ['moss_cap_back', 0.06 * S, cliffTopY - 0.18 * S, L.cliffZ - 0.52 * S, 1.25, 0.82, 0.86, 0.02]
    ];
    for (const [mName, mx, my, mz, sx, sy, sz, rz] of mossSpecs) {
        const mMesh = makeMesh(mName, mossGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        mMesh.scale.set(sx, sy, sz);
        mMesh.rotation.z = rz;
        animGroup.add(mMesh);
    }
    mossGeo.dispose();

    // 5. Riverbank Pebbles, Lily Pads, Lotus Blossom, Reeds & Carved River-Spirit Medallion
    const pebbleGeo = makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 7, amp: 0.11, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05 });
    const pebbleSpots = [
        [1.18 * S, L.plinthH + 0.04 * S, 0.92 * S, 1.15, 0.95, 1.05, true],
        [0.86 * S, L.plinthH + 0.02 * S, 1.26 * S, 0.82, 0.78, 0.88, false],
        [-1.12 * S, L.plinthH + 0.05 * S, 0.98 * S, 1.22, 1.02, 1.08, true],
        [-0.74 * S, L.plinthH + 0.02 * S, 1.30 * S, 0.78, 0.72, 0.84, false],
        [1.34 * S, L.plinthH + 0.04 * S, 0.36 * S, 0.94, 0.88, 0.92, true]
    ];
    for (let pi = 0; pi < pebbleSpots.length; pi++) {
        const [px, py, pz, sx, sy, sz, isWet] = pebbleSpots[pi];
        const pb = makeMesh(`river_pebble_${pi + 1}`, pebbleGeo, isWet ? matWetStone : matStone);
        pb.position.set(px, py, pz);
        pb.scale.set(sx, sy, sz);
        pb.rotation.y = (pi * 1.15) + 0.3;
        animGroup.add(pb);
    }
    pebbleGeo.dispose();

    const lilyGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.23 * S, 0.022 * S], [0.05 * S, 0.026 * S], [0, 0.018 * S]
    ], lodSeg(14, 10));
    const lily1 = makeMesh('pool_lily_pad_1', lilyGeo, matMoss);
    lily1.position.set(-0.62 * S, L.poolY + 0.052 * S, L.poolZ + 0.44 * S);
    const lily2 = makeMesh('pool_lily_pad_2', lilyGeo, matMoss);
    lily2.position.set(0.66 * S, L.poolY + 0.052 * S, L.poolZ + 0.34 * S);
    lily2.scale.set(0.78, 1.0, 0.82);
    animGroup.add(lily1, lily2);
    lilyGeo.dispose();

    const lotusGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0.01 * S], [0.13 * S, 0.08 * S], [0.07 * S, 0.14 * S], [0, 0.16 * S]
    ], lodSeg(10, 8));
    const lotusBud = markNamedPart(makeMesh('pool_lotus_blossom', lotusGeo, matLotus));
    lotusBud.position.set(-0.62 * S, L.poolY + 0.068 * S, L.poolZ + 0.44 * S);
    animGroup.add(lotusBud);

    const reedL = makeGroundFoliageClump('river_reeds_l', matReed, { blades: 7, width: 0.12 * S, height: 0.56 * S, tiltDeg: 18 });
    reedL.position.set(1.26 * S, L.plinthH - 0.02 * S, 0.68 * S);
    const reedR = makeGroundFoliageClump('river_reeds_r', matReed, { blades: 6, width: 0.11 * S, height: 0.48 * S, tiltDeg: 22 });
    reedR.position.set(-1.26 * S, L.plinthH - 0.02 * S, 0.52 * S);
    reedR.rotation.y = 1.2;
    animGroup.add(reedL, reedR);

    // Carved River-Spirit Stone Plaque on Front-Left Bank (512px Canvas Decal)
    const plaqueStone = markNamedPart(makeMesh(
        'river_spirit_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.46 * S, 0.16 * S, 0.04 * S, 2, 2.4)),
        matWetStone
    ));
    plaqueStone.position.set(1.06 * S, L.plinthH + 0.20 * S, 1.24 * S);
    plaqueStone.rotation.set(-0.12, -0.34, 0.04);
    animGroup.add(plaqueStone);
    mountSurfaceDecal('river_spirit_seal_decal', plaqueStone, glyphDecalMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: plaqueStone
    });

    // 6. Hero Asymmetry: Bonsai Pine (Upper-Left Crown) + Miniature Stone Shrine Lantern (Lower-Right Ledge)
    if (hasPineAndLantern) {
        const treeX = 0.78 * S;
        const treeY = cliffTopY - 0.16 * S;
        const treeZ = L.cliffZ - 0.08 * S;

        const pineTree = makeBranchingTree('cliff_bonsai_pine', matBark, {
            trunkHeight: 0.92 * S,
            baseRadius: 0.13 * S,
            rootFlare: 1.6,
            branchCount: 4,
            subBranches: 1,
            lean: 0.14,
            seed: 42
        });
        pineTree.group.position.set(treeX, treeY, treeZ);
        pineTree.group.rotation.y = -0.45;
        animGroup.add(pineTree.group);
        markNamedPart(pineTree.trunkMesh);

        const puffGeo = makeSmoothBlob(0.38 * S, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: 1.38, scaleY: 0.58, scaleZ: 1.18 });
        const puffOffsets = [
            [0.06 * S, 0.94 * S, 0.06 * S, 1.15, 0.95, 1.08],
            [-0.28 * S, 0.76 * S, 0.18 * S, 0.88, 0.78, 0.85],
            [0.34 * S, 0.78 * S, -0.14 * S, 0.92, 0.82, 0.88],
            [0.02 * S, 1.18 * S, -0.02 * S, 0.76, 0.72, 0.74]
        ];
        for (let ci = 0; ci < puffOffsets.length; ci++) {
            const [cx, cy, cz, sx, sy, sz] = puffOffsets[ci];
            const puff = makeMesh(`pine_canopy_puff_${ci + 1}`, puffGeo, matCanopy);
            puff.position.set(treeX + cx, treeY + cy, treeZ + cz);
            puff.scale.set(sx, sy, sz);
            animGroup.add(puff);
        }
        puffGeo.dispose();

        // Opposite Lower-Right Stone Shrine Lantern (Clamped safely inside plinth footprint)
        const lanX = -1.24 * S;
        const lanY = L.plinthH - 0.02 * S;
        const lanZ = 1.12 * S;

        const lanBase = makeMesh('shrine_lantern_base', makeRoundedBox(0.36 * S, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.4), matStone);
        lanBase.position.set(lanX, lanY + 0.06 * S, lanZ);
        const lanPost = makeMesh('shrine_lantern_post', makeRoundedBox(0.14 * S, 0.34 * S, 0.14 * S, 0.025 * S, 2, 2.5), matStone);
        lanPost.position.set(lanX, lanY + 0.26 * S, lanZ);
        const lanSill = makeMesh('shrine_lantern_sill', makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.4), matStone);
        lanSill.position.set(lanX, lanY + 0.45 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('shrine_lantern_glow', makeRoundedBox(0.19 * S, 0.22 * S, 0.19 * S, 0.03 * S, 2, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanY + 0.59 * S, lanZ);

        const lanRoofGeo = makeLatheProfile([
            [0, 0], [0.30 * S, 0.01 * S], [0.24 * S, 0.10 * S], [0.10 * S, 0.18 * S], [0, 0.20 * S]
        ], 4);
        const lanRoof = markNamedPart(makeMesh('shrine_lantern_roof', lanRoofGeo, matWetStone));
        lanRoof.position.set(lanX, lanY + 0.69 * S, lanZ);
        lanRoof.rotation.y = Math.PI * 0.25;

        const lanFinial = makeMesh('shrine_lantern_finial', makeLatheProfile([
            [0, 0], [0.055 * S, 0.02 * S], [0.045 * S, 0.06 * S], [0, 0.11 * S]
        ], lodSeg(10, 8)), matBronze);
        lanFinial.position.set(lanX, lanY + 0.87 * S, lanZ);

        animGroup.add(lanBase, lanPost, lanSill, lanCore, lanRoof, lanFinial);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [-0.52 * S, cliffTopY - 0.08 * S, L.cliffZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('water_splash_fx', animGroup, [0, L.poolY + 0.12 * S, plungeZ], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_status']
    });

    addAutoCollider(baseGroup, { name: 'col_waterfall_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cliffGroup, { name: 'col_waterfall_cliff', type: 'box', parentNode: animGroup, layer: 'terrain' });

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