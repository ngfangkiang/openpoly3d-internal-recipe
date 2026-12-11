// Asset: slotted_chess_bishop | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Staunton-inspired vinyl-chibi slotted chess bishop with sculpted diagonal mitre cleft,
// weighted stepped pedestal, brass inlays, heraldic crest decal, and localized night-mode core.

export const meta = {
    id: 'slotted_chess_bishop',
    name: 'Slotted Chess Bishop',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'bishop', 'boardgame', 'tabletop', 'staunton', 'slotted', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        materialStyle: { type: 'select', group: 'style', default: 'ivory_brass', options: ['ivory_brass', 'ebony_gold', 'walnut_silver', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mitreHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasInlayRingAndPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Ivory & Brass',
            values: { materialStyle: 'ivory_brass', accentColor: '', mitreHeight: 1.0, hasInlayRingAndPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Walnut Piece',
            values: { materialStyle: 'walnut_silver', accentColor: '', mitreHeight: 0.85, hasInlayRingAndPlinth: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grandmaster Ebony & Gold',
            values: { materialStyle: 'ebony_gold', accentColor: '', mitreHeight: 1.20, hasInlayRingAndPlinth: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Arcane Obsidian Night',
            values: { materialStyle: 'obsidian_jade', accentColor: '#00E5FF', mitreHeight: 1.05, hasInlayRingAndPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Tournament Ebony',
            values: { materialStyle: 'ebony_gold', accentColor: '#FF9E2C', mitreHeight: 1.15, hasInlayRingAndPlinth: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['staunton_chess_knight', 'carved_chess_rook', 'royal_chess_queen', 'inlaid_chessboard_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const materialStyle = pick(options.materialStyle, ['ivory_brass', 'ebony_gold', 'walnut_silver', 'obsidian_jade'], 'ivory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mitreHeight = clamp(options.mitreHeight, 0.85, 1.20, 1.0);
    const hasInlayRingAndPlinth = options.hasInlayRingAndPlinth !== undefined ? Boolean(options.hasInlayRingAndPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ materialStyle, accentColor, mitreHeight, hasInlayRingAndPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        ivory_brass: { body: '#F4ECDC', trim: '#7A5B3E', metal: '#D4A24C', felt: '#2E6F40', core: '#FF9E2C', crestBg: '#3A2A1C' },
        ebony_gold: { body: '#2E333B', trim: '#1F2329', metal: '#E2B44F', felt: '#8F2D3A', core: '#FF9E2C', crestBg: '#1C2026' },
        walnut_silver: { body: '#8C5E36', trim: '#59381E', metal: '#B8C4D0', felt: '#2E6F40', core: '#00E5FF', crestBg: '#3E2714' },
        obsidian_jade: { body: '#262C36', trim: '#19222B', metal: '#B8C4D0', felt: '#1E5B4C', core: '#00E5FF', crestBg: '#16242C' }
    };
    const pal = PALETTES[materialStyle] || PALETTES.ivory_brass;
    const coreHex = resolveHex(accentColor, pal.core);

    const mitreH = 0.168 * S * mitreHeight;
    const mitreBaseY = 0.304 * S;
    const mitreTopY = mitreBaseY + mitreH;
    const finialBaseY = mitreTopY - 0.008 * S;
    const rFinial = 0.025 * S;
    const totalH = finialBaseY + 0.016 * S + rFinial * 2.1;

    const L = strictLayout({
        S,
        rFelt: 0.128 * S,
        feltH: 0.011 * S,
        rBase: 0.136 * S,
        baseBotY: 0.008 * S,
        baseTopY: 0.122 * S,
        rPedTop: 0.086 * S,
        rStemBot: 0.082 * S,
        rWaist: 0.051 * S,
        rStemTop: 0.059 * S,
        stemBotY: 0.114 * S,
        stemTopY: 0.282 * S,
        rCollar: 0.094 * S,
        collarBotY: 0.274 * S,
        collarTopY: 0.312 * S,
        rMitre: 0.086 * S,
        mitreBaseY,
        mitreH,
        mitreTopY,
        slotCenterY: mitreBaseY + mitreH * 0.54,
        slotCenterZ: 0.022 * S,
        slotTiltRad: 0.66,
        finialBaseY,
        rFinial,
        totalH,
        hasInlayRingAndPlinth
    });

    const bodyMicro = materialStyle === 'walnut_silver' ? 'wood' : 'stone';
    const matBody = makeMat('mat_bishop_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04,
        microKind: bodyMicro, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bishop_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.05,
        microKind: 'stone', aoMode: 'warm'
    });
    const matFelt = makeMat('mat_bishop_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_bishop_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_bishop_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bishop_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.quadraticCurveTo(cx + r * 0.42, cy - r * 0.08, cx + r * 0.26, cy + r * 0.40);
        ctx.lineTo(cx - r * 0.26, cy + r * 0.40);
        ctx.quadraticCurveTo(cx - r * 0.42, cy - r * 0.08, cx, cy - r * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.crestBg;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.moveTo(cx + r * 0.30, cy - r * 0.26);
        ctx.lineTo(cx - r * 0.04, cy + r * 0.10);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.62, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.materialStyle] || PALETTES.ivory_brass;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_bishop_body) matByName.mat_bishop_body.color.set(p.body);
        if (matByName.mat_bishop_trim) matByName.mat_bishop_trim.color.set(p.trim);
        if (matByName.mat_bishop_felt) matByName.mat_bishop_felt.color.set(p.felt);
        if (matByName.mat_bishop_metal) matByName.mat_bishop_metal.color.set(p.metal);
        if (matByName.mat_bishop_core) {
            matByName.mat_bishop_core.color.set(g);
            setDayEmissive(matByName.mat_bishop_core, g, 0.18);
            setNightEmissive(matByName.mat_bishop_core, g, 1.35);
        }
    });

    // 1. Weighted Staunton Pedestal Base & Felt Pad
    const feltGeo = makeLatheProfile([
        [0, 0], [L.rFelt, 0], [L.rFelt, L.feltH * 0.75], [L.rFelt * 0.96, L.feltH], [0, L.feltH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('bishop_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseBotY],
        [L.rBase * 0.96, L.baseBotY],
        [L.rBase, L.baseBotY + 0.014 * S],
        [L.rBase * 0.98, L.baseBotY + 0.032 * S],
        [L.rBase * 0.86, L.baseBotY + 0.044 * S],
        [L.rBase * 0.90, L.baseBotY + 0.058 * S],
        [L.rBase * 0.74, L.baseBotY + 0.084 * S],
        [L.rPedTop, L.baseTopY - 0.010 * S],
        [L.rPedTop * 0.94, L.baseTopY],
        [0, L.baseTopY]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('bishop_pedestal_base', pedGeo, matBody)));
    pedGeo.dispose();

    // Front heraldic crest plaque + circular decal
    const plaqueW = 0.046 * S;
    const plaqueH = 0.046 * S;
    const plaqueD = 0.016 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006 * S, 2, 2.3));
    const plaqueMesh = markNamedPart(makeMesh('bishop_front_plaque', plaqueGeo, matMetal));
    plaqueMesh.position.set(0, L.baseBotY + 0.068 * S, L.rBase * 0.76);
    plaqueMesh.rotation.x = -0.24;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('bishop_crest_decal', plaqueMesh, matCrestDecal, [plaqueW * 0.84, plaqueH * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plaqueMesh
    });

    // 2. Tapered Turned Stem & Neck Collar
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBotY],
        [L.rStemBot, L.stemBotY],
        [L.rStemBot * 0.86, L.stemBotY + 0.032 * S],
        [L.rWaist * 1.18, L.stemBotY + 0.068 * S],
        [L.rWaist, L.stemBotY + 0.114 * S],
        [L.rWaist * 1.06, L.stemBotY + 0.142 * S],
        [L.rStemTop, L.stemTopY],
        [0, L.stemTopY]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('bishop_stem_shaft', stemGeo, matBody)));
    stemGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist * 1.05, L.stemBotY + 0.046 * S],
        [L.rWaist * 1.38, L.stemBotY + 0.052 * S],
        [L.rWaist * 1.38, L.stemBotY + 0.064 * S],
        [L.rWaist * 1.05, L.stemBotY + 0.070 * S]
    ], 18));
    animGroup.add(makeMesh('bishop_stem_waist_band', waistBandGeo, matTrim));
    waistBandGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarBotY],
        [L.rStemTop * 1.04, L.collarBotY],
        [L.rCollar, L.collarBotY + 0.015 * S],
        [L.rCollar, L.collarBotY + 0.024 * S],
        [L.rStemTop * 1.08, L.collarTopY],
        [0, L.collarTopY]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('bishop_neck_collar', collarGeo, matBody)));
    collarGeo.dispose();

    const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.90, L.collarBotY + 0.012 * S],
        [L.rCollar + 0.007 * S, L.collarBotY + 0.016 * S],
        [L.rCollar + 0.007 * S, L.collarBotY + 0.023 * S],
        [L.rCollar * 0.90, L.collarBotY + 0.027 * S]
    ], 22));
    animGroup.add(makeMesh('bishop_collar_bevel_ring', collarRingGeo, matMetal));
    collarRingGeo.dispose();

    // 3. Sculpted Slotted Mitre Head (Lower Cup + Rear-Upper Crown Hood + Front-Lower Cheek + Diagonal Cleft)
    const lowerCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.mitreBaseY],
        [L.rStemTop * 1.02, L.mitreBaseY],
        [L.rMitre * 0.96, L.mitreBaseY + L.mitreH * 0.20],
        [L.rMitre * 0.98, L.mitreBaseY + L.mitreH * 0.34],
        [L.rMitre * 0.72, L.mitreBaseY + L.mitreH * 0.44],
        [0, L.mitreBaseY + L.mitreH * 0.44]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('bishop_mitre_lower_cup', lowerCupGeo, matBody)));
    lowerCupGeo.dispose();

    const upperLobeH = L.mitreH * 0.78;
    const upperLobeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMitre * 0.76, upperLobeH * 0.08],
        [L.rMitre * 0.96, upperLobeH * 0.32],
        [L.rMitre * 0.86, upperLobeH * 0.62],
        [L.rMitre * 0.56, upperLobeH * 0.86],
        [L.rMitre * 0.24, upperLobeH * 0.98],
        [0, upperLobeH]
    ], 20, [0.96, 1.0, 0.80]));
    const upperLobe = markNamedPart(makeMesh('bishop_mitre_upper_lobe', upperLobeGeo, matBody));
    upperLobe.position.set(0, L.mitreBaseY + L.mitreH * 0.22, -0.017 * S);
    upperLobe.rotation.x = -0.14;
    animGroup.add(upperLobe);
    upperLobeGeo.dispose();

    const frontLobeH = L.mitreH * 0.48;
    const frontLobeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMitre * 0.64, frontLobeH * 0.12],
        [L.rMitre * 0.86, frontLobeH * 0.42],
        [L.rMitre * 0.76, frontLobeH * 0.78],
        [L.rMitre * 0.42, frontLobeH * 0.96],
        [0, frontLobeH]
    ], 18, [0.92, 1.0, 0.70]));
    const frontLobe = markNamedPart(makeMesh('bishop_mitre_front_lobe', frontLobeGeo, matBody));
    frontLobe.position.set(0, L.mitreBaseY + L.mitreH * 0.06, 0.022 * S);
    frontLobe.rotation.x = 0.24;
    animGroup.add(frontLobe);
    frontLobeGeo.dispose();

    // Recessed inner slot gorge connecting upper & lower lobes cleanly
    const slotCoreGeo = makeRoundedBox(L.rMitre * 1.14, 0.032 * S, L.rMitre * 0.88, 0.008 * S, 2, 2.2);
    const slotCore = markNamedPart(makeMesh('bishop_slot_core', slotCoreGeo, matTrim));
    slotCore.position.set(0, L.slotCenterY, 0.004 * S);
    slotCore.rotation.x = L.slotTiltRad;
    animGroup.add(slotCore);
    slotCoreGeo.dispose();

    // Twin curved metallic slot lips framing the diagonal cleft
    const upperLipPts = [];
    const lowerLipPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = (i / 8) * 2 - 1;
        const x = u * L.rMitre * 0.76;
        const arcZ = Math.sqrt(Math.max(0.08, 1 - u * u * 0.88));
        const yUp = L.slotCenterY + 0.022 * S + (1 - arcZ) * 0.014 * S;
        const zUp = 0.012 * S + arcZ * L.rMitre * 0.68;
        upperLipPts.push([x, yUp, zUp]);

        const yLo = L.slotCenterY - 0.020 * S - (1 - arcZ) * 0.010 * S;
        const zLo = 0.016 * S + arcZ * L.rMitre * 0.74;
        lowerLipPts.push([x, yLo, zLo]);
    }
    const upperLipGeo = makeTaperedTube(upperLipPts, [0.004 * S, 0.007 * S, 0.004 * S], 12, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh('bishop_slot_lip_upper', upperLipGeo, matMetal));
    upperLipGeo.dispose();

    const lowerLipGeo = makeTaperedTube(lowerLipPts, [0.004 * S, 0.007 * S, 0.004 * S], 12, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh('bishop_slot_lip_lower', lowerLipGeo, matMetal));
    lowerLipGeo.dispose();

    // Dorsal brass spine inlay for rich back-3/4 silhouette
    const spinePts = [];
    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const y = L.mitreBaseY + 0.010 * S + t * (L.mitreH - 0.014 * S);
        const bulge = Math.sin(t * Math.PI);
        const z = -(L.rStemTop * 0.92 + bulge * (L.rMitre * 0.86 - L.rStemTop * 0.50));
        spinePts.push([0, y, z]);
    }
    const spineGeo = makeTaperedTube(spinePts, [0.006 * S, 0.0085 * S, 0.0055 * S], 10, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh('bishop_dorsal_spine_inlay', spineGeo, matMetal));
    spineGeo.dispose();

    // 4. Energy Core Pivot (Localized Slot Rune Gem + Finial Crown Pip)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.slotCenterY, L.slotCenterZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const coreSlotOffset = makeOffsetGroup(corePivot, 'core_slot_offset', { rot: [L.slotTiltRad, 0, 0], pos: [0, 0, 0] });
    const slotGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rMitre * 0.68, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4)));
    coreSlotOffset.add(markNamedPart(makeMesh('bishop_slot_rune_core', slotGemGeo, matCore, false)));
    slotGemGeo.dispose();

    // 5. Turned Crown Finial
    const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.finialBaseY],
        [L.rFinial * 1.15, L.finialBaseY],
        [L.rFinial * 1.25, L.finialBaseY + 0.008 * S],
        [L.rFinial * 0.92, L.finialBaseY + 0.018 * S],
        [0, L.finialBaseY + 0.018 * S]
    ], 16));
    animGroup.add(makeMesh('bishop_finial_collar', finialCollarGeo, matMetal));
    finialCollarGeo.dispose();

    const finialOrbBaseY = L.finialBaseY + 0.013 * S;
    const finialOrbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, finialOrbBaseY],
        [L.rFinial * 0.72, finialOrbBaseY + L.rFinial * 0.25],
        [L.rFinial, finialOrbBaseY + L.rFinial * 0.95],
        [L.rFinial * 0.88, finialOrbBaseY + L.rFinial * 1.55],
        [L.rFinial * 0.42, finialOrbBaseY + L.rFinial * 1.92],
        [0, finialOrbBaseY + L.rFinial * 2.02]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('bishop_finial_orb', finialOrbGeo, matBody)));
    finialOrbGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const finialGem = makeMesh('bishop_finial_gem', finialGemGeo, matCore, false);
    finialGem.position.set(0, finialOrbBaseY + L.rFinial * 2.02, 0);
    animGroup.add(finialGem);
    finialGemGeo.dispose();

    // 6. Optional Structure Toggle: Weighted Brass Plinth Ring, Studs, Stem Flutes & Collar Brooch
    if (hasInlayRingAndPlinth) {
        const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.90, L.baseBotY + 0.010 * S],
            [L.rBase + 0.009 * S, L.baseBotY + 0.014 * S],
            [L.rBase + 0.009 * S, L.baseBotY + 0.028 * S],
            [L.rBase * 0.90, L.baseBotY + 0.032 * S]
        ], 22));
        animGroup.add(markNamedPart(makeMesh('bishop_plinth_brass_ring', plinthRingGeo, matMetal)));
        plinthRingGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const stud = makeMesh(`bishop_plinth_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(Math.cos(ang) * L.rBase * 0.89, L.baseBotY + 0.056 * S, Math.sin(ang) * L.rBase * 0.89);
            animGroup.add(stud);
        }
        studGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const flutePts = [
                [c * (L.rStemBot * 0.90), L.stemBotY + 0.016 * S, s * (L.rStemBot * 0.90)],
                [c * (L.rWaist * 1.22), L.stemBotY + 0.068 * S, s * (L.rWaist * 1.22)],
                [c * (L.rWaist * 1.06), L.stemBotY + 0.118 * S, s * (L.rWaist * 1.06)],
                [c * (L.rStemTop * 1.02), L.stemTopY - 0.010 * S, s * (L.rStemTop * 1.02)]
            ];
            const fluteGeo = makeTaperedTube(flutePts, [0.0055 * S, 0.0065 * S, 0.0055 * S], 10, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`bishop_stem_flute_${i + 1}`, fluteGeo, matMetal));
            fluteGeo.dispose();
        }

        const broochGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.2)));
        const brooch = makeMesh('bishop_collar_crest_brooch', broochGeo, matMetal);
        brooch.position.set(0, L.collarBotY + 0.020 * S, L.rCollar + 0.004 * S);
        brooch.rotation.z = Math.PI * 0.25;
        animGroup.add(brooch);
        broochGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bishop_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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