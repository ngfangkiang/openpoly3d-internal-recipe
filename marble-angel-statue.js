// Asset: marble_angel_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted classical marble angel on stepped Greco-Roman plinth with feathered wings, gilded scepter, halo & braziers.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'marble_angel_statue',
    name: 'Marble Angel Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_statue', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['statue', 'angel', 'marble', 'greco_roman', 'monument', 'sanctuary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'alabaster_rose', 'obsidian_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasHaloAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Gold Angel', values: { colorway: 'carrara_gold', accentColor: '', wingSpan: 1.0, hasHaloAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Alabaster', values: { colorway: 'alabaster_rose', accentColor: '', wingSpan: 0.85, hasHaloAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sanctuary Angel', values: { colorway: 'carrara_gold', accentColor: '', wingSpan: 1.2, hasHaloAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturne Sanctuary', values: { colorway: 'obsidian_gilded', accentColor: '#FF9E2C', wingSpan: 1.05, hasHaloAndBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Sentinel', values: { colorway: 'obsidian_gilded', accentColor: '#00E5FF', wingSpan: 1.1, hasHaloAndBraziers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_column_ruin', 'marble_fountain_basin', 'gilded_laurel_brazier', 'classical_temple_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeVinylHead,
        buildStylizedHairstyle, makeFeatherGeo, bakeConvexEdgeHighlight,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'alabaster_rose', 'obsidian_gilded'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.85, 1.2, 1.0);
    const hasHaloAndBraziers = options.hasHaloAndBraziers !== undefined ? Boolean(options.hasHaloAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasHaloAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gold: { plinth: '#CFC8BC', marble: '#F3EFE8', polished: '#FAF7F2', gilded: '#D4A24C', bronze: '#5B4C3E', laurel: '#4D7C52', glow: '#FF9E2C' },
        alabaster_rose: { plinth: '#CBBFB8', marble: '#F4E6DF', polished: '#FBF2EC', gilded: '#D89B72', bronze: '#634A42', laurel: '#56805B', glow: '#FFB76B' },
        obsidian_gilded: { plinth: '#363B45', marble: '#4A515E', polished: '#5D6574', gilded: '#E0B254', bronze: '#2A2E36', laurel: '#3D6B52', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wingSpan,
        plinth1W: 2.48 * S, plinth1H: 0.22 * S,
        plinth2W: 1.96 * S, plinth2H: 0.24 * S,
        pedW: 1.46 * S, pedH: 0.84 * S,
        corniceW: 1.66 * S, corniceH: 0.16 * S,
        daisH: 0.14 * S, rDais: 0.56 * S,
        skirtH: 1.18 * S, rSkirtBot: 0.44 * S, rSkirtTop: 0.22 * S,
        torsoH: 0.62 * S, headH: 0.46 * S, rNeck: 0.082 * S, neckH: 0.14 * S,
        wingArchLen: 1.18 * S * wingSpan,
        rHalo: 0.34 * S,
        rOrb: 0.085 * S
    });

    const matPlinth = makeMat('mat_statue_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', normalScale: 0.55, weathering: roleProfile.weatheringPreset
    });
    const matMarble = makeMat('mat_statue_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.54, metalness: 0.03,
        microKind: 'stone', normalScale: 0.28, aoBottom: 0.72, aoTop: 1.04
    });
    const matPolished = makeMat('mat_statue_polished', 'primary_surface', {
        color: pal.polished, roughness: 0.40, metalness: 0.04,
        clearcoat: 0.20, clearcoatRoughness: 0.32, aoBottom: 0.76, aoTop: 1.05
    });
    const matGilded = makeMat('mat_statue_gilded', 'metal_hardware', {
        color: pal.gilded, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_statue_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matLaurel = makeMat('mat_statue_laurel', 'cloth_accent', {
        color: pal.laurel, roughness: 0.76, metalness: 0.02
    });
    const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_plinth) matByName.mat_statue_plinth.color.set(p.plinth);
        if (matByName.mat_statue_marble) matByName.mat_statue_marble.color.set(p.marble);
        if (matByName.mat_statue_polished) matByName.mat_statue_polished.color.set(p.polished);
        if (matByName.mat_statue_gilded) matByName.mat_statue_gilded.color.set(p.gilded);
        if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
        if (matByName.mat_statue_laurel) matByName.mat_statue_laurel.color.set(p.laurel);
        if (matByName.mat_statue_glow) {
            matByName.mat_statue_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_glow, g, 0.30);
            setNightEmissive(matByName.mat_statue_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Classical Plinth & Pedestal ----
    const plinth1 = markNamedPart(makeMesh('statue_plinth_step1', bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1W, 0.05 * S, 2, 2.45)), matPlinth));
    plinth1.position.set(0, L.plinth1H * 0.5, 0);
    animGroup.add(plinth1);

    const plinth2Y = L.plinth1H - 0.012 * S;
    const plinth2 = markNamedPart(makeMesh('statue_plinth_step2', bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2W, 0.045 * S, 2, 2.45, 0.96)), matPlinth));
    plinth2.position.set(0, plinth2Y + L.plinth2H * 0.5, 0);
    animGroup.add(plinth2);

    const pedBaseY = plinth2Y + L.plinth2H - 0.015 * S;
    const pedDado = markNamedPart(makeMesh('statue_pedestal_dado', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.045 * S, 2, 2.5, 0.94)), matPlinth));
    pedDado.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedDado);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.pedH - 0.04 * S, 0.20 * S, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matMarble);
            pil.position.set(sx * (L.pedW * 0.46), pedBaseY + L.pedH * 0.5, sz * (L.pedW * 0.46));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const corniceY = pedBaseY + L.pedH - 0.015 * S;
    const cornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.04 * S, 2, 2.45, 1.05)), matMarble));
    cornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const trimBand = makeMesh('pedestal_gilded_band', makeRoundedBox(L.pedW * 0.99, 0.055 * S, L.pedW * 0.99, 0.015 * S, 1, 2.5), matGilded);
    trimBand.position.set(0, corniceY - 0.03 * S, 0);
    animGroup.add(trimBand);

    const frontPlaque = markNamedPart(makeMesh('statue_front_plaque', makeRecessedPanel(0.86 * S, 0.48 * S, 0.14 * S, 0.08 * S, 0.075 * S, 0.018 * S), matMarble));
    frontPlaque.position.set(0, pedBaseY + L.pedH * 0.50, L.pedW * 0.5 + 0.025 * S);
    animGroup.add(frontPlaque);

    const matPlaqueDecal = makeCanvasDecal('mat_statue_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.bronze, primaryColor: pal.gilded, accentColor: pal.polished });
        ctx2d.fillStyle = pal.polished;
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAX AETERNA', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('statue_plaque_inscription', frontPlaque, matPlaqueDecal, [0.68 * S, 0.32 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const backRelief = makeMesh('statue_back_relief', makeRecessedPanel(0.80 * S, 0.44 * S, 0.12 * S, 0.07 * S, 0.06 * S, 0.016 * S), matMarble);
    backRelief.position.set(0, pedBaseY + L.pedH * 0.50, -(L.pedW * 0.5 + 0.022 * S));
    backRelief.rotation.y = Math.PI;
    animGroup.add(backRelief);

    const daisBaseY = corniceY + L.corniceH - 0.015 * S;
    const daisGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDais * 1.04, 0], [L.rDais * 1.04, L.daisH * 0.32],
        [L.rDais * 0.94, L.daisH * 0.55], [L.rDais * 0.96, L.daisH * 0.85],
        [L.rDais * 0.88, L.daisH], [0, L.daisH]
    ], 24));
    const daisMesh = markNamedPart(makeMesh('statue_dais_drum', daisGeo, matMarble));
    daisMesh.position.set(0, daisBaseY, 0);
    animGroup.add(daisMesh);
    daisGeo.dispose();

    // Asymmetric classical laurel amphora on front-left tier2 corner
    const amphoraGroup = makeGroup('plinth_laurel_amphora_grp');
    const amphGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.075 * S, 0.06 * S], [0.145 * S, 0.18 * S],
        [0.135 * S, 0.28 * S], [0.072 * S, 0.36 * S], [0.105 * S, 0.41 * S],
        [0.088 * S, 0.42 * S], [0, 0.37 * S]
    ], 16);
    const amphBody = markNamedPart(makeMesh('plinth_amphora_body', amphGeo, matBronze));
    amphoraGroup.add(amphBody);
    amphGeo.dispose();
    const laurelBush = makeMesh('plinth_amphora_laurel', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.1 }), matLaurel);
    laurelBush.position.set(0, 0.44 * S, 0);
    amphoraGroup.add(laurelBush);
    placeOnPlinth(amphoraGroup, plinth2, { xRatio: 0.78, zRatio: 0.78, margin: 0.08 * S, embed: 0.015 * S });
    animGroup.add(amphoraGroup);

    // ---- 2. Sculpted Angel Robe & Torso ----
    const figureBaseY = daisBaseY + L.daisH - 0.02 * S;
    const skirtGeo = makeLatheProfile([
        [0, 0], [L.rSkirtBot, 0], [L.rSkirtBot * 0.98, L.skirtH * 0.12],
        [L.rSkirtBot * 0.86, L.skirtH * 0.35], [L.rSkirtBot * 0.68, L.skirtH * 0.68],
        [L.rSkirtTop * 1.10, L.skirtH * 0.88], [L.rSkirtTop, L.skirtH], [0, L.skirtH]
    ], 24);
    const skirtMesh = markNamedPart(makeMesh('angel_robe_skirt', skirtGeo, matMarble));
    skirtMesh.position.set(0, figureBaseY, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const pleatAngles = [0.22, -0.26, 0.88, -0.92, 2.35, -2.35];
    for (let pi = 0; pi < pleatAngles.length; pi++) {
        const ang = pleatAngles[pi];
        const sinA = Math.sin(ang), cosA = Math.cos(ang);
        const pleatPts = [
            [sinA * L.rSkirtBot * 0.96, figureBaseY + 0.04 * S, cosA * L.rSkirtBot * 0.96],
            [sinA * L.rSkirtBot * 0.80, figureBaseY + L.skirtH * 0.44, cosA * L.rSkirtBot * 0.80],
            [sinA * L.rSkirtTop * 1.02, figureBaseY + L.skirtH * 0.94, cosA * L.rSkirtTop * 1.02]
        ];
        const pleatGeo = makeTaperedTube(pleatPts, [0.055 * S, 0.042 * S, 0.026 * S], 10, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`angel_robe_pleat_${pi + 1}`, pleatGeo, matMarble));
        pleatGeo.dispose();
    }

    const torsoBaseY = figureBaseY + L.skirtH - 0.05 * S;
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth: 0.92,
        chestRx: 0.24 * S, chestRz: 0.175 * S, waistTuck: 0.74, hipFlare: 1.04
    });
    const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 18 });
    const torsoMesh = markNamedPart(makeMesh('angel_torso', torsoGeo, matPolished));
    torsoMesh.position.set(0, torsoBaseY, 0);
    animGroup.add(torsoMesh);
    torsoGeo.dispose();

    const chitonGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.012 * S, thickness: 0.018 * S, hemFlare: 0.015 * S
    });
    const chitonMesh = markNamedPart(makeMesh('angel_chiton_tunic', chitonGeo, matMarble));
    chitonMesh.position.set(0, torsoBaseY, 0);
    animGroup.add(chitonMesh);
    chitonGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.06, L.torsoH * 0.24, {
        clearance: 0.010 * S, thickness: 0.020 * S, overOuterGarment: true, isTrimBand: true
    });
    const sashMesh = markNamedPart(makeMesh('angel_gilded_sash', sashGeo, matGilded));
    sashMesh.position.set(0, torsoBaseY, 0);
    animGroup.add(sashMesh);
    sashGeo.dispose();

    // Asymmetric draped sash tail sweeping down the left hip
    const sashTailPts = [
        [0.16 * S, torsoBaseY + L.torsoH * 0.12, 0.15 * S],
        [0.24 * S, figureBaseY + L.skirtH * 0.72, 0.22 * S],
        [0.30 * S, figureBaseY + L.skirtH * 0.34, 0.28 * S]
    ];
    const sashTailGeo = makeTaperedTube(sashTailPts, [0.048 * S, 0.056 * S, 0.032 * S], 12, 8, { profile: 'ribbon', aspect: 0.35 });
    animGroup.add(markNamedPart(makeMesh('angel_sash_drape', sashTailGeo, matGilded)));
    sashTailGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.185 * S, 0.03 * S], [0.135 * S, 0.075 * S], [0, 0.075 * S]
    ], 18);
    const collarMesh = makeMesh('angel_shoulder_collar', collarGeo, matGilded);
    collarMesh.position.set(0, torsoBaseY + L.torsoH - 0.03 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // ---- 3. Head, Serene Face, Classical Hair & Laurel Crown ----
    const neckBaseY = torsoBaseY + L.torsoH - 0.015 * S;
    const neckGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.12, 0], [L.rNeck * 0.96, L.neckH * 0.55], [L.rNeck * 1.04, L.neckH], [0, L.neckH]
    ], 14);
    const neckMesh = makeMesh('angel_neck', neckGeo, matPolished);
    neckMesh.position.set(0, neckBaseY, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const headGroup = makeGroup('angel_head_grp');
    headGroup.position.set(0, neckBaseY + L.neckH - 0.03 * S, 0.01 * S);
    headGroup.rotation.set(0.08, -0.04, 0);
    animGroup.add(headGroup);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('angel_head', makeVinylHead(L.headH, 20), matPolished));
    headMesh.position.set(0, headCenterY, 0);
    headGroup.add(headMesh);

    const noseMesh = makeMesh('angel_nose', makeRoundedBox(0.036 * S, 0.068 * S, 0.042 * S, 0.014 * S, 2, 2.3), matPolished);
    noseMesh.position.set(0, headCenterY - 0.02 * S, L.headH * 0.45);
    noseMesh.rotation.x = -0.18;
    headGroup.add(noseMesh);

    for (const sgn of [-1, 1]) {
        const lidPts = [
            [sgn * 0.045 * S, headCenterY + 0.012 * S, L.headH * 0.43],
            [sgn * 0.082 * S, headCenterY + 0.002 * S, L.headH * 0.415],
            [sgn * 0.118 * S, headCenterY + 0.014 * S, L.headH * 0.375]
        ];
        const lidGeo = makeTaperedTube(lidPts, [0.008 * S, 0.011 * S, 0.007 * S], 8, 6);
        headGroup.add(makeMesh(`angel_eyelid_${sgn > 0 ? 'l' : 'r'}`, lidGeo, matMarble));
        lidGeo.dispose();
    }

    const hairRes = buildStylizedHairstyle(L.headH, 'mage_waves', matMarble, {
        name: 'angel_classical_hair', crownExpand: 0.04, sideExpand: 0.04, backExpand: 0.05
    });
    hairRes.group.position.set(0, headCenterY, 0);
    headGroup.add(hairRes.group);

    const crownPts = [];
    for (let ci = 0; ci < 16; ci++) {
        const a = (ci / 16) * Math.PI * 2;
        crownPts.push([Math.sin(a) * L.headH * 0.50, headCenterY + L.headH * 0.24 - Math.cos(a) * 0.03 * S, Math.cos(a) * L.headH * 0.50]);
    }
    const crownGeo = makeTaperedTube(crownPts, 0.018 * S, 20, 8, { closed: true });
    headGroup.add(markNamedPart(makeMesh('angel_laurel_crown', crownGeo, matGilded)));
    crownGeo.dispose();

    // ---- 4. Sculpted Arms, Sacred Scroll (Left) & Blessing Scepter (Right) ----
    const shoulderY = torsoBaseY + L.torsoH * 0.84;
    const armLPts = [
        [0.24 * S, shoulderY, 0.0],
        [0.32 * S, shoulderY - 0.24 * S, 0.12 * S],
        [0.14 * S, shoulderY - 0.32 * S, 0.28 * S]
    ];
    const armLGeo = makeTaperedTube(armLPts, [0.088 * S, 0.072 * S, 0.052 * S], 12, 10);
    animGroup.add(markNamedPart(makeMesh('angel_arm_l', armLGeo, matMarble)));
    armLGeo.dispose();

    const handL = makeMesh('angel_hand_l', makeRoundedBox(0.085 * S, 0.072 * S, 0.095 * S, 0.028 * S, 2, 2.3), matPolished);
    handL.position.set(0.11 * S, shoulderY - 0.32 * S, 0.30 * S);
    animGroup.add(handL);

    const scrollGeo = makeLatheProfile([
        [0, -0.15 * S], [0.046 * S, -0.15 * S], [0.042 * S, 0.15 * S], [0, 0.15 * S]
    ], 12);
    scrollGeo.rotateZ(Math.PI * 0.42);
    const scrollMesh = markNamedPart(makeMesh('angel_sacred_scroll', scrollGeo, matPolished));
    scrollMesh.position.set(0.08 * S, shoulderY - 0.30 * S, 0.32 * S);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const armRPts = [
        [-0.24 * S, shoulderY, 0.0],
        [-0.38 * S, shoulderY - 0.16 * S, 0.14 * S],
        [-0.36 * S, shoulderY + 0.08 * S, 0.26 * S]
    ];
    const armRGeo = makeTaperedTube(armRPts, [0.088 * S, 0.072 * S, 0.052 * S], 12, 10);
    animGroup.add(markNamedPart(makeMesh('angel_arm_r', armRGeo, matMarble)));
    armRGeo.dispose();

    const handR = makeMesh('angel_hand_r', makeRoundedBox(0.085 * S, 0.075 * S, 0.095 * S, 0.028 * S, 2, 2.3), matPolished);
    handR.position.set(-0.36 * S, shoulderY + 0.10 * S, 0.27 * S);
    animGroup.add(handR);

    const scepterX = -0.37 * S, scepterZ = 0.28 * S;
    makeStrutBetween('angel_scepter_shaft', [scepterX, figureBaseY + 0.04 * S, scepterZ], [scepterX, shoulderY + 0.72 * S, scepterZ], 0.022 * S, matGilded, { parent: animGroup, embed: 0.02 * S });
    const finialGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.036 * S, 0.06 * S], [0.068 * S, 0.11 * S], [0, 0.14 * S]
    ], 12);
    const scepterFinial = markNamedPart(makeMesh('angel_scepter_finial', finialGeo, matGilded));
    scepterFinial.position.set(scepterX, shoulderY + 0.68 * S, scepterZ);
    animGroup.add(scepterFinial);
    finialGeo.dispose();

    const scepterOrb = markNamedPart(makeMesh('angel_scepter_orb', new THREE.SphereGeometry(L.rOrb, 12, 10), matGlow, false));
    scepterOrb.position.set(scepterX, shoulderY + 0.85 * S, scepterZ);
    animGroup.add(scepterOrb);

    // ---- 5. Grand Sculpted Feathered Angel Wings ----
    const wingHubY = torsoBaseY + L.torsoH * 0.76;
    const wingHubZ = -0.17 * S;
    const wingHub = markNamedPart(makeMesh('angel_wing_hub', makeRoundedBox(0.32 * S, 0.24 * S, 0.14 * S, 0.04 * S, 2, 2.4), matGilded));
    wingHub.position.set(0, wingHubY, wingHubZ);
    animGroup.add(wingHub);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const archPts = [
            [sgn * 0.12 * S, wingHubY, wingHubZ],
            [sgn * (0.48 * S * wingSpan), wingHubY + 0.42 * S, wingHubZ - 0.18 * S],
            [sgn * (0.94 * S * wingSpan), wingHubY + 0.34 * S, wingHubZ - 0.34 * S],
            [sgn * (1.24 * S * wingSpan), wingHubY - 0.06 * S, wingHubZ - 0.44 * S]
        ];
        const archGeo = makeTaperedTube(archPts, [0.068 * S, 0.060 * S, 0.044 * S, 0.022 * S], 14, 10);
        animGroup.add(markNamedPart(makeMesh(`angel_wing_arch_${side}`, archGeo, matMarble)));
        archGeo.dispose();

        const primarySpecs = [
            { t: 0.22, len: 0.66 * S, w: 0.145 * S, pitch: 1.48, yaw: 0.16 },
            { t: 0.36, len: 0.80 * S, w: 0.155 * S, pitch: 1.40, yaw: 0.24 },
            { t: 0.50, len: 0.94 * S, w: 0.160 * S, pitch: 1.32, yaw: 0.32 },
            { t: 0.64, len: 1.04 * S, w: 0.162 * S, pitch: 1.24, yaw: 0.40 },
            { t: 0.78, len: 1.08 * S, w: 0.155 * S, pitch: 1.16, yaw: 0.48 },
            { t: 0.92, len: 0.96 * S, w: 0.140 * S, pitch: 1.08, yaw: 0.56 }
        ];
        const curve = new THREE.CatmullRomCurve3(archPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));

        for (let fi = 0; fi < primarySpecs.length; fi++) {
            const spec = primarySpecs[fi];
            const pt = curve.getPoint(spec.t);
            const fGeo = makeFeatherGeo(spec.len, spec.w, 0.028 * S, { side, style: 'avian_organic', droop: 0.08, curveX: sgn * 0.06 });
            const fMesh = makeMesh(`angel_wing_primary_${side}_${fi + 1}`, fGeo, matMarble);
            fMesh.position.set(pt.x, pt.y, pt.z - 0.015 * S - fi * 0.004 * S);
            fMesh.rotation.set(spec.pitch, sgn * (Math.PI - spec.yaw), sgn * (-0.18 - fi * 0.05));
            animGroup.add(fMesh);
            fGeo.dispose();
        }

        for (let ci = 0; ci < 4; ci++) {
            const t = 0.24 + ci * 0.20;
            const pt = curve.getPoint(t);
            const cGeo = makeFeatherGeo(0.46 * S + ci * 0.05 * S, 0.145 * S, 0.026 * S, { side, style: 'avian_organic', droop: 0.06 });
            const cMesh = makeMesh(`angel_wing_covert_${side}_${ci + 1}`, cGeo, matPolished);
            cMesh.position.set(pt.x, pt.y + 0.015 * S, pt.z + 0.026 * S - ci * 0.004 * S);
            cMesh.rotation.set(1.42 - ci * 0.08, sgn * (Math.PI - (0.20 + ci * 0.08)), sgn * (-0.14 - ci * 0.04));
            animGroup.add(cMesh);
            cGeo.dispose();
        }
    }

    // ---- 6. Optional Gilded Halo & Flanking Plinth Braziers ----
    const haloCenterY = neckBaseY + L.neckH + L.headH * 0.56;
    const haloZ = -0.16 * S;
    if (hasHaloAndBraziers) {
        makeStrutBetween('angel_halo_strut', [0, wingHubY + 0.04 * S, wingHubZ], [0, haloCenterY - L.rHalo + 0.03 * S, haloZ], 0.020 * S, matGilded, { parent: animGroup, embed: 0.02 * S });

        const haloPts = [];
        for (let hi = 0; hi < 24; hi++) {
            const a = (hi / 24) * Math.PI * 2;
            haloPts.push([Math.sin(a) * L.rHalo, haloCenterY + Math.cos(a) * L.rHalo, haloZ]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.022 * S, 28, 8, { closed: true });
        animGroup.add(markNamedPart(makeMesh('angel_gilded_halo', haloGeo, matGilded)));
        haloGeo.dispose();

        for (let ri = -3; ri <= 3; ri++) {
            const ang = ri * 0.34;
            const rLen = (ri % 2 === 0 ? 0.16 : 0.11) * S;
            makeStrutBetween(
                `angel_halo_ray_${ri + 4}`,
                [Math.sin(ang) * L.rHalo, haloCenterY + Math.cos(ang) * L.rHalo, haloZ],
                [Math.sin(ang) * (L.rHalo + rLen), haloCenterY + Math.cos(ang) * (L.rHalo + rLen), haloZ],
                [0.014 * S, 0.005 * S], matGilded, { parent: animGroup, embed: 0.012 * S }
            );
        }

        const haloGem = makeMesh('angel_halo_gem', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        haloGem.position.set(0, haloCenterY + L.rHalo, haloZ + 0.01 * S);
        animGroup.add(haloGem);

        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.09 * S, 0.14 * S], [0.075 * S, 0.34 * S],
            [0.20 * S, 0.44 * S], [0.22 * S, 0.52 * S], [0.17 * S, 0.52 * S], [0, 0.44 * S]
        ], 16);
        const emberGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

        for (const sgn of [-1, 1]) {
            const bGrp = makeGroup(`plinth_brazier_${sgn > 0 ? 'l' : 'r'}_grp`);
            const bowl = markNamedPart(makeMesh(`plinth_brazier_bowl_${sgn > 0 ? 'l' : 'r'}`, brazierBowlGeo, matBronze));
            const ember = makeMesh(`plinth_brazier_ember_${sgn > 0 ? 'l' : 'r'}`, emberGeo, matGlow, false);
            ember.position.set(0, 0.50 * S, 0);
            bGrp.add(bowl, ember);
            placeOnPlinth(bGrp, plinth1, { xRatio: sgn * 0.78, zRatio: 0.76, margin: 0.10 * S, embed: 0.015 * S });
            animGroup.add(bGrp);
        }
        brazierBowlGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    const apexY = hasHaloAndBraziers ? haloCenterY + L.rHalo + 0.18 * S : neckBaseY + L.neckH + L.headH + 0.06 * S;
    addSocket('front_entry', animGroup, [0, L.plinth1H, L.plinth1W * 0.5 + 0.25 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, apexY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('offering_slot', animGroup, [0, plinth2Y + L.plinth2H, L.plinth2W * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth1, plinth2, pedDado, cornice], { name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([skirtMesh, torsoMesh, headMesh, wingHub], { name: 'col_statue_figure', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}