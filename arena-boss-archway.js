// Asset: arena_boss_archway | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Monumental boss-arena gate archway with tapered stone towers, sliding iron portcullis,
// twin fire braziers, skinned war banners, heraldic keystone crest, and asymmetric winch/trophy details.

export const meta = {
    id: 'arena_boss_archway',
    name: 'Arena Boss Archway',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_arena_gate', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'boss', 'archway', 'gate', 'medieval', 'fantasy', 'fortress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_citadel', options: ['iron_citadel', 'obsidian_ember', 'gilded_colosseum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasBraziersAndBanners: { type: 'boolean', group: 'structure', default: true },
        gateOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Citadel Boss Gate', values: { colorway: 'iron_citadel', accentColor: '', archSpan: 3.2, hasBraziersAndBanners: true, gateOpen: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Colosseum Entry', values: { colorway: 'gilded_colosseum', accentColor: '', archSpan: 2.6, hasBraziersAndBanners: false, gateOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Arena', values: { colorway: 'obsidian_ember', accentColor: '', archSpan: 3.8, hasBraziersAndBanners: true, gateOpen: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ember Vigil', values: { colorway: 'obsidian_ember', accentColor: '#FF4E1A', archSpan: 2.9, hasBraziersAndBanners: true, gateOpen: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Bare Triumph Arch', values: { colorway: 'gilded_colosseum', accentColor: '#00E5FF', archSpan: 3.5, hasBraziersAndBanners: false, gateOpen: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_champion_knight', 'arena_flame_brazier', 'arena_stone_pillar', 'arena_war_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_citadel', 'obsidian_ember', 'gilded_colosseum'], 'iron_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const hasBraziersAndBanners = options.hasBraziersAndBanners !== undefined ? Boolean(options.hasBraziersAndBanners) : true;
    const gateOpen = clamp(options.gateOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasBraziersAndBanners, gateOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_citadel: { stone: '#767E8A', stoneDark: '#4B525E', iron: '#353C46', brass: '#D4A24C', banner: '#A82E3B', timber: '#6E4726', glow: '#FF9E2C' },
        obsidian_ember: { stone: '#3A3E4A', stoneDark: '#232630', iron: '#2A2E38', brass: '#C8843C', banner: '#7C1E2E', timber: '#4B3222', glow: '#FF4E1A' },
        gilded_colosseum: { stone: '#D2BC96', stoneDark: '#8E7A5C', iron: '#434A54', brass: '#E2B44F', banner: '#2E5EA8', timber: '#7E5430', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = archSpan * S;
    const pillarW = 1.24 * S;
    const pillarD = 1.56 * S;
    const pillarH = 4.35 * S;
    const plinthH = 0.28 * S;
    const archSpringY = plinthH + 2.48 * S;
    const archRise = Math.min(spanW * 0.44, 1.48 * S);
    const archSpandrelH = archRise + 0.92 * S;

    const L = strictLayout({
        S,
        spanW,
        archHalfW: spanW * 0.5,
        pillarW,
        pillarD,
        pillarH,
        pillarX: spanW * 0.5 + pillarW * 0.5,
        plinthW: spanW + pillarW * 2 + 1.35 * S,
        plinthH,
        plinthD: 3.25 * S,
        baseY: plinthH - 0.02 * S,
        archSpringY,
        archRise,
        archSpandrelH,
        archTopY: archSpringY + archSpandrelH,
        archD: 1.18 * S,
        gateW: spanW - 0.10 * S,
        gateH: archSpringY - plinthH + 0.42 * S,
        gateTravelY: 1.48 * S,
        hasBraziersAndBanners,
        gateOpen
    });

    const matStone = makeMat('mat_aba_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_aba_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_aba_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matBanner = makeMat('mat_aba_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_aba_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_aba_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_aba_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aba_stone) matByName.mat_aba_stone.color.set(p.stone);
        if (matByName.mat_aba_stone_dark) matByName.mat_aba_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_aba_iron) matByName.mat_aba_iron.color.set(p.iron);
        if (matByName.mat_aba_brass) matByName.mat_aba_brass.color.set(p.brass);
        if (matByName.mat_aba_banner) matByName.mat_aba_banner.color.set(p.banner);
        if (matByName.mat_aba_timber) matByName.mat_aba_timber.color.set(p.timber);
        if (matByName.mat_aba_glow) {
            matByName.mat_aba_glow.color.set(g);
            setDayEmissive(matByName.mat_aba_glow, g, 0.32);
            setNightEmissive(matByName.mat_aba_glow, g, 1.65);
        }
    });

    const plinth = markNamedPart(makeMesh('arena_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const thresholdSlab = makeMesh('arena_threshold_slab', makeRoundedBox(L.spanW + 0.36 * S, 0.10 * S, L.plinthD - 0.34 * S, 0.03 * S, 2, 2.5), matStone);
    thresholdSlab.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(thresholdSlab);

    const stepGeo = makeRoundedBox(L.spanW + 0.16 * S, 0.14 * S, 0.42 * S, 0.04 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const step = makeMesh(`arena_approach_step_${sz > 0 ? 'f' : 'b'}`, stepGeo, matStone);
        step.position.set(0, 0.07 * S, sz * (L.plinthD * 0.5 + 0.16 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    const dadoGeo = makeRoundedBox(L.pillarW + 0.18 * S, 0.76 * S, L.pillarD + 0.18 * S, 0.06 * S, 2, 2.45);
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.08 * S, 2, 2.45, 0.92));
    const capGeo = makeRoundedBox(L.pillarW + 0.24 * S, 0.34 * S, L.pillarD + 0.24 * S, 0.06 * S, 2, 2.5);
    const merlonGeo = makeRoundedBox(0.38 * S, 0.46 * S, 0.38 * S, 0.05 * S, 1, 2.5);
    const quoinGeo = makeRoundedBox(0.28 * S, 0.42 * S, 0.30 * S, 0.04 * S, 1, 2.5);
    const nicheGeo = makeRecessedPanel(0.56 * S, 1.38 * S, 0.22 * S, 0.08 * S, 0.14 * S, 0.02 * S);
    const sconceCrystalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.09 * S, 0.12 * S], [0.11 * S, 0.34 * S], [0.06 * S, 0.56 * S], [0, 0.68 * S]
    ], 6));

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarX;

        const dado = makeMesh(`arena_tower_dado_${sideTag}`, dadoGeo, matStoneDark);
        dado.position.set(px, L.baseY + 0.38 * S, 0);
        const shaft = markNamedPart(makeMesh(`arena_tower_shaft_${sideTag}`, shaftGeo, matStone));
        shaft.position.set(px, L.baseY + L.pillarH * 0.5, 0);
        const cap = makeMesh(`arena_tower_capital_${sideTag}`, capGeo, matStoneDark);
        cap.position.set(px, L.baseY + L.pillarH + 0.12 * S, 0);
        animGroup.add(dado, shaft, cap);

        for (const mx of [-1, 1]) {
            for (const mz of [-1, 1]) {
                const merlon = makeMesh(`arena_tower_merlon_${sideTag}_${mx > 0 ? 'o' : 'i'}_${mz > 0 ? 'f' : 'b'}`, merlonGeo, matStone);
                merlon.position.set(px + mx * (L.pillarW * 0.34), L.baseY + L.pillarH + 0.48 * S, mz * (L.pillarD * 0.36));
                animGroup.add(merlon);
            }
        }

        for (let qi = 0; qi < 3; qi++) {
            const qy = L.baseY + 1.12 * S + qi * 1.05 * S;
            const taperQ = 1 - 0.08 * ((qy - L.baseY) / L.pillarH);
            for (const qz of [-1, 1]) {
                const quoin = makeMesh(`arena_tower_quoin_${sideTag}_${qi + 1}_${qz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                quoin.position.set(px + sgn * (L.pillarW * 0.48 * taperQ + 0.02 * S), qy, qz * (L.pillarD * 0.46 * taperQ));
                quoin.rotation.y = (rand() - 0.5) * 0.05;
                animGroup.add(quoin);
            }
        }

        const nicheY = L.baseY + 2.25 * S;
        const taperN = 1 - 0.08 * ((nicheY - L.baseY) / L.pillarH);
        for (const sz of [-1, 1]) {
            const faceTag = sz > 0 ? 'f' : 'b';
            const wallZ = sz * (L.pillarD * 0.5 * taperN + 0.06 * S);
            const niche = makeMesh(`arena_tower_niche_${sideTag}_${faceTag}`, nicheGeo, matStoneDark);
            niche.position.set(px, nicheY, wallZ);
            if (sz < 0) niche.rotation.y = Math.PI;
            const crystal = makeMesh(`arena_niche_rune_${sideTag}_${faceTag}`, sconceCrystalGeo, matGlow, false);
            crystal.position.set(px, nicheY - 0.32 * S, wallZ + sz * 0.02 * S);
            animGroup.add(niche, crystal);
        }
    }
    dadoGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); merlonGeo.dispose(); quoinGeo.dispose(); nicheGeo.dispose(); sconceCrystalGeo.dispose();

    const archOuterHalfW = L.archHalfW + 0.24 * S;
    const archPts = [[-archOuterHalfW, 0]];
    const archSegs = 14;
    for (let i = 0; i <= archSegs; i++) {
        const a = Math.PI - (i / archSegs) * Math.PI;
        archPts.push([Math.cos(a) * L.archHalfW, Math.sin(a) * L.archRise]);
    }
    archPts.push([archOuterHalfW, 0], [archOuterHalfW, L.archSpandrelH], [-archOuterHalfW, L.archSpandrelH]);
    const archSpandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archD, 0.04 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    const archSpandrel = markNamedPart(makeMesh('arena_arch_spandrel', archSpandrelGeo, matStone));
    archSpandrel.position.set(0, L.archSpringY, 0);
    animGroup.add(archSpandrel);
    archSpandrelGeo.dispose();

    const archCornice = makeMesh('arena_arch_cornice', makeRoundedBox(L.spanW + 0.42 * S, 0.28 * S, L.archD + 0.22 * S, 0.05 * S, 2, 2.5), matStoneDark);
    archCornice.position.set(0, L.archTopY + 0.10 * S, 0);
    animGroup.add(archCornice);

    const vousGeo = makeRoundedBox(0.32 * S, 0.46 * S, L.archD + 0.14 * S, 0.04 * S, 1, 2.5);
    for (let vi = 0; vi < 7; vi++) {
        const a = Math.PI * 0.88 - (vi / 6) * (Math.PI * 0.76);
        const vx = Math.cos(a) * (L.archHalfW + 0.12 * S);
        const vy = L.archSpringY + Math.sin(a) * (L.archRise + 0.12 * S);
        const vBlock = makeMesh(`arena_arch_voussoir_${vi + 1}`, vousGeo, vi === 3 ? matStoneDark : matStone);
        vBlock.position.set(vx, vy, 0);
        vBlock.rotation.z = a - Math.PI * 0.5;
        if (vi === 3) vBlock.scale.set(1.25, 1.35, 1.08);
        animGroup.add(vBlock);
    }
    vousGeo.dispose();

    const keystoneBoss = markNamedPart(makeMesh('arena_keystone_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.86 * S, L.archD + 0.28 * S, 0.06 * S, 2, 2.4, 0.84)), matIron));
    keystoneBoss.position.set(0, L.archSpringY + L.archRise + 0.28 * S, 0);
    animGroup.add(keystoneBoss);

    const gemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.16 * S, 0.18 * S], [0.18 * S, 0.36 * S], [0.09 * S, 0.52 * S], [0, 0.58 * S]
    ], 6));
    for (const sz of [-1, 1]) {
        const gem = makeMesh(`beacon_core_gem_${sz > 0 ? 'f' : 'b'}`, gemGeo, matGlow, false);
        gem.position.set(0, L.archSpringY + L.archRise + 0.02 * S, sz * (L.archD * 0.5 + 0.14 * S));
        animGroup.add(gem);
    }
    gemGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_aba_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('arena_lintel_heraldry', keystoneBoss, heraldryMat, [0.46 * S, 0.46 * S], { face: '+z', offsetUV: [0, 0.16 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    const topMerlonGeo = makeRoundedBox(0.46 * S, 0.44 * S, 0.42 * S, 0.05 * S, 1, 2.5);
    for (const [mi, mx] of [[1, -L.archHalfW * 0.55], [2, 0], [3, L.archHalfW * 0.55]]) {
        const tm = makeMesh(`arena_arch_merlon_${mi}`, topMerlonGeo, matStone);
        tm.position.set(mx, L.archTopY + 0.42 * S, 0);
        animGroup.add(tm);
    }
    topMerlonGeo.dispose();

    const crownSpire = markNamedPart(makeMesh('arena_crown_spire', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.28 * S, 0.04 * S], [0.22 * S, 0.36 * S], [0.14 * S, 0.85 * S], [0.06 * S, 1.25 * S], [0, 1.42 * S]
    ], 8)), matIron));
    crownSpire.position.set(0, L.archTopY + 0.62 * S, 0);
    animGroup.add(crownSpire);

    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * 0.24 * S, L.archTopY + 0.68 * S, 0],
            [sgn * 0.68 * S, L.archTopY + 0.95 * S, 0.06 * S],
            [sgn * 0.94 * S, L.archTopY + 1.48 * S, 0.14 * S],
            [sgn * 0.82 * S, L.archTopY + 1.92 * S, 0.08 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.11 * S, 0.09 * S, 0.055 * S, 0.018 * S], 12, 8);
        animGroup.add(makeMesh(`arena_boss_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass));
        hornGeo.dispose();
    }

    const winchHousing = makeMesh('arena_portcullis_housing', makeRoundedBox(L.spanW * 0.52, 0.34 * S, 0.52 * S, 0.05 * S, 1, 2.5), matTimber);
    winchHousing.position.set(0, L.archTopY + 0.34 * S, -0.32 * S);
    animGroup.add(winchHousing);

    const gatePivot = mountPivotAtLocal('barrier_gate_pivot', animGroup, [0, L.plinthH + 0.06 * S, 0], {
        role: 'portcullis_gate', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.gateTravelY] }, defaultOpenRatio: gateOpen
    });
    const gateHost = makeOffsetGroup(gatePivot, 'barrier_gate_offset', [0, 0, 0], [0, gateOpen * L.gateTravelY, 0]);

    const hBeamGeo = makeRoundedBox(L.gateW, 0.13 * S, 0.13 * S, 0.02 * S, 1, 2.5);
    for (const [bi, by] of [[1, 0.24 * S], [2, L.gateH * 0.50], [3, L.gateH - 0.12 * S]]) {
        const hb = makeMesh(`portcullis_crossbar_${bi}`, hBeamGeo, matIron);
        hb.position.set(0, by, 0);
        gateHost.add(hb);
    }
    hBeamGeo.dispose();

    const barCount = 5;
    const vBarGeo = makeRoundedBox(0.085 * S, L.gateH - 0.18 * S, 0.085 * S, 0.018 * S, 1, 2.5);
    const spikeGeo = makeLatheProfile([[0, 0], [0.06 * S, 0.24 * S], [0, 0.26 * S]], 6);
    for (let i = 0; i < barCount; i++) {
        const bx = -L.gateW * 0.42 + (i / (barCount - 1)) * (L.gateW * 0.84);
        const vb = makeMesh(`portcullis_bar_${i + 1}`, vBarGeo, matIron);
        vb.position.set(bx, L.gateH * 0.52, 0);
        const sp = makeMesh(`portcullis_spike_${i + 1}`, spikeGeo, matBrass);
        sp.position.set(bx, 0.02 * S, 0);
        gateHost.add(vb, sp);
    }
    vBarGeo.dispose(); spikeGeo.dispose();

    if (hasBraziersAndBanners) {
        const pedGeo = makeRoundedBox(0.62 * S, 0.78 * S, 0.62 * S, 0.06 * S, 2, 2.45, 0.86);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.04 * S], [0.36 * S, 0.26 * S], [0.42 * S, 0.36 * S],
            [0.34 * S, 0.36 * S], [0.24 * S, 0.14 * S], [0, 0.12 * S]
        ], 10);
        const flameGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 0.88, scaleY: 1.45, scaleZ: 0.88, seed: 17 });
        const rodGeo = makeRoundedBox(0.76 * S, 0.065 * S, 0.065 * S, 0.015 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const ped = markNamedPart(makeMesh(`arena_brazier_pedestal_${sideTag}`, pedGeo, matStoneDark));
            placeOnPlinth(ped, plinth, { xRatio: sgn * 0.78, zRatio: 0.72, margin: 0.18 * S, embed: 0.02 * S });
            animGroup.add(ped);

            const bTopY = ped.position.y + 0.38 * S;
            const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${sideTag}`, bowlGeo, matIron));
            bowl.position.set(ped.position.x, bTopY + 0.08 * S, ped.position.z);
            const flame = makeMesh(`arena_brazier_flame_${sideTag}`, flameGeo, matGlow, false);
            flame.position.set(ped.position.x, bTopY + 0.44 * S, ped.position.z);
            animGroup.add(bowl, flame);

            for (let si = 0; si < 3; si++) {
                const sa = (si / 3) * Math.PI * 2 + 0.4;
                makeStrutBetween(
                    `brazier_strut_${sideTag}_${si + 1}`,
                    [ped.position.x + Math.cos(sa) * 0.22 * S, bTopY - 0.04 * S, ped.position.z + Math.sin(sa) * 0.22 * S],
                    [ped.position.x + Math.cos(sa) * 0.32 * S, bTopY + 0.30 * S, ped.position.z + Math.sin(sa) * 0.32 * S],
                    0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
                );
            }

            const bracketY = L.baseY + L.pillarH - 0.45 * S;
            const px = sgn * L.pillarX;
            const bracketZ = L.pillarD * 0.5 + 0.46 * S;
            makeStrutBetween(`banner_bracket_${sideTag}`, [px, bracketY, L.pillarD * 0.44], [px, bracketY, bracketZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.04 * S });
            const rod = makeMesh(`banner_crossbar_${sideTag}`, rodGeo, matBrass);
            rod.position.set(px, bracketY, bracketZ - 0.04 * S);
            animGroup.add(rod);

            const flagPivot = makeBonePivot(`flag_${sideTag}_pivot`, animGroup, [px, bracketY - 0.03 * S, bracketZ - 0.04 * S], {
                role: 'cloth_flag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-24, 24], z: [-14, 14] }
            });
            const bannerGeo = makeSubdividedSheet(0.64 * S, 1.62 * S, 0.028 * S, {
                segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
                curveZ: 0.05 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
            });
            bindAutoSkinByAxis(`arena_war_banner_${sideTag}`, bannerGeo, matBanner, {
                boneCount: 3, bonePrefix: `flag_${sideTag}`, axis: 'y', invert: true, pinRoot: true, parent: flagPivot
            });
            bannerGeo.dispose();
        }
        pedGeo.dispose(); bowlGeo.dispose(); flameGeo.dispose(); rodGeo.dispose();

        const winchX = L.pillarX + L.pillarW * 0.54;
        const winchY = L.baseY + 1.55 * S;
        const winchHub = markNamedPart(makeMesh('arena_winch_hub', makeRoundedBox(0.28 * S, 0.34 * S, 0.34 * S, 0.04 * S, 1, 2.5), matIron));
        winchHub.position.set(winchX, winchY, 0);
        const wheelGeo = makeLatheProfile([
            [0, -0.06 * S], [0.44 * S, -0.06 * S], [0.48 * S, 0], [0.44 * S, 0.06 * S], [0, 0.06 * S]
        ], 12);
        wheelGeo.rotateZ(Math.PI * 0.5);
        const winchWheel = makeMesh('arena_winch_wheel', wheelGeo, matBrass);
        winchWheel.position.set(winchX + 0.14 * S, winchY, 0);
        animGroup.add(winchHub, winchWheel);
        wheelGeo.dispose();
        makeStrutBetween('arena_winch_chain', [winchX + 0.04 * S, winchY + 0.14 * S, 0], [L.pillarX + L.pillarW * 0.36, L.baseY + L.pillarH - 0.15 * S, -0.10 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const shieldX = -(L.pillarX + L.pillarW * 0.50);
        const shieldY = L.baseY + 2.15 * S;
        const shieldGeo = makeLatheProfile([
            [0, -0.04 * S], [0.36 * S, -0.02 * S], [0.38 * S, 0.04 * S], [0.14 * S, 0.10 * S], [0, 0.14 * S]
        ], 10);
        shieldGeo.rotateZ(Math.PI * 0.5);
        const trophyShield = markNamedPart(makeMesh('arena_trophy_shield', shieldGeo, matBrass));
        trophyShield.position.set(shieldX, shieldY, 0.06 * S);
        animGroup.add(trophyShield);
        shieldGeo.dispose();

        for (const ds of [-1, 1]) {
            makeStrutBetween(
                `arena_trophy_spear_${ds > 0 ? 'a' : 'b'}`,
                [shieldX + 0.04 * S, shieldY - 0.58 * S, 0.06 * S - ds * 0.36 * S],
                [shieldX + 0.04 * S, shieldY + 0.62 * S, 0.06 * S + ds * 0.36 * S],
                0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }

        const rubbleGeo = makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.15, seed: 42 });
        const rubbleA = makeMesh('arena_rubble_stone_1', rubbleGeo, matStoneDark);
        placeOnPlinth(rubbleA, plinth, { xRatio: -0.84, zRatio: -0.64, margin: 0.12 * S, embed: 0.04 * S });
        const rubbleB = makeMesh('arena_rubble_stone_2', rubbleGeo, matStone);
        rubbleB.scale.set(0.72, 0.65, 0.78);
        placeOnPlinth(rubbleB, plinth, { xRatio: -0.68, zRatio: -0.78, margin: 0.10 * S, embed: 0.04 * S });
        animGroup.add(rubbleA, rubbleB);
        rubbleGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.archTopY + 2.05 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount_l', animGroup, [L.pillarX, L.baseY + 2.25 * S, L.pillarD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount_r', animGroup, [-L.pillarX, L.baseY + 2.25 * S, L.pillarD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_arena_pier_l', type: 'box', parentNode: animGroup, center: [L.pillarX, L.baseY + L.pillarH * 0.5, 0], halfExtents: [L.pillarW * 0.56, L.pillarH * 0.52, L.pillarD * 0.54], layer: 'architecture' });
    addCollider({ name: 'col_arena_pier_r', type: 'box', parentNode: animGroup, center: [-L.pillarX, L.baseY + L.pillarH * 0.5, 0], halfExtents: [L.pillarW * 0.56, L.pillarH * 0.52, L.pillarD * 0.54], layer: 'architecture' });
    addCollider({ name: 'col_arena_lintel', type: 'box', parentNode: animGroup, center: [0, L.archSpringY + L.archRise + 0.48 * S, 0], halfExtents: [L.archHalfW + 0.20 * S, 0.56 * S, L.archD * 0.56], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}