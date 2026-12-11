// Asset: giant_teacup | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Fairytale porcelain giant teacup pavilion on saucer & wafer-stone plinth with swirling tea, giant spoon & optional lantern/treats.

export const meta = {
    id: 'giant_teacup',
    name: 'Giant Fairytale Teacup',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_structure', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['teacup', 'fairytale', 'candy', 'wonderland', 'pavilion', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_cream', options: ['rose_cream', 'mint_matcha', 'lavender_royal', 'butter_honey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupRadius: { type: 'number', group: 'proportion', default: 1.45, min: 1.25, max: 1.65, step: 0.1 },
        rimStyle: { type: 'select', group: 'structure', default: 'scalloped_royal', options: ['scalloped_royal', 'ribbon_bow', 'classic_smooth'] },
        hasBiscuitsAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rose Cream Royal', values: { colorway: 'rose_cream', accentColor: '', cupRadius: 1.45, rimStyle: 'scalloped_royal', hasBiscuitsAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Matcha Cup', values: { colorway: 'mint_matcha', accentColor: '', cupRadius: 1.25, rimStyle: 'classic_smooth', hasBiscuitsAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Lavender Pavilion', values: { colorway: 'lavender_royal', accentColor: '', cupRadius: 1.65, rimStyle: 'scalloped_royal', hasBiscuitsAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Tea Party', values: { colorway: 'lavender_royal', accentColor: '#FF9E2C', cupRadius: 1.45, rimStyle: 'ribbon_bow', hasBiscuitsAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Butter Ribbon Cup', values: { colorway: 'butter_honey', accentColor: '#FF3B6B', cupRadius: 1.55, rimStyle: 'ribbon_bow', hasBiscuitsAndLanterns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_teapot_cottage', 'candy_macaron_bench', 'sugar_cube_archway', 'whimsical_tea_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_cream', 'mint_matcha', 'lavender_royal', 'butter_honey'], 'rose_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupRadius = clamp(options.cupRadius, 1.25, 1.65, 1.45);
    const rimStyle = pick(options.rimStyle, ['scalloped_royal', 'ribbon_bow', 'classic_smooth'], 'scalloped_royal');
    const hasBiscuitsAndLanterns = options.hasBiscuitsAndLanterns !== undefined ? Boolean(options.hasBiscuitsAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cupRadius, rimStyle, hasBiscuitsAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rose_cream: { porcelain: '#F9D8E0', saucer: '#FFF6E8', trim: '#D95B7A', tea: '#B55A28', foam: '#FFF3DC', plinth: '#C8B8A6', biscuit: '#C98A4B', gold: '#E0AE4C', glow: '#FF9E2C' },
        mint_matcha: { porcelain: '#CBEAD9', saucer: '#F6F4E8', trim: '#4CA37A', tea: '#5B8E3E', foam: '#EDF7DC', plinth: '#BFC4BA', biscuit: '#BE864C', gold: '#DCAA48', glow: '#FFE066' },
        lavender_royal: { porcelain: '#D9CCF0', saucer: '#FAF4FA', trim: '#7D5CC6', tea: '#96446E', foam: '#F9E8F4', plinth: '#BDB8C8', biscuit: '#C48A58', gold: '#E4B852', glow: '#FF9E2C' },
        butter_honey: { porcelain: '#FCE6A8', saucer: '#FFF8EA', trim: '#D97B38', tea: '#C47222', foam: '#FFF6DE', plinth: '#C8BCA8', biscuit: '#B87A3E', gold: '#D8A240', glow: '#FF8A3D' }
    };
    const pal = PALETTES[colorway] || PALETTES.rose_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCup = cupRadius * S;
    const rSaucer = (cupRadius + 0.82) * S;
    const rPlinth = (cupRadius + 1.06) * S;
    const plinthH = 0.28 * S;
    const saucerBaseY = plinthH - 0.02 * S;
    const saucerH = 0.34 * S;
    const cupFootY = saucerBaseY + 0.06 * S;
    const cupH = 2.04 * S;
    const cupTopY = cupFootY + cupH;
    const teaY = cupFootY + cupH * 0.78;

    const L = strictLayout({
        S, rCup, rSaucer, rPlinth, plinthH, saucerBaseY, saucerH,
        cupFootY, cupH, cupTopY, teaY,
        rimStyle, hasBiscuitsAndLanterns,
        smoothness: roleProfile.smoothness || 2.45
    });

    const evalCupOuterR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t < 0.12) return L.rCup * (0.50 - 0.04 * (t / 0.12));
        if (t < 0.30) return L.rCup * (0.46 + 0.34 * ((t - 0.12) / 0.18));
        if (t < 0.56) return L.rCup * (0.80 + 0.17 * ((t - 0.30) / 0.26));
        if (t < 0.82) return L.rCup * (0.97 + 0.04 * ((t - 0.56) / 0.26));
        return L.rCup * (1.01 + 0.07 * ((t - 0.82) / 0.18));
    };

    const matPlinth = makeMat('mat_teacup_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBiscuit = makeMat('mat_teacup_biscuit', 'wood_natural', { color: pal.biscuit, roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matPorcelain = makeMat('mat_teacup_porcelain', 'primary_surface', { color: pal.porcelain, roughness: 0.34, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18 });
    const matSaucer = makeMat('mat_teacup_saucer', 'primary_surface', { color: pal.saucer, roughness: 0.36, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.20 });
    const matTrim = makeMat('mat_teacup_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold' });
    const matFoam = makeMat('mat_teacup_foam', 'cloth_accent', { color: pal.foam, roughness: 0.62, metalness: 0.02 });
    const matGold = makeMat('mat_teacup_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88 });
    const matTea = makeMat('mat_teacup_tea', 'glass_clear', { color: pal.tea, roughness: 0.10, metalness: 0.08, clearcoat: 0.82, clearcoatRoughness: 0.08, transparent: false });
    const matGlow = makeMat('mat_teacup_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_teacup_porcelain) matByName.mat_teacup_porcelain.color.set(p.porcelain);
        if (matByName.mat_teacup_saucer) matByName.mat_teacup_saucer.color.set(p.saucer);
        if (matByName.mat_teacup_trim) matByName.mat_teacup_trim.color.set(p.trim);
        if (matByName.mat_teacup_tea) matByName.mat_teacup_tea.color.set(p.tea);
        if (matByName.mat_teacup_foam) matByName.mat_teacup_foam.color.set(p.foam);
        if (matByName.mat_teacup_gold) matByName.mat_teacup_gold.color.set(p.gold);
        if (matByName.mat_teacup_glow) {
            matByName.mat_teacup_glow.color.set(g);
            setDayEmissive(matByName.mat_teacup_glow, g, 0.24);
            setNightEmissive(matByName.mat_teacup_glow, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.99, L.plinthH * 0.35],
        [L.rPlinth * 0.96, L.plinthH * 0.86], [L.rPlinth * 0.92, L.plinthH], [0, L.plinthH]
    ], 32);
    const plinthMesh = markNamedPart(makeMesh('teacup_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);

    const plinthCollarPts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        plinthCollarPts.push([Math.cos(a) * (L.rPlinth * 0.96), L.plinthH * 0.72, Math.sin(a) * (L.rPlinth * 0.96)]);
    }
    const plinthRim = makeMesh('teacup_plinth_rim', makeTaperedTube(plinthCollarPts, 0.045 * S, 36, 8, { closed: true }), matBiscuit);
    animGroup.add(plinthRim);

    const saucerFootGeo = makeLatheProfile([
        [0, L.saucerBaseY - 0.02 * S], [L.rCup * 0.66, L.saucerBaseY - 0.02 * S],
        [L.rCup * 0.64, L.saucerBaseY + 0.08 * S], [0, L.saucerBaseY + 0.08 * S]
    ], 28);
    animGroup.add(makeMesh('teacup_saucer_foot', saucerFootGeo, matGold));

    const saucerGeo = makeLatheProfile([
        [0, L.saucerBaseY],
        [L.rCup * 0.64, L.saucerBaseY],
        [L.rSaucer * 0.74, L.saucerBaseY + 0.11 * S],
        [L.rSaucer * 0.95, L.saucerBaseY + L.saucerH * 0.76],
        [L.rSaucer, L.saucerBaseY + L.saucerH],
        [L.rSaucer - 0.07 * S, L.saucerBaseY + L.saucerH + 0.045 * S],
        [L.rSaucer * 0.88, L.saucerBaseY + L.saucerH * 0.64],
        [L.rCup * 0.70, L.saucerBaseY + 0.13 * S],
        [L.rCup * 0.56, L.saucerBaseY + 0.08 * S],
        [0, L.saucerBaseY + 0.08 * S]
    ], 36);
    const saucerMesh = markNamedPart(makeMesh('teacup_saucer', saucerGeo, matSaucer));
    animGroup.add(saucerMesh);

    const saucerRimPts = [];
    for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const rRim = L.rSaucer - 0.03 * S;
        saucerRimPts.push([Math.cos(a) * rRim, L.saucerBaseY + L.saucerH + 0.03 * S, Math.sin(a) * rRim]);
    }
    animGroup.add(makeMesh('teacup_saucer_gold_rim', makeTaperedTube(saucerRimPts, 0.034 * S, 40, 8, { closed: true }), matGold));

    const footBandGeo = makeLatheProfile([
        [0, L.cupFootY], [L.rCup * 0.54, L.cupFootY],
        [L.rCup * 0.55, L.cupFootY + 0.14 * S], [L.rCup * 0.49, L.cupFootY + 0.21 * S],
        [0, L.cupFootY + 0.21 * S]
    ], 28);
    animGroup.add(makeMesh('teacup_foot_gold_band', footBandGeo, matGold));

    const bowlGeo = makeLatheProfile([
        [0, L.cupFootY + 0.02 * S],
        [L.rCup * 0.50, L.cupFootY + 0.02 * S],
        [L.rCup * 0.46, L.cupFootY + 0.24 * S],
        [L.rCup * 0.80, L.cupFootY + 0.61 * S],
        [L.rCup * 0.97, L.cupFootY + 1.14 * S],
        [L.rCup * 1.01, L.cupFootY + 1.67 * S],
        [L.rCup * 1.08, L.cupTopY - 0.05 * S],
        [L.rCup * 1.04, L.cupTopY + 0.035 * S],
        [L.rCup * 0.95, L.cupTopY],
        [L.rCup * 0.88, L.cupFootY + 1.54 * S],
        [L.rCup * 0.78, L.cupFootY + 0.92 * S],
        [L.rCup * 0.54, L.cupFootY + 0.42 * S],
        [0, L.cupFootY + 0.36 * S]
    ], 40);
    const bowlMesh = markNamedPart(makeMesh('teacup_bowl', bowlGeo, matPorcelain));
    animGroup.add(bowlMesh);

    const lipPts = [];
    for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const rLip = L.rCup * 1.045;
        lipPts.push([Math.cos(a) * rLip, L.cupTopY + 0.025 * S, Math.sin(a) * rLip]);
    }
    animGroup.add(markNamedPart(makeMesh('teacup_lip_gold_trim', makeTaperedTube(lipPts, 0.042 * S, 40, 8, { closed: true }), matGold)));

    for (let f = 0; f < 8; f++) {
        const ang = (f / 8) * Math.PI * 2 + Math.PI / 8;
        const flutePts = [];
        const fluteRads = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.24 + (k / 6) * 0.54;
            const rf = evalCupOuterR(u) + 0.014 * S;
            flutePts.push([Math.cos(ang) * rf, L.cupFootY + u * L.cupH, Math.sin(ang) * rf]);
            fluteRads.push((0.032 + 0.022 * Math.sin((k / 6) * Math.PI)) * S);
        }
        animGroup.add(makeMesh(`teacup_flute_${f + 1}`, makeTaperedTube(flutePts, fluteRads, 10, 7), matSaucer));
    }

    const rTopRoot = evalCupOuterR(0.80) - 0.08 * S;
    const rBotRoot = evalCupOuterR(0.32) - 0.08 * S;
    const handlePts = [
        [rTopRoot, L.cupFootY + L.cupH * 0.80, 0],
        [L.rCup * 1.38, L.cupFootY + L.cupH * 0.88, 0],
        [L.rCup * 1.62, L.cupFootY + L.cupH * 0.72, 0],
        [L.rCup * 1.54, L.cupFootY + L.cupH * 0.44, 0],
        [L.rCup * 1.24, L.cupFootY + L.cupH * 0.30, 0],
        [rBotRoot, L.cupFootY + L.cupH * 0.32, 0]
    ];
    const handleRads = [0.11 * S, 0.13 * S, 0.115 * S, 0.095 * S, 0.105 * S, 0.10 * S];
    const handleMesh = markNamedPart(makeMesh('teacup_handle_main', makeTaperedTube(handlePts, handleRads, 24, 10, { profile: 'd_trim', normalHint: [0, 0, 1] }), matPorcelain));
    animGroup.add(handleMesh);

    const handleSpinePts = [
        [L.rCup * 1.18, L.cupFootY + L.cupH * 0.86, 0],
        [L.rCup * 1.46, L.cupFootY + L.cupH * 0.86, 0],
        [L.rCup * 1.66, L.cupFootY + L.cupH * 0.68, 0],
        [L.rCup * 1.58, L.cupFootY + L.cupH * 0.44, 0],
        [L.rCup * 1.32, L.cupFootY + L.cupH * 0.31, 0]
    ];
    animGroup.add(makeMesh('teacup_handle_gold_spine', makeTaperedTube(handleSpinePts, [0.032 * S, 0.044 * S, 0.038 * S, 0.032 * S, 0.028 * S], 18, 8), matGold));

    const bolsterGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.75, scaleY: 1.1, scaleZ: 1.1 });
    const topBolster = makeMesh('teacup_handle_top_bolster', bolsterGeo, matGold);
    topBolster.position.set(evalCupOuterR(0.80) + 0.01 * S, L.cupFootY + L.cupH * 0.80, 0);
    const botBolster = makeMesh('teacup_handle_bot_bolster', bolsterGeo, matGold);
    botBolster.position.set(evalCupOuterR(0.32) + 0.01 * S, L.cupFootY + L.cupH * 0.32, 0);
    animGroup.add(topBolster, botBolster);
    bolsterGeo.dispose();

    const handleCrestGem = makeMesh('teacup_handle_crest_orb', makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matGlow);
    handleCrestGem.position.set(L.rCup * 1.44, L.cupFootY + L.cupH * 0.94, 0);
    animGroup.add(handleCrestGem);

    const rTea = L.rCup * 0.92;
    const teaGeo = makeLatheProfile([
        [0, L.teaY - 0.12 * S],
        [rTea, L.teaY - 0.12 * S],
        [rTea, L.teaY],
        [rTea * 0.72, L.teaY + 0.018 * S],
        [rTea * 0.44, L.teaY - 0.008 * S],
        [rTea * 0.18, L.teaY + 0.014 * S],
        [0, L.teaY + 0.004 * S]
    ], 32);
    const teaMesh = markNamedPart(makeMesh('teacup_tea_surface', teaGeo, matTea));
    animGroup.add(teaMesh);

    const swirlPts = [];
    const swirlRads = [];
    for (let i = 0; i <= 22; i++) {
        const t = i / 22;
        const a = t * Math.PI * 3.2;
        const rSwirl = (0.14 + t * 0.56) * L.rCup;
        swirlPts.push([Math.cos(a) * rSwirl, L.teaY + 0.016 * S, Math.sin(a) * rSwirl]);
        swirlRads.push((0.025 + 0.035 * Math.sin(t * Math.PI)) * S);
    }
    animGroup.add(makeMesh('teacup_tea_foam_swirl', makeTaperedTube(swirlPts, swirlRads, 28, 7), matFoam));

    const puffGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.05 });
    for (const [pi, px, pz, ps] of [
        [1, 0.34 * L.rCup, 0.24 * L.rCup, 1.0],
        [2, -0.18 * L.rCup, -0.36 * L.rCup, 0.85],
        [3, 0.42 * L.rCup, -0.26 * L.rCup, 0.75]
    ]) {
        const puff = makeMesh(`tea_cream_puff_${pi}`, puffGeo, matFoam);
        puff.position.set(px, L.teaY + 0.025 * S, pz);
        puff.scale.setScalar(ps);
        animGroup.add(puff);
    }
    puffGeo.dispose();

    const citrusGeo = makeLatheProfile([
        [0, -0.03 * S], [0.26 * S, -0.03 * S], [0.27 * S, 0], [0.26 * S, 0.03 * S], [0, 0.03 * S]
    ], 20);
    const citrusMesh = makeMesh('tea_citrus_slice', citrusGeo, matGold);
    citrusMesh.position.set(0.16 * L.rCup, L.teaY + 0.032 * S, 0.46 * L.rCup);
    citrusMesh.rotation.set(0.08, 0.4, -0.06);
    animGroup.add(citrusMesh);

    const citrusDecalMat = makeCanvasDecal('mat_teacup_citrus_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = '#F6C945';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#FFF7D6';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#F5B82E';
        for (let s = 0; s < 8; s++) {
            const a0 = (s / 8) * Math.PI * 2 + 0.09;
            const a1 = ((s + 1) / 8) * Math.PI * 2 - 0.09;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, rad * 0.78, a0, a1);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF7D6';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.12, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.04 });
    mountSurfaceDecal('tea_citrus_decal', citrusMesh, citrusDecalMat, [0.46 * S, 0.46 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const spoonPts = [
        [-L.rCup * 0.34, L.teaY - 0.14 * S, -L.rCup * 0.10],
        [-L.rCup * 0.66, L.teaY + 0.14 * S, L.rCup * 0.14],
        [-L.rCup * 0.98, L.cupTopY + 0.055 * S, L.rCup * 0.34],
        [-L.rCup * 1.28, L.cupTopY + 0.56 * S, L.rCup * 0.46]
    ];
    const spoonStem = markNamedPart(makeMesh('teacup_spoon_stem', makeTaperedTube(spoonPts, [0.055 * S, 0.048 * S, 0.058 * S, 0.095 * S], 18, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), matGold));
    animGroup.add(spoonStem);

    const spoonBowl = makeMesh('teacup_spoon_bowl', makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.95 }), matGold);
    spoonBowl.position.set(-L.rCup * 0.30, L.teaY - 0.10 * S, -L.rCup * 0.12);
    spoonBowl.rotation.set(0.25, -0.55, 0.48);
    animGroup.add(spoonBowl);

    const spoonFinial = makeMesh('teacup_spoon_finial', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 1.15, scaleZ: 0.55 }), matTrim);
    spoonFinial.position.set(-L.rCup * 1.31, L.cupTopY + 0.62 * S, L.rCup * 0.48);
    spoonFinial.rotation.set(0.2, 0.35, 0.45);
    animGroup.add(spoonFinial);

    const tagAng = 1.98;
    const rTagLip = L.rCup * 1.07;
    const rTagMid = evalCupOuterR(0.68) + 0.07 * S;
    const tagStringPts = [
        [Math.cos(tagAng) * (L.rCup * 0.80), L.teaY - 0.04 * S, Math.sin(tagAng) * (L.rCup * 0.80)],
        [Math.cos(tagAng) * (L.rCup * 0.98), L.cupTopY + 0.08 * S, Math.sin(tagAng) * (L.rCup * 0.98)],
        [Math.cos(tagAng) * rTagLip, L.cupTopY + 0.04 * S, Math.sin(tagAng) * rTagLip],
        [Math.cos(tagAng) * rTagMid, L.cupFootY + L.cupH * 0.68, Math.sin(tagAng) * rTagMid]
    ];
    animGroup.add(makeMesh('teacup_teabag_string', makeTaperedTube(tagStringPts, 0.018 * S, 16, 6), matFoam));

    const tagMesh = markNamedPart(makeMesh('teacup_teabag_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.38 * S, 0.05 * S, 0.015 * S, 2, 2.4)), matSaucer));
    tagMesh.position.set(Math.cos(tagAng) * (rTagMid + 0.01 * S), L.cupFootY + L.cupH * 0.57, Math.sin(tagAng) * (rTagMid + 0.01 * S));
    tagMesh.rotation.y = Math.atan2(Math.cos(tagAng), Math.sin(tagAng));
    tagMesh.rotation.x = 0.08;
    animGroup.add(tagMesh);

    const tagDecalMat = makeCanvasDecal('mat_teacup_tag_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.saucer, primaryColor: pal.gold, accentColor: pal.trim });
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROYAL TEA', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('teacup_teabag_decal', tagMesh, tagDecalMat, [0.26 * S, 0.30 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const rCrest = evalCupOuterR(0.56);
    const crestDisc = markNamedPart(makeMesh('teacup_front_crest_medallion', makeLatheProfile([
        [0, -0.03 * S], [0.34 * S, -0.03 * S], [0.36 * S, 0.01 * S], [0.32 * S, 0.045 * S], [0, 0.045 * S]
    ], 24), matGold));
    crestDisc.position.set(0, L.cupFootY + L.cupH * 0.56, rCrest + 0.015 * S);
    crestDisc.rotation.x = Math.PI * 0.5 - 0.10;
    animGroup.add(crestDisc);

    const crestDecalMat = makeCanvasDecal('mat_teacup_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.porcelain, primaryColor: pal.gold, accentColor: pal.trim });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.18 });
    mountSurfaceDecal('teacup_front_crest_decal', crestDisc, crestDecalMat, [0.58 * S, 0.58 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    if (rimStyle === 'scalloped_royal') {
        const pearlGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.02 });
        const rPearlRing = L.rCup * 1.075;
        for (let p = 0; p < 12; p++) {
            const a = (p / 12) * Math.PI * 2;
            const pearl = makeMesh(`teacup_rim_pearl_${p + 1}`, pearlGeo, p % 3 === 0 ? matGlow : matGold);
            pearl.position.set(Math.cos(a) * rPearlRing, L.cupTopY - 0.08 * S, Math.sin(a) * rPearlRing);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    } else if (rimStyle === 'ribbon_bow') {
        const rRibbon = evalCupOuterR(0.42) + 0.022 * S;
        const ribbonPts = [];
        for (let i = 0; i < 32; i++) {
            const a = (i / 32) * Math.PI * 2;
            ribbonPts.push([Math.cos(a) * rRibbon, L.cupFootY + L.cupH * 0.42, Math.sin(a) * rRibbon]);
        }
        animGroup.add(markNamedPart(makeMesh('teacup_waist_ribbon', makeTaperedTube(ribbonPts, 0.075 * S, 36, 8, { closed: true, profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matTrim)));

        const bowZ = rRibbon + 0.04 * S;
        const bowY = L.cupFootY + L.cupH * 0.42;
        const bowKnot = makeMesh('teacup_bow_knot', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.1, scaleY: 0.95, scaleZ: 0.85 }), matTrim);
        bowKnot.position.set(0, bowY, bowZ);
        animGroup.add(bowKnot);

        const loopGeo = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 8, amp: 0.06, scaleX: 1.35, scaleY: 0.88, scaleZ: 0.55 });
        for (const sgn of [-1, 1]) {
            const loop = makeMesh(`teacup_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matTrim);
            loop.position.set(sgn * 0.28 * S, bowY + 0.04 * S, bowZ + 0.02 * S);
            loop.rotation.set(0, -sgn * 0.22, sgn * 0.18);
            animGroup.add(loop);

            const tailPts = [
                [sgn * 0.08 * S, bowY - 0.04 * S, bowZ],
                [sgn * 0.22 * S, bowY - 0.24 * S, bowZ + 0.06 * S],
                [sgn * 0.30 * S, bowY - 0.48 * S, bowZ + 0.02 * S]
            ];
            animGroup.add(makeMesh(`teacup_bow_tail_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(tailPts, [0.065 * S, 0.082 * S, 0.092 * S], 10, 6, { profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1] }), matTrim));
        }
        loopGeo.dispose();
    }

    if (hasBiscuitsAndLanterns) {
        const shelfY = L.saucerBaseY + 0.17 * S;
        const sugarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.28 * S, 0.03 * S, 2, 2.4));
        const rShelf = L.rSaucer * 0.72;
        const sugarAng = 0.82;
        const sugar1 = markNamedPart(makeMesh('saucer_sugar_cube_1', sugarGeo, matFoam));
        sugar1.position.set(Math.cos(sugarAng) * rShelf, shelfY + 0.12 * S, Math.sin(sugarAng) * rShelf);
        sugar1.rotation.y = 0.4 + (rand() - 0.5) * 0.12;
        const sugar2 = makeMesh('saucer_sugar_cube_2', sugarGeo, matFoam);
        sugar2.position.set(Math.cos(sugarAng + 0.14) * (rShelf * 0.94), shelfY + 0.37 * S, Math.sin(sugarAng + 0.14) * (rShelf * 0.94));
        sugar2.rotation.set(0.04, 0.95, -0.05);
        animGroup.add(sugar1, sugar2);
        sugarGeo.dispose();

        const macAng = 2.28;
        const macX = Math.cos(macAng) * rShelf;
        const macZ = Math.sin(macAng) * rShelf;
        const macShellGeo = makeSmoothBlob(0.24 * S, { wSeg: 14, hSeg: 10, amp: 0.02, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0 });
        const macBot = markNamedPart(makeMesh('saucer_macaron_bot', macShellGeo, matTrim));
        macBot.position.set(macX, shelfY + 0.09 * S, macZ);
        const macCream = makeMesh('saucer_macaron_cream', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.23 * S, 0.04 * S], [0.22 * S, 0.08 * S], [0, 0.08 * S]], 20), matFoam);
        macCream.position.set(macX, shelfY + 0.14 * S, macZ);
        const macTop = makeMesh('saucer_macaron_top', macShellGeo, matTrim);
        macTop.position.set(macX, shelfY + 0.25 * S, macZ);
        macTop.rotation.z = 0.05;
        animGroup.add(macBot, macCream, macTop);
        macShellGeo.dispose();

        const stepGeo1 = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.4));
        const step1 = makeMesh('plinth_wafer_step_1', stepGeo1, matBiscuit);
        step1.position.set(0, L.plinthH + 0.04 * S, L.rPlinth * 0.78);
        const stepGeo2 = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.12 * S, 0.30 * S, 0.025 * S, 2, 2.4));
        const step2 = makeMesh('plinth_wafer_step_2', stepGeo2, matBiscuit);
        step2.position.set(0, L.plinthH + 0.14 * S, L.rPlinth * 0.68);
        animGroup.add(step1, step2);
        stepGeo1.dispose(); stepGeo2.dispose();

        const postAng = -2.42;
        const rPost = L.rSaucer * 0.78;
        const px = Math.cos(postAng) * rPost;
        const pz = Math.sin(postAng) * rPost;
        const postBase = makeMesh('fairy_lantern_post_base', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.14 * S], [0.09 * S, 0.22 * S], [0, 0.22 * S]], 16), matGold);
        postBase.position.set(px, shelfY - 0.02 * S, pz);
        animGroup.add(postBase);

        const rArchOut = L.rCup * 1.38;
        const rLanternHang = L.rCup * 1.24;
        const postPts = [
            [px, shelfY + 0.14 * S, pz],
            [Math.cos(postAng) * rArchOut, L.cupFootY + L.cupH * 0.55, Math.sin(postAng) * rArchOut],
            [Math.cos(postAng) * (rArchOut * 0.98), L.cupTopY + 0.52 * S, Math.sin(postAng) * (rArchOut * 0.98)],
            [Math.cos(postAng) * rLanternHang, L.cupTopY + 0.78 * S, Math.sin(postAng) * rLanternHang],
            [Math.cos(postAng) * (rLanternHang * 0.96), L.cupTopY + 0.66 * S, Math.sin(postAng) * (rLanternHang * 0.96)]
        ];
        animGroup.add(markNamedPart(makeMesh('fairy_lantern_post_arm', makeTaperedTube(postPts, [0.058 * S, 0.048 * S, 0.042 * S, 0.036 * S, 0.026 * S], 22, 8), matGold)));

        const lx = Math.cos(postAng) * (rLanternHang * 0.96);
        const lz = Math.sin(postAng) * (rLanternHang * 0.96);
        const ly = L.cupTopY + 0.36 * S;
        makeStrutBetween('fairy_lantern_chain', [lx, L.cupTopY + 0.68 * S, lz], [lx, ly + 0.18 * S, lz], 0.016 * S, matGold, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh('fairy_lantern_cap', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.14 * S, 0.08 * S], [0.05 * S, 0.16 * S], [0, 0.18 * S]], 16), matGold);
        lanternCap.position.set(lx, ly + 0.08 * S, lz);
        const lanternCore = markNamedPart(makeMesh('fairy_lantern_core', makeSmoothBlob(0.14 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 }), matGlow));
        lanternCore.position.set(lx, ly - 0.03 * S, lz);
        const lanternBot = makeMesh('fairy_lantern_finial', makeLatheProfile([[0, -0.14 * S], [0.04 * S, -0.06 * S], [0.14 * S, 0], [0, 0]], 16), matGold);
        lanternBot.position.set(lx, ly - 0.14 * S, lz);
        animGroup.add(lanternCap, lanternCore, lanternBot);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.teaY + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.saucerBaseY + 0.20 * S, L.rSaucer * 0.68], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, saucerMesh], { name: 'col_teacup_saucer_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([bowlMesh, handleMesh], { name: 'col_teacup_bowl_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}