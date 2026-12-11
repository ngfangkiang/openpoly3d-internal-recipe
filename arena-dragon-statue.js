// Asset: arena_dragon_statue | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Monumental vinyl-chibi carved dragon statue on a stepped arena pedestal with spread wings,
// heraldic recessed plaque, asymmetric fallen tournament shield, and optional fire braziers & war banner.

export const meta = {
    id: 'arena_dragon_statue',
    name: 'Arena Dragon Statue',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['arena_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'dragon', 'arena', 'monument', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_granite', options: ['weathered_granite', 'obsidian_gold', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        wingSpanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasArenaBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Granite Arena Guardian',
            values: { colorway: 'weathered_granite', accentColor: '', pedestalHeight: 1.0, wingSpanRatio: 1.0, hasArenaBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Courtyard Wyrm Plinth',
            values: { colorway: 'weathered_granite', accentColor: '', pedestalHeight: 0.8, wingSpanRatio: 0.85, hasArenaBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Obsidian Colossus',
            values: { colorway: 'obsidian_gold', accentColor: '', pedestalHeight: 1.25, wingSpanRatio: 1.2, hasArenaBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Lit Arena Shrine',
            values: { colorway: 'obsidian_gold', accentColor: '#FF6B2B', pedestalHeight: 1.05, wingSpanRatio: 1.05, hasArenaBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Bronze Relic',
            values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', pedestalHeight: 0.9, wingSpanRatio: 1.15, hasArenaBraziers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_brazier_pillar', 'arena_iron_portcullis_gate', 'arena_champion_banner_stand', 'arena_stone_spectator_tier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, createCreatureTorsoSpec,
        makeCreatureHeadLoft, makeSculptedPawOrHoof, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_granite', 'obsidian_gold', 'verdigris_bronze'], 'weathered_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.8, 1.25, 1.0);
    const wingSpanRatio = clamp(options.wingSpanRatio, 0.85, 1.2, 1.0);
    const hasArenaBraziers = options.hasArenaBraziers !== undefined ? Boolean(options.hasArenaBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, wingSpanRatio, hasArenaBraziers, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_granite: {
            stone: '#8B929C', darkStone: '#535A66', dragon: '#747D8A',
            trim: '#D4A24C', iron: '#3A414A', banner: '#B8333E', glow: '#FF9E2C'
        },
        obsidian_gold: {
            stone: '#3D424F', darkStone: '#252932', dragon: '#2E3440',
            trim: '#E3B24C', iron: '#1E222A', banner: '#8C2332', glow: '#FF6B2B'
        },
        verdigris_bronze: {
            stone: '#9C9486', darkStone: '#5E584E', dragon: '#4A7C72',
            trim: '#C99546', iron: '#384245', banner: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.9 * S, plinthH: 0.34 * S, plinthD: 3.9 * S,
        tier2W: 3.16 * S, tier2H: 0.30 * S, tier2D: 3.16 * S,
        pedW: 2.28 * S, pedH: 1.48 * S * pedestalHeight, pedD: 2.28 * S,
        corniceW: 2.58 * S, corniceH: 0.24 * S, corniceD: 2.58 * S,
        cragH: 0.42 * S,
        dragonLen: 1.72 * S, chestRx: 0.46 * S, chestRy: 0.42 * S,
        wingSpan: 1.88 * S * wingSpanRatio,
        wingLift: 1.42 * S * wingSpanRatio,
        headLen: 0.86 * S, craniumW: 0.46 * S, craniumH: 0.40 * S,
        hasArenaBraziers: hasArenaBraziers ? 1 : 0
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_statue_stone_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.91, metalness: 0.03, weathering: 'subtle'
    });
    const matDragon = makeMat('mat_statue_dragon', 'stone_mineral', {
        color: pal.dragon, roughness: colorway === 'verdigris_bronze' ? 0.46 : 0.72,
        metalness: colorway === 'verdigris_bronze' ? 0.42 : 0.14,
        hdrMetalness: colorway === 'verdigris_bronze' ? 0.72 : 0.22,
        microKind: 'scales', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_statue_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBanner = makeMat('mat_statue_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.darkStone);
        if (matByName.mat_statue_dragon) {
            matByName.mat_statue_dragon.color.set(p.dragon);
            const isBronze = applied.colorway === 'verdigris_bronze';
            setBasePbr(matByName.mat_statue_dragon, {
                roughness: isBronze ? 0.46 : 0.72,
                metalness: isBronze ? 0.42 : 0.14,
                hdrMetalness: isBronze ? 0.72 : 0.22
            });
        }
        if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
        if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
        if (matByName.mat_statue_banner) matByName.mat_statue_banner.color.set(p.banner);
        if (matByName.mat_statue_glow) {
            matByName.mat_statue_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_glow, g, 0.32);
            setNightEmissive(matByName.mat_statue_glow, g, 1.65);
        }
    });

    const pedGroup = makeGroup('pedestal_assembly');
    animGroup.add(pedGroup);

    const plinth = markNamedPart(makeMesh('statue_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    pedGroup.add(plinth);

    const tier2Y = L.plinthH + L.tier2H * 0.5 - 0.02 * S;
    const tier2 = markNamedPart(makeMesh('statue_plinth_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.07 * S, 2, 2.45, 0.96), matStone));
    tier2.position.set(0, tier2Y, 0);
    pedGroup.add(tier2);

    const pedBaseY = L.plinthH + L.tier2H - 0.04 * S;
    const pedCol = markNamedPart(makeMesh('statue_pedestal_column', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.08 * S, 2, 2.5, 0.92)), matStone));
    pedCol.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    pedGroup.add(pedCol);

    const corniceBaseY = pedBaseY + L.pedH - 0.04 * S;
    const cornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.06 * S, 2, 2.5)), matDarkStone));
    cornice.position.set(0, corniceBaseY + L.corniceH * 0.5, 0);
    pedGroup.add(cornice);

    const trimBand = makeMesh('statue_cornice_trim', makeRoundedBox(L.corniceW + 0.08 * S, 0.08 * S, L.corniceD + 0.08 * S, 0.025 * S, 2, 2.5), matTrim);
    trimBand.position.set(0, corniceBaseY + 0.05 * S, 0);
    pedGroup.add(trimBand);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.pedH - 0.14 * S, 0.32 * S, 0.04 * S, 1, 2.5, 0.90));
    const capGeo = makeRoundedBox(0.38 * S, 0.12 * S, 0.38 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`statue_pilaster_${tag}`, pilGeo, matDarkStone);
            pil.position.set(sx * (L.pedW * 0.47), pedBaseY + L.pedH * 0.5 - 0.02 * S, sz * (L.pedD * 0.47));
            pedGroup.add(pil);
            const pCap = makeMesh(`statue_pilaster_cap_${tag}`, capGeo, matTrim);
            pCap.position.set(sx * (L.pedW * 0.47), pedBaseY + L.pedH - 0.10 * S, sz * (L.pedD * 0.47));
            pedGroup.add(pCap);
        }
    }
    pilGeo.dispose(); capGeo.dispose();

    const frontWallZ = L.pedD * 0.5 * (1 - 0.08 * 0.5);
    const frontRecess = markNamedPart(makeMesh('statue_front_recess', makeRecessedPanel(1.24 * S, 0.88 * S, 0.22 * S, 0.12 * S, 0.10 * S, 0.02 * S), matDarkStone));
    frontRecess.position.set(0, pedBaseY + L.pedH * 0.52, frontWallZ + 0.08 * S);
    pedGroup.add(frontRecess);

    const heraldryMat = makeCanvasDecal('mat_arena_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkStone, primaryColor: pal.trim, accentColor: pal.banner
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
    }, {
        width: 512, height: 384, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('statue_heraldic_plaque', frontRecess, heraldryMat, [0.92 * S, 0.60 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.010 * S, parent: pedGroup
    });

    const backRecess = makeMesh('statue_back_tablet', makeRecessedPanel(1.16 * S, 0.82 * S, 0.20 * S, 0.12 * S, 0.09 * S, 0.02 * S, { face: '-z' }), matDarkStone);
    backRecess.position.set(0, pedBaseY + L.pedH * 0.52, -(frontWallZ + 0.07 * S));
    pedGroup.add(backRecess);

    const sideFrameGeo = makeRecessedPanel(0.18 * S, 0.72 * S, 1.06 * S, 0.10 * S, 0.08 * S, 0.02 * S, { upAxis: '+x' });
    const sideFrameGeoL = makeRecessedPanel(0.18 * S, 0.72 * S, 1.06 * S, 0.10 * S, 0.08 * S, 0.02 * S, { upAxis: '-x' });
    const sideL = makeMesh('statue_side_relief_l', sideFrameGeo, matDarkStone);
    sideL.position.set(frontWallZ + 0.06 * S, pedBaseY + L.pedH * 0.52, 0);
    const sideR = makeMesh('statue_side_relief_r', sideFrameGeoL, matDarkStone);
    sideR.position.set(-(frontWallZ + 0.06 * S), pedBaseY + L.pedH * 0.52, 0);
    pedGroup.add(sideL, sideR);
    sideFrameGeo.dispose(); sideFrameGeoL.dispose();

    const deckY = corniceBaseY + L.corniceH - 0.02 * S;
    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, -0.05 * S], r: [0.88 * S, 0.34 * S, 0.84 * S] },
        { op: 'add', pos: [0.42 * S, 0.20 * S, 0.36 * S], r: [0.46 * S, 0.28 * S, 0.44 * S] },
        { op: 'add', pos: [-0.46 * S, 0.18 * S, 0.30 * S], r: [0.44 * S, 0.26 * S, 0.42 * S] },
        { op: 'add', pos: [0.08 * S, 0.32 * S, -0.28 * S], r: [0.56 * S, 0.36 * S, 0.48 * S] }
    ], { resolution: 20, blend: 0.22 * S, noiseAmp: 0.03 * S, seed: 42 })));
    const cragMesh = markNamedPart(makeMesh('statue_crag_perch', cragGeo, matDarkStone));
    cragMesh.position.set(0, deckY + 0.02 * S, 0);
    pedGroup.add(cragMesh);
    cragGeo.dispose();

    const dragonGroup = makeGroup('dragon_sculpture_group');
    animGroup.add(dragonGroup);

    const torsoCenterY = deckY + 1.06 * S;
    const torsoSpec = createCreatureTorsoSpec(L.dragonLen, L.chestRx, L.chestRy, 0.72, 0.88, 0.12 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.08 * S, sternalKeel: 0.06 * S
    });
    const torsoGeo = bakeConvexEdgeHighlight(torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }));
    const dragonTorso = markNamedPart(makeMesh('statue_dragon_torso', torsoGeo, matDragon));
    dragonTorso.position.set(0, torsoCenterY, -0.06 * S);
    dragonTorso.rotation.x = -0.46;
    dragonGroup.add(dragonTorso);
    torsoGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.14 * S, 0.22 * S, 0.03 * S, 1, 2.4));
    for (let ci = 0; ci < 4; ci++) {
        const plate = makeMesh(`statue_chest_scute_${ci + 1}`, chestPlateGeo, matTrim);
        plate.position.set(0, torsoCenterY - 0.14 * S + ci * 0.20 * S, 0.36 * S + ci * 0.07 * S);
        plate.rotation.x = -0.35 - ci * 0.08;
        plate.scale.set(1 - ci * 0.08, 1, 1);
        dragonGroup.add(plate);
    }
    chestPlateGeo.dispose();

    const neckPts = [
        [0, torsoCenterY + 0.38 * S, 0.42 * S],
        [0, torsoCenterY + 0.78 * S, 0.62 * S],
        [0, torsoCenterY + 1.18 * S, 0.56 * S],
        [0, torsoCenterY + 1.52 * S, 0.70 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.30 * S, 0.25 * S, 0.22 * S, 0.19 * S], 14, 12);
    const dragonNeck = markNamedPart(makeMesh('statue_dragon_neck', neckGeo, matDragon));
    dragonGroup.add(dragonNeck);
    neckGeo.dispose();

    const headY = torsoCenterY + 1.58 * S;
    const headZ = 0.76 * S;
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.craniumW * 0.56, snoutH: L.craniumH * 0.54,
        snoutDrop: 0.03 * S, browRidge: 0.26, cheekboneFlare: 0.24
    };
    const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
    const dragonHead = markNamedPart(makeMesh('statue_dragon_head', headGeo, matDragon));
    dragonHead.position.set(0, headY, headZ);
    dragonHead.rotation.x = 0.16;
    dragonGroup.add(dragonHead);
    headGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.craniumW * 0.48, 0.13 * S, L.headLen * 0.68, 0.03 * S, 2, 2.4, 0.74));
    const dragonJaw = markNamedPart(makeMesh('statue_dragon_jaw', jawGeo, matDragon));
    dragonJaw.position.set(0, headY - 0.16 * S, headZ + 0.24 * S);
    dragonJaw.rotation.x = 0.50;
    dragonGroup.add(dragonJaw);
    jawGeo.dispose();

    const fangGeo = makeFaceted(new THREE.ConeGeometry(0.028 * S, 0.11 * S, 5));
    for (const sx of [-1, 1]) {
        const uFang = makeMesh(`statue_fang_upper_${sx > 0 ? 'l' : 'r'}`, fangGeo, matTrim);
        uFang.position.set(sx * 0.08 * S, headY - 0.08 * S, headZ + 0.52 * S);
        uFang.rotation.x = Math.PI + 0.12;
        dragonGroup.add(uFang);
    }
    fangGeo.dispose();

    const throatCore = makeMesh('statue_mouth_ember', new THREE.SphereGeometry(0.095 * S, 10, 8), matGlow, false);
    throatCore.position.set(0, headY - 0.09 * S, headZ + 0.28 * S);
    dragonGroup.add(throatCore);

    const rEye = 0.058 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.06 * S, 0.24 * S, 0.02 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const eye = makeMesh(`statue_dragon_eye_${tag}`, eyeGeo, matGlow, false);
        eye.position.set(sx * 0.155 * S, headY + 0.06 * S, headZ + 0.25 * S);
        dragonGroup.add(eye);

        const brow = makeMesh(`statue_dragon_brow_${tag}`, browGeo, matTrim);
        brow.position.set(sx * 0.165 * S, headY + 0.12 * S, headZ + 0.22 * S);
        brow.rotation.set(0.22, sx * 0.24, -sx * 0.34);
        dragonGroup.add(brow);

        const hornPts = [
            [sx * 0.14 * S, headY + 0.16 * S, headZ - 0.02 * S],
            [sx * 0.28 * S, headY + 0.36 * S, headZ - 0.28 * S],
            [sx * 0.36 * S, headY + 0.62 * S, headZ - 0.54 * S],
            [sx * 0.32 * S, headY + 0.80 * S, headZ - 0.68 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.085 * S, 0.065 * S, 0.042 * S, 0.014 * S], 12, 8);
        dragonGroup.add(markNamedPart(makeMesh(`statue_dragon_horn_${tag}`, hornGeo, matTrim)));
        hornGeo.dispose();

        const frillPts = [[0, 0], [0.22 * S, 0.06 * S], [0.34 * S, -0.04 * S], [0.18 * S, -0.14 * S], [0, -0.10 * S]];
        const frillGeo = makeBeveledExtrude(frillPts, 0.038 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S });
        const frill = makeMesh(`statue_cheek_frill_${tag}`, frillGeo, matTrim);
        frill.position.set(sx * 0.19 * S, headY - 0.02 * S, headZ - 0.06 * S);
        frill.rotation.set(0.10, sx > 0 ? -0.58 : Math.PI + 0.58, 0);
        dragonGroup.add(frill);
        frillGeo.dispose();
    }
    eyeGeo.dispose(); browGeo.dispose();

    const spinePts = [[0, 0], [0.16 * S, 0.20 * S], [0.24 * S, 0.02 * S], [0.06 * S, -0.06 * S]];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, 0.065 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    const spineCoords = [
        [0, headY + 0.18 * S, headZ - 0.12 * S, -0.20, 0.85],
        [0, torsoCenterY + 1.36 * S, 0.44 * S, -0.45, 0.95],
        [0, torsoCenterY + 1.06 * S, 0.36 * S, -0.58, 1.05],
        [0, torsoCenterY + 0.72 * S, 0.32 * S, -0.68, 1.15],
        [0, torsoCenterY + 0.36 * S, 0.04 * S, -0.78, 1.12],
        [0, torsoCenterY + 0.06 * S, -0.32 * S, -0.90, 1.00],
        [0, torsoCenterY - 0.24 * S, -0.64 * S, -1.05, 0.88]
    ];
    for (let si = 0; si < spineCoords.length; si++) {
        const [sx, sy, sz, rx, sc] = spineCoords[si];
        const sp = makeMesh(`statue_dorsal_spine_${si + 1}`, spineGeo, matTrim);
        sp.position.set(sx, sy, sz);
        sp.rotation.set(rx, Math.PI, 0);
        sp.scale.setScalar(sc);
        dragonGroup.add(sp);
    }
    spineGeo.dispose();

    const haunchGeo = makeSmoothBlob(0.38 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 0.86, scaleY: 1.12, scaleZ: 1.24 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const haunch = makeMesh(`statue_hind_haunch_${tag}`, haunchGeo, matDragon);
        haunch.position.set(sx * 0.42 * S, deckY + 0.62 * S, -0.44 * S);
        dragonGroup.add(haunch);

        const hindLegPts = [
            [sx * 0.44 * S, deckY + 0.64 * S, -0.42 * S],
            [sx * 0.56 * S, deckY + 0.42 * S, -0.22 * S],
            [sx * 0.54 * S, deckY + 0.24 * S, -0.48 * S],
            [sx * 0.56 * S, deckY + 0.08 * S, -0.18 * S]
        ];
        const hindLegGeo = makeTaperedTube(hindLegPts, [0.22 * S, 0.16 * S, 0.13 * S, 0.11 * S], 12, 10);
        dragonGroup.add(makeMesh(`statue_hind_leg_${tag}`, hindLegGeo, matDragon));
        hindLegGeo.dispose();

        const hindTalon = makeSculptedPawOrHoof(`statue_hind_talon_${tag}`, 'reptile_talon', {
            primary: matDragon, claw: matTrim, trim: matDarkStone
        }, { scale: 1.15 * S });
        hindTalon.position.set(sx * 0.56 * S, deckY + 0.05 * S, -0.14 * S);
        hindTalon.rotation.y = sx * 0.22;
        dragonGroup.add(hindTalon);

        const foreLegPts = [
            [sx * 0.38 * S, torsoCenterY + 0.16 * S, 0.34 * S],
            [sx * 0.58 * S, torsoCenterY - 0.16 * S, 0.54 * S],
            [sx * 0.54 * S, deckY + 0.46 * S, 0.58 * S],
            [sx * 0.48 * S, deckY + 0.24 * S, 0.68 * S]
        ];
        const foreLegGeo = makeTaperedTube(foreLegPts, [0.21 * S, 0.16 * S, 0.13 * S, 0.11 * S], 12, 10);
        dragonGroup.add(makeMesh(`statue_fore_leg_${tag}`, foreLegGeo, matDragon));
        foreLegGeo.dispose();

        const foreTalon = makeSculptedPawOrHoof(`statue_fore_talon_${tag}`, 'reptile_talon', {
            primary: matDragon, claw: matTrim, trim: matDarkStone
        }, { scale: 1.18 * S });
        foreTalon.position.set(sx * 0.48 * S, deckY + 0.20 * S, 0.70 * S);
        foreTalon.rotation.set(0.24, sx * 0.16, 0);
        dragonGroup.add(foreTalon);
    }
    haunchGeo.dispose();

    const tailPts = [
        [0, torsoCenterY - 0.34 * S, -0.72 * S],
        [-0.36 * S, deckY + 0.46 * S, -1.04 * S],
        [-0.84 * S, deckY + 0.22 * S, -0.82 * S],
        [-0.98 * S, deckY + 0.18 * S, -0.18 * S],
        [-0.86 * S, deckY + 0.26 * S, 0.52 * S],
        [-0.78 * S, deckY + 0.38 * S, 0.94 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.26 * S, 0.21 * S, 0.17 * S, 0.14 * S, 0.11 * S, 0.06 * S], 20, 10);
    dragonGroup.add(markNamedPart(makeMesh('statue_dragon_tail', tailGeo, matDragon)));
    tailGeo.dispose();

    const spadePts = [[0, 0], [0.16 * S, 0.14 * S], [0, 0.38 * S], [-0.16 * S, 0.14 * S]];
    const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, 0.05 * S, 0.015 * S, { axis: 'y', cornerRadius: 0.012 * S }));
    const tailSpade = makeMesh('statue_tail_spade', spadeGeo, matTrim);
    tailSpade.position.set(-0.78 * S, deckY + 0.38 * S, 0.96 * S);
    tailSpade.rotation.set(0.26, 0.18, 0);
    dragonGroup.add(tailSpade);
    spadeGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wSh = [sx * 0.30 * S, torsoCenterY + 0.36 * S, 0.06 * S];
        const wElb = [sx * (0.78 * S * wingSpanRatio), torsoCenterY + 0.94 * S * wingSpanRatio, -0.34 * S];
        const wWri = [sx * (1.28 * S * wingSpanRatio), torsoCenterY + L.wingLift, -0.18 * S];
        const wTip = [sx * L.wingSpan, torsoCenterY + L.wingLift - 0.18 * S, -0.56 * S];

        const sparGeo = makeTaperedTube([wSh, wElb, wWri, wTip], [0.15 * S, 0.12 * S, 0.10 * S, 0.045 * S], 14, 9);
        dragonGroup.add(markNamedPart(makeMesh(`statue_wing_spar_${tag}`, sparGeo, matDragon)));
        sparGeo.dispose();

        const thumbGeo = makeFaceted(new THREE.ConeGeometry(0.048 * S, 0.24 * S, 6));
        const thumbClaw = makeMesh(`statue_wing_claw_${tag}`, thumbGeo, matTrim);
        thumbClaw.position.set(wWri[0], wWri[1] + 0.08 * S, wWri[2] + 0.08 * S);
        thumbClaw.rotation.set(0.45, 0, -sx * 0.28);
        dragonGroup.add(thumbClaw);
        thumbGeo.dispose();

        const ribTargets = [
            [sx * (L.wingSpan * 0.94), torsoCenterY + 0.56 * S * wingSpanRatio, -0.68 * S],
            [sx * (L.wingSpan * 0.68), torsoCenterY + 0.24 * S * wingSpanRatio, -0.64 * S],
            [sx * (L.wingSpan * 0.42), torsoCenterY + 0.08 * S * wingSpanRatio, -0.52 * S]
        ];
        for (let ri = 0; ri < ribTargets.length; ri++) {
            const rt = ribTargets[ri];
            const ribGeo = makeTaperedTube([wWri, rt], [0.065 * S, 0.025 * S], 8, 7);
            dragonGroup.add(makeMesh(`statue_wing_rib_${tag}_${ri + 1}`, ribGeo, matDragon));
            ribGeo.dispose();
        }

        const wingPoly = [
            [0.24 * S, 0.30 * S],
            [0.78 * S * wingSpanRatio, 0.92 * S * wingSpanRatio],
            [1.26 * S * wingSpanRatio, L.wingLift - 0.02 * S],
            [L.wingSpan - 0.04 * S, L.wingLift - 0.20 * S],
            [L.wingSpan * 0.90, 0.56 * S * wingSpanRatio],
            [L.wingSpan * 0.74, 0.62 * S * wingSpanRatio],
            [L.wingSpan * 0.66, 0.26 * S * wingSpanRatio],
            [L.wingSpan * 0.50, 0.34 * S * wingSpanRatio],
            [L.wingSpan * 0.40, 0.12 * S * wingSpanRatio],
            [0.26 * S, 0.02 * S]
        ];
        const memGeo = makeBeveledExtrude(wingPoly, 0.055 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.018 * S });
        const wingMem = markNamedPart(makeMesh(`statue_wing_membrane_${tag}`, memGeo, matDragon));
        wingMem.position.set(0, torsoCenterY, -0.34 * S);
        if (sx < 0) {
            wingMem.rotation.y = Math.PI - 0.28;
        } else {
            wingMem.rotation.y = 0.28;
        }
        dragonGroup.add(wingMem);
        memGeo.dispose();
    }

    const shieldPts = [
        [-0.30 * S, 0.42 * S], [0.30 * S, 0.42 * S],
        [0.28 * S, 0.02 * S], [0, -0.40 * S], [-0.28 * S, 0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.07 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    const fallenShield = markNamedPart(makeMesh('statue_arena_shield', shieldGeo, matIron));
    fallenShield.position.set(-0.96 * S, L.plinthH + L.tier2H + 0.34 * S, L.pedD * 0.5 + 0.18 * S);
    fallenShield.rotation.set(-0.24, 0.42, 0.12);
    pedGroup.add(fallenShield);
    shieldGeo.dispose();

    const shieldBoss = makeMesh('statue_shield_boss', new THREE.SphereGeometry(0.11 * S, 10, 8), matTrim);
    shieldBoss.scale.set(1, 1, 0.55);
    shieldBoss.position.set(-0.92 * S, L.plinthH + L.tier2H + 0.36 * S, L.pedD * 0.5 + 0.24 * S);
    pedGroup.add(shieldBoss);

    if (hasArenaBraziers) {
        const bowlProfile = [
            [0, 0],
            [0.14 * S, 0],
            [0.18 * S, 0.10 * S],
            [0.34 * S, 0.26 * S],
            [0.38 * S, 0.38 * S],
            [0.30 * S, 0.38 * S],
            [0.24 * S, 0.24 * S],
            [0, 0.22 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 14);
        const coalGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 });
        const flameGeo = makeFaceted(new THREE.ConeGeometry(0.13 * S, 0.40 * S, 6));

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bGroup = makeGroup(`arena_brazier_${tag}`);
            const baseDisc = makeMesh(`brazier_base_${tag}`, makeRoundedBox(0.54 * S, 0.14 * S, 0.54 * S, 0.04 * S, 1, 2.4), matDarkStone);
            baseDisc.position.set(0, 0.07 * S, 0);
            bGroup.add(baseDisc);

            const standCol = makeMesh(`brazier_stand_${tag}`, makeRoundedBox(0.28 * S, 0.56 * S, 0.28 * S, 0.04 * S, 1, 2.4, 0.84), matIron);
            standCol.position.set(0, 0.40 * S, 0);
            bGroup.add(standCol);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matTrim));
            bowl.position.set(0, 0.64 * S, 0);
            bGroup.add(bowl);

            const coals = makeMesh(`brazier_coals_${tag}`, coalGeo, matGlow, false);
            coals.position.set(0, 0.94 * S, 0);
            bGroup.add(coals);

            const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(0, 1.18 * S, 0);
            flame.rotation.y = rand() * Math.PI;
            bGroup.add(flame);

            placeOnPlinth(bGroup, plinth, { xRatio: sx * 0.78, zRatio: 0.76, margin: 0.12 * S, embed: 0.03 * S });
            pedGroup.add(bGroup);
        }
        bowlGeo.dispose(); coalGeo.dispose(); flameGeo.dispose();

        const bannerGroup = makeGroup('arena_war_banner');
        const poleBase = makeMesh('banner_pole_socket', makeRoundedBox(0.36 * S, 0.22 * S, 0.36 * S, 0.04 * S, 1, 2.4), matDarkStone);
        poleBase.position.set(0, 0.11 * S, 0);
        bannerGroup.add(poleBase);

        const poleH = 3.10 * S;
        const poleGeo = makeTaperedTube([[0, 0.14 * S, 0], [0, poleH, 0]], [0.055 * S, 0.042 * S], 10, 8);
        bannerGroup.add(markNamedPart(makeMesh('banner_pole_shaft', poleGeo, matIron)));
        poleGeo.dispose();

        const finial = makeMesh('banner_finial_spear', makeFaceted(new THREE.ConeGeometry(0.08 * S, 0.28 * S, 5)), matTrim);
        finial.position.set(0, poleH + 0.12 * S, 0);
        bannerGroup.add(finial);

        makeStrutBetween('banner_crossbar', [-0.42 * S, poleH - 0.18 * S, 0], [0.42 * S, poleH - 0.18 * S, 0], 0.03 * S, matTrim, {
            parent: bannerGroup, embed: 0.02 * S
        });

        const clothGeo = makeSubdividedSheet(0.66 * S, 1.48 * S, 0.025 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.74,
            curveZ: 0.10 * S, pleatAmp: 0.028 * S, pleatCount: 3, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('banner_heraldic_cloth', clothGeo, matBanner));
        bannerCloth.position.set(0, poleH - 0.20 * S, 0.04 * S);
        bannerGroup.add(bannerCloth);
        clothGeo.dispose();

        placeOnPlinth(bannerGroup, plinth, { xRatio: 0.78, zRatio: -0.76, margin: 0.14 * S, embed: 0.03 * S });
        bannerGroup.rotation.y = -0.35;
        pedGroup.add(bannerGroup);
    }

    const crownPeakY = headY + 0.84 * S;
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, crownPeakY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('mouth_fx', animGroup, [0, headY - 0.08 * S, headZ + 0.56 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(pedGroup, { name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(dragonGroup, { name: 'col_statue_dragon', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}