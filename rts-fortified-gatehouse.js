// Asset: rts_fortified_gatehouse | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS stronghold gatehouse with twin bastion towers, pass-through vaulted arch,
// prismatic sliding portcullis, and asymmetric watch roof + skinned faction banner.

export const meta = {
    id: 'rts_fortified_gatehouse',
    name: 'RTS Fortified Gatehouse',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'pass_through_gate', 'sliding_portcullis', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'gatehouse', 'fortress', 'bastion', 'medieval', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_bastion', options: ['cobalt_bastion', 'crimson_vanguard', 'emerald_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.4 },
        towerHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.6 },
        hasWatchRoofAndBanner: { type: 'boolean', group: 'structure', default: true },
        gateOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Bastion Gate',
            values: { colorway: 'cobalt_bastion', accentColor: '', gateWidth: 2.6, towerHeight: 4.4, hasWatchRoofAndBanner: true, gateOpen: 0.25, nightMode: false }
        },
        compact_min: {
            label: 'Compact Outpost Gate',
            values: { colorway: 'cobalt_bastion', accentColor: '', gateWidth: 2.2, towerHeight: 3.8, hasWatchRoofAndBanner: false, gateOpen: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Crimson Citadel Gate',
            values: { colorway: 'crimson_vanguard', accentColor: '', gateWidth: 3.0, towerHeight: 5.0, hasWatchRoofAndBanner: true, gateOpen: 0.5, nightMode: false }
        },
        night_or_state: {
            label: 'Emerald Night Watch',
            values: { colorway: 'emerald_sentinel', accentColor: '#00E5FF', gateWidth: 2.6, towerHeight: 5.0, hasWatchRoofAndBanner: true, gateOpen: 1.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Siege Wall Gate',
            values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', gateWidth: 3.0, towerHeight: 3.8, hasWatchRoofAndBanner: false, gateOpen: 0.75, nightMode: false }
        }
    },
    relatedAssets: ['rts_watchtower_turret', 'rts_stone_wall_segment', 'rts_barracks_hall', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_bastion', 'crimson_vanguard', 'emerald_sentinel'], 'cobalt_bastion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateWidth = clamp(options.gateWidth, 2.2, 3.0, 2.6);
    const towerHeight = clamp(options.towerHeight, 3.8, 5.0, 4.4);
    const hasWatchRoofAndBanner = options.hasWatchRoofAndBanner !== undefined ? Boolean(options.hasWatchRoofAndBanner) : true;
    const gateOpen = clamp(options.gateOpen, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, gateWidth, towerHeight, hasWatchRoofAndBanner, gateOpen, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cobalt_bastion: { stone: '#7C8490', stoneDark: '#565E6B', faction: '#2F6FD6', roof: '#2A4E8C', timber: '#7A502E', glow: '#FF9E2C' },
        crimson_vanguard: { stone: '#827E7A', stoneDark: '#595553', faction: '#C93B4B', roof: '#8A2835', timber: '#664024', glow: '#FF9E2C' },
        emerald_sentinel: { stone: '#78847E', stoneDark: '#505C57', faction: '#3B8C5A', roof: '#276444', timber: '#704B2C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_bastion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const towerW = 1.95 * S;
    const towerD = 2.45 * S;
    const towerX = (gateWidth * 0.5 + towerW * 0.5 - 0.06) * S;
    const plinthW = (gateWidth + towerW * 2 + 0.96) * S;
    const plinthH = 0.26 * S;
    const plinthD = 3.55 * S;
    const roadH = 0.06 * S;
    const roadTopY = plinthH + roadH;
    const wallBaseY = plinthH - 0.02 * S;
    const archH = Math.min(2.55 * S, towerHeight * 0.58 * S);
    const bridgeH = 1.12 * S;
    const bridgeD = 1.96 * S;
    const bridgeBotY = roadTopY + archH;
    const bridgeTopY = bridgeBotY + bridgeH;
    const towerDeckY = wallBaseY + towerHeight * S;
    const towerDeckH = 0.28 * S;
    const towerDeckTopY = towerDeckY + towerDeckH;
    const gateSlideMax = Math.max(1.25 * S, archH * 0.72);

    const L = strictLayout({
        S,
        gateW: gateWidth * S,
        towerW,
        towerD,
        towerH: towerHeight * S,
        towerX,
        plinthW,
        plinthH,
        plinthD,
        roadH,
        roadTopY,
        wallBaseY,
        archH,
        bridgeH,
        bridgeD,
        bridgeBotY,
        bridgeTopY,
        towerDeckY,
        towerDeckH,
        towerDeckTopY,
        gateSlideMax,
        wallTaper: Math.max(0.90, Math.min(0.94, roleProfile.wallTaper || 0.92)),
        roofSag: 0.11 * S
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matStoneDark = makeMat('mat_gate_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.86, metalness: 0.03 });
    const matTimber = makeMat('mat_gate_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matFactionTrim = makeMat('mat_gate_faction_trim', 'primary_surface', { color: pal.faction, roughness: 0.44, metalness: 0.10 });
    const matBannerCloth = makeMat('mat_gate_banner_cloth', 'cloth_accent', {
        color: pal.faction, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matRoof = makeMat('mat_gate_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmissive = makeMat('mat_gate_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_bastion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_dark) matByName.mat_gate_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.timber);
        if (matByName.mat_gate_faction_trim) matByName.mat_gate_faction_trim.color.set(p.faction);
        if (matByName.mat_gate_banner_cloth) matByName.mat_gate_banner_cloth.color.set(p.faction);
        if (matByName.mat_gate_roof) matByName.mat_gate_roof.color.set(p.roof);
        if (matByName.mat_gate_emissive) {
            matByName.mat_gate_emissive.color.set(g);
            setDayEmissive(matByName.mat_gate_emissive, g, 0.26);
            setNightEmissive(matByName.mat_gate_emissive, g, 1.55);
        }
    });

    // 1. Stepped Diorama Plinth & Pass-Through Cobble Roadbed
    const plinthMesh = markNamedPart(makeMesh(
        'gatehouse_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matStoneDark
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const roadSlab = markNamedPart(makeMesh(
        'gatehouse_roadbed',
        makeRoundedBox(L.gateW + 0.34 * S, L.roadH + 0.02 * S, L.plinthD - 0.14 * S, 0.02 * S, 2, 2.5),
        matStone
    ));
    roadSlab.position.set(0, L.plinthH + L.roadH * 0.5 - 0.01 * S, 0);
    animGroup.add(roadSlab);

    const curbGeo = makeRoundedBox(0.16 * S, 0.12 * S, L.plinthD - 0.32 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`road_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matStoneDark);
        curb.position.set(sgn * (L.gateW * 0.5 + 0.09 * S), L.roadTopY + 0.04 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Twin Flanking Tapered Bastion Towers
    const towerBodyGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.09 * S, 2, 2.45, L.wallTaper);
    const towerDadoGeo = makeRoundedBox(L.towerW + 0.18 * S, 0.72 * S, L.towerD + 0.18 * S, 0.06 * S, 2, 2.45, 0.94);
    const towerBandGeo = makeRoundedBox(L.towerW * L.wallTaper + 0.14 * S, 0.24 * S, L.towerD * L.wallTaper + 0.14 * S, 0.04 * S, 2, 2.5);
    const towerDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * L.wallTaper + 0.34 * S, L.towerDeckH, L.towerD * L.wallTaper + 0.34 * S, 0.05 * S, 2, 2.45));
    const buttressGeo = makeRoundedBox(0.32 * S, L.towerH * 0.74, 0.26 * S, 0.04 * S, 1, 2.5, 0.76);
    const slitFrameGeo = makeRecessedPanel(0.42 * S, 0.92 * S, 0.16 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.22 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.42 * S, 0.24 * S, 0.035 * S, 1, 2.5));
    const merlonSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.42 * S, 0.40 * S, 0.035 * S, 1, 2.5));

    const deckW = L.towerW * L.wallTaper + 0.34 * S;
    const deckD = L.towerD * L.wallTaper + 0.34 * S;
    const slitY = L.wallBaseY + L.towerH * 0.64;
    const taperAtSlit = 1 - (1 - L.wallTaper) * ((slitY - L.wallBaseY) / L.towerH);
    const wallSlopeZ = Math.atan2(L.towerD * 0.5 * (1 - L.wallTaper), L.towerH);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const tx = sgn * L.towerX;
        const body = markNamedPart(makeMesh(`bastion_tower_${sideTag}`, towerBodyGeo, matStone));
        body.position.set(tx, L.wallBaseY + L.towerH * 0.5, 0);
        animGroup.add(body);

        const dado = makeMesh(`tower_dado_${sideTag}`, towerDadoGeo, matStoneDark);
        dado.position.set(tx, L.wallBaseY + 0.36 * S, 0);
        animGroup.add(dado);

        const band = makeMesh(`tower_faction_band_${sideTag}`, towerBandGeo, matFactionTrim);
        band.position.set(tx, L.towerDeckY - 0.18 * S, 0);
        animGroup.add(band);

        const deck = markNamedPart(makeMesh(`tower_deck_${sideTag}`, towerDeckGeo, matStoneDark));
        deck.position.set(tx, L.towerDeckY + L.towerDeckH * 0.5, 0);
        animGroup.add(deck);

        // Corner buttresses on outer front & back corners
        for (const sz of [-1, 1]) {
            const btr = makeMesh(`tower_buttress_${sideTag}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            btr.position.set(tx + sgn * (L.towerW * 0.46), L.wallBaseY + L.towerH * 0.37, sz * (L.towerD * 0.46));
            animGroup.add(btr);
        }

        // Front (+Z) & Rear (-Z) recessed arrow slits proud of tapered wall
        for (const [fTag, fz, ry] of [['f', 1, 0], ['b', -1, Math.PI]]) {
            const zWall = L.towerD * 0.5 * taperAtSlit;
            const sf = makeMesh(`tower_slit_${sideTag}_${fTag}`, slitFrameGeo, matStoneDark);
            sf.position.set(tx, slitY, fz * (zWall + 0.05 * S));
            sf.rotation.set(0, ry, 0);
            sf.rotateX(-wallSlopeZ);
            const sg = makeMesh(`tower_slit_glow_${sideTag}_${fTag}`, slitGlowGeo, matEmissive, false);
            sg.position.set(tx, slitY, fz * (zWall + 0.04 * S));
            sg.rotation.set(0, ry, 0);
            sg.rotateX(-wallSlopeZ);
            animGroup.add(sf, sg);
        }

        // Tower crenellations (front, back, outer side)
        const mY = L.towerDeckTopY + 0.19 * S;
        for (const sz of [-1, 1]) {
            for (const mx of [-0.66 * S, 0, 0.66 * S]) {
                const m = makeMesh(`tower_merlon_${sideTag}_${sz > 0 ? 'f' : 'b'}_${Math.round((mx + 1) * 10)}`, merlonGeo, matStone);
                m.position.set(tx + mx, mY, sz * (deckD * 0.5 - 0.14 * S));
                animGroup.add(m);
            }
        }
        for (const mz of [-0.62 * S, 0, 0.62 * S]) {
            const ms = makeMesh(`tower_merlon_side_${sideTag}_${Math.round((mz + 1) * 10)}`, merlonSideGeo, matStone);
            ms.position.set(tx + sgn * (deckW * 0.5 - 0.14 * S), mY, mz);
            animGroup.add(ms);
        }
    }
    towerBodyGeo.dispose(); towerDadoGeo.dispose(); towerBandGeo.dispose();
    towerDeckGeo.dispose(); buttressGeo.dispose(); slitFrameGeo.dispose();
    slitGlowGeo.dispose(); merlonGeo.dispose(); merlonSideGeo.dispose();

    // 3. Central Gatehouse Bridge Span & Vaulted Stone Archway
    const bridgeSpanW = L.gateW + 0.24 * S;
    const bridgeMesh = markNamedPart(makeMesh(
        'gate_bridge_span',
        makeRoundedBox(bridgeSpanW, L.bridgeH, L.bridgeD, 0.07 * S, 2, 2.45),
        matStone
    ));
    bridgeMesh.position.set(0, L.bridgeBotY + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeMesh);

    const bridgeTrim = makeMesh(
        'gate_bridge_faction_trim',
        makeRoundedBox(bridgeSpanW - 0.06 * S, 0.20 * S, L.bridgeD + 0.12 * S, 0.035 * S, 2, 2.5),
        matFactionTrim
    );
    bridgeTrim.position.set(0, L.bridgeTopY - 0.14 * S, 0);
    animGroup.add(bridgeTrim);

    // Sculpted arched voussoir surround on both Front (+Z) and Rear (-Z)
    const archHalfW = L.gateW * 0.5;
    const archOuterW = archHalfW + 0.28 * S;
    const archSpringY = L.archH - 0.64 * S;
    const archPts = [
        [-archOuterW, 0],
        [-archOuterW, L.archH + 0.14 * S],
        [archOuterW, L.archH + 0.14 * S],
        [archOuterW, 0],
        [archHalfW, 0],
        [archHalfW, archSpringY]
    ];
    for (let i = 0; i <= 10; i++) {
        const ang = (i / 10) * Math.PI;
        archPts.push([Math.cos(ang) * archHalfW, archSpringY + Math.sin(ang) * 0.60 * S]);
    }
    archPts.push([-archHalfW, 0]);
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.24 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    for (const [tag, fz] of [['front', 1], ['rear', -1]]) {
        const arch = markNamedPart(makeMesh(`gate_arch_${tag}`, archGeo, matStoneDark));
        arch.position.set(0, L.roadTopY - 0.02 * S, fz * (L.bridgeD * 0.5 - 0.06 * S));
        animGroup.add(arch);
    }
    archGeo.dispose();

    // Keystone & Heraldic Shield Mount on Front (+Z) and Rear (-Z) bridge faces
    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.72 * S, 0.14 * S, 0.03 * S, 2, 2.5));
    const frontCrestPlate = markNamedPart(makeMesh('gate_front_crest_plate', crestPlateGeo, matStoneDark));
    frontCrestPlate.position.set(0, L.bridgeBotY + L.bridgeH * 0.54, L.bridgeD * 0.5 + 0.06 * S);
    animGroup.add(frontCrestPlate);

    const rearCrestPlate = makeMesh('gate_rear_crest_plate', crestPlateGeo, matStoneDark);
    rearCrestPlate.position.set(0, L.bridgeBotY + L.bridgeH * 0.54, -(L.bridgeD * 0.5 + 0.06 * S));
    animGroup.add(rearCrestPlate);
    crestPlateGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_gate_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.faction,
            primaryColor: '#E6B84C',
            accentColor: pal.stoneDark
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });

    mountSurfaceDecal('gate_front_heraldry_decal', frontCrestPlate, heraldryMat, [0.58 * S, 0.58 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });
    mountSurfaceDecal('gate_rear_heraldry_decal', rearCrestPlate, heraldryMat, [0.54 * S, 0.54 * S], {
        face: '-z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Bridge Parapet Merlons (Front & Rear)
    const bMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.40 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    const merlonStep = (L.gateW - 0.30 * S) / 2;
    for (const sz of [-1, 1]) {
        for (const mx of [-merlonStep, 0, merlonStep]) {
            const bm = makeMesh(`bridge_merlon_${sz > 0 ? 'f' : 'b'}_${Math.round((mx + 2) * 10)}`, bMerlonGeo, matStone);
            bm.position.set(mx, L.bridgeTopY + 0.18 * S, sz * (L.bridgeD * 0.5 - 0.14 * S));
            animGroup.add(bm);
        }
    }
    bMerlonGeo.dispose();

    // Overhead Portcullis Winch Assembly on Bridge Roof (Top-Down & Back-3/4 Detail)
    const winchY = L.bridgeTopY + 0.34 * S;
    const winchDrumGeo = makeLatheProfile([
        [0, -0.58 * S], [0.22 * S, -0.58 * S], [0.22 * S, -0.48 * S],
        [0.14 * S, -0.44 * S], [0.14 * S, 0.44 * S],
        [0.22 * S, 0.48 * S], [0.22 * S, 0.58 * S], [0, 0.58 * S]
    ], 14);
    const winchDrum = markNamedPart(makeMesh('gate_winch_drum', winchDrumGeo, matTimber));
    winchDrum.rotation.z = Math.PI * 0.5;
    winchDrum.position.set(0, winchY, 0);
    animGroup.add(winchDrum);

    const winchPostGeo = makeRoundedBox(0.14 * S, 0.52 * S, 0.24 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const wp = makeMesh(`winch_post_${sgn > 0 ? 'l' : 'r'}`, winchPostGeo, matIron);
        wp.position.set(sgn * 0.64 * S, L.bridgeTopY + 0.24 * S, 0);
        animGroup.add(wp);
    }
    winchPostGeo.dispose();

    // 4. Prismatic Sliding Portcullis (Zeroed Pivot + Offset Sink)
    const portcullisPivot = mountPivotAtLocal('barrier_portcullis_pivot', animGroup, [0, L.roadTopY, 0], {
        role: 'gate_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.gateSlideMax] },
        defaultOpenRatio: 0.25
    });
    const portcullisOffset = makeOffsetGroup(
        portcullisPivot,
        'barrier_portcullis_offset',
        [0, 0, 0],
        [0, gateOpen * L.gateSlideMax, 0]
    );

    const gateH = L.archH - 0.14 * S;
    const gateSpanW = L.gateW - 0.12 * S;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateSpanW, 0.13 * S, 0.11 * S, 0.02 * S, 1, 2.5));
    for (const [bi, frac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
        const beam = makeMesh(`portcullis_beam_${bi}`, beamGeo, matTimber);
        beam.position.set(0, gateH * frac, 0);
        portcullisOffset.add(beam);
    }
    beamGeo.dispose();

    const barCount = 5;
    const barGeo = makeRoundedBox(0.08 * S, gateH - 0.08 * S, 0.08 * S, 0.016 * S, 1, 2.5);
    const spikeGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0.16 * S], [0.045 * S, 0.20 * S], [0, 0.20 * S]
    ], 8);
    for (let i = 0; i < barCount; i++) {
        const u = -0.5 + (i + 0.5) / barCount;
        const bx = u * (gateSpanW - 0.16 * S);
        const bar = makeMesh(`portcullis_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, gateH * 0.5 + 0.04 * S, 0.018 * S);
        const spike = makeMesh(`portcullis_spike_${i + 1}`, spikeGeo, matIron);
        spike.position.set(bx, 0.02 * S, 0.018 * S);
        portcullisOffset.add(bar, spike);
    }
    barGeo.dispose(); spikeGeo.dispose();

    // Twin lifting chains bridging winch drum to portcullis top beam
    const portcullisTopWorldY = L.roadTopY + gateOpen * L.gateSlideMax + gateH * 0.84;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `winch_chain_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.36 * S, winchY, 0],
            [sgn * 0.36 * S, portcullisTopWorldY, 0],
            0.024 * S,
            matIron,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 5. Entrance Flanking Torch Sconces & Rear Supply Props (Clamped Inside Plinth)
    const sconceBaseGeo = makeRoundedBox(0.32 * S, 0.54 * S, 0.32 * S, 0.04 * S, 1, 2.5);
    const sconceCupGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.16 * S, 0.18 * S], [0.13 * S, 0.20 * S], [0, 0.14 * S]
    ], 10);
    const flameGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0.06 * S], [0.07 * S, 0.16 * S], [0, 0.24 * S]
    ], 10);
    const sconceZ = Math.min(L.plinthD * 0.5 - 0.26 * S, L.towerD * 0.5 + 0.24 * S);
    for (const [sTag, sgn] of [['l', 1], ['r', -1]]) {
        const sx = sgn * (L.gateW * 0.5 + 0.26 * S);
        const sBase = makeMesh(`entry_torch_base_${sTag}`, sconceBaseGeo, matStoneDark);
        sBase.position.set(sx, L.plinthH + 0.26 * S, sconceZ);
        const sCup = makeMesh(`entry_torch_cup_${sTag}`, sconceCupGeo, matIron);
        sCup.position.set(sx, L.plinthH + 0.52 * S, sconceZ);
        const sFlame = makeMesh(`entry_torch_flame_${sTag}`, flameGeo, matEmissive, false);
        sFlame.position.set(sx, L.plinthH + 0.64 * S, sconceZ);
        animGroup.add(sBase, sCup, sFlame);
    }
    sconceBaseGeo.dispose(); sconceCupGeo.dispose(); flameGeo.dispose();

    // Asymmetric rear-left supply crates for Back-3/4 storytelling (clamped strictly inside plinth)
    const crateGeo = makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 1, 2.5);
    const crate1 = makeMesh('rear_supply_crate_1', crateGeo, matTimber);
    crate1.position.set(L.towerX - 0.12 * S, L.plinthH + 0.20 * S, -(L.towerD * 0.5 + 0.24 * S));
    crate1.rotation.y = (rand() - 0.5) * 0.18;
    const crate2 = makeMesh('rear_supply_crate_2', crateGeo, matTimber);
    crate2.scale.set(0.76, 0.76, 0.76);
    crate2.position.set(L.towerX + 0.32 * S, L.plinthH + 0.15 * S, -(L.towerD * 0.5 + 0.22 * S));
    crate2.rotation.y = 0.28 + (rand() - 0.5) * 0.12;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    // 6. Hero Asymmetric Watchtower Roof (+X) & Skinned Faction Banner (-X)
    if (hasWatchRoofAndBanner) {
        // Left Tower (+X): Timber-posted flared watchtower roof + brass finial
        const roofPostH = 0.88 * S;
        const roofBaseY = L.towerDeckTopY + roofPostH - 0.04 * S;
        const watchRoofW = deckW + 0.42 * S;
        const watchRoofD = deckD + 0.42 * S;
        const watchPitchH = 1.18 * S;

        const rPostGeo = makeRoundedBox(0.16 * S, roofPostH + 0.06 * S, 0.16 * S, 0.025 * S, 1, 2.5);
        for (const px of [-0.62 * S, 0.62 * S]) {
            for (const pz of [-0.74 * S, 0.74 * S]) {
                const rp = makeMesh(`watch_post_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, rPostGeo, matTimber);
                rp.position.set(L.towerX + px, L.towerDeckTopY + roofPostH * 0.5 - 0.02 * S, pz);
                animGroup.add(rp);
            }
        }
        rPostGeo.dispose();

        const watchRoof = markNamedPart(makeMesh(
            'watchtower_flared_roof',
            makeFlaredRoof(watchRoofW, watchPitchH, watchRoofD, 0.14 * S, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        watchRoof.position.set(L.towerX, roofBaseY, 0);
        animGroup.add(watchRoof);

        const gHalfD = deckD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(deckW * 0.44, gz, watchRoofW, watchPitchH, watchRoofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const watchGableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const wg = makeMesh(`watch_gable_${sgn > 0 ? 'l' : 'r'}`, watchGableGeo, matTimber);
            wg.position.set(L.towerX + sgn * (deckW * 0.40), roofBaseY, 0);
            animGroup.add(wg);
        }
        watchGableGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.09 * S, 0.14 * S], [0.14 * S, 0.24 * S], [0.06 * S, 0.36 * S], [0, 0.62 * S]
        ], 10);
        const finial = makeMesh('watchtower_brass_finial', finialGeo, matBrass);
        finial.position.set(L.towerX, roofBaseY + watchPitchH + 0.02 * S, 0);
        animGroup.add(finial);

        // Right Tower (-X): Iron flagpole + skinned fluttering faction banner + signal brazier
        const poleX = -L.towerX - 0.18 * S;
        const poleZ = -0.22 * S;
        const poleH = 2.15 * S;
        const poleSock = makeMesh('banner_pole_socket', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.03 * S, 1, 2.5), matStoneDark);
        poleSock.position.set(poleX, L.towerDeckTopY + 0.09 * S, poleZ);
        animGroup.add(poleSock);

        makeStrutBetween('banner_pole_shaft', [poleX, L.towerDeckTopY + 0.10 * S, poleZ], [poleX, L.towerDeckTopY + poleH, poleZ], 0.038 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_crossbar', [poleX, L.towerDeckTopY + poleH - 0.16 * S, poleZ], [poleX + 0.92 * S, L.towerDeckTopY + poleH - 0.16 * S, poleZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const poleCap = makeMesh('banner_pole_finial', makeLatheProfile([[0, 0], [0.08 * S, 0.08 * S], [0, 0.22 * S]], 8), matBrass);
        poleCap.position.set(poleX, L.towerDeckTopY + poleH - 0.02 * S, poleZ);
        animGroup.add(poleCap);

        const flagHost = makeGroup('flag_banner_host');
        flagHost.position.set(poleX + 0.48 * S, L.towerDeckTopY + poleH - 0.18 * S, poleZ);
        animGroup.add(flagHost);

        const bannerGeo = makeSubdividedSheet(0.84 * S, 1.32 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.06 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('faction_banner_mesh', bannerGeo, matBannerCloth, {
            boneCount: 3, bonePrefix: 'flag_', axis: 'y', invert: true, pinRoot: true, parent: flagHost
        });
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);

        // Signal Brazier on Right Tower front-inner deck (clamped strictly inside tower deck)
        const brX = -L.towerX + 0.28 * S;
        const brZ = 0.42 * S;
        const brPed = makeMesh('tower_brazier_pedestal', makeRoundedBox(0.42 * S, 0.48 * S, 0.42 * S, 0.04 * S, 1, 2.5), matStoneDark);
        brPed.position.set(brX, L.towerDeckTopY + 0.22 * S, brZ);
        const brBowl = makeMesh('tower_brazier_bowl', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.28 * S, 0.22 * S], [0.24 * S, 0.25 * S], [0, 0.16 * S]
        ], 12), matIron);
        brBowl.position.set(brX, L.towerDeckTopY + 0.44 * S, brZ);
        const brCore = makeMesh('tower_brazier_ember', makeLatheProfile([
            [0, 0], [0.18 * S, 0.08 * S], [0.14 * S, 0.22 * S], [0, 0.34 * S]
        ], 10), matEmissive, false);
        brCore.position.set(brX, L.towerDeckTopY + 0.56 * S, brZ);
        animGroup.add(brPed, brBowl, brCore);
    }

    // 7. Standard Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.roadTopY, L.plinthD * 0.5], [0, 0, 0], { accepts: ['character_rider', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.bridgeTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [L.towerX, L.towerDeckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_2', animGroup, [-L.towerX, L.towerDeckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.towerX + L.towerW * 0.5, L.plinthH, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-(L.towerX + L.towerW * 0.5), L.plinthH, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    // 8. Analytical Colliders (Pass-Through Arch Kept Open; Dynamic Portcullis Collider)
    addCollider({
        name: 'col_plinth_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_tower_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.towerX, L.wallBaseY + (L.towerH + L.towerDeckH) * 0.5, 0],
        halfExtents: [L.towerW * 0.52, (L.towerH + L.towerDeckH) * 0.5, L.towerD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.towerX, L.wallBaseY + (L.towerH + L.towerDeckH) * 0.5, 0],
        halfExtents: [L.towerW * 0.52, (L.towerH + L.towerDeckH) * 0.5, L.towerD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bridge_span',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bridgeBotY + L.bridgeH * 0.5, 0],
        halfExtents: [bridgeSpanW * 0.5, L.bridgeH * 0.5, L.bridgeD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portcullis',
        type: 'box',
        parentNode: portcullisOffset,
        center: [0, gateH * 0.5, 0],
        halfExtents: [gateSpanW * 0.5, gateH * 0.5, 0.08 * S],
        layer: 'mechanism'
    });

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