// Asset: aztec_stepped_pyramid | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'aztec_stepped_pyramid',
    name: 'Aztec Stepped Pyramid',
    pack: 'mesoamerican_ruins',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['aztec', 'pyramid', 'temple', 'mesoamerican', 'ruins', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_gold', options: ['limestone_gold', 'obsidian_jade', 'terracotta_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBraziersAndStele: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Limestone Sun Temple', values: { colorway: 'limestone_gold', accentColor: '', tierCount: 4, hasBraziersAndStele: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Shrine', values: { colorway: 'terracotta_sun', accentColor: '', tierCount: 3, hasBraziersAndStele: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Templo Mayor', values: { colorway: 'limestone_gold', accentColor: '', tierCount: 5, hasBraziersAndStele: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Ritual Night', values: { colorway: 'obsidian_jade', accentColor: '#FF9E2C', tierCount: 4, hasBraziersAndStele: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Bare Ziggurat', values: { colorway: 'terracotta_sun', accentColor: '#E6B84C', tierCount: 5, hasBraziersAndStele: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['aztec_sun_altar', 'feathered_serpent_statue', 'mesoamerican_obsidian_macuahuitl', 'jungle_temple_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, placeOnPlinth, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_gold', 'obsidian_jade', 'terracotta_sun'], 'limestone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 3, 5, 4);
    const hasBraziersAndStele = options.hasBraziersAndStele !== undefined ? Boolean(options.hasBraziersAndStele) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, hasBraziersAndStele, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_gold: { stone: '#D8C7A6', darkStone: '#5E5B55', trim: '#B89E74', gold: '#D4A24C', jade: '#2E9B74', moss: '#4C8B42', glow: '#FF8A2B' },
        obsidian_jade: { stone: '#48505C', darkStone: '#2B3038', trim: '#636D7A', gold: '#C89B46', jade: '#26A67B', moss: '#3B7D4F', glow: '#00E5FF' },
        terracotta_sun: { stone: '#C8875A', darkStone: '#6E4532', trim: '#A96B44', gold: '#E6B84C', jade: '#34A8B3', moss: '#5B8A3C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseTierW = 7.0 * S;
    const tierShrink = (3.4 * S) / tierCount;
    const tierH = (4.2 * S) / tierCount;
    const topTierW = baseTierW - tierShrink * (tierCount - 1);
    const topTerraceW = topTierW * 0.86;
    const sanctW = Math.max(2.15 * S, topTerraceW * 0.72);
    const sanctD = Math.max(1.95 * S, topTerraceW * 0.64);
    const sanctH = 1.62 * S;
    const plinthH = 0.34 * S;
    const pyramidTopY = plinthH - 0.02 * S + tierCount * (tierH - 0.02 * S);

    const L = strictLayout({
        S,
        tierCount,
        plinthW: 8.6 * S,
        plinthD: 8.6 * S,
        plinthH,
        curbW: 9.08 * S,
        curbH: 0.16 * S,
        baseTierW,
        tierShrink,
        tierH,
        topTierW,
        topTerraceW,
        pyramidTopY,
        stairW: 1.72 * S,
        alfardaW: 0.34 * S,
        stairFootZ: baseTierW * 0.5 + 0.48 * S,
        stairTopZ: topTerraceW * 0.5 + 0.06 * S,
        sanctW,
        sanctD,
        sanctH,
        crestH: 0.92 * S,
        rBrazier: 0.24 * S,
        rEmber: 0.16 * S
    });

    const matStone = makeMat('mat_pyr_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_pyr_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pyr_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.06, microKind: 'stone'
    });
    const matGold = makeMat('mat_pyr_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matJade = makeMat('mat_pyr_jade', 'secondary_trim', {
        color: pal.jade, roughness: 0.16, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matMoss = makeMat('mat_pyr_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matFire = makeMat('mat_pyr_fire', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pyr_stone) matByName.mat_pyr_stone.color.set(p.stone);
        if (matByName.mat_pyr_dark_stone) matByName.mat_pyr_dark_stone.color.set(p.darkStone);
        if (matByName.mat_pyr_trim) matByName.mat_pyr_trim.color.set(p.trim);
        if (matByName.mat_pyr_gold) matByName.mat_pyr_gold.color.set(p.gold);
        if (matByName.mat_pyr_jade) matByName.mat_pyr_jade.color.set(p.jade);
        if (matByName.mat_pyr_moss) matByName.mat_pyr_moss.color.set(p.moss);
        if (matByName.mat_pyr_fire) {
            matByName.mat_pyr_fire.color.set(g);
            setDayEmissive(matByName.mat_pyr_fire, g, 0.28);
            setNightEmissive(matByName.mat_pyr_fire, g, 1.55);
        }
    });

    const curbMesh = makeMesh('pyramid_plinth_curb', makeRoundedBox(L.curbW, L.curbH, L.curbW, 0.06 * S, 2, 2.45), matDarkStone);
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const plinthMesh = markNamedPart(makeMesh('pyramid_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.10 * S, 2, 2.45), matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    for (let i = 0; i < L.tierCount; i++) {
        const tw = L.baseTierW - i * L.tierShrink;
        const yBot = L.plinthH - 0.02 * S + i * (L.tierH - 0.02 * S);
        const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(tw, L.tierH, tw, 0.08 * S, 2, 2.45, 0.86));
        const tierBody = markNamedPart(makeMesh(`pyramid_tier_${i + 1}`, bodyGeo, matStone));
        tierBody.position.set(0, yBot + L.tierH * 0.5, 0);
        animGroup.add(tierBody);
        bodyGeo.dispose();

        const capW = tw * 0.90;
        const capH = 0.16 * S;
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capW, 0.04 * S, 1, 2.5));
        const tierCap = makeMesh(`pyramid_tier_${i + 1}_cornice`, capGeo, matTrim);
        tierCap.position.set(0, yBot + L.tierH - capH * 0.52, 0);
        animGroup.add(tierCap);
        capGeo.dispose();

        const quoinW = 0.34 * S;
        const quoinH = L.tierH * 0.72;
        const quoinGeo = makeRoundedBox(quoinW, quoinH, quoinW, 0.04 * S, 1, 2.5, 0.88);
        const qOff = tw * 0.445;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`pyramid_tier_${i + 1}_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matDarkStone);
                q.position.set(sx * qOff, yBot + quoinH * 0.5 + 0.04 * S, sz * qOff);
                animGroup.add(q);
            }
        }
        quoinGeo.dispose();

        const panelW = tw * 0.44;
        const panelH = L.tierH * 0.46;
        const panelD = 0.14 * S;
        const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.08 * S, 0.07 * S, 0.02 * S);
        const zWall = tw * 0.5 * 0.93;
        for (const [sideTag, px, pz, ry] of [
            ['back', 0, -zWall - 0.02 * S, Math.PI],
            ['left', zWall + 0.02 * S, 0, Math.PI * 0.5],
            ['right', -zWall - 0.02 * S, 0, -Math.PI * 0.5]
        ]) {
            const pMesh = makeMesh(`pyramid_tier_${i + 1}_relief_${sideTag}`, panelGeo, matTrim);
            pMesh.position.set(px, yBot + L.tierH * 0.46, pz);
            pMesh.rotation.y = ry;
            animGroup.add(pMesh);
        }
        panelGeo.dispose();
    }

    const totalStairSteps = L.tierCount * 3;
    const stairRise = L.pyramidTopY - L.plinthH;
    const stairRun = L.stairFootZ - L.stairTopZ;
    const stepH = stairRise / totalStairSteps;
    const stepD = stairRun / totalStairSteps;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairW, stepH + 0.06 * S, stepD + 0.36 * S, 0.025 * S, 1, 2.5));
    for (let s = 0; s < totalStairSteps; s++) {
        const sy = L.plinthH + (s + 0.5) * stepH - 0.02 * S;
        const sz = L.stairFootZ - (s + 0.5) * stepD - 0.14 * S;
        const stepMesh = makeMesh(`pyramid_stair_step_${s + 1}`, stepGeo, matDarkStone);
        stepMesh.position.set(0, sy, sz);
        animGroup.add(stepMesh);
    }
    stepGeo.dispose();

    const alfardaPts = [
        [L.stairTopZ - 0.34 * S, L.plinthH - 0.02 * S],
        [L.stairFootZ + 0.14 * S, L.plinthH - 0.02 * S],
        [L.stairFootZ + 0.14 * S, L.plinthH + 0.34 * S],
        [L.stairTopZ + 0.04 * S, L.pyramidTopY + 0.24 * S],
        [L.stairTopZ - 0.34 * S, L.pyramidTopY + 0.24 * S]
    ];
    const alfardaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(alfardaPts, L.alfardaW, 0.03 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (const sgn of [-1, 1]) {
        const alf = markNamedPart(makeMesh(`pyramid_alfarda_${sgn > 0 ? 'l' : 'r'}`, alfardaGeo, matTrim));
        alf.position.set(sgn * (L.stairW * 0.5 + L.alfardaW * 0.5 - 0.02 * S), 0, 0);
        animGroup.add(alf);
    }
    alfardaGeo.dispose();

    const sanctBaseY = L.pyramidTopY - 0.02 * S;
    const sanctBody = markNamedPart(makeMesh('temple_sanctuary_body', bakeConvexEdgeHighlight(makeRoundedBox(L.sanctW, L.sanctH, L.sanctD, 0.08 * S, 2, 2.45, 0.92)), matStone));
    sanctBody.position.set(0, sanctBaseY + L.sanctH * 0.5, -0.06 * S);
    animGroup.add(sanctBody);

    const sanctFriezeH = 0.34 * S;
    const sanctFriezeY = sanctBaseY + L.sanctH - 0.02 * S;
    const sanctFrieze = markNamedPart(makeMesh('temple_roof_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.sanctW + 0.24 * S, sanctFriezeH, L.sanctD + 0.24 * S, 0.05 * S, 2, 2.5)), matTrim));
    sanctFrieze.position.set(0, sanctFriezeY + sanctFriezeH * 0.5, -0.06 * S);
    animGroup.add(sanctFrieze);

    const sanctCapH = 0.16 * S;
    const sanctCap = makeMesh('temple_roof_cap', makeRoundedBox(L.sanctW + 0.38 * S, sanctCapH, L.sanctD + 0.38 * S, 0.04 * S, 1, 2.5), matDarkStone);
    sanctCap.position.set(0, sanctFriezeY + sanctFriezeH + sanctCapH * 0.45, -0.06 * S);
    animGroup.add(sanctCap);

    const doorW = L.sanctW * 0.54;
    const doorH = L.sanctH * 0.72;
    const doorZ = -0.06 * S + L.sanctD * 0.5 * 0.96 + 0.04 * S;
    const doorPortal = markNamedPart(makeMesh('temple_sanctuary_door', makeRecessedPanel(doorW, doorH, 0.34 * S, 0.16 * S, 0.24 * S, 0.025 * S), matDarkStone));
    doorPortal.position.set(0, sanctBaseY + doorH * 0.5, doorZ);
    animGroup.add(doorPortal);

    const innerAltar = makeMesh('temple_inner_altar_glow', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.85, scaleZ: 0.95 }), matFire, false);
    innerAltar.position.set(0, sanctBaseY + 0.32 * S, doorZ + 0.02 * S);
    animGroup.add(innerAltar);

    const rearNiche = makeMesh('temple_rear_frieze_panel', makeRecessedPanel(L.sanctW * 0.62, L.sanctH * 0.52, 0.18 * S, 0.09 * S, 0.09 * S, 0.02 * S), matDarkStone);
    rearNiche.position.set(0, sanctBaseY + L.sanctH * 0.52, -0.06 * S - L.sanctD * 0.5 * 0.96 - 0.02 * S);
    rearNiche.rotation.y = Math.PI;
    animGroup.add(rearNiche);

    const crestBaseY = sanctFriezeY + sanctFriezeH + sanctCapH * 0.85;
    const crestPts = [
        [-L.sanctW * 0.44, 0],
        [L.sanctW * 0.44, 0],
        [L.sanctW * 0.36, L.crestH * 0.52],
        [L.sanctW * 0.24, L.crestH * 0.52],
        [L.sanctW * 0.18, L.crestH],
        [-L.sanctW * 0.18, L.crestH],
        [-L.sanctW * 0.24, L.crestH * 0.52],
        [-L.sanctW * 0.36, L.crestH * 0.52]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.28 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    const roofComb = markNamedPart(makeMesh('temple_roof_comb', crestGeo, matStone));
    roofComb.position.set(0, crestBaseY, -0.06 * S);
    animGroup.add(roofComb);
    crestGeo.dispose();

    const sunFinial = markNamedPart(makeMesh('temple_sun_finial', makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.10 * S, 0.14 * S], [0.22 * S, 0.28 * S], [0.12 * S, 0.42 * S], [0, 0.46 * S]
    ], 12), matGold));
    sunFinial.position.set(0, crestBaseY + L.crestH - 0.04 * S, -0.06 * S);
    animGroup.add(sunFinial);

    const jadeInlayGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.08 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const inlay = makeMesh(`temple_crest_jade_${sgn > 0 ? 'l' : 'r'}`, jadeInlayGeo, matJade);
        inlay.position.set(sgn * L.sanctW * 0.24, crestBaseY + L.crestH * 0.28, 0.08 * S);
        inlay.rotation.z = Math.PI * 0.25;
        animGroup.add(inlay);
    }
    jadeInlayGeo.dispose();

    const matSunDecal = makeCanvasDecal('mat_pyr_sun_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.darkStone, primaryColor: pal.gold, accentColor: pal.jade });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('temple_sun_plaque_front', sanctFrieze, matSunDecal, [L.sanctW * 0.48, sanctFriezeH * 0.78], {
        face: '+z', surfaceOffset: 0.015 * S, parent: animGroup
    });
    mountSurfaceDecal('temple_sun_plaque_rear', sanctFrieze, matSunDecal, [L.sanctW * 0.44, sanctFriezeH * 0.74], {
        face: '-z', surfaceOffset: 0.015 * S, parent: animGroup
    });

    const mossSpecs = [
        [1, 3.25 * S, 2.85 * S, 0.42 * S, 1.35, 0.72, 1.15],
        [2, 3.55 * S, -2.65 * S, 0.48 * S, 1.25, 0.80, 1.30],
        [3, -3.45 * S, -3.05 * S, 0.38 * S, 1.20, 0.74, 1.10],
        [4, 2.85 * S, 3.35 * S, 0.30 * S, 1.15, 0.68, 1.05]
    ];
    for (const [mi, mx, mz, mr, sx, sy, sz] of mossSpecs) {
        const bGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + mi * 7 });
        const bush = makeMesh(`pyramid_jungle_moss_${mi}`, bGeo, matMoss);
        bush.position.set(mx, L.plinthH + mr * sy * 0.46, mz);
        bush.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(bush);
        bGeo.dispose();
    }

    if (hasBraziersAndStele) {
        const brazierBaseGeo = makeLatheProfile([
            [0, 0], [L.rBrazier * 1.12, 0.02 * S], [L.rBrazier * 0.82, 0.14 * S],
            [L.rBrazier * 0.64, 0.46 * S], [L.rBrazier * 1.24, 0.66 * S],
            [L.rBrazier * 1.18, 0.76 * S], [L.rBrazier * 0.86, 0.72 * S], [0, 0.66 * S]
        ], 12);
        const brazierRimGeo = makeLatheProfile([
            [0, 0.68 * S], [L.rBrazier * 1.30, 0.68 * S], [L.rBrazier * 1.30, 0.77 * S],
            [L.rBrazier * 1.10, 0.77 * S], [0, 0.72 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(L.rEmber, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.15, scaleY: 1.35, scaleZ: 1.15, seed: 88 });

        const lowerBraziers = [
            ['fl', 0.44, 0.84],
            ['fr', -0.44, 0.84]
        ];
        for (const [tag, xr, zr] of lowerBraziers) {
            const ped = markNamedPart(makeMesh(`pyramid_brazier_${tag}`, brazierBaseGeo, matDarkStone));
            placeOnPlinth(ped, plinthMesh, { xRatio: xr, zRatio: zr, margin: 0.26 * S, embed: 0.03 * S });
            animGroup.add(ped);
            const rim = makeMesh(`pyramid_brazier_rim_${tag}`, brazierRimGeo, matGold);
            rim.position.copy(ped.position);
            const ember = makeMesh(`pyramid_brazier_ember_${tag}`, emberGeo, matFire, false);
            ember.position.set(ped.position.x, ped.position.y + 0.76 * S, ped.position.z);
            animGroup.add(rim, ember);
        }

        const topBrazierOffX = Math.min(L.topTerraceW * 0.40, L.sanctW * 0.5 + 0.34 * S);
        const topBrazierZ = Math.min(L.topTerraceW * 0.40, L.sanctD * 0.5 + 0.18 * S);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'top_l' : 'top_r';
            const bx = sgn * topBrazierOffX;
            const by = L.pyramidTopY - 0.03 * S;
            const ped = makeMesh(`pyramid_brazier_${tag}`, brazierBaseGeo, matDarkStone);
            ped.position.set(bx, by, topBrazierZ);
            ped.scale.setScalar(0.84);
            const rim = makeMesh(`pyramid_brazier_rim_${tag}`, brazierRimGeo, matGold);
            rim.position.set(bx, by, topBrazierZ);
            rim.scale.setScalar(0.84);
            const ember = makeMesh(`pyramid_brazier_ember_${tag}`, emberGeo, matFire, false);
            ember.position.set(bx, by + 0.64 * S, topBrazierZ);
            ember.scale.setScalar(0.84);
            animGroup.add(ped, rim, ember);
        }
        brazierBaseGeo.dispose(); brazierRimGeo.dispose(); emberGeo.dispose();

        const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.58 * S, 0.07 * S, 2, 2.4, 0.86));
        const ruffGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.12, scaleY: 1.08, scaleZ: 0.56, seed: 42 });
        const eyeGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        const serpentZ = Math.min(L.plinthD * 0.5 - 0.36 * S, L.stairFootZ + 0.24 * S);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.stairW * 0.5 + L.alfardaW * 0.5 - 0.02 * S);
            const head = markNamedPart(makeMesh(`serpent_head_${side}`, snoutGeo, matStone));
            head.position.set(sx, L.plinthH + 0.24 * S, serpentZ);
            const ruff = makeMesh(`serpent_ruff_${side}`, ruffGeo, matJade);
            ruff.position.set(sx, L.plinthH + 0.28 * S, serpentZ - 0.22 * S);
            animGroup.add(head, ruff);
            for (const ex of [-1, 1]) {
                const eye = makeMesh(`serpent_eye_${side}_${ex > 0 ? 'l' : 'r'}`, eyeGeo, matGold);
                eye.position.set(sx + ex * 0.16 * S, L.plinthH + 0.36 * S, serpentZ + 0.16 * S);
                animGroup.add(eye);
            }
        }
        snoutGeo.dispose(); ruffGeo.dispose(); eyeGeo.dispose();

        const steleMesh = markNamedPart(makeMesh('ceremonial_stele_monolith', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 1.56 * S, 0.32 * S, 0.06 * S, 2, 2.4, 0.90)), matStone));
        placeOnPlinth(steleMesh, plinthMesh, { xRatio: -0.74, zRatio: 0.62, margin: 0.34 * S, embed: 0.04 * S });
        steleMesh.rotation.y = 0.28;
        animGroup.add(steleMesh);

        const matGlyphDecal = makeCanvasDecal('mat_pyr_stele_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stone, primaryColor: pal.darkStone, accentColor: pal.gold });
        }, { width: 512, height: 512, roughness: 0.78, metalness: 0.06 });
        mountSurfaceDecal('ceremonial_stele_glyph', steleMesh, matGlyphDecal, [0.54 * S, 1.12 * S], {
            face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
        });
    }

    const crestTopY = crestBaseY + L.crestH + 0.42 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.stairFootZ + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crestTopY + 0.04 * S, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pyramid_lower',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.pyramidTopY * 0.52) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.pyramidTopY * 0.52) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pyramid_upper',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.pyramidTopY * 0.52 + (crestTopY - L.pyramidTopY * 0.52) * 0.5, -0.04 * S],
        halfExtents: [L.topTierW * 0.52, (crestTopY - L.pyramidTopY * 0.52) * 0.5, L.topTierW * 0.52],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}