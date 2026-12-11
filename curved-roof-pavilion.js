// Asset: curved_roof_pavilion | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// East Asian garden pavilion with sweeping flared curved roof(s), stepped stone plinth, lattice balustrades & hanging lanterns.
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'curved_roof_pavilion',
    name: 'Curved Roof Pavilion',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'pavilion', 'ancient_china', 'curved_roof', 'garden', 'east_asian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_vermilion', options: ['imperial_vermilion', 'jade_garden', 'ink_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofTier: { type: 'select', group: 'structure', default: 'double_eave', options: ['single_eave', 'double_eave'] },
        hasLanternsAndBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Double-Eave',
            values: { colorway: 'imperial_vermilion', accentColor: '', footprintWidth: 4.2, roofTier: 'double_eave', hasLanternsAndBridge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Quiet Cedar Gazebo',
            values: { colorway: 'ink_cedar', accentColor: '', footprintWidth: 3.6, roofTier: 'single_eave', hasLanternsAndBridge: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Palace Pavilion',
            values: { colorway: 'imperial_vermilion', accentColor: '', footprintWidth: 4.8, roofTier: 'double_eave', hasLanternsAndBridge: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Jade Lantern',
            values: { colorway: 'jade_garden', accentColor: '#FF9E2C', footprintWidth: 3.9, roofTier: 'double_eave', hasLanternsAndBridge: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Single-Eave Garden',
            values: { colorway: 'jade_garden', accentColor: '#FFBE42', footprintWidth: 4.5, roofTier: 'single_eave', hasLanternsAndBridge: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stone_arch_garden_bridge', 'ornate_palace_lantern_post', 'bonsai_pine_courtyard_rock', 'carved_wooden_tea_table_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_vermilion', 'jade_garden', 'ink_cedar'], 'imperial_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofTier = pick(options.roofTier, ['single_eave', 'double_eave'], 'double_eave');
    const hasLanternsAndBridge = options.hasLanternsAndBridge !== undefined ? Boolean(options.hasLanternsAndBridge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofTier, hasLanternsAndBridge, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_vermilion: {
            pillar: '#A8322E', timber: '#683E24', stone: '#8B919A', stoneLight: '#C5C9CF',
            roof: '#C98A2C', roofTrim: '#E2B44F', lantern: '#D93B3B', foliage: '#3B7D48', glow: '#FF9E2C'
        },
        jade_garden: {
            pillar: '#7A352E', timber: '#5B3A24', stone: '#7C8789', stoneLight: '#BFC7C4',
            roof: '#2A6B5C', roofTrim: '#D8A94B', lantern: '#C9413A', foliage: '#4B8E4E', glow: '#FFBE42'
        },
        ink_cedar: {
            pillar: '#6E4528', timber: '#4B2F1D', stone: '#737A84', stoneLight: '#B4BAC2',
            roof: '#3C4654', roofTrim: '#C49A52', lantern: '#C84C32', foliage: '#2F6F46', glow: '#FFA83E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isDouble = roofTier === 'double_eave';

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthD: 4.55 * S,
        plinthH: 0.22 * S,
        deckW: (footprintWidth + 0.42) * S,
        deckD: 3.72 * S,
        deckH: 0.28 * S,
        colSpanX: (footprintWidth - 0.36) * S,
        colSpanZ: 2.94 * S,
        colH: 2.38 * S,
        rCol: 0.135 * S,
        rDrum: 0.21 * S,
        drumH: 0.22 * S,
        roofW: (footprintWidth + 1.08) * S,
        roofD: 4.38 * S,
        pitchH: (isDouble ? 1.25 : 1.72) * S,
        roofThick: 0.15 * S,
        roofSag: Math.max(0.14, roleProfile.roofSag || 0.14) * S,
        upperBoxW: (footprintWidth - 0.92) * S,
        upperBoxD: 2.16 * S,
        upperBoxH: 0.72 * S,
        upperRoofW: (footprintWidth + 0.18) * S,
        upperRoofD: 3.16 * S,
        upperPitchH: 1.28 * S,
        balH: 0.68 * S
    });

    const matStone = makeMat('mat_pav_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matStoneLight = makeMat('mat_pav_marble', 'stone_mineral', { color: pal.stoneLight, roughness: 0.80, metalness: 0.03 });
    const matPillar = makeMat('mat_pav_pillar', 'wood_natural', { color: pal.pillar, roughness: 0.56, metalness: 0.04 });
    const matTimber = makeMat('mat_pav_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_pav_roof', 'primary_surface', { color: pal.roof, roughness: 0.44, metalness: 0.08, microKind: 'roof_tiles' });
    const matBrass = makeMat('mat_pav_brass', 'metal_hardware', { color: pal.roofTrim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_pav_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matLanternCloth = makeMat('mat_pav_lantern_cloth', 'cloth_accent', {
        color: pal.lantern, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matFoliage = makeMat('mat_pav_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_pav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pav_stone) matByName.mat_pav_stone.color.set(p.stone);
        if (matByName.mat_pav_marble) matByName.mat_pav_marble.color.set(p.stoneLight);
        if (matByName.mat_pav_pillar) matByName.mat_pav_pillar.color.set(p.pillar);
        if (matByName.mat_pav_timber) matByName.mat_pav_timber.color.set(p.timber);
        if (matByName.mat_pav_roof) matByName.mat_pav_roof.color.set(p.roof);
        if (matByName.mat_pav_brass) matByName.mat_pav_brass.color.set(p.roofTrim);
        if (matByName.mat_pav_foliage) matByName.mat_pav_foliage.color.set(p.foliage);
        if (matByName.mat_pav_lantern_cloth) {
            matByName.mat_pav_lantern_cloth.color.set(p.lantern);
            setDayEmissive(matByName.mat_pav_lantern_cloth, g, 0.05);
            setNightEmissive(matByName.mat_pav_lantern_cloth, g, 0.45);
        }
        if (matByName.mat_pav_glow) {
            matByName.mat_pav_glow.color.set(g);
            setDayEmissive(matByName.mat_pav_glow, g, 0.22);
            setNightEmissive(matByName.mat_pav_glow, g, 1.50);
        }
    });

    const plinthBase = markNamedPart(makeMesh('pavilion_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckBaseY = L.plinthH - 0.02 * S;
    const deckTopY = deckBaseY + L.deckH;
    const plinthDeck = markNamedPart(makeMesh('pavilion_stone_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45), matStoneLight));
    plinthDeck.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(plinthDeck);

    const stairW = 1.24 * S;
    const stairDepth = 0.54 * S;
    const stairFrontZ = L.deckD * 0.5 + stairDepth;
    for (let st = 0; st < 3; st++) {
        const t = st / 3;
        const stepH = (L.deckH * (1 - t * 0.66)) + 0.02 * S;
        const stepD = (stairDepth / 3) + 0.02 * S;
        const stepZ = L.deckD * 0.5 + (st + 0.5) * (stairDepth / 3) - 0.01 * S;
        const stepMesh = makeMesh(`pavilion_stair_tread_${st + 1}`, makeRoundedBox(stairW - st * 0.016 * S, stepH, stepD, 0.02 * S, 1, 2.5), matStoneLight);
        stepMesh.position.set(0, deckBaseY + stepH * 0.5, stepZ);
        animGroup.add(stepMesh);
    }
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.deckH + 0.14 * S, stairDepth + 0.08 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`pavilion_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sgn * (stairW * 0.5 + 0.09 * S), deckBaseY + (L.deckH + 0.14 * S) * 0.5, L.deckD * 0.5 + stairDepth * 0.5);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const medallionGeo = makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.88 * S, 0.018 * S], [0.80 * S, 0.028 * S], [0, 0.028 * S]
    ], 24);
    const floorMedallion = makeMesh('pavilion_floor_medallion', medallionGeo, matStone);
    floorMedallion.position.set(0, deckTopY - 0.008 * S, 0);
    animGroup.add(floorMedallion);

    const tableTopGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.52 * S, 0.03 * S], [0.50 * S, 0.08 * S], [0, 0.08 * S]
    ], 20);
    const tablePedGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.06 * S], [0.11 * S, 0.24 * S], [0.16 * S, 0.44 * S], [0, 0.44 * S]
    ], 16);
    const teaTableTopY = deckTopY + 0.50 * S;
    const teaTablePed = makeMesh('pavilion_tea_table_base', tablePedGeo, matTimber);
    teaTablePed.position.set(0, deckTopY + 0.01 * S, 0);
    const teaTableTop = markNamedPart(makeMesh('pavilion_tea_table', tableTopGeo, matPillar));
    teaTableTop.position.set(0, teaTableTopY - 0.08 * S, 0);
    animGroup.add(teaTablePed, teaTableTop);

    const stoolGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.20 * S, 0.14 * S], [0.18 * S, 0.28 * S], [0.15 * S, 0.30 * S], [0, 0.30 * S]
    ], 14);
    for (const [si, sx, sz] of [[1, -0.78 * S, 0.14 * S], [2, 0.78 * S, -0.14 * S]]) {
        const stool = makeMesh(`pavilion_stool_${si}`, stoolGeo, matTimber);
        stool.position.set(sx, deckTopY - 0.01 * S, sz);
        animGroup.add(stool);
    }
    stoolGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum, 0], [L.rDrum * 1.04, L.drumH * 0.38], [L.rDrum * 0.92, L.drumH * 0.76], [L.rCol * 1.18, L.drumH], [0, L.drumH]
    ], 18);
    const colGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.04, 0], [L.rCol, L.colH * 0.5], [L.rCol * 0.92, L.colH], [0, L.colH]
    ], 16);
    const halfColX = L.colSpanX * 0.5;
    const halfColZ = L.colSpanZ * 0.5;
    const colBaseY = deckTopY + L.drumH - 0.03 * S;
    const colTopY = colBaseY + L.colH;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const drum = makeMesh(`pavilion_drum_${tag}`, drumGeo, matStoneLight);
            drum.position.set(sx * halfColX, deckTopY - 0.015 * S, sz * halfColZ);
            const col = markNamedPart(makeMesh(`pavilion_column_${tag}`, colGeo, matPillar));
            col.position.set(sx * halfColX, colBaseY, sz * halfColZ);
            animGroup.add(drum, col);
        }
    }
    drumGeo.dispose();
    colGeo.dispose();

    const balTopY = deckTopY + L.balH;
    const balMidY = deckTopY + L.balH * 0.52;
    const balBotY = deckTopY + 0.14 * S;
    const addBalustradeSpan = (prefix, pA, pB, postCount) => {
        makeStrutBetween(`${prefix}_top_rail`, [pA[0], balTopY, pA[2]], [pB[0], balTopY, pB[2]], 0.048 * S, matPillar, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`${prefix}_bot_rail`, [pA[0], balBotY, pA[2]], [pB[0], balBotY, pB[2]], 0.042 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        for (let i = 1; i <= postCount; i++) {
            const u = i / (postCount + 1);
            const bx = pA[0] + (pB[0] - pA[0]) * u;
            const bz = pA[2] + (pB[2] - pA[2]) * u;
            makeStrutBetween(`${prefix}_baluster_${i}`, [bx, deckTopY - 0.01 * S, bz], [bx, balTopY, bz], 0.026 * S, matTimber, { parent: animGroup, embed: 0.015 * S });
        }
        makeStrutBetween(`${prefix}_mid_bar`, [pA[0], balMidY, pA[2]], [pB[0], balMidY, pB[2]], 0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    };

    addBalustradeSpan('bal_back', [-halfColX, deckTopY, -halfColZ], [halfColX, deckTopY, -halfColZ], 5);
    addBalustradeSpan('bal_left', [halfColX, deckTopY, -halfColZ], [halfColX, deckTopY, halfColZ], 4);
    addBalustradeSpan('bal_right', [-halfColX, deckTopY, -halfColZ], [-halfColX, deckTopY, halfColZ], 4);

    const entryHalfW = stairW * 0.52;
    const newelGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.070 * S, L.balH * 0.92], [0.095 * S, L.balH * 1.04],
        [0.068 * S, L.balH * 1.18], [0.024 * S, L.balH * 1.28], [0, L.balH * 1.32]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * entryHalfW;
        const newel = makeMesh(`pavilion_entry_newel_${tag}`, newelGeo, matStoneLight);
        newel.position.set(nx, deckTopY - 0.01 * S, halfColZ);
        animGroup.add(newel);
        addBalustradeSpan(`bal_front_${tag}`, [sgn * halfColX, deckTopY, halfColZ], [nx, deckTopY, halfColZ], 2);
    }
    newelGeo.dispose();

    const beamY = colTopY - 0.10 * S;
    const beamH = 0.22 * S;
    const beamT = 0.20 * S;
    const fbBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX + 0.34 * S, beamH, beamT, 0.03 * S, 2, 2.5));
    const lrBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamT, beamH - 0.02 * S, L.colSpanZ - 0.14 * S, 0.03 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const b = makeMesh(`pavilion_beam_${sz > 0 ? 'f' : 'b'}`, fbBeamGeo, matTimber);
        b.position.set(0, beamY, sz * halfColZ);
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`pavilion_beam_${sx > 0 ? 'l' : 'r'}`, lrBeamGeo, matTimber);
        b.position.set(sx * halfColX, beamY, 0);
        animGroup.add(b);
    }
    fbBeamGeo.dispose();
    lrBeamGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.36 * S, 0.02 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        for (const frac of [-0.36, 0, 0.36]) {
            const br = makeMesh(`dougong_fb_${sz > 0 ? 'f' : 'b'}_${Math.round((frac + 1) * 10)}`, bracketGeo, matBrass);
            br.position.set(frac * L.colSpanX, beamY + 0.12 * S, sz * (halfColZ + 0.10 * S));
            animGroup.add(br);
        }
    }
    bracketGeo.dispose();

    const roofBaseY = colTopY + 0.02 * S;
    const lowerRoof = markNamedPart(makeMesh(
        'pavilion_roof_lower',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    lowerRoof.position.set(0, roofBaseY, 0);
    animGroup.add(lowerRoof);

    const buildGablePair = (prefix, gableXDist, halfD, rW, rPitch, rD, rSag, baseY, mat) => {
        const pts = [[-halfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -halfD + (k / 8) * halfD * 2;
            const gy = evalFlaredRoofY(gableXDist, gz, rW, rPitch, rD, rSag, 'x') + 0.03 * S;
            pts.push([gz, gy]);
        }
        pts.push([halfD, -0.02 * S]);
        const gGeo = makeBeveledExtrude(pts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`${prefix}_${sgn > 0 ? 'l' : 'r'}`, gGeo, mat);
            gMesh.position.set(sgn * gableXDist, baseY, 0);
            animGroup.add(gMesh);
        }
        gGeo.dispose();
    };

    buildGablePair('pavilion_lower_gable', halfColX - 0.02 * S, halfColZ * 0.94, L.roofW, L.pitchH, L.roofD, L.roofSag, roofBaseY, matTimber);

    let crownBaseY = roofBaseY;
    let crownPitchH = L.pitchH;
    let crownRoofW = L.roofW;

    if (isDouble) {
        const clerestoryBaseY = roofBaseY + L.pitchH * 0.56;
        const clerestory = markNamedPart(makeMesh(
            'pavilion_upper_clerestory',
            makeRoundedBox(L.upperBoxW, L.upperBoxH, L.upperBoxD, 0.04 * S, 2, 2.5, 0.94),
            matPillar
        ));
        clerestory.position.set(0, clerestoryBaseY + L.upperBoxH * 0.5, 0);
        animGroup.add(clerestory);

        const friezeTrim = makeMesh('pavilion_upper_frieze', makeRoundedBox(L.upperBoxW + 0.10 * S, 0.14 * S, L.upperBoxD + 0.10 * S, 0.025 * S, 2, 2.5), matBrass);
        friezeTrim.position.set(0, clerestoryBaseY + L.upperBoxH - 0.08 * S, 0);
        animGroup.add(friezeTrim);

        const upperRoofY = clerestoryBaseY + L.upperBoxH - 0.05 * S;
        const upperRoof = markNamedPart(makeMesh(
            'pavilion_roof_upper',
            makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofThick * 0.88, L.roofSag * 0.86, { ridgeAxis: 'x' }),
            matRoof
        ));
        upperRoof.position.set(0, upperRoofY, 0);
        animGroup.add(upperRoof);

        buildGablePair('pavilion_upper_gable', L.upperBoxW * 0.44, L.upperBoxD * 0.45, L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofSag * 0.86, upperRoofY, matTimber);

        crownBaseY = upperRoofY;
        crownPitchH = L.upperPitchH;
        crownRoofW = L.upperRoofW;
    }

    const ridgeY = crownBaseY + crownPitchH + 0.06 * S;
    const ridgeBeam = markNamedPart(makeMesh(
        'pavilion_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(crownRoofW + 0.16 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5)),
        matBrass
    ));
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    const finialPts = [
        [-0.06 * S, -0.04 * S], [0.16 * S, -0.02 * S], [0.28 * S, 0.16 * S],
        [0.24 * S, 0.34 * S], [0.08 * S, 0.24 * S], [-0.02 * S, 0.12 * S]
    ];
    const finialGeo = makeBeveledExtrude(finialPts, 0.12 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const f = makeMesh(`pavilion_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        f.position.set(sgn * (crownRoofW * 0.5 + 0.04 * S), ridgeY + 0.02 * S, 0);
        if (sgn < 0) f.rotation.y = Math.PI;
        animGroup.add(f);
    }
    finialGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.08 * S], [0.10 * S, 0.18 * S],
        [0.14 * S, 0.32 * S], [0.08 * S, 0.48 * S], [0.02 * S, 0.68 * S], [0, 0.72 * S]
    ], 16);
    const roofSpire = markNamedPart(makeMesh('pavilion_roof_spire', spireGeo, matBrass));
    roofSpire.position.set(0, ridgeY + 0.06 * S, 0);
    animGroup.add(roofSpire);

    const frontPlaque = markNamedPart(makeMesh(
        'pavilion_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.44 * S, 0.10 * S, 0.02 * S, 2, 2.5)),
        matTimber
    ));
    frontPlaque.position.set(0, beamY - 0.18 * S, halfColZ + 0.13 * S);
    frontPlaque.rotation.x = 0.14;
    animGroup.add(frontPlaque);

    const frontCrestMat = makeCanvasDecal('mat_pav_front_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.timber, primaryColor: pal.roofTrim, accentColor: pal.pillar });
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('pavilion_front_crest', frontPlaque, frontCrestMat, [0.90 * S, 0.32 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const backPlaque = makeMesh(
        'pavilion_back_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.64 * S, 0.09 * S, 0.02 * S, 2, 2.5)),
        matTimber
    );
    backPlaque.position.set(0, beamY - 0.12 * S, -(halfColZ + 0.12 * S));
    animGroup.add(backPlaque);

    const backCrestMat = makeCanvasDecal('mat_pav_back_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.pillar, primaryColor: pal.roofTrim, accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.20 });
    mountSurfaceDecal('pavilion_back_crest', backPlaque, backCrestMat, [0.50 * S, 0.50 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Asymmetric Hero Focal 1: Sculpted Courtyard Bonsai Pine (clamped inside right-front plinth corner)
    const bonsaiX = -(L.plinthW * 0.5 - 0.48 * S);
    const bonsaiZ = L.plinthD * 0.5 - 0.44 * S;
    const potGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.28 * S, 0.24 * S], [0.31 * S, 0.30 * S], [0.25 * S, 0.32 * S], [0, 0.30 * S]
    ], 16);
    const bonsaiPot = markNamedPart(makeMesh('pavilion_bonsai_pot', potGeo, matStone));
    bonsaiPot.position.set(bonsaiX, L.plinthH - 0.015 * S, bonsaiZ);
    animGroup.add(bonsaiPot);

    const bonsaiTopY = L.plinthH + 0.28 * S;
    makeStrutBetween('bonsai_trunk_lower', [bonsaiX, bonsaiTopY - 0.04 * S, bonsaiZ], [bonsaiX - 0.06 * S, bonsaiTopY + 0.38 * S, bonsaiZ + 0.04 * S], [0.068 * S, 0.048 * S], matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bonsai_trunk_upper', [bonsaiX - 0.06 * S, bonsaiTopY + 0.34 * S, bonsaiZ + 0.04 * S], [bonsaiX + 0.06 * S, bonsaiTopY + 0.68 * S, bonsaiZ - 0.02 * S], [0.046 * S, 0.030 * S], matTimber, { parent: animGroup, embed: 0.02 * S });

    for (const [ci, cx, cy, cz, cr, sx, sy, sz] of [
        [1, bonsaiX + 0.06 * S, bonsaiTopY + 0.74 * S, bonsaiZ - 0.02 * S, 0.28 * S, 1.32, 0.62, 1.18],
        [2, bonsaiX - 0.18 * S, bonsaiTopY + 0.52 * S, bonsaiZ + 0.08 * S, 0.22 * S, 1.24, 0.58, 1.14],
        [3, bonsaiX + 0.20 * S, bonsaiTopY + 0.56 * S, bonsaiZ - 0.08 * S, 0.19 * S, 1.18, 0.56, 1.10]
    ]) {
        const puff = makeMesh(`bonsai_canopy_${ci}`, makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: ci * 17 }), matFoliage);
        puff.position.set(cx, cy, cz);
        animGroup.add(puff);
    }

    // Asymmetric Hero Focal 2: Rear-Left Carved Stone Garden Lantern (clamped inside plinth)
    const gardenLanternX = L.plinthW * 0.5 - 0.44 * S;
    const gardenLanternZ = -(L.plinthD * 0.5 - 0.44 * S);
    const glBase = makeMesh('garden_lantern_pedestal', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.10 * S], [0.10 * S, 0.20 * S],
        [0.09 * S, 0.64 * S], [0.20 * S, 0.74 * S], [0, 0.74 * S]
    ], 12), matStone);
    glBase.position.set(gardenLanternX, L.plinthH - 0.015 * S, gardenLanternZ);
    const glCore = makeMesh('garden_lantern_glow', makeRoundedBox(0.20 * S, 0.24 * S, 0.20 * S, 0.025 * S, 1, 2.5), matGlow, false);
    glCore.position.set(gardenLanternX, L.plinthH + 0.84 * S, gardenLanternZ);
    const glCap = makeMesh('garden_lantern_cap', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.30 * S, 0.05 * S], [0.16 * S, 0.18 * S], [0.04 * S, 0.26 * S], [0, 0.28 * S]
    ], 12), matStoneLight);
    glCap.position.set(gardenLanternX, L.plinthH + 0.94 * S, gardenLanternZ);
    animGroup.add(glBase, glCore, glCap);

    if (hasLanternsAndBridge) {
        const lanternBodyGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.18 * S, 0.10 * S], [0.20 * S, 0.22 * S],
            [0.18 * S, 0.34 * S], [0.08 * S, 0.42 * S], [0, 0.42 * S]
        ], 16);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const tasselGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.020 * S, 0.16 * S], [0, 0.18 * S]
        ], 10);

        const lanternY = beamY - 0.54 * S;
        const lanternAttachY = beamY + 0.06 * S;
        for (const [li, lx, lz] of [
            ['fl', halfColX + 0.22 * S, halfColZ + 0.26 * S],
            ['fr', -(halfColX + 0.22 * S), halfColZ + 0.26 * S],
            ['bl', halfColX + 0.22 * S, -(halfColZ + 0.26 * S)],
            ['br', -(halfColX + 0.22 * S), -(halfColZ + 0.26 * S)]
        ]) {
            makeStrutBetween(`lantern_chain_${li}`, [lx, lanternAttachY, lz], [lx, lanternY + 0.44 * S, lz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            const lBody = markNamedPart(makeMesh(`palace_lantern_${li}`, lanternBodyGeo, matLanternCloth));
            lBody.position.set(lx, lanternY, lz);
            const lCore = makeMesh(`palace_lantern_core_${li}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false);
            lCore.position.set(lx, lanternY + 0.21 * S, lz);
            const lTop = makeMesh(`palace_lantern_top_${li}`, lanternCapGeo, matBrass);
            lTop.position.set(lx, lanternY + 0.40 * S, lz);
            const lBot = makeMesh(`palace_lantern_bot_${li}`, lanternCapGeo, matBrass);
            lBot.position.set(lx, lanternY - 0.03 * S, lz);
            const lTassel = makeMesh(`palace_lantern_tassel_${li}`, tasselGeo, matBrass);
            lTassel.position.set(lx, lanternY - 0.20 * S, lz);
            animGroup.add(lBody, lCore, lTop, lBot, lTassel);
        }
        lanternBodyGeo.dispose();
        lanternCapGeo.dispose();
        tasselGeo.dispose();

        // Asymmetric Bronze Incense Brazier on left-front plinth landing (strictly clamped)
        const censerX = L.plinthW * 0.5 - 0.46 * S;
        const censerZ = L.plinthD * 0.5 - 0.46 * S;
        const censerMesh = markNamedPart(makeMesh('pavilion_bronze_censer', makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.14 * S, 0.16 * S], [0.24 * S, 0.32 * S],
            [0.26 * S, 0.46 * S], [0.22 * S, 0.52 * S], [0.18 * S, 0.48 * S], [0, 0.46 * S]
        ], 16), matBrass));
        censerMesh.position.set(censerX, L.plinthH - 0.015 * S, censerZ);
        const emberCore = makeMesh('pavilion_censer_ember', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.45, scaleZ: 1.2 }), matGlow, false);
        emberCore.position.set(censerX, L.plinthH + 0.46 * S, censerZ);
        animGroup.add(censerMesh, emberCore);
    }

    addSocket('front_entry', animGroup, [0, deckTopY, stairFrontZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.78 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, teaTableTopY + 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_pavilion_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_pavilion_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}