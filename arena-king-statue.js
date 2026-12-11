// Asset: arena_king_statue | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Monumental vinyl-chibi Arena King Statue on a tiered heraldic pedestal with optional fire braziers and royal standard.
export const meta = {
    id: 'arena_king_statue',
    name: 'Arena King Statue',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'king', 'arena', 'monument', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_marble', options: ['weathered_marble', 'obsidian_gilded', 'ancient_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.6, step: 0.25 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marble Arena King', values: { colorway: 'weathered_marble', accentColor: '', pedestalHeight: 2.1, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Courtyard Shrine', values: { colorway: 'weathered_marble', accentColor: '', pedestalHeight: 1.6, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Obsidian King', values: { colorway: 'obsidian_gilded', accentColor: '', pedestalHeight: 2.6, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Arena Night', values: { colorway: 'obsidian_gilded', accentColor: '#FF9E2C', pedestalHeight: 2.35, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Bronze Relic', values: { colorway: 'ancient_bronze', accentColor: '#00E5FF', pedestalHeight: 1.85, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_victory_arch', 'royal_tournament_banner', 'gladiator_weapon_rack', 'stone_arena_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeVinylHead, makeDiamondBlade,
        makeSmoothBlob, makeFaceted, makeStrutBetween, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_marble', 'obsidian_gilded', 'ancient_bronze'], 'weathered_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 1.6, 2.6, 2.1);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_marble: {
            stone: '#7A828E', statue: '#E6DFD3', gold: '#D4A24C', iron: '#3A414A',
            cloth: '#C93B4B', glow: '#FF9E2C', statueRough: 0.72, statueMetal: 0.05
        },
        obsidian_gilded: {
            stone: '#363C47', statue: '#2B303A', gold: '#E0B14E', iron: '#22262E',
            cloth: '#2F6FD6', glow: '#FF9E2C', statueRough: 0.48, statueMetal: 0.16
        },
        ancient_bronze: {
            stone: '#6B6E68', statue: '#6E8577', gold: '#C99646', iron: '#3B3732',
            cloth: '#9E3838', glow: '#00E5FF', statueRough: 0.44, statueMetal: 0.46
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pedH = pedestalHeight * S;
    const step1H = 0.34 * S;
    const step2H = 0.30 * S;
    const corniceH = 0.28 * S;
    const daisH = 0.22 * S;
    const kingBaseY = step1H + step2H + pedH + corniceH + daisH - 0.10 * S;
    const torsoBaseY = kingBaseY + 1.32 * S;
    const torsoH = 1.18 * S;
    const headBaseY = torsoBaseY + torsoH + 0.04 * S;
    const headH = 0.82 * S;
    const crownBaseY = headBaseY + headH * 0.84;

    const L = strictLayout({
        S,
        step1W: 4.35 * S, step1H,
        step2W: 3.55 * S, step2H,
        pedestalW: 2.48 * S, pedestalH: pedH,
        corniceW: 2.82 * S, corniceH,
        rDais: 1.08 * S, daisH,
        kingBaseY, torsoBaseY, torsoH, headBaseY, headH, crownBaseY,
        crownTopY: crownBaseY + 0.56 * S,
        hasBraziersAndBanner: hasBraziersAndBanner ? 1 : 0
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matStatue = makeMat('mat_king_statue', 'primary_surface', {
        color: pal.statue, roughness: pal.statueRough, metalness: pal.statueMetal,
        microKind: 'stone', weathering: 'subtle'
    });
    const matGold = makeMat('mat_king_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_arena_fire_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_king_statue) {
            matByName.mat_king_statue.color.set(p.statue);
            setBasePbr(matByName.mat_king_statue, { roughness: p.statueRough, metalness: p.statueMetal });
        }
        if (matByName.mat_king_gold) matByName.mat_king_gold.color.set(p.gold);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
        if (matByName.mat_arena_fire_glow) {
            matByName.mat_arena_fire_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_fire_glow, g, 0.28);
            setNightEmissive(matByName.mat_arena_fire_glow, g, 1.55);
        }
    });

    // ---- 1. Tiered Arena Plinth & Carved Pedestal ----
    const step1 = markNamedPart(makeMesh('statue_plinth_lower', makeRoundedBox(L.step1W, L.step1H, L.step1W, 0.08 * S, 2, 2.45), matStone));
    step1.position.set(0, L.step1H * 0.5, 0);
    animGroup.add(step1);

    const step2 = markNamedPart(makeMesh('statue_plinth_upper', makeRoundedBox(L.step2W, L.step2H, L.step2W, 0.07 * S, 2, 2.45), matStone));
    step2.position.set(0, L.step1H + L.step2H * 0.5 - 0.02 * S, 0);
    animGroup.add(step2);

    const pedBaseY = L.step1H + L.step2H - 0.04 * S;
    const pedDado = makeMesh('statue_pedestal_dado', makeRoundedBox(L.pedestalW + 0.26 * S, 0.30 * S, L.pedestalW + 0.26 * S, 0.06 * S, 2, 2.5), matStone);
    pedDado.position.set(0, pedBaseY + 0.15 * S, 0);
    animGroup.add(pedDado);

    const pedShaft = markNamedPart(makeMesh('statue_pedestal_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.08 * S, 2, 2.5, 0.88)), matStone));
    pedShaft.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedShaft);

    const trimBandY = pedBaseY + L.pedestalH - 0.10 * S;
    const pedTrimBand = makeMesh('statue_pedestal_gold_band', makeRoundedBox(L.pedestalW * 0.94 + 0.14 * S, 0.12 * S, L.pedestalW * 0.94 + 0.14 * S, 0.03 * S, 1, 2.5), matGold);
    pedTrimBand.position.set(0, trimBandY, 0);
    animGroup.add(pedTrimBand);

    const pedCornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.07 * S, 2, 2.5)), matStone));
    pedCornice.position.set(0, pedBaseY + L.pedestalH + L.corniceH * 0.5 - 0.04 * S, 0);
    animGroup.add(pedCornice);

    const pilGeo = makeRoundedBox(0.38 * S, L.pedestalH - 0.24 * S, 0.38 * S, 0.05 * S, 1, 2.5, 0.88);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`statue_pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStone);
            pil.position.set(sx * (L.pedestalW * 0.45), pedBaseY + L.pedestalH * 0.5, sz * (L.pedestalW * 0.45));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const nicheY = pedBaseY + L.pedestalH * 0.50;
    const pedFrac = (nicheY - pedBaseY) / L.pedestalH;
    const pedHalfAtNiche = L.pedestalW * 0.5 * (1 - 0.12 * pedFrac);
    const frontNiche = markNamedPart(makeMesh('statue_front_niche', makeRecessedPanel(1.24 * S, 1.18 * S, 0.26 * S, 0.12 * S, 0.14 * S, 0.025 * S), matStone));
    frontNiche.position.set(0, nicheY, pedHalfAtNiche + 0.10 * S);
    animGroup.add(frontNiche);

    const matHeraldry = makeCanvasDecal('mat_arena_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#2B303A', primaryColor: pal.gold, accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('statue_heraldry_plaque', frontNiche, matHeraldry, [0.84 * S, 0.84 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const backTablet = markNamedPart(makeMesh('statue_back_tablet', makeRecessedPanel(1.18 * S, 1.06 * S, 0.22 * S, 0.11 * S, 0.12 * S, 0.02 * S, { face: '-z' }), matStone));
    backTablet.position.set(0, nicheY, -(pedHalfAtNiche + 0.09 * S));
    animGroup.add(backTablet);

    const sideMedallionGeo = makeRoundedBox(0.14 * S, 0.72 * S, 0.72 * S, 0.06 * S, 1, 2.5);
    const sideBossGeo = new THREE.SphereGeometry(0.16 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const med = makeMesh(`statue_side_medallion_${sx > 0 ? 'l' : 'r'}`, sideMedallionGeo, matGold);
        med.position.set(sx * (pedHalfAtNiche + 0.05 * S), nicheY, 0);
        const boss = makeMesh(`statue_side_boss_${sx > 0 ? 'l' : 'r'}`, sideBossGeo, matStatue);
        boss.position.set(sx * (pedHalfAtNiche + 0.12 * S), nicheY, 0);
        animGroup.add(med, boss);
    }
    sideMedallionGeo.dispose(); sideBossGeo.dispose();

    const daisGeo = makeLatheProfile([
        [0, 0], [L.rDais * 1.04, 0], [L.rDais, L.daisH * 0.35],
        [L.rDais * 0.94, L.daisH * 0.88], [L.rDais * 0.88, L.daisH], [0, L.daisH]
    ], 16);
    const kingDais = markNamedPart(makeMesh('statue_king_dais', daisGeo, matStone));
    kingDais.position.set(0, pedBaseY + L.pedestalH + L.corniceH - 0.06 * S, 0);
    animGroup.add(kingDais);
    daisGeo.dispose();

    // ---- 2. Colossal Vinyl-Chibi Arena King Sculpture ----
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * S, 0.62 * S, 0.08 * S, 2, 2.4));
    const greaveGeo = makeRoundedBox(0.36 * S, 0.96 * S, 0.38 * S, 0.08 * S, 2, 2.4, 1.14);
    const kneeGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.16 * S, 0.06 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const boot = markNamedPart(makeMesh(`statue_king_boot_${side}`, bootGeo, matStatue));
        boot.position.set(sx * 0.36 * S, L.kingBaseY + 0.13 * S, 0.08 * S);
        boot.rotation.y = sx * 0.16;
        const greave = makeMesh(`statue_king_greave_${side}`, greaveGeo, matStatue);
        greave.position.set(sx * 0.36 * S, L.kingBaseY + 0.72 * S, -0.02 * S);
        const knee = makeMesh(`statue_king_knee_${side}`, kneeGeo, matGold);
        knee.position.set(sx * 0.36 * S, L.kingBaseY + 0.88 * S, 0.18 * S);
        animGroup.add(boot, greave, knee);
    }
    bootGeo.dispose(); greaveGeo.dispose(); kneeGeo.dispose();

    const waistSkirt = makeMesh('statue_king_tassets', makeRoundedBox(1.16 * S, 0.44 * S, 0.78 * S, 0.10 * S, 2, 2.4, 0.88), matStatue);
    waistSkirt.position.set(0, L.torsoBaseY - 0.08 * S, 0);
    animGroup.add(waistSkirt);

    const tabardGeo = makeSubdividedSheet(0.46 * S, 0.82 * S, 0.06 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.14, curveZ: 0.06 * S, pleatAmp: 0.015 * S, pleatCount: 2, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('statue_king_tabard', tabardGeo, matCloth));
    frontTabard.position.set(0, L.torsoBaseY + 0.04 * S, 0.38 * S);
    animGroup.add(frontTabard);
    tabardGeo.dispose();

    const royalBelt = makeMesh('statue_king_belt', makeRoundedBox(1.18 * S, 0.20 * S, 0.82 * S, 0.05 * S, 2, 2.5), matGold);
    royalBelt.position.set(0, L.torsoBaseY + 0.08 * S, 0);
    const beltBuckle = makeMesh('statue_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.14 * S, 0.04 * S, 2, 2.4)), matGold);
    beltBuckle.position.set(0, L.torsoBaseY + 0.08 * S, 0.42 * S);
    animGroup.add(royalBelt, beltBuckle);

    const cuirass = markNamedPart(makeMesh('statue_king_cuirass', bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, L.torsoH, 0.82 * S, 0.16 * S, 2, 2.4, 1.18)), matStatue));
    cuirass.position.set(0, L.torsoBaseY + L.torsoH * 0.5, 0);
    animGroup.add(cuirass);

    const chestCrest = makeMesh('statue_chest_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.54 * S, 0.14 * S, 0.05 * S, 2, 2.4, 1.16)), matGold);
    chestCrest.position.set(0, L.torsoBaseY + L.torsoH * 0.62, 0.42 * S);
    animGroup.add(chestCrest);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.42 * S, 0.18 * S], [0.34 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    const gorget = makeMesh('statue_king_gorget', gorgetGeo, matGold);
    gorget.position.set(0, L.torsoBaseY + L.torsoH - 0.08 * S, 0);
    animGroup.add(gorget);
    gorgetGeo.dispose();

    // Pauldrons with Hero Asymmetry (Left Champion Crest vs Right Riveted Guard)
    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.48 * S, 0.68 * S, 0.14 * S, 2, 2.35, 0.84));
    const pauldronRimGeo = makeRoundedBox(0.60 * S, 0.10 * S, 0.72 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const pauldron = markNamedPart(makeMesh(`statue_king_pauldron_${side}`, pauldronGeo, matStatue));
        pauldron.position.set(sx * 0.86 * S, L.torsoBaseY + L.torsoH * 0.82, 0);
        pauldron.rotation.z = sx * -0.24;
        const rim = makeMesh(`statue_pauldron_rim_${side}`, pauldronRimGeo, matGold);
        rim.position.set(sx * 0.90 * S, L.torsoBaseY + L.torsoH * 0.64, 0);
        rim.rotation.z = sx * -0.24;
        animGroup.add(pauldron, rim);
    }
    pauldronGeo.dispose(); pauldronRimGeo.dispose();

    const champCrest = makeMesh('statue_champion_crest_l', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.56 * S, 0.05 * S, 2, 2.4, 0.72)), matGold);
    champCrest.position.set(0.92 * S, L.torsoBaseY + L.torsoH * 1.06, 0);
    champCrest.rotation.z = -0.20;
    animGroup.add(champCrest);

    // Sculpted Arms & Gauntlets Gripping Planted Greatsword
    const swordZ = 0.64 * S;
    const gripY = L.torsoBaseY + 0.52 * S;
    const gauntletGeo = makeRoundedBox(0.28 * S, 0.24 * S, 0.30 * S, 0.07 * S, 2, 2.35);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const armGeo = makeTaperedTube([
            [sx * 0.78 * S, L.torsoBaseY + L.torsoH * 0.76, 0.02 * S],
            [sx * 0.74 * S, L.torsoBaseY + 0.58 * S, 0.32 * S],
            [sx * 0.22 * S, gripY + (sx > 0 ? 0.08 * S : -0.06 * S), swordZ]
        ], [0.21 * S, 0.18 * S, 0.16 * S], 10, 10);
        animGroup.add(makeMesh(`statue_king_arm_${side}`, armGeo, matStatue));
        armGeo.dispose();

        const gauntlet = makeMesh(`statue_king_gauntlet_${side}`, gauntletGeo, matGold);
        gauntlet.position.set(sx * 0.12 * S, gripY + (sx > 0 ? 0.09 * S : -0.08 * S), swordZ);
        animGroup.add(gauntlet);
    }
    gauntletGeo.dispose();

    // Planted Colossal Arena Greatsword
    const bladeLen = (gripY - 0.18 * S) - (L.kingBaseY - 0.06 * S);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.22 * S, 0.26 * S, 0.08 * S, 0.80));
    bladeGeo.rotateZ(Math.PI);
    const swordBlade = markNamedPart(makeMesh('statue_greatsword_blade', bladeGeo, matIron));
    swordBlade.position.set(0, gripY - 0.18 * S, swordZ);
    animGroup.add(swordBlade);
    bladeGeo.dispose();

    const crossguard = markNamedPart(makeMesh('statue_greatsword_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.16 * S, 0.22 * S, 0.04 * S, 2, 2.4)), matGold));
    crossguard.position.set(0, gripY - 0.18 * S, swordZ);
    animGroup.add(crossguard);

    const hiltGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.068 * S, 0.44 * S], [0.13 * S, 0.52 * S], [0.09 * S, 0.62 * S], [0, 0.62 * S]
    ], 12);
    const swordHilt = makeMesh('statue_greatsword_hilt', hiltGeo, matGold);
    swordHilt.position.set(0, gripY - 0.16 * S, swordZ);
    animGroup.add(swordHilt);
    hiltGeo.dispose();

    const pommelGem = makeMesh('statue_sword_gem', makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)), matGlow, false);
    pommelGem.position.set(0, gripY + 0.46 * S, swordZ + 0.05 * S);
    animGroup.add(pommelGem);

    // Sculpted Vinyl-Chibi King Head, Majestic Beard & 5-Pointed Crown
    const kingHead = markNamedPart(makeMesh('statue_king_head', makeVinylHead(L.headH, 16), matStatue));
    kingHead.position.set(0, L.headBaseY + L.headH * 0.46, 0.02 * S);
    animGroup.add(kingHead);

    const brow = makeMesh('statue_king_brow', makeRoundedBox(0.50 * S, 0.11 * S, 0.18 * S, 0.04 * S, 2, 2.4), matStatue);
    brow.position.set(0, L.headBaseY + L.headH * 0.56, 0.34 * S);
    const nose = makeMesh('statue_king_nose', makeRoundedBox(0.11 * S, 0.18 * S, 0.14 * S, 0.04 * S, 2, 2.4), matStatue);
    nose.position.set(0, L.headBaseY + L.headH * 0.42, 0.38 * S);
    animGroup.add(brow, nose);

    const eyeGeo = new THREE.SphereGeometry(0.055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const eye = makeMesh(`statue_king_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGold);
        eye.position.set(sx * 0.14 * S, L.headBaseY + L.headH * 0.48, 0.34 * S);
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    const beard = markNamedPart(makeMesh('statue_king_beard', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.50 * S, 0.32 * S, 0.11 * S, 2, 2.35, 1.32)), matStatue));
    beard.position.set(0, L.headBaseY + 0.10 * S, 0.28 * S);
    const mustache = makeMesh('statue_king_mustache', makeRoundedBox(0.58 * S, 0.12 * S, 0.18 * S, 0.04 * S, 2, 2.4), matStatue);
    mustache.position.set(0, L.headBaseY + 0.28 * S, 0.39 * S);
    animGroup.add(beard, mustache);

    const crownBandGeo = makeLatheProfile([
        [0, 0], [0.40 * S, 0], [0.43 * S, 0.18 * S], [0.38 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    const crownBand = markNamedPart(makeMesh('statue_royal_crown', crownBandGeo, matGold));
    crownBand.position.set(0, L.crownBaseY, 0.01 * S);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.11 * S, 0.34 * S, 4)));
    for (let ci = 0; ci < 5; ci++) {
        const ang = (ci / 5) * Math.PI * 2 + Math.PI * 0.5;
        const spike = makeMesh(`statue_crown_spire_${ci + 1}`, spikeGeo, matGold);
        spike.position.set(Math.cos(ang) * 0.34 * S, L.crownBaseY + 0.30 * S, Math.sin(ang) * 0.34 * S + 0.01 * S);
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    const crownOrb = makeMesh('statue_crown_orb', makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)), matGlow, false);
    crownOrb.position.set(0, L.crownBaseY + 0.32 * S, 0.38 * S);
    animGroup.add(crownOrb);

    // Sweeping Sculpted Royal Cape (Back-3/4 Focal Silhouette)
    const capeLen = (L.torsoBaseY + L.torsoH * 0.90) - (L.kingBaseY + 0.04 * S);
    const capeGeo = makeSubdividedSheet(1.38 * S, capeLen, 0.11 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24,
        curveZ: -0.34 * S, wrapCurvX: 0.55, pleatAmp: 0.045 * S, pleatCount: 4, centered: false
    });
    const capeMesh = markNamedPart(makeMesh('statue_royal_cape', capeGeo, matCloth));
    capeMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.90, -0.38 * S);
    animGroup.add(capeMesh);
    capeGeo.dispose();

    const claspGeo = new THREE.SphereGeometry(0.11 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const clasp = makeMesh(`statue_cape_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matGold);
        clasp.position.set(sx * 0.44 * S, L.torsoBaseY + L.torsoH * 0.84, 0.32 * S);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // ---- 3. Optional Arena Fire Braziers & Asymmetric Royal Standard ----
    if (hasBraziersAndBanner) {
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.18 * S, 0.14 * S], [0.12 * S, 0.54 * S],
            [0.32 * S, 0.78 * S], [0.36 * S, 0.92 * S], [0.28 * S, 0.92 * S], [0.20 * S, 0.78 * S], [0, 0.76 * S]
        ], 12);
        const emberGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 });
        for (const [bi, bx, bz] of [[1, -0.82, 0.82], [2, 0.82, 0.82], [3, -0.82, -0.82], [4, 0.82, -0.82]]) {
            const brazier = markNamedPart(makeMesh(`arena_brazier_${bi}`, brazierGeo, matIron));
            placeOnPlinth(brazier, step1, { xRatio: bx, zRatio: bz, margin: 0.24 * S, embed: 0.03 * S });
            animGroup.add(brazier);

            const flame = makeMesh(`arena_brazier_flame_${bi}`, emberGeo, matGlow, false);
            flame.position.set(brazier.position.x, brazier.position.y + 0.90 * S, brazier.position.z);
            animGroup.add(flame);
        }
        brazierGeo.dispose(); emberGeo.dispose();

        const poleX = -L.step2W * 0.46;
        const poleZ = -0.32 * S;
        const poleTopY = L.kingBaseY + 2.45 * S;
        makeStrutBetween('arena_banner_pole', [poleX, L.step1H - 0.04 * S, poleZ], [poleX, poleTopY, poleZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('arena_banner_crossbar', [poleX - 0.42 * S, poleTopY - 0.24 * S, poleZ], [poleX + 0.42 * S, poleTopY - 0.24 * S, poleZ], 0.028 * S, matGold, { parent: animGroup, embed: 0.02 * S });
        const poleFinial = makeMesh('arena_banner_finial', makeFaceted(new THREE.ConeGeometry(0.09 * S, 0.26 * S, 4)), matGold);
        poleFinial.position.set(poleX, poleTopY + 0.10 * S, poleZ);
        animGroup.add(poleFinial);

        const bannerGeo = makeSubdividedSheet(0.72 * S, 1.56 * S, 0.03 * S, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.82, curveZ: 0.08 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('arena_royal_banner', bannerGeo, matCloth));
        bannerMesh.position.set(poleX, poleTopY - 0.25 * S, poleZ + 0.04 * S);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.step1H + L.step2H, L.pedestalW * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([step1, step2, pedShaft, pedCornice], { name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cuirass, kingHead, capeMesh, swordBlade], { name: 'col_statue_king', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}