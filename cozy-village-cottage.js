// Asset: cozy_village_cottage | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature diorama
// Features: tapered half-timber walls, flared ridgeAxis:'x' roof, dormer/chalet variants, asymmetric chimney & garden

export const meta = {
    id: 'cozy_village_cottage',
    name: 'Cozy Village Cottage',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['cottage', 'house', 'village', 'medieval', 'building', 'storybook', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_thatch', options: ['warm_thatch', 'moss_slate', 'berry_storybook'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'storybook_dormer', options: ['storybook_dormer', 'classic_gable', 'steep_chalet'] },
        hasChimneyAndGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Thatch Cottage', values: { colorway: 'warm_thatch', accentColor: '', footprintWidth: 4.2, roofStyle: 'storybook_dormer', hasChimneyAndGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Meadow Hut', values: { colorway: 'warm_thatch', accentColor: '', footprintWidth: 3.6, roofStyle: 'classic_gable', hasChimneyAndGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Berry Manor', values: { colorway: 'berry_storybook', accentColor: '', footprintWidth: 4.8, roofStyle: 'storybook_dormer', hasChimneyAndGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Chalet', values: { colorway: 'moss_slate', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'steep_chalet', hasChimneyAndGarden: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Moss Cottage', values: { colorway: 'moss_slate', accentColor: '#FFBE42', footprintWidth: 4.5, roofStyle: 'classic_gable', hasChimneyAndGarden: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['village_stone_well', 'medieval_garden_fence', 'wooden_flower_cart', 'cobblestone_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_thatch', 'moss_slate', 'berry_storybook'], 'warm_thatch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['storybook_dormer', 'classic_gable', 'steep_chalet'], 'storybook_dormer');
    const hasChimneyAndGarden = options.hasChimneyAndGarden !== undefined ? Boolean(options.hasChimneyAndGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasChimneyAndGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_thatch: { plaster: '#F5EAD6', timber: '#7A4E29', stone: '#7C848F', roof: '#C48B45', trim: '#3E7A56', flower: '#E85D75', grass: '#5BA84B', glow: '#FF9E2C' },
        moss_slate: { plaster: '#ECE6D8', timber: '#5F3D22', stone: '#6E7782', roof: '#425D6E', trim: '#7A9A4E', flower: '#F2B84B', grass: '#4C9243', glow: '#FFAE38' },
        berry_storybook: { plaster: '#F6ECE4', timber: '#683E26', stone: '#767985', roof: '#9B3E4D', trim: '#3B6EA8', flower: '#FF8A80', grass: '#59A64C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_thatch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pitchScale = roofStyle === 'steep_chalet' ? 2.22 : (roofStyle === 'storybook_dormer' ? 1.92 : 1.72);
    const sagScale = roofStyle === 'steep_chalet' ? 0.14 : 0.11;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.05) * S,
        plinthH: 0.24 * S,
        plinthD: 4.55 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.25 * S,
        wallTaper: roleProfile.wallTaper ? clamp(roleProfile.wallTaper, 0.90, 0.95, 0.93) : 0.93,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.18 * S,
        pitchH: pitchScale * S,
        roofThick: 0.18 * S,
        roofSag: sagScale * S,
        doorX: -0.46 * S,
        winFrontX: 0.96 * S,
        hasDormer: roofStyle === 'storybook_dormer',
        isChalet: roofStyle === 'steep_chalet',
        hasChimneyAndGarden
    });

    const matPlaster = makeMat('mat_cottage_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_cottage_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matStone = makeMat('mat_cottage_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matRoof = makeMat('mat_cottage_roof', 'primary_surface', { color: pal.roof, roughness: 0.66, metalness: 0.04, microKind: 'roof_tiles' });
    const matTrim = makeMat('mat_cottage_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.04 });
    const matIron = makeMat('mat_cottage_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_cottage_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_cottage_grass', 'primary_surface', { color: pal.grass, roughness: 0.82, metalness: 0.02 });
    const matFlower = makeMat('mat_cottage_flower', 'cloth_accent', { color: pal.flower, roughness: 0.46, metalness: 0.02 });
    const matGlow = makeMat('mat_cottage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_thatch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cottage_plaster) matByName.mat_cottage_plaster.color.set(p.plaster);
        if (matByName.mat_cottage_timber) matByName.mat_cottage_timber.color.set(p.timber);
        if (matByName.mat_cottage_stone) matByName.mat_cottage_stone.color.set(p.stone);
        if (matByName.mat_cottage_roof) matByName.mat_cottage_roof.color.set(p.roof);
        if (matByName.mat_cottage_trim) matByName.mat_cottage_trim.color.set(p.trim);
        if (matByName.mat_cottage_grass) matByName.mat_cottage_grass.color.set(p.grass);
        if (matByName.mat_cottage_flower) matByName.mat_cottage_flower.color.set(p.flower);
        if (matByName.mat_cottage_glow) {
            matByName.mat_cottage_glow.color.set(g);
            setDayEmissive(matByName.mat_cottage_glow, g, 0.22);
            setNightEmissive(matByName.mat_cottage_glow, g, 1.45);
        }
    });

    // 1. Stepped Diorama Plinth & Front Cobblestone Steps
    const plinth = markNamedPart(makeMesh('cottage_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matGrass));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cobblePad = makeMesh('cottage_cobble_pad', makeRoundedBox(L.wallW + 0.42 * S, 0.08 * S, L.wallD + 0.44 * S, 0.04 * S, 2, 2.5), matStone);
    cobblePad.position.set(0, L.plinthH + 0.02 * S, 0.04 * S);
    animGroup.add(cobblePad);

    const wallBaseY = L.plinthH + 0.04 * S;
    const stepMaxZ = L.plinthD * 0.5 - 0.24 * S;
    const step1 = makeMesh('cottage_porch_step_upper', makeRoundedBox(1.24 * S, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(L.doorX, L.plinthH + 0.06 * S, Math.min(L.wallD * 0.5 + 0.24 * S, stepMaxZ - 0.28 * S));
    const step2 = makeMesh('cottage_porch_step_lower', makeRoundedBox(0.96 * S, 0.07 * S, 0.30 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(L.doorX + 0.04 * S, L.plinthH + 0.03 * S, Math.min(L.wallD * 0.5 + 0.54 * S, stepMaxZ));
    animGroup.add(step1, step2);

    // 2. Tapered Walls, Stone Dado, Corner Quoins & Half-Timber Framing
    const wallMesh = markNamedPart(makeMesh('cottage_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.54 * S;
    const stoneDado = makeMesh('cottage_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, dadoH, L.wallD + 0.08 * S, 0.05 * S, 2, 2.5, 0.97), matStone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`cottage_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const quoinGeo = makeRoundedBox(0.26 * S, 0.20 * S, 0.26 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`cottage_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
            q.position.set(sx * (L.wallW * 0.49), wallBaseY + 0.34 * S, sz * (L.wallD * 0.49));
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    const beltY = wallBaseY + dadoH + 0.05 * S;
    const beltSpanX = L.wallW - 0.30 * S;
    const beltSpanZ = L.wallD - 0.30 * S;
    const beltFbGeo = makeRoundedBox(beltSpanX, 0.12 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const beltLrGeo = makeRoundedBox(0.14 * S, 0.12 * S, beltSpanZ, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`cottage_timber_belt_${sz > 0 ? 'f' : 'b'}`, beltFbGeo, matTimber);
        b.position.set(0, beltY, sz * (L.wallD * 0.49));
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`cottage_timber_belt_${sx > 0 ? 'l' : 'r'}`, beltLrGeo, matTimber);
        b.position.set(sx * (L.wallW * 0.49), beltY, 0);
        animGroup.add(b);
    }
    beltFbGeo.dispose();
    beltLrGeo.dispose();

    // Back wall timber diagonal braces for rich back_34 visual storytelling
    const backWallZ = -(L.wallD * 0.5 * (1 - (1 - L.wallTaper) * 0.55) + 0.02 * S);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`cottage_back_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.wallW * 0.44), wallBaseY + L.wallH - 0.24 * S, backWallZ],
            [sx * (L.wallW * 0.22), beltY + 0.04 * S, backWallZ - 0.02 * S],
            0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 3. Flared Roof (ridgeAxis: 'x') + Watertight Gables + Ridge Finials
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('cottage_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('cottage_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.06 * S, 0.02 * S], [0.11 * S, 0.14 * S], [0.05 * S, 0.24 * S], [0, 0.30 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`cottage_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTimber);
        fin.position.set(sx * (L.roofW * 0.5 + 0.08 * S), roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.04 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.04 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const gableBeamGeo = makeRoundedBox(0.14 * S, 0.12 * S, gHalfD * 1.65, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const gx = sgn * (L.wallW * 0.44);
        const g = makeMesh(`cottage_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(gx, roofBaseY, 0);
        const gb = makeMesh(`cottage_gable_tie_${sgn > 0 ? 'l' : 'r'}`, gableBeamGeo, matTimber);
        gb.position.set(gx + sgn * 0.07 * S, roofBaseY + 0.52 * S, 0);
        animGroup.add(g, gb);
        if (L.isChalet) {
            const vent = makeMesh(`cottage_gable_vent_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.44 * S, 0.44 * S, 0.04 * S, 1, 2.5), matTrim);
            vent.position.set(gx + sgn * 0.08 * S, roofBaseY + L.pitchH * 0.58, 0);
            animGroup.add(vent);
        }
    }
    gableGeo.dispose();
    gableBeamGeo.dispose();

    // Optional Storybook Roof Dormer (structure variation)
    if (L.hasDormer) {
        const dormX = 0.58 * S;
        const dormZ = L.wallD * 0.34;
        const dormRoofSurfY = roofBaseY + evalFlaredRoofY(dormX, dormZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
        const dormBody = markNamedPart(makeMesh('cottage_dormer_body', makeRoundedBox(0.96 * S, 0.92 * S, 1.05 * S, 0.04 * S, 2, 2.5), matPlaster));
        dormBody.position.set(dormX, dormRoofSurfY + 0.14 * S, dormZ - 0.18 * S);
        const dormRoof = makeMesh('cottage_dormer_roof', makeFlaredRoof(1.24 * S, 0.52 * S, 1.32 * S, 0.11 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(dormX, dormRoofSurfY + 0.52 * S, dormZ - 0.14 * S);
        const dormFrame = makeMesh('cottage_dormer_win_frame', makeRecessedPanel(0.58 * S, 0.58 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S), matTimber);
        dormFrame.position.set(dormX, dormRoofSurfY + 0.22 * S, dormZ + 0.32 * S);
        const dormGlass = makeMesh('cottage_dormer_win_glass', makeRoundedBox(0.42 * S, 0.42 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormGlass.position.set(dormX, dormRoofSurfY + 0.22 * S, dormZ + 0.335 * S);
        const dormSill = makeMesh('cottage_dormer_sill', makeRoundedBox(0.72 * S, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.5), matTrim);
        dormSill.position.set(dormX, dormRoofSurfY - 0.08 * S, dormZ + 0.35 * S);
        animGroup.add(dormBody, dormRoof, dormFrame, dormGlass, dormSill);
    }

    // 4. Recessed Front Door, Iron Hardware, Lintel Crest & Porch Canopy
    const doorFrameZ = L.wallD * 0.5 + 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('cottage_front_door_frame', makeRecessedPanel(1.06 * S, 1.66 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.83 * S, doorFrameZ);
    const doorLeaf = makeMesh('cottage_door_leaf', makeRoundedBox(0.80 * S, 1.42 * S, 0.06 * S, 0.02 * S, 1, 2.5), matTrim);
    doorLeaf.position.set(L.doorX, wallBaseY + 0.81 * S, doorFrameZ - 0.015 * S);
    animGroup.add(doorFrame, doorLeaf);

    const hingeGeo = makeRoundedBox(0.30 * S, 0.065 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    for (const hy of [0.46 * S, 1.16 * S]) {
        const h = makeMesh(`cottage_door_hinge_${hy > 0.8 * S ? 'top' : 'bot'}`, hingeGeo, matIron);
        h.position.set(L.doorX - 0.23 * S, wallBaseY + hy, doorFrameZ + 0.025 * S);
        animGroup.add(h);
    }
    hingeGeo.dispose();

    const doorKnob = makeMesh('cottage_door_handle', makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(L.doorX + 0.26 * S, wallBaseY + 0.80 * S, doorFrameZ + 0.042 * S);
    animGroup.add(doorKnob);

    const lintelPlaque = makeMesh('cottage_lintel_plaque', makeRoundedBox(0.56 * S, 0.34 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    lintelPlaque.position.set(L.doorX, wallBaseY + 1.72 * S, doorFrameZ + 0.06 * S);
    animGroup.add(lintelPlaque);

    const crestMat = makeCanvasDecal('mat_cottage_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E8BC54', accentColor: pal.trim });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('cottage_lintel_crest', lintelPlaque, crestMat, [0.42 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const porchRoof = markNamedPart(makeMesh('cottage_porch_canopy', makeRoundedBox(1.56 * S, 0.13 * S, 0.78 * S, 0.035 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.doorX, wallBaseY + 1.96 * S, L.wallD * 0.5 + 0.34 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`cottage_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.58 * S, wallBaseY + 1.46 * S, L.wallD * 0.49],
            [L.doorX + sgn * 0.58 * S, wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.62 * S],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // 5. Recessed Multi-Pane Windows + Shutters on All 4 Facades
    const winFrameGeo = makeRecessedPanel(0.80 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.68 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    const mullionVGeo = makeRoundedBox(0.055 * S, 0.68 * S, 0.036 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.62 * S, 0.055 * S, 0.028 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.94 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.30 * S, 0.82 * S, 0.055 * S, 0.015 * S, 1, 2.5);

    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, L.winFrontX, L.wallD * 0.5 * taperAtWin + 0.025 * S, 0, -slopeZ, true],
        [2, -0.78 * S, -(L.wallD * 0.5 * taperAtWin + 0.025 * S), Math.PI, -slopeZ, true],
        [3, 0.78 * S, -(L.wallD * 0.5 * taperAtWin + 0.025 * S), Math.PI, -slopeZ, false],
        [4, L.wallW * 0.5 * taperAtWin + 0.025 * S, 0.18 * S, Math.PI * 0.5, -slopeX, true],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.025 * S), 0.10 * S, -Math.PI * 0.5, -slopeX, false]
    ];
    for (const [wi, wx, wz, ry, tilt, withShutters] of winSpecs) {
        const sinY = Math.sin(ry), cosY = Math.cos(ry);
        const wf = makeMesh(`cottage_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`cottage_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + sinY * 0.015 * S, winY, wz + cosY * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`cottage_win_mullion_v_${wi}`, mullionVGeo, matTimber);
        mv.position.set(wx + sinY * 0.036 * S, winY, wz + cosY * 0.036 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`cottage_win_mullion_h_${wi}`, mullionHGeo, matTimber);
        mh.position.set(wx + sinY * 0.044 * S, winY, wz + cosY * 0.044 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`cottage_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + sinY * 0.05 * S, winY - 0.44 * S, wz + cosY * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);

        if (withShutters) {
            for (const ss of [-1, 1]) {
                const sh = makeMesh(`cottage_shutter_${wi}_${ss > 0 ? 'l' : 'r'}`, shutterGeo, matTrim);
                const offAlongWall = ss * 0.55 * S;
                sh.position.set(wx + cosY * offAlongWall + sinY * 0.07 * S, winY, wz - sinY * offAlongWall + cosY * 0.07 * S);
                sh.rotation.set(0, ry + ss * 0.22, 0);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    mullionVGeo.dispose();
    mullionHGeo.dispose();
    sillGeo.dispose();
    shutterGeo.dispose();

    // 6. Base Cloud-Puff Bushes (Clamped Strictly Inside Plinth)
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.12 });
    const maxBushX = L.plinthW * 0.5 - 0.36 * S;
    const maxBushZ = L.plinthD * 0.5 - 0.36 * S;
    for (const [bi, bx, bz] of [
        [1, Math.min(L.wallW * 0.42, maxBushX), Math.min(L.wallD * 0.5 + 0.32 * S, maxBushZ)],
        [2, -Math.min(L.wallW * 0.44, maxBushX), Math.min(L.wallD * 0.5 + 0.28 * S, maxBushZ)]
    ]) {
        const bush = makeMesh(`cottage_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.19 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 7. Hero Asymmetric Accents: Stone Chimney, Hanging Porch Lantern, Flowerbox & Woodpile
    let chimTopPos = null;
    if (L.hasChimneyAndGarden) {
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.44 * S;
        const chimney = markNamedPart(makeMesh('cottage_stone_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.055 * S, 2, 2.45, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('cottage_chimney_crown', makeRoundedBox(0.84 * S, 0.16 * S, 0.84 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimPotGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.15 * S, 0.26 * S], [0.19 * S, 0.32 * S], [0.16 * S, 0.36 * S], [0, 0.36 * S]], 12);
        const chimPot = makeMesh('cottage_chimney_pot', chimPotGeo, matRoof);
        chimPot.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ);
        chimPotGeo.dispose();
        animGroup.add(chimney, chimCap, chimPot);
        chimTopPos = [chimX, wallBaseY + chimH + 0.46 * S, chimZ];

        // Hanging porch lantern with iron bracket + chain bridge
        const lanX = L.doorX + 0.82 * S;
        const lanY = wallBaseY + 1.88 * S;
        const lanZ = L.wallD * 0.5 + 0.38 * S;
        makeStrutBetween('cottage_lantern_arm', [lanX, lanY, L.wallD * 0.48], [lanX, lanY, lanZ + 0.04 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('cottage_lantern_brace', [lanX, lanY - 0.24 * S, L.wallD * 0.48], [lanX, lanY, lanZ - 0.10 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('cottage_lantern_chain', [lanX, lanY, lanZ], [lanX, lanY - 0.20 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('cottage_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.06 * S, 0.10 * S], [0, 0.12 * S]], 8), matBrass);
        lanCap.position.set(lanX, lanY - 0.28 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('cottage_lantern_glow', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.38 * S, lanZ);
        const lanBase = makeMesh('cottage_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.50 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);

        // Front window flowerbox with vinyl blossoms
        const fbZ = L.wallD * 0.5 * taperAtWin + 0.14 * S;
        const flowerBox = markNamedPart(makeMesh('cottage_flower_box', makeRoundedBox(0.88 * S, 0.20 * S, 0.24 * S, 0.03 * S, 2, 2.5, 0.88), matTimber));
        flowerBox.position.set(L.winFrontX, winY - 0.56 * S, fbZ);
        animGroup.add(flowerBox);
        const budGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.10 });
        for (const [fi, dx] of [[-0.26, -0.26], [0, 0], [0.26, 0.26]].entries()) {
            const leaf = makeMesh(`cottage_box_leaf_${fi}`, budGeo, matGrass);
            leaf.position.set(L.winFrontX + dx[0] * S, winY - 0.44 * S, fbZ);
            const fl = makeMesh(`cottage_box_flower_${fi}`, budGeo, matFlower);
            fl.scale.setScalar(0.74);
            fl.position.set(L.winFrontX + dx[0] * S + 0.03 * S, winY - 0.37 * S, fbZ + 0.03 * S);
            animGroup.add(leaf, fl);
        }
        budGeo.dispose();

        // Cozy stacked firewood rack on right wall (clamped inside plinth)
        const woodX = -(L.wallW * 0.5 + 0.22 * S);
        if (Math.abs(woodX) <= L.plinthW * 0.5 - 0.20 * S) {
            const logGeo = makeLatheProfile([[0, -0.34 * S], [0.068 * S, -0.34 * S], [0.068 * S, 0.34 * S], [0, 0.34 * S]], 8);
            for (let row = 0; row < 2; row++) {
                const cols = row === 0 ? 3 : 2;
                for (let c = 0; c < cols; c++) {
                    const log = makeMesh(`cottage_firewood_${row}_${c}`, logGeo, matTimber);
                    log.rotation.x = Math.PI * 0.5;
                    log.position.set(woodX, L.plinthH + 0.09 * S + row * 0.11 * S, -0.78 * S + (c - (cols - 1) * 0.5) * 0.15 * S);
                    animGroup.add(log);
                }
            }
            logGeo.dispose();
        }
    }

    // 8. Standard Sockets & Analytical Colliders (OBB Sloped Roof + Main Box)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.06 * S, L.wallD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.winFrontX, winY - 0.39 * S, L.wallD * 0.5 * taperAtWin + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (chimTopPos) {
        addSocket('vfx_exhaust', animGroup, chimTopPos, [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider([plinth, wallMesh], { name: 'col_cottage_base_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofAngle = Math.atan2(L.pitchH, L.roofD * 0.5);
    const slopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_cottage_roof_${sgn > 0 ? 'front' : 'back'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH * 0.5, sgn * L.roofD * 0.25],
            rot: [sgn * roofAngle, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, slopeLen * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}