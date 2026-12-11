// Asset: atlantis_glowing_arch | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure | Rig: static_diorama | Vinyl-Chibi Miniature Diorama
// Passable glowing Atlantean archway with fluted pillars, coral outcrop, lantern & crystal crown

export const meta = {
    id: 'atlantis_glowing_arch',
    name: 'Atlantis Glowing Arch',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'portal_archway', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['atlantis', 'arch', 'underwater', 'ruins', 'glowing', 'portal', 'coral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_marble', options: ['abyssal_marble', 'jade_coral', 'orichalcum_deep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        archHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.2, step: 0.3 },
        hasCrystalCrownAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Marble Arch',
            values: { colorway: 'abyssal_marble', accentColor: '', archSpan: 4.4, archHeight: 5.2, hasCrystalCrownAndBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sunken Shrine Gate',
            values: { colorway: 'jade_coral', accentColor: '', archSpan: 3.8, archHeight: 4.4, hasCrystalCrownAndBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Portal',
            values: { colorway: 'orichalcum_deep', accentColor: '', archSpan: 5.2, archHeight: 6.2, hasCrystalCrownAndBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'abyssal_marble', accentColor: '#00E5FF', archSpan: 4.6, archHeight: 5.5, hasCrystalCrownAndBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Weathered Ruin Span',
            values: { colorway: 'orichalcum_deep', accentColor: '#FF3B6B', archSpan: 4.8, archHeight: 5.0, hasCrystalCrownAndBraziers: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['atlantis_trident_shrine', 'bioluminescent_coral_reef', 'sunken_amphora_cluster', 'abyssal_guardian_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_marble', 'jade_coral', 'orichalcum_deep'], 'abyssal_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.8, 5.2, 4.4);
    const archHeight = clamp(options.archHeight, 4.4, 6.2, 5.2);
    const hasCrystalCrownAndBraziers = options.hasCrystalCrownAndBraziers !== undefined ? Boolean(options.hasCrystalCrownAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasCrystalCrownAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_marble: { stone: '#DCE7EA', darkStone: '#536A78', sand: '#C8B99B', brass: '#D4A24C', coral: '#E86A7A', kelp: '#2E7D67', glow: '#00E5FF' },
        jade_coral: { stone: '#C2DDD4', darkStone: '#3E5F5C', sand: '#C2B89A', brass: '#C89B4B', coral: '#FF7D5C', kelp: '#266B54', glow: '#3CF5C8' },
        orichalcum_deep: { stone: '#7C8B99', darkStone: '#384352', sand: '#A89B84', brass: '#E29E44', coral: '#C8527B', kelp: '#2A6358', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rInner = Math.max(1.05 * S, (archSpan * 0.5 - 0.58) * S);
    const archThick = 0.72 * S;
    const rOuter = rInner + archThick;
    const plinthH = 0.28 * S;
    const daisH = 0.24 * S;
    const deckY = plinthH + daisH - 0.02 * S;
    const pedH = 0.64 * S;
    const capH = 0.42 * S;
    const springY = Math.max(deckY + pedH + 1.55 * S, archHeight * S - rOuter);
    const colH = Math.max(1.25 * S, springY - (deckY + pedH) - capH);

    const L = strictLayout({
        S,
        plinthW: (archSpan + 2.5) * S,
        plinthH,
        plinthD: 3.5 * S,
        daisW: (archSpan + 1.5) * S,
        daisH,
        daisD: 2.55 * S,
        deckY,
        pillarX: (rInner + archThick * 0.5),
        pedW: 1.18 * S,
        pedH,
        colW: 0.86 * S,
        colH,
        capW: 1.12 * S,
        capH,
        springY,
        rInner,
        rOuter,
        archThick,
        archDepth: 0.88 * S,
        archCrownY: springY + rOuter,
        archInnerTopY: springY + rInner,
        smooth: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_atl_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: 'subtle', aoMode: 'cool'
    });
    const matDarkStone = makeMat('mat_atl_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04, weathering: 'subtle', aoMode: 'cool'
    });
    const matSand = makeMat('mat_atl_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.01, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_atl_orichalcum', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matCoral = makeMat('mat_atl_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matKelp = makeMat('mat_atl_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_atl_glass', 'glass_clear', {
        color: '#9FE8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_atl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.86, 1.14] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atl_stone) matByName.mat_atl_stone.color.set(p.stone);
        if (matByName.mat_atl_dark_stone) matByName.mat_atl_dark_stone.color.set(p.darkStone);
        if (matByName.mat_atl_sand) matByName.mat_atl_sand.color.set(p.sand);
        if (matByName.mat_atl_orichalcum) matByName.mat_atl_orichalcum.color.set(p.brass);
        if (matByName.mat_atl_coral) matByName.mat_atl_coral.color.set(p.coral);
        if (matByName.mat_atl_kelp) matByName.mat_atl_kelp.color.set(p.kelp);
        if (matByName.mat_atl_glow) {
            matByName.mat_atl_glow.color.set(g);
            setDayEmissive(matByName.mat_atl_glow, g, 0.42);
            setNightEmissive(matByName.mat_atl_glow, g, 1.65);
        }
    });

    // 1. Stepped seabed plinth, dais & illuminated passage tiles
    const plinth = markNamedPart(makeMesh('atlantis_seabed_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, L.smooth), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dais = markNamedPart(makeMesh('atlantis_stone_dais', makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.08 * S, 2, L.smooth, 0.96), matDarkStone));
    dais.position.set(0, L.plinthH + L.daisH * 0.5 - 0.02 * S, 0);
    animGroup.add(dais);

    const stepW = Math.min(L.rInner * 1.72, L.daisW - 1.2 * S);
    const stepGeo = makeRoundedBox(stepW, 0.14 * S, 0.44 * S, 0.04 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const step = makeMesh(`atlantis_entry_step_${sz > 0 ? 'f' : 'b'}`, stepGeo, matStone);
        step.position.set(0, L.plinthH + 0.06 * S, sz * (L.daisD * 0.5 + 0.16 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    const walkway = makeMesh('atlantis_passage_slab', makeRoundedBox(stepW * 0.92, 0.06 * S, L.daisD - 0.16 * S, 0.02 * S, 1, 2.5), matStone);
    walkway.position.set(0, L.deckY + 0.02 * S, 0);
    animGroup.add(walkway);

    const inlayGeo = makeRoundedBox(0.08 * S, 0.025 * S, L.daisD - 0.42 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`atlantis_floor_rune_strip_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matGlow, false);
        strip.position.set(sx * (stepW * 0.34), L.deckY + 0.052 * S, 0);
        animGroup.add(strip);
    }
    inlayGeo.dispose();

    // 2. Twin Fluted Atlantean Pillars with Front & Back Recessed Rune Niches
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.07 * S, 2, 2.45, 0.92));
    const pedTrimGeo = makeRoundedBox(L.pedW + 0.12 * S, 0.12 * S, L.pedW + 0.12 * S, 0.03 * S, 2, 2.5);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH + 0.08 * S, L.colW, 0.09 * S, 2, 2.35, 0.90));
    const collarGeo = makeRoundedBox(L.colW + 0.14 * S, 0.14 * S, L.colW + 0.14 * S, 0.04 * S, 2, 2.5);
    const capLowGeo = makeRoundedBox(L.capW * 0.92, L.capH * 0.52, L.capW * 0.92, 0.05 * S, 2, 2.4, 1.08);
    const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH * 0.56, L.capW, 0.06 * S, 2, 2.45));
    const nicheGeo = makeRecessedPanel(0.36 * S, L.colH * 0.64, 0.14 * S, 0.06 * S, 0.08 * S, 0.016 * S);
    const conduitGeo = makeRoundedBox(0.11 * S, L.colH * 0.52, 0.05 * S, 0.02 * S, 1, 2.5);
    const fluteGeo = makeRoundedBox(0.10 * S, L.colH * 0.88, 0.10 * S, 0.025 * S, 1, 2.5);
    const voluteGeo = makeLatheProfile([
        [0, -0.14 * S], [0.16 * S, -0.14 * S], [0.18 * S, -0.07 * S],
        [0.14 * S, 0], [0.18 * S, 0.07 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 14, null, 35);
    voluteGeo.rotateX(Math.PI * 0.5);

    const pillarMeshes = [];
    const pedBaseY = L.deckY - 0.02 * S;
    const colBaseY = pedBaseY + L.pedH;
    const capBaseY = colBaseY + L.colH;

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarX;

        const ped = markNamedPart(makeMesh(`atlantis_pedestal_${side}`, pedGeo, matDarkStone));
        ped.position.set(px, pedBaseY + L.pedH * 0.5, 0);
        animGroup.add(ped);

        const pedCap = makeMesh(`atlantis_pedestal_trim_${side}`, pedTrimGeo, matBrass);
        pedCap.position.set(px, pedBaseY + L.pedH - 0.04 * S, 0);
        animGroup.add(pedCap);

        const col = markNamedPart(makeMesh(`atlantis_pillar_${side}`, colGeo, matStone));
        col.position.set(px, colBaseY + L.colH * 0.5, 0);
        animGroup.add(col);
        pillarMeshes.push(col);

        const midCollar = makeMesh(`atlantis_pillar_collar_${side}`, collarGeo, matBrass);
        midCollar.position.set(px, colBaseY + L.colH * 0.5, 0);
        animGroup.add(midCollar);

        // Front (+Z) and back (-Z) recessed glowing rune channels
        for (const sz of [-1, 1]) {
            const zFace = sz * (L.colW * 0.45 + 0.03 * S);
            const niche = makeMesh(`atlantis_rune_niche_${side}_${sz > 0 ? 'f' : 'b'}`, nicheGeo, matDarkStone);
            niche.position.set(px, colBaseY + L.colH * 0.5, zFace);
            if (sz < 0) niche.rotation.y = Math.PI;
            animGroup.add(niche);

            const conduit = makeMesh(`atlantis_rune_glow_${side}_${sz > 0 ? 'f' : 'b'}`, conduitGeo, matGlow, false);
            conduit.position.set(px, colBaseY + L.colH * 0.5, zFace + sz * 0.015 * S);
            animGroup.add(conduit);
        }

        // Corner brass flutes
        for (const fx of [-1, 1]) {
            for (const fz of [-1, 1]) {
                const fl = makeMesh(`atlantis_flute_${side}_${fx > 0 ? 'o' : 'i'}_${fz > 0 ? 'f' : 'b'}`, fluteGeo, matBrass);
                fl.position.set(px + fx * (L.colW * 0.43), colBaseY + L.colH * 0.5, fz * (L.colW * 0.43));
                animGroup.add(fl);
            }
        }

        // Tiered Atlantean capital + side volutes
        const capLow = makeMesh(`atlantis_capital_low_${side}`, capLowGeo, matDarkStone);
        capLow.position.set(px, capBaseY + L.capH * 0.24, 0);
        const capTop = markNamedPart(makeMesh(`atlantis_capital_top_${side}`, capTopGeo, matStone));
        capTop.position.set(px, capBaseY + L.capH * 0.72, 0);
        animGroup.add(capLow, capTop);

        const volOut = makeMesh(`atlantis_volute_${side}`, voluteGeo, matBrass);
        volOut.position.set(px + sgn * (L.capW * 0.48), capBaseY + L.capH * 0.62, 0);
        animGroup.add(volOut);
    }
    pedGeo.dispose(); pedTrimGeo.dispose(); colGeo.dispose(); collarGeo.dispose();
    capLowGeo.dispose(); capTopGeo.dispose(); nicheGeo.dispose(); conduitGeo.dispose();
    fluteGeo.dispose(); voluteGeo.dispose();

    // 3. Grand Sculpted Atlantean Arch Span, Glowing Intrados & Keystone Medallion
    const archPts = [];
    const arcSegs = 20;
    for (let i = 0; i <= arcSegs; i++) {
        const a = Math.PI - (i / arcSegs) * Math.PI;
        archPts.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
    }
    for (let i = arcSegs; i >= 0; i--) {
        const a = Math.PI - (i / arcSegs) * Math.PI;
        archPts.push([Math.cos(a) * L.rInner, Math.sin(a) * L.rInner]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archDepth, 0.055 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }));
    const archMesh = markNamedPart(makeMesh('atlantis_arch_span', archGeo, matStone));
    archMesh.position.set(0, L.springY - 0.05 * S, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    // Glowing bioluminescent inner archivolt & brass outer molding
    const innerPts = [];
    const outerPts = [];
    for (let i = 0; i <= 18; i++) {
        const a = Math.PI * (0.03 + 0.94 * (i / 18));
        innerPts.push([Math.cos(a) * (L.rInner + 0.03 * S), L.springY - 0.05 * S + Math.sin(a) * (L.rInner + 0.03 * S), 0]);
        outerPts.push([Math.cos(a) * (L.rOuter + 0.02 * S), L.springY - 0.05 * S + Math.sin(a) * (L.rOuter + 0.02 * S), 0]);
    }
    const glowArcGeo = makeTaperedTube(innerPts, 0.085 * S, 24, 10, { profile: 'd_trim', aspect: 1.8, normalHint: [0, 0, 1] });
    const glowArc = markNamedPart(makeMesh('atlantis_glow_archivolt', glowArcGeo, matGlow, false));
    animGroup.add(glowArc);
    glowArcGeo.dispose();

    const brassArcGeo = makeTaperedTube(outerPts, 0.095 * S, 24, 10, { profile: 'd_trim', aspect: 2.1, normalHint: [0, 0, 1] });
    const brassArc = makeMesh('atlantis_brass_extrados', brassArcGeo, matBrass);
    animGroup.add(brassArc);
    brassArcGeo.dispose();

    // Sculpted voussoir blocks + grand central keystone with 512px Atlantis compass medallions
    const vousGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.archThick + 0.14 * S, L.archDepth + 0.14 * S, 0.04 * S, 2, 2.45));
    const rMid = (L.rInner + L.rOuter) * 0.5;
    for (let vi = 1; vi <= 6; vi++) {
        const a = Math.PI * (0.14 + 0.72 * ((vi - 1) / 5));
        if (Math.abs(a - Math.PI * 0.5) < 0.14) continue;
        const vBlock = makeMesh(`atlantis_voussoir_${vi}`, vousGeo, matDarkStone);
        vBlock.position.set(Math.cos(a) * rMid, L.springY - 0.05 * S + Math.sin(a) * rMid, 0);
        vBlock.rotation.z = a - Math.PI * 0.5;
        animGroup.add(vBlock);
    }
    vousGeo.dispose();

    const keystone = markNamedPart(makeMesh('atlantis_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, L.archThick + 0.34 * S, L.archDepth + 0.24 * S, 0.06 * S, 2, 2.45, 1.18)), matDarkStone));
    keystone.position.set(0, L.springY - 0.05 * S + rMid + 0.05 * S, 0);
    animGroup.add(keystone);

    const medalGeo = makeLatheProfile([
        [0, -0.05 * S], [0.27 * S, -0.05 * S], [0.29 * S, 0], [0.25 * S, 0.05 * S], [0, 0.05 * S]
    ], 18, null, 35);
    medalGeo.rotateX(Math.PI * 0.5);
    const matCompassDecal = makeCanvasDecal('mat_atl_keystone_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true });

    for (const sz of [-1, 1]) {
        const boss = makeMesh(`atlantis_keystone_boss_${sz > 0 ? 'f' : 'b'}`, medalGeo, matBrass);
        boss.position.set(0, keystone.position.y, sz * ((L.archDepth + 0.24 * S) * 0.5 + 0.02 * S));
        animGroup.add(boss);
        mountSurfaceDecal(`atlantis_compass_decal_${sz > 0 ? 'f' : 'b'}`, boss, matCompassDecal, [0.44 * S, 0.44 * S], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });
    }
    medalGeo.dispose();

    // 4. Hero Asymmetry: Left Coral-Stone Outcrop & Kelp vs Right Sunken Shard & Hanging Pearl Lantern
    const reefGeo = makeImplicitBlob([
        { op: 'add', a: [-0.28 * S, 0.16 * S, 0.10 * S], b: [0.30 * S, 0.58 * S, -0.10 * S], r: [0.34 * S, 0.22 * S] },
        { op: 'add', a: [0.10 * S, 0.20 * S, 0.24 * S], b: [0.24 * S, 0.88 * S, 0.08 * S], r: [0.26 * S, 0.15 * S] },
        { op: 'sub', pos: [0.02 * S, 0.42 * S, 0.20 * S], r: 0.14 * S }
    ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.025 * S, seed: 42 });
    const reefOutcrop = markNamedPart(makeMesh('atlantis_coral_outcrop_l', reefGeo, matDarkStone));
    reefOutcrop.position.set(L.pillarX + 0.62 * S, L.plinthH - 0.04 * S, 0.42 * S);
    animGroup.add(reefOutcrop);
    reefGeo.dispose();

    const coralBlobGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.95, seed: 11 });
    for (const [ci, cx, cy, cz, sc] of [
        [1, L.pillarX + 0.72 * S, L.plinthH + 0.56 * S, 0.52 * S, 1.0],
        [2, L.pillarX + 0.42 * S, L.plinthH + 0.34 * S, 0.86 * S, 0.76],
        [3, L.pillarX + 0.86 * S, L.plinthH + 0.24 * S, -0.35 * S, 0.85]
    ]) {
        const coral = makeMesh(`atlantis_coral_cluster_${ci}`, coralBlobGeo, matCoral);
        coral.position.set(cx, cy, cz);
        coral.scale.setScalar(sc);
        coral.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(coral);
    }
    coralBlobGeo.dispose();

    for (let ki = 0; ki < 3; ki++) {
        const kx = L.pillarX + (0.48 + ki * 0.18) * S;
        const kz = -0.58 * S - ki * 0.14 * S;
        const kh = (1.35 + ki * 0.35) * S;
        const kPts = [
            [kx, L.plinthH - 0.02 * S, kz],
            [kx + 0.12 * S * Math.sin(ki + 1), L.plinthH + kh * 0.35, kz + 0.08 * S],
            [kx - 0.10 * S * Math.cos(ki), L.plinthH + kh * 0.72, kz - 0.06 * S],
            [kx + 0.06 * S, L.plinthH + kh, kz + 0.04 * S]
        ];
        const kelpGeo = makeTaperedTube(kPts, [0.065 * S, 0.055 * S, 0.038 * S, 0.012 * S], 12, 6, { profile: 'ribbon', aspect: 0.32 });
        animGroup.add(makeMesh(`atlantis_kelp_frond_${ki + 1}`, kelpGeo, matKelp));
        kelpGeo.dispose();
    }

    // Right side (-X): leaning sunken Atlantean obelisk shard + chained pearl lantern
    const shard = markNamedPart(makeMesh('atlantis_sunken_shard_r', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 1.45 * S, 0.44 * S, 0.05 * S, 2, 2.5, 0.62)), matStone));
    shard.position.set(-(L.pillarX + 0.68 * S), L.plinthH + 0.58 * S, -0.46 * S);
    shard.rotation.set(0.08, 0.25, 0.16);
    animGroup.add(shard);

    const armY = colBaseY + L.colH * 0.74;
    const armX0 = -(L.pillarX + L.colW * 0.42);
    const armX1 = -(L.pillarX + L.colW * 0.42 + 0.68 * S);
    makeStrutBetween('atlantis_lantern_arm', [armX0, armY, 0.10 * S], [armX1, armY + 0.06 * S, 0.10 * S], 0.04 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('atlantis_lantern_brace', [armX0, armY - 0.38 * S, 0.10 * S], [armX1 + 0.16 * S, armY + 0.04 * S, 0.10 * S], 0.03 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('atlantis_lantern_chain', [armX1 + 0.06 * S, armY + 0.06 * S, 0.10 * S], [armX1 + 0.06 * S, armY - 0.34 * S, 0.10 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    const lanternCap = makeMesh('atlantis_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.12 * S, 0.10 * S], [0, 0.14 * S]], 12), matBrass);
    lanternCap.position.set(armX1 + 0.06 * S, armY - 0.40 * S, 0.10 * S);
    const lanternGlass = makeMesh('atlantis_lantern_glass', new THREE.SphereGeometry(0.18 * S, 12, 10), matGlass, false);
    lanternGlass.position.set(armX1 + 0.06 * S, armY - 0.54 * S, 0.10 * S);
    const lanternPearl = makeMesh('atlantis_lantern_pearl', new THREE.SphereGeometry(0.095 * S, 10, 8), matGlow, false);
    lanternPearl.position.set(armX1 + 0.06 * S, armY - 0.54 * S, 0.10 * S);
    animGroup.add(lanternCap, lanternGlass, lanternPearl);

    // 5. Structure Knob: Atlantean Crystal Trident Crown & Clamped Plinth Braziers
    if (hasCrystalCrownAndBraziers) {
        const crownY = L.archCrownY + 0.12 * S;
        const crownPlinth = markNamedPart(makeMesh('atlantis_crown_seat', makeRoundedBox(0.68 * S, 0.22 * S, 0.52 * S, 0.04 * S, 2, 2.5), matBrass));
        crownPlinth.position.set(0, crownY, 0);
        animGroup.add(crownPlinth);

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.22 * S, 0.32 * S], [0.24 * S, 0.56 * S], [0, 0.98 * S]
        ], 6, null, 20)));
        const crownCrystal = markNamedPart(makeMesh('atlantis_crown_crystal', crystalGeo, matGlow, false));
        crownCrystal.position.set(0, crownY + 0.08 * S, 0);
        animGroup.add(crownCrystal);
        crystalGeo.dispose();

        for (const sgn of [-1, 1]) {
            const prongPts = [
                [sgn * 0.26 * S, crownY + 0.04 * S, 0],
                [sgn * 0.54 * S, crownY + 0.38 * S, 0],
                [sgn * 0.44 * S, crownY + 0.88 * S, 0]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.07 * S, 0.055 * S, 0.025 * S], 12, 8);
            animGroup.add(makeMesh(`atlantis_crown_prong_${sgn > 0 ? 'l' : 'r'}`, prongGeo, matBrass));
            prongGeo.dispose();
        }

        const ringPts = [];
        const rRing = 0.38 * S;
        for (let ri = 0; ri <= 16; ri++) {
            const a = (ri / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, crownY + 0.54 * S + Math.sin(a) * rRing * 0.22, Math.sin(a) * rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.032 * S, 20, 8, { closed: true });
        animGroup.add(makeMesh('atlantis_crown_halo_ring', ringGeo, matBrass));
        ringGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.02 * S], [0.16 * S, 0.14 * S],
            [0.14 * S, 0.46 * S], [0.28 * S, 0.58 * S], [0.30 * S, 0.72 * S],
            [0.24 * S, 0.72 * S], [0.18 * S, 0.60 * S], [0, 0.58 * S]
        ], 14, null, 35);
        const orbGeo = new THREE.SphereGeometry(0.14 * S, 10, 8);
        for (const [bi, xr, zr] of [[1, -0.78, 0.76], [2, 0.78, 0.76], [3, -0.78, -0.76], [4, 0.78, -0.76]]) {
            const brazier = makeMesh(`atlantis_brazier_${bi}`, bowlGeo, matBrass);
            placeOnPlinth(brazier, plinth, { xRatio: xr, zRatio: zr, margin: 0.34 * S, embed: 0.03 * S });
            animGroup.add(brazier);

            const orb = makeMesh(`atlantis_brazier_orb_${bi}`, orbGeo, matGlow, false);
            orb.position.set(brazier.position.x, brazier.position.y + 0.70 * S, brazier.position.z);
            animGroup.add(orb);
        }
        bowlGeo.dispose(); orbGeo.dispose();
    }

    // 6. Standard Sockets & Passable Archway Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, L.daisD * 0.5 + 0.24 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.archCrownY + (hasCrystalCrownAndBraziers ? 1.18 * S : 0.24 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.deckY + (L.archInnerTopY - L.deckY) * 0.52, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinth, dais], { name: 'col_atlantis_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarMeshes[0], { name: 'col_atlantis_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillarMeshes[1], { name: 'col_atlantis_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archMesh, { name: 'col_atlantis_arch_span', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}