// Asset: lotus_healing_pool | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted sanctuary healing pool with tiered carved stone basin, glowing spring water,
// multi-tier cupped lotus blossom, lily pads, asymmetric water spout monolith, and stone lantern.

export const meta = {
    id: 'lotus_healing_pool',
    name: 'Lotus Healing Pool',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['healing_shrine', 'water_feature', 'night_glow', 'equippable_sockets'],
    sceneTags: ['lotus', 'healing_pool', 'fountain', 'shrine', 'nature', 'fantasy', 'water', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_lotus', options: ['jade_lotus', 'moonlit_sakura', 'golden_sanctuary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.90, step: 0.05 },
        lotusStyle: { type: 'select', group: 'structure', default: 'blooming_sanctuary', options: ['blooming_sanctuary', 'serene_basin', 'celestial_crown'] },
        hasSpoutAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jade Lotus Sanctuary',
            values: { colorway: 'jade_lotus', accentColor: '', poolRadius: 1.55, lotusStyle: 'blooming_sanctuary', hasSpoutAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Serene Garden Basin',
            values: { colorway: 'jade_lotus', accentColor: '', poolRadius: 1.25, lotusStyle: 'serene_basin', hasSpoutAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Celestial Spring',
            values: { colorway: 'golden_sanctuary', accentColor: '#FFE066', poolRadius: 1.90, lotusStyle: 'celestial_crown', hasSpoutAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Healing Glow',
            values: { colorway: 'moonlit_sakura', accentColor: '#5AF5E8', poolRadius: 1.55, lotusStyle: 'celestial_crown', hasSpoutAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Tranquil Pool',
            values: { colorway: 'moonlit_sakura', accentColor: '#FF9E2C', poolRadius: 1.75, lotusStyle: 'serene_basin', hasSpoutAndLantern: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_moonstone_arch', 'sacred_willow_tree', 'stone_garden_lantern', 'healing_crystal_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCurvedPatch, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_lotus', 'moonlit_sakura', 'golden_sanctuary'], 'jade_lotus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolRadius = clamp(options.poolRadius, 1.25, 1.90, 1.55);
    const lotusStyle = pick(options.lotusStyle, ['blooming_sanctuary', 'serene_basin', 'celestial_crown'], 'blooming_sanctuary');
    const hasSpoutAndLantern = options.hasSpoutAndLantern !== undefined ? Boolean(options.hasSpoutAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poolRadius, lotusStyle, hasSpoutAndLantern, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        jade_lotus: {
            stone: '#8B969C',
            stoneDark: '#59646B',
            moss: '#3E8E52',
            petalOuter: '#F498B4',
            petalInner: '#FFF0F5',
            brass: '#D4A24C',
            water: '#32CFC6',
            glow: '#4DF7E6'
        },
        moonlit_sakura: {
            stone: '#8C8999',
            stoneDark: '#575366',
            moss: '#3B7E64',
            petalOuter: '#EFA6D4',
            petalInner: '#FCF2FF',
            brass: '#D8B468',
            water: '#4CBCEB',
            glow: '#7CE8FF'
        },
        golden_sanctuary: {
            stone: '#A89D8B',
            stoneDark: '#6E6456',
            moss: '#569442',
            petalOuter: '#F7C97E',
            petalInner: '#FFF7E0',
            brass: '#E2B14B',
            water: '#3ED8B5',
            glow: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_lotus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasinOuter = poolRadius * S;
    const rPlinth = rBasinOuter + 0.44 * S;
    const rPlinthUpper = rBasinOuter + 0.18 * S;
    const rBasinInner = rBasinOuter - 0.22 * S;
    const plinthH = 0.20 * S;
    const stepH = 0.14 * S;
    const basinBotY = plinthH + stepH - 0.02 * S;
    const basinH = 0.54 * S;
    const rimTopY = basinBotY + basinH;
    const waterY = rimTopY - 0.11 * S;

    const L = strictLayout({
        S,
        rPlinth,
        rPlinthUpper,
        rBasinOuter,
        rBasinInner,
        rWater: rBasinInner + 0.02 * S,
        plinthH,
        stepH,
        basinBotY,
        basinH,
        rimTopY,
        waterY,
        pedestalTopY: waterY + 0.15 * S,
        rLotusBase: Math.min(0.46 * S, rBasinInner * 0.34),
        rCore: 0.11 * S,
        spoutH: 1.56 * S,
        lanternBaseY: plinthH + stepH - 0.015 * S,
        lanternH: 1.48 * S
    });

    const matStone = makeMat('mat_pool_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matStoneDark = makeMat('mat_pool_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.03, microKind: 'stone', aoMode: 'warm'
    });
    const matMoss = makeMat('mat_pool_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matPetalOuter = makeMat('mat_lotus_petal_outer', 'primary_surface', {
        color: pal.petalOuter, roughness: 0.42, metalness: 0.04, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matPetalInner = makeMat('mat_lotus_petal_inner', 'cloth_accent', {
        color: pal.petalInner, roughness: 0.36, metalness: 0.04, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.06
    });
    const matBrass = makeMat('mat_pool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_healing_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.42 : 0.14,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.42
    });
    const matWaterStream = makeMat('mat_healing_stream', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matGlowCore = makeMat('mat_lotus_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matWater, { scrollUV: [0.015, 0.022], pulseHz: 0.45, pulseAmpRange: [0.88, 1.12] });
    registerMaterialEffect(matGlowCore, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.22] });

    const matMedallionDecal = makeCanvasDecal('mat_pool_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark,
            primaryColor: pal.brass,
            accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_lotus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pool_stone) matByName.mat_pool_stone.color.set(p.stone);
        if (matByName.mat_pool_stone_dark) matByName.mat_pool_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pool_moss) matByName.mat_pool_moss.color.set(p.moss);
        if (matByName.mat_lotus_petal_outer) matByName.mat_lotus_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_lotus_petal_inner) matByName.mat_lotus_petal_inner.color.set(p.petalInner);
        if (matByName.mat_pool_brass) matByName.mat_pool_brass.color.set(p.brass);
        if (matByName.mat_healing_water) {
            matByName.mat_healing_water.color.set(p.water);
            setDayEmissive(matByName.mat_healing_water, p.water, 0.14);
            setNightEmissive(matByName.mat_healing_water, p.water, 0.42);
        }
        if (matByName.mat_healing_stream) {
            matByName.mat_healing_stream.color.set(g);
            setDayEmissive(matByName.mat_healing_stream, g, 0.24);
            setNightEmissive(matByName.mat_healing_stream, g, 0.65);
        }
        if (matByName.mat_lotus_glow_core) {
            matByName.mat_lotus_glow_core.color.set(g);
            setDayEmissive(matByName.mat_lotus_glow_core, g, 0.42);
            setNightEmissive(matByName.mat_lotus_glow_core, g, 1.55);
        }
        if (matByName.mat_pool_medallion) {
            setDayEmissive(matByName.mat_pool_medallion, g, 0.10);
            setNightEmissive(matByName.mat_pool_medallion, g, 0.55);
        }
    });

    const segRing = lodSeg(24, 16);
    const segPlinth = lodSeg(16, 12);

    // 1. Tiered Sanctuary Plinth & Entry Steps
    const plinthLowerGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], segPlinth);
    const plinthLower = markNamedPart(makeMesh('pool_plinth_lower', plinthLowerGeo, matStoneDark));
    animGroup.add(plinthLower);

    const plinthUpperGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rPlinthUpper, L.plinthH - 0.015 * S],
        [L.rPlinthUpper, L.plinthH + L.stepH * 0.72],
        [L.rPlinthUpper - 0.04 * S, L.plinthH + L.stepH],
        [0, L.plinthH + L.stepH]
    ], segPlinth);
    const plinthUpper = markNamedPart(makeMesh('pool_plinth_upper', plinthUpperGeo, matStone));
    animGroup.add(plinthUpper);

    const stepLower = markNamedPart(makeMesh(
        'pool_entry_step_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, L.plinthH * 0.78, 0.42 * S, 0.04 * S, 2, 2.45)),
        matStone
    ));
    stepLower.position.set(0, L.plinthH * 0.39, L.rPlinth - 0.04 * S);
    animGroup.add(stepLower);

    const stepUpper = makeMesh(
        'pool_entry_step_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, L.stepH * 0.96, 0.36 * S, 0.035 * S, 2, 2.45)),
        matStoneDark
    );
    stepUpper.position.set(0, L.plinthH + L.stepH * 0.46, L.rPlinthUpper - 0.02 * S);
    animGroup.add(stepUpper);

    // 2. Sculpted Concave Carved Stone Basin & Rim Buttresses
    const basinInnerFloorY = L.waterY - 0.18 * S;
    const basinGeo = makeLatheProfile([
        [0, L.basinBotY],
        [L.rBasinOuter - 0.08 * S, L.basinBotY],
        [L.rBasinOuter - 0.02 * S, L.basinBotY + L.basinH * 0.24],
        [L.rBasinOuter + 0.03 * S, L.basinBotY + L.basinH * 0.68],
        [L.rBasinOuter + 0.07 * S, L.rimTopY - 0.07 * S],
        [L.rBasinOuter + 0.03 * S, L.rimTopY],
        [L.rBasinInner + 0.04 * S, L.rimTopY],
        [L.rBasinInner, L.rimTopY - 0.05 * S],
        [L.rBasinInner - 0.04 * S, basinInnerFloorY + 0.04 * S],
        [L.rBasinInner - 0.14 * S, basinInnerFloorY],
        [0, basinInnerFloorY]
    ], segRing);
    const basinBody = markNamedPart(makeMesh('pool_stone_basin', basinGeo, matStone));
    animGroup.add(basinBody);

    const brassRimPts = [];
    const rBrassRing = L.rBasinOuter + 0.048 * S;
    const yBrassRing = L.rimTopY - 0.09 * S;
    for (let i = 0; i < segRing; i++) {
        const a = (i / segRing) * Math.PI * 2;
        brassRimPts.push([Math.cos(a) * rBrassRing, yBrassRing, Math.sin(a) * rBrassRing]);
    }
    const brassCollar = markNamedPart(makeMesh(
        'pool_brass_collar',
        makeTaperedTube(brassRimPts, 0.024 * S, segRing, 8, { closed: true }),
        matBrass
    ));
    animGroup.add(brassCollar);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.basinH + 0.06 * S, 0.24 * S, 0.035 * S, 2, 2.45, 0.88));
    const buttressCapGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.03 * S], [0.06 * S, 0.075 * S], [0, 0.09 * S]
    ], 10);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rPos = L.rBasinOuter + 0.015 * S;
        const bx = Math.cos(ang) * rPos;
        const bz = Math.sin(ang) * rPos;
        const bMesh = makeMesh(`basin_buttress_${i}`, buttressGeo, matStoneDark);
        bMesh.position.set(bx, L.basinBotY + L.basinH * 0.5, bz);
        bMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(bMesh);

        const capMesh = makeMesh(`basin_buttress_cap_${i}`, buttressCapGeo, matBrass);
        capMesh.position.set(bx, L.rimTopY + 0.015 * S, bz);
        animGroup.add(capMesh);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    const frontPlaque = markNamedPart(makeMesh(
        'pool_front_rune_plaque',
        makeRecessedPanel(0.46 * S, 0.40 * S, 0.12 * S, 0.045 * S, 0.035 * S, 0.014 * S),
        matStoneDark
    ));
    frontPlaque.position.set(0, L.basinBotY + L.basinH * 0.48, L.rBasinOuter + 0.055 * S);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('pool_front_medallion', frontPlaque, matMedallionDecal, [0.30 * S, 0.30 * S], {
        face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Luminous Healing Water Surface & Ripples
    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.05 * S],
        [L.rWater, L.waterY - 0.05 * S],
        [L.rWater, L.waterY],
        [L.rWater * 0.65, L.waterY + 0.006 * S],
        [L.rWater * 0.32, L.waterY + 0.002 * S],
        [0, L.waterY + 0.010 * S]
    ], segRing);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterSurface);

    for (const [ri, rRip] of [[1, L.rLotusBase + 0.18 * S], [2, L.rLotusBase + 0.38 * S]]) {
        if (rRip < L.rBasinInner - 0.12 * S) {
            const ripGeo = new THREE.TorusGeometry(rRip, 0.012 * S, 6, segRing);
            ripGeo.rotateX(Math.PI * 0.5);
            const ripMesh = makeMesh(`water_ripple_${ri}`, ripGeo, matWaterStream, false);
            ripMesh.position.set(0, L.waterY + 0.005 * S, 0);
            animGroup.add(ripMesh);
        }
    }

    // 4. Centerpiece: Sculpted Pedestal, Multi-Tier Cupped Lotus & Glowing Core
    const pedGeo = makeLatheProfile([
        [0, basinInnerFloorY - 0.02 * S],
        [L.rLotusBase * 0.86, basinInnerFloorY - 0.02 * S],
        [L.rLotusBase * 0.62, L.waterY - 0.04 * S],
        [L.rLotusBase * 0.76, L.waterY + 0.05 * S],
        [L.rLotusBase * 0.64, L.pedestalTopY],
        [0, L.pedestalTopY]
    ], 16);
    const centralPedestal = markNamedPart(makeMesh('central_lotus_pedestal', pedGeo, matStoneDark));
    animGroup.add(centralPedestal);

    const outerPetalGeo = makeCurvedPatch(0.32 * S, 0.50 * S, 0.032 * S, 1.35 / S, 0.85 / S, { segX: 5, segY: 6, oval: 0.72 });
    const midPetalGeo = makeCurvedPatch(0.26 * S, 0.42 * S, 0.028 * S, 1.55 / S, 0.95 / S, { segX: 5, segY: 6, oval: 0.74 });
    const innerPetalGeo = makeCurvedPatch(0.20 * S, 0.34 * S, 0.024 * S, 1.75 / S, 1.05 / S, { segX: 4, segY: 5, oval: 0.76 });

    const rOuterRing = L.rLotusBase * 0.42;
    const petalBaseY = L.pedestalTopY - 0.02 * S;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const pOut = makeMesh(`lotus_petal_outer_${i}`, outerPetalGeo, matPetalOuter);
        const tilt = 0.96 + (rand() - 0.5) * 0.06;
        pOut.position.set(
            Math.cos(ang) * (rOuterRing + 0.14 * S),
            petalBaseY + 0.14 * S,
            Math.sin(ang) * (rOuterRing + 0.14 * S)
        );
        pOut.rotation.order = 'YXZ';
        pOut.rotation.set(tilt, -ang + Math.PI * 0.5, 0);
        animGroup.add(pOut);
    }

    const rMidRing = L.rLotusBase * 0.28;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const pMid = makeMesh(`lotus_petal_mid_${i}`, midPetalGeo, matPetalInner);
        const tilt = 0.62 + (rand() - 0.5) * 0.05;
        pMid.position.set(
            Math.cos(ang) * (rMidRing + 0.09 * S),
            petalBaseY + 0.19 * S,
            Math.sin(ang) * (rMidRing + 0.09 * S)
        );
        pMid.rotation.order = 'YXZ';
        pMid.rotation.set(tilt, -ang + Math.PI * 0.5, 0);
        animGroup.add(pMid);
    }

    if (lotusStyle !== 'serene_basin') {
        const rInnerRing = L.rLotusBase * 0.16;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const pIn = makeMesh(`lotus_petal_inner_${i}`, innerPetalGeo, matPetalInner);
            pIn.position.set(
                Math.cos(ang) * (rInnerRing + 0.04 * S),
                petalBaseY + 0.22 * S,
                Math.sin(ang) * (rInnerRing + 0.04 * S)
            );
            pIn.rotation.order = 'YXZ';
            pIn.rotation.set(0.28, -ang + Math.PI * 0.5, 0);
            animGroup.add(pIn);
        }
    }
    outerPetalGeo.dispose();
    midPetalGeo.dispose();
    innerPetalGeo.dispose();

    const stamenCollarGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.15 * S, 0.05 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]
    ], 12);
    const stamenCollar = markNamedPart(makeMesh('lotus_stamen_collar', stamenCollarGeo, matBrass));
    stamenCollar.position.set(0, L.pedestalTopY - 0.01 * S, 0);
    animGroup.add(stamenCollar);

    const coreY = L.pedestalTopY + 0.20 * S;
    const beaconCore = mountPivotAtLocal('beacon_core', animGroup, [0, coreY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.65 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    coreGeo.scale(0.86, 1.38, 0.86);
    const coreMesh = markNamedPart(makeMesh('lotus_healing_crystal', coreGeo, matGlowCore, false));
    beaconCore.add(coreMesh);

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.014 * S, 6, 14);
    coreBandGeo.rotateX(Math.PI * 0.5);
    const coreBand = makeMesh('lotus_core_brass_ring', coreBandGeo, matBrass);
    beaconCore.add(coreBand);

    if (lotusStyle === 'celestial_crown') {
        const wispGeo = makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0));
        wispGeo.scale(0.8, 1.45, 0.8);
        const rWispOrbit = L.rLotusBase + 0.24 * S;
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const wisp = makeMesh(`healing_wisp_${i}`, wispGeo, matGlowCore, false);
            wisp.position.set(Math.cos(ang) * rWispOrbit, 0.22 * S + (i % 2) * 0.08 * S, Math.sin(ang) * rWispOrbit);
            wisp.userData.allowFloat = true;
            beaconCore.add(wisp);
        }
        wispGeo.dispose();
    }

    // 5. Floating Lily Pads & Satellite Mini Lotus Blooms
    const padPts = [];
    const padSegs = 14;
    for (let k = 0; k <= padSegs; k++) {
        const a = 0.24 + (k / padSegs) * (Math.PI * 2 - 0.48);
        padPts.push([Math.cos(a), Math.sin(a)]);
    }
    padPts.push([0, 0]);
    const miniPetalGeo = makeCurvedPatch(0.095 * S, 0.145 * S, 0.016 * S, 2.2 / S, 1.1 / S, { segX: 4, segY: 4, oval: 0.72 });
    const miniCoreGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });

    const padSpecs = [
        [0.42, 0.68, 0.24],
        [1.22, 0.74, 0.21],
        [2.28, 0.70, 0.25],
        [3.55, 0.72, 0.22],
        [4.75, 0.68, 0.24],
        [5.62, 0.76, 0.19]
    ];
    for (let i = 0; i < padSpecs.length; i++) {
        const [ang, distFrac, baseRad] = padSpecs[i];
        const rPad = Math.min(baseRad * S, (L.rBasinInner - L.rLotusBase) * 0.32);
        const rDist = Math.min(L.rBasinInner - rPad - 0.08 * S, L.rLotusBase + 0.22 * S + (L.rBasinInner - L.rLotusBase - 0.36 * S) * (distFrac - 0.4));
        const px = Math.cos(ang) * rDist;
        const pz = Math.sin(ang) * rDist;
        const scaledPts = padPts.map(([u, v]) => [u * rPad, v * rPad]);
        const padGeo = makeBeveledExtrude(scaledPts, 0.026 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.01 * S });
        const padMesh = makeMesh(`lily_pad_${i}`, padGeo, matMoss);
        padMesh.position.set(px, L.waterY + 0.008 * S, pz);
        padMesh.rotation.set((rand() - 0.5) * 0.04, rand() * Math.PI * 2, (rand() - 0.5) * 0.04);
        animGroup.add(padMesh);

        if (lotusStyle !== 'serene_basin' && (i === 0 || i === 2 || i === 4)) {
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2;
                const mp = makeMesh(`mini_lotus_${i}_p_${p}`, miniPetalGeo, matPetalOuter);
                mp.position.set(px + Math.cos(pa) * 0.045 * S, L.waterY + 0.065 * S, pz + Math.sin(pa) * 0.045 * S);
                mp.rotation.order = 'YXZ';
                mp.rotation.set(0.72, -pa + Math.PI * 0.5, 0);
                animGroup.add(mp);
            }
            const mc = makeMesh(`mini_lotus_${i}_core`, miniCoreGeo, matGlowCore, false);
            mc.position.set(px, L.waterY + 0.062 * S, pz);
            animGroup.add(mc);
        }
    }
    miniPetalGeo.dispose();
    miniCoreGeo.dispose();

    // 6. Hero Asymmetric Water-Spout Monolith & Tiered Stone Shrine Lantern
    const spoutNodes = [];
    const lanternNodes = [];
    if (hasSpoutAndLantern) {
        // Back-left carved water-spout monolith (clamped inside plinth)
        const spoutAng = -Math.PI * 0.72;
        const rSpoutPos = L.rBasinOuter + 0.14 * S;
        const sx = Math.cos(spoutAng) * rSpoutPos;
        const sz = Math.sin(spoutAng) * rSpoutPos;
        const spoutYaw = -spoutAng + Math.PI * 0.5;

        const spoutBaseY = L.plinthH + L.stepH - 0.02 * S;
        const spoutStele = markNamedPart(makeMesh(
            'pool_spout_monolith',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.spoutH, 0.44 * S, 0.06 * S, 2, 2.4, 0.84)),
            matStone
        ));
        spoutStele.position.set(sx, spoutBaseY + L.spoutH * 0.5, sz);
        spoutStele.rotation.y = spoutYaw;
        animGroup.add(spoutStele);
        spoutNodes.push(spoutStele);

        const spoutCap = makeMesh(
            'pool_spout_moss_cap',
            makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05 }),
            matMoss
        );
        spoutCap.position.set(sx, spoutBaseY + L.spoutH + 0.04 * S, sz);
        animGroup.add(spoutCap);
        spoutNodes.push(spoutCap);

        const inDirX = -Math.cos(spoutAng);
        const inDirZ = -Math.sin(spoutAng);
        const spoutMouthY = L.rimTopY + 0.42 * S;
        const spoutPts = [
            [sx - inDirX * 0.04 * S, spoutMouthY + 0.05 * S, sz - inDirZ * 0.04 * S],
            [sx + inDirX * 0.24 * S, spoutMouthY + 0.02 * S, sz + inDirZ * 0.24 * S],
            [sx + inDirX * 0.48 * S, spoutMouthY - 0.04 * S, sz + inDirZ * 0.48 * S]
        ];
        const spoutPipe = markNamedPart(makeMesh(
            'pool_water_spout_trough',
            makeTaperedTube(spoutPts, [0.075 * S, 0.068 * S, 0.056 * S], 10, 10, { profile: 'd_trim' }),
            matStoneDark
        ));
        animGroup.add(spoutPipe);
        spoutNodes.push(spoutPipe);

        const spoutCollar = makeMesh(
            'pool_spout_brass_band',
            makeRoundedBox(0.18 * S, 0.18 * S, 0.08 * S, 0.02 * S, 1, 2.5),
            matBrass
        );
        spoutCollar.position.set(sx + inDirX * 0.22 * S, spoutMouthY + 0.02 * S, sz + inDirZ * 0.22 * S);
        spoutCollar.rotation.y = spoutYaw;
        animGroup.add(spoutCollar);

        const streamPts = [];
        const p0x = sx + inDirX * 0.44 * S;
        const p0z = sz + inDirZ * 0.44 * S;
        const p0y = spoutMouthY - 0.04 * S;
        const dropLen = 0.34 * S;
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const px = p0x + inDirX * dropLen * t;
            const pz = p0z + inDirZ * dropLen * t;
            const py = p0y - (p0y - (L.waterY - 0.04 * S)) * (t * t);
            streamPts.push([px, py, pz]);
        }
        const streamMesh = markNamedPart(makeMesh(
            'pool_healing_water_arc',
            makeTaperedTube(streamPts, [0.036 * S, 0.030 * S, 0.042 * S], 12, 8),
            matWaterStream,
            false
        ));
        animGroup.add(streamMesh);

        const splashRingGeo = new THREE.TorusGeometry(0.10 * S, 0.018 * S, 6, 14);
        splashRingGeo.rotateX(Math.PI * 0.5);
        const splashRing = makeMesh('pool_spout_splash_ring', splashRingGeo, matWaterStream, false);
        splashRing.position.set(p0x + inDirX * dropLen, L.waterY + 0.008 * S, p0z + inDirZ * dropLen);
        animGroup.add(splashRing);

        // Back-right tiered stone shrine lantern (clamped inside plinth)
        const lanAng = -Math.PI * 0.26;
        const rLanPos = L.rBasinOuter + 0.16 * S;
        const lx = Math.cos(lanAng) * rLanPos;
        const lz = Math.sin(lanAng) * rLanPos;

        const lanPedGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.12 * S], [0.12 * S, 0.24 * S],
            [0.10 * S, 0.72 * S], [0.22 * S, 0.84 * S], [0.22 * S, 0.90 * S], [0, 0.90 * S]
        ], 10);
        const lanPed = markNamedPart(makeMesh('shrine_lantern_pedestal', lanPedGeo, matStone));
        lanPed.position.set(lx, L.lanternBaseY, lz);
        animGroup.add(lanPed);
        lanternNodes.push(lanPed);

        const chamberBotY = L.lanternBaseY + 0.88 * S;
        const chamberH = 0.30 * S;
        const lanCore = markNamedPart(makeMesh(
            'shrine_lantern_core',
            makeRoundedBox(0.16 * S, chamberH - 0.04 * S, 0.16 * S, 0.03 * S, 1, 2.5),
            matGlowCore,
            false
        ));
        lanCore.position.set(lx, chamberBotY + chamberH * 0.5, lz);
        animGroup.add(lanCore);
        lanternNodes.push(lanCore);

        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = lx + Math.cos(ca) * 0.14 * S;
            const cz = lz + Math.sin(ca) * 0.14 * S;
            const post = makeStrutBetween(
                `lantern_mullion_${c}`,
                [cx, chamberBotY, cz],
                [cx, chamberBotY + chamberH, cz],
                0.022 * S,
                matStoneDark,
                { parent: animGroup, embed: 0.02 * S }
            );
            lanternNodes.push(post);
        }

        const roofBotY = chamberBotY + chamberH - 0.02 * S;
        const lanRoofGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0.02 * S], [0.36 * S, 0.06 * S],
            [0.20 * S, 0.16 * S], [0.08 * S, 0.28 * S], [0, 0.30 * S]
        ], 8);
        const lanRoof = markNamedPart(makeMesh('shrine_lantern_roof', lanRoofGeo, matStoneDark));
        lanRoof.position.set(lx, roofBotY, lz);
        animGroup.add(lanRoof);
        lanternNodes.push(lanRoof);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.02 * S], [0.065 * S, 0.07 * S], [0.025 * S, 0.12 * S], [0, 0.15 * S]
        ], 10);
        const lanFinial = makeMesh('shrine_lantern_finial', finialGeo, matBrass);
        lanFinial.position.set(lx, roofBotY + 0.28 * S, lz);
        animGroup.add(lanFinial);
        lanternNodes.push(lanFinial);

        // Grounded mossy boulders nestled inside plinth perimeter
        const boulderSpecs = [
            [spoutAng - 0.32, L.rBasinOuter + 0.18 * S, 0.20 * S],
            [spoutAng + 0.30, L.rBasinOuter + 0.20 * S, 0.17 * S],
            [lanAng + 0.34, L.rBasinOuter + 0.19 * S, 0.18 * S]
        ];
        for (let b = 0; b < boulderSpecs.length; b++) {
            const [ba, br, bRad] = boulderSpecs[b];
            const bMesh = makeMesh(
                `pool_boulder_${b}`,
                makeSmoothBlob(bRad, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.05 }),
                b % 2 === 0 ? matStoneDark : matMoss
            );
            bMesh.position.set(Math.cos(ba) * br, L.plinthH + bRad * 0.42, Math.sin(ba) * br);
            bMesh.rotation.y = rand() * Math.PI * 2;
            animGroup.add(bMesh);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('tile_center', animGroup, [0, coreY + 0.18 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.pedestalTopY + 0.56 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([plinthLower, plinthUpper, basinBody], {
        name: 'col_lotus_pool_basin',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    if (hasSpoutAndLantern && spoutNodes.length > 0) {
        addAutoCollider(spoutNodes, {
            name: 'col_spout_monolith',
            type: 'box',
            parentNode: animGroup,
            layer: 'architecture'
        });
    }
    if (hasSpoutAndLantern && lanternNodes.length > 0) {
        addAutoCollider(lanternNodes, {
            name: 'col_shrine_lantern',
            type: 'box',
            parentNode: animGroup,
            layer: 'architecture'
        });
    }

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