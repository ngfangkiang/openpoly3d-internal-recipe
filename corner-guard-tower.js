// Asset: corner_guard_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi medieval fortress corner bastion with battered ashlar walls, 90-degree curtain-wall returns,
// corbeled battlements, toggleable conical spire or watch brazier, and asymmetric skinned banner & lantern.

export const meta = {
    id: 'corner_guard_tower',
    name: 'Corner Guard Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'defensive_bastion'],
    sceneTags: ['tower', 'guard_tower', 'castle', 'fortress', 'medieval', 'corner', 'bastion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_slate', options: ['royal_slate', 'crimson_keep', 'iron_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.2, max: 6.4, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'conical_spire', options: ['conical_spire', 'open_battlement'] },
        hasBannerAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Slate Spire',
            values: { colorway: 'royal_slate', accentColor: '', towerHeight: 5.2, roofStyle: 'conical_spire', hasBannerAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Watch Post',
            values: { colorway: 'iron_citadel', accentColor: '', towerHeight: 4.2, roofStyle: 'open_battlement', hasBannerAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Keep',
            values: { colorway: 'crimson_keep', accentColor: '', towerHeight: 6.4, roofStyle: 'conical_spire', hasBannerAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Signal Watch',
            values: { colorway: 'royal_slate', accentColor: '#FF9E2C', towerHeight: 5.2, roofStyle: 'open_battlement', hasBannerAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Iron Bastion',
            values: { colorway: 'iron_citadel', accentColor: '#00E5FF', towerHeight: 5.8, roofStyle: 'conical_spire', hasBannerAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_curtain_wall', 'castle_portcullis_gate', 'wooden_watch_barricade', 'iron_signal_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_slate', 'crimson_keep', 'iron_citadel'], 'royal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.2, 6.4, 5.2);
    const roofStyle = pick(options.roofStyle, ['conical_spire', 'open_battlement'], 'conical_spire');
    const hasBannerAndLantern = options.hasBannerAndLantern !== undefined ? Boolean(options.hasBannerAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasBannerAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_slate: { stone: '#7C8490', quoin: '#9AA2AE', timber: '#6E4726', roof: '#34527A', banner: '#2F6FD6', glow: '#FF9E2C' },
        crimson_keep: { stone: '#847C76', quoin: '#A39990', timber: '#5B3820', roof: '#8F313B', banner: '#C93B4B', glow: '#FF9E2C' },
        iron_citadel: { stone: '#666E78', quoin: '#828B96', timber: '#4D3725', roof: '#3E4B57', banner: '#3B8C5A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.91;
    const shaftHVal = (towerHeight - 1.35) * S;
    const shaftWVal = 2.48 * S;
    const shaftTopWVal = shaftWVal * wallTaper;
    const plinthHVal = 0.26 * S;
    const dadoHVal = 0.64 * S;
    const shaftBotYVal = plinthHVal - 0.02 * S;
    const deckBotYVal = shaftBotYVal + shaftHVal - 0.06 * S;
    const deckHVal = 0.28 * S;
    const deckWVal = shaftTopWVal + 0.56 * S;
    const merlonHVal = 0.64 * S;
    const spireHVal = 2.05 * S;

    const L = strictLayout({
        S,
        plinthW: 3.90 * S, plinthH: plinthHVal, plinthD: 3.90 * S,
        dadoW: 2.74 * S, dadoH: dadoHVal, dadoD: 2.74 * S,
        shaftW: shaftWVal, shaftH: shaftHVal, shaftD: shaftWVal,
        shaftTopW: shaftTopWVal, shaftBotY: shaftBotYVal, wallTaper,
        deckBotY: deckBotYVal, deckH: deckHVal, deckW: deckWVal,
        merlonH: merlonHVal, merlonW: 0.56 * S, merlonD: 0.30 * S,
        spireH: spireHVal, rSpireEave: deckWVal * 0.66,
        wallRetLen: 0.68 * S, wallRetH: Math.min(shaftHVal * 0.54, 2.25 * S), wallRetThick: 0.92 * S
    });

    const taperAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
    const wallSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.wallTaper), L.shaftH);

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matQuoin = makeMat('mat_tower_quoin', 'secondary_trim', {
        color: pal.quoin, roughness: 0.82, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.02
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matMoss = makeMat('mat_tower_moss', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_quoin) matByName.mat_tower_quoin.color.set(p.quoin);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.20);
            setNightEmissive(matByName.mat_tower_glow, g, 1.45);
        }
    });

    // 1. Stepped Plinth & Battered Foundation Dado
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dado = markNamedPart(makeMesh('tower_foundation_dado', makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.08 * S, 2, 2.45, 0.90), matQuoin));
    dado.position.set(0, L.shaftBotY + L.dadoH * 0.5, 0);
    animGroup.add(dado);

    // 2. Primary Battered Stone Shaft & 90-Degree Curtain-Wall Corner Returns (-X & -Z)
    const shaft = markNamedPart(makeMesh('tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.4, L.wallTaper), matStone));
    shaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const retBaseY = L.shaftBotY;
    const wallRetX = markNamedPart(makeMesh('corner_wall_return_x', makeRoundedBox(L.wallRetLen, L.wallRetH, L.wallRetThick, 0.06 * S, 2, 2.45, 0.92), matStone));
    wallRetX.position.set(-(L.shaftW * 0.5 + L.wallRetLen * 0.5 - 0.12 * S), retBaseY + L.wallRetH * 0.5, -0.18 * S);
    const wallRetXCap = makeMesh('corner_wall_return_x_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.wallRetLen + 0.08 * S, 0.16 * S, L.wallRetThick + 0.10 * S, 0.03 * S, 2, 2.5)), matQuoin);
    wallRetXCap.position.set(wallRetX.position.x, retBaseY + L.wallRetH + 0.05 * S, wallRetX.position.z);
    animGroup.add(wallRetX, wallRetXCap);

    const wallRetZ = markNamedPart(makeMesh('corner_wall_return_z', makeRoundedBox(L.wallRetThick, L.wallRetH, L.wallRetLen, 0.06 * S, 2, 2.45, 0.92), matStone));
    wallRetZ.position.set(-0.18 * S, retBaseY + L.wallRetH * 0.5, -(L.shaftD * 0.5 + L.wallRetLen * 0.5 - 0.12 * S));
    const wallRetZCap = makeMesh('corner_wall_return_z_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.wallRetThick + 0.10 * S, 0.16 * S, L.wallRetLen + 0.08 * S, 0.03 * S, 2, 2.5)), matQuoin);
    wallRetZCap.position.set(wallRetZ.position.x, retBaseY + L.wallRetH + 0.05 * S, wallRetZ.position.z);
    animGroup.add(wallRetZ, wallRetZCap);

    // Corner wall-return mini crenellation teeth
    const retMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.30 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    const retMerlonX = makeMesh('wall_return_x_merlon', retMerlonGeo, matQuoin);
    retMerlonX.position.set(wallRetX.position.x - 0.08 * S, retBaseY + L.wallRetH + 0.24 * S, wallRetX.position.z + L.wallRetThick * 0.28);
    const retMerlonZ = makeMesh('wall_return_z_merlon', retMerlonGeo, matQuoin);
    retMerlonZ.position.set(wallRetZ.position.x + L.wallRetThick * 0.28, retBaseY + L.wallRetH + 0.24 * S, wallRetZ.position.z - 0.08 * S);
    animGroup.add(retMerlonX, retMerlonZ);
    retMerlonGeo.dispose();

    // 3. Staggered Chunky Corner Stone Quoins (1.8x Vinyl Chibi Scale)
    const quoinWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.28 * S, 0.26 * S, 0.035 * S, 1, 2.5));
    const quoinDeepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.28 * S, 0.40 * S, 0.035 * S, 1, 2.5));
    const quoinRows = 4;
    for (let row = 0; row < quoinRows; row++) {
        const qy = L.shaftBotY + L.dadoH + 0.30 * S + row * ((L.shaftH - L.dadoH - 0.65 * S) / Math.max(1, quoinRows - 1));
        const halfW = L.shaftW * 0.5 * taperAtY(qy);
        const geo = row % 2 === 0 ? quoinWideGeo : quoinDeepGeo;
        const inset = 0.07 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`tower_quoin_${row}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, geo, matQuoin);
                q.position.set(sx * (halfW - inset), qy, sz * (halfW - inset));
                animGroup.add(q);
            }
        }
    }
    quoinWideGeo.dispose();
    quoinDeepGeo.dispose();

    // 4. Recessed Heavy Guardhouse Door (+Z Front) + Heraldry Crest
    const doorH = 1.56 * S;
    const doorW = 1.02 * S;
    const doorD = 0.28 * S;
    const doorRecess = 0.16 * S;
    const doorBotY = L.plinthH + 0.04 * S;
    const zWallDoorBot = L.shaftD * 0.5 * taperAtY(doorBotY);
    // Keep inner back wall of recessed panel strictly proud of tapered shaft
    const doorCenterZ = zWallDoorBot + doorD * 0.5 - (doorD - doorRecess) + 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('tower_front_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.13 * S, doorRecess, 0.024 * S), matQuoin));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorSlab = markNamedPart(makeMesh('tower_oak_door', makeRoundedBox(doorW - 0.24 * S, doorH - 0.16 * S, 0.08 * S, 0.016 * S, 1, 2.6), matTimber));
    doorSlab.position.set(0, doorBotY + doorH * 0.5 - 0.02 * S, doorCenterZ - 0.01 * S);
    animGroup.add(doorSlab);

    const strapGeo = makeRoundedBox(doorW - 0.30 * S, 0.085 * S, 0.035 * S, 0.01 * S, 1, 2.6);
    for (const [si, dy] of [[1, 0.34 * S], [2, -0.32 * S]]) {
        const strap = makeMesh(`door_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, doorSlab.position.y + dy, doorSlab.position.z + 0.042 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const ringGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.035 * S], [0, 0.035 * S]], 10);
    const doorRing = makeMesh('door_brass_pull', ringGeo, matBrass);
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(0.24 * S, doorSlab.position.y - 0.04 * S, doorSlab.position.z + 0.055 * S);
    animGroup.add(doorRing);
    ringGeo.dispose();

    const thresholdStep = makeMesh('door_threshold_step', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.32 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matQuoin);
    thresholdStep.position.set(0, L.plinthH + 0.05 * S, doorCenterZ + 0.16 * S);
    animGroup.add(thresholdStep);

    const doorLintel = markNamedPart(makeMesh('door_heraldry_lintel', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.28 * S, 0.44 * S, 0.32 * S, 0.04 * S, 2, 2.4)), matQuoin));
    doorLintel.position.set(0, doorBotY + doorH + 0.20 * S, doorCenterZ + 0.02 * S);
    animGroup.add(doorLintel);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tower_lintel_crest', doorLintel, heraldryMat, [0.34 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Upper Arrow-Slit Embrasures (4 Faces) with Recessed Glow Panes
    const slitY = L.shaftBotY + L.shaftH * 0.72;
    const slitHalfW = L.shaftW * 0.5 * taperAtY(slitY);
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.86 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.016 * S);
    const slitGlassGeo = makeRoundedBox(0.24 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const slitSillGeo = makeRoundedBox(0.56 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const [si, sx, sz, ry] of [
        [1, 0, slitHalfW + 0.03 * S, 0],
        [2, 0, -(slitHalfW + 0.03 * S), Math.PI],
        [3, slitHalfW + 0.03 * S, 0, Math.PI * 0.5],
        [4, -(slitHalfW + 0.03 * S), 0, -Math.PI * 0.5]
    ]) {
        const sf = makeMesh(`arrow_slit_frame_${si}`, slitFrameGeo, matQuoin);
        sf.position.set(sx, slitY, sz);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-wallSlope);
        const sg = makeMesh(`arrow_slit_glass_${si}`, slitGlassGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.015 * S, slitY, sz + Math.cos(ry) * 0.015 * S);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-wallSlope);
        const ss = makeMesh(`arrow_slit_sill_${si}`, slitSillGeo, matQuoin);
        ss.position.set(sx + Math.sin(ry) * 0.03 * S, slitY - 0.43 * S, sz + Math.cos(ry) * 0.03 * S);
        ss.rotation.y = ry;
        animGroup.add(sf, sg, ss);
    }
    slitFrameGeo.dispose();
    slitGlassGeo.dispose();
    slitSillGeo.dispose();

    // 6. Corbeled Machicolation & Overhanging Parapet Deck
    const parapetDeck = markNamedPart(makeMesh('tower_parapet_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckW, 0.06 * S, 2, 2.4)), matQuoin));
    parapetDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(parapetDeck);

    const deckTopY = L.deckBotY + L.deckH;
    const parapetFloor = makeMesh('tower_parapet_floor', makeRoundedBox(L.deckW - 0.52 * S, 0.08 * S, L.deckW - 0.52 * S, 0.02 * S, 1, 2.6), matTimber);
    parapetFloor.position.set(0, deckTopY + 0.015 * S, 0);
    animGroup.add(parapetFloor);

    // 12 Sculpted Stone Corbels supporting overhang (3 per side)
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.34 * S, 0.30 * S, 0.035 * S, 1, 2.5, 1.32));
    const corbelOff = L.shaftTopW * 0.5 + 0.08 * S;
    const corbelY = L.deckBotY - 0.14 * S;
    for (const [ci, cx, cz, ry] of [
        [1, -0.68 * S, corbelOff, 0], [2, 0, corbelOff, 0], [3, 0.68 * S, corbelOff, 0],
        [4, -0.68 * S, -corbelOff, Math.PI], [5, 0, -corbelOff, Math.PI], [6, 0.68 * S, -corbelOff, Math.PI],
        [7, corbelOff, -0.68 * S, Math.PI * 0.5], [8, corbelOff, 0, Math.PI * 0.5], [9, corbelOff, 0.68 * S, Math.PI * 0.5],
        [10, -corbelOff, -0.68 * S, -Math.PI * 0.5], [11, -corbelOff, 0, -Math.PI * 0.5], [12, -corbelOff, 0.68 * S, -Math.PI * 0.5]
    ]) {
        const cb = makeMesh(`parapet_corbel_${ci}`, corbelGeo, matQuoin);
        cb.position.set(cx, corbelY, cz);
        cb.rotation.y = ry;
        animGroup.add(cb);
    }
    corbelGeo.dispose();

    // 8 Battlement Merlons (4 Corner + 4 Mid-Side) with Beveled Coping Caps
    const merlonEdge = L.deckW * 0.5 - L.merlonD * 0.5 - 0.02 * S;
    const cornerMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, L.merlonH, L.merlonW, 0.045 * S, 2, 2.45));
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW + 0.07 * S, 0.11 * S, L.merlonW + 0.07 * S, 0.03 * S, 1, 2.5));
    const cornerOff = L.deckW * 0.5 - L.merlonW * 0.5 - 0.02 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cm = makeMesh(`merlon_corner_${tag}`, cornerMerlonGeo, matStone);
            cm.position.set(sx * cornerOff, deckTopY + L.merlonH * 0.5 - 0.02 * S, sz * cornerOff);
            const cc = makeMesh(`merlon_corner_cap_${tag}`, cornerCapGeo, matQuoin);
            cc.position.set(sx * cornerOff, deckTopY + L.merlonH + 0.02 * S, sz * cornerOff);
            animGroup.add(cm, cc);
        }
    }
    cornerMerlonGeo.dispose();
    cornerCapGeo.dispose();

    const midMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW * 1.15, L.merlonH, L.merlonD, 0.04 * S, 2, 2.45));
    const midCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW * 1.15 + 0.07 * S, 0.11 * S, L.merlonD + 0.07 * S, 0.03 * S, 1, 2.5));
    for (const [mi, mx, mz, ry] of [
        ['f', 0, merlonEdge, 0],
        ['b', 0, -merlonEdge, Math.PI],
        ['l', merlonEdge, 0, Math.PI * 0.5],
        ['r', -merlonEdge, 0, -Math.PI * 0.5]
    ]) {
        const mm = makeMesh(`merlon_mid_${mi}`, midMerlonGeo, matStone);
        mm.position.set(mx, deckTopY + L.merlonH * 0.5 - 0.02 * S, mz);
        mm.rotation.y = ry;
        const mc = makeMesh(`merlon_mid_cap_${mi}`, midCapGeo, matQuoin);
        mc.position.set(mx, deckTopY + L.merlonH + 0.02 * S, mz);
        mc.rotation.y = ry;
        animGroup.add(mm, mc);
    }
    midMerlonGeo.dispose();
    midCapGeo.dispose();

    // 7. Structure Knob #1: Conical Spire Roof vs Open Watch Brazier Battlement
    const topGroup = makeGroup('tower_top_assembly');
    animGroup.add(topGroup);
    let roofMountY = deckTopY + L.merlonH + 0.25 * S;

    if (roofStyle === 'conical_spire') {
        const galleryH = 0.82 * S;
        const postOff = L.deckW * 0.30;
        const gPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, galleryH, 0.18 * S, 0.03 * S, 1, 2.6));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const gp = makeMesh(`spire_gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gPostGeo, matTimber);
                gp.position.set(sx * postOff, deckTopY + galleryH * 0.5 - 0.02 * S, sz * postOff);
                topGroup.add(gp);
            }
        }
        gPostGeo.dispose();

        const spireBaseY = deckTopY + galleryH - 0.08 * S;
        const spireGeo = makeLatheProfile([
            [0, 0],
            [L.rSpireEave, 0],
            [L.rSpireEave * 0.96, 0.12 * S],
            [L.rSpireEave * 0.62, L.spireH * 0.42],
            [L.rSpireEave * 0.26, L.spireH * 0.78],
            [0.08 * S, L.spireH],
            [0, L.spireH]
        ], 8);
        const spireRoof = markNamedPart(makeMesh('tower_conical_spire', spireGeo, matRoof));
        spireRoof.position.set(0, spireBaseY, 0);
        spireRoof.rotation.y = Math.PI / 8;
        topGroup.add(spireRoof);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.10 * S], [0.06 * S, 0.18 * S],
            [0.11 * S, 0.30 * S], [0.04 * S, 0.42 * S], [0.018 * S, 0.64 * S], [0, 0.68 * S]
        ], 10);
        const spireFinial = markNamedPart(makeMesh('tower_spire_finial', finialGeo, matBrass));
        spireFinial.position.set(0, spireBaseY + L.spireH - 0.04 * S, 0);
        topGroup.add(spireFinial);

        // Front lookout dormer nestled into +Z roof slope
        const dormerY = spireBaseY + L.spireH * 0.32;
        const dormerZ = L.rSpireEave * 0.66;
        const dormerBox = makeMesh('spire_dormer_frame', makeRecessedPanel(0.54 * S, 0.58 * S, 0.52 * S, 0.08 * S, 0.10 * S, 0.018 * S), matTimber);
        dormerBox.position.set(0, dormerY, dormerZ);
        const dormerCap = makeMesh('spire_dormer_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.14 * S, 0.62 * S, 0.03 * S, 1, 2.5)), matRoof);
        dormerCap.position.set(0, dormerY + 0.31 * S, dormerZ + 0.03 * S);
        const dormerGlass = makeMesh('spire_dormer_glass', makeRoundedBox(0.32 * S, 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        dormerGlass.position.set(0, dormerY, dormerZ + 0.19 * S);
        topGroup.add(dormerBox, dormerCap, dormerGlass);

        roofMountY = spireBaseY + L.spireH + 0.66 * S;
    } else {
        // Open Watch Battlement with Signal Brazier + Roof Access Trapdoor
        const hearth = markNamedPart(makeMesh('brazier_stone_hearth', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.24 * S, 1.06 * S, 0.05 * S, 2, 2.4)), matQuoin));
        hearth.position.set(0.14 * S, deckTopY + 0.14 * S, 0.14 * S);
        topGroup.add(hearth);

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.42 * S, 0.14 * S], [0.48 * S, 0.30 * S],
            [0.40 * S, 0.32 * S], [0.34 * S, 0.18 * S], [0, 0.14 * S]
        ], 12);
        const bowl = markNamedPart(makeMesh('signal_brazier_bowl', bowlGeo, matIron));
        bowl.position.set(0.14 * S, deckTopY + 0.44 * S, 0.14 * S);
        topGroup.add(bowl);

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
            makeStrutBetween(
                `brazier_leg_${b + 1}`,
                [0.14 * S + Math.cos(ang) * 0.34 * S, deckTopY + 0.24 * S, 0.14 * S + Math.sin(ang) * 0.34 * S],
                [0.14 * S + Math.cos(ang) * 0.28 * S, deckTopY + 0.52 * S, 0.14 * S + Math.sin(ang) * 0.28 * S],
                0.032 * S, matIron, { parent: topGroup, embed: 0.02 * S }
            );
        }

        const embers = makeMesh('brazier_embers', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.58, scaleZ: 1.15 }), matGlow, false);
        embers.position.set(0.14 * S, deckTopY + 0.64 * S, 0.14 * S);
        topGroup.add(embers);

        const trapdoor = makeMesh('parapet_trapdoor', makeRoundedBox(0.64 * S, 0.07 * S, 0.64 * S, 0.02 * S, 1, 2.5), matTimber);
        trapdoor.position.set(-0.56 * S, deckTopY + 0.075 * S, -0.56 * S);
        const trapHandle = makeMesh('trapdoor_iron_ring', makeRoundedBox(0.14 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.6), matIron);
        trapHandle.position.set(-0.56 * S, deckTopY + 0.12 * S, -0.36 * S);
        topGroup.add(trapdoor, trapHandle);

        roofMountY = deckTopY + 0.88 * S;
    }

    // 8. Structure Knob #2: Asymmetric Skinned Banner, Wall Watch-Lantern & Grounded Supply Barrel
    if (hasBannerAndLantern) {
        // Asymmetric Heraldic Wall Banner on +X face with Skinned Bones (flag_1..3_bone)
        const bannerY = L.shaftBotY + L.shaftH * 0.82;
        const bannerWallX = L.shaftW * 0.5 * taperAtY(bannerY);
        const crossBarX = bannerWallX + 0.22 * S;
        makeStrutBetween('banner_bracket_top', [bannerWallX - 0.05 * S, bannerY, 0], [crossBarX + 0.06 * S, bannerY, 0], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_crossbar', [crossBarX, bannerY, -0.34 * S], [crossBarX, bannerY, 0.34 * S], 0.028 * S, matBrass, { parent: animGroup, embed: 0.01 * S });

        const bannerHost = makeGroup('tower_banner_host');
        bannerHost.position.set(crossBarX, bannerY - 0.02 * S, 0);
        bannerHost.rotation.y = Math.PI * 0.5;
        animGroup.add(bannerHost);

        const bannerGeo = makeSubdividedSheet(0.52 * S, 1.32 * S, 0.022 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.66,
            curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        bannerGeo.computeBoundingBox();
        if (bannerGeo.boundingBox) bannerGeo.translate(0, -bannerGeo.boundingBox.max.y, 0);
        const bannerRig = bindAutoSkinByAxis('tower_heraldic_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: bannerHost
        });
        if (bannerRig && bannerRig.mesh) {
            bannerRig.mesh.receiveShadow = false;
            markNamedPart(bannerRig.mesh);
        }

        // Asymmetric Corner Flagpole on Front-Left Corner Merlon
        const poleBasePos = [cornerOff, deckTopY + L.merlonH, cornerOff];
        const poleTopPos = [cornerOff, deckTopY + L.merlonH + 1.35 * S, cornerOff];
        const flagPole = makeMesh('tower_corner_flagpole', makeTaperedTube([poleBasePos, poleTopPos], [0.042 * S, 0.026 * S], 6, 8), matIron);
        const poleOrb = makeMesh('tower_flagpole_finial', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        poleOrb.position.set(poleTopPos[0], poleTopPos[1] + 0.03 * S, poleTopPos[2]);
        animGroup.add(flagPole, poleOrb);

        // Asymmetric Hanging Iron Watch-Lantern (-X side of +Z Front Door)
        const lantX = -0.84 * S;
        const lantArmY = doorBotY + doorH + 0.14 * S;
        const lantWallZ = L.shaftD * 0.5 * taperAtY(lantArmY);
        const lantHookZ = lantWallZ + 0.44 * S;
        makeStrutBetween('lantern_wall_arm', [lantX, lantArmY, lantWallZ - 0.04 * S], [lantX, lantArmY, lantHookZ + 0.04 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_wall_brace', [lantX, lantArmY - 0.28 * S, lantWallZ - 0.04 * S], [lantX, lantArmY, lantWallZ + 0.24 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_hang_chain', [lantX, lantArmY, lantHookZ], [lantX, lantArmY - 0.22 * S, lantHookZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lantCap = makeMesh('watch_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.12 * S, 0.08 * S], [0, 0.13 * S]], 6), matIron);
        lantCap.position.set(lantX, lantArmY - 0.30 * S, lantHookZ);
        const lantCore = markNamedPart(makeMesh('watch_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lantCore.position.set(lantX, lantArmY - 0.42 * S, lantHookZ);
        const lantBase = makeMesh('watch_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
        lantBase.position.set(lantX, lantArmY - 0.56 * S, lantHookZ);
        animGroup.add(lantCap, lantCore, lantBase);

        // Grounded Supply Barrel on +X Plinth Margin (Clamped Strictly Inside Plinth)
        const rBarrel = 0.25 * S;
        const barrelX = Math.min(L.shaftW * 0.5 + rBarrel + 0.12 * S, L.plinthW * 0.5 - rBarrel - 0.10 * S);
        const barrelZ = 0.72 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [rBarrel, 0.22 * S], [rBarrel, 0.44 * S], [0.20 * S, 0.66 * S], [0, 0.66 * S]
        ], 12);
        const barrel = markNamedPart(makeMesh('guard_supply_barrel', barrelGeo, matTimber));
        barrel.position.set(barrelX, L.plinthH - 0.02 * S, barrelZ);
        animGroup.add(barrel);
    }

    // 9. Grounded Diorama Moss Tufts (Clamped Strictly Inside Plinth Footprint)
    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.28, scaleY: 0.66, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [
        [1, -1.42 * S, 1.38 * S],
        [2, 1.44 * S, -1.36 * S],
        [3, 1.38 * S, 1.42 * S]
    ]) {
        const moss = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.08 * S, mz);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 10. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, doorCenterZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, doorLintel.position.y, doorCenterZ + 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, dado, wallRetX, wallRetZ], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, parapetDeck], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(topGroup, { name: 'col_tower_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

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