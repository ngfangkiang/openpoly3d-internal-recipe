// Asset: arena_eagle_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental Greco-Roman arena eagle statue on a stepped travertine plinth with sculpted plumage, imperial orb, and arena braziers.

export const meta = {
    id: 'arena_eagle_statue',
    name: 'Arena Eagle Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'eagle', 'arena', 'colosseum', 'greco_roman', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_marble', options: ['imperial_marble', 'obsidian_gold', 'aged_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Marble Eagle', values: { colorway: 'imperial_marble', accentColor: '', wingSpanRatio: 1.0, pedestalHeight: 1.0, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Bronze Plinth', values: { colorway: 'aged_bronze', accentColor: '', wingSpanRatio: 0.85, pedestalHeight: 0.85, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Colosseum Monument', values: { colorway: 'imperial_marble', accentColor: '', wingSpanRatio: 1.2, pedestalHeight: 1.2, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Obsidian Eagle', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', wingSpanRatio: 1.05, pedestalHeight: 1.05, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Wing Bare Pedestal', values: { colorway: 'aged_bronze', accentColor: '#00E5FF', wingSpanRatio: 1.15, pedestalHeight: 0.9, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_arena_arch', 'roman_marble_column_brazier', 'gladiator_weapon_rack', 'imperial_laurel_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeCreatureHeadLoft, makeFeatherGeo, makeStrutBetween, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_marble', 'obsidian_gold', 'aged_bronze'], 'imperial_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRatio = clamp(options.wingSpanRatio, 0.85, 1.2, 1.0);
    const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.2, 1.0);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpanRatio, pedestalHeight, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_marble: { stone: '#EAE3D5', trim: '#CFC3AE', eagle: '#D4A24C', dark: '#3D424B', cloth: '#B8323E', eye: '#1A1E24', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#3B424E', trim: '#272C36', eagle: '#E2B44F', dark: '#232830', cloth: '#2F6FD6', eye: '#12151A', glow: '#00E5FF' },
        aged_bronze: { stone: '#D6BE96', trim: '#B3966C', eagle: '#54867A', dark: '#473D32', cloth: '#A63A32', eye: '#1D2220', glow: '#FFAA33' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wingSpanRatio,
        pedestalHeight,
        step1W: 3.60 * S, step1H: 0.26 * S, step1D: 3.40 * S,
        step2W: 3.04 * S, step2H: 0.24 * S, step2D: 2.86 * S,
        pedBaseW: 1.98 * S, pedBaseH: 0.34 * S,
        shaftW: 1.56 * S, shaftH: 1.55 * S * pedestalHeight,
        corniceW: 1.94 * S, corniceH: 0.26 * S,
        orbPlinthW: 1.26 * S, orbPlinthH: 0.20 * S,
        rOrb: 0.34 * S,
        eagleH: 1.58 * S,
        wingArmLen: 1.28 * S * wingSpanRatio
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_statue_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matEagle = makeMat('mat_statue_eagle', 'metal_hardware', {
        color: pal.eagle, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_statue_dark_metal', 'metal_hardware', {
        color: pal.dark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_statue_banner', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEye = makeMat('mat_statue_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.12, metalness: 0.24
    });
    const matGlow = makeMat('mat_statue_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
        if (matByName.mat_statue_eagle) matByName.mat_statue_eagle.color.set(p.eagle);
        if (matByName.mat_statue_dark_metal) matByName.mat_statue_dark_metal.color.set(p.dark);
        if (matByName.mat_statue_banner) matByName.mat_statue_banner.color.set(p.cloth);
        if (matByName.mat_statue_eye) matByName.mat_statue_eye.color.set(p.eye);
        if (matByName.mat_statue_flame) {
            matByName.mat_statue_flame.color.set(g);
            setDayEmissive(matByName.mat_statue_flame, g, 0.28);
            setNightEmissive(matByName.mat_statue_flame, g, 1.65);
        }
    });

    // ---- 1. Stepped Plinth & Greco-Roman Pedestal ----
    const plinthGroup = [];
    const step1 = markNamedPart(makeMesh('statue_plinth_step1', makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.08 * S, 2, 2.45), matTrim));
    step1.position.set(0, L.step1H * 0.5, 0);
    animGroup.add(step1);
    plinthGroup.push(step1);

    const step2BaseY = L.step1H - 0.02 * S;
    const step2 = markNamedPart(makeMesh('statue_plinth_step2', makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.07 * S, 2, 2.45), matStone));
    step2.position.set(0, step2BaseY + L.step2H * 0.5, 0);
    animGroup.add(step2);
    plinthGroup.push(step2);

    const pedBaseY = step2BaseY + L.step2H - 0.02 * S;
    const pedBase = markNamedPart(makeMesh('statue_pedestal_base', makeRoundedBox(L.pedBaseW, L.pedBaseH, L.pedBaseW, 0.07 * S, 2, 2.4, 0.90), matTrim));
    pedBase.position.set(0, pedBaseY + L.pedBaseH * 0.5, 0);
    animGroup.add(pedBase);
    plinthGroup.push(pedBase);

    const shaftBaseY = pedBaseY + L.pedBaseH - 0.02 * S;
    const shaft = markNamedPart(makeMesh('statue_pedestal_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.06 * S, 2, 2.5, 0.92)), matStone));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);
    plinthGroup.push(shaft);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.shaftH - 0.12 * S, 0.24 * S, 0.035 * S, 1, 2.5, 0.94));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matTrim);
            pil.position.set(sx * (L.shaftW * 0.44), shaftBaseY + L.shaftH * 0.5, sz * (L.shaftW * 0.44));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // Front & Back Recessed Arena Relief Plaques (proud of tapered shaft)
    const reliefY = shaftBaseY + L.shaftH * 0.50;
    const reliefWallZ = L.shaftW * 0.5 * (1 - 0.08 * 0.5);
    const reliefGeo = makeRecessedPanel(0.96 * S, 0.92 * S, 0.14 * S, 0.10 * S, 0.06 * S, 0.018 * S);
    const frontRelief = markNamedPart(makeMesh('pedestal_relief_front', reliefGeo, matTrim));
    frontRelief.position.set(0, reliefY, reliefWallZ + 0.04 * S);
    const backRelief = makeMesh('pedestal_relief_back', reliefGeo, matTrim);
    backRelief.position.set(0, reliefY, -(reliefWallZ + 0.04 * S));
    backRelief.rotation.y = Math.PI;
    animGroup.add(frontRelief, backRelief);
    reliefGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_arena_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2F38';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.eagle;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = pal.eagle;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.28, 0.25 * Math.PI, 0.75 * Math.PI, true);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.22, 0.3 * Math.PI, 0.7 * Math.PI, true);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.eagle;
        ctx2d.font = 'bold 74px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA', w * 0.5, h * 0.50, w * 0.68);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.28, h * 0.78, w * 0.44, 14);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.25, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('statue_front_plaque', frontRelief, matPlaque, [0.70 * S, 0.66 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });
    mountSurfaceDecal('statue_back_plaque', backRelief, matPlaque, [0.70 * S, 0.66 * S], { face: '-z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup });

    // Cornice Cap, Corbels, Upper Bronze Plinth & Imperial Orb
    const corniceBaseY = shaftBaseY + L.shaftH - 0.02 * S;
    const cornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.06 * S, 2, 2.45)), matTrim));
    cornice.position.set(0, corniceBaseY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    plinthGroup.push(cornice);

    const corbelGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.03 * S, 1, 2.5, 1.18);
    for (const [ci, cx, cz, ry] of [
        [1, 0, L.shaftW * 0.48, 0],
        [2, 0, -L.shaftW * 0.48, Math.PI],
        [3, L.shaftW * 0.48, 0, Math.PI * 0.5],
        [4, -L.shaftW * 0.48, 0, -Math.PI * 0.5]
    ]) {
        const corb = makeMesh(`cornice_corbel_${ci}`, corbelGeo, matEagle);
        corb.position.set(cx, corniceBaseY - 0.08 * S, cz);
        corb.rotation.y = ry;
        animGroup.add(corb);
    }
    corbelGeo.dispose();

    const orbPlinthY = corniceBaseY + L.corniceH - 0.02 * S;
    const orbPlinth = markNamedPart(makeMesh('statue_orb_plinth', makeRoundedBox(L.orbPlinthW, L.orbPlinthH, L.orbPlinthW, 0.05 * S, 2, 2.45, 0.88), matStone));
    orbPlinth.position.set(0, orbPlinthY + L.orbPlinthH * 0.5, 0);
    animGroup.add(orbPlinth);

    const orbBaseY = orbPlinthY + L.orbPlinthH - 0.02 * S;
    const orbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rOrb * 0.88, 0], [L.rOrb * 0.94, L.rOrb * 0.22],
        [L.rOrb * 0.72, L.rOrb * 0.36], [L.rOrb * 1.0, L.rOrb * 0.88],
        [L.rOrb * 0.94, L.rOrb * 1.32], [L.rOrb * 0.62, L.rOrb * 1.66],
        [0, L.rOrb * 1.76]
    ], 18));
    const imperialOrb = markNamedPart(makeMesh('statue_imperial_orb', orbGeo, matDark));
    imperialOrb.position.set(0, orbBaseY, 0);
    animGroup.add(imperialOrb);
    orbGeo.dispose();

    // Sculpted Golden Laurel Ring around the Imperial Orb
    const laurelGeo = new THREE.TorusGeometry(L.rOrb * 0.98, 0.045 * S, 8, 20);
    laurelGeo.rotateX(Math.PI * 0.5);
    const orbLaurel = makeMesh('statue_orb_laurel_ring', laurelGeo, matEagle);
    orbLaurel.position.set(0, orbBaseY + L.rOrb * 0.92, 0);
    animGroup.add(orbLaurel);
    laurelGeo.dispose();

    // Cardinal Plinth Sconce Uplights (<= 10% night accent)
    const sconceGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const gemGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);
    for (const [si, sx, sz, ry] of [
        [1, 0, L.pedBaseW * 0.5 + 0.02 * S, 0],
        [2, 0, -(L.pedBaseW * 0.5 + 0.02 * S), Math.PI],
        [3, L.pedBaseW * 0.5 + 0.02 * S, 0, Math.PI * 0.5],
        [4, -(L.pedBaseW * 0.5 + 0.02 * S), 0, -Math.PI * 0.5]
    ]) {
        const sc = makeMesh(`pedestal_sconce_${si}`, sconceGeo, matDark);
        sc.position.set(sx, pedBaseY + L.pedBaseH * 0.52, sz);
        sc.rotation.y = ry;
        const gm = makeMesh(`pedestal_sconce_gem_${si}`, gemGeo, matGlow, false);
        gm.position.set(sx + Math.sin(ry) * 0.05 * S, pedBaseY + L.pedBaseH * 0.62, sz + Math.cos(ry) * 0.05 * S);
        animGroup.add(sc, gm);
    }
    sconceGeo.dispose(); gemGeo.dispose();

    // Corner Plinth Bollards (clamped cleanly inside step1)
    const bolGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.12 * S],
        [0.11 * S, 0.18 * S], [0.11 * S, 0.50 * S],
        [0.14 * S, 0.56 * S], [0.09 * S, 0.68 * S], [0, 0.72 * S]
    ], 12);
    for (const [bi, bx, bz] of [[1, -0.84, 0.84], [2, 0.84, 0.84], [3, -0.84, -0.84], [4, 0.84, -0.84]]) {
        const bol = makeMesh(`plinth_corner_bollard_${bi}`, bolGeo, matTrim);
        placeOnPlinth(bol, step1, { xRatio: bx, zRatio: bz, margin: 0.18 * S, embed: 0.02 * S });
        animGroup.add(bol);
    }
    bolGeo.dispose();

    // ---- 2. Sculpted Monumental Arena Eagle ----
    const eagleMeshes = [];
    const perchY = orbBaseY + L.rOrb * 1.66;

    // Legs & Gripping Talons anchored onto the Imperial Orb
    const thighGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.16 * S, 0.14 * S],
        [0.14 * S, 0.28 * S], [0.08 * S, 0.34 * S], [0, 0.35 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipX = sgn * 0.20 * S;
        const footX = sgn * 0.17 * S;
        const thigh = makeMesh(`eagle_thigh_${tag}`, thighGeo, matEagle);
        thigh.position.set(hipX, perchY + 0.16 * S, 0.02 * S);
        thigh.rotation.z = sgn * 0.12;
        animGroup.add(thigh);
        eagleMeshes.push(thigh);

        const shin = makeStrutBetween(`eagle_tarsus_${tag}`, [hipX, perchY + 0.22 * S, 0.03 * S], [footX, perchY - 0.02 * S, 0.06 * S], [0.055 * S, 0.048 * S], matDark, { parent: animGroup, embed: 0.03 * S });
        eagleMeshes.push(shin);

        for (const [ti, dx, dz] of [[1, -0.06 * S, 0.18 * S], [2, 0, 0.22 * S], [3, 0.06 * S, 0.17 * S], [4, 0, -0.16 * S]]) {
            const talGeo = makeTaperedTube([
                [footX, perchY + 0.01 * S, 0.06 * S],
                [footX + dx * 0.6, perchY - 0.01 * S, 0.06 * S + dz * 0.65],
                [footX + dx, perchY - 0.09 * S, 0.06 * S + dz]
            ], [0.028 * S, 0.022 * S, 0.008 * S], 6, 6);
            const tal = makeMesh(`eagle_talon_${tag}_${ti}`, talGeo, matDark);
            animGroup.add(tal);
            talGeo.dispose();
        }
    }
    thighGeo.dispose();

    // Sculpted Heraldic Eagle Torso (sweeping puffed breast -> tapered tail root)
    const torsoBaseY = perchY + 0.32 * S;
    const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface([
        [0, torsoBaseY - 0.08 * S, -0.34 * S],
        [0, torsoBaseY + 0.14 * S, -0.14 * S],
        [0, torsoBaseY + 0.44 * S, 0.06 * S],
        [0, torsoBaseY + 0.78 * S, 0.14 * S],
        [0, torsoBaseY + 1.06 * S, 0.08 * S]
    ], [
        { t: 0.0, profile: 'circle', scaleX: 0.18 * S, scaleY: 0.14 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.34 * S, scaleY: 0.30 * S },
        { t: 0.60, profile: 'circle', scaleX: 0.46 * S, scaleY: 0.44 * S },
        { t: 0.85, profile: 'circle', scaleX: 0.38 * S, scaleY: 0.36 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.20 * S }
    ], { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }));
    const eagleTorso = markNamedPart(makeMesh('eagle_torso', torsoGeo, matEagle));
    animGroup.add(eagleTorso);
    eagleMeshes.push(eagleTorso);
    torsoGeo.dispose();

    // Sculpted Chest Mantle Ruff
    const ruffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.40 * S, 0.02 * S], [0.44 * S, 0.12 * S],
        [0.36 * S, 0.26 * S], [0.24 * S, 0.36 * S], [0, 0.38 * S]
    ], 14, [1.04, 1.0, 0.94]));
    const chestRuff = makeMesh('eagle_chest_ruff', ruffGeo, matEagle);
    chestRuff.position.set(0, torsoBaseY + 0.74 * S, 0.12 * S);
    chestRuff.rotation.x = 0.24;
    animGroup.add(chestRuff);
    eagleMeshes.push(chestRuff);
    ruffGeo.dispose();

    // Muscular Neck & Raptor Head
    const neckTopY = torsoBaseY + 1.34 * S;
    const neckGeo = makeTaperedTube([
        [0, torsoBaseY + 0.96 * S, 0.08 * S],
        [0, torsoBaseY + 1.18 * S, 0.14 * S],
        [0, neckTopY + 0.04 * S, 0.17 * S]
    ], [0.22 * S, 0.18 * S, 0.15 * S], 10, 12);
    const eagleNeck = markNamedPart(makeMesh('eagle_neck', neckGeo, matEagle));
    animGroup.add(eagleNeck);
    eagleMeshes.push(eagleNeck);
    neckGeo.dispose();

    const headCenter = [0, neckTopY + 0.06 * S, 0.18 * S];
    const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({
        headProfile: 'avian_raptor',
        headLen: 0.44 * S,
        craniumW: 0.30 * S,
        craniumH: 0.28 * S,
        snoutW: 0.14 * S,
        snoutH: 0.16 * S,
        browRidge: 0.18,
        tubularSeg: 14,
        radialSeg: 12
    }));
    const eagleHead = markNamedPart(makeMesh('eagle_head', headGeo, matEagle));
    eagleHead.position.set(headCenter[0], headCenter[1], headCenter[2]);
    eagleHead.rotation.x = 0.08;
    animGroup.add(eagleHead);
    eagleMeshes.push(eagleHead);
    headGeo.dispose();

    // Hooked Dark Bronze Beak (Upper + Lower Mandible)
    const upperBeakGeo = makeTaperedTube([
        [0, headCenter[1] + 0.01 * S, headCenter[2] + 0.22 * S],
        [0, headCenter[1] + 0.02 * S, headCenter[2] + 0.38 * S],
        [0, headCenter[1] - 0.06 * S, headCenter[2] + 0.47 * S],
        [0, headCenter[1] - 0.14 * S, headCenter[2] + 0.44 * S]
    ], [0.085 * S, 0.068 * S, 0.036 * S, 0.010 * S], 10, 8);
    const upperBeak = markNamedPart(makeMesh('eagle_beak_upper', upperBeakGeo, matDark));
    const lowerBeakGeo = makeTaperedTube([
        [0, headCenter[1] - 0.05 * S, headCenter[2] + 0.20 * S],
        [0, headCenter[1] - 0.07 * S, headCenter[2] + 0.34 * S],
        [0, headCenter[1] - 0.09 * S, headCenter[2] + 0.40 * S]
    ], [0.062 * S, 0.044 * S, 0.016 * S], 8, 8);
    const lowerBeak = makeMesh('eagle_beak_lower', lowerBeakGeo, matDark);
    animGroup.add(upperBeak, lowerBeak);
    upperBeakGeo.dispose(); lowerBeakGeo.dispose();

    // Fierce Eyes & Sculpted Crest Plumes
    const eyeGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    const browGeo = makeRoundedBox(0.05 * S, 0.04 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eye = makeMesh(`eagle_eye_${tag}`, eyeGeo, matEye);
        eye.position.set(sgn * 0.115 * S, headCenter[1] + 0.04 * S, headCenter[2] + 0.16 * S);
        const brow = makeMesh(`eagle_brow_${tag}`, browGeo, matEagle);
        brow.position.set(sgn * 0.11 * S, headCenter[1] + 0.09 * S, headCenter[2] + 0.15 * S);
        brow.rotation.set(0.18, sgn * -0.14, sgn * -0.22);
        animGroup.add(eye, brow);
    }
    eyeGeo.dispose(); browGeo.dispose();

    const crestGeo = makeFeatherGeo(0.32 * S, 0.08 * S, 0.028 * S, { segL: 5, ringPts: 6, droop: 0.04 * S, style: 'avian_organic' });
    for (const [ci, cx, cy, rx, ry] of [
        [1, 0, 0.13 * S, 0.48, Math.PI],
        [2, 0.07 * S, 0.10 * S, 0.38, Math.PI + 0.24],
        [3, -0.07 * S, 0.10 * S, 0.38, Math.PI - 0.24]
    ]) {
        const crest = makeMesh(`eagle_crest_plume_${ci}`, crestGeo, matEagle);
        crest.position.set(headCenter[0] + cx, headCenter[1] + cy, headCenter[2] - 0.02 * S);
        crest.rotation.set(rx, ry, 0);
        animGroup.add(crest);
    }
    crestGeo.dispose();

    // Fanned Sculpted Tail Plumes (back_34 hero detail)
    const tailGeo = makeFeatherGeo(0.76 * S, 0.19 * S, 0.036 * S, { segL: 5, ringPts: 6, droop: 0.06 * S, style: 'avian_organic' });
    for (let ti = -2; ti <= 2; ti++) {
        const tf = makeMesh(`eagle_tail_plume_${ti + 3}`, tailGeo, matEagle);
        tf.position.set(ti * 0.075 * S, torsoBaseY - 0.02 * S - Math.abs(ti) * 0.015 * S, -0.26 * S - Math.abs(ti) * 0.012 * S);
        tf.rotation.set(-0.82, Math.PI + ti * 0.20, 0);
        animGroup.add(tf);
        eagleMeshes.push(tf);
    }
    tailGeo.dispose();

    // Triumphant Spread Wings (Leading Arms + Shingled Primaries, Secondaries & Coverts)
    const wingRootY = torsoBaseY + 0.84 * S;
    let wingTopY = wingRootY + 1.15 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pShoulder = [sgn * 0.26 * S, wingRootY, -0.04 * S];
        const pElbow = [sgn * (0.26 * S + L.wingArmLen * 0.48), wingRootY + 0.48 * S * wingSpanRatio, -0.22 * S];
        const pTip = [sgn * (0.26 * S + L.wingArmLen * 0.96), wingRootY + 0.92 * S * wingSpanRatio, -0.34 * S];
        wingTopY = Math.max(wingTopY, pTip[1] + 0.42 * S);

        const armGeo = makeTaperedTube([pShoulder, pElbow, pTip], [0.13 * S, 0.105 * S, 0.055 * S], 10, 8);
        const armMesh = markNamedPart(makeMesh(`eagle_wing_arm_${tag}`, armGeo, matEagle));
        animGroup.add(armMesh);
        eagleMeshes.push(armMesh);
        armGeo.dispose();

        // 6 Primary Flight Feathers fanning from wrist -> tip
        for (let pi = 0; pi < 6; pi++) {
            const u = pi / 5;
            const px = pElbow[0] + (pTip[0] - pElbow[0]) * (0.25 + u * 0.75);
            const py = pElbow[1] + (pTip[1] - pElbow[1]) * (0.25 + u * 0.75);
            const pz = pElbow[2] + (pTip[2] - pElbow[2]) * (0.25 + u * 0.75) - 0.025 * S * pi;
            const fLen = (0.78 + 0.24 * Math.sin(u * Math.PI * 0.85)) * S * wingSpanRatio;
            const fGeo = makeFeatherGeo(fLen, 0.17 * S, 0.036 * S, { side: tag, segL: 5, ringPts: 6, droop: 0.04 * S, style: 'avian_organic' });
            const fm = makeMesh(`eagle_wing_prim_${tag}_${pi + 1}`, fGeo, matEagle);
            fm.position.set(px, py, pz);
            fm.rotation.order = 'YXZ';
            fm.rotation.set(-0.32 + u * 0.62, sgn * (Math.PI * 0.52 + u * 0.18), 0);
            animGroup.add(fm);
            eagleMeshes.push(fm);
            fGeo.dispose();
        }

        // 5 Secondary Feathers bridging shoulder -> elbow
        for (let si = 0; si < 5; si++) {
            const u = si / 4;
            const sx = pShoulder[0] + (pElbow[0] - pShoulder[0]) * (0.18 + u * 0.80);
            const sy = pShoulder[1] + (pElbow[1] - pShoulder[1]) * (0.18 + u * 0.80) - 0.04 * S;
            const sz = pShoulder[2] + (pElbow[2] - pShoulder[2]) * (0.18 + u * 0.80) - 0.035 * S - 0.018 * S * si;
            const sLen = (0.64 + 0.16 * u) * S * wingSpanRatio;
            const sGeo = makeFeatherGeo(sLen, 0.165 * S, 0.034 * S, { side: tag, segL: 5, ringPts: 6, droop: 0.05 * S, style: 'avian_organic' });
            const sm = makeMesh(`eagle_wing_sec_${tag}_${si + 1}`, sGeo, matEagle);
            sm.position.set(sx, sy, sz);
            sm.rotation.order = 'YXZ';
            sm.rotation.set(-0.78 + u * 0.32, sgn * (Math.PI * 0.66 - u * 0.10), 0);
            animGroup.add(sm);
            eagleMeshes.push(sm);
            sGeo.dispose();
        }

        // 4 Layered Upper Coverts (sculpted front/back thickness)
        for (let ci = 0; ci < 4; ci++) {
            const u = ci / 3;
            const cx = pShoulder[0] + (pTip[0] - pShoulder[0]) * (0.15 + u * 0.62);
            const cy = pShoulder[1] + (pTip[1] - pShoulder[1]) * (0.15 + u * 0.62) + 0.02 * S;
            const cz = pShoulder[2] + (pTip[2] - pShoulder[2]) * (0.15 + u * 0.62) + 0.045 * S - 0.014 * S * ci;
            const cGeo = makeFeatherGeo(0.42 * S * wingSpanRatio, 0.15 * S, 0.032 * S, { side: tag, segL: 4, ringPts: 6, droop: 0.03 * S, style: 'avian_organic' });
            const cm = makeMesh(`eagle_wing_cov_${tag}_${ci + 1}`, cGeo, matDark);
            cm.position.set(cx, cy, cz);
            cm.rotation.order = 'YXZ';
            cm.rotation.set(-0.56 + u * 0.42, sgn * (Math.PI * 0.58), 0);
            animGroup.add(cm);
            cGeo.dispose();
        }
    }

    // ---- 3. Toggleable Flanking Arena Braziers & Asymmetric Victory Standard ----
    if (hasBraziersAndBanner) {
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.24 * S, 0.08 * S],
            [0.14 * S, 0.16 * S], [0.12 * S, 0.64 * S],
            [0.34 * S, 0.82 * S], [0.36 * S, 0.94 * S],
            [0.28 * S, 0.96 * S], [0.24 * S, 0.84 * S], [0, 0.80 * S]
        ], 14));
        const flameGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.8, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brazier = markNamedPart(makeMesh(`arena_brazier_${tag}`, bowlGeo, matDark));
            placeOnPlinth(brazier, step1, { xRatio: sgn * 0.76, zRatio: 0.58, margin: 0.24 * S, embed: 0.025 * S });
            animGroup.add(brazier);

            const rimRingGeo = new THREE.TorusGeometry(0.35 * S, 0.026 * S, 6, 16);
            rimRingGeo.rotateX(Math.PI * 0.5);
            const rimRing = makeMesh(`arena_brazier_rim_${tag}`, rimRingGeo, matEagle);
            rimRing.position.set(brazier.position.x, brazier.position.y + 0.90 * S, brazier.position.z);
            animGroup.add(rimRing);
            rimRingGeo.dispose();

            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(brazier.position.x, brazier.position.y + 1.06 * S, brazier.position.z);
            animGroup.add(flame);

            addSocket(`brazier_fx_${tag}`, animGroup, [brazier.position.x, brazier.position.y + 1.12 * S, brazier.position.z], [0, 0, 0], { accepts: ['vfx_status'] });
        }
        bowlGeo.dispose(); flameGeo.dispose();

        // Hero Asymmetric Victory Standard & Banner (back-left on step2)
        const stdX = L.step2W * 0.36;
        const stdZ = -L.step2D * 0.34;
        const stdBaseY = step2BaseY + L.step2H;
        const stdTopY = stdBaseY + 2.65 * S;

        const stdSocket = makeMesh('arena_standard_socket', makeRoundedBox(0.28 * S, 0.18 * S, 0.28 * S, 0.03 * S, 1, 2.5), matDark);
        stdSocket.position.set(stdX, stdBaseY + 0.07 * S, stdZ);
        animGroup.add(stdSocket);

        makeStrutBetween('arena_standard_pole', [stdX, stdBaseY + 0.08 * S, stdZ], [stdX, stdTopY, stdZ], 0.032 * S, matDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('arena_standard_crossbar', [stdX - 0.36 * S, stdTopY - 0.28 * S, stdZ], [stdX + 0.36 * S, stdTopY - 0.28 * S, stdZ], 0.022 * S, matEagle, { parent: animGroup, embed: 0.02 * S });

        const finialGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.04 * S], [0.085 * S, 0.14 * S], [0.04 * S, 0.28 * S], [0, 0.38 * S]
        ], 10);
        const finial = makeMesh('arena_standard_finial', finialGeo, matEagle);
        finial.position.set(stdX, stdTopY - 0.02 * S, stdZ);
        animGroup.add(finial);
        finialGeo.dispose();

        const bannerGeo = makeSubdividedSheet(0.62 * S, 1.05 * S, 0.024 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.86,
            curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
        });
        const banner = markNamedPart(makeMesh('arena_victory_banner', bannerGeo, matCloth));
        banner.position.set(stdX, stdTopY - 0.28 * S, stdZ + 0.02 * S);
        animGroup.add(banner);
        bannerGeo.dispose();

        const bannerTrim = makeMesh('arena_banner_hem_bar', makeRoundedBox(0.56 * S, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.5), matEagle);
        bannerTrim.position.set(stdX, stdTopY - 1.32 * S, stdZ + 0.08 * S);
        animGroup.add(bannerTrim);
    }

    // ---- 4. Standard Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.step1H, L.step1D * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, wingTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinthGroup, { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(eagleMeshes, { name: 'col_statue_eagle', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}