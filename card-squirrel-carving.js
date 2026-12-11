// Asset: card_squirrel_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted wooden tabletop card with 3D bas-relief squirrel carving, acorn, woodcut decals & optional easel stand.

export const meta = {
    id: 'card_squirrel_carving',
    name: 'Card Squirrel Carving',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_card', 'tabletop_token'],
    sceneTags: ['card', 'squirrel', 'carving', 'woodcut', 'boardgame', 'tabletop', 'totem', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'walnut', options: ['walnut', 'birch', 'ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reliefDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.40, step: 0.15 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasBrassTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Totem Card',
            values: { woodFinish: 'walnut', accentColor: '', reliefDepth: 1.0, hasDisplayStand: true, hasBrassTrim: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Birch Token',
            values: { woodFinish: 'birch', accentColor: '', reliefDepth: 0.65, hasDisplayStand: false, hasBrassTrim: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Ebony Relic',
            values: { woodFinish: 'ebony', accentColor: '#D4A24C', reliefDepth: 1.40, hasDisplayStand: true, hasBrassTrim: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Runic Ember Carving',
            values: { woodFinish: 'ebony', accentColor: '#FF9E2C', reliefDepth: 1.15, hasDisplayStand: true, hasBrassTrim: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Brass-Bound Birch',
            values: { woodFinish: 'birch', accentColor: '#3B8C5A', reliefDepth: 1.25, hasDisplayStand: false, hasBrassTrim: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['carved_wolf_totem_card', 'wooden_acorn_dice_set', 'tabletop_card_deck_box', 'artisan_wood_score_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['walnut', 'birch', 'ebony'], 'walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reliefDepth = clamp(options.reliefDepth, 0.65, 1.40, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, reliefDepth, hasDisplayStand, hasBrassTrim, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        walnut: {
            frame: '#7E512E', dark: '#54331A', carving: '#D8B284',
            acorn: '#9C6638', leaf: '#4D7B46', brass: '#D4A24C',
            felt: '#3E5B43', glow: '#FF9E2C', ink: '#3B2210', bannerBg: '#E6CFA8'
        },
        birch: {
            frame: '#B88958', dark: '#7C5430', carving: '#EED6B0',
            acorn: '#8F592C', leaf: '#568E4E', brass: '#C99A49',
            felt: '#36566E', glow: '#3B8C5A', ink: '#4A2E16', bannerBg: '#F6E7CC'
        },
        ebony: {
            frame: '#3B3430', dark: '#241F1D', carving: '#C9A477',
            acorn: '#8B562B', leaf: '#3F6B4A', brass: '#E2B656',
            felt: '#5E2A32', glow: '#00E5FF', ink: '#261910', bannerBg: '#DEC6A0'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        reliefDepth,
        standH: hasDisplayStand ? 0.044 * S : 0,
        standW: 0.340 * S,
        standD: 0.145 * S,
        cardW: 0.286 * S,
        cardH: 0.410 * S,
        coreD: 0.016 * S,
        frontPanelD: 0.022 * S,
        backPanelD: 0.014 * S,
        borderW: 0.024 * S,
        recessD: 0.013 * S,
        cardBaseY: hasDisplayStand ? 0.030 * S : 0,
        cardCenterY: (hasDisplayStand ? 0.030 * S : 0) + 0.205 * S,
        reliefZ: 0.022 * S * reliefDepth
    });

    const zFrontOuter = L.coreD * 0.5 + L.frontPanelD - 0.004 * S;
    const zFrontPanelCenter = L.coreD * 0.5 + L.frontPanelD * 0.5 - 0.004 * S;
    const zRecessFloor = zFrontOuter - L.recessD;
    const zBackPanelCenter = -L.coreD * 0.5 - L.backPanelD * 0.5 + 0.004 * S;
    const zBackOuter = -L.coreD * 0.5 - L.backPanelD + 0.004 * S;

    const matFrame = makeMat('mat_card_wood_frame', 'wood_natural', {
        color: pal.frame, roughness: 0.74, metalness: 0.03,
        microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_card_wood_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.80, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm'
    });
    const matCarving = makeMat('mat_squirrel_carving', 'primary_surface', {
        color: pal.carving, roughness: 0.62, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matAcorn = makeMat('mat_acorn_wood', 'organic_skin', {
        color: pal.acorn, roughness: 0.52, metalness: 0.04,
        microKind: 'wood', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_leaf_carving', 'cloth_accent', {
        color: pal.leaf, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_card_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEyeBead = makeMat('mat_squirrel_eye_bead', 'glass_clear', {
        color: '#191412', roughness: 0.10, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_card_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTopDecal = makeCanvasDecal('mat_card_title_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.ink;
        ctx.font = `700 ${Math.round(h * 0.50)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SQUIRREL', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.02, transparent: false });

    const matBotDecal = makeCanvasDecal('mat_card_stats_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = Math.max(4, h * 0.07);
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.ink;
        ctx.font = `700 ${Math.round(h * 0.46)}px Georgia, serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('0', w * 0.12, h * 0.54, w * 0.20);
        ctx.textAlign = 'center';
        ctx.font = `600 ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.fillText('FOREST TOTEM', w * 0.50, h * 0.54, w * 0.46);
        ctx.textAlign = 'right';
        ctx.font = `700 ${Math.round(h * 0.46)}px Georgia, serif`;
        ctx.fillText('1', w * 0.88, h * 0.54, w * 0.20);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.02, transparent: false });

    const matBackDecal = makeCanvasDecal('mat_card_back_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = Math.min(w, h) * 0.44;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.36, cy + Math.sin(a) * rad * 0.36);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.76, cy + Math.sin(a) * rad * 0.76);
            ctx.stroke();
        }
        ctx.fillStyle = pal.carving;
        ctx.font = `700 ${Math.round(h * 0.13)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WOODCUT', cx, cy + rad * 0.56, rad * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_wood_frame) matByName.mat_card_wood_frame.color.set(p.frame);
        if (matByName.mat_card_wood_dark) matByName.mat_card_wood_dark.color.set(p.dark);
        if (matByName.mat_squirrel_carving) matByName.mat_squirrel_carving.color.set(p.carving);
        if (matByName.mat_acorn_wood) matByName.mat_acorn_wood.color.set(p.acorn);
        if (matByName.mat_leaf_carving) matByName.mat_leaf_carving.color.set(p.leaf);
        if (matByName.mat_card_brass) matByName.mat_card_brass.color.set(p.brass);
        if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
        if (matByName.mat_card_rune_glow) {
            matByName.mat_card_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_card_rune_glow, g, 0.22);
            setNightEmissive(matByName.mat_card_rune_glow, g, 1.35);
        }
    });

    // ---- 1. Primary Carved Card Slab & Recessed Front/Back Frames ----
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.cardW - 0.012 * S, L.cardH - 0.012 * S, L.coreD, 0.006 * S, 2, 2.35
    ));
    const coreMesh = markNamedPart(makeMesh('card_core_slab', coreGeo, matDarkWood));
    coreMesh.position.set(0, L.cardCenterY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const frontFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.cardW, L.cardH, L.frontPanelD, L.borderW, L.recessD, 0.004 * S, { face: '+z' }
    ));
    const frontFrameMesh = markNamedPart(makeMesh('card_front_frame', frontFrameGeo, matFrame));
    frontFrameMesh.position.set(0, L.cardCenterY, zFrontPanelCenter);
    animGroup.add(frontFrameMesh);
    frontFrameGeo.dispose();

    const backFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.cardW - 0.010 * S, L.cardH - 0.010 * S, L.backPanelD, L.borderW * 0.90, L.recessD * 0.62, 0.0035 * S, { face: '-z' }
    ));
    const backFrameMesh = markNamedPart(makeMesh('card_back_frame', backFrameGeo, matFrame));
    backFrameMesh.position.set(0, L.cardCenterY, zBackPanelCenter);
    animGroup.add(backFrameMesh);
    backFrameGeo.dispose();

    // ---- 2. Front Woodcut Title & Stat Banners ----
    const bannerW = L.cardW - L.borderW * 2.2;
    const topBarH = 0.044 * S;
    const botBarH = 0.046 * S;
    const barD = 0.010 * S;

    const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bannerW, topBarH, barD, 0.003 * S, 2, 2.4));
    const topBarMesh = markNamedPart(makeMesh('card_top_banner_bar', topBarGeo, matDarkWood));
    topBarMesh.position.set(0, L.cardCenterY + L.cardH * 0.5 - L.borderW - topBarH * 0.52, zRecessFloor + barD * 0.45);
    animGroup.add(topBarMesh);
    topBarGeo.dispose();

    mountSurfaceDecal('card_top_banner_decal', topBarMesh, matTopDecal, [bannerW * 0.92, topBarH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const botBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bannerW, botBarH, barD, 0.003 * S, 2, 2.4));
    const botBarMesh = markNamedPart(makeMesh('card_bot_banner_bar', botBarGeo, matDarkWood));
    botBarMesh.position.set(0, L.cardCenterY - L.cardH * 0.5 + L.borderW + botBarH * 0.52, zRecessFloor + barD * 0.45);
    animGroup.add(botBarMesh);
    botBarGeo.dispose();

    mountSurfaceDecal('card_bot_banner_decal', botBarMesh, matBotDecal, [bannerW * 0.92, botBarH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 3. Back Face Carved Medallion & Acorn Boss (Back 3/4 Detail) ----
    const rBackMed = 0.078 * S;
    const backMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rBackMed, 0], [rBackMed * 0.94, 0.009 * S], [0, 0.009 * S]
    ], 20));
    const backMedMesh = markNamedPart(makeMesh('card_back_medallion', backMedGeo, matDarkWood));
    backMedMesh.rotation.x = -Math.PI * 0.5;
    backMedMesh.position.set(0, L.cardCenterY, zBackOuter + L.recessD * 0.52);
    animGroup.add(backMedMesh);
    backMedGeo.dispose();

    mountSurfaceDecal('card_back_crest_decal', backMedMesh, matBackDecal, [rBackMed * 1.72, rBackMed * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backBossGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0.004 * S], [0.022 * S, 0.016 * S], [0.014 * S, 0.028 * S], [0, 0.032 * S]
    ], 12);
    const backBossMesh = makeMesh('card_back_acorn_boss', backBossGeo, matCarving);
    backBossMesh.rotation.x = -Math.PI * 0.5;
    backBossMesh.position.set(0, L.cardCenterY + 0.004 * S, zBackOuter + L.recessD * 0.52 - 0.006 * S);
    animGroup.add(backBossMesh);
    backBossGeo.dispose();

    // ---- 4. Hero 3D Bas-Relief Squirrel Carving ----
    const sqY = L.cardCenterY - 0.006 * S;
    const sqBaseZ = zRecessFloor - 0.006 * S;
    const rZ = L.reliefZ;

    // Perched gnarled oak branch under squirrel
    const branchPts = [
        [-0.095 * S, sqY - 0.088 * S, sqBaseZ + rZ * 0.36],
        [-0.032 * S, sqY - 0.076 * S, sqBaseZ + rZ * 0.52],
        [0.036 * S, sqY - 0.080 * S, sqBaseZ + rZ * 0.48],
        [0.094 * S, sqY - 0.068 * S, sqBaseZ + rZ * 0.34]
    ];
    const branchGeo = makeTaperedTube(branchPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.006 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('squirrel_branch', branchGeo, matDarkWood)));
    branchGeo.dispose();

    // Two beveled oak leaves on branch ends
    const leafPts = [
        [0, 0], [0.014 * S, 0.010 * S], [0.010 * S, 0.022 * S], [0.017 * S, 0.034 * S],
        [0.007 * S, 0.044 * S], [0, 0.052 * S], [-0.007 * S, 0.044 * S],
        [-0.017 * S, 0.034 * S], [-0.010 * S, 0.022 * S], [-0.014 * S, 0.010 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.009 * S, 0.0025 * S, { cornerRadius: 0.002 * S }));
    for (const [idx, lx, ly, lrot] of [
        [1, -0.078 * S, sqY - 0.084 * S, 0.92],
        [2, 0.074 * S, sqY - 0.074 * S, -0.78]
    ]) {
        const lf = makeMesh(`squirrel_leaf_${idx}`, leafGeo, matLeaf);
        lf.position.set(lx, ly, sqBaseZ + rZ * 0.42);
        lf.rotation.set(0.08, 0, lrot + (rand() - 0.5) * 0.06);
        animGroup.add(lf);
    }
    leafGeo.dispose();

    // Plump chibi squirrel torso & haunch
    const torsoGeo = makeSmoothBlob(0.044 * S, { wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.2, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.58 * reliefDepth, seed: 11 });
    const torsoMesh = markNamedPart(makeMesh('squirrel_torso', torsoGeo, matCarving));
    torsoMesh.position.set(0.008 * S, sqY - 0.016 * S, sqBaseZ + rZ * 0.56);
    torsoMesh.rotation.z = -0.18;
    animGroup.add(torsoMesh);
    torsoGeo.dispose();

    const haunchGeo = makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.62 * reliefDepth, seed: 17 });
    const haunchMesh = makeMesh('squirrel_haunch', haunchGeo, matCarving);
    haunchMesh.position.set(-0.012 * S, sqY - 0.048 * S, sqBaseZ + rZ * 0.58);
    animGroup.add(haunchMesh);
    haunchGeo.dispose();

    const chestTuftGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 0.82, scaleY: 1.15, scaleZ: 0.52 * reliefDepth, seed: 23 });
    const chestTuftMesh = makeMesh('squirrel_chest_tuft', chestTuftGeo, matAcorn);
    chestTuftMesh.position.set(0.032 * S, sqY - 0.008 * S, sqBaseZ + rZ * 0.68);
    animGroup.add(chestTuftMesh);
    chestTuftGeo.dispose();

    // Squirrel head, muzzle, ears, glossy bead eye & button nose
    const headX = 0.026 * S;
    const headY = sqY + 0.054 * S;
    const headGeo = makeSmoothBlob(0.036 * S, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.04, scaleY: 0.96, scaleZ: 0.62 * reliefDepth, seed: 31 });
    const headMesh = markNamedPart(makeMesh('squirrel_head', headGeo, matCarving));
    headMesh.position.set(headX, headY, sqBaseZ + rZ * 0.64);
    animGroup.add(headMesh);
    headGeo.dispose();

    const muzzleGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.66 * reliefDepth, seed: 37 });
    const muzzleMesh = makeMesh('squirrel_muzzle', muzzleGeo, matCarving);
    muzzleMesh.position.set(headX + 0.028 * S, headY - 0.004 * S, sqBaseZ + rZ * 0.72);
    animGroup.add(muzzleMesh);
    muzzleGeo.dispose();

    const earGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0.003 * S], [0.010 * S, 0.018 * S], [0.005 * S, 0.032 * S], [0, 0.036 * S]
    ], 10, [1.0, 1.0, 0.62]);
    const earL = makeMesh('squirrel_ear_l', earGeo, matCarving);
    earL.position.set(headX - 0.008 * S, headY + 0.024 * S, sqBaseZ + rZ * 0.66);
    earL.rotation.z = 0.24;
    animGroup.add(earL);

    const earR = makeMesh('squirrel_ear_r', earGeo, matAcorn);
    earR.position.set(headX + 0.008 * S, headY + 0.026 * S, sqBaseZ + rZ * 0.50);
    earR.rotation.z = -0.10;
    animGroup.add(earR);
    earGeo.dispose();

    const rEye = 0.0075 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const eyeMesh = markNamedPart(makeMesh('squirrel_eye_bead', eyeGeo, matEyeBead));
    eyeMesh.position.set(headX + 0.013 * S, headY + 0.006 * S, sqBaseZ + rZ * 0.64 + 0.021 * S * reliefDepth);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const rNose = 0.0055 * S;
    const noseGeo = new THREE.SphereGeometry(rNose, 8, 6);
    const noseMesh = makeMesh('squirrel_nose', noseGeo, matDarkWood);
    noseMesh.position.set(headX + 0.044 * S, headY - 0.001 * S, sqBaseZ + rZ * 0.72 + 0.010 * S * reliefDepth);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    // Iconic curled bushy tail with carved wood-gouge ridge ribs
    const tailPts = [
        [-0.022 * S, sqY - 0.056 * S, sqBaseZ + rZ * 0.44],
        [-0.068 * S, sqY - 0.044 * S, sqBaseZ + rZ * 0.58],
        [-0.086 * S, sqY + 0.006 * S, sqBaseZ + rZ * 0.66],
        [-0.072 * S, sqY + 0.068 * S, sqBaseZ + rZ * 0.70],
        [-0.036 * S, sqY + 0.094 * S, sqBaseZ + rZ * 0.64],
        [-0.018 * S, sqY + 0.072 * S, sqBaseZ + rZ * 0.54]
    ];
    const tailGeo = makeTaperedTube(tailPts, [
        0.014 * S, 0.026 * S, 0.032 * S, 0.029 * S, 0.021 * S, 0.011 * S
    ], 18, 10, { aspect: 0.68, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('squirrel_tail_main', tailGeo, matCarving)));
    tailGeo.dispose();

    for (const [ri, rx, ry, rrot] of [
        [1, -0.066 * S, sqY - 0.008 * S, 0.35],
        [2, -0.058 * S, sqY + 0.048 * S, -0.45]
    ]) {
        const ridgeGeo = makeTaperedTube([
            [rx - 0.014 * S, ry - 0.010 * S, sqBaseZ + rZ * 0.78],
            [rx, ry, sqBaseZ + rZ * 0.90],
            [rx + 0.014 * S, ry + 0.008 * S, sqBaseZ + rZ * 0.78]
        ], [0.003 * S, 0.005 * S, 0.003 * S], 8, 6);
        const ridgeMesh = makeMesh(`squirrel_tail_ridge_${ri}`, ridgeGeo, matAcorn);
        ridgeMesh.rotation.z = rrot;
        animGroup.add(ridgeMesh);
        ridgeGeo.dispose();
    }

    // Hind foot & front paws clutching a carved acorn
    const pawGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.03, freq: 2.0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.72 * reliefDepth, seed: 41 });
    const hindFoot = makeMesh('squirrel_foot_hind', pawGeo, matCarving);
    hindFoot.position.set(0.004 * S, sqY - 0.072 * S, sqBaseZ + rZ * 0.66);
    animGroup.add(hindFoot);

    const pawL = makeMesh('squirrel_paw_l', pawGeo, matCarving);
    pawL.position.set(0.046 * S, sqY - 0.004 * S, sqBaseZ + rZ * 0.78);
    pawL.rotation.z = 0.25;
    animGroup.add(pawL);

    const pawR = makeMesh('squirrel_paw_r', pawGeo, matCarving);
    pawR.position.set(0.046 * S, sqY - 0.022 * S, sqBaseZ + rZ * 0.76);
    pawR.rotation.z = -0.20;
    animGroup.add(pawR);
    pawGeo.dispose();

    const acornX = 0.068 * S;
    const acornY = sqY - 0.014 * S;
    const acornNutGeo = makeLatheProfile([
        [0, -0.020 * S], [0.008 * S, -0.016 * S], [0.016 * S, -0.004 * S],
        [0.016 * S, 0.009 * S], [0, 0.012 * S]
    ], 12, [1.0, 1.0, 0.75 * reliefDepth]);
    const acornNut = markNamedPart(makeMesh('squirrel_acorn_nut', acornNutGeo, matAcorn));
    acornNut.position.set(acornX, acornY, sqBaseZ + rZ * 0.74);
    acornNut.rotation.z = -0.26;
    animGroup.add(acornNut);
    acornNutGeo.dispose();

    const acornCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S], [0.0185 * S, 0.006 * S], [0.017 * S, 0.017 * S],
        [0.009 * S, 0.022 * S], [0, 0.023 * S]
    ], 12, [1.0, 1.0, 0.78 * reliefDepth]));
    const acornCap = makeMesh('squirrel_acorn_cap', acornCapGeo, matDarkWood);
    acornCap.position.set(acornX, acornY, sqBaseZ + rZ * 0.74);
    acornCap.rotation.z = -0.26;
    animGroup.add(acornCap);
    acornCapGeo.dispose();

    const stemGeo = makeTaperedTube([
        [acornX + 0.006 * S, acornY + 0.020 * S, sqBaseZ + rZ * 0.74],
        [acornX + 0.010 * S, acornY + 0.032 * S, sqBaseZ + rZ * 0.76]
    ], [0.0032 * S, 0.0022 * S], 6, 6);
    animGroup.add(makeMesh('squirrel_acorn_stem', stemGeo, matDarkWood));
    stemGeo.dispose();

    // Localized emissive accent gems (<= 10% surface area)
    const rGem = 0.0065 * S;
    const gemGeo = new THREE.OctahedronGeometry(rGem, 0);
    const acornGem = makeMesh('squirrel_acorn_gem', gemGeo, matRune, false);
    acornGem.position.set(acornX + 0.002 * S, acornY - 0.003 * S, sqBaseZ + rZ * 0.74 + 0.013 * S * reliefDepth);
    animGroup.add(acornGem);

    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const pip = makeMesh(`card_rune_pip_${tag}`, gemGeo, matRune, false);
        pip.position.set(sgn * (L.cardW * 0.5 - L.borderW * 0.52), L.cardCenterY + L.cardH * 0.5 - L.borderW * 0.52, zFrontOuter + 0.002 * S);
        pip.scale.set(1.0, 1.0, 0.55);
        animGroup.add(pip);
    }
    gemGeo.dispose();

    // ---- 5. Optional Brass Corner Clasps, Rivets & Top Index Tab ----
    if (hasBrassTrim) {
        const claspPts = [
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S],
            [0.016 * S, 0.016 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]
        ];
        const claspDepth = L.coreD + L.frontPanelD + L.backPanelD - 0.002 * S;
        const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, claspDepth, 0.0025 * S, { cornerRadius: 0.002 * S }));
        const rRivet = 0.0045 * S;
        const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

        const corners = [
            ['bl', -1, -1, 0],
            ['br', 1, -1, Math.PI * 0.5],
            ['tr', 1, 1, Math.PI],
            ['tl', -1, 1, -Math.PI * 0.5]
        ];
        for (const [cid, sx, sy, rotZ] of corners) {
            const cx = sx * (L.cardW * 0.5 + 0.003 * S);
            const cy = L.cardCenterY + sy * (L.cardH * 0.5 + 0.003 * S);
            const clasp = markNamedPart(makeMesh(`card_brass_clasp_${cid}`, claspGeo, matBrass));
            clasp.position.set(cx, cy, (zFrontOuter + zBackOuter) * 0.5);
            clasp.rotation.z = rotZ;
            animGroup.add(clasp);

            for (const [ri, offX, offY] of [[1, -sx * 0.032 * S, -sy * 0.009 * S], [2, -sx * 0.009 * S, -sy * 0.032 * S]]) {
                const riv = makeMesh(`card_brass_rivet_${cid}_${ri}`, rivetGeo, matBrass);
                riv.position.set(cx + offX, cy + offY, zFrontOuter + 0.005 * S);
                animGroup.add(riv);
            }
        }
        claspGeo.dispose();
        rivetGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.3));
        const tabMesh = markNamedPart(makeMesh('card_top_brass_tab', tabGeo, matBrass));
        tabMesh.position.set(0, L.cardCenterY + L.cardH * 0.5 + 0.004 * S, 0);
        animGroup.add(tabMesh);
        tabGeo.dispose();
    }

    // ---- 6. Optional Carved Tabletop Easel Display Stand ----
    if (hasDisplayStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH * 0.68, L.standD, 0.007 * S, 2, 2.3, 0.94));
        const plinthMesh = markNamedPart(makeMesh('card_stand_plinth', plinthGeo, matDarkWood));
        plinthMesh.position.set(0, L.standH * 0.34 + 0.005 * S, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const cradleW = L.cardW + 0.022 * S;
        const cradleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            cradleW, L.standH * 0.48, L.standD * 0.62, 0.012 * S, 0.014 * S, 0.003 * S, { face: '+y' }
        ));
        const cradleMesh = makeMesh('card_stand_cradle', cradleGeo, matFrame);
        cradleMesh.position.set(0, L.standH * 0.80, 0);
        animGroup.add(cradleMesh);
        cradleGeo.dispose();

        const buttressPts = [
            [0, 0], [0.054 * S, 0], [0.010 * S, 0.072 * S], [0, 0.072 * S]
        ];
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.088 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        const buttressMesh = markNamedPart(makeMesh('card_stand_buttress', buttressGeo, matDarkWood));
        buttressMesh.rotation.y = Math.PI;
        buttressMesh.position.set(0, L.standH * 0.65, zBackOuter + 0.008 * S);
        animGroup.add(buttressMesh);
        buttressGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.016 * S, 0.008 * S, 0.002 * S, 2, 2.4));
        const plateMesh = makeMesh('card_stand_nameplate', plateGeo, matBrass);
        plateMesh.position.set(0, L.standH * 0.42, L.standD * 0.5 + 0.001 * S);
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const rFoot = 0.014 * S;
        const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, 0.007 * S], [0, 0.007 * S]], 10);
        for (const [fi, fx, fz] of [
            [1, -L.standW * 0.40, L.standD * 0.36],
            [2, L.standW * 0.40, L.standD * 0.36],
            [3, -L.standW * 0.40, -L.standD * 0.36],
            [4, L.standW * 0.40, -L.standD * 0.36]
        ]) {
            const foot = makeMesh(`card_stand_foot_${fi}`, footGeo, matFelt);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);
        }
        footGeo.dispose();
    }

    // ---- 7. Standard Pickup Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_carving_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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