// Asset: desert_guardian_statue | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Monumental vinyl_chibi ancient desert jackal-guardian statue on a stepped sandstone plinth.
// Includes flanking bronze braziers, asymmetric desert banner, mini-obelisk, sand drifts, and 512px hieroglyph decals.

export const meta = {
    id: 'desert_guardian_statue',
    name: 'Ancient Desert Guardian Statue',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['desert', 'statue', 'monument', 'sandstone', 'ruins', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_sandstone', options: ['sun_sandstone', 'obsidian_gold', 'red_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasSandDrifts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunlit Sandstone Guardian', values: { colorway: 'sun_sandstone', accentColor: '', statueHeight: 1.0, hasBraziersAndBanner: true, hasSandDrifts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Shrine Pedestal', values: { colorway: 'sun_sandstone', accentColor: '', statueHeight: 0.88, hasBraziersAndBanner: false, hasSandDrifts: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Canyon Colossus', values: { colorway: 'red_canyon', accentColor: '', statueHeight: 1.16, hasBraziersAndBanner: true, hasSandDrifts: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Obsidian Sentinel', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', statueHeight: 1.04, hasBraziersAndBanner: true, hasSandDrifts: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dune-Buried Red Relic', values: { colorway: 'red_canyon', accentColor: '#FF9E2C', statueHeight: 1.08, hasBraziersAndBanner: false, hasSandDrifts: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_obelisk', 'oasis_palm_shrine', 'nomad_market_canopy', 'ancient_scarab_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeFaceted, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_sandstone', 'obsidian_gold', 'red_canyon'], 'sun_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueHeight = clamp(options.statueHeight, 0.88, 1.16, 1.0);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const hasSandDrifts = options.hasSandDrifts !== undefined ? Boolean(options.hasSandDrifts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, statueHeight, hasBraziersAndBanner, hasSandDrifts, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_sandstone: {
            stone: '#D8B684', stoneDark: '#8F6F49', sand: '#E6CA92',
            bronze: '#D4A24C', trim: '#256F78', cloth: '#B8423A', clay: '#B96B48', glow: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#3D424E', stoneDark: '#262A34', sand: '#CBB182',
            bronze: '#E0B152', trim: '#1F5E78', cloth: '#7A2D46', clay: '#6D4C3D', glow: '#00E5FF'
        },
        red_canyon: {
            stone: '#C47752', stoneDark: '#7C452F', sand: '#DEB17C',
            bronze: '#CFA04E', trim: '#2E7268', cloth: '#C98A2E', clay: '#9E4B32', glow: '#FFB838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = statueHeight;
    const L = strictLayout({
        S, H,
        plinthW: 4.0 * S, plinthH: 0.30 * S, plinthD: 4.0 * S,
        tier2W: 3.16 * S, tier2H: 0.52 * S, tier2D: 3.16 * S,
        pedW: 2.04 * S, pedH: 1.24 * S * H, pedD: 2.04 * S,
        capH: 0.20 * S,
        robeW: 1.36 * S, robeH: 1.16 * S * H, robeD: 1.14 * S,
        torsoW: 1.02 * S, torsoH: 1.06 * S * H, torsoD: 0.82 * S,
        neckH: 0.26 * S * H, rNeck: 0.23 * S,
        headW: 0.64 * S, headH: 0.70 * S * H, headD: 0.68 * S,
        earH: 0.76 * S * H, rCrownOrb: 0.21 * S
    });

    const matStone = makeMat('mat_ds_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm' });
    const matStoneDark = makeMat('mat_ds_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03, aoMode: 'warm' });
    const matSand = makeMat('mat_ds_sand', 'stone_mineral', { color: pal.sand, roughness: 0.92, metalness: 0.0, aoMode: 'warm' });
    const matBronze = makeMat('mat_ds_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_ds_trim', 'secondary_trim', { color: pal.trim, roughness: 0.42, metalness: 0.06 });
    const matCloth = makeMat('mat_ds_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matClay = makeMat('mat_ds_clay', 'stone_mineral', { color: pal.clay, roughness: 0.76, metalness: 0.02 });
    const matGlow = makeMat('mat_ds_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ds_stone) matByName.mat_ds_stone.color.set(p.stone);
        if (matByName.mat_ds_stone_dark) matByName.mat_ds_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_ds_sand) matByName.mat_ds_sand.color.set(p.sand);
        if (matByName.mat_ds_bronze) matByName.mat_ds_bronze.color.set(p.bronze);
        if (matByName.mat_ds_trim) matByName.mat_ds_trim.color.set(p.trim);
        if (matByName.mat_ds_cloth) matByName.mat_ds_cloth.color.set(p.cloth);
        if (matByName.mat_ds_clay) matByName.mat_ds_clay.color.set(p.clay);
        if (matByName.mat_ds_glow) {
            matByName.mat_ds_glow.color.set(g);
            setDayEmissive(matByName.mat_ds_glow, g, 0.28);
            setNightEmissive(matByName.mat_ds_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Sandstone Plinth & Altar Pedestal ----
    const plinth = markNamedPart(makeMesh('statue_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45)), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2BaseY = L.plinthH - 0.02 * S;
    const tier2 = markNamedPart(makeMesh('statue_plinth_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.08 * S, 2, 2.45, 0.90)), matStone));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, 0);
    animGroup.add(tier2);

    const tier2TopY = tier2BaseY + L.tier2H;
    const stepConfigs = [
        { w: 1.66 * S, h: 0.17 * S, d: 0.40 * S, y: L.plinthH + 0.075 * S, z: 1.72 * S },
        { w: 1.48 * S, h: 0.18 * S, d: 0.34 * S, y: L.plinthH + 0.24 * S, z: 1.61 * S },
        { w: 1.30 * S, h: 0.18 * S, d: 0.28 * S, y: L.plinthH + 0.41 * S, z: 1.50 * S }
    ];
    for (let si = 0; si < stepConfigs.length; si++) {
        const sc = stepConfigs[si];
        const step = makeMesh(`statue_front_step_${si + 1}`, makeRoundedBox(sc.w, sc.h, sc.d, 0.03 * S, 2, 2.5), matStoneDark);
        step.position.set(0, sc.y, sc.z);
        animGroup.add(step);
    }

    const pedBaseY = tier2TopY - 0.02 * S;
    const pedestal = markNamedPart(makeMesh('statue_pedestal_core', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.07 * S, 2, 2.45, 0.88)), matStone));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pedTopY = pedBaseY + L.pedH;
    const pedCapW = L.pedW * 0.88 + 0.30 * S;
    const pedCap = markNamedPart(makeMesh('statue_pedestal_cap', bakeConvexEdgeHighlight(makeRoundedBox(pedCapW, L.capH, pedCapW, 0.05 * S, 2, 2.5)), matBronze));
    pedCap.position.set(0, pedTopY + L.capH * 0.42, 0);
    animGroup.add(pedCap);

    const pilGeo = makeRoundedBox(0.28 * S, L.pedH * 0.92, 0.28 * S, 0.04 * S, 1, 2.5, 0.90);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStoneDark);
            pil.position.set(sx * (L.pedW * 0.46), pedBaseY + L.pedH * 0.46, sz * (L.pedD * 0.46));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const pedWallZAtMid = L.pedD * 0.5 * (1 - 0.12 * 0.5);
    const frontStele = markNamedPart(makeMesh('statue_front_stele', makeRecessedPanel(1.06 * S, L.pedH * 0.66, 0.22 * S, 0.11 * S, 0.10 * S, 0.02 * S), matStoneDark));
    frontStele.position.set(0, pedBaseY + L.pedH * 0.50, pedWallZAtMid + 0.08 * S);
    animGroup.add(frontStele);

    const backStelePanel = makeMesh('statue_back_stele_panel', makeRecessedPanel(0.96 * S, L.pedH * 0.60, 0.20 * S, 0.10 * S, 0.09 * S, 0.02 * S, { upAxis: '-z' }), matStoneDark);
    backStelePanel.position.set(0, pedBaseY + L.pedH * 0.50, -(pedWallZAtMid + 0.07 * S));
    animGroup.add(backStelePanel);

    const glyphMat = makeCanvasDecal('mat_ds_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('statue_front_glyph_decal', frontStele, glyphMat, [0.76 * S, L.pedH * 0.46], { face: '+z', insideRecess: true, recessDepth: 0.085 * S, parent: animGroup });

    const sunburstMat = makeCanvasDecal('mat_ds_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: pal.trim });
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.14 });
    mountSurfaceDecal('statue_back_sun_decal', backStelePanel, sunburstMat, [0.68 * S, L.pedH * 0.42], { face: '-z', insideRecess: true, recessDepth: 0.075 * S, parent: animGroup });

    // ---- 2. Hero Desert Guardian Statue ----
    const statueBaseY = pedTopY + L.capH * 0.84;

    const robeMesh = markNamedPart(makeMesh('statue_robe_base', bakeConvexEdgeHighlight(makeRoundedBox(L.robeW, L.robeH, L.robeD, 0.09 * S, 2, 2.4, 0.84)), matStone));
    robeMesh.position.set(0, statueBaseY + L.robeH * 0.5 - 0.03 * S, 0);
    animGroup.add(robeMesh);

    const apron = makeMesh('statue_ceremonial_apron', makeRoundedBox(0.42 * S, L.robeH * 0.86, 0.14 * S, 0.03 * S, 2, 2.5, 0.86), matTrim);
    apron.position.set(0, statueBaseY + L.robeH * 0.46, L.robeD * 0.47);
    const apronTrim = makeMesh('statue_apron_gold_strip', makeRoundedBox(0.18 * S, L.robeH * 0.80, 0.06 * S, 0.015 * S, 1, 2.5), matBronze);
    apronTrim.position.set(0, statueBaseY + L.robeH * 0.46, L.robeD * 0.53);
    animGroup.add(apron, apronTrim);

    const waistY = statueBaseY + L.robeH - 0.04 * S;
    const belt = makeMesh('statue_waist_belt', makeRoundedBox(L.robeW * 0.86 + 0.08 * S, 0.20 * S, L.robeD * 0.86 + 0.08 * S, 0.04 * S, 2, 2.5), matBronze);
    belt.position.set(0, waistY, 0);
    const beltBuckle = makeMesh('statue_belt_buckle', makeRoundedBox(0.32 * S, 0.24 * S, 0.14 * S, 0.03 * S, 2, 2.5), matTrim);
    beltBuckle.position.set(0, waistY, L.robeD * 0.45 + 0.05 * S);
    animGroup.add(belt, beltBuckle);

    const torsoMesh = markNamedPart(makeMesh('statue_torso', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.10 * S, 2, 2.4, 1.18)), matStone));
    torsoMesh.position.set(0, waistY + L.torsoH * 0.5, 0);
    animGroup.add(torsoMesh);

    const shoulderY = waistY + L.torsoH - 0.04 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.62 * S, 0.06 * S], [0.54 * S, 0.16 * S], [0.34 * S, 0.19 * S], [0, 0.19 * S]
    ], 18, [1.06, 1, 0.90]);
    const pectoralCollar = markNamedPart(makeMesh('statue_pectoral_collar', collarGeo, matBronze));
    pectoralCollar.position.set(0, shoulderY - 0.14 * S, 0.04 * S);
    animGroup.add(pectoralCollar);
    collarGeo.dispose();

    const chestRing = makeMesh('statue_chest_medallion', makeRoundedBox(0.34 * S, 0.34 * S, 0.10 * S, 0.06 * S, 2, 2.4), matBronze);
    chestRing.position.set(0, waistY + L.torsoH * 0.66, L.torsoD * 0.52);
    chestRing.rotation.z = Math.PI * 0.25;
    const chestCore = markNamedPart(makeMesh('statue_chest_sun_core', new THREE.SphereGeometry(0.11 * S, 10, 8), matGlow, false));
    chestCore.position.set(0, waistY + L.torsoH * 0.66, L.torsoD * 0.56);
    animGroup.add(chestRing, chestCore);

    const backSteleH = L.robeH + L.torsoH + L.neckH + L.headH * 0.85;
    const backPillar = markNamedPart(makeMesh('statue_back_pillar', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, backSteleH, 0.34 * S, 0.06 * S, 2, 2.5, 0.78)), matStoneDark));
    backPillar.position.set(0, statueBaseY + backSteleH * 0.5 - 0.02 * S, -0.56 * S);
    animGroup.add(backPillar);

    const backBandGeo = makeRoundedBox(0.86 * S, 0.10 * S, 0.38 * S, 0.02 * S, 1, 2.5);
    for (let bi = 0; bi < 3; bi++) {
        const t = 0.22 + bi * 0.28;
        const band = makeMesh(`statue_back_band_${bi + 1}`, backBandGeo, matBronze);
        band.scale.set(1 - 0.20 * t, 1, 1);
        band.position.set(0, statueBaseY + backSteleH * t, -0.56 * S);
        animGroup.add(band);
    }
    backBandGeo.dispose();

    // Sculpted Arms & Ceremonial Solar Scepter
    const armGeo = makeRoundedBox(0.32 * S, 0.72 * S * H, 0.34 * S, 0.07 * S, 2, 2.4, 0.90);
    const pauldronGeo = makeRoundedBox(0.42 * S, 0.26 * S, 0.44 * S, 0.07 * S, 2, 2.4);
    const forearmGeo = makeRoundedBox(0.28 * S, 0.58 * S, 0.30 * S, 0.06 * S, 2, 2.4);
    const cuffGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.34 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pauldron = makeMesh(`statue_pauldron_${tag}`, pauldronGeo, matBronze);
        pauldron.position.set(sgn * 0.66 * S, shoulderY - 0.06 * S, 0.02 * S);
        pauldron.rotation.z = -sgn * 0.22;
        const upperArm = makeMesh(`statue_upper_arm_${tag}`, armGeo, matStone);
        upperArm.position.set(sgn * 0.68 * S, shoulderY - 0.40 * S * H, 0.06 * S);
        upperArm.rotation.z = sgn * 0.12;
        const forearm = makeMesh(`statue_forearm_${tag}`, forearmGeo, matStone);
        forearm.position.set(sgn * 0.40 * S, waistY + 0.36 * S * H, 0.42 * S);
        forearm.rotation.set(0.35, 0, sgn * 1.12);
        const cuff = makeMesh(`statue_wrist_cuff_${tag}`, cuffGeo, matBronze);
        cuff.position.set(sgn * 0.22 * S, waistY + 0.32 * S * H, 0.50 * S);
        cuff.rotation.z = sgn * 1.12;
        animGroup.add(pauldron, upperArm, forearm, cuff);
    }
    armGeo.dispose(); pauldronGeo.dispose(); forearmGeo.dispose(); cuffGeo.dispose();

    const scepterX = 0.0;
    const scepterZ = 0.64 * S;
    const scepterShaft = markNamedPart(makeMesh('statue_scepter_shaft', makeTaperedTube([
        [scepterX, statueBaseY - 0.02 * S, scepterZ],
        [scepterX, waistY + 0.36 * S * H, scepterZ - 0.04 * S],
        [scepterX, shoulderY - 0.04 * S, scepterZ - 0.02 * S]
    ], [0.055 * S, 0.062 * S, 0.058 * S], 10, 10), matBronze));
    const scepterCross = makeMesh('statue_scepter_crossbar', makeRoundedBox(0.36 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5), matBronze);
    scepterCross.position.set(scepterX, shoulderY - 0.16 * S, scepterZ - 0.02 * S);
    const scepterRing = makeMesh('statue_scepter_ankh_loop', new THREE.TorusGeometry(0.14 * S, 0.036 * S, 8, 16), matBronze);
    scepterRing.position.set(scepterX, shoulderY + 0.06 * S, scepterZ - 0.02 * S);
    const scepterGem = makeMesh('statue_scepter_gem', new THREE.SphereGeometry(0.065 * S, 8, 6), matGlow, false);
    scepterGem.position.set(scepterX, shoulderY + 0.06 * S, scepterZ - 0.02 * S);
    animGroup.add(scepterShaft, scepterCross, scepterRing, scepterGem);

    // Sculpted Desert Jackal-Guardian Head, Nemes Headdress & Solar Crown
    const neck = makeMesh('statue_neck', makeLatheProfile([
        [0, 0], [L.rNeck * 1.18, 0], [L.rNeck, L.neckH], [0, L.neckH]
    ], 14), matStone);
    neck.position.set(0, shoulderY - 0.04 * S, 0);
    animGroup.add(neck);

    const headY = shoulderY + L.neckH * 0.72 + L.headH * 0.45;
    const headMesh = markNamedPart(makeMesh('statue_head_cranium', bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.11 * S, 2, 2.35, 0.90)), matStone));
    headMesh.position.set(0, headY, 0.02 * S);
    animGroup.add(headMesh);

    const snout = markNamedPart(makeMesh('statue_jackal_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S * H, 0.48 * S, 0.06 * S, 2, 2.4, 0.80)), matStone));
    snout.position.set(0, headY - 0.10 * S * H, 0.42 * S);
    snout.rotation.x = 0.08;
    const noseTip = makeMesh('statue_nose_tip', makeRoundedBox(0.16 * S, 0.12 * S, 0.10 * S, 0.04 * S, 1, 2.4), matBronze);
    noseTip.position.set(0, headY - 0.05 * S * H, 0.65 * S);
    animGroup.add(snout, noseTip);

    const eyeGeo = makeRoundedBox(0.14 * S, 0.075 * S, 0.06 * S, 0.02 * S, 1, 2.5);
    const browGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.09 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eye = makeMesh(`statue_eye_${tag}`, eyeGeo, matGlow, false);
        eye.position.set(sgn * 0.16 * S, headY + 0.07 * S * H, 0.35 * S);
        eye.rotation.z = sgn * 0.14;
        const brow = makeMesh(`statue_brow_${tag}`, browGeo, matBronze);
        brow.position.set(sgn * 0.16 * S, headY + 0.13 * S * H, 0.36 * S);
        brow.rotation.z = sgn * 0.14;
        animGroup.add(eye, brow);
    }
    eyeGeo.dispose(); browGeo.dispose();

    // Nemes Royal Headdress & Front Lappets
    const nemesCrown = markNamedPart(makeMesh('statue_nemes_hood', makeRoundedBox(L.headW + 0.42 * S, L.headH * 0.92, L.headD * 0.72, 0.10 * S, 2, 2.4, 0.86), matTrim));
    nemesCrown.position.set(0, headY + 0.02 * S, -0.10 * S);
    animGroup.add(nemesCrown);

    const nemesBand = makeMesh('statue_nemes_headband', makeRoundedBox(L.headW + 0.08 * S, 0.11 * S, L.headD + 0.06 * S, 0.03 * S, 2, 2.5), matBronze);
    nemesBand.position.set(0, headY + 0.24 * S * H, 0.02 * S);
    animGroup.add(nemesBand);

    const lappetGeo = makeRoundedBox(0.24 * S, 0.72 * S * H, 0.26 * S, 0.05 * S, 2, 2.4, 0.82);
    const lappetStripeGeo = makeRoundedBox(0.26 * S, 0.06 * S, 0.28 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lap = makeMesh(`statue_nemes_lappet_${tag}`, lappetGeo, matTrim);
        lap.position.set(sgn * 0.44 * S, shoulderY + 0.10 * S * H, 0.18 * S);
        lap.rotation.z = -sgn * 0.12;
        animGroup.add(lap);
        for (let st = 0; st < 2; st++) {
            const stripe = makeMesh(`statue_lappet_stripe_${tag}_${st + 1}`, lappetStripeGeo, matBronze);
            stripe.position.set(sgn * (0.44 - st * 0.02) * S, shoulderY + (0.22 - st * 0.22) * S * H, 0.18 * S);
            stripe.rotation.z = -sgn * 0.12;
            animGroup.add(stripe);
        }
    }
    lappetGeo.dispose(); lappetStripeGeo.dispose();

    // Tall Jackal Ears & Solar Disc Crown
    const earPts = [[-0.12 * S, 0], [0.12 * S, 0], [0.07 * S, L.earH * 0.72], [0, L.earH], [-0.08 * S, L.earH * 0.68]];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.14 * S, 0.025 * S, { cornerRadius: 0.02 * S }));
    const earInlayGeo = makeBeveledExtrude([[-0.06 * S, 0.08 * S], [0.06 * S, 0.08 * S], [0, L.earH * 0.76]], 0.06 * S, 0.01 * S, { cornerRadius: 0.01 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ear = markNamedPart(makeMesh(`statue_jackal_ear_${tag}`, earGeo, matStone));
        ear.position.set(sgn * 0.22 * S, headY + L.headH * 0.42, -0.06 * S);
        ear.rotation.set(-0.08, sgn * 0.16, -sgn * 0.10);
        const inlay = makeMesh(`statue_ear_inlay_${tag}`, earInlayGeo, matBronze);
        inlay.position.set(sgn * 0.22 * S, headY + L.headH * 0.42, -0.01 * S);
        inlay.rotation.set(-0.08, sgn * 0.16, -sgn * 0.10);
        animGroup.add(ear, inlay);
    }
    earGeo.dispose(); earInlayGeo.dispose();

    const crownBaseY = headY + L.headH * 0.48;
    const crownCrescent = makeMesh('statue_solar_horns', new THREE.TorusGeometry(L.rCrownOrb * 1.32, 0.042 * S, 8, 18, Math.PI * 1.15), matBronze);
    crownCrescent.position.set(0, crownBaseY + L.rCrownOrb * 1.15, 0.02 * S);
    crownCrescent.rotation.z = Math.PI * 0.925;
    const crownOrb = markNamedPart(makeMesh('statue_solar_crown_orb', new THREE.SphereGeometry(L.rCrownOrb, 14, 10), matGlow, false));
    crownOrb.position.set(0, crownBaseY + L.rCrownOrb * 1.25, 0.02 * S);
    const crownStem = makeMesh('statue_crown_stem', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBronze);
    crownStem.position.set(0, crownBaseY + 0.04 * S, 0.02 * S);
    animGroup.add(crownCrescent, crownOrb, crownStem);

    // ---- 3. Optional Flanking Braziers, Asymmetric Banner & Broken Obelisk ----
    if (hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.22 * S, 0.16 * S], [0.34 * S, 0.34 * S],
            [0.36 * S, 0.42 * S], [0.28 * S, 0.42 * S], [0.22 * S, 0.24 * S], [0, 0.22 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brazierGroup = new THREE.Group();
            brazierGroup.name = `statue_brazier_${tag}`;
            const bBase = makeMesh(`brazier_base_${tag}`, makeRoundedBox(0.52 * S, 0.14 * S, 0.52 * S, 0.03 * S, 1, 2.5), matStoneDark);
            bBase.position.set(0, 0.07 * S, 0);
            const bBowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze);
            bBowl.position.set(0, 0.34 * S, 0);
            const bEmber = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
            bEmber.position.set(0, 0.66 * S, 0);
            brazierGroup.add(bBase, bBowl, bEmber);
            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + 0.4;
                makeStrutBetween(`brazier_leg_${tag}_${li + 1}`,
                    [Math.cos(ang) * 0.20 * S, 0.10 * S, Math.sin(ang) * 0.20 * S],
                    [Math.cos(ang) * 0.14 * S, 0.42 * S, Math.sin(ang) * 0.14 * S],
                    0.032 * S, matBronze, { parent: brazierGroup, embed: 0.02 * S });
            }
            placeOnPlinth(brazierGroup, plinth, { xRatio: sgn * 0.78, zRatio: 0.78, margin: 0.16 * S, embed: 0.02 * S });
            animGroup.add(brazierGroup);
        }
        bowlGeo.dispose(); emberGeo.dispose();

        // Asymmetric Desert Banner on Left-Rear Plinth (+X, -Z)
        const bannerX = 1.48 * S, bannerZ = -1.42 * S;
        const bannerSocket = makeMesh('statue_banner_socket', makeRoundedBox(0.38 * S, 0.28 * S, 0.38 * S, 0.04 * S, 1, 2.5), matStoneDark);
        bannerSocket.position.set(bannerX, L.plinthH + 0.12 * S, bannerZ);
        const poleH = 3.25 * S * H;
        const bannerPole = markNamedPart(makeMesh('statue_banner_pole', makeTaperedTube([
            [bannerX, L.plinthH + 0.10 * S, bannerZ],
            [bannerX + 0.06 * S, L.plinthH + poleH, bannerZ - 0.04 * S]
        ], [0.052 * S, 0.036 * S], 8, 8), matBronze));
        const poleFinial = makeMesh('statue_banner_finial', new THREE.SphereGeometry(0.08 * S, 8, 6), matBronze);
        poleFinial.position.set(bannerX + 0.06 * S, L.plinthH + poleH + 0.04 * S, bannerZ - 0.04 * S);
        const crossArm = makeMesh('statue_banner_crossbar', makeRoundedBox(0.86 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBronze);
        crossArm.position.set(bannerX + 0.06 * S, L.plinthH + poleH - 0.18 * S, bannerZ - 0.04 * S);
        crossArm.rotation.y = 0.35;
        const clothGeo = makeSubdividedSheet(0.72 * S, 1.48 * S, 0.025 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.16 * S, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('statue_banner_cloth', clothGeo, matCloth));
        bannerCloth.receiveShadow = false;
        bannerCloth.position.set(bannerX + 0.06 * S, L.plinthH + poleH - 0.20 * S, bannerZ - 0.04 * S);
        bannerCloth.rotation.y = 0.35;
        animGroup.add(bannerSocket, bannerPole, poleFinial, crossArm, bannerCloth);
        clothGeo.dispose();

        // Asymmetric Tilted Mini-Obelisk on Right-Rear Plinth (-X, -Z)
        const obeliskGroup = new THREE.Group();
        obeliskGroup.name = 'statue_mini_obelisk';
        const obShaft = makeMesh('mini_obelisk_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 1.85 * S * H, 0.50 * S, 0.04 * S, 2, 2.5, 0.62)), matStone);
        obShaft.position.set(0, 0.925 * S * H, 0);
        const obCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.24 * S, 0.42 * S, 4)));
        obCapGeo.rotateY(Math.PI * 0.25);
        const obCap = makeMesh('mini_obelisk_cap', obCapGeo, matBronze);
        obCap.position.set(0, 1.85 * S * H + 0.18 * S, 0);
        obeliskGroup.add(obShaft, obCap);
        obeliskGroup.rotation.set(0.04, 0.18, 0.05);
        placeOnPlinth(obeliskGroup, plinth, { xRatio: -0.76, zRatio: -0.74, margin: 0.18 * S, embed: 0.04 * S });
        animGroup.add(obeliskGroup);
        obCapGeo.dispose();
    }

    // ---- 4. Optional Wind-Swept Sand Drifts, Boulders & Terracotta Urns ----
    if (hasSandDrifts) {
        const driftConfigs = [
            { r: 0.68 * S, sx: 1.85, sy: 0.36, sz: 1.35, x: -1.45 * S, z: 1.55 * S, ry: 0.4 },
            { r: 0.62 * S, sx: 1.70, sy: 0.32, sz: 1.25, x: 1.52 * S, z: 1.48 * S, ry: -0.35 },
            { r: 0.72 * S, sx: 1.95, sy: 0.40, sz: 1.40, x: -1.55 * S, z: -1.35 * S, ry: -0.5 },
            { r: 0.58 * S, sx: 1.60, sy: 0.34, sz: 1.20, x: 1.40 * S, z: -1.55 * S, ry: 0.65 }
        ];
        for (let di = 0; di < driftConfigs.length; di++) {
            const dc = driftConfigs[di];
            const dGeo = makeSmoothBlob(dc.r, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: dc.sx, scaleY: dc.sy, scaleZ: dc.sz, seed: 17 + di * 13 });
            const drift = makeMesh(`statue_sand_drift_${di + 1}`, dGeo, matSand);
            drift.position.set(dc.x, dc.r * dc.sy * 0.92, dc.z);
            drift.rotation.y = dc.ry;
            animGroup.add(drift);
            dGeo.dispose();
        }

        const rockConfigs = [
            { r: 0.30 * S, x: -1.78 * S, z: 0.35 * S, ry: 0.5 },
            { r: 0.24 * S, x: 1.82 * S, z: -0.25 * S, ry: -0.8 },
            { r: 0.22 * S, x: -0.92 * S, z: -1.84 * S, ry: 1.2 }
        ];
        for (let ri = 0; ri < rockConfigs.length; ri++) {
            const rc = rockConfigs[ri];
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rc.r, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1, seed: 41 + ri * 19 })));
            const rock = makeMesh(`statue_desert_rock_${ri + 1}`, rGeo, matStoneDark);
            rock.position.set(rc.x, rc.r * 0.72, rc.z);
            rock.rotation.set((rand() - 0.5) * 0.12, rc.ry, (rand() - 0.5) * 0.12);
            animGroup.add(rock);
            rGeo.dispose();
        }

        const urnGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.18 * S], [0.16 * S, 0.34 * S],
            [0.09 * S, 0.44 * S], [0.12 * S, 0.50 * S], [0.09 * S, 0.50 * S], [0, 0.46 * S]
        ], 12);
        const urn1 = makeMesh('statue_offering_urn_1', urnGeo, matClay);
        urn1.position.set(-1.12 * S, L.plinthH - 0.01 * S, 1.38 * S);
        urn1.rotation.z = 0.04;
        const urn2 = makeMesh('statue_offering_urn_2', urnGeo, matClay);
        urn2.scale.set(0.78, 0.76, 0.78);
        urn2.position.set(-0.82 * S, L.plinthH - 0.01 * S, 1.56 * S);
        urn2.rotation.x = -0.05;
        animGroup.add(urn1, urn2);
        urnGeo.dispose();
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownBaseY + L.rCrownOrb * 2.35, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinth, tier2, pedestal], { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([robeMesh, torsoMesh, headMesh, backPillar], { name: 'col_statue_figure', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}