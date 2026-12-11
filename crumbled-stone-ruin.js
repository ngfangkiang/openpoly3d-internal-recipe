// Asset: crumbled_stone_ruin | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi crumbled stone sanctuary ruin with stepped flagstone plinth, tapered ashlar bastion,
// optional collapsed stone archway with heraldic keystone, optional runic monolith & iron ember brazier, moss & rubble.

export const meta = {
    id: 'crumbled_stone_ruin',
    name: 'Crumbled Stone Ruin',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['ruin', 'stone', 'medieval', 'ancient', 'arch', 'moss', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'desert_sandstone', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ruinWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        hasCollapsedArch: { type: 'boolean', group: 'structure', default: true },
        hasRunicBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Granite Ruin',
            values: { colorway: 'mossy_granite', accentColor: '', ruinWidth: 3.6, hasCollapsedArch: true, hasRunicBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Corner Stub',
            values: { colorway: 'mossy_granite', accentColor: '', ruinWidth: 3.0, hasCollapsedArch: false, hasRunicBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sandstone Sanctuary',
            values: { colorway: 'desert_sandstone', accentColor: '', ruinWidth: 4.2, hasCollapsedArch: true, hasRunicBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runic Crypt at Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', ruinWidth: 3.9, hasCollapsedArch: true, hasRunicBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Brazier Shrine',
            values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', ruinWidth: 3.6, hasCollapsedArch: false, hasRunicBrazier: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'mossy_runestone_obelisk', 'broken_stone_bridge_span', 'weathered_graveyard_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'desert_sandstone', 'obsidian_crypt'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ruinWidth = clamp(options.ruinWidth, 3.0, 4.2, 3.6);
    const hasCollapsedArch = options.hasCollapsedArch !== undefined ? Boolean(options.hasCollapsedArch) : true;
    const hasRunicBrazier = options.hasRunicBrazier !== undefined ? Boolean(options.hasRunicBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ruinWidth, hasCollapsedArch, hasRunicBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_granite: {
            stone: '#7D8590', stoneDark: '#59616B', stoneLight: '#9AA2AC',
            earth: '#6B5843', moss: '#4F9A46', mossDeep: '#356F3A',
            iron: '#3A414A', glow: '#FF9E2C'
        },
        desert_sandstone: {
            stone: '#C9A878', stoneDark: '#9A784E', stoneLight: '#DFC499',
            earth: '#B58D5D', moss: '#6E8F4E', mossDeep: '#506B3A',
            iron: '#4B433C', glow: '#FF9E2C'
        },
        obsidian_crypt: {
            stone: '#4F5562', stoneDark: '#363B46', stoneLight: '#6B7282',
            earth: '#3F424A', moss: '#3B7864', mossDeep: '#285449',
            iron: '#2C313A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (ruinWidth + 1.1) * S,
        plinthH: 0.22 * S,
        plinthD: 4.1 * S,
        deckW: (ruinWidth + 0.66) * S,
        deckH: 0.14 * S,
        deckD: 3.66 * S,
        deckTopY: (0.22 + 0.14 - 0.015) * S,
        wallSpanW: ruinWidth * S,
        bastionW: 1.08 * S,
        bastionH: 2.55 * S,
        bastionD: 1.08 * S,
        rearWallH: 1.82 * S,
        rearWallD: 0.46 * S,
        archSpanX: ruinWidth * 0.34 * S,
        archPierW: 0.56 * S,
        archPierH: 1.88 * S,
        archPierD: 0.56 * S,
        archZ: 0.58 * S,
        rCol: 0.24 * S,
        colH: 1.38 * S,
        rBowl: 0.30 * S,
        wallTaper: roleProfile.wallTaper || 0.92
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_ruin_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
    });
    const matStoneLight = makeMat('mat_ruin_stone_light', 'secondary_trim', {
        color: pal.stoneLight, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matEarth = makeMat('mat_ruin_earth', 'primary_surface', {
        color: pal.earth, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02
    });
    const matMossDeep = makeMat('mat_ruin_moss_deep', 'secondary_trim', {
        color: pal.mossDeep, roughness: 0.80, metalness: 0.02
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_ruin_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_ruin_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark, primaryColor: '#D4A24C', accentColor: pal.stoneLight
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.14 });

    const runeDecalMat = makeCanvasDecal('mat_ruin_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.30, h * 0.36);
        ctx2d.lineTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.70, h * 0.36);
        ctx2d.moveTo(w * 0.32, h * 0.64);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.36, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_stone_dark) matByName.mat_ruin_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_ruin_stone_light) matByName.mat_ruin_stone_light.color.set(p.stoneLight);
        if (matByName.mat_ruin_earth) matByName.mat_ruin_earth.color.set(p.earth);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_moss_deep) matByName.mat_ruin_moss_deep.color.set(p.mossDeep);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_ember_glow) {
            matByName.mat_ruin_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_ember_glow, g, 0.28);
            setNightEmissive(matByName.mat_ruin_ember_glow, g, 1.55);
        }
        if (matByName.mat_ruin_rune_decal) {
            setDayEmissive(matByName.mat_ruin_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_ruin_rune_decal, g, 1.35);
        }
    });

    // 1. Stepped Plinth & Cracked Flagstone Deck
    const plinth = markNamedPart(makeMesh(
        'ruin_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const flagDeck = markNamedPart(makeMesh(
        'ruin_flagstone_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)),
        matStoneDark
    ));
    flagDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, -0.04 * S);
    animGroup.add(flagDeck);

    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.06 * S, 0.52 * S, 0.022 * S, 1, 2.5));
    const slabSpecs = [
        [0, 1.36 * S, 0.03, 0.96],
        [-0.58 * S, 1.12 * S, -0.04, 0.88],
        [0.62 * S, 1.18 * S, 0.05, 0.90],
        [-0.12 * S, 0.22 * S, -0.02, 1.05]
    ];
    for (let i = 0; i < slabSpecs.length; i++) {
        const [sx, sz, rotY, sc] = slabSpecs[i];
        const slab = makeMesh(`ruin_flagstone_${i + 1}`, slabGeo, i % 2 === 0 ? matStone : matStoneLight);
        slab.scale.set(sc, 1, sc);
        slab.position.set(sx, L.deckTopY + 0.018 * S, sz);
        slab.rotation.set((rand() - 0.5) * 0.04, rotY, (rand() - 0.5) * 0.04);
        animGroup.add(slab);
    }
    slabGeo.dispose();

    // 2. Left Corner Bastion & Stepped Crumbled Crown (Hero Asymmetric Anchor)
    const wallGroup = new THREE.Group();
    wallGroup.name = 'ruin_wall_assembly';
    animGroup.add(wallGroup);

    const bastionX = -L.wallSpanW * 0.36;
    const bastionZ = -0.95 * S;
    const baseY = L.deckTopY - 0.02 * S;

    const bastionPlinth = makeMesh(
        'bastion_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW + 0.18 * S, 0.36 * S, L.bastionD + 0.18 * S, 0.05 * S, 2, 2.45)),
        matStoneDark
    );
    bastionPlinth.position.set(bastionX, baseY + 0.18 * S, bastionZ);
    wallGroup.add(bastionPlinth);

    const bastionBody = markNamedPart(makeMesh(
        'ruin_corner_bastion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.06 * S, 2, 2.45, L.wallTaper)),
        matStone
    ));
    bastionBody.position.set(bastionX, baseY + L.bastionH * 0.5, bastionZ);
    wallGroup.add(bastionBody);

    // Chunky 1.8x corner quoins on front & back edges of bastion
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.28 * S, 0.03 * S, 1, 2.5));
    const quoinYList = [0.58 * S, 1.12 * S, 1.66 * S];
    for (let qi = 0; qi < quoinYList.length; qi++) {
        const qy = baseY + quoinYList[qi];
        const tFrac = 1 - (1 - L.wallTaper) * (quoinYList[qi] / L.bastionH);
        const qx = bastionX - L.bastionW * 0.44 * tFrac;
        for (const [si, szSign] of [[-1, -1], [1, 1]]) {
            const qz = bastionZ + szSign * L.bastionD * 0.44 * tFrac;
            const qm = makeMesh(`bastion_quoin_${qi + 1}_${si > 0 ? 'f' : 'b'}`, quoinGeo, qi % 2 === 0 ? matStoneLight : matStoneDark);
            qm.position.set(qx, qy, qz);
            qm.rotation.y = (rand() - 0.5) * 0.05;
            wallGroup.add(qm);
        }
    }
    quoinGeo.dispose();

    // Jagged crumbled crown blocks atop bastion
    const crownTopY = baseY + L.bastionH - 0.04 * S;
    const crownSpecs = [
        [-0.24 * S, -0.22 * S, 0.46 * S, 0.44 * S, 0.46 * S, 0.05],
        [0.24 * S, -0.24 * S, 0.42 * S, 0.28 * S, 0.42 * S, -0.06],
        [-0.22 * S, 0.24 * S, 0.44 * S, 0.34 * S, 0.40 * S, 0.04],
        [0.22 * S, 0.22 * S, 0.38 * S, 0.18 * S, 0.38 * S, -0.05],
        [-0.08 * S, -0.04 * S, 0.40 * S, 0.56 * S, 0.36 * S, 0.03]
    ];
    for (let ci = 0; ci < crownSpecs.length; ci++) {
        const [dx, dz, bw, bh, bd, tilt] = crownSpecs[ci];
        const cBlock = makeMesh(
            `bastion_crown_block_${ci + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, bd, 0.04 * S, 2, 2.45)),
            ci % 2 === 0 ? matStone : matStoneLight
        );
        cBlock.position.set(bastionX + dx, crownTopY + bh * 0.5, bastionZ + dz);
        cBlock.rotation.set(tilt * 0.5, tilt, -tilt * 0.4);
        wallGroup.add(cBlock);
    }

    // 3. Rear Stepped Curtain Wall + Inner Recessed Niche + Back-3/4 Buttresses
    const rearLeftW = L.wallSpanW * 0.42;
    const rearLeftX = bastionX + L.bastionW * 0.44 + rearLeftW * 0.5;
    const rearWallLeft = markNamedPart(makeMesh(
        'ruin_rear_wall_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(rearLeftW, L.rearWallH, L.rearWallD, 0.05 * S, 2, 2.45, 0.94)),
        matStone
    ));
    rearWallLeft.position.set(rearLeftX, baseY + L.rearWallH * 0.5, bastionZ - 0.14 * S);
    wallGroup.add(rearWallLeft);

    const rearRightW = L.wallSpanW * 0.26;
    const rearRightH = L.rearWallH * 0.62;
    const rearRightX = rearLeftX + rearLeftW * 0.48 + rearRightW * 0.48;
    const rearWallRight = makeMesh(
        'ruin_rear_wall_low',
        bakeConvexEdgeHighlight(makeRoundedBox(rearRightW, rearRightH, L.rearWallD - 0.02 * S, 0.05 * S, 2, 2.45, 0.95)),
        matStoneDark
    );
    rearWallRight.position.set(rearRightX, baseY + rearRightH * 0.5, bastionZ - 0.14 * S);
    wallGroup.add(rearWallRight);

    // Recessed sanctuary niche on inner (+Z) face of rear wall
    const wallNiche = markNamedPart(makeMesh(
        'ruin_wall_niche',
        makeRecessedPanel(0.74 * S, 1.02 * S, 0.20 * S, 0.09 * S, 0.12 * S, 0.02 * S),
        matStoneLight
    ));
    mountOnBounds(wallNiche, rearWallLeft, '+z', 0.02 * S, [0, 0.06 * S, 0], wallGroup);

    // Rear exterior buttresses (-Z face detail for back_34 view)
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 1.24 * S, 0.36 * S, 0.04 * S, 2, 2.45, 0.72));
    for (const [bi, bx] of [[1, rearLeftX - rearLeftW * 0.28], [2, rearLeftX + rearLeftW * 0.28]]) {
        const bt = makeMesh(`ruin_rear_buttress_${bi}`, buttressGeo, matStoneDark);
        bt.position.set(bx, baseY + 0.62 * S, bastionZ - 0.14 * S - L.rearWallD * 0.5 - 0.12 * S);
        wallGroup.add(bt);
    }
    buttressGeo.dispose();

    // Jagged top masonry stones along rear wall
    const topStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.38 * S, 0.035 * S, 1, 2.5));
    for (let ti = 0; ti < 3; ti++) {
        const ts = makeMesh(`rear_wall_capstone_${ti + 1}`, topStoneGeo, ti === 1 ? matStoneLight : matStone);
        ts.position.set(rearLeftX - rearLeftW * 0.30 + ti * (rearLeftW * 0.30), baseY + L.rearWallH + 0.09 * S - ti * 0.05 * S, bastionZ - 0.14 * S);
        ts.rotation.z = (rand() - 0.5) * 0.10;
        wallGroup.add(ts);
    }
    topStoneGeo.dispose();

    // 4. Right Standing Broken Column & Fallen Column Drum
    const colX = L.wallSpanW * 0.36;
    const colZ = -0.35 * S;
    const colPlinth = makeMesh(
        'ruin_col_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.22 * S, 0.68 * S, 0.04 * S, 2, 2.45)),
        matStoneDark
    );
    colPlinth.position.set(colX, baseY + 0.11 * S, colZ);
    wallGroup.add(colPlinth);

    const colLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rCol * 1.16, 0],
        [L.rCol * 1.16, 0.10 * S],
        [L.rCol * 0.98, 0.16 * S],
        [L.rCol * 0.92, L.colH * 0.86],
        [L.rCol * 0.86, L.colH],
        [0, L.colH]
    ], 10);
    const colShaft = markNamedPart(makeMesh('ruin_standing_column', colLatheGeo, matStoneLight));
    colShaft.position.set(colX, baseY + 0.20 * S, colZ);
    wallGroup.add(colShaft);

    const colBreakCap = makeMesh(
        'ruin_column_fracture',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCol * 0.86, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 }))),
        matStone
    );
    colBreakCap.position.set(colX, baseY + 0.20 * S + L.colH - 0.02 * S, colZ);
    wallGroup.add(colBreakCap);

    // Fallen column drum resting horizontally on flagstone deck
    const drumLen = 0.92 * S;
    const fallenDrumGeo = makeLatheProfile([
        [0, -drumLen * 0.5],
        [L.rCol * 0.92, -drumLen * 0.5],
        [L.rCol * 0.96, 0],
        [L.rCol * 0.90, drumLen * 0.5],
        [0, drumLen * 0.5]
    ], 10);
    const fallenDrum = markNamedPart(makeMesh('ruin_fallen_column_drum', fallenDrumGeo, matStoneLight));
    fallenDrum.position.set(colX - 0.36 * S, L.deckTopY + L.rCol * 0.78, colZ + 0.88 * S);
    fallenDrum.rotation.set(0, 0.52, Math.PI * 0.5);
    animGroup.add(fallenDrum);

    // 5. Structure Knob 1: Collapsed Stone Archway + Heraldic Keystone
    if (hasCollapsedArch) {
        const archGroup = new THREE.Group();
        archGroup.name = 'ruin_collapsed_arch';
        animGroup.add(archGroup);

        for (const sgn of [-1, 1]) {
            const px = sgn * L.archSpanX;
            const pierH = sgn < 0 ? L.archPierH : L.archPierH * 0.78;
            const pCollar = makeMesh(
                `arch_pier_base_${sgn < 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.archPierW + 0.14 * S, 0.22 * S, L.archPierD + 0.14 * S, 0.035 * S, 2, 2.45)),
                matStoneDark
            );
            pCollar.position.set(px, baseY + 0.11 * S, L.archZ);
            archGroup.add(pCollar);

            const pier = markNamedPart(makeMesh(
                `arch_pier_${sgn < 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.archPierW, pierH, L.archPierD, 0.045 * S, 2, 2.45, 0.94)),
                matStone
            ));
            pier.position.set(px, baseY + pierH * 0.5, L.archZ);
            archGroup.add(pier);

            const cap = makeMesh(
                `arch_impost_cap_${sgn < 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.archPierW + 0.12 * S, 0.16 * S, L.archPierD + 0.12 * S, 0.03 * S, 2, 2.45)),
                matStoneLight
            );
            cap.position.set(px, baseY + pierH + 0.04 * S, L.archZ);
            archGroup.add(cap);
        }

        // Curved arch voussoirs rising from left pier past apex and breaking jaggedly
        const archCenterY = baseY + L.archPierH + 0.06 * S;
        const rArch = L.archSpanX;
        const voussoirAngles = [Math.PI * 0.95, Math.PI * 0.81, Math.PI * 0.67, Math.PI * 0.53, Math.PI * 0.39];
        for (let vi = 0; vi < voussoirAngles.length; vi++) {
            const ang = voussoirAngles[vi];
            const isKeystone = vi === 3;
            const vw = (isKeystone ? 0.44 : 0.38) * S;
            const vh = (isKeystone ? 0.52 : 0.42) * S;
            const vd = (isKeystone ? L.archPierD + 0.06 * S : L.archPierD - 0.02 * S);
            const vMesh = makeMesh(
                isKeystone ? 'arch_keystone_block' : `arch_voussoir_${vi + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(vw, vh, vd, 0.035 * S, 2, 2.45)),
                isKeystone ? matStoneLight : (vi % 2 === 0 ? matStone : matStoneDark)
            );
            vMesh.position.set(Math.cos(ang) * rArch, archCenterY + Math.sin(ang) * (rArch * 0.82), L.archZ);
            vMesh.rotation.z = ang - Math.PI * 0.5;
            archGroup.add(vMesh);

            if (isKeystone) {
                mountSurfaceDecal('arch_heraldic_crest', vMesh, crestDecalMat, [0.32 * S, 0.32 * S], {
                    face: '+z', surfaceOffset: 0.006 * S, parent: vMesh
                });
            }
        }

        // Broken lower stub on right arch pier
        const rStub = makeMesh(
            'arch_right_stub_voussoir',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, L.archPierD - 0.04 * S, 0.035 * S, 2, 2.45)),
            matStoneDark
        );
        rStub.position.set(L.archSpanX - 0.08 * S, baseY + L.archPierH * 0.78 + 0.24 * S, L.archZ);
        rStub.rotation.z = 0.26;
        archGroup.add(rStub);

        // Fallen arch block resting near right pier base
        const fallenArchBlock = makeMesh(
            'arch_fallen_voussoir',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.32 * S, 0.44 * S, 0.035 * S, 2, 2.45)),
            matStone
        );
        fallenArchBlock.position.set(L.archSpanX - 0.48 * S, L.deckTopY + 0.14 * S, L.archZ + 0.46 * S);
        fallenArchBlock.rotation.set(0.14, 0.62, -0.22);
        archGroup.add(fallenArchBlock);
    }

    // 6. Structure Knob 2: Asymmetric Runic Monolith & Wrought-Iron Ember Brazier
    if (hasRunicBrazier) {
        const brazierX = -L.wallSpanW * 0.24;
        const brazierZ = 1.18 * S;
        const pedH = 0.24 * S;

        const brazierPed = makeMesh(
            'ruin_brazier_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, pedH, 0.64 * S, 0.04 * S, 2, 2.45)),
            matStoneDark
        );
        brazierPed.position.set(brazierX, baseY + pedH * 0.5, brazierZ);
        animGroup.add(brazierPed);

        const bowlY = baseY + pedH + 0.46 * S;
        const bowlGeo = makeLatheProfile([
            [0, -0.10 * S],
            [L.rBowl * 0.56, -0.10 * S],
            [L.rBowl * 1.04, 0.08 * S],
            [L.rBowl * 1.12, 0.14 * S],
            [L.rBowl * 0.90, 0.14 * S],
            [L.rBowl * 0.68, 0.02 * S],
            [0, 0.02 * S]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('ruin_iron_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(brazierX, bowlY, brazierZ);
        animGroup.add(brazierBowl);

        for (let li = 0; li < 3; li++) {
            const ang = (li / 3) * Math.PI * 2 + 0.35;
            const pFoot = [brazierX + Math.cos(ang) * 0.22 * S, baseY + pedH - 0.01 * S, brazierZ + Math.sin(ang) * 0.22 * S];
            const pRim = [brazierX + Math.cos(ang) * L.rBowl * 0.88, bowlY + 0.02 * S, brazierZ + Math.sin(ang) * L.rBowl * 0.88];
            makeStrutBetween(`brazier_tripod_leg_${li + 1}`, pFoot, pRim, 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBowl * 0.62, {
            wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0
        })));
        const emberCore = markNamedPart(makeMesh('ruin_brazier_embers', emberGeo, matGlow, false));
        emberCore.position.set(brazierX, bowlY + 0.09 * S, brazierZ);
        animGroup.add(emberCore);

        // Runic monolith tablet in courtyard rear-center-right (strictly inside plinth)
        const steleX = rearLeftX + 0.32 * S;
        const steleZ = 0.04 * S;
        const stele = markNamedPart(makeMesh(
            'ruin_rune_monolith',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 1.18 * S, 0.24 * S, 0.045 * S, 2, 2.45, 0.86)),
            matStoneDark
        ));
        stele.position.set(steleX, baseY + 0.59 * S, steleZ);
        stele.rotation.y = -0.22;
        animGroup.add(stele);

        const runeFrame = makeMesh(
            'ruin_rune_frame',
            makeRecessedPanel(0.40 * S, 0.54 * S, 0.08 * S, 0.045 * S, 0.04 * S, 0.012 * S),
            matStoneLight
        );
        mountOnBounds(runeFrame, stele, '+z', 0.015 * S, [0, 0.08 * S, 0], stele);
        mountSurfaceDecal('ruin_monolith_glyph', runeFrame, runeDecalMat, [0.28 * S, 0.40 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: runeFrame
        });
    }

    // 7. Eroded Hero Boulder, Rubble Scatter, Cloud-Puff Moss & Draped Vines
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * S, 0], r: 0.38 * S },
        { op: 'add', pos: [-0.24 * S, 0.18 * S, 0.14 * S], r: 0.26 * S },
        { op: 'add', pos: [0.22 * S, 0.20 * S, -0.10 * S], r: 0.24 * S },
        { op: 'sub', pos: [0.06 * S, 0.44 * S, 0.22 * S], r: 0.16 * S }
    ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.025 * S })));
    const heroBoulder = markNamedPart(makeMesh('ruin_eroded_boulder', boulderGeo, matStoneDark));
    heroBoulder.position.set(bastionX - 0.52 * S, L.plinthH - 0.04 * S, bastionZ + 0.72 * S);
    animGroup.add(heroBoulder);

    const rubbleSpecs = [
        [-1.15 * S, 0.32 * S, 0.24 * S, 0.16 * S, 0.20 * S],
        [-0.78 * S, 1.48 * S, 0.22 * S, 0.14 * S, 0.18 * S],
        [1.18 * S, 1.32 * S, 0.26 * S, 0.15 * S, 0.22 * S],
        [0.88 * S, -1.32 * S, 0.28 * S, 0.18 * S, 0.24 * S],
        [-0.18 * S, -1.48 * S, 0.24 * S, 0.15 * S, 0.20 * S],
        [0.42 * S, 0.28 * S, 0.18 * S, 0.12 * S, 0.16 * S]
    ];
    for (let ri = 0; ri < rubbleSpecs.length; ri++) {
        const [rx, rz, rw, rh, rd] = rubbleSpecs[ri];
        const clampedX = Math.max(-L.deckW * 0.46, Math.min(L.deckW * 0.46, rx));
        const clampedZ = Math.max(-L.deckD * 0.46, Math.min(L.deckD * 0.46, rz));
        const rb = makeMesh(
            `ruin_rubble_${ri + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rw, rh, rd, 0.03 * S, 1, 2.5)),
            ri % 2 === 0 ? matStone : matStoneLight
        );
        rb.position.set(clampedX, L.deckTopY + rh * 0.42, clampedZ);
        rb.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
        animGroup.add(rb);
    }

    // Plump cloud-puff vinyl moss & shrub clumps
    const mossSpecs = [
        [bastionX - 0.12 * S, crownTopY + 0.18 * S, bastionZ + 0.30 * S, 0.26 * S, 1.25, 0.72, 1.05, false],
        [bastionX + 0.34 * S, baseY + 0.16 * S, bastionZ + 0.56 * S, 0.28 * S, 1.30, 0.78, 1.10, true],
        [rearLeftX - 0.28 * S, baseY + L.rearWallH + 0.06 * S, bastionZ - 0.10 * S, 0.24 * S, 1.35, 0.68, 0.95, false],
        [rearRightX + 0.18 * S, baseY + rearRightH + 0.04 * S, bastionZ - 0.12 * S, 0.22 * S, 1.20, 0.72, 1.00, true],
        [colX + 0.28 * S, L.deckTopY + 0.16 * S, colZ - 0.26 * S, 0.26 * S, 1.15, 0.82, 1.15, false],
        [-L.deckW * 0.38, L.deckTopY + 0.15 * S, 1.24 * S, 0.25 * S, 1.25, 0.76, 1.10, true]
    ];
    for (let mi = 0; mi < mossSpecs.length; mi++) {
        const [mx, my, mz, rM, sx, sy, sz, isDeep] = mossSpecs[mi];
        const mGeo = makeSmoothBlob(rM, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 21 + mi * 7 });
        const mMesh = makeMesh(`ruin_moss_clump_${mi + 1}`, mGeo, isDeep ? matMossDeep : matMoss);
        mMesh.position.set(mx, my, mz);
        animGroup.add(mMesh);
    }

    // Draped ivy vines cascading down the left bastion front & side
    const vineFrontGeo = makeTaperedTube([
        [bastionX + 0.06 * S, crownTopY + 0.10 * S, bastionZ + L.bastionD * 0.48],
        [bastionX + 0.14 * S, crownTopY - 0.55 * S, bastionZ + L.bastionD * 0.51],
        [bastionX + 0.02 * S, crownTopY - 1.25 * S, bastionZ + L.bastionD * 0.52],
        [bastionX + 0.12 * S, crownTopY - 1.82 * S, bastionZ + L.bastionD * 0.53]
    ], [0.055 * S, 0.046 * S, 0.036 * S, 0.018 * S], 12, 6);
    animGroup.add(makeMesh('ruin_vine_front', vineFrontGeo, matMossDeep));

    const vineBackGeo = makeTaperedTube([
        [bastionX - L.bastionW * 0.48, crownTopY + 0.05 * S, bastionZ - 0.10 * S],
        [bastionX - L.bastionW * 0.51, crownTopY - 0.62 * S, bastionZ + 0.04 * S],
        [bastionX - L.bastionW * 0.52, crownTopY - 1.36 * S, bastionZ - 0.06 * S]
    ], [0.050 * S, 0.040 * S, 0.018 * S], 10, 6);
    animGroup.add(makeMesh('ruin_vine_side', vineBackGeo, matMoss));

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.plinthD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [bastionX, crownTopY + 0.52 * S, bastionZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0.08 * S, L.deckTopY, -0.05 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_ruin_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallGroup, { name: 'col_ruin_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });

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