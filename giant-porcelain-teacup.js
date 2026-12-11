// Asset: giant_porcelain_teacup | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Miniature fairytale diorama: fluted porcelain teacup & saucer, gilded baroque handle, steamed tea basin, lantern, and optional spoon & macarons.

export const meta = {
    id: 'giant_porcelain_teacup',
    name: 'Giant Porcelain Teacup',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_diorama', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fairytale', 'teacup', 'porcelain', 'candy', 'wonderland', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_delft', options: ['royal_delft', 'rose_macaron', 'mint_chamomile'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupRadius: { type: 'number', group: 'proportion', default: 1.45, min: 1.25, max: 1.65, step: 0.1 },
        hasSpoonAndMacarons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Delft Teacup', values: { colorway: 'royal_delft', accentColor: '', cupRadius: 1.45, hasSpoonAndMacarons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Petite Cup', values: { colorway: 'mint_chamomile', accentColor: '', cupRadius: 1.25, hasSpoonAndMacarons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Rose Tea Party', values: { colorway: 'rose_macaron', accentColor: '', cupRadius: 1.65, hasSpoonAndMacarons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Tea Lantern', values: { colorway: 'royal_delft', accentColor: '#FF9E2C', cupRadius: 1.55, hasSpoonAndMacarons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Rose Chalice', values: { colorway: 'rose_macaron', accentColor: '#FF9E2C', cupRadius: 1.55, hasSpoonAndMacarons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_gingerbread_cottage', 'lollipop_streetlamp', 'enchanted_teapot_house', 'candy_cane_arch_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_delft', 'rose_macaron', 'mint_chamomile'], 'royal_delft');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupRadius = clamp(options.cupRadius, 1.25, 1.65, 1.45);
    const hasSpoonAndMacarons = options.hasSpoonAndMacarons !== undefined ? Boolean(options.hasSpoonAndMacarons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cupRadius, hasSpoonAndMacarons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_delft: {
            porcelain: '#FAF6EE',
            trim: '#2F6FD6',
            gold: '#D8A648',
            tea: '#B85C1C',
            macaronA: '#F29EB8',
            macaronB: '#9AD4C2',
            moss: '#56A846',
            stone: '#8B909A',
            glow: '#FF9E2C'
        },
        rose_macaron: {
            porcelain: '#FFF3F5',
            trim: '#D96688',
            gold: '#DFB158',
            tea: '#C96E24',
            macaronA: '#F6D478',
            macaronB: '#C79EE6',
            moss: '#63B058',
            stone: '#9A8E92',
            glow: '#FFAA3B'
        },
        mint_chamomile: {
            porcelain: '#F3FAF6',
            trim: '#3B9E78',
            gold: '#D4A24C',
            tea: '#D48A28',
            macaronA: '#F4A97E',
            macaronB: '#F2DC84',
            moss: '#4F9E4A',
            stone: '#7E8A86',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_delft;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRim = cupRadius * S;
    const rBelly = rRim * 0.94;
    const rFoot = rRim * 0.58;
    const cupH = (1.92 + (cupRadius - 1.45) * 0.45) * S;
    const rSaucer = rRim * 1.48;
    const rPlinth = rSaucer * 1.16;

    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        rPlinth,
        rSaucer,
        saucerBaseY: 0.22 * S,
        saucerH: 0.36 * S,
        saucerWellY: 0.34 * S,
        cupBaseY: 0.32 * S,
        cupH,
        rCupFoot: rFoot,
        rCupBelly: rBelly,
        rCupRim: rRim,
        teaY: 0.32 * S + cupH * 0.80,
        rTea: rRim * 0.85,
        wallThick: 0.11 * S,
        hasSpoonAndMacarons
    });

    const matPorcelain = makeMat('mat_teacup_porcelain', 'primary_surface', {
        color: pal.porcelain,
        roughness: 0.22,
        metalness: 0.04,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14,
        hdrClearcoat: 0.85,
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_teacup_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.06,
        clearcoat: 0.45,
        clearcoatRoughness: 0.22
    });
    const matGold = makeMat('mat_teacup_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSilver = makeMat('mat_teacup_silver', 'metal_hardware', {
        color: '#C8D2DC',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matTea = makeMat('mat_teacup_tea', 'primary_surface', {
        color: pal.tea,
        roughness: 0.10,
        metalness: 0.12,
        clearcoat: 0.90,
        clearcoatRoughness: 0.08
    });
    const matStone = makeMat('mat_teacup_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_teacup_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02
    });
    const matPastryA = makeMat('mat_teacup_macaron_a', 'cloth_accent', {
        color: pal.macaronA,
        roughness: 0.68,
        metalness: 0.02
    });
    const matPastryB = makeMat('mat_teacup_macaron_b', 'cloth_accent', {
        color: pal.macaronB,
        roughness: 0.68,
        metalness: 0.02
    });
    const matCream = makeMat('mat_teacup_cream', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.48,
        metalness: 0.02
    });
    const matLemon = makeMat('mat_teacup_lemon', 'secondary_trim', {
        color: '#F5CE42',
        roughness: 0.32,
        metalness: 0.04
    });
    const matGlow = makeMat('mat_teacup_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matSteam = makeMat('mat_teacup_steam', 'glass_clear', {
        color: '#FFF9F0',
        roughness: 0.36,
        metalness: 0.02,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: '#FFF6E5',
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_delft;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_teacup_porcelain) matByName.mat_teacup_porcelain.color.set(p.porcelain);
        if (matByName.mat_teacup_trim) matByName.mat_teacup_trim.color.set(p.trim);
        if (matByName.mat_teacup_gold) matByName.mat_teacup_gold.color.set(p.gold);
        if (matByName.mat_teacup_tea) matByName.mat_teacup_tea.color.set(p.tea);
        if (matByName.mat_teacup_moss) matByName.mat_teacup_moss.color.set(p.moss);
        if (matByName.mat_teacup_stone) matByName.mat_teacup_stone.color.set(p.stone);
        if (matByName.mat_teacup_macaron_a) matByName.mat_teacup_macaron_a.color.set(p.macaronA);
        if (matByName.mat_teacup_macaron_b) matByName.mat_teacup_macaron_b.color.set(p.macaronB);
        if (matByName.mat_teacup_lantern_glow) {
            matByName.mat_teacup_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_teacup_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_teacup_lantern_glow, g, 1.55);
        }
        if (matByName.mat_teacup_steam) {
            setDayEmissive(matByName.mat_teacup_steam, '#FFF6E5', 0.08);
            setNightEmissive(matByName.mat_teacup_steam, g, 0.45);
        }
    });

    // 1. Miniature Diorama Plinth & Garden Trim
    const plinthSeg = lodSeg(32, 18);
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.99, L.plinthH * 0.82],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('teacup_garden_plinth', makeLatheProfile(plinthProfile, plinthSeg), matMoss));
    animGroup.add(plinth);

    const curbProfile = [
        [0, 0],
        [L.rPlinth * 1.02, 0],
        [L.rPlinth * 1.03, L.plinthH * 0.48],
        [L.rPlinth * 0.985, L.plinthH * 0.60],
        [L.rPlinth * 0.96, L.plinthH * 0.56],
        [0, L.plinthH * 0.56]
    ];
    const plinthCurb = makeMesh('teacup_plinth_curb', makeLatheProfile(curbProfile, plinthSeg), matStone);
    animGroup.add(plinthCurb);

    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.08 * S, 0.30 * S, 0.03 * S, 2, 2.4));
    const stepCoords = [
        [-0.36 * S, L.rSaucer * 0.98],
        [0.14 * S, L.rSaucer * 1.01],
        [-0.12 * S, L.rSaucer * 1.05],
        [0.44 * S, L.rSaucer * 0.95]
    ];
    for (let i = 0; i < stepCoords.length; i++) {
        const [sx, sz] = stepCoords[i];
        const dist = Math.hypot(sx, sz);
        const maxR = L.rPlinth - 0.24 * S;
        const ratio = dist > maxR ? maxR / dist : 1;
        const st = makeMesh(`garden_step_stone_${i + 1}`, stepGeo, matStone);
        st.position.set(sx * ratio, L.plinthH + 0.02 * S, sz * ratio);
        st.rotation.y = (i - 1.5) * 0.22;
        animGroup.add(st);
    }
    stepGeo.dispose();

    const bushGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.15 });
    for (const [bi, bx, bz] of [
        [1, -L.rPlinth * 0.72, L.rPlinth * 0.48],
        [2, L.rPlinth * 0.76, -L.rPlinth * 0.36]
    ]) {
        const bush = makeMesh(`garden_clover_bush_${bi}`, bushGeo, matMoss);
        bush.position.set(bx, L.plinthH + 0.14 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 2. Fluted Porcelain Saucer & Gilded Rim
    const saucerSeg = lodSeg(36, 20);
    const saucerPts = [
        [0, L.saucerBaseY],
        [L.rSaucer * 0.56, L.saucerBaseY],
        [L.rSaucer * 0.62, L.saucerBaseY + 0.05 * S],
        [L.rSaucer * 0.86, L.saucerBaseY + 0.14 * S],
        [L.rSaucer * 0.98, L.saucerBaseY + 0.28 * S],
        [L.rSaucer, L.saucerBaseY + L.saucerH],
        [L.rSaucer * 0.97, L.saucerBaseY + L.saucerH + 0.03 * S],
        [L.rSaucer * 0.92, L.saucerBaseY + L.saucerH - 0.02 * S],
        [L.rSaucer * 0.76, L.saucerBaseY + 0.20 * S],
        [L.rCupFoot * 1.12, L.saucerWellY + 0.02 * S],
        [L.rCupFoot * 1.04, L.saucerWellY],
        [0, L.saucerWellY]
    ];
    const saucer = markNamedPart(makeMesh('teacup_saucer', makeLatheProfile(saucerPts, saucerSeg), matPorcelain));
    animGroup.add(saucer);

    const makeClosedRingPts = (radius, y, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, y, Math.sin(a) * radius]);
        }
        return pts;
    };

    const saucerGoldRim = markNamedPart(makeMesh(
        'saucer_gold_rim',
        makeTaperedTube(makeClosedRingPts(L.rSaucer * 0.985, L.saucerBaseY + L.saucerH + 0.012 * S, lodSeg(32, 18)), 0.032 * S, lodSeg(36, 20), lodSeg(8, 6), { closed: true }),
        matGold
    ));
    animGroup.add(saucerGoldRim);

    const saucerTrimRing = makeMesh(
        'saucer_cobalt_band',
        makeTaperedTube(makeClosedRingPts(L.rSaucer * 0.85, L.saucerBaseY + 0.245 * S, lodSeg(30, 16)), 0.026 * S, lodSeg(32, 18), lodSeg(8, 6), { closed: true }),
        matTrim
    );
    animGroup.add(saucerTrimRing);

    const pearlGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.78 });
    const pearlCount = 12;
    for (let i = 0; i < pearlCount; i++) {
        const a = (i / pearlCount) * Math.PI * 2;
        const pMesh = makeMesh(`saucer_pearl_${i + 1}`, pearlGeo, matGold);
        pMesh.position.set(Math.cos(a) * L.rSaucer * 0.91, L.saucerBaseY + 0.295 * S, Math.sin(a) * L.rSaucer * 0.91);
        animGroup.add(pMesh);
    }
    pearlGeo.dispose();

    // 3. Watertight Hollow-Interior Porcelain Teacup Body
    const cupSeg = lodSeg(40, 22);
    const y0 = L.cupBaseY;
    const cupPts = [
        [0, y0],
        [L.rCupFoot * 1.04, y0],
        [L.rCupFoot * 1.08, y0 + 0.09 * S],
        [L.rCupFoot * 0.92, y0 + 0.20 * S],
        [L.rCupBelly * 0.82, y0 + L.cupH * 0.26],
        [L.rCupBelly * 0.99, y0 + L.cupH * 0.50],
        [L.rCupBelly * 1.02, y0 + L.cupH * 0.70],
        [L.rCupRim * 0.97, y0 + L.cupH * 0.88],
        [L.rCupRim * 1.03, y0 + L.cupH * 0.98],
        [L.rCupRim * 1.00, y0 + L.cupH + 0.03 * S],
        [L.rCupRim - L.wallThick, y0 + L.cupH + 0.01 * S],
        [L.rCupRim * 0.92 - L.wallThick, y0 + L.cupH * 0.86],
        [L.rCupBelly * 0.90 - L.wallThick, y0 + L.cupH * 0.50],
        [L.rCupFoot * 0.74, y0 + 0.30 * S],
        [0, y0 + 0.26 * S]
    ];
    const cupBody = markNamedPart(makeMesh('teacup_body', makeLatheProfile(cupPts, cupSeg), matPorcelain));
    animGroup.add(cupBody);

    const cupFootGold = makeMesh(
        'cup_foot_gold_ring',
        makeTaperedTube(makeClosedRingPts(L.rCupFoot * 1.05, y0 + 0.08 * S, lodSeg(28, 16)), 0.034 * S, lodSeg(30, 18), lodSeg(8, 6), { closed: true }),
        matGold
    );
    const cupRimGold = markNamedPart(makeMesh(
        'cup_rim_gold_ring',
        makeTaperedTube(makeClosedRingPts(L.rCupRim * 1.01, y0 + L.cupH + 0.018 * S, lodSeg(32, 18)), 0.034 * S, lodSeg(36, 20), lodSeg(8, 6), { closed: true }),
        matGold
    ));
    const cupUpperBand = makeMesh(
        'cup_upper_trim_band',
        makeTaperedTube(makeClosedRingPts(L.rCupRim * 0.975, y0 + L.cupH * 0.87, lodSeg(32, 18)), 0.030 * S, lodSeg(34, 18), lodSeg(8, 6), { closed: true }),
        matTrim
    );
    const cupLowerBand = makeMesh(
        'cup_lower_trim_band',
        makeTaperedTube(makeClosedRingPts(L.rCupBelly * 0.815, y0 + L.cupH * 0.25, lodSeg(28, 16)), 0.028 * S, lodSeg(30, 18), lodSeg(8, 6), { closed: true }),
        matTrim
    );
    animGroup.add(cupFootGold, cupRimGold, cupUpperBand, cupLowerBand);

    // 4. Sculpted Baroque Ear Handle (+X side)
    const handlePts = [
        [L.rCupRim * 0.88, y0 + L.cupH * 0.78, 0],
        [L.rCupRim * 1.18, y0 + L.cupH * 0.88, 0],
        [L.rCupRim * 1.46, y0 + L.cupH * 0.78, 0],
        [L.rCupRim * 1.48, y0 + L.cupH * 0.52, 0],
        [L.rCupRim * 1.24, y0 + L.cupH * 0.30, 0],
        [L.rCupBelly * 0.82, y0 + L.cupH * 0.28, 0]
    ];
    const handleRadii = [0.095 * S, 0.115 * S, 0.110 * S, 0.092 * S, 0.088 * S, 0.085 * S];
    const cupHandle = markNamedPart(makeMesh(
        'teacup_baroque_handle',
        makeTaperedTube(handlePts, handleRadii, lodSeg(26, 16), lodSeg(12, 8), { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }),
        matPorcelain
    ));
    animGroup.add(cupHandle);

    const thumbScrollPts = [
        [L.rCupRim * 1.16, y0 + L.cupH * 0.88, 0],
        [L.rCupRim * 1.32, y0 + L.cupH * 0.97, 0],
        [L.rCupRim * 1.42, y0 + L.cupH * 0.90, 0]
    ];
    const thumbScroll = makeMesh(
        'handle_gold_thumb_scroll',
        makeTaperedTube(thumbScrollPts, [0.055 * S, 0.068 * S, 0.042 * S], lodSeg(14, 10), lodSeg(10, 8)),
        matGold
    );
    const handleSpine = makeMesh(
        'handle_gold_spine',
        makeTaperedTube(
            handlePts.slice(1, 5).map(([hx, hy, hz]) => [hx + 0.06 * S, hy, hz]),
            [0.036 * S, 0.042 * S, 0.036 * S, 0.030 * S],
            lodSeg(18, 12), lodSeg(8, 6)
        ),
        matGold
    );
    const collarGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.65, scaleY: 1.15, scaleZ: 1.15 });
    const handleCollarTop = makeMesh('handle_collar_top', collarGeo, matGold);
    handleCollarTop.position.set(L.rCupRim * 0.96, y0 + L.cupH * 0.80, 0);
    const handleCollarBot = makeMesh('handle_collar_bot', collarGeo, matGold);
    handleCollarBot.position.set(L.rCupBelly * 0.89, y0 + L.cupH * 0.28, 0);
    collarGeo.dispose();
    animGroup.add(thumbScroll, handleSpine, handleCollarTop, handleCollarBot);

    // 5. 512px Porcelain Filigree Medallions (Front +Z and Back -Z)
    const motifMat = makeCanvasDecal('mat_porcelain_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.porcelain,
            primaryColor: pal.trim,
            accentColor: pal.gold,
            transparentBg: true
        });
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.14, clipCircle: true });

    const decalSize = 0.72 * S;
    mountSurfaceDecal('teacup_front_medallion', cupBody, motifMat, [decalSize, decalSize], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('teacup_back_medallion', cupBody, motifMat, [decalSize, decalSize], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Steaming Tea Surface, Lemon Slice, Chamomile Blossom & Steam Swirl (Top-Down Hero)
    const teaPts = [
        [0, L.teaY - 0.08 * S],
        [L.rTea, L.teaY - 0.08 * S],
        [L.rTea, L.teaY + 0.015 * S],
        [L.rTea * 0.65, L.teaY - 0.005 * S],
        [L.rTea * 0.30, L.teaY + 0.012 * S],
        [0, L.teaY + 0.004 * S]
    ];
    const teaSurface = markNamedPart(makeMesh('teacup_tea_surface', makeLatheProfile(teaPts, lodSeg(32, 18)), matTea));
    animGroup.add(teaSurface);

    const lemonPts = [
        [0, 0],
        [0.34 * S, 0],
        [0.36 * S, 0.03 * S],
        [0.34 * S, 0.06 * S],
        [0, 0.06 * S]
    ];
    const lemonSlice = markNamedPart(makeMesh('tea_lemon_slice', makeLatheProfile(lemonPts, lodSeg(20, 12)), matLemon));
    lemonSlice.position.set(0.32 * S, L.teaY - 0.012 * S, 0.26 * S);
    lemonSlice.rotation.set(0.08, 0.4, -0.05);
    const lemonPulp = makeMesh('tea_lemon_pulp', makeLatheProfile([
        [0, 0.04 * S], [0.28 * S, 0.04 * S], [0.28 * S, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(18, 10)), matCream);
    lemonPulp.position.copy(lemonSlice.position);
    lemonPulp.rotation.copy(lemonSlice.rotation);
    animGroup.add(lemonSlice, lemonPulp);

    const blossomCx = -0.34 * S, blossomCz = -0.18 * S;
    const blossomCenter = makeMesh('tea_chamomile_center', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.55 }), matGold);
    blossomCenter.position.set(blossomCx, L.teaY + 0.022 * S, blossomCz);
    animGroup.add(blossomCenter);
    const petalGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.65, scaleY: 0.35, scaleZ: 1.45 });
    for (let pi = 0; pi < 5; pi++) {
        const pa = (pi / 5) * Math.PI * 2 + 0.25;
        const petal = makeMesh(`tea_chamomile_petal_${pi + 1}`, petalGeo, matPorcelain);
        petal.position.set(blossomCx + Math.cos(pa) * 0.16 * S, L.teaY + 0.015 * S, blossomCz + Math.sin(pa) * 0.16 * S);
        petal.rotation.y = -pa + Math.PI * 0.5;
        animGroup.add(petal);
    }
    petalGeo.dispose();

    const steamPts = [
        [0.04 * S, L.teaY - 0.03 * S, -0.04 * S],
        [0.18 * S, L.teaY + 0.34 * S, 0.12 * S],
        [-0.14 * S, L.teaY + 0.72 * S, 0.06 * S],
        [0.10 * S, L.teaY + 1.10 * S, -0.10 * S],
        [-0.04 * S, L.teaY + 1.42 * S, 0.02 * S]
    ];
    const steamSwirl = markNamedPart(makeMesh(
        'tea_steam_swirl',
        makeTaperedTube(steamPts, [0.09 * S, 0.12 * S, 0.095 * S, 0.065 * S, 0.025 * S], lodSeg(22, 14), lodSeg(10, 6)),
        matSteam,
        false
    ));
    animGroup.add(steamSwirl);

    // 7. Always-On Hero Asymmetric Accent: Gilded Fairytale Tea Lantern Post (-X, +Z Saucer Rim)
    const postX = -L.rSaucer * 0.78;
    const postZ = L.rSaucer * 0.38;
    const postBaseY = L.saucerBaseY + 0.20 * S;
    const postPedestal = makeMesh('tea_lantern_pedestal', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.10 * S], [0.09 * S, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(16, 10)), matGold);
    postPedestal.position.set(postX, postBaseY, postZ);
    animGroup.add(postPedestal);

    const crookTopY = y0 + L.cupH + 0.52 * S;
    const crookPts = [
        [postX, postBaseY + 0.12 * S, postZ],
        [postX - 0.10 * S, postBaseY + 1.15 * S, postZ + 0.04 * S],
        [postX - 0.06 * S, crookTopY, postZ + 0.08 * S],
        [postX + 0.24 * S, crookTopY + 0.12 * S, postZ + 0.12 * S],
        [postX + 0.36 * S, crookTopY - 0.04 * S, postZ + 0.14 * S]
    ];
    const lanternPost = markNamedPart(makeMesh(
        'tea_lantern_crook_post',
        makeTaperedTube(crookPts, [0.046 * S, 0.040 * S, 0.036 * S, 0.032 * S, 0.024 * S], lodSeg(22, 14), lodSeg(8, 6)),
        matGold
    ));
    animGroup.add(lanternPost);

    const lx = postX + 0.36 * S;
    const ly = crookTopY - 0.34 * S;
    const lz = postZ + 0.14 * S;
    makeStrutBetween('tea_lantern_hanger', [lx, crookTopY - 0.02 * S, lz], [lx, ly + 0.18 * S, lz], 0.016 * S, matGold, { parent: animGroup, embed: 0.02 * S });

    const lanternCap = makeMesh('tea_lantern_cap', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.10 * S], [0.06 * S, 0.18 * S], [0, 0.20 * S]
    ], lodSeg(12, 8)), matGold);
    lanternCap.position.set(lx, ly + 0.06 * S, lz);

    const lanternBase = makeMesh('tea_lantern_base', makeLatheProfile([
        [0, 0], [0.06 * S, 0.04 * S], [0.18 * S, 0.10 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(12, 8)), matGold);
    lanternBase.position.set(lx, ly - 0.24 * S, lz);

    const lanternCore = markNamedPart(makeMesh('tea_lantern_glow_core', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25 }), matGlow, false));
    lanternCore.position.set(lx, ly - 0.05 * S, lz);
    animGroup.add(lanternCap, lanternBase, lanternCore);

    for (let li = 0; li < 4; li++) {
        const la = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rx = Math.cos(la) * 0.155 * S;
        const rz = Math.sin(la) * 0.155 * S;
        makeStrutBetween(`tea_lantern_rib_${li + 1}`, [lx + rx, ly - 0.16 * S, lz + rz], [lx + rx, ly + 0.08 * S, lz + rz], 0.014 * S, matGold, { parent: animGroup, embed: 0.02 * S });
    }

    // 8. Structure Knob: Giant Ornate Spoon, Draped Tea-Bag Tag & Stacked Pastel Macarons
    if (L.hasSpoonAndMacarons) {
        const spoonY = y0 + L.cupH + 0.05 * S;
        const spoonPts = [
            [-L.rCupRim * 1.32, spoonY + 0.26 * S, -L.rCupRim * 0.72],
            [-L.rCupRim * 0.65, spoonY + 0.09 * S, -L.rCupRim * 0.34],
            [0, spoonY + 0.01 * S, 0],
            [L.rCupRim * 0.64, spoonY + 0.04 * S, L.rCupRim * 0.36]
        ];
        const spoonStem = markNamedPart(makeMesh(
            'teacup_giant_spoon_stem',
            makeTaperedTube(spoonPts, [0.068 * S, 0.042 * S, 0.038 * S, 0.046 * S], lodSeg(22, 14), lodSeg(10, 6), { profile: 'd_trim', aspect: 0.75, normalHint: [0, 1, 0] }),
            matSilver
        ));
        animGroup.add(spoonStem);

        const spoonBowlPts = [
            [0, 0],
            [0.24 * S, 0.02 * S],
            [0.34 * S, 0.10 * S],
            [0.30 * S, 0.13 * S],
            [0.20 * S, 0.06 * S],
            [0, 0.045 * S]
        ];
        const spoonBowl = markNamedPart(makeMesh('teacup_giant_spoon_bowl', makeLatheProfile(spoonBowlPts, lodSeg(20, 12), [1.35, 1.0, 0.88]), matSilver));
        spoonBowl.position.set(L.rCupRim * 0.84, spoonY - 0.01 * S, L.rCupRim * 0.48);
        spoonBowl.rotation.set(0.06, -0.52, -0.05);
        animGroup.add(spoonBowl);

        const spoonFinial = makeMesh('teacup_spoon_gold_finial', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.1 }), matGold);
        spoonFinial.position.set(-L.rCupRim * 1.35, spoonY + 0.28 * S, -L.rCupRim * 0.74);
        animGroup.add(spoonFinial);

        // Draped Tea-Bag String & Crest Tag (Front-Right Rim)
        const tagAng = 0.68;
        const cA = Math.cos(tagAng), sA = Math.sin(tagAng);
        const stringPts = [
            [cA * L.rTea * 0.78, L.teaY - 0.02 * S, sA * L.rTea * 0.78],
            [cA * L.rCupRim * 0.96, y0 + L.cupH + 0.06 * S, sA * L.rCupRim * 0.96],
            [cA * L.rCupRim * 1.08, y0 + L.cupH * 0.84, sA * L.rCupRim * 1.08],
            [cA * L.rCupBelly * 1.09, y0 + L.cupH * 0.56, sA * L.rCupBelly * 1.09]
        ];
        const teabagString = makeMesh('teabag_gold_string', makeTaperedTube(stringPts, 0.016 * S, lodSeg(18, 12), lodSeg(6, 6)), matGold);
        animGroup.add(teabagString);

        const tagPts = [[-0.18 * S, -0.22 * S], [0.18 * S, -0.22 * S], [0.18 * S, 0.14 * S], [0, 0.26 * S], [-0.18 * S, 0.14 * S]];
        const teabagTag = markNamedPart(makeMesh('teabag_parchment_tag', makeBeveledExtrude(tagPts, 0.04 * S, 0.012 * S, { cornerRadius: 0.02 * S }), matCream));
        teabagTag.position.set(cA * L.rCupBelly * 1.10, y0 + L.cupH * 0.42, sA * L.rCupBelly * 1.10);
        teabagTag.rotation.y = Math.atan2(cA, sA);
        animGroup.add(teabagTag);

        const tagCrestMat = makeCanvasDecal('mat_teabag_crest', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = pal.trim;
            ctx2d.font = 'bold 46px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ROYAL', w * 0.5, h * 0.48, w * 0.72);
            ctx2d.fillStyle = pal.gold;
            ctx2d.font = 'bold 36px Georgia, serif';
            ctx2d.fillText('TEA', w * 0.5, h * 0.70, w * 0.72);
        }, { width: 256, height: 256, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('teabag_tag_decal', teabagTag, tagCrestMat, [0.28 * S, 0.28 * S], {
            face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Stacked Pastel Macarons & Sugar Cubes on Front-Right Saucer Terrace
        const macShellGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.27 * S, 0.04 * S], [0.25 * S, 0.09 * S], [0.16 * S, 0.13 * S], [0, 0.14 * S]
        ], lodSeg(20, 12));
        const macFillingGeo = makeLatheProfile([
            [0, 0], [0.25 * S, 0], [0.26 * S, 0.03 * S], [0.25 * S, 0.06 * S], [0, 0.06 * S]
        ], lodSeg(18, 10));

        const macSpecs = [
            { name: 'saucer_macaron_bottom', x: 0.52 * S, y: L.saucerBaseY + 0.18 * S, z: L.rSaucer * 0.74, mat: matPastryA, tilt: [0.06, 0.2, -0.05] },
            { name: 'saucer_macaron_top', x: 0.46 * S, y: L.saucerBaseY + 0.46 * S, z: L.rSaucer * 0.72, mat: matPastryB, tilt: [-0.08, 0.7, 0.10] }
        ];
        for (const ms of macSpecs) {
            const botShell = markNamedPart(makeMesh(`${ms.name}_bot`, macShellGeo, ms.mat));
            botShell.position.set(ms.x, ms.y, ms.z);
            botShell.rotation.set(ms.tilt[0], ms.tilt[1], ms.tilt[2]);
            const cream = makeMesh(`${ms.name}_cream`, macFillingGeo, matCream);
            cream.position.set(ms.x, ms.y + 0.11 * S, ms.z);
            cream.rotation.copy(botShell.rotation);
            const topShell = makeMesh(`${ms.name}_top`, macShellGeo, ms.mat);
            topShell.position.set(ms.x, ms.y + 0.15 * S, ms.z);
            topShell.rotation.copy(botShell.rotation);
            animGroup.add(botShell, cream, topShell);
        }
        macShellGeo.dispose();
        macFillingGeo.dispose();

        const sugarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.20 * S, 0.025 * S, 2, 2.35));
        for (const [si, sx, sy, sz, ry] of [
            [1, -0.28 * S, L.saucerBaseY + 0.28 * S, L.rSaucer * 0.78, 0.35],
            [2, -0.04 * S, L.saucerBaseY + 0.28 * S, L.rSaucer * 0.80, -0.45],
            [3, -0.16 * S, L.saucerBaseY + 0.47 * S, L.rSaucer * 0.79, 0.82]
        ]) {
            const cube = makeMesh(`saucer_sugar_cube_${si}`, sugarGeo, matCream);
            cube.position.set(sx, sy, sz);
            cube.rotation.y = ry;
            animGroup.add(cube);
        }
        sugarGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rSaucer + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, y0 + L.cupH + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [0, L.teaY + 0.04 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider([plinth, saucer], { name: 'col_teacup_saucer_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cupBody, cupHandle], { name: 'col_teacup_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}