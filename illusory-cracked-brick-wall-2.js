// Asset: illusory_cracked_brick_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m modular dungeon illusory brick wall with diagonal arcane fissure, recessed vestibule & hinged secret passage.

export const meta = {
    id: 'illusory_cracked_brick_wall',
    name: 'Illusory Cracked Brick Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'secret_illusion_wall', 'openable_passage', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'brick', 'cracked', 'illusory', 'secret', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_brick', options: ['ancient_brick', 'crypt_slate', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        crackDensity: { type: 'select', group: 'structure', default: 'fractured', options: ['subtle', 'fractured', 'shattered'] },
        hasArcaneSigils: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ancient Illusory Brick',
            values: { colorway: 'ancient_brick', accentColor: '', wallHeight: 3.0, crackDensity: 'fractured', hasArcaneSigils: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Hairline Crypt Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, crackDensity: 'subtle', hasArcaneSigils: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Shattered Passage',
            values: { colorway: 'ancient_brick', accentColor: '#00E5FF', wallHeight: 3.4, crackDensity: 'shattered', hasArcaneSigils: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Breach Night',
            values: { colorway: 'crypt_slate', accentColor: '#00E5FF', wallHeight: 3.0, crackDensity: 'shattered', hasArcaneSigils: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Catacomb Secret',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, crackDensity: 'fractured', hasArcaneSigils: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_secret_lever_plinth', 'dungeon_stone_corridor_wall', 'dungeon_iron_portcullis_gate', 'dungeon_arcane_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_brick', 'crypt_slate', 'mossy_catacomb'], 'ancient_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const crackDensity = pick(options.crackDensity, ['subtle', 'fractured', 'shattered'], 'fractured');
    const hasArcaneSigils = options.hasArcaneSigils !== undefined ? Boolean(options.hasArcaneSigils) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, crackDensity, hasArcaneSigils, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ancient_brick: { brick: '#8C5342', brickAlt: '#764336', trim: '#5B5F6B', mortar: '#3B3638', wood: '#5E3D24', iron: '#343A44', arcane: '#00E5FF' },
        crypt_slate: { brick: '#68717E', brickAlt: '#555E6B', trim: '#464D59', mortar: '#2D323A', wood: '#4E3624', iron: '#2F353F', arcane: '#00E5FF' },
        mossy_catacomb: { brick: '#6B6756', brickAlt: '#566452', trim: '#48544B', mortar: '#2E3630', wood: '#4A3727', iron: '#2D333A', arcane: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_brick;
    const arcaneHex = resolveHex(accentColor, pal.arcane);

    const passageW = 1.12;
    const passageH = 2.04;
    const corniceH = 0.22;
    const crackTier = crackDensity === 'shattered' ? 2 : (crackDensity === 'fractured' ? 1 : 0);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH,
        corniceMainH: corniceH - 0.032,
        copingH: 0.032,
        passageW,
        passageH,
        sidePierW: (2.0 - passageW) * 0.5,
        headerH: wallHeight - corniceH - passageH,
        leafW: passageW - 0.04,
        leafH: passageH - 0.03,
        leafD: 0.11,
        crackTier,
        hasArcaneSigils
    });

    const matBrick = makeMat('mat_wall_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matBrickAlt = makeMat('mat_wall_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matMortar = makeMat('mat_wall_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.01,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_wall_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matArcane = makeMat('mat_wall_arcane', 'emissive_core', {
        color: arcaneHex, roughness: 0.12, metalness: 0.08,
        emissive: arcaneHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: arcaneHex, dayEmissiveIntensity: 0.42,
        nightEmissive: arcaneHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrackDecal = makeCanvasDecal('mat_crack_veil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(20, 18, 22, 0.88)';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.12);
        ctx.lineTo(w * 0.36, h * 0.30);
        ctx.lineTo(w * 0.48, h * 0.44);
        ctx.lineTo(w * 0.62, h * 0.64);
        ctx.lineTo(w * 0.78, h * 0.86);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.30);
        ctx.lineTo(w * 0.22, h * 0.48);
        ctx.moveTo(w * 0.48, h * 0.44);
        ctx.lineTo(w * 0.72, h * 0.36);
        ctx.moveTo(w * 0.62, h * 0.64);
        ctx.lineTo(w * 0.38, h * 0.78);
        ctx.stroke();

        if (hasArcaneSigils) {
            ctx.strokeStyle = arcaneHex;
            ctx.globalAlpha = 0.75;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.48, w * 0.18, 0, Math.PI * 2);
            ctx.stroke();
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.34);
            ctx.lineTo(w * 0.61, h * 0.55);
            ctx.lineTo(w * 0.39, h * 0.55);
            ctx.closePath();
            ctx.stroke();
            ctx.globalAlpha = 1.0;
        }
    }, {
        width: 512, height: 512, roughness: 0.45, metalness: 0.05,
        emissive: hasArcaneSigils ? arcaneHex : '#000000',
        emissiveIntensity: hasArcaneSigils ? (nightMode ? 1.15 : 0.22) : 0,
        dayEmissive: hasArcaneSigils ? arcaneHex : '#000000',
        dayEmissiveIntensity: hasArcaneSigils ? 0.22 : 0,
        nightEmissive: hasArcaneSigils ? arcaneHex : '#000000',
        nightEmissiveIntensity: hasArcaneSigils ? 1.15 : 0,
        nightUseAccent: hasArcaneSigils
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_brick;
        const aHex = rHex(applied.accentColor, p.arcane);
        if (matByName.mat_wall_brick) matByName.mat_wall_brick.color.set(p.brick);
        if (matByName.mat_wall_brick_alt) matByName.mat_wall_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_mortar) matByName.mat_wall_mortar.color.set(p.mortar);
        if (matByName.mat_wall_wood) matByName.mat_wall_wood.color.set(p.wood);
        if (matByName.mat_wall_iron) matByName.mat_wall_iron.color.set(p.iron);
        if (matByName.mat_wall_arcane) {
            matByName.mat_wall_arcane.color.set(aHex);
            setDayEmissive(matByName.mat_wall_arcane, aHex, 0.42);
            setNightEmissive(matByName.mat_wall_arcane, aHex, 1.65);
        }
        if (matByName.mat_crack_veil_decal && applied.hasArcaneSigils) {
            setDayEmissive(matByName.mat_crack_veil_decal, aHex, 0.22);
            setNightEmissive(matByName.mat_crack_veil_decal, aHex, 1.15);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Frame (Flat x = ±1.000 mating faces)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(cx, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5), matTrim);
        dado.position.set(cx, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.passageH + 0.10, L.wallD + 0.056, 0.014, 1, 2.5)), matTrim);
        pilaster.position.set(sgn * (L.passageW * 0.5 + 0.06), (L.passageH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);

        // Rear forged iron masonry tie-plates for back-3/4 detail
        const tiePlate = makeMesh(`wall_rear_tie_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.075, 0.022, 0.006, 1, 2.6)), matIron);
        tiePlate.position.set(cx, 1.38, -L.wallD * 0.5 - 0.008);
        animGroup.add(tiePlate);
    }
    pierGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.passageW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matBrick
    ));
    headerMesh.position.set(0, L.passageH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceMain = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceMainH, L.wallD + 0.072, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMain.position.set(0, L.wallH - L.corniceH + L.corniceMainH * 0.5, 0);
    animGroup.add(corniceMain);

    // Top-down coping stones seated cleanly within |x| <= 0.990 and y <= L.wallH
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, L.copingH, L.wallD + 0.044, 0.008, 1, 2.5));
    const copingXs = [-0.74, -0.25, 0.25, 0.74];
    for (let i = 0; i < copingXs.length; i++) {
        const cap = makeMesh(`wall_coping_${i + 1}`, copingGeo, i % 2 === 0 ? matTrim : matBrickAlt);
        cap.position.set(copingXs[i], L.wallH - L.copingH * 0.5, 0);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    // Rear timber lintel beam above the secret passage for authentic back-3/4 architecture
    const rearLintel = markNamedPart(makeMesh('wall_rear_lintel', makeRoundedBox(L.passageW + 0.24, 0.14, 0.07, 0.010, 1, 2.4), matWood));
    rearLintel.position.set(0, L.passageH + 0.07, -L.wallD * 0.5 - 0.022);
    animGroup.add(rearLintel);

    // Protruding ashlar relief bricks on front & back piers (inboard of |x| <= 0.95)
    const pierBrickCoords = [
        [-0.80, 0.72, L.wallD * 0.5 + 0.008], [0.80, 1.08, L.wallD * 0.5 + 0.008],
        [-0.78, 1.52, L.wallD * 0.5 + 0.008], [0.79, 1.94, L.wallD * 0.5 + 0.008],
        [-0.79, 0.94, -L.wallD * 0.5 - 0.008], [0.78, 1.66, -L.wallD * 0.5 - 0.008]
    ];
    const pierBrickGeo = makeRoundedBox(0.24, 0.12, 0.024, 0.008, 1, 2.4);
    for (let i = 0; i < pierBrickCoords.length; i++) {
        const b = makeMesh(`pier_relief_brick_${i + 1}`, pierBrickGeo, i % 2 === 0 ? matBrickAlt : matTrim);
        b.position.set(pierBrickCoords[i][0], pierBrickCoords[i][1], pierBrickCoords[i][2]);
        b.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(b);
    }
    pierBrickGeo.dispose();

    // Threshold sill & recessed secret vestibule (recessDepth = 0.20m >= 0.18m)
    const sill = markNamedPart(makeMesh('passage_sill', makeRoundedBox(L.passageW - 0.01, 0.044, L.wallD + 0.036, 0.008, 1, 2.5), matTrim));
    sill.position.set(0, 0.022, 0);
    animGroup.add(sill);

    const vestibule = markNamedPart(makeMesh(
        'secret_vestibule',
        makeRecessedPanel(L.passageW - 0.02, L.passageH - 0.02, 0.24, 0.06, 0.20, 0.010),
        matMortar
    ));
    vestibule.position.set(0, L.passageH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // 2. Articulated Illusory Cracked Brick Panel (Hinged Secret Passage)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.passageW * 0.5 + 0.02, 0, L.wallD * 0.5 - 0.055], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const mortarCore = markNamedPart(makeMesh(
        'illusory_mortar_core',
        makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.008, 1, 2.4),
        matMortar
    ));
    mortarCore.position.set(L.leafW * 0.5, L.leafH * 0.5 + 0.02, 0);
    doorOff.add(mortarCore);

    // Mount spiderweb crack & veil glyph decal onto the front of the mortar core
    mountSurfaceDecal('illusory_crack_decal', mortarCore, matCrackDecal, [L.leafW * 0.90, L.leafH * 0.88], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Running-bond sculpted bricks parted along a diagonal fissure line
    const rows = 9;
    const rowH = (L.leafH - 0.08) / rows;
    const brickGeo = makeRoundedBox(0.24, rowH - 0.022, 0.044, 0.009, 1, 2.4);
    let brickIdx = 0;
    for (let r = 0; r < rows; r++) {
        const yPos = 0.06 + (r + 0.5) * rowH;
        const stagger = (r % 2) * 0.12;
        const crackX = 0.18 + (1.0 - r / (rows - 1)) * 0.72;
        const cols = r % 2 === 0 ? 4 : 3;
        for (let c = 0; c < cols; c++) {
            const xPos = 0.15 + stagger + c * 0.26;
            if (xPos > L.leafW - 0.11) continue;
            const distToCrack = Math.abs(xPos - crackX);
            const isSplitGap = distToCrack < (L.crackTier === 2 ? 0.115 : (L.crackTier === 1 ? 0.085 : 0.055));
            if (isSplitGap && L.crackTier >= 1 && (r === 3 || r === 5 || (L.crackTier === 2 && r === 6))) {
                continue; // Open jagged fissure cavity exposing the arcane glow vein
            }
            brickIdx++;
            const pushOut = distToCrack < 0.20 ? (0.012 + L.crackTier * 0.007) : 0.004;
            const brick = makeMesh(`illusory_brick_${brickIdx}`, brickGeo, (r + c) % 3 === 0 ? matBrickAlt : matBrick);
            brick.position.set(xPos, yPos, L.leafD * 0.5 + 0.012 + pushOut);
            const tiltScale = distToCrack < 0.22 ? (0.07 + L.crackTier * 0.04) : 0.02;
            brick.rotation.set((rand() - 0.5) * tiltScale, (rand() - 0.5) * tiltScale, (xPos < crackX ? 1 : -1) * tiltScale * 0.7);
            doorOff.add(brick);
        }
    }
    brickGeo.dispose();

    // Rear horizontal timber braces & forged iron hinge straps on back of illusory door
    const rearBraceGeo = makeRoundedBox(L.leafW * 0.88, 0.09, 0.036, 0.008, 1, 2.4);
    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.062, 0.022, 0.006, 1, 2.6));
    for (const [bi, by] of [[1, 0.42], [2, 1.56]]) {
        const brace = makeMesh(`door_rear_brace_${bi}`, rearBraceGeo, matWood);
        brace.position.set(L.leafW * 0.5, by, -L.leafD * 0.5 - 0.014);
        doorOff.add(brace);

        const strap = makeMesh(`door_hinge_strap_${bi}`, hingeStrapGeo, matIron);
        strap.position.set(0.18, by, -L.leafD * 0.5 - 0.034);
        doorOff.add(strap);
    }
    rearBraceGeo.dispose();
    hingeStrapGeo.dispose();

    // Diagonal luminous arcane fissure veins nestled in the crack
    const mainVeinPts = [
        [0.88, 0.24, L.leafD * 0.5 + 0.016],
        [0.69, 0.68, L.leafD * 0.5 + 0.020],
        [0.54, 1.06, L.leafD * 0.5 + 0.022],
        [0.39, 1.48, L.leafD * 0.5 + 0.018],
        [0.22, 1.82, L.leafD * 0.5 + 0.015]
    ];
    const mainVeinRadii = L.crackTier === 2 ? [0.012, 0.022, 0.026, 0.020, 0.010] : [0.009, 0.015, 0.018, 0.014, 0.008];
    const mainVein = markNamedPart(makeMesh(
        'arcane_fissure_vein_main',
        makeTaperedTube(mainVeinPts, mainVeinRadii, 16, 6, { capEnds: true }),
        matArcane,
        false
    ));
    doorOff.add(mainVein);

    if (L.crackTier >= 1) {
        const branchPts = [
            [0.54, 1.06, L.leafD * 0.5 + 0.020],
            [0.72, 1.24, L.leafD * 0.5 + 0.018],
            [0.86, 1.32, L.leafD * 0.5 + 0.014]
        ];
        const branchVein = makeMesh('arcane_fissure_vein_branch', makeTaperedTube(branchPts, [0.016, 0.012, 0.006], 10, 6, { capEnds: true }), matArcane, false);
        doorOff.add(branchVein);
    }

    // 3. Crack-Density Driven Dislodged Bricks & Seated Floor Rubble
    if (L.crackTier >= 1) {
        const rubbleGeo = makeRoundedBox(0.14, 0.075, 0.095, 0.012, 1, 2.3);
        const rubbleSpecs = L.crackTier === 2
            ? [[-0.28, 0.030, 0.24, 0.42], [0.22, 0.030, 0.27, -0.58], [0.42, 0.028, 0.22, 0.85], [-0.44, 0.028, 0.21, -0.25], [0.02, 0.026, 0.29, 0.18]]
            : [[-0.30, 0.030, 0.24, 0.35], [0.26, 0.030, 0.25, -0.45], [-0.04, 0.026, 0.27, 0.14]];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const [rx, ry, rz, ryaw] = rubbleSpecs[i];
            const chunk = makeMesh(`floor_rubble_brick_${i + 1}`, rubbleGeo, i % 2 === 0 ? matBrick : matBrickAlt);
            chunk.position.set(rx, ry, rz);
            chunk.rotation.y = ryaw;
            animGroup.add(chunk);
        }
        rubbleGeo.dispose();
    }

    // 4. Optional Arcane Sigils: Runic Keystone, Threshold Rune Strip & Crystal Anchors
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.085, -0.15], [-0.085, -0.15]],
        L.wallD + 0.09, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.passageH + 0.08, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    if (L.hasArcaneSigils) {
        const keystoneGem = markNamedPart(makeMesh('keystone_arcane_gem', makeFaceted(new THREE.OctahedronGeometry(0.048, 0)), matArcane, false));
        keystoneGem.position.set(0, L.passageH + 0.08, L.wallD * 0.5 + 0.048);
        animGroup.add(keystoneGem);

        const sillRune = makeMesh('sill_arcane_strip', makeRoundedBox(L.passageW * 0.62, 0.016, 0.028, 0.004, 1, 2.5), matArcane, false);
        sillRune.position.set(0, 0.044, L.wallD * 0.5 + 0.002);
        animGroup.add(sillRune);

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.18, 0.12, 0.010, 1, 2.6));
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const bracket = makeMesh(`arcane_sconce_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(sx, 1.72, L.wallD * 0.5 + 0.052);
            const crystal = makeMesh(`arcane_sconce_crystal_${tag}`, crystalGeo, matArcane, false);
            crystal.position.set(sx, 1.87, L.wallD * 0.5 + 0.088);
            animGroup.add(bracket, crystal);
        }
        bracketGeo.dispose();
        crystalGeo.dispose();
    }

    // 5. Standard Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.passageH + 0.24, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, corniceMain], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mortarCore, { name: 'col_illusory_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}