// Asset: modular_ancient_pillar_capital | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.000m ancient temple pillar capital & entablature kit (static_diorama · grid-locked).
// 3 classical capital orders (Ionic, Corinthian, Doric) + optional runic crest & night emissives.

export const meta = {
    id: 'modular_ancient_pillar_capital',
    name: 'Modular Ancient Pillar Capital',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'architectural_capital'],
    sceneTags: ['ancient', 'pillar', 'capital', 'modular', 'temple', 'ruin', 'dungeon', 'column'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'obsidian_temple', 'mossy_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capitalHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.2, max: 1.8, step: 0.15 },
        voluteStyle: { type: 'select', group: 'structure', default: 'ionic_scroll', options: ['ionic_scroll', 'corinthian_crown', 'doric_stepped'] },
        hasRunicCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ionic Temple Capital', values: { colorway: 'travertine_gold', accentColor: '', capitalHeight: 1.5, voluteStyle: 'ionic_scroll', hasRunicCrest: true, nightMode: false } },
        compact_min: { label: 'Low Doric Capital', values: { colorway: 'travertine_gold', accentColor: '', capitalHeight: 1.2, voluteStyle: 'doric_stepped', hasRunicCrest: false, nightMode: false } },
        grand_max: { label: 'Grand Corinthian Crown', values: { colorway: 'obsidian_temple', accentColor: '#FF9E2C', capitalHeight: 1.8, voluteStyle: 'corinthian_crown', hasRunicCrest: true, nightMode: false } },
        night_or_state: { label: 'Arcane Sanctum Night', values: { colorway: 'obsidian_temple', accentColor: '#00E5FF', capitalHeight: 1.5, voluteStyle: 'corinthian_crown', hasRunicCrest: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruin Ionic', values: { colorway: 'mossy_sandstone', accentColor: '#3FB950', capitalHeight: 1.65, voluteStyle: 'ionic_scroll', hasRunicCrest: false, nightMode: false } }
    },
    relatedAssets: ['modular_ancient_pillar_shaft', 'modular_ancient_pillar_base', 'modular_temple_arch_wall', 'ancient_stone_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'obsidian_temple', 'mossy_sandstone'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capitalHeight = clamp(options.capitalHeight, 1.2, 1.8, 1.5);
    const voluteStyle = pick(options.voluteStyle, ['ionic_scroll', 'corinthian_crown', 'doric_stepped'], 'ionic_scroll');
    const hasRunicCrest = options.hasRunicCrest !== undefined ? Boolean(options.hasRunicCrest) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, capitalHeight, voluteStyle, hasRunicCrest, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        travertine_gold: { stone: '#C8B89A', trim: '#9E8D70', carved: '#DECFAF', bronze: '#D4A24C', rune: '#FF9E2C', motifBg: '#8A795E', motifFg: '#E6D6B8' },
        obsidian_temple: { stone: '#4B525E', trim: '#363C46', carved: '#626B7A', bronze: '#C79A4B', rune: '#00E5FF', motifBg: '#2A3038', motifFg: '#8E99AB' },
        mossy_sandstone: { stone: '#9B9478', trim: '#6B725D', carved: '#B4AC8E', bronze: '#9E8550', rune: '#3FB950', motifBg: '#5A634E', motifFg: '#C5BE9F' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const runeHex = resolveHex(accentColor, pal.rune);

    const neckH = capitalHeight * 0.17;
    const astragalH = capitalHeight * 0.06;
    const echinusH = capitalHeight * 0.25;
    const abacusH = capitalHeight * 0.12;
    const architraveH = capitalHeight * 0.12;
    const friezeH = capitalHeight * 0.16;
    const corniceH = capitalHeight * 0.12;
    const yAstragal = neckH;
    const yEchinus = yAstragal + astragalH;
    const yAbacus = yEchinus + echinusH;
    const yArchitrave = yAbacus + abacusH;
    const yFrieze = yArchitrave + architraveH;
    const yCornice = yFrieze + friezeH;

    const L = strictLayout({
        spanW: 2.0,
        totalH: capitalHeight,
        neckH,
        astragalH,
        echinusH,
        abacusH,
        architraveH,
        friezeH,
        corniceH,
        corniceBedH: corniceH * 0.44,
        corniceCrownH: corniceH * 0.56,
        yAstragal,
        yEchinus,
        yAbacus,
        yArchitrave,
        yFrieze,
        yCornice,
        rNeck: 0.265,
        rAstragal: 0.31,
        rEchinusTop: 0.415,
        abacusW: 0.96,
        abacusD: 0.72,
        architraveD: 0.62,
        friezeD: 0.56,
        corniceBedD: 0.72,
        corniceCrownD: 0.82,
        voluteOffsetX: 0.45,
        voluteD: 0.64,
        rVolute: 0.155
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_cap_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_cap_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matCarved = makeMat('mat_cap_carved', 'secondary_trim', {
        color: pal.carved, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matBronze = makeMat('mat_cap_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRune = makeMat('mat_cap_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matFriezeDecal = makeCanvasDecal('mat_cap_meander_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.motifBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.motifFg;
        ctx2d.lineWidth = Math.max(4, Math.round(h * 0.055));
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const cells = 10;
        const padX = 24;
        const padY = 22;
        const cellW = (w - padX * 2) / cells;
        const cellH = h - padY * 2;
        ctx2d.lineWidth = Math.max(3, Math.round(h * 0.045));
        for (let i = 0; i < cells; i++) {
            const x0 = padX + i * cellW;
            const y0 = padY;
            ctx2d.beginPath();
            ctx2d.moveTo(x0 + cellW * 0.12, y0 + cellH * 0.85);
            ctx2d.lineTo(x0 + cellW * 0.12, y0 + cellH * 0.15);
            ctx2d.lineTo(x0 + cellW * 0.88, y0 + cellH * 0.15);
            ctx2d.lineTo(x0 + cellW * 0.88, y0 + cellH * 0.72);
            ctx2d.lineTo(x0 + cellW * 0.38, y0 + cellH * 0.72);
            ctx2d.lineTo(x0 + cellW * 0.38, y0 + cellH * 0.40);
            ctx2d.lineTo(x0 + cellW * 0.64, y0 + cellH * 0.40);
            ctx2d.stroke();
        }
    }, { width: 512, height: 128, roughness: 0.82, metalness: 0.04, transparent: false, fallbackColor: pal.motifBg });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_cap_stone) matByName.mat_cap_stone.color.set(p.stone);
        if (matByName.mat_cap_trim) matByName.mat_cap_trim.color.set(p.trim);
        if (matByName.mat_cap_carved) matByName.mat_cap_carved.color.set(p.carved);
        if (matByName.mat_cap_bronze) matByName.mat_cap_bronze.color.set(p.bronze);
        if (matByName.mat_cap_rune) {
            matByName.mat_cap_rune.color.set(r);
            setDayEmissive(matByName.mat_cap_rune, r, 0.22);
            setNightEmissive(matByName.mat_cap_rune, r, 1.48);
        }
    });

    const segRadial = lodSeg(20, 12);

    // 1. Primary Column Necking Drum + Fluted Ribs
    const neckGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.03, 0],
        [L.rNeck * 1.02, L.neckH * 0.22],
        [L.rNeck * 0.98, L.neckH * 0.82],
        [L.rNeck * 1.01, L.neckH + 0.015],
        [0, L.neckH + 0.015]
    ], segRadial, null, 38);
    const neckMesh = markNamedPart(makeMesh('capital_neck_drum', neckGeo, matStone));
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const fluteCount = 8;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.neckH - 0.018, 0.046, 0.012, 1, 2.5));
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2 + Math.PI / fluteCount;
        const flute = makeMesh(`capital_flute_rib_${i + 1}`, fluteGeo, matCarved);
        flute.position.set(Math.sin(ang) * (L.rNeck - 0.008), L.neckH * 0.5, Math.cos(ang) * (L.rNeck - 0.008));
        flute.rotation.y = ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // 2. Astragal Beaded Collar & Echinus Bell
    const astragalGeo = makeLatheProfile([
        [0, L.yAstragal - 0.012],
        [L.rNeck * 1.02, L.yAstragal - 0.012],
        [L.rAstragal * 0.96, L.yAstragal + L.astragalH * 0.16],
        [L.rAstragal, L.yAstragal + L.astragalH * 0.5],
        [L.rAstragal * 0.94, L.yAstragal + L.astragalH * 0.84],
        [L.rNeck * 1.04, L.yAstragal + L.astragalH + 0.014],
        [0, L.yAstragal + L.astragalH + 0.014]
    ], segRadial, null, 42);
    const astragalMesh = markNamedPart(makeMesh('capital_astragal_ring', astragalGeo, matTrim));
    animGroup.add(astragalMesh);
    astragalGeo.dispose();

    const echinusGeo = makeLatheProfile([
        [0, L.yEchinus - 0.012],
        [L.rNeck * 1.02, L.yEchinus - 0.012],
        [L.rNeck * 1.12, L.yEchinus + L.echinusH * 0.24],
        [L.rEchinusTop * 0.86, L.yEchinus + L.echinusH * 0.62],
        [L.rEchinusTop, L.yEchinus + L.echinusH * 0.90],
        [L.rEchinusTop * 0.98, L.yEchinus + L.echinusH + 0.018],
        [0, L.yEchinus + L.echinusH + 0.018]
    ], segRadial, null, 45);
    const echinusMesh = markNamedPart(makeMesh('capital_echinus_bell', echinusGeo, matCarved));
    animGroup.add(echinusMesh);
    echinusGeo.dispose();

    // 3. Classical Order Sculpted Details (voluteStyle structure knob)
    if (voluteStyle === 'ionic_scroll') {
        const cushionBridge = markNamedPart(makeMesh(
            'ionic_volute_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.voluteOffsetX * 2.0, L.echinusH * 0.42, L.voluteD * 0.84, 0.022, 2, smoothVal)),
            matCarved
        ));
        cushionBridge.position.set(0, L.yAbacus - L.echinusH * 0.22, 0);
        animGroup.add(cushionBridge);

        const drumGeo = makeLatheProfile([
            [0, -L.voluteD * 0.5],
            [L.rVolute * 0.96, -L.voluteD * 0.5],
            [L.rVolute, -L.voluteD * 0.42],
            [L.rVolute * 0.82, 0],
            [L.rVolute, L.voluteD * 0.42],
            [L.rVolute * 0.96, L.voluteD * 0.5],
            [0, L.voluteD * 0.5]
        ], lodSeg(18, 12), null, 40);
        const scrollFaceGeo = makeLatheProfile([
            [0, 0],
            [L.rVolute * 0.78, 0],
            [L.rVolute * 0.74, 0.022],
            [L.rVolute * 0.46, 0.022],
            [L.rVolute * 0.42, 0.042],
            [0, 0.042]
        ], lodSeg(16, 10), null, 36);
        const eyeGeo = makeRoundedBox(0.052, 0.052, 0.036, 0.018, 1, 2.5);

        for (const sgnX of [-1, 1]) {
            const tag = sgnX > 0 ? 'l' : 'r';
            const volY = L.yAbacus - L.rVolute * 0.74;
            const drum = markNamedPart(makeMesh(`ionic_volute_drum_${tag}`, drumGeo, matCarved));
            drum.position.set(sgnX * L.voluteOffsetX, volY, 0);
            drum.rotation.x = Math.PI * 0.5;
            animGroup.add(drum);

            for (const sgnZ of [-1, 1]) {
                const fTag = sgnZ > 0 ? 'f' : 'b';
                const face = makeMesh(`ionic_scroll_${tag}_${fTag}`, scrollFaceGeo, matTrim);
                face.position.set(sgnX * L.voluteOffsetX, volY, sgnZ * (L.voluteD * 0.5 - 0.008));
                face.rotation.x = sgnZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(face);

                const eye = makeMesh(`ionic_eye_boss_${tag}_${fTag}`, eyeGeo, matBronze);
                eye.position.set(sgnX * L.voluteOffsetX, volY, sgnZ * (L.voluteD * 0.5 + 0.028));
                animGroup.add(eye);
            }
        }
        drumGeo.dispose();
        scrollFaceGeo.dispose();
        eyeGeo.dispose();
    } else if (voluteStyle === 'corinthian_crown') {
        const leafPts = [
            [-0.055, 0],
            [0.055, 0],
            [0.078, L.echinusH * 0.48],
            [0.046, L.echinusH * 0.84],
            [0, L.echinusH * 1.02],
            [-0.046, L.echinusH * 0.84],
            [-0.078, L.echinusH * 0.48]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.036, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const lowerCount = 6;
        for (let i = 0; i < lowerCount; i++) {
            const ang = (i / lowerCount) * Math.PI * 2;
            const leaf = makeMesh(`corinthian_leaf_low_${i + 1}`, leafGeo, matCarved);
            const rBase = L.rNeck * 1.02;
            leaf.position.set(Math.sin(ang) * rBase, L.yEchinus + 0.01, Math.cos(ang) * rBase);
            leaf.rotation.order = 'YXZ';
            leaf.rotation.y = ang;
            leaf.rotation.x = 0.28;
            animGroup.add(leaf);
        }
        for (let i = 0; i < lowerCount; i++) {
            const ang = ((i + 0.5) / lowerCount) * Math.PI * 2;
            const leaf = makeMesh(`corinthian_leaf_high_${i + 1}`, leafGeo, matTrim);
            const rBase = L.rNeck * 1.18;
            leaf.position.set(Math.sin(ang) * rBase, L.yEchinus + L.echinusH * 0.22, Math.cos(ang) * rBase);
            leaf.rotation.order = 'YXZ';
            leaf.rotation.y = ang;
            leaf.rotation.x = 0.36;
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const cornerDirs = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
        for (let i = 0; i < cornerDirs.length; i++) {
            const [sx, sz] = cornerDirs[i];
            const helixGeo = makeTaperedTube([
                [sx * 0.24, L.yEchinus + L.echinusH * 0.52, sz * 0.20],
                [sx * 0.36, L.yEchinus + L.echinusH * 0.84, sz * 0.29],
                [sx * 0.44, L.yAbacus - 0.015, sz * 0.33],
                [sx * 0.39, L.yAbacus - 0.055, sz * 0.29]
            ], [0.036, 0.032, 0.028, 0.020], 10, 8, { capEnds: true });
            const helix = makeMesh(`corinthian_helix_${i + 1}`, helixGeo, matBronze);
            animGroup.add(helix);
            helixGeo.dispose();
        }
    } else {
        const annuletGeo = makeLatheProfile([
            [0, L.yEchinus - 0.008],
            [L.rAstragal * 1.04, L.yEchinus - 0.008],
            [L.rAstragal * 1.08, L.yEchinus + 0.022],
            [L.rAstragal * 1.00, L.yEchinus + 0.044],
            [L.rAstragal * 1.12, L.yEchinus + 0.074],
            [L.rNeck * 1.06, L.yEchinus + 0.10],
            [0, L.yEchinus + 0.10]
        ], segRadial, null, 34);
        const annulet = markNamedPart(makeMesh('doric_annulet_collar', annuletGeo, matTrim));
        animGroup.add(annulet);
        annuletGeo.dispose();

        const corbelPts = [[-0.06, 0], [0.06, 0], [0.10, L.echinusH * 0.46], [-0.10, L.echinusH * 0.46]];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.11, 0.010, { axis: 'z', cornerRadius: 0.010 }));
        const corbelCoords = [[0.34, 0.24], [-0.34, 0.24], [0.34, -0.24], [-0.34, -0.24]];
        for (let i = 0; i < corbelCoords.length; i++) {
            const c = makeMesh(`doric_corbel_${i + 1}`, corbelGeo, matTrim);
            c.position.set(corbelCoords[i][0], L.yAbacus - L.echinusH * 0.44, corbelCoords[i][1]);
            animGroup.add(c);
        }
        corbelGeo.dispose();
    }

    // 4. Stepped Abacus Plinth (Strictly Inside x in [-0.52, +0.52])
    const abacusLowerH = L.abacusH * 0.45;
    const abacusUpperH = L.abacusH * 0.55;
    const abacusLower = markNamedPart(makeMesh(
        'capital_abacus_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 0.92, abacusLowerH, L.abacusD * 0.92, 0.016, 2, smoothVal)),
        matTrim
    ));
    abacusLower.position.set(0, L.yAbacus + abacusLowerH * 0.5, 0);
    animGroup.add(abacusLower);

    const abacusUpper = markNamedPart(makeMesh(
        'capital_abacus_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, abacusUpperH, L.abacusD, 0.018, 2, smoothVal)),
        matStone
    ));
    abacusUpper.position.set(0, L.yAbacus + abacusLowerH + abacusUpperH * 0.5, 0);
    animGroup.add(abacusUpper);

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.056, 0.072, 0.012, 1, 2.5));
    const bossPos = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (let i = 0; i < bossPos.length; i++) {
        const [sx, sz] = bossPos[i];
        const boss = makeMesh(`abacus_corner_boss_${i + 1}`, bossGeo, matBronze);
        boss.position.set(sx * (L.abacusW * 0.5 - 0.028), L.yAbacus + abacusLowerH + abacusUpperH * 0.5, sz * (L.abacusD * 0.5 - 0.028));
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // 5. Seamless 2.000m Modular Entablature (Flat x = ±1.000m Mating Faces)
    const architrave = markNamedPart(makeMesh(
        'entablature_architrave',
        makeRoundedBox(L.spanW, L.architraveH, L.architraveD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    architrave.position.set(0, L.yArchitrave + L.architraveH * 0.5, 0);
    animGroup.add(architrave);

    const friezeCore = markNamedPart(makeMesh(
        'entablature_frieze_core',
        makeRoundedBox(L.spanW, L.friezeH, L.friezeD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    friezeCore.position.set(0, L.yFrieze + L.friezeH * 0.5, 0);
    animGroup.add(friezeCore);

    const corniceBed = markNamedPart(makeMesh(
        'entablature_cornice_bed',
        makeRoundedBox(L.spanW, L.corniceBedH, L.corniceBedD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBed.position.set(0, L.yCornice + L.corniceBedH * 0.5, 0);
    animGroup.add(corniceBed);

    const corniceCrown = markNamedPart(makeMesh(
        'entablature_cornice_crown',
        makeRoundedBox(L.spanW, L.corniceCrownH, L.corniceCrownD, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    corniceCrown.position.set(0, L.yCornice + L.corniceBedH + L.corniceCrownH * 0.5, 0);
    animGroup.add(corniceCrown);

    // 6. Front & Back Recessed Frieze Panels + Carved Meander Decals
    const panelW = 1.52;
    const panelH = L.friezeH * 0.76;
    const panelD = 0.056;
    const panelRecess = 0.028;
    const panelZ = L.friezeD * 0.5 + panelD * 0.5 - 0.014;

    const friezePanelFront = markNamedPart(makeMesh(
        'frieze_panel_front',
        makeRecessedPanel(panelW, panelH, panelD, 0.042, panelRecess, 0.008, { face: '+z' }),
        matCarved
    ));
    friezePanelFront.position.set(0, L.yFrieze + L.friezeH * 0.5, panelZ);
    animGroup.add(friezePanelFront);

    const friezePanelBack = markNamedPart(makeMesh(
        'frieze_panel_back',
        makeRecessedPanel(panelW, panelH, panelD, 0.042, panelRecess, 0.008, { face: '-z' }),
        matCarved
    ));
    friezePanelBack.position.set(0, L.yFrieze + L.friezeH * 0.5, -panelZ);
    animGroup.add(friezePanelBack);

    mountSurfaceDecal('frieze_decal_front', friezePanelFront, matFriezeDecal, [panelW - 0.11, panelH - 0.095], {
        face: '+z', insideRecess: true, recessDepth: panelRecess, surfaceOffset: 0.0045
    });
    mountSurfaceDecal('frieze_decal_back', friezePanelBack, matFriezeDecal, [panelW - 0.11, panelH - 0.095], {
        face: '-z', insideRecess: true, recessDepth: panelRecess, surfaceOffset: 0.0045
    });

    // 7. Cornice Dentil Course & Architrave Guttae (Strictly Inset |x| <= 0.88m)
    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.corniceBedH * 0.72, 0.068, 0.008, 1, 2.5));
    const dentilXs = [-0.80, -0.48, -0.16, 0.16, 0.48, 0.80];
    for (let i = 0; i < dentilXs.length; i++) {
        for (const sgnZ of [-1, 1]) {
            const fTag = sgnZ > 0 ? 'f' : 'b';
            const dentil = makeMesh(`cornice_dentil_${fTag}_${i + 1}`, dentilGeo, matCarved);
            dentil.position.set(dentilXs[i], L.yCornice + L.corniceBedH * 0.48, sgnZ * (L.corniceBedD * 0.5 + 0.018));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    const guttaeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, 0.042, 0.006, 1, 2.5));
    const guttaeXs = [-0.66, 0, 0.66];
    for (let i = 0; i < guttaeXs.length; i++) {
        for (const sgnZ of [-1, 1]) {
            const fTag = sgnZ > 0 ? 'f' : 'b';
            const g = makeMesh(`architrave_guttae_${fTag}_${i + 1}`, guttaeGeo, matTrim);
            g.position.set(guttaeXs[i], L.yArchitrave + L.architraveH * 0.74, sgnZ * (L.architraveD * 0.5 + 0.010));
            animGroup.add(g);
        }
    }
    guttaeGeo.dispose();

    // 8. Top-Down Masonry Coffer Slabs & Dowel Boss (Top-Down View Polish)
    const topCofferGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74, 0.026, L.corniceCrownD * 0.76, 0.008, 1, 2.5));
    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const coffer = makeMesh(`top_coffer_${tag}`, topCofferGeo, matTrim);
        coffer.position.set(sgnX * 0.50, L.totalH + 0.005, 0);
        animGroup.add(coffer);
    }
    topCofferGeo.dispose();

    const dowelGeo = makeLatheProfile([
        [0, 0], [0.11, 0], [0.10, 0.024], [0.06, 0.032], [0, 0.032]
    ], lodSeg(14, 10), null, 34);
    const topDowel = makeMesh('top_dowel_boss', dowelGeo, matBronze);
    topDowel.position.set(0, L.totalH - 0.008, 0);
    animGroup.add(topDowel);
    dowelGeo.dispose();

    // 9. Optional Runic Crest Medallion & Acroteria Finials (hasRunicCrest structure knob)
    if (hasRunicCrest) {
        const shieldPts = [
            [-0.12, 0.11], [0.12, 0.11], [0.14, -0.02], [0, -0.14], [-0.14, -0.02]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.048, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.046, 0));

        for (const sgnZ of [-1, 1]) {
            const fTag = sgnZ > 0 ? 'f' : 'b';
            const crest = markNamedPart(makeMesh(`frieze_runic_crest_${fTag}`, crestGeo, matBronze));
            crest.position.set(0, L.yFrieze + L.friezeH * 0.5, sgnZ * (panelZ + panelD * 0.5 + 0.014));
            animGroup.add(crest);

            const gem = makeMesh(`frieze_rune_gem_${fTag}`, gemGeo, matRune, false);
            gem.position.set(0, L.yFrieze + L.friezeH * 0.5, sgnZ * (panelZ + panelD * 0.5 + 0.042));
            gem.scale.set(0.85, 1.18, 0.55);
            animGroup.add(gem);
        }
        crestGeo.dispose();
        gemGeo.dispose();

        const acroPts = [[-0.09, 0], [0.09, 0], [0.06, 0.12], [0, 0.18], [-0.06, 0.12]];
        const acroGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(acroPts, 0.064, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const acroGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        for (const sgnX of [-1, 1]) {
            const tag = sgnX > 0 ? 'l' : 'r';
            const acro = makeMesh(`cornice_acroterion_${tag}`, acroGeo, matBronze);
            acro.position.set(sgnX * 0.78, L.totalH - 0.012, L.corniceCrownD * 0.5 - 0.085);
            animGroup.add(acro);

            const aGem = makeMesh(`acroterion_rune_${tag}`, acroGemGeo, matRune, false);
            aGem.position.set(sgnX * 0.78, L.totalH + 0.082, L.corniceCrownD * 0.5 - 0.048);
            animGroup.add(aGem);
        }
        acroGeo.dispose();
        acroGemGeo.dispose();
    }

    // 10. Modular 2.000m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.totalH + 0.018, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_capital_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}