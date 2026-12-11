// Asset: mayan_sun_temple | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Mesoamerican stepped pyramid temple with talud-tablero tiers,
// grand ceremonial staircase, feathered serpent balustrades, upper sanctuary, and roof comb.

export const meta = {
    id: 'mayan_sun_temple',
    name: 'Mayan Stepped Sun Temple',
    pack: 'mesoamerican_ruins',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['mayan', 'temple', 'pyramid', 'mesoamerican', 'ruins', 'ancient', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_jade', options: ['limestone_jade', 'sandstone_gold', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        hasSerpentAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Limestone Jade Temple', values: { colorway: 'limestone_jade', accentColor: '', tierCount: 4, footprintWidth: 6.4, hasSerpentAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Jungle Shrine', values: { colorway: 'sandstone_gold', accentColor: '', tierCount: 3, footprintWidth: 5.4, hasSerpentAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Kukulkan Ziggurat', values: { colorway: 'limestone_jade', accentColor: '', tierCount: 5, footprintWidth: 7.4, hasSerpentAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Fire Ritual', values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', tierCount: 4, footprintWidth: 6.9, hasSerpentAndBraziers: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Monolith Pyramid', values: { colorway: 'sandstone_gold', accentColor: '#00E5FF', tierCount: 5, footprintWidth: 5.9, hasSerpentAndBraziers: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mayan_serpent_stela', 'mayan_jade_brazier', 'mayan_jungle_archway', 'mayan_ceremonial_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_jade', 'sandstone_gold', 'obsidian_amber'], 'limestone_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const footprintWidth = clamp(options.footprintWidth, 5.4, 7.4, 6.4);
    const hasSerpentAndBraziers = options.hasSerpentAndBraziers !== undefined ? Boolean(options.hasSerpentAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, footprintWidth, hasSerpentAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_jade: {
            stone: '#C9BFA9', stoneDark: '#7C776B', plinth: '#666358',
            jade: '#2E9E7B', gold: '#D4A24C', moss: '#4A8C3F', bark: '#6E4726', glow: '#FF9E2C'
        },
        sandstone_gold: {
            stone: '#D6B37C', stoneDark: '#8F6F46', plinth: '#725A3C',
            jade: '#2B8E88', gold: '#E0AE42', moss: '#5A9442', bark: '#6A4424', glow: '#FFBE42'
        },
        obsidian_amber: {
            stone: '#484E5A', stoneDark: '#2B3038', plinth: '#23272E',
            jade: '#22A699', gold: '#D99B3C', moss: '#3B7344', bark: '#4C3626', glow: '#FF7A29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = footprintWidth * S;
    const tierH = 0.72 * S;
    const tierStepShrink = 0.145;
    const topTierRatio = Math.max(0.42, 1 - (tierCount - 1) * tierStepShrink);
    const topTierW = baseW * topTierRatio;
    const pyramidH = tierCount * tierH;
    const cellaW = topTierW * 0.68;
    const cellaD = topTierW * 0.62;
    const cellaH = 1.38 * S;

    const L = strictLayout({
        S, tierCount, hasSerpentAndBraziers,
        plinthW: baseW + 1.55 * S,
        plinthH: 0.28 * S,
        plinthD: baseW + 2.05 * S,
        baseW, tierH, tierStepShrink, pyramidH, topTierW,
        stairW: Math.min(1.65 * S, topTierW * 0.56),
        balustradeW: 0.28 * S,
        stairRunZ: baseW * 0.5 + 0.72 * S,
        cellaW, cellaD, cellaH,
        friezeH: 0.34 * S,
        combH: 0.88 * S
    });

    const matStone = makeMat('mat_mayan_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_mayan_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPlinth = makeMat('mat_mayan_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.03
    });
    const matJade = makeMat('mat_mayan_jade', 'secondary_trim', {
        color: pal.jade, roughness: 0.28, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matGold = makeMat('mat_mayan_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_mayan_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matBark = makeMat('mat_mayan_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matEmber = makeMat('mat_mayan_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mayan_stone) matByName.mat_mayan_stone.color.set(p.stone);
        if (matByName.mat_mayan_stone_dark) matByName.mat_mayan_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_mayan_plinth) matByName.mat_mayan_plinth.color.set(p.plinth);
        if (matByName.mat_mayan_jade) matByName.mat_mayan_jade.color.set(p.jade);
        if (matByName.mat_mayan_gold) matByName.mat_mayan_gold.color.set(p.gold);
        if (matByName.mat_mayan_moss) matByName.mat_mayan_moss.color.set(p.moss);
        if (matByName.mat_mayan_ember) {
            matByName.mat_mayan_ember.color.set(g);
            setDayEmissive(matByName.mat_mayan_ember, g, 0.28);
            setNightEmissive(matByName.mat_mayan_ember, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('temple_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const grassPad = makeMesh('temple_plinth_moss_pad', makeRoundedBox(L.plinthW - 0.26 * S, 0.06 * S, L.plinthD - 0.26 * S, 0.03 * S, 1, 2.5), matMoss);
    grassPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(grassPad);

    const baseY = L.plinthH + 0.03 * S;
    let curY = baseY;
    let lastTierTopW = L.baseW;

    for (let i = 0; i < L.tierCount; i++) {
        const ratio = Math.max(0.42, 1 - i * L.tierStepShrink);
        const tw = L.baseW * ratio;
        const bodyH = L.tierH - 0.12 * S;
        const tierMesh = markNamedPart(makeMesh(
            `pyramid_tier_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(tw, bodyH, tw, 0.07 * S, 2, 2.45, 0.86)),
            matStone
        ));
        tierMesh.position.set(0, curY + bodyH * 0.5, 0);
        animGroup.add(tierMesh);

        const capW = tw * 0.86 + 0.16 * S;
        const capH = 0.14 * S;
        const capMesh = makeMesh(
            `pyramid_tier_cornice_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capW, 0.035 * S, 1, 2.5)),
            matStoneDark
        );
        capMesh.position.set(0, curY + bodyH + capH * 0.5 - 0.02 * S, 0);
        animGroup.add(capMesh);

        if (i < L.tierCount - 1) {
            const panelW = tw * 0.42;
            const panelH = bodyH * 0.56;
            const panelGeo = makeRecessedPanel(panelW, panelH, 0.12 * S, 0.055 * S, 0.065 * S, 0.015 * S);
            const panelY = curY + bodyH * 0.48;
            const wallOff = tw * 0.465 + 0.02 * S;
            for (const [tag, px, pz, ry] of [
                ['l', wallOff, 0, Math.PI * 0.5],
                ['r', -wallOff, 0, -Math.PI * 0.5],
                ['b', 0, -wallOff, Math.PI]
            ]) {
                const pMesh = makeMesh(`tier_${i + 1}_relief_${tag}`, panelGeo, matStoneDark);
                pMesh.position.set(px, panelY, pz);
                pMesh.rotation.y = ry;
                animGroup.add(pMesh);
            }
            panelGeo.dispose();
        }

        lastTierTopW = capW;
        curY += L.tierH;
    }

    const quoinGeo = makeRoundedBox(0.32 * S, L.tierH * 0.88, 0.32 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`pyramid_corner_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
            q.position.set(sx * (L.baseW * 0.47), baseY + L.tierH * 0.44, sz * (L.baseW * 0.47));
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    const topPlatformY = curY;
    const stairTopZ = lastTierTopW * 0.45;
    const stairBotZ = L.stairRunZ;
    const stairRunLen = stairBotZ - stairTopZ;
    const rampPts = [
        [stairTopZ - 0.25 * S, 0],
        [stairBotZ, 0],
        [stairBotZ, 0.16 * S],
        [stairTopZ, L.pyramidH],
        [stairTopZ - 0.25 * S, L.pyramidH]
    ];
    const stairSpineGeo = makeBeveledExtrude(rampPts, L.stairW, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const stairSpine = markNamedPart(makeMesh('temple_front_stair_spine', stairSpineGeo, matStoneDark));
    stairSpine.position.set(0, baseY, 0);
    animGroup.add(stairSpine);
    stairSpineGeo.dispose();

    const stepCount = L.tierCount * 3 + 2;
    const stepH = L.pyramidH / stepCount;
    const stepD = (stairRunLen / stepCount) + 0.08 * S;
    const stepGeo = makeRoundedBox(L.stairW - 0.06 * S, stepH * 0.92, stepD, 0.02 * S, 1, 2.5);
    for (let st = 0; st < stepCount; st++) {
        const frac = (st + 0.5) / stepCount;
        const sy = baseY + frac * L.pyramidH;
        const sz = stairBotZ - frac * stairRunLen;
        const stepMesh = makeMesh(`temple_stair_step_${st + 1}`, stepGeo, matStone);
        stepMesh.position.set(0, sy, sz);
        animGroup.add(stepMesh);
    }
    stepGeo.dispose();

    const balPts = [
        [stairTopZ - 0.18 * S, 0],
        [stairBotZ + 0.08 * S, 0],
        [stairBotZ + 0.08 * S, 0.34 * S],
        [stairTopZ, L.pyramidH + 0.24 * S],
        [stairTopZ - 0.18 * S, L.pyramidH + 0.24 * S]
    ];
    const balGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(balPts, L.balustradeW, 0.03 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (const sgn of [-1, 1]) {
        const bal = markNamedPart(makeMesh(`temple_stair_balustrade_${sgn > 0 ? 'l' : 'r'}`, balGeo, matStone));
        bal.position.set(sgn * (L.stairW * 0.5 + L.balustradeW * 0.48), baseY, 0);
        animGroup.add(bal);
    }
    balGeo.dispose();

    const rearButtressPts = [
        [-lastTierTopW * 0.42, 0],
        [-(L.baseW * 0.5 + 0.28 * S), 0],
        [-(L.baseW * 0.5 + 0.28 * S), 0.24 * S],
        [-lastTierTopW * 0.42, L.pyramidH - 0.10 * S]
    ];
    const rearButtressGeo = makeBeveledExtrude(rearButtressPts, L.stairW * 0.62, 0.03 * S, { axis: 'x', cornerRadius: 0.025 * S });
    const rearButtress = makeMesh('temple_rear_ceremonial_buttress', rearButtressGeo, matStoneDark);
    rearButtress.position.set(0, baseY, 0);
    animGroup.add(rearButtress);
    rearButtressGeo.dispose();

    const cellaBase = makeMesh('sanctuary_plinth_step', makeRoundedBox(L.cellaW + 0.32 * S, 0.18 * S, L.cellaD + 0.32 * S, 0.04 * S, 1, 2.5), matStoneDark);
    cellaBase.position.set(0, topPlatformY + 0.07 * S, -0.08 * S);
    animGroup.add(cellaBase);

    const cellaY = topPlatformY + 0.14 * S;
    const cellaBody = markNamedPart(makeMesh(
        'sanctuary_cella_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cellaW, L.cellaH, L.cellaD, 0.07 * S, 2, 2.45, 0.92)),
        matStone
    ));
    cellaBody.position.set(0, cellaY + L.cellaH * 0.5, -0.08 * S);
    animGroup.add(cellaBody);

    const portalW = Math.min(1.06 * S, L.cellaW * 0.46);
    const portalH = L.cellaH * 0.72;
    const doorPortal = markNamedPart(makeMesh(
        'sanctuary_entry_vestibule',
        makeRecessedPanel(portalW, portalH, 0.34 * S, 0.12 * S, 0.24 * S, 0.025 * S),
        matStoneDark
    ));
    doorPortal.position.set(0, cellaY + portalH * 0.5, -0.08 * S + L.cellaD * 0.48 + 0.04 * S);
    animGroup.add(doorPortal);

    const innerGlow = makeMesh('sanctuary_inner_altar_glow', makeRoundedBox(portalW * 0.46, portalH * 0.36, 0.08 * S, 0.02 * S, 1, 2.5), matEmber, false);
    innerGlow.position.set(0, cellaY + portalH * 0.38, -0.08 * S + L.cellaD * 0.48 - 0.02 * S);
    animGroup.add(innerGlow);

    const jambGeo = makeRoundedBox(0.16 * S, portalH + 0.06 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const jamb = makeMesh(`sanctuary_door_jamb_${sgn > 0 ? 'l' : 'r'}`, jambGeo, matJade);
        jamb.position.set(sgn * (portalW * 0.52), cellaY + portalH * 0.5, -0.08 * S + L.cellaD * 0.48 + 0.12 * S);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const friezeY = cellaY + L.cellaH - 0.04 * S;
    const frieze = markNamedPart(makeMesh(
        'sanctuary_carved_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cellaW + 0.28 * S, L.friezeH, L.cellaD + 0.28 * S, 0.05 * S, 2, 2.45)),
        matStoneDark
    ));
    frieze.position.set(0, friezeY + L.friezeH * 0.5, -0.08 * S);
    animGroup.add(frieze);

    const roofCornice = makeMesh(
        'sanctuary_roof_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cellaW + 0.44 * S, 0.14 * S, L.cellaD + 0.44 * S, 0.035 * S, 1, 2.5)),
        matStone
    );
    roofCornice.position.set(0, friezeY + L.friezeH + 0.05 * S, -0.08 * S);
    animGroup.add(roofCornice);

    const glyphMat = makeCanvasDecal('mat_mayan_glyph_lintel', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stoneDark, primaryColor: pal.gold, accentColor: pal.jade });
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('sanctuary_front_glyph_lintel', frieze, glyphMat, [L.cellaW * 0.72, L.friezeH * 0.76], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.012 * S, parent: animGroup
    });
    mountSurfaceDecal('sanctuary_rear_glyph_lintel', frieze, glyphMat, [L.cellaW * 0.64, L.friezeH * 0.72], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const combBaseY = friezeY + L.friezeH + 0.10 * S;
    const combBody = markNamedPart(makeMesh(
        'sanctuary_roof_comb',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cellaW * 0.76, L.combH, 0.34 * S, 0.05 * S, 2, 2.45, 0.78)),
        matStone
    ));
    combBody.position.set(0, combBaseY + L.combH * 0.5, -0.10 * S);
    animGroup.add(combBody);

    const combCrest = makeMesh('sanctuary_roof_comb_cap', makeRoundedBox(L.cellaW * 0.66, 0.14 * S, 0.42 * S, 0.035 * S, 1, 2.5), matGold);
    combCrest.position.set(0, combBaseY + L.combH + 0.05 * S, -0.10 * S);
    animGroup.add(combCrest);

    const sunDisc = markNamedPart(makeMesh('sanctuary_sun_relic_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.24 * S, 0))), matEmber, false));
    sunDisc.position.set(0, combBaseY + L.combH * 0.54, 0.10 * S);
    animGroup.add(sunDisc);

    const finGeo = makeRoundedBox(0.14 * S, L.combH * 0.72, 0.40 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`roof_comb_jade_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matJade);
        fin.position.set(sx * (L.cellaW * 0.24), combBaseY + L.combH * 0.52, -0.10 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const bushGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 17 });
    for (const [bi, bx, by, bz, bs] of [
        [1, L.baseW * 0.44, baseY + 0.18 * S, -L.baseW * 0.42, 1.15],
        [2, L.baseW * 0.34, baseY + L.tierH + 0.12 * S, -L.baseW * 0.36, 0.85],
        [3, -L.baseW * 0.45, baseY + 0.16 * S, L.baseW * 0.36, 0.92]
    ]) {
        const b = makeMesh(`temple_jungle_moss_bush_${bi}`, bushGeo, matMoss);
        b.scale.setScalar(bs);
        b.position.set(bx, by, bz);
        b.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(b);
    }
    bushGeo.dispose();

    if (L.hasSerpentAndBraziers) {
        const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.62 * S, 0.08 * S, 2, 2.45, 0.88));
        const jawGeo = makeRoundedBox(0.38 * S, 0.16 * S, 0.54 * S, 0.04 * S, 1, 2.5);
        const crestGeo = makeRoundedBox(0.56 * S, 0.48 * S, 0.16 * S, 0.05 * S, 1, 2.5);
        const eyeGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
        const fangGeo = makeFaceted(new THREE.ConeGeometry(0.038 * S, 0.13 * S, 5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.stairW * 0.5 + L.balustradeW * 0.48);
            const sz = Math.min(L.plinthD * 0.5 - 0.36 * S, stairBotZ + 0.34 * S);
            const head = markNamedPart(makeMesh(`serpent_head_${tag}`, snoutGeo, matStone));
            head.position.set(sx, baseY + 0.36 * S, sz);
            const jaw = makeMesh(`serpent_jaw_${tag}`, jawGeo, matStoneDark);
            jaw.position.set(sx, baseY + 0.12 * S, sz + 0.04 * S);
            const collar = makeMesh(`serpent_feather_collar_${tag}`, crestGeo, matJade);
            collar.position.set(sx, baseY + 0.38 * S, sz - 0.24 * S);
            animGroup.add(head, jaw, collar);

            for (const ex of [-1, 1]) {
                const eye = makeMesh(`serpent_eye_${tag}_${ex > 0 ? 'o' : 'i'}`, eyeGeo, matEmber, false);
                eye.position.set(sx + ex * 0.17 * S, baseY + 0.44 * S, sz + 0.24 * S);
                const fang = makeMesh(`serpent_fang_${tag}_${ex > 0 ? 'o' : 'i'}`, fangGeo, matGold);
                fang.position.set(sx + ex * 0.12 * S, baseY + 0.22 * S, sz + 0.26 * S);
                fang.rotation.x = Math.PI;
                animGroup.add(eye, fang);
            }
        }
        snoutGeo.dispose(); jawGeo.dispose(); crestGeo.dispose(); eyeGeo.dispose(); fangGeo.dispose();

        const brazierGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.12 * S], [0.13 * S, 0.22 * S],
            [0.14 * S, 0.42 * S], [0.28 * S, 0.54 * S], [0.26 * S, 0.62 * S],
            [0.19 * S, 0.58 * S], [0, 0.56 * S]
        ], 12);
        const rimGeo = new THREE.TorusGeometry(0.26 * S, 0.032 * S, 8, 14);
        rimGeo.rotateX(Math.PI * 0.5);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 0));

        const brazierSpots = [
            ['base_l', L.stairW * 0.5 + 0.92 * S, baseY, Math.min(L.plinthD * 0.5 - 0.38 * S, stairBotZ + 0.10 * S)],
            ['base_r', -(L.stairW * 0.5 + 0.92 * S), baseY, Math.min(L.plinthD * 0.5 - 0.38 * S, stairBotZ + 0.10 * S)],
            ['top_l', L.cellaW * 0.52 + 0.16 * S, topPlatformY, lastTierTopW * 0.34],
            ['top_r', -(L.cellaW * 0.52 + 0.16 * S), topPlatformY, lastTierTopW * 0.34]
        ];
        for (const [bTag, bx, by, bz] of brazierSpots) {
            const cup = markNamedPart(makeMesh(`ceremonial_brazier_${bTag}`, brazierGeo, matStoneDark));
            cup.position.set(bx, by - 0.02 * S, bz);
            const rim = makeMesh(`ceremonial_brazier_rim_${bTag}`, rimGeo, matGold);
            rim.position.set(bx, by + 0.56 * S, bz);
            const fire = makeMesh(`ceremonial_brazier_ember_${bTag}`, emberGeo, matEmber, false);
            fire.position.set(bx, by + 0.64 * S, bz);
            fire.scale.set(1.0, 1.35, 1.0);
            animGroup.add(cup, rim, fire);
        }
        brazierGeo.dispose(); rimGeo.dispose(); emberGeo.dispose();

        const stela = markNamedPart(makeMesh('mayan_plaza_stela', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 1.48 * S, 0.28 * S, 0.06 * S, 2, 2.45, 0.92)), matStone));
        placeOnPlinth(stela, plinth, { xRatio: 0.78, zRatio: 0.68, margin: 0.34 * S, embed: 0.04 * S });
        stela.rotation.y = -0.22;
        animGroup.add(stela);

        const stelaGlyphMat = makeCanvasDecal('mat_mayan_stela_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stone, primaryColor: pal.jade, accentColor: pal.gold });
        }, { width: 256, height: 512, roughness: 0.48, metalness: 0.10 });
        mountSurfaceDecal('mayan_stela_carving', stela, stelaGlyphMat, [0.46 * S, 1.10 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.010 * S, parent: animGroup
        });

        const treeBaseX = -(L.plinthW * 0.40);
        const treeBaseZ = -(L.plinthD * 0.38);
        const trunkPts = [
            [treeBaseX, baseY - 0.04 * S, treeBaseZ],
            [treeBaseX - 0.10 * S, baseY + 0.78 * S, treeBaseZ - 0.08 * S],
            [treeBaseX + 0.04 * S, baseY + 1.56 * S, treeBaseZ + 0.06 * S]
        ];
        const trunkGeo = makeTaperedTube(trunkPts, [0.22 * S, 0.15 * S, 0.10 * S], 10, 8, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('temple_jungle_tree_trunk', trunkGeo, matBark)));
        trunkGeo.dispose();

        const puffGeo = makeSmoothBlob(0.56 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 42 });
        for (const [ci, ox, oy, oz, cs] of [
            [1, 0.04 * S, 1.72 * S, 0.06 * S, 1.05],
            [2, -0.36 * S, 1.48 * S, -0.18 * S, 0.82],
            [3, 0.34 * S, 1.52 * S, 0.24 * S, 0.78]
        ]) {
            const puff = makeMesh(`temple_jungle_canopy_${ci}`, puffGeo, matMoss);
            puff.scale.setScalar(cs);
            puff.position.set(treeBaseX + ox, baseY + oy, treeBaseZ + oz);
            animGroup.add(puff);
        }
        puffGeo.dispose();
    }

    const totalTopY = combBaseY + L.combH + 0.16 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(L.plinthD * 0.5, stairBotZ + 0.45 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, totalTopY, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('altar_mount', animGroup, [0, cellaY, -0.08 * S + L.cellaD * 0.48 + 0.28 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_pyramid_lower', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH + L.pyramidH * 0.28, 0],
        halfExtents: [L.plinthW * 0.48, L.plinthH * 0.5 + L.pyramidH * 0.28, L.plinthD * 0.48],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pyramid_upper', type: 'box', parentNode: animGroup,
        center: [0, baseY + L.pyramidH * 0.75, 0],
        halfExtents: [L.topTierW * 0.58, L.pyramidH * 0.26, L.topTierW * 0.58],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_sanctuary_top', type: 'box', parentNode: animGroup,
        center: [0, cellaY + (L.cellaH + L.friezeH + L.combH) * 0.5, -0.08 * S],
        halfExtents: [L.cellaW * 0.56, (L.cellaH + L.friezeH + L.combH) * 0.5, L.cellaD * 0.56],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}