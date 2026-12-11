// Asset: wooden_shopfront | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Role: Cozy Stylized Wooden Shopfront Diorama with Bay Window, Awning, Signboard & Night Glow

export const meta = {
    id: 'wooden_shopfront',
    name: 'Wooden Shopfront',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'shopfront', 'wooden', 'merchant', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'cedar_bakery', 'pine_apothecary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.2 },
        hasAwningAndSign: { type: 'boolean', group: 'structure', default: true },
        hasChimneyAndBoxes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Shopfront', values: { colorway: 'warm_oak', accentColor: '', footprintWidth: 4.4, hasAwningAndSign: true, hasChimneyAndBoxes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Timber Stall', values: { colorway: 'warm_oak', accentColor: '', footprintWidth: 3.6, hasAwningAndSign: false, hasChimneyAndBoxes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cedar Bakery', values: { colorway: 'cedar_bakery', accentColor: '', footprintWidth: 5.2, hasAwningAndSign: true, hasChimneyAndBoxes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Apothecary', values: { colorway: 'pine_apothecary', accentColor: '#FF9E2C', footprintWidth: 4.4, hasAwningAndSign: true, hasChimneyAndBoxes: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Storefront', values: { colorway: 'cedar_bakery', accentColor: '#FF9E2C', footprintWidth: 4.8, hasAwningAndSign: false, hasChimneyAndBoxes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_market_crate_stack', 'iron_hanging_shop_lantern', 'medieval_cobblestone_path', 'stylized_merchant_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'cedar_bakery', 'pine_apothecary'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 5.2, 4.4);
    const hasAwningAndSign = options.hasAwningAndSign !== undefined ? Boolean(options.hasAwningAndSign) : true;
    const hasChimneyAndBoxes = options.hasChimneyAndBoxes !== undefined ? Boolean(options.hasChimneyAndBoxes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasAwningAndSign, hasChimneyAndBoxes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { woodMain: '#B07D4B', timber: '#664022', stone: '#78808C', roof: '#455A73', awningA: '#C93B4B', glow: '#FF9E2C', label: 'OAK & GOODS' },
        cedar_bakery: { woodMain: '#C48452', timber: '#5A321C', stone: '#7D7872', roof: '#8A3A3A', awningA: '#D96B27', glow: '#FFB84D', label: 'HEARTH BAKERY' },
        pine_apothecary: { woodMain: '#9E784E', timber: '#4C3622', stone: '#687470', roof: '#2E6648', awningA: '#2F6FD6', glow: '#FF9E2C', label: 'HERB & TONIC' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.94;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.12) * S,
        plinthH: 0.24 * S,
        plinthD: 4.65 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.30 * S,
        wallTaper,
        roofW: (footprintWidth + 0.96) * S,
        roofD: 4.22 * S,
        pitchH: 1.75 * S,
        roofThick: 0.16 * S,
        roofSag: roleProfile.roofSag ? clamp(roleProfile.roofSag, 0.08, 0.14, 0.11) * S : 0.11 * S,
        doorX: -footprintWidth * 0.27 * S,
        bayX: footprintWidth * 0.17 * S,
        bayW: clamp(footprintWidth * 0.42, 1.48, 2.10, 1.82) * S
    });

    const matPlank = makeMat('mat_shop_plank', 'wood_natural', { color: pal.woodMain, roughness: 0.75, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_shop_timber', 'wood_natural', { color: pal.timber, roughness: 0.70, metalness: 0.03, weathering: 'subtle' });
    const matStone = makeMat('mat_shop_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_shop_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matAwningA = makeMat('mat_shop_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_shop_awning_b', 'secondary_trim', { color: '#FFF6E5', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_shop_iron', 'metal_hardware', { color: '#383E48', roughness: 0.29, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_shop_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_shop_foliage', 'primary_surface', { color: '#56A846', roughness: 0.85, metalness: 0.02 });
    const matGlow = makeMat('mat_shop_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_shop_fascia_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.timber;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.10 });

    const emblemDecalMat = makeCanvasDecal('mat_shop_sign_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.awningA });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shop_plank) matByName.mat_shop_plank.color.set(p.woodMain);
        if (matByName.mat_shop_timber) matByName.mat_shop_timber.color.set(p.timber);
        if (matByName.mat_shop_stone) matByName.mat_shop_stone.color.set(p.stone);
        if (matByName.mat_shop_roof) matByName.mat_shop_roof.color.set(p.roof);
        if (matByName.mat_shop_awning_a) matByName.mat_shop_awning_a.color.set(p.awningA);
        if (matByName.mat_shop_window_glow) {
            matByName.mat_shop_window_glow.color.set(g);
            setDayEmissive(matByName.mat_shop_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_shop_window_glow, g, 1.40);
        }
    });

    const plinth = markNamedPart(makeMesh('shop_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('shop_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlank));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('shop_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.46 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.23 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.06 * S, 0.22 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shop_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const frontWallZAt = (y) => L.wallD * 0.5 * (1 - (1 - L.wallTaper) * clamp((y - wallBaseY) / L.wallH, 0, 1, 0));
    const sideWallXAt = (y) => L.wallW * 0.5 * (1 - (1 - L.wallTaper) * clamp((y - wallBaseY) / L.wallH, 0, 1, 0));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const fasciaY = wallBaseY + L.wallH - 0.26 * S;
    const fasciaBoard = markNamedPart(makeMesh('shop_fascia_board', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.88, 0.40 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matTimber));
    fasciaBoard.position.set(0, fasciaY, frontWallZAt(fasciaY) + 0.05 * S);
    animGroup.add(fasciaBoard);
    mountSurfaceDecal('shop_fascia_sign_decal', fasciaBoard, signDecalMat, [L.wallW * 0.80, 0.30 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const rivetGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.03 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const rx of [-L.wallW * 0.41, L.wallW * 0.41]) {
        const rv = makeMesh(`shop_fascia_rivet_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
        rv.position.set(rx, fasciaY, frontWallZAt(fasciaY) + 0.125 * S);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const backBeam = makeMesh('shop_back_timber_beam', makeRoundedBox(L.wallW * 0.94, 0.16 * S, 0.12 * S, 0.02 * S, 1, 2.5), matTimber);
    backBeam.position.set(0, wallBaseY + 1.02 * S, -(frontWallZAt(wallBaseY + 1.02 * S) + 0.03 * S));
    animGroup.add(backBeam);

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('shop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('shop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`shop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
        g.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const dormerX = -L.wallW * 0.18;
    const dormerY = roofBaseY + L.pitchH * 0.48;
    const dormerZ = L.wallD * 0.34;
    const dormerBody = markNamedPart(makeMesh('shop_roof_dormer', makeRoundedBox(0.86 * S, 0.72 * S, 0.76 * S, 0.04 * S, 2, 2.5), matPlank));
    dormerBody.position.set(dormerX, dormerY, dormerZ);
    const dormerRoof = makeMesh('shop_dormer_roof', makeRoundedBox(1.04 * S, 0.14 * S, 0.94 * S, 0.03 * S, 2, 2.4), matRoof);
    dormerRoof.position.set(dormerX, dormerY + 0.38 * S, dormerZ + 0.04 * S);
    dormerRoof.rotation.x = 0.14;
    const dormerWin = makeMesh('shop_dormer_win', makeRoundedBox(0.46 * S, 0.36 * S, 0.06 * S, 0.012 * S, 1, 2.6), matGlow, false);
    dormerWin.position.set(dormerX, dormerY + 0.02 * S, dormerZ + 0.38 * S);
    animGroup.add(dormerBody, dormerRoof, dormerWin);

    const doorH = 1.78 * S;
    const doorY = wallBaseY + doorH * 0.5;
    const doorZ = frontWallZAt(wallBaseY + 0.2 * S) + 0.05 * S;
    const doorFrame = markNamedPart(makeMesh('shop_front_door_frame', makeRecessedPanel(1.04 * S, doorH, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, doorY, doorZ);
    const doorLeaf = makeMesh('shop_front_door_leaf', makeRoundedBox(0.80 * S, 1.56 * S, 0.07 * S, 0.015 * S, 1, 2.5), matPlank);
    doorLeaf.position.set(L.doorX, doorY - 0.02 * S, doorZ - 0.02 * S);
    const doorPane = makeMesh('shop_door_transom_glass', makeRoundedBox(0.56 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    doorPane.position.set(L.doorX, doorY + 0.34 * S, doorZ + 0.015 * S);
    const doorKnob = makeMesh('shop_door_knob', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matBrass, false);
    doorKnob.position.set(L.doorX + 0.28 * S, doorY - 0.10 * S, doorZ + 0.04 * S);
    const entryStep = makeMesh('shop_entry_step', makeRoundedBox(1.22 * S, 0.13 * S, 0.44 * S, 0.03 * S, 2, 2.4), matStone);
    entryStep.position.set(L.doorX, L.plinthH + 0.05 * S, Math.min(doorZ + 0.26 * S, L.plinthD * 0.5 - 0.24 * S));
    animGroup.add(doorFrame, doorLeaf, doorPane, doorKnob, entryStep);

    for (const [hi, hy] of [['top', doorY + 0.04 * S], ['bot', doorY - 0.46 * S]]) {
        const hinge = makeMesh(`shop_door_hinge_${hi}`, makeRoundedBox(0.28 * S, 0.06 * S, 0.03 * S, 0.01 * S, 1, 2.6), matIron, false);
        hinge.position.set(L.doorX - 0.24 * S, hy, doorZ + 0.025 * S);
        animGroup.add(hinge);
    }

    const bayH = 1.18 * S;
    const bayY = wallBaseY + 1.24 * S;
    const bayZ = frontWallZAt(bayY) + 0.07 * S;
    const bayFrame = markNamedPart(makeMesh('shop_bay_window_frame', makeRecessedPanel(L.bayW, bayH, 0.26 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    bayFrame.position.set(L.bayX, bayY, bayZ);
    const bayGlass = makeMesh('shop_bay_window_glass', makeRoundedBox(L.bayW - 0.22 * S, bayH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    bayGlass.position.set(L.bayX, bayY, bayZ + 0.01 * S);
    const bayLedge = markNamedPart(makeMesh('shop_display_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.18 * S, 0.12 * S, 0.42 * S, 0.025 * S, 2, 2.4)), matTimber));
    bayLedge.position.set(L.bayX, bayY - bayH * 0.5 - 0.05 * S, bayZ + 0.10 * S);
    animGroup.add(bayFrame, bayGlass, bayLedge);

    const muntinH = makeMesh('shop_bay_muntin_h', makeRoundedBox(L.bayW - 0.20 * S, 0.048 * S, 0.045 * S, 0.01 * S, 1, 2.6), matTimber);
    muntinH.position.set(L.bayX, bayY + 0.04 * S, bayZ + 0.055 * S);
    animGroup.add(muntinH);
    for (const [mi, mx] of [['l', -L.bayW * 0.16], ['r', L.bayW * 0.16]]) {
        const mv = makeMesh(`shop_bay_muntin_v_${mi}`, makeRoundedBox(0.048 * S, bayH - 0.20 * S, 0.045 * S, 0.01 * S, 1, 2.6), matTimber);
        mv.position.set(L.bayX + mx, bayY, bayZ + 0.068 * S);
        animGroup.add(mv);
    }
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `shop_ledge_corbel_${sgn > 0 ? 'l' : 'r'}`,
            [L.bayX + sgn * (L.bayW * 0.38), bayY - bayH * 0.5 - 0.34 * S, frontWallZAt(bayY - bayH * 0.5 - 0.34 * S)],
            [L.bayX + sgn * (L.bayW * 0.38), bayY - bayH * 0.5 - 0.06 * S, bayZ + 0.24 * S],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const lanternX = (L.doorX + (L.bayX - L.bayW * 0.5)) * 0.5;
    const lanternY = wallBaseY + 1.98 * S;
    const lanternZ = frontWallZAt(lanternY) + 0.30 * S;
    makeStrutBetween('shop_lantern_arm', [lanternX, lanternY + 0.14 * S, frontWallZAt(lanternY + 0.14 * S)], [lanternX, lanternY + 0.14 * S, lanternZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    const lanternCap = makeMesh('shop_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0.01 * S], [0.08 * S, 0.08 * S], [0.02 * S, 0.12 * S], [0, 0.14 * S]], 8), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.02 * S, lanternZ);
    const lanternCore = makeMesh('shop_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.025 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lanternX, lanternY - 0.07 * S, lanternZ);
    const lanternBase = makeMesh('shop_lantern_base', makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.5), matBrass, false);
    lanternBase.position.set(lanternX, lanternY - 0.17 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    const sideWinFrameGeo = makeRecessedPanel(0.84 * S, 0.90 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const sideWinGlassGeo = makeRoundedBox(0.64 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sideSillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const sideWinY = wallBaseY + 1.48 * S;
    for (const [wi, wx, wz, ry, tilt] of [
        ['back', 0, -(frontWallZAt(sideWinY) + 0.03 * S), Math.PI, -slopeZ],
        ['left', sideWallXAt(sideWinY) + 0.03 * S, 0.15 * S, Math.PI * 0.5, -slopeX],
        ['right', -(sideWallXAt(sideWinY) + 0.03 * S), 0.15 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`shop_win_frame_${wi}`, sideWinFrameGeo, matTimber);
        wf.position.set(wx, sideWinY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shop_win_glass_${wi}`, sideWinGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, sideWinY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`shop_win_sill_${wi}`, sideSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, sideWinY - 0.45 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    sideWinFrameGeo.dispose(); sideWinGlassGeo.dispose(); sideSillGeo.dispose();

    if (hasAwningAndSign) {
        const stripeCount = 6;
        const awningW = L.bayW + 0.26 * S;
        const stripeW = awningW / stripeCount;
        const awningD = 0.78 * S;
        const awningY = bayY + bayH * 0.5 + 0.16 * S;
        const awningZ = frontWallZAt(awningY) + awningD * 0.44;
        const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, 0.08 * S, awningD, 0.018 * S, 1, 2.4);
        const valanceGeo = makeRoundedBox(stripeW - 0.008 * S, 0.16 * S, 0.05 * S, 0.015 * S, 1, 2.4);
        for (let i = 0; i < stripeCount; i++) {
            const sx = L.bayX - awningW * 0.5 + (i + 0.5) * stripeW;
            const matS = i % 2 === 0 ? matAwningA : matAwningB;
            const sl = makeMesh(`shop_awning_stripe_${i}`, stripeGeo, matS);
            sl.position.set(sx, awningY, awningZ);
            sl.rotation.x = 0.34;
            const val = makeMesh(`shop_awning_valance_${i}`, valanceGeo, matS);
            val.position.set(sx, awningY - 0.18 * S, awningZ + awningD * 0.45);
            animGroup.add(sl, val);
        }
        stripeGeo.dispose(); valanceGeo.dispose();

        for (const sgn of [-1, 1]) {
            const bx = L.bayX + sgn * (awningW * 0.46);
            makeStrutBetween(`shop_awning_strut_${sgn > 0 ? 'l' : 'r'}`, [bx, awningY - 0.42 * S, frontWallZAt(awningY - 0.42 * S)], [bx, awningY - 0.12 * S, awningZ + awningD * 0.40], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        }

        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.42 * S, 0.025 * S, 2, 2.5));
        const crateZ = Math.min(frontWallZAt(wallBaseY) + 0.44 * S, L.plinthD * 0.5 - 0.28 * S);
        for (const [ci, cx, cy, ry] of [
            [1, clamp(L.bayX - 0.36 * S, -L.plinthW * 0.5 + 0.30 * S, L.plinthW * 0.5 - 0.30 * S, L.bayX - 0.36 * S), L.plinthH + 0.17 * S, (rand() - 0.5) * 0.14],
            [2, clamp(L.bayX + 0.24 * S, -L.plinthW * 0.5 + 0.30 * S, L.plinthW * 0.5 - 0.30 * S, L.bayX + 0.24 * S), L.plinthH + 0.17 * S, (rand() - 0.5) * 0.18]
        ]) {
            const cr = makeMesh(`shop_goods_crate_${ci}`, crateGeo, matPlank);
            cr.position.set(cx, cy, crateZ);
            cr.rotation.y = ry;
            animGroup.add(cr);
        }
        crateGeo.dispose();

        const signX = L.wallW * 0.48;
        const signArmY = wallBaseY + 2.18 * S;
        const signBaseZ = frontWallZAt(signArmY);
        makeStrutBetween('shop_sign_bracket', [signX, signArmY, signBaseZ], [signX, signArmY, signBaseZ + 0.78 * S], 0.030 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('shop_sign_brace', [signX, signArmY - 0.36 * S, signBaseZ], [signX, signArmY, signBaseZ + 0.36 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        const signBoard = markNamedPart(makeMesh('shop_hanging_sign', makeRoundedBox(0.10 * S, 0.48 * S, 0.58 * S, 0.022 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signArmY - 0.42 * S, signBaseZ + 0.44 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.17 * S, 0.17 * S]) {
            makeStrutBetween(`shop_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signArmY, signBaseZ + 0.44 * S + dz], [signX, signArmY - 0.18 * S, signBaseZ + 0.44 * S + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        mountSurfaceDecal('shop_sign_emblem_l', signBoard, emblemDecalMat, [0.44 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('shop_sign_emblem_r', signBoard, emblemDecalMat, [0.44 * S, 0.38 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    if (hasChimneyAndBoxes) {
        const chimX = L.wallW * 0.31;
        const chimZ = -L.wallD * 0.24;
        const chimH = L.wallH + L.pitchH + 0.36 * S;
        const chimney = markNamedPart(makeMesh('shop_chimney_stack', makeRoundedBox(0.64 * S, chimH, 0.64 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('shop_chimney_cap', makeRoundedBox(0.80 * S, 0.16 * S, 0.80 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const chimPot = makeMesh('shop_chimney_pot', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.13 * S, 0.26 * S], [0.17 * S, 0.30 * S], [0.14 * S, 0.34 * S], [0, 0.34 * S]], 10), matTimber);
        chimPot.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ);
        animGroup.add(chimney, chimCap, chimPot);

        const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.82, scaleZ: 1.08 });
        const maxBx = L.plinthW * 0.5 - 0.38 * S;
        const maxBz = L.plinthD * 0.5 - 0.38 * S;
        for (const [bi, bx, bz] of [
            [1, clamp(-L.wallW * 0.44, -maxBx, maxBx, -L.wallW * 0.44), clamp(L.wallD * 0.5 + 0.30 * S, -maxBz, maxBz, L.wallD * 0.5 + 0.30 * S)],
            [2, clamp(L.wallW * 0.44, -maxBx, maxBx, L.wallW * 0.44), clamp(-L.wallD * 0.5 - 0.28 * S, -maxBz, maxBz, -L.wallD * 0.5 - 0.28 * S)]
        ]) {
            const bush = makeMesh(`shop_corner_bush_${bi}`, bushGeo, matFoliage);
            bush.position.set(bx, L.plinthH + 0.18 * S, bz);
            animGroup.add(bush);
        }
        bushGeo.dispose();

        const rBarrel = 0.24 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.82, 0], [rBarrel, 0.32 * S], [rBarrel, 0.46 * S],
            [rBarrel * 0.82, 0.78 * S], [0, 0.78 * S]
        ], 12);
        const barrel = markNamedPart(makeMesh('shop_rear_barrel', barrelGeo, matTimber));
        barrel.position.set(clamp(-L.wallW * 0.30, -maxBx, maxBx, -L.wallW * 0.30), L.plinthH - 0.01 * S, clamp(-L.wallD * 0.5 - 0.30 * S, -maxBz, maxBz, -L.wallD * 0.5 - 0.30 * S));
        animGroup.add(barrel);
    }

    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, frontWallZAt(wallBaseY) + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.bayX, bayY - bayH * 0.5 + 0.02 * S, bayZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [lanternX, lanternY - 0.24 * S, frontWallZAt(lanternY) + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_shop_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_shop_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}