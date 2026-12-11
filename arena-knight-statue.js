// Asset: arena_knight_statue | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Monumental vinyl-heroic arena knight statue on a stepped heraldic pedestal with greatsword, shield, cape, braziers, and tournament banner.

export const meta = {
    id: 'arena_knight_statue',
    name: 'Arena Knight Statue',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'knight', 'arena', 'monument', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marble_gilded', options: ['marble_gilded', 'bronze_verdigris', 'obsidian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasShieldAndCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Marble Champion', values: { colorway: 'marble_gilded', accentColor: '', pedestalHeight: 1.6, hasBraziersAndBanner: true, hasShieldAndCape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Arena Shrine', values: { colorway: 'marble_gilded', accentColor: '', pedestalHeight: 1.2, hasBraziersAndBanner: false, hasShieldAndCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bronze Colossus', values: { colorway: 'bronze_verdigris', accentColor: '', pedestalHeight: 2.0, hasBraziersAndBanner: true, hasShieldAndCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Torchlit Obsidian Sentinel', values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', pedestalHeight: 1.8, hasBraziersAndBanner: true, hasShieldAndCape: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low Plinth Shieldbearer', values: { colorway: 'bronze_verdigris', accentColor: '#FFBE42', pedestalHeight: 1.4, hasBraziersAndBanner: false, hasShieldAndCape: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['arena_colosseum_arch', 'gladiator_weapon_rack', 'medieval_tournament_banner', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSubdividedSheet,
        makeDiamondBlade, makeHelmetShell, makeHelmetVisor, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marble_gilded', 'bronze_verdigris', 'obsidian_iron'], 'marble_gilded');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 1.2, 2.0, 1.6);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const hasShieldAndCape = options.hasShieldAndCape !== undefined ? Boolean(options.hasShieldAndCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziersAndBanner, hasShieldAndCape, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marble_gilded: { stone: '#8B9098', armor: '#D9D5CC', trim: '#D4A24C', iron: '#3E4550', cloth: '#B8333E', glow: '#FF9E2C', armorMetal: 0.14, armorRough: 0.44 },
        bronze_verdigris: { stone: '#6E777A', armor: '#8B6D4B', trim: '#C9A45A', iron: '#3A4644', cloth: '#2B5E58', glow: '#FFBE42', armorMetal: 0.48, armorRough: 0.38 },
        obsidian_iron: { stone: '#4B505A', armor: '#383F4B', trim: '#B8C4D0', iron: '#2A2F38', cloth: '#7E2B42', glow: '#FF7B29', armorMetal: 0.54, armorRough: 0.34 }
    };
    const pal = PALETTES[colorway] || PALETTES.marble_gilded;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const midStepH = 0.22 * S;
    const shaftH = pedestalHeight * S;
    const corniceH = 0.22 * S;
    const daisH = 0.14 * S;
    const daisTopY = plinthH + midStepH + shaftH + corniceH + daisH - 0.08 * S;
    const helmH = 0.62 * S;
    const legH = 1.18 * S;
    const torsoH = 0.96 * S;
    const waistY = daisTopY + legH;
    const shoulderY = waistY + torsoH * 0.84;
    const neckTopY = waistY + torsoH;
    const headCenterY = neckTopY + helmH * 0.46;
    const crestTopY = headCenterY + helmH * 0.92;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        plinthW: 3.05 * S, plinthH, plinthD: 3.05 * S,
        midStepW: 2.38 * S, midStepH, midStepD: 2.38 * S,
        shaftW: 1.72 * S, shaftH, shaftD: 1.72 * S,
        corniceW: 2.02 * S, corniceH, corniceD: 2.02 * S,
        daisW: 1.62 * S, daisH, daisD: 1.62 * S,
        daisTopY,
        legH, torsoH, waistY, shoulderY, neckTopY, helmH, headCenterY, crestTopY,
        hipSpreadX: 0.24 * S,
        shoulderHalfW: 0.50 * S,
        swordZ: 0.44 * S,
        hasBraziersAndBanner,
        hasShieldAndCape
    });

    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_statue_armor', 'primary_surface', {
        color: pal.armor, roughness: pal.armorRough, metalness: pal.armorMetal, hdrMetalness: 0.82,
        microKind: 'stone', normalScale: 0.35
    });
    const matTrim = makeMat('mat_statue_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_statue_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_statue_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_statue_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marble_gilded;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_armor) {
            matByName.mat_statue_armor.color.set(p.armor);
            setBasePbr(matByName.mat_statue_armor, { roughness: p.armorRough, metalness: p.armorMetal, hdrMetalness: 0.82 });
        }
        if (matByName.mat_statue_trim) matByName.mat_statue_trim.color.set(p.trim);
        if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
        if (matByName.mat_statue_cloth) matByName.mat_statue_cloth.color.set(p.cloth);
        if (matByName.mat_statue_ember) {
            matByName.mat_statue_ember.color.set(g);
            setDayEmissive(matByName.mat_statue_ember, g, 0.26);
            setNightEmissive(matByName.mat_statue_ember, g, 1.65);
        }
    });

    const pedestalGroup = makeGroup('arena_pedestal_group');
    animGroup.add(pedestalGroup);

    const plinthBase = markNamedPart(makeMesh('statue_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, L.smooth, 0.96)), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    pedestalGroup.add(plinthBase);

    const midStepY = L.plinthH - 0.02 * S;
    const midStep = markNamedPart(makeMesh('statue_plinth_mid', bakeConvexEdgeHighlight(makeRoundedBox(L.midStepW, L.midStepH, L.midStepD, 0.06 * S, 2, L.smooth, 0.95)), matStone));
    midStep.position.set(0, midStepY + L.midStepH * 0.5, 0);
    pedestalGroup.add(midStep);

    const shaftBaseY = midStepY + L.midStepH - 0.02 * S;
    const pedShaft = markNamedPart(makeMesh('statue_pedestal_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.5, 0.92)), matStone));
    pedShaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    pedestalGroup.add(pedShaft);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.shaftH - 0.06 * S, 0.24 * S, 0.03 * S, 2, 2.6, 0.94));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
            pil.position.set(sx * (L.shaftW * 0.44), shaftBaseY + L.shaftH * 0.5, sz * (L.shaftD * 0.44));
            pedestalGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const shaftMidY = shaftBaseY + L.shaftH * 0.52;
    const shaftZAtMid = L.shaftD * 0.5 * (1 - 0.08 * 0.52);
    const frontPlaqueBay = markNamedPart(makeMesh('pedestal_front_plaque_bay', makeRecessedPanel(0.96 * S, 0.86 * S, 0.16 * S, 0.09 * S, 0.08 * S, 0.02 * S), matTrim));
    frontPlaqueBay.position.set(0, shaftMidY, shaftZAtMid + 0.04 * S);
    pedestalGroup.add(frontPlaqueBay);

    const plaqueMat = makeCanvasDecal('mat_arena_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2E3440', primaryColor: '#E5B852', accentColor: pal.cloth });
        ctx2d.fillStyle = '#F5E8C8';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VICTOR ARENAE', w * 0.5, h * 0.86, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('pedestal_front_crest', frontPlaqueBay, plaqueMat, [0.72 * S, 0.64 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.006 * S, parent: pedestalGroup
    });

    const rearReliefBay = makeMesh('pedestal_rear_relief_bay', makeRecessedPanel(0.88 * S, 0.78 * S, 0.14 * S, 0.09 * S, 0.07 * S, 0.02 * S), matStone);
    rearReliefBay.position.set(0, shaftMidY, -(shaftZAtMid + 0.03 * S));
    rearReliefBay.rotation.y = Math.PI;
    pedestalGroup.add(rearReliefBay);

    const rearCrestBoss = makeMesh('pedestal_rear_boss', makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.45 })), matTrim);
    rearCrestBoss.position.set(0, shaftMidY, -(shaftZAtMid + 0.05 * S));
    pedestalGroup.add(rearCrestBoss);

    const corniceBaseY = shaftBaseY + L.shaftH - 0.02 * S;
    const pedCornice = markNamedPart(makeMesh('statue_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.05 * S, 2, 2.45, 1.08)), matStone));
    pedCornice.position.set(0, corniceBaseY + L.corniceH * 0.5, 0);
    pedestalGroup.add(pedCornice);

    const corniceBand = makeMesh('pedestal_gilded_band', makeRoundedBox(L.corniceW + 0.04 * S, 0.055 * S, L.corniceD + 0.04 * S, 0.016 * S, 1, 2.6), matTrim);
    corniceBand.position.set(0, corniceBaseY + L.corniceH * 0.74, 0);
    pedestalGroup.add(corniceBand);

    const daisBaseY = corniceBaseY + L.corniceH - 0.02 * S;
    const knightDais = markNamedPart(makeMesh('statue_knight_dais', bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.04 * S, 2, 2.5, 0.96)), matStone));
    knightDais.position.set(0, daisBaseY + L.daisH * 0.5, 0);
    pedestalGroup.add(knightDais);

    const statueGroup = makeGroup('arena_knight_figure_group');
    animGroup.add(statueGroup);

    const greaveGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.13 * S, 0.14 * S], [0.155 * S, 0.48 * S], [0.145 * S, 0.62 * S], [0, 0.62 * S]
    ], 14, [1.0, 1.0, 1.08]);
    const thighGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.175 * S, 0.28 * S], [0.19 * S, 0.58 * S], [0, 0.58 * S]
    ], 14, [1.02, 1.0, 1.08]);
    const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.42 * S, 0.05 * S, 2, 2.35, 0.88));
    const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.20 * S, 0.05 * S, 1.6, 1.2, { segX: 6, segY: 5, oval: 0.7 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const footX = sgn * (L.hipSpreadX + 0.05 * S);
        const footYaw = sgn * 0.22;

        const sab = markNamedPart(makeMesh(`knight_sabaton_${tag}`, sabatonGeo, matArmor));
        sab.position.set(footX, L.daisTopY + 0.06 * S, 0.06 * S);
        sab.rotation.y = footYaw;
        statueGroup.add(sab);

        const greave = makeMesh(`knight_greave_${tag}`, greaveGeo, matArmor);
        greave.position.set(footX, L.daisTopY + 0.10 * S, 0.0);
        greave.rotation.z = sgn * 0.04;
        statueGroup.add(greave);

        const poleyn = makeMesh(`knight_poleyn_${tag}`, poleynGeo, matTrim);
        poleyn.position.set(footX * 0.96, L.daisTopY + 0.68 * S, 0.14 * S);
        poleyn.rotation.y = footYaw * 0.5;
        statueGroup.add(poleyn);

        const thigh = makeMesh(`knight_cuisse_${tag}`, thighGeo, matArmor);
        thigh.position.set(sgn * L.hipSpreadX, L.daisTopY + 0.64 * S, 0.0);
        thigh.rotation.z = -sgn * 0.04;
        statueGroup.add(thigh);
    }
    greaveGeo.dispose(); thighGeo.dispose(); sabatonGeo.dispose(); poleynGeo.dispose();

    const fauldsGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0.02 * S], [0.43 * S, 0.20 * S], [0.37 * S, 0.38 * S], [0, 0.38 * S]
    ], 16, [1.08, 1.0, 0.82]);
    const faulds = markNamedPart(makeMesh('knight_faulds', fauldsGeo, matArmor));
    faulds.position.set(0, L.waistY - 0.24 * S, 0);
    statueGroup.add(faulds);

    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.36 * S, 0.045 * S, 0.9, 0.4, { segX: 6, segY: 5, oval: 0.4 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tas = makeMesh(`knight_tasset_${tag}`, tassetGeo, matTrim);
        tas.position.set(sgn * 0.34 * S, L.waistY - 0.10 * S, 0.22 * S);
        tas.rotation.set(-0.14, sgn * 0.65, 0);
        statueGroup.add(tas);
    }
    tassetGeo.dispose();

    const waistBelt = makeMesh('knight_waist_belt', makeRoundedBox(0.84 * S, 0.14 * S, 0.64 * S, 0.04 * S, 2, 2.45), matIron);
    waistBelt.position.set(0, L.waistY + 0.08 * S, 0);
    statueGroup.add(waistBelt);

    const beltBuckle = makeMesh('knight_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.08 * S, 0.025 * S, 2, 2.5)), matTrim);
    beltBuckle.position.set(0, L.waistY + 0.08 * S, 0.32 * S);
    statueGroup.add(beltBuckle);

    const cuirass = markNamedPart(makeMesh('knight_cuirass', bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, L.torsoH * 0.86, 0.60 * S, 0.12 * S, 2, 2.35, 1.16)), matArmor));
    cuirass.position.set(0, L.waistY + L.torsoH * 0.50, 0);
    statueGroup.add(cuirass);

    const sternumPts = [[-0.08 * S, -0.30 * S], [0.08 * S, -0.30 * S], [0.16 * S, 0.14 * S], [0, 0.34 * S], [-0.16 * S, 0.14 * S]];
    const sternumPlate = makeMesh('knight_sternum_plate', bakeConvexEdgeHighlight(makeBeveledExtrude(sternumPts, 0.09 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S })), matTrim);
    sternumPlate.position.set(0, L.waistY + L.torsoH * 0.54, 0.30 * S);
    statueGroup.add(sternumPlate);

    const backSpinePlate = makeMesh('knight_back_spine_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.torsoH * 0.66, 0.10 * S, 0.03 * S, 2, 2.45, 1.12)), matTrim);
    backSpinePlate.position.set(0, L.waistY + L.torsoH * 0.52, -0.30 * S);
    statueGroup.add(backSpinePlate);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.07 * S], [0.26 * S, 0.19 * S], [0.22 * S, 0.24 * S], [0, 0.24 * S]
    ], 16, [1.08, 1.0, 0.96]);
    const gorget = markNamedPart(makeMesh('knight_gorget', gorgetGeo, matTrim));
    gorget.position.set(0, L.neckTopY - 0.14 * S, 0);
    statueGroup.add(gorget);

    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.46 * S, 0.42 * S, 0.065 * S, 1.65, 1.35, { segX: 8, segY: 6, oval: 0.65 }));
    const pauldronRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.32 * S, 0.14 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const paul = markNamedPart(makeMesh(`knight_pauldron_${tag}`, pauldronGeo, matArmor));
        paul.position.set(sgn * (L.shoulderHalfW + 0.04 * S), L.shoulderY + 0.02 * S, 0.0);
        paul.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.28);
        statueGroup.add(paul);

        const pRidge = makeMesh(`knight_pauldron_ridge_${tag}`, pauldronRidgeGeo, matTrim);
        pRidge.position.set(sgn * (L.shoulderHalfW + 0.10 * S), L.shoulderY + 0.14 * S, 0.0);
        pRidge.rotation.z = -sgn * 0.42;
        statueGroup.add(pRidge);

        const shoulderPt = [sgn * (L.shoulderHalfW - 0.02 * S), L.shoulderY - 0.04 * S, 0.02 * S];
        const elbowPt = [sgn * (L.shoulderHalfW + 0.04 * S), L.waistY + 0.34 * S, 0.18 * S];
        const wristPt = [sgn * 0.10 * S, L.waistY + 0.30 * S, L.swordZ - 0.02 * S];

        const armTube = makeMesh(`knight_arm_${tag}`, makeTaperedTube([shoulderPt, elbowPt, wristPt], [0.135 * S, 0.115 * S, 0.095 * S], 14, 10), matArmor);
        statueGroup.add(armTube);

        const couter = makeMesh(`knight_couter_${tag}`, makeFaceted(makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.04 })), matTrim);
        couter.position.set(elbowPt[0], elbowPt[1], elbowPt[2]);
        statueGroup.add(couter);

        const gauntlet = markNamedPart(makeMesh(`knight_gauntlet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.4)), matTrim));
        gauntlet.position.set(wristPt[0], wristPt[1] + (sgn > 0 ? 0.04 * S : -0.04 * S), wristPt[2]);
        gauntlet.rotation.y = -sgn * 0.25;
        statueGroup.add(gauntlet);
    }
    pauldronGeo.dispose(); pauldronRidgeGeo.dispose();

    const headCore = makeMesh('knight_head_core', makeSmoothBlob(L.helmH * 0.44, { wSeg: 12, hSeg: 10, amp: 0.01, scaleX: 0.94, scaleY: 1.02, scaleZ: 0.96 }), matIron);
    headCore.position.set(0, L.headCenterY, 0);
    statueGroup.add(headCore);

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.065,
        crownExpand: 0.12,
        sideExpand: 0.075,
        backExpand: 0.09,
        wallThick: 0.048,
        faceOpenHalfWDeg: 50,
        faceTopElevDeg: 24,
        faceBotElevDeg: -34,
        chinGuard: true,
        crownRidge: 0.055,
        browPeak: 0.045,
        browOverhang: 0.045,
        napeFlare: 0.05
    };
    const helmShell = markNamedPart(makeMesh('knight_great_helm', makeHelmetShell(L.helmH, helmCfg), matArmor));
    helmShell.position.set(0, L.headCenterY, 0);
    statueGroup.add(helmShell);

    const helmVisor = markNamedPart(makeMesh('knight_helm_visor', makeHelmetVisor(L.helmH, { ...helmCfg, visorStyle: 'tactical_armored', domeBulge: 0.035, keelRidge: 0.045 }), matTrim));
    helmVisor.position.set(0, L.headCenterY, 0);
    statueGroup.add(helmVisor);

    const visorSlit = makeMesh('knight_visor_slit_glow', makeRoundedBox(0.24 * S, 0.032 * S, 0.04 * S, 0.01 * S, 1, 2.5), matEmber, false);
    visorSlit.position.set(0, L.headCenterY + 0.02 * S, L.helmH * 0.48);
    statueGroup.add(visorSlit);

    const plumeBase = makeMesh('knight_crest_holder', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.14 * S, 0.26 * S, 0.025 * S, 2, 2.5)), matTrim);
    plumeBase.position.set(0, L.headCenterY + L.helmH * 0.56, -0.02 * S);
    statueGroup.add(plumeBase);

    const plumePts = [
        [0, L.headCenterY + L.helmH * 0.62, 0.06 * S],
        [0, L.headCenterY + L.helmH * 0.88, -0.06 * S],
        [0, L.headCenterY + L.helmH * 0.82, -0.34 * S],
        [0, L.headCenterY + L.helmH * 0.48, -0.54 * S],
        [0, L.headCenterY + L.helmH * 0.08, -0.58 * S]
    ];
    const plumeMesh = markNamedPart(makeMesh('knight_helm_plume', makeTaperedTube(plumePts, [0.055 * S, 0.095 * S, 0.085 * S, 0.058 * S, 0.018 * S], 18, 10, { profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0] }), matCloth));
    statueGroup.add(plumeMesh);

    const swordGroup = makeGroup('knight_greatsword_group');
    swordGroup.position.set(0, L.daisTopY - 0.03 * S, L.swordZ);
    statueGroup.add(swordGroup);

    const bladeLen = (L.waistY + 0.14 * S) - (L.daisTopY - 0.03 * S);
    const bladeGeo = makeDiamondBlade(bladeLen, 0.15 * S, 0.19 * S, 0.048 * S, 0.16);
    bladeGeo.rotateX(Math.PI);
    bladeGeo.translate(0, bladeLen, 0);
    const swordBlade = markNamedPart(makeMesh('knight_sword_blade', bakeConvexEdgeHighlight(bladeGeo), matArmor));
    swordGroup.add(swordBlade);

    const swordFuller = makeMesh('knight_sword_fuller', makeRoundedBox(0.045 * S, bladeLen * 0.66, 0.062 * S, 0.012 * S, 1, 2.5), matTrim);
    swordFuller.position.set(0, bladeLen * 0.56, 0);
    swordGroup.add(swordFuller);

    const guardY = bladeLen;
    const crossguard = markNamedPart(makeMesh('knight_sword_crossguard', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.10 * S, 0.13 * S, 0.03 * S, 2, 2.5)), matTrim));
    crossguard.position.set(0, guardY, 0);
    swordGroup.add(crossguard);

    for (const sgn of [-1, 1]) {
        const quillon = makeMesh(`knight_sword_quillon_${sgn > 0 ? 'l' : 'r'}`, makeFaceted(makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.04 })), matTrim);
        quillon.position.set(sgn * 0.36 * S, guardY + 0.01 * S, 0);
        swordGroup.add(quillon);
    }

    const gripH = 0.42 * S;
    const gripGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, gripH * 0.5], [0.050 * S, gripH], [0, gripH]], 10);
    const swordGrip = makeMesh('knight_sword_grip', gripGeo, matIron);
    swordGrip.position.set(0, guardY + 0.04 * S, 0);
    swordGroup.add(swordGrip);

    const pommel = markNamedPart(makeMesh('knight_sword_pommel', makeFaceted(makeSmoothBlob(0.105 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.15 })), matTrim));
    pommel.position.set(0, guardY + gripH + 0.08 * S, 0);
    swordGroup.add(pommel);

    if (L.hasShieldAndCape) {
        const shieldPts = [
            [-0.36 * S, 0.46 * S], [0.36 * S, 0.46 * S], [0.38 * S, 0.12 * S],
            [0.24 * S, -0.26 * S], [0, -0.54 * S], [-0.24 * S, -0.26 * S], [-0.38 * S, 0.12 * S]
        ];
        const shieldMesh = markNamedPart(makeMesh('knight_arena_shield', bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.09 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.03 * S })), matArmor));
        shieldMesh.position.set(0.56 * S, L.daisTopY + 0.50 * S, 0.10 * S);
        shieldMesh.rotation.set(-0.08, 0.72, -0.10);
        statueGroup.add(shieldMesh);

        const shieldBoss = makeMesh('knight_shield_boss', makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleZ: 0.55 })), matTrim);
        shieldBoss.position.set(0.61 * S, L.daisTopY + 0.54 * S, 0.15 * S);
        shieldBoss.rotation.y = 0.72;
        statueGroup.add(shieldBoss);

        makeStrutBetween('knight_shield_mount_brace', [0.36 * S, L.daisTopY + 0.42 * S, 0.04 * S], [0.54 * S, L.daisTopY + 0.46 * S, 0.09 * S], 0.045 * S, matIron, { parent: statueGroup, embed: 0.03 * S });

        const shieldDecalMat = makeCanvasDecal('mat_knight_shield_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.cloth, primaryColor: '#E5B852', accentColor: '#FFFFFF' });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
        mountSurfaceDecal('knight_shield_heraldry', shieldMesh, shieldDecalMat, [0.46 * S, 0.54 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.008 * S, parent: statueGroup
        });

        const capeH = (L.shoulderY + 0.08 * S) - (L.daisTopY + 0.06 * S);
        const capeGeo = makeSubdividedSheet(0.84 * S, capeH, 0.055 * S, {
            segX: 10, segY: 10, topWidthRatio: 0.92, bottomWidthRatio: 1.38,
            curveZ: -0.14 * S, slopeZ: -0.22 * S, wrapCurvX: 0.85, pleatAmp: 0.035 * S, pleatCount: 5, centered: false
        });
        const capeMesh = markNamedPart(makeMesh('knight_statue_cape', capeGeo, matCloth));
        capeMesh.position.set(0, L.shoulderY + 0.06 * S, -0.32 * S);
        statueGroup.add(capeMesh);

        const claspGeo = makeFaceted(makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }));
        for (const sgn of [-1, 1]) {
            const clasp = makeMesh(`knight_cape_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matTrim);
            clasp.position.set(sgn * 0.34 * S, L.shoulderY + 0.06 * S, -0.24 * S);
            statueGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    if (L.hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.10 * S], [0.12 * S, 0.42 * S],
            [0.28 * S, 0.56 * S], [0.32 * S, 0.72 * S], [0.25 * S, 0.72 * S], [0.20 * S, 0.58 * S], [0, 0.58 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.21 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0 });
        const flameGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.14 * S, 0.06 * S], [0.11 * S, 0.24 * S], [0.05 * S, 0.40 * S], [0, 0.48 * S]
        ], 8));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 1.12 * S;
            const bz = 1.06 * S;
            const bBaseY = L.plinthH - 0.02 * S;

            const bowl = markNamedPart(makeMesh(`arena_brazier_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, bBaseY, bz);
            pedestalGroup.add(bowl);

            const ring = makeMesh(`arena_brazier_ring_${tag}`, makeRoundedBox(0.54 * S, 0.055 * S, 0.54 * S, 0.02 * S, 1, 2.6), matTrim);
            ring.position.set(bx, bBaseY + 0.66 * S, bz);
            ring.rotation.y = Math.PI * 0.25;
            pedestalGroup.add(ring);

            const embers = makeMesh(`arena_brazier_embers_${tag}`, emberGeo, matEmber, false);
            embers.position.set(bx, bBaseY + 0.66 * S, bz);
            pedestalGroup.add(embers);

            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matEmber, false);
            flame.position.set(bx, bBaseY + 0.70 * S, bz);
            pedestalGroup.add(flame);
        }
        bowlGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();

        const poleX = -1.10 * S;
        const poleZ = -0.96 * S;
        const poleBaseY = L.plinthH - 0.02 * S;
        const poleTopY = L.daisTopY + 2.35 * S;

        const poleBase = makeMesh('arena_banner_socket_base', makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.45, 0.85), matStone);
        poleBase.position.set(poleX, poleBaseY + 0.11 * S, poleZ);
        pedestalGroup.add(poleBase);

        makeStrutBetween('arena_banner_pole', [poleX, poleBaseY + 0.12 * S, poleZ], [poleX, poleTopY, poleZ], 0.042 * S, matIron, { parent: pedestalGroup, embed: 0.03 * S });

        const finial = makeMesh('arena_banner_finial', makeFaceted(makeDiamondBlade(0.32 * S, 0.07 * S, 0.11 * S, 0.035 * S, 0.30)), matTrim);
        finial.position.set(poleX, poleTopY - 0.02 * S, poleZ);
        pedestalGroup.add(finial);

        const crossY = poleTopY - 0.22 * S;
        makeStrutBetween('arena_banner_crossbar', [poleX - 0.34 * S, crossY, poleZ], [poleX + 0.34 * S, crossY, poleZ], 0.026 * S, matTrim, { parent: pedestalGroup, embed: 0.02 * S });

        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.48 * S, 0.025 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, slopeZ: 0.05 * S, pleatAmp: 0.025 * S, pleatCount: 3, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('arena_tournament_banner', bannerGeo, matCloth));
        bannerCloth.position.set(poleX, crossY - 0.03 * S, poleZ + 0.02 * S);
        pedestalGroup.add(bannerCloth);

        for (const dx of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(`banner_hang_ring_${dx > 0 ? 'l' : 'r'}`, [poleX + dx, crossY, poleZ], [poleX + dx, crossY - 0.06 * S, poleZ + 0.02 * S], 0.012 * S, matTrim, { parent: pedestalGroup, embed: 0.012 * S });
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crestTopY + 0.05 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.daisTopY + 1.52 * S, L.swordZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(pedestalGroup, { name: 'col_arena_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(statueGroup, { name: 'col_arena_knight_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}