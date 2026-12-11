// Asset: atlantis_trident_statue | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'atlantis_trident_statue',
    name: 'Atlantis Trident Statue',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['atlantis', 'trident', 'statue', 'underwater', 'monument', 'ruins', 'sanctuary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orichalcum_teal', options: ['orichalcum_teal', 'sunken_coral', 'abyssal_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tridentHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCoralAndBraziers: { type: 'boolean', group: 'structure', default: true },
        hasSanctuaryPillars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orichalcum Sanctuary', values: { colorway: 'orichalcum_teal', accentColor: '', tridentHeight: 1.0, hasCoralAndBraziers: true, hasSanctuaryPillars: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Relic Base', values: { colorway: 'sunken_coral', accentColor: '', tridentHeight: 0.85, hasCoralAndBraziers: false, hasSanctuaryPillars: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Abyssal Monument', values: { colorway: 'orichalcum_teal', accentColor: '', tridentHeight: 1.2, hasCoralAndBraziers: true, hasSanctuaryPillars: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Shrine', values: { colorway: 'abyssal_obsidian', accentColor: '#00E5FF', tridentHeight: 1.05, hasCoralAndBraziers: true, hasSanctuaryPillars: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Reef Overgrown Spire', values: { colorway: 'sunken_coral', accentColor: '#FF9E2C', tridentHeight: 1.1, hasCoralAndBraziers: true, hasSanctuaryPillars: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['atlantis_sunken_archway', 'abyssal_pearl_brazier', 'coral_reef_cluster', 'atlantean_trident_weapon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeSmoothBlob, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orichalcum_teal', 'sunken_coral', 'abyssal_obsidian'], 'orichalcum_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tridentHeight = clamp(options.tridentHeight, 0.85, 1.2, 1.0);
    const hasCoralAndBraziers = options.hasCoralAndBraziers !== undefined ? Boolean(options.hasCoralAndBraziers) : true;
    const hasSanctuaryPillars = options.hasSanctuaryPillars !== undefined ? Boolean(options.hasSanctuaryPillars) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tridentHeight, hasCoralAndBraziers, hasSanctuaryPillars, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orichalcum_teal: {
            stone: '#C6D2CF', darkStone: '#4B5E68', bronze: '#D4A24C', patina: '#3B8A82',
            coral: '#E06D64', kelp: '#2E7A5E', glow: '#00E5FF'
        },
        sunken_coral: {
            stone: '#D8CFC0', darkStone: '#5B5956', bronze: '#C78E45', patina: '#4F9A8A',
            coral: '#F0786C', kelp: '#3D8C66', glow: '#FF9E2C'
        },
        abyssal_obsidian: {
            stone: '#3B4858', darkStone: '#212A36', bronze: '#B8C4D0', patina: '#2B6E8C',
            coral: '#C94B7C', kelp: '#265E68', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orichalcum_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stepW: 5.2 * S, stepH: 0.28 * S,
        plinthW: 4.5 * S, plinthH: 0.56 * S,
        altarW: 3.1 * S, altarH: 0.72 * S,
        pedestalH: 1.28 * S, rPedestalBot: 0.92 * S, rPedestalTop: 0.52 * S,
        shaftH: 2.35 * S * tridentHeight, rShaftBot: 0.21 * S, rShaftTop: 0.15 * S,
        crossW: 2.25 * S, crossH: 0.52 * S, crossD: 0.28 * S,
        centerProngH: 2.05 * S * tridentHeight,
        sideProngH: 1.55 * S * tridentHeight,
        rCoreOrb: 0.26 * S,
        pillarH: 2.05 * S, rPillar: 0.20 * S
    });

    const matStone = makeMat('mat_atl_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_atl_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_atl_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matPatina = makeMat('mat_atl_patina', 'secondary_trim', {
        color: pal.patina, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.65, microKind: 'metal'
    });
    const matCoral = makeMat('mat_atl_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.56, metalness: 0.02, microKind: 'scales'
    });
    const matKelp = makeMat('mat_atl_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_atl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orichalcum_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atl_stone) matByName.mat_atl_stone.color.set(p.stone);
        if (matByName.mat_atl_dark_stone) matByName.mat_atl_dark_stone.color.set(p.darkStone);
        if (matByName.mat_atl_bronze) matByName.mat_atl_bronze.color.set(p.bronze);
        if (matByName.mat_atl_patina) matByName.mat_atl_patina.color.set(p.patina);
        if (matByName.mat_atl_coral) matByName.mat_atl_coral.color.set(p.coral);
        if (matByName.mat_atl_kelp) matByName.mat_atl_kelp.color.set(p.kelp);
        if (matByName.mat_atl_glow) {
            matByName.mat_atl_glow.color.set(g);
            setDayEmissive(matByName.mat_atl_glow, g, 0.35);
            setNightEmissive(matByName.mat_atl_glow, g, 1.65);
        }
    });

    const stepBase = markNamedPart(makeMesh('atlantis_plinth_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.08 * S, 2, 2.45), matDarkStone));
    stepBase.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(stepBase);

    const plinthMainY = L.stepH - 0.015 * S;
    const plinthMain = markNamedPart(makeMesh('atlantis_plinth_main', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.10 * S, 2, 2.45, 0.94), matStone));
    plinthMain.position.set(0, plinthMainY + L.plinthH * 0.5, 0);
    animGroup.add(plinthMain);

    const plinthTopY = plinthMainY + L.plinthH;
    const altarDeck = markNamedPart(makeMesh('atlantis_altar_tier', makeRoundedBox(L.altarW, L.altarH, L.altarW, 0.09 * S, 2, 2.5, 0.92), matStone));
    altarDeck.position.set(0, plinthTopY + L.altarH * 0.5 - 0.02 * S, 0);
    animGroup.add(altarDeck);

    const altarTopY = plinthTopY + L.altarH - 0.02 * S;
    const altarCornice = makeMesh('atlantis_altar_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.16 * S, 0.14 * S, L.altarW + 0.16 * S, 0.04 * S, 2, 2.5)), matPatina);
    altarCornice.position.set(0, altarTopY - 0.04 * S, 0);
    animGroup.add(altarCornice);

    const stair1 = makeMesh('atlantis_stair_lower', makeRoundedBox(1.90 * S, 0.24 * S, 0.62 * S, 0.04 * S, 2, 2.5), matStone);
    stair1.position.set(0, L.stepH + 0.10 * S, L.plinthW * 0.5 + 0.08 * S);
    const stair2 = makeMesh('atlantis_stair_upper', makeRoundedBox(1.56 * S, 0.24 * S, 0.44 * S, 0.04 * S, 2, 2.5), matStone);
    stair2.position.set(0, L.stepH + 0.34 * S, L.plinthW * 0.5 - 0.12 * S);
    animGroup.add(stair1, stair2);

    const frontNiche = markNamedPart(makeMesh('atlantis_front_niche', makeRecessedPanel(1.38 * S, 0.56 * S, 0.22 * S, 0.11 * S, 0.12 * S, 0.02 * S), matDarkStone));
    frontNiche.position.set(0, plinthTopY + L.altarH * 0.46, L.altarW * 0.5 + 0.03 * S);
    animGroup.add(frontNiche);

    const rearNiche = makeMesh('atlantis_rear_niche', makeRecessedPanel(1.32 * S, 0.52 * S, 0.20 * S, 0.10 * S, 0.10 * S, 0.02 * S), matDarkStone);
    rearNiche.position.set(0, plinthTopY + L.altarH * 0.46, -(L.altarW * 0.5 + 0.03 * S));
    rearNiche.rotation.y = Math.PI;
    animGroup.add(rearNiche);

    const plaqueMat = makeCanvasDecal('mat_atl_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#1B2D38', primaryColor: pal.bronze, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
    }, {
        width: 512, height: 256, roughness: 0.32, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('atlantis_rune_plaque', frontNiche, plaqueMat, [1.06 * S, 0.34 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.12 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const pedBaseGeo = makeLatheProfile([
        [0, 0], [L.rPedestalBot * 1.12, 0], [L.rPedestalBot * 1.10, 0.16 * S],
        [L.rPedestalBot * 0.96, 0.26 * S], [0, 0.26 * S]
    ], 8);
    const pedBase = markNamedPart(makeMesh('trident_pedestal_base', bakeConvexEdgeHighlight(pedBaseGeo), matDarkStone));
    pedBase.position.set(0, altarTopY - 0.02 * S, 0);
    animGroup.add(pedBase);
    pedBaseGeo.dispose();

    const pedDrumGeo = makeLatheProfile([
        [0, 0], [L.rPedestalBot, 0], [L.rPedestalBot * 0.88, L.pedestalH * 0.35],
        [L.rPedestalTop * 1.12, L.pedestalH * 0.72], [L.rPedestalTop, L.pedestalH], [0, L.pedestalH]
    ], 12);
    const pedDrum = markNamedPart(makeMesh('trident_wave_pedestal', bakeConvexEdgeHighlight(pedDrumGeo), matStone));
    pedDrum.position.set(0, altarTopY + 0.18 * S, 0);
    animGroup.add(pedDrum);
    pedDrumGeo.dispose();

    const pedTopY = altarTopY + 0.18 * S + L.pedestalH;
    const pedCapGeo = makeLatheProfile([
        [0, 0], [L.rPedestalTop * 1.28, 0], [L.rPedestalTop * 1.38, 0.12 * S],
        [L.rPedestalTop * 1.15, 0.26 * S], [L.rShaftBot * 1.35, 0.32 * S], [0, 0.32 * S]
    ], 12);
    const pedCap = makeMesh('trident_pedestal_collar', bakeConvexEdgeHighlight(pedCapGeo), matBronze);
    pedCap.position.set(0, pedTopY - 0.04 * S, 0);
    animGroup.add(pedCap);
    pedCapGeo.dispose();

    const pedRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rPedestalBot * (1 - t) + L.rPedestalTop * t + 0.05 * S,
        altarTopY + 0.28 * S, pedTopY - 0.08 * S,
        { turns: 1.25, samples: 24, thickness: 0.055 * S, width: 0.14 * S, embed: 0.015 * S }
    );
    animGroup.add(makeMesh('trident_pedestal_ribbon', pedRibbonGeo, matBronze));
    pedRibbonGeo.dispose();

    const buttressPts = [
        [0, 0], [0.46 * S, 0], [0.38 * S, 0.28 * S],
        [0.18 * S, 0.78 * S], [0.06 * S, 1.05 * S], [0, 1.05 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.16 * S, 0.025 * S, { cornerRadius: 0.03 * S }));
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
        const but = makeMesh(`pedestal_buttress_${bi + 1}`, buttressGeo, matPatina);
        but.position.set(Math.cos(ang) * (L.rPedestalBot * 0.72), altarTopY + 0.14 * S, Math.sin(ang) * (L.rPedestalBot * 0.72));
        but.rotation.y = -ang;
        animGroup.add(but);
    }
    buttressGeo.dispose();

    const shaftBaseY = pedTopY + 0.16 * S;
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rShaftBot * 1.18, 0], [L.rShaftBot, 0.18 * S],
        [L.rShaftBot * 0.86, L.shaftH * 0.55], [L.rShaftTop, L.shaftH], [0, L.shaftH]
    ], 10);
    const tridentShaft = markNamedPart(makeMesh('trident_main_shaft', bakeConvexEdgeHighlight(shaftGeo), matBronze));
    tridentShaft.position.set(0, shaftBaseY, 0);
    animGroup.add(tridentShaft);
    shaftGeo.dispose();

    const ringGeo = makeLatheProfile([
        [0, 0], [L.rShaftBot * 1.38, 0], [L.rShaftBot * 1.48, 0.07 * S],
        [L.rShaftBot * 1.38, 0.14 * S], [0, 0.14 * S]
    ], 12);
    for (let ri = 0; ri < 3; ri++) {
        const frac = 0.22 + ri * 0.28;
        const ring = makeMesh(`trident_shaft_ring_${ri + 1}`, ringGeo, matPatina);
        const rScale = 1 - frac * 0.22;
        ring.scale.set(rScale, 1, rScale);
        ring.position.set(0, shaftBaseY + L.shaftH * frac, 0);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    const shaftRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rShaftBot * (1 - t) + L.rShaftTop * t + 0.028 * S,
        shaftBaseY + 0.22 * S, shaftBaseY + L.shaftH - 0.18 * S,
        { turns: 2.0, samples: 28, thickness: 0.032 * S, width: 0.075 * S, embed: 0.012 * S }
    );
    animGroup.add(makeMesh('trident_shaft_scroll', shaftRibbonGeo, matPatina));
    shaftRibbonGeo.dispose();

    const crossBaseY = shaftBaseY + L.shaftH - 0.08 * S;
    const hw = L.crossW * 0.5;
    const crossPts = [
        [-hw, 0.34 * S], [-hw * 0.84, 0.06 * S], [-hw * 0.42, -0.10 * S],
        [0, -0.18 * S], [hw * 0.42, -0.10 * S], [hw * 0.84, 0.06 * S],
        [hw, 0.34 * S], [hw * 0.78, 0.44 * S], [hw * 0.36, 0.26 * S],
        [0, 0.36 * S], [-hw * 0.36, 0.26 * S], [-hw * 0.78, 0.44 * S]
    ];
    const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, L.crossD, 0.045 * S, { cornerRadius: 0.04 * S }));
    const crossbar = markNamedPart(makeMesh('trident_wave_crossbar', crossGeo, matBronze));
    crossbar.position.set(0, crossBaseY, 0);
    animGroup.add(crossbar);
    crossGeo.dispose();

    const bossGeo = makeRoundedBox(0.46 * S, 0.38 * S, 0.14 * S, 0.05 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const boss = makeMesh(`trident_crossbar_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matPatina);
        boss.position.set(0, crossBaseY + 0.14 * S, sz * (L.crossD * 0.48));
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const coreY = crossBaseY + 0.54 * S;
    const coreOrb = markNamedPart(makeMesh('trident_abyssal_core', new THREE.SphereGeometry(L.rCoreOrb, 16, 12), matGlow, false));
    coreOrb.position.set(0, coreY, 0);
    animGroup.add(coreOrb);

    const cageGeo = new THREE.TorusGeometry(L.rCoreOrb * 1.24, 0.036 * S, 8, 20);
    const cage1 = makeMesh('trident_core_ring_1', cageGeo, matBronze);
    cage1.position.set(0, coreY, 0);
    const cage2 = makeMesh('trident_core_ring_2', cageGeo, matPatina);
    cage2.position.set(0, coreY, 0);
    cage2.rotation.y = Math.PI * 0.5;
    animGroup.add(cage1, cage2);
    cageGeo.dispose();

    const cProngBaseY = coreY + L.rCoreOrb * 0.85;
    const cCollarGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.25 * S, 0.10 * S], [0.16 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    const cCollar = makeMesh('trident_center_collar', cCollarGeo, matPatina);
    cCollar.position.set(0, cProngBaseY - 0.04 * S, 0);
    animGroup.add(cCollar);
    cCollarGeo.dispose();

    const cBladePts = [
        [-0.14 * S, 0], [0.14 * S, 0], [0.24 * S, L.centerProngH * 0.34],
        [0.18 * S, L.centerProngH * 0.62], [0, L.centerProngH],
        [-0.18 * S, L.centerProngH * 0.62], [-0.24 * S, L.centerProngH * 0.34]
    ];
    const cBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cBladePts, 0.14 * S, 0.035 * S, { cornerRadius: 0.02 * S }));
    const centerProng = markNamedPart(makeMesh('trident_center_prong', cBladeGeo, matBronze));
    centerProng.position.set(0, cProngBaseY + 0.12 * S, 0);
    animGroup.add(centerProng);
    cBladeGeo.dispose();

    const glowStripGeo = makeRoundedBox(0.065 * S, L.centerProngH * 0.56, 0.045 * S, 0.015 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const strip = makeMesh(`trident_center_glow_${sz > 0 ? 'f' : 'b'}`, glowStripGeo, matGlow, false);
        strip.position.set(0, cProngBaseY + L.centerProngH * 0.44, sz * 0.075 * S);
        animGroup.add(strip);
    }
    glowStripGeo.dispose();

    const barbPts = [[0, 0], [0.28 * S, 0.10 * S], [0.18 * S, 0.36 * S], [0, 0.24 * S]];
    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barbPts, 0.08 * S, 0.018 * S, { cornerRadius: 0.015 * S }));
    for (const sgn of [-1, 1]) {
        const barb = makeMesh(`trident_center_barb_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matPatina);
        barb.position.set(sgn * 0.14 * S, cProngBaseY + 0.26 * S, 0);
        if (sgn < 0) barb.rotation.y = Math.PI;
        animGroup.add(barb);
    }
    barbGeo.dispose();

    const sideHeadPts = [
        [-0.10 * S, 0], [0.12 * S, 0], [0.22 * S, 0.22 * S],
        [0.08 * S, 0.72 * S], [-0.06 * S, 0.48 * S], [-0.14 * S, 0.18 * S]
    ];
    const sideHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideHeadPts, 0.10 * S, 0.025 * S, { cornerRadius: 0.015 * S }));
    const sideCollarGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.17 * S, 0.08 * S], [0.13 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stemPts = [
            [sgn * (hw * 0.86), crossBaseY + 0.28 * S, 0],
            [sgn * (hw * 1.06), crossBaseY + L.sideProngH * 0.45, 0],
            [sgn * (hw * 0.94), crossBaseY + L.sideProngH * 0.92, 0]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.11 * S, 0.095 * S, 0.075 * S], 14, 8);
        animGroup.add(markNamedPart(makeMesh(`trident_side_stem_${tag}`, stemGeo, matBronze)));
        stemGeo.dispose();

        const sCol = makeMesh(`trident_side_collar_${tag}`, sideCollarGeo, matPatina);
        sCol.position.set(sgn * (hw * 0.96), crossBaseY + L.sideProngH * 0.86, 0);
        sCol.rotation.z = sgn * 0.14;
        animGroup.add(sCol);

        const sHead = markNamedPart(makeMesh(`trident_side_head_${tag}`, sideHeadGeo, matBronze));
        sHead.position.set(sgn * (hw * 0.94), crossBaseY + L.sideProngH * 0.90, 0);
        if (sgn < 0) sHead.rotation.y = Math.PI;
        sHead.rotation.z = sgn * 0.12;
        animGroup.add(sHead);
    }
    sideHeadGeo.dispose();
    sideCollarGeo.dispose();

    const brokenBase = makeMesh('asymm_ruin_pillar_base', makeRoundedBox(0.56 * S, 0.20 * S, 0.56 * S, 0.04 * S, 2, 2.5), matDarkStone);
    placeOnPlinth(brokenBase, plinthMain, { xRatio: -0.76, zRatio: -0.30, margin: 0.12 * S, embed: 0.03 * S });
    animGroup.add(brokenBase);

    const brokenShaftGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.19 * S, 0.95 * S], [0.15 * S, 1.12 * S], [0, 1.12 * S]
    ], 10);
    const brokenShaft = markNamedPart(makeMesh('asymm_ruin_pillar_shaft', brokenShaftGeo, matStone));
    brokenShaft.position.set(brokenBase.position.x, brokenBase.position.y + 0.08 * S, brokenBase.position.z);
    brokenShaft.rotation.z = 0.14;
    brokenShaft.rotation.x = -0.06;
    animGroup.add(brokenShaft);
    brokenShaftGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.18 * S, 0.44 * S], [0, 0.44 * S]
    ], 10);
    const fallenDrum = makeMesh('asymm_fallen_drum', drumGeo, matStone);
    fallenDrum.rotation.z = Math.PI * 0.5;
    fallenDrum.rotation.y = 0.48;
    placeOnPlinth(fallenDrum, stepBase, { xRatio: -0.82, zRatio: 0.35, margin: 0.10 * S, embed: 0.03 * S });
    animGroup.add(fallenDrum);
    drumGeo.dispose();

    if (hasSanctuaryPillars) {
        const colBaseGeo = makeRoundedBox(0.54 * S, 0.24 * S, 0.54 * S, 0.04 * S, 1, 2.5);
        const colShaftGeo = makeLatheProfile([
            [0, 0], [L.rPillar, 0], [L.rPillar * 0.86, L.pillarH], [0, L.pillarH]
        ], 10);
        const colCapGeo = makeRoundedBox(0.58 * S, 0.22 * S, 0.58 * S, 0.04 * S, 1, 2.5);
        const colCoords = [
            ['fl', 0.78, 0.78], ['fr', -0.78, 0.78],
            ['bl', 0.78, -0.78], ['br', -0.78, -0.78]
        ];
        for (const [ctag, rx, rz] of colCoords) {
            const cBase = makeMesh(`sanctuary_col_base_${ctag}`, colBaseGeo, matDarkStone);
            placeOnPlinth(cBase, plinthMain, { xRatio: rx, zRatio: rz, margin: 0.14 * S, embed: 0.03 * S });
            const cShaft = makeMesh(`sanctuary_col_shaft_${ctag}`, colShaftGeo, matStone);
            cShaft.position.set(cBase.position.x, cBase.position.y + 0.08 * S, cBase.position.z);
            const cCap = makeMesh(`sanctuary_col_cap_${ctag}`, colCapGeo, matPatina);
            cCap.position.set(cBase.position.x, cBase.position.y + 0.08 * S + L.pillarH, cBase.position.z);
            animGroup.add(cBase, cShaft, cCap);
        }
        colBaseGeo.dispose(); colShaftGeo.dispose(); colCapGeo.dispose();

        makeStrutBetween('sanctuary_rear_brace_l', [L.altarW * 0.40, altarTopY + 0.20 * S, -L.altarW * 0.40], [L.rPedestalTop * 0.85, pedTopY - 0.15 * S, -L.rPedestalTop * 0.85], 0.065 * S, matBronze, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('sanctuary_rear_brace_r', [-L.altarW * 0.40, altarTopY + 0.20 * S, -L.altarW * 0.40], [-L.rPedestalTop * 0.85, pedTopY - 0.15 * S, -L.rPedestalTop * 0.85], 0.065 * S, matBronze, { parent: animGroup, embed: 0.04 * S });
    }

    if (hasCoralAndBraziers) {
        const coralGeo1 = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.08 * S, 0.58 * S, 0.04 * S], r: [0.16 * S, 0.10 * S] },
            { op: 'add', a: [0.04 * S, 0.22 * S, 0], b: [0.34 * S, 0.52 * S, 0.10 * S], r: [0.12 * S, 0.08 * S] },
            { op: 'add', a: [-0.04 * S, 0.18 * S, 0], b: [-0.28 * S, 0.46 * S, -0.08 * S], r: [0.11 * S, 0.075 * S] },
            { op: 'sub', pos: [0.10 * S, 0.30 * S, 0.12 * S], r: 0.07 * S }
        ], { resolution: 18, blend: 0.10 * S, noiseAmp: 0.02 * S, seed: 42 });
        const coralR = markNamedPart(makeMesh('atlantis_coral_cluster_r', coralGeo1, matCoral));
        placeOnPlinth(coralR, plinthMain, { xRatio: 0.78, zRatio: 0.18, margin: 0.12 * S, embed: 0.04 * S });
        animGroup.add(coralR);

        const coralL = makeMesh('atlantis_coral_cluster_l', coralGeo1, matCoral);
        coralL.scale.set(0.82, 0.88, 0.82);
        coralL.rotation.y = 2.1;
        placeOnPlinth(coralL, plinthMain, { xRatio: -0.52, zRatio: -0.78, margin: 0.12 * S, embed: 0.04 * S });
        animGroup.add(coralL);
        coralGeo1.dispose();

        const anemGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.1 });
        const anem = makeMesh('atlantis_sea_anemone', anemGeo, matCoral);
        placeOnPlinth(anem, altarDeck, { xRatio: 0.74, zRatio: -0.58, margin: 0.08 * S, embed: 0.03 * S });
        animGroup.add(anem);
        anemGeo.dispose();

        const kelpSpecs = [
            [1, 0.82, -0.18, 1.35 * S, 0.22 * S],
            [2, 0.68, -0.30, 1.05 * S, -0.18 * S],
            [3, -0.72, -0.64, 1.18 * S, 0.20 * S]
        ];
        for (const [ki, kx, kz, kh, sway] of kelpSpecs) {
            const kPts = [
                [0, 0, 0],
                [sway * 0.5, kh * 0.35, 0.08 * S],
                [-sway * 0.4, kh * 0.72, -0.06 * S],
                [sway * 0.6, kh, 0.05 * S]
            ];
            const kGeo = makeTaperedTube(kPts, [0.065 * S, 0.055 * S, 0.042 * S, 0.015 * S], 12, 6, { profile: 'ribbon', aspect: 2.2 });
            const kelp = makeMesh(`atlantis_kelp_frond_${ki}`, kGeo, matKelp);
            placeOnPlinth(kelp, plinthMain, { xRatio: kx, zRatio: kz, margin: 0.10 * S, embed: 0.04 * S });
            animGroup.add(kelp);
            kGeo.dispose();
        }

        const brazBaseGeo = makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.18 * S, 0.44 * S],
            [0.34 * S, 0.58 * S], [0.30 * S, 0.68 * S], [0, 0.60 * S]
        ], 10);
        const pearlGeo = new THREE.SphereGeometry(0.16 * S, 12, 10);
        const finGeo = makeRoundedBox(0.06 * S, 0.24 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (const [btag, rx] of [['l', 0.56], ['r', -0.56]]) {
            const braz = markNamedPart(makeMesh(`atlantis_pearl_brazier_${btag}`, brazBaseGeo, matBronze));
            placeOnPlinth(braz, plinthMain, { xRatio: rx, zRatio: 0.72, margin: 0.12 * S, embed: 0.03 * S });
            const pearl = makeMesh(`atlantis_brazier_pearl_${btag}`, pearlGeo, matGlow, false);
            pearl.position.set(braz.position.x, braz.position.y + 0.68 * S, braz.position.z);
            animGroup.add(braz, pearl);
            for (const sgn of [-1, 1]) {
                const bFin = makeMesh(`atlantis_brazier_fin_${btag}_${sgn > 0 ? 'l' : 'r'}`, finGeo, matPatina);
                bFin.position.set(braz.position.x + sgn * 0.28 * S, braz.position.y + 0.60 * S, braz.position.z);
                bFin.rotation.z = -sgn * 0.28;
                animGroup.add(bFin);
            }
        }
        brazBaseGeo.dispose(); pearlGeo.dispose(); finGeo.dispose();
    }

    const tipTopY = cProngBaseY + 0.12 * S + L.centerProngH;
    addSocket('front_entry', animGroup, [0, L.stepH, L.plinthW * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, tipTopY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([stepBase, plinthMain, altarDeck], { name: 'col_atlantis_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pedDrum, tridentShaft, crossbar, centerProng], { name: 'col_atlantis_trident', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}