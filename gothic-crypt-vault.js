// Asset: gothic_crypt_vault | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama (articulated double iron vault gates)
// Massing: Stepped plinth + tapered ashlar vault + flared slate roof + recessed crypt alcove + asymmetric bell spire

export const meta = {
    id: 'gothic_crypt_vault',
    name: 'Gothic Crypt Vault',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'openable_gates', 'equippable_sockets'],
    sceneTags: ['building', 'crypt', 'vault', 'gothic', 'mausoleum', 'victorian_gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_slate', options: ['obsidian_slate', 'mossy_limestone', 'crimson_cathedral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasBellSpireAndBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Crypt Vault',
            values: { colorway: 'obsidian_slate', accentColor: '', footprintWidth: 4.2, hasBellSpireAndBraziers: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Tomb',
            values: { colorway: 'mossy_limestone', accentColor: '', footprintWidth: 3.6, hasBellSpireAndBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cathedral Vault',
            values: { colorway: 'crimson_cathedral', accentColor: '', footprintWidth: 4.8, hasBellSpireAndBraziers: true, openAmount: 0.35, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Open Crypt',
            values: { colorway: 'obsidian_slate', accentColor: '#00E5FF', footprintWidth: 4.5, hasBellSpireAndBraziers: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sealed Mausoleum',
            values: { colorway: 'crimson_cathedral', accentColor: '#FF9E2C', footprintWidth: 4.5, hasBellSpireAndBraziers: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_iron_lantern_post', 'ornate_stone_sarcophagus', 'victorian_cemetery_gate', 'gargoyle_rooftop_perch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_slate', 'mossy_limestone', 'crimson_cathedral'], 'obsidian_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasBellSpireAndBraziers = options.hasBellSpireAndBraziers !== undefined ? Boolean(options.hasBellSpireAndBraziers) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasBellSpireAndBraziers, openAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_slate: {
            stone: '#5D6572', trim: '#848C99', roof: '#2F3A4D', iron: '#2E343D',
            brass: '#C99A48', wood: '#4D3525', moss: '#477A4A', glow: '#FF9E2C'
        },
        mossy_limestone: {
            stone: '#7B827B', trim: '#A3A89E', roof: '#3B4F4C', iron: '#363C42',
            brass: '#B89652', wood: '#5A412C', moss: '#528F46', glow: '#78F0A8'
        },
        crimson_cathedral: {
            stone: '#5B5560', trim: '#8A818E', roof: '#6A2A38', iron: '#2C2F38',
            brass: '#D4A24C', wood: '#4B2B22', moss: '#4C6B42', glow: '#FF7043'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.24 * S,
        plinthD: 4.75 * S,
        deckW: (footprintWidth + 0.65) * S,
        deckH: 0.14 * S,
        deckD: 4.25 * S,
        wallW: footprintWidth * S,
        wallH: 2.72 * S,
        wallD: 3.55 * S,
        wallTaper: roleProfile.wallTaper || 0.93,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 4.35 * S,
        pitchH: 2.15 * S,
        roofThick: 0.16 * S,
        roofSag: 0.11 * S,
        portalW: 1.62 * S,
        portalH: 2.12 * S,
        portalD: 0.42 * S,
        portalRecess: 0.30 * S,
        gateClearW: 1.24 * S,
        gateClearH: 1.78 * S,
        openRad: openAmount * (Math.PI * 0.56)
    });

    const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_crypt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matRoof = makeMat('mat_crypt_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_crypt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matMoss = makeMat('mat_crypt_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_crypt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_crypt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_crypt_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
        if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
        if (matByName.mat_crypt_roof) matByName.mat_crypt_roof.color.set(p.roof);
        if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
        if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
        if (matByName.mat_crypt_wood) matByName.mat_crypt_wood.color.set(p.wood);
        if (matByName.mat_crypt_moss) matByName.mat_crypt_moss.color.set(p.moss);
        if (matByName.mat_crypt_glow) {
            matByName.mat_crypt_glow.color.set(g);
            setDayEmissive(matByName.mat_crypt_glow, g, 0.22);
            setNightEmissive(matByName.mat_crypt_glow, g, 1.45);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Entry Steps
    const plinth = markNamedPart(makeMesh('crypt_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthDeck = markNamedPart(makeMesh('crypt_plinth_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45), matTrim));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthDeck);

    const step1 = makeMesh('crypt_entry_step_low', makeRoundedBox(1.92 * S, 0.13 * S, 0.56 * S, 0.03 * S, 2, 2.5), matTrim);
    step1.position.set(0, L.plinthH + 0.05 * S, L.deckD * 0.5 + 0.06 * S);
    const step2 = makeMesh('crypt_entry_step_high', makeRoundedBox(1.68 * S, 0.14 * S, 0.36 * S, 0.025 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthH + L.deckH + 0.04 * S, L.wallD * 0.5 + 0.16 * S);
    animGroup.add(step1, step2);

    // 2. Tapered Ashlar Crypt Body, Dado Collar & Cornice
    const wallBaseY = L.plinthH + L.deckH - 0.03 * S;
    const wallMesh = markNamedPart(makeMesh('crypt_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matStone));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('crypt_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.54 * S, L.wallD + 0.14 * S, 0.05 * S, 2, 2.5), matTrim);
    dadoMesh.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(dadoMesh);

    const wallTopW = L.wallW * L.wallTaper;
    const wallTopD = L.wallD * L.wallTaper;
    const corniceMesh = makeMesh('crypt_eaves_cornice', bakeConvexEdgeHighlight(makeRoundedBox(wallTopW + 0.26 * S, 0.20 * S, wallTopD + 0.26 * S, 0.04 * S, 2, 2.5)), matTrim);
    corniceMesh.position.set(0, wallBaseY + L.wallH - 0.06 * S, 0);
    animGroup.add(corniceMesh);

    // 3. Gothic Corner & Mid-Wall Buttresses with Stepped Pinnacles
    const buttLowGeo = makeRoundedBox(0.36 * S, 1.48 * S, 0.38 * S, 0.04 * S, 2, 2.5, 0.90);
    const buttHighGeo = makeRoundedBox(0.28 * S, 1.38 * S, 0.28 * S, 0.035 * S, 2, 2.5, 0.86);
    const pinnacleGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.12 * S], [0.05 * S, 0.42 * S], [0, 0.56 * S]], 6);
    const buttressCoords = [
        ['fl', L.wallW * 0.49, L.wallD * 0.49],
        ['fr', -L.wallW * 0.49, L.wallD * 0.49],
        ['bl', L.wallW * 0.49, -L.wallD * 0.49],
        ['br', -L.wallW * 0.49, -L.wallD * 0.49],
        ['ml', L.wallW * 0.50, 0],
        ['mr', -L.wallW * 0.50, 0]
    ];
    for (const [tag, bx, bz] of buttressCoords) {
        const bLow = makeMesh(`crypt_buttress_low_${tag}`, buttLowGeo, matTrim);
        bLow.position.set(bx, wallBaseY + 0.72 * S, bz);
        const bHigh = makeMesh(`crypt_buttress_high_${tag}`, buttHighGeo, matStone);
        bHigh.position.set(bx * 0.985, wallBaseY + 2.02 * S, bz * 0.985);
        const pin = makeMesh(`crypt_pinnacle_${tag}`, pinnacleGeo, matTrim);
        pin.position.set(bx * 0.985, wallBaseY + 2.68 * S, bz * 0.985);
        animGroup.add(bLow, bHigh, pin);
    }
    buttLowGeo.dispose(); buttHighGeo.dispose(); pinnacleGeo.dispose();

    // 4. Steep Flared Gothic Slate Roof, Gable Walls & Wrought-Iron Ridge Cresting
    const roofBaseY = wallBaseY + L.wallH - 0.04 * S;
    const roofMesh = markNamedPart(makeMesh('crypt_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('crypt_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const crestRail = makeMesh('crypt_ridge_iron_rail', makeRoundedBox(L.roofW - 0.18 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.6), matIron);
    crestRail.position.set(0, roofBaseY + L.pitchH + 0.22 * S, 0);
    animGroup.add(crestRail);

    const finialGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.04 * S, 0.12 * S], [0.07 * S, 0.22 * S], [0.025 * S, 0.34 * S], [0, 0.44 * S]], 6);
    for (let i = 0; i < 5; i++) {
        const fx = -L.roofW * 0.40 + (i / 4) * (L.roofW * 0.80);
        const fin = makeMesh(`crypt_ridge_finial_${i + 1}`, finialGeo, matIron);
        fin.position.set(fx, roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = wallTopD * 0.49;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(wallTopW * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`crypt_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        g.position.set(sgn * (wallTopW * 0.46), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 5. Recessed Vault Portal Vestibule, Pointed Gothic Pediment & Inner Reliquary
    const portalCenterY = wallBaseY + L.portalH * 0.5 + 0.06 * S;
    const portalZ = L.wallD * 0.5 + 0.06 * S;
    const portalFrame = markNamedPart(makeMesh('crypt_portal_vestibule', makeRecessedPanel(L.portalW, L.portalH, L.portalD, 0.19 * S, L.portalRecess, 0.025 * S), matTrim));
    portalFrame.position.set(0, portalCenterY, portalZ);
    portalFrame.userData.aoOccluder = false;
    animGroup.add(portalFrame);

    const innerAltar = makeMesh('crypt_inner_altar', makeRoundedBox(0.84 * S, 0.58 * S, 0.22 * S, 0.03 * S, 2, 2.5), matStone);
    innerAltar.position.set(0, wallBaseY + 0.36 * S, portalZ - 0.02 * S);
    const innerUrn = makeMesh('crypt_inner_urn', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.07 * S, 0.08 * S], [0.13 * S, 0.22 * S], [0.08 * S, 0.34 * S], [0.10 * S, 0.40 * S], [0, 0.44 * S]], 10), matBrass);
    innerUrn.position.set(0, wallBaseY + 0.64 * S, portalZ - 0.02 * S);
    animGroup.add(innerAltar, innerUrn);

    const pedimentPts = [
        [-L.portalW * 0.62, 0],
        [L.portalW * 0.62, 0],
        [L.portalW * 0.56, 0.16 * S],
        [0, 0.96 * S],
        [-L.portalW * 0.56, 0.16 * S]
    ];
    const pedimentMesh = markNamedPart(makeMesh('crypt_portal_pediment', makeBeveledExtrude(pedimentPts, 0.46 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S }), matTrim));
    pedimentMesh.position.set(0, wallBaseY + L.portalH + 0.02 * S, portalZ - 0.04 * S);
    animGroup.add(pedimentMesh);

    const crossVert = makeMesh('crypt_portal_cross_v', makeRoundedBox(0.08 * S, 0.52 * S, 0.08 * S, 0.015 * S, 1, 2.6), matIron);
    crossVert.position.set(0, wallBaseY + L.portalH + 1.18 * S, portalZ + 0.08 * S);
    const crossHoriz = makeMesh('crypt_portal_cross_h', makeRoundedBox(0.32 * S, 0.08 * S, 0.09 * S, 0.015 * S, 1, 2.6), matIron);
    crossHoriz.position.set(0, wallBaseY + L.portalH + 1.28 * S, portalZ + 0.08 * S);
    animGroup.add(crossVert, crossHoriz);

    mountSurfaceDecal('crypt_portal_crest_decal', pedimentMesh, crestDecalMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, -0.06 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Articulated Double Wrought-Iron & Oak Crypt Gates (Zeroed Rest Pose + Offset Sink)
    const leafW = L.gateClearW * 0.485;
    const leafH = L.gateClearH - 0.04 * S;
    const gateZ = portalZ + L.portalD * 0.5 - 0.07 * S;
    const gateBaseY = wallBaseY + 0.25 * S;

    for (const [side, sgn, lim] of [
        ['l', 1, [0, 110]],
        ['r', -1, [-110, 0]]
    ]) {
        const doorPivot = mountPivotAtLocal(
            `door_${side}_pivot`, animGroup,
            [sgn * (L.gateClearW * 0.5), gateBaseY + leafH * 0.5, gateZ],
            { role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: lim }, defaultOpenRatio: openAmount }
        );
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, sgn * L.openRad, 0] });
        const dirIn = -sgn;

        const oakLeaf = makeMesh(`crypt_gate_oak_${side}`, makeRoundedBox(leafW, leafH, 0.06 * S, 0.015 * S, 1, 2.5), matWood);
        oakLeaf.position.set(dirIn * leafW * 0.5, 0, -0.015 * S);
        doorOffset.add(oakLeaf);

        const railTop = makeMesh(`crypt_gate_rail_top_${side}`, makeRoundedBox(leafW + 0.02 * S, 0.08 * S, 0.085 * S, 0.012 * S, 1, 2.6), matIron);
        railTop.position.set(dirIn * leafW * 0.5, leafH * 0.44, 0.005 * S);
        const railMid = makeMesh(`crypt_gate_rail_mid_${side}`, makeRoundedBox(leafW + 0.02 * S, 0.08 * S, 0.085 * S, 0.012 * S, 1, 2.6), matIron);
        railMid.position.set(dirIn * leafW * 0.5, 0, 0.005 * S);
        const railBot = makeMesh(`crypt_gate_rail_bot_${side}`, makeRoundedBox(leafW + 0.02 * S, 0.09 * S, 0.085 * S, 0.012 * S, 1, 2.6), matIron);
        railBot.position.set(dirIn * leafW * 0.5, -leafH * 0.44, 0.005 * S);
        doorOffset.add(railTop, railMid, railBot);

        for (let b = 0; b < 3; b++) {
            const bx = dirIn * (leafW * (0.20 + b * 0.30));
            const bar = makeMesh(`crypt_gate_bar_${side}_${b + 1}`, makeRoundedBox(0.042 * S, leafH - 0.06 * S, 0.048 * S, 0.01 * S, 1, 2.6), matIron);
            bar.position.set(bx, 0, 0.028 * S);
            doorOffset.add(bar);
        }

        const lockPlate = makeMesh(`crypt_gate_lock_${side}`, makeRoundedBox(0.11 * S, 0.22 * S, 0.05 * S, 0.015 * S, 1, 2.5), matBrass);
        lockPlate.position.set(dirIn * (leafW - 0.09 * S), -0.02 * S, 0.036 * S);
        doorOffset.add(lockPlate);

        for (const hy of [-leafH * 0.34, leafH * 0.34]) {
            const knuckle = makeMesh(`crypt_gate_hinge_${side}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.08 * S, 0.14 * S, 0.09 * S, 0.02 * S, 1, 2.5), matBrass);
            knuckle.position.set(0, hy, 0.01 * S);
            doorOffset.add(knuckle);
        }
    }

    // 7. Side Gothic Lancet Windows (Left & Right) + Rear Rose Window (Back-3/4 Polish)
    const lancetFrameGeo = makeRecessedPanel(0.56 * S, 1.32 * S, 0.20 * S, 0.075 * S, 0.12 * S, 0.016 * S);
    const lancetGlowGeo = makeRoundedBox(0.38 * S, 1.12 * S, 0.035 * S, 0.008 * S, 1, 2.6);
    const lancetGlassGeo = makeRoundedBox(0.40 * S, 1.14 * S, 0.02 * S, 0.005 * S, 1, 2.6);
    const lancetMullionGeo = makeRoundedBox(0.045 * S, 1.12 * S, 0.05 * S, 0.008 * S, 1, 2.6);
    const winY = wallBaseY + 1.56 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);

    let winIdx = 0;
    for (const sgn of [-1, 1]) {
        const wx = sgn * (L.wallW * 0.5 * taperAtWin + 0.04 * S);
        const ry = sgn * Math.PI * 0.5;
        for (const wz of [-0.78 * S, 0.78 * S]) {
            winIdx += 1;
            const wf = makeMesh(`crypt_lancet_frame_${winIdx}`, lancetFrameGeo, matTrim);
            wf.position.set(wx, winY, wz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(-slopeX);

            const wg = makeMesh(`crypt_lancet_glow_${winIdx}`, lancetGlowGeo, matGlow, false);
            wg.position.set(wx + sgn * 0.01 * S, winY, wz);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(-slopeX);

            const wgl = makeMesh(`crypt_lancet_glass_${winIdx}`, lancetGlassGeo, matGlass, false);
            wgl.position.set(wx + sgn * 0.045 * S, winY, wz);
            wgl.rotation.set(0, ry, 0);
            wgl.rotateX(-slopeX);

            const wm = makeMesh(`crypt_lancet_mullion_${winIdx}`, lancetMullionGeo, matIron);
            wm.position.set(wx + sgn * 0.055 * S, winY, wz);
            wm.rotation.set(0, ry, 0);
            wm.rotateX(-slopeX);

            animGroup.add(wf, wg, wgl, wm);
        }
    }
    lancetFrameGeo.dispose(); lancetGlowGeo.dispose(); lancetGlassGeo.dispose(); lancetMullionGeo.dispose();

    const rRose = 0.62 * S;
    const roseY = wallBaseY + 1.66 * S;
    const roseTaper = 1 - (1 - L.wallTaper) * ((roseY - wallBaseY) / L.wallH);
    const roseZ = -(L.wallD * 0.5 * roseTaper + 0.05 * S);
    const roseRimGeo = makeLatheProfile([
        [rRose * 0.74, -0.10 * S], [rRose, -0.10 * S], [rRose + 0.03 * S, 0],
        [rRose, 0.10 * S], [rRose * 0.74, 0.10 * S], [rRose * 0.74, -0.10 * S]
    ], 16);
    const roseRim = markNamedPart(makeMesh('crypt_rear_rose_rim', roseRimGeo, matTrim));
    roseRim.position.set(0, roseY, roseZ);
    roseRim.rotation.set(Math.PI * 0.5 + slopeZ, 0, 0);
    animGroup.add(roseRim);

    const roseCoreGeo = makeLatheProfile([[0, -0.02 * S], [rRose * 0.75, -0.02 * S], [rRose * 0.75, 0.02 * S], [0, 0.02 * S]], 16);
    const roseCore = makeMesh('crypt_rear_rose_glow', roseCoreGeo, matGlow, false);
    roseCore.position.set(0, roseY, roseZ + 0.015 * S);
    roseCore.rotation.set(Math.PI * 0.5 + slopeZ, 0, 0);
    animGroup.add(roseCore);

    for (let s = 0; s < 4; s++) {
        const spoke = makeMesh(`crypt_rose_spoke_${s + 1}`, makeRoundedBox(rRose * 1.48, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.6), matIron);
        spoke.position.set(0, roseY, roseZ - 0.045 * S);
        spoke.rotation.set(slopeZ, 0, (s * Math.PI) / 4);
        animGroup.add(spoke);
    }

    const rearPlaque = makeMesh('crypt_rear_tomb_plaque', makeRecessedPanel(1.24 * S, 0.64 * S, 0.16 * S, 0.09 * S, 0.08 * S, 0.016 * S), matTrim);
    rearPlaque.position.set(0, wallBaseY + 0.66 * S, -(L.wallD * 0.5 + 0.02 * S));
    rearPlaque.rotation.y = Math.PI;
    animGroup.add(rearPlaque);

    // 8. Hero Asymmetry (Bell Spire Tower, Twin Plinth Braziers & Chained Side Lantern)
    if (hasBellSpireAndBraziers) {
        const spireX = L.wallW * 0.34;
        const spireZ = -L.wallD * 0.24;
        const towerH = L.wallH + L.pitchH + 0.45 * S;
        const spireTower = markNamedPart(makeMesh('crypt_bell_tower', makeRoundedBox(0.92 * S, towerH, 0.92 * S, 0.06 * S, 2, 2.5, 0.88), matStone));
        spireTower.position.set(spireX, wallBaseY + towerH * 0.5, spireZ);
        animGroup.add(spireTower);

        const belfryDeckY = wallBaseY + towerH;
        const belfryDeck = makeMesh('crypt_belfry_deck', makeRoundedBox(1.06 * S, 0.16 * S, 1.06 * S, 0.035 * S, 2, 2.5), matTrim);
        belfryDeck.position.set(spireX, belfryDeckY + 0.04 * S, spireZ);
        animGroup.add(belfryDeck);

        const belfryH = 0.78 * S;
        const pillarGeo = makeRoundedBox(0.14 * S, belfryH, 0.14 * S, 0.02 * S, 1, 2.6);
        for (const px of [-0.34 * S, 0.34 * S]) {
            for (const pz of [-0.34 * S, 0.34 * S]) {
                const pil = makeMesh(`crypt_belfry_pillar_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
                pil.position.set(spireX + px, belfryDeckY + 0.08 * S + belfryH * 0.5, spireZ + pz);
                animGroup.add(pil);
            }
        }
        pillarGeo.dispose();

        const bellGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.19 * S, 0.08 * S], [0.14 * S, 0.28 * S],
            [0.12 * S, 0.42 * S], [0.05 * S, 0.48 * S], [0, 0.50 * S]
        ], 12);
        const bellMesh = markNamedPart(makeMesh('crypt_belfry_bell', bellGeo, matBrass));
        bellMesh.position.set(spireX, belfryDeckY + 0.24 * S, spireZ);
        animGroup.add(bellMesh);

        const spireRoofY = belfryDeckY + 0.08 * S + belfryH;
        const spireRoof = markNamedPart(makeMesh('crypt_spire_roof', makeLatheProfile([
            [0, 0], [0.74 * S, 0], [0.56 * S, 0.42 * S], [0.28 * S, 1.02 * S], [0.06 * S, 1.56 * S], [0, 1.72 * S]
        ], 4), matRoof));
        spireRoof.position.set(spireX, spireRoofY - 0.04 * S, spireZ);
        spireRoof.rotation.y = Math.PI * 0.25;
        animGroup.add(spireRoof);

        const spireCross = makeMesh('crypt_spire_finial', makeRoundedBox(0.06 * S, 0.42 * S, 0.06 * S, 0.012 * S, 1, 2.6), matIron);
        spireCross.position.set(spireX, spireRoofY + 1.78 * S, spireZ);
        animGroup.add(spireCross);

        const brazX = Math.min(L.wallW * 0.42, L.plinthW * 0.5 - 0.34 * S);
        const brazZ = Math.min(L.deckD * 0.5 - 0.28 * S, L.plinthD * 0.5 - 0.34 * S);
        const pedGeo = makeRoundedBox(0.36 * S, 0.52 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.85);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.16 * S, 0.08 * S], [0.24 * S, 0.22 * S],
            [0.21 * S, 0.26 * S], [0, 0.16 * S]
        ], 8);
        const emberGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

        for (const [bTag, sgn] of [['l', 1], ['r', -1]]) {
            const ped = makeMesh(`crypt_brazier_pedestal_${bTag}`, pedGeo, matTrim);
            ped.position.set(sgn * brazX, L.plinthH + L.deckH + 0.22 * S, brazZ);
            const bowl = makeMesh(`crypt_brazier_bowl_${bTag}`, bowlGeo, matIron);
            bowl.position.set(sgn * brazX, L.plinthH + L.deckH + 0.46 * S, brazZ);
            const ember = makeMesh(`crypt_brazier_ember_${bTag}`, emberGeo, matGlow, false);
            ember.position.set(sgn * brazX, L.plinthH + L.deckH + 0.68 * S, brazZ);
            animGroup.add(ped, bowl, ember);
        }
        pedGeo.dispose(); bowlGeo.dispose(); emberGeo.dispose();

        const lanX = -(L.wallW * 0.5 + 0.02 * S);
        const lanZ = L.wallD * 0.30;
        const lanArmY = wallBaseY + 2.18 * S;
        makeStrutBetween('crypt_lantern_arm', [lanX + 0.04 * S, lanArmY, lanZ], [lanX - 0.44 * S, lanArmY, lanZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('crypt_lantern_brace', [lanX + 0.04 * S, lanArmY - 0.34 * S, lanZ], [lanX - 0.32 * S, lanArmY, lanZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('crypt_lantern_chain', [lanX - 0.38 * S, lanArmY, lanZ], [lanX - 0.38 * S, lanArmY - 0.24 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCap = makeMesh('crypt_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.10 * S, 0.08 * S], [0, 0.14 * S]], 6), matIron);
        lanCap.position.set(lanX - 0.38 * S, lanArmY - 0.34 * S, lanZ);
        const lanCore = makeMesh('crypt_lantern_core', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.025 * S, 1, 2.5), matGlow, false);
        lanCore.position.set(lanX - 0.38 * S, lanArmY - 0.46 * S, lanZ);
        const lanBase = makeMesh('crypt_lantern_base', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX - 0.38 * S, lanArmY - 0.60 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    // 9. Grounded Vinyl Moss Clumps (Clamped Inside Plinth Bounds)
    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.15 });
    const mossSpots = [
        [1, L.wallW * 0.46, L.wallD * 0.5 + 0.14 * S],
        [2, -L.wallW * 0.44, -(L.wallD * 0.5 + 0.14 * S)],
        [3, L.wallW * 0.48, -(L.wallD * 0.36)]
    ];
    for (const [mi, mx, mz] of mossSpots) {
        const clampedX = clamp(mx, -(L.plinthW * 0.5 - 0.36 * S), L.plinthW * 0.5 - 0.36 * S, mx);
        const clampedZ = clamp(mz, -(L.plinthD * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.34 * S, mz);
        const moss = makeMesh(`crypt_moss_clump_${mi}`, mossGeo, matMoss);
        moss.position.set(clampedX, L.plinthH + 0.12 * S, clampedZ);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.deckH, L.wallD * 0.5 + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.24 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, wallBaseY + 0.66 * S, portalZ - 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider(plinth, { name: 'col_crypt_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_crypt_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_crypt_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}