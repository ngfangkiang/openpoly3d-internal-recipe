// Asset: arena_queen_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted Greco-Roman vinyl-chibi Arena Queen monument on a stepped relief plinth with scepter, aspis shield, crown, cape, and optional braziers & victory standard.

export const meta = {
    id: 'arena_queen_statue',
    name: 'Arena Queen Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_statue', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'arena', 'queen', 'greco_roman', 'monument', 'marble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_marble', options: ['ivory_marble', 'obsidian_gold', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Arena Queen', values: { colorway: 'ivory_marble', accentColor: '', pedestalHeight: 1.0, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shrine Statue', values: { colorway: 'ivory_marble', accentColor: '', pedestalHeight: 0.8, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Sovereign', values: { colorway: 'obsidian_gold', accentColor: '', pedestalHeight: 1.25, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Arena Queen', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', pedestalHeight: 1.05, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdigris Bronze Relic', values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', pedestalHeight: 1.1, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['colosseum_arch_wall', 'arena_chariot_trophy', 'marble_victory_column', 'gladiator_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeCurvedPatch,
        makeDiamondBlade, makeVinylHead, makeHairCap, createHumanoidTorsoSpec,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_marble', 'obsidian_gold', 'verdigris_bronze'], 'ivory_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.8, 1.25, 1.0);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ivory_marble: { statue: '#EFE8DC', baseStone: '#737A86', gold: '#D6A44A', bronze: '#5A4A3A', cloth: '#B83344', glow: '#FF9E2C' },
        obsidian_gold: { statue: '#383E4A', baseStone: '#242933', gold: '#E2B452', bronze: '#4A505E', cloth: '#8E283B', glow: '#FF9E2C' },
        verdigris_bronze: { statue: '#558B7E', baseStone: '#676E76', gold: '#C9A258', bronze: '#3F5C55', cloth: '#2F5D8C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pedestalHeight,
        plinthW: 4.5 * S,
        plinthH: 0.34 * S,
        plinthD: 4.5 * S,
        tier2W: 3.65 * S,
        tier2H: 0.40 * S,
        pedW: 2.55 * S,
        pedH: 1.65 * S * pedestalHeight,
        corniceW: 3.0 * S,
        corniceH: 0.26 * S,
        padW: 1.98 * S,
        padH: 0.20 * S,
        skirtH: 1.48 * S,
        torsoH: 0.92 * S,
        headH: 0.82 * S,
        rShield: 0.64 * S,
        rCrown: 0.34 * S,
        rOrb: 0.14 * S
    });

    const isBronze = colorway === 'verdigris_bronze';
    const matStatue = makeMat('mat_queen_statue', 'stone_mineral', {
        color: pal.statue,
        roughness: isBronze ? 0.54 : 0.84,
        metalness: isBronze ? 0.36 : 0.03,
        hdrMetalness: isBronze ? 0.62 : 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matBaseStone = makeMat('mat_queen_base_stone', 'stone_mineral', {
        color: pal.baseStone,
        roughness: 0.90,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_queen_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_queen_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.32,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matCloth = makeMat('mat_queen_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_queen_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_queen_statue) matByName.mat_queen_statue.color.set(p.statue);
        if (matByName.mat_queen_base_stone) matByName.mat_queen_base_stone.color.set(p.baseStone);
        if (matByName.mat_queen_gold) matByName.mat_queen_gold.color.set(p.gold);
        if (matByName.mat_queen_bronze) matByName.mat_queen_bronze.color.set(p.bronze);
        if (matByName.mat_queen_cloth) matByName.mat_queen_cloth.color.set(p.cloth);
        if (matByName.mat_queen_glow) {
            matByName.mat_queen_glow.color.set(g);
            setDayEmissive(matByName.mat_queen_glow, g, 0.30);
            setNightEmissive(matByName.mat_queen_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Arena Plinth & Relief Pedestal ----
    const plinth = markNamedPart(makeMesh(
        'arena_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45)),
        matBaseStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2Y = L.plinthH - 0.02 * S;
    const tier2 = markNamedPart(makeMesh(
        'arena_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.07 * S, 2, 2.45, 0.96)),
        matStatue
    ));
    tier2.position.set(0, tier2Y + L.tier2H * 0.5, 0);
    animGroup.add(tier2);

    const tier2Trim = makeMesh(
        'arena_tier2_gold_trim',
        makeRoundedBox(L.tier2W - 0.14 * S, 0.09 * S, L.tier2W - 0.14 * S, 0.025 * S, 1, 2.5),
        matGold
    );
    tier2Trim.position.set(0, tier2Y + L.tier2H + 0.015 * S, 0);
    animGroup.add(tier2Trim);

    const pedBaseY = tier2Y + L.tier2H + 0.02 * S;
    const pedestal = markNamedPart(makeMesh(
        'arena_pedestal_die',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.06 * S, 2, 2.5, 0.94)),
        matStatue
    ));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, L.pedH + 0.04 * S, 0.34 * S, 0.04 * S, 1, 2.5, 0.94));
    const pilCapGeo = makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matBaseStone);
            pil.position.set(sx * (L.pedW * 0.47), pedBaseY + L.pedH * 0.5, sz * (L.pedW * 0.47));
            animGroup.add(pil);
            const cap = makeMesh(`pedestal_pilaster_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilCapGeo, matGold);
            cap.position.set(sx * (L.pedW * 0.45), pedBaseY + L.pedH - 0.04 * S, sz * (L.pedW * 0.45));
            animGroup.add(cap);
        }
    }
    pilGeo.dispose();
    pilCapGeo.dispose();

    const reliefFront = markNamedPart(makeMesh(
        'pedestal_relief_front',
        makeRecessedPanel(1.48 * S, L.pedH * 0.66, 0.20 * S, 0.14 * S, 0.10 * S, 0.02 * S),
        matBronze
    ));
    reliefFront.position.set(0, pedBaseY + L.pedH * 0.5, L.pedW * 0.5 + 0.02 * S);
    animGroup.add(reliefFront);

    const plaqueMat = makeCanvasDecal('mat_queen_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, h * 0.24, Math.PI * 0.18, Math.PI * 0.82);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 48px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('REGINA', w * 0.5, h * 0.34, w - 96);
        ctx2d.font = 'bold 34px serif';
        ctx2d.fillStyle = '#EFE8DC';
        ctx2d.fillText('ARENAE', w * 0.5, h * 0.68, w - 110);
    }, { width: 512, height: 320, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('pedestal_plaque_decal', reliefFront, plaqueMat, [1.14 * S, L.pedH * 0.46], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const reliefBack = makeMesh(
        'pedestal_relief_back',
        makeRecessedPanel(1.38 * S, L.pedH * 0.62, 0.20 * S, 0.14 * S, 0.10 * S, 0.02 * S),
        matBronze
    );
    reliefBack.position.set(0, pedBaseY + L.pedH * 0.5, -(L.pedW * 0.5 + 0.02 * S));
    reliefBack.rotation.y = Math.PI;
    animGroup.add(reliefBack);

    const crestBackMat = makeCanvasDecal('mat_queen_back_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#262B34', primaryColor: pal.gold, accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('pedestal_back_crest_decal', reliefBack, crestBackMat, [0.96 * S, 0.96 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const sideReliefGeo = makeRecessedPanel(0.18 * S, L.pedH * 0.56, 1.24 * S, 0.12 * S, 0.08 * S, 0.02 * S, { upAxis: '+x' });
    const sideReliefGeoL = makeRecessedPanel(0.18 * S, L.pedH * 0.56, 1.24 * S, 0.12 * S, 0.08 * S, 0.02 * S, { upAxis: '-x' });
    const sideRelL = makeMesh('pedestal_relief_l', sideReliefGeo, matBronze);
    sideRelL.position.set(L.pedW * 0.5 + 0.02 * S, pedBaseY + L.pedH * 0.5, 0);
    const sideRelR = makeMesh('pedestal_relief_r', sideReliefGeoL, matBronze);
    sideRelR.position.set(-(L.pedW * 0.5 + 0.02 * S), pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(sideRelL, sideRelR);
    sideReliefGeo.dispose();
    sideReliefGeoL.dispose();

    const corniceY = pedBaseY + L.pedH - 0.02 * S;
    const cornice = markNamedPart(makeMesh(
        'pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.05 * S, 2, 2.5, 1.06)),
        matStatue
    ));
    cornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const padY = corniceY + L.corniceH - 0.015 * S;
    const statuePad = markNamedPart(makeMesh(
        'statue_plinth_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padW, 0.04 * S, 2, 2.45, 0.92)),
        matBaseStone
    ));
    statuePad.position.set(0, padY + L.padH * 0.5, 0);
    animGroup.add(statuePad);

    // ---- 2. Sculpted Vinyl-Chibi Arena Queen Statue ----
    const statueBaseY = padY + L.padH - 0.02 * S;

    const skirtGeo = makeLatheProfile([
        [0, 0],
        [0.62 * S, 0],
        [0.64 * S, 0.08 * S],
        [0.54 * S, 0.24 * S],
        [0.44 * S, L.skirtH * 0.45],
        [0.37 * S, L.skirtH * 0.78],
        [0.32 * S, L.skirtH],
        [0, L.skirtH]
    ], 18, [1.06, 1.0, 0.92]);
    const skirtMesh = markNamedPart(makeMesh('queen_chiton_skirt', skirtGeo, matStatue));
    skirtMesh.position.set(0, statueBaseY, 0);
    animGroup.add(skirtMesh);

    const hemTrimGeo = makeLatheProfile([
        [0, 0],
        [0.65 * S, 0],
        [0.66 * S, 0.09 * S],
        [0.60 * S, 0.12 * S],
        [0, 0.12 * S]
    ], 18, [1.06, 1.0, 0.92]);
    const hemTrim = makeMesh('queen_skirt_gold_hem', hemTrimGeo, matGold);
    hemTrim.position.set(0, statueBaseY + 0.01 * S, 0);
    animGroup.add(hemTrim);

    const pleatGeo = makeRoundedBox(0.11 * S, L.skirtH * 0.86, 0.12 * S, 0.03 * S, 1, 2.4, 0.78);
    for (let pi = 0; pi < 6; pi++) {
        const ang = (pi / 6) * Math.PI * 2 + Math.PI / 6;
        const rPleat = 0.43 * S;
        const pl = makeMesh(`queen_skirt_pleat_${pi + 1}`, pleatGeo, matStatue);
        pl.position.set(Math.sin(ang) * rPleat * 1.04, statueBaseY + L.skirtH * 0.46, Math.cos(ang) * rPleat * 0.90);
        pl.rotation.y = ang;
        animGroup.add(pl);
    }
    pleatGeo.dispose();

    const waistY = statueBaseY + L.skirtH - 0.05 * S;
    const beltGeo = makeLatheProfile([
        [0, 0],
        [0.37 * S, 0],
        [0.40 * S, 0.08 * S],
        [0.37 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 16, [1.08, 1.0, 0.94]);
    const beltMesh = markNamedPart(makeMesh('queen_waist_girdle', beltGeo, matGold));
    beltMesh.position.set(0, waistY - 0.02 * S, 0);
    animGroup.add(beltMesh);

    const frontSashGeo = makeSubdividedSheet(0.30 * S, L.skirtH * 0.74, 0.045 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.15,
        slopeZ: 0.14 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const frontSash = makeMesh('queen_front_sash', frontSashGeo, matCloth);
    frontSash.position.set(0, waistY + 0.02 * S, 0.34 * S);
    animGroup.add(frontSash);

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: 1.02,
        chestRx: 0.40 * S,
        chestRz: 0.30 * S,
        waistTuck: 0.74,
        hipFlare: 0.96
    });
    const torsoMesh = markNamedPart(makeMesh('queen_marble_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 16 }), matStatue));
    torsoMesh.position.set(0, waistY + 0.02 * S, 0);
    animGroup.add(torsoMesh);

    const cuirassFront = markNamedPart(makeMesh(
        'queen_gold_cuirass',
        makeCurvedPatch(0.64 * S, 0.56 * S, 0.06 * S, 0.22 * S, 0.08 * S, { segX: 8, segY: 6, oval: 0.65 }),
        matGold
    ));
    cuirassFront.position.set(0, waistY + L.torsoH * 0.56, 0.28 * S);
    animGroup.add(cuirassFront);

    const cuirassBack = makeMesh(
        'queen_gold_backplate',
        makeCurvedPatch(0.58 * S, 0.50 * S, 0.055 * S, 0.20 * S, 0.06 * S, { segX: 8, segY: 6, oval: 0.65 }),
        matGold
    );
    cuirassBack.position.set(0, waistY + L.torsoH * 0.58, -0.25 * S);
    cuirassBack.rotation.y = Math.PI;
    animGroup.add(cuirassBack);

    const shoulderY = waistY + L.torsoH * 0.84;
    const pauldronGeo = makeCurvedPatch(0.32 * S, 0.24 * S, 0.05 * S, 0.14 * S, 0.10 * S, { segX: 6, segY: 5, oval: 0.8 });
    for (const sgn of [-1, 1]) {
        const pauld = makeMesh(`queen_pauldron_${sgn > 0 ? 'l' : 'r'}`, pauldronGeo, matGold);
        pauld.position.set(sgn * 0.44 * S, shoulderY + 0.03 * S, 0.02 * S);
        pauld.rotation.set(0.12, sgn * Math.PI * 0.5, -sgn * 0.42);
        animGroup.add(pauld);
    }
    pauldronGeo.dispose();

    const neckY = waistY + L.torsoH - 0.04 * S;
    const neckGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.14 * S, 0.14 * S],
        [0.16 * S, 0.26 * S],
        [0, 0.26 * S]
    ], 12);
    const neckMesh = makeMesh('queen_neck', neckGeo, matStatue);
    neckMesh.position.set(0, neckY, 0);
    animGroup.add(neckMesh);

    const headCenterY = neckY + 0.20 * S + L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('queen_vinyl_head', makeVinylHead(L.headH, 20), matStatue));
    headMesh.position.set(0, headCenterY, 0.02 * S);
    animGroup.add(headMesh);

    const noseMesh = makeMesh('queen_sculpted_nose', makeRoundedBox(0.065 * S, 0.11 * S, 0.08 * S, 0.02 * S, 1, 2.4), matStatue);
    noseMesh.position.set(0, headCenterY - 0.03 * S, 0.39 * S);
    animGroup.add(noseMesh);

    const browGeo = makeRoundedBox(0.13 * S, 0.035 * S, 0.05 * S, 0.012 * S, 1, 2.4);
    const eyeGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.55 });
    for (const sgn of [-1, 1]) {
        const brow = makeMesh(`queen_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matStatue);
        brow.position.set(sgn * 0.13 * S, headCenterY + 0.08 * S, 0.36 * S);
        brow.rotation.z = -sgn * 0.10;
        const eye = makeMesh(`queen_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGold);
        eye.position.set(sgn * 0.13 * S, headCenterY + 0.01 * S, 0.365 * S);
        animGroup.add(brow, eye);
    }
    browGeo.dispose();
    eyeGeo.dispose();

    const hairCap = markNamedPart(makeMesh(
        'queen_hair_cap',
        makeHairCap(L.headH, { crownExpand: 1.07, sideExpand: 1.08, backExpand: 1.12, frontCutRatio: 0.24, backCutRatio: -0.35 }),
        matStatue
    ));
    hairCap.position.set(0, headCenterY, 0.02 * S);
    animGroup.add(hairCap);

    const hairBun = markNamedPart(makeMesh(
        'queen_hair_chignon',
        makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 10, amp: 0.07, scaleX: 1.12, scaleY: 0.94, scaleZ: 0.92 }),
        matStatue
    ));
    hairBun.position.set(0, headCenterY + 0.04 * S, -0.38 * S);
    animGroup.add(hairBun);

    const bunBand = makeMesh(
        'queen_chignon_band',
        makeLatheProfile([[0, 0], [0.22 * S, 0], [0.24 * S, 0.05 * S], [0.22 * S, 0.10 * S], [0, 0.10 * S]], 14),
        matGold
    );
    bunBand.position.set(0, headCenterY + 0.04 * S, -0.30 * S);
    bunBand.rotation.x = Math.PI * 0.5;
    animGroup.add(bunBand);

    const crownY = headCenterY + L.headH * 0.34;
    const diademBand = markNamedPart(makeMesh(
        'queen_crown_band',
        makeLatheProfile([
            [0, 0],
            [L.rCrown, 0],
            [L.rCrown * 1.06, 0.07 * S],
            [L.rCrown * 1.02, 0.15 * S],
            [0, 0.15 * S]
        ], 18, [1.02, 1.0, 1.06]),
        matGold
    ));
    diademBand.position.set(0, crownY, 0.01 * S);
    animGroup.add(diademBand);

    const rayGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.32 * S, 0.08 * S, 0.045 * S, 0.03 * S, 0.72));
    for (let ci = -2; ci <= 2; ci++) {
        const ang = ci * 0.44;
        const rayScale = ci === 0 ? 1.28 : (Math.abs(ci) === 1 ? 1.04 : 0.82);
        const ray = makeMesh(`queen_crown_ray_${ci + 3}`, rayGeo, matGold);
        ray.scale.set(1, rayScale, 1);
        ray.position.set(Math.sin(ang) * L.rCrown * 0.94, crownY + 0.09 * S, Math.cos(ang) * L.rCrown * 0.96 + 0.01 * S);
        ray.rotation.set(0.18 * Math.cos(ang), ang, -0.18 * Math.sin(ang));
        animGroup.add(ray);
    }
    rayGeo.dispose();

    const crownGem = makeMesh('queen_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.065 * S, 0)), matGlow, false);
    crownGem.position.set(0, crownY + 0.12 * S, L.rCrown * 1.05 + 0.01 * S);
    animGroup.add(crownGem);

    // ---- 3. Heroic Arms, Scepter & Domed Arena Shield ----
    const rightArmPts = [
        [-0.36 * S, shoulderY, 0.02 * S],
        [-0.68 * S, shoulderY + 0.08 * S, 0.18 * S],
        [-0.84 * S, shoulderY + 0.46 * S, 0.34 * S]
    ];
    const rightArm = markNamedPart(makeMesh(
        'queen_arm_right',
        makeTaperedTube(rightArmPts, [0.13 * S, 0.11 * S, 0.095 * S], 14, 10),
        matStatue
    ));
    animGroup.add(rightArm);

    const rightHand = makeMesh('queen_hand_right', makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matStatue);
    rightHand.position.set(-0.84 * S, shoulderY + 0.48 * S, 0.34 * S);
    animGroup.add(rightHand);

    const scepterX = -0.86 * S;
    const scepterZ = 0.36 * S;
    const scepterBotY = statueBaseY + 0.02 * S;
    const scepterTopY = crownY + 0.62 * S;
    const scepterShaft = markNamedPart(makeMesh(
        'queen_victory_scepter',
        makeLatheProfile([
            [0, scepterBotY],
            [0.055 * S, scepterBotY],
            [0.042 * S, scepterBotY + 0.16 * S],
            [0.036 * S, scepterTopY - 0.24 * S],
            [0.085 * S, scepterTopY - 0.14 * S],
            [0.055 * S, scepterTopY],
            [0, scepterTopY]
        ], 12),
        matGold
    ));
    scepterShaft.position.set(scepterX, 0, scepterZ);
    animGroup.add(scepterShaft);

    const scepterOrb = markNamedPart(makeMesh(
        'queen_scepter_orb',
        makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1)),
        matGlow,
        false
    ));
    scepterOrb.position.set(scepterX, scepterTopY + L.rOrb * 0.92, scepterZ);
    animGroup.add(scepterOrb);

    const scepterWingGeo = makeDiamondBlade(0.32 * S, 0.09 * S, 0.05 * S, 0.03 * S, 0.68);
    for (const sx of [-1, 1]) {
        const wing = makeMesh(`scepter_finial_wing_${sx > 0 ? 'l' : 'r'}`, scepterWingGeo, matGold);
        wing.position.set(scepterX + sx * 0.08 * S, scepterTopY - 0.04 * S, scepterZ);
        wing.rotation.z = -sx * 0.68;
        animGroup.add(wing);
    }
    scepterWingGeo.dispose();

    const leftArmPts = [
        [0.36 * S, shoulderY, 0.02 * S],
        [0.64 * S, shoulderY - 0.24 * S, 0.14 * S],
        [0.74 * S, waistY + 0.06 * S, 0.30 * S]
    ];
    const leftArm = markNamedPart(makeMesh(
        'queen_arm_left',
        makeTaperedTube(leftArmPts, [0.13 * S, 0.11 * S, 0.095 * S], 14, 10),
        matStatue
    ));
    animGroup.add(leftArm);

    const leftHand = makeMesh('queen_hand_left', makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matStatue);
    leftHand.position.set(0.74 * S, waistY + 0.04 * S, 0.30 * S);
    animGroup.add(leftHand);

    const shieldCenterY = statueBaseY + L.rShield + 0.08 * S;
    const shieldX = 0.78 * S;
    const shieldZ = 0.34 * S;
    const shieldBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rShield, 0],
        [L.rShield, 0.055 * S],
        [L.rShield * 0.72, 0.13 * S],
        [0.14 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 20);
    shieldBodyGeo.rotateX(Math.PI * 0.5);
    const shieldMesh = markNamedPart(makeMesh('queen_arena_shield', shieldBodyGeo, matBronze));
    shieldMesh.position.set(shieldX, shieldCenterY, shieldZ);
    shieldMesh.rotation.y = 0.36;
    animGroup.add(shieldMesh);

    const shieldRimGeo = makeLatheProfile([
        [0, 0],
        [L.rShield * 1.03, 0],
        [L.rShield * 1.04, 0.07 * S],
        [L.rShield * 0.91, 0.07 * S],
        [0, 0.07 * S]
    ], 20);
    shieldRimGeo.rotateX(Math.PI * 0.5);
    const shieldRim = makeMesh('queen_shield_gold_rim', shieldRimGeo, matGold);
    shieldRim.position.set(shieldX, shieldCenterY, shieldZ - 0.008 * S);
    shieldRim.rotation.y = 0.36;
    animGroup.add(shieldRim);

    const shieldBoss = makeMesh('queen_shield_boss', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleZ: 0.65 }), matGold);
    shieldBoss.position.set(shieldX + Math.sin(0.36) * 0.16 * S, shieldCenterY, shieldZ + Math.cos(0.36) * 0.16 * S);
    animGroup.add(shieldBoss);

    const shieldCrestMat = makeCanvasDecal('mat_queen_shield_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.bronze;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 10;
        for (let ri = 0; ri < 8; ri++) {
            const a = (ri / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('queen_shield_emblem_decal', shieldMesh, shieldCrestMat, [L.rShield * 1.42, L.rShield * 1.42], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 4. Flowing Imperial Cape (Back-3/4 Silhouette Anchor) ----
    const capeGeo = makeSubdividedSheet(0.88 * S, L.skirtH + L.torsoH * 0.72, 0.055 * S, {
        segX: 8, segY: 12, topWidthRatio: 0.78, bottomWidthRatio: 1.42,
        slopeZ: -0.44 * S, wrapCurvX: 0.55, pleatAmp: 0.042 * S, pleatCount: 4, centered: false
    });
    const capeMesh = markNamedPart(makeMesh('queen_imperial_cape', capeGeo, matCloth));
    capeMesh.position.set(0, shoulderY + 0.04 * S, -0.26 * S);
    animGroup.add(capeMesh);

    const claspGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.55 });
    for (const sgn of [-1, 1]) {
        const clasp = makeMesh(`queen_cape_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matGold);
        clasp.position.set(sgn * 0.30 * S, shoulderY + 0.04 * S, 0.20 * S);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // ---- 5. Optional Twin Arena Braziers & Asymmetric Victory Banner ----
    if (hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.34 * S, 0.14 * S],
            [0.36 * S, 0.24 * S],
            [0.26 * S, 0.24 * S],
            [0, 0.12 * S]
        ], 14);
        const flameGeo = makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85 }));
        const brazierBaseGeo = makeRoundedBox(0.56 * S, 0.24 * S, 0.56 * S, 0.05 * S, 1, 2.4);

        for (const [bi, bxRatio] of [[1, -0.78], [2, 0.78]]) {
            const bBase = makeMesh(`arena_brazier_base_${bi}`, brazierBaseGeo, matBaseStone);
            placeOnPlinth(bBase, plinth, { xRatio: bxRatio, zRatio: 0.76, margin: 0.20 * S, embed: 0.03 * S });
            animGroup.add(bBase);

            const bx = bBase.position.x;
            const bz = bBase.position.z;
            const bTopY = bBase.position.y + 0.11 * S;
            const bowlY = bTopY + 0.58 * S;

            for (let li = 0; li < 3; li++) {
                const a = (li / 3) * Math.PI * 2 + Math.PI / 6;
                makeStrutBetween(
                    `brazier_leg_${bi}_${li + 1}`,
                    [bx + Math.cos(a) * 0.20 * S, bTopY, bz + Math.sin(a) * 0.20 * S],
                    [bx + Math.cos(a) * 0.16 * S, bowlY + 0.04 * S, bz + Math.sin(a) * 0.16 * S],
                    0.032 * S, matBronze, { parent: animGroup, embed: 0.025 * S }
                );
            }
            const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${bi}`, bowlGeo, matGold));
            bowl.position.set(bx, bowlY, bz);
            animGroup.add(bowl);

            const flame = makeMesh(`arena_brazier_flame_${bi}`, flameGeo, matGlow, false);
            flame.position.set(bx, bowlY + 0.30 * S, bz);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        flameGeo.dispose();
        brazierBaseGeo.dispose();

        // Hero Asymmetry: Rear-Left Victory Standard
        const bannerStand = makeMesh('arena_banner_base', makeRoundedBox(0.54 * S, 0.26 * S, 0.54 * S, 0.05 * S, 1, 2.4), matBaseStone);
        placeOnPlinth(bannerStand, plinth, { xRatio: 0.78, zRatio: -0.76, margin: 0.20 * S, embed: 0.03 * S });
        animGroup.add(bannerStand);

        const poleX = bannerStand.position.x;
        const poleZ = bannerStand.position.z;
        const poleBotY = bannerStand.position.y + 0.06 * S;
        const poleTopY = pedBaseY + L.pedH + 2.35 * S;
        makeStrutBetween('arena_banner_pole', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], 0.042 * S, matBronze, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('arena_banner_crossbar', [poleX - 0.44 * S, poleTopY - 0.24 * S, poleZ], [poleX + 0.44 * S, poleTopY - 0.24 * S, poleZ], 0.028 * S, matGold, { parent: animGroup, embed: 0.02 * S });

        const bannerTip = makeMesh('arena_banner_finial', bakeConvexEdgeHighlight(makeDiamondBlade(0.32 * S, 0.085 * S, 0.05 * S, 0.03 * S, 0.70)), matGold);
        bannerTip.position.set(poleX, poleTopY - 0.02 * S, poleZ);
        animGroup.add(bannerTip);

        const flagGeo = makeSubdividedSheet(0.76 * S, 1.55 * S, 0.032 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
            slopeZ: 0.08 * S, pleatAmp: 0.026 * S, pleatCount: 3, centered: false
        });
        const flagMesh = markNamedPart(makeMesh('arena_victory_banner', flagGeo, matCloth));
        flagMesh.position.set(poleX, poleTopY - 0.26 * S, poleZ + 0.03 * S);
        animGroup.add(flagMesh);
    }

    const crownTopY = crownY + 0.46 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crownTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_arena_queen_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}