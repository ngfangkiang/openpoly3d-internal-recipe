// Asset: giant_teacup | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Oversized fairytale porcelain teacup landmark on a scalloped saucer with rotary turntable & sweet treats.

export const meta = {
    id: 'giant_teacup',
    name: 'Giant Fairytale Teacup',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_prop', 'rotary_turntable', 'night_glow', 'equippable_sockets'],
    sceneTags: ['teacup', 'giant', 'fairytale', 'candy', 'wonderland', 'porcelain', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_porcelain', options: ['rose_porcelain', 'mint_matcha', 'royal_lavender'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupWidth: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.2 },
        hasSpoonAndTreats: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rose Porcelain Tea', values: { colorway: 'rose_porcelain', accentColor: '', cupWidth: 2.4, hasSpoonAndTreats: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Mint Cup', values: { colorway: 'mint_matcha', accentColor: '', cupWidth: 2.0, hasSpoonAndTreats: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Lavender Pavilion', values: { colorway: 'royal_lavender', accentColor: '', cupWidth: 2.8, hasSpoonAndTreats: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Tea Lantern', values: { colorway: 'royal_lavender', accentColor: '#FF9E2C', cupWidth: 2.2, hasSpoonAndTreats: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Minimalist Cup', values: { colorway: 'rose_porcelain', accentColor: '#00E5FF', cupWidth: 2.6, hasSpoonAndTreats: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_teapot_cottage', 'candy_cane_lamppost', 'macaron_garden_bench', 'sugar_cube_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_porcelain', 'mint_matcha', 'royal_lavender'], 'rose_porcelain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupWidth = clamp(options.cupWidth, 2.0, 2.8, 2.4);
    const hasSpoonAndTreats = options.hasSpoonAndTreats !== undefined ? Boolean(options.hasSpoonAndTreats) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cupWidth, hasSpoonAndTreats, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rose_porcelain: { porcelain: '#FFF6EC', stripe: '#E87A90', gold: '#D8A84E', tea: '#C96A24', macaron: '#7CD4B2', plinth: '#7B858C', glow: '#FF9E2C' },
        mint_matcha: { porcelain: '#F7FBF6', stripe: '#5DB896', gold: '#D8A84E', tea: '#5D9B42', macaron: '#E56B8C', plinth: '#74827D', glow: '#80FFAA' },
        royal_lavender: { porcelain: '#F6F2FC', stripe: '#7E68C4', gold: '#DFB156', tea: '#9E3E78', macaron: '#F6D265', plinth: '#7A768C', glow: '#FF6BB5' }
    };
    const pal = PALETTES[colorway] || PALETTES.rose_porcelain;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRim = (cupWidth * 0.5) * S;
    const rBelly = rRim * 0.94;
    const rFoot = rRim * 0.56;
    const cupH = cupWidth * 0.72 * S;
    const rSaucer = rRim * 1.56;
    const plinthH = 0.16 * S;
    const saucerH = 0.28 * S;
    const saucerWellY = plinthH + 0.11 * S;
    const waistY = cupH * 0.44;
    const teaY = cupH * 0.76;
    const rLemon = rRim * 0.25;

    const L = strictLayout({
        S, cupWidth, hasSpoonAndTreats,
        rRim, rBelly, rFoot, cupH, rSaucer,
        plinthH, saucerH, saucerWellY, waistY, teaY, rLemon,
        wallThick: 0.11 * S,
        innerFloorY: 0.24 * S,
        crestY: cupH * 0.68,
        crestSize: cupH * 0.36
    });

    const matPlinth = makeMat('mat_teacup_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matPorcelain = makeMat('mat_teacup_porcelain', 'primary_surface', {
        color: pal.porcelain, roughness: 0.36, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matStripe = makeMat('mat_teacup_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.38, metalness: 0.05, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matGold = makeMat('mat_teacup_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTea = makeMat('mat_teacup_tea', 'glass_clear', {
        color: pal.tea, roughness: 0.10, metalness: 0.08, clearcoat: 0.80, clearcoatRoughness: 0.08
    });
    const matFoam = makeMat('mat_teacup_foam', 'organic_skin', { color: '#FFF8EB', roughness: 0.58, metalness: 0.02 });
    const matSugar = makeMat('mat_teacup_sugar', 'primary_surface', { color: '#FCF7F0', roughness: 0.88, metalness: 0.0 });
    const matMacaron = makeMat('mat_teacup_macaron', 'cloth_accent', { color: pal.macaron, roughness: 0.72, metalness: 0.02 });
    const matMint = makeMat('mat_teacup_mint', 'cloth_accent', { color: '#45A85A', roughness: 0.68, metalness: 0.02 });
    const matLemon = makeMat('mat_teacup_lemon', 'organic_skin', { color: '#F5C83D', roughness: 0.46, metalness: 0.02 });
    const matPaper = makeMat('mat_teacup_paper', 'cloth_accent', { color: '#F9EFD8', roughness: 0.82, metalness: 0.0 });
    const matGlow = makeMat('mat_teacup_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_porcelain;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_teacup_porcelain) matByName.mat_teacup_porcelain.color.set(p.porcelain);
        if (matByName.mat_teacup_stripe) matByName.mat_teacup_stripe.color.set(p.stripe);
        if (matByName.mat_teacup_gold) matByName.mat_teacup_gold.color.set(p.gold);
        if (matByName.mat_teacup_tea) matByName.mat_teacup_tea.color.set(p.tea);
        if (matByName.mat_teacup_macaron) matByName.mat_teacup_macaron.color.set(p.macaron);
        if (matByName.mat_teacup_plinth) matByName.mat_teacup_plinth.color.set(p.plinth);
        if (matByName.mat_teacup_glow) {
            matByName.mat_teacup_glow.color.set(g);
            setDayEmissive(matByName.mat_teacup_glow, g, 0.18);
            setNightEmissive(matByName.mat_teacup_glow, g, 1.55);
        }
    });

    const segLathe = lodSeg(26, 14);

    // 1. Stationary Garden Plinth & Scalloped Saucer (on animGroup)
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rSaucer * 0.90, 0], [L.rSaucer * 0.94, L.plinthH * 0.35],
        [L.rSaucer * 0.92, L.plinthH * 0.85], [L.rSaucer * 0.86, L.plinthH], [0, L.plinthH]
    ], segLathe);
    const plinthMesh = markNamedPart(makeMesh('teacup_garden_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);

    const saucerBaseY = L.plinthH - 0.02 * S;
    const saucerGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 1.18, 0],
        [L.rFoot * 1.32, 0.04 * S],
        [L.rSaucer * 0.84, 0.11 * S],
        [L.rSaucer, L.saucerH],
        [L.rSaucer * 0.96, L.saucerH + 0.04 * S],
        [L.rSaucer * 0.88, L.saucerH - 0.01 * S],
        [L.rFoot * 1.16, 0.14 * S],
        [L.rFoot * 1.04, 0.10 * S],
        [0, 0.10 * S]
    ], segLathe);
    const saucerMesh = markNamedPart(makeMesh('teacup_saucer_body', saucerGeo, matPorcelain));
    saucerMesh.position.y = saucerBaseY;
    animGroup.add(saucerMesh);

    const saucerBandGeo = makeLatheProfile([
        [L.rSaucer * 0.72, 0.165 * S],
        [L.rSaucer * 0.86, 0.228 * S],
        [L.rSaucer * 0.85, 0.242 * S],
        [L.rSaucer * 0.71, 0.178 * S]
    ], segLathe);
    const saucerBand = makeMesh('teacup_saucer_band', saucerBandGeo, matStripe);
    saucerBand.position.y = saucerBaseY;
    animGroup.add(saucerBand);

    const saucerRimPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        saucerRimPts.push([Math.cos(a) * L.rSaucer * 0.985, saucerBaseY + L.saucerH + 0.025 * S, Math.sin(a) * L.rSaucer * 0.985]);
    }
    const saucerGoldRim = makeMesh('teacup_saucer_gold_rim', makeTaperedTube(saucerRimPts, 0.036 * S, lodSeg(24, 12), lodSeg(8, 6), { closed: true }), matGold);
    animGroup.add(saucerGoldRim);

    const scallopGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.34, scaleZ: 0.85 });
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const petal = makeMesh(`teacup_saucer_scallop_${i}`, scallopGeo, i % 2 === 0 ? matPorcelain : matStripe);
        petal.position.set(Math.cos(a) * (L.rSaucer * 0.97), saucerBaseY + L.saucerH - 0.015 * S, Math.sin(a) * (L.rSaucer * 0.97));
        petal.rotation.set(0, -a + Math.PI * 0.5, 0);
        petal.rotateX(-0.22);
        animGroup.add(petal);
    }
    scallopGeo.dispose();

    // 2. Rotary Teacup Assembly (on cup_rotor_pivot)
    const cupRotor = mountPivotAtLocal('cup_rotor_pivot', animGroup, [0, L.saucerWellY, 0], {
        role: 'turntable_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });
    markNamedPart(cupRotor);

    const footGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rFoot * 1.02, -0.02 * S],
        [L.rFoot * 1.06, 0.06 * S],
        [L.rFoot * 0.92, 0.18 * S],
        [L.rFoot * 0.96, 0.24 * S],
        [0, 0.24 * S]
    ], segLathe);
    const footMesh = markNamedPart(makeMesh('teacup_foot_ring', footGeo, matGold));
    cupRotor.add(footMesh);

    const bowlGeo = makeLatheProfile([
        [0, 0.10 * S],
        [L.rFoot * 0.90, 0.14 * S],
        [L.rBelly * 0.84, L.cupH * 0.26],
        [L.rBelly, L.waistY],
        [L.rBelly * 1.02, L.cupH * 0.68],
        [L.rRim * 1.02, L.cupH * 0.94],
        [L.rRim * 1.05, L.cupH],
        [L.rRim * 0.98, L.cupH + 0.03 * S],
        [L.rRim - L.wallThick, L.cupH * 0.95],
        [L.rBelly - L.wallThick, L.cupH * 0.64],
        [L.rBelly * 0.82 - L.wallThick, L.cupH * 0.30],
        [L.rFoot * 0.62, L.innerFloorY],
        [0, L.innerFloorY]
    ], segLathe);
    const bowlMesh = markNamedPart(makeMesh('teacup_bowl_shell', bowlGeo, matPorcelain));
    cupRotor.add(bowlMesh);

    const bandGeo = makeLatheProfile([
        [L.rBelly * 0.99, L.waistY - 0.09 * S],
        [L.rBelly * 1.025, L.waistY],
        [L.rBelly * 1.03, L.waistY + 0.09 * S],
        [L.rBelly * 1.00, L.waistY + 0.11 * S],
        [L.rBelly * 0.97, L.waistY - 0.11 * S]
    ], segLathe);
    const waistBand = markNamedPart(makeMesh('teacup_waist_band', bandGeo, matStripe));
    cupRotor.add(waistBand);

    const cupLipPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        cupLipPts.push([Math.cos(a) * L.rRim * 1.025, L.cupH + 0.02 * S, Math.sin(a) * L.rRim * 1.025]);
    }
    const cupGoldLip = makeMesh('teacup_gold_lip', makeTaperedTube(cupLipPts, 0.042 * S, lodSeg(24, 12), lodSeg(8, 6), { closed: true }), matGold);
    cupRotor.add(cupGoldLip);

    // 8 lower-belly decorative gilded flutes & 8 fairy pearls along waist band
    const pearlGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.03 });
    const bezelGeo = makeSmoothBlob(0.072 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.65 });
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const ca = Math.cos(a), sa = Math.sin(a);
        const fPts = [
            [ca * (L.rFoot * 0.93), 0.18 * S, sa * (L.rFoot * 0.93)],
            [ca * (L.rBelly * 0.87), L.cupH * 0.27, sa * (L.rBelly * 0.87)],
            [ca * (L.rBelly * 0.985), L.waistY - 0.05 * S, sa * (L.rBelly * 0.985)]
        ];
        const flute = makeMesh(`teacup_flute_${i}`, makeTaperedTube(fPts, [0.026 * S, 0.034 * S, 0.028 * S], lodSeg(10, 6), lodSeg(6, 5)), matGold);
        cupRotor.add(flute);

        const bezel = makeMesh(`teacup_pearl_bezel_${i}`, bezelGeo, matGold);
        bezel.position.set(ca * (L.rBelly * 1.025), L.waistY, sa * (L.rBelly * 1.025));
        const pearl = makeMesh(`teacup_fairy_pearl_${i}`, pearlGeo, matGlow, false);
        pearl.position.set(ca * (L.rBelly * 1.055), L.waistY, sa * (L.rBelly * 1.055));
        cupRotor.add(bezel, pearl);
    }
    pearlGeo.dispose();
    bezelGeo.dispose();

    // Oversized asymmetric fairytale scroll handle (+X side, well clear of saucer props)
    const handlePts = [
        [L.rRim * 0.94, L.cupH * 0.84, 0],
        [L.rRim * 1.24, L.cupH * 0.92, 0],
        [L.rRim * 1.44, L.cupH * 0.78, 0],
        [L.rRim * 1.42, L.cupH * 0.54, 0],
        [L.rRim * 1.22, L.cupH * 0.36, 0],
        [L.rBelly * 0.88, L.cupH * 0.28, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.088 * S, 0.105 * S, 0.092 * S, 0.082 * S, 0.076 * S, 0.082 * S], lodSeg(22, 12), lodSeg(10, 6), { profile: 'ribbon', aspect: 1.32, normalHint: [0, 0, 1] });
    const handleMesh = markNamedPart(makeMesh('teacup_scroll_handle', handleGeo, matPorcelain));
    cupRotor.add(handleMesh);

    const handleCrest = makeMesh('teacup_handle_crest', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.88 }), matGold);
    handleCrest.position.set(L.rRim * 1.28, L.cupH * 0.93, 0);
    handleCrest.rotation.z = -0.35;
    cupRotor.add(handleCrest);

    const collarGeo = makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.65, scaleY: 1.15, scaleZ: 1.15 });
    const collarTop = makeMesh('teacup_handle_collar_top', collarGeo, matGold);
    collarTop.position.set(L.rRim * 0.99, L.cupH * 0.84, 0);
    const collarBot = makeMesh('teacup_handle_collar_bot', collarGeo, matGold);
    collarBot.position.set(L.rBelly * 0.91, L.cupH * 0.29, 0);
    cupRotor.add(collarTop, collarBot);
    collarGeo.dispose();

    // Glossy tea liquid, latte swirl, floating lemon slice & mint leaves
    const rTeaEdge = L.rBelly * 1.01 - L.wallThick * 0.75;
    const teaGeo = makeLatheProfile([
        [0, L.innerFloorY + 0.05 * S],
        [rTeaEdge * 0.92, L.innerFloorY + 0.05 * S],
        [rTeaEdge, L.teaY],
        [rTeaEdge * 0.62, L.teaY + 0.014 * S],
        [rTeaEdge * 0.28, L.teaY - 0.008 * S],
        [0, L.teaY + 0.012 * S]
    ], segLathe);
    const teaMesh = markNamedPart(makeMesh('teacup_tea_liquid', teaGeo, matTea));
    cupRotor.add(teaMesh);

    const swirlPts = [];
    for (let i = 0; i <= 18; i++) {
        const t = i / 18;
        const ang = t * Math.PI * 3.1;
        const rad = (0.08 + t * 0.58) * rTeaEdge;
        swirlPts.push([Math.cos(ang) * rad, L.teaY + 0.014 * S, Math.sin(ang) * rad]);
    }
    const swirlMesh = makeMesh('teacup_tea_swirl', makeTaperedTube(swirlPts, [0.045 * S, 0.038 * S, 0.016 * S], lodSeg(18, 10), lodSeg(6, 5)), matFoam);
    cupRotor.add(swirlMesh);

    const lemonGeo = makeLatheProfile([
        [0, 0], [L.rLemon, 0], [L.rLemon * 1.03, 0.025 * S], [L.rLemon, 0.05 * S], [0, 0.05 * S]
    ], lodSeg(18, 10));
    const lemonMesh = markNamedPart(makeMesh('teacup_float_lemon', lemonGeo, matLemon));
    lemonMesh.position.set(-rTeaEdge * 0.34, L.teaY - 0.012 * S, rTeaEdge * 0.24);
    lemonMesh.rotation.set(0.06, 0.4, -0.05);
    cupRotor.add(lemonMesh);

    const lemonDecalMat = makeCanvasDecal('mat_teacup_lemon_face', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = '#F7CA3E';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#FFF9E2';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#FFE066';
        for (let k = 0; k < 8; k++) {
            const a0 = (k / 8) * Math.PI * 2 + 0.08;
            const a1 = ((k + 1) / 8) * Math.PI * 2 - 0.08;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, rad * 0.80, a0, a1);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF9E2';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2); ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.02 });
    mountSurfaceDecal('teacup_lemon_decal', lemonMesh, lemonDecalMat, [L.rLemon * 1.76, L.rLemon * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: cupRotor
    });

    const leafPts = [[0, 0], [0.09 * S, 0.07 * S], [0.11 * S, 0.19 * S], [0, 0.30 * S], [-0.11 * S, 0.19 * S], [-0.09 * S, 0.07 * S]];
    const leafGeo = makeBeveledExtrude(leafPts, 0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.02 * S });
    for (const [li, lx, lz, ry, rx] of [[1, -rTeaEdge * 0.10, rTeaEdge * 0.34, 0.55, 0.18], [2, -rTeaEdge * 0.22, rTeaEdge * 0.44, -0.45, 0.22]]) {
        const leaf = makeMesh(`teacup_mint_leaf_${li}`, leafGeo, matMint);
        leaf.position.set(lx, L.teaY + 0.015 * S, lz);
        leaf.rotation.set(rx, ry, 0);
        cupRotor.add(leaf);
    }
    leafGeo.dispose();

    // 512px Fairytale Filigree Medallion Decals on Front (+Z) and Back (-Z) Belly
    const crestMat = makeCanvasDecal('mat_teacup_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.porcelain, primaryColor: pal.gold, accentColor: pal.stripe, transparentBg: true });
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2); ctx2d.fill();
    }, { size: 512, clipCircle: true, roughness: 0.28, metalness: 0.24 });

    const crestOffsetY = L.crestY - L.cupH * 0.5;
    mountSurfaceDecal('teacup_front_crest', bowlMesh, crestMat, [L.crestSize, L.crestSize], {
        face: '+z', shape: 'circle', offsetUV: [0, crestOffsetY], surfaceOffset: 0.010 * S, conformToSurface: 'auto', parent: cupRotor
    });
    mountSurfaceDecal('teacup_back_crest', bowlMesh, crestMat, [L.crestSize, L.crestSize], {
        face: '-z', shape: 'circle', offsetUV: [0, crestOffsetY], surfaceOffset: 0.010 * S, conformToSurface: 'auto', parent: cupRotor
    });

    // 3. Optional Structure Knob: Oversized Spoon, Sugar Cubes, Pastel Macaron & Hanging Teabag Tag
    if (hasSpoonAndTreats) {
        const ledgeY = saucerBaseY + 0.22 * S;

        // Oversized Gilded Teaspoon on front-left saucer rim
        const spoonBowl = markNamedPart(makeMesh('teacup_spoon_bowl', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.35, scaleY: 0.28, scaleZ: 0.85 }), matGold));
        spoonBowl.position.set(-L.rSaucer * 0.64, ledgeY + 0.04 * S, L.rSaucer * 0.34);
        spoonBowl.rotation.set(0.10, -0.52, -0.14);
        animGroup.add(spoonBowl);

        const spoonPts = [
            [-L.rSaucer * 0.52, ledgeY + 0.04 * S, L.rSaucer * 0.42],
            [-L.rSaucer * 0.22, ledgeY + 0.03 * S, L.rSaucer * 0.66],
            [L.rSaucer * 0.14, ledgeY + 0.07 * S, L.rSaucer * 0.82]
        ];
        const spoonStem = markNamedPart(makeMesh('teacup_spoon_stem', makeTaperedTube(spoonPts, [0.036 * S, 0.028 * S, 0.048 * S], lodSeg(14, 8), lodSeg(8, 6), { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] }), matGold));
        animGroup.add(spoonStem);

        const spoonGem = makeMesh('teacup_spoon_gem', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.62 }), matGlow, false);
        spoonGem.position.set(L.rSaucer * 0.15, ledgeY + 0.095 * S, L.rSaucer * 0.83);
        animGroup.add(spoonGem);

        // 3 Stacked Sugar Cubes on front-right saucer rim (strictly inside saucer footprint)
        const cubeSz = 0.22 * S;
        const cubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(cubeSz, cubeSz, cubeSz, 0.028 * S, 2, 2.4));
        const cubePos = [
            [L.rSaucer * 0.56, ledgeY + cubeSz * 0.46, L.rSaucer * 0.40, 0.25],
            [L.rSaucer * 0.42, ledgeY + cubeSz * 0.45, L.rSaucer * 0.56, -0.32],
            [L.rSaucer * 0.49, ledgeY + cubeSz * 1.42, L.rSaucer * 0.48, 0.62]
        ];
        for (const [ci, [cx, cy, cz, cry]] of cubePos.entries()) {
            const cube = makeMesh(`teacup_sugar_cube_${ci + 1}`, cubeGeo, matSugar);
            cube.position.set(cx, cy, cz);
            cube.rotation.set((rand() - 0.5) * 0.05, cry, (rand() - 0.5) * 0.05);
            animGroup.add(cube);
        }
        cubeGeo.dispose();

        // Pastel Fairytale Macaron on back-left saucer rim (back-3/4 focal treat)
        const macX = -L.rSaucer * 0.58, macZ = -L.rSaucer * 0.46, macY = ledgeY + 0.05 * S;
        const macShellGeo = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0 });
        const macBot = markNamedPart(makeMesh('teacup_macaron_bot', macShellGeo, matMacaron));
        macBot.position.set(macX, macY + 0.05 * S, macZ);
        const macCream = makeMesh('teacup_macaron_cream', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.235 * S, 0.03 * S], [0.22 * S, 0.06 * S], [0, 0.06 * S]
        ], lodSeg(16, 10)), matFoam);
        macCream.position.set(macX, macY + 0.095 * S, macZ);
        const macTop = makeMesh('teacup_macaron_top', macShellGeo, matMacaron);
        macTop.position.set(macX, macY + 0.19 * S, macZ);
        animGroup.add(macBot, macCream, macTop);
        macShellGeo.dispose();

        // Hanging Teabag String & Fairytale Tag draped over the -X rim (inside cupRotor)
        const strPts = [
            [-rTeaEdge * 0.72, L.teaY - 0.04 * S, 0.10 * S],
            [-L.rRim * 0.94, L.cupH + 0.05 * S, 0.12 * S],
            [-L.rRim * 1.09, L.cupH + 0.02 * S, 0.12 * S],
            [-L.rRim * 1.11, L.cupH * 0.72, 0.12 * S]
        ];
        const stringMesh = makeMesh('teacup_teabag_string', makeTaperedTube(strPts, 0.014 * S, lodSeg(14, 8), lodSeg(6, 5)), matPaper);
        cupRotor.add(stringMesh);

        const tagMesh = markNamedPart(makeMesh('teacup_teabag_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, 0.20 * S, 0.008 * S, 2, 2.5)), matPaper));
        tagMesh.position.set(-L.rRim * 1.11, L.cupH * 0.62, 0.12 * S);
        tagMesh.rotation.z = 0.06;
        cupRotor.add(tagMesh);

        const tagDecalMat = makeCanvasDecal('mat_teacup_tag_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F9EFD8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = w * 0.06;
            ctx2d.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
            ctx2d.fillStyle = pal.stripe;
            ctx2d.beginPath();
            for (let k = 0; k < 8; k++) {
                const a = (k / 8) * Math.PI * 2 - Math.PI * 0.5;
                const r = k % 2 === 0 ? w * 0.24 : w * 0.10;
                const px = w * 0.5 + Math.cos(a) * r, py = h * 0.5 + Math.sin(a) * r;
                if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.fill();
        }, { size: 256, roughness: 0.78, metalness: 0.04 });
        mountSurfaceDecal('teacup_tag_decal', tagMesh, tagDecalMat, [0.16 * S, 0.19 * S], {
            face: '-x', shape: 'rect', surfaceOffset: 0.005 * S, parent: cupRotor
        });
    }

    // 4. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rSaucer + 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', cupRotor, [0, L.teaY + 0.04 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, saucerMesh], { name: 'col_teacup_saucer', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([bowlMesh, handleMesh], { name: 'col_teacup_bowl', type: 'box', parentNode: cupRotor, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}