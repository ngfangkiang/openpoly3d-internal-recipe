// Asset: arena_wolf_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental stylized arena wolf statue on a stepped travertine plinth with flanking braziers and war banner.
export const meta = {
    id: 'arena_wolf_statue',
    name: 'Arena Wolf Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'wolf', 'arena', 'colosseum', 'monument', 'greco_roman', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_bronze', options: ['travertine_bronze', 'obsidian_gold', 'marble_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.2, max: 2.1, step: 0.15 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Bronze', values: { colorway: 'travertine_bronze', accentColor: '', pedestalHeight: 1.65, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shrine', values: { colorway: 'travertine_bronze', accentColor: '', pedestalHeight: 1.2, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Obsidian', values: { colorway: 'obsidian_gold', accentColor: '', pedestalHeight: 2.1, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Verdigris', values: { colorway: 'marble_verdigris', accentColor: '#FF9E2C', pedestalHeight: 1.8, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Arena Plinth', values: { colorway: 'obsidian_gold', accentColor: '#FF5A2C', pedestalHeight: 1.5, hasBraziersAndBanner: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['roman_arena_archway', 'gladiator_weapon_rack', 'marble_victory_column', 'bronze_arena_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeDiamondBlade,
        makeStrutBetween, bakeConvexEdgeHighlight, createCreatureTorsoSpec, makeCreatureHeadLoft,
        makeSculptedPawOrHoof, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_bronze', 'obsidian_gold', 'marble_verdigris'], 'travertine_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 1.2, 2.1, 1.65);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_bronze: { stone: '#DDD2BE', stoneDark: '#A89C86', wolf: '#6B523B', gold: '#D4A24C', cloth: '#B8323C', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#5B616B', stoneDark: '#3A3F48', wolf: '#333842', gold: '#E2B44F', cloth: '#8E2634', glow: '#FF7A29' },
        marble_verdigris: { stone: '#EAE6DC', stoneDark: '#B5B9B8', wolf: '#4D7E73', gold: '#D8AE58', cloth: '#2F5FA8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const stepH = 0.20 * S;
    const pedH = pedestalHeight * S;
    const corniceH = 0.20 * S;
    const padH = 0.14 * S;
    const pedBaseY = plinthH + stepH - 0.03 * S;
    const corniceY = pedBaseY + pedH - 0.02 * S;
    const statueBaseY = corniceY + corniceH + padH - 0.04 * S;

    const L = strictLayout({
        S,
        plinthW: 3.4 * S, plinthH, plinthD: 3.8 * S,
        stepW: 2.68 * S, stepH, stepD: 3.08 * S,
        pedW: 1.78 * S, pedH, pedD: 2.26 * S, pedBaseY,
        corniceW: 2.04 * S, corniceH, corniceD: 2.52 * S, corniceY,
        padW: 1.62 * S, padH, padD: 2.12 * S, statueBaseY,
        wolfLen: 1.66 * S, wolfChestRx: 0.42 * S, wolfChestRy: 0.44 * S,
        wolfChestY: statueBaseY + 0.98 * S,
        wolfHeadLen: 0.66 * S, wolfHeadY: statueBaseY + 1.64 * S, wolfHeadZ: 0.88 * S,
        hasBraziersAndBanner
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_statue_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matWolf = makeMat('mat_statue_wolf', 'primary_surface', {
        color: pal.wolf, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', aoMode: 'warm'
    });
    const matGold = makeMat('mat_statue_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matCloth = makeMat('mat_statue_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_statue_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_statue_wolf) matByName.mat_statue_wolf.color.set(p.wolf);
        if (matByName.mat_statue_gold) matByName.mat_statue_gold.color.set(p.gold);
        if (matByName.mat_statue_cloth) matByName.mat_statue_cloth.color.set(p.cloth);
        if (matByName.mat_statue_ember_glow) {
            matByName.mat_statue_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_ember_glow, g, 0.28);
            setNightEmissive(matByName.mat_statue_ember_glow, g, 1.65);
        }
    });

    const pedestalGroup = makeGroup('arena_pedestal_group');
    animGroup.add(pedestalGroup);

    const plinthBase = markNamedPart(makeMesh('arena_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    pedestalGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh('arena_plinth_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.05 * S, 2, 2.45), matStoneDark));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, 0);
    pedestalGroup.add(plinthStep);

    const pedBaseMolding = makeMesh('arena_pedestal_base_molding', makeRoundedBox(L.pedW + 0.22 * S, 0.16 * S, L.pedD + 0.22 * S, 0.04 * S, 2, 2.5), matStone);
    pedBaseMolding.position.set(0, L.pedBaseY + 0.08 * S, 0);
    pedestalGroup.add(pedBaseMolding);

    const pedDado = markNamedPart(makeMesh('arena_pedestal_dado', makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.05 * S, 2, 2.45, 0.92), matStone));
    pedDado.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
    pedestalGroup.add(pedDado);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.pedH - 0.10 * S, 0.22 * S, 0.03 * S, 2, 2.55, 0.94));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
            pil.position.set(sx * (L.pedW * 0.45), L.pedBaseY + L.pedH * 0.5, sz * (L.pedD * 0.45));
            pedestalGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const pedCornice = markNamedPart(makeMesh('arena_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.04 * S, 2, 2.5)), matStone));
    pedCornice.position.set(0, L.corniceY + L.corniceH * 0.5, 0);
    pedestalGroup.add(pedCornice);

    const statuePad = markNamedPart(makeMesh('arena_statue_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.035 * S, 2, 2.5), matStoneDark));
    statuePad.position.set(0, L.corniceY + L.corniceH + L.padH * 0.5 - 0.04 * S, 0);
    pedestalGroup.add(statuePad);

    const plaqueY = L.pedBaseY + L.pedH * 0.52;
    const taperMid = 1 - 0.08 * 0.52;
    const plaqueH = Math.min(0.82 * S, L.pedH * 0.62);
    const plaqueW = 0.96 * S;
    const frontPlaque = markNamedPart(makeMesh('arena_front_plaque', makeRecessedPanel(plaqueW, plaqueH, 0.14 * S, 0.08 * S, 0.06 * S, 0.015 * S), matStoneDark));
    frontPlaque.position.set(0, plaqueY, L.pedD * 0.5 * taperMid + 0.055 * S);
    pedestalGroup.add(frontPlaque);

    const frontCrestMat = makeCanvasDecal('mat_arena_front_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#403932', primaryColor: '#E8B84E', accentColor: '#B8323C' });
        ctx2d.fillStyle = '#F6E2B3';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LUPUS ARENAE', w * 0.5, h * 0.88, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('arena_front_crest_decal', frontPlaque, frontCrestMat, [plaqueW * 0.78, plaqueH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.008 * S, parent: pedestalGroup
    });

    const rearPlaque = makeMesh('arena_rear_plaque', makeRecessedPanel(plaqueW, plaqueH, 0.14 * S, 0.08 * S, 0.06 * S, 0.015 * S, { face: '-z' }), matStoneDark);
    rearPlaque.position.set(0, plaqueY, -(L.pedD * 0.5 * taperMid + 0.055 * S));
    pedestalGroup.add(rearPlaque);

    const rearCrestMat = makeCanvasDecal('mat_arena_rear_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: '#3C3630', primaryColor: '#D4A24C', accentColor: '#8E2634' });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('arena_rear_crest_decal', rearPlaque, rearCrestMat, [plaqueW * 0.76, plaqueH * 0.74], {
        face: '-z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.008 * S, parent: pedestalGroup
    });

    const bossGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.03 * S], [0.12 * S, 0.07 * S], [0, 0.08 * S]], 16);
    const ringGeo = new THREE.TorusGeometry(0.11 * S, 0.022 * S, 8, 16);
    for (const sgn of [-1, 1]) {
        const sx = sgn * (L.pedW * 0.5 * taperMid + 0.01 * S);
        const boss = makeMesh(`pedestal_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matGold);
        boss.position.set(sx, plaqueY + 0.06 * S, 0);
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const ring = makeMesh(`pedestal_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matGold);
        ring.position.set(sx + sgn * 0.075 * S, plaqueY - 0.05 * S, 0);
        ring.rotation.y = Math.PI * 0.5;
        pedestalGroup.add(boss, ring);
    }
    bossGeo.dispose(); ringGeo.dispose();

    const wolfGroup = makeGroup('arena_wolf_assembly');
    animGroup.add(wolfGroup);

    const torsoSpec = createCreatureTorsoSpec(L.wolfLen, L.wolfChestRx, L.wolfChestRy, 0.70, 0.84, 0.14 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.07 * S,
        sternalKeel: 0.06 * S,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.06, flankTuck: 0.20, haunchFlare: 0.16 }
    });
    const wolfTorso = markNamedPart(makeMesh('wolf_statue_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matWolf));
    wolfTorso.position.set(0, L.wolfChestY, 0);
    wolfGroup.add(wolfTorso);

    const maneOffsets = [
        [0, 0.36 * S, 0.54 * S, 0.18 * S, 0.42 * S, 0],
        [0.24 * S, 0.24 * S, 0.50 * S, 0.16 * S, 0.38 * S, 0.42],
        [-0.24 * S, 0.24 * S, 0.50 * S, 0.16 * S, 0.38 * S, -0.42],
        [0.34 * S, 0.04 * S, 0.44 * S, 0.14 * S, 0.34 * S, 0.82],
        [-0.34 * S, 0.04 * S, 0.44 * S, 0.14 * S, 0.34 * S, -0.82]
    ];
    for (let i = 0; i < maneOffsets.length; i++) {
        const [mx, my, mz, rBase, mLen, roll] = maneOffsets[i];
        const ruffGeo = makeTaperedTube(
            [[0, 0, 0], [0, 0.06 * S, -mLen * 0.55], [0, -0.02 * S, -mLen]],
            [rBase, rBase * 0.72, 0.02 * S], 10, 8, { profile: 'd_trim', aspect: 0.78 }
        );
        const ruff = makeMesh(`wolf_mane_ruff_${i + 1}`, ruffGeo, matWolf);
        ruff.position.set(mx, L.wolfChestY + my, mz);
        ruff.rotation.z = roll;
        wolfGroup.add(ruff);
    }

    const wolfNeckGeo = makeTaperedTube([
        [0, L.wolfChestY + 0.08 * S, 0.48 * S],
        [0, L.wolfChestY + 0.36 * S, 0.72 * S],
        [0, L.wolfHeadY - 0.04 * S, L.wolfHeadZ - 0.06 * S]
    ], [0.31 * S, 0.25 * S, 0.20 * S], 14, 12);
    const wolfNeck = markNamedPart(makeMesh('wolf_statue_neck', wolfNeckGeo, matWolf));
    wolfGroup.add(wolfNeck);

    const collarPts = [
        [0, -0.05 * S], [0.27 * S, -0.05 * S], [0.31 * S, 0], [0.27 * S, 0.05 * S], [0, 0.05 * S]
    ];
    const wolfCollar = markNamedPart(makeMesh('wolf_arena_collar', makeLatheProfile(collarPts, 20), matGold));
    wolfCollar.position.set(0, L.wolfChestY + 0.26 * S, 0.68 * S);
    wolfCollar.rotation.x = 0.62;
    wolfGroup.add(wolfCollar);

    const collarMedallion = makeMesh('wolf_collar_medallion', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.05 * S, 0.05 * S], [0, 0.055 * S]], 16), matGold);
    collarMedallion.position.set(0, L.wolfChestY + 0.08 * S, 0.88 * S);
    collarMedallion.rotation.x = Math.PI * 0.5;
    wolfGroup.add(collarMedallion);

    const headGroup = makeGroup('wolf_head_group');
    headGroup.position.set(0, L.wolfHeadY, L.wolfHeadZ);
    headGroup.rotation.x = -0.24;
    wolfGroup.add(headGroup);

    const wolfHeadGeo = makeCreatureHeadLoft({
        headProfile: 'canine_fox',
        headLen: L.wolfHeadLen,
        craniumW: 0.42 * S,
        craniumH: 0.38 * S,
        snoutW: 0.19 * S,
        snoutH: 0.16 * S,
        snoutDrop: 0.04 * S,
        browRidge: 0.16,
        cheekboneFlare: 0.18
    });
    const wolfHead = markNamedPart(makeMesh('wolf_statue_head', wolfHeadGeo, matWolf));
    headGroup.add(wolfHead);

    const jawGeo = makeRoundedBox(0.18 * S, 0.09 * S, 0.36 * S, 0.03 * S, 2, 2.4, 0.86);
    const wolfJaw = markNamedPart(makeMesh('wolf_statue_jaw', jawGeo, matWolf));
    wolfJaw.position.set(0, -0.10 * S, 0.24 * S);
    wolfJaw.rotation.x = 0.22;
    headGroup.add(wolfJaw);

    const fangGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.010 * S, -0.042 * S], [0, -0.068 * S]], 8);
    for (const sgn of [-1, 1]) {
        const fang = makeMesh(`wolf_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matGold);
        fang.position.set(sgn * 0.062 * S, -0.02 * S, 0.39 * S);
        headGroup.add(fang);
    }
    fangGeo.dispose();

    const wolfNose = makeMesh('wolf_statue_nose', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.9 }), matIron);
    wolfNose.position.set(0, 0.02 * S, L.wolfHeadLen * 0.82);
    headGroup.add(wolfNose);

    const eyeGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
    const browGeo = makeRoundedBox(0.11 * S, 0.038 * S, 0.10 * S, 0.014 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`wolf_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
        eye.position.set(sgn * 0.135 * S, 0.065 * S, 0.22 * S);
        const brow = makeMesh(`wolf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matWolf);
        brow.position.set(sgn * 0.135 * S, 0.115 * S, 0.22 * S);
        brow.rotation.z = sgn * -0.26;
        brow.rotation.y = sgn * 0.28;
        headGroup.add(eye, brow);
    }
    eyeGeo.dispose(); browGeo.dispose();

    const earPts = [[-0.075 * S, 0], [0.075 * S, 0], [0.042 * S, 0.18 * S], [0, 0.28 * S], [-0.042 * S, 0.18 * S]];
    const earGeo = makeBeveledExtrude(earPts, 0.065 * S, 0.016 * S, { cornerRadius: 0.014 * S });
    for (const sgn of [-1, 1]) {
        const ear = markNamedPart(makeMesh(`wolf_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matWolf));
        ear.position.set(sgn * 0.14 * S, 0.16 * S, -0.02 * S);
        ear.rotation.set(0.14, sgn * 0.22, sgn * -0.24);
        headGroup.add(ear);
    }
    earGeo.dispose();

    for (const sgn of [-1, 1]) {
        const laurelGeo = makeTaperedTube([
            [sgn * 0.04 * S, 0.18 * S, 0.22 * S],
            [sgn * 0.19 * S, 0.16 * S, 0.09 * S],
            [sgn * 0.18 * S, 0.09 * S, -0.09 * S]
        ], [0.026 * S, 0.032 * S, 0.020 * S], 10, 8, { profile: 'ribbon', aspect: 0.55 });
        const laurel = makeMesh(`wolf_laurel_${sgn > 0 ? 'l' : 'r'}`, laurelGeo, matGold);
        headGroup.add(laurel);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fLegGeo = makeTaperedTube([
            [sgn * 0.25 * S, L.wolfChestY + 0.04 * S, 0.46 * S],
            [sgn * 0.26 * S, L.statueBaseY + 0.52 * S, 0.48 * S],
            [sgn * 0.25 * S, L.statueBaseY + 0.11 * S, 0.54 * S]
        ], [0.165 * S, 0.115 * S, 0.088 * S], 12, 10);
        const fLeg = markNamedPart(makeMesh(`wolf_leg_f${tag}`, fLegGeo, matWolf));
        wolfGroup.add(fLeg);

        const fPaw = makeSculptedPawOrHoof(`wolf_paw_f${tag}`, 'canine_paw', { primary: matWolf, claw: matGold, pad: matStoneDark }, { scale: 1.15 * S });
        fPaw.position.set(sgn * 0.25 * S, L.statueBaseY - 0.015 * S, 0.58 * S);
        wolfGroup.add(fPaw);

        const rLegGeo = makeTaperedTube([
            [sgn * 0.27 * S, L.wolfChestY + 0.02 * S, -0.48 * S],
            [sgn * 0.28 * S, L.statueBaseY + 0.58 * S, -0.44 * S],
            [sgn * 0.27 * S, L.statueBaseY + 0.34 * S, -0.66 * S],
            [sgn * 0.26 * S, L.statueBaseY + 0.11 * S, -0.58 * S]
        ], [0.185 * S, 0.135 * S, 0.095 * S, 0.085 * S], 14, 10);
        const rLeg = markNamedPart(makeMesh(`wolf_leg_r${tag}`, rLegGeo, matWolf));
        wolfGroup.add(rLeg);

        const rPaw = makeSculptedPawOrHoof(`wolf_paw_r${tag}`, 'canine_paw', { primary: matWolf, claw: matGold, pad: matStoneDark }, { scale: 1.12 * S });
        rPaw.position.set(sgn * 0.26 * S, L.statueBaseY - 0.015 * S, -0.54 * S);
        wolfGroup.add(rPaw);
    }

    const tailGeo = makeTaperedTube([
        [0, L.wolfChestY + 0.08 * S, -0.68 * S],
        [0, L.wolfChestY - 0.14 * S, -0.96 * S],
        [0, L.wolfChestY - 0.22 * S, -1.16 * S],
        [0, L.wolfChestY + 0.04 * S, -1.26 * S]
    ], [0.12 * S, 0.17 * S, 0.14 * S, 0.045 * S], 16, 10);
    const wolfTail = markNamedPart(makeMesh('wolf_statue_tail', tailGeo, matWolf));
    wolfGroup.add(wolfTail);

    if (L.hasBraziersAndBanner) {
        const brazierX = L.plinthW * 0.5 - 0.42 * S;
        const brazierZ = L.plinthD * 0.5 - 0.42 * S;
        const bowlPts = [
            [0, 0], [0.12 * S, 0], [0.22 * S, 0.06 * S], [0.28 * S, 0.18 * S],
            [0.24 * S, 0.20 * S], [0.18 * S, 0.10 * S], [0, 0.08 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlPts, 18);
        const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * brazierX;
            const bBase = makeMesh(`brazier_plinth_${tag}`, makeRoundedBox(0.46 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.5), matStoneDark);
            bBase.position.set(bx, L.plinthH + 0.05 * S, brazierZ);
            pedestalGroup.add(bBase);

            const bowlBaseY = L.plinthH + 0.66 * S;
            for (let k = 0; k < 3; k++) {
                const ang = (k / 3) * Math.PI * 2 + Math.PI / 6;
                makeStrutBetween(
                    `brazier_leg_${tag}_${k + 1}`,
                    [bx + Math.cos(ang) * 0.16 * S, L.plinthH + 0.10 * S, brazierZ + Math.sin(ang) * 0.16 * S],
                    [bx + Math.cos(ang) * 0.14 * S, bowlBaseY + 0.04 * S, brazierZ + Math.sin(ang) * 0.14 * S],
                    0.024 * S, matIron, { parent: pedestalGroup, embed: 0.02 * S }
                );
            }
            const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${tag}`, bowlGeo, matGold));
            bowl.position.set(bx, bowlBaseY, brazierZ);
            const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bx, bowlBaseY + 0.16 * S, brazierZ);
            const flameGeo = makeTaperedTube([
                [0, 0, 0], [sgn * 0.02 * S, 0.14 * S, 0], [0, 0.30 * S, -0.02 * S]
            ], [0.11 * S, 0.075 * S, 0.015 * S], 10, 8);
            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(bx, bowlBaseY + 0.16 * S, brazierZ);
            pedestalGroup.add(bowl, ember, flame);

            addSocket(`brazier_fx_${tag}`, animGroup, [bx, bowlBaseY + 0.22 * S, brazierZ], [0, 0, 0], { accepts: ['vfx_status'] });
        }
        bowlGeo.dispose(); emberGeo.dispose();

        const banX = L.plinthW * 0.5 - 0.38 * S;
        const banZ = -(L.plinthD * 0.5 - 0.38 * S);
        const poleTopY = L.statueBaseY + 1.95 * S;
        const banSocket = makeMesh('arena_banner_socket', makeRoundedBox(0.36 * S, 0.18 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStoneDark);
        banSocket.position.set(banX, L.plinthH + 0.07 * S, banZ);
        pedestalGroup.add(banSocket);

        makeStrutBetween('arena_banner_pole', [banX, L.plinthH + 0.10 * S, banZ], [banX, poleTopY, banZ], 0.038 * S, matIron, { parent: pedestalGroup, embed: 0.03 * S });
        const spearHead = makeMesh('arena_banner_finial', makeDiamondBlade(0.32 * S, 0.04 * S, 0.11 * S, 0.028 * S, 0.25), matGold);
        spearHead.position.set(banX, poleTopY - 0.02 * S, banZ);
        pedestalGroup.add(spearHead);

        const crossY = poleTopY - 0.24 * S;
        makeStrutBetween('arena_banner_crossbar', [banX - 0.44 * S, crossY, banZ + 0.04 * S], [banX + 0.44 * S, crossY, banZ + 0.04 * S], 0.026 * S, matGold, { parent: pedestalGroup, embed: 0.02 * S });

        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.48 * S, 0.024 * S, {
            segX: 10, segY: 14, topWidthRatio: 1.0, bottomWidthRatio: 0.86,
            curveZ: 0.07 * S, pleatAmp: 0.032 * S, pleatCount: 3, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('arena_banner_cloth', bannerGeo, matCloth));
        bannerCloth.position.set(banX, crossY - 0.01 * S, banZ + 0.045 * S);
        pedestalGroup.add(bannerCloth);

        const shieldX = -(L.pedW * 0.5 + 0.10 * S);
        const shieldZ = -0.32 * S;
        const shieldPts = [
            [0, 0], [0.34 * S, 0.02 * S], [0.38 * S, 0.05 * S], [0.36 * S, 0.08 * S],
            [0.14 * S, 0.09 * S], [0.09 * S, 0.14 * S], [0, 0.15 * S]
        ];
        const arenaShield = markNamedPart(makeMesh('arena_trophy_shield', makeLatheProfile(shieldPts, 20), matGold));
        arenaShield.position.set(shieldX, L.pedBaseY + 0.36 * S, shieldZ);
        arenaShield.rotation.set(0.12, -0.22, Math.PI * 0.5 + 0.24);
        pedestalGroup.add(arenaShield);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.wolfHeadY + 0.44 * S, L.wolfHeadZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(pedestalGroup, { name: 'col_arena_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wolfGroup, { name: 'col_arena_wolf', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}