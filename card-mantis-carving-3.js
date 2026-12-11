// Asset: card_mantis_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted tabletop collectible card with 3D high-relief praying mantis carving,
// recessed frame, ornate corner clasps, back crest medallion, and optional display plinth.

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
    sceneTags: ['card', 'mantis', 'carving', 'boardgame', 'tabletop', 'relic', 'wood', 'jade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        materialStyle: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'imperial_jade', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.02 },
        hasCornerClasps: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Mantis Card', values: { materialStyle: 'aged_oak', accentColor: '', cardHeight: 0.44, hasCornerClasps: true, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Carved Token', values: { materialStyle: 'aged_oak', accentColor: '', cardHeight: 0.36, hasCornerClasps: false, hasDisplayStand: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Jade Tablet', values: { materialStyle: 'imperial_jade', accentColor: '', cardHeight: 0.52, hasCornerClasps: true, hasDisplayStand: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Obsidian Night Sigil', values: { materialStyle: 'obsidian_gold', accentColor: '#00E5FF', cardHeight: 0.46, hasCornerClasps: true, hasDisplayStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Standing Jade Relic', values: { materialStyle: 'imperial_jade', accentColor: '#FF9E2C', cardHeight: 0.44, hasCornerClasps: true, hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_beetle_card', 'wooden_dice_tray', 'totem_mantis_idol', 'brass_card_deck_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const materialStyle = pick(options.materialStyle, ['aged_oak', 'imperial_jade', 'obsidian_gold'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardHeight = clamp(options.cardHeight, 0.36, 0.54, 0.44);
    const hasCornerClasps = options.hasCornerClasps !== undefined ? Boolean(options.hasCornerClasps) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ materialStyle, accentColor, cardHeight, hasCornerClasps, hasDisplayStand, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        aged_oak: {
            slab: '#8F5E34', frame: '#6E4523', recess: '#3C2516',
            mantis: '#4E8C4A', mantisTrim: '#6BB05A', branch: '#5A3A22',
            metal: '#D4A24C', stand: '#5A381E', glow: '#FF9E2C',
            inkBg: '#3A2314', inkFg: '#F3D8A8'
        },
        imperial_jade: {
            slab: '#2E6F56', frame: '#1E4F3D', recess: '#16352A',
            mantis: '#78C89B', mantisTrim: '#A4E4BE', branch: '#3D5B47',
            metal: '#E2B659', stand: '#4B3220', glow: '#00E5FF',
            inkBg: '#173A2E', inkFg: '#F5E4B8'
        },
        obsidian_gold: {
            slab: '#323741', frame: '#23272F', recess: '#181B22',
            mantis: '#6E8578', mantisTrim: '#98B4A3', branch: '#464C58',
            metal: '#E6B84C', stand: '#262A32', glow: '#00E5FF',
            inkBg: '#1D2129', inkFg: '#F4D58D'
        }
    };
    const pal = PALETTES[materialStyle] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardH = cardHeight * S;
    const cardW = cardH * 0.68;
    const cardD = 0.034 * S;
    const standBaseH = 0.026 * S;
    const baseY = hasDisplayStand ? standBaseH - 0.004 * S : 0;
    const frameW = cardW * 0.86;
    const frameH = cardH * 0.66;
    const frameD = 0.022 * S;
    const frameBorder = 0.020 * S;
    const recessDepth = 0.014 * S;
    const frameCenterY = baseY + cardH * 0.565;
    const frameCenterZ = cardD * 0.5 + frameD * 0.5 - 0.002 * S;
    const recessFloorZ = cardD * 0.5 + 0.012 * S;
    const plaqueW = cardW * 0.80;
    const plaqueH = cardH * 0.135;
    const plaqueD = 0.012 * S;
    const plaqueY = baseY + cardH * 0.13;
    const gemY = baseY + cardH * 0.935;
    const gemZ = cardD * 0.5 + 0.018 * S;

    const L = strictLayout({
        S, cardH, cardW, cardD, standBaseH, baseY,
        frameW, frameH, frameD, frameBorder, recessDepth,
        frameCenterY, frameCenterZ, recessFloorZ,
        plaqueW, plaqueH, plaqueD, plaqueY, gemY, gemZ,
        rMedallion: cardW * 0.25,
        rGem: 0.016 * S,
        rEye: 0.0095 * S,
        rRivet: 0.0065 * S
    });

    const isWood = materialStyle === 'aged_oak';
    const matSlab = makeMat('mat_card_slab', isWood ? 'wood_natural' : 'stone_mineral', {
        color: pal.slab, roughness: isWood ? 0.76 : 0.68, metalness: 0.03,
        microKind: isWood ? 'wood' : 'stone', aoMode: 'warm'
    });
    const matFrame = makeMat('mat_card_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.04,
        microKind: isWood ? 'wood' : 'stone', aoMode: 'warm'
    });
    const matRecess = makeMat('mat_card_recess', 'stone_mineral', {
        color: pal.recess, roughness: 0.88, metalness: 0.0,
        microKind: 'bark'
    });
    const matMantis = makeMat('mat_mantis_carving', 'primary_surface', {
        color: pal.mantis, roughness: 0.44, metalness: 0.06,
        microKind: 'scales', aoMode: 'warm'
    });
    const matMantisTrim = makeMat('mat_mantis_trim', 'organic_skin', {
        color: pal.mantisTrim, roughness: 0.38, metalness: 0.08,
        aoMode: 'warm'
    });
    const matBranch = makeMat('mat_carved_branch', 'wood_natural', {
        color: pal.branch, roughness: 0.80, metalness: 0.02,
        microKind: 'bark'
    });
    const matBrass = makeMat('mat_card_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStand = makeMat('mat_card_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.74, metalness: 0.03,
        microKind: 'wood'
    });
    const matGlow = makeMat('mat_mantis_sigil_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrontTitleDecal = makeCanvasDecal('mat_card_title_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.inkBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(w * 0.03, h * 0.10, w * 0.94, h * 0.80);
        ctx.fillStyle = pal.inkFg;
        ctx.font = `bold ${Math.round(h * 0.46)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MANTIS', w * 0.5, h * 0.52, w * 0.62);
        ctx.fillStyle = pal.metal;
        for (const px of [w * 0.12, w * 0.88]) {
            ctx.beginPath();
            ctx.arc(px, h * 0.50, h * 0.18, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.inkBg;
            ctx.font = `bold ${Math.round(h * 0.24)}px Georgia, serif`;
            ctx.fillText(px < w * 0.5 ? '3' : '5', px, h * 0.52, h * 0.30);
            ctx.fillStyle = pal.metal;
        }
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.12, transparent: false });

    const matBackCrestDecal = makeCanvasDecal('mat_card_back_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = pal.inkBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.inkFg;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx + rad * 0.22, cy);
        ctx.lineTo(cx, cy + rad * 0.52);
        ctx.lineTo(cx - rad * 0.22, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.44, cy - rad * 0.16);
        ctx.quadraticCurveTo(cx, cy - rad * 0.42, cx + rad * 0.44, cy - rad * 0.16);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.28, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.materialStyle] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_slab) matByName.mat_card_slab.color.set(p.slab);
        if (matByName.mat_card_frame) matByName.mat_card_frame.color.set(p.frame);
        if (matByName.mat_card_recess) matByName.mat_card_recess.color.set(p.recess);
        if (matByName.mat_mantis_carving) matByName.mat_mantis_carving.color.set(p.mantis);
        if (matByName.mat_mantis_trim) matByName.mat_mantis_trim.color.set(p.mantisTrim);
        if (matByName.mat_carved_branch) matByName.mat_carved_branch.color.set(p.branch);
        if (matByName.mat_card_brass) matByName.mat_card_brass.color.set(p.metal);
        if (matByName.mat_card_stand) matByName.mat_card_stand.color.set(p.stand);
        if (matByName.mat_mantis_sigil_gem) {
            matByName.mat_mantis_sigil_gem.color.set(g);
            setDayEmissive(matByName.mat_mantis_sigil_gem, g, 0.32);
            setNightEmissive(matByName.mat_mantis_sigil_gem, g, 1.45);
        }
    });

    // ---- 1. Primary Card Slab, Side Flutes & Top Crown Pediment ----
    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.012 * S, 2, 2.35));
    const slabMesh = markNamedPart(makeMesh('card_main_slab', slabGeo, matSlab));
    slabMesh.position.set(0, L.baseY + L.cardH * 0.5, 0);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.cardH * 0.56, L.cardD * 0.52, 0.003 * S, 2, 2.2));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const flute = makeMesh(`card_side_flute_${sideTag}`, fluteGeo, matFrame);
        flute.position.set(sgn * (L.cardW * 0.5 + 0.001 * S), L.baseY + L.cardH * 0.52, 0);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.44, 0.026 * S, L.cardD * 0.78, 0.008 * S, 2, 2.3));
    const crownMesh = makeMesh('card_top_crown_arch', crownGeo, matFrame);
    crownMesh.position.set(0, L.baseY + L.cardH + 0.004 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.018 * S, 0.010 * S], [0.010 * S, 0.024 * S], [0, 0.028 * S]
    ], 12));
    const finialMesh = makeMesh('card_crown_finial', finialGeo, matBrass);
    finialMesh.position.set(0, L.baseY + L.cardH + 0.012 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // ---- 2. Front Recessed Relief Niche & Bottom Title Plaque ----
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.frameW, L.frameH, L.frameD, L.frameBorder, L.recessDepth, 0.004 * S, { upAxis: '+z' }
    ));
    const frameMesh = markNamedPart(makeMesh('card_front_relief_frame', frameGeo, matFrame));
    frameMesh.position.set(0, L.frameCenterY, L.frameCenterZ);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const nicheInnerW = L.frameW - L.frameBorder * 2.04;
    const nicheInnerH = L.frameH - L.frameBorder * 2.04;
    const recessBackGeo = makeRoundedBox(nicheInnerW, nicheInnerH, 0.008 * S, 0.002 * S, 1, 2.2);
    const recessBackMesh = makeMesh('card_niche_backing', recessBackGeo, matRecess);
    recessBackMesh.position.set(0, L.frameCenterY, L.recessFloorZ - 0.004 * S);
    animGroup.add(recessBackMesh);
    recessBackGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.004 * S, 2, 2.3));
    const plaqueMesh = markNamedPart(makeMesh('card_title_plaque', plaqueGeo, matFrame));
    plaqueMesh.position.set(0, L.plaqueY, L.cardD * 0.5 + L.plaqueD * 0.5 - 0.002 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('card_title_decal', plaqueMesh, matFrontTitleDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 3. 3D High-Relief Praying Mantis Carving (Inside Niche) ----
    const cy = L.frameCenterY;
    const rz = L.recessFloorZ;
    const mS = nicheInnerW / 0.22;

    // Asymmetric diagonal carved branch + 2 leaves
    const branchGeo = makeTaperedTube([
        [-0.088 * mS, cy - 0.072 * mS, rz + 0.002 * mS],
        [-0.025 * mS, cy - 0.045 * mS, rz + 0.006 * mS],
        [0.042 * mS, cy - 0.028 * mS, rz + 0.005 * mS],
        [0.086 * mS, cy - 0.008 * mS, rz + 0.002 * mS]
    ], [0.011 * mS, 0.009 * mS, 0.007 * mS, 0.004 * mS], 12, 8);
    animGroup.add(makeMesh('carving_branch_perch', branchGeo, matBranch));
    branchGeo.dispose();

    const leafGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.022 * mS, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.34, seed: 17
    }));
    const leafL = makeMesh('carving_leaf_l', leafGeo, matMantis);
    leafL.position.set(-0.068 * mS, cy - 0.046 * mS, rz + 0.004 * mS);
    leafL.rotation.set(0.05, 0.12, 0.42);
    animGroup.add(leafL);

    const leafR = makeMesh('carving_leaf_r', leafGeo, matMantis);
    leafR.position.set(0.066 * mS, cy - 0.030 * mS, rz + 0.004 * mS);
    leafR.rotation.set(-0.05, -0.10, -0.35);
    animGroup.add(leafR);
    leafGeo.dispose();

    // Mantis sculpted abdomen (angled diagonally down-left)
    const abGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [-0.064 * mS, cy - 0.046 * mS, rz + 0.006 * mS],
        [-0.042 * mS, cy - 0.024 * mS, rz + 0.011 * mS],
        [-0.018 * mS, cy - 0.004 * mS, rz + 0.012 * mS],
        [-0.002 * mS, cy + 0.012 * mS, rz + 0.010 * mS]
    ], [0.006 * mS, 0.022 * mS, 0.020 * mS, 0.011 * mS], 12, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1] }));
    animGroup.add(markNamedPart(makeMesh('mantis_abdomen', abGeo, matMantis)));
    abGeo.dispose();

    // Carved abdomen segment ribs
    const ribGeo = makeRoundedBox(0.007 * mS, 0.032 * mS, 0.012 * mS, 0.002 * mS, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const t = i / 2;
        const rib = makeMesh(`mantis_abdomen_rib_${i + 1}`, ribGeo, matMantisTrim);
        rib.position.set((-0.050 + t * 0.026) * mS, cy + (-0.032 + t * 0.022) * mS, rz + 0.011 * mS);
        rib.rotation.z = -0.68;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Layered carved forewings over abdomen
    const wingGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.068 * mS, 0.026 * mS, 0.006 * mS, 0.25, 0.15, { segX: 8, segY: 6, oval: 0.85 }));
    const wingUpper = makeMesh('mantis_wing_upper', wingGeo, matMantisTrim);
    wingUpper.position.set(-0.030 * mS, cy - 0.004 * mS, rz + 0.015 * mS);
    wingUpper.rotation.set(0.06, -0.08, 0.72);
    animGroup.add(wingUpper);

    const wingLower = makeMesh('mantis_wing_lower', wingGeo, matMantis);
    wingLower.position.set(-0.036 * mS, cy - 0.018 * mS, rz + 0.011 * mS);
    wingLower.rotation.set(0.04, -0.06, 0.56);
    wingLower.scale.set(0.88, 0.86, 0.9);
    animGroup.add(wingLower);
    wingGeo.dispose();

    // Elongated upright mantis prothorax
    const thoraxGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [-0.004 * mS, cy + 0.008 * mS, rz + 0.010 * mS],
        [0.006 * mS, cy + 0.036 * mS, rz + 0.013 * mS],
        [0.012 * mS, cy + 0.064 * mS, rz + 0.015 * mS]
    ], [0.011 * mS, 0.009 * mS, 0.013 * mS], 10, 8));
    animGroup.add(markNamedPart(makeMesh('mantis_thorax', thoraxGeo, matMantis)));
    thoraxGeo.dispose();

    // Triangular mantis head tilted heroically
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * mS, 0.028 * mS, 0.018 * mS, 0.006 * mS, 2, 2.3, 1.38));
    const headMesh = markNamedPart(makeMesh('mantis_head', headGeo, matMantisTrim));
    headMesh.position.set(0.015 * mS, cy + 0.076 * mS, rz + 0.017 * mS);
    headMesh.rotation.set(0.08, -0.10, -0.14);
    animGroup.add(headMesh);
    headGeo.dispose();

    // Large glossy compound eyes
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    for (const [eTag, ex, ey] of [['l', 0.001, 0.083], ['r', 0.031, 0.078]]) {
        const eye = makeMesh(`mantis_eye_${eTag}`, eyeGeo, matGlow);
        eye.position.set(ex * mS, cy + ey * mS, rz + 0.021 * mS);
        eye.scale.set(1.0, 1.15, 0.85);
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    // Graceful sweeping antennae
    const antLGeo = makeTaperedTube([
        [0.008 * mS, cy + 0.086 * mS, rz + 0.014 * mS],
        [-0.018 * mS, cy + 0.110 * mS, rz + 0.010 * mS],
        [-0.058 * mS, cy + 0.118 * mS, rz + 0.006 * mS]
    ], [0.0032 * mS, 0.0022 * mS, 0.0012 * mS], 10, 6);
    animGroup.add(makeMesh('mantis_antenna_l', antLGeo, matMantisTrim));
    antLGeo.dispose();

    const antRGeo = makeTaperedTube([
        [0.022 * mS, cy + 0.084 * mS, rz + 0.014 * mS],
        [0.048 * mS, cy + 0.106 * mS, rz + 0.010 * mS],
        [0.074 * mS, cy + 0.110 * mS, rz + 0.006 * mS]
    ], [0.0032 * mS, 0.0022 * mS, 0.0012 * mS], 10, 6);
    animGroup.add(makeMesh('mantis_antenna_r', antRGeo, matMantisTrim));
    antRGeo.dispose();

    // Iconic raptorial praying forelegs (left + right scythes)
    const raptLGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0.004 * mS, cy + 0.056 * mS, rz + 0.013 * mS],
        [-0.024 * mS, cy + 0.042 * mS, rz + 0.016 * mS],
        [-0.036 * mS, cy + 0.068 * mS, rz + 0.018 * mS],
        [-0.016 * mS, cy + 0.048 * mS, rz + 0.015 * mS]
    ], [0.006 * mS, 0.009 * mS, 0.008 * mS, 0.003 * mS], 14, 7));
    animGroup.add(markNamedPart(makeMesh('mantis_scythe_arm_l', raptLGeo, matMantisTrim)));
    raptLGeo.dispose();

    const raptRGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0.018 * mS, cy + 0.054 * mS, rz + 0.013 * mS],
        [0.048 * mS, cy + 0.038 * mS, rz + 0.016 * mS],
        [0.062 * mS, cy + 0.064 * mS, rz + 0.018 * mS],
        [0.042 * mS, cy + 0.042 * mS, rz + 0.015 * mS]
    ], [0.006 * mS, 0.009 * mS, 0.008 * mS, 0.003 * mS], 14, 7));
    animGroup.add(markNamedPart(makeMesh('mantis_scythe_arm_r', raptRGeo, matMantisTrim)));
    raptRGeo.dispose();

    // Four slender walking legs gripping the carved branch
    const walkLegSpecs = [
        ['mid_l', [[-0.004, 0.012, 0.009], [-0.036, 0.016, 0.009], [-0.046, -0.042, 0.005]]],
        ['mid_r', [[0.004, 0.014, 0.009], [0.038, 0.010, 0.009], [0.032, -0.030, 0.005]]],
        ['hind_l', [[-0.018, 0.002, 0.008], [-0.058, 0.002, 0.008], [-0.072, -0.058, 0.004]]],
        ['hind_r', [[0.000, 0.004, 0.008], [0.052, -0.002, 0.008], [0.064, -0.020, 0.004]]]
    ];
    for (const [legTag, pts] of walkLegSpecs) {
        const legPts = pts.map(([px, py, pz]) => [px * mS, cy + py * mS, rz + pz * mS]);
        const legGeo = makeTaperedTube(legPts, [0.0045 * mS, 0.0036 * mS, 0.0024 * mS], 10, 6);
        animGroup.add(makeMesh(`mantis_walk_leg_${legTag}`, legGeo, matMantis));
        legGeo.dispose();
    }

    // ---- 4. Top Sigil Bezel & Animated Energy Core (`core_pivot`) ----
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGem * 1.48, 0], [L.rGem * 1.38, 0.010 * S], [L.rGem * 0.96, 0.010 * S], [0, 0.004 * S]
    ], 8));
    const bezelMesh = makeMesh('card_sigil_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.gemY, L.cardD * 0.5 + 0.002 * S);
    bezelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemY, L.gemZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('card_sigil_gem', gemGeo, matGlow));
    gemMesh.scale.set(0.88, 1.25, 0.65);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // ---- 5. Back View Detail (`-Z`): Stepped Panel & Brass Crest Medallion ----
    const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.80, L.cardH * 0.84, 0.012 * S, 0.006 * S, 2, 2.3));
    const backPanel = markNamedPart(makeMesh('card_back_panel', backPanelGeo, matFrame));
    backPanel.position.set(0, L.baseY + L.cardH * 0.5, -(L.cardD * 0.5 + 0.004 * S));
    animGroup.add(backPanel);
    backPanelGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 0.94, 0.012 * S], [0, 0.012 * S]
    ], 18));
    const backMedallion = markNamedPart(makeMesh('card_back_medallion', medGeo, matBrass));
    backMedallion.position.set(0, L.baseY + L.cardH * 0.52, -(L.cardD * 0.5 + 0.008 * S));
    backMedallion.rotation.x = -Math.PI * 0.5;
    animGroup.add(backMedallion);
    medGeo.dispose();

    mountSurfaceDecal('card_back_crest_decal', backMedallion, matBackCrestDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 6. Optional Ornate Corner Clasps & Rivets (`hasCornerClasps`) ----
    if (hasCornerClasps) {
        const claspBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.016 * S, L.cardD + 0.010 * S, 0.004 * S, 2, 2.3));
        const claspBarVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.052 * S, L.cardD + 0.014 * S, 0.004 * S, 2, 2.3));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

        const corners = [
            ['tl', 1, 1], ['tr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
        ];
        for (const [cTag, sx, sy] of corners) {
            const cx = sx * (L.cardW * 0.5 - 0.018 * S);
            const cyPos = L.baseY + L.cardH * 0.5 + sy * (L.cardH * 0.5 - 0.004 * S);
            const barH = makeMesh(`card_clasp_h_${cTag}`, claspBarHGeo, matBrass);
            barH.position.set(cx, cyPos, 0);
            animGroup.add(barH);

            const barV = makeMesh(`card_clasp_v_${cTag}`, claspBarVGeo, matBrass);
            barV.position.set(sx * (L.cardW * 0.5 - 0.002 * S), L.baseY + L.cardH * 0.5 + sy * (L.cardH * 0.5 - 0.022 * S), 0);
            animGroup.add(barV);

            const rivet = makeMesh(`card_clasp_rivet_${cTag}`, rivetGeo, matBrass);
            rivet.position.set(sx * (L.cardW * 0.5 - 0.012 * S), L.baseY + L.cardH * 0.5 + sy * (L.cardH * 0.5 - 0.012 * S), L.cardD * 0.5 + 0.007 * S);
            animGroup.add(rivet);
        }
        claspBarHGeo.dispose();
        claspBarVGeo.dispose();
        rivetGeo.dispose();
    }

    // ---- 7. Optional Tabletop Display Stand Plinth (`hasDisplayStand`) ----
    if (hasDisplayStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 1.18, L.standBaseH, 0.145 * S, 0.008 * S, 2, 2.35));
        const plinthMesh = markNamedPart(makeMesh('card_display_plinth', plinthGeo, matStand));
        plinthMesh.position.set(0, L.standBaseH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.94, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.25));
        for (const [rTag, sz] of [['front', 1], ['rear', -1]]) {
            const rail = makeMesh(`card_stand_rail_${rTag}`, railGeo, matFrame);
            rail.position.set(0, L.standBaseH + 0.010 * S, sz * (L.cardD * 0.5 + 0.009 * S));
            animGroup.add(rail);
        }
        railGeo.dispose();

        const namePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.56, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.2));
        const namePlate = makeMesh('card_stand_nameplate', namePlateGeo, matBrass);
        namePlate.position.set(0, L.standBaseH * 0.52, 0.072 * S);
        animGroup.add(namePlate);
        namePlateGeo.dispose();
    }

    // ---- 8. Hardware Sockets, Collider & Finalization ----
    addSocket('pickup_center', animGroup, [0, L.baseY + L.cardH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_mantis', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}