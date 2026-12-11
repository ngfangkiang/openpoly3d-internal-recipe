// Asset: golden_fried_rice_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'golden_fried_rice_bowl',
    name: 'Golden Wok Fried Rice',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'fried_rice', 'nasi_goreng', 'asian_cuisine', 'bowl', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yangzhou', options: ['yangzhou', 'nasi_goreng', 'seafood_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.55, max: 1.05, step: 0.05 },
        hasChopsticks: { type: 'boolean', group: 'structure', default: true },
        hasSunnyEgg: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Yangzhou House Special', values: { colorway: 'yangzhou', accentColor: '', moundHeight: 0.78, hasChopsticks: true, hasSunnyEgg: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Stall Small Bowl', values: { colorway: 'yangzhou', accentColor: '', moundHeight: 0.55, hasChopsticks: false, hasSunnyEgg: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Royal Banquet Feast', values: { colorway: 'seafood_gold', accentColor: '#FFB830', moundHeight: 1.02, hasChopsticks: true, hasSunnyEgg: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Midnight Wok Hei', values: { colorway: 'nasi_goreng', accentColor: '#FF6B2B', moundHeight: 0.85, hasChopsticks: true, hasSunnyEgg: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Nasi Goreng Kampong', values: { colorway: 'nasi_goreng', accentColor: '', moundHeight: 0.80, hasChopsticks: false, hasSunnyEgg: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['steaming_ramen_bowl', 'bamboo_dimsum_steamer', 'claypot_tea_set', 'street_wok_skillet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yangzhou', 'nasi_goreng', 'seafood_gold'], 'yangzhou');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundHeight = clamp(options.moundHeight, 0.55, 1.05, 0.78);
    const hasChopsticks = options.hasChopsticks !== undefined ? Boolean(options.hasChopsticks) : true;
    const hasSunnyEgg = options.hasSunnyEgg !== undefined ? Boolean(options.hasSunnyEgg) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, moundHeight, hasChopsticks, hasSunnyEgg, nightMode, scale: S });
    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags });

    const PALETTES = {
        yangzhou: {
            bowl: '#1F5C6E', bowlInner: '#FAF3E6', trim: '#D9A74A', tray: '#8E5B32',
            rice: '#E8C574', riceHighlight: '#F5DA92', prawn: '#F26430', pork: '#A83226',
            sauce: '#3A1912', chili: '#E63229', rest: '#E8E0D0'
        },
        nasi_goreng: {
            bowl: '#8C2D2D', bowlInner: '#F7EFE0', trim: '#E0AC48', tray: '#6E4524',
            rice: '#C98A46', riceHighlight: '#DFA55D', prawn: '#EA582A', pork: '#8C2B1E',
            sauce: '#6E1410', chili: '#FF3B24', rest: '#2D6A4F'
        },
        seafood_gold: {
            bowl: '#262B38', bowlInner: '#FFF8EC', trim: '#E8BE54', tray: '#7A4D2A',
            rice: '#F0CA68', riceHighlight: '#FCE08B', prawn: '#FF6E38', pork: '#B83C28',
            sauce: '#421C14', chili: '#F03828', rest: '#D9A74A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.yangzhou;
    const trimHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, '#FF8C32');

    const trayW = (hasChopsticks ? 0.44 : 0.34) * S;
    const trayD = (hasChopsticks ? 0.36 : 0.34) * S;
    const trayH = 0.028 * S;
    const trayRecess = 0.010 * S;
    const trayFloorY = trayH - trayRecess;
    const bowlX = hasChopsticks ? -0.044 * S : 0;
    const bowlZ = hasChopsticks ? -0.016 * S : 0;
    const rBowlFoot = 0.084 * S;
    const rBowlTop = 0.132 * S;
    const bowlH = 0.118 * S;
    const bowlBaseY = trayFloorY - 0.003 * S;
    const bowlTopY = bowlBaseY + bowlH;
    const rRice = rBowlTop * 0.87;
    const riceScaleY = 0.62 * moundHeight;
    const riceCenterY = bowlTopY - 0.018 * S;
    const ricePeakY = riceCenterY + rRice * riceScaleY;
    const rSaucer = 0.045 * S;

    const L = strictLayout({
        S, trayW, trayD, trayH, trayRecess, trayFloorY,
        bowlX, bowlZ, rBowlFoot, rBowlTop, bowlH, bowlBaseY, bowlTopY,
        rRice, riceScaleY, riceCenterY, ricePeakY, rSaucer
    });

    const matTray = makeMat('mat_tray_wood', 'wood_natural', { color: pal.tray, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_bowl_trim', 'metal_hardware', { color: trimHex, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matBowl = makeMat('mat_bowl_glaze', 'primary_surface', { color: pal.bowl, roughness: 0.22, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14 });
    const matBowlInner = makeMat('mat_bowl_inner', 'primary_surface', { color: pal.bowlInner, roughness: 0.26, metalness: 0.02, clearcoat: 0.50, clearcoatRoughness: 0.18 });
    const matRice = makeMat('mat_rice_base', 'organic_skin', { color: pal.rice, roughness: 0.68, metalness: 0.02, aoMode: 'warm', microKind: 'cork' });
    const matRicePuff = makeMat('mat_rice_puff', 'organic_skin', { color: pal.riceHighlight, roughness: 0.62, metalness: 0.02, aoMode: 'warm' });
    const matPrawn = makeMat('mat_prawn_glaze', 'secondary_trim', { color: pal.prawn, roughness: 0.18, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.14 });
    const matPrawnBand = makeMat('mat_prawn_band', 'organic_skin', { color: '#FFF3E0', roughness: 0.34, metalness: 0.02 });
    const matEggWhite = makeMat('mat_egg_white', 'organic_skin', { color: '#FFF9ED', roughness: 0.38, metalness: 0.02, aoMode: 'warm' });
    const matEggRim = makeMat('mat_egg_rim', 'organic_skin', { color: '#C67E36', roughness: 0.78, metalness: 0.0, aoMode: 'warm' });
    const matYolk = makeMat('mat_egg_yolk', 'secondary_trim', { color: '#FF9A18', roughness: 0.10, metalness: 0.02, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matPork = makeMat('mat_charsiu_pork', 'secondary_trim', { color: pal.pork, roughness: 0.16, metalness: 0.04, clearcoat: 0.60, clearcoatRoughness: 0.12 });
    const matPea = makeMat('mat_sweet_pea', 'organic_skin', { color: '#56A846', roughness: 0.24, metalness: 0.02 });
    const matCarrot = makeMat('mat_carrot_dice', 'organic_skin', { color: '#EB6E2D', roughness: 0.44, metalness: 0.02 });
    const matScramble = makeMat('mat_scramble_egg', 'organic_skin', { color: '#F5CA46', roughness: 0.66, metalness: 0.02, aoMode: 'warm' });
    const matScallion = makeMat('mat_scallion_green', 'organic_skin', { color: '#399E49', roughness: 0.32, metalness: 0.02 });
    const matCucumber = makeMat('mat_cucumber_slice', 'organic_skin', { color: '#A8DC82', roughness: 0.28, metalness: 0.02 });
    const matCucumberSkin = makeMat('mat_cucumber_rind', 'organic_skin', { color: '#2F7D3B', roughness: 0.38, metalness: 0.02 });
    const matSauce = makeMat('mat_sauce_gloss', 'secondary_trim', { color: pal.sauce, roughness: 0.10, metalness: 0.04, clearcoat: 0.80, clearcoatRoughness: 0.08 });
    const matBamboo = makeMat('mat_bamboo_stick', 'wood_natural', { color: '#D4A96A', roughness: 0.52, metalness: 0.02, microKind: 'wood' });
    const matRest = makeMat('mat_chopstick_rest', 'primary_surface', { color: pal.rest, roughness: 0.24, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.16 });
    const matChili = makeMat('mat_chili_ember', 'emissive_core', {
        color: pal.chili, roughness: 0.20, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.06,
        dayEmissive: pal.chili, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matSteam = makeMat('mat_steam_wisp', 'emissive_core', {
        color: '#FFF6E8', roughness: 0.40, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.56 : 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: '#FFF6E8', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matBowlCrest = makeCanvasDecal('mat_bowl_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#B8332A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE54';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        for (let k = -1; k <= 1; k++) {
            ctx.beginPath();
            ctx.arc(cx + k * w * 0.14, cy + w * 0.09, w * 0.09, Math.PI, 0);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WOK', cx, cy - w * 0.09, w * 0.62);
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.24, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yangzhou;
        const tr = rHex(applied.accentColor, p.trim);
        const gl = rHex(applied.accentColor, '#FF8C32');
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.tray);
        if (matByName.mat_bowl_glaze) matByName.mat_bowl_glaze.color.set(p.bowl);
        if (matByName.mat_bowl_inner) matByName.mat_bowl_inner.color.set(p.bowlInner);
        if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(tr);
        if (matByName.mat_rice_base) matByName.mat_rice_base.color.set(p.rice);
        if (matByName.mat_rice_puff) matByName.mat_rice_puff.color.set(p.riceHighlight);
        if (matByName.mat_prawn_glaze) matByName.mat_prawn_glaze.color.set(p.prawn);
        if (matByName.mat_charsiu_pork) matByName.mat_charsiu_pork.color.set(p.pork);
        if (matByName.mat_sauce_gloss) matByName.mat_sauce_gloss.color.set(p.sauce);
        if (matByName.mat_chopstick_rest) matByName.mat_chopstick_rest.color.set(p.rest);
        if (matByName.mat_chili_ember) {
            matByName.mat_chili_ember.color.set(p.chili);
            setDayEmissive(matByName.mat_chili_ember, p.chili, 0.06);
            setNightEmissive(matByName.mat_chili_ember, gl, 0.95);
        }
        if (matByName.mat_steam_wisp) {
            matByName.mat_steam_wisp.opacity = applied.nightMode ? 0.56 : 0.34;
            setDayEmissive(matByName.mat_steam_wisp, '#FFF6E8', 0.12);
            setNightEmissive(matByName.mat_steam_wisp, gl, 0.85);
        }
    });

    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayRecess, 0.006 * S, { upAxis: '+y' }));
    const trayMesh = markNamedPart(makeMesh('serving_tray_base', trayGeo, matTray));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.3));
    for (const [ci, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
        const corner = makeMesh(`tray_brass_corner_${ci}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.trayH - 0.004 * S, sz * (L.trayD * 0.5 - 0.010 * S));
        animGroup.add(corner);
    }
    cornerGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBowlFoot * 0.94, 0], [L.rBowlFoot, 0.014 * S],
        [L.rBowlFoot * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 20));
    const footMesh = makeMesh('rice_bowl_foot_ring', footGeo, matBowl);
    footMesh.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
    animGroup.add(footMesh);
    footGeo.dispose();

    const bowlOuterGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rBowlFoot * 0.86, 0.012 * S], [L.rBowlTop * 0.78, L.bowlH * 0.36],
        [L.rBowlTop * 0.96, L.bowlH * 0.72], [L.rBowlTop, L.bowlH - 0.008 * S],
        [L.rBowlTop * 0.96, L.bowlH], [L.rBowlTop * 0.88, L.bowlH],
        [L.rBowlTop * 0.84, L.bowlH * 0.55], [0, L.bowlH * 0.38]
    ], 24);
    const bowlMesh = markNamedPart(makeMesh('rice_bowl_body', bowlOuterGeo, matBowl));
    bowlMesh.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
    animGroup.add(bowlMesh);
    bowlOuterGeo.dispose();

    const bowlInnerGeo = makeLatheProfile([
        [0, L.bowlH * 0.36], [L.rBowlTop * 0.81, L.bowlH * 0.56],
        [L.rBowlTop * 0.87, L.bowlH - 0.003 * S], [L.rBowlTop * 0.92, L.bowlH - 0.003 * S],
        [L.rBowlTop * 0.84, L.bowlH * 0.52], [0, L.bowlH * 0.32]
    ], 20);
    const bowlInnerMesh = makeMesh('rice_bowl_liner', bowlInnerGeo, matBowlInner);
    bowlInnerMesh.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
    animGroup.add(bowlInnerMesh);
    bowlInnerGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlTop * 0.87, L.bowlH - 0.006 * S], [L.rBowlTop * 1.02, L.bowlH - 0.006 * S],
        [L.rBowlTop * 1.03, L.bowlH + 0.004 * S], [L.rBowlTop * 0.88, L.bowlH + 0.004 * S],
        [L.rBowlTop * 0.87, L.bowlH - 0.006 * S]
    ], 24));
    const rimMesh = makeMesh('rice_bowl_gold_rim', rimGeo, matBrass);
    rimMesh.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    mountSurfaceDecal('bowl_front_crest', bowlMesh, matBowlCrest, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.004 * S]
    });

    const evalRiceSurface = (rNorm, angRad, extraY = 0) => {
        const rr = Math.min(0.95, Math.max(0, rNorm)) * L.rRice;
        const hFrac = Math.sqrt(Math.max(0.02, 1 - Math.min(0.96, rNorm * rNorm)));
        const y = L.riceCenterY + L.rRice * L.riceScaleY * hFrac + extraY;
        return [L.bowlX + Math.cos(angRad) * rr, y, L.bowlZ + Math.sin(angRad) * rr];
    };

    const riceGeo = makeSmoothBlob(L.rRice, { wSeg: 18, hSeg: 14, amp: 0.075, freq: 4.8, scaleX: 1.0, scaleY: L.riceScaleY, scaleZ: 1.0, seed: 42 });
    const riceMesh = markNamedPart(makeMesh('fried_rice_mound', riceGeo, matRice));
    riceMesh.position.set(L.bowlX, L.riceCenterY, L.bowlZ);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    const puffGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.5, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.0, seed: 77 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.25;
        const rNorm = i % 2 === 0 ? 0.62 : 0.42;
        const [px, py, pz] = evalRiceSurface(rNorm, ang, -0.006 * S);
        const puff = makeMesh(`rice_grain_cluster_${i + 1}`, puffGeo, i % 2 === 0 ? matRicePuff : matRice);
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.28, ang, (rand() - 0.5) * 0.28);
        puff.scale.setScalar(0.85 + rand() * 0.35);
        animGroup.add(puff);
    }
    puffGeo.dispose();

    const addCurledPrawn = (idx, rNorm, angRad, yawOffset) => {
        const [px, py, pz] = evalRiceSurface(rNorm, angRad, 0.002 * S);
        const pGroup = new THREE.Group();
        pGroup.position.set(px, py, pz);
        pGroup.rotation.set(0.18, -angRad + yawOffset, 0.12);

        const bodyPts = [
            [-0.020 * S, -0.004 * S, 0.008 * S],
            [-0.012 * S, 0.012 * S, 0.018 * S],
            [0.006 * S, 0.016 * S, 0.016 * S],
            [0.020 * S, 0.008 * S, 0.004 * S],
            [0.018 * S, -0.002 * S, -0.012 * S],
            [0.006 * S, -0.004 * S, -0.020 * S]
        ];
        const bodyRadii = [0.013 * S, 0.015 * S, 0.013 * S, 0.010 * S, 0.007 * S, 0.004 * S];
        const prawnGeo = makeTaperedTube(bodyPts, bodyRadii, 12, 8, { profile: 'round' });
        pGroup.add(markNamedPart(makeMesh(`hero_prawn_${idx}`, prawnGeo, matPrawn)));
        prawnGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(0.0125 * S, 0.0022 * S, 6, 10);
        const band = makeMesh(`prawn_band_${idx}`, bandGeo, matPrawnBand);
        band.position.set(-0.002 * S, 0.014 * S, 0.016 * S);
        band.rotation.y = 0.6;
        pGroup.add(band);
        bandGeo.dispose();

        const tailGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.016 * S, 0.0018 * S, 1, 2.2);
        const tail = makeMesh(`prawn_tail_${idx}`, tailGeo, matPrawn);
        tail.position.set(0.002 * S, -0.004 * S, -0.024 * S);
        tail.rotation.y = 0.45;
        pGroup.add(tail);
        tailGeo.dispose();

        animGroup.add(pGroup);
    };

    const prawnConfigs = hasSunnyEgg
        ? [[1, 0.56, 0.65, 0.5], [2, 0.58, 2.45, -0.4], [3, 0.54, 4.35, 0.8]]
        : [[1, 0.48, 0.45, 0.6], [2, 0.52, 2.05, -0.3], [3, 0.50, 3.65, 0.7], [4, 0.46, 5.20, -0.5]];
    for (const [idx, rn, ang, yaw] of prawnConfigs) addCurledPrawn(idx, rn, ang, yaw);

    if (hasSunnyEgg) {
        const [ex, ey, ez] = evalRiceSurface(0.18, -0.75, -0.002 * S);
        const eggGroup = new THREE.Group();
        eggGroup.position.set(ex, ey, ez);
        eggGroup.rotation.set(0.14, 0.35, -0.10);

        const rimGeo = makeSmoothBlob(0.062 * S, { wSeg: 14, hSeg: 8, amp: 0.14, freq: 5.2, scaleX: 1.12, scaleY: 0.14, scaleZ: 0.96, seed: 19 });
        eggGroup.add(makeMesh('sunny_egg_crispy_rim', rimGeo, matEggRim));
        rimGeo.dispose();

        const whiteGeo = makeSmoothBlob(0.056 * S, { wSeg: 14, hSeg: 8, amp: 0.10, freq: 4.4, scaleX: 1.10, scaleY: 0.18, scaleZ: 0.94, seed: 23 });
        const whiteMesh = markNamedPart(makeMesh('sunny_egg_white', whiteGeo, matEggWhite));
        whiteMesh.position.y = 0.003 * S;
        eggGroup.add(whiteMesh);
        whiteGeo.dispose();

        const yolkGeo = makeSmoothBlob(0.025 * S, { wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 31 });
        const yolkMesh = markNamedPart(makeMesh('sunny_egg_yolk', yolkGeo, matYolk));
        yolkMesh.position.set(0.006 * S, 0.013 * S, 0.004 * S);
        eggGroup.add(yolkMesh);
        yolkGeo.dispose();

        animGroup.add(eggGroup);
    }

    const porkGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.3);
    for (const [i, rn, ang] of [[1, 0.68, 1.35], [2, 0.44, 1.85], [3, 0.64, 3.25], [4, 0.50, 5.15], [5, 0.72, 0.05]]) {
        const [px, py, pz] = evalRiceSurface(rn, ang, -0.002 * S);
        const pork = makeMesh(`charsiu_cube_${i}`, porkGeo, matPork);
        pork.position.set(px, py, pz);
        pork.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
        animGroup.add(pork);
    }
    porkGeo.dispose();

    const peaGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [i, rn, ang] of [[1, 0.72, 0.35], [2, 0.58, 1.15], [3, 0.74, 2.15], [4, 0.62, 2.95], [5, 0.70, 3.95], [6, 0.48, 4.75], [7, 0.66, 5.65], [8, 0.36, 1.55]]) {
        const [px, py, pz] = evalRiceSurface(rn, ang, -0.001 * S);
        const pea = makeMesh(`sweet_pea_${i}`, peaGeo, matPea);
        pea.position.set(px, py, pz);
        animGroup.add(pea);
    }
    peaGeo.dispose();

    const carrotGeo = makeRoundedBox(0.013 * S, 0.011 * S, 0.013 * S, 0.003 * S, 1, 2.2);
    for (const [i, rn, ang] of [[1, 0.66, 0.92], [2, 0.52, 2.68], [3, 0.70, 3.55], [4, 0.56, 4.95], [5, 0.40, 0.18]]) {
        const [px, py, pz] = evalRiceSurface(rn, ang, -0.001 * S);
        const car = makeMesh(`carrot_dice_${i}`, carrotGeo, matCarrot);
        car.position.set(px, py, pz);
        car.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.6);
        animGroup.add(car);
    }
    carrotGeo.dispose();

    const flakeGeo = makeSmoothBlob(0.014 * S, { wSeg: 7, hSeg: 5, amp: 0.18, freq: 3.8, scaleX: 1.3, scaleY: 0.55, scaleZ: 0.9, seed: 55 });
    for (const [i, rn, ang] of [[1, 0.60, 1.65], [2, 0.72, 2.80], [3, 0.46, 3.80], [4, 0.68, 4.65], [5, 0.54, 5.95]]) {
        const [px, py, pz] = evalRiceSurface(rn, ang, -0.002 * S);
        const fl = makeMesh(`scrambled_egg_flake_${i}`, flakeGeo, matScramble);
        fl.position.set(px, py, pz);
        fl.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
        animGroup.add(fl);
    }
    flakeGeo.dispose();

    const scallionGeo = new THREE.TorusGeometry(0.0075 * S, 0.0028 * S, 6, 10);
    for (const [i, rn, ang] of [[1, 0.34, 0.55], [2, 0.42, 2.15], [3, 0.38, 3.45], [4, 0.50, 4.15], [5, 0.62, 5.35], [6, 0.28, 1.35]]) {
        const [px, py, pz] = evalRiceSurface(rn, ang, 0.002 * S);
        const sc = makeMesh(`scallion_ring_${i}`, scallionGeo, matScallion);
        sc.position.set(px, py, pz);
        sc.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45, rand() * Math.PI);
        animGroup.add(sc);
    }
    scallionGeo.dispose();

    const chiliGeo = new THREE.TorusGeometry(0.008 * S, 0.0032 * S, 6, 10);
    for (const [i, rn, ang] of [[1, 0.46, 0.98], [2, 0.54, 3.05], [3, 0.36, 4.88]]) {
        const [px, py, pz] = evalRiceSurface(rn, ang, 0.002 * S);
        const ch = makeMesh(`chili_slice_${i}`, chiliGeo, matChili);
        ch.position.set(px, py, pz);
        ch.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.4, rand() * Math.PI);
        animGroup.add(ch);
    }
    chiliGeo.dispose();

    const cucInnerGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const cucRimGeo = makeLatheProfile([
        [0.020 * S, -0.0005 * S], [0.0245 * S, 0], [0.0245 * S, 0.006 * S], [0.020 * S, 0.0065 * S]
    ], 14);
    for (const [i, ang, tilt] of [[1, 2.75, 0.55], [2, 2.98, 0.62], [3, 3.20, 0.58]]) {
        const [cx, cy, cz] = evalRiceSurface(0.84, ang, 0.002 * S);
        const cg = new THREE.Group();
        cg.position.set(cx, cy, cz);
        cg.rotation.set(tilt, -ang + Math.PI * 0.5, 0.15);
        cg.add(makeMesh(`cucumber_core_${i}`, cucInnerGeo, matCucumber));
        cg.add(makeMesh(`cucumber_rind_${i}`, cucRimGeo, matCucumberSkin));
        animGroup.add(cg);
    }
    cucInnerGeo.dispose();
    cucRimGeo.dispose();

    if (hasChopsticks) {
        const saucerX = 0.132 * S;
        const saucerZ = -0.072 * S;
        const saucerGeo = makeLatheProfile([
            [0, 0], [L.rSaucer * 0.66, 0], [L.rSaucer, 0.018 * S],
            [L.rSaucer * 0.90, 0.022 * S], [L.rSaucer * 0.62, 0.007 * S], [0, 0.006 * S]
        ], 18);
        const saucerMesh = markNamedPart(makeMesh('dipping_saucer', saucerGeo, matBowl));
        saucerMesh.position.set(saucerX, L.trayFloorY - 0.002 * S, saucerZ);
        animGroup.add(saucerMesh);
        saucerGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, 0.007 * S], [L.rSaucer * 0.80, 0.007 * S], [L.rSaucer * 0.82, 0.015 * S], [0, 0.015 * S]
        ], 16);
        const sauceMesh = makeMesh('dipping_sauce_fill', sauceGeo, matSauce);
        sauceMesh.position.set(saucerX, L.trayFloorY - 0.002 * S, saucerZ);
        animGroup.add(sauceMesh);
        sauceGeo.dispose();

        const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.4));
        const restMesh = markNamedPart(makeMesh('chopstick_rest', restGeo, matRest));
        restMesh.position.set(0.112 * S, L.trayFloorY + 0.006 * S, 0.112 * S);
        animGroup.add(restMesh);
        restGeo.dispose();

        for (const [si, zOff, yaw] of [[1, -0.008 * S, -0.03], [2, 0.008 * S, 0.035]]) {
            const stickPts = [
                [-0.125 * S, L.trayFloorY + 0.005 * S, 0],
                [0.010 * S, L.trayFloorY + 0.012 * S, 0],
                [0.118 * S, L.trayFloorY + 0.018 * S, 0]
            ];
            const stickGeo = makeTaperedTube(stickPts, [0.0055 * S, 0.0044 * S, 0.0026 * S], 10, 8, { profile: 'round' });
            const stickMesh = markNamedPart(makeMesh(`bamboo_chopstick_${si}`, stickGeo, matBamboo));
            stickMesh.position.set(0.045 * S, 0, 0.112 * S + zOff);
            stickMesh.rotation.y = yaw;
            animGroup.add(stickMesh);
            stickGeo.dispose();
        }
    }

    for (const [wi, ox, oz, hSpan, twist] of [
        [1, -0.028 * S, -0.010 * S, 0.095 * S, 1],
        [2, 0.032 * S, 0.018 * S, 0.080 * S, -1]
    ]) {
        const wispPts = [
            [L.bowlX + ox, L.ricePeakY + 0.018 * S, L.bowlZ + oz],
            [L.bowlX + ox + twist * 0.014 * S, L.ricePeakY + 0.018 * S + hSpan * 0.35, L.bowlZ + oz - 0.008 * S],
            [L.bowlX + ox - twist * 0.012 * S, L.ricePeakY + 0.018 * S + hSpan * 0.72, L.bowlZ + oz + 0.010 * S],
            [L.bowlX + ox + twist * 0.006 * S, L.ricePeakY + 0.018 * S + hSpan, L.bowlZ + oz - 0.004 * S]
        ];
        const wispGeo = makeTaperedTube(wispPts, [0.004 * S, 0.011 * S, 0.009 * S, 0.002 * S], 12, 8, { profile: 'ribbon', aspect: 0.45, vfxFadeEnds: true });
        const wispMesh = makeMesh(`wok_steam_wisp_${wi}`, wispGeo, matSteam, false);
        wispMesh.receiveShadow = false;
        wispMesh.userData.allowFloat = true;
        animGroup.add(wispMesh);
        wispGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bowlTopY * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_fried_rice_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}