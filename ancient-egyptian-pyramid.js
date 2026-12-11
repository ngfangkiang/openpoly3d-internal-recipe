// Asset: ancient_egyptian_pyramid | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Monumental stepped Egyptian pyramid vinyl_chibi diorama with gilded pyramidion, recessed pylon portal,
// 512px hieroglyphic lintels, twin forecourt obelisks, sacred braziers, and asymmetric oasis palm & amphora awning.
export const meta = {
    id: 'ancient_egyptian_pyramid',
    name: 'Great Egyptian Pyramid Diorama',
    pack: 'ancient_egypt',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['pyramid', 'egypt', 'ancient_egypt', 'temple', 'monument', 'desert', 'diorama', 'vinyl_chibi'],
    region: ['middle_east', 'north_africa'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'giza_limestone', options: ['giza_limestone', 'obsidian_gold', 'sunset_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasForecourt: { type: 'boolean', group: 'structure', default: true },
        footprintWidth: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.4, step: 0.5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Giza Limestone Hero', values: { colorway: 'giza_limestone', accentColor: '', tiers: 5, hasForecourt: true, footprintWidth: 7.4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Shrine', values: { colorway: 'sunset_sandstone', accentColor: '', tiers: 4, hasForecourt: false, footprintWidth: 6.4, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Pharaoh Complex', values: { colorway: 'giza_limestone', accentColor: '', tiers: 6, hasForecourt: true, footprintWidth: 8.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Solar Night', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', tiers: 5, hasForecourt: true, footprintWidth: 7.9, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stepped Red Pyramid', values: { colorway: 'sunset_sandstone', accentColor: '#FF9E2C', tiers: 6, hasForecourt: false, footprintWidth: 6.9, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['egyptian_sphinx_guardian', 'egyptian_temple_obelisk', 'desert_oasis_palm_cluster', 'pharaoh_sarcophagus_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['giza_limestone', 'obsidian_gold', 'sunset_sandstone'], 'giza_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 4, 6, 5);
    const hasForecourt = options.hasForecourt !== undefined ? Boolean(options.hasForecourt) : true;
    const footprintWidth = clamp(options.footprintWidth, 6.4, 8.4, 7.4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiers, hasForecourt, footprintWidth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        giza_limestone: {
            stone: '#E4C998', stoneAlt: '#D5B57D', darkStone: '#5C544B', sand: '#E8CC94',
            gold: '#D9A744', lapis: '#26598E', cloth: '#C44536', terracotta: '#B5633E', glow: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#393E4A', stoneAlt: '#2C313B', darkStone: '#1F232B', sand: '#C8AE7E',
            gold: '#E5B44D', lapis: '#1E7A8C', cloth: '#8E2F44', terracotta: '#8E5038', glow: '#00E5FF'
        },
        sunset_sandstone: {
            stone: '#D69A6B', stoneAlt: '#C28255', darkStone: '#5B4134', sand: '#E5B984',
            gold: '#DFA646', lapis: '#2C6E75', cloth: '#D97B29', terracotta: '#9E4B32', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.giza_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = footprintWidth * S;
    const tierH = 0.82 * S;
    const totalStepH = tiers * tierH * 0.96;
    const topTierW = baseW * 0.24;
    const capH = 1.25 * S;

    const L = strictLayout({
        S,
        tiers,
        hasForecourt: hasForecourt ? 1 : 0,
        plinthW: baseW + 2.5 * S,
        plinthD: baseW + 3.4 * S,
        plinthH: 0.36 * S,
        plinthOffsetZ: 0.42 * S,
        rimH: 0.16 * S,
        baseW,
        tierH,
        totalStepH,
        topTierW,
        capH,
        rCap: topTierW * 0.56,
        pylonW: 0.72 * S,
        pylonH: 1.92 * S,
        pylonD: 0.78 * S,
        portalGap: 1.38 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matSand = makeMat('mat_pyr_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.01 });
    const matStone = makeMat('mat_pyr_limestone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matStoneAlt = makeMat('mat_pyr_limestone_alt', 'stone_mineral', { color: pal.stoneAlt, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matDark = makeMat('mat_pyr_darkstone', 'stone_mineral', { color: pal.darkStone, roughness: 0.84, metalness: 0.04 });
    const matGold = makeMat('mat_pyr_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLapis = makeMat('mat_pyr_lapis', 'secondary_trim', { color: pal.lapis, roughness: 0.36, metalness: 0.14 });
    const matCloth = makeMat('mat_pyr_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matTerracotta = makeMat('mat_pyr_terracotta', 'wood_natural', { color: pal.terracotta, roughness: 0.70, metalness: 0.02, microKind: 'cork' });
    const matBark = makeMat('mat_pyr_palm_bark', 'wood_natural', { color: '#7D5838', roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matPalmLeaf = makeMat('mat_pyr_palm_leaf', 'primary_surface', { color: '#4B8E44', roughness: 0.58, metalness: 0.02 });
    const matGlow = makeMat('mat_pyr_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.giza_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pyr_sand) matByName.mat_pyr_sand.color.set(p.sand);
        if (matByName.mat_pyr_limestone) matByName.mat_pyr_limestone.color.set(p.stone);
        if (matByName.mat_pyr_limestone_alt) matByName.mat_pyr_limestone_alt.color.set(p.stoneAlt);
        if (matByName.mat_pyr_darkstone) matByName.mat_pyr_darkstone.color.set(p.darkStone);
        if (matByName.mat_pyr_gold) matByName.mat_pyr_gold.color.set(p.gold);
        if (matByName.mat_pyr_lapis) matByName.mat_pyr_lapis.color.set(p.lapis);
        if (matByName.mat_pyr_cloth) matByName.mat_pyr_cloth.color.set(p.cloth);
        if (matByName.mat_pyr_terracotta) matByName.mat_pyr_terracotta.color.set(p.terracotta);
        if (matByName.mat_pyr_glow) {
            matByName.mat_pyr_glow.color.set(g);
            setDayEmissive(matByName.mat_pyr_glow, g, 0.28);
            setNightEmissive(matByName.mat_pyr_glow, g, 1.60);
        }
    });

    const plinthRim = markNamedPart(makeMesh('pyramid_plinth_rim', makeRoundedBox(L.plinthW + 0.24 * S, L.rimH, L.plinthD + 0.24 * S, 0.08 * S, 2, 2.5), matDark));
    plinthRim.position.set(0, L.rimH * 0.5, L.plinthOffsetZ);
    animGroup.add(plinthRim);

    const plinth = markNamedPart(makeMesh('pyramid_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45, 0.96), matSand));
    plinth.position.set(0, L.rimH + L.plinthH * 0.5 - 0.02 * S, L.plinthOffsetZ);
    animGroup.add(plinth);
    const deckY = L.rimH + L.plinthH - 0.02 * S;

    const pyramidZ = -0.35 * S;
    let curY = deckY - 0.03 * S;
    let tierTopY = curY;
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.tierH * 0.68, 0.56 * S, 0.05 * S, 1, 2.5));

    for (let i = 0; i < L.tiers; i++) {
        const t = i / Math.max(1, L.tiers - 1);
        const tw = L.baseW * (1 - t * 0.72);
        const th = L.tierH;
        const tMat = i % 2 === 0 ? matStone : matStoneAlt;
        const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(tw, th, tw, 0.09 * S, 2, L.smooth, 0.84));
        const tierMesh = markNamedPart(makeMesh(`pyramid_tier_${i + 1}`, tierGeo, tMat));
        tierMesh.position.set(0, curY + th * 0.5, pyramidZ);
        animGroup.add(tierMesh);
        tierGeo.dispose();

        if (i < L.tiers - 1 && i % 2 === 0) {
            const qOff = tw * 0.455;
            for (const [qx, qz, tag] of [[-qOff, -qOff, 'rb'], [qOff, -qOff, 'lb'], [qOff, qOff, 'lf'], [-qOff, qOff, 'rf']]) {
                const qBlock = makeMesh(`pyramid_quoin_t${i + 1}_${tag}`, quoinGeo, i === 0 ? matDark : matStoneAlt);
                qBlock.position.set(qx, curY + th * 0.44, pyramidZ + qz);
                qBlock.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
                animGroup.add(qBlock);
            }
        }

        if (i === Math.floor(L.tiers * 0.5)) {
            const bandW = tw * 0.92 + 0.08 * S;
            const band = markNamedPart(makeMesh('pyramid_lapis_band', makeRoundedBox(bandW, 0.16 * S, bandW, 0.03 * S, 1, 2.5), matLapis));
            band.position.set(0, curY + th * 0.76, pyramidZ);
            animGroup.add(band);
        }

        curY += th * 0.94;
        tierTopY = curY;
    }
    quoinGeo.dispose();

    const collarW = L.topTierW * 1.12;
    const capCollar = markNamedPart(makeMesh('pyramid_cap_collar', makeRoundedBox(collarW, 0.22 * S, collarW, 0.04 * S, 2, 2.5), matLapis));
    capCollar.position.set(0, tierTopY + 0.06 * S, pyramidZ);
    animGroup.add(capCollar);

    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rCap, L.capH, 4)));
    capGeo.rotateY(Math.PI * 0.25);
    const capMesh = markNamedPart(makeMesh('pyramid_capstone_gold', capGeo, matGold));
    capMesh.position.set(0, tierTopY + 0.12 * S + L.capH * 0.5, pyramidZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const solarRingGeo = makeLatheProfile([
        [0, -0.05 * S], [L.topTierW * 0.44, -0.05 * S], [L.topTierW * 0.48, 0],
        [L.topTierW * 0.44, 0.05 * S], [0, 0.05 * S]
    ], 12);
    const solarRing = markNamedPart(makeMesh('pyramid_solar_ring', solarRingGeo, matGlow, false));
    solarRing.position.set(0, tierTopY + 0.18 * S, pyramidZ);
    animGroup.add(solarRing);
    solarRingGeo.dispose();

    const apexY = tierTopY + 0.12 * S + L.capH;
    const frontFaceZ = pyramidZ + L.baseW * 0.5;

    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.06 * S, 2, 2.5, 0.84));
    const pylonCapGeo = makeRoundedBox(L.pylonW * 0.96, 0.16 * S, L.pylonD * 0.96, 0.03 * S, 1, 2.5);
    const pylonZ = frontFaceZ + L.pylonD * 0.34;
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.portalGap * 0.5 + L.pylonW * 0.44);
        const pyMesh = markNamedPart(makeMesh(`portal_pylon_${sgn > 0 ? 'l' : 'r'}`, pylonGeo, matStone));
        pyMesh.position.set(px, deckY + L.pylonH * 0.5 - 0.02 * S, pylonZ);
        animGroup.add(pyMesh);
        const pyCap = makeMesh(`portal_pylon_cap_${sgn > 0 ? 'l' : 'r'}`, pylonCapGeo, matGold);
        pyCap.position.set(px, deckY + L.pylonH + 0.04 * S, pylonZ);
        animGroup.add(pyCap);
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();

    const lintelW = L.portalGap + L.pylonW * 1.92;
    const portalLintel = markNamedPart(makeMesh('portal_cavetto_lintel', bakeConvexEdgeHighlight(makeRoundedBox(lintelW, 0.42 * S, L.pylonD + 0.12 * S, 0.05 * S, 2, 2.5, 1.08)), matStoneAlt));
    portalLintel.position.set(0, deckY + L.pylonH - 0.14 * S, pylonZ + 0.02 * S);
    animGroup.add(portalLintel);

    const lintelTrim = makeMesh('portal_lapis_trim', makeRoundedBox(lintelW - 0.18 * S, 0.10 * S, L.pylonD + 0.18 * S, 0.02 * S, 1, 2.5), matLapis);
    lintelTrim.position.set(0, deckY + L.pylonH + 0.08 * S, pylonZ + 0.02 * S);
    animGroup.add(lintelTrim);

    const vestibule = markNamedPart(makeMesh('portal_vestibule', makeRecessedPanel(L.portalGap + 0.08 * S, 1.56 * S, 0.46 * S, 0.16 * S, 0.28 * S, 0.03 * S), matDark));
    vestibule.position.set(0, deckY + 0.78 * S, frontFaceZ + 0.16 * S);
    animGroup.add(vestibule);

    const portalGlyphGlow = makeMesh('portal_eye_sigil', makeRoundedBox(0.36 * S, 0.16 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
    portalGlyphGlow.position.set(0, deckY + 1.32 * S, frontFaceZ + 0.22 * S);
    animGroup.add(portalGlyphGlow);

    const matHieroglyph = makeCanvasDecal('mat_pyr_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.darkStone, primaryColor: pal.gold, accentColor: glowHex });
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.16, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('portal_hieroglyph_plaque', portalLintel, matHieroglyph, [1.65 * S, 0.30 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.015 * S, parent: animGroup
    });

    let causewayFrontZ = pylonZ + L.pylonD * 0.5;
    for (let si = 0; si < 3; si++) {
        const sw = (L.portalGap + 0.48 * S) + si * 0.34 * S;
        const sh = (0.30 - si * 0.09) * S;
        const sd = 0.42 * S;
        const sz = pylonZ + L.pylonD * 0.45 + si * 0.36 * S;
        const stepMesh = makeMesh(`causeway_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.03 * S, 1, 2.5), si % 2 === 0 ? matStone : matDark);
        stepMesh.position.set(0, deckY + sh * 0.5 - 0.01 * S, sz);
        animGroup.add(stepMesh);
        causewayFrontZ = sz + sd * 0.5;
    }

    const rearFaceZ = pyramidZ - L.baseW * 0.5;
    const rearStele = markNamedPart(makeMesh('rear_offering_stele', makeRecessedPanel(1.32 * S, 1.44 * S, 0.38 * S, 0.15 * S, 0.20 * S, 0.03 * S, { upAxis: '-z' }), matDark));
    rearStele.position.set(0, deckY + 0.72 * S, rearFaceZ - 0.08 * S);
    animGroup.add(rearStele);

    const matSunburst = makeCanvasDecal('mat_pyr_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.darkStone, primaryColor: pal.gold, accentColor: pal.lapis });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('rear_stele_plaque', rearStele, matSunburst, [0.84 * S, 0.84 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.18 * S, surfaceOffset: 0.012 * S, parent: animGroup
    });

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.35 * S, 0.92 * S, 0.06 * S, 2, 2.5, 0.82));
    for (const sgn of [-1, 1]) {
        const bt = makeMesh(`side_buttress_${sgn > 0 ? 'l' : 'r'}`, buttressGeo, matStoneAlt);
        bt.position.set(sgn * (L.baseW * 0.5 + 0.14 * S), deckY + 0.65 * S, pyramidZ);
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    const duneGeo = makeSmoothBlob(0.56 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.5, scaleY: 0.45, scaleZ: 1.25, seed: 11 });
    for (const [di, dx, dz] of [
        [1, -L.plinthW * 0.38, pyramidZ - L.baseW * 0.46],
        [2, L.plinthW * 0.38, pyramidZ - L.baseW * 0.44],
        [3, -L.plinthW * 0.41, pyramidZ + 0.40 * S],
        [4, L.plinthW * 0.41, pyramidZ - 0.30 * S]
    ]) {
        const dune = makeMesh(`desert_sand_dune_${di}`, duneGeo, di % 2 === 0 ? matSand : matStoneAlt);
        dune.position.set(dx, deckY + 0.12 * S, dz);
        dune.rotation.y = di * 1.1;
        animGroup.add(dune);
    }
    duneGeo.dispose();

    if (hasForecourt) {
        const obPedGeo = makeRoundedBox(0.64 * S, 0.46 * S, 0.64 * S, 0.04 * S, 1, 2.5);
        const obShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 2.15 * S, 0.42 * S, 0.04 * S, 2, 2.5, 0.62));
        const obCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.21 * S, 0.44 * S, 4)));
        obCapGeo.rotateY(Math.PI * 0.25);

        for (const [oi, xRatio] of [['l', 0.42], ['r', -0.42]]) {
            const ped = markNamedPart(makeMesh(`forecourt_obelisk_ped_${oi}`, obPedGeo, matDark));
            placeOnPlinth(ped, plinth, { xRatio, zRatio: 0.72, margin: 0.45 * S, embed: 0.03 * S });
            animGroup.add(ped);
            const shaft = markNamedPart(makeMesh(`forecourt_obelisk_shaft_${oi}`, obShaftGeo, matStone));
            shaft.position.set(ped.position.x, ped.position.y + 0.22 * S + 1.075 * S, ped.position.z);
            animGroup.add(shaft);
            const oCap = makeMesh(`forecourt_obelisk_cap_${oi}`, obCapGeo, matGold);
            oCap.position.set(ped.position.x, ped.position.y + 0.22 * S + 2.15 * S + 0.20 * S, ped.position.z);
            animGroup.add(oCap);
        }
        obPedGeo.dispose();
        obShaftGeo.dispose();
        obCapGeo.dispose();

        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.15 * S, 0.32 * S], [0.28 * S, 0.56 * S],
            [0.32 * S, 0.72 * S], [0.24 * S, 0.72 * S], [0.16 * S, 0.56 * S], [0, 0.54 * S]
        ], 10);
        const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 23 });
        for (const [bi, bx] of [['l', L.portalGap * 0.5 + 0.55 * S], ['r', -(L.portalGap * 0.5 + 0.55 * S)]]) {
            const bowl = markNamedPart(makeMesh(`sacred_brazier_${bi}`, brazierBowlGeo, matGold));
            bowl.position.set(bx, deckY - 0.02 * S, causewayFrontZ - 0.35 * S);
            animGroup.add(bowl);
            const flame = makeMesh(`sacred_brazier_flame_${bi}`, emberGeo, matGlow, false);
            flame.position.set(bx, deckY + 0.70 * S, causewayFrontZ - 0.35 * S);
            animGroup.add(flame);
        }
        brazierBowlGeo.dispose();
        emberGeo.dispose();

        const palmX = L.plinthW * 0.38;
        const palmZ = L.plinthOffsetZ + L.plinthD * 0.34;
        const trunkPts = [
            [palmX, deckY - 0.03 * S, palmZ],
            [palmX + 0.14 * S, deckY + 0.78 * S, palmZ + 0.08 * S],
            [palmX + 0.32 * S, deckY + 1.62 * S, palmZ + 0.14 * S],
            [palmX + 0.42 * S, deckY + 2.32 * S, palmZ + 0.16 * S]
        ];
        const palmTrunkGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.17 * S, 0.55 * S], [0.15 * S, 1.30 * S],
            [0.12 * S, 2.05 * S], [0.16 * S, 2.38 * S], [0, 2.42 * S]
        ], 9);
        const palmTrunk = markNamedPart(makeMesh('oasis_palm_trunk', palmTrunkGeo, matBark));
        palmTrunk.position.set(trunkPts[0][0], trunkPts[0][1], trunkPts[0][2]);
        palmTrunk.rotation.z = -0.14;
        palmTrunk.rotation.x = 0.06;
        animGroup.add(palmTrunk);
        palmTrunkGeo.dispose();

        const crownX = palmX + 0.32 * S;
        const crownY = deckY + 2.34 * S;
        const crownZ = palmZ + 0.12 * S;
        const frondGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.65, scaleY: 0.42, scaleZ: 0.78, seed: 31 });
        for (let fi = 0; fi < 5; fi++) {
            const ang = (fi / 5) * Math.PI * 2 + 0.35;
            const frond = makeMesh(`oasis_palm_frond_${fi + 1}`, frondGeo, matPalmLeaf);
            frond.position.set(crownX + Math.cos(ang) * 0.52 * S, crownY - 0.06 * S, crownZ + Math.sin(ang) * 0.52 * S);
            frond.rotation.set(0, -ang, -0.34);
            animGroup.add(frond);
        }
        frondGeo.dispose();

        const campX = -L.plinthW * 0.36;
        const campZ = L.plinthOffsetZ + L.plinthD * 0.32;
        makeStrutBetween('awning_pole_l', [campX - 0.55 * S, deckY - 0.03 * S, campZ - 0.36 * S], [campX - 0.55 * S, deckY + 1.38 * S, campZ - 0.36 * S], 0.042 * S, matBark, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('awning_pole_r', [campX + 0.55 * S, deckY - 0.03 * S, campZ - 0.36 * S], [campX + 0.55 * S, deckY + 1.38 * S, campZ - 0.36 * S], 0.042 * S, matBark, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('awning_pole_fl', [campX - 0.55 * S, deckY - 0.03 * S, campZ + 0.36 * S], [campX - 0.55 * S, deckY + 1.12 * S, campZ + 0.36 * S], 0.042 * S, matBark, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('awning_pole_fr', [campX + 0.55 * S, deckY - 0.03 * S, campZ + 0.36 * S], [campX + 0.55 * S, deckY + 1.12 * S, campZ + 0.36 * S], 0.042 * S, matBark, { parent: animGroup, embed: 0.02 * S });

        const awningRoof = markNamedPart(makeMesh('explorer_shade_awning', makeRoundedBox(1.36 * S, 0.10 * S, 1.02 * S, 0.03 * S, 2, 2.4), matCloth));
        awningRoof.position.set(campX, deckY + 1.28 * S, campZ);
        awningRoof.rotation.x = 0.32;
        animGroup.add(awningRoof);

        const jarGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.20 * S, 0.22 * S], [0.18 * S, 0.42 * S],
            [0.09 * S, 0.54 * S], [0.13 * S, 0.62 * S], [0, 0.62 * S]
        ], 10);
        for (const [ji, jx, jz, jScale] of [[1, -0.22 * S, 0.04 * S, 1.0], [2, 0.16 * S, -0.06 * S, 0.84], [3, 0.02 * S, 0.22 * S, 0.72]]) {
            const jar = makeMesh(`terracotta_amphora_${ji}`, jarGeo, matTerracotta);
            jar.position.set(campX + jx, deckY - 0.02 * S, campZ + jz);
            jar.scale.setScalar(jScale);
            jar.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(jar);
        }
        jarGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, deckY, causewayFrontZ + 0.25 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.08 * S, pyramidZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, deckY + L.pylonH - 0.14 * S, pylonZ + L.pylonD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_pyramid_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_pyramid_lower', type: 'box', parentNode: animGroup,
        center: [0, deckY + L.totalStepH * 0.30, pyramidZ],
        halfExtents: [L.baseW * 0.46, L.totalStepH * 0.30, L.baseW * 0.46],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pyramid_upper', type: 'box', parentNode: animGroup,
        center: [0, deckY + L.totalStepH * 0.78 + L.capH * 0.35, pyramidZ],
        halfExtents: [L.baseW * 0.24, L.totalStepH * 0.24 + L.capH * 0.35, L.baseW * 0.24],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}