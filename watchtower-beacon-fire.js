// Asset: watchtower_beacon_fire | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tapered medieval stone watchtower with corbeled battlements, roaring rooftop beacon brazier,
// optional spark-guard canopy, and asymmetric skinned heraldic signal banner.

export const meta = {
    id: 'watchtower_beacon_fire',
    name: 'Watchtower Beacon Fire',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'beacon_fire', 'night_windows', 'equippable_sockets'],
    sceneTags: ['watchtower', 'beacon', 'fire', 'brazier', 'medieval', 'fortification', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_iron', options: ['granite_iron', 'sandstone_bronze', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.2, max: 6.4, step: 0.2 },
        hasSignalBanner: { type: 'boolean', group: 'structure', default: true },
        hasBrazierCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Granite Signal Keep',
            values: { colorway: 'granite_iron', accentColor: '', towerHeight: 5.2, hasSignalBanner: true, hasBrazierCanopy: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Border Outpost',
            values: { colorway: 'granite_iron', accentColor: '', towerHeight: 4.2, hasSignalBanner: false, hasBrazierCanopy: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Beacon Spire',
            values: { colorway: 'obsidian_ember', accentColor: '', towerHeight: 6.4, hasSignalBanner: true, hasBrazierCanopy: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Alarm Blaze',
            values: { colorway: 'obsidian_ember', accentColor: '#FF7A1A', towerHeight: 5.4, hasSignalBanner: true, hasBrazierCanopy: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunstone Watch Spire',
            values: { colorway: 'sandstone_bronze', accentColor: '#FFAA2B', towerHeight: 5.8, hasSignalBanner: false, hasBrazierCanopy: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_stone_gatehouse', 'fortified_archer_wall', 'iron_signal_brazier_stand', 'medieval_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSmoothBlob, makeTaperedTube, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_iron', 'sandstone_bronze', 'obsidian_ember'], 'granite_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.2, 6.4, 5.2);
    const hasSignalBanner = options.hasSignalBanner !== undefined ? Boolean(options.hasSignalBanner) : true;
    const hasBrazierCanopy = options.hasBrazierCanopy !== undefined ? Boolean(options.hasBrazierCanopy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSignalBanner, hasBrazierCanopy, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_iron: {
            stone: '#7C8490', stoneDark: '#5A616C', timber: '#7A5130', timberDark: '#53351D',
            roof: '#3B4F66', iron: '#383F49', brass: '#D4A24C', banner: '#C43846',
            flameCore: '#FFE066', flameOuter: '#FF6B1A', glow: '#FF9E2C'
        },
        sandstone_bronze: {
            stone: '#C6AE87', stoneDark: '#9A825D', timber: '#7E542E', timberDark: '#56371B',
            roof: '#8D4334', iron: '#4B433C', brass: '#D99E44', banner: '#2E669E',
            flameCore: '#FFE87A', flameOuter: '#FF7B22', glow: '#FFAE38'
        },
        obsidian_ember: {
            stone: '#4E5460', stoneDark: '#363B44', timber: '#5B3B24', timberDark: '#3E2616',
            roof: '#2E394A', iron: '#2A2F38', brass: '#C9963E', banner: '#A82E3A',
            flameCore: '#FFD95A', flameOuter: '#FF5714', glow: '#FF8424'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_iron;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flameOuterHex = resolveHex(accentColor, pal.flameOuter);

    const plinthH = 0.28 * S;
    const collarH = 0.18 * S;
    const wallBaseY = plinthH + collarH - 0.03 * S;
    const deckH = 0.26 * S;
    const shaftH = Math.max(2.6 * S, (towerHeight - 1.35) * S);
    const deckBaseY = wallBaseY + shaftH - 0.05 * S;
    const deckTopY = deckBaseY + deckH;
    const shaftTaper = 0.86;
    const shaftW = 2.48 * S;
    const shaftD = 2.48 * S;

    const L = strictLayout({
        S,
        plinthW: 3.76 * S, plinthH, plinthD: 3.76 * S,
        collarW: 3.24 * S, collarH, collarD: 3.24 * S,
        wallBaseY,
        shaftW, shaftH, shaftD, shaftTaper,
        shaftTopW: shaftW * shaftTaper, shaftTopD: shaftD * shaftTaper,
        deckW: 2.94 * S, deckH, deckD: 2.94 * S,
        deckBaseY, deckTopY,
        merlonH: 0.62 * S, pierH: 0.78 * S,
        brazierBaseY: deckTopY - 0.015 * S,
        hearthH: 0.34 * S,
        canopyPostH: 1.72 * S,
        canopyW: 2.58 * S, canopyD: 2.58 * S, canopyPitchH: 1.05 * S,
        hasSignalBanner: hasSignalBanner ? 1 : 0,
        hasBrazierCanopy: hasBrazierCanopy ? 1 : 0
    });

    const wallHalfAtY = (yWorld) => {
        const t = Math.max(0, Math.min(1, (yWorld - L.wallBaseY) / L.shaftH));
        const factor = 1 - (1 - L.shaftTaper) * t;
        return { hx: L.shaftW * 0.5 * factor, hz: L.shaftD * 0.5 * factor };
    };
    const wallSlopeRad = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matTimberDark = makeMat('mat_tower_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.03
    });
    const matRoof = makeMat('mat_tower_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.54, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matFlameCore = makeMat('mat_beacon_flame_core', 'emissive_core', {
        color: pal.flameCore, roughness: 0.14, metalness: 0.04,
        emissive: pal.flameCore, emissiveIntensity: nightMode ? 1.85 : 0.70,
        dayEmissive: pal.flameCore, dayEmissiveIntensity: 0.70,
        nightEmissive: pal.flameCore, nightEmissiveIntensity: 1.85,
        nightUseAccent: false
    });
    const matFlameOuter = makeMat('mat_beacon_flame_outer', 'emissive_core', {
        color: flameOuterHex, roughness: 0.18, metalness: 0.04,
        emissive: flameOuterHex, emissiveIntensity: nightMode ? 1.45 : 0.48,
        dayEmissive: flameOuterHex, dayEmissiveIntensity: 0.48,
        nightEmissive: flameOuterHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matWindowGlow = makeMat('mat_tower_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_iron;
        const g = rHex(applied.accentColor, p.glow);
        const fo = rHex(applied.accentColor, p.flameOuter);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_timber_dark) matByName.mat_tower_timber_dark.color.set(p.timberDark);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_beacon_flame_core) {
            matByName.mat_beacon_flame_core.color.set(p.flameCore);
            setDayEmissive(matByName.mat_beacon_flame_core, p.flameCore, 0.70);
            setNightEmissive(matByName.mat_beacon_flame_core, p.flameCore, 1.85);
        }
        if (matByName.mat_beacon_flame_outer) {
            matByName.mat_beacon_flame_outer.color.set(fo);
            setDayEmissive(matByName.mat_beacon_flame_outer, fo, 0.48);
            setNightEmissive(matByName.mat_beacon_flame_outer, fo, 1.45);
        }
        if (matByName.mat_tower_window_glow) {
            matByName.mat_tower_window_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_tower_window_glow, g, 1.35);
        }
    });

    // 1. Stepped Miniature Plinth & Front Entry Steps
    const plinthBase = markNamedPart(makeMesh(
        'tower_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'tower_plinth_collar',
        makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.05 * S, 2, 2.5, 0.96),
        matStone
    ));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthCollar);

    const stepLow = makeMesh('tower_step_low', makeRoundedBox(1.26 * S, 0.12 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStone);
    stepLow.position.set(0, L.plinthH + 0.05 * S, L.collarD * 0.5 + 0.08 * S);
    const stepHigh = makeMesh('tower_step_high', makeRoundedBox(1.12 * S, 0.14 * S, 0.34 * S, 0.03 * S, 1, 2.5), matStoneDark);
    stepHigh.position.set(0, L.plinthH + L.collarH + 0.03 * S, L.shaftD * 0.5 + 0.14 * S);
    animGroup.add(stepLow, stepHigh);

    // 2. Tapered Stone Shaft, Battered Dado & Staggered Corner Quoins
    const shaftMesh = markNamedPart(makeMesh(
        'tower_shaft_main',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.45, L.shaftTaper),
        matStone
    ));
    shaftMesh.position.set(0, L.wallBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const dadoH = Math.min(1.05 * S, L.shaftH * 0.28);
    const dadoMesh = markNamedPart(makeMesh(
        'tower_battered_dado',
        makeRoundedBox(L.shaftW + 0.22 * S, dadoH, L.shaftD + 0.22 * S, 0.06 * S, 2, 2.45, 0.90),
        matStoneDark
    ));
    dadoMesh.position.set(0, L.wallBaseY + dadoH * 0.5 - 0.01 * S, 0);
    animGroup.add(dadoMesh);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.32 * S, 0.04 * S, 1, 2.55));
    const quoinFracs = [0.36, 0.58, 0.80];
    for (let qi = 0; qi < quoinFracs.length; qi++) {
        const qy = L.wallBaseY + L.shaftH * quoinFracs[qi];
        const { hx, hz } = wallHalfAtY(qy);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const qm = makeMesh(`tower_quoin_${qi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                qm.position.set(sx * (hx - 0.06 * S), qy, sz * (hz - 0.06 * S));
                qm.rotation.y = (rand() - 0.5) * 0.04;
                animGroup.add(qm);
            }
        }
    }
    quoinGeo.dispose();

    // 3. Recessed Front Portal (+Z) with Heraldry Crest Decal
    const doorH = 1.48 * S;
    const doorW = 0.94 * S;
    const doorD = 0.26 * S;
    const doorCenterY = L.wallBaseY + doorH * 0.5 + 0.04 * S;
    const doorBotWall = wallHalfAtY(L.wallBaseY + 0.04 * S);
    const doorFrameZ = doorBotWall.hz + doorD * 0.5 - 0.03 * S;

    const doorFrame = markNamedPart(makeMesh(
        'tower_front_door_frame',
        makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, 0.16 * S, 0.02 * S),
        matStoneDark
    ));
    doorFrame.position.set(0, doorCenterY, doorFrameZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh(
        'tower_front_door_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.24 * S, doorH - 0.20 * S, 0.08 * S, 0.02 * S, 1, 2.5)),
        matTimber
    );
    doorLeaf.position.set(0, doorCenterY - 0.01 * S, doorFrameZ + 0.02 * S);
    animGroup.add(doorLeaf);

    const strapGeo = makeRoundedBox(doorW - 0.26 * S, 0.06 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    for (const [si, dy] of [[1, 0.34 * S], [2, -0.30 * S]]) {
        const strap = makeMesh(`door_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, doorCenterY + dy, doorFrameZ + 0.065 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const lintelCap = makeMesh(
        'tower_door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.22 * S, 0.16 * S, 0.32 * S, 0.03 * S, 1, 2.5)),
        matStoneDark
    );
    lintelCap.position.set(0, doorCenterY + doorH * 0.5 + 0.06 * S, doorFrameZ + 0.01 * S);
    animGroup.add(lintelCap);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('tower_heraldry_crest', doorFrame, heraldryMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.34 * S], surfaceOffset: 0.01 * S, parent: animGroup
    });

    // 4. Watch Arrow-Slit Windows on All 4 Faces (Back & Side Polish)
    const winFrameGeo = makeRecessedPanel(0.46 * S, 0.78 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(0.26 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.56 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);

    const winConfigs = [
        { id: 'front', y: L.wallBaseY + L.shaftH * 0.74, ry: 0 },
        { id: 'back', y: L.wallBaseY + L.shaftH * 0.62, ry: Math.PI },
        { id: 'left', y: L.wallBaseY + L.shaftH * 0.56, ry: Math.PI * 0.5 },
        { id: 'right', y: L.wallBaseY + L.shaftH * 0.68, ry: -Math.PI * 0.5 }
    ];
    for (const wc of winConfigs) {
        const wBot = wallHalfAtY(wc.y - 0.39 * S);
        const dist = (Math.abs(Math.sin(wc.ry)) > 0.5 ? wBot.hx : wBot.hz) + 0.045 * S;
        const nx = Math.sin(wc.ry);
        const nz = Math.cos(wc.ry);
        const wf = makeMesh(`tower_window_frame_${wc.id}`, winFrameGeo, matStoneDark);
        wf.position.set(nx * dist, wc.y, nz * dist);
        wf.rotation.set(0, wc.ry, 0);
        wf.rotateX(-wallSlopeRad);

        const wg = makeMesh(`tower_window_glow_${wc.id}`, winGlowGeo, matWindowGlow, false);
        wg.position.set(nx * (dist + 0.02 * S), wc.y, nz * (dist + 0.02 * S));
        wg.rotation.set(0, wc.ry, 0);
        wg.rotateX(-wallSlopeRad);

        const ws = makeMesh(`tower_window_sill_${wc.id}`, winSillGeo, matStoneDark);
        ws.position.set(nx * (dist + 0.03 * S), wc.y - 0.40 * S, nz * (dist + 0.03 * S));
        ws.rotation.y = wc.ry;

        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winSillGeo.dispose();

    // 5. Rear Timber Supply Hoist (-Z Back-3/4 Focal Detail)
    const hoistY = L.deckBaseY - 0.24 * S;
    const hoistWall = wallHalfAtY(hoistY);
    const hoistBeam = makeMesh('tower_rear_hoist_beam', makeRoundedBox(0.16 * S, 0.16 * S, 0.92 * S, 0.025 * S, 1, 2.5), matTimberDark);
    hoistBeam.position.set(-0.46 * S, hoistY, -(hoistWall.hz + 0.30 * S));
    animGroup.add(hoistBeam);
    makeStrutBetween(
        'tower_rear_hoist_brace',
        [-0.46 * S, hoistY - 0.42 * S, -hoistWall.hz + 0.04 * S],
        [-0.46 * S, hoistY - 0.04 * S, -(hoistWall.hz + 0.56 * S)],
        0.04 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
    );
    const pulleyWheel = makeMesh(
        'tower_hoist_pulley',
        makeLatheProfile([
            [0, -0.04 * S], [0.13 * S, -0.04 * S], [0.13 * S, 0.04 * S], [0, 0.04 * S]
        ], lodSeg(12, 8)),
        matIron
    );
    pulleyWheel.rotation.z = Math.PI * 0.5;
    pulleyWheel.position.set(-0.46 * S, hoistY - 0.14 * S, -(hoistWall.hz + 0.64 * S));
    animGroup.add(pulleyWheel);
    makeStrutBetween(
        'tower_hoist_rope',
        [-0.46 * S, hoistY - 0.14 * S, -(hoistWall.hz + 0.64 * S)],
        [-0.46 * S, L.wallBaseY + 0.85 * S, -(hoistWall.hz + 0.64 * S)],
        0.016 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
    );

    // 6. Corbeled Watch Deck, Corner Piers & Crenellated Battlements
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.32 * S, 0.035 * S, 1, 2.5, 1.24));
    const corbelY = L.deckBaseY - 0.15 * S;
    for (const sgn of [-1, 1]) {
        for (const off of [-0.56 * S, 0.56 * S]) {
            const cZ = makeMesh(`deck_corbel_z_${sgn > 0 ? 'f' : 'b'}_${off > 0 ? 'l' : 'r'}`, corbelGeo, matStoneDark);
            cZ.position.set(off, corbelY, sgn * (L.shaftTopD * 0.5 + 0.08 * S));
            const cX = makeMesh(`deck_corbel_x_${sgn > 0 ? 'l' : 'r'}_${off > 0 ? 'f' : 'b'}`, corbelGeo, matStoneDark);
            cX.position.set(sgn * (L.shaftTopW * 0.5 + 0.08 * S), corbelY, off);
            cX.rotation.y = Math.PI * 0.5;
            animGroup.add(cZ, cX);
        }
    }
    corbelGeo.dispose();

    const deckSlab = markNamedPart(makeMesh(
        'watch_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.5)),
        matStoneDark
    ));
    deckSlab.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const deckPlanks = makeMesh(
        'watch_deck_floor',
        makeRoundedBox(L.deckW - 0.38 * S, 0.06 * S, L.deckD - 0.38 * S, 0.02 * S, 1, 2.5),
        matTimberDark
    );
    deckPlanks.position.set(0, L.deckTopY - 0.015 * S, 0);
    animGroup.add(deckPlanks);

    const pierSize = 0.44 * S;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierSize, L.pierH, pierSize, 0.04 * S, 1, 2.5));
    const pierCapGeo = makeRoundedBox(pierSize + 0.08 * S, 0.09 * S, pierSize + 0.08 * S, 0.025 * S, 1, 2.5);
    const pierOffX = L.deckW * 0.5 - pierSize * 0.5 - 0.02 * S;
    const pierOffZ = L.deckD * 0.5 - pierSize * 0.5 - 0.02 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`battlement_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matStone);
            pier.position.set(sx * pierOffX, L.deckTopY + L.pierH * 0.5 - 0.02 * S, sz * pierOffZ);
            const cap = makeMesh(`battlement_pier_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierCapGeo, matStoneDark);
            cap.position.set(sx * pierOffX, L.deckTopY + L.pierH + 0.02 * S, sz * pierOffZ);
            animGroup.add(pier, cap);
        }
    }
    pierGeo.dispose();
    pierCapGeo.dispose();

    const merlonW = 0.48 * S;
    const merlonThick = 0.28 * S;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH, merlonThick, 0.035 * S, 1, 2.5));
    const merlonCapGeo = makeRoundedBox(merlonW + 0.06 * S, 0.07 * S, merlonThick + 0.06 * S, 0.02 * S, 1, 2.5);
    const parapetRailGeo = makeRoundedBox(L.deckW - pierSize * 2 - 0.08 * S, 0.24 * S, 0.20 * S, 0.025 * S, 1, 2.5);

    for (const sz of [-1, 1]) {
        const wallZ = sz * (L.deckD * 0.5 - merlonThick * 0.5 - 0.03 * S);
        const rail = makeMesh(`parapet_low_z_${sz > 0 ? 'f' : 'b'}`, parapetRailGeo, matStoneDark);
        rail.position.set(0, L.deckTopY + 0.11 * S, wallZ);
        animGroup.add(rail);
        for (const mx of [-0.52 * S, 0.52 * S]) {
            const m = makeMesh(`merlon_z_${sz > 0 ? 'f' : 'b'}_${mx > 0 ? 'l' : 'r'}`, merlonGeo, matStone);
            m.position.set(mx, L.deckTopY + L.merlonH * 0.5 - 0.01 * S, wallZ);
            const mc = makeMesh(`merlon_cap_z_${sz > 0 ? 'f' : 'b'}_${mx > 0 ? 'l' : 'r'}`, merlonCapGeo, matStoneDark);
            mc.position.set(mx, L.deckTopY + L.merlonH + 0.02 * S, wallZ);
            animGroup.add(m, mc);
        }
    }
    for (const sx of [-1, 1]) {
        const wallX = sx * (L.deckW * 0.5 - merlonThick * 0.5 - 0.03 * S);
        const rail = makeMesh(`parapet_low_x_${sx > 0 ? 'l' : 'r'}`, parapetRailGeo, matStoneDark);
        rail.position.set(wallX, L.deckTopY + 0.11 * S, 0);
        rail.rotation.y = Math.PI * 0.5;
        animGroup.add(rail);
        for (const mz of [-0.52 * S, 0.52 * S]) {
            const m = makeMesh(`merlon_x_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, merlonGeo, matStone);
            m.position.set(wallX, L.deckTopY + L.merlonH * 0.5 - 0.01 * S, mz);
            m.rotation.y = Math.PI * 0.5;
            const mc = makeMesh(`merlon_cap_x_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, merlonCapGeo, matStoneDark);
            mc.position.set(wallX, L.deckTopY + L.merlonH + 0.02 * S, mz);
            mc.rotation.y = Math.PI * 0.5;
            animGroup.add(m, mc);
        }
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();
    parapetRailGeo.dispose();

    // 7. Rooftop Stone Hearth, Wrought-Iron Beacon Brazier & Roaring Stylized Fire
    const hearthGeo = makeLatheProfile([
        [0, 0],
        [0.86 * S, 0],
        [0.82 * S, 0.14 * S],
        [0.72 * S, 0.18 * S],
        [0.68 * S, L.hearthH],
        [0, L.hearthH]
    ], lodSeg(12, 8));
    const hearthMesh = markNamedPart(makeMesh('brazier_stone_hearth', hearthGeo, matStone));
    hearthMesh.position.set(0, L.brazierBaseY, 0);
    animGroup.add(hearthMesh);

    const bowlBaseY = L.brazierBaseY + L.hearthH + 0.12 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0.02 * S],
        [0.58 * S, 0.16 * S],
        [0.68 * S, 0.36 * S],
        [0.72 * S, 0.42 * S],
        [0.62 * S, 0.42 * S],
        [0.52 * S, 0.18 * S],
        [0, 0.12 * S]
    ], lodSeg(14, 10));
    const brazierBowl = markNamedPart(makeMesh('beacon_brazier_bowl', bowlGeo, matIron));
    brazierBowl.position.set(0, bowlBaseY, 0);
    animGroup.add(brazierBowl);

    for (let li = 0; li < 4; li++) {
        const ang = (li * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        makeStrutBetween(
            `brazier_leg_${li + 1}`,
            [ca * 0.54 * S, L.brazierBaseY + L.hearthH - 0.02 * S, sa * 0.54 * S],
            [ca * 0.58 * S, bowlBaseY + 0.32 * S, sa * 0.58 * S],
            0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
        const ringBall = makeMesh(`brazier_rim_finial_${li + 1}`, makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        ringBall.position.set(ca * 0.68 * S, bowlBaseY + 0.43 * S, sa * 0.68 * S);
        animGroup.add(ringBall);
    }

    const logGeo = makeRoundedBox(0.76 * S, 0.13 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    for (let bi = 0; bi < 5; bi++) {
        const ang = bi * 0.64 + 0.2;
        const logMesh = makeMesh(`brazier_log_${bi + 1}`, logGeo, matTimberDark);
        logMesh.position.set(Math.cos(ang) * 0.10 * S, bowlBaseY + 0.28 * S + (bi % 2) * 0.06 * S, Math.sin(ang) * 0.10 * S);
        logMesh.rotation.set((bi % 2 ? 0.22 : -0.18), ang, (bi % 3 - 1) * 0.15);
        animGroup.add(logMesh);
    }
    logGeo.dispose();

    const emberBed = makeMesh(
        'brazier_ember_bed',
        makeSmoothBlob(0.46 * S, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0 }),
        matFlameOuter, false
    );
    emberBed.position.set(0, bowlBaseY + 0.30 * S, 0);
    animGroup.add(emberBed);

    const flameOriginY = bowlBaseY + 0.34 * S;
    const beaconCorePivot = mountPivotAtLocal('beacon_core', animGroup, [0, flameOriginY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 1.3 }
    });

    const coreFlameGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.24 * S, 0.06 * S],
        [0.28 * S, 0.22 * S],
        [0.20 * S, 0.46 * S],
        [0.09 * S, 0.72 * S],
        [0, 0.92 * S]
    ], lodSeg(12, 8));
    const coreFlame = markNamedPart(makeMesh('beacon_flame_core', coreFlameGeo, matFlameCore, false));
    beaconCorePivot.add(coreFlame);

    const tongueAngles = [0, 2.09, 4.18];
    for (let ti = 0; ti < tongueAngles.length; ti++) {
        const a = tongueAngles[ti];
        const ca = Math.cos(a), sa = Math.sin(a);
        const hMul = ti === 0 ? 1.05 : (ti === 1 ? 0.88 : 0.76);
        const tonguePts = [
            [ca * 0.24 * S, 0.02 * S, sa * 0.24 * S],
            [ca * 0.32 * S, 0.24 * S * hMul, sa * 0.32 * S],
            [ca * 0.16 * S - sa * 0.09 * S, 0.56 * S * hMul, sa * 0.16 * S + ca * 0.09 * S],
            [ca * 0.04 * S - sa * 0.06 * S, 0.86 * S * hMul, sa * 0.04 * S + ca * 0.06 * S]
        ];
        const tongueGeo = makeTaperedTube(tonguePts, [0.15 * S, 0.13 * S, 0.075 * S, 0.015 * S], 10, 7);
        const tongueMesh = makeMesh(`beacon_flame_tongue_${ti + 1}`, tongueGeo, matFlameOuter, false);
        beaconCorePivot.add(tongueMesh);
    }

    const sparkGeo = makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 5, amp: 0.15 });
    for (const [si, sx, sy, sz] of [
        [1, 0.18 * S, 0.96 * S, 0.12 * S],
        [2, -0.20 * S, 1.08 * S, -0.10 * S],
        [3, 0.06 * S, 1.18 * S, -0.18 * S]
    ]) {
        const spark = makeMesh(`beacon_ember_spark_${si}`, sparkGeo, matFlameCore, false);
        spark.position.set(sx, sy, sz);
        spark.userData.allowFloat = true;
        beaconCorePivot.add(spark);
    }
    sparkGeo.dispose();

    // 8. Optional 4-Post Spark-Guard Canopy Roof (Structure Knob)
    let roofTopY = flameOriginY + 1.18 * S;
    if (hasBrazierCanopy) {
        const canopyPostBaseY = L.deckTopY + L.pierH - 0.04 * S;
        const canopyRoofBaseY = canopyPostBaseY + L.canopyPostH - 0.06 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.canopyPostH, 0.18 * S, 0.025 * S, 1, 2.5));
        const postOffX = pierOffX - 0.03 * S;
        const postOffZ = pierOffZ - 0.03 * S;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
                cp.position.set(sx * postOffX, canopyPostBaseY + L.canopyPostH * 0.5, sz * postOffZ);
                animGroup.add(cp);

                makeStrutBetween(
                    `canopy_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * postOffX, canopyRoofBaseY - 0.44 * S, sz * postOffZ],
                    [sx * (postOffX - 0.42 * S), canopyRoofBaseY + 0.02 * S, sz * (postOffZ - 0.42 * S)],
                    0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }
        postGeo.dispose();

        const canopyRoof = markNamedPart(makeMesh(
            'beacon_canopy_roof',
            makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.13 * S, 0.09 * S, { ridgeAxis: 'x' }),
            matRoof
        ));
        canopyRoof.position.set(0, canopyRoofBaseY, 0);
        animGroup.add(canopyRoof);

        const ridgeBeam = makeMesh(
            'beacon_canopy_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.12 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5)),
            matTimberDark
        );
        ridgeBeam.position.set(0, canopyRoofBaseY + L.canopyPitchH + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.12 * S], [0.06 * S, 0.24 * S],
            [0.09 * S, 0.34 * S], [0.03 * S, 0.56 * S], [0, 0.64 * S]
        ], lodSeg(10, 8));
        const finialMesh = markNamedPart(makeMesh('beacon_roof_finial', finialGeo, matBrass));
        finialMesh.position.set(0, canopyRoofBaseY + L.canopyPitchH + 0.10 * S, 0);
        animGroup.add(finialMesh);

        roofTopY = canopyRoofBaseY + L.canopyPitchH + 0.74 * S;
    }

    // 9. Optional Asymmetric Signal Banner Mast & Supply Barrel (Structure Knob)
    if (hasSignalBanner) {
        const mastX = L.deckW * 0.5 - 0.08 * S;
        const mastZ = L.deckD * 0.5 - 0.56 * S;
        const mastH = 2.15 * S;
        const mastBaseY = L.deckTopY + L.merlonH - 0.12 * S;
        const mastTopY = mastBaseY + mastH;

        const mastPole = markNamedPart(makeMesh(
            'signal_banner_mast',
            makeLatheProfile([
                [0, 0], [0.065 * S, 0], [0.052 * S, mastH], [0, mastH]
            ], lodSeg(10, 8)),
            matTimberDark
        ));
        mastPole.position.set(mastX, mastBaseY, mastZ);
        animGroup.add(mastPole);

        const spearGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0.06 * S], [0.03 * S, 0.26 * S], [0, 0.34 * S]
        ], lodSeg(8, 6));
        const mastTip = makeMesh('signal_mast_finial', spearGeo, matBrass);
        mastTip.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        animGroup.add(mastTip);

        const crossBarY = mastTopY - 0.24 * S;
        makeStrutBetween(
            'signal_banner_crossbar',
            [mastX - 0.04 * S, crossBarY, mastZ],
            [mastX + 0.72 * S, crossBarY, mastZ],
            0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [mastX + 0.36 * S, crossBarY - 0.02 * S, mastZ], {
            role: 'cloth_chain',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-18, 18] }
        });

        const flagGeo = makeSubdividedSheet(0.62 * S, 1.18 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.42,
            curveZ: 0.12 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('signal_flag_banner', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        flagRig.mesh.receiveShadow = false;

        // Plinth-clamped oil barrel + firewood bundle on front-right corner (-X, +Z)
        const barrelX = -(L.shaftW * 0.5 + 0.34 * S);
        const barrelZ = L.shaftD * 0.5 - 0.08 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.28 * S, 0.28 * S], [0.24 * S, 0.58 * S], [0, 0.58 * S]
        ], lodSeg(12, 8));
        const barrelMesh = makeMesh('plinth_oil_barrel', barrelGeo, matTimber);
        barrelMesh.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
        animGroup.add(barrelMesh);

        const hoopGeo = makeLatheProfile([
            [0.268 * S, 0], [0.292 * S, 0], [0.292 * S, 0.05 * S], [0.268 * S, 0.05 * S]
        ], lodSeg(12, 8));
        for (const [hi, hy] of [[1, 0.14 * S], [2, 0.42 * S]]) {
            const hoop = makeMesh(`barrel_iron_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.plinthH - 0.01 * S + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();
    }

    // 10. Grounded Miniature Diorama Shrubs (Clamped Inside Plinth)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.12 });
    const bushSpots = [
        [1, L.shaftW * 0.5 + 0.28 * S, L.shaftD * 0.5 - 0.18 * S, 1.0],
        [2, -(L.shaftW * 0.5 + 0.26 * S), -(L.shaftD * 0.5 - 0.26 * S), 0.92],
        [3, L.shaftW * 0.5 + 0.22 * S, -(L.shaftD * 0.5 - 0.10 * S), 0.84]
    ];
    for (const [bi, bx, bz, bScale] of bushSpots) {
        const bush = makeMesh(`tower_plinth_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.14 * S * bScale, bz);
        bush.scale.setScalar(bScale);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 11. Strongly-Bound Sockets & Analytical Colliders
    const midWall = wallHalfAtY(L.wallBaseY + L.shaftH * 0.5);
    addSocket('front_entry', animGroup, [0, L.plinthH, L.collarD * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', beaconCorePivot, [0, 0.65 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('wall_mount', animGroup, [0, L.wallBaseY + L.shaftH * 0.5, midWall.hz + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider([plinthBase, plinthCollar], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, dadoMesh], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckSlab, hearthMesh, brazierBowl], { name: 'col_watch_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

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