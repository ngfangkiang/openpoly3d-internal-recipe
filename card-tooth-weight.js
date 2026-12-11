// Asset: card_tooth_weight | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop calibrated brass-and-iron card weight crowned with a gold-banded fang tooth and clamped playing card.

export const meta = {
    id: 'card_tooth_weight',
    name: 'Card Tooth Weight',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_token', 'card_weight'],
    sceneTags: ['boardgame', 'card', 'tooth', 'weight', 'tabletop', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothHeight: { type: 'number', group: 'proportion', default: 0.21, min: 0.15, max: 0.28, step: 0.01 },
        hasCardAndClasp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Fang Weight', values: { rarity: 'epic', accentColor: '', toothHeight: 0.21, hasCardAndClasp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Iron Token', values: { rarity: 'rare', accentColor: '', toothHeight: 0.15, hasCardAndClasp: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Dealer Weight', values: { rarity: 'legendary', accentColor: '', toothHeight: 0.28, hasCardAndClasp: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Table Weight', values: { rarity: 'epic', accentColor: '#FF9E2C', toothHeight: 0.22, hasCardAndClasp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Crimson Fang', values: { rarity: 'legendary', accentColor: '#FF3B6B', toothHeight: 0.25, hasCardAndClasp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_balance_scale', 'gilded_tarot_deck', 'bone_dice_tray', 'dealer_bell_token'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toothHeight = clamp(options.toothHeight, 0.15, 0.28, 0.21);
    const hasCardAndClasp = options.hasCardAndClasp !== undefined ? Boolean(options.hasCardAndClasp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, toothHeight, hasCardAndClasp, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { body: '#454E59', brass: '#B8C4D0', felt: '#2F6FD6', tooth: '#F6EFE2', card: '#FFF6E5', glow: '#00E5FF' },
        epic: { body: '#3A414A', brass: '#D4A24C', felt: '#C93B4B', tooth: '#F7EEDB', card: '#FFF6E5', glow: '#FF9E2C' },
        legendary: { body: '#2C313A', brass: '#E6B84C', felt: '#7C263B', tooth: '#FBF3E0', card: '#FDF1D6', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        feltH: 0.010 * S,
        baseH: 0.138 * S,
        rFoot: 0.136 * S,
        rWaist: 0.106 * S,
        rShoulder: 0.120 * S,
        rTop: 0.096 * S,
        collarH: 0.036 * S,
        rCollar: 0.062 * S,
        rToothBase: 0.050 * S,
        toothH: toothHeight * S,
        cardW: 0.146 * S,
        cardH: 0.212 * S,
        cardThick: 0.011 * S
    });

    const matFelt = makeMat('mat_weight_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBody = makeMat('mat_weight_body', 'primary_surface', {
        color: pal.body, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.72, microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_weight_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTooth = makeMat('mat_tooth_ivory', 'organic_skin', {
        color: pal.tooth, roughness: 0.36, metalness: 0.03, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matCard = makeMat('mat_card_stock', 'secondary_trim', {
        color: pal.card, roughness: 0.64, metalness: 0.02, microKind: 'cloth'
    });
    const matGem = makeMat('mat_rune_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matWeightDecal = makeCanvasDecal('mat_weight_gram_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B241B';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 78px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50g', w * 0.5, h * 0.44, w - 52);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('FANG WT', w * 0.5, h * 0.78, w - 52);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.22 });

    const matCardFrontDecal = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 12;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, w - 72, h - 72);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('V', 50, 48, 80);
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText('V', w - 50, h - 48, 80);
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.34);
        ctx.quadraticCurveTo(w * 0.58, h * 0.34, w * 0.56, h * 0.58);
        ctx.quadraticCurveTo(w * 0.48, h * 0.56, w * 0.42, h * 0.34);
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.41, h * 0.38, w * 0.16, h * 0.04);
        ctx.fillStyle = '#2C313A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOOTH', w * 0.5, h * 0.78, w - 100);
    }, { width: 384, height: 512, roughness: 0.55, metalness: 0.06 });

    const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3A1F2B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 4;
        for (let i = 0; i < 4; i++) {
            const inset = 48 + i * 24;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, inset);
            ctx.lineTo(w - inset, h * 0.5);
            ctx.lineTo(w * 0.5, h - inset);
            ctx.lineTo(inset, h * 0.5);
            ctx.closePath();
            ctx.stroke();
        }
    }, { width: 256, height: 384, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_weight_body) matByName.mat_weight_body.color.set(p.body);
        if (matByName.mat_weight_brass) matByName.mat_weight_brass.color.set(p.brass);
        if (matByName.mat_weight_felt) matByName.mat_weight_felt.color.set(p.felt);
        if (matByName.mat_tooth_ivory) matByName.mat_tooth_ivory.color.set(p.tooth);
        if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
        if (matByName.mat_rune_gem) {
            matByName.mat_rune_gem.color.set(g);
            setDayEmissive(matByName.mat_rune_gem, g, 0.38);
            setNightEmissive(matByName.mat_rune_gem, g, 1.45);
        }
    });

    // 1. Primary Weight Plinth & Felt Cushion
    const feltGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.96, L.feltH], [0, L.feltH]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('weight_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.feltH * 0.75],
        [L.rFoot, L.feltH * 0.75],
        [L.rFoot, L.baseH * 0.24],
        [L.rFoot * 0.91, L.baseH * 0.34],
        [L.rWaist, L.baseH * 0.44],
        [L.rWaist, L.baseH * 0.64],
        [L.rShoulder, L.baseH * 0.76],
        [L.rShoulder, L.baseH * 0.90],
        [L.rTop, L.baseH],
        [0, L.baseH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('weight_plinth_base', plinthGeo, matBody)));
    plinthGeo.dispose();

    // 2. Secondary Hardware: Waist Band, Rivets, Front Plaque, Rear Serial Plate & Calibration Bail
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist - 0.004 * S, L.baseH * 0.46],
        [L.rWaist + 0.008 * S, L.baseH * 0.48],
        [L.rWaist + 0.008 * S, L.baseH * 0.62],
        [L.rWaist - 0.004 * S, L.baseH * 0.64]
    ], 24));
    animGroup.add(makeMesh('weight_waist_band', waistBandGeo, matBrass));
    waistBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`weight_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * (L.rWaist + 0.007 * S), L.baseH * 0.55, Math.sin(ang) * (L.rWaist + 0.007 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.018 * S, 0.005 * S, 2, 2.4));
    const frontPlaque = markNamedPart(makeMesh('weight_front_plaque', plaqueGeo, matBrass));
    frontPlaque.position.set(0, L.baseH * 0.54, L.rShoulder * 0.92);
    animGroup.add(frontPlaque);
    plaqueGeo.dispose();

    mountSurfaceDecal('weight_gram_decal', frontPlaque, matWeightDecal, [0.074 * S, 0.050 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.040 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    const backPlate = makeMesh('weight_back_plate', backPlateGeo, matBrass);
    backPlate.position.set(0, L.baseH * 0.54, -L.rShoulder * 0.90);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const bailPts = [
        [-0.024 * S, L.baseH * 0.54, -L.rShoulder * 0.93],
        [-0.026 * S, L.baseH * 0.42, -L.rShoulder * 1.10],
        [0, L.baseH * 0.36, -L.rShoulder * 1.15],
        [0.026 * S, L.baseH * 0.42, -L.rShoulder * 1.10],
        [0.024 * S, L.baseH * 0.54, -L.rShoulder * 0.93]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.006 * S, 12, 8, { profile: 'round' });
    animGroup.add(makeMesh('weight_back_bail', bailGeo, matBrass));
    bailGeo.dispose();

    // 3. Tooth Socket Collar, Claw Prongs, Hero Curved Fang Tooth & Energy Core Gem
    const toothOffsetX = hasCardAndClasp ? -0.024 * S : 0;
    const toothOffsetZ = hasCardAndClasp ? 0.016 * S : 0;

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rCollar * 1.12, L.baseH - 0.008 * S],
        [L.rCollar * 1.08, L.baseH + L.collarH * 0.48],
        [L.rCollar * 0.94, L.baseH + L.collarH],
        [0, L.baseH + L.collarH]
    ], 18));
    const collarMesh = markNamedPart(makeMesh('tooth_collar_cup', collarGeo, matBrass));
    collarMesh.position.set(toothOffsetX, 0, toothOffsetZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const prongPts = [
            [toothOffsetX + c * L.rCollar * 0.92, L.baseH + L.collarH * 0.45, toothOffsetZ + s * L.rCollar * 0.92],
            [toothOffsetX + c * L.rToothBase * 1.08, L.baseH + L.collarH * 1.25, toothOffsetZ + s * L.rToothBase * 1.08],
            [toothOffsetX + c * L.rToothBase * 0.92, L.baseH + L.collarH * 1.95, toothOffsetZ + s * L.rToothBase * 0.92]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.009 * S, 0.007 * S, 0.003 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`tooth_prong_${i + 1}`, prongGeo, matBrass));
        prongGeo.dispose();
    }

    const toothPts = [
        [toothOffsetX, L.baseH + L.collarH * 0.55, toothOffsetZ],
        [toothOffsetX - 0.008 * S, L.baseH + L.collarH + L.toothH * 0.28, toothOffsetZ + 0.012 * S],
        [toothOffsetX - 0.022 * S, L.baseH + L.collarH + L.toothH * 0.62, toothOffsetZ + 0.028 * S],
        [toothOffsetX - 0.036 * S, L.baseH + L.collarH + L.toothH * 0.86, toothOffsetZ + 0.044 * S],
        [toothOffsetX - 0.044 * S, L.baseH + L.collarH + L.toothH, toothOffsetZ + 0.056 * S]
    ];
    const toothRadii = [L.rToothBase, L.rToothBase * 0.92, L.rToothBase * 0.66, L.rToothBase * 0.32, 0.007 * S];
    const toothGeo = makeTaperedTube(toothPts, toothRadii, 18, 14, { profile: 'round', aspect: 0.84 });
    animGroup.add(markNamedPart(makeMesh('hero_tooth_body', toothGeo, matTooth)));
    toothGeo.dispose();

    const bandPts = [];
    const bandY = L.baseH + L.collarH + L.toothH * 0.34;
    const bandCx = toothOffsetX - 0.010 * S;
    const bandCz = toothOffsetZ + 0.014 * S;
    const rBandX = L.rToothBase * 0.93;
    const rBandZ = L.rToothBase * 0.82;
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        bandPts.push([bandCx + Math.cos(a) * rBandX, bandY + Math.sin(a) * 0.006 * S, bandCz + Math.sin(a) * rBandZ]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.009 * S, 18, 8, { profile: 'strap', closed: true });
    animGroup.add(markNamedPart(makeMesh('tooth_gold_band', bandGeo, matBrass)));
    bandGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [
        toothOffsetX, L.baseH + L.collarH * 0.62, toothOffsetZ + L.rCollar * 1.04
    ], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const gemBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4));
    const gemBezel = makeMesh('tooth_gem_bezel', gemBezelGeo, matBrass);
    gemBezel.position.set(0, 0, -0.005 * S);
    corePivot.add(gemBezel);
    gemBezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const gemMesh = markNamedPart(makeMesh('tooth_rune_gem', gemGeo, matGem, false));
    gemMesh.position.set(0, 0, 0.004 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 4. Structure Knob: Clamped Tabletop Card, Brass Clasp & Calibration Pips
    if (hasCardAndClasp) {
        const cardGroup = makeGroup('card_clasp_assembly');
        cardGroup.position.set(0.044 * S, L.baseH - 0.006 * S, -0.026 * S);
        cardGroup.rotation.set(-0.08, -0.26, -0.10);
        animGroup.add(cardGroup);

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.036 * S, 0.006 * S, 2, 2.3));
        const bracketMesh = markNamedPart(makeMesh('card_slot_bracket', bracketGeo, matBrass));
        bracketMesh.position.set(0, 0.020 * S, 0);
        cardGroup.add(bracketMesh);
        bracketGeo.dispose();

        const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.042 * S, 0.004 * S, 2, 2.3));
        const jawMesh = makeMesh('card_clasp_jaw', jawGeo, matBody);
        jawMesh.position.set(0, 0.038 * S, 0);
        cardGroup.add(jawMesh);
        jawGeo.dispose();

        const knobGeo = makeLatheProfile([
            [0, -0.012 * S], [0.011 * S, -0.012 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
        ], 10);
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const knob = makeMesh(`card_clasp_knob_${tag}`, knobGeo, matBrass);
            knob.rotation.z = Math.PI * 0.5;
            knob.position.set(sgn * 0.036 * S, 0.038 * S, 0);
            cardGroup.add(knob);
        }
        knobGeo.dispose();

        const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.004 * S, 2, 2.4);
        const cardMesh = markNamedPart(makeMesh('hero_game_card', cardGeo, matCard));
        cardMesh.position.set(0, 0.024 * S + L.cardH * 0.5, 0);
        cardGroup.add(cardMesh);
        cardGeo.dispose();

        mountSurfaceDecal('card_front_decal', cardMesh, matCardFrontDecal, [L.cardW * 0.90, L.cardH * 0.90], {
            face: '+z', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: cardGroup
        });
        mountSurfaceDecal('card_back_decal', cardMesh, matCardBackDecal, [L.cardW * 0.90, L.cardH * 0.90], {
            face: '-z', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: cardGroup
        });

        const pipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.014 * S, 0.022 * S], [0.008 * S, 0.028 * S], [0.011 * S, 0.036 * S], [0, 0.038 * S]
        ], 12));
        for (const [idx, px, pz] of [[1, 0.070, 0.044], [2, -0.072, -0.046]]) {
            const pip = makeMesh(`mini_weight_pip_${idx}`, pipGeo, matBrass);
            pip.position.set(px * S, L.baseH - 0.005 * S, pz * S);
            animGroup.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseH * 0.85, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_tooth_weight', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}