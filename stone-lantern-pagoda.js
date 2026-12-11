// Asset: stone_lantern_pagoda | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Multi-tiered Japanese granite tōrō pagoda lantern on a Zen diorama plinth with washi glow & shrine accents.

export const meta = {
    id: 'stone_lantern_pagoda',
    name: 'Stone Lantern Pagoda',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['lantern', 'pagoda', 'toro', 'shrine', 'garden', 'feudal_japan', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_granite', options: ['moss_granite', 'basalt_vermilion', 'sandstone_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pagodaTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasGardenAccents: { type: 'boolean', group: 'structure', default: true },
        lanternWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moss Granite Toro',
            values: { colorway: 'moss_granite', accentColor: '', pagodaTiers: 2, hasGardenAccents: true, lanternWidth: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single-Tier Shrine Lantern',
            values: { colorway: 'moss_granite', accentColor: '', pagodaTiers: 1, hasGardenAccents: false, lanternWidth: 0.85, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 3-Tier Basalt Pagoda',
            values: { colorway: 'basalt_vermilion', accentColor: '', pagodaTiers: 3, hasGardenAccents: true, lanternWidth: 1.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Washi Glow',
            values: { colorway: 'basalt_vermilion', accentColor: '#FF9E2C', pagodaTiers: 2, hasGardenAccents: true, lanternWidth: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slender Sandstone Spire',
            values: { colorway: 'sandstone_jade', accentColor: '#42E8B5', pagodaTiers: 3, hasGardenAccents: false, lanternWidth: 0.9, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['torii_shrine_gate', 'zen_stone_garden_bridge', 'feudal_tea_house', 'bamboo_water_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_granite', 'basalt_vermilion', 'sandstone_jade'], 'moss_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pagodaTiers = clampInt(options.pagodaTiers, 1, 3, 2);
    const hasGardenAccents = options.hasGardenAccents !== undefined ? Boolean(options.hasGardenAccents) : true;
    const lanternWidth = clamp(options.lanternWidth, 0.85, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pagodaTiers, hasGardenAccents, lanternWidth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_granite: {
            stone: '#8B9198', stoneDark: '#5A616A', moss: '#4E8C46',
            wood: '#6E4726', bamboo: '#7C9654', bronze: '#9E7B42',
            rope: '#C4A56E', paper: '#F5EFE2', water: '#58A8B8', glow: '#FF9E2C'
        },
        basalt_vermilion: {
            stone: '#646B74', stoneDark: '#3E444D', moss: '#3F7844',
            wood: '#A8382B', bamboo: '#6D854C', bronze: '#C79642',
            rope: '#C9AD78', paper: '#FAF2E6', water: '#4C98AD', glow: '#FF9624'
        },
        sandstone_jade: {
            stone: '#B8A88E', stoneDark: '#7C705E', moss: '#428A68',
            wood: '#5E4229', bamboo: '#6A9462', bronze: '#6EA38C',
            rope: '#D4BC8A', paper: '#F7F3E8', water: '#4AB8A8', glow: '#FFC252'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = lanternWidth * S;
    const L = strictLayout({
        S, W, pagodaTiers, hasGardenAccents,
        plinthW: 2.15 * W, plinthH: 0.22 * S, plinthD: 2.15 * W,
        stepW: 1.48 * W, stepH: 0.11 * S,
        kisoH: 0.28 * S, rKiso: 0.56 * W,
        saoH: 0.78 * S, rShaft: 0.25 * W,
        chudaiW: 0.94 * W, chudaiH: 0.24 * S,
        hibukuroH: 0.68 * S, coreW: 0.54 * W, pillarW: 0.11 * W,
        architraveH: 0.10 * S,
        rRoofBase: 1.02 * W, roofHBase: 0.56 * S, upperDrumH: 0.36 * S,
        hojuH: 0.42 * S, rHoju: 0.16 * W
    });

    const weatheringSafe = roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle';
    const matStone = makeMat('mat_pagoda_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatheringSafe, aoMode: 'warm'
    });
    const matStoneDark = makeMat('mat_pagoda_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, weathering: weatheringSafe, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_pagoda_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matWood = makeMat('mat_pagoda_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matBamboo = makeMat('mat_pagoda_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.66, metalness: 0.02, aoMode: 'warm'
    });
    const matBronze = makeMat('mat_pagoda_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRope = makeMat('mat_pagoda_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPaper = makeMat('mat_pagoda_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.62, metalness: 0.02
    });
    const matWater = makeMat('mat_pagoda_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12
    });
    const matGlow = makeMat('mat_pagoda_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pagoda_stone) matByName.mat_pagoda_stone.color.set(p.stone);
        if (matByName.mat_pagoda_stone_dark) matByName.mat_pagoda_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pagoda_moss) matByName.mat_pagoda_moss.color.set(p.moss);
        if (matByName.mat_pagoda_wood) matByName.mat_pagoda_wood.color.set(p.wood);
        if (matByName.mat_pagoda_bamboo) matByName.mat_pagoda_bamboo.color.set(p.bamboo);
        if (matByName.mat_pagoda_bronze) matByName.mat_pagoda_bronze.color.set(p.bronze);
        if (matByName.mat_pagoda_rope) matByName.mat_pagoda_rope.color.set(p.rope);
        if (matByName.mat_pagoda_paper) matByName.mat_pagoda_paper.color.set(p.paper);
        if (matByName.mat_pagoda_water) matByName.mat_pagoda_water.color.set(p.water);
        if (matByName.mat_pagoda_glow) {
            matByName.mat_pagoda_glow.color.set(g);
            setDayEmissive(matByName.mat_pagoda_glow, g, 0.22);
            setNightEmissive(matByName.mat_pagoda_glow, g, 1.55);
        }
    });

    const towerNodes = [];

    const plinth = markNamedPart(makeMesh(
        'lantern_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.35, 0.94)),
        matStoneDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthStep = markNamedPart(makeMesh(
        'lantern_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.04 * S, 2, 2.45, 0.92)),
        matStone
    ));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthStep);
    const stepTopY = L.plinthH + L.stepH - 0.02 * S;

    const kisoPts = [
        [0, 0],
        [L.rKiso, 0],
        [L.rKiso * 0.98, L.kisoH * 0.32],
        [L.rKiso * 0.84, L.kisoH * 0.44],
        [L.rKiso * 0.88, L.kisoH * 0.68],
        [L.rKiso * 0.66, L.kisoH * 0.92],
        [L.rKiso * 0.58, L.kisoH],
        [0, L.kisoH]
    ];
    const kiso = markNamedPart(makeMesh('lantern_kiso_base', bakeConvexEdgeHighlight(makeLatheProfile(kisoPts, lodSeg(8, 6))), matStone));
    kiso.position.set(0, stepTopY - 0.02 * S, 0);
    kiso.rotation.y = Math.PI / 8;
    animGroup.add(kiso);
    towerNodes.push(kiso);
    const kisoTopY = stepTopY + L.kisoH - 0.02 * S;

    const saoPts = [
        [0, 0],
        [L.rShaft * 1.12, 0],
        [L.rShaft * 1.02, L.saoH * 0.14],
        [L.rShaft * 0.92, L.saoH * 0.44],
        [L.rShaft * 1.08, L.saoH * 0.50],
        [L.rShaft * 0.92, L.saoH * 0.56],
        [L.rShaft * 0.98, L.saoH * 0.88],
        [L.rShaft * 1.14, L.saoH],
        [0, L.saoH]
    ];
    const sao = markNamedPart(makeMesh('lantern_sao_shaft', makeLatheProfile(saoPts, lodSeg(12, 8)), matStone));
    sao.position.set(0, kisoTopY - 0.025 * S, 0);
    animGroup.add(sao);
    towerNodes.push(sao);
    const saoTopY = kisoTopY + L.saoH - 0.025 * S;

    const waistRingPts = [
        [0, 0],
        [L.rShaft * 1.16, 0],
        [L.rShaft * 1.22, 0.045 * S],
        [L.rShaft * 1.16, 0.09 * S],
        [0, 0.09 * S]
    ];
    const waistRing = makeMesh('lantern_sao_waist_ring', makeLatheProfile(waistRingPts, lodSeg(12, 8)), matStoneDark);
    waistRing.position.set(0, kisoTopY + L.saoH * 0.45, 0);
    animGroup.add(waistRing);

    const chudai = markNamedPart(makeMesh(
        'lantern_chudai_platform',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chudaiW * 0.84, L.chudaiH, L.chudaiW * 0.84, 0.04 * S, 2, 2.45, 1.18)),
        matStone
    ));
    chudai.position.set(0, saoTopY + L.chudaiH * 0.5 - 0.02 * S, 0);
    animGroup.add(chudai);
    towerNodes.push(chudai);
    const chudaiTopY = saoTopY + L.chudaiH - 0.02 * S;

    const chudaiCap = makeMesh(
        'lantern_chudai_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chudaiW + 0.05 * W, 0.08 * S, L.chudaiW + 0.05 * W, 0.025 * S, 2, 2.5)),
        matStoneDark
    );
    chudaiCap.position.set(0, chudaiTopY + 0.02 * S, 0);
    animGroup.add(chudaiCap);
    const hibukuroBaseY = chudaiTopY + 0.04 * S;

    const wadangMat = makeCanvasDecal('mat_pagoda_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: pal.paper
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22, clipCircle: true });

    const plaqueBox = makeMesh('lantern_front_plaque', makeRoundedBox(0.32 * W, 0.20 * S, L.chudaiW * 0.92, 0.02 * S, 1, 2.6), matStoneDark);
    plaqueBox.position.set(0, saoTopY + L.chudaiH * 0.5 - 0.02 * S, 0);
    animGroup.add(plaqueBox);
    mountSurfaceDecal('lantern_medallion_front', plaqueBox, wadangMat, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });
    mountSurfaceDecal('lantern_medallion_back', plaqueBox, wadangMat, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const hibukuroCenterY = hibukuroBaseY + L.hibukuroH * 0.5;
    const washiCore = markNamedPart(makeMesh(
        'lantern_hibukuro_core',
        makeRoundedBox(L.coreW, L.hibukuroH - 0.04 * S, L.coreW, 0.03 * S, 2, 2.5),
        matGlow,
        false
    ));
    washiCore.position.set(0, hibukuroCenterY, 0);
    animGroup.add(washiCore);
    towerNodes.push(washiCore);

    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.hibukuroH + 0.04 * S, L.pillarW, 0.022 * S, 2, 2.5));
    const pillarOff = L.coreW * 0.5 + L.pillarW * 0.28;
    let pIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            pIdx += 1;
            const pil = makeMesh(`lantern_pillar_${pIdx}`, pillarGeo, matStone);
            pil.position.set(sx * pillarOff, hibukuroCenterY, sz * pillarOff);
            animGroup.add(pil);
            towerNodes.push(pil);
        }
    }
    pillarGeo.dispose();

    const barHGeo = makeRoundedBox(L.coreW + 0.03 * W, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.6);
    const barVGeo = makeRoundedBox(0.036 * S, L.hibukuroH - 0.06 * S, 0.028 * S, 0.008 * S, 1, 2.6);
    const latticeOff = L.coreW * 0.5 + 0.014 * S;
    for (const [fi, angY] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
        const sn = Math.sin(angY);
        const cs = Math.cos(angY);
        const bv = makeMesh(`lantern_lattice_v_${fi}`, barVGeo, matWood);
        bv.position.set(sn * latticeOff, hibukuroCenterY, cs * latticeOff);
        bv.rotation.y = angY;
        animGroup.add(bv);
        for (const [hi, dy] of [[1, -0.11 * S], [2, 0.11 * S]]) {
            const bh = makeMesh(`lantern_lattice_h_${fi}_${hi}`, barHGeo, matWood);
            bh.position.set(sn * (latticeOff + 0.008 * S), hibukuroCenterY + dy, cs * (latticeOff + 0.008 * S));
            bh.rotation.y = angY;
            animGroup.add(bh);
        }
    }
    barHGeo.dispose();
    barVGeo.dispose();

    const architrave = markNamedPart(makeMesh(
        'lantern_architrave',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chudaiW * 0.92, L.architraveH, L.chudaiW * 0.92, 0.025 * S, 2, 2.5)),
        matStoneDark
    ));
    architrave.position.set(0, hibukuroBaseY + L.hibukuroH + L.architraveH * 0.5 - 0.015 * S, 0);
    animGroup.add(architrave);
    towerNodes.push(architrave);

    let tierBaseY = hibukuroBaseY + L.hibukuroH + L.architraveH - 0.025 * S;
    const diag = Math.SQRT1_2;

    for (let t = 0; t < L.pagodaTiers; t++) {
        const ts = Math.pow(0.77, t);
        if (t > 0) {
            const drumH = L.upperDrumH * ts;
            const drumW = L.coreW * 0.96 * ts;
            const drum = markNamedPart(makeMesh(
                `lantern_tier_drum_${t + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(drumW, drumH, drumW, 0.03 * S, 2, 2.45, 0.92)),
                matStone
            ));
            drum.position.set(0, tierBaseY + drumH * 0.5 - 0.02 * S, 0);
            animGroup.add(drum);
            towerNodes.push(drum);

            const slitGeo = makeRoundedBox(drumW * 0.34, drumH * 0.44, 0.026 * S, 0.008 * S, 1, 2.6);
            const slitOff = drumW * 0.5 * 0.96 + 0.008 * S;
            for (const [si, ry] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
                const slit = makeMesh(`lantern_tier_slit_${t + 1}_${si}`, slitGeo, matGlow, false);
                slit.position.set(Math.sin(ry) * slitOff, tierBaseY + drumH * 0.48 - 0.02 * S, Math.cos(ry) * slitOff);
                slit.rotation.y = ry;
                animGroup.add(slit);
            }
            slitGeo.dispose();
            tierBaseY += drumH - 0.03 * S;
        }

        const rEave = L.rRoofBase * ts;
        const hRoof = L.roofHBase * ts;
        const bracketW = rEave * 0.72;
        const bracket = makeMesh(
            `lantern_kasa_bracket_${t + 1}`,
            makeRoundedBox(bracketW, 0.075 * S * ts, bracketW, 0.02 * S, 1, 2.5),
            matWood
        );
        bracket.position.set(0, tierBaseY + 0.02 * S * ts, 0);
        animGroup.add(bracket);

        const kasaPts = [
            [0, 0],
            [rEave * 0.52, 0],
            [rEave * 0.90, 0.025 * S * ts],
            [rEave, 0.11 * S * ts],
            [rEave * 0.95, 0.16 * S * ts],
            [rEave * 0.72, hRoof * 0.36],
            [rEave * 0.45, hRoof * 0.68],
            [rEave * 0.22, hRoof * 0.93],
            [rEave * 0.15, hRoof],
            [0, hRoof]
        ];
        const kasaRoof = markNamedPart(makeMesh(
            `lantern_kasa_roof_${t + 1}`,
            bakeConvexEdgeHighlight(makeLatheProfile(kasaPts, 4)),
            matStone
        ));
        kasaRoof.position.set(0, tierBaseY + 0.01 * S, 0);
        kasaRoof.rotation.y = Math.PI * 0.25;
        animGroup.add(kasaRoof);
        towerNodes.push(kasaRoof);

        const warabiteGeo = makeRoundedBox(0.085 * W * ts, 0.105 * S * ts, 0.085 * W * ts, 0.028 * S * ts, 2, 2.2);
        let cIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cIdx += 1;
                const cx = sx * diag;
                const cz = sz * diag;
                makeStrutBetween(
                    `lantern_hip_rib_${t + 1}_${cIdx}`,
                    [cx * rEave * 0.17, tierBaseY + hRoof * 0.94 + 0.015 * S, cz * rEave * 0.17],
                    [cx * rEave * 0.95, tierBaseY + 0.155 * S * ts + 0.015 * S, cz * rEave * 0.95],
                    [0.026 * S * ts, 0.036 * S * ts],
                    matStoneDark,
                    { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
                );

                const wScroll = makeMesh(`lantern_warabite_${t + 1}_${cIdx}`, warabiteGeo, matStoneDark);
                wScroll.position.set(cx * rEave * 0.94, tierBaseY + 0.17 * S * ts, cz * rEave * 0.94);
                wScroll.rotation.y = Math.atan2(cx, cz);
                wScroll.rotation.x = -0.25;
                animGroup.add(wScroll);

                if (t === 0 && L.hasGardenAccents) {
                    const bellX = cx * rEave * 0.86;
                    const bellZ = cz * rEave * 0.86;
                    const eaveBotY = tierBaseY + 0.04 * S;
                    makeStrutBetween(
                        `wind_bell_chain_${cIdx}`,
                        [bellX, eaveBotY, bellZ],
                        [bellX, eaveBotY - 0.13 * S, bellZ],
                        0.008 * S,
                        matBronze,
                        { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
                    );
                    const bellPts = [
                        [0, 0],
                        [0.052 * S, 0],
                        [0.042 * S, 0.065 * S],
                        [0.028 * S, 0.105 * S],
                        [0, 0.115 * S]
                    ];
                    const bell = makeMesh(`wind_bell_${cIdx}`, makeLatheProfile(bellPts, lodSeg(10, 8)), matBronze);
                    bell.position.set(bellX, eaveBotY - 0.23 * S, bellZ);
                    animGroup.add(bell);
                }
            }
        }
        warabiteGeo.dispose();

        tierBaseY += hRoof - 0.02 * S;
    }

    const ukebanaPts = [
        [0, 0],
        [L.rHoju * 1.15, 0],
        [L.rHoju * 1.42, 0.05 * S],
        [L.rHoju * 1.28, 0.095 * S],
        [L.rHoju * 0.85, 0.095 * S],
        [0, 0.095 * S]
    ];
    const ukebana = markNamedPart(makeMesh('lantern_ukebana_saucer', makeLatheProfile(ukebanaPts, lodSeg(12, 8)), matStoneDark));
    ukebana.position.set(0, tierBaseY - 0.015 * S, 0);
    animGroup.add(ukebana);
    towerNodes.push(ukebana);

    const finialCollarPts = [
        [0, 0],
        [L.rHoju * 0.92, 0],
        [L.rHoju * 0.96, 0.04 * S],
        [L.rHoju * 0.86, 0.065 * S],
        [0, 0.065 * S]
    ];
    const finialCollar = makeMesh('lantern_finial_collar', makeLatheProfile(finialCollarPts, lodSeg(12, 8)), matBronze);
    finialCollar.position.set(0, tierBaseY + 0.065 * S, 0);
    animGroup.add(finialCollar);

    const hojuPts = [
        [0, 0],
        [L.rHoju * 0.82, 0],
        [L.rHoju * 1.06, L.hojuH * 0.28],
        [L.rHoju * 0.92, L.hojuH * 0.54],
        [L.rHoju * 0.42, L.hojuH * 0.78],
        [L.rHoju * 0.14, L.hojuH * 0.94],
        [0, L.hojuH]
    ];
    const hoju = markNamedPart(makeMesh('lantern_hoju_finial', makeLatheProfile(hojuPts, lodSeg(14, 10)), matStone));
    hoju.position.set(0, tierBaseY + 0.105 * S, 0);
    animGroup.add(hoju);
    towerNodes.push(hoju);
    const finialTopY = tierBaseY + 0.105 * S + L.hojuH;

    if (L.hasGardenAccents) {
        const maxOffX = L.plinthW * 0.5 - 0.34 * W;
        const maxOffZ = L.plinthD * 0.5 - 0.34 * W;

        const rBasin = 0.24 * W;
        const basinX = -maxOffX * 0.86;
        const basinZ = maxOffZ * 0.84;
        const basinPts = [
            [0, 0],
            [rBasin * 0.82, 0],
            [rBasin, 0.11 * S],
            [rBasin * 0.94, 0.24 * S],
            [rBasin * 0.70, 0.24 * S],
            [rBasin * 0.64, 0.16 * S],
            [0, 0.16 * S]
        ];
        const basin = markNamedPart(makeMesh('garden_tsukubai_basin', makeLatheProfile(basinPts, lodSeg(12, 8)), matStone));
        basin.position.set(basinX, L.plinthH - 0.02 * S, basinZ);
        animGroup.add(basin);

        const waterPts = [
            [0, 0],
            [rBasin * 0.66, 0],
            [rBasin * 0.66, 0.025 * S],
            [0, 0.025 * S]
        ];
        const basinWater = makeMesh('garden_tsukubai_water', makeLatheProfile(waterPts, lodSeg(12, 8)), matWater, false);
        basinWater.position.set(basinX, L.plinthH + 0.175 * S, basinZ);
        animGroup.add(basinWater);

        const postX = basinX - 0.14 * W;
        const postZ = basinZ - 0.24 * W;
        makeStrutBetween(
            'garden_bamboo_post',
            [postX, L.plinthH - 0.02 * S, postZ],
            [postX, L.plinthH + 0.52 * S, postZ],
            0.036 * S,
            matBamboo,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            'garden_bamboo_spout',
            [postX, L.plinthH + 0.44 * S, postZ],
            [basinX, L.plinthH + 0.34 * S, basinZ - 0.04 * W],
            0.024 * S,
            matBamboo,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
        );

        const mossSpecs = [
            [1, maxOffX * 0.82, maxOffZ * 0.78, 0.24 * W, 1.25, 0.62, 1.10],
            [2, maxOffX * 0.72, -maxOffZ * 0.76, 0.26 * W, 1.18, 0.68, 1.16],
            [3, -maxOffX * 0.78, -maxOffZ * 0.74, 0.20 * W, 1.20, 0.58, 1.05]
        ];
        for (const [mi, mx, mz, mr, sx, sy, sz] of mossSpecs) {
            const moss = makeMesh(
                `garden_moss_mound_${mi}`,
                makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + mi * 7 }),
                matMoss
            );
            moss.position.set(mx, L.plinthH + mr * sy * 0.42, mz);
            moss.rotation.y = (rand() - 0.5) * 0.6;
            animGroup.add(moss);
        }

        const rockSpecs = [
            [1, maxOffX * 0.58, -maxOffZ * 0.58, 0.17 * W],
            [2, -maxOffX * 0.56, -maxOffZ * 0.64, 0.14 * W]
        ];
        for (const [ri, rx, rz, rr] of rockSpecs) {
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rr, {
                wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 80 + ri * 11
            })));
            const rock = makeMesh(`garden_zen_rock_${ri}`, rockGeo, matStoneDark);
            rock.position.set(rx, L.plinthH + rr * 0.46, rz);
            rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(rock);
        }

        const rRope = L.rShaft * 1.14 + 0.028 * S;
        const ropePts = [];
        const ropeSegs = 16;
        for (let i = 0; i < ropeSegs; i++) {
            const a = (i / ropeSegs) * Math.PI * 2;
            ropePts.push([Math.sin(a) * rRope, kisoTopY + L.saoH * 0.64 + Math.sin(a * 2) * 0.012 * S, Math.cos(a) * rRope]);
        }
        const rope = markNamedPart(makeMesh(
            'shimenawa_rope',
            makeTaperedTube(ropePts, 0.036 * S, { closed: true, tubularSeg: 24, radialSeg: 8 }),
            matRope
        ));
        animGroup.add(rope);

        const shidePts = [
            [-0.025 * S, 0], [0.025 * S, 0], [0.025 * S, -0.055 * S],
            [0.055 * S, -0.055 * S], [0.055 * S, -0.115 * S],
            [0.015 * S, -0.115 * S], [0.015 * S, -0.185 * S],
            [-0.028 * S, -0.185 * S], [-0.028 * S, -0.105 * S],
            [-0.005 * S, -0.105 * S], [-0.005 * S, -0.055 * S],
            [-0.025 * S, -0.055 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.010 * S, 0.002 * S, { cornerRadius: 0.002 * S });
        for (const [si, angDeg] of [[1, -28], [2, 0], [3, 28]]) {
            const rad = (angDeg * Math.PI) / 180;
            const shide = makeMesh(`shide_talisman_${si}`, shideGeo, matPaper);
            shide.position.set(
                Math.sin(rad) * (rRope + 0.026 * S),
                kisoTopY + L.saoH * 0.62,
                Math.cos(rad) * (rRope + 0.026 * S)
            );
            shide.rotation.y = rad;
            shide.rotation.x = 0.08;
            animGroup.add(shide);
        }
        shideGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, finialTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, hibukuroCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, plinthStep], { name: 'col_lantern_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodes, { name: 'col_lantern_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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