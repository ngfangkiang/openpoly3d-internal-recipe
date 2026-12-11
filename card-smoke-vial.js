// Asset: card_smoke_vial | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible 3D tabletop action card paired with a glass smoke vial, swirling smoke plume, and wax-sealed token.
export const meta = {
    id: 'card_smoke_vial',
    name: 'Card Smoke Vial',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_card', 'consumable_potion'],
    sceneTags: ['card', 'smoke', 'vial', 'potion', 'boardgame', 'loot', 'pickup', 'stealth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.40, max: 0.90, step: 0.05 },
        hasBrassCage: { type: 'boolean', group: 'structure', default: true },
        hasSmokePlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Smoke Vial Card', values: { rarity: 'rare', accentColor: '', fillRatio: 0.72, hasBrassCage: true, hasSmokePlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basic Pocket Card', values: { rarity: 'common', accentColor: '', fillRatio: 0.45, hasBrassCage: false, hasSmokePlume: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Mythic Collector Edition', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasBrassCage: true, hasSmokePlume: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Night Mist', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasBrassCage: true, hasSmokePlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Alchemist Foil', values: { rarity: 'epic', accentColor: '#FF3B6B', fillRatio: 0.60, hasBrassCage: false, hasSmokePlume: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['card_health_potion', 'card_shadow_dagger', 'tabletop_dice_tray', 'alchemist_smoke_bomb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.72);
    const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
    const hasSmokePlume = options.hasSmokePlume !== undefined ? Boolean(options.hasSmokePlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBrassCage, hasSmokePlume, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { smoke: '#6C7A89', glow: '#8FD3F4', metal: '#9AA5B4', card: '#343A44', inlay: '#495260', wax: '#9E3B42' },
        rare: { smoke: '#3D5A80', glow: '#38BDF8', metal: '#B8C4D0', card: '#283142', inlay: '#36465F', wax: '#C93B4B' },
        epic: { smoke: '#5B3E8E', glow: '#A855F7', metal: '#D4A24C', card: '#2D263E', inlay: '#433560', wax: '#B83260' },
        legendary: { smoke: '#4A3F35', glow: '#FF9E2C', metal: '#E6B84C', card: '#332A24', inlay: '#4D3D30', wax: '#C93B4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 0.38 * S,
        plinthD: 0.28 * S,
        plinthH: 0.036 * S,
        cardW: 0.30 * S,
        cardH: 0.41 * S,
        cardD: 0.024 * S,
        cardBorder: 0.024 * S,
        cardRecess: 0.009 * S,
        cardZ: -0.058 * S,
        cardBotY: 0.040 * S,
        vialX: 0.055 * S,
        vialZ: 0.050 * S,
        vialBaseY: 0.032 * S,
        rBelly: 0.072 * S,
        vialBodyH: 0.148 * S,
        vialNeckH: 0.056 * S,
        rNeck: 0.025 * S,
        tokenX: -0.095 * S,
        tokenZ: 0.058 * S,
        rToken: 0.042 * S,
        tokenH: 0.016 * S,
        rGem: 0.022 * S,
        gemX: -0.118 * S,
        gemY: 0.414 * S,
        gemZ: -0.042 * S
    });

    const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', { color: '#5A3A22', roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matCardBody = makeMat('mat_card_body', 'primary_surface', { color: pal.card, roughness: 0.46, metalness: 0.06, microKind: 'leather' });
    const matCardInlay = makeMat('mat_card_inlay', 'cloth_accent', { color: pal.inlay, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_card_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_dark_iron', 'secondary_trim', { color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82 });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D4EEF9', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matSmokeCore = makeMat('mat_smoke_core', 'emissive_core', {
        color: pal.smoke, roughness: 0.22, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGem = makeMat('mat_cost_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', { color: '#9C6B3F', roughness: 0.86, metalness: 0.0, microKind: 'cork' });
    const matWax = makeMat('mat_wax_seal', 'organic_skin', { color: pal.wax, roughness: 0.42, metalness: 0.04 });
    const matSmokeWisp = makeMat('mat_smoke_wisp', 'secondary_trim', { color: '#C2CDD8', roughness: 0.84, metalness: 0.0, aoMode: 'cool' });

    const matCardFrontDecal = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1B2230');
        grad.addColorStop(0.55, '#2A3548');
        grad.addColorStop(1, '#191F2B');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.40);
        for (const [cx, cy, r, a] of [
            [0, -18, 86, 0.22], [-56, 12, 58, 0.26], [58, 8, 62, 0.24], [0, 26, 70, 0.32]
        ]) {
            ctx.fillStyle = `rgba(180, 215, 240, ${a})`;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, 14, 52, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(0, 22, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E6B84C';
        ctx.fillRect(-16, -54, 32, 22);
        ctx.fillStyle = '#9C6B3F';
        ctx.fillRect(-12, -74, 24, 22);
        ctx.restore();

        ctx.fillStyle = 'rgba(20, 24, 34, 0.88)';
        ctx.fillRect(42, h * 0.68, w - 84, 108);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(42, h * 0.68, w - 84, 108);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SMOKE VIAL', w * 0.5, h * 0.745, w - 110);

        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('STEALTH  ·  CLOUD VEIL', w * 0.5, h * 0.825, w - 110);
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.08 });

    const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, w - 80, h - 80);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.55)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(0, -170);
        ctx.lineTo(130, 0);
        ctx.lineTo(0, 170);
        ctx.lineTo(-130, 0);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, 74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.50, metalness: 0.12 });

    const matWaxSealDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B22E3C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C879';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF0D0';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S', w * 0.5, h * 0.52, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_body) matByName.mat_card_body.color.set(p.card);
        if (matByName.mat_card_inlay) matByName.mat_card_inlay.color.set(p.inlay);
        if (matByName.mat_card_metal) matByName.mat_card_metal.color.set(p.metal);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_smoke_core) {
            matByName.mat_smoke_core.color.set(p.smoke);
            setDayEmissive(matByName.mat_smoke_core, g, 0.30);
            setNightEmissive(matByName.mat_smoke_core, g, 1.35);
        }
        if (matByName.mat_cost_gem) {
            matByName.mat_cost_gem.color.set(g);
            setDayEmissive(matByName.mat_cost_gem, g, 0.38);
            setNightEmissive(matByName.mat_cost_gem, g, 1.45);
        }
    });

    // 1. Stepped Tabletop Plinth Base
    const plinthLowerGeo = makeRoundedBox(L.plinthW, L.plinthH * 0.56, L.plinthD, 0.010 * S, 2, 2.4);
    const plinthLower = makeMesh('plinth_base_lower', plinthLowerGeo, matPlinth);
    plinthLower.position.set(0, L.plinthH * 0.28, 0);
    animGroup.add(markNamedPart(plinthLower));
    plinthLowerGeo.dispose();

    const plinthUpperGeo = makeRoundedBox(L.plinthW - 0.024 * S, L.plinthH * 0.52, L.plinthD - 0.024 * S, 0.008 * S, 2, 2.3);
    const plinthUpper = makeMesh('plinth_base_upper', plinthUpperGeo, matCardInlay);
    plinthUpper.position.set(0, L.plinthH * 0.74, 0);
    animGroup.add(plinthUpper);
    plinthUpperGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.012 * S, 0.009 * S, L.plinthD - 0.012 * S, 0.004 * S, 1, 2.2));
    const plinthRim = makeMesh('plinth_brass_trim', plinthRimGeo, matMetal);
    plinthRim.position.set(0, L.plinthH * 0.52, 0);
    animGroup.add(plinthRim);
    plinthRimGeo.dispose();

    // 2. Card Cradle Slot & Collectible 3D Card Body
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.028 * S, 0.036 * S, L.cardD + 0.022 * S, 0.006 * S, 2, 2.3));
    const cradle = makeMesh('card_holder_cradle', cradleGeo, matIron);
    cradle.position.set(0, L.plinthH + 0.010 * S, L.cardZ);
    animGroup.add(markNamedPart(cradle));
    cradleGeo.dispose();

    const cardCenterY = L.cardBotY + L.cardH * 0.5;
    const cardBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.cardW, L.cardH, L.cardD, L.cardBorder, L.cardRecess, 0.005 * S, { upAxis: '+z' }
    ));
    const cardBody = makeMesh('card_frame_body', cardBodyGeo, matCardBody);
    cardBody.position.set(0, cardCenterY, L.cardZ);
    animGroup.add(markNamedPart(cardBody));
    cardBodyGeo.dispose();

    const artPlateW = L.cardW - L.cardBorder * 2.15;
    const artPlateH = L.cardH - L.cardBorder * 2.15;
    const artPlateGeo = makeRoundedBox(artPlateW, artPlateH, 0.005 * S, 0.002 * S, 1, 2.2);
    const artPlate = makeMesh('card_front_art_plate', artPlateGeo, matCardInlay);
    artPlate.position.set(0, cardCenterY, L.cardZ + L.cardD * 0.5 - L.cardRecess + 0.0015 * S);
    animGroup.add(artPlate);
    artPlateGeo.dispose();

    mountSurfaceDecal('card_front_art_decal', artPlate, matCardFrontDecal, [artPlateW * 0.94, artPlateH * 0.94], {
        face: '+z', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('card_back_art_decal', cardBody, matCardBackDecal, [L.cardW * 0.84, L.cardH * 0.86], {
        face: '-z', surfaceOffset: 0.0045
    });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.72, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.3));
    const plaque = makeMesh('card_bottom_plaque', plaqueGeo, matMetal);
    plaque.position.set(0, L.cardBotY + 0.034 * S, L.cardZ + L.cardD * 0.5 + 0.002 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    // Top-left Cost Gem Bezel & Animated core_pivot
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGem * 1.48, 0], [L.rGem * 1.56, 0.010 * S],
        [L.rGem * 1.15, 0.018 * S], [0, 0.012 * S]
    ], 14));
    const bezel = makeMesh('card_cost_bezel', bezelGeo, matMetal);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(L.gemX, L.gemY, L.cardZ + L.cardD * 0.5 - 0.003 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.gemX, L.gemY, L.gemZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('card_cost_gem', gemGeo, matGem, false);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    if (hasBrassCage) {
        const cornerW = 0.044 * S, cornerT = 0.012 * S, cornerD = L.cardD + 0.012 * S;
        for (const [ci, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
            const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerW, cornerT, cornerD, 0.003 * S, 1, 2.2));
            const hBar = makeMesh(`card_corner_h_${ci}`, hBarGeo, matMetal);
            hBar.position.set(sx * (L.cardW * 0.5 - cornerW * 0.42), cardCenterY + sy * (L.cardH * 0.5 - cornerT * 0.35), L.cardZ);
            animGroup.add(hBar);
            hBarGeo.dispose();

            const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerT, cornerW * 0.85, cornerD - 0.004 * S, 0.003 * S, 1, 2.2));
            const vBar = makeMesh(`card_corner_v_${ci}`, vBarGeo, matMetal);
            vBar.position.set(sx * (L.cardW * 0.5 - cornerT * 0.35), cardCenterY + sy * (L.cardH * 0.5 - cornerW * 0.42), L.cardZ);
            animGroup.add(vBar);
            vBarGeo.dispose();
        }
    }

    // 3. Sculpted 3D Smoke Vial (Front-Right Hero Placement)
    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.vialBodyH));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.sin(u * Math.PI);
    };

    const vialFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBelly * 0.72, 0], [L.rBelly * 0.76, 0.018 * S],
        [L.rBelly * 0.62, 0.022 * S], [0, 0.010 * S]
    ], 16));
    const vialFoot = makeMesh('vial_base_cup', vialFootGeo, matMetal);
    vialFoot.position.set(L.vialX, L.vialBaseY, L.vialZ);
    animGroup.add(markNamedPart(vialFoot));
    vialFootGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0], [L.rBelly * 0.60, 0], [L.rBelly, L.vialBodyH * 0.48],
        [L.rBelly * 0.84, L.vialBodyH * 0.80], [L.rNeck, L.vialBodyH],
        [L.rNeck, L.vialBodyH + L.vialNeckH * 0.78], [L.rNeck * 1.28, L.vialBodyH + L.vialNeckH],
        [L.rNeck * 0.84, L.vialBodyH + L.vialNeckH], [L.rNeck * 0.84, L.vialBodyH]
    ], 18);
    const vialGlass = makeMesh('vial_outer_glass', glassGeo, matGlass, false);
    vialGlass.position.set(L.vialX, L.vialBaseY + 0.004 * S, L.vialZ);
    animGroup.add(markNamedPart(vialGlass));
    glassGeo.dispose();

    const smokeBotLocal = 0.014 * S;
    const smokeTopLocal = smokeBotLocal + (L.vialBodyH - 0.028 * S) * fillRatio;
    const smokeCoreGeo = makeLatheProfile([
        [0, smokeBotLocal], [L.rBelly * 0.52, smokeBotLocal],
        [L.rBelly * 0.84, Math.min(smokeTopLocal * 0.65, L.vialBodyH * 0.48)],
        [evalOuterR(smokeTopLocal) * 0.82, smokeTopLocal], [0, smokeTopLocal]
    ], 16);
    const smokeCore = makeMesh('vial_inner_smoke_core', smokeCoreGeo, matSmokeCore, false);
    smokeCore.position.set(L.vialX, L.vialBaseY + 0.004 * S, L.vialZ);
    animGroup.add(markNamedPart(smokeCore));
    smokeCoreGeo.dispose();

    for (const [bi, bx, by, bz, br] of [
        [1, 0.016, 0.38, 0.014, 0.013],
        [2, -0.018, 0.56, -0.012, 0.011],
        [3, 0.006, 0.70, -0.016, 0.010]
    ]) {
        const orbGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.5, seed: bi * 17 });
        const orb = makeMesh(`vial_smoke_eddy_${bi}`, orbGeo, matSmokeCore, false);
        orb.position.set(
            L.vialX + bx * S,
            L.vialBaseY + 0.004 * S + Math.min(smokeTopLocal - 0.012 * S, L.vialBodyH * by),
            L.vialZ + bz * S
        );
        animGroup.add(orb);
        orbGeo.dispose();
    }

    const corkGeo = makeLatheProfile([
        [0, L.vialBodyH + L.vialNeckH * 0.42], [L.rNeck * 0.80, L.vialBodyH + L.vialNeckH * 0.42],
        [L.rNeck * 1.08, L.vialBodyH + L.vialNeckH + 0.036 * S], [0, L.vialBodyH + L.vialNeckH + 0.042 * S]
    ], 12);
    const corkMesh = makeMesh('vial_cork_stopper', corkGeo, matCork);
    corkMesh.position.set(L.vialX, L.vialBaseY + 0.004 * S, L.vialZ);
    animGroup.add(markNamedPart(corkMesh));
    corkGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.vialBodyH + 0.006 * S], [L.rNeck * 1.30, L.vialBodyH + 0.010 * S],
        [L.rNeck * 1.30, L.vialBodyH + 0.030 * S], [L.rNeck * 0.96, L.vialBodyH + 0.034 * S]
    ], 14));
    const collarMesh = makeMesh('vial_neck_collar', collarGeo, matMetal);
    collarMesh.position.set(L.vialX, L.vialBaseY + 0.004 * S, L.vialZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.vialBodyH + L.vialNeckH - 0.008 * S], [L.rNeck * 1.34, L.vialBodyH + L.vialNeckH - 0.004 * S],
        [L.rNeck * 1.34, L.vialBodyH + L.vialNeckH + 0.006 * S], [L.rNeck * 0.88, L.vialBodyH + L.vialNeckH + 0.006 * S]
    ], 14));
    const lipMesh = makeMesh('vial_lip_ring', lipGeo, matMetal);
    lipMesh.position.set(L.vialX, L.vialBaseY + 0.004 * S, L.vialZ);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.vialBodyH + L.vialNeckH + 0.036 * S], [L.rNeck * 0.72, L.vialBodyH + L.vialNeckH + 0.036 * S],
        [L.rNeck * 0.56, L.vialBodyH + L.vialNeckH + 0.048 * S], [0, L.vialBodyH + L.vialNeckH + 0.048 * S]
    ], 10));
    const corkCap = makeMesh('vial_cork_cap', corkCapGeo, matMetal);
    corkCap.position.set(L.vialX, L.vialBaseY + 0.004 * S, L.vialZ);
    animGroup.add(corkCap);
    corkCapGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`vial_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(
            L.vialX + Math.cos(a) * L.rNeck * 1.28,
            L.vialBaseY + 0.004 * S + L.vialBodyH + 0.020 * S,
            L.vialZ + Math.sin(a) * L.rNeck * 1.28
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (hasBrassCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = 0.012 * S + (k / 6) * (L.vialBodyH + 0.006 * S);
                const r = evalOuterR(y) + 0.006 * S;
                ribPts.push([L.vialX + c * r, L.vialBaseY + 0.004 * S + y, L.vialZ + s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.005 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        const tagZ = L.vialZ + L.rBelly + 0.011 * S;
        const tagY = L.vialBaseY + L.vialBodyH * 0.62;
        const cordGeo = makeTaperedTube([
            [L.vialX, L.vialBaseY + L.vialBodyH + 0.022 * S, L.vialZ + L.rNeck * 1.24],
            [L.vialX, tagY + 0.026 * S, tagZ - 0.002 * S],
            [L.vialX, tagY + 0.012 * S, tagZ]
        ], 0.003 * S, 8, 6);
        animGroup.add(makeMesh('vial_tag_cord', cordGeo, matIron));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.032 * S, 0.040 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        const tagMesh = makeMesh('vial_wax_tag', tagGeo, matWax);
        tagMesh.position.set(L.vialX, tagY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();
    }

    if (hasSmokePlume) {
        const ventY = L.vialBaseY + 0.004 * S + L.vialBodyH + L.vialNeckH * 0.55;
        const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.013 * S, 0.018 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
        ], 10));
        const ventMesh = makeMesh('vial_smoke_vent', ventGeo, matMetal);
        ventMesh.rotation.z = -Math.PI * 0.42;
        ventMesh.position.set(L.vialX + L.rNeck * 0.92, ventY, L.vialZ);
        animGroup.add(ventMesh);
        ventGeo.dispose();

        const plumePts = [
            [L.vialX + L.rNeck * 1.45, ventY + 0.004 * S, L.vialZ],
            [L.vialX + 0.068 * S, ventY + 0.042 * S, L.vialZ + 0.016 * S],
            [L.vialX + 0.082 * S, ventY + 0.098 * S, L.vialZ - 0.006 * S],
            [L.vialX + 0.048 * S, ventY + 0.148 * S, L.vialZ + 0.010 * S]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [0.008 * S, 0.016 * S, 0.022 * S, 0.014 * S], 14, 8);
        animGroup.add(markNamedPart(makeMesh('vial_smoke_plume_coil', plumeGeo, matSmokeWisp)));
        plumeGeo.dispose();

        const puffSpecs = [
            [1, L.vialX + 0.076 * S, ventY + 0.088 * S, L.vialZ - 0.002 * S, 0.026 * S],
            [2, L.vialX + 0.048 * S, ventY + 0.148 * S, L.vialZ + 0.010 * S, 0.032 * S],
            [3, L.vialX + 0.026 * S, ventY + 0.168 * S, L.vialZ + 0.004 * S, 0.022 * S]
        ];
        for (const [pi, px, py, pz, pr] of puffSpecs) {
            const puffGeo = makeSmoothBlob(pr, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 2.2, seed: pi * 31 });
            const puff = makeMesh(`vial_smoke_puff_${pi}`, puffGeo, matSmokeWisp);
            puff.position.set(px, py, pz);
            puff.rotation.set((rand() - 0.5) * 0.10, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.10);
            animGroup.add(puff);
            puffGeo.dispose();
        }
    }

    // 4. Front-Left Wax-Sealed Action Token
    const tokenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rToken, 0], [L.rToken * 1.03, L.tokenH * 0.55],
        [L.rToken * 0.94, L.tokenH], [0, L.tokenH]
    ], 16));
    const tokenMesh = makeMesh('stealth_wax_token', tokenGeo, matWax);
    tokenMesh.position.set(L.tokenX, L.plinthH - 0.003 * S, L.tokenZ);
    animGroup.add(markNamedPart(tokenMesh));
    tokenGeo.dispose();

    const tokenRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rToken * 0.86, 0], [L.rToken * 1.06, 0],
        [L.rToken * 1.06, L.tokenH * 0.60], [L.rToken * 0.86, L.tokenH * 0.60]
    ], 16));
    const tokenRim = makeMesh('stealth_token_rim', tokenRimGeo, matMetal);
    tokenRim.position.set(L.tokenX, L.plinthH - 0.003 * S, L.tokenZ);
    animGroup.add(tokenRim);
    tokenRimGeo.dispose();

    mountSurfaceDecal('stealth_token_seal_decal', tokenMesh, matWaxSealDecal, [L.rToken * 1.56, L.rToken * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    addSocket('pickup_center', animGroup, [0, L.cardH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_smoke_vial', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}