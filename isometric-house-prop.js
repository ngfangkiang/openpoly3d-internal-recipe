// Asset: isometric_house_prop | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Isometric Vinyl Chibi House Diorama — Chunky Tapered Walls, Flared Roof, Recessed Porch & Garden Plinth

export const meta = {
    id: 'isometric_house_prop',
    name: 'Isometric House Prop',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['isometric', 'house', 'cottage', 'diorama', 'prop', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cream', options: ['terracotta_cream', 'slate_sage', 'coastal_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.4, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled', options: ['gabled', 'hipped'] },
        hasGardenAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Cottage', values: { colorway: 'terracotta_cream', accentColor: '', footprintWidth: 3.8, roofStyle: 'gabled', hasGardenAndChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tiny Home', values: { colorway: 'slate_sage', accentColor: '', footprintWidth: 3.2, roofStyle: 'gabled', hasGardenAndChimney: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coastal Villa', values: { colorway: 'coastal_blue', accentColor: '', footprintWidth: 4.4, roofStyle: 'gabled', hasGardenAndChimney: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Dusk', values: { colorway: 'terracotta_cream', accentColor: '#FF9E2C', footprintWidth: 3.8, roofStyle: 'hipped', hasGardenAndChimney: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hipped Garden Studio', values: { colorway: 'slate_sage', accentColor: '#FFBE42', footprintWidth: 4.1, roofStyle: 'hipped', hasGardenAndChimney: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['isometric_garden_bench', 'isometric_street_lamp', 'isometric_mail_kiosk', 'isometric_mini_tree_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cream', 'slate_sage', 'coastal_blue'], 'terracotta_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.2, 4.4, 3.8);
    const roofStyle = pick(options.roofStyle, ['gabled', 'hipped'], 'gabled');
    const hasGardenAndChimney = options.hasGardenAndChimney !== undefined ? Boolean(options.hasGardenAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasGardenAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_cream: { plaster: '#F5EBDC', timber: '#7E5330', stone: '#7C8490', roof: '#C45A40', trim: '#3B7A62', flower: '#E85D75', grass: '#58AA48', glow: '#FF9E2C' },
        slate_sage: { plaster: '#E8EDE4', timber: '#63462E', stone: '#6E7782', roof: '#42556B', trim: '#C97B3A', flower: '#F2B84B', grass: '#4E9A4A', glow: '#FFBE42' },
        coastal_blue: { plaster: '#F3F6FA', timber: '#8A623C', stone: '#838C96', roof: '#3469A6', trim: '#D96B43', flower: '#FF7B89', grass: '#5DB050', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallH = 2.35 * S;
    const wallD = 3.15 * S;
    const plinthBaseH = 0.22 * S;
    const lawnH = 0.10 * S;
    const plinthTopY = plinthBaseH + lawnH;
    const wallBaseY = plinthTopY - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.05 * S;
    const pitchH = 1.62 * S;
    const roofW = (footprintWidth + 0.78) * S;
    const roofD = 3.92 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthD: 4.65 * S,
        plinthBaseH,
        lawnW: (footprintWidth + 1.32) * S,
        lawnD: 4.52 * S,
        lawnH,
        plinthTopY,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        wallTaper: 0.94,
        roofW,
        roofD,
        pitchH,
        roofThick: 0.15 * S,
        roofSag: Math.min(0.10, roleProfile.roofSag || 0.08) * S,
        roofBaseY,
        roofPeakY: roofBaseY + pitchH,
        doorX: -0.44 * S
    });

    const matPlaster = makeMat('mat_house_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_house_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matStone = makeMat('mat_house_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_house_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matTrim = makeMat('mat_house_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.04 });
    const matGrass = makeMat('mat_house_grass', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });
    const matFlower = makeMat('mat_house_flower', 'cloth_accent', { color: pal.flower, roughness: 0.48, metalness: 0.02 });
    const matBrass = makeMat('mat_house_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_house_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_house_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_house_plaster) matByName.mat_house_plaster.color.set(p.plaster);
        if (matByName.mat_house_timber) matByName.mat_house_timber.color.set(p.timber);
        if (matByName.mat_house_stone) matByName.mat_house_stone.color.set(p.stone);
        if (matByName.mat_house_roof) matByName.mat_house_roof.color.set(p.roof);
        if (matByName.mat_house_trim) matByName.mat_house_trim.color.set(p.trim);
        if (matByName.mat_house_grass) matByName.mat_house_grass.color.set(p.grass);
        if (matByName.mat_house_flower) matByName.mat_house_flower.color.set(p.flower);
        if (matByName.mat_house_window_glow) {
            matByName.mat_house_window_glow.color.set(g);
            setDayEmissive(matByName.mat_house_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_house_window_glow, g, 1.45);
        }
    });

    // 1. Stepped Isometric Diorama Plinth & Lawn
    const plinthBase = markNamedPart(makeMesh('house_plinth_base', makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthLawn = markNamedPart(makeMesh('house_plinth_lawn', makeRoundedBox(L.lawnW, L.lawnH, L.lawnD, 0.04 * S, 2, 2.45), matGrass));
    plinthLawn.position.set(0, L.plinthBaseH + L.lawnH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthLawn);

    // 2. Chunky Tapered House Body, Stone Dado & Timber Framing
    const houseWalls = markNamedPart(makeMesh('house_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    houseWalls.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(houseWalls);

    const stoneDado = markNamedPart(makeMesh('house_stone_dado', makeRoundedBox(L.wallW + 0.09 * S, 0.52 * S, L.wallD + 0.09 * S, 0.045 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, L.wallBaseY + 0.26 * S, 0);
    animGroup.add(stoneDado);

    const eaveBand = makeMesh('house_eave_band', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * L.wallTaper + 0.12 * S, 0.14 * S, L.wallD * L.wallTaper + 0.12 * S, 0.03 * S, 2, 2.5)), matTimber);
    eaveBand.position.set(0, L.wallBaseY + L.wallH - 0.09 * S, 0);
    animGroup.add(eaveBand);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`house_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.475), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    // 3. Flared Roof (Gabled vs Hipped Structure Knob)
    if (roofStyle === 'gabled') {
        const roofMesh = markNamedPart(makeMesh('house_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('house_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, L.roofPeakY + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        const gHalfD = L.wallD * L.wallTaper * 0.49;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gable = makeMesh(`house_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            gable.position.set(sgn * (L.wallW * L.wallTaper * 0.48), L.roofBaseY, 0);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        // Cozy Front Dormer on +Z Roof Slope
        const dormX = 0.68 * S;
        const dormZ = L.wallD * 0.28;
        const dormBaseY = L.roofBaseY + evalFlaredRoofY(dormX, dormZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.12 * S;
        const dormBody = markNamedPart(makeMesh('house_dormer_body', makeRoundedBox(0.84 * S, 0.72 * S, 0.86 * S, 0.03 * S, 2, 2.5), matPlaster));
        dormBody.position.set(dormX, dormBaseY + 0.34 * S, dormZ);
        const dormRoof = makeMesh('house_dormer_roof', makeFlaredRoof(1.06 * S, 0.42 * S, 1.04 * S, 0.09 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
        dormRoof.position.set(dormX, dormBaseY + 0.64 * S, dormZ + 0.04 * S);
        const dormFrame = makeMesh('house_dormer_frame', makeRecessedPanel(0.54 * S, 0.48 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.012 * S), matTimber);
        dormFrame.position.set(dormX, dormBaseY + 0.36 * S, dormZ + 0.42 * S);
        const dormGlass = makeMesh('house_dormer_glass', makeRoundedBox(0.38 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        dormGlass.position.set(dormX, dormBaseY + 0.36 * S, dormZ + 0.44 * S);
        animGroup.add(dormBody, dormRoof, dormFrame, dormGlass);
    } else {
        const hipSkirt = markNamedPart(makeMesh('house_hip_skirt', makeRoundedBox(L.roofW, 0.22 * S, L.roofD, 0.05 * S, 2, 2.4, 0.94), matRoof));
        hipSkirt.position.set(0, L.roofBaseY + 0.11 * S, 0);
        const hipUpper = markNamedPart(makeMesh('house_hip_upper', makeRoundedBox(L.roofW * 0.92, L.pitchH - 0.14 * S, L.roofD * 0.92, 0.06 * S, 2, 2.35, 0.24), matRoof));
        hipUpper.position.set(0, L.roofBaseY + 0.18 * S + (L.pitchH - 0.14 * S) * 0.5, 0);
        const finialGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.08 * S], [0.09 * S, 0.16 * S], [0.12 * S, 0.26 * S], [0, 0.36 * S]], 12);
        const roofFinial = makeMesh('house_roof_finial', finialGeo, matBrass);
        roofFinial.position.set(0, L.roofPeakY + 0.02 * S, 0);
        animGroup.add(hipSkirt, hipUpper, roofFinial);

        const skylightFrame = makeMesh('house_rear_skylight_frame', makeRecessedPanel(0.92 * S, 0.68 * S, 0.12 * S, 0.07 * S, 0.06 * S, 0.014 * S), matTimber);
        skylightFrame.position.set(-0.32 * S, L.roofBaseY + L.pitchH * 0.52, -L.roofD * 0.26);
        skylightFrame.rotation.set(-0.62, Math.PI, 0);
        const skylightGlass = makeMesh('house_rear_skylight_glass', makeRoundedBox(0.72 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        skylightGlass.position.set(-0.32 * S, L.roofBaseY + L.pitchH * 0.52, -L.roofD * 0.26 - 0.02 * S);
        skylightGlass.rotation.set(-0.62, Math.PI, 0);
        animGroup.add(skylightFrame, skylightGlass);
    }

    // 4. Front Entry Porch, Recessed Door, Awning & Hanging Lantern (+Z)
    const porchDeckW = 1.48 * S;
    const porchDeckD = 0.78 * S;
    const porchDeckH = 0.20 * S;
    const porchDeck = markNamedPart(makeMesh('house_porch_deck', makeRoundedBox(porchDeckW, porchDeckH, porchDeckD, 0.035 * S, 2, 2.45), matStone));
    porchDeck.position.set(L.doorX, L.plinthTopY + porchDeckH * 0.5 - 0.02 * S, L.wallD * 0.5 + porchDeckD * 0.5 - 0.06 * S);
    animGroup.add(porchDeck);

    const porchStep = makeMesh('house_porch_step', makeRoundedBox(1.16 * S, 0.11 * S, 0.34 * S, 0.025 * S, 2, 2.45), matStone);
    porchStep.position.set(L.doorX, L.plinthTopY + 0.045 * S, L.wallD * 0.5 + porchDeckD + 0.09 * S);
    animGroup.add(porchStep);

    const doorFrame = markNamedPart(makeMesh('house_front_door', makeRecessedPanel(1.02 * S, 1.56 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.doorX, L.plinthTopY + porchDeckH + 0.75 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const rKnob = 0.042 * S;
    const doorKnob = makeMesh('house_door_knob', makeSmoothBlob(rKnob, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(L.doorX + 0.28 * S, L.plinthTopY + porchDeckH + 0.72 * S, L.wallD * 0.5 + 0.07 * S);
    animGroup.add(doorKnob);

    const porchAwning = markNamedPart(makeMesh('house_porch_awning', makeRoundedBox(1.60 * S, 0.11 * S, 0.86 * S, 0.03 * S, 2, 2.4), matRoof));
    porchAwning.position.set(L.doorX, L.wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.38 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * 0.62 * S;
        const pz = L.wallD * 0.5 + 0.60 * S;
        makeStrutBetween(`house_porch_post_${sgn > 0 ? 'l' : 'r'}`, [px, L.plinthTopY + porchDeckH - 0.02 * S, pz], [px, L.wallBaseY + 1.78 * S, pz], 0.052 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Hanging Porch Lantern
    const lantX = L.doorX + 0.62 * S;
    const lantZ = L.wallD * 0.5 + 0.24 * S;
    makeStrutBetween('house_lantern_bracket', [lantX, L.wallBaseY + 1.56 * S, L.wallD * 0.5], [lantX, L.wallBaseY + 1.56 * S, lantZ + 0.06 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('house_porch_lantern_cap', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
    lanternCap.position.set(lantX, L.wallBaseY + 1.50 * S, lantZ);
    const lanternCore = makeMesh('house_porch_lantern_glow', makeRoundedBox(0.12 * S, 0.18 * S, 0.12 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(lantX, L.wallBaseY + 1.38 * S, lantZ);
    animGroup.add(lanternCap, lanternCore);

    // 512px Welcome Plaque Decal mounted on front door lintel
    const plaqueMat = makeCanvasDecal('mat_house_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#F3D078', accentColor: pal.roof });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 128px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('24', w * 0.5, h * 0.54, w * 0.68);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('house_address_plaque', doorFrame, plaqueMat, [0.34 * S, 0.34 * S], { face: '+z', offsetUV: [0, 0.54 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // Stepping Stones leading to +Z Plinth Edge (Clamped inside Lawn)
    const maxStepZ = L.lawnD * 0.5 - 0.24 * S;
    const stepStoneGeo = makeRoundedBox(0.54 * S, 0.06 * S, 0.30 * S, 0.025 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const sz = Math.min(maxStepZ, L.wallD * 0.5 + porchDeckD + 0.44 * S + i * 0.32 * S);
        const sx = L.doorX + (i % 2 === 0 ? -0.05 * S : 0.06 * S);
        const st = makeMesh(`house_step_stone_${i + 1}`, stepStoneGeo, matStone);
        st.position.set(sx, L.plinthTopY + 0.015 * S, sz);
        st.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // 5. All-Around Windows, Shutters, Flower Box & Rear Utility Rack (4-View Detail)
    const winFrameGeo = makeRecessedPanel(0.80 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.60 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.92 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.34 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const frontWinX = Math.min(L.wallW * 0.26, 0.96 * S);
    const winPlacements = [
        [1, frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`house_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`house_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`house_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.43 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();

    // Front Window Shutters & Flower Planter Box
    const shutterGeo = makeRoundedBox(0.24 * S, 0.78 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sh = makeMesh(`house_shutter_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matTrim);
        sh.position.set(frontWinX + sgn * 0.50 * S, winY, L.wallD * 0.5 * taperAtWin + 0.05 * S);
        sh.rotation.x = -slopeZ;
        animGroup.add(sh);
    }
    shutterGeo.dispose();

    const planterBox = makeMesh('house_front_planter', makeRoundedBox(0.84 * S, 0.18 * S, 0.24 * S, 0.025 * S, 1, 2.45), matTimber);
    planterBox.position.set(frontWinX, winY - 0.54 * S, L.wallD * 0.5 * taperAtWin + 0.10 * S);
    animGroup.add(planterBox);

    const bloomGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 });
    for (const [fi, fx] of [[1, -0.22 * S], [2, 0], [3, 0.22 * S]]) {
        const bl = makeMesh(`house_planter_bloom_${fi}`, bloomGeo, fi === 2 ? matFlower : matGrass);
        bl.position.set(frontWinX + fx, winY - 0.41 * S, L.wallD * 0.5 * taperAtWin + 0.11 * S);
        animGroup.add(bl);
    }
    bloomGeo.dispose();

    // Rear (-Z) Firewood Rack for Back-3/4 Polish
    const rackZ = -(L.wallD * 0.5 + 0.24 * S);
    const rackBase = makeMesh('house_rear_wood_rack', makeRoundedBox(1.10 * S, 0.08 * S, 0.36 * S, 0.02 * S, 1, 2.4), matTimber);
    rackBase.position.set(-0.68 * S, L.plinthTopY + 0.04 * S, rackZ);
    animGroup.add(rackBase);
    const rLog = 0.075 * S;
    const logGeo = makeLatheProfile([[0, -0.44 * S], [rLog, -0.44 * S], [rLog, 0.44 * S], [0, 0.44 * S]], 8);
    logGeo.rotateZ(Math.PI * 0.5);
    for (const [li, ly, lz] of [[1, 0.14 * S, -0.07 * S], [2, 0.14 * S, 0.07 * S], [3, 0.26 * S, 0]]) {
        const log = makeMesh(`house_firewood_log_${li}`, logGeo, matTimber);
        log.position.set(-0.68 * S, L.plinthTopY + ly, rackZ + lz);
        animGroup.add(log);
    }
    logGeo.dispose();

    // 6. Hero Asymmetric Accents: Stone Chimney, Bushes, Mailbox & Corner Fence
    if (hasGardenAndChimney) {
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.32 * S;
        const chimney = markNamedPart(makeMesh('house_chimney_shaft', makeRoundedBox(0.60 * S, chimH, 0.60 * S, 0.045 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('house_chimney_cap', makeRoundedBox(0.74 * S, 0.14 * S, 0.74 * S, 0.035 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, L.wallBaseY + chimH + 0.04 * S, chimZ);
        const chimPotGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.16 * S, 0.18 * S], [0.18 * S, 0.24 * S], [0, 0.24 * S]], 10);
        const chimPot = makeMesh('house_chimney_pot', chimPotGeo, matRoof);
        chimPot.position.set(chimX, L.wallBaseY + chimH + 0.10 * S, chimZ);
        animGroup.add(chimney, chimCap, chimPot);

        // Lawn Bushes (Strictly clamped inside lawn footprint)
        const maxLawnX = L.lawnW * 0.5 - 0.36 * S;
        const maxLawnZ = L.lawnD * 0.5 - 0.36 * S;
        const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.12 });
        const bushCoords = [
            [1, Math.min(maxLawnX, L.wallW * 0.5 + 0.26 * S), Math.min(maxLawnZ, L.wallD * 0.36)],
            [2, -Math.min(maxLawnX, L.wallW * 0.5 + 0.26 * S), Math.min(maxLawnZ, L.wallD * 0.22)],
            [3, Math.min(maxLawnX, L.wallW * 0.38), -Math.min(maxLawnZ, L.wallD * 0.5 + 0.26 * S)]
        ];
        for (const [bi, bx, bz] of bushCoords) {
            const bush = makeMesh(`house_garden_bush_${bi}`, bushGeo, matGrass);
            bush.position.set(bx, L.plinthTopY + 0.15 * S, bz);
            animGroup.add(bush);
        }
        bushGeo.dispose();

        // Cute Isometric Mailbox on Front-Right Lawn
        const mbX = Math.min(L.lawnW * 0.5 - 0.28 * S, frontWinX + 0.56 * S);
        const mbZ = Math.min(L.lawnD * 0.5 - 0.28 * S, L.wallD * 0.5 + 0.42 * S);
        makeStrutBetween('house_mailbox_post', [mbX, L.plinthTopY - 0.02 * S, mbZ], [mbX, L.plinthTopY + 0.68 * S, mbZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        const mbBox = markNamedPart(makeMesh('house_mailbox_box', makeRoundedBox(0.24 * S, 0.20 * S, 0.34 * S, 0.04 * S, 2, 2.4), matTrim));
        mbBox.position.set(mbX, L.plinthTopY + 0.74 * S, mbZ);
        const mbFlag = makeMesh('house_mailbox_flag', makeRoundedBox(0.03 * S, 0.14 * S, 0.06 * S, 0.008 * S, 1, 2.5), matFlower);
        mbFlag.position.set(mbX + 0.13 * S, L.plinthTopY + 0.80 * S, mbZ - 0.04 * S);
        animGroup.add(mbBox, mbFlag);

        // Front-Left Corner Picket Fence
        const fx0 = -Math.min(L.lawnW * 0.5 - 0.22 * S, L.wallW * 0.5 + 0.32 * S);
        const fz0 = Math.min(L.lawnD * 0.5 - 0.22 * S, L.wallD * 0.5 + 0.44 * S);
        const fz1 = fz0 - 0.62 * S;
        const fx1 = fx0 + 0.62 * S;
        const fPostGeo = makeRoundedBox(0.09 * S, 0.52 * S, 0.09 * S, 0.018 * S, 1, 2.5);
        for (const [pi, px, pz] of [[1, fx0, fz0], [2, fx1, fz0], [3, fx0, fz1]]) {
            const fp = makeMesh(`house_fence_post_${pi}`, fPostGeo, matPlaster);
            fp.position.set(px, L.plinthTopY + 0.24 * S, pz);
            animGroup.add(fp);
        }
        fPostGeo.dispose();
        makeStrutBetween('house_fence_rail_front', [fx0, L.plinthTopY + 0.32 * S, fz0], [fx1, L.plinthTopY + 0.32 * S, fz0], 0.026 * S, matPlaster, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('house_fence_rail_side', [fx0, L.plinthTopY + 0.32 * S, fz0], [fx0, L.plinthTopY + 0.32 * S, fz1], 0.026 * S, matPlaster, { parent: animGroup, embed: 0.02 * S });
    }

    // 7. Standard Building Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [L.doorX, L.plinthTopY, L.wallD * 0.5 + porchDeckD + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofPeakY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [frontWinX, L.wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_isometric_house_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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