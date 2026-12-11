// Asset: modular_jungle_ruin_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// Features: Hollow semicircular stone arch, stepped Mesoamerican temple cornice, carved glyph friezes, bronze braziers & draping jungle vines.

export const meta = {
    id: 'modular_jungle_ruin_arch',
    name: 'Modular Jungle Ruin Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['jungle', 'ruin', 'temple', 'arch', 'modular', 'dungeon', 'ancient', 'moss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'obsidian_temple', 'sunbaked_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_temple', options: ['stepped_temple', 'crumbled_ruin', 'carved_battlement'] },
        hasOvergrowth: { type: 'boolean', group: 'structure', default: true },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Temple Arch',
            values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'stepped_temple', hasOvergrowth: true, hasBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Ruin Arch',
            values: { colorway: 'sunbaked_sandstone', accentColor: '', wallHeight: 2.6, topTrimStyle: 'crumbled_ruin', hasOvergrowth: false, hasBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Citadel Gate',
            values: { colorway: 'obsidian_temple', accentColor: '', wallHeight: 3.4, topTrimStyle: 'carved_battlement', hasOvergrowth: true, hasBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Jade Sanctum',
            values: { colorway: 'obsidian_temple', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'stepped_temple', hasOvergrowth: false, hasBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Crumbled Arch',
            values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'crumbled_ruin', hasOvergrowth: true, hasBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_jungle_ruin_wall', 'modular_jungle_ruin_pillar', 'jungle_temple_brazier', 'mossy_stone_floor_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'obsidian_temple', 'sunbaked_sandstone'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_temple', 'crumbled_ruin', 'carved_battlement'], 'stepped_temple');
    const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasOvergrowth, hasBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_limestone: {
            stone: '#7C8274', trim: '#5B6355', darkStone: '#464D42',
            moss: '#4C8B42', vine: '#2F6836', bronze: '#B88944', glow: '#38E58C'
        },
        obsidian_temple: {
            stone: '#4E545F', trim: '#383D47', darkStone: '#282C34',
            moss: '#3B7A4A', vine: '#265635', bronze: '#D4A24C', glow: '#00E5FF'
        },
        sunbaked_sandstone: {
            stone: '#C4A57B', trim: '#9A7D56', darkStone: '#735B3D',
            moss: '#638C45', vine: '#446A32', bronze: '#C48E3F', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const doorW = 1.12;
    const rArch = doorW * 0.5;
    const corniceH = 0.24;
    const capH = 0.08;
    const doorH = clamp(wallHeight - 0.88, 1.72, 2.26);
    const springY = doorH - rArch;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        pierW: (2.0 - doorW) * 0.5,
        dadoH: 0.44,
        corniceH,
        capH,
        corniceMainH: corniceH - capH,
        bodyTopY: wallHeight - corniceH,
        doorW,
        rArch,
        doorH,
        springY,
        spandrelH: (wallHeight - corniceH) - springY,
        rArchOuter: rArch + 0.13,
        pilasterW: 0.14,
        capitalH: 0.12
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_ruin_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.87, metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_jungle_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.78, metalness: 0.01,
        microKind: 'cloth', aoMode: 'warm'
    });
    const matVine = makeMat('mat_jungle_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.72, metalness: 0.02,
        microKind: 'bark', aoMode: 'warm'
    });
    const matBronze = makeMat('mat_ancient_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_ruin_glyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: pal.darkStone, accentColor: pal.bronze, transparentBg: true
        });
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = Math.max(4, Math.floor(h * 0.06));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const stepCount = 5;
        const stepW = (w - 56) / stepCount;
        ctx.fillStyle = pal.darkStone;
        for (let i = 0; i < stepCount; i++) {
            const cx = 28 + stepW * (i + 0.5);
            ctx.fillRect(cx - stepW * 0.28, h * 0.32, stepW * 0.56, h * 0.36);
            ctx.fillStyle = pal.bronze;
            ctx.fillRect(cx - stepW * 0.12, h * 0.42, stepW * 0.24, h * 0.16);
            ctx.fillStyle = pal.darkStone;
        }
    }, { width: 512, height: 128, roughness: 0.82, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_dark) matByName.mat_ruin_dark.color.set(p.darkStone);
        if (matByName.mat_jungle_moss) matByName.mat_jungle_moss.color.set(p.moss);
        if (matByName.mat_jungle_vine) matByName.mat_jungle_vine.color.set(p.vine);
        if (matByName.mat_ancient_bronze) matByName.mat_ancient_bronze.color.set(p.bronze);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.32);
            setNightEmissive(matByName.mat_rune_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Masonry: Side Piers, Stepped Dados, Jamb Pilasters & Capitals ----
    const pierGeo = makeRoundedBox(L.pierW, L.bodyTopY, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.010, L.dadoH, L.wallD + 0.056, 0.014, 1, 2.6));
    const jambBaseGeo = makeRoundedBox(0.16, 0.16, L.wallD + 0.072, 0.012, 1, 2.5);
    const pilasterH = Math.max(0.45, L.springY - L.dadoH - L.capitalH);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.044, 0.012, 1, 2.6));
    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.05, L.capitalH, L.wallD + 0.076, 0.014, 1, 2.6));
    const nicheGeo = makeRecessedPanel(0.20, 0.42, 0.055, 0.036, 0.038, 0.008, { upAxis: '+z' });
    const rearReliefGeo = makeRecessedPanel(0.22, 0.46, 0.044, 0.036, 0.028, 0.008, { upAxis: '-z' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.bodyTopY * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.005), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jambBase = makeMesh(`jamb_base_${tag}`, jambBaseGeo, matDarkStone);
        jambBase.position.set(sgn * (L.rArch + 0.085), 0.08, 0);
        animGroup.add(jambBase);

        const pilasterX = sgn * (L.rArch + L.pilasterW * 0.5 + 0.006);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const capital = markNamedPart(makeMesh(`wall_capital_${tag}`, capitalGeo, matDarkStone));
        capital.position.set(pilasterX, L.springY - L.capitalH * 0.5, 0);
        animGroup.add(capital);

        const nicheY = Math.min(L.springY + 0.14, L.bodyTopY - 0.34);
        const niche = markNamedPart(makeMesh(`wall_niche_${tag}`, nicheGeo, matDarkStone));
        niche.position.set(sgn * 0.80, nicheY, L.wallD * 0.5 + 0.024);
        animGroup.add(niche);

        const rearRelief = makeMesh(`rear_relief_${tag}`, rearReliefGeo, matTrim);
        rearRelief.position.set(sgn * 0.79, nicheY, -(L.wallD * 0.5 + 0.020));
        animGroup.add(rearRelief);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambBaseGeo.dispose();
    pilasterGeo.dispose();
    capitalGeo.dispose();
    nicheGeo.dispose();
    rearReliefGeo.dispose();

    // ---- 2. Hollow Semicircular Arch Spandrel, Carved Voussoir Ring & Keystone ----
    const arcSegs = 14;
    const spandrelPts = [];
    for (let i = 0; i <= arcSegs; i++) {
        const ang = (i / arcSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([-L.rArch, L.spandrelH]);
    spandrelPts.push([L.rArch, L.spandrelH]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0.008, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel_header', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.springY, 0);
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const ringPts = [];
    for (let i = 0; i <= arcSegs; i++) {
        const ang = (i / arcSegs) * Math.PI;
        ringPts.push([Math.cos(ang) * L.rArchOuter, Math.sin(ang) * L.rArchOuter]);
    }
    for (let i = arcSegs; i >= 0; i--) {
        const ang = (i / arcSegs) * Math.PI;
        ringPts.push([Math.cos(ang) * (L.rArch - 0.006), Math.sin(ang) * (L.rArch - 0.006)]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, L.wallD + 0.052, 0.012, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }));
    const ringMesh = markNamedPart(makeMesh('arch_voussoir_ring', ringGeo, matTrim));
    ringMesh.position.set(0, L.springY, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.16], [0.14, 0.16], [0.095, -0.13], [-0.095, -0.13]],
        L.wallD + 0.096, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, L.doorH + 0.06, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const runeGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
    runeGeo.scale(0.82, 1.35, 0.45);
    for (const [tag, zSgn] of [['f', 1], ['b', -1]]) {
        const rune = markNamedPart(makeMesh(`keystone_rune_${tag}`, runeGeo, matGlow, false));
        rune.position.set(0, L.doorH + 0.06, zSgn * (L.wallD * 0.5 + 0.052));
        animGroup.add(rune);
    }
    runeGeo.dispose();

    // ---- 3. Front & Rear Carved Glyph Frieze Slabs + Decals ----
    const friezeY = L.bodyTopY - 0.16;
    const friezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24, 0.18, 0.036, 0.008, 1, 2.5));
    const friezeF = markNamedPart(makeMesh('lintel_frieze_f', friezeGeo, matTrim));
    friezeF.position.set(0, friezeY, L.wallD * 0.5 + 0.016);
    animGroup.add(friezeF);

    const friezeB = markNamedPart(makeMesh('lintel_frieze_b', friezeGeo, matTrim));
    friezeB.position.set(0, friezeY, -(L.wallD * 0.5 + 0.016));
    animGroup.add(friezeB);
    friezeGeo.dispose();

    mountSurfaceDecal('lintel_glyph_decal_f', friezeF, matGlyphDecal, [1.10, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('lintel_glyph_decal_b', friezeB, matGlyphDecal, [1.10, 0.14], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 4. Modular 2.000m Cornice & Structural Top Trim Variants ----
    const corniceMain = markNamedPart(makeMesh(
        'wall_cornice_main',
        makeRoundedBox(L.wallW, L.corniceMainH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMain.position.set(0, L.bodyTopY + L.corniceMainH * 0.5, 0);
    animGroup.add(corniceMain);

    const capBaseY = L.bodyTopY + L.corniceMainH;
    if (topTrimStyle === 'stepped_temple') {
        const capSlab = markNamedPart(makeMesh(
            'wall_cornice_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(1.92, L.capH, L.wallD + 0.132, 0.014, 1, 2.5)),
            matDarkStone
        ));
        capSlab.position.set(0, capBaseY + L.capH * 0.5, 0);
        animGroup.add(capSlab);

        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.14, L.wallD + 0.04, 0.014, 1, 2.5));
        const crest = markNamedPart(makeMesh('temple_sun_crest', crestGeo, matTrim));
        crest.position.set(0, L.wallH + 0.06, 0);
        animGroup.add(crest);
        crestGeo.dispose();

        const capFinialGeo = makeFaceted(makeRoundedBox(0.32, 0.10, L.wallD - 0.04, 0.010, 1, 2.4));
        const capFinial = makeMesh('temple_crest_cap', capFinialGeo, matDarkStone);
        capFinial.position.set(0, L.wallH + 0.16, 0);
        animGroup.add(capFinial);
        capFinialGeo.dispose();
    } else if (topTrimStyle === 'carved_battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.capH + 0.12, L.wallD + 0.09, 0.012, 1, 2.6));
        const merlonXs = [-0.74, 0.0, 0.74];
        for (let i = 0; i < merlonXs.length; i++) {
            const m = markNamedPart(makeMesh(`temple_merlon_${i + 1}`, merlonGeo, matDarkStone));
            m.position.set(merlonXs[i], capBaseY + (L.capH + 0.12) * 0.5, 0);
            animGroup.add(m);
        }
        merlonGeo.dispose();

        const deckSlab = makeMesh('battlement_deck', makeRoundedBox(1.92, 0.04, L.wallD + 0.04, 0.008, 1, 2.5), matStone);
        deckSlab.position.set(0, capBaseY + 0.02, 0);
        animGroup.add(deckSlab);
    } else {
        const brokenSpecs = [
            [-0.72, 0.44, L.capH, 0.03],
            [-0.22, 0.36, L.capH * 0.75, -0.04],
            [0.34, 0.42, L.capH * 0.92, 0.05],
            [0.78, 0.32, L.capH * 0.65, -0.02]
        ];
        for (let i = 0; i < brokenSpecs.length; i++) {
            const [bx, bw, bh, rotZ] = brokenSpecs[i];
            const bGeo = makeFaceted(makeRoundedBox(bw, bh, L.wallD + 0.095, 0.012, 1, 2.4));
            const block = makeMesh(`ruin_cap_block_${i + 1}`, bGeo, i % 2 === 0 ? matDarkStone : matTrim);
            block.position.set(bx, capBaseY + bh * 0.5 - 0.006, (rand() - 0.5) * 0.018);
            block.rotation.z = rotZ;
            animGroup.add(block);
            bGeo.dispose();
        }
    }

    // ---- 5. Anti-Tiling Ashlar Relief Stones & Bronze Stud Hardware ----
    const ashlarSpecs = [
        [-0.79, 0.78, L.wallD * 0.5 + 0.010, 0.24, 0.13],
        [0.80, 1.06, L.wallD * 0.5 + 0.010, 0.22, 0.14],
        [-0.76, L.bodyTopY - 0.22, L.wallD * 0.5 + 0.010, 0.26, 0.13],
        [0.78, 0.72, -(L.wallD * 0.5 + 0.010), 0.24, 0.14],
        [-0.80, 1.12, -(L.wallD * 0.5 + 0.010), 0.22, 0.13],
        [0.74, L.bodyTopY - 0.24, -(L.wallD * 0.5 + 0.010), 0.25, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.024, 0.008, 1, 2.5);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matDarkStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    const rStud = 0.032;
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rStud * 0.72, rStud, 0.028, 6)));
    studGeo.rotateX(Math.PI * 0.5);
    const studPositions = [
        [-0.64, L.springY - 0.06, L.wallD * 0.5 + 0.042],
        [0.64, L.springY - 0.06, L.wallD * 0.5 + 0.042],
        [-0.64, L.springY - 0.06, -(L.wallD * 0.5 + 0.042)],
        [0.64, L.springY - 0.06, -(L.wallD * 0.5 + 0.042)]
    ];
    for (let i = 0; i < studPositions.length; i++) {
        const stud = makeMesh(`arch_bronze_stud_${i + 1}`, studGeo, matBronze);
        stud.position.set(studPositions[i][0], studPositions[i][1], studPositions[i][2]);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // ---- 6. Optional Ancient Bronze Wall Braziers (Structure Knob) ----
    if (hasBraziers) {
        const rBowl = 0.095;
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0], [0.038, 0.0], [0.056, 0.035], [rBowl, 0.115],
            [rBowl + 0.012, 0.135], [rBowl - 0.014, 0.135], [0.052, 0.062], [0.0, 0.062]
        ], 12);
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.18, 0.14, 0.010, 1, 2.6));
        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.054, 0));
        emberGeo.scale(1.15, 0.78, 1.15);

        const brazierY = Math.min(L.springY + 0.16, L.bodyTopY - 0.42);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.79;
            const bz = L.wallD * 0.5 + 0.065;

            const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}`, bracketGeo, matBronze));
            bracket.position.set(bx, brazierY - 0.05, bz - 0.025);
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, brazierY, bz + 0.055);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false));
            ember.position.set(bx, brazierY + 0.125, bz + 0.055);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        bracketGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 7. Optional Jungle Overgrowth: Hanging Vines, Moss Cushions & Ferns (Structure Knob) ----
    if (hasOvergrowth) {
        const vinePaths = [
            {
                name: 'jungle_vine_l_front',
                pts: [
                    [-0.68, L.wallH - 0.06, L.wallD * 0.5 + 0.04],
                    [-0.60, L.bodyTopY - 0.18, L.wallD * 0.5 + 0.06],
                    [-0.50, L.doorH - 0.06, L.wallD * 0.5 + 0.055],
                    [-0.56, L.springY + 0.08, L.wallD * 0.5 + 0.05],
                    [-0.62, L.springY - 0.34, L.wallD * 0.5 + 0.045]
                ],
                radii: [0.026, 0.022, 0.018, 0.014, 0.008]
            },
            {
                name: 'jungle_vine_r_front',
                pts: [
                    [0.54, L.wallH - 0.05, L.wallD * 0.5 + 0.04],
                    [0.44, L.bodyTopY - 0.16, L.wallD * 0.5 + 0.06],
                    [0.36, L.doorH + 0.02, L.wallD * 0.5 + 0.058],
                    [0.44, L.doorH - 0.28, L.wallD * 0.5 + 0.052]
                ],
                radii: [0.024, 0.020, 0.015, 0.008]
            },
            {
                name: 'jungle_vine_back_drape',
                pts: [
                    [0.64, L.wallH - 0.06, -(L.wallD * 0.5 + 0.04)],
                    [0.56, L.bodyTopY - 0.22, -(L.wallD * 0.5 + 0.06)],
                    [0.62, L.springY + 0.12, -(L.wallD * 0.5 + 0.055)],
                    [0.58, L.springY - 0.38, -(L.wallD * 0.5 + 0.045)]
                ],
                radii: [0.025, 0.021, 0.016, 0.008]
            }
        ];

        for (let i = 0; i < vinePaths.length; i++) {
            const vp = vinePaths[i];
            const vGeo = makeTaperedTube(vp.pts, vp.radii, 14, 6);
            const vMesh = markNamedPart(makeMesh(vp.name, vGeo, matVine));
            animGroup.add(vMesh);
            vGeo.dispose();
        }

        const mossSpecs = [
            [-0.72, L.wallH - 0.01, 0.04, 0.26, 0.08, 0.18],
            [0.64, L.wallH - 0.01, -0.03, 0.28, 0.09, 0.19],
            [-0.64, L.dadoH + 0.01, L.wallD * 0.5 + 0.02, 0.18, 0.06, 0.11],
            [0.66, L.springY + 0.01, -(L.wallD * 0.5 + 0.015), 0.17, 0.055, 0.10],
            [-0.42, L.doorH + 0.08, L.wallD * 0.5 + 0.02, 0.16, 0.065, 0.09]
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const [mx, my, mz, sx, sy, sz] = mossSpecs[i];
            const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 });
            const moss = makeMesh(`jungle_moss_pad_${i + 1}`, mGeo, matMoss);
            moss.position.set(mx, my, mz);
            animGroup.add(moss);
            mGeo.dispose();
        }

        const fernSpecs = [
            [-0.82, 0.0, L.wallD * 0.5 + 0.06, 0.24, 0.28],
            [0.78, 0.0, -(L.wallD * 0.5 + 0.05), 0.22, 0.24],
            [-0.66, L.wallH - 0.02, 0.02, 0.20, 0.22]
        ];
        for (let i = 0; i < fernSpecs.length; i++) {
            const [fx, fy, fz, fw, fh] = fernSpecs[i];
            const fern = makeGroundFoliageClump(`jungle_fern_${i + 1}`, matMoss, { blades: 6, width: fw, height: fh, tiltDeg: 28 });
            fern.position.set(fx, fy, fz);
            animGroup.add(fern);
        }
    }

    // ---- 8. Asymmetric Fallen Rubble Accent (Strictly Inboard of ±1.0m) ----
    const rubbleGeo = makeFaceted(makeSmoothBlob(0.11, { wSeg: 7, hSeg: 6, amp: 0.22, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 73 }));
    const rubbleL = makeMesh('ruin_rubble_l', rubbleGeo, matDarkStone);
    rubbleL.position.set(-0.82, 0.05, L.wallD * 0.5 + 0.07);
    rubbleL.rotation.y = 0.42;
    animGroup.add(rubbleL);
    rubbleGeo.dispose();

    // ---- 9. Modular 2.000m Sockets & Walkthrough-Safe Architecture Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.bodyTopY * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.bodyTopY * 0.5, L.wallD * 0.5 + 0.03]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.wallW * 0.5 - L.pierW * 0.5, L.bodyTopY * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.bodyTopY * 0.5, L.wallD * 0.5 + 0.03]
    });
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
        halfExtents: [L.wallW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5 + 0.05]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}