// Asset: waffle_cone_gingerbread_castle | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi gingerbread keep with toasted waffle-cone spires, piped royal icing, and optional candy garden.

export const meta = {
    id: 'waffle_cone_gingerbread_castle',
    name: 'Waffle-Cone Gingerbread Icing Castle',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'castle', 'gingerbread', 'waffle', 'icing', 'candy', 'fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_gingerbread', options: ['classic_gingerbread', 'strawberry_frosting', 'mint_sugarplum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keepHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        towerStyle: { type: 'select', group: 'structure', default: 'twin_spires', options: ['twin_spires', 'grand_battlements', 'single_keep'] },
        hasCandyGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Gingerbread Castle',
            values: { colorway: 'classic_gingerbread', accentColor: '', keepHeight: 1.0, towerStyle: 'twin_spires', hasCandyGarden: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Sugar Keep',
            values: { colorway: 'classic_gingerbread', accentColor: '', keepHeight: 0.85, towerStyle: 'single_keep', hasCandyGarden: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Strawberry Citadel',
            values: { colorway: 'strawberry_frosting', accentColor: '', keepHeight: 1.2, towerStyle: 'grand_battlements', hasCandyGarden: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Sugarplum Night Glow',
            values: { colorway: 'mint_sugarplum', accentColor: '#FF9E2C', keepHeight: 1.05, towerStyle: 'twin_spires', hasCandyGarden: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Berry Frosting Fortress',
            values: { colorway: 'strawberry_frosting', accentColor: '#FF3B6B', keepHeight: 0.95, towerStyle: 'grand_battlements', hasCandyGarden: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['peppermint_carousel_tower', 'gumdrop_bridge_gate', 'sugar_plum_cottage', 'lollipop_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_gingerbread', 'strawberry_frosting', 'mint_sugarplum'], 'classic_gingerbread');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keepHeight = clamp(options.keepHeight, 0.85, 1.2, 1.0);
    const towerStyle = pick(options.towerStyle, ['twin_spires', 'grand_battlements', 'single_keep'], 'twin_spires');
    const hasCandyGarden = options.hasCandyGarden !== undefined ? Boolean(options.hasCandyGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, keepHeight, towerStyle, hasCandyGarden, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_gingerbread: {
            ginger: '#A86234', waffle: '#DBA052', icing: '#FFF7EC',
            candy: '#D83B52', choco: '#4E2D1E', plinth: '#F3EAE0', glow: '#FF9E2C'
        },
        strawberry_frosting: {
            ginger: '#B56E42', waffle: '#E3AC62', icing: '#FFE5EE',
            candy: '#E84A84', choco: '#5B3328', plinth: '#F8E8EE', glow: '#FFB84D'
        },
        mint_sugarplum: {
            ginger: '#9C5C36', waffle: '#D4A45B', icing: '#E8FFF6',
            candy: '#3AB58A', choco: '#3E2724', plinth: '#E6F2EE', glow: '#FFBE55'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_gingerbread;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.30 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const keepW = 3.60 * S;
    const keepH = 2.60 * S * keepHeight;
    const keepD = 3.10 * S;
    const keepTopY = wallBaseY + keepH;
    const belfryH = 1.45 * S * keepHeight;
    const belfryTopY = keepTopY + belfryH;
    const spireH = 2.35 * S * keepHeight;
    const spireTipY = belfryTopY + spireH;
    const gateW = 1.65 * S;
    const gateH = 2.28 * S * Math.min(1.08, keepHeight);
    const gateD = 0.82 * S;
    const gateZ = keepD * 0.5 + gateD * 0.36;
    const chimX = -keepW * 0.44;
    const chimZ = -keepD * 0.20;
    const chimH = keepH + 0.95 * S;
    const chimTopY = wallBaseY + chimH;

    const L = strictLayout({
        S,
        plinthW: 5.50 * S,
        plinthH,
        plinthD: 5.10 * S,
        wallBaseY,
        keepW,
        keepH,
        keepD,
        keepTopY,
        rBelfry: 0.88 * S,
        belfryH,
        belfryTopY,
        rSpire: 1.06 * S,
        spireH,
        spireTipY,
        rTower: 0.62 * S,
        towerH: 2.95 * S * keepHeight,
        rTowerCone: 0.78 * S,
        towerConeH: 1.68 * S * keepHeight,
        gateW,
        gateH,
        gateD,
        gateZ,
        chimX,
        chimZ,
        chimH,
        chimTopY,
        rLollipop: 0.36 * S,
        rGumdrop: 0.24 * S
    });

    const matGinger = makeMat('mat_castle_gingerbread', 'primary_surface', {
        color: pal.ginger, roughness: 0.86, metalness: 0.01, microKind: 'cork', weathering: 'subtle'
    });
    const matWaffle = makeMat('mat_castle_waffle', 'wood_natural', {
        color: pal.waffle, roughness: 0.72, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matIcing = makeMat('mat_castle_icing', 'secondary_trim', {
        color: pal.icing, roughness: 0.36, metalness: 0.02, surfaceFinish: 'satin'
    });
    const matCandy = makeMat('mat_castle_candy', 'cloth_accent', {
        color: pal.candy, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matChoco = makeMat('mat_castle_chocolate', 'wood_natural', {
        color: pal.choco, roughness: 0.44, metalness: 0.04, microKind: 'leather'
    });
    const matGold = makeMat('mat_castle_gold', 'metal_hardware', {
        color: '#E2B44C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_castle_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.01
    });
    const matGlow = makeMat('mat_castle_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_gingerbread;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_castle_gingerbread) matByName.mat_castle_gingerbread.color.set(p.ginger);
        if (matByName.mat_castle_waffle) matByName.mat_castle_waffle.color.set(p.waffle);
        if (matByName.mat_castle_icing) matByName.mat_castle_icing.color.set(p.icing);
        if (matByName.mat_castle_candy) matByName.mat_castle_candy.color.set(p.candy);
        if (matByName.mat_castle_chocolate) matByName.mat_castle_chocolate.color.set(p.choco);
        if (matByName.mat_castle_plinth) matByName.mat_castle_plinth.color.set(p.plinth);
        if (matByName.mat_castle_window_glow) {
            matByName.mat_castle_window_glow.color.set(g);
            setDayEmissive(matByName.mat_castle_window_glow, g, 0.25);
            setNightEmissive(matByName.mat_castle_window_glow, g, 1.50);
        }
    });

    // --- 1. Frosted Sugar-Cookie Plinth & Wafer Rim ---
    const plinth = markNamedPart(makeMesh(
        'castle_frosted_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const waferRim = makeMesh(
        'castle_plinth_wafer_rim',
        makeRoundedBox(L.plinthW + 0.14 * S, 0.12 * S, L.plinthD + 0.14 * S, 0.05 * S, 1, 2.5),
        matWaffle
    );
    waferRim.position.set(0, 0.06 * S, 0);
    animGroup.add(waferRim);

    const icingDropGeo = makeSmoothBlob(0.16 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 11 });
    for (let i = 0; i < 6; i++) {
        const px = -L.plinthW * 0.42 + (i / 5) * (L.plinthW * 0.84);
        for (const sz of [-1, 1]) {
            const puff = makeMesh(`plinth_icing_puff_${i + 1}_${sz > 0 ? 'f' : 'b'}`, icingDropGeo, matIcing);
            puff.position.set(px, L.plinthH - 0.02 * S, sz * (L.plinthD * 0.48));
            animGroup.add(puff);
        }
    }
    icingDropGeo.dispose();

    // --- 2. Central Tapered Gingerbread Keep & Chocolate Dado ---
    const keepGroup = new THREE.Group();
    animGroup.add(keepGroup);

    const keepBody = markNamedPart(makeMesh(
        'castle_keep_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.10 * S, 2, 2.45, 0.92)),
        matGinger
    ));
    keepBody.position.set(0, L.wallBaseY + L.keepH * 0.5, 0);
    keepGroup.add(keepBody);

    const chocoDado = makeMesh(
        'castle_keep_choco_dado',
        makeRoundedBox(L.keepW + 0.12 * S, 0.48 * S, L.keepD + 0.12 * S, 0.06 * S, 2, 2.5),
        matChoco
    );
    chocoDado.position.set(0, L.wallBaseY + 0.24 * S, 0);
    keepGroup.add(chocoDado);

    const keepCrown = markNamedPart(makeMesh(
        'castle_keep_icing_crown',
        makeRoundedBox(L.keepW * 0.96 + 0.18 * S, 0.22 * S, L.keepD * 0.96 + 0.18 * S, 0.08 * S, 2, 2.35),
        matIcing
    ));
    keepCrown.position.set(0, L.keepTopY - 0.02 * S, 0);
    keepGroup.add(keepCrown);

    // Chunky gingerbread merlons + icing caps along all 4 roof edges
    const merlonGeo = makeRoundedBox(0.36 * S, 0.34 * S, 0.24 * S, 0.05 * S, 1, 2.45);
    const merlonCapGeo = makeRoundedBox(0.40 * S, 0.10 * S, 0.28 * S, 0.04 * S, 1, 2.4);
    for (const mx of [-0.95 * S, 0, 0.95 * S]) {
        for (const sz of [-1, 1]) {
            const mz = sz * (L.keepD * 0.44);
            const m = makeMesh(`keep_merlon_z_${mx > 0 ? 'l' : mx < 0 ? 'r' : 'c'}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matGinger);
            m.position.set(mx, L.keepTopY + 0.22 * S, mz);
            const mc = makeMesh(`keep_merlon_cap_z_${mx > 0 ? 'l' : mx < 0 ? 'r' : 'c'}_${sz > 0 ? 'f' : 'b'}`, merlonCapGeo, matIcing);
            mc.position.set(mx, L.keepTopY + 0.40 * S, mz);
            keepGroup.add(m, mc);
        }
    }
    for (const mz of [-0.65 * S, 0.65 * S]) {
        for (const sx of [-1, 1]) {
            const mx = sx * (L.keepW * 0.45);
            const m = makeMesh(`keep_merlon_x_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, merlonGeo, matGinger);
            m.position.set(mx, L.keepTopY + 0.22 * S, mz);
            m.rotation.y = Math.PI * 0.5;
            const mc = makeMesh(`keep_merlon_cap_x_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, merlonCapGeo, matIcing);
            mc.position.set(mx, L.keepTopY + 0.40 * S, mz);
            mc.rotation.y = Math.PI * 0.5;
            keepGroup.add(m, mc);
        }
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();

    // --- 3. Central Belfry & Hero Waffle-Cone Spire ---
    const spireGroup = new THREE.Group();
    animGroup.add(spireGroup);

    const belfrySeg = lodSeg(14, 10);
    const belfryGeo = makeLatheProfile([
        [0, 0],
        [L.rBelfry * 1.04, 0],
        [L.rBelfry * 1.02, L.belfryH * 0.12],
        [L.rBelfry * 0.94, L.belfryH * 0.86],
        [L.rBelfry * 1.04, L.belfryH * 0.96],
        [L.rBelfry * 1.04, L.belfryH],
        [0, L.belfryH]
    ], belfrySeg, null, 45);
    const belfryMesh = markNamedPart(makeMesh('castle_central_belfry', belfryGeo, matGinger));
    belfryMesh.position.set(0, L.keepTopY - 0.04 * S, 0);
    spireGroup.add(belfryMesh);
    belfryGeo.dispose();

    const belfryCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rBelfry * 1.12, 0.02 * S],
        [L.rBelfry * 1.15, 0.14 * S],
        [L.rBelfry * 1.02, 0.24 * S],
        [0, 0.24 * S]
    ], belfrySeg, null, 35);
    const belfryCollar = makeMesh('belfry_icing_collar', belfryCollarGeo, matIcing);
    belfryCollar.position.set(0, L.belfryTopY - 0.14 * S, 0);
    spireGroup.add(belfryCollar);
    belfryCollarGeo.dispose();

    const coneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpire * 1.03, 0.03 * S],
        [L.rSpire * 0.96, L.spireH * 0.14],
        [L.rSpire * 0.68, L.spireH * 0.45],
        [L.rSpire * 0.34, L.spireH * 0.78],
        [L.rSpire * 0.10, L.spireH * 0.96],
        [0, L.spireH]
    ], lodSeg(16, 12), null, 40));
    const centralSpire = markNamedPart(makeMesh('castle_central_waffle_spire', coneGeo, matWaffle));
    centralSpire.position.set(0, L.belfryTopY - 0.04 * S, 0);
    spireGroup.add(centralSpire);
    coneGeo.dispose();

    // Spiral piped royal icing ribbon hugging the tapered waffle cone
    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rSpire * (1.0 - 0.86 * t) + 0.02 * S,
        L.belfryTopY + 0.16 * S,
        L.spireTipY - 0.28 * S,
        { turns: 2.4, samples: lodSeg(34, 24), thickness: 0.085 * S, width: 0.14 * S, embed: 0.015 * S, profile: 'round' }
    );
    const spireRibbon = markNamedPart(makeMesh('castle_spire_icing_swirl', spireRibbonGeo, matIcing));
    spireGroup.add(spireRibbon);
    spireRibbonGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0.04 * S],
        [0.14 * S, 0.18 * S],
        [0.09 * S, 0.30 * S],
        [0, 0.36 * S]
    ], lodSeg(10, 8), null, 35);
    const finialBase = makeMesh('castle_spire_whipped_finial', finialGeo, matIcing);
    finialBase.position.set(0, L.spireTipY - 0.06 * S, 0);
    spireGroup.add(finialBase);
    finialGeo.dispose();

    const goldOrb = markNamedPart(makeMesh('castle_spire_gold_dragee', new THREE.SphereGeometry(0.14 * S, 10, 8), matGold));
    goldOrb.position.set(0, L.spireTipY + 0.34 * S, 0);
    spireGroup.add(goldOrb);

    // 4 glowing belfry windows (front, back, left, right for 4-view polish)
    const bWinFrameGeo = makeRecessedPanel(0.38 * S, 0.56 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.015 * S);
    const bWinGlassGeo = makeRoundedBox(0.24 * S, 0.42 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5;
        const bx = Math.sin(ang) * (L.rBelfry * 0.94);
        const bz = Math.cos(ang) * (L.rBelfry * 0.94);
        const bf = makeMesh(`belfry_win_frame_${bi + 1}`, bWinFrameGeo, matIcing);
        bf.position.set(bx, L.keepTopY + L.belfryH * 0.52, bz);
        bf.rotation.y = ang;
        const bg = makeMesh(`belfry_win_glow_${bi + 1}`, bWinGlassGeo, matGlow, false);
        bg.position.set(bx + Math.sin(ang) * 0.02 * S, L.keepTopY + L.belfryH * 0.52, bz + Math.cos(ang) * 0.02 * S);
        bg.rotation.y = ang;
        spireGroup.add(bf, bg);
    }
    bWinFrameGeo.dispose();
    bWinGlassGeo.dispose();

    // --- 4. Front Gatehouse, Recessed Chocolate Portal & 512px Crest Medallion ---
    const gateMesh = markNamedPart(makeMesh(
        'castle_front_gatehouse',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, L.gateH, L.gateD, 0.08 * S, 2, 2.45, 0.94)),
        matGinger
    ));
    gateMesh.position.set(0, L.wallBaseY + L.gateH * 0.5, L.gateZ);
    animGroup.add(gateMesh);

    const gateRoofIcing = makeMesh(
        'gatehouse_icing_cornice',
        makeRoundedBox(L.gateW + 0.18 * S, 0.18 * S, L.gateD + 0.18 * S, 0.07 * S, 2, 2.35),
        matIcing
    );
    gateRoofIcing.position.set(0, L.wallBaseY + L.gateH + 0.02 * S, L.gateZ);
    animGroup.add(gateRoofIcing);

    const portalRecess = markNamedPart(makeMesh(
        'castle_entry_portal',
        makeRecessedPanel(1.04 * S, 1.38 * S, 0.32 * S, 0.12 * S, 0.24 * S, 0.025 * S),
        matIcing
    ));
    portalRecess.position.set(0, L.wallBaseY + 0.69 * S, L.gateZ + L.gateD * 0.5 + 0.02 * S);
    animGroup.add(portalRecess);

    const doorLeafGeo = makeRoundedBox(0.38 * S, 1.12 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const knockerGeo = new THREE.SphereGeometry(0.045 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const leaf = makeMesh(`castle_choco_door_${sx > 0 ? 'l' : 'r'}`, doorLeafGeo, matChoco);
        leaf.position.set(sx * 0.20 * S, L.wallBaseY + 0.67 * S, L.gateZ + L.gateD * 0.5 - 0.04 * S);
        const knock = makeMesh(`castle_door_knocker_${sx > 0 ? 'l' : 'r'}`, knockerGeo, matGold);
        knock.position.set(sx * 0.10 * S, L.wallBaseY + 0.68 * S, L.gateZ + L.gateD * 0.5 + 0.02 * S);
        animGroup.add(leaf, knock);
    }
    doorLeafGeo.dispose();
    knockerGeo.dispose();

    const matCrest = makeCanvasDecal('mat_castle_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx2d.fillStyle = pal.choco;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.lineWidth = 22;
        ctx2d.strokeStyle = pal.icing;
        ctx2d.stroke();
        ctx2d.lineWidth = 10;
        ctx2d.strokeStyle = pal.candy;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx2d.stroke();
        // Gingerbread crown star emblem
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        for (let k = 0; k < 10; k++) {
            const rad = k % 2 === 0 ? r * 0.54 : r * 0.25;
            const a = -Math.PI * 0.5 + (k * Math.PI) / 5;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (k === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.candy;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    mountSurfaceDecal('castle_gate_crest', gateMesh, matCrest, [0.58 * S, 0.58 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.66 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    // Stepped wafer entry stairs clamped strictly inside plinth
    const step1 = makeMesh('castle_entry_step_1', makeRoundedBox(1.36 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.5), matWaffle);
    step1.position.set(0, L.plinthH + 0.05 * S, L.gateZ + L.gateD * 0.5 + 0.16 * S);
    const step2 = makeMesh('castle_entry_step_2', makeRoundedBox(1.54 * S, 0.08 * S, 0.34 * S, 0.025 * S, 1, 2.5), matIcing);
    step2.position.set(0, L.plinthH + 0.03 * S, L.gateZ + L.gateD * 0.5 + 0.42 * S);
    animGroup.add(step1, step2);

    // --- 5. Keep Windows & Rear Rose Window (Back-3/4 Polish) ---
    const kWinFrameGeo = makeRecessedPanel(0.58 * S, 0.72 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.018 * S);
    const kWinGlassGeo = makeRoundedBox(0.40 * S, 0.54 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const kSillGeo = makeRoundedBox(0.68 * S, 0.09 * S, 0.22 * S, 0.03 * S, 1, 2.4);
    const kWinY = L.wallBaseY + L.keepH * 0.54;
    const taperAtWin = 1 - 0.08 * ((kWinY - L.wallBaseY) / L.keepH);
    const winPlacements = [
        [1, 1.12 * S, L.keepD * 0.5 * taperAtWin + 0.02 * S, 0],
        [2, -1.12 * S, L.keepD * 0.5 * taperAtWin + 0.02 * S, 0],
        [3, 0.92 * S, -(L.keepD * 0.5 * taperAtWin + 0.02 * S), Math.PI],
        [4, -0.92 * S, -(L.keepD * 0.5 * taperAtWin + 0.02 * S), Math.PI],
        [5, L.keepW * 0.5 * taperAtWin + 0.02 * S, 0.15 * S, Math.PI * 0.5],
        [6, -(L.keepW * 0.5 * taperAtWin + 0.02 * S), 0.35 * S, -Math.PI * 0.5]
    ];
    for (const [wi, wx, wz, ry] of winPlacements) {
        const wf = makeMesh(`keep_win_frame_${wi}`, kWinFrameGeo, matIcing);
        wf.position.set(wx, kWinY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`keep_win_glow_${wi}`, kWinGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, kWinY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.y = ry;
        const ws = makeMesh(`keep_win_sill_${wi}`, kSillGeo, matCandy);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, kWinY - 0.38 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    kWinFrameGeo.dispose();
    kWinGlassGeo.dispose();
    kSillGeo.dispose();

    // Rear gingerbread rose window & chocolate postern trim
    const rearRoseRing = makeMesh('castle_rear_rose_frame', new THREE.TorusGeometry(0.36 * S, 0.075 * S, 8, 16), matIcing);
    rearRoseRing.position.set(0, L.wallBaseY + L.keepH * 0.62, -(L.keepD * 0.5 * 0.95 + 0.04 * S));
    const rearRoseGlass = makeMesh('castle_rear_rose_glow', new THREE.CylinderGeometry(0.31 * S, 0.31 * S, 0.06 * S, 14), matGlow, false);
    rearRoseGlass.rotation.x = Math.PI * 0.5;
    rearRoseGlass.position.set(0, L.wallBaseY + L.keepH * 0.62, -(L.keepD * 0.5 * 0.95 + 0.02 * S));
    animGroup.add(rearRoseRing, rearRoseGlass);

    // --- 6. Flanking Waffle-Cone Towers (Structure Knob: towerStyle) ---
    const towerCoords = [];
    if (towerStyle === 'twin_spires') {
        towerCoords.push(['fl', L.keepW * 0.48, L.keepD * 0.44], ['fr', -L.keepW * 0.48, L.keepD * 0.44]);
    } else if (towerStyle === 'grand_battlements') {
        towerCoords.push(
            ['fl', L.keepW * 0.48, L.keepD * 0.44],
            ['fr', -L.keepW * 0.48, L.keepD * 0.44],
            ['bl', L.keepW * 0.48, -L.keepD * 0.44],
            ['br', -L.keepW * 0.48, -L.keepD * 0.44]
        );
    }

    if (towerCoords.length > 0) {
        const tSeg = lodSeg(12, 10);
        const tBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rTower * 1.08, 0],
            [L.rTower * 1.04, L.towerH * 0.14],
            [L.rTower * 0.92, L.towerH * 0.88],
            [L.rTower * 1.05, L.towerH * 0.96],
            [L.rTower * 1.05, L.towerH],
            [0, L.towerH]
        ], tSeg, null, 45);
        const tCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rTower * 1.14, 0.03 * S],
            [L.rTower * 1.16, 0.12 * S],
            [L.rTower * 1.02, 0.20 * S],
            [0, 0.20 * S]
        ], tSeg, null, 35);
        const tConeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTowerCone * 1.02, 0.03 * S],
            [L.rTowerCone * 0.72, L.towerConeH * 0.42],
            [L.rTowerCone * 0.30, L.towerConeH * 0.80],
            [0, L.towerConeH]
        ], tSeg, null, 40));
        const tTopperGeo = new THREE.SphereGeometry(0.13 * S, 8, 6);
        const tWinGeo = makeRoundedBox(0.22 * S, 0.38 * S, 0.08 * S, 0.02 * S, 1, 2.5);

        for (const [tag, tx, tz] of towerCoords) {
            const tb = markNamedPart(makeMesh(`castle_tower_${tag}`, tBodyGeo, matGinger));
            tb.position.set(tx, L.wallBaseY, tz);
            const tc = makeMesh(`castle_tower_icing_${tag}`, tCollarGeo, matIcing);
            tc.position.set(tx, L.wallBaseY + L.towerH - 0.12 * S, tz);
            const tCone = markNamedPart(makeMesh(`castle_tower_waffle_cone_${tag}`, tConeGeo, matWaffle));
            tCone.position.set(tx, L.wallBaseY + L.towerH - 0.04 * S, tz);
            const tTop = makeMesh(`castle_tower_gumdrop_${tag}`, tTopperGeo, matCandy);
            tTop.position.set(tx, L.wallBaseY + L.towerH + L.towerConeH + 0.05 * S, tz);
            const wAng = Math.atan2(tx, tz);
            const tWin = makeMesh(`castle_tower_win_${tag}`, tWinGeo, matGlow, false);
            tWin.position.set(tx + Math.sin(wAng) * (L.rTower * 0.96), L.wallBaseY + L.towerH * 0.62, tz + Math.cos(wAng) * (L.rTower * 0.96));
            tWin.rotation.y = wAng;
            animGroup.add(tb, tc, tCone, tTop, tWin);
        }
        tBodyGeo.dispose();
        tCollarGeo.dispose();
        tConeGeo.dispose();
        tTopperGeo.dispose();
        tWinGeo.dispose();
    } else {
        // Single-keep chunky corner chocolate buttresses
        const butGeo = makeRoundedBox(0.42 * S, L.keepH * 0.86, 0.42 * S, 0.06 * S, 1, 2.45, 0.82);
        const butCapGeo = makeRoundedBox(0.48 * S, 0.14 * S, 0.48 * S, 0.05 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bx = sx * (L.keepW * 0.48);
                const bz = sz * (L.keepD * 0.48);
                const bt = makeMesh(`keep_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, butGeo, matChoco);
                bt.position.set(bx, L.wallBaseY + L.keepH * 0.43, bz);
                const bc = makeMesh(`keep_buttress_icing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, butCapGeo, matIcing);
                bc.position.set(bx, L.wallBaseY + L.keepH * 0.88, bz);
                animGroup.add(bt, bc);
            }
        }
        butGeo.dispose();
        butCapGeo.dispose();
    }

    // --- 7. Hero Asymmetry: Tilted Gingerbread Chimney (-X), Balcony Awning (+X) & Pennant ---
    const chimney = markNamedPart(makeMesh(
        'castle_gingerbread_chimney',
        makeRoundedBox(0.56 * S, L.chimH, 0.56 * S, 0.06 * S, 2, 2.45, 0.88),
        matGinger
    ));
    chimney.position.set(L.chimX, L.wallBaseY + L.chimH * 0.5, L.chimZ);
    chimney.rotation.z = 0.04;
    const chimCap = makeMesh('castle_chimney_icing_cap', makeRoundedBox(0.68 * S, 0.18 * S, 0.68 * S, 0.06 * S, 1, 2.4), matIcing);
    chimCap.position.set(L.chimX - 0.04 * S, L.chimTopY + 0.04 * S, L.chimZ);
    chimCap.rotation.z = 0.04;
    animGroup.add(chimney, chimCap);

    // Connected cotton-candy steam puffs rising from chimney flue (zero floating)
    const puffData = [
        [0.20 * S, -0.05 * S, L.chimTopY + 0.22 * S, 0],
        [0.26 * S, -0.14 * S, L.chimTopY + 0.48 * S, -0.04 * S],
        [0.19 * S, -0.24 * S, L.chimTopY + 0.72 * S, -0.08 * S]
    ];
    for (let pi = 0; pi < puffData.length; pi++) {
        const [pr, dx, py, dz] = puffData[pi];
        const pGeo = makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.10, seed: 30 + pi });
        const puff = makeMesh(`chimney_sugar_puff_${pi + 1}`, pGeo, matIcing);
        puff.position.set(L.chimX + dx, py, L.chimZ + dz);
        animGroup.add(puff);
        pGeo.dispose();
    }

    // Left-side cantilevered candy balcony & striped awning
    const balX = L.keepW * 0.5 + 0.28 * S;
    const balY = L.wallBaseY + L.keepH * 0.42;
    const balDeck = markNamedPart(makeMesh('castle_side_balcony', makeRoundedBox(0.62 * S, 0.14 * S, 1.18 * S, 0.04 * S, 1, 2.45), matWaffle));
    balDeck.position.set(balX, balY, 0.15 * S);
    const balAwning = makeMesh('castle_side_awning', makeRoundedBox(0.66 * S, 0.12 * S, 1.24 * S, 0.04 * S, 1, 2.4), matCandy);
    balAwning.position.set(balX, balY + 1.05 * S, 0.15 * S);
    balAwning.rotation.z = -0.26;
    animGroup.add(balDeck, balAwning);
    for (const sz of [-0.42 * S, 0.42 * S]) {
        makeStrutBetween(
            `balcony_choco_brace_${sz > 0 ? 'f' : 'b'}`,
            [L.keepW * 0.46, balY - 0.44 * S, 0.15 * S + sz],
            [balX + 0.22 * S, balY - 0.02 * S, 0.15 * S + sz],
            0.042 * S, matChoco, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Waving candy pennant on front-left corner
    const flagBaseX = towerCoords.length > 0 ? L.keepW * 0.48 : L.keepW * 0.36;
    const flagBaseZ = towerCoords.length > 0 ? L.keepD * 0.44 : L.keepD * 0.36;
    const flagBaseY = towerCoords.length > 0 ? (L.wallBaseY + L.towerH + L.towerConeH) : (L.keepTopY + 0.22 * S);
    const flagPole = makeMesh('castle_flag_pole', new THREE.CylinderGeometry(0.025 * S, 0.032 * S, 0.85 * S, 8), matGold);
    flagPole.position.set(flagBaseX, flagBaseY + 0.40 * S, flagBaseZ);
    const flagGeo = makeSubdividedSheet(0.62 * S, 0.28 * S, 0.025 * S, {
        segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: 0.08 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
    });
    const flagMesh = markNamedPart(makeMesh('castle_candy_pennant', flagGeo, matCandy));
    flagMesh.position.set(flagBaseX + 0.02 * S, flagBaseY + 0.78 * S, flagBaseZ);
    flagMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(flagPole, flagMesh);
    flagGeo.dispose();

    // --- 8. Optional Candy Garden (Structure Knob: hasCandyGarden) ---
    if (hasCandyGarden) {
        const matSwirl = makeCanvasDecal('mat_lollipop_swirl', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5, maxR = w * 0.46;
            ctx2d.fillStyle = pal.icing;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.candy;
            ctx2d.lineWidth = 22;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            for (let a = 0; a < Math.PI * 6.5; a += 0.18) {
                const rad = (a / (Math.PI * 6.5)) * (maxR * 0.88);
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (a === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.04 });

        const stickGeo = new THREE.CylinderGeometry(0.042 * S, 0.048 * S, 1.05 * S, 8);
        const discGeo = makeRoundedBox(L.rLollipop * 2, L.rLollipop * 2, 0.16 * S, L.rLollipop * 0.92, 2, 2.2);
        for (const [li, xRatio, zRatio] of [[1, 0.80, 0.78], [2, -0.82, 0.76]]) {
            const lolliGrp = new THREE.Group();
            const stick = makeMesh(`lollipop_stick_${li}`, stickGeo, matIcing);
            stick.position.set(0, 0.52 * S, 0);
            const head = makeMesh(`lollipop_head_${li}`, discGeo, matCandy);
            head.position.set(0, 1.18 * S, 0);
            lolliGrp.add(stick, head);
            placeOnPlinth(lolliGrp, plinth, { xRatio, zRatio, margin: 0.28 * S, embed: 0.03 * S });
            lolliGrp.rotation.y = (li === 1 ? -0.35 : 0.40);
            animGroup.add(lolliGrp);
            mountSurfaceDecal(`lollipop_swirl_f_${li}`, head, matSwirl, [L.rLollipop * 1.65, L.rLollipop * 1.65], {
                face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: lolliGrp
            });
            mountSurfaceDecal(`lollipop_swirl_b_${li}`, head, matSwirl, [L.rLollipop * 1.65, L.rLollipop * 1.65], {
                face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: lolliGrp
            });
        }
        stickGeo.dispose();
        discGeo.dispose();

        // Twin Peppermint Candy Cane Entry Posts
        const canePts = [
            [0, 0, 0], [0, 0.58 * S, 0], [0, 0.86 * S, 0.02 * S],
            [0.10 * S, 0.98 * S, 0.02 * S], [0.22 * S, 0.92 * S, 0.02 * S], [0.24 * S, 0.76 * S, 0.02 * S]
        ];
        const caneGeo = makeTaperedTube(canePts, 0.055 * S, 16, 8);
        for (const sx of [-1, 1]) {
            const cane = makeMesh(`entry_candy_cane_${sx > 0 ? 'l' : 'r'}`, caneGeo, matCandy);
            cane.position.set(sx * 0.98 * S, L.plinthH - 0.03 * S, L.gateZ + L.gateD * 0.5 + 0.34 * S);
            cane.rotation.y = sx > 0 ? Math.PI : 0;
            animGroup.add(cane);
        }
        caneGeo.dispose();

        // 4 Frosted Gumdrop Bushes + 2 Sugar-Lantern Bollards on Plinth
        const gumGeo = makeSmoothBlob(L.rGumdrop, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.15, seed: 55 });
        const lanternPostGeo = new THREE.CylinderGeometry(0.055 * S, 0.075 * S, 0.42 * S, 8);
        const lanternGlobeGeo = new THREE.SphereGeometry(0.11 * S, 8, 6);
        const gardenSlots = [
            [1, 0.82, -0.78, matCandy],
            [2, -0.82, -0.78, matWaffle],
            [3, 0.52, 0.84, matCandy],
            [4, -0.52, 0.84, matWaffle]
        ];
        for (const [gi, xr, zr, gMat] of gardenSlots) {
            const gum = makeMesh(`garden_gumdrop_${gi}`, gumGeo, gMat);
            placeOnPlinth(gum, plinth, { xRatio: xr, zRatio: zr, margin: 0.24 * S, embed: 0.04 * S });
            gum.rotation.y = (rand() - 0.5) * 0.8;
            animGroup.add(gum);
        }
        for (const [li, xr] of [[1, 0.34], [2, -0.34]]) {
            const lGrp = new THREE.Group();
            const post = makeMesh(`sugar_lantern_post_${li}`, lanternPostGeo, matChoco);
            post.position.set(0, 0.21 * S, 0);
            const globe = makeMesh(`sugar_lantern_globe_${li}`, lanternGlobeGeo, matGlow, false);
            globe.position.set(0, 0.46 * S, 0);
            lGrp.add(post, globe);
            placeOnPlinth(lGrp, plinth, { xRatio: xr, zRatio: 0.86, margin: 0.18 * S, embed: 0.03 * S });
            animGroup.add(lGrp);
        }
        gumGeo.dispose();
        lanternPostGeo.dispose();
        lanternGlobeGeo.dispose();
    }

    // --- 9. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.gateZ + L.gateD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.spireTipY + 0.50 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.chimX - 0.06 * S, L.chimTopY + 0.16 * S, L.chimZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, keepGroup, gateMesh], { name: 'col_castle_keep_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spireGroup, { name: 'col_castle_central_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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