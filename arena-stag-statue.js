// Asset: arena_stag_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental stylized bronze stag statue on a tiered Greco-Roman arena pedestal with flanking braziers and asymmetric champion regalia.

export const meta = {
    id: 'arena_stag_statue',
    name: 'Arena Stag Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'stag', 'arena', 'monument', 'greco_roman', 'pedestal', 'bronze', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_bronze', options: ['travertine_bronze', 'obsidian_gold', 'verdigris_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        antlerSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasArenaBraziers: { type: 'boolean', group: 'structure', default: true },
        hasChampionBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Bronze Stag',
            values: { colorway: 'travertine_bronze', accentColor: '', antlerSpan: 1.0, hasArenaBraziers: true, hasChampionBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Courtyard Pedestal',
            values: { colorway: 'verdigris_marble', accentColor: '', antlerSpan: 0.85, hasArenaBraziers: false, hasChampionBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Stag',
            values: { colorway: 'obsidian_gold', accentColor: '', antlerSpan: 1.2, hasArenaBraziers: true, hasChampionBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Arena Monument',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', antlerSpan: 1.05, hasArenaBraziers: true, hasChampionBanner: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Champion Crest',
            values: { colorway: 'verdigris_marble', accentColor: '#00E5FF', antlerSpan: 1.15, hasArenaBraziers: false, hasChampionBanner: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['greco_roman_colosseum_arch', 'arena_champion_brazier', 'classical_laurel_column', 'gladiator_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeSubdividedSheet, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_bronze', 'obsidian_gold', 'verdigris_marble'], 'travertine_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const antlerSpan = clamp(options.antlerSpan, 0.85, 1.2, 1.0);
    const hasArenaBraziers = options.hasArenaBraziers !== undefined ? Boolean(options.hasArenaBraziers) : true;
    const hasChampionBanner = options.hasChampionBanner !== undefined ? Boolean(options.hasChampionBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, antlerSpan, hasArenaBraziers, hasChampionBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_bronze: { stone: '#E4D8C4', stoneDark: '#9A8E7B', statue: '#8E6236', gold: '#D8A648', cloth: '#B8333E', wood: '#6A4426', gem: '#36B8C8', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#464C58', stoneDark: '#2B303A', statue: '#2F343E', gold: '#E2B44F', cloth: '#9E2A38', wood: '#4D3320', gem: '#FF9E2C', glow: '#FF9E2C' },
        verdigris_marble: { stone: '#ECE9E2', stoneDark: '#9CA3A8', statue: '#4D8A7B', gold: '#C8A252', cloth: '#2F5FA8', wood: '#6E4A2E', gem: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        antlerSpan,
        t1W: 3.48 * S, t1H: 0.28 * S, t1D: 3.88 * S,
        t2W: 2.96 * S, t2H: 0.36 * S, t2D: 3.36 * S,
        dieW: 2.12 * S, dieH: 1.26 * S, dieD: 2.52 * S,
        corniceW: 2.38 * S, corniceH: 0.18 * S, corniceD: 2.78 * S,
        deckW: 2.02 * S, deckH: 0.16 * S, deckD: 2.42 * S,
        topDeckY: 2.16 * S,
        torsoLen: 1.44 * S, chestRx: 0.33 * S, chestRy: 0.36 * S,
        stagBodyY: 3.22 * S, stagBodyZ: -0.06 * S,
        headLen: 0.54 * S,
        rHoof: 0.072 * S, rAntlerBase: 0.044 * S, rBrazier: 0.19 * S, rEye: 0.026 * S
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matStatue = makeMat('mat_statue_bronze', 'metal_hardware', {
        color: pal.statue, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGold = makeMat('mat_statue_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matCloth = makeMat('mat_statue_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_statue_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGem = makeMat('mat_statue_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.22
    });
    const matEmber = makeMat('mat_statue_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.statue);
        if (matByName.mat_statue_gold) matByName.mat_statue_gold.color.set(p.gold);
        if (matByName.mat_statue_cloth) matByName.mat_statue_cloth.color.set(p.cloth);
        if (matByName.mat_statue_wood) matByName.mat_statue_wood.color.set(p.wood);
        if (matByName.mat_statue_gem) matByName.mat_statue_gem.color.set(p.gem);
        if (matByName.mat_statue_ember) {
            matByName.mat_statue_ember.color.set(g);
            setDayEmissive(matByName.mat_statue_ember, g, 0.30);
            setNightEmissive(matByName.mat_statue_ember, g, 1.55);
        }
    });

    // --- 1. Tiered Greco-Roman Arena Pedestal ---
    const pedestalGroup = makeGroup('pedestal_assembly');
    animGroup.add(pedestalGroup);

    const tier1 = markNamedPart(makeMesh('arena_plinth_tier1', bakeConvexEdgeHighlight(makeRoundedBox(L.t1W, L.t1H, L.t1D, 0.07 * S, 2, 2.45)), matStoneDark));
    tier1.position.set(0, L.t1H * 0.5, 0);
    pedestalGroup.add(tier1);

    const tier2Y = L.t1H - 0.02 * S;
    const tier2 = markNamedPart(makeMesh('arena_plinth_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.t2W, L.t2H, L.t2D, 0.07 * S, 2, 2.45)), matStone));
    tier2.position.set(0, tier2Y + L.t2H * 0.5, 0);
    pedestalGroup.add(tier2);

    const dieBaseY = tier2Y + L.t2H - 0.02 * S;
    const dieMesh = markNamedPart(makeMesh('arena_pedestal_die', bakeConvexEdgeHighlight(makeRoundedBox(L.dieW, L.dieH, L.dieD, 0.06 * S, 2, 2.45, 0.93)), matStone));
    dieMesh.position.set(0, dieBaseY + L.dieH * 0.5, 0);
    pedestalGroup.add(dieMesh);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.dieH - 0.04 * S, 0.28 * S, 0.04 * S, 2, 2.5));
    const capGeo = makeRoundedBox(0.36 * S, 0.11 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    const baseColGeo = makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.dieW * 0.45);
            const pz = sz * (L.dieD * 0.45);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`pedestal_pilaster_${tag}`, pilGeo, matStoneDark);
            pil.position.set(px, dieBaseY + L.dieH * 0.5, pz);
            const cap = makeMesh(`pedestal_capital_${tag}`, capGeo, matGold);
            cap.position.set(px, dieBaseY + L.dieH - 0.06 * S, pz);
            const bCol = makeMesh(`pedestal_pilbase_${tag}`, baseColGeo, matGold);
            bCol.position.set(px, dieBaseY + 0.06 * S, pz);
            pedestalGroup.add(pil, cap, bCol);
        }
    }
    pilGeo.dispose(); capGeo.dispose(); baseColGeo.dispose();

    const corniceY = dieBaseY + L.dieH - 0.02 * S;
    const corniceTrim = makeMesh('arena_cornice_trim', makeRoundedBox(L.corniceW - 0.10 * S, 0.09 * S, L.corniceD - 0.10 * S, 0.025 * S, 1, 2.5), matGold);
    corniceTrim.position.set(0, corniceY + 0.045 * S, 0);
    const corniceCap = markNamedPart(makeMesh('arena_cornice_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.05 * S, 2, 2.45)), matStone));
    corniceCap.position.set(0, corniceY + 0.07 * S + L.corniceH * 0.5, 0);
    const topDeck = markNamedPart(makeMesh('arena_staging_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.045 * S, 2, 2.45)), matStoneDark));
    topDeck.position.set(0, L.topDeckY - L.deckH * 0.5, 0);
    pedestalGroup.add(corniceTrim, corniceCap, topDeck);

    // Front & Rear recessed inscription plaques + Side relief bays
    const panelY = dieBaseY + L.dieH * 0.50;
    const frontBay = markNamedPart(makeMesh('pedestal_front_plaque_bay', makeRecessedPanel(1.30 * S, 0.74 * S, 0.18 * S, 0.10 * S, 0.09 * S, 0.02 * S, { face: '+z' }), matGold));
    frontBay.position.set(0, panelY, L.dieD * 0.5 + 0.02 * S);
    const rearBay = makeMesh('pedestal_rear_plaque_bay', makeRecessedPanel(1.30 * S, 0.74 * S, 0.18 * S, 0.10 * S, 0.09 * S, 0.02 * S, { face: '-z' }), matGold);
    rearBay.position.set(0, panelY, -(L.dieD * 0.5 + 0.02 * S));
    const sideBayL = makeMesh('pedestal_side_bay_l', makeRecessedPanel(0.18 * S, 0.68 * S, 1.44 * S, 0.10 * S, 0.08 * S, 0.02 * S, { upAxis: '+x' }), matStoneDark);
    sideBayL.position.set(L.dieW * 0.5 + 0.015 * S, panelY, 0);
    const sideBayR = makeMesh('pedestal_side_bay_r', makeRecessedPanel(0.18 * S, 0.68 * S, 1.44 * S, 0.10 * S, 0.08 * S, 0.02 * S, { upAxis: '-x' }), matStoneDark);
    sideBayR.position.set(-(L.dieW * 0.5 + 0.015 * S), panelY, 0);
    pedestalGroup.add(frontBay, rearBay, sideBayL, sideBayR);

    const matPlaqueFront = makeCanvasDecal('mat_arena_plaque_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#9E7834';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CERVUS ARENAE', w * 0.5, h * 0.40, w - 84);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px Georgia, serif';
        ctx2d.fillText('VICTORIA · MMXXVI', w * 0.5, h * 0.68, w - 104);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.32, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('pedestal_front_inscription', frontBay, matPlaqueFront, [1.04 * S, 0.50 * S], { face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.005 * S, parent: pedestalGroup });

    const matPlaqueRear = makeCanvasDecal('mat_arena_plaque_rear', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B2520', primaryColor: pal.gold, accentColor: pal.cloth });
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.28 });
    mountSurfaceDecal('pedestal_rear_crest', rearBay, matPlaqueRear, [1.04 * S, 0.50 * S], { face: '-z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.005 * S, parent: pedestalGroup });

    // Front approach step seated cleanly against Tier 1
    const frontStep = makeMesh('arena_front_step', makeRoundedBox(1.56 * S, 0.16 * S, 0.42 * S, 0.04 * S, 1, 2.5), matStone);
    frontStep.position.set(0, 0.08 * S, L.t1D * 0.5 + 0.16 * S);
    pedestalGroup.add(frontStep);

    // --- 2. Hero Sculpted Arena Stag ---
    const stagGroup = makeGroup('stag_sculpture');
    animGroup.add(stagGroup);

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.78, 0.90, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.045,
        sternalKeel: 0.07,
        bellyFlat: 0.04,
        muscleProfile: { pectoralBulge: 0.15, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.16 }
    });
    const torsoGeo = bakeConvexEdgeHighlight(torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14, capStart: true, capEnd: true, smoothCapNormals: true }));
    const torsoMesh = markNamedPart(makeMesh('stag_torso', torsoGeo, matStatue));
    torsoMesh.position.set(0, L.stagBodyY, L.stagBodyZ);
    stagGroup.add(torsoMesh);
    torsoGeo.dispose();

    // Sculpted bronze chest collar & arena medallion
    const collarPts = [
        [-0.29 * S, L.stagBodyY + 0.08 * S, L.stagBodyZ + 0.42 * S],
        [-0.22 * S, L.stagBodyY - 0.14 * S, L.stagBodyZ + 0.62 * S],
        [0, L.stagBodyY - 0.22 * S, L.stagBodyZ + 0.69 * S],
        [0.22 * S, L.stagBodyY - 0.14 * S, L.stagBodyZ + 0.62 * S],
        [0.29 * S, L.stagBodyY + 0.08 * S, L.stagBodyZ + 0.42 * S]
    ];
    const collarGeo = makeTaperedTube(collarPts, [0.036 * S, 0.046 * S, 0.056 * S, 0.046 * S, 0.036 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
    stagGroup.add(markNamedPart(makeMesh('stag_chest_collar', collarGeo, matGold)));
    collarGeo.dispose();

    const medalGeo = makeLatheProfile([[0, -0.02 * S], [0.11 * S, -0.015 * S], [0.12 * S, 0.015 * S], [0.08 * S, 0.03 * S], [0, 0.035 * S]], 14);
    medalGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = makeMesh('stag_chest_medallion', medalGeo, matGold);
    chestMedallion.position.set(0, L.stagBodyY - 0.20 * S, L.stagBodyZ + 0.71 * S);
    const chestGem = makeMesh('stag_chest_gem', new THREE.SphereGeometry(0.052 * S, 10, 8), matGem);
    chestGem.position.set(0, L.stagBodyY - 0.20 * S, L.stagBodyZ + 0.74 * S);
    stagGroup.add(chestMedallion, chestGem);
    medalGeo.dispose();

    // Raised bronze laurel crest block under Front-Left hoof for dynamic heroic stance
    const hoofBlockH = 0.15 * S;
    const hoofBlock = makeMesh('stag_laurel_step_block', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, hoofBlockH, 0.34 * S, 0.04 * S, 2, 2.45, 0.86)), matGold);
    hoofBlock.position.set(0.24 * S, L.topDeckY + hoofBlockH * 0.5 - 0.02 * S, L.stagBodyZ + 0.62 * S);
    stagGroup.add(hoofBlock);

    // Sculpted Legs (4x) + Watertight Hooves
    const hoofGeo = makeLatheProfile([
        [0, 0],
        [L.rHoof * 1.12, 0],
        [L.rHoof * 1.05, 0.07 * S],
        [L.rHoof * 0.80, 0.13 * S],
        [0, 0.14 * S]
    ], 12);

    const legConfigs = [
        {
            name: 'fl',
            pts: [
                [0.21 * S, L.stagBodyY - 0.04 * S, L.stagBodyZ + 0.44 * S],
                [0.24 * S, L.stagBodyY - 0.46 * S, L.stagBodyZ + 0.50 * S],
                [0.24 * S, L.topDeckY + hoofBlockH + 0.16 * S, L.stagBodyZ + 0.64 * S],
                [0.24 * S, L.topDeckY + hoofBlockH + 0.03 * S, L.stagBodyZ + 0.62 * S]
            ],
            radii: [0.135 * S, 0.088 * S, 0.056 * S, 0.052 * S],
            hoofY: L.topDeckY + hoofBlockH - 0.035 * S,
            hoofX: 0.24 * S, hoofZ: L.stagBodyZ + 0.62 * S
        },
        {
            name: 'fr',
            pts: [
                [-0.21 * S, L.stagBodyY - 0.04 * S, L.stagBodyZ + 0.44 * S],
                [-0.23 * S, L.stagBodyY - 0.48 * S, L.stagBodyZ + 0.42 * S],
                [-0.23 * S, L.topDeckY + 0.24 * S, L.stagBodyZ + 0.44 * S],
                [-0.23 * S, L.topDeckY + 0.04 * S, L.stagBodyZ + 0.46 * S]
            ],
            radii: [0.135 * S, 0.086 * S, 0.054 * S, 0.050 * S],
            hoofY: L.topDeckY - 0.02 * S,
            hoofX: -0.23 * S, hoofZ: L.stagBodyZ + 0.46 * S
        },
        {
            name: 'bl',
            pts: [
                [0.22 * S, L.stagBodyY + 0.02 * S, L.stagBodyZ - 0.46 * S],
                [0.24 * S, L.stagBodyY - 0.36 * S, L.stagBodyZ - 0.58 * S],
                [0.24 * S, L.topDeckY + 0.34 * S, L.stagBodyZ - 0.66 * S],
                [0.24 * S, L.topDeckY + 0.04 * S, L.stagBodyZ - 0.56 * S]
            ],
            radii: [0.155 * S, 0.098 * S, 0.056 * S, 0.050 * S],
            hoofY: L.topDeckY - 0.02 * S,
            hoofX: 0.24 * S, hoofZ: L.stagBodyZ - 0.56 * S
        },
        {
            name: 'br',
            pts: [
                [-0.22 * S, L.stagBodyY + 0.02 * S, L.stagBodyZ - 0.46 * S],
                [-0.24 * S, L.stagBodyY - 0.36 * S, L.stagBodyZ - 0.56 * S],
                [-0.24 * S, L.topDeckY + 0.34 * S, L.stagBodyZ - 0.62 * S],
                [-0.24 * S, L.topDeckY + 0.04 * S, L.stagBodyZ - 0.50 * S]
            ],
            radii: [0.155 * S, 0.098 * S, 0.056 * S, 0.050 * S],
            hoofY: L.topDeckY - 0.02 * S,
            hoofX: -0.24 * S, hoofZ: L.stagBodyZ - 0.50 * S
        }
    ];

    for (const leg of legConfigs) {
        const legGeo = makeTaperedTube(leg.pts, leg.radii, 16, 10, { capEnds: true });
        stagGroup.add(markNamedPart(makeMesh(`stag_leg_${leg.name}`, legGeo, matStatue)));
        legGeo.dispose();

        const hoof = makeMesh(`stag_hoof_${leg.name}`, hoofGeo, matGold);
        hoof.position.set(leg.hoofX, leg.hoofY, leg.hoofZ);
        stagGroup.add(hoof);
    }
    hoofGeo.dispose();

    // Short sculpted stag tail
    const tailGeo = makeTaperedTube([
        [0, L.stagBodyY + 0.14 * S, L.stagBodyZ - 0.66 * S],
        [0, L.stagBodyY + 0.10 * S, L.stagBodyZ - 0.80 * S],
        [0, L.stagBodyY + 0.01 * S, L.stagBodyZ - 0.86 * S]
    ], [0.075 * S, 0.058 * S, 0.022 * S], 8, 8, { capEnds: true });
    stagGroup.add(makeMesh('stag_tail', tailGeo, matStatue));
    tailGeo.dispose();

    // Noble arched stag neck + dorsal ruff
    const neckPts = [
        [0, L.stagBodyY + 0.06 * S, L.stagBodyZ + 0.42 * S],
        [0, L.stagBodyY + 0.36 * S, L.stagBodyZ + 0.62 * S],
        [0, L.stagBodyY + 0.68 * S, L.stagBodyZ + 0.72 * S],
        [0, L.stagBodyY + 0.88 * S, L.stagBodyZ + 0.76 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.25 * S, 0.21 * S, 0.165 * S, 0.145 * S], 14, 12, { aspect: 1.15, normalHint: [0, 0, 1], capEnds: true });
    stagGroup.add(markNamedPart(makeMesh('stag_neck', neckGeo, matStatue)));
    neckGeo.dispose();

    const ruffGeo = makeTaperedTube([
        [0, L.stagBodyY + 0.24 * S, L.stagBodyZ + 0.34 * S],
        [0, L.stagBodyY + 0.50 * S, L.stagBodyZ + 0.50 * S],
        [0, L.stagBodyY + 0.78 * S, L.stagBodyZ + 0.62 * S]
    ], [0.065 * S, 0.055 * S, 0.032 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    stagGroup.add(makeMesh('stag_neck_crest', ruffGeo, matGold));
    ruffGeo.dispose();

    // Sculpted Stag Head, Ears, Gemstone Eyes & Grand Branching Antlers
    const headGroup = makeGroup('stag_head_assembly');
    headGroup.position.set(0, L.stagBodyY + 0.86 * S, L.stagBodyZ + 0.75 * S);
    headGroup.rotation.x = 0.16;
    stagGroup.add(headGroup);

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.25 * S,
        snoutW: 0.115 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.045 * S,
        browRidge: 0.028 * S,
        orbitIndent: 0.018 * S,
        cheekboneFlare: 0.025 * S,
        tubularSeg: 14,
        radialSeg: 12
    };
    const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
    headGroup.add(markNamedPart(makeMesh('stag_head', headGeo, matStatue)));
    headGeo.dispose();

    // Ears & Eyes mounted via evalCreatureHeadPoint
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    const rimGeo = new THREE.TorusGeometry(L.rEye * 1.15, 0.008 * S, 6, 12);
    const coronetGeo = makeLatheProfile([
        [0, 0],
        [L.rAntlerBase * 1.45, 0],
        [L.rAntlerBase * 1.55, 0.028 * S],
        [L.rAntlerBase * 1.10, 0.055 * S],
        [0, 0.055 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';

        // Eye + bronze rim
        const eyePt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 56, -0.004 * S);
        const eye = makeMesh(`stag_eye_${side}`, eyeGeo, matGem);
        eye.position.set(eyePt[0], eyePt[1], eyePt[2]);
        const rim = makeMesh(`stag_eye_rim_${side}`, rimGeo, matGold);
        rim.position.set(eyePt[0], eyePt[1], eyePt[2]);
        rim.rotation.y = sgn * Math.PI * 0.42;
        headGroup.add(eye, rim);

        // Sculpted Ear
        const earBase = evalCreatureHeadPoint(headSpec, 0.16, sgn * 62, -0.018 * S);
        const earGeo = makeTaperedTube([
            earBase,
            [earBase[0] + sgn * 0.10 * S, earBase[1] + 0.08 * S, earBase[2] - 0.05 * S],
            [earBase[0] + sgn * 0.19 * S, earBase[1] + 0.13 * S, earBase[2] - 0.10 * S]
        ], [0.038 * S, 0.044 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1], capEnds: true });
        headGroup.add(makeMesh(`stag_ear_${side}`, earGeo, matStatue));
        earGeo.dispose();

        // Antler Coronet Burr + Main Sweeping Beam + 4 Royal Tines
        const antBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 28, -0.018 * S);
        const coronet = makeMesh(`stag_antler_coronet_${side}`, coronetGeo, matGold);
        coronet.position.set(antBase[0], antBase[1], antBase[2]);
        coronet.rotation.z = -sgn * 0.35;
        headGroup.add(coronet);

        const sp = L.antlerSpan;
        const p0 = antBase;
        const p1 = [antBase[0] + sgn * 0.16 * S * sp, antBase[1] + 0.24 * S * sp, antBase[2] - 0.08 * S];
        const p2 = [antBase[0] + sgn * 0.44 * S * sp, antBase[1] + 0.50 * S * sp, antBase[2] - 0.18 * S];
        const p3 = [antBase[0] + sgn * 0.60 * S * sp, antBase[1] + 0.78 * S * sp, antBase[2] - 0.06 * S];
        const p4 = [antBase[0] + sgn * 0.54 * S * sp, antBase[1] + 1.02 * S * sp, antBase[2] + 0.14 * S];

        const beamGeo = makeTaperedTube([p0, p1, p2, p3, p4], [
            L.rAntlerBase, L.rAntlerBase * 0.88, L.rAntlerBase * 0.72, L.rAntlerBase * 0.52, 0.014 * S
        ], 16, 8, { capEnds: true });
        headGroup.add(markNamedPart(makeMesh(`stag_antler_beam_${side}`, beamGeo, matGold)));
        beamGeo.dispose();

        // Brow tine (sweeping forward & up)
        const browGeo = makeTaperedTube([
            [p1[0] - sgn * 0.02 * S, p1[1] - 0.02 * S, p1[2] + 0.01 * S],
            [p1[0] + sgn * 0.06 * S * sp, p1[1] + 0.10 * S * sp, p1[2] + 0.20 * S * sp],
            [p1[0] + sgn * 0.08 * S * sp, p1[1] + 0.26 * S * sp, p1[2] + 0.32 * S * sp]
        ], [0.028 * S, 0.020 * S, 0.010 * S], 8, 6, { capEnds: true });
        headGroup.add(makeMesh(`stag_antler_brow_${side}`, browGeo, matGold));
        browGeo.dispose();

        // Trez tine (mid-beam forward-outward)
        const trezGeo = makeTaperedTube([
            p2,
            [p2[0] + sgn * 0.12 * S * sp, p2[1] + 0.16 * S * sp, p2[2] + 0.16 * S * sp],
            [p2[0] + sgn * 0.14 * S * sp, p2[1] + 0.36 * S * sp, p2[2] + 0.26 * S * sp]
        ], [0.026 * S, 0.019 * S, 0.010 * S], 8, 6, { capEnds: true });
        headGroup.add(makeMesh(`stag_antler_trez_${side}`, trezGeo, matGold));
        trezGeo.dispose();

        // Royal crown fork (inner & outer upper tines)
        const crownInGeo = makeTaperedTube([
            p3,
            [p3[0] - sgn * 0.10 * S * sp, p3[1] + 0.18 * S * sp, p3[2] + 0.06 * S * sp],
            [p3[0] - sgn * 0.18 * S * sp, p3[1] + 0.34 * S * sp, p3[2] + 0.10 * S * sp]
        ], [0.022 * S, 0.016 * S, 0.009 * S], 8, 6, { capEnds: true });
        const crownOutGeo = makeTaperedTube([
            p3,
            [p3[0] + sgn * 0.14 * S * sp, p3[1] + 0.14 * S * sp, p3[2] - 0.08 * S * sp],
            [p3[0] + sgn * 0.24 * S * sp, p3[1] + 0.28 * S * sp, p3[2] - 0.12 * S * sp]
        ], [0.022 * S, 0.016 * S, 0.009 * S], 8, 6, { capEnds: true });
        headGroup.add(
            makeMesh(`stag_antler_crown_in_${side}`, crownInGeo, matGold),
            makeMesh(`stag_antler_crown_out_${side}`, crownOutGeo, matGold)
        );
        crownInGeo.dispose(); crownOutGeo.dispose();
    }
    eyeGeo.dispose(); rimGeo.dispose(); coronetGeo.dispose();

    // --- 3. Structural Knob: Corner Arena Braziers ---
    if (hasArenaBraziers) {
        const brazierGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.85, 0],
            [L.rBrazier * 0.72, 0.08 * S],
            [L.rBrazier * 0.42, 0.24 * S],
            [L.rBrazier * 0.48, 0.48 * S],
            [L.rBrazier * 1.15, 0.66 * S],
            [L.rBrazier * 1.24, 0.74 * S],
            [L.rBrazier * 0.96, 0.74 * S],
            [L.rBrazier * 0.72, 0.60 * S],
            [0, 0.58 * S]
        ], 12);
        const flameGeo = makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.95, scaleY: 1.45, scaleZ: 0.95 }));

        for (const [bx, bz, tag] of [
            [0.84, 0.84, 'fl'], [-0.84, 0.84, 'fr'],
            [0.84, -0.84, 'bl'], [-0.84, -0.84, 'br']
        ]) {
            const bGroup = makeGroup(`arena_brazier_${tag}`);
            const bowl = makeMesh(`arena_brazier_bowl_${tag}`, brazierGeo, matGold);
            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matEmber, false);
            flame.position.set(0, 0.70 * S, 0);
            bGroup.add(bowl, flame);
            placeOnPlinth(bGroup, tier2, { xRatio: bx, zRatio: bz, margin: 0.06 * S, embed: 0.02 * S });
            pedestalGroup.add(bGroup);
        }
        brazierGeo.dispose();
        flameGeo.dispose();
    }

    // --- 4. Structural Knob: Asymmetric Champion Banner & Trophy Shield ---
    if (hasChampionBanner) {
        // Left-side ceremonial arena banner pole + draped cloth pennant
        const poleX = L.dieW * 0.5 + 0.22 * S;
        const poleZ = -0.20 * S;
        const poleBaseY = tier2Y + L.t2H - 0.02 * S;
        const poleTopY = L.topDeckY + 1.48 * S;

        const poleMesh = markNamedPart(makeMesh('champion_banner_pole', makeTaperedTube([
            [poleX, poleBaseY, poleZ],
            [poleX + 0.08 * S, poleTopY, poleZ]
        ], [0.038 * S, 0.028 * S], 8, 8, { capEnds: true }), matWood));
        const poleSocket = makeMesh('champion_pole_socket', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGold);
        poleSocket.position.set(poleX, poleBaseY + 0.06 * S, poleZ);
        pedestalGroup.add(poleMesh, poleSocket);

        makeStrutBetween('champion_pole_brace', [L.dieW * 0.46, dieBaseY + L.dieH * 0.76, poleZ], [poleX + 0.03 * S, dieBaseY + L.dieH * 0.76, poleZ], 0.024 * S, matGold, { parent: pedestalGroup, embed: 0.03 * S });

        const finialGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.06 * S], [0.055 * S, 0.12 * S], [0, 0.26 * S]], 8);
        const finial = makeMesh('champion_pole_finial', finialGeo, matGold);
        finial.position.set(poleX + 0.08 * S, poleTopY - 0.02 * S, poleZ);
        finial.rotation.z = -0.025;
        pedestalGroup.add(finial);
        finialGeo.dispose();

        const barY = poleTopY - 0.16 * S;
        makeStrutBetween('champion_banner_crossbar', [poleX + 0.07 * S, barY, poleZ - 0.30 * S], [poleX + 0.07 * S, barY, poleZ + 0.30 * S], 0.020 * S, matGold, { parent: pedestalGroup, embed: 0.02 * S });

        const bannerGeo = makeSubdividedSheet(0.54 * S, 1.18 * S, 0.024 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.04 * S, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('champion_arena_banner', bannerGeo, matCloth));
        bannerMesh.position.set(poleX + 0.09 * S, barY, poleZ);
        bannerMesh.rotation.y = Math.PI * 0.5;
        pedestalGroup.add(bannerMesh);
        bannerGeo.dispose();

        // Front-right leaning classical round laurel shield
        const shieldGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.34 * S, -0.01 * S],
            [0.36 * S, 0.02 * S],
            [0.31 * S, 0.05 * S],
            [0.10 * S, 0.08 * S],
            [0, 0.11 * S]
        ], 16);
        shieldGeo.rotateX(Math.PI * 0.5);
        const shieldMesh = markNamedPart(makeMesh('champion_trophy_shield', shieldGeo, matGold));
        shieldMesh.position.set(-(L.dieW * 0.5 + 0.11 * S), dieBaseY + 0.35 * S, 0.42 * S);
        shieldMesh.rotation.set(0, -Math.PI * 0.5, 0.22);
        pedestalGroup.add(shieldMesh);
        shieldGeo.dispose();
    }

    // --- 5. Hardware Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.t1H, L.t1D * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.stagBodyY + 1.92 * S * L.antlerSpan, L.stagBodyZ + 0.78 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.topDeckY + 0.08 * S, L.deckD * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(pedestalGroup, { name: 'col_arena_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stagGroup, { name: 'col_arena_stag', type: 'box', parentNode: animGroup, layer: 'architecture' });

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