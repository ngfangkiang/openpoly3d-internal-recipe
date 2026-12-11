// Asset: rts_gate_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS dual-bastion gatehouse tower with sliding armored portcullis, recessed viewports & optional watch cupola/banner.
export const meta = {
    id: 'rts_gate_tower',
    name: 'RTS Gate Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'gate_passage', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'gate', 'tower', 'fortification', 'base', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_citadel', options: ['cobalt_citadel', 'crimson_bastion', 'emerald_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.2, step: 0.3 },
        gateOpenRatio: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasWatchTurretAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Citadel Gate', values: { colorway: 'cobalt_citadel', accentColor: '', towerHeight: 5.2, gateOpenRatio: 0.25, hasWatchTurretAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Checkpoint', values: { colorway: 'cobalt_citadel', accentColor: '', towerHeight: 4.4, gateOpenRatio: 0.0, hasWatchTurretAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Fortress Gate', values: { colorway: 'crimson_bastion', accentColor: '', towerHeight: 6.2, gateOpenRatio: 0.5, hasWatchTurretAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Bastion', values: { colorway: 'emerald_vanguard', accentColor: '#00E5FF', towerHeight: 5.5, gateOpenRatio: 0.0, hasWatchTurretAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Siege Archway', values: { colorway: 'crimson_bastion', accentColor: '#FF9E2C', towerHeight: 5.8, gateOpenRatio: 1.0, hasWatchTurretAndBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_watch_turret', 'rts_wall_segment', 'rts_barracks', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_citadel', 'crimson_bastion', 'emerald_vanguard'], 'cobalt_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.2, 5.2);
    const gateOpenRatio = clamp(options.gateOpenRatio, 0.0, 1.0, 0.25);
    const hasWatchTurretAndBanner = options.hasWatchTurretAndBanner !== undefined ? Boolean(options.hasWatchTurretAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, gateOpenRatio, hasWatchTurretAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_citadel: { stone: '#7C8592', trim: '#2F6FD6', banner: '#2558B0', road: '#3A404A', glow: '#00E5FF', brass: '#D4A24C' },
        crimson_bastion: { stone: '#767980', trim: '#B83642', banner: '#962834', road: '#363A42', glow: '#FF9E2C', brass: '#DCAA4E' },
        emerald_vanguard: { stone: '#727D7A', trim: '#2E7D52', banner: '#246642', road: '#343D3B', glow: '#38F2A8', brass: '#CFA04B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const roadH = 0.06 * S;
    const towerBaseY = plinthH - 0.03 * S;
    const towerH = towerHeight * S;
    const gateW = 2.04 * S;
    const towerW = 1.68 * S;
    const towerD = 1.88 * S;
    const towerOffsetX = gateW * 0.5 + towerW * 0.5;
    const gateClearH = 2.28 * S;
    const bridgeH = 1.18 * S;
    const bridgeBotY = plinthH + roadH + gateClearH;
    const bridgeTopY = bridgeBotY + bridgeH;

    const L = strictLayout({
        S,
        plinthW: (gateW + towerW * 2 + 1.05 * S),
        plinthH,
        plinthD: 3.75 * S,
        roadH,
        roadW: gateW + 0.34 * S,
        roadD: 3.58 * S,
        gateW,
        gateClearH,
        gateTravel: gateClearH * 0.68,
        towerW,
        towerH,
        towerD,
        towerTaper: 0.90,
        towerBaseY,
        towerTopY: towerBaseY + towerH,
        towerOffsetX,
        bridgeW: gateW + 0.28 * S,
        bridgeH,
        bridgeD: 1.54 * S,
        bridgeBotY,
        bridgeTopY,
        hasWatchTurretAndBanner
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_gate_trim', 'secondary_trim', { color: pal.trim, roughness: 0.52, metalness: 0.14, microKind: 'panel_lines' });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_gate_wood', 'wood_natural', { color: '#8A5D36', roughness: 0.74, metalness: 0.03 });
    const matRoad = makeMat('mat_gate_asphalt', 'stone_mineral', { color: pal.road, roughness: 0.90, metalness: 0.02 });
    const matBanner = makeMat('mat_gate_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_gate_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B313B', primaryColor: pal.brass, accentColor: pal.trim });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('G-01', w * 0.5, h * 0.82, w * 0.65);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_banner) matByName.mat_gate_banner.color.set(p.banner);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.26);
            setNightEmissive(matByName.mat_gate_glow, g, 1.55);
        }
    });

    // 1. Plinth & Central Paved Roadway
    const plinth = markNamedPart(makeMesh('gate_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roadDeck = markNamedPart(makeMesh('gate_roadway', makeRoundedBox(L.roadW, L.roadH, L.roadD, 0.02 * S, 2, 2.5), matRoad));
    roadDeck.position.set(0, L.plinthH + L.roadH * 0.5 - 0.004 * S, 0);
    animGroup.add(roadDeck);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, L.roadD - 0.12 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`road_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matBrass);
        curb.position.set(sx * (L.gateW * 0.5 - 0.02 * S), L.plinthH + L.roadH + 0.045 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Twin Tapered Bastion Towers + Collars + Buttresses + Recessed Viewports + Battlements
    const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.08 * S, 2, 2.45, L.towerTaper);
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.22 * S, 0.68 * S, L.towerD + 0.22 * S, 0.06 * S, 2, 2.45, 0.92));
    const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * 0.97 + 0.14 * S, 0.20 * S, L.towerD * 0.97 + 0.14 * S, 0.04 * S, 2, 2.5));
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW * L.towerTaper + 0.34 * S, 0.26 * S, L.towerD * L.towerTaper + 0.34 * S, 0.05 * S, 2, 2.45));
    const roofDeckGeo = makeRoundedBox(L.towerW * L.towerTaper + 0.16 * S, 0.09 * S, L.towerD * L.towerTaper + 0.16 * S, 0.02 * S, 1, 2.5);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.42 * S, 0.24 * S, 0.035 * S, 2, 2.5));
    const merlonSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.42 * S, 0.36 * S, 0.035 * S, 2, 2.5));
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.towerH * 0.56, 0.52 * S, 0.05 * S, 2, 2.45, 0.68));
    const slotFrameGeo = makeRecessedPanel(0.42 * S, 0.94 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const slotGlowGeo = makeRoundedBox(0.22 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5));

    const towerNodes = { l: [], r: [] };
    const slotY = L.towerBaseY + L.towerH * 0.66;
    const slotBotY = slotY - 0.47 * S;
    const zWallAtSlotBot = L.towerD * 0.5 * (1 - (1 - L.towerTaper) * ((slotBotY - L.towerBaseY) / L.towerH));
    const slotCenterZ = zWallAtSlotBot + 0.055 * S;
    const slopeZ = Math.atan2(L.towerD * 0.5 * (1 - L.towerTaper), L.towerH);

    for (const sx of [1, -1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.towerOffsetX;

        const shaft = markNamedPart(makeMesh(`bastion_tower_${tag}`, towerGeo, matStone));
        shaft.position.set(tx, L.towerBaseY + L.towerH * 0.5, 0);
        animGroup.add(shaft);

        const dado = makeMesh(`tower_dado_${tag}`, dadoGeo, matIron);
        dado.position.set(tx, L.towerBaseY + 0.34 * S, 0);
        animGroup.add(dado);

        const midBand = makeMesh(`tower_band_${tag}`, midBandGeo, matTrim);
        midBand.position.set(tx, L.towerBaseY + L.towerH * 0.48, 0);
        animGroup.add(midBand);

        const corbel = markNamedPart(makeMesh(`tower_corbel_${tag}`, corbelGeo, matTrim));
        corbel.position.set(tx, L.towerTopY + 0.10 * S, 0);
        animGroup.add(corbel);

        const rDeck = makeMesh(`tower_roof_deck_${tag}`, roofDeckGeo, matRoad);
        rDeck.position.set(tx, L.towerTopY + 0.24 * S, 0);
        animGroup.add(rDeck);

        const buttress = makeMesh(`tower_buttress_${tag}`, buttressGeo, matStone);
        buttress.position.set(tx + sx * (L.towerW * 0.5 + 0.06 * S), L.towerBaseY + L.towerH * 0.28, 0);
        animGroup.add(buttress);

        // Corner quoins on outer vertical edges
        for (const sz of [-1, 1]) {
            for (let qi = 0; qi < 4; qi++) {
                const qy = L.towerBaseY + (0.95 + qi * 0.85) * S;
                if (qy > L.towerTopY - 0.45 * S) continue;
                const taperQ = 1 - (1 - L.towerTaper) * ((qy - L.towerBaseY) / L.towerH);
                const quoin = makeMesh(`tower_quoin_${tag}_${sz > 0 ? 'f' : 'b'}_${qi}`, quoinGeo, matStone);
                quoin.position.set(tx + sx * (L.towerW * 0.5 * taperQ - 0.02 * S), qy, sz * (L.towerD * 0.5 * taperQ - 0.02 * S));
                animGroup.add(quoin);
            }
        }

        // Front (+Z) and Back (-Z) recessed tactical viewports
        for (const sz of [1, -1]) {
            const faceTag = sz > 0 ? 'f' : 'b';
            const sf = makeMesh(`tower_slot_frame_${tag}_${faceTag}`, slotFrameGeo, matIron);
            sf.position.set(tx, slotY, sz * slotCenterZ);
            sf.rotation.set(0, sz > 0 ? 0 : Math.PI, 0);
            sf.rotateX(-slopeZ);
            const sg = makeMesh(`tower_slot_glow_${tag}_${faceTag}`, slotGlowGeo, matGlow, false);
            sg.position.set(tx, slotY, sz * (slotCenterZ + 0.012 * S));
            sg.rotation.set(0, sz > 0 ? 0 : Math.PI, 0);
            sg.rotateX(-slopeZ);
            animGroup.add(sf, sg);
        }

        // Top battlements (front, back, and outer side merlons)
        const topHalfW = L.towerW * L.towerTaper * 0.5 + 0.04 * S;
        const topHalfD = L.towerD * L.towerTaper * 0.5 + 0.04 * S;
        const merlonY = L.towerTopY + 0.40 * S;
        for (const sz of [-1, 1]) {
            for (const mx of [-0.46 * S, 0.46 * S]) {
                const m = makeMesh(`merlon_${tag}_${sz > 0 ? 'f' : 'b'}_${mx > 0 ? 'a' : 'b'}`, merlonGeo, matStone);
                m.position.set(tx + mx, merlonY, sz * topHalfD);
                animGroup.add(m);
            }
        }
        for (const mz of [-0.44 * S, 0.44 * S]) {
            const ms = makeMesh(`merlon_${tag}_outer_${mz > 0 ? 'f' : 'b'}`, merlonSideGeo, matStone);
            ms.position.set(tx + sx * topHalfW, merlonY, mz);
            animGroup.add(ms);
        }

        towerNodes[tag].push(shaft, dado, corbel);
    }

    towerGeo.dispose(); dadoGeo.dispose(); midBandGeo.dispose(); corbelGeo.dispose();
    roofDeckGeo.dispose(); merlonGeo.dispose(); merlonSideGeo.dispose();
    buttressGeo.dispose(); slotFrameGeo.dispose(); slotGlowGeo.dispose(); quoinGeo.dispose();

    // 3. Central Gatehouse Bridge, Arched Portal Spandrels & Recessed Heraldry Plaques
    const bridgeBody = markNamedPart(makeMesh('gate_bridge_deck', makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.06 * S, 2, 2.45), matStone));
    bridgeBody.position.set(0, L.bridgeBotY + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeBody);

    const bridgeTrim = makeMesh('gate_bridge_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.04 * S, 0.18 * S, L.bridgeD + 0.20 * S, 0.04 * S, 2, 2.5)), matTrim);
    bridgeTrim.position.set(0, L.bridgeTopY - 0.06 * S, 0);
    animGroup.add(bridgeTrim);

    const walkwayDeck = makeMesh('bridge_walkway_deck', makeRoundedBox(L.bridgeW - 0.12 * S, 0.08 * S, L.bridgeD - 0.36 * S, 0.02 * S, 1, 2.5), matWood);
    walkwayDeck.position.set(0, L.bridgeTopY + 0.04 * S, 0);
    animGroup.add(walkwayDeck);

    // Bridge parapet merlons (front + back)
    const bridgeMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.36 * S, 0.20 * S, 0.03 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        for (const mx of [-0.60 * S, 0, 0.60 * S]) {
            const bm = makeMesh(`bridge_merlon_${sz > 0 ? 'f' : 'b'}_${mx < 0 ? 'r' : mx > 0 ? 'l' : 'c'}`, bridgeMerlonGeo, matStone);
            bm.position.set(mx, L.bridgeTopY + 0.20 * S, sz * (L.bridgeD * 0.5 - 0.06 * S));
            animGroup.add(bm);
        }
    }
    bridgeMerlonGeo.dispose();

    // Sculpted beveled arch spandrels under the bridge lintel (front + back)
    const archPts = [
        [-L.gateW * 0.5 - 0.08 * S, 0.08 * S],
        [L.gateW * 0.5 + 0.08 * S, 0.08 * S],
        [L.gateW * 0.5 + 0.08 * S, -0.52 * S],
        [L.gateW * 0.36, -0.52 * S],
        [L.gateW * 0.22, -0.22 * S],
        [0, -0.14 * S],
        [-L.gateW * 0.22, -0.22 * S],
        [-L.gateW * 0.36, -0.52 * S],
        [-L.gateW * 0.5 - 0.08 * S, -0.52 * S]
    ];
    const archGeo = makeBeveledExtrude(archPts, 0.22 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.03 * S });
    for (const sz of [1, -1]) {
        const arch = makeMesh(`gate_arch_lintel_${sz > 0 ? 'f' : 'b'}`, archGeo, matIron);
        arch.position.set(0, L.bridgeBotY, sz * (L.bridgeD * 0.5 - 0.08 * S));
        animGroup.add(arch);
    }
    archGeo.dispose();

    // Front & Back Recessed Crest Plaques + 512px Civilization/Tactical Decals
    const plaqueFrameGeo = makeRecessedPanel(0.84 * S, 0.72 * S, 0.14 * S, 0.07 * S, 0.06 * S, 0.015 * S);
    for (const sz of [1, -1]) {
        const pTag = sz > 0 ? 'f' : 'b';
        const plaque = markNamedPart(makeMesh(`gate_crest_plaque_${pTag}`, plaqueFrameGeo, matBrass));
        plaque.position.set(0, L.bridgeBotY + L.bridgeH * 0.48, sz * (L.bridgeD * 0.5 + 0.045 * S));
        if (sz < 0) plaque.rotation.y = Math.PI;
        animGroup.add(plaque);
        mountSurfaceDecal(`gate_crest_decal_${pTag}`, plaque, plaqueDecalMat, [0.64 * S, 0.54 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.008 * S, parent: plaque
        });
    }
    plaqueFrameGeo.dispose();

    // Gate Side Guide Tracks (embedded into inner tower walls)
    const trackGeo = makeRoundedBox(0.14 * S, L.gateClearH + 0.18 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const track = makeMesh(`gate_track_${sx > 0 ? 'l' : 'r'}`, trackGeo, matIron);
        track.position.set(sx * (L.gateW * 0.5 - 0.03 * S), L.plinthH + L.roadH + (L.gateClearH + 0.18 * S) * 0.5, 0);
        animGroup.add(track);
    }
    trackGeo.dispose();

    // 4. Articulated Sliding Portcullis / Armored Blast Gate (Prismatic Slide Joint)
    const gatePivot = markNamedPart(mountPivotAtLocal('barrier_gate_pivot', animGroup, [0, L.plinthH + L.roadH, 0], {
        role: 'gate_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.gateTravel] },
        defaultOpenRatio: gateOpenRatio
    }));
    const gateOffset = makeOffsetGroup(gatePivot, 'barrier_gate_offset', [0, 0, 0], [0, gateOpenRatio * L.gateTravel, 0]);

    const portcullisW = L.gateW - 0.12 * S;
    const portcullisH = L.gateClearH - 0.06 * S;
    const gateHeader = markNamedPart(makeMesh('portcullis_header', bakeConvexEdgeHighlight(makeRoundedBox(portcullisW, 0.28 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matIron));
    gateHeader.position.set(0, portcullisH - 0.14 * S, 0);
    gateOffset.add(gateHeader);

    const gateFooter = makeMesh('portcullis_footer', bakeConvexEdgeHighlight(makeRoundedBox(portcullisW, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matTrim);
    gateFooter.position.set(0, 0.18 * S, 0);
    gateOffset.add(gateFooter);

    const vBarGeo = makeRoundedBox(0.095 * S, portcullisH - 0.26 * S, 0.095 * S, 0.02 * S, 1, 2.5);
    for (let bi = 0; bi < 5; bi++) {
        const bx = -portcullisW * 0.38 + (bi / 4) * (portcullisW * 0.76);
        const vb = makeMesh(`portcullis_vbar_${bi}`, vBarGeo, matIron);
        vb.position.set(bx, portcullisH * 0.5 + 0.04 * S, 0);
        gateOffset.add(vb);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(portcullisW - 0.06 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    for (const [hi, hy] of [[1, portcullisH * 0.36], [2, portcullisH * 0.64]]) {
        const hb = makeMesh(`portcullis_hbar_${hi}`, hBarGeo, matIron);
        hb.position.set(0, hy, 0.02 * S);
        gateOffset.add(hb);
    }
    hBarGeo.dispose();

    // 5. Flanking Portal Guard Lanterns (Front +Z)
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.12 * S, 0.14 * S], [0, 0.18 * S]], 8);
    const lanternCoreGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    for (const sx of [1, -1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * (L.gateW * 0.5 + 0.22 * S);
        const ly = L.plinthH + L.roadH + 1.88 * S;
        const lz = L.towerD * 0.5 + 0.24 * S;
        makeStrutBetween(`lantern_bracket_${tag}`, [lx, ly + 0.16 * S, L.towerD * 0.5 - 0.06 * S], [lx, ly + 0.16 * S, lz + 0.04 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lCap = makeMesh(`gate_lantern_cap_${tag}`, lanternCapGeo, matIron);
        lCap.position.set(lx, ly + 0.06 * S, lz);
        const lCore = makeMesh(`gate_lantern_core_${tag}`, lanternCoreGeo, matGlow, false);
        lCore.position.set(lx, ly - 0.06 * S, lz);
        animGroup.add(lCap, lCore);
    }
    lanternCapGeo.dispose();
    lanternCoreGeo.dispose();

    // 6. Hero Asymmetry (Watch Cupola + Radar Mast on Left Tower; Skinned Banner + Clamped Supply Crates on Right Tower)
    if (L.hasWatchTurretAndBanner) {
        // Left Tower (+X): Armored Command Cupola + Sensor Dish + Beacon Pivot
        const cupX = L.towerOffsetX;
        const cupBaseY = L.towerTopY + 0.26 * S;
        const cupola = markNamedPart(makeMesh('watch_cupola_housing', makeRoundedBox(0.92 * S, 0.68 * S, 0.96 * S, 0.08 * S, 2, 2.4, 0.88), matTrim));
        cupola.position.set(cupX, cupBaseY + 0.34 * S, -0.04 * S);
        animGroup.add(cupola);

        const cupolaVisor = makeMesh('watch_cupola_visor', makeRoundedBox(0.62 * S, 0.22 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false);
        cupolaVisor.position.set(cupX, cupBaseY + 0.42 * S, 0.40 * S);
        animGroup.add(cupolaVisor);

        const cupolaRoof = makeMesh('watch_cupola_roof', bakeConvexEdgeHighlight(makeRoundedBox(1.04 * S, 0.16 * S, 1.08 * S, 0.05 * S, 2, 2.4)), matIron);
        cupolaRoof.position.set(cupX, cupBaseY + 0.72 * S, -0.04 * S);
        animGroup.add(cupolaRoof);

        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, [cupX + 0.24 * S, cupBaseY + 0.80 * S, -0.18 * S], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        makeStrutBetween('radar_mast', [0, -0.04 * S, 0], [0, 0.78 * S, 0], [0.042 * S, 0.026 * S], matIron, { parent: beaconPivot, embed: 0.02 * S });
        const dishGeo = makeLatheProfile([[0, 0], [0.18 * S, 0.03 * S], [0.34 * S, 0.14 * S], [0.30 * S, 0.18 * S], [0.06 * S, 0.07 * S], [0, 0.06 * S]], 12);
        const dish = makeMesh('watch_radar_dish', dishGeo, matBrass);
        dish.position.set(0, 0.56 * S, 0.10 * S);
        dish.rotation.x = Math.PI * 0.42;
        const beaconTip = makeMesh('watch_beacon_tip', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.05 * S, 2, 2.4), matGlow, false);
        beaconTip.position.set(0, 0.84 * S, 0);
        beaconPivot.add(dish, beaconTip);
        dishGeo.dispose();

        // Right Tower (-X): Skinned Faction Command Banner (bindAutoSkinByAxis)
        const poleX = -L.towerOffsetX - 0.18 * S;
        const poleBaseY = L.towerTopY + 0.24 * S;
        const poleH = 1.85 * S;
        const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [poleX, poleBaseY, 0.12 * S], {
            role: 'cloth_anchor', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-25, 25] }
        }));
        makeStrutBetween('banner_flagpole', [0, -0.06 * S, 0], [0, poleH, 0], [0.045 * S, 0.032 * S], matIron, { parent: flagPivot, embed: 0.02 * S });
        const finialGeo = makeLatheProfile([[0, 0], [0.08 * S, 0.06 * S], [0.05 * S, 0.14 * S], [0, 0.20 * S]], 10);
        const finial = makeMesh('banner_finial', finialGeo, matBrass);
        finial.position.set(0, poleH - 0.02 * S, 0);
        flagPivot.add(finial);
        finialGeo.dispose();

        const flagGeo = makeSubdividedSheet(0.96 * S, 0.58 * S, 0.02 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.86, curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        flagGeo.translate(0.03 * S, poleH - 0.36 * S, 0);
        const flagRig = bindAutoSkinByAxis('faction_banner', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();

        // Clamped Tactical Supply Crates on Plinth (Right Tower Front-Outer Corner)
        const crateHalfW = 0.26 * S;
        const crateX = Math.max(-(L.plinthW * 0.5 - crateHalfW - 0.08 * S), -L.towerOffsetX - 0.24 * S);
        const crateZ = Math.min(L.plinthD * 0.5 - crateHalfW - 0.08 * S, L.towerD * 0.5 + 0.36 * S);
        const crateMain = makeMesh('supply_crate_main', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.44 * S, 0.52 * S, 0.04 * S, 2, 2.5)), matWood);
        crateMain.position.set(crateX, L.plinthH + 0.21 * S, crateZ);
        crateMain.rotation.y = 0.22;
        const crateTop = makeMesh('supply_crate_top', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matTrim);
        crateTop.position.set(crateX + 0.04 * S, L.plinthH + 0.55 * S, crateZ - 0.02 * S);
        crateTop.rotation.y = -0.35;
        animGroup.add(crateMain, crateTop);
    }

    // 7. Standard Building & Tower Sockets + Passable Architecture Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.roadH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.bridgeTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [L.towerOffsetX, L.towerTopY + 0.28 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });
    addSocket('mount_point_2', animGroup, [-L.towerOffsetX, L.towerTopY + 0.28 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });

    addAutoCollider(towerNodes.l, { name: 'col_tower_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodes.r, { name: 'col_tower_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bridgeBody, { name: 'col_bridge_top', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_gate_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}