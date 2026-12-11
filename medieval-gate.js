// Asset: medieval_gate | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Medieval Castle Gatehouse with Vaulted Archway, Sliding Iron Portcullis & Articulated Oak Double Doors

export const meta = {
    id: 'medieval_gate',
    name: 'Medieval Castle Gatehouse',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'archway_passage', 'articulated_portcullis', 'night_torches', 'equippable_sockets'],
    sceneTags: ['gate', 'gatehouse', 'castle', 'medieval', 'fortification', 'archway', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_slate', options: ['royal_slate', 'crimson_keep', 'emerald_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        hasWatchTowers: { type: 'boolean', group: 'structure', default: true },
        portcullisRaise: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Slate Gatehouse', values: { colorway: 'royal_slate', accentColor: '', gateWidth: 5.2, hasWatchTowers: true, portcullisRaise: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fortified Curtain Gate', values: { colorway: 'royal_slate', accentColor: '', gateWidth: 4.6, hasWatchTowers: false, portcullisRaise: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Citadel', values: { colorway: 'crimson_keep', accentColor: '', gateWidth: 5.8, hasWatchTowers: true, portcullisRaise: 0.65, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Night Watch', values: { colorway: 'emerald_citadel', accentColor: '#FF9E2C', gateWidth: 4.9, hasWatchTowers: true, portcullisRaise: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Battlement Barbican', values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', gateWidth: 5.5, hasWatchTowers: false, portcullisRaise: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_wall', 'medieval_watchtower', 'medieval_drawbridge', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_slate', 'crimson_keep', 'emerald_citadel'], 'royal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateWidth = clamp(options.gateWidth, 4.6, 5.8, 5.2);
    const hasWatchTowers = options.hasWatchTowers !== undefined ? Boolean(options.hasWatchTowers) : true;
    const portcullisRaise = clamp(options.portcullisRaise, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateWidth, hasWatchTowers, portcullisRaise, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_slate: { stone: '#868D98', stoneDark: '#5A626E', wood: '#7A4F2B', roof: '#344D6E', banner: '#2F6FD6', glow: '#FF9E2C' },
        crimson_keep: { stone: '#8B8580', stoneDark: '#5E5754', wood: '#6B4223', roof: '#8B2F3B', banner: '#C93B4B', glow: '#FF9428' },
        emerald_citadel: { stone: '#7F8A84', stoneDark: '#535E59', wood: '#6E4926', roof: '#2C6247', banner: '#3B8C5A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archWVal = (gateWidth - 3.0) * S;
    const towerWVal = 1.62 * S;
    const towerXVal = archWVal * 0.5 + towerWVal * 0.5 - 0.12 * S;
    const L = strictLayout({
        S,
        plinthW: (gateWidth + 0.96) * S,
        plinthH: 0.24 * S,
        plinthD: 3.45 * S,
        archW: archWVal,
        archH: 2.55 * S,
        archSpringY: 1.62 * S,
        bridgeD: 2.05 * S,
        bridgeTopH: 1.28 * S,
        towerW: towerWVal,
        towerD: 2.32 * S,
        towerH: (hasWatchTowers ? 4.35 : 3.92) * S,
        towerX: towerXVal,
        spireH: 1.95 * S,
        portcullisMaxLift: 1.32 * S,
        doorMaxOpenDeg: 82,
        portcullisZ: 0.28 * S,
        doorZ: -0.34 * S,
        rBollard: 0.14 * S,
        rFlame: 0.085 * S
    });

    const wallBaseY = L.plinthH - 0.02 * S;
    const plinthTopY = L.plinthH;
    const bridgeBotY = wallBaseY + L.archSpringY;
    const bridgeWalkY = wallBaseY + L.archH + L.bridgeTopH;
    const towerTopY = wallBaseY + L.towerH;

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_gate_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.03, weathering: 'subtle'
    });
    const matWood = makeMat('mat_gate_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matRoof = makeMat('mat_gate_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: '#383F49', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_gate_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matFoliage = makeMat('mat_gate_foliage', 'primary_surface', {
        color: '#56A846', roughness: 0.82, metalness: 0.02
    });
    const matGlow = makeMat('mat_gate_torch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_stone_dark) matByName.mat_gate_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
        if (matByName.mat_gate_roof) matByName.mat_gate_roof.color.set(p.roof);
        if (matByName.mat_gate_banner) matByName.mat_gate_banner.color.set(p.banner);
        if (matByName.mat_gate_torch_glow) {
            matByName.mat_gate_torch_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_torch_glow, g, 0.28);
            setNightEmissive(matByName.mat_gate_torch_glow, g, 1.65);
        }
    });

    // 1. Stepped Plinth & Cobble Roadway
    const plinth = markNamedPart(makeMesh('gate_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roadSlab = makeMesh('gate_cobble_road', makeRoundedBox(L.archW + 0.34 * S, 0.06 * S, L.plinthD - 0.16 * S, 0.02 * S, 2, 2.5), matStone);
    roadSlab.position.set(0, plinthTopY + 0.008 * S, 0);
    animGroup.add(roadSlab);

    // 2. Twin Flanking Gatehouse Towers
    const dadoGeo = makeRoundedBox(L.towerW + 0.16 * S, 0.66 * S, L.towerD + 0.16 * S, 0.08 * S, 2, 2.4, 0.94);
    const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.14 * S, 2, 2.38, 0.93);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.24 * S, 0.26 * S, L.towerD + 0.24 * S, 0.05 * S, 2, 2.45));
    const quoinA = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    const quoinB = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.26 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.24 * S, 0.04 * S, 1, 2.45));
    const merlonSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.32 * S, 0.04 * S, 1, 2.45));
    const slitFrameGeo = makeRecessedPanel(0.38 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.018 * S);
    const slitGlowGeo = makeRoundedBox(0.16 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);

    const spireGeo = hasWatchTowers ? makeLatheProfile([
        [0, 0],
        [L.towerW * 0.64, 0],
        [L.towerW * 0.66, 0.08 * S],
        [L.towerW * 0.50, L.spireH * 0.28],
        [L.towerW * 0.30, L.spireH * 0.62],
        [L.towerW * 0.12, L.spireH * 0.88],
        [0.03 * S, L.spireH],
        [0, L.spireH]
    ], 12) : null;
    const finialGeo = hasWatchTowers ? makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.05 * S, 0.12 * S], [0.10 * S, 0.22 * S],
        [0.05 * S, 0.32 * S], [0.025 * S, 0.56 * S], [0, 0.62 * S]
    ], 10) : null;

    const towerDeckGeo = !hasWatchTowers ? makeRoundedBox(L.towerW - 0.18 * S, 0.12 * S, L.towerD - 0.18 * S, 0.02 * S, 1, 2.5) : null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.towerX;

        const dado = makeMesh(`tower_dado_${side}`, dadoGeo, matStoneDark);
        dado.position.set(tx, wallBaseY + 0.33 * S, 0);
        const shaft = markNamedPart(makeMesh(`tower_shaft_${side}`, towerGeo, matStone));
        shaft.position.set(tx, wallBaseY + L.towerH * 0.5, 0);
        const collar = makeMesh(`tower_collar_${side}`, collarGeo, matStoneDark);
        collar.position.set(tx, towerTopY - 0.04 * S, 0);
        animGroup.add(dado, shaft, collar);

        // Staggered outer corner quoins (front & back)
        for (let q = 0; q < 5; q++) {
            const qy = wallBaseY + (0.86 + q * 0.62) * S;
            const frac = (qy - wallBaseY) / L.towerH;
            const tap = 1 - 0.07 * frac;
            for (const sz of [-1, 1]) {
                const qMesh = makeMesh(`tower_quoin_${side}_${sz > 0 ? 'f' : 'b'}_${q}`, q % 2 === 0 ? quoinA : quoinB, matStoneDark);
                qMesh.position.set(tx + sgn * (L.towerW * 0.5 * tap - 0.02 * S), qy, sz * (L.towerD * 0.5 * tap - 0.02 * S));
                animGroup.add(qMesh);
            }
        }

        // Front & Back Arrow-Slit Embrasures (proud of tapered shaft wall)
        const slitY = wallBaseY + L.towerH * 0.62;
        const slitTap = 1 - 0.07 * ((slitY - wallBaseY) / L.towerH);
        const slitSlope = Math.atan2(L.towerD * 0.5 * 0.07, L.towerH);
        for (const sz of [1, -1]) {
            const faceTag = sz > 0 ? 'f' : 'b';
            const zWall = L.towerD * 0.5 * slitTap;
            const sf = makeMesh(`tower_slit_${side}_${faceTag}`, slitFrameGeo, matStoneDark);
            sf.position.set(tx, slitY, sz * (zWall + 0.045 * S));
            sf.rotation.set(sz > 0 ? -slitSlope : slitSlope, sz > 0 ? 0 : Math.PI, 0);
            const sg = makeMesh(`tower_slit_glow_${side}_${faceTag}`, slitGlowGeo, matGlow, false);
            sg.position.set(tx, slitY, sz * (zWall + 0.05 * S));
            sg.rotation.set(sz > 0 ? -slitSlope : slitSlope, sz > 0 ? 0 : Math.PI, 0);
            animGroup.add(sf, sg);
        }

        // Battlement Merlons around Tower Crown
        const mY = towerTopY + 0.24 * S;
        const mX = (L.towerW + 0.20 * S) * 0.5 - 0.14 * S;
        const mZ = (L.towerD + 0.20 * S) * 0.5 - 0.14 * S;
        for (const [mi, mx, mz, useSide] of [
            [1, -mX, mZ, false], [2, 0, mZ, false], [3, mX, mZ, false],
            [4, -mX, -mZ, false], [5, 0, -mZ, false], [6, mX, -mZ, false],
            [7, sgn * mX, 0, true]
        ]) {
            const m = makeMesh(`tower_merlon_${side}_${mi}`, useSide ? merlonSideGeo : merlonGeo, matStone);
            m.position.set(tx + mx, mY, mz);
            animGroup.add(m);
        }

        // Watchtower Conical Spire vs Flat Watch-Deck
        if (hasWatchTowers && spireGeo && finialGeo) {
            const spire = markNamedPart(makeMesh(`tower_spire_${side}`, spireGeo, matRoof));
            spire.position.set(tx, towerTopY + 0.34 * S, 0);
            const finial = makeMesh(`tower_finial_${side}`, finialGeo, matBrass);
            finial.position.set(tx, towerTopY + 0.34 * S + L.spireH - 0.04 * S, 0);
            animGroup.add(spire, finial);
        } else if (towerDeckGeo) {
            const deck = makeMesh(`tower_deck_${side}`, towerDeckGeo, matWood);
            deck.position.set(tx, towerTopY + 0.06 * S, 0);
            animGroup.add(deck);
        }
    }
    dadoGeo.dispose(); towerGeo.dispose(); collarGeo.dispose(); quoinA.dispose(); quoinB.dispose();
    merlonGeo.dispose(); merlonSideGeo.dispose(); slitFrameGeo.dispose(); slitGlowGeo.dispose();
    if (spireGeo) spireGeo.dispose();
    if (finialGeo) finialGeo.dispose();
    if (towerDeckGeo) towerDeckGeo.dispose();

    // 3. Central Vaulted Archway Bridge & Radial Voussoirs
    const archHalfW = L.archW * 0.5;
    const archRise = L.archH - L.archSpringY;
    const bridgePts = [[-archHalfW - 0.14 * S, 0]];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        const px = Math.cos(ang) * archHalfW;
        const py = Math.sin(ang) * archRise;
        bridgePts.push([px, py]);
    }
    bridgePts.push([archHalfW + 0.14 * S, 0]);
    bridgePts.push([archHalfW + 0.14 * S, archRise + L.bridgeTopH]);
    bridgePts.push([-archHalfW - 0.14 * S, archRise + L.bridgeTopH]);

    const bridgeGeo = makeBeveledExtrude(bridgePts, L.bridgeD, 0.04 * S, { axis: 'z', cornerRadius: 0.03 * S });
    const bridgeWall = markNamedPart(makeMesh('gate_arch_bridge', bridgeGeo, matStone));
    bridgeWall.position.set(0, bridgeBotY, 0);
    animGroup.add(bridgeWall);

    // Bridge Parapet Cornice, Timber Walk & Battlements
    const bridgeWalk = makeMesh('gate_bridge_walkway', makeRoundedBox(L.archW + 0.24 * S, 0.10 * S, L.bridgeD - 0.26 * S, 0.02 * S, 1, 2.5), matWood);
    bridgeWalk.position.set(0, bridgeWalkY + 0.02 * S, 0);
    animGroup.add(bridgeWalk);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.28 * S, 0.18 * S, 0.26 * S, 0.03 * S, 1, 2.45));
    const bridgeMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.22 * S, 0.03 * S, 1, 2.45));
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const corbel = makeMesh(`bridge_corbel_${tag}`, corbelGeo, matStoneDark);
        corbel.position.set(0, bridgeWalkY - 0.06 * S, sz * (L.bridgeD * 0.5 + 0.06 * S));
        animGroup.add(corbel);
        for (const [mi, mx] of [[1, -L.archW * 0.34], [2, 0], [3, L.archW * 0.34]]) {
            const bm = makeMesh(`bridge_merlon_${tag}_${mi}`, bridgeMerlonGeo, matStone);
            bm.position.set(mx, bridgeWalkY + 0.20 * S, sz * (L.bridgeD * 0.5 + 0.04 * S));
            animGroup.add(bm);
        }
    }
    corbelGeo.dispose(); bridgeMerlonGeo.dispose();

    // Protruding Front & Back Arch Voussoirs + Keystone
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.22 * S, 0.03 * S, 1, 2.45));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.28 * S, 0.04 * S, 2, 2.4));
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        for (let v = 0; v < 7; v++) {
            const ang = Math.PI * 0.14 + (v / 6) * Math.PI * 0.72;
            const isKey = v === 3;
            const vx = Math.cos(ang) * (archHalfW + 0.08 * S);
            const vy = bridgeBotY + Math.sin(ang) * (archRise + 0.08 * S);
            const vm = makeMesh(`arch_voussoir_${tag}_${v}`, isKey ? keystoneGeo : voussoirGeo, matStoneDark);
            vm.position.set(vx, vy, sz * (L.bridgeD * 0.5 + 0.04 * S));
            vm.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(vm);
        }
    }
    voussoirGeo.dispose(); keystoneGeo.dispose();

    // 4. Heraldic Crest Plaque on Front Bridge Lintel (512px Civilization Motif)
    const crestTablet = markNamedPart(makeMesh('gate_heraldic_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.76 * S, 0.14 * S, 0.04 * S, 2, 2.45)), matStoneDark));
    crestTablet.position.set(0, wallBaseY + L.archH + L.bridgeTopH * 0.54, L.bridgeD * 0.5 + 0.04 * S);
    animGroup.add(crestTablet);

    const heraldryMat = makeCanvasDecal('mat_gate_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('gate_heraldry_decal', crestTablet, heraldryMat, [0.60 * S, 0.60 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 5. Articulated Sliding Iron Portcullis (prismatic_slide)
    const portcullisPivot = mountPivotAtLocal('portcullis_pivot', animGroup, [0, plinthTopY, L.portcullisZ], {
        role: 'portcullis_slide', kind: 'prismatic_slide', axes: ['y'],
        slideAxis: [0, 1, 0], limitsMeters: { y: [0, L.portcullisMaxLift] },
        defaultOpenRatio: portcullisRaise
    });
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_offset', [0, 0, 0], [0, portcullisRaise * L.portcullisMaxLift, 0]);

    const barCount = 5;
    const barSpan = L.archW * 0.78;
    const barH = L.archH - 0.16 * S;
    const vBarGeo = makeRoundedBox(0.065 * S, barH, 0.065 * S, 0.012 * S, 1, 2.6);
    const spikeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.16 * S], [0, 0.16 * S]], 6);
    for (let b = 0; b < barCount; b++) {
        const bx = -barSpan * 0.5 + (b / (barCount - 1)) * barSpan;
        const vb = makeMesh(`portcullis_vbar_${b}`, vBarGeo, matIron);
        vb.position.set(bx, 0.16 * S + barH * 0.5, 0);
        const sp = makeMesh(`portcullis_spike_${b}`, spikeGeo, matIron);
        sp.position.set(bx, 0.02 * S, 0);
        portcullisOffset.add(vb, sp);
    }
    const hBarGeo = makeRoundedBox(L.archW * 0.90, 0.07 * S, 0.045 * S, 0.012 * S, 1, 2.6);
    const rivetGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.025 * S, 0.01 * S, 1, 2.4);
    for (let r = 0; r < 4; r++) {
        const ry = (0.34 + r * 0.56) * S;
        const hb = makeMesh(`portcullis_hbar_${r}`, hBarGeo, matIron);
        hb.position.set(0, ry, 0.036 * S);
        portcullisOffset.add(hb);
        for (let b = 0; b < barCount; b++) {
            const bx = -barSpan * 0.5 + (b / (barCount - 1)) * barSpan;
            const rv = makeMesh(`portcullis_rivet_${r}_${b}`, rivetGeo, matBrass, false);
            rv.position.set(bx, ry, 0.064 * S);
            portcullisOffset.add(rv);
        }
    }
    vBarGeo.dispose(); spikeGeo.dispose(); hBarGeo.dispose(); rivetGeo.dispose();

    // 6. Articulated Heavy Oak Double Gate Doors (swing inward -Z into open passage)
    const doorOpenRad = THREE.MathUtils.degToRad(portcullisRaise * L.doorMaxOpenDeg);
    const leafW = L.archW * 0.49;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.86, 0.13 * S, 0.04 * S, 0.012 * S, 1, 2.5));
    const knockerRingGeo = new THREE.TorusGeometry(0.085 * S, 0.02 * S, 8, 16);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.archW * 0.495);
        const doorPivot = mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, plinthTopY, L.doorZ], {
            role: 'gate_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-105, 0] : [0, 105] },
            defaultOpenRatio: portcullisRaise
        });
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, [0, -sgn * doorOpenRad, 0]);

        // Arched wooden door leaf extending inward from hinge (x=0 to x=-sgn*leafW)
        const pts = [[0, 0], [-sgn * (leafW - 0.02 * S), 0]];
        const segs = 8;
        for (let k = 0; k <= segs; k++) {
            const frac = k / segs;
            const localX = -sgn * (leafW - 0.02 * S) * (1 - frac);
            const worldX = hingeX + localX;
            const clampedCos = Math.max(-1, Math.min(1, worldX / archHalfW));
            const ly = L.archSpringY + Math.sqrt(Math.max(0, 1 - clampedCos * clampedCos)) * (archRise - 0.05 * S) - 0.02 * S;
            pts.push([localX, ly]);
        }
        if (sgn > 0) pts.reverse();
        const leafGeo = makeBeveledExtrude(pts, 0.14 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.015 * S });
        const leaf = markNamedPart(makeMesh(`gate_door_leaf_${side}`, leafGeo, matWood));
        doorOffset.add(leaf);

        for (const [si, sy] of [[1, 0.52 * S], [2, 1.38 * S]]) {
            const st = makeMesh(`door_strap_${side}_${si}`, strapGeo, matIron);
            st.position.set(-sgn * leafW * 0.46, sy, 0.085 * S);
            doorOffset.add(st);
        }
        const knocker = makeMesh(`door_knocker_${side}`, knockerRingGeo, matBrass);
        knocker.position.set(-sgn * (leafW - 0.24 * S), 1.08 * S, 0.105 * S);
        doorOffset.add(knocker);
    }
    strapGeo.dispose(); knockerRingGeo.dispose();

    // 7. Flanking Torch Sconces (Front & Back Arch Cheeks)
    const cupGeo = makeLatheProfile([[0, 0], [0.05 * S, 0], [0.11 * S, 0.16 * S], [0.12 * S, 0.20 * S], [0.09 * S, 0.20 * S], [0.06 * S, 0.12 * S], [0, 0.12 * S]], 8);
    const flameGeo = makeSmoothBlob(L.rFlame, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 });
    for (const sz of [1, -1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const baseX = sx * (L.archW * 0.5 + 0.36 * S);
            const baseY = wallBaseY + 1.88 * S;
            const wallZ = sz * (L.towerD * 0.5 * 0.97);
            const tipZ = wallZ + sz * 0.26 * S;
            makeStrutBetween(`torch_arm_${sTag}_${fTag}`, [baseX, baseY - 0.10 * S, wallZ - sz * 0.03 * S], [baseX, baseY, tipZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            const cup = makeMesh(`torch_cup_${sTag}_${fTag}`, cupGeo, matIron);
            cup.position.set(baseX, baseY - 0.02 * S, tipZ);
            const flame = makeMesh(`torch_flame_${sTag}_${fTag}`, flameGeo, matGlow, false);
            flame.position.set(baseX, baseY + 0.22 * S, tipZ);
            animGroup.add(cup, flame);
        }
    }
    cupGeo.dispose(); flameGeo.dispose();

    // 8. Hero Asymmetry: Skinned Hanging Banner (+X Tower) & Watch-Lantern Crane (-X Tower)
    const bannerTopY = wallBaseY + L.towerH * 0.52;
    const bannerZ = L.towerD * 0.5 * 0.96 + 0.22 * S;
    makeStrutBetween('banner_bracket_arm', [L.towerX, bannerTopY, L.towerD * 0.5 * 0.95 - 0.04 * S], [L.towerX, bannerTopY, bannerZ + 0.04 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const bannerRod = makeMesh('banner_crossbar', makeRoundedBox(0.76 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5), matBrass);
    bannerRod.position.set(L.towerX, bannerTopY, bannerZ);
    animGroup.add(bannerRod);

    const bannerPivot = makeBonePivot('banner_pivot', animGroup, [L.towerX, bannerTopY - 0.02 * S, bannerZ], {
        role: 'cloth_banner', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-18, 28], z: [-15, 15] }
    });
    const bannerGeo = makeSubdividedSheet(0.62 * S, 1.38 * S, 0.02 * S, {
        segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    const bannerRig = bindAutoSkinByAxis('gate_heraldic_banner', bannerGeo, matBanner, {
        boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot, shadow: true
    });
    if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

    // Asymmetric Watch-Lantern Crane on -X Tower
    const craneX = -L.towerX - L.towerW * 0.45;
    const craneY = wallBaseY + L.towerH * 0.78;
    const craneTipX = craneX - 0.56 * S;
    makeStrutBetween('lantern_crane_beam', [craneX + 0.08 * S, craneY, 0.18 * S], [craneTipX, craneY, 0.18 * S], 0.04 * S, matWood, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('lantern_crane_brace', [craneX + 0.04 * S, craneY - 0.44 * S, 0.18 * S], [craneTipX + 0.12 * S, craneY - 0.02 * S, 0.18 * S], 0.032 * S, matWood, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [craneTipX + 0.06 * S, craneY - 0.02 * S, 0.18 * S], [craneTipX + 0.06 * S, craneY - 0.34 * S, 0.18 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('watch_lantern_cap', makeRoundedBox(0.26 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, 2.4), matIron);
    lanternCap.position.set(craneTipX + 0.06 * S, craneY - 0.36 * S, 0.18 * S);
    const lanternCore = markNamedPart(makeMesh('watch_lantern_core', makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false));
    lanternCore.position.set(craneTipX + 0.06 * S, craneY - 0.52 * S, 0.18 * S);
    const lanternBase = makeMesh('watch_lantern_base', makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.02 * S, 1, 2.4), matIron);
    lanternBase.position.set(craneTipX + 0.06 * S, craneY - 0.66 * S, 0.18 * S);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 9. Plinth Bollards & Vinyl Moss Clumps (strictly clamped within plinth bounds)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard, 0], [L.rBollard * 0.92, 0.12 * S],
        [L.rBollard * 0.72, 0.52 * S], [L.rBollard * 0.80, 0.62 * S], [0, 0.68 * S]
    ], 10);
    const bollardZ = Math.min(L.towerD * 0.5 + 0.22 * S, L.plinthD * 0.5 - L.rBollard - 0.08 * S);
    for (const sx of [-1, 1]) {
        const bol = makeMesh(`gate_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matStoneDark);
        bol.position.set(sx * (L.archW * 0.5 + 0.16 * S), plinthTopY - 0.02 * S, bollardZ);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [si, sx, sz] of [
        [1, L.towerX + L.towerW * 0.42, L.towerD * 0.5 + 0.10 * S],
        [2, -(L.towerX + L.towerW * 0.40), -(L.towerD * 0.5 + 0.08 * S)]
    ]) {
        const clampedX = Math.max(-(L.plinthW * 0.5 - 0.36 * S), Math.min(L.plinthW * 0.5 - 0.36 * S, sx));
        const clampedZ = Math.max(-(L.plinthD * 0.5 - 0.34 * S), Math.min(L.plinthD * 0.5 - 0.34 * S, sz));
        const shrub = makeMesh(`gate_moss_shrub_${si}`, shrubGeo, matFoliage);
        shrub.position.set(clampedX, plinthTopY + 0.14 * S, clampedZ);
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // 10. Sockets & Walkable Archway Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, bridgeWalkY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.towerX, wallBaseY + 1.85 * S, L.towerD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const colTowerH = L.towerH + (hasWatchTowers ? L.spireH : 0.40 * S);
    addCollider({ name: 'col_tower_l', type: 'box', parentNode: animGroup, center: [L.towerX, wallBaseY + colTowerH * 0.5, 0], halfExtents: [L.towerW * 0.54, colTowerH * 0.5, L.towerD * 0.54], layer: 'architecture' });
    addCollider({ name: 'col_tower_r', type: 'box', parentNode: animGroup, center: [-L.towerX, wallBaseY + colTowerH * 0.5, 0], halfExtents: [L.towerW * 0.54, colTowerH * 0.5, L.towerD * 0.54], layer: 'architecture' });
    addCollider({ name: 'col_bridge_lintel', type: 'box', parentNode: animGroup, center: [0, wallBaseY + L.archH + L.bridgeTopH * 0.5, 0], halfExtents: [L.archW * 0.52, L.bridgeTopH * 0.55, L.bridgeD * 0.54], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}