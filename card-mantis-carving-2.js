// Asset: card_mantis_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted praying-mantis relief card carving with inlaid rune frame, brass hardware, and optional wooden easel stand.

export const meta = {
    id: 'card_mantis_carving',
    name: 'Card Mantis Carving',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_card', 'carved_totem'],
    sceneTags: ['card', 'mantis', 'carving', 'boardgame', 'totem', 'wood', 'relief', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        materialTheme: { type: 'select', group: 'style', default: 'walnut_jade', options: ['walnut_jade', 'ivory_gold', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardAspect: { type: 'number', group: 'proportion', default: 1.42, min: 1.25, max: 1.62, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Jade Totem', values: { materialTheme: 'walnut_jade', accentColor: '', cardAspect: 1.42, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Ivory Token', values: { materialTheme: 'ivory_gold', accentColor: '', cardAspect: 1.25, hasDisplayStand: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Obsidian Plaque', values: { materialTheme: 'obsidian_amber', accentColor: '', cardAspect: 1.60, hasDisplayStand: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Relic Carving', values: { materialTheme: 'walnut_jade', accentColor: '#00E5FF', cardAspect: 1.45, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hanging Ivory Charm', values: { materialTheme: 'ivory_gold', accentColor: '#FF3B6B', cardAspect: 1.50, hasDisplayStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['card_beetle_carving', 'wooden_dice_tray', 'carved_totem_token', 'brass_turn_hourglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRecessedPanel, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const materialTheme = pick(options.materialTheme, ['walnut_jade', 'ivory_gold', 'obsidian_amber'], 'walnut_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardAspect = clamp(options.cardAspect, 1.25, 1.62, 1.42);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ materialTheme, accentColor, cardAspect, hasDisplayStand, nightMode, scale: S });

    const rarityMap = { walnut_jade: 'rare', ivory_gold: 'epic', obsidian_amber: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[materialTheme] || 'rare'
    });

    const PALETTES = {
        walnut_jade: {
            wood: '#855732',
            inlay: '#2E3B36',
            mantis: '#4E9A68',
            blade: '#78C287',
            brass: '#D4A24C',
            glow: '#38F2A6',
            ink: '#D4A24C'
        },
        ivory_gold: {
            wood: '#E8DEC8',
            inlay: '#4A353B',
            mantis: '#C99648',
            blade: '#F2C97D',
            brass: '#E2B456',
            glow: '#FF9E2C',
            ink: '#E2B456'
        },
        obsidian_amber: {
            wood: '#333842',
            inlay: '#1E222A',
            mantis: '#C96D2E',
            blade: '#F09B4B',
            brass: '#B8C4D0',
            glow: '#FF9E2C',
            ink: '#F09B4B'
        }
    };
    const pal = PALETTES[materialTheme] || PALETTES.walnut_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardW = 0.28 * S;
    const cardH = cardW * cardAspect;
    const cardD = 0.036 * S;
    const frameBorder = 0.026 * S;
    const recessD = 0.011 * S;
    const innerW = cardW - frameBorder * 2.08;
    const innerH = cardH - frameBorder * 2.08;
    const plinthH = hasDisplayStand ? 0.040 * S : 0;
    const cardBaseY = hasDisplayStand ? 0.032 * S : 0;
    const cardCenterY = cardBaseY + cardH * 0.5;
    const cardTiltX = hasDisplayStand ? -0.14 : 0;

    const L = strictLayout({
        S, cardW, cardH, cardD, frameBorder, recessD, innerW, innerH,
        plinthH, cardBaseY, cardCenterY, cardTiltX,
        recessFloorZ: cardD * 0.5 - recessD,
        inlayThick: 0.008 * S,
        inlayFrontZ: cardD * 0.5 - recessD + 0.005 * S,
        reliefBaseZ: cardD * 0.5 - recessD + 0.003 * S,
        rEye: 0.0125 * S,
        rGem: 0.011 * S,
        rStud: 0.0055 * S,
        rPip: 0.022 * S
    });

    const matWood = makeMat('mat_card_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03,
        microKind: 'wood', aoMode: 'warm', weathering: 'subtle'
    });
    const matInlay = makeMat('mat_card_inlay', 'stone_mineral', {
        color: pal.inlay, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', aoMode: 'cool'
    });
    const matMantis = makeMat('mat_mantis_carving', 'organic_skin', {
        color: pal.mantis, roughness: 0.44, metalness: 0.06,
        aoMode: 'warm'
    });
    const matBlade = makeMat('mat_mantis_blade', 'secondary_trim', {
        color: pal.blade, roughness: 0.34, metalness: 0.18,
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_mantis_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        ctx.strokeStyle = 'rgba(255, 246, 229, 0.35)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const x1 = w * 0.5 + Math.cos(a) * w * 0.31;
            const y1 = h * 0.48 + Math.sin(a) * w * 0.31;
            const x2 = w * 0.5 + Math.cos(a) * w * 0.37;
            const y2 = h * 0.48 + Math.sin(a) * w * 0.37;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('MANTIS', w * 0.5, h - 52, w * 0.58);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08, transparent: true });

    const backDecalMat = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            primaryColor: pal.ink, accentColor: glowHex, transparentBg: true
        });
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
    }, { width: 512, height: 512, roughness: 0.70, metalness: 0.10, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.materialTheme] || PALETTES.walnut_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_wood) matByName.mat_card_wood.color.set(p.wood);
        if (matByName.mat_card_inlay) matByName.mat_card_inlay.color.set(p.inlay);
        if (matByName.mat_mantis_carving) matByName.mat_mantis_carving.color.set(p.mantis);
        if (matByName.mat_mantis_blade) matByName.mat_mantis_blade.color.set(p.blade);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_mantis_glow) {
            matByName.mat_mantis_glow.color.set(g);
            setDayEmissive(matByName.mat_mantis_glow, g, 0.28);
            setNightEmissive(matByName.mat_mantis_glow, g, 1.45);
        }
    });

    const cardHost = makeOffsetGroup(animGroup, 'card_tilt_offset', {
        rot: [L.cardTiltX, 0, 0],
        pos: [0, L.cardCenterY, 0]
    });

    // 1. Primary Carved Card Frame & Recessed Inlay
    const slabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cardW, L.cardH, L.cardD, L.frameBorder, L.recessD, 0.006 * S, { upAxis: '+z' }));
    const slabMesh = markNamedPart(makeMesh('card_carved_frame', slabGeo, matWood));
    cardHost.add(slabMesh);
    slabGeo.dispose();

    const inlayGeo = makeRoundedBox(L.innerW, L.innerH, L.inlayThick, 0.004 * S, 1, 2.3);
    const inlayMesh = markNamedPart(makeMesh('card_inner_inlay', inlayGeo, matInlay));
    inlayMesh.position.set(0, 0, L.recessFloorZ + L.inlayThick * 0.25);
    cardHost.add(inlayMesh);
    inlayGeo.dispose();

    mountSurfaceDecal('card_front_engraving_decal', inlayMesh, frontDecalMat, [L.innerW * 0.92, L.innerH * 0.92], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardHost
    });

    // Back relief tablet & motif for back_34 richness
    const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.80, L.cardH * 0.84, 0.012 * S, 0.005 * S, 1, 2.3));
    const backPanelMesh = markNamedPart(makeMesh('card_back_relief_panel', backPanelGeo, matInlay));
    backPanelMesh.position.set(0, 0, -L.cardD * 0.5 - 0.001 * S);
    cardHost.add(backPanelMesh);
    backPanelGeo.dispose();

    mountSurfaceDecal('card_back_motif_decal', backPanelMesh, backDecalMat, [L.cardW * 0.72, L.cardH * 0.76], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cardHost
    });

    // 2. Top Arch Crest & Core Pivot Gem
    const crestPts = [
        [-0.068 * S, 0], [-0.056 * S, 0.018 * S], [-0.024 * S, 0.030 * S],
        [0, 0.036 * S], [0.024 * S, 0.030 * S], [0.056 * S, 0.018 * S], [0.068 * S, 0]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.cardD * 0.76, 0.004 * S, { cornerRadius: 0.004 * S }));
    const crestMesh = markNamedPart(makeMesh('card_top_crest', crestGeo, matWood));
    crestMesh.position.set(0, L.cardH * 0.5 - 0.008 * S, 0);
    cardHost.add(crestMesh);
    crestGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', cardHost, [0, L.cardH * 0.5 + 0.011 * S, L.cardD * 0.38], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const gemBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rGem * 1.42, -0.006 * S], [L.rGem * 1.48, 0.005 * S], [L.rGem * 1.15, 0.007 * S], [0, 0.003 * S]
    ], 12));
    const gemBezel = makeMesh('card_crest_bezel', gemBezelGeo, matBrass);
    gemBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(gemBezel);
    gemBezelGeo.dispose();

    const gemGeo = new THREE.OctahedronGeometry(L.rGem, 1);
    const gemMesh = markNamedPart(makeMesh('card_crest_gem', gemGeo, matGlow, false));
    gemMesh.scale.set(1.0, 1.15, 0.65);
    gemMesh.position.set(0, 0, 0.004 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 3. Sculpted 3D Praying Mantis High-Relief (embedded cleanly into inlay)
    const zR = L.reliefBaseZ;
    const hS = L.innerH * 0.42;

    // 3a. Curved Leaf-Shaped Abdomen (asymmetric sweep toward -X)
    const abdPath = [
        [0.006 * S, 0.015 * hS, zR + 0.004 * S],
        [-0.008 * S, -0.22 * hS, zR + 0.010 * S],
        [-0.026 * S, -0.48 * hS, zR + 0.014 * S],
        [-0.038 * S, -0.72 * hS, zR + 0.011 * S],
        [-0.028 * S, -0.88 * hS, zR + 0.005 * S]
    ];
    const abdGeo = bakeConvexEdgeHighlight(makeLoftSurface(abdPath, [
        { t: 0.0, profile: 'circle', scaleX: 0.014 * S, scaleY: 0.010 * S },
        { t: 0.30, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.014 * S },
        { t: 0.62, profile: 'circle', scaleX: 0.034 * S, scaleY: 0.017 * S },
        { t: 0.85, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.013 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.007 * S, scaleY: 0.006 * S }
    ], { tubularSeg: 12, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }));
    cardHost.add(markNamedPart(makeMesh('mantis_abdomen', abdGeo, matMantis)));
    abdGeo.dispose();

    // Abdomen carved chevron ribs
    for (let i = 0; i < 3; i++) {
        const yBand = (-0.28 - i * 0.19) * hS;
        const xBand = (-0.012 - i * 0.010) * S;
        const wBand = (0.026 + (i === 1 ? 0.008 : 0)) * S;
        const ribGeo = makeTaperedTube([
            [xBand - wBand, yBand + 0.006 * S, zR + 0.006 * S],
            [xBand, yBand - 0.004 * S, zR + 0.024 * S],
            [xBand + wBand, yBand + 0.006 * S, zR + 0.006 * S]
        ], [0.003 * S, 0.005 * S, 0.003 * S], 8, 6);
        cardHost.add(makeMesh(`mantis_abdomen_band_${i + 1}`, ribGeo, matBlade));
        ribGeo.dispose();
    }

    // 3b. Folded Wing Cases (Tegmina)
    const wingPts = [
        [0, 0], [0.014 * S, -0.020 * S], [0.024 * S, -0.068 * S],
        [0.016 * S, -0.104 * S], [0.002 * S, -0.088 * S], [-0.004 * S, -0.032 * S]
    ];
    for (const [tag, sgn, rotZ] of [['l', 1, 0.16], ['r', -1, -0.28]]) {
        const wPts = wingPts.map(([x, y]) => [x * sgn, y]);
        const wGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wPts, 0.009 * S, 0.0025 * S, { cornerRadius: 0.003 * S }));
        const wMesh = makeMesh(`mantis_wing_${tag}`, wGeo, matBlade);
        wMesh.position.set(0.004 * S + sgn * 0.012 * S, 0.04 * hS, zR + 0.010 * S);
        wMesh.rotation.set(0.06, -sgn * 0.18, rotZ);
        cardHost.add(wMesh);
        wGeo.dispose();
    }

    // 3c. Elongated Prothorax
    const thoraxGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0.005 * S, -0.02 * hS, zR + 0.008 * S],
        [0.008 * S, 0.24 * hS, zR + 0.014 * S],
        [0.012 * S, 0.50 * hS, zR + 0.016 * S]
    ], [0.016 * S, 0.013 * S, 0.015 * S], 10, 8));
    cardHost.add(markNamedPart(makeMesh('mantis_prothorax', thoraxGeo, matMantis)));
    thoraxGeo.dispose();

    // 3d. Iconic Triangular Mantis Head + Bulging Compound Eyes + Antennae
    const headPivot = makeOffsetGroup(cardHost, 'mantis_head_offset', {
        rot: [0.08, -0.08, -0.09],
        pos: [0.014 * S, 0.57 * hS, zR + 0.016 * S]
    });
    const headPts = [
        [0, -0.026 * S], [0.028 * S, 0.018 * S], [0.018 * S, 0.026 * S],
        [-0.018 * S, 0.026 * S], [-0.028 * S, 0.018 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.018 * S, 0.004 * S, { cornerRadius: 0.005 * S }));
    headPivot.add(markNamedPart(makeMesh('mantis_head', headGeo, matMantis)));
    headGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const eye = makeMesh(`mantis_eye_${tag}`, eyeGeo, matGlow, false);
        eye.position.set(sgn * 0.024 * S, 0.016 * S, 0.005 * S);
        eye.scale.set(1.0, 1.12, 0.92);
        headPivot.add(eye);
    }
    eyeGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const antGeo = makeTaperedTube([
            [sgn * 0.008 * S, 0.022 * S, 0.002 * S],
            [sgn * 0.030 * S, 0.048 * S, -0.002 * S],
            [sgn * 0.064 * S, 0.056 * S, -0.006 * S],
            [sgn * 0.082 * S, 0.044 * S, -0.008 * S]
        ], [0.0038 * S, 0.0028 * S, 0.0018 * S, 0.0012 * S], 10, 6);
        headPivot.add(makeMesh(`mantis_antenna_${tag}`, antGeo, matBlade));
        antGeo.dispose();
    }

    // 3e. Raptorial Praying Forelegs (Upper Femur + Serrated Scythe Blades)
    const scythePts = [
        [0, 0], [0.014 * S, -0.016 * S], [0.018 * S, -0.054 * S],
        [0.006 * S, -0.082 * S], [-0.008 * S, -0.058 * S], [-0.006 * S, -0.018 * S]
    ];
    for (const [tag, sgn, liftY] of [['l', 1, 0.012 * S], ['r', -1, -0.006 * S]]) {
        const shX = 0.010 * S + sgn * 0.012 * S;
        const shY = 0.36 * hS + liftY;
        const elbowPos = [shX + sgn * 0.048 * S, shY + 0.028 * S, zR + 0.022 * S];
        const wristPos = [shX + sgn * 0.058 * S, shY + 0.004 * S, zR + 0.026 * S];

        const armGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [shX, shY, zR + 0.010 * S],
            elbowPos,
            wristPos
        ], [0.009 * S, 0.012 * S, 0.009 * S], 10, 8));
        cardHost.add(markNamedPart(makeMesh(`mantis_foreleg_${tag}`, armGeo, matMantis)));
        armGeo.dispose();

        const sPts = scythePts.map(([x, y]) => [x * sgn, y]);
        const scyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sPts, 0.008 * S, 0.0025 * S, { cornerRadius: 0.002 * S }));
        const scyMesh = markNamedPart(makeMesh(`mantis_scythe_${tag}`, scyGeo, matBlade));
        scyMesh.position.set(wristPos[0], wristPos[1], wristPos[2]);
        scyMesh.rotation.set(0.08, -sgn * 0.22, sgn * 0.36);
        cardHost.add(scyMesh);
        scyGeo.dispose();
    }

    // 3f. Four Carved Walking Legs Framing Lower Relief
    const walkLegSpecs = [
        ['ml', 1, 0.04, 0.072, -0.08, 0.086, -0.32],
        ['mr', -1, 0.04, 0.072, -0.08, 0.086, -0.32],
        ['rl', 1, -0.14, 0.068, -0.34, 0.078, -0.64],
        ['rr', -1, -0.14, 0.076, -0.34, 0.088, -0.64]
    ];
    for (const [tag, sgn, yStartF, xMid, yMidF, xEnd, yEndF] of walkLegSpecs) {
        const legGeo = makeTaperedTube([
            [sgn * 0.012 * S, yStartF * hS, zR + 0.006 * S],
            [sgn * xMid * S, yMidF * hS, zR + 0.014 * S],
            [sgn * xEnd * S, yEndF * hS, zR + 0.004 * S]
        ], [0.0055 * S, 0.0045 * S, 0.0032 * S], 8, 6);
        cardHost.add(makeMesh(`mantis_walk_leg_${tag}`, legGeo, matMantis));
        legGeo.dispose();
    }

    // 4. Brass Corner Clasps, Nameplate & Corner Stat Pips
    const cornerPts = [
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.014 * S],
        [0.014 * S, 0.014 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]
    ];
    const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.cardD + 0.008 * S, 0.0025 * S, { cornerRadius: 0.003 * S }));
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const cornerConfigs = [
        ['bl', -L.cardW * 0.5 - 0.003 * S, -L.cardH * 0.5 - 0.003 * S, 0],
        ['br', L.cardW * 0.5 + 0.003 * S, -L.cardH * 0.5 - 0.003 * S, Math.PI * 0.5],
        ['tr', L.cardW * 0.5 + 0.003 * S, L.cardH * 0.5 + 0.003 * S, Math.PI],
        ['tl', -L.cardW * 0.5 - 0.003 * S, L.cardH * 0.5 + 0.003 * S, -Math.PI * 0.5]
    ];
    for (const [tag, cx, cy, rz] of cornerConfigs) {
        const cMesh = makeMesh(`card_corner_clasp_${tag}`, cornerGeo, matBrass);
        cMesh.position.set(cx, cy, 0);
        cMesh.rotation.z = rz;
        cardHost.add(cMesh);

        const sx = cx + (cx < 0 ? 0.012 * S : -0.012 * S);
        const sy = cy + (cy < 0 ? 0.012 * S : -0.012 * S);
        const fStud = makeMesh(`card_corner_rivet_f_${tag}`, studGeo, matBrass);
        fStud.position.set(sx, sy, L.cardD * 0.5 + 0.005 * S);
        cardHost.add(fStud);

        const bStud = makeMesh(`card_corner_rivet_b_${tag}`, studGeo, matBrass);
        bStud.position.set(sx, sy, -L.cardD * 0.5 - 0.005 * S);
        cardHost.add(bStud);
    }
    cornerGeo.dispose();
    studGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.50, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4));
    const plateMesh = makeMesh('card_bottom_nameplate', plateGeo, matBrass);
    plateMesh.position.set(0, -L.cardH * 0.5 + 0.013 * S, L.cardD * 0.5 + 0.002 * S);
    cardHost.add(plateMesh);
    plateGeo.dispose();

    const pipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S], [L.rPip, -0.005 * S], [L.rPip * 1.05, 0.005 * S], [L.rPip * 0.72, 0.006 * S], [0, 0.002 * S]
    ], 14));
    const pipGemGeo = new THREE.SphereGeometry(L.rPip * 0.52, 10, 8);
    for (const [tag, px] of [['atk', -L.cardW * 0.36], ['hp', L.cardW * 0.36]]) {
        const py = -L.cardH * 0.5 + 0.022 * S;
        const ring = makeMesh(`card_stat_ring_${tag}`, pipRingGeo, matBrass);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(px, py, L.cardD * 0.5 + 0.003 * S);
        cardHost.add(ring);

        const pGem = makeMesh(`card_stat_gem_${tag}`, pipGemGeo, matGlow, false);
        pGem.scale.set(1, 1, 0.55);
        pGem.position.set(px, py, L.cardD * 0.5 + 0.007 * S);
        cardHost.add(pGem);
    }
    pipRingGeo.dispose();
    pipGemGeo.dispose();

    // 5. Structural Toggle: Sculpted Wooden Display Stand vs. Bare Hanging Bail Ring
    if (hasDisplayStand) {
        const plinthW = L.cardW * 1.14;
        const plinthD = 0.135 * S;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, plinthD, 0.008 * S, 2, 2.4, 0.94));
        const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
        plinthMesh.position.set(0, L.plinthH * 0.5, -0.012 * S);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW * 0.92, 0.009 * S, plinthD * 0.92, 0.003 * S, 1, 2.4));
        const trimMesh = makeMesh('stand_plinth_trim', trimGeo, matBrass);
        trimMesh.position.set(0, L.plinthH * 0.18, -0.012 * S);
        animGroup.add(trimMesh);
        trimGeo.dispose();

        const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.88, 0.020 * S, 0.018 * S, 0.004 * S, 1, 2.3));
        const frontLip = makeMesh('stand_front_cradle_lip', frontLipGeo, matWood);
        frontLip.position.set(0, L.plinthH + 0.005 * S, L.cardD * 0.5 + 0.010 * S);
        animGroup.add(frontLip);
        frontLipGeo.dispose();

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const bx = sgn * L.cardW * 0.32;
            const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.024 * S, 0.004 * S, 1, 2.3));
            const brk = makeMesh(`stand_brass_cradle_${tag}`, brkGeo, matBrass);
            brk.position.set(bx, L.plinthH + 0.006 * S, L.cardD * 0.5 + 0.006 * S);
            animGroup.add(brk);
            brkGeo.dispose();

            const strut = makeStrutBetween(
                `stand_rear_easel_strut_${tag}`,
                [bx, L.plinthH * 0.72, -0.068 * S],
                [bx, L.cardBaseY + L.cardH * 0.44, -L.cardD * 0.5 - 0.018 * S],
                [0.008 * S, 0.007 * S],
                matWood,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
            markNamedPart(strut);
        }

        const crossBar = makeStrutBetween(
            'stand_rear_crossbar',
            [-L.cardW * 0.34, L.plinthH + 0.062 * S, -0.056 * S],
            [L.cardW * 0.34, L.plinthH + 0.062 * S, -0.056 * S],
            0.0065 * S,
            matBrass,
            { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
        animGroup.add(crossBar);
    } else {
        const bailPts = [];
        const rBail = 0.020 * S;
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bailPts.push([Math.cos(a) * rBail, L.cardH * 0.5 + 0.036 * S + Math.sin(a) * rBail, 0]);
        }
        const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0048 * S, 16, 8, { closed: true }));
        cardHost.add(markNamedPart(makeMesh('card_top_hanging_bail', bailGeo, matBrass)));
        bailGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_mantis_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}