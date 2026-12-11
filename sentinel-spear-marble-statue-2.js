// Asset: sentinel_spear_marble_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Monumental classical marble sentinel statue with Corinthian helm, bronze spear, aspis shield & stepped pedestal.
// Static diorama architecture contract: bottom-center pivot, +Z front, night uplighting & optional flanking braziers.

export const meta = {
    id: 'sentinel_spear_marble_statue',
    name: 'Sentinel Spear Marble Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_statue', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'sentinel', 'spear', 'marble', 'greco_roman', 'monument', 'classical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'weathered_ivory', 'obsidian_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.1 },
        hasBraziersAndLaurel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carrara Gold Sentinel',
            values: { colorway: 'carrara_gold', accentColor: '', pedestalHeight: 1.25, hasBraziersAndLaurel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Museum Ivory Plinth',
            values: { colorway: 'weathered_ivory', accentColor: '', pedestalHeight: 0.95, hasBraziersAndLaurel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Acropolis Guardian',
            values: { colorway: 'carrara_gold', accentColor: '', pedestalHeight: 1.65, hasBraziersAndLaurel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Torchlit Obsidian Watch',
            values: { colorway: 'obsidian_bronze', accentColor: '#FF9E2C', pedestalHeight: 1.35, hasBraziersAndLaurel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Bronze Monolith',
            values: { colorway: 'obsidian_bronze', accentColor: '#00E5FF', pedestalHeight: 1.45, hasBraziersAndLaurel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'greco_roman_marble_column',
        'classical_temple_brazier',
        'winged_victory_pedestal_statue',
        'laurel_archway_gate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
        makeTaperedTube, makeSmoothBlob, makeDiamondBlade, makeVinylHead,
        makeHelmetShell, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'weathered_ivory', 'obsidian_bronze'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.95, 1.65, 1.25);
    const hasBraziersAndLaurel = options.hasBraziersAndLaurel !== undefined ? Boolean(options.hasBraziersAndLaurel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziersAndLaurel, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gold: {
            marble: '#EFECE5',
            drapery: '#E3DED3',
            plinth: '#C9C3B7',
            bronze: '#D4A24C',
            darkBronze: '#6B5439',
            plaqueBg: '#3A3D45',
            glow: '#FF9E2C'
        },
        weathered_ivory: {
            marble: '#E2D8C5',
            drapery: '#D4C8B2',
            plinth: '#AFA593',
            bronze: '#B8925A',
            darkBronze: '#584836',
            plaqueBg: '#463F37',
            glow: '#FFBE42'
        },
        obsidian_bronze: {
            marble: '#3B414D',
            drapery: '#2E333E',
            plinth: '#232730',
            bronze: '#D8A854',
            darkBronze: '#4E3E2E',
            plaqueBg: '#191C22',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const step1H = 0.22 * S;
    const step2H = 0.18 * S;
    const corniceH = 0.16 * S;
    const figPlinthH = 0.12 * S;
    const dadoH = Math.max(0.45 * S, pedestalHeight * S - step1H - step2H - corniceH);
    const dadoBaseY = step1H + step2H - 0.02 * S;
    const corniceBaseY = dadoBaseY + dadoH - 0.02 * S;
    const figBaseY = corniceBaseY + corniceH + figPlinthH - 0.03 * S;
    const hipY = figBaseY + 0.88 * S;
    const torsoBaseY = hipY + 0.02 * S;
    const torsoH = 0.64 * S;
    const shoulderY = torsoBaseY + torsoH - 0.08 * S;
    const headH = 0.34 * S;
    const headCenterY = torsoBaseY + torsoH + 0.23 * S;
    const spearX = -0.44 * S;
    const spearZ = 0.14 * S;
    const spearShaftH = 2.48 * S;
    const spearBladeLen = 0.44 * S;

    const L = strictLayout({
        S,
        baseW: 1.92 * S,
        step1H,
        step2W: 1.54 * S,
        step2H,
        dadoW: 1.16 * S,
        dadoH,
        dadoBaseY,
        corniceW: 1.38 * S,
        corniceH,
        corniceBaseY,
        figPlinthW: 1.06 * S,
        figPlinthH,
        figBaseY,
        hipY,
        torsoBaseY,
        torsoH,
        shoulderY,
        headH,
        headCenterY,
        spearX,
        spearZ,
        spearShaftH,
        spearBladeLen,
        spearTopY: figBaseY + spearShaftH + spearBladeLen,
        rSpear: 0.028 * S,
        rShield: 0.44 * S
    });

    const matMarble = makeMat('mat_sentinel_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.54, metalness: 0.02, microKind: 'stone', aoBottom: 0.68
    });
    const matDrapery = makeMat('mat_sentinel_drapery', 'secondary_trim', {
        color: pal.drapery, roughness: 0.68, metalness: 0.02, microKind: 'stone', aoBottom: 0.62
    });
    const matPlinth = makeMat('mat_sentinel_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoBottom: 0.58
    });
    const matBronze = makeMat('mat_sentinel_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkBronze = makeMat('mat_sentinel_dark_bronze', 'metal_hardware', {
        color: pal.darkBronze, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGlow = makeMat('mat_sentinel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sentinel_marble) matByName.mat_sentinel_marble.color.set(p.marble);
        if (matByName.mat_sentinel_drapery) matByName.mat_sentinel_drapery.color.set(p.drapery);
        if (matByName.mat_sentinel_plinth) matByName.mat_sentinel_plinth.color.set(p.plinth);
        if (matByName.mat_sentinel_bronze) matByName.mat_sentinel_bronze.color.set(p.bronze);
        if (matByName.mat_sentinel_dark_bronze) matByName.mat_sentinel_dark_bronze.color.set(p.darkBronze);
        if (matByName.mat_sentinel_glow) {
            matByName.mat_sentinel_glow.color.set(g);
            setDayEmissive(matByName.mat_sentinel_glow, g, 0.20);
            setNightEmissive(matByName.mat_sentinel_glow, g, 1.65);
        }
    });

    // 1. Stepped Classical Marble Pedestal
    const step1 = markNamedPart(makeMesh('statue_plinth_step1', makeRoundedBox(L.baseW, L.step1H, L.baseW, 0.04 * S, 2, 2.5), matPlinth));
    step1.position.set(0, L.step1H * 0.5, 0);
    animGroup.add(step1);

    const step2 = markNamedPart(makeMesh('statue_plinth_step2', makeRoundedBox(L.step2W, L.step2H, L.step2W, 0.035 * S, 2, 2.5), matMarble));
    step2.position.set(0, L.step1H + L.step2H * 0.5 - 0.015 * S, 0);
    animGroup.add(step2);

    const dado = markNamedPart(makeMesh('statue_pedestal_dado', makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.03 * S, 2, 2.5, 0.94), matPlinth));
    dado.position.set(0, L.dadoBaseY + L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.dadoH - 0.04 * S, 0.16 * S, 0.02 * S, 2, 2.55, 0.96));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`statue_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matMarble);
            pil.position.set(sx * (L.dadoW * 0.45), L.dadoBaseY + L.dadoH * 0.5, sz * (L.dadoW * 0.45));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const cornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.035 * S, 2, 2.5, 1.06)), matMarble));
    cornice.position.set(0, L.corniceBaseY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const figPlinth = markNamedPart(makeMesh('statue_figure_plinth', makeRoundedBox(L.figPlinthW, L.figPlinthH, L.figPlinthW, 0.025 * S, 2, 2.5), matPlinth));
    figPlinth.position.set(0, L.corniceBaseY + L.corniceH + L.figPlinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(figPlinth);

    const bronzeFrieze = makeMesh('statue_cornice_frieze', makeRoundedBox(L.dadoW * 1.02, 0.055 * S, L.dadoW * 1.02, 0.014 * S, 1, 2.5), matBronze);
    bronzeFrieze.position.set(0, L.corniceBaseY - 0.015 * S, 0);
    animGroup.add(bronzeFrieze);

    // Front recessed inscription plaque + 512px classical decal
    const plaqueW = L.dadoW * 0.62;
    const plaqueH = Math.min(0.42 * S, L.dadoH * 0.58);
    const plaqueD = 0.08 * S;
    const plaqueCenterY = L.dadoBaseY + L.dadoH * 0.52;
    const dadoHalfZAtPlaque = L.dadoW * 0.5 * (1 - 0.06 * ((plaqueCenterY - plaqueH * 0.5 - L.dadoBaseY) / L.dadoH));

    const frontRecess = markNamedPart(makeMesh('statue_front_plaque_frame', makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.055 * S, 0.032 * S, 0.012 * S), matBronze));
    frontRecess.position.set(0, plaqueCenterY, dadoHalfZAtPlaque + plaqueD * 0.5 - 0.02 * S);
    animGroup.add(frontRecess);

    const matPlaqueDecal = makeCanvasDecal('mat_sentinel_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#E8C87A';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#F2DFB0';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CUSTOS VIGIL', w * 0.5, h * 0.42, w - 84);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillText('MCM · AETERNUM', w * 0.5, h * 0.72, w - 96);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('statue_inscription_decal', frontRecess, matPlaqueDecal, [plaqueW - 0.13 * S, plaqueH - 0.13 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Back relief panel & side bronze medallions for 360-degree polish
    const backRecess = makeMesh('statue_back_relief_panel', makeRecessedPanel(plaqueW * 0.92, plaqueH * 0.92, plaqueD, 0.05 * S, 0.03 * S, 0.012 * S), matMarble);
    backRecess.position.set(0, plaqueCenterY, -(dadoHalfZAtPlaque + plaqueD * 0.5 - 0.02 * S));
    backRecess.rotation.y = Math.PI;
    animGroup.add(backRecess);

    const medalGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.022 * S], [0.12 * S, 0.035 * S], [0.06 * S, 0.044 * S], [0, 0.048 * S]
    ], 16);
    for (const sx of [-1, 1]) {
        const medal = makeMesh(`statue_side_medallion_${sx > 0 ? 'l' : 'r'}`, medalGeo, matBronze);
        medal.position.set(sx * (dadoHalfZAtPlaque + 0.008 * S), plaqueCenterY, 0);
        medal.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(medal);
    }
    medalGeo.dispose();

    // 2. Sentinel Marble Figure (Contrapposto Lower Body & Greaves)
    const figureGroup = makeGroup('statue_sentinel_figure');
    animGroup.add(figureGroup);

    const buildLeg = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const hipX = sgn * 0.145 * S;
        const footX = sgn * 0.17 * S;
        const footZ = side === 'l' ? 0.10 * S : -0.05 * S;
        const kneeZ = side === 'l' ? 0.08 * S : -0.01 * S;
        const kneeY = L.figBaseY + 0.46 * S;

        const thighGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.092 * S, 0.14 * S], [0.108 * S, 0.34 * S], [0.112 * S, 0.44 * S], [0, 0.44 * S]
        ], 14, [1.0, 1.0, 1.06]);
        const thigh = makeMesh(`sentinel_thigh_${side}`, thighGeo, matMarble);
        thigh.position.set(hipX, kneeY - 0.02 * S, kneeZ * 0.55);
        thigh.rotation.x = side === 'l' ? -0.14 : 0.06;
        figureGroup.add(thigh);
        thighGeo.dispose();

        const shinGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.072 * S, 0.12 * S], [0.090 * S, 0.30 * S], [0.084 * S, 0.42 * S], [0, 0.42 * S]
        ], 14);
        const shin = makeMesh(`sentinel_greave_${side}`, shinGeo, matMarble);
        shin.position.set(footX, L.figBaseY + 0.05 * S, footZ * 0.85);
        shin.rotation.x = side === 'l' ? 0.06 : -0.08;
        figureGroup.add(shin);
        shinGeo.dispose();

        const kneeGuard = makeMesh(`sentinel_kneecop_${side}`, makeCurvedPatch(0.14 * S, 0.14 * S, 0.026 * S, 0.032 * S, 0.028 * S, { oval: 0.85 }), matBronze);
        kneeGuard.position.set((hipX + footX) * 0.5, kneeY + 0.01 * S, kneeZ + 0.088 * S);
        figureGroup.add(kneeGuard);

        const sandal = makeMesh(`sentinel_sandal_${side}`, makeRoundedBox(0.14 * S, 0.09 * S, 0.27 * S, 0.03 * S, 2, 2.4), matDarkBronze);
        sandal.position.set(footX, L.figBaseY + 0.028 * S, footZ + 0.05 * S);
        sandal.rotation.y = sgn * 0.14;
        figureGroup.add(sandal);
    };
    buildLeg('l');
    buildLeg('r');

    // Pteruges Tunic Skirt & Cingulum Belt
    const skirtGeo = makeLatheProfile([
        [0, 0], [0.29 * S, 0], [0.27 * S, 0.16 * S], [0.235 * S, 0.32 * S], [0, 0.32 * S]
    ], 16, [1.08, 1.0, 0.90]);
    const skirt = markNamedPart(makeMesh('sentinel_tunic_skirt', skirtGeo, matDrapery));
    skirt.position.set(0, L.hipY - 0.25 * S, 0);
    figureGroup.add(skirt);
    skirtGeo.dispose();

    const lappetGeo = makeRoundedBox(0.085 * S, 0.22 * S, 0.032 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const lap = makeMesh(`sentinel_pteruges_${i + 1}`, lappetGeo, i % 2 === 0 ? matMarble : matDrapery);
        lap.position.set(Math.sin(ang) * 0.255 * S, L.hipY - 0.10 * S, Math.cos(ang) * 0.22 * S);
        lap.rotation.y = ang;
        lap.rotation.x = -0.14;
        figureGroup.add(lap);
    }
    lappetGeo.dispose();

    const beltGeo = makeLatheProfile([
        [0, 0], [0.25 * S, 0], [0.262 * S, 0.045 * S], [0.25 * S, 0.09 * S], [0, 0.09 * S]
    ], 18, [1.08, 1.0, 0.88]);
    const belt = markNamedPart(makeMesh('sentinel_waist_belt', beltGeo, matBronze));
    belt.position.set(0, L.hipY - 0.01 * S, 0);
    figureGroup.add(belt);
    beltGeo.dispose();

    const buckle = makeMesh('sentinel_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.045 * S, 0.016 * S, 2, 2.5)), matBronze);
    buckle.position.set(0, L.hipY + 0.035 * S, 0.23 * S);
    figureGroup.add(buckle);

    // Sculpted Muscle Cuirass Torso
    const cuirassGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.225 * S, 0.14 * S], [0.265 * S, 0.34 * S],
        [0.295 * S, 0.52 * S], [0.24 * S, 0.62 * S], [0.12 * S, 0.66 * S], [0, 0.66 * S]
    ], 18, [1.14, 1.0, 0.78]);
    const cuirass = markNamedPart(makeMesh('sentinel_cuirass_torso', cuirassGeo, matMarble));
    cuirass.position.set(0, L.torsoBaseY, 0);
    figureGroup.add(cuirass);
    cuirassGeo.dispose();

    const pecGeo = makeCurvedPatch(0.16 * S, 0.13 * S, 0.025 * S, 0.022 * S, 0.02 * S, { oval: 0.78 });
    for (const sx of [-1, 1]) {
        const pec = makeMesh(`sentinel_pectoral_${sx > 0 ? 'l' : 'r'}`, pecGeo, matMarble);
        pec.position.set(sx * 0.115 * S, L.torsoBaseY + 0.43 * S, 0.205 * S);
        pec.rotation.y = sx * 0.18;
        figureGroup.add(pec);
    }
    pecGeo.dispose();

    const chestMedallion = makeMesh('sentinel_chest_emblem', makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.072 * S, 0.018 * S], [0.042 * S, 0.028 * S], [0, 0.032 * S]
    ], 14), matBronze);
    chestMedallion.position.set(0, L.torsoBaseY + 0.43 * S, 0.225 * S);
    chestMedallion.rotation.x = Math.PI * 0.5;
    figureGroup.add(chestMedallion);

    // Hero Asymmetric Draped Chlamys Cloak (Left Shoulder -> Sweeping Back)
    const cloakGeo = makeSubdividedSheet(0.62 * S, 1.24 * S, 0.045 * S, {
        segX: 10, segY: 12, topWidthRatio: 0.68, bottomWidthRatio: 1.26,
        curveZ: -0.16 * S, slopeZ: -0.10 * S, wrapCurvX: 1.05,
        pleatAmp: 0.036 * S, pleatCount: 5, centered: false
    });
    const cloak = markNamedPart(makeMesh('sentinel_chlamys_cloak', cloakGeo, matDrapery));
    cloak.position.set(0.05 * S, L.shoulderY + 0.06 * S, -0.19 * S);
    cloak.rotation.y = 0.08;
    figureGroup.add(cloak);
    cloakGeo.dispose();

    const sashPts = [
        [0.24 * S, L.shoulderY + 0.05 * S, 0.14 * S],
        [0.14 * S, L.torsoBaseY + 0.42 * S, 0.225 * S],
        [-0.08 * S, L.torsoBaseY + 0.22 * S, 0.23 * S],
        [-0.24 * S, L.hipY + 0.06 * S, 0.12 * S],
        [-0.22 * S, L.hipY + 0.04 * S, -0.16 * S],
        [0.18 * S, L.shoulderY + 0.04 * S, -0.19 * S]
    ];
    const sashGeo = makeTaperedTube(sashPts, 0.042 * S, 18, 8, { profile: 'strap', aspect: 0.45, closed: true });
    const sash = makeMesh('sentinel_shoulder_sash', sashGeo, matDrapery);
    figureGroup.add(sash);
    sashGeo.dispose();

    const fibula = makeMesh('sentinel_cloak_fibula', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.05 * S, 0.02 * S], [0, 0.028 * S]
    ], 12), matBronze);
    fibula.position.set(0.22 * S, L.shoulderY + 0.04 * S, 0.16 * S);
    fibula.rotation.x = Math.PI * 0.42;
    figureGroup.add(fibula);

    // Shoulders, Pauldrons & Articulated Sculpted Arms
    const pauldronGeo = makeCurvedPatch(0.24 * S, 0.22 * S, 0.032 * S, 0.065 * S, 0.055 * S, { oval: 0.85 });
    for (const sx of [-1, 1]) {
        const pld = makeMesh(`sentinel_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matBronze);
        pld.position.set(sx * 0.34 * S, L.shoulderY + 0.03 * S, 0.01 * S);
        pld.rotation.y = sx * Math.PI * 0.5;
        pld.rotation.x = -0.26;
        figureGroup.add(pld);
    }
    pauldronGeo.dispose();

    // Right Arm (-X): Raised & Gripping Vertical Spear
    const rHandPos = [L.spearX, L.shoulderY - 0.04 * S, L.spearZ];
    const rElbowPos = [-0.42 * S, L.shoulderY - 0.24 * S, -0.02 * S];
    const rShoulderPos = [-0.30 * S, L.shoulderY, 0.0];
    makeStrutBetween('sentinel_upper_arm_r', rShoulderPos, rElbowPos, [0.078 * S, 0.066 * S], matMarble, { parent: figureGroup, embed: 0.03 * S, radialSeg: 12 });
    makeStrutBetween('sentinel_forearm_r', rElbowPos, rHandPos, [0.068 * S, 0.058 * S], matMarble, { parent: figureGroup, embed: 0.03 * S, radialSeg: 12 });
    const rBracer = makeMesh('sentinel_bracer_r', makeRoundedBox(0.135 * S, 0.14 * S, 0.135 * S, 0.04 * S, 2, 2.4), matBronze);
    rBracer.position.set((rElbowPos[0] + rHandPos[0]) * 0.52, (rElbowPos[1] + rHandPos[1]) * 0.52, (rElbowPos[2] + rHandPos[2]) * 0.52);
    figureGroup.add(rBracer);
    const rFist = makeMesh('sentinel_hand_r', makeRoundedBox(0.115 * S, 0.115 * S, 0.125 * S, 0.035 * S, 2, 2.4), matMarble);
    rFist.position.set(rHandPos[0], rHandPos[1], rHandPos[2]);
    figureGroup.add(rFist);

    // Left Arm (+X): Holding Round Hoplite Shield
    const lShoulderPos = [0.30 * S, L.shoulderY, 0.0];
    const lElbowPos = [0.40 * S, L.shoulderY - 0.26 * S, -0.04 * S];
    const lHandPos = [0.38 * S, L.hipY + 0.16 * S, 0.12 * S];
    makeStrutBetween('sentinel_upper_arm_l', lShoulderPos, lElbowPos, [0.078 * S, 0.066 * S], matMarble, { parent: figureGroup, embed: 0.03 * S, radialSeg: 12 });
    makeStrutBetween('sentinel_forearm_l', lElbowPos, lHandPos, [0.068 * S, 0.058 * S], matMarble, { parent: figureGroup, embed: 0.03 * S, radialSeg: 12 });
    const lFist = makeMesh('sentinel_hand_l', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.032 * S, 2, 2.4), matMarble);
    lFist.position.set(lHandPos[0], lHandPos[1], lHandPos[2]);
    figureGroup.add(lFist);

    // 3. Sculpted Classical Head & Corinthian Plumed Helmet
    const neckGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.095 * S, 0.10 * S], [0.092 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const neck = makeMesh('sentinel_neck', neckGeo, matMarble);
    neck.position.set(0, L.torsoBaseY + L.torsoH - 0.02 * S, 0.01 * S);
    figureGroup.add(neck);
    neckGeo.dispose();

    const headGroup = makeGroup('sentinel_head_group');
    headGroup.position.set(0, L.headCenterY, 0.02 * S);
    figureGroup.add(headGroup);

    const headGeo = makeVinylHead(L.headH, 16);
    const headMesh = markNamedPart(makeMesh('sentinel_head', headGeo, matMarble));
    headGroup.add(headMesh);
    headGeo.dispose();

    const browRidge = makeMesh('sentinel_brow_ridge', makeRoundedBox(0.16 * S, 0.032 * S, 0.055 * S, 0.01 * S, 1, 2.4), matMarble);
    browRidge.position.set(0, 0.03 * S, L.headH * 0.44);
    headGroup.add(browRidge);

    const helmGeo = makeHelmetShell(L.headH, {
        style: 'combat_helm', expand: 1.11, crownExpand: 1.15, sideExpand: 1.10, backExpand: 1.12,
        wallThick: 0.022 * S, faceOpenHalfWDeg: 46, faceTopElevDeg: 22, faceBotElevDeg: -38,
        browPeak: 0.035 * S, browOverhang: 0.024 * S, cheekDropDeg: 24, napeFlare: 0.055 * S
    });
    const helmMesh = markNamedPart(makeMesh('sentinel_corinthian_helm', helmGeo, matBronze));
    headGroup.add(helmMesh);
    helmGeo.dispose();

    const nasalGuard = makeMesh('sentinel_helm_nasal', makeRoundedBox(0.028 * S, 0.11 * S, 0.032 * S, 0.008 * S, 1, 2.5), matBronze);
    nasalGuard.position.set(0, 0.005 * S, L.headH * 0.51);
    headGroup.add(nasalGuard);

    // Sweeping Corinthian Horsehair Crest Comb (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u=+Z, v=+Y)
    const crestPts = [
        [0.14 * S, 0.14 * S],
        [0.18 * S, 0.25 * S],
        [0.06 * S, 0.34 * S],
        [-0.10 * S, 0.35 * S],
        [-0.24 * S, 0.25 * S],
        [-0.31 * S, hasBraziersAndLaurel ? -0.02 * S : 0.08 * S],
        [-0.22 * S, hasBraziersAndLaurel ? 0.01 * S : 0.10 * S],
        [-0.14 * S, 0.18 * S],
        [0.02 * S, 0.20 * S]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.048 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const crestMesh = markNamedPart(makeMesh('sentinel_helm_crest', crestGeo, matDrapery));
    headGroup.add(crestMesh);
    crestGeo.dispose();

    const crestHolder = makeMesh('sentinel_crest_holder', makeRoundedBox(0.052 * S, 0.075 * S, 0.22 * S, 0.014 * S, 2, 2.5), matBronze);
    crestHolder.position.set(0, L.headH * 0.58, -0.02 * S);
    headGroup.add(crestHolder);

    // 4. Hero Sentinel Spear (Vertical, Planted into Plinth)
    const spearGroup = makeGroup('sentinel_spear_group');
    spearGroup.position.set(L.spearX, L.figBaseY - 0.02 * S, L.spearZ);
    figureGroup.add(spearGroup);

    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rSpear * 0.65, 0], [L.rSpear * 1.15, 0.16 * S], [L.rSpear, 0.28 * S],
        [L.rSpear * 0.96, L.spearShaftH - 0.12 * S], [L.rSpear * 1.45, L.spearShaftH], [0, L.spearShaftH]
    ], 12);
    const spearShaft = markNamedPart(makeMesh('sentinel_spear_shaft', shaftGeo, matDarkBronze));
    spearGroup.add(spearShaft);
    shaftGeo.dispose();

    const spearCollarGeo = makeLatheProfile([
        [0, 0], [L.rSpear * 1.55, 0], [L.rSpear * 1.75, 0.04 * S], [L.rSpear * 1.55, 0.08 * S], [0, 0.08 * S]
    ], 12);
    for (const [ci, cy] of [[1, 0.24 * S], [2, L.shoulderY - L.figBaseY - 0.14 * S], [3, L.spearShaftH - 0.04 * S]]) {
        const col = makeMesh(`sentinel_spear_collar_${ci}`, spearCollarGeo, matBronze);
        col.position.set(0, cy, 0);
        spearGroup.add(col);
    }
    spearCollarGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.spearBladeLen, 0.036 * S, 0.092 * S, 0.028 * S, 0.28));
    const spearBlade = markNamedPart(makeMesh('sentinel_spear_blade', bladeGeo, matBronze));
    spearBlade.position.set(0, L.spearShaftH - 0.02 * S, 0);
    spearBlade.rotation.y = Math.PI * 0.18;
    spearGroup.add(spearBlade);
    bladeGeo.dispose();

    // 5. Classical Round Hoplite Aspis Shield (Left Side)
    const shieldGroup = makeGroup('sentinel_shield_group');
    shieldGroup.position.set(0.45 * S, L.hipY + 0.16 * S, 0.16 * S);
    shieldGroup.rotation.set(0.08, 0.42, -0.10);
    figureGroup.add(shieldGroup);

    const shieldDishGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rShield * 0.90, 0.01 * S], [L.rShield, 0.02 * S],
        [L.rShield, 0.062 * S], [L.rShield * 0.88, 0.068 * S], [L.rShield * 0.55, 0.115 * S], [0, 0.138 * S]
    ], 24);
    const shieldDish = markNamedPart(makeMesh('sentinel_aspis_shield', shieldDishGeo, matMarble));
    shieldDish.rotation.z = -Math.PI * 0.5;
    shieldGroup.add(shieldDish);
    shieldDishGeo.dispose();

    const shieldRimGeo = makeLatheProfile([
        [L.rShield * 0.87, 0.015 * S], [L.rShield * 1.02, 0.015 * S],
        [L.rShield * 1.02, 0.068 * S], [L.rShield * 0.87, 0.072 * S], [L.rShield * 0.87, 0.015 * S]
    ], 24);
    const shieldRim = makeMesh('sentinel_shield_rim', shieldRimGeo, matBronze);
    shieldRim.rotation.z = -Math.PI * 0.5;
    shieldGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const shieldBossGeo = makeLatheProfile([
        [0, 0.125 * S], [0.11 * S, 0.125 * S], [0.095 * S, 0.155 * S], [0.045 * S, 0.175 * S], [0, 0.185 * S]
    ], 16);
    const shieldBoss = makeMesh('sentinel_shield_boss', shieldBossGeo, matBronze);
    shieldBoss.rotation.z = -Math.PI * 0.5;
    shieldGroup.add(shieldBoss);
    shieldBossGeo.dispose();

    const rayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.17 * S, 0.036 * S, 0.008 * S, 1, 2.5));
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ray = makeMesh(`sentinel_shield_emblem_ray_${ri + 1}`, rayGeo, matBronze);
        ray.position.set(0.115 * S, Math.sin(ang) * 0.21 * S, Math.cos(ang) * 0.21 * S);
        ray.rotation.x = -ang + Math.PI * 0.5;
        shieldGroup.add(ray);
    }
    rayGeo.dispose();

    // 6. Optional Structure Knob: Flanking Corner Braziers & Pedestal Laurel Accents
    if (hasBraziersAndLaurel) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.10 * S, 0.08 * S], [0.075 * S, 0.26 * S],
            [0.19 * S, 0.36 * S], [0.21 * S, 0.44 * S], [0.16 * S, 0.44 * S], [0.13 * S, 0.38 * S], [0, 0.37 * S]
        ], 16);
        const emberGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });

        for (const [bi, bxRatio] of [['l', 0.84], ['r', -0.84]]) {
            const brazier = markNamedPart(makeMesh(`statue_brazier_${bi}`, bowlGeo, matDarkBronze));
            placeOnPlinth(brazier, step1, { xRatio: bxRatio, zRatio: 0.82, margin: 0.14 * S, embed: 0.02 * S });
            animGroup.add(brazier);

            const ember = makeMesh(`statue_brazier_flame_${bi}`, emberGeo, matGlow, false);
            ember.position.set(brazier.position.x, brazier.position.y + 0.45 * S, brazier.position.z);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        const laurelGeo = makeTaperedTube([
            [-0.14 * S, 0.08 * S, 0], [-0.11 * S, 0.01 * S, 0],
            [0, -0.04 * S, 0], [0.11 * S, 0.01 * S, 0], [0.14 * S, 0.08 * S, 0]
        ], [0.014 * S, 0.026 * S, 0.032 * S, 0.026 * S, 0.014 * S], 12, 8);
        for (const sz of [1, -1]) {
            const laurel = makeMesh(`statue_pedestal_laurel_${sz > 0 ? 'f' : 'b'}`, laurelGeo, matBronze);
            laurel.position.set(0, L.dadoBaseY + L.dadoH - 0.14 * S, sz * (L.dadoW * 0.49 + 0.02 * S));
            animGroup.add(laurel);
        }
        laurelGeo.dispose();
    }

    // 7. Standard Architecture Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.baseW * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [L.spearX, L.spearTopY + 0.10 * S, L.spearZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('pedestal_offering', animGroup, [0, L.step1H + L.step2H, L.step2W * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_statue_pedestal',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.figBaseY) * 0.5, 0],
        halfExtents: [L.baseW * 0.5, L.figBaseY * 0.5, L.baseW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_statue_figure',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.figBaseY + 1.18 * S, 0.05 * S],
        halfExtents: [0.64 * S, 1.18 * S, 0.52 * S],
        layer: 'architecture'
    });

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