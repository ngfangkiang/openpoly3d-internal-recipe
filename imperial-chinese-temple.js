// Asset: imperial_chinese_temple | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi East Asian Timber & Eaves
// 2-tier flared imperial hall on stepped marble plinth with dou-gong eaves, lanterns, censer & courtyard pine

export const meta = {
    id: 'imperial_chinese_temple',
    name: 'Imperial Chinese Temple',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'temple', 'chinese', 'pagoda', 'shrine', 'ancient_china', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_vermilion', options: ['imperial_vermilion', 'jade_sanctuary', 'celestial_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        roofTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasLanternsAndIncense: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Vermilion Hall',
            values: { colorway: 'imperial_vermilion', accentColor: '', footprintWidth: 4.8, roofTiers: 2, hasLanternsAndIncense: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mountain Wayfarer Shrine',
            values: { colorway: 'imperial_vermilion', accentColor: '', footprintWidth: 4.2, roofTiers: 1, hasLanternsAndIncense: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jade Sanctuary',
            values: { colorway: 'jade_sanctuary', accentColor: '', footprintWidth: 5.4, roofTiers: 2, hasLanternsAndIncense: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Festival Night',
            values: { colorway: 'celestial_indigo', accentColor: '#FF9E2C', footprintWidth: 4.5, roofTiers: 2, hasLanternsAndIncense: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Single-Eave Pavilion',
            values: { colorway: 'jade_sanctuary', accentColor: '#FFBE42', footprintWidth: 5.1, roofTiers: 1, hasLanternsAndIncense: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'imperial_stone_guardian_lion',
        'chinese_palace_lantern',
        'ancient_paifang_archway',
        'courtyard_incense_censer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_vermilion', 'jade_sanctuary', 'celestial_indigo'], 'imperial_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const roofTiers = clampInt(options.roofTiers, 1, 2, 2);
    const hasLanternsAndIncense = options.hasLanternsAndIncense !== undefined ? Boolean(options.hasLanternsAndIncense) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofTiers, hasLanternsAndIncense, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_vermilion: {
            plaster: '#F4E9D8', timber: '#B8322E', darkWood: '#522C1F',
            stone: '#DDD8CE', roof: '#D49A2A', gold: '#DFB14B',
            lantern: '#D63232', glow: '#FF9E2C', pine: '#2E6F40'
        },
        jade_sanctuary: {
            plaster: '#EFECE2', timber: '#9E312B', darkWood: '#4A2B20',
            stone: '#D6D9D4', roof: '#2B7A5E', gold: '#D9AE4E',
            lantern: '#C93838', glow: '#FFBE42', pine: '#3A7D4C'
        },
        celestial_indigo: {
            plaster: '#EAE7E0', timber: '#A82E34', darkWood: '#3D2726',
            stone: '#CFD3DA', roof: '#2B4C7E', gold: '#E2B854',
            lantern: '#DE3B3B', glow: '#FF9E2C', pine: '#2A6345'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile.wallTaper || 0.94;
    const L = strictLayout({
        S,
        roofTiers,
        hasLanternsAndIncense,
        plinthW: (footprintWidth + 1.45) * S,
        plinthLowerH: 0.24 * S,
        plinthD: 5.25 * S,
        terraceW: (footprintWidth + 0.56) * S,
        terraceH: 0.34 * S,
        terraceD: 3.85 * S,
        terraceTopY: (0.24 + 0.32) * S,
        wallW: (footprintWidth - 0.55) * S,
        wallH: 2.25 * S,
        wallD: 2.85 * S,
        porchColX: (footprintWidth * 0.5 - 0.06) * S,
        porchColZ: 1.66 * S,
        roofW: (footprintWidth + 1.05) * S,
        roofD: 4.45 * S,
        pitchH: 1.55 * S,
        roofThick: 0.16 * S,
        roofSag: 0.15 * S,
        upperW: (footprintWidth - 1.35) * S,
        upperH: 1.18 * S,
        upperD: 2.15 * S,
        upperRoofW: (footprintWidth - 0.15) * S,
        upperRoofD: 3.45 * S,
        upperPitchH: 1.32 * S,
        upperRoofSag: 0.14 * S
    });

    const matStone = makeMat('mat_temple_marble', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matPlaster = makeMat('mat_temple_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_temple_vermilion', 'wood_natural', { color: pal.timber, roughness: 0.68, metalness: 0.04 });
    const matDarkWood = makeMat('mat_temple_cedar', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
    const matRoof = makeMat('mat_temple_roof', 'primary_surface', { color: pal.roof, roughness: 0.36, metalness: 0.08, microKind: 'roof_tiles' });
    const matGold = makeMat('mat_temple_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matLantern = makeMat('mat_temple_lantern', 'cloth_accent', {
        color: pal.lantern, roughness: 0.48, metalness: 0.02, microKind: 'cloth_fold',
        emissive: pal.lantern, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 0.65
    });
    const matPine = makeMat('mat_temple_pine', 'primary_surface', { color: pal.pine, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_temple_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_temple_marble) matByName.mat_temple_marble.color.set(p.stone);
        if (matByName.mat_temple_plaster) matByName.mat_temple_plaster.color.set(p.plaster);
        if (matByName.mat_temple_vermilion) matByName.mat_temple_vermilion.color.set(p.timber);
        if (matByName.mat_temple_cedar) matByName.mat_temple_cedar.color.set(p.darkWood);
        if (matByName.mat_temple_roof) matByName.mat_temple_roof.color.set(p.roof);
        if (matByName.mat_temple_gold) matByName.mat_temple_gold.color.set(p.gold);
        if (matByName.mat_temple_pine) matByName.mat_temple_pine.color.set(p.pine);
        if (matByName.mat_temple_lantern) {
            matByName.mat_temple_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_temple_lantern, p.lantern, 0.08);
            setNightEmissive(matByName.mat_temple_lantern, p.lantern, 0.65);
        }
        if (matByName.mat_temple_glow) {
            matByName.mat_temple_glow.color.set(g);
            setDayEmissive(matByName.mat_temple_glow, g, 0.22);
            setNightEmissive(matByName.mat_temple_glow, g, 1.45);
        }
    });

    // 1. Stepped Marble Sumeru Plinth & Ceremonial Front Stairs
    const plinthLower = markNamedPart(makeMesh('temple_plinth_lower', makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLower);

    const terrace = markNamedPart(makeMesh('temple_marble_terrace', makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.06 * S, 2, 2.45), matStone));
    terrace.position.set(0, L.plinthLowerH - 0.02 * S + L.terraceH * 0.5, 0);
    animGroup.add(terrace);

    const terraceBand = makeMesh('temple_terrace_trim', makeRoundedBox(L.terraceW + 0.10 * S, 0.08 * S, L.terraceD + 0.10 * S, 0.025 * S, 1, 2.5), matStone);
    terraceBand.position.set(0, L.terraceTopY - 0.05 * S, 0);
    animGroup.add(terraceBand);

    const stairW = 1.44 * S;
    const stairZ0 = L.terraceD * 0.5 - 0.04 * S;
    for (let st = 0; st < 3; st++) {
        const stepH = (L.terraceH - 0.02 * S) * ((3 - st) / 3);
        const stepD = 0.20 * S;
        const stepMesh = makeMesh(`temple_stair_step_${st + 1}`, makeRoundedBox(stairW - 0.04 * S, stepH, stepD, 0.02 * S, 1, 2.5), matStone);
        stepMesh.position.set(0, L.plinthLowerH - 0.015 * S + stepH * 0.5, stairZ0 + (st + 0.5) * stepD);
        animGroup.add(stepMesh);
    }
    const dragonRamp = makeMesh('temple_dragon_ramp', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.08 * S, 0.68 * S, 0.02 * S, 1, 2.5)), matStone);
    dragonRamp.position.set(0, L.plinthLowerH + L.terraceH * 0.52, stairZ0 + 0.30 * S);
    dragonRamp.rotation.x = 0.44;
    animGroup.add(dragonRamp);

    const cheekGeo = makeRoundedBox(0.14 * S, L.terraceH + 0.14 * S, 0.66 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`temple_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sgn * (stairW * 0.5 + 0.05 * S), L.plinthLowerH + L.terraceH * 0.48, stairZ0 + 0.28 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Terrace Marble Balustrades (inset inside terrace, clear of columns)
    const railH = 0.36 * S;
    const railY = L.terraceTopY + railH - 0.04 * S;
    const balHalfX = L.terraceW * 0.5 - 0.12 * S;
    const balHalfZ = L.terraceD * 0.5 - 0.12 * S;
    const balPostGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, railH * 0.78], [0.052 * S, railH * 0.88],
        [0.072 * S, railH * 0.98], [0.042 * S, railH * 1.12], [0, railH * 1.18]
    ], 8);
    const balusterGeo = makeRoundedBox(0.055 * S, railH - 0.06 * S, 0.055 * S, 0.012 * S, 1, 2.5);

    const frontSpanW = balHalfX - (stairW * 0.5 + 0.14 * S);
    if (frontSpanW > 0.25 * S) {
        for (const sgn of [-1, 1]) {
            const cx = sgn * (stairW * 0.5 + 0.14 * S + frontSpanW * 0.5);
            const rail = makeMesh(`balustrade_front_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(frontSpanW, 0.075 * S, 0.09 * S, 0.018 * S, 1, 2.5), matStone);
            rail.position.set(cx, railY, balHalfZ);
            animGroup.add(rail);
            for (const bx of [cx - frontSpanW * 0.3, cx + frontSpanW * 0.3]) {
                const bal = makeMesh(`baluster_front_${sgn > 0 ? 'l' : 'r'}_${bx > cx ? 'o' : 'i'}`, balusterGeo, matStone);
                bal.position.set(bx, L.terraceTopY + (railH - 0.06 * S) * 0.5 - 0.01 * S, balHalfZ);
                animGroup.add(bal);
            }
            const cornerPost = makeMesh(`bal_newel_front_${sgn > 0 ? 'l' : 'r'}`, balPostGeo, matStone);
            cornerPost.position.set(sgn * balHalfX, L.terraceTopY - 0.02 * S, balHalfZ);
            animGroup.add(cornerPost);
        }
    }
    const sideRailLen = balHalfZ * 2 - 0.12 * S;
    for (const sgn of [-1, 1]) {
        const sRail = makeMesh(`balustrade_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.075 * S, sideRailLen, 0.018 * S, 1, 2.5), matStone);
        sRail.position.set(sgn * balHalfX, railY, 0);
        animGroup.add(sRail);
        for (const bz of [-0.95 * S, 0, 0.95 * S]) {
            const bal = makeMesh(`baluster_side_${sgn > 0 ? 'l' : 'r'}_${bz === 0 ? 'm' : bz > 0 ? 'f' : 'b'}`, balusterGeo, matStone);
            bal.position.set(sgn * balHalfX, L.terraceTopY + (railH - 0.06 * S) * 0.5 - 0.01 * S, bz);
            animGroup.add(bal);
        }
        const backPost = makeMesh(`bal_newel_back_${sgn > 0 ? 'l' : 'r'}`, balPostGeo, matStone);
        backPost.position.set(sgn * balHalfX, L.terraceTopY - 0.02 * S, -balHalfZ);
        animGroup.add(backPost);
    }
    const backRail = makeMesh('balustrade_back', makeRoundedBox(balHalfX * 2 - 0.12 * S, 0.075 * S, 0.09 * S, 0.018 * S, 1, 2.5), matStone);
    backRail.position.set(0, railY, -balHalfZ);
    animGroup.add(backRail);
    for (const bx of [-1.2 * S, 0, 1.2 * S]) {
        const bal = makeMesh(`baluster_back_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, balusterGeo, matStone);
        bal.position.set(bx, L.terraceTopY + (railH - 0.06 * S) * 0.5 - 0.01 * S, -balHalfZ);
        animGroup.add(bal);
    }
    balPostGeo.dispose();
    balusterGeo.dispose();

    // 2. Sanctuary Core, Stone Dado & 8 Vermilion Perimeter Columns
    const wallBaseY = L.terraceTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('temple_sanctuary_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.05 * S, 2, 2.45, wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('temple_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.42 * S, L.wallD + 0.10 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.21 * S, 0);
    animGroup.add(stoneDado);

    const rCol = 0.115 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.48, 0], [rCol * 1.45, 0.16 * S], [rCol * 1.15, 0.22 * S],
        [rCol * 1.04, 0.26 * S], [rCol * 0.96, L.wallH - 0.12 * S],
        [rCol * 1.16, L.wallH - 0.04 * S], [rCol * 1.16, L.wallH + 0.06 * S], [0, L.wallH + 0.06 * S]
    ], 10);
    const colBaseGeo = makeLatheProfile([
        [0, 0], [rCol * 1.58, 0], [rCol * 1.52, 0.14 * S], [rCol * 1.28, 0.20 * S], [0, 0.20 * S]
    ], 10);
    const colXs = [-L.porchColX, -L.porchColX * 0.34, L.porchColX * 0.34, L.porchColX];
    for (const sz of [-1, 1]) {
        for (let ci = 0; ci < colXs.length; ci++) {
            const cx = colXs[ci];
            const cz = sz * L.porchColZ;
            const col = makeMesh(`temple_col_${sz > 0 ? 'f' : 'b'}_${ci + 1}`, colGeo, matTimber);
            col.position.set(cx, wallBaseY, cz);
            const cBase = makeMesh(`temple_col_base_${sz > 0 ? 'f' : 'b'}_${ci + 1}`, colBaseGeo, matStone);
            cBase.position.set(cx, wallBaseY, cz);
            animGroup.add(col, cBase);
        }
    }
    colGeo.dispose();
    colBaseGeo.dispose();

    // Architrave Eave Beams & Dou-Gong Bracket Blocks
    const beamY = wallBaseY + L.wallH - 0.08 * S;
    const fbBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.porchColX * 2 + 0.42 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, L.porchColZ * 2 - 0.16 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const b = makeMesh(`eave_beam_${sz > 0 ? 'front' : 'back'}`, fbBeamGeo, matTimber);
        b.position.set(0, beamY, sz * L.porchColZ);
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const sb = makeMesh(`eave_beam_${sx > 0 ? 'left' : 'right'}`, sideBeamGeo, matTimber);
        sb.position.set(sx * L.porchColX, beamY, 0);
        animGroup.add(sb);
    }
    fbBeamGeo.dispose();
    sideBeamGeo.dispose();

    const dougongGeo = makeRoundedBox(0.26 * S, 0.16 * S, 0.36 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (let ci = 0; ci < colXs.length; ci++) {
            const dg = makeMesh(`dougong_${sz > 0 ? 'f' : 'b'}_${ci + 1}`, dougongGeo, matGold);
            dg.position.set(colXs[ci], beamY + 0.14 * S, sz * (L.porchColZ + 0.04 * S));
            animGroup.add(dg);
        }
    }
    dougongGeo.dispose();

    // Front Ceremonial Door & Imperial Name Plaque Decal
    const doorW = 1.24 * S, doorH = 1.68 * S;
    const doorFrame = markNamedPart(makeMesh('temple_front_door', makeRecessedPanel(doorW, doorH, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matDarkWood));
    doorFrame.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const studGeo = makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 6, amp: 0.02 });
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`door_knocker_${sx > 0 ? 'l' : 'r'}`, studGeo, matGold);
        stud.position.set(sx * 0.16 * S, wallBaseY + doorH * 0.48, L.wallD * 0.5 + 0.03 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const plaqueBox = markNamedPart(makeMesh('temple_name_plaque', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.44 * S, 0.12 * S, 0.025 * S, 1, 2.5)), matGold));
    plaqueBox.position.set(0, beamY - 0.02 * S, L.porchColZ + 0.14 * S);
    animGroup.add(plaqueBox);

    const plaqueDecalMat = makeCanvasDecal('mat_temple_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: '#1E2430', primaryColor: pal.gold, accentColor: pal.timber });
        ctx2d.fillStyle = '#1B2230';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = Math.max(4, w * 0.02);
        ctx2d.strokeRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#F7D57E';
        ctx2d.font = `bold ${Math.round(h * 0.28)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IMPERIAL HALL', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('temple_plaque_face', plaqueBox, plaqueDecalMat, [1.02 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Glowing Lattice Windows on All 4 Facades (Front x2, Back x2, Left x1, Right x1)
    const winFrameGeo = makeRecessedPanel(0.74 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.86 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.24 * S;
    const taperAtWin = 1 - (1 - wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - wallTaper), L.wallH);
    const frontWinX = Math.min(L.wallW * 0.32, 1.32 * S);
    const winSpecs = [
        [1, frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, frontWinX * 0.72, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -frontWinX * 0.72, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [6, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`temple_win_frame_${wi}`, winFrameGeo, matDarkWood);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`temple_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`temple_win_sill_${wi}`, sillGeo, matDarkWood);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // 3. Lower Sweeping Flared Roof & Gable Walls (ridgeAxis: 'x')
    const roofBaseY = wallBaseY + L.wallH - 0.02 * S;
    const lowerRoof = markNamedPart(makeMesh('temple_lower_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    lowerRoof.position.set(0, roofBaseY, 0);
    animGroup.add(lowerRoof);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`temple_lower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 4. Optional Upper Clerestory Tier & Second Flared Roof
    let topRidgeY = roofBaseY + L.pitchH + 0.06 * S;
    let topRidgeW = L.roofW + 0.12 * S;

    if (L.roofTiers >= 2) {
        const upperBaseY = roofBaseY + L.pitchH * 0.58;
        const upperWalls = markNamedPart(makeMesh('temple_upper_clerestory', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.05 * S, 2, 2.45, 0.94), matTimber));
        upperWalls.position.set(0, upperBaseY + L.upperH * 0.5, 0);
        animGroup.add(upperWalls);

        const upWinGeo = makeRoundedBox(0.46 * S, 0.42 * S, 0.06 * S, 0.012 * S, 1, 2.5);
        const upFrameGeo = makeRecessedPanel(0.58 * S, 0.54 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.012 * S);
        const upWinY = upperBaseY + L.upperH * 0.56;
        for (const [ui, ux, uz, ury] of [
            [1, -0.58 * S, L.upperD * 0.49, 0],
            [2, 0.58 * S, L.upperD * 0.49, 0],
            [3, 0, -L.upperD * 0.49, Math.PI],
            [4, L.upperW * 0.49, 0, Math.PI * 0.5],
            [5, -L.upperW * 0.49, 0, -Math.PI * 0.5]
        ]) {
            const uf = makeMesh(`upper_win_frame_${ui}`, upFrameGeo, matDarkWood);
            uf.position.set(ux, upWinY, uz);
            uf.rotation.y = ury;
            const ug = makeMesh(`upper_win_glow_${ui}`, upWinGeo, matGlow, false);
            ug.position.set(ux + Math.sin(ury) * 0.02 * S, upWinY, uz + Math.cos(ury) * 0.02 * S);
            ug.rotation.y = ury;
            animGroup.add(uf, ug);
        }
        upWinGeo.dispose();
        upFrameGeo.dispose();

        const upperRoofBaseY = upperBaseY + L.upperH - 0.04 * S;
        const upperRoof = markNamedPart(makeMesh('temple_upper_roof', makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofThick * 0.92, L.upperRoofSag, { ridgeAxis: 'x' }), matRoof));
        upperRoof.position.set(0, upperRoofBaseY, 0);
        animGroup.add(upperRoof);

        const ugHalfD = L.upperD * 0.45;
        const ugPts = [[-ugHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -ugHalfD + (k / 8) * ugHalfD * 2;
            const gy = evalFlaredRoofY(L.upperW * 0.45, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, L.upperRoofSag, 'x') + 0.03 * S;
            ugPts.push([gz, gy]);
        }
        ugPts.push([ugHalfD, -0.02 * S]);
        const upGableGeo = makeBeveledExtrude(ugPts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const ug = makeMesh(`temple_upper_gable_${sgn > 0 ? 'l' : 'r'}`, upGableGeo, matPlaster);
            ug.position.set(sgn * (L.upperW * 0.43), upperRoofBaseY, 0);
            animGroup.add(ug);
        }
        upGableGeo.dispose();

        topRidgeY = upperRoofBaseY + L.upperPitchH + 0.05 * S;
        topRidgeW = L.upperRoofW + 0.10 * S;
    }

    // Imperial Ridge Beam, Chiwen Dragon-Tail Finials & Central Flaming Pearl
    const ridgeBeam = markNamedPart(makeMesh('temple_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(topRidgeW, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matGold));
    ridgeBeam.position.set(0, topRidgeY, 0);
    animGroup.add(ridgeBeam);

    const chiwenPts = [
        [-0.08 * S, 0], [0.10 * S, 0], [0.16 * S, 0.18 * S],
        [0.10 * S, 0.36 * S], [-0.04 * S, 0.42 * S], [-0.14 * S, 0.30 * S], [-0.10 * S, 0.12 * S]
    ];
    const chiwenGeo = makeBeveledExtrude(chiwenPts, 0.14 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const finial = makeMesh(`temple_chiwen_${sgn > 0 ? 'l' : 'r'}`, chiwenGeo, matGold);
        finial.position.set(sgn * (topRidgeW * 0.48), topRidgeY + 0.06 * S, 0);
        if (sgn < 0) finial.rotation.y = Math.PI;
        animGroup.add(finial);
    }
    chiwenGeo.dispose();

    const rPearl = 0.14 * S;
    const pearlGeo = makeLatheProfile([
        [0, 0], [rPearl * 1.15, 0], [rPearl * 0.72, 0.10 * S],
        [rPearl * 1.05, 0.22 * S], [rPearl * 0.92, 0.34 * S],
        [rPearl * 0.32, 0.48 * S], [0, 0.56 * S]
    ], 10);
    const pearlFinial = markNamedPart(makeMesh('temple_ridge_pearl', pearlGeo, matGold));
    pearlFinial.position.set(0, topRidgeY + 0.08 * S, 0);
    animGroup.add(pearlFinial);

    // 5. Palace Lanterns, Bronze Incense Censer, Asymmetric Courtyard Bonsai Pine & Rear Stone Lantern
    if (L.hasLanternsAndIncense) {
        const rLantern = 0.18 * S;
        const lanternBodyGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.52, 0], [rLantern * 0.96, 0.10 * S],
            [rLantern, 0.22 * S], [rLantern * 0.94, 0.34 * S],
            [rLantern * 0.52, 0.44 * S], [0, 0.44 * S]
        ], 10);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.68, 0], [rLantern * 0.58, 0.07 * S], [0, 0.09 * S]
        ], 10);
        const tasselGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.018 * S, 0.20 * S], [0, 0.20 * S]
        ], 8);
        const eaveAttachY = roofBaseY + 0.04 * S;
        const lanternY = beamY - 0.68 * S;
        const lanternZ = L.porchColZ + 0.26 * S;
        for (const sgn of [-1, 1]) {
            const lx = sgn * (L.porchColX * 0.78);
            makeStrutBetween(`lantern_chain_${sgn > 0 ? 'l' : 'r'}`, [lx, eaveAttachY, lanternZ], [lx, lanternY + 0.46 * S, lanternZ], 0.014 * S, matGold, { parent: animGroup, embed: 0.02 * S });
            const lBody = markNamedPart(makeMesh(`palace_lantern_${sgn > 0 ? 'l' : 'r'}`, lanternBodyGeo, matLantern));
            lBody.position.set(lx, lanternY, lanternZ);
            const lTop = makeMesh(`lantern_cap_top_${sgn > 0 ? 'l' : 'r'}`, lanternCapGeo, matGold);
            lTop.position.set(lx, lanternY + 0.42 * S, lanternZ);
            const lBot = makeMesh(`lantern_cap_bot_${sgn > 0 ? 'l' : 'r'}`, lanternCapGeo, matGold);
            lBot.position.set(lx, lanternY + 0.02 * S, lanternZ);
            lBot.rotation.x = Math.PI;
            const lTassel = makeMesh(`lantern_tassel_${sgn > 0 ? 'l' : 'r'}`, tasselGeo, matGold);
            lTassel.position.set(lx, lanternY - 0.22 * S, lanternZ);
            animGroup.add(lBody, lTop, lBot, lTassel);
        }
        lanternBodyGeo.dispose();
        lanternCapGeo.dispose();
        tasselGeo.dispose();

        // Bronze Tripod Incense Censer (front-left plinth forecourt, strictly clamped inside plinth)
        const censerX = -Math.min(L.plinthW * 0.5 - 0.55 * S, 1.48 * S);
        const censerZ = L.plinthD * 0.5 - 0.42 * S;
        const rCenser = 0.22 * S;
        const censerGeo = makeLatheProfile([
            [0, 0], [rCenser * 0.85, 0], [rCenser * 0.72, 0.14 * S],
            [rCenser * 1.08, 0.28 * S], [rCenser * 0.96, 0.46 * S],
            [rCenser * 1.12, 0.52 * S], [rCenser * 0.82, 0.54 * S], [0, 0.46 * S]
        ], 10);
        const censer = markNamedPart(makeMesh('temple_incense_censer', censerGeo, matGold));
        censer.position.set(censerX, L.plinthLowerH - 0.02 * S, censerZ);
        animGroup.add(censer);

        const emberMesh = makeMesh('censer_ember_core', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.45 }), matGlow, false);
        emberMesh.position.set(censerX, L.plinthLowerH + 0.46 * S, censerZ);
        animGroup.add(emberMesh);

        // Hero Asymmetric Courtyard Bonsai Pine (front-right plinth corner, strictly clamped inside plinth)
        const pineX = Math.min(L.plinthW * 0.5 - 0.62 * S, 1.62 * S);
        const pineZ = L.plinthD * 0.5 - 0.46 * S;
        const trunkH = 1.28 * S;
        const trunkGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.15 * S, 0.24 * S],
            [0.11 * S, trunkH * 0.6], [0.08 * S, trunkH], [0, trunkH]
        ], 8);
        const pineTrunk = markNamedPart(makeMesh('courtyard_pine_trunk', trunkGeo, matDarkWood));
        pineTrunk.position.set(pineX, L.plinthLowerH - 0.02 * S, pineZ);
        pineTrunk.rotation.z = -0.14 + (rand() - 0.5) * 0.05;
        pineTrunk.rotation.x = 0.06;
        animGroup.add(pineTrunk);

        const puffSpecs = [
            [1, 0.18 * S, trunkH + 0.02 * S, 0.04 * S, 0.48 * S, 1.35, 0.58, 1.15],
            [2, -0.16 * S, trunkH * 0.72, 0.12 * S, 0.36 * S, 1.28, 0.56, 1.12],
            [3, 0.36 * S, trunkH * 0.84, -0.10 * S, 0.34 * S, 1.22, 0.54, 1.10]
        ];
        for (const [pi, dx, dy, dz, rad, sx, sy, sz] of puffSpecs) {
            const puff = makeMesh(`courtyard_pine_puff_${pi}`, makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz }), matPine);
            puff.position.set(pineX + dx, L.plinthLowerH + dy, pineZ + dz);
            animGroup.add(puff);
        }

        // Rear Stone Garden Lantern (back_34 asymmetric detail, strictly inside plinth)
        const rearLX = -Math.min(L.plinthW * 0.5 - 0.56 * S, 1.45 * S);
        const rearLZ = -(L.plinthD * 0.5 - 0.42 * S);
        const stonePostGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.14 * S, 0.12 * S], [0.09 * S, 0.18 * S],
            [0.08 * S, 0.64 * S], [0.15 * S, 0.70 * S], [0.15 * S, 0.76 * S], [0, 0.76 * S]
        ], 8);
        const rearPost = markNamedPart(makeMesh('rear_stone_lantern_post', stonePostGeo, matStone));
        rearPost.position.set(rearLX, L.plinthLowerH - 0.02 * S, rearLZ);
        const rearCore = makeMesh('rear_stone_lantern_core', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false);
        rearCore.position.set(rearLX, L.plinthLowerH + 0.82 * S, rearLZ);
        const rearCapGeo = makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.22 * S, 0.07 * S], [0.08 * S, 0.18 * S], [0, 0.24 * S]
        ], 8);
        const rearCap = makeMesh('rear_stone_lantern_cap', rearCapGeo, matStone);
        rearCap.position.set(rearLX, L.plinthLowerH + 0.90 * S, rearLZ);
        animGroup.add(rearPost, rearCore, rearCap);
    }

    // 6. Standard Architecture Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthLowerH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, topRidgeY + 0.58 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, beamY - 0.02 * S, L.porchColZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthLower, terrace, wallMesh], { name: 'col_temple_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lowerRoof, ridgeBeam], { name: 'col_temple_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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