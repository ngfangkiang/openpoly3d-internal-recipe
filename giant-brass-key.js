// Asset: giant_brass_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright ornate vinyl-chibi boss key with trefoil bow, leather-wrapped shaft, stepped teeth bit, spinning core gem, and skinned velvet tassel.

export const meta = {
    id: 'giant_brass_key',
    name: 'Giant Brass Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_mechanism'],
    sceneTags: ['key', 'brass', 'giant', 'boss_key', 'dungeon', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'gilded_gold', 'tarnished_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        teethStyle: { type: 'select', group: 'structure', default: 'ornate', options: ['classic', 'ornate', 'crown'] },
        hasGemAndRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Antique Boss Key', values: { finish: 'antique_brass', accentColor: '', shaftLength: 0.34, teethStyle: 'ornate', hasGemAndRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tarnished Skeleton Key', values: { finish: 'tarnished_bronze', accentColor: '', shaftLength: 0.26, teethStyle: 'classic', hasGemAndRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Vault Key', values: { finish: 'gilded_gold', accentColor: '', shaftLength: 0.42, teethStyle: 'crown', hasGemAndRibbon: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Arcane Key', values: { finish: 'antique_brass', accentColor: '#00E5FF', shaftLength: 0.38, teethStyle: 'ornate', hasGemAndRibbon: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Royal Crown Key', values: { finish: 'gilded_gold', accentColor: '#FF3B6B', shaftLength: 0.30, teethStyle: 'crown', hasGemAndRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'iron_dungeon_padlock', 'ornate_vault_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        makeSkinnedTube, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['antique_brass', 'gilded_gold', 'tarnished_bronze'], 'antique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.26, 0.42, 0.34);
    const teethStyle = pick(options.teethStyle, ['classic', 'ornate', 'crown'], 'ornate');
    const hasGemAndRibbon = options.hasGemAndRibbon !== undefined ? Boolean(options.hasGemAndRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, teethStyle, hasGemAndRibbon, nightMode, scale: S });

    const rarityMap = { tarnished_bronze: 'rare', antique_brass: 'epic', gilded_gold: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        antique_brass: { brass: '#D4A24C', darkBrass: '#8C6429', iron: '#3E4652', leather: '#5A3A22', ribbon: '#C93B4B', gem: '#FF9E2C' },
        gilded_gold: { brass: '#E8BC52', darkBrass: '#A67928', iron: '#485260', leather: '#4D2E1B', ribbon: '#2F6FD6', gem: '#00E5FF' },
        tarnished_bronze: { brass: '#B68A4A', darkBrass: '#6E5028', iron: '#353C45', leather: '#4B3322', ribbon: '#3B8C5A', gem: '#FF3B6B' }
    };
    const pal = PALETTES[finish] || PALETTES.antique_brass;
    const gemHex = resolveHex(accentColor, pal.gem);

    const tipH = 0.055 * S;
    const shaftH = shaftLength * S;
    const neckTopY = tipH + shaftH;
    const rBowMain = 0.098 * S;
    const bowCenterY = neckTopY + rBowMain * 0.92;
    const L = strictLayout({
        S,
        tipH,
        shaftH,
        neckTopY,
        rTipBase: 0.036 * S,
        rShaft: 0.022 * S,
        rCollar: 0.044 * S,
        gripBotY: tipH + shaftH * 0.44,
        gripTopY: tipH + shaftH * 0.78,
        bitBotY: tipH + 0.012 * S,
        bitTopY: tipH + shaftH * 0.40,
        bitSpineW: 0.042 * S,
        bitReachX: 0.135 * S,
        bitThick: 0.024 * S,
        rBowMain,
        rBowLobe: 0.052 * S,
        rBowTube: 0.015 * S,
        bowCenterY,
        rHub: 0.044 * S,
        hubHalfZ: 0.019 * S,
        rGem: 0.029 * S,
        neckPlaqueY: neckTopY - 0.014 * S,
        rNeckPlaque: 0.030 * S,
        rRivet: 0.0085 * S,
        tasselAnchorX: -rBowMain * 0.88,
        tasselAnchorY: bowCenterY - rBowMain * 0.46,
        totalH: bowCenterY + rBowMain + 0.072 * S
    });

    const matBrass = makeMat('mat_key_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matDarkBrass = makeMat('mat_key_dark_brass', 'secondary_trim', {
        color: pal.darkBrass, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_key_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_key_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_key_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_key_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#6B4B1E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2CA6B';
        ctx.lineWidth = w * 0.065;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#2B1F10';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.07, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.07, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.13, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.13, cy + h * 0.24);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.antique_brass;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.brass);
        if (matByName.mat_key_dark_brass) matByName.mat_key_dark_brass.color.set(p.darkBrass);
        if (matByName.mat_key_iron) matByName.mat_key_iron.color.set(p.iron);
        if (matByName.mat_key_leather) matByName.mat_key_leather.color.set(p.leather);
        if (matByName.mat_key_ribbon) matByName.mat_key_ribbon.color.set(p.ribbon);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.35);
            setNightEmissive(matByName.mat_key_gem, g, 1.45);
        }
    });

    // 1. Sculpted Tip Finial & Turned Shaft Barrel (Watertight Lathe Profiles)
    const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTipBase, 0],
        [L.rTipBase * 1.08, L.tipH * 0.24],
        [L.rShaft * 1.28, L.tipH * 0.56],
        [L.rShaft * 1.56, L.tipH * 0.78],
        [L.rShaft * 1.12, L.tipH],
        [0, L.tipH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_tip_finial', tipGeo, matDarkBrass)));
    tipGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tipH - 0.012 * S],
        [L.rShaft * 1.04, L.tipH - 0.012 * S],
        [L.rShaft, L.tipH + 0.02 * S],
        [L.rShaft * 0.96, L.gripBotY],
        [L.rShaft * 1.02, L.gripTopY],
        [L.rShaft * 1.15, L.neckTopY - 0.042 * S],
        [L.rCollar * 0.84, L.neckTopY - 0.020 * S],
        [L.rCollar, L.neckTopY],
        [0, L.neckTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_shaft_barrel', shaftGeo, matBrass)));
    shaftGeo.dispose();

    // Leather-Wrapped Mid-Grip + Retaining Brass Rings (High PBR Contrast)
    const gripGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rShaft + 0.007 * S, L.gripBotY + 0.008 * S],
        [L.rShaft + 0.009 * S, (L.gripBotY + L.gripTopY) * 0.5],
        [L.rShaft + 0.007 * S, L.gripTopY - 0.008 * S],
        [0, L.gripTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('key_grip_leather', gripGeo, matLeather)));
    gripGeo.dispose();

    for (const [tag, yRing] of [['bot', L.gripBotY], ['top', L.gripTopY]]) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yRing - 0.012 * S],
            [L.rShaft + 0.013 * S, yRing - 0.010 * S],
            [L.rShaft + 0.015 * S, yRing],
            [L.rShaft + 0.013 * S, yRing + 0.010 * S],
            [0, yRing + 0.012 * S]
        ], 16));
        animGroup.add(makeMesh(`key_grip_ring_${tag}`, ringGeo, matDarkBrass));
        ringGeo.dispose();
    }

    // Neck Collar Ring & Circular Emblem Plaque (Unobstructed Front & Back Decals)
    const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckTopY - 0.028 * S],
        [L.rCollar * 1.16, L.neckTopY - 0.022 * S],
        [L.rCollar * 1.18, L.neckTopY - 0.004 * S],
        [L.rCollar * 0.92, L.neckTopY + 0.014 * S],
        [0, L.neckTopY + 0.014 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_neck_collar', neckRingGeo, matDarkBrass)));
    neckRingGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rCollar * 1.16],
        [L.rNeckPlaque, -L.rCollar * 1.16],
        [L.rNeckPlaque * 1.06, -L.rCollar * 1.06],
        [L.rNeckPlaque * 1.06, L.rCollar * 1.06],
        [L.rNeckPlaque, L.rCollar * 1.16],
        [0, L.rCollar * 1.16]
    ], 16));
    const plaqueMesh = makeMesh('key_neck_plaque', plaqueGeo, matBrass);
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(0, L.neckPlaqueY, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('key_neck_crest_f', plaqueMesh, matCrest, [L.rNeckPlaque * 1.72, L.rNeckPlaque * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('key_neck_crest_b', plaqueMesh, matCrest, [L.rNeckPlaque * 1.72, L.rNeckPlaque * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Sculpted Key Bit / Teeth Assembly (+X Protrusion)
    const bitH = L.bitTopY - L.bitBotY;
    const bitMidY = (L.bitBotY + L.bitTopY) * 0.5;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bitSpineW, bitH, L.bitThick, 0.005 * S, 2, 2.4));
    const spineMesh = makeMesh('key_bit_spine', spineGeo, matBrass);
    spineMesh.position.set(L.rShaft * 0.45 + L.bitSpineW * 0.5, bitMidY, 0);
    animGroup.add(markNamedPart(spineMesh));
    spineGeo.dispose();

    const bitInnerX = L.rShaft * 0.45 + L.bitSpineW - 0.012 * S;
    const toothLen = L.bitReachX - bitInnerX;

    const addTooth = (name, yCenter, hVal, wVal, thickZ, mat) => {
        const g = bakeConvexEdgeHighlight(makeRoundedBox(wVal, hVal, thickZ, 0.004 * S, 2, 2.35));
        const m = makeMesh(name, g, mat);
        m.position.set(bitInnerX + wVal * 0.5, yCenter, 0);
        animGroup.add(m);
        g.dispose();
    };

    if (teethStyle === 'classic') {
        addTooth('key_bit_tooth_bot', L.bitBotY + bitH * 0.18, bitH * 0.28, toothLen, L.bitThick - 0.006 * S, matBrass);
        addTooth('key_bit_tooth_top', L.bitTopY - bitH * 0.18, bitH * 0.28, toothLen * 0.88, L.bitThick - 0.006 * S, matBrass);
        const wardGeo = bakeConvexEdgeHighlight(makeRoundedBox(toothLen * 0.26, bitH * 0.62, L.bitThick + 0.004 * S, 0.004 * S, 2, 2.3));
        const ward = makeMesh('key_bit_ward_bar', wardGeo, matDarkBrass);
        ward.position.set(bitInnerX + toothLen * 0.62, bitMidY, 0);
        animGroup.add(ward);
        wardGeo.dispose();
    } else if (teethStyle === 'ornate') {
        addTooth('key_bit_tooth_bot', L.bitBotY + bitH * 0.15, bitH * 0.22, toothLen, L.bitThick - 0.006 * S, matBrass);
        addTooth('key_bit_tooth_mid', bitMidY, bitH * 0.18, toothLen * 0.74, L.bitThick - 0.006 * S, matDarkBrass);
        addTooth('key_bit_tooth_top', L.bitTopY - bitH * 0.15, bitH * 0.22, toothLen * 0.94, L.bitThick - 0.006 * S, matBrass);
        for (const [idx, fracX] of [[1, 0.44], [2, 0.84]]) {
            const wGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, bitH * 0.86, L.bitThick + 0.004 * S, 0.004 * S, 2, 2.3));
            const wm = makeMesh(`key_bit_ward_${idx}`, wGeo, matDarkBrass);
            wm.position.set(bitInnerX + toothLen * fracX, bitMidY, 0);
            animGroup.add(wm);
            wGeo.dispose();
        }
        const tipHookPts = [
            [0, -bitH * 0.34], [0.024 * S, -bitH * 0.34], [0.032 * S, -bitH * 0.14],
            [0.016 * S, 0], [0.032 * S, bitH * 0.14], [0.024 * S, bitH * 0.34], [0, bitH * 0.34]
        ];
        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipHookPts, L.bitThick - 0.006 * S, 0.003 * S, { cornerRadius: 0.003 * S }));
        const hookMesh = makeMesh('key_bit_end_hook', hookGeo, matBrass);
        hookMesh.position.set(bitInnerX + toothLen - 0.010 * S, bitMidY, 0);
        animGroup.add(hookMesh);
        hookGeo.dispose();
    } else {
        addTooth('key_bit_tooth_bot', L.bitBotY + bitH * 0.14, bitH * 0.22, toothLen * 1.06, L.bitThick - 0.006 * S, matBrass);
        addTooth('key_bit_tooth_mid', bitMidY, bitH * 0.20, toothLen * 0.84, L.bitThick - 0.006 * S, matDarkBrass);
        addTooth('key_bit_tooth_top', L.bitTopY - bitH * 0.14, bitH * 0.22, toothLen * 1.06, L.bitThick - 0.006 * S, matBrass);
        const crownBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, bitH * 0.96, L.bitThick + 0.005 * S, 0.005 * S, 2, 2.4));
        const crownBar = makeMesh('key_bit_crown_bar', crownBarGeo, matDarkBrass);
        crownBar.position.set(bitInnerX + toothLen * 0.82, bitMidY, 0);
        animGroup.add(crownBar);
        crownBarGeo.dispose();
        for (const [tag, dirY] of [['top', 1], ['bot', -1]]) {
            const prongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.012 * S, 0], [0.008 * S, 0.022 * S], [0, 0.030 * S]
            ], 8));
            const prong = makeMesh(`key_bit_crown_prong_${tag}`, prongGeo, matBrass);
            prong.position.set(bitInnerX + toothLen * 0.82, bitMidY + dirY * (bitH * 0.44), 0);
            if (dirY < 0) prong.rotation.z = Math.PI;
            animGroup.add(prong);
            prongGeo.dispose();
        }
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, ry] of [[1, L.bitBotY + bitH * 0.22], [2, L.bitTopY - bitH * 0.22]]) {
        for (const [sideTag, sZ] of [['f', 1], ['b', -1]]) {
            const rv = makeMesh(`key_bit_rivet_${idx}_${sideTag}`, rivetGeo, matIron);
            rv.position.set(L.rShaft * 0.45 + L.bitSpineW * 0.5, ry, sZ * (L.bitThick * 0.5 + 0.001 * S));
            animGroup.add(rv);
        }
    }

    // 3. Ornate Trefoil Key Bow (Main Ring + 3 Scroll Lobes + Crown Finial + Spokes)
    const bowRingPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        bowRingPts.push([Math.cos(a) * L.rBowMain, L.bowCenterY + Math.sin(a) * L.rBowMain, 0]);
    }
    const bowRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowRingPts, L.rBowTube, 24, 8, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] }));
    animGroup.add(markNamedPart(makeMesh('key_bow_main_ring', bowRingGeo, matBrass)));
    bowRingGeo.dispose();

    const makeLobeLoop = (name, cx, cy, rLoop, mat) => {
        const pts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            pts.push([cx + Math.cos(a) * rLoop, cy + Math.sin(a) * rLoop, 0]);
        }
        const g = bakeConvexEdgeHighlight(makeTaperedTube(pts, L.rBowTube * 0.82, 16, 8, { closed: true }));
        animGroup.add(makeMesh(name, g, mat));
        g.dispose();
    };
    makeLobeLoop('key_bow_lobe_top', 0, L.bowCenterY + L.rBowMain * 0.96, L.rBowLobe, matBrass);
    makeLobeLoop('key_bow_lobe_l', -L.rBowMain * 0.94, L.bowCenterY + L.rBowMain * 0.14, L.rBowLobe * 0.92, matBrass);
    makeLobeLoop('key_bow_lobe_r', L.rBowMain * 0.94, L.bowCenterY + L.rBowMain * 0.14, L.rBowLobe * 0.92, matBrass);

    const crownFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.016 * S], [0.014 * S, 0.036 * S], [0.018 * S, 0.052 * S], [0, 0.068 * S]
    ], 12));
    const crownFinial = makeMesh('key_bow_crown_finial', crownFinialGeo, matDarkBrass);
    crownFinial.position.set(0, L.bowCenterY + L.rBowMain * 0.96 + L.rBowLobe - 0.008 * S, 0);
    animGroup.add(markNamedPart(crownFinial));
    crownFinialGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const pA = [Math.cos(a) * (L.rHub * 0.78), L.bowCenterY + Math.sin(a) * (L.rHub * 0.78), 0];
        const pB = [Math.cos(a) * (L.rBowMain * 0.98), L.bowCenterY + Math.sin(a) * (L.rBowMain * 0.98), 0];
        makeStrutBetween(`key_bow_spoke_${i + 1}`, pA, pB, [0.008 * S, 0.007 * S], matDarkBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

        for (const [sideTag, sZ] of [['f', 1], ['b', -1]]) {
            const rv = makeMesh(`key_bow_rivet_${i + 1}_${sideTag}`, rivetGeo, matIron);
            rv.position.set(Math.cos(a) * L.rBowMain, L.bowCenterY + Math.sin(a) * L.rBowMain, sZ * (L.rBowTube * 0.85));
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Central Hub Housing + Bezels
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.hubHalfZ],
        [L.rHub, -L.hubHalfZ],
        [L.rHub * 1.12, -L.hubHalfZ * 0.45],
        [L.rHub * 1.12, L.hubHalfZ * 0.45],
        [L.rHub, L.hubHalfZ],
        [0, L.hubHalfZ]
    ], 16));
    const hubMesh = makeMesh('key_bow_hub', hubGeo, matDarkBrass);
    hubMesh.rotation.x = Math.PI * 0.5;
    hubMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(markNamedPart(hubMesh));
    hubGeo.dispose();

    // 4. Optional Boss Gem (core_pivot) & Skinned Velvet Ribbon Tassel (tassel_pivot)
    if (hasGemAndRibbon) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z' }
        });
        const gemProfile = makeLatheProfile([
            [0, -L.hubHalfZ - 0.018 * S],
            [L.rGem * 0.62, -L.hubHalfZ - 0.012 * S],
            [L.rGem, -L.hubHalfZ * 0.35],
            [L.rGem, L.hubHalfZ * 0.35],
            [L.rGem * 0.62, L.hubHalfZ + 0.012 * S],
            [0, L.hubHalfZ + 0.018 * S]
        ], 8);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemProfile));
        const gemMesh = makeMesh('key_core_gem', gemGeo, matGem, false);
        gemMesh.rotation.x = Math.PI * 0.5;
        corePivot.add(markNamedPart(gemMesh));
        gemGeo.dispose();

        const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.018 * S, L.hubHalfZ * 2.4, 0.003 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const claw = makeMesh(`key_gem_claw_${i + 1}`, clawGeo, matBrass);
            claw.position.set(Math.cos(a) * (L.rGem + 0.008 * S), L.bowCenterY + Math.sin(a) * (L.rGem + 0.008 * S), 0);
            claw.rotation.z = a + Math.PI * 0.5;
            animGroup.add(claw);
        }
        clawGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const hangRing = makeMesh('key_ribbon_ring', ringGeo, matBrass);
        hangRing.position.set(L.tasselAnchorX, L.tasselAnchorY, 0);
        hangRing.rotation.y = Math.PI * 0.5;
        animGroup.add(hangRing);
        ringGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.tasselAnchorX, L.tasselAnchorY - 0.012 * S, 0], {
            role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-20, 20], z: [-22, 22] }
        });
        const ribbonPts = [
            [0, 0, 0],
            [-0.010 * S, -0.055 * S, 0.006 * S],
            [-0.018 * S, -0.115 * S, -0.004 * S],
            [-0.012 * S, -0.175 * S, 0.008 * S]
        ];
        const ribbonRig = makeSkinnedTube('key_velvet_ribbon', ribbonPts, [0.014 * S, 0.018 * S, 0.022 * S, 0.016 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, ignoreGroundAlign: true,
            profile: 'ribbon', aspect: 0.34, normalHint: [0, 0, 1]
        });
        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.008 * S], [0.014 * S, 0.004 * S], [0.018 * S, -0.018 * S], [0.010 * S, -0.026 * S], [0, -0.026 * S]
        ], 10));
        const bellMesh = makeMesh('key_tassel_cap', bellGeo, matBrass);
        bellMesh.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(bellMesh);
        bellGeo.dispose();
    } else {
        const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.hubHalfZ - 0.010 * S],
            [L.rHub * 0.68, -L.hubHalfZ - 0.006 * S],
            [L.rHub * 0.82, 0],
            [L.rHub * 0.68, L.hubHalfZ + 0.006 * S],
            [0, L.hubHalfZ + 0.010 * S]
        ], 12));
        const bossMesh = makeMesh('key_hub_medallion_boss', bossGeo, matBrass);
        bossMesh.rotation.x = Math.PI * 0.5;
        bossMesh.position.set(0, L.bowCenterY, 0);
        animGroup.add(bossMesh);
        bossGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_key_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}