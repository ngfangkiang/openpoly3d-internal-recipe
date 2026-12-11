// Asset: cane_pipes | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Artisan graduated bamboo/reed panpipes on a sculpted hardwood cradle with woven lashing, brass ferrules, folk crest decal, and skinned tassel.
// Rig: handheld_showcase (core_pivot + tassel_pivot -> tassel_1..3_bone) | Pivot: bottom-center (auto-bottom).

export const meta = {
    id: 'cane_pipes',
    name: 'Artisan Cane Pipes',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument', 'bard_relic'],
    sceneTags: ['cane_pipes', 'panpipes', 'pan_flute', 'bamboo', 'music', 'bard', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_bamboo', options: ['golden_bamboo', 'jade_reed', 'ebony_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeCount: { type: 'integer', group: 'structure', default: 9, min: 5, max: 11, step: 2 },
        hasTasselAndFerrules: { type: 'boolean', group: 'structure', default: true },
        arcCurve: { type: 'number', group: 'proportion', default: 0.045, min: 0.015, max: 0.075, step: 0.015 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Bamboo Panpipes',
            values: { colorway: 'golden_bamboo', accentColor: '', pipeCount: 9, hasTasselAndFerrules: true, arcCurve: 0.045, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Traveler Five-Reed',
            values: { colorway: 'golden_bamboo', accentColor: '', pipeCount: 5, hasTasselAndFerrules: false, arcCurve: 0.015, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ebony Concert Pipes',
            values: { colorway: 'ebony_gilded', accentColor: '', pipeCount: 11, hasTasselAndFerrules: true, arcCurve: 0.075, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Jade Wind-Pipes',
            values: { colorway: 'jade_reed', accentColor: '#00E5FF', pipeCount: 9, hasTasselAndFerrules: true, arcCurve: 0.050, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Curved Meadow Seven-Reed',
            values: { colorway: 'jade_reed', accentColor: '#FF9E2C', pipeCount: 7, hasTasselAndFerrules: false, arcCurve: 0.060, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['carved_wooden_lute', 'bard_travel_satchel', 'bamboo_wind_chime', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, mountPivotAtLocal, makeBonePivot, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_bamboo', 'jade_reed', 'ebony_gilded'], 'golden_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawCount = clampInt(options.pipeCount, 5, 11, 9);
    const pipeCount = rawCount % 2 === 0 ? rawCount + 1 : rawCount;
    const hasTasselAndFerrules = options.hasTasselAndFerrules !== undefined ? Boolean(options.hasTasselAndFerrules) : true;
    const arcCurveRaw = clamp(options.arcCurve, 0.015, 0.075, 0.045);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pipeCount, hasTasselAndFerrules, arcCurve: arcCurveRaw, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: colorway === 'ebony_gilded' ? 'legendary' : colorway === 'jade_reed' ? 'epic' : 'rare'
    });

    const PALETTES = {
        golden_bamboo: {
            cane: '#D8A657',
            caneNode: '#B57F36',
            wood: '#6E4726',
            cork: '#8C6239',
            rattan: '#C99652',
            tassel: '#C93B4B',
            brass: '#D4A24C',
            gem: '#FF9E2C'
        },
        jade_reed: {
            cane: '#6FA872',
            caneNode: '#4D7E52',
            wood: '#4B3A2C',
            cork: '#7D5C3B',
            rattan: '#C7A974',
            tassel: '#2F6FD6',
            brass: '#C9B37E',
            gem: '#00E5FF'
        },
        ebony_gilded: {
            cane: '#4E433C',
            caneNode: '#362D28',
            wood: '#2B2320',
            cork: '#6A4A32',
            rattan: '#B48445',
            tassel: '#C93B4B',
            brass: '#E2B44F',
            gem: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        pipeCount,
        standBaseH: 0.024 * S,
        standClearY: 0.040 * S,
        maxPipeH: 0.340 * S,
        minPipeH: 0.145 * S,
        rPipeMax: 0.0175 * S,
        rPipeMin: 0.0110 * S,
        arcCurve: arcCurveRaw * S,
        bridleHiDrop: 0.056 * S,
        bridleLoDrop: 0.114 * S,
        plaqueW: 0.058 * S,
        plaqueH: 0.058 * S,
        plaqueD: 0.012 * S,
        rGem: 0.014 * S,
        rRivet: 0.0048 * S,
        rCord: 0.0042 * S,
        topY: (0.040 + 0.340) * S
    });

    const matCane = makeMat('mat_cane_body', 'wood_natural', {
        color: pal.cane, roughness: 0.56, metalness: 0.02, microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matHardwood = makeMat('mat_hardwood_bridle', 'secondary_trim', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matCork = makeMat('mat_cork_plug', 'wood_natural', {
        color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matRattan = makeMat('mat_rattan_wrap', 'cloth_accent', {
        color: pal.rattan, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matTassel = makeMat('mat_silk_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.76, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBoreDark = makeMat('mat_bore_shadow', 'primary_surface', {
        color: '#231A14', roughness: 0.92, metalness: 0.0
    });
    const matGem = makeMat('mat_resonance_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx.fillStyle = '#3B2616';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F7DF9C';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        // Stylized 5-reed sun-panpipe folk emblem
        const barW = w * 0.055;
        const gap = w * 0.072;
        const heights = [0.44, 0.38, 0.32, 0.26, 0.20];
        ctx.fillStyle = '#F2C96B';
        for (let k = 0; k < 5; k++) {
            const bx = cx + (k - 2) * gap - barW * 0.5;
            const bh = h * heights[k];
            const by = cy - h * 0.20;
            ctx.fillRect(bx, by, barW, bh);
        }
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(cx - w * 0.22, cy - h * 0.12, w * 0.44, h * 0.055);
        ctx.fillStyle = '#F7DF9C';
        for (let a = 0; a < 8; a++) {
            const ang = (a * Math.PI) / 4;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rOut * 0.81, cy + Math.sin(ang) * rOut * 0.81, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.44, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cane_body) matByName.mat_cane_body.color.set(p.cane);
        if (matByName.mat_hardwood_bridle) matByName.mat_hardwood_bridle.color.set(p.wood);
        if (matByName.mat_cork_plug) matByName.mat_cork_plug.color.set(p.cork);
        if (matByName.mat_rattan_wrap) matByName.mat_rattan_wrap.color.set(p.rattan);
        if (matByName.mat_silk_tassel) matByName.mat_silk_tassel.color.set(p.tassel);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_resonance_gem) {
            matByName.mat_resonance_gem.color.set(g);
            setDayEmissive(matByName.mat_resonance_gem, g, 0.28);
            setNightEmissive(matByName.mat_resonance_gem, g, 1.45);
        }
    });

    // Compute ergonomic curved fan layout for all pipes
    const pipes = [];
    const xRaw = [];
    let cursorX = 0;
    for (let i = 0; i < L.pipeCount; i++) {
        const u = L.pipeCount > 1 ? i / (L.pipeCount - 1) : 0.5;
        const rPipe = L.rPipeMax + (L.rPipeMin - L.rPipeMax) * u;
        if (i > 0) {
            const prevR = pipes[i - 1].rPipe;
            cursorX += prevR + rPipe - 0.0010 * S;
        }
        xRaw.push(cursorX);
        const yTop = L.topY - 0.007 * S * u;
        const pipeLen = L.maxPipeH * Math.pow(L.minPipeH / L.maxPipeH, Math.pow(u, 0.92));
        const yBot = yTop - pipeLen;
        const zArc = L.arcCurve * (4 * (u - 0.5) * (u - 0.5) - 0.5);
        pipes.push({ i, u, rPipe, x: 0, z: zArc, yTop, yBot, pipeLen });
    }
    const midX = (xRaw[0] + xRaw[xRaw.length - 1]) * 0.5;
    for (let i = 0; i < pipes.length; i++) {
        pipes[i].x = xRaw[i] - midX;
    }

    const firstPipe = pipes[0];
    const lastPipe = pipes[pipes.length - 1];
    const midPipe = pipes[Math.floor(pipes.length / 2)];
    const totalSpanW = (lastPipe.x + lastPipe.rPipe) - (firstPipe.x - firstPipe.rPipe);
    const yBridleHi = L.topY - L.bridleHiDrop;
    const yBridleLo = L.topY - L.bridleLoDrop;
    const yBridleMid = (yBridleHi + yBridleLo) * 0.5;

    // 1. Primary Massing: Graduated bamboo/cane pipes with carved nodes, recessed top bores & cork stoppers
    for (const p of pipes) {
        const rOut = p.rPipe;
        const rIn = rOut * 0.66;
        const boreDepth = Math.min(0.032 * S, p.pipeLen * 0.22);
        const nodeStep = 0.082 * S;
        const pts = [
            [0, p.yBot],
            [rOut * 0.90, p.yBot],
            [rOut, p.yBot + 0.006 * S]
        ];
        // Add authentic bamboo nodal rings along the shaft
        let ny = p.yBot + 0.048 * S;
        while (ny < p.yTop - 0.026 * S) {
            pts.push([rOut * 0.99, ny - 0.006 * S]);
            pts.push([rOut * 1.075, ny - 0.001 * S]);
            pts.push([rOut * 1.075, ny + 0.002 * S]);
            pts.push([rOut * 0.985, ny + 0.007 * S]);
            ny += nodeStep;
        }
        // Beveled mouthpiece rim & deep recessed hollow bore
        pts.push([rOut, p.yTop - 0.004 * S]);
        pts.push([rOut * 0.92, p.yTop]);
        pts.push([rIn * 1.06, p.yTop]);
        pts.push([rIn, p.yTop - 0.004 * S]);
        pts.push([rIn * 0.96, p.yTop - boreDepth]);
        pts.push([0, p.yTop - boreDepth]);

        const pipeGeo = makeLatheProfile(pts, 12);
        const pipeMesh = makeMesh(`cane_pipe_${p.i + 1}`, pipeGeo, matCane);
        pipeMesh.position.set(p.x, 0, p.z);
        pipeMesh.rotation.y = (rand() - 0.5) * 0.35;
        if (p.i === 0 || p.i === pipes.length - 1 || p.i === Math.floor(pipes.length / 2)) {
            markNamedPart(pipeMesh);
        }
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        // Deep acoustic shadow disc inside top bore for crisp top-down readability
        const boreDiscGeo = makeLatheProfile([
            [0, p.yTop - boreDepth + 0.003 * S],
            [rIn * 0.92, p.yTop - boreDepth + 0.003 * S],
            [rIn * 0.92, p.yTop - boreDepth + 0.006 * S],
            [0, p.yTop - boreDepth + 0.006 * S]
        ], 10);
        const boreDisc = makeMesh(`cane_bore_cap_${p.i + 1}`, boreDiscGeo, matBoreDark, false);
        boreDisc.position.set(p.x, 0, p.z);
        animGroup.add(boreDisc);
        boreDiscGeo.dispose();

        // Bottom beeswax/cork tuning stopper protruding slightly from pipe base
        const corkGeo = makeLatheProfile([
            [0, p.yBot - 0.011 * S],
            [rOut * 0.72, p.yBot - 0.011 * S],
            [rOut * 0.80, p.yBot - 0.002 * S],
            [rOut * 0.76, p.yBot + 0.008 * S],
            [0, p.yBot + 0.008 * S]
        ], 10);
        const corkMesh = makeMesh(`cane_cork_plug_${p.i + 1}`, corkGeo, matCork);
        corkMesh.position.set(p.x, 0, p.z);
        animGroup.add(corkMesh);
        corkGeo.dispose();
    }

    // 2. Secondary Massing: Front & Back Curved Hardwood Cross-Bridle Clamps
    const buildBridlePoints = (yLevel, zSide) => {
        const pts = [];
        const padX = 0.014 * S;
        pts.push([firstPipe.x - firstPipe.rPipe - padX, yLevel, firstPipe.z + zSide * (firstPipe.rPipe + 0.005 * S)]);
        for (const p of pipes) {
            pts.push([p.x, yLevel, p.z + zSide * (p.rPipe + 0.005 * S)]);
        }
        pts.push([lastPipe.x + lastPipe.rPipe + padX, yLevel, lastPipe.z + zSide * (lastPipe.rPipe + 0.005 * S)]);
        return pts;
    };

    const bridleConfigs = [
        { name: 'bridle_upper_front', y: yBridleHi, side: 1, r: 0.0105 * S },
        { name: 'bridle_upper_back', y: yBridleHi, side: -1, r: 0.0105 * S },
        { name: 'bridle_lower_front', y: yBridleLo, side: 1, r: 0.0095 * S },
        { name: 'bridle_lower_back', y: yBridleLo, side: -1, r: 0.0095 * S }
    ];
    for (const cfg of bridleConfigs) {
        const pts = buildBridlePoints(cfg.y, cfg.side);
        const barGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, cfg.r, 18, 8, {
            profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
        }));
        const barMesh = makeMesh(cfg.name, barGeo, matHardwood);
        if (cfg.name === 'bridle_upper_front' || cfg.name === 'bridle_lower_back') markNamedPart(barMesh);
        animGroup.add(barMesh);
        barGeo.dispose();
    }

    // Woven rattan lashing collars cinching front & back bridles around outer & mid pipe valleys
    const lashingIndices = [0, Math.floor(pipes.length / 2), pipes.length - 1];
    for (const [li, idx] of lashingIndices.entries()) {
        const p = pipes[idx];
        const xTie = idx === 0 ? p.x - p.rPipe - 0.005 * S : idx === pipes.length - 1 ? p.x + p.rPipe + 0.005 * S : p.x + p.rPipe * 0.95;
        const zFront = p.z + p.rPipe + 0.014 * S;
        const zBack = p.z - p.rPipe - 0.014 * S;
        for (const [bi, yBar] of [yBridleHi, yBridleLo].entries()) {
            const loopPts = [
                [xTie, yBar + 0.014 * S, zFront],
                [xTie, yBar, zFront + 0.003 * S],
                [xTie, yBar - 0.014 * S, zFront],
                [xTie, yBar - 0.014 * S, zBack],
                [xTie, yBar, zBack - 0.003 * S],
                [xTie, yBar + 0.014 * S, zBack]
            ];
            const wrapGeo = makeTaperedTube(loopPts, 0.0044 * S, 16, 6, {
                profile: 'strap', closed: true, normalHint: [1, 0, 0]
            });
            animGroup.add(makeMesh(`rattan_lashing_${li + 1}_${bi + 1}`, wrapGeo, matRattan));
            wrapGeo.dispose();
        }
    }

    // 3. Sculpted Hardwood Display Cradle Stand (guarantees rock-solid y=0 contact across all 5 presets)
    const plinthW = totalSpanW + 0.044 * S;
    const plinthD = Math.max(0.098 * S, L.arcCurve * 1.45 + 0.068 * S);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.standBaseH, plinthD, 0.006 * S, 2, 2.35));
    const plinthMesh = markNamedPart(makeMesh('display_cradle_plinth', plinthGeo, matHardwood));
    plinthMesh.position.set(0, L.standBaseH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Two sculpted cradle risers supporting the lower bridle on left (bass) and right (treble) sides
    const leftSupportPipe = pipes[1] || firstPipe;
    const rightSupportPipe = pipes[pipes.length - 2] || lastPipe;
    for (const [si, sp] of [leftSupportPipe, rightSupportPipe].entries()) {
        const sideTag = si === 0 ? 'l' : 'r';
        const postTopY = yBridleLo - 0.004 * S;
        const postBotY = L.standBaseH - 0.006 * S;
        const strut = makeStrutBetween(
            `cradle_riser_${sideTag}`,
            [sp.x, postBotY, sp.z],
            [sp.x, postTopY, sp.z],
            [0.011 * S, 0.0085 * S],
            matHardwood,
            { embedA: 0.004 * S, embedB: 0.008 * S, radialSeg: 8 }
        );
        animGroup.add(strut);

        // Twin U-yoke arms embracing front & back of lower bridle
        const yokeZ = sp.rPipe + 0.009 * S;
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, yokeZ * 2 + 0.012 * S, 0.004 * S, 2, 2.3));
        const yokeMesh = makeMesh(`cradle_yoke_${sideTag}`, yokeGeo, matHardwood);
        yokeMesh.position.set(sp.x, postTopY, sp.z);
        animGroup.add(yokeMesh);
        yokeGeo.dispose();

        // Foot collar anchoring riser cleanly to plinth
        const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.038 * S, 0.004 * S, 2, 2.3));
        const footCollar = makeMesh(`cradle_foot_collar_${sideTag}`, footCollarGeo, matHardwood);
        footCollar.position.set(sp.x, L.standBaseH + 0.003 * S, sp.z);
        animGroup.add(footCollar);
        footCollarGeo.dispose();
    }

    // 4. Center Front Crest Medallion Plaque + 256px Folk Panpipe Decal
    const plaqueZ = midPipe.z + midPipe.rPipe + 0.014 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.006 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('bridle_crest_plaque', plaqueGeo, matHardwood));
    plaqueMesh.position.set(midPipe.x, yBridleMid, plaqueZ);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestDecal = mountSurfaceDecal('bridle_crest_decal', plaqueMesh, matCrestDecal, [L.plaqueW * 0.84, L.plaqueH * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (crestDecal) markNamedPart(crestDecal);

    // Back-side carved bridge clasp for back_34 visual richness
    const backClaspZ = midPipe.z - midPipe.rPipe - 0.012 * S;
    const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.78, L.plaqueH * 0.86, 0.010 * S, 0.004 * S, 2, 2.3));
    const backClasp = makeMesh('bridle_back_clasp', backClaspGeo, matHardwood);
    backClasp.position.set(midPipe.x, yBridleMid, backClaspZ);
    animGroup.add(backClasp);
    backClaspGeo.dispose();

    // 5. Hero Asymmetric Resonance Crystal (core_pivot) mounted on bass-side upper bridle finial
    const gemAnchorX = firstPipe.x - firstPipe.rPipe - 0.014 * S;
    const gemAnchorY = yBridleHi + 0.002 * S;
    const gemAnchorZ = firstPipe.z + 0.004 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rGem * 1.15, -0.010 * S], [L.rGem * 1.32, 0.0],
        [L.rGem * 1.15, 0.010 * S], [0, 0.010 * S]
    ], 10));
    const bezelMesh = makeMesh('resonance_gem_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(gemAnchorX, gemAnchorY, gemAnchorZ);
    bezelMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [gemAnchorX - 0.010 * S, gemAnchorY, gemAnchorZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-180, 180], y: [-180, 180] }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('resonance_tuning_gem', gemGeo, matGem, false));
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 6. Optional Structure Knob: Brass End-Ferrules, Chunky Rivets & Skinned Braided Tassel
    if (hasTasselAndFerrules) {
        // Brass mouthpiece ferrules on bass, center, and treble hero pipes
        for (const [fi, fp] of [firstPipe, midPipe, lastPipe].entries()) {
            const rF = fp.rPipe;
            const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [rF * 0.96, fp.yTop - 0.024 * S],
                [rF * 1.11, fp.yTop - 0.022 * S],
                [rF * 1.11, fp.yTop - 0.008 * S],
                [rF * 0.96, fp.yTop - 0.006 * S]
            ], 12));
            const ferMesh = makeMesh(`brass_pipe_ferrule_${fi + 1}`, ferGeo, matBrass);
            ferMesh.position.set(fp.x, 0, fp.z);
            animGroup.add(ferMesh);
            ferGeo.dispose();
        }

        // Chunky 1.5x brass rivets along front & back bridles and plinth corners
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const rivetPipes = [firstPipe, pipes[Math.floor(pipes.length * 0.25)], pipes[Math.floor(pipes.length * 0.75)], lastPipe];
        for (const [ri, rp] of rivetPipes.entries()) {
            for (const [si, zSign] of [1, -1].entries()) {
                const rv = makeMesh(`bridle_rivet_${ri + 1}_${si + 1}`, rivetGeo, matBrass);
                rv.position.set(rp.x, yBridleHi, rp.z + zSign * (rp.rPipe + 0.015 * S));
                animGroup.add(rv);
            }
        }
        for (const [cx, cz, tag] of [
            [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
        ]) {
            const cap = makeMesh(`plinth_brass_stud_${tag}`, rivetGeo, matBrass);
            cap.position.set(cx * (plinthW * 0.5 - 0.016 * S), L.standBaseH + 0.001 * S, cz * (plinthD * 0.5 - 0.016 * S));
            cap.scale.set(1.25, 0.7, 1.25);
            animGroup.add(cap);
        }
        rivetGeo.dispose();

        // Brass eye-ring & braided hanging tassel on the treble-side (+X) lower bridle
        const ringX = lastPipe.x + lastPipe.rPipe + 0.016 * S;
        const ringY = yBridleLo;
        const ringZ = lastPipe.z;
        const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 8, 14));
        const ringMesh = makeMesh('tassel_brass_ring', ringGeo, matBrass);
        ringMesh.position.set(ringX, ringY, ringZ);
        ringMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        // Carved wooden bead at top of tassel
        const beadGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
        const beadMesh = makeMesh('tassel_wood_bead', beadGeo, matHardwood);
        beadMesh.position.set(ringX + 0.003 * S, ringY - 0.018 * S, ringZ);
        animGroup.add(beadMesh);
        beadGeo.dispose();

        // Skinned hanging silk tassel (tassel_pivot -> tassel_1..3_bone)
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [ringX + 0.003 * S, ringY - 0.022 * S, ringZ], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        });
        const tasselPts = [
            [0, 0, 0],
            [0.004 * S, -0.028 * S, 0.004 * S],
            [0.008 * S, -0.060 * S, 0.006 * S],
            [0.010 * S, -0.095 * S, 0.005 * S]
        ];
        const tasselRadii = [0.0045 * S, 0.0095 * S, 0.0145 * S, 0.0090 * S];
        const tasselRig = makeSkinnedTube('cane_silk_tassel', tasselPts, tasselRadii, matTassel, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            tubularSeg: 12,
            radialSeg: 8
        });
        markNamedPart(tasselRig.mesh);
    }

    // Standard pickup socket & analytical physics collider
    addSocket('pickup_center', animGroup, [0, L.standBaseH + L.maxPipeH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cane_pipes_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}