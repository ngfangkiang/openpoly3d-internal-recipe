// Asset: card_wolf_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 3D bas-relief wooden wolf carving tabletop card with optional brass corner clamps and display cradle.

export const meta = {
    id: 'card_wolf_carving',
    name: 'Wolf Carving Card',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_card', 'tabletop_token'],
    sceneTags: ['card', 'wolf', 'carving', 'boardgame', 'tabletop', 'wood', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        woodTone: { type: 'select', group: 'style', default: 'walnut', options: ['walnut', 'birch', 'ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasCornerClamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Wolf Relic',
            values: { woodTone: 'walnut', accentColor: '', cardThickness: 1.0, hasDisplayStand: true, hasCornerClamps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Birch Token',
            values: { woodTone: 'birch', accentColor: '', cardThickness: 0.75, hasDisplayStand: false, hasCornerClamps: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Ebony Display',
            values: { woodTone: 'ebony', accentColor: '#FF9E2C', cardThickness: 1.35, hasDisplayStand: true, hasCornerClamps: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Rune Edition',
            values: { woodTone: 'ebony', accentColor: '#00E5FF', cardThickness: 1.05, hasDisplayStand: true, hasCornerClamps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Birch Brass Field Card',
            values: { woodTone: 'birch', accentColor: '#C93B4B', cardThickness: 0.90, hasDisplayStand: false, hasCornerClamps: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['carved_bear_totem_card', 'nordic_rune_dice_set', 'wooden_card_deck_box', 'brass_tabletop_turn_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodTone = pick(options.woodTone, ['walnut', 'birch', 'ebony'], 'walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardThickness = clamp(options.cardThickness, 0.75, 1.35, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasCornerClamps = options.hasCornerClamps !== undefined ? Boolean(options.hasCornerClamps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodTone, accentColor, cardThickness, hasDisplayStand, hasCornerClamps, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        walnut: { wood: '#8C5B34', carving: '#CCA06E', darkWood: '#5A3820', recess: '#2D323A', brass: '#D4A24C', glow: '#FF9E2C' },
        birch: { wood: '#C89B68', carving: '#E8CCA4', darkWood: '#8A5E36', recess: '#39404A', brass: '#C9963E', glow: '#00E5FF' },
        ebony: { wood: '#40393E', carving: '#8E848A', darkWood: '#282328', recess: '#20242C', brass: '#DFB158', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodTone] || PALETTES.walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardW = 0.28 * S;
    const cardH = 0.42 * S;
    const cardD = 0.036 * S * cardThickness;
    const frameBorder = 0.024 * S;
    const recessD = Math.min(0.013 * S, cardD * 0.40);
    const standBaseH = 0.032 * S;
    const standSlotY = 0.022 * S;

    const L = strictLayout({
        S,
        cardW,
        cardH,
        cardD,
        frameBorder,
        recessD,
        innerW: cardW - frameBorder * 2,
        innerH: cardH - frameBorder * 2,
        recessFloorZ: cardD * 0.5 - recessD,
        standBaseH,
        standW: cardW * 0.84,
        standD: 0.145 * S,
        standCradleH: 0.056 * S,
        tiltRad: hasDisplayStand ? -0.14 : 0,
        cardCenterY: hasDisplayStand ? standSlotY + cardH * 0.5 : cardH * 0.5,
        cardOffsetZ: hasDisplayStand ? -0.008 * S : 0,
        wolfCenterY: cardH * 0.055,
        hasDisplayStand,
        hasCornerClamps
    });

    const matCardWood = makeMat('mat_card_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matCarving = makeMat('mat_wolf_carving', 'wood_natural', {
        color: pal.carving, roughness: 0.54, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matDarkWood = makeMat('mat_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matRecess = makeMat('mat_recess_slate', 'stone_mineral', {
        color: pal.recess, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRuneGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.055;
        ctx.strokeStyle = 'rgba(218, 174, 96, 0.78)';
        ctx.lineWidth = w * 0.014;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

        const pad2 = w * 0.095;
        ctx.strokeStyle = 'rgba(218, 174, 96, 0.35)';
        ctx.lineWidth = w * 0.006;
        ctx.strokeRect(pad2, pad2, w - pad2 * 2, h - pad2 * 2);

        const cx = w * 0.5;
        const cy = h * 0.43;
        ctx.strokeStyle = 'rgba(226, 188, 114, 0.30)';
        ctx.lineWidth = w * 0.006;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.19, cy + Math.sin(a) * w * 0.19);
            ctx.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(232, 198, 128, 0.85)';
        ctx.font = `bold ${Math.round(w * 0.075)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FENRIR · IV', cx, h * 0.885, w * 0.72);
    }, { width: 512, height: 768, roughness: 0.62, metalness: 0.18 });

    const backDecalMat = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(218, 174, 96, 0.75)';
        ctx.lineWidth = w * 0.016;
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);

        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.36);
        ctx.lineTo(cx + w * 0.18, cy);
        ctx.lineTo(cx, cy + w * 0.36);
        ctx.lineTo(cx - w * 0.18, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(218, 174, 96, 0.82)';
        ctx.font = `bold ${Math.round(w * 0.068)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOTEM ARCANA', cx, h * 0.14, w * 0.68);
        ctx.fillText('NO. 04', cx, h * 0.86, w * 0.52);
    }, { width: 512, height: 768, roughness: 0.64, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodTone] || PALETTES.walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_wood) matByName.mat_card_wood.color.set(p.wood);
        if (matByName.mat_wolf_carving) matByName.mat_wolf_carving.color.set(p.carving);
        if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
        if (matByName.mat_recess_slate) matByName.mat_recess_slate.color.set(p.recess);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.28);
            setNightEmissive(matByName.mat_rune_glow, g, 1.50);
        }
    });

    const cardHost = makeOffsetGroup(animGroup, 'card_tilt_offset', {
        rot: [L.tiltRad, 0, 0],
        pos: [0, L.cardCenterY, L.cardOffsetZ]
    });

    // Primary Card Frame & Recessed Front Basin
    const frameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.cardW, L.cardH, L.cardD, L.frameBorder, L.recessD, 0.004 * S, { face: '+z' })
    );
    const frameMesh = markNamedPart(makeMesh('card_frame_panel', frameGeo, matCardWood));
    cardHost.add(frameMesh);
    frameGeo.dispose();

    const inlayThick = 0.007 * S;
    const inlayGeo = makeRoundedBox(L.innerW - 0.004 * S, L.innerH - 0.004 * S, inlayThick, 0.002 * S, 1, 2.4);
    const inlayMesh = markNamedPart(makeMesh('card_recess_inlay', inlayGeo, matRecess));
    inlayMesh.position.set(0, 0, L.recessFloorZ + inlayThick * 0.5 - 0.002 * S);
    cardHost.add(inlayMesh);
    inlayGeo.dispose();

    const reliefBaseZ = L.recessFloorZ + inlayThick - 0.002 * S;

    mountSurfaceDecal('card_front_rune_decal', inlayMesh, frontDecalMat, [L.innerW * 0.94, L.innerH * 0.94], {
        face: '+z', surfaceOffset: 0.0045, parent: cardHost
    });

    // Back-3/4 Articulated Card Backing & Medallion
    const backPlateThick = 0.007 * S;
    const backPlateGeo = makeRoundedBox(L.innerW * 0.96, L.innerH * 0.96, backPlateThick, 0.0025 * S, 1, 2.4);
    const backPlateMesh = markNamedPart(makeMesh('card_back_plate', backPlateGeo, matDarkWood));
    backPlateMesh.position.set(0, 0, -L.cardD * 0.5 - backPlateThick * 0.32);
    cardHost.add(backPlateMesh);
    backPlateGeo.dispose();

    mountSurfaceDecal('card_back_emblem_decal', backPlateMesh, backDecalMat, [L.innerW * 0.90, L.innerH * 0.90], {
        face: '-z', surfaceOffset: 0.0045, parent: cardHost
    });

    const backRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.056 * S], [0.044 * S, 0.032 * S], [0.044 * S, -0.032 * S],
        [0, -0.056 * S], [-0.044 * S, -0.032 * S], [-0.044 * S, 0.032 * S]
    ], 0.008 * S, 0.0025 * S, { bevelSegments: 2 }));
    const backMedallion = makeMesh('card_back_medallion', backRingGeo, matBrass);
    backMedallion.position.set(0, 0, -L.cardD * 0.5 - backPlateThick * 0.72);
    cardHost.add(backMedallion);
    backRingGeo.dispose();

    // Side Edge Brass Inlay Strips (Top-Down & Profile Detail)
    const sideStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, L.cardH * 0.62, L.cardD * 0.44, 0.002 * S, 1, 2.3));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const strip = makeMesh(`card_edge_trim_${side}`, sideStripGeo, matBrass);
        strip.position.set(sx * (L.cardW * 0.5 + 0.001 * S), 0, 0);
        cardHost.add(strip);
    }
    sideStripGeo.dispose();

    // Bottom Carved Nameplate & Power Gem
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.76, 0.036 * S, 0.012 * S, 0.0035 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('card_title_plaque', plaqueGeo, matDarkWood));
    plaqueMesh.position.set(0, -L.cardH * 0.34, reliefBaseZ + 0.004 * S);
    cardHost.add(plaqueMesh);
    plaqueGeo.dispose();

    const plaqueTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.70, 0.006 * S, 0.007 * S, 0.0015 * S, 1, 2.2));
    const plaqueTrim = makeMesh('card_title_trim', plaqueTrimGeo, matBrass);
    plaqueTrim.position.set(0, -L.cardH * 0.34 + 0.016 * S, reliefBaseZ + 0.009 * S);
    cardHost.add(plaqueTrim);
    plaqueTrimGeo.dispose();

    const powerGemGeo = makeBeveledExtrude([
        [0, 0.014 * S], [0.010 * S, 0], [0, -0.014 * S], [-0.010 * S, 0]
    ], 0.009 * S, 0.0025 * S, { bevelSegments: 2 });
    const powerGem = makeMesh('card_power_gem', powerGemGeo, matRuneGlow);
    powerGem.position.set(0, -L.cardH * 0.34, reliefBaseZ + 0.011 * S);
    cardHost.add(powerGem);
    powerGemGeo.dispose();

    // Sculpted 3D Bas-Relief Wolf Head Carving
    const wolfGroup = makeGroup('wolf_relief_group');
    wolfGroup.position.set(0, L.wolfCenterY, reliefBaseZ);
    cardHost.add(wolfGroup);

    const maneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.088 * S],
        [0.048 * S, 0.072 * S],
        [0.088 * S, 0.036 * S],
        [0.072 * S, 0.012 * S],
        [0.094 * S, -0.024 * S],
        [0.064 * S, -0.056 * S],
        [0.038 * S, -0.098 * S],
        [0.004 * S, -0.118 * S],
        [-0.034 * S, -0.096 * S],
        [-0.068 * S, -0.052 * S],
        [-0.091 * S, -0.020 * S],
        [-0.070 * S, 0.014 * S],
        [-0.085 * S, 0.040 * S],
        [-0.046 * S, 0.074 * S]
    ], 0.016 * S, 0.004 * S, { bevelSegments: 2 }));
    const maneMesh = markNamedPart(makeMesh('wolf_mane_ruff', maneGeo, matDarkWood));
    maneMesh.position.set(0, -0.008 * S, 0.006 * S);
    wolfGroup.add(maneMesh);
    maneGeo.dispose();

    const craniumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.096 * S, 0.024 * S, 0.012 * S, 2, 2.35, 0.90));
    const craniumMesh = markNamedPart(makeMesh('wolf_cranium_dome', craniumGeo, matCarving));
    craniumMesh.position.set(0, 0.016 * S, 0.015 * S);
    wolfGroup.add(craniumMesh);
    craniumGeo.dispose();

    const cheekPts = [
        [0, 0.026 * S], [0.052 * S, 0.010 * S], [0.036 * S, -0.028 * S], [-0.006 * S, -0.020 * S]
    ];
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const pts = sx > 0 ? cheekPts : cheekPts.map(([x, y]) => [-x, y]).reverse();
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.016 * S, 0.0035 * S, { bevelSegments: 2 }));
        const cheek = makeMesh(`wolf_cheek_tuft_${side}`, cheekGeo, matCarving);
        cheek.position.set(sx * 0.036 * S, -0.014 * S, 0.015 * S);
        wolfGroup.add(cheek);
        cheekGeo.dispose();
    }

    const earOuterPts = [
        [-0.024 * S, -0.012 * S], [0.024 * S, -0.016 * S], [0.012 * S, 0.068 * S], [-0.014 * S, 0.032 * S]
    ];
    const earInnerPts = [
        [-0.012 * S, -0.004 * S], [0.012 * S, -0.006 * S], [0.006 * S, 0.044 * S]
    ];
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const oPts = sx > 0 ? earOuterPts : earOuterPts.map(([x, y]) => [-x, y]).reverse();
        const iPts = sx > 0 ? earInnerPts : earInnerPts.map(([x, y]) => [-x, y]).reverse();
        const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(oPts, 0.018 * S, 0.0035 * S, { bevelSegments: 2 }));
        const earMesh = markNamedPart(makeMesh(`wolf_ear_${side}`, earGeo, matCarving));
        earMesh.position.set(sx * 0.044 * S, 0.068 * S, 0.014 * S);
        earMesh.rotation.z = sx * -0.14;
        wolfGroup.add(earMesh);
        earGeo.dispose();

        const earInGeo = makeBeveledExtrude(iPts, 0.009 * S, 0.002 * S, { bevelSegments: 1 });
        const earInMesh = makeMesh(`wolf_ear_inner_${side}`, earInGeo, matDarkWood);
        earInMesh.position.set(sx * 0.044 * S, 0.068 * S, 0.021 * S);
        earInMesh.rotation.z = sx * -0.14;
        wolfGroup.add(earInMesh);
        earInGeo.dispose();
    }

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.015 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const brow = makeMesh(`wolf_brow_${side}`, browGeo, matCarving);
        brow.position.set(sx * 0.026 * S, 0.034 * S, 0.025 * S);
        brow.rotation.z = sx * 0.24;
        wolfGroup.add(brow);
    }
    browGeo.dispose();

    const eyePts = [
        [-0.014 * S, 0], [0, 0.0075 * S], [0.014 * S, 0], [0, -0.0065 * S]
    ];
    const eyeGeo = makeBeveledExtrude(eyePts, 0.009 * S, 0.002 * S, { bevelSegments: 1 });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const eye = markNamedPart(makeMesh(`wolf_eye_${side}`, eyeGeo, matRuneGlow));
        eye.position.set(sx * 0.026 * S, 0.019 * S, 0.026 * S);
        eye.rotation.z = sx * 0.26;
        wolfGroup.add(eye);
    }
    eyeGeo.dispose();

    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.058 * S, 0.030 * S, 0.010 * S, 2, 2.35, 0.74));
    const snoutMesh = markNamedPart(makeMesh('wolf_snout_bridge', snoutGeo, matCarving));
    snoutMesh.position.set(0, -0.016 * S, 0.026 * S);
    wolfGroup.add(snoutMesh);
    snoutGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.011 * S], [0.016 * S, 0.005 * S], [0.011 * S, -0.010 * S], [0, -0.014 * S], [-0.011 * S, -0.010 * S], [-0.016 * S, 0.005 * S]
    ], 0.014 * S, 0.003 * S, { bevelSegments: 2 }));
    const noseMesh = markNamedPart(makeMesh('wolf_nose_tip', noseGeo, matDarkWood));
    noseMesh.position.set(0, -0.036 * S, 0.038 * S);
    wolfGroup.add(noseMesh);
    noseGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.034 * S, 0.014 * S], [0.034 * S, 0.014 * S], [0.024 * S, -0.024 * S],
        [0, -0.044 * S], [-0.024 * S, -0.024 * S]
    ], 0.020 * S, 0.004 * S, { bevelSegments: 2 }));
    const jawMesh = markNamedPart(makeMesh('wolf_jaw_chin', jawGeo, matCarving));
    jawMesh.position.set(0, -0.056 * S, 0.020 * S);
    wolfGroup.add(jawMesh);
    jawGeo.dispose();

    const fangGeo = makeBeveledExtrude([
        [-0.006 * S, 0.008 * S], [0.006 * S, 0.008 * S], [0, -0.014 * S]
    ], 0.009 * S, 0.0018 * S, { bevelSegments: 1 });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const fang = makeMesh(`wolf_fang_${side}`, fangGeo, matBrass);
        fang.position.set(sx * 0.016 * S, -0.050 * S, 0.030 * S);
        wolfGroup.add(fang);
    }
    fangGeo.dispose();

    // Energy Core Pivot (Glowing Forehead Moon Crest)
    const corePivot = mountPivotAtLocal('core_pivot', cardHost, [0, L.wolfCenterY + 0.056 * S, reliefBaseZ + 0.022 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    });

    const moonBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.017 * S], [0.015 * S, 0], [0, -0.017 * S], [-0.015 * S, 0]
    ], 0.008 * S, 0.002 * S, { bevelSegments: 1 }));
    corePivot.add(markNamedPart(makeMesh('wolf_moon_bezel', moonBezelGeo, matBrass)));
    moonBezelGeo.dispose();

    const moonCoreGeo = makeBeveledExtrude([
        [0, 0.011 * S], [0.0095 * S, 0], [0, -0.011 * S], [-0.0095 * S, 0]
    ], 0.010 * S, 0.0018 * S, { bevelSegments: 1 });
    const moonCore = markNamedPart(makeMesh('wolf_moon_core', moonCoreGeo, matRuneGlow));
    moonCore.position.set(0, 0, 0.003 * S);
    corePivot.add(moonCore);
    moonCoreGeo.dispose();

    // Optional Structure 1: Brass Corner Clamps, Rivets & Top Crest Bail
    if (hasCornerClamps) {
        const clampArm = 0.044 * S;
        const clampThick = 0.014 * S;
        const cornerPts = [
            [0, 0], [clampArm, 0], [clampArm, -clampThick],
            [clampThick, -clampThick], [clampThick, -clampArm], [0, -clampArm]
        ];
        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const corners = [
            ['tl', -1, 1, 0],
            ['tr', 1, 1, -Math.PI * 0.5],
            ['br', 1, -1, Math.PI],
            ['bl', -1, -1, Math.PI * 0.5]
        ];
        const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.cardD + 0.010 * S, 0.0025 * S, { bevelSegments: 2 }));
        for (const [tag, sx, sy, rotZ] of corners) {
            const cMesh = makeMesh(`card_corner_clamp_${tag}`, cornerGeo, matBrass);
            cMesh.position.set(sx * (L.cardW * 0.5 + 0.003 * S), sy * (L.cardH * 0.5 + 0.003 * S), 0);
            cMesh.rotation.z = rotZ;
            cardHost.add(cMesh);

            const riv = makeMesh(`card_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.cardW * 0.5 - 0.007 * S), sy * (L.cardH * 0.5 - 0.007 * S), L.cardD * 0.5 + 0.006 * S);
            cardHost.add(riv);
        }
        cornerGeo.dispose();
        rivetGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.036 * S, 0], [0.036 * S, 0], [0.022 * S, 0.024 * S], [0, 0.034 * S], [-0.022 * S, 0.024 * S]
        ], L.cardD * 0.58, 0.003 * S, { bevelSegments: 2 }));
        const topCrest = markNamedPart(makeMesh('card_top_crest', crestGeo, matBrass));
        topCrest.position.set(0, L.cardH * 0.5 - 0.004 * S, 0);
        cardHost.add(topCrest);
        crestGeo.dispose();
    }

    // Optional Structure 2: Sculpted Wooden Tabletop Display Cradle
    let standGroup = null;
    if (hasDisplayStand) {
        standGroup = makeGroup('card_display_stand_group');
        animGroup.add(standGroup);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.006 * S, 2, 2.3, 0.92));
        const baseMesh = markNamedPart(makeMesh('stand_plinth_base', baseGeo, matDarkWood));
        baseMesh.position.set(0, L.standBaseH * 0.5, 0);
        standGroup.add(baseMesh);
        baseGeo.dispose();

        const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.86, 0.026 * S, 0.028 * S, 0.004 * S, 2, 2.3));
        const frontLip = makeMesh('stand_cradle_front', frontLipGeo, matCardWood);
        frontLip.position.set(0, L.standBaseH + 0.008 * S, L.cardD * 0.5 + 0.015 * S);
        standGroup.add(frontLip);
        frontLipGeo.dispose();

        const rearLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.86, L.standCradleH, 0.036 * S, 0.005 * S, 2, 2.3, 0.82));
        const rearLip = makeMesh('stand_cradle_rear', rearLipGeo, matCardWood);
        rearLip.position.set(0, L.standBaseH + L.standCradleH * 0.42, -L.cardD * 0.5 - 0.024 * S);
        standGroup.add(rearLip);
        rearLipGeo.dispose();

        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, 0], [0.012 * S, 0], [0.009 * S, 0.044 * S], [-0.009 * S, 0.044 * S]
        ], 0.042 * S, 0.0025 * S, { bevelSegments: 2 }));
        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const buttress = makeMesh(`stand_buttress_${side}`, buttressGeo, matDarkWood);
            buttress.position.set(sx * L.standW * 0.32, L.standBaseH * 0.85, -0.028 * S);
            standGroup.add(buttress);
        }
        buttressGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.62, 0.011 * S, 0.008 * S, 0.002 * S, 1, 2.2));
        const brassBar = makeMesh('stand_brass_plate', barGeo, matBrass);
        brassBar.position.set(0, L.standBaseH * 0.52, L.standD * 0.5 + 0.001 * S);
        standGroup.add(brassBar);
        barGeo.dispose();

        const pinGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const pin = makeMesh(`stand_brass_pin_${side}`, pinGeo, matBrass);
            pin.position.set(sx * L.standW * 0.25, L.standBaseH * 0.52, L.standD * 0.5 + 0.004 * S);
            standGroup.add(pin);
        }
        pinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(cardHost, { name: 'col_card_body', type: 'box', parentNode: animGroup, layer: 'pickup' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_card_stand', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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