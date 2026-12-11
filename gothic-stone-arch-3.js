// Asset: gothic_stone_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m gothic pointed stone arch with ribbed archivolt, clustered colonnettes, selectable crown, and wrought-iron lantern sconces.
// Walkthrough-safe 3-part colliders, seamless x=±1.000m flat mating faces, and continuous world-height AO.

export const meta = {
    id: 'gothic_stone_arch',
    name: 'Gothic Stone Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['gothic', 'stone', 'arch', 'dungeon', 'modular', 'cathedral', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement_spire', options: ['flat_cornice', 'battlement_spire', 'gothic_gable'] },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cathedral Spire Arch', values: { colorway: 'cathedral_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement_spire', hasLanternSconces: true, nightMode: false } },
        compact_min: { label: 'Low Bare Lancet Arch', values: { colorway: 'cathedral_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cornice', hasLanternSconces: false, nightMode: false } },
        grand_max: { label: 'Tall Limestone Gable', values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'gothic_gable', hasLanternSconces: true, nightMode: false } },
        night_or_state: { label: 'Lit Crypt Night', values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'gothic_gable', hasLanternSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Weathered Ruin Arch', values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'battlement_spire', hasLanternSconces: false, nightMode: false } }
    },
    relatedAssets: ['gothic_iron_portcullis', 'cathedral_stone_pillar', 'gothic_wall_brazier', 'dungeon_flagstone_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cornice', 'battlement_spire', 'gothic_gable'], 'battlement_spire');
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternSconces, nightMode });

    const role = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_slate: { stone: '#737B87', trim: '#535A66', iron: '#343A44', brass: '#C99A49', glass: '#FFE3B0', flame: '#FF9E2C' },
        obsidian_crypt: { stone: '#4B505C', trim: '#343842', iron: '#262B33', brass: '#B68A42', glass: '#FFD494', flame: '#FF9E2C' },
        weathered_limestone: { stone: '#B9AE9A', trim: '#8F8472', iron: '#383D45', brass: '#D4A24C', glass: '#C6ECFF', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.46,
        corniceH: 0.22,
        pierW: 0.36,
        archHalfSpan: 0.58,
        springY: wallHeight - 1.46,
        archApexY: wallHeight - 0.62,
        spandrelTopY: wallHeight - 0.22,
        rColonnette: 0.056,
        rLantern: 0.068,
        rBoss: 0.095
    });

    const aoRange = [0, L.wallH + (topTrimStyle === 'gothic_gable' ? 0.68 : topTrimStyle === 'battlement_spire' ? 0.56 : 0.08)];
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: aoRange
    });
    const matTrim = makeMat('mat_arch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoYRange: aoRange
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_arch_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHeraldry = makeCanvasDecal('mat_arch_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.stone, transparentBg: false
        });
    }, { size: 256, roughness: 0.55, metalness: 0.18, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_glass) matByName.mat_arch_glass.color.set(p.glass);
        if (matByName.mat_arch_flame) {
            matByName.mat_arch_flame.color.set(f);
            setDayEmissive(matByName.mat_arch_flame, f, 0.35);
            setNightEmissive(matByName.mat_arch_flame, f, 1.65);
        }
    });

    const smooth = clamp(role.smoothness, 2.2, 2.65, 2.45);
    const evalGothicArchXY = (t, inset = 0) => {
        const span = L.archHalfSpan - inset;
        const rise = L.archApexY - L.springY - inset * 0.65;
        const u = Math.sin(t * Math.PI * 0.5);
        const x = span * (1 - Math.pow(t, 1.38));
        const y = L.springY + rise * u;
        return [x, y];
    };

    // 1. Primary Flush 2.000m Side Piers (flatAxes: ['x', 'y'] for seamless tiling)
    const pierGeo = makeRoundedBox(L.pierW, L.spandrelTopY, L.wallD, 0.012, {
        segments: 1, smoothness: smooth, flatAxes: ['x', 'y']
    });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.428, L.dadoH, L.wallD + 0.07, 0.014, {
        segments: 2, smoothness: smooth
    }));
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.412, 0.075, L.wallD + 0.095, 0.014, {
        segments: 2, smoothness: smooth, taper: 0.92
    }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.spandrelTopY * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(sgn * 0.778, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(sgn * 0.778, L.dadoH + 0.0375, 0);
        animGroup.add(dadoCap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();

    // 2. Sculpted Pointed-Arch Spandrel Wall (recessed 12mm relative to piers, zero Z-fighting)
    const spandrelHalfW = L.wallW * 0.5 - L.pierW;
    const spandrelPts = [
        [-spandrelHalfW, L.springY],
        [-spandrelHalfW, L.spandrelTopY],
        [spandrelHalfW, L.spandrelTopY],
        [spandrelHalfW, L.springY]
    ];
    const archSteps = 8;
    for (let i = 0; i <= archSteps; i++) {
        const [ax, ay] = evalGothicArchXY(i / archSteps, 0);
        spandrelPts.push([ax, ay]);
    }
    for (let i = archSteps - 1; i >= 0; i--) {
        const [ax, ay] = evalGothicArchXY(i / archSteps, 0);
        spandrelPts.push([-ax, ay]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.024, 0.005, {
        axis: 'z', cornerRadius: 0.004, bevelSegments: 1
    });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel_wall', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    // 3. Clustered Gothic Colonnettes, Jambs & Bell Capitals (front & back symmetry)
    const shaftH = L.springY - L.dadoH - 0.075;
    const colProfile = [
        [0, 0],
        [L.rColonnette * 1.32, 0],
        [L.rColonnette * 1.32, 0.055],
        [L.rColonnette * 1.08, 0.095],
        [L.rColonnette * 0.96, 0.14],
        [L.rColonnette * 0.92, shaftH * 0.52],
        [L.rColonnette * 1.12, shaftH * 0.55],
        [L.rColonnette * 0.92, shaftH * 0.58],
        [L.rColonnette * 0.88, shaftH - 0.16],
        [L.rColonnette * 1.24, shaftH - 0.06],
        [L.rColonnette * 1.44, shaftH],
        [0, shaftH]
    ];
    const colGeo = makeLatheProfile(colProfile, 12);
    const jambCoreGeo = makeRoundedBox(0.088, L.springY, L.wallD - 0.04, 0.012, { segments: 1, smoothness: smooth });
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.085, L.wallD + 0.085, 0.014, { segments: 2, smoothness: smooth }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`arch_jamb_${tag}`, jambCoreGeo, matTrim);
        jamb.position.set(sgn * (L.archHalfSpan + 0.036), L.springY * 0.5, 0);
        animGroup.add(jamb);

        for (const zSgn of [-1, 1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const col = markNamedPart(makeMesh(`arch_colonnette_${tag}_${fTag}`, colGeo, matTrim));
            col.position.set(sgn * (L.archHalfSpan + 0.015), L.dadoH + 0.075, zSgn * (L.wallD * 0.5 - 0.012));
            animGroup.add(col);
        }

        const abacus = markNamedPart(makeMesh(`arch_capital_${tag}`, abacusGeo, matTrim));
        abacus.position.set(sgn * (L.archHalfSpan + 0.042), L.springY + 0.025, 0);
        animGroup.add(abacus);
    }
    colGeo.dispose();
    jambCoreGeo.dispose();
    abacusGeo.dispose();

    // 4. Ribbed Pointed Archivolt Mouldings (front + back) & Sculpted Keystone
    const buildRibPoints = (sgn, zPos) => {
        const pts = [];
        for (let i = 0; i <= 10; i++) {
            const [ax, ay] = evalGothicArchXY(i / 10, -0.028);
            pts.push([sgn * ax, ay, zPos]);
        }
        return pts;
    };
    for (const zSgn of [-1, 1]) {
        const fTag = zSgn > 0 ? 'f' : 'b';
        const zPos = zSgn * (L.wallD * 0.5 + 0.008);
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const ribGeo = makeTaperedTube(buildRibPoints(sgn, zPos), [0.052, 0.058, 0.048], 14, 8, {
                profile: 'd_trim', normalHint: [0, 0, zSgn]
            });
            const rib = markNamedPart(makeMesh(`arch_archivolt_${sTag}_${fTag}`, ribGeo, matTrim));
            animGroup.add(rib);
            ribGeo.dispose();
        }
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.16], [0.13, 0.16], [0.085, -0.15], [0, -0.19], [-0.085, -0.15]],
        L.wallD + 0.095, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archApexY + 0.065, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('arch_heraldry_decal', keystone, matHeraldry, [0.145, 0.145], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.015]
    });

    // 5. Spandrel Carved Rosette Bosses (front & back detail)
    const bossProfile = [
        [0, 0], [L.rBoss, 0], [L.rBoss * 0.92, 0.022],
        [L.rBoss * 0.62, 0.032], [L.rBoss * 0.42, 0.048], [0, 0.052]
    ];
    const bossGeo = makeLatheProfile(bossProfile, 8);
    const bossY = Math.min(L.spandrelTopY - 0.16, L.archApexY - 0.12);
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const boss = makeMesh(`spandrel_rosette_${sTag}_${fTag}`, bossGeo, matTrim);
            boss.position.set(sgn * 0.44, bossY, zSgn * (L.wallD * 0.5 - 0.014));
            boss.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(boss);
        }
    }
    bossGeo.dispose();

    // 6. Upper Cornice & Under-Cornice Corbel Frieze (exact 2.000m flush mating)
    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, {
        segments: 2, smoothness: smooth, flatAxes: ['x']
    }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.wallD + 0.048, 0.010, {
        segments: 1, smoothness: 2.5, taper: 1.18
    }));
    for (const [ci, cx] of [-0.78, -0.34, 0.34, 0.78].entries()) {
        const corbel = makeMesh(`cornice_corbel_${ci + 1}`, corbelGeo, matTrim);
        corbel.position.set(cx, L.spandrelTopY - 0.055, 0);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 7. Selectable Top Crown Trim (Structure Knob: flat_cornice | battlement_spire | gothic_gable)
    if (topTrimStyle === 'flat_cornice') {
        const coping = markNamedPart(makeMesh('crown_coping_cap', bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.08, L.wallD + 0.11, 0.014, {
            segments: 2, smoothness: smooth, taper: 0.94
        })), matStone));
        coping.position.set(0, L.wallH + 0.04, 0);
        animGroup.add(coping);
    } else if (topTrimStyle === 'battlement_spire') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.30, L.wallD + 0.02, 0.014, { segments: 2, smoothness: smooth }));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.41, 0.065, L.wallD + 0.055, 0.012, { segments: 1, smoothness: smooth, taper: 0.92 }));
        for (const [mi, mx] of [-0.46, 0, 0.46].entries()) {
            const merlon = markNamedPart(makeMesh(`crown_merlon_${mi + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + 0.15, 0);
            const mCap = makeMesh(`crown_merlon_cap_${mi + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, L.wallH + 0.33, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const spireProfile = [
            [0, 0], [0.14, 0], [0.14, 0.12], [0.115, 0.16],
            [0.105, 0.28], [0.125, 0.31], [0.075, 0.44],
            [0.028, 0.54], [0.042, 0.57], [0, 0.62]
        ];
        const spireGeo = makeLatheProfile(spireProfile, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const spire = markNamedPart(makeMesh(`crown_pinnacle_${tag}`, spireGeo, matTrim));
            spire.position.set(sgn * 0.82, L.wallH, 0);
            animGroup.add(spire);
        }
        spireGeo.dispose();
    } else {
        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.92, 0], [0.92, 0], [0, 0.62]],
            L.wallD - 0.02, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
        ));
        const gable = markNamedPart(makeMesh('crown_gothic_gable', gableGeo, matStone));
        gable.position.set(0, L.wallH, 0);
        animGroup.add(gable);
        gableGeo.dispose();

        const vergeGeo = makeTaperedTube([[-0.96, L.wallH - 0.01, 0], [0, L.wallH + 0.65, 0], [0.96, L.wallH - 0.01, 0]], 0.056, 12, 8, {
            profile: 'rect', aspect: 4.2, normalHint: [0, 0, 1]
        });
        const verge = makeMesh('crown_gable_verge', vergeGeo, matTrim);
        animGroup.add(verge);
        vergeGeo.dispose();

        const roseRingGeo = new THREE.TorusGeometry(0.14, 0.026, 8, 16);
        for (const zSgn of [-1, 1]) {
            const rose = makeMesh(`crown_rose_ring_${zSgn > 0 ? 'f' : 'b'}`, roseRingGeo, matTrim);
            rose.position.set(0, L.wallH + 0.24, zSgn * (L.wallD * 0.5 - 0.004));
            animGroup.add(rose);
        }
        roseRingGeo.dispose();

        const finialStem = makeMesh('crown_finial_stem', makeRoundedBox(0.044, 0.24, 0.044, 0.008, { segments: 1, smoothness: 2.4 }), matIron);
        finialStem.position.set(0, L.wallH + 0.74, 0);
        const finialCross = makeMesh('crown_finial_cross', makeRoundedBox(0.14, 0.036, 0.036, 0.006, { segments: 1, smoothness: 2.4 }), matBrass);
        finialCross.position.set(0, L.wallH + 0.78, 0);
        animGroup.add(finialStem, finialCross);
    }

    // 8. Anti-Tiling Protruding Ashlar Masonry & Back Wall-Tie Anchors
    const ashlarSpecs = [
        [-0.81, L.dadoH + 0.34, 1], [0.80, L.dadoH + 0.68, 1],
        [-0.79, L.spandrelTopY - 0.42, 1], [0.82, L.dadoH + 0.28, -1],
        [-0.80, L.dadoH + 0.76, -1], [0.79, L.spandrelTopY - 0.36, -1]
    ];
    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.13, 0.028, 0.008, { segments: 1, smoothness: 2.5 }));
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn] = ashlarSpecs[i];
        const stone = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        stone.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.006));
        stone.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.26, 0.026, 0.006, { segments: 1, smoothness: 2.6 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tie = makeMesh(`wall_back_tie_${tag}`, tieGeo, matIron);
        tie.position.set(sgn * 0.81, L.springY + 0.12, -(L.wallD * 0.5 + 0.008));
        tie.rotation.z = sgn * 0.22;
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 9. Optional Wrought-Iron Gothic Lantern Sconces (Structure Knob)
    if (hasLanternSconces) {
        const sY = L.springY + 0.14;
        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.88, 0.055],
            [L.rLantern * 0.32, 0.115], [0, 0.135]
        ], 6);
        const baseGeo = makeLatheProfile([
            [0, -0.045], [L.rLantern * 0.42, -0.02], [L.rLantern * 1.05, 0],
            [L.rLantern * 1.05, 0.022], [0, 0.022]
        ], 6);
        const glassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.88, 0.145], [0, 0.145]
        ], 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.80;
            const plate = makeMesh(`sconce_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.028, 0.008, { segments: 1, smoothness: 2.5 })), matIron);
            plate.position.set(sx, sY, L.wallD * 0.5 + 0.008);

            const armGeo = makeTaperedTube([
                [sx, sY - 0.04, L.wallD * 0.5],
                [sx, sY + 0.02, L.wallD * 0.5 + 0.11],
                [sx, sY + 0.11, L.wallD * 0.5 + 0.17]
            ], 0.015, 8, 6);
            const arm = markNamedPart(makeMesh(`sconce_arm_${tag}`, armGeo, matIron));
            armGeo.dispose();

            const lz = L.wallD * 0.5 + 0.17;
            const lBase = makeMesh(`lantern_base_${tag}`, baseGeo, matIron);
            lBase.position.set(sx, sY - 0.04, lz);
            const lCap = makeMesh(`lantern_cap_${tag}`, capGeo, matBrass);
            lCap.position.set(sx, sY + 0.105, lz);
            const lGlass = markNamedPart(makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false));
            lGlass.position.set(sx, sY - 0.025, lz);
            const lFlame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
            lFlame.position.set(sx, sY + 0.045, lz);

            animGroup.add(plate, arm, lBase, lCap, lGlass, lFlame);
        }
        capGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        flameGeo.dispose();
    }

    // 10. Modular 2m Snap Sockets & Walkthrough-Safe 3-Part Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [0.79, L.wallH * 0.5, 0], halfExtents: [0.21, L.wallH * 0.5, L.wallD * 0.54], layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-0.79, L.wallH * 0.5, 0], halfExtents: [0.21, L.wallH * 0.5, L.wallD * 0.54], layer: 'architecture'
    });
    const lintelH = L.wallH - L.archApexY;
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup,
        center: [0, L.archApexY + lintelH * 0.5, 0], halfExtents: [0.60, lintelH * 0.5, L.wallD * 0.54], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}