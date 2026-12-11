// Asset: arena_stone_obelisk | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental Greco-Roman arena stone obelisk with stepped plinth, recessed rune tablets, bronze acroteria, braziers & victory banner.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center | Forward: +Z

export const meta = {
    id: 'arena_stone_obelisk',
    name: 'Arena Stone Obelisk',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'obelisk', 'stone', 'monument', 'greco_roman', 'gladiator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_bronze', options: ['travertine_bronze', 'imperial_marble', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        obeliskHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.4, max: 6.8, step: 0.6 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasCrownRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Arena Obelisk',
            values: { colorway: 'travertine_bronze', accentColor: '', obeliskHeight: 5.6, hasBraziersAndBanner: true, hasCrownRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Stone Pillar',
            values: { colorway: 'travertine_bronze', accentColor: '', obeliskHeight: 4.4, hasBraziersAndBanner: false, hasCrownRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Colosseum Spire',
            values: { colorway: 'imperial_marble', accentColor: '', obeliskHeight: 6.8, hasBraziersAndBanner: true, hasCrownRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Night Obelisk',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', obeliskHeight: 6.2, hasBraziersAndBanner: true, hasCrownRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Marble Monolith',
            values: { colorway: 'imperial_marble', accentColor: '#00E5FF', obeliskHeight: 5.0, hasBraziersAndBanner: false, hasCrownRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['greco_roman_arena_gate', 'gladiator_weapon_rack', 'roman_marble_column', 'arena_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_bronze', 'imperial_marble', 'obsidian_gold'], 'travertine_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const obeliskHeight = clamp(options.obeliskHeight, 4.4, 6.8, 5.6);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const hasCrownRing = options.hasCrownRing !== undefined ? Boolean(options.hasCrownRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, obeliskHeight, hasBraziersAndBanner, hasCrownRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_bronze: { stone: '#C9B99B', stoneDark: '#8A7D6A', plinth: '#7B7770', bronze: '#C89242', iron: '#3A404A', cloth: '#B8343E', glow: '#FF9E2C' },
        imperial_marble: { stone: '#E6E1D6', stoneDark: '#9A968E', plinth: '#7D828C', bronze: '#D6A648', iron: '#3E4652', cloth: '#2B5EA8', glow: '#FFBE42' },
        obsidian_gold: { stone: '#4B505C', stoneDark: '#323640', plinth: '#2A2E36', bronze: '#DDA944', iron: '#252930', cloth: '#9E2A44', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH1 = 0.28 * S;
    const plinthH2 = 0.22 * S;
    const dadoH = 0.96 * S;
    const corniceH = 0.22 * S;
    const pyrH = 0.72 * S;
    const baseStackH = plinthH1 + plinthH2 + dadoH + corniceH;
    const shaftH = Math.max(2.1 * S, obeliskHeight * S - baseStackH - pyrH);

    const L = strictLayout({
        S,
        plinthW1: 2.76 * S, plinthH1, plinthD1: 2.76 * S,
        plinthW2: 2.22 * S, plinthH2, plinthD2: 2.22 * S,
        dadoW: 1.56 * S, dadoH, dadoD: 1.56 * S, dadoTaper: 0.90,
        corniceW: 1.66 * S, corniceH, corniceD: 1.66 * S,
        shaftW: 1.06 * S, shaftH, shaftD: 1.06 * S, shaftTaper: 0.62,
        pyrH,
        yPlinth2: plinthH1 - 0.02 * S,
        yDado: plinthH1 + plinthH2 - 0.04 * S,
        yCornice: plinthH1 + plinthH2 + dadoH - 0.06 * S,
        yShaft: plinthH1 + plinthH2 + dadoH + corniceH - 0.08 * S,
        yPyr: plinthH1 + plinthH2 + dadoH + corniceH + shaftH - 0.10 * S,
        hasBraziersAndBanner,
        hasCrownRing
    });

    const smooth = clamp(roleProfile?.smoothness, 2.25, 2.55, 2.40);
    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_obelisk_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.84, metalness: 0.04, weathering: 'subtle' });
    const matPlinth = makeMat('mat_obelisk_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matBronze = makeMat('mat_obelisk_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_obelisk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matCloth = makeMat('mat_obelisk_banner', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_obelisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_stone_dark) matByName.mat_obelisk_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_obelisk_plinth) matByName.mat_obelisk_plinth.color.set(p.plinth);
        if (matByName.mat_obelisk_bronze) matByName.mat_obelisk_bronze.color.set(p.bronze);
        if (matByName.mat_obelisk_iron) matByName.mat_obelisk_iron.color.set(p.iron);
        if (matByName.mat_obelisk_banner) matByName.mat_obelisk_banner.color.set(p.cloth);
        if (matByName.mat_obelisk_glow) {
            matByName.mat_obelisk_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_glow, g, 0.24);
            setNightEmissive(matByName.mat_obelisk_glow, g, 1.55);
        }
    });

    // Primary architectural stack
    const plinthBase = markNamedPart(makeMesh('obelisk_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.06 * S, 2, smooth)), matPlinth));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthMid = markNamedPart(makeMesh('obelisk_plinth_mid', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.05 * S, 2, smooth)), matStoneDark));
    plinthMid.position.set(0, L.yPlinth2 + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthMid);

    const dadoMesh = markNamedPart(makeMesh('obelisk_pedestal_dado', bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.05 * S, 2, smooth, L.dadoTaper)), matStone));
    dadoMesh.position.set(0, L.yDado + L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const corniceMesh = markNamedPart(makeMesh('obelisk_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.045 * S, 2, smooth, 1.05)), matStoneDark));
    corniceMesh.position.set(0, L.yCornice + L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const shaftMesh = markNamedPart(makeMesh('obelisk_shaft_main', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.045 * S, 2, smooth, L.shaftTaper)), matStone));
    shaftMesh.position.set(0, L.yShaft + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const topHalfW = L.shaftW * L.shaftTaper * 0.5;
    const rPyrBase = topHalfW * Math.SQRT2 * 0.96;
    const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [rPyrBase, 0], [rPyrBase * 0.92, 0.06 * S], [rPyrBase * 0.06, L.pyrH - 0.03 * S], [0, L.pyrH]
    ], 4)));
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', pyrGeo, matBronze));
    pyramidion.position.set(0, L.yPyr, 0);
    pyramidion.rotation.y = Math.PI * 0.25;
    animGroup.add(pyramidion);

    // Secondary relief: pedestal corner quoins & bronze shaft-base feet
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.dadoH * 0.88, 0.24 * S, 0.03 * S, 2, 2.5, 0.92));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.26 * S, 0.035 * S, 2, 2.4, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const quoin = makeMesh(`pedestal_quoin_${tag}`, quoinGeo, matStoneDark);
            quoin.position.set(sx * (L.dadoW * 0.45), L.yDado + L.dadoH * 0.48, sz * (L.dadoD * 0.45));
            animGroup.add(quoin);

            const foot = makeMesh(`shaft_foot_${tag}`, footGeo, matBronze);
            foot.position.set(sx * (L.shaftW * 0.44), L.yShaft + 0.08 * S, sz * (L.shaftD * 0.44));
            animGroup.add(foot);
        }
    }
    quoinGeo.dispose();
    footGeo.dispose();

    // Pedestal recessed relief plaques on all 4 sides + 512px front & back arena motifs
    const dadoSlope = Math.atan2(L.dadoW * 0.5 * (1 - L.dadoTaper), L.dadoH);
    const plaqueW = L.dadoW * 0.58;
    const plaqueH = L.dadoH * 0.62;
    const plaqueD = 0.14 * S;
    const plaqueRecess = 0.07 * S;
    const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.065 * S, plaqueRecess, 0.015 * S);
    const plaqueCenterY = L.yDado + L.dadoH * 0.50;
    const dadoHalfAtPlaque = L.dadoW * 0.5 * (1 - (1 - L.dadoTaper) * 0.50);
    const plaqueRadial = dadoHalfAtPlaque + plaqueRecess * 0.5 + 0.018 * S;

    const plaques = {};
    for (const [key, rx, rz, ry] of [
        ['f', 0, plaqueRadial, 0],
        ['b', 0, -plaqueRadial, Math.PI],
        ['l', plaqueRadial, 0, Math.PI * 0.5],
        ['r', -plaqueRadial, 0, -Math.PI * 0.5]
    ]) {
        const pm = makeMesh(`pedestal_plaque_${key}`, plaqueGeo, matStoneDark);
        pm.position.set(rx, plaqueCenterY, rz);
        pm.rotation.set(0, ry, 0);
        pm.rotateX(-dadoSlope);
        animGroup.add(pm);
        plaques[key] = pm;
    }
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_arena_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: pal.cloth });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPQR', w * 0.5, h * 0.82, w * 0.64);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });

    mountSurfaceDecal('obelisk_front_crest', plaques.f, crestMat, [plaqueW * 0.72, plaqueH * 0.72], { face: '+z', insideRecess: true, recessDepth: plaqueRecess, surfaceOffset: 0.008 * S, parent: animGroup });
    mountSurfaceDecal('obelisk_back_crest', plaques.b, crestMat, [plaqueW * 0.72, plaqueH * 0.72], { face: '+z', insideRecess: true, recessDepth: plaqueRecess, surfaceOffset: 0.008 * S, parent: animGroup });

    // Stepped stone collar bands encircling the tapered shaft
    const evalShaftHalfW = (yWorld) => {
        const u = clamp((yWorld - L.yShaft) / L.shaftH, 0, 1, 0);
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * u);
    };
    for (const [ci, frac] of [[1, 0.26], [2, 0.64]]) {
        const cy = L.yShaft + L.shaftH * frac;
        const cw = evalShaftHalfW(cy) * 2 + 0.14 * S;
        const collar = makeMesh(`shaft_collar_${ci}`, bakeConvexEdgeHighlight(makeRoundedBox(cw, 0.16 * S, cw, 0.03 * S, 2, 2.5)), matStoneDark);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }

    // Recessed vertical rune tablets + emissive core strips on all 4 shaft faces
    const shaftSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const tabletY = L.yShaft + L.shaftH * 0.45;
    const tabletH = L.shaftH * 0.30;
    const tabletW = evalShaftHalfW(tabletY) * 0.72;
    const tabletD = 0.12 * S;
    const tabletRecess = 0.055 * S;
    const tabletHalfAtBot = evalShaftHalfW(tabletY - tabletH * 0.5);
    const tabletRadial = tabletHalfAtBot + tabletRecess * 0.5 + 0.015 * S;

    const tabletGeo = makeRecessedPanel(tabletW, tabletH, tabletD, 0.05 * S, tabletRecess, 0.012 * S);
    const runeCoreGeo = makeRoundedBox(tabletW * 0.28, tabletH * 0.68, 0.032 * S, 0.01 * S, 1, 2.5);
    for (const [key, rx, rz, ry] of [
        ['f', 0, tabletRadial, 0],
        ['b', 0, -tabletRadial, Math.PI],
        ['l', tabletRadial, 0, Math.PI * 0.5],
        ['r', -tabletRadial, 0, -Math.PI * 0.5]
    ]) {
        const tab = makeMesh(`obelisk_panel_${key}`, tabletGeo, matStoneDark);
        tab.position.set(rx, tabletY, rz);
        tab.rotation.set(0, ry, 0);
        tab.rotateX(-shaftSlope);
        animGroup.add(tab);

        const core = makeMesh(`shaft_rune_core_${key}`, runeCoreGeo, matGlow, false);
        const coreOut = tabletRadial + 0.008 * S;
        core.position.set(Math.sin(ry) * coreOut, tabletY, Math.cos(ry) * coreOut);
        core.rotation.set(0, ry, 0);
        core.rotateX(-shaftSlope);
        animGroup.add(core);
    }
    tabletGeo.dispose();
    runeCoreGeo.dispose();

    // Corner plinth bollards & weathered arena stone chips (clamped inside plinth footprint)
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, 0.28 * S, 0.04 * S, 2, 2.4, 0.84));
    const bollardOff = L.plinthW1 * 0.5 - 0.22 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matStoneDark);
            b.position.set(sx * bollardOff, L.plinthH1 + 0.13 * S, sz * bollardOff);
            animGroup.add(b);
        }
    }
    bollardGeo.dispose();

    const chipCoords = [
        [0.86 * S, 0.86 * S, 0.15 * S],
        [-0.92 * S, 0.78 * S, 0.12 * S],
        [0.82 * S, -0.88 * S, 0.14 * S],
        [-0.84 * S, -0.82 * S, 0.13 * S]
    ];
    for (let i = 0; i < chipCoords.length; i++) {
        const [cx, cz, cr] = chipCoords[i];
        const chipGeo = makeFaceted(makeSmoothBlob(cr, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.1, seed: 31 + i * 7 }));
        const chip = makeMesh(`arena_stone_chip_${i + 1}`, chipGeo, matStone);
        chip.position.set(cx, L.plinthH1 + cr * 0.34, cz);
        chip.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(chip);
    }

    // Structure Toggle 1: Bronze crown ring, corner acroteria scrolls, helical trim & sun-disc finial
    let apexTopY = L.yPyr + L.pyrH;
    if (L.hasCrownRing) {
        const crownW = L.shaftW * L.shaftTaper + 0.18 * S;
        const crownRing = markNamedPart(makeMesh('crown_collar_ring', bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.18 * S, crownW, 0.035 * S, 2, 2.5, 1.08)), matBronze));
        crownRing.position.set(0, L.yPyr - 0.04 * S, 0);
        animGroup.add(crownRing);

        const scrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.035 * S, 2, 2.4, 0.74));
        const scrollOff = crownW * 0.44;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sc = makeMesh(`crown_scroll_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, scrollGeo, matBronze);
                sc.position.set(sx * scrollOff, L.yPyr + 0.10 * S, sz * scrollOff);
                animGroup.add(sc);
            }
        }
        scrollGeo.dispose();

        const rHelixAtY = (yVal) => evalShaftHalfW(yVal) * 1.16;
        const helixGeo = wrapRibbonOnSurface(rHelixAtY, L.yShaft + L.shaftH * 0.68, L.yShaft + L.shaftH * 0.94, {
            turns: 1.5, samples: 36, thickness: 0.032 * S, width: 0.065 * S, embed: 0.014 * S, profile: 'strap'
        });
        const helixTrim = makeMesh('shaft_helix_trim', helixGeo, matBronze);
        animGroup.add(helixTrim);

        const finialStemGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.055 * S, 0.14 * S], [0.09 * S, 0.20 * S], [0.045 * S, 0.30 * S], [0, 0.30 * S]
        ], 10);
        const finialStem = makeMesh('apex_finial_stem', finialStemGeo, matBronze);
        finialStem.position.set(0, L.yPyr + L.pyrH - 0.05 * S, 0);
        animGroup.add(finialStem);

        const rFinial = 0.20 * S;
        const sunRing = markNamedPart(makeMesh('apex_finial_disc', new THREE.TorusGeometry(rFinial, 0.035 * S, 8, 18), matBronze));
        sunRing.position.set(0, L.yPyr + L.pyrH + 0.38 * S, 0);
        animGroup.add(sunRing);

        const sunOrb = makeMesh('apex_finial_orb', makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false);
        sunOrb.position.set(0, L.yPyr + L.pyrH + 0.38 * S, 0);
        animGroup.add(sunOrb);

        apexTopY = L.yPyr + L.pyrH + 0.62 * S;
    }

    // Structure Toggle 2: Twin front arena fire braziers + asymmetric gladiator victory banner
    if (L.hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.12 * S], [0.07 * S, 0.34 * S],
            [0.24 * S, 0.44 * S], [0.28 * S, 0.56 * S], [0.22 * S, 0.56 * S], [0.14 * S, 0.46 * S], [0, 0.45 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

        for (const [bi, xRatio] of [['l', 0.64], ['r', -0.64]]) {
            const bGroup = new THREE.Group();
            bGroup.name = `arena_brazier_${bi}`;
            const bowl = makeMesh(`brazier_bowl_${bi}`, bowlGeo, matIron);
            const ember = makeMesh(`brazier_ember_${bi}`, emberGeo, matGlow, false);
            ember.position.set(0, 0.51 * S, 0);
            bGroup.add(bowl, ember);
            placeOnPlinth(bGroup, plinthMid, { xRatio, zRatio: 0.66, margin: 0.06 * S, embed: 0.015 * S });
            animGroup.add(bGroup);
            addSocket(`vfx_emitter_${bi}`, animGroup, [bGroup.position.x, bGroup.position.y + 0.58 * S, bGroup.position.z], [0, 0, 0], { accepts: ['vfx_status'] });
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        // Asymmetric hero accent: Gladiator victory banner on the right (-X) flank
        const poleX = -(L.dadoW * 0.5 + 0.32 * S);
        const poleZ = -0.18 * S;
        const poleBotY = L.yPlinth2 + L.plinthH2 - 0.04 * S;
        const poleTopY = L.yShaft + L.shaftH * 0.44;
        makeStrutBetween('banner_pole', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], [0.042 * S, 0.032 * S], matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('banner_bracket_low', [-L.dadoW * 0.44, L.yDado + L.dadoH * 0.45, poleZ], [poleX, L.yDado + L.dadoH * 0.45, poleZ], 0.024 * S, matBronze, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_bracket_high', [-L.corniceW * 0.44, L.yCornice + L.corniceH * 0.5, poleZ], [poleX, L.yCornice + L.corniceH * 0.5, poleZ], 0.024 * S, matBronze, { parent: animGroup, embed: 0.03 * S });

        const crossW = 0.64 * S;
        makeStrutBetween('banner_crossbar', [poleX, poleTopY - 0.14 * S, poleZ - crossW * 0.5], [poleX, poleTopY - 0.14 * S, poleZ + crossW * 0.5], 0.022 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const spearGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.04 * S], [0.02 * S, 0.24 * S], [0, 0.28 * S]], 6);
        const spearFinial = makeMesh('banner_finial', spearGeo, matBronze);
        spearFinial.position.set(poleX, poleTopY - 0.02 * S, poleZ);
        animGroup.add(spearFinial);

        const bannerH = 1.18 * S;
        const bannerGeo = makeSubdividedSheet(crossW * 0.86, bannerH, 0.022 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.82,
            curveZ: 0.04 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('arena_victory_banner', bannerGeo, matCloth));
        bannerMesh.position.set(poleX - 0.03 * S, poleTopY - 0.16 * S, poleZ);
        bannerMesh.rotation.y = -Math.PI * 0.5;
        animGroup.add(bannerMesh);

        // Stepped front offering threshold
        const stepMesh = makeMesh('front_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matStone);
        stepMesh.position.set(0, 0.08 * S, L.plinthD1 * 0.5 + 0.16 * S);
        animGroup.add(stepMesh);
    }

    // Standard building/landmark sockets & analytical colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.plinthD1 * 0.5 + (L.hasBraziersAndBanner ? 0.36 * S : 0.16 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, plinthMid, dadoMesh, corniceMesh], { name: 'col_obelisk_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, pyramidion], { name: 'col_obelisk_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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