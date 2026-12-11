// Asset: fortified_gatehouse | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Twin-tower battered stone gatehouse with open vaulted archway, prismatic iron portcullis,
// flared watch-bridge roof, asymmetric conical spire turret, skinned heraldic banner, and courtyard braziers.

export const meta = {
    id: 'fortified_gatehouse',
    name: 'Fortified Gatehouse',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'interactive_gate'],
    sceneTags: ['building', 'gatehouse', 'castle', 'fortress', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_granite', options: ['royal_granite', 'crimson_bastion', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.6, step: 0.3 },
        gateOpenRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasTurretAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Granite Gate', values: { colorway: 'royal_granite', accentColor: '', towerHeight: 5.6, gateOpenRatio: 0.35, hasTurretAndBanners: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Watchgate', values: { colorway: 'royal_granite', accentColor: '', towerHeight: 4.8, gateOpenRatio: 0.0, hasTurretAndBanners: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Keep', values: { colorway: 'crimson_bastion', accentColor: '', towerHeight: 6.6, gateOpenRatio: 0.85, hasTurretAndBanners: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Night Watch', values: { colorway: 'obsidian_keep', accentColor: '#FF9E2C', towerHeight: 5.8, gateOpenRatio: 0.25, hasTurretAndBanners: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Siege Bastion', values: { colorway: 'crimson_bastion', accentColor: '#FF9E2C', towerHeight: 6.0, gateOpenRatio: 1.0, hasTurretAndBanners: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_curtain_wall', 'castle_watchtower', 'siege_trebuchet', 'royal_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_granite', 'crimson_bastion', 'obsidian_keep'], 'royal_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 6.6, 5.6);
    const gateOpenRatio = clamp(options.gateOpenRatio, 0.0, 1.0, 0.35);
    const hasTurretAndBanners = options.hasTurretAndBanners !== undefined ? Boolean(options.hasTurretAndBanners) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, gateOpenRatio, hasTurretAndBanners, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_granite: { stone: '#7C848F', stoneDark: '#59616C', roof: '#344B68', banner: '#2F6FD6', timber: '#7A512D', glow: '#FF9E2C' },
        crimson_bastion: { stone: '#86807A', stoneDark: '#5E5852', roof: '#8B323C', banner: '#C93B4B', timber: '#694324', glow: '#FF9E2C' },
        obsidian_keep: { stone: '#58606B', stoneDark: '#3E444E', roof: '#2E3C4F', banner: '#3B8C5A', timber: '#573B23', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 7.4 * S, plinthH: 0.28 * S, plinthD: 4.5 * S,
        towerW: 2.15 * S, towerD: 2.75 * S, towerH: towerHeight * S,
        towerOffsetX: 2.12 * S,
        passageW: 2.10 * S, archClearH: 2.58 * S,
        bridgeW: 2.38 * S, bridgeD: 2.55 * S, bridgeH: 1.65 * S,
        roofW: 2.95 * S, roofD: 3.10 * S, pitchH: 1.38 * S, roofThick: 0.16 * S, roofSag: 0.09 * S,
        parapetH: 0.56 * S,
        portcullisW: 2.02 * S, portcullisH: 2.38 * S, portcullisLiftMax: 1.48 * S,
        wallTaper: roleProfile.wallTaper || 0.93,
        gateOpenRatio,
        hasTurretAndBanners: hasTurretAndBanners ? 1 : 0
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_gate_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.84, metalness: 0.03, weathering: 'subtle' });
    const matRoof = makeMat('mat_gate_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matTimber = makeMat('mat_gate_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matBanner = makeMat('mat_gate_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matMoss = makeMat('mat_gate_moss', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_dark) matByName.mat_gate_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gate_roof) matByName.mat_gate_roof.color.set(p.roof);
        if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.timber);
        if (matByName.mat_gate_banner) matByName.mat_gate_banner.color.set(p.banner);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.24);
            setNightEmissive(matByName.mat_gate_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth & Stone Causeway
    const plinth = markNamedPart(makeMesh('gatehouse_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roadH = 0.08 * S;
    const causeway = markNamedPart(makeMesh('gatehouse_causeway', makeRoundedBox(L.passageW + 0.56 * S, roadH, L.plinthD - 0.18 * S, 0.03 * S, 2, 2.5), matStone));
    causeway.position.set(0, L.plinthH + roadH * 0.5 - 0.015 * S, 0);
    animGroup.add(causeway);

    const cobbleGeo = makeRoundedBox(0.54 * S, 0.035 * S, 0.36 * S, 0.015 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const cz = -1.35 * S + i * 0.90 * S;
        const cx = (i % 2 === 0 ? -0.34 : 0.34) * S;
        const slab = makeMesh(`causeway_flagstone_${i + 1}`, cobbleGeo, matStoneDark);
        slab.position.set(cx, L.plinthH + roadH - 0.005 * S, cz);
        animGroup.add(slab);
    }
    cobbleGeo.dispose();

    // 2. Twin Flanking Bastion Towers
    const baseY = L.plinthH - 0.02 * S;
    const plinthSkirtH = 0.95 * S;
    const shaftH = L.towerH - plinthSkirtH;
    const shaftBotY = baseY + plinthSkirtH - 0.04 * S;
    const towerTopY = shaftBotY + shaftH;
    const topTaper = L.wallTaper;
    const towerTopW = L.towerW * topTaper;
    const towerTopD = L.towerD * topTaper;

    const skirtGeo = makeRoundedBox(L.towerW + 0.24 * S, plinthSkirtH, L.towerD + 0.24 * S, 0.08 * S, 2, 2.45, 0.91);
    const shaftGeo = makeRoundedBox(L.towerW, shaftH, L.towerD, 0.08 * S, 2, 2.45, topTaper);
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(towerTopW + 0.30 * S, 0.30 * S, towerTopD + 0.30 * S, 0.05 * S, 2, 2.45));
    const deckGeo = makeRoundedBox(towerTopW + 0.14 * S, 0.16 * S, towerTopD + 0.14 * S, 0.03 * S, 2, 2.5);
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.94 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.02 * S);
    const slitGlowGeo = makeRoundedBox(0.22 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.parapetH, 0.30 * S, 0.04 * S, 2, 2.5));
    const merlonSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.parapetH, 0.44 * S, 0.04 * S, 2, 2.5));

    const slitY = shaftBotY + shaftH * 0.56;
    const slitFrac = (slitY - shaftBotY) / shaftH;
    const slitTaper = 1 - (1 - topTaper) * slitFrac;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.towerOffsetX;

        const skirt = makeMesh(`tower_${tag}_skirt`, skirtGeo, matStoneDark);
        skirt.position.set(tx, baseY + plinthSkirtH * 0.5, 0);
        animGroup.add(skirt);

        const shaft = markNamedPart(makeMesh(`tower_${tag}_shaft`, shaftGeo, matStone));
        shaft.position.set(tx, shaftBotY + shaftH * 0.5, 0);
        animGroup.add(shaft);

        const corbel = makeMesh(`tower_${tag}_corbel`, corbelGeo, matStoneDark);
        corbel.position.set(tx, towerTopY - 0.08 * S, 0);
        animGroup.add(corbel);

        const deck = makeMesh(`tower_${tag}_deck`, deckGeo, matStone);
        deck.position.set(tx, towerTopY + 0.10 * S, 0);
        animGroup.add(deck);

        // Corner quoins along outer corners
        for (let q = 0; q < 4; q++) {
            const qy = shaftBotY + 0.42 * S + q * (shaftH * 0.21);
            const qTaper = 1 - (1 - topTaper) * ((qy - shaftBotY) / shaftH);
            for (const sz of [-1, 1]) {
                const quoin = makeMesh(`tower_${tag}_quoin_${q}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                quoin.position.set(
                    tx + sgn * (L.towerW * 0.5 * qTaper - 0.03 * S),
                    qy,
                    sz * (L.towerD * 0.5 * qTaper - 0.03 * S)
                );
                animGroup.add(quoin);
            }
        }

        // Front, Back, and Outer-Side recessed arrow-slits (proud of tapered shaft wall)
        const frontZ = L.towerD * 0.5 * slitTaper + 0.08 * S;
        const sideX = tx + sgn * (L.towerW * 0.5 * slitTaper + 0.08 * S);
        const slits = [
            ['f', tx, frontZ, 0],
            ['b', tx, -frontZ, Math.PI],
            ['s', sideX, 0, sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5]
        ];
        for (const [fTag, sx, sz, ry] of slits) {
            const sf = makeMesh(`tower_${tag}_slit_${fTag}`, slitFrameGeo, matStoneDark);
            sf.position.set(sx, slitY, sz);
            sf.rotation.y = ry;
            const sg = makeMesh(`tower_${tag}_slit_glow_${fTag}`, slitGlowGeo, matGlow, false);
            sg.position.set(sx + Math.sin(ry) * 0.015 * S, slitY, sz + Math.cos(ry) * 0.015 * S);
            sg.rotation.y = ry;
            animGroup.add(sf, sg);
        }

        // Crenelated parapet merlons around tower crown
        const merlonY = towerTopY + 0.16 * S + L.parapetH * 0.5;
        const parHalfW = towerTopW * 0.5 + 0.02 * S;
        const parHalfD = towerTopD * 0.5 + 0.02 * S;
        for (const sz of [-1, 1]) {
            for (const mxOff of [-0.66 * S, 0, 0.66 * S]) {
                const m = makeMesh(`tower_${tag}_merlon_${sz > 0 ? 'f' : 'b'}_${mxOff === 0 ? 'c' : mxOff > 0 ? 'p' : 'n'}`, merlonGeo, matStone);
                m.position.set(tx + mxOff, merlonY, sz * parHalfD);
                animGroup.add(m);
            }
        }
        for (const sxPar of [-1, 1]) {
            for (const mzOff of [-0.52 * S, 0.52 * S]) {
                const ms = makeMesh(`tower_${tag}_merlon_s_${sxPar > 0 ? 'p' : 'n'}_${mzOff > 0 ? 'f' : 'b'}`, merlonSideGeo, matStone);
                ms.position.set(tx + sxPar * parHalfW, merlonY, mzOff);
                animGroup.add(ms);
            }
        }
    }
    skirtGeo.dispose(); shaftGeo.dispose(); corbelGeo.dispose(); deckGeo.dispose();
    quoinGeo.dispose(); slitFrameGeo.dispose(); slitGlowGeo.dispose(); merlonGeo.dispose(); merlonSideGeo.dispose();

    // 3. Open Vaulted Archway Bridge & Upper Watch-Chamber
    const archCenterY = baseY + L.archClearH - L.passageW * 0.5;
    const rArchInner = L.passageW * 0.5;
    const rArchOuter = rArchInner + 0.42 * S;
    const archPts = [];
    for (let k = 0; k <= 12; k++) {
        const ang = (k / 12) * Math.PI;
        archPts.push([Math.cos(ang) * rArchOuter, Math.sin(ang) * rArchOuter]);
    }
    for (let k = 12; k >= 0; k--) {
        const ang = (k / 12) * Math.PI;
        archPts.push([Math.cos(ang) * rArchInner, Math.sin(ang) * rArchInner]);
    }
    const archRingGeo = makeBeveledExtrude(archPts, 0.34 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 0.44 * S, 0.04 * S, 2, 2.5, 1.15));

    for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'front' : 'rear';
        const archZ = sz * (L.bridgeD * 0.5 - 0.04 * S);
        const archRing = markNamedPart(makeMesh(`gate_arch_${fTag}`, archRingGeo, matStoneDark));
        archRing.position.set(0, archCenterY, archZ);
        animGroup.add(archRing);

        const keystone = makeMesh(`gate_keystone_${fTag}`, keystoneGeo, matStone);
        keystone.position.set(0, archCenterY + rArchOuter - 0.16 * S, archZ + sz * 0.04 * S);
        animGroup.add(keystone);
    }
    archRingGeo.dispose(); keystoneGeo.dispose();

    // Vaulted tunnel ceiling soffit & side piers
    const vaultCeilingY = baseY + L.archClearH + 0.10 * S;
    const bridgeFloor = makeMesh('gate_vault_soffit', makeRoundedBox(L.bridgeW, 0.34 * S, L.bridgeD - 0.12 * S, 0.04 * S, 2, 2.5), matStoneDark);
    bridgeFloor.position.set(0, vaultCeilingY, 0);
    animGroup.add(bridgeFloor);

    const bridgeWallBotY = vaultCeilingY + 0.14 * S;
    const bridgeBody = markNamedPart(makeMesh('gate_bridge_chamber', makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD - 0.16 * S, 0.06 * S, 2, 2.45, 0.96), matStone));
    bridgeBody.position.set(0, bridgeWallBotY + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeBody);

    // Bridge front & rear timber-framed watch windows
    const watchWinGeo = makeRecessedPanel(0.92 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S);
    const watchGlowGeo = makeRoundedBox(0.72 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const watchY = bridgeWallBotY + L.bridgeH * 0.54;
    for (const sz of [-1, 1]) {
        const wTag = sz > 0 ? 'front' : 'rear';
        const wz = sz * ((L.bridgeD - 0.16 * S) * 0.5 + 0.05 * S);
        const wf = makeMesh(`bridge_watch_win_${wTag}`, watchWinGeo, matTimber);
        wf.position.set(0, watchY, wz);
        wf.rotation.y = sz > 0 ? 0 : Math.PI;
        const wg = makeMesh(`bridge_watch_glow_${wTag}`, watchGlowGeo, matGlow, false);
        wg.position.set(0, watchY, wz + sz * 0.015 * S);
        wg.rotation.y = sz > 0 ? 0 : Math.PI;
        animGroup.add(wf, wg);
    }
    watchWinGeo.dispose(); watchGlowGeo.dispose();

    // Heraldic Lintel Plaque on Front Bridge Wall (512px Civilization Motif)
    const crestPlaque = makeMesh('gate_heraldry_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.74 * S, 0.12 * S, 0.03 * S, 2, 2.5)), matStoneDark);
    crestPlaque.position.set(0, bridgeWallBotY + 0.24 * S, (L.bridgeD - 0.16 * S) * 0.5 + 0.06 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_gate_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('gate_heraldry_decal', crestPlaque, heraldryMat, [0.64 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.012 * S, parent: animGroup });

    // Central Watch-Bridge Flared Slate Roof (ridgeAxis: 'x' for +Z-facing building)
    const roofBaseY = bridgeWallBotY + L.bridgeH - 0.08 * S;
    const bridgeRoof = markNamedPart(makeMesh('gate_bridge_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    bridgeRoof.position.set(0, roofBaseY, 0);
    animGroup.add(bridgeRoof);

    const ridgeBeam = makeMesh('gate_bridge_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = (L.bridgeD - 0.22 * S) * 0.48;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.bridgeW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`bridge_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        g.position.set(sgn * (L.bridgeW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 4. Articulated Iron Portcullis (Prismatic Slide Joint)
    const portcullisBaseY = L.plinthH + roadH + 0.02 * S;
    const portcullisZ = L.bridgeD * 0.5 - 0.36 * S;
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, portcullisBaseY, portcullisZ], {
        role: 'portcullis_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.portcullisLiftMax] },
        defaultOpenRatio: gateOpenRatio
    }));
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_offset', [0, 0, 0], [0, gateOpenRatio * L.portcullisLiftMax, 0]);

    const rBar = 0.042 * S;
    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rBar * 2, L.portcullisH, rBar * 2, 0.015 * S, 1, 2.5));
    const spikeGeo = makeLatheProfile([[0, -0.18 * S], [rBar * 0.95, 0], [0, 0.02 * S]], 8);
    const barCount = 5;
    for (let i = 0; i < barCount; i++) {
        const bx = -L.portcullisW * 0.44 + (i / (barCount - 1)) * (L.portcullisW * 0.88);
        const vBar = makeMesh(`portcullis_vbar_${i + 1}`, vBarGeo, matIron);
        vBar.position.set(bx, L.portcullisH * 0.5 + 0.14 * S, 0);
        const spike = makeMesh(`portcullis_spike_${i + 1}`, spikeGeo, matIron);
        spike.position.set(bx, 0.16 * S, 0);
        portcullisOffset.add(vBar, spike);
    }
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portcullisW, rBar * 2.1, rBar * 1.6, 0.015 * S, 1, 2.5));
    for (let j = 0; j < 4; j++) {
        const hy = 0.32 * S + j * (L.portcullisH * 0.28);
        const hBar = makeMesh(`portcullis_hbar_${j + 1}`, hBarGeo, matIron);
        hBar.position.set(0, hy, 0.022 * S);
        portcullisOffset.add(hBar);
    }
    vBarGeo.dispose(); spikeGeo.dispose(); hBarGeo.dispose();

    // Open heavy timber courtyard doors folded cleanly against inner rear archway piers
    const doorLeafGeo = makeRoundedBox(0.14 * S, L.archClearH * 0.78, 0.92 * S, 0.025 * S, 2, 2.5);
    const strapGeo = makeRoundedBox(0.18 * S, 0.10 * S, 0.84 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const dTag = sgn > 0 ? 'l' : 'r';
        const dx = sgn * (L.passageW * 0.5 - 0.10 * S);
        const dz = -L.bridgeD * 0.5 + 0.54 * S;
        const leaf = makeMesh(`rear_gate_door_${dTag}`, doorLeafGeo, matTimber);
        leaf.position.set(dx, portcullisBaseY + L.archClearH * 0.39, dz);
        animGroup.add(leaf);
        for (const sy of [0.48 * S, 1.48 * S]) {
            const strap = makeMesh(`rear_door_strap_${dTag}_${sy > S ? 't' : 'b'}`, strapGeo, matIron);
            strap.position.set(dx, portcullisBaseY + sy, dz);
            animGroup.add(strap);
        }
    }
    doorLeafGeo.dispose(); strapGeo.dispose();

    // Rear courtyard stone steps on inner left tower back face
    const stepGeo = makeRoundedBox(0.84 * S, 0.24 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    for (let st = 0; st < 3; st++) {
        const step = makeMesh(`rear_courtyard_step_${st + 1}`, stepGeo, matStoneDark);
        step.position.set(-L.towerOffsetX, L.plinthH + 0.10 * S + st * 0.22 * S, -L.towerD * 0.5 - 0.24 * S - (2 - st) * 0.24 * S);
        animGroup.add(step);
    }
    stepGeo.dispose();

    // Twin Archway Wall Torches (Front)
    const torchY = baseY + 1.85 * S;
    const torchZ = L.towerD * 0.5 * 0.96 + 0.10 * S;
    const cupGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.11 * S, 0.18 * S], [0.13 * S, 0.26 * S], [0, 0.26 * S]], 10);
    const flameGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 });
    for (const sgn of [-1, 1]) {
        const tTag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * (L.passageW * 0.5 + 0.28 * S);
        makeStrutBetween(`torch_bracket_${tTag}`, [tx, torchY - 0.16 * S, torchZ - 0.14 * S], [tx, torchY, torchZ + 0.16 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const cup = makeMesh(`torch_cup_${tTag}`, cupGeo, matIron);
        cup.position.set(tx, torchY - 0.04 * S, torchZ + 0.16 * S);
        const flame = makeMesh(`torch_flame_${tTag}`, flameGeo, matGlow, false);
        flame.position.set(tx, torchY + 0.28 * S, torchZ + 0.16 * S);
        animGroup.add(cup, flame);
    }
    cupGeo.dispose(); flameGeo.dispose();

    // Grounded Mossy Bushes Clamped Inside Plinth Corners
    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [bi, bx, bz] of [
        [1, L.plinthW * 0.5 - 0.52 * S, L.plinthD * 0.5 - 0.46 * S],
        [2, -(L.plinthW * 0.5 - 0.54 * S), -(L.plinthD * 0.5 - 0.48 * S)]
    ]) {
        const bush = makeMesh(`gatehouse_moss_bush_${bi}`, bushGeo, matMoss);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 5. Hero Asymmetry: Left Conical Spire Turret, Right Skinned Banner & Courtyard Braziers
    if (hasTurretAndBanners) {
        // Left Tower (+X): Conical Medieval Slate Spire Turret + Brass Finial
        const rSpire = Math.min(towerTopW, towerTopD) * 0.52;
        const spireH = 2.45 * S;
        const spireBaseY = towerTopY + 0.12 * S;
        const spireGeo = makeLatheProfile([
            [0, 0],
            [rSpire * 1.16, 0],
            [rSpire * 1.04, spireH * 0.14],
            [rSpire * 0.72, spireH * 0.45],
            [rSpire * 0.36, spireH * 0.78],
            [0.05 * S, spireH],
            [0, spireH]
        ], 12);
        const spire = markNamedPart(makeMesh('tower_l_conical_spire', spireGeo, matRoof));
        spire.position.set(L.towerOffsetX, spireBaseY, 0);
        animGroup.add(spire);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.04 * S], [0.12 * S, 0.14 * S],
            [0.05 * S, 0.24 * S], [0.03 * S, 0.54 * S], [0, 0.62 * S]
        ], 10);
        const finial = makeMesh('tower_l_spire_finial', finialGeo, matBrass);
        finial.position.set(L.towerOffsetX, spireBaseY + spireH - 0.04 * S, 0);
        animGroup.add(finial);

        // Right Tower (-X): Iron Beacon Brazier on Fighting Deck
        const deckBrazierY = towerTopY + 0.18 * S;
        const rBrazier = 0.36 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [rBrazier * 0.62, 0], [rBrazier * 0.52, 0.22 * S],
            [rBrazier, 0.42 * S], [rBrazier * 0.94, 0.54 * S], [0, 0.46 * S]
        ], 10);
        const deckBrazier = markNamedPart(makeMesh('tower_r_beacon_brazier', bowlGeo, matIron));
        deckBrazier.position.set(-L.towerOffsetX, deckBrazierY, 0);
        const deckEmber = makeMesh('tower_r_beacon_ember', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 }), matGlow, false);
        deckEmber.position.set(-L.towerOffsetX, deckBrazierY + 0.54 * S, 0);
        animGroup.add(deckBrazier, deckEmber);

        // Skinned Heraldic Banner on Right Tower Front Wall
        const bannerWallZ = L.towerD * 0.5 * topTaper + 0.16 * S;
        const bannerTopY = towerTopY - 0.36 * S;
        const bannerPole = makeMesh('banner_crossbar', makeRoundedBox(0.96 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
        bannerPole.position.set(-L.towerOffsetX, bannerTopY, bannerWallZ + 0.10 * S);
        animGroup.add(bannerPole);
        for (const bxOff of [-0.36 * S, 0.36 * S]) {
            makeStrutBetween(`banner_arm_${bxOff > 0 ? 'l' : 'r'}`, [-L.towerOffsetX + bxOff, bannerTopY, bannerWallZ - 0.16 * S], [-L.towerOffsetX + bxOff, bannerTopY, bannerWallZ + 0.10 * S], 0.025 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        const bannerPivot = markNamedPart(mountPivotAtLocal('banner_pivot', animGroup, [-L.towerOffsetX, bannerTopY - 0.02 * S, bannerWallZ + 0.10 * S], {
            role: 'cloth_banner',
            kind: 'rigid_pivot',
            axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: [-14, 14] }
        }));
        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.65 * S, 0.025 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.06 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('tower_r_heraldic_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'banner_', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // Flanking Causeway Iron Braziers (Strictly Clamped Inside Plinth Bounds)
        const pedGeo = makeRoundedBox(0.46 * S, 0.56 * S, 0.46 * S, 0.04 * S, 2, 2.5, 0.88);
        const brazierZ = Math.min(L.plinthD * 0.5 - 0.42 * S, L.towerD * 0.5 + 0.48 * S);
        const brazierX = L.passageW * 0.5 + 0.56 * S;
        const smallEmberGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
        for (const sgn of [-1, 1]) {
            const bTag = sgn > 0 ? 'l' : 'r';
            const ped = makeMesh(`causeway_brazier_ped_${bTag}`, pedGeo, matStoneDark);
            ped.position.set(sgn * brazierX, L.plinthH + 0.26 * S, brazierZ);
            const bowl = makeMesh(`causeway_brazier_bowl_${bTag}`, bowlGeo, matIron);
            bowl.scale.setScalar(0.72);
            bowl.position.set(sgn * brazierX, L.plinthH + 0.52 * S, brazierZ);
            const ember = makeMesh(`causeway_brazier_ember_${bTag}`, smallEmberGeo, matGlow, false);
            ember.position.set(sgn * brazierX, L.plinthH + 0.90 * S, brazierZ);
            animGroup.add(ped, bowl, ember);
        }
        pedGeo.dispose(); bowlGeo.dispose(); smallEmberGeo.dispose();
    }

    // 6. Standard Building Sockets (Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthH + roadH, L.bridgeD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [L.towerOffsetX, towerTopY - 0.60 * S, L.towerD * 0.5 * topTaper + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_2', animGroup, [-L.towerOffsetX, towerTopY + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // 7. Analytical Colliders (Open Archway Passage Preserved)
    addCollider({
        name: 'col_gatehouse_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_tower_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgn * L.towerOffsetX, baseY + L.towerH * 0.5, 0],
            halfExtents: [L.towerW * 0.54, L.towerH * 0.52, L.towerD * 0.54],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_gate_bridge', type: 'box', parentNode: animGroup,
        center: [0, bridgeWallBotY + (L.bridgeH + L.pitchH * 0.7) * 0.5, 0],
        halfExtents: [L.bridgeW * 0.54, (L.bridgeH + L.pitchH * 0.7) * 0.5, L.bridgeD * 0.54],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}