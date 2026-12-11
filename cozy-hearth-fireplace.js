// Asset: cozy_hearth_fireplace | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (twin fireguard doors + ash drawer)
// Aesthetic: vinyl_chibi cozy artisan stone & timber hearth with localized ember/flame glow

export const meta = {
    id: 'cozy_hearth_fireplace',
    name: 'Cozy Hearth Fireplace',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hearth_fireplace', 'openable_fireguard', 'ash_drawer_slide', 'mantel_display'],
    sceneTags: ['fireplace', 'hearth', 'interior', 'furniture', 'cozy', 'stone', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_stone', options: ['cottage_stone', 'tudor_brick', 'nordic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.24, max: 1.76, step: 0.13 },
        hasChimneyBreast: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cottage Stone Hearth', values: { colorway: 'cottage_stone', accentColor: '', widthSpan: 1.48, hasChimneyBreast: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Mantel', values: { colorway: 'nordic_slate', accentColor: '', widthSpan: 1.24, hasChimneyBreast: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Tudor Hearth', values: { colorway: 'tudor_brick', accentColor: '', widthSpan: 1.76, hasChimneyBreast: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Evening Fire', values: { colorway: 'cottage_stone', accentColor: '#FF8A2B', widthSpan: 1.50, hasChimneyBreast: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Brick Mantel', values: { colorway: 'tudor_brick', accentColor: '#38E8FF', widthSpan: 1.62, hasChimneyBreast: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_armchair', 'walnut_bookshelf', 'wooden_coffee_table', 'woven_hearth_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_stone', 'tudor_brick', 'nordic_slate'], 'cottage_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.24, 1.76, 1.48);
    const hasChimneyBreast = options.hasChimneyBreast !== undefined ? Boolean(options.hasChimneyBreast) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasChimneyBreast, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cottage_stone: { stone: '#8B877E', trimStone: '#6E6B64', wood: '#8B5A32', iron: '#343942', brass: '#D4A24C', cloth: '#B23A48', ember: '#FF6B1A', flame: '#FFB338' },
        tudor_brick: { stone: '#9B4F3B', trimStone: '#6B4236', wood: '#5E381E', iron: '#2C313A', brass: '#D9A74E', cloth: '#2D6B4F', ember: '#FF5B1F', flame: '#FFAE34' },
        nordic_slate: { stone: '#58606B', trimStone: '#434A54', wood: '#C8A474', iron: '#2B3038', brass: '#BFC9D4', cloth: '#2F6FD6', ember: '#FF7D2E', flame: '#FFC857' }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_stone;
    const emberHex = resolveHex(accentColor, pal.ember);
    const flameHex = resolveHex(accentColor, pal.flame);

    const hearthW = widthSpan * S;
    const hearthD = 0.78 * S;
    const hearthH = 0.14 * S;
    const surroundW = hearthW - 0.14 * S;
    const surroundD = 0.56 * S;
    const surroundH = 1.02 * S;
    const surroundZ = -hearthD * 0.5 + surroundD * 0.5 + 0.02 * S;
    const surroundFrontZ = surroundZ + surroundD * 0.5;
    const surroundBackZ = surroundZ - surroundD * 0.5;
    const borderW = 0.20 * S;
    const recessD = 0.36 * S;
    const cavityW = surroundW - borderW * 2;
    const cavityH = surroundH - borderW * 2;
    const cavityBotY = hearthH - 0.012 * S + borderW;
    const cavityTopY = cavityBotY + cavityH;
    const cavityBackZ = surroundFrontZ - recessD;
    const mantelBaseY = hearthH + surroundH - 0.014 * S;
    const mantelH = 0.11 * S;
    const mantelTopY = mantelBaseY + mantelH;
    const ashW = Math.min(cavityW * 0.76, 0.64 * S);
    const ashH = 0.125 * S;
    const ashD = 0.30 * S;
    const ashStroke = 0.22 * S;
    const chimneyH = 0.86 * S;
    const chimneyW = surroundW * 0.80;
    const chimneyD = surroundD * 0.84;

    const L = strictLayout({
        S, hearthW, hearthD, hearthH, surroundW, surroundD, surroundH,
        surroundZ, surroundFrontZ, surroundBackZ, borderW, recessD,
        cavityW, cavityH, cavityBotY, cavityTopY, cavityBackZ,
        mantelBaseY, mantelH, mantelTopY, ashW, ashH, ashD, ashStroke,
        chimneyH, chimneyW, chimneyD, hasChimneyBreast: hasChimneyBreast ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_hearth_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matTrimStone = makeMat('mat_hearth_trim', 'stone_mineral', { color: pal.trimStone, roughness: 0.82, metalness: 0.03, microKind: 'stone' });
    const matWood = makeMat('mat_mantel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matBark = makeMat('mat_firewood_bark', 'wood_natural', { color: '#6E4728', roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matLogCut = makeMat('mat_firewood_cut', 'wood_natural', { color: '#D6B07E', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCloth = makeMat('mat_book_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matWax = makeMat('mat_candle_wax', 'primary_surface', { color: '#FFF4DF', roughness: 0.44, metalness: 0.02 });
    const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
        color: emberHex, roughness: 0.22, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.38, nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlame = makeMat('mat_flame_core', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.02,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.90 : 0.55,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.55, nightEmissive: flameHex, nightEmissiveIntensity: 1.90, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_hearth_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#363B44';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = w * 0.055;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.30, cy + Math.sin(a) * r * 0.30);
            ctx.lineTo(cx + Math.cos(a + 0.14) * r * 0.68, cy + Math.sin(a + 0.14) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a - 0.14) * r * 0.68, cy + Math.sin(a - 0.14) * r * 0.68);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#F2C97D';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2); ctx.fill();
    }, { size: 256, roughness: 0.32, metalness: 0.48, clipCircle: true });

    const decalClock = makeCanvasDecal('decal_mantel_clock', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3A322C'; ctx.lineWidth = w * 0.04;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.strokeStyle = '#3A322C'; ctx.lineWidth = i % 3 === 0 ? w * 0.032 : w * 0.016;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.stroke();
        }
        ctx.strokeStyle = '#2B2520'; ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.36, cy - r * 0.24); ctx.stroke();
        ctx.lineWidth = w * 0.024;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.46, cy - r * 0.34); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.09, 0, Math.PI * 2); ctx.fill();
    }, { size: 256, roughness: 0.18, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_stone;
        const eHex = rHex(applied.accentColor, p.ember);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
        if (matByName.mat_hearth_trim) matByName.mat_hearth_trim.color.set(p.trimStone);
        if (matByName.mat_mantel_wood) matByName.mat_mantel_wood.color.set(p.wood);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_book_cloth) matByName.mat_book_cloth.color.set(p.cloth);
        if (matByName.mat_ember_glow) {
            matByName.mat_ember_glow.color.set(eHex);
            setDayEmissive(matByName.mat_ember_glow, eHex, 0.38);
            setNightEmissive(matByName.mat_ember_glow, eHex, 1.65);
        }
        if (matByName.mat_flame_core) {
            matByName.mat_flame_core.color.set(fHex);
            setDayEmissive(matByName.mat_flame_core, fHex, 0.55);
            setNightEmissive(matByName.mat_flame_core, fHex, 1.90);
        }
    });

    // --- 1. Primary Massing: Hearth Plinth & Recessed Firebox Surround ---
    const hearthBase = markNamedPart(makeMesh('hearth_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthH, L.hearthD, 0.022 * S, 2, L.smooth)), matTrimStone));
    hearthBase.position.set(0, L.hearthH * 0.5, 0);
    animGroup.add(hearthBase);

    const slabCount = 3;
    const slabGap = 0.016 * S;
    const slabW = (L.hearthW - 0.08 * S - slabGap * (slabCount - 1)) / slabCount;
    for (let i = 0; i < slabCount; i++) {
        const sx = -(L.hearthW - 0.08 * S) * 0.5 + slabW * 0.5 + i * (slabW + slabGap);
        const slab = makeMesh(`hearth_top_slab_${i}`, makeRoundedBox(slabW, 0.022 * S, L.hearthD - 0.06 * S, 0.008 * S, 1, 2.5), matStone);
        slab.position.set(sx, L.hearthH + 0.004 * S, 0);
        animGroup.add(slab);
    }

    const surroundBody = markNamedPart(makeMesh('fireplace_surround_body', makeRecessedPanel(L.surroundW, L.surroundH, L.surroundD, L.borderW, L.recessD, 0.014 * S, { upAxis: '+z' }), matStone));
    surroundBody.position.set(0, L.hearthH - 0.012 * S + L.surroundH * 0.5, L.surroundZ);
    animGroup.add(surroundBody);

    // Side Pilasters, Corbels & Keystone Arch
    const corbelPts = [[0, 0], [0.065 * S, 0], [0.085 * S, 0.06 * S], [0.105 * S, 0.14 * S], [0.125 * S, 0.19 * S], [0, 0.19 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.095 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.surroundW * 0.5 - L.borderW * 0.48);
        const pilaster = markNamedPart(makeMesh(`hearth_pilaster_${tag}`, makeRoundedBox(0.15 * S, L.surroundH - 0.08 * S, 0.075 * S, 0.016 * S, 2, 2.4), matTrimStone));
        pilaster.position.set(px, L.hearthH + (L.surroundH - 0.08 * S) * 0.5, L.surroundFrontZ + 0.018 * S);
        const plinthFoot = makeMesh(`pilaster_base_${tag}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.10 * S, 0.014 * S, 2, 2.5), matTrimStone);
        plinthFoot.position.set(px, L.hearthH + 0.044 * S, L.surroundFrontZ + 0.024 * S);
        const corbel = makeMesh(`mantel_corbel_${tag}`, corbelGeo, matWood);
        corbel.position.set(px, L.mantelBaseY - 0.185 * S, L.surroundFrontZ + 0.022 * S);
        animGroup.add(pilaster, plinthFoot, corbel);
    }
    corbelGeo.dispose();

    const keystone = markNamedPart(makeMesh('hearth_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.065 * S, 0.014 * S, 2, 2.4, 1.18)), matTrimStone));
    keystone.position.set(0, L.cavityTopY + 0.095 * S, L.surroundFrontZ + 0.024 * S);
    animGroup.add(keystone);

    // Heavy Timber Mantelpiece & Brass Corner Rivets
    const mantelFrieze = makeMesh('mantel_frieze', makeRoundedBox(L.surroundW + 0.08 * S, 0.055 * S, L.surroundD + 0.06 * S, 0.012 * S, 2, 2.5), matTrimStone);
    mantelFrieze.position.set(0, L.mantelBaseY - 0.016 * S, L.surroundZ + 0.02 * S);
    const mantelShelf = markNamedPart(makeMesh('mantel_timber_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.04 * S, L.mantelH, L.surroundD + 0.12 * S, 0.022 * S, 2, 2.3)), matWood));
    mantelShelf.position.set(0, L.mantelBaseY + L.mantelH * 0.5, L.surroundZ + 0.04 * S);
    animGroup.add(mantelFrieze, mantelShelf);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const band = makeMesh(`mantel_iron_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, L.mantelH + 0.014 * S, L.surroundD + 0.136 * S, 0.008 * S, 1, 2.6), matIron);
        band.position.set(sx * (L.hearthW * 0.42), L.mantelBaseY + L.mantelH * 0.5, L.surroundZ + 0.04 * S);
        const rv = makeMesh(`mantel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.hearthW * 0.42), L.mantelBaseY + L.mantelH * 0.5, L.surroundZ + 0.04 * S + (L.surroundD + 0.136 * S) * 0.5 + 0.004 * S);
        animGroup.add(band, rv);
    }
    rivetGeo.dispose();

    // --- 2. Firebox Interior: Cast-Iron Fireback, Grate, Logs, Embers & Flames ---
    const fireback = markNamedPart(makeMesh('firebox_fireback_plate', makeRoundedBox(L.cavityW * 0.72, L.cavityH * 0.76, 0.024 * S, 0.008 * S, 1, 2.5), matIron));
    fireback.position.set(0, L.cavityBotY + L.cavityH * 0.42, L.cavityBackZ + 0.022 * S);
    animGroup.add(fireback);
    mountSurfaceDecal('decal_fireback_crest', fireback, decalCrest, [L.cavityH * 0.44, L.cavityH * 0.44], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S });

    // Cast-Iron Log Grate & Andirons
    const grateW = L.cavityW * 0.70;
    const grateD = L.recessD * 0.62;
    const grateZ = L.cavityBackZ + L.recessD * 0.46;
    const grateY = L.cavityBotY + 0.068 * S;
    const andironKnobGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0.014 * S, 0.05 * S], [0.028 * S, 0.095 * S], [0.016 * S, 0.135 * S], [0, 0.145 * S]], 10);
    for (const sgn of [-1, 1]) {
        const ax = sgn * (grateW * 0.46);
        const rail = makeMesh(`grate_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.024 * S, grateD, 0.006 * S, 1, 2.6), matIron);
        rail.position.set(ax, grateY, grateZ);
        const legF = makeMesh(`grate_leg_f_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.6), matIron);
        legF.position.set(ax, L.cavityBotY + 0.034 * S, grateZ + grateD * 0.42);
        const legB = makeMesh(`grate_leg_b_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.6), matIron);
        legB.position.set(ax, L.cavityBotY + 0.034 * S, grateZ - grateD * 0.42);
        const finial = makeMesh(`andiron_finial_${sgn > 0 ? 'l' : 'r'}`, andironKnobGeo, matBrass);
        finial.position.set(ax, grateY + 0.006 * S, grateZ + grateD * 0.44);
        animGroup.add(rail, legF, legB, finial);
    }
    andironKnobGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const bz = grateZ - grateD * 0.36 + (i / 3) * grateD * 0.72;
        const bar = makeMesh(`grate_bar_${i}`, makeRoundedBox(grateW, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6), matIron);
        bar.position.set(0, grateY + 0.010 * S, bz);
        animGroup.add(bar);
    }

    // Stacked Split Firewood Logs
    const rLog = 0.044 * S;
    const logLen = grateW * 0.84;
    const logGeo = makeLatheProfile([[0, -logLen * 0.5], [rLog * 0.94, -logLen * 0.48], [rLog, 0], [rLog * 0.90, logLen * 0.48], [0, logLen * 0.5]], 10);
    const logSpecs = [
        { pos: [0, grateY + rLog * 1.15, grateZ - 0.035 * S], rot: [0.04, 0.14, Math.PI * 0.5 + 0.05] },
        { pos: [0.02 * S, grateY + rLog * 1.12, grateZ + 0.045 * S], rot: [-0.05, -0.18, Math.PI * 0.5 - 0.04] },
        { pos: [-0.01 * S, grateY + rLog * 2.35, grateZ + 0.005 * S], rot: [0.08, 0.28, Math.PI * 0.5 + 0.12] }
    ];
    logSpecs.forEach((ls, idx) => {
        const logMesh = markNamedPart(makeMesh(`firewood_log_${idx}`, logGeo, matBark));
        logMesh.position.set(ls.pos[0], ls.pos[1], ls.pos[2]);
        logMesh.rotation.set(ls.rot[0], ls.rot[1], ls.rot[2]);
        animGroup.add(logMesh);
    });
    logGeo.dispose();

    // Glowing Ember Bed & Stylized Sculpted Flames (Localized <= 10% Emissive)
    const emberCount = 5;
    for (let i = 0; i < emberCount; i++) {
        const ex = (i - 2) * (grateW * 0.14) + (rand() - 0.5) * 0.02 * S;
        const ez = grateZ + (rand() - 0.5) * 0.06 * S;
        const emberGeo = makeFaceted(makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.24, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1, seed: 31 + i * 7 }));
        const ember = makeMesh(`hearth_ember_${i}`, emberGeo, matEmber, false);
        ember.position.set(ex, L.cavityBotY + 0.028 * S, ez);
        animGroup.add(ember);
    }

    const flameProfile = [[0, 0], [0.045 * S, 0.04 * S], [0.052 * S, 0.11 * S], [0.032 * S, 0.20 * S], [0.010 * S, 0.27 * S], [0, 0.30 * S]];
    const flameGeo = makeLatheProfile(flameProfile, 10);
    const flameSpecs = [
        { pos: [0, grateY + rLog * 2.1, grateZ - 0.01 * S], sc: [1.12, 1.15, 0.92], rot: [0.04, 0, -0.06] },
        { pos: [-0.09 * S, grateY + rLog * 1.8, grateZ + 0.01 * S], sc: [0.76, 0.82, 0.72], rot: [0.05, 0.4, 0.18] },
        { pos: [0.095 * S, grateY + rLog * 1.8, grateZ + 0.015 * S], sc: [0.72, 0.76, 0.70], rot: [-0.04, -0.3, -0.20] }
    ];
    flameSpecs.forEach((fs, idx) => {
        const fl = markNamedPart(makeMesh(`hearth_flame_${idx}`, flameGeo, matFlame, false));
        fl.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
        fl.scale.set(fs.sc[0], fs.sc[1], fs.sc[2]);
        fl.rotation.set(fs.rot[0], fs.rot[1], fs.rot[2]);
        animGroup.add(fl);
    });
    flameGeo.dispose();

    // --- 3. Articulated Twin Wrought-Iron Spark-Guard Doors (hinge_mechanism) ---
    const doorW = L.cavityW * 0.49;
    const doorH = L.cavityH - 0.018 * S;
    const doorMidY = L.cavityBotY + L.cavityH * 0.5;
    const hingeZ = L.surroundFrontZ + 0.016 * S;
    const frameBar = 0.024 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cavityW * 0.5);
        const maxOpenRad = 1.65;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorMidY, hingeZ], {
            role: 'fireguard_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 115] } : { y: [-115, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, sgn * openAmount * maxOpenRad, 0]
        });

        const dirX = -sgn;
        const cx = dirX * (doorW * 0.5);
        const topRail = makeMesh(`door_${tag}_rail_top`, makeRoundedBox(doorW, frameBar, 0.020 * S, 0.005 * S, 1, 2.6), matIron);
        topRail.position.set(cx, doorH * 0.5 - frameBar * 0.5, 0);
        const botRail = makeMesh(`door_${tag}_rail_bot`, makeRoundedBox(doorW, frameBar, 0.020 * S, 0.005 * S, 1, 2.6), matIron);
        botRail.position.set(cx, -doorH * 0.5 + frameBar * 0.5, 0);
        const stileOut = makeMesh(`door_${tag}_stile_outer`, makeRoundedBox(frameBar, doorH - frameBar * 1.4, 0.020 * S, 0.005 * S, 1, 2.6), matIron);
        stileOut.position.set(dirX * (frameBar * 0.5), 0, 0);
        const stileIn = makeMesh(`door_${tag}_stile_inner`, makeRoundedBox(frameBar, doorH - frameBar * 1.4, 0.020 * S, 0.005 * S, 1, 2.6), matIron);
        stileIn.position.set(dirX * (doorW - frameBar * 0.5), 0, 0);
        doorOff.add(topRail, botRail, stileOut, stileIn);

        for (let b = 1; b <= 3; b++) {
            const bx = dirX * (doorW * (b / 4));
            const grateBar = makeMesh(`door_${tag}_bar_${b}`, makeRoundedBox(0.011 * S, doorH - frameBar * 1.4, 0.011 * S, 0.003 * S, 1, 2.6), matIron);
            grateBar.position.set(bx, 0, 0);
            doorOff.add(grateBar);
        }

        const handle = makeMesh(`door_${tag}_handle`, makeRoundedBox(0.018 * S, 0.085 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
        handle.position.set(dirX * (doorW - 0.036 * S), 0, 0.020 * S);
        const hingePinTop = makeMesh(`door_${tag}_hinge_top`, makeRoundedBox(0.020 * S, 0.045 * S, 0.024 * S, 0.006 * S, 1, 2.6), matBrass);
        hingePinTop.position.set(0, doorH * 0.32, 0);
        const hingePinBot = makeMesh(`door_${tag}_hinge_bot`, makeRoundedBox(0.020 * S, 0.045 * S, 0.024 * S, 0.006 * S, 1, 2.6), matBrass);
        hingePinBot.position.set(0, -doorH * 0.32, 0);
        doorOff.add(handle, hingePinTop, hingePinBot);
    }

    // --- 4. Pull-Out Cast-Iron Ash Pan Drawer (prismatic_slide) ---
    const ashPivotY = L.hearthH + L.borderW * 0.46;
    const ashPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, ashPivotY, L.surroundFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.ashStroke] }, defaultOpenRatio: openAmount * 0.5
    }));
    const ashOff = makeOffsetGroup(ashPivot, 'drawer_ash_offset', { pos: [0, 0, openAmount * 0.5 * L.ashStroke] });
    const ashBox = markNamedPart(makeMesh('hearth_ash_pan', makeRecessedPanel(L.ashW, L.ashH, L.ashD, 0.018 * S, L.ashH * 0.74, 0.005 * S, { upAxis: '+y' }), matIron));
    ashBox.position.set(0, 0, -L.ashD * 0.5 + 0.012 * S);
    const ashFront = makeMesh('hearth_ash_front', bakeConvexEdgeHighlight(makeRoundedBox(L.ashW + 0.022 * S, L.ashH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matIron);
    ashFront.position.set(0, 0, 0.014 * S);
    const ashPull = makeMesh('hearth_ash_pull', makeRoundedBox(0.11 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6), matBrass);
    ashPull.position.set(0, 0, 0.032 * S);
    ashOff.add(ashBox, ashFront, ashPull);

    // --- 5. Optional Upper Chimney Breast & Heraldic Medallion (Structure Knob) ---
    if (hasChimneyBreast) {
        const chimneyHood = markNamedPart(makeMesh('chimney_breast_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW, L.chimneyH, L.chimneyD, 0.024 * S, 2, 2.4, 0.76)), matStone));
        chimneyHood.position.set(0, L.mantelTopY + L.chimneyH * 0.5 - 0.012 * S, L.surroundZ - 0.02 * S);
        const chimneyCap = markNamedPart(makeMesh('chimney_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW * 0.84, 0.085 * S, L.chimneyD * 0.86, 0.016 * S, 2, 2.5)), matTrimStone));
        chimneyCap.position.set(0, L.mantelTopY + L.chimneyH + 0.025 * S, L.surroundZ - 0.02 * S);
        animGroup.add(chimneyHood, chimneyCap);

        const rFlue = 0.095 * S;
        const flueGeo = makeLatheProfile([[0, 0], [rFlue, 0], [rFlue * 0.88, 0.12 * S], [rFlue * 1.04, 0.16 * S], [rFlue * 0.82, 0.18 * S], [0, 0.18 * S]], 12);
        for (const sgn of [-1, 1]) {
            const flue = makeMesh(`chimney_flue_pot_${sgn > 0 ? 'l' : 'r'}`, flueGeo, matTrimStone);
            flue.position.set(sgn * (L.chimneyW * 0.21), L.mantelTopY + L.chimneyH + 0.055 * S, L.surroundZ - 0.02 * S);
            animGroup.add(flue);
        }
        flueGeo.dispose();

        const medallionFrame = markNamedPart(makeMesh('chimney_crest_frame', makeLatheProfile([[0, 0], [0.145 * S, 0], [0.155 * S, 0.018 * S], [0.135 * S, 0.036 * S], [0, 0.036 * S]], 16), matWood));
        medallionFrame.rotation.x = Math.PI * 0.5;
        mountOnBounds(medallionFrame, chimneyHood, '+z', 0.008 * S, [0, 0.03 * S, 0], animGroup);
        mountSurfaceDecal('decal_chimney_crest', medallionFrame, decalCrest, [0.23 * S, 0.23 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S });
    }

    // --- 6. Cozy Asymmetric Mantel & Hearth Props ---
    const clockX = L.hearthW * 0.30;
    const clockZ = L.surroundZ + 0.04 * S;
    const clockCase = markNamedPart(makeMesh('mantel_vintage_clock', makeRoundedBox(0.18 * S, 0.21 * S, 0.11 * S, 0.036 * S, 2, 2.3), matWood));
    clockCase.position.set(clockX, L.mantelTopY + 0.10 * S, clockZ);
    clockCase.rotation.y = -0.14;
    const clockBezel = makeMesh('mantel_clock_bezel', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.014 * S], [0.062 * S, 0.020 * S], [0, 0.020 * S]], 14), matBrass);
    clockBezel.rotation.x = Math.PI * 0.5;
    mountOnBounds(clockBezel, clockCase, '+z', 0.004 * S, [0, 0.008 * S, 0], animGroup);
    mountSurfaceDecal('decal_clock_face', clockBezel, decalClock, [0.115 * S, 0.115 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S });
    animGroup.add(clockCase);

    for (let i = 0; i < 2; i++) {
        const book = makeMesh(`mantel_book_${i}`, makeRoundedBox(0.16 * S, 0.034 * S, 0.12 * S, 0.006 * S, 1, 2.5), i === 0 ? matCloth : matTrimStone);
        book.position.set(L.hearthW * 0.12, L.mantelTopY + 0.016 * S + i * 0.035 * S, clockZ + 0.02 * S);
        book.rotation.y = (i === 0 ? 0.12 : -0.18);
        animGroup.add(book);
    }

    const candleX = -L.hearthW * 0.34;
    const candleZ = clockZ + 0.03 * S;
    const holderGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.016 * S], [0.016 * S, 0.045 * S], [0.022 * S, 0.095 * S], [0.038 * S, 0.112 * S], [0, 0.112 * S]], 12);
    const holder = markNamedPart(makeMesh('mantel_candlestick', holderGeo, matBrass));
    holder.position.set(candleX, L.mantelTopY - 0.004 * S, candleZ);
    const candleGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.019 * S, 0.11 * S], [0, 0.115 * S]], 10);
    const candle = makeMesh('mantel_wax_candle', candleGeo, matWax);
    candle.position.set(candleX, L.mantelTopY + 0.104 * S, candleZ);
    const candleFlame = makeMesh('mantel_candle_flame', makeLatheProfile([[0, 0], [0.010 * S, 0.012 * S], [0.006 * S, 0.030 * S], [0, 0.038 * S]], 8), matFlame, false);
    candleFlame.position.set(candleX, L.mantelTopY + 0.214 * S, candleZ);
    animGroup.add(holder, candle, candleFlame);
    holderGeo.dispose(); candleGeo.dispose();

    // Right Hearth Fireside Tool Stand (Poker & Base)
    const standX = -L.hearthW * 0.40;
    const standZ = L.hearthD * 0.34;
    const standBase = markNamedPart(makeMesh('fireside_tool_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.068 * S, 0.022 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 12), matIron));
    standBase.position.set(standX, L.hearthH + 0.010 * S, standZ);
    animGroup.add(standBase);
    makeStrutBetween('fireside_stand_post', [standX, L.hearthH + 0.03 * S, standZ], [standX, L.hearthH + 0.56 * S, standZ], 0.011 * S, matIron, { parent: animGroup });
    makeStrutBetween('fireside_stand_arm', [standX - 0.045 * S, L.hearthH + 0.52 * S, standZ], [standX + 0.045 * S, L.hearthH + 0.52 * S, standZ], 0.008 * S, matBrass, { parent: animGroup });
    makeStrutBetween('fireside_poker_rod', [standX + 0.032 * S, L.hearthH + 0.52 * S, standZ], [standX + 0.036 * S, L.hearthH + 0.06 * S, standZ + 0.01 * S], 0.007 * S, matIron, { parent: animGroup });
    makeStrutBetween('fireside_shovel_rod', [standX - 0.032 * S, L.hearthH + 0.52 * S, standZ], [standX - 0.034 * S, L.hearthH + 0.11 * S, standZ - 0.008 * S], 0.007 * S, matIron, { parent: animGroup });
    const shovelBlade = makeMesh('fireside_shovel_blade', makeRoundedBox(0.055 * S, 0.075 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    shovelBlade.position.set(standX - 0.034 * S, L.hearthH + 0.08 * S, standZ - 0.008 * S);
    animGroup.add(shovelBlade);

    // Left Hearth Compact Log Cradle
    const rackX = L.hearthW * 0.39;
    const rackZ = L.hearthD * 0.34;
    const rackBase = markNamedPart(makeMesh('hearth_log_cradle', makeRecessedPanel(0.20 * S, 0.07 * S, 0.16 * S, 0.018 * S, 0.052 * S, 0.005 * S, { upAxis: '+y' }), matIron));
    rackBase.position.set(rackX, L.hearthH + 0.044 * S, rackZ);
    animGroup.add(rackBase);
    const extraLogGeo = makeLatheProfile([[0, -0.095 * S], [0.032 * S, -0.092 * S], [0.034 * S, 0], [0.031 * S, 0.092 * S], [0, 0.095 * S]], 8);
    for (let i = 0; i < 2; i++) {
        const elog = makeMesh(`hearth_spare_log_${i}`, extraLogGeo, i === 0 ? matBark : matLogCut);
        elog.position.set(rackX + (i === 0 ? -0.034 * S : 0.034 * S), L.hearthH + 0.078 * S, rackZ);
        elog.rotation.set(Math.PI * 0.5, 0.08 * (i === 0 ? 1 : -1), 0);
        animGroup.add(elog);
    }
    extraLogGeo.dispose();

    // --- 7. Rear Service Panel & Heat-Vent Louvers (Back-3/4 Polish) ---
    const rearPanel = markNamedPart(makeMesh('fireplace_rear_cleanout', makeRecessedPanel(L.surroundW * 0.46, L.surroundH * 0.44, 0.034 * S, 0.028 * S, 0.016 * S, 0.006 * S), matIron));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.hearthH + L.surroundH * 0.44, L.surroundBackZ - 0.012 * S);
    animGroup.add(rearPanel);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`rear_vent_louver_${i}`, makeRoundedBox(L.surroundW * 0.34, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6), matTrimStone);
        louver.position.set(0, L.hearthH + L.surroundH * 0.78 + i * 0.044 * S, L.surroundBackZ - 0.008 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }

    // --- 8. Standard Sockets & Colliders ---
    addSocket('interior_socket', animGroup, [0, L.cavityBotY + 0.08 * S, grateZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, hasChimneyBreast ? L.mantelTopY + L.chimneyH + 0.068 * S : L.mantelTopY, L.surroundZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.hearthW * 0.12, L.mantelTopY, L.surroundZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.hearthW * 0.14, L.mantelTopY, L.surroundZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_fireplace_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}