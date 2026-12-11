// Asset: sunken_temple_column | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Vinyl Chibi Underwater Temple Ruin

export const meta = {
    id: 'sunken_temple_column',
    name: 'Sunken Temple Column',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_ruin', 'underwater_biome', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['column', 'pillar', 'temple', 'sunken', 'underwater', 'ruin', 'coral', 'atlantis', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atlantean_limestone', options: ['atlantean_limestone', 'abyssal_basalt', 'sunlit_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.0, max: 5.4, step: 0.4 },
        columnState: { type: 'select', group: 'structure', default: 'intact_capital', options: ['intact_capital', 'broken_ruin', 'architrave_crown'] },
        hasCoralAndKelp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Atlantean Coral Pillar',
            values: { colorway: 'atlantean_limestone', accentColor: '', columnHeight: 4.2, columnState: 'intact_capital', hasCoralAndKelp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Ruin Stub',
            values: { colorway: 'sunlit_sandstone', accentColor: '', columnHeight: 3.0, columnState: 'broken_ruin', hasCoralAndKelp: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Architrave Column',
            values: { colorway: 'atlantean_limestone', accentColor: '', columnHeight: 5.4, columnState: 'architrave_crown', hasCoralAndKelp: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Abyssal Bioluminescent Pillar',
            values: { colorway: 'abyssal_basalt', accentColor: '#00E5FF', columnHeight: 4.6, columnState: 'intact_capital', hasCoralAndKelp: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunlit Coral Ruin',
            values: { colorway: 'sunlit_sandstone', accentColor: '#FF9E2C', columnHeight: 3.8, columnState: 'broken_ruin', hasCoralAndKelp: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sunken_temple_archway', 'coral_reef_cluster', 'abyssal_glow_shrine', 'sunken_amphora_pile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        wrapRibbonOnSurface, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atlantean_limestone', 'abyssal_basalt', 'sunlit_sandstone'], 'atlantean_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 3.0, 5.4, 4.2);
    const columnState = pick(options.columnState, ['intact_capital', 'broken_ruin', 'architrave_crown'], 'intact_capital');
    const hasCoralAndKelp = options.hasCoralAndKelp !== undefined ? Boolean(options.hasCoralAndKelp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, columnState, hasCoralAndKelp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        atlantean_limestone: {
            stone: '#7E9196', trim: '#9EB0B2', seabed: '#5D6E73', bronze: '#4A8B7E',
            coral: '#E86A58', coralAlt: '#E6A84C', kelp: '#2D7A5E', shell: '#E9DFCE', glow: '#00E5FF'
        },
        abyssal_basalt: {
            stone: '#485261', trim: '#647285', seabed: '#363E4A', bronze: '#3E7A74',
            coral: '#D94E7A', coralAlt: '#8B5CE6', kelp: '#1F6358', shell: '#CBD4DF', glow: '#00E5FF'
        },
        sunlit_sandstone: {
            stone: '#C6A87D', trim: '#DFC59B', seabed: '#9A8463', bronze: '#6A8F6B',
            coral: '#F07556', coralAlt: '#F2B84B', kelp: '#3B8C5A', shell: '#F5ECDC', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.atlantean_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isBroken = columnState === 'broken_ruin';
    const hasArchitrave = columnState === 'architrave_crown';
    const effectiveH = (isBroken ? columnHeight * 0.68 : columnHeight) * S;

    const L = strictLayout({
        S,
        plinthW: 2.35 * S,
        plinthH: 0.28 * S,
        plinthD: 2.35 * S,
        styloW: 1.72 * S,
        styloH: 0.34 * S,
        styloD: 1.72 * S,
        plinthTopW: 1.38 * S,
        plinthTopH: 0.18 * S,
        plinthTopD: 1.38 * S,
        baseH: 0.36 * S,
        rBaseTorus: 0.60 * S,
        rShaftBot: 0.48 * S,
        rShaftMid: 0.45 * S,
        rShaftTop: 0.39 * S,
        shaftH: Math.max(1.35 * S, effectiveH - 1.52 * S),
        capH: 0.42 * S,
        abacusW: 1.24 * S,
        abacusH: 0.20 * S,
        abacusD: 1.24 * S,
        rVolute: 0.16 * S,
        archW: 1.88 * S,
        archH: 0.56 * S,
        archD: 1.18 * S,
        rDrum: 0.38 * S,
        rPearl: 0.055 * S,
        rBarnacle: 0.05 * S
    });

    const matStone = makeMat('mat_col_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_col_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'stone'
    });
    const matSeabed = makeMat('mat_col_seabed', 'stone_mineral', {
        color: pal.seabed, roughness: 0.90, metalness: 0.01
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoral = makeMat('mat_col_coral', 'primary_surface', {
        color: pal.coral, roughness: 0.48, metalness: 0.02
    });
    const matCoralAlt = makeMat('mat_col_coral_alt', 'secondary_trim', {
        color: pal.coralAlt, roughness: 0.44, metalness: 0.02
    });
    const matKelp = makeMat('mat_col_kelp', 'organic_skin', {
        color: pal.kelp, roughness: 0.58, metalness: 0.02
    });
    const matShell = makeMat('mat_col_shell', 'organic_skin', {
        color: pal.shell, roughness: 0.36, metalness: 0.06
    });
    const matGlow = makeMat('mat_col_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atlantean_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_stone) matByName.mat_col_stone.color.set(p.stone);
        if (matByName.mat_col_trim) matByName.mat_col_trim.color.set(p.trim);
        if (matByName.mat_col_seabed) matByName.mat_col_seabed.color.set(p.seabed);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.bronze);
        if (matByName.mat_col_coral) matByName.mat_col_coral.color.set(p.coral);
        if (matByName.mat_col_coral_alt) matByName.mat_col_coral_alt.color.set(p.coralAlt);
        if (matByName.mat_col_kelp) matByName.mat_col_kelp.color.set(p.kelp);
        if (matByName.mat_col_shell) matByName.mat_col_shell.color.set(p.shell);
        if (matByName.mat_col_biolum) {
            matByName.mat_col_biolum.color.set(g);
            setDayEmissive(matByName.mat_col_biolum, g, 0.24);
            setNightEmissive(matByName.mat_col_biolum, g, 1.55);
        }
    });

    // 1. Stepped Seabed Mound & Temple Stylobate
    const plinth = markNamedPart(makeMesh(
        'column_seabed_mound',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.90),
        matSeabed
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const styloLowY = L.plinthH - 0.02 * S;
    const styloLow = markNamedPart(makeMesh(
        'column_stylobate_low',
        bakeConvexEdgeHighlight(makeRoundedBox(L.styloW, L.styloH, L.styloD, 0.05 * S, 2, 2.5, 0.96)),
        matStone
    ));
    styloLow.position.set(0, styloLowY + L.styloH * 0.5, 0);
    animGroup.add(styloLow);

    const styloTopY = styloLowY + L.styloH - 0.016 * S;
    const styloTop = markNamedPart(makeMesh(
        'column_stylobate_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.04 * S, 2, 2.5)),
        matTrim
    ));
    styloTop.position.set(0, styloTopY + L.plinthTopH * 0.5, 0);
    animGroup.add(styloTop);

    const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.32 * S, 0.035 * S, 2, 2.45));
    const cornerOff = L.plinthW * 0.34;
    for (const [idx, [sx, sz]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
        const blk = makeMesh(`plinth_corner_stone_${idx + 1}`, cornerBlockGeo, matStone);
        blk.position.set(sx * cornerOff, L.plinthH + 0.06 * S, sz * cornerOff);
        blk.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
        animGroup.add(blk);
    }
    cornerBlockGeo.dispose();

    // Front Rune Tablet + 512px Civilization Motif Decal & Rear Relief Plaque
    const frontTablet = markNamedPart(makeMesh(
        'temple_rune_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.28 * S, 0.08 * S, 0.018 * S, 2, 2.5)),
        matTrim
    ));
    mountOnBounds(frontTablet, styloLow, '+z', 0.015 * S, [0, 0.01 * S, 0], animGroup);

    const matRuneDecal = makeCanvasDecal('mat_temple_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.trim, primaryColor: pal.bronze, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });
    mountSurfaceDecal('temple_rune_decal', frontTablet, matRuneDecal, [0.44 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearTablet = makeMesh(
        'temple_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.24 * S, 0.07 * S, 0.016 * S, 2, 2.5)),
        matTrim
    );
    mountOnBounds(rearTablet, styloLow, '-z', 0.015 * S, [0, 0.01 * S, 0], animGroup);

    // Asymmetric Bronze Mooring Ring Bracket on +X Stylobate Face
    const moorPlate = makeMesh('stylo_mooring_plate', makeRoundedBox(0.06 * S, 0.16 * S, 0.20 * S, 0.014 * S, 1, 2.5), matBronze);
    mountOnBounds(moorPlate, styloLow, '+x', 0.012 * S, [0, 0.02 * S, 0.14 * S], animGroup);
    const moorRingGeo = makeTaperedTube([
        [0, 0.04 * S, 0], [0.05 * S, 0.02 * S, 0.05 * S], [0.07 * S, -0.05 * S, 0],
        [0.05 * S, 0.02 * S, -0.05 * S], [0, 0.04 * S, 0]
    ], 0.018 * S, 12, 8, { closed: true });
    const moorRing = makeMesh('stylo_mooring_ring', moorRingGeo, matBronze);
    moorRing.position.set(L.styloW * 0.5 + 0.02 * S, styloLowY + L.styloH * 0.5 + 0.01 * S, 0.14 * S);
    animGroup.add(moorRing);

    // 2. Sculpted Attic Column Base
    const baseBotY = styloTopY + L.plinthTopH - 0.015 * S;
    const baseSeg = lodSeg(20, 12);
    const atticBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseTorus * 1.02, 0],
        [L.rBaseTorus * 1.05, L.baseH * 0.18],
        [L.rBaseTorus * 0.96, L.baseH * 0.34],
        [L.rBaseTorus * 0.84, L.baseH * 0.52],
        [L.rBaseTorus * 0.95, L.baseH * 0.72],
        [L.rBaseTorus * 0.86, L.baseH * 0.88],
        [L.rShaftBot * 1.06, L.baseH],
        [0, L.baseH]
    ], baseSeg, null, 38);
    const atticBase = markNamedPart(makeMesh('column_attic_base', atticBaseGeo, matTrim));
    atticBase.position.set(0, baseBotY, 0);
    animGroup.add(atticBase);

    const baseCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot * 1.10, 0],
        [L.rShaftBot * 1.13, 0.045 * S],
        [L.rShaftBot * 1.10, 0.09 * S],
        [0, 0.09 * S]
    ], baseSeg, null, 32);
    const baseCollar = makeMesh('bronze_base_collar', baseCollarGeo, matBronze);
    baseCollar.position.set(0, baseBotY + L.baseH - 0.03 * S, 0);
    animGroup.add(baseCollar);

    const rivetGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const rvt = makeMesh(`bronze_base_rivet_${i + 1}`, rivetGeo, matBronze);
        rvt.position.set(
            Math.cos(ang) * (L.rShaftBot * 1.11),
            baseBotY + L.baseH + 0.015 * S,
            Math.sin(ang) * (L.rShaftBot * 1.11)
        );
        animGroup.add(rvt);
    }

    // 3. Fluted Entasis Column Shaft + Carved Drum Seams
    const shaftBotY = baseBotY + L.baseH - 0.015 * S;
    const evalShaftRadius = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const entasis = Math.sin(u * Math.PI) * 0.028 * S;
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * u + entasis;
    };

    const shaftProfile = [[0, 0], [L.rShaftBot * 1.02, 0]];
    const drumSteps = 12;
    for (let i = 1; i <= drumSteps; i++) {
        const u = i / drumSteps;
        const y = u * L.shaftH;
        const r = evalShaftRadius(u);
        if (i === 4 || i === 8) {
            shaftProfile.push([r, y - 0.018 * S]);
            shaftProfile.push([r - 0.022 * S, y]);
            shaftProfile.push([r, y + 0.018 * S]);
        } else {
            shaftProfile.push([r, y]);
        }
    }
    shaftProfile.push([0, L.shaftH]);

    const shaftMesh = markNamedPart(makeMesh(
        'column_fluted_shaft',
        makeLatheProfile(shaftProfile, lodSeg(20, 12), null, 40),
        matStone
    ));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);

    const fluteCount = 8;
    for (let f = 0; f < fluteCount; f++) {
        const ang = (f / fluteCount) * Math.PI * 2 + Math.PI / fluteCount;
        const pts = [];
        const rads = [];
        const fluteBot = 0.08 * S;
        const fluteTop = L.shaftH - 0.08 * S;
        for (let k = 0; k <= 5; k++) {
            const frac = k / 5;
            const yLocal = fluteBot + frac * (fluteTop - fluteBot);
            const u = yLocal / L.shaftH;
            const rOut = evalShaftRadius(u) + 0.008 * S;
            pts.push([Math.cos(ang) * rOut, shaftBotY + yLocal, Math.sin(ang) * rOut]);
            rads.push((0.054 - frac * 0.008) * S);
        }
        const fluteGeo = makeTaperedTube(pts, rads, 8, 6, { profile: 'd_trim', normalHint: [Math.cos(ang), 0, Math.sin(ang)] });
        animGroup.add(makeMesh(`column_flute_rib_${f + 1}`, fluteGeo, matTrim));
    }

    // Mid-Shaft Atlantean Bronze Ring & Bioluminescent Rune Gems
    const midBandU = 0.52;
    const midBandY = shaftBotY + L.shaftH * midBandU;
    const rMidBand = evalShaftRadius(midBandU) + 0.048 * S;
    const midBandGeo = makeLatheProfile([
        [0, -0.075 * S],
        [rMidBand * 0.98, -0.075 * S],
        [rMidBand * 1.03, -0.035 * S],
        [rMidBand * 1.03, 0.035 * S],
        [rMidBand * 0.98, 0.075 * S],
        [0, 0.075 * S]
    ], baseSeg, null, 30);
    const midBand = markNamedPart(makeMesh('bronze_mid_band', midBandGeo, matBronze));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);

    const runeGemGeo = makeFaceted(makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.7 }));
    for (let g = 0; g < 4; g++) {
        const ang = (g / 4) * Math.PI * 2;
        const gem = makeMesh(`shaft_rune_gem_${g + 1}`, runeGemGeo, matGlow, false);
        gem.position.set(Math.sin(ang) * (rMidBand + 0.012 * S), midBandY, Math.cos(ang) * (rMidBand + 0.012 * S));
        gem.rotation.y = ang;
        animGroup.add(gem);
    }
    runeGemGeo.dispose();

    // 4. State-Driven Column Crown (Intact Capital / Architrave Crown / Broken Ruin)
    const shaftTopY = shaftBotY + L.shaftH;
    let crownTopY = shaftTopY;
    const crownNodes = [];

    if (!isBroken) {
        const capBotY = shaftTopY - 0.02 * S;
        const echinusGeo = makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 1.04, 0],
            [L.rShaftTop * 1.16, L.capH * 0.22],
            [L.rShaftTop * 1.12, L.capH * 0.36],
            [L.rShaftTop * 1.34, L.capH * 0.68],
            [L.rShaftTop * 1.48, L.capH * 0.92],
            [L.rShaftTop * 1.44, L.capH],
            [0, L.capH]
        ], baseSeg, null, 34);
        const echinus = markNamedPart(makeMesh('column_capital_echinus', echinusGeo, matTrim));
        echinus.position.set(0, capBotY, 0);
        animGroup.add(echinus);
        crownNodes.push(echinus);

        const abacusY = capBotY + L.capH - 0.018 * S;
        const abacus = markNamedPart(makeMesh(
            'column_capital_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusD, 0.045 * S, 2, 2.5, 1.06)),
            matStone
        ));
        abacus.position.set(0, abacusY + L.abacusH * 0.5, 0);
        animGroup.add(abacus);
        crownNodes.push(abacus);

        const voluteGeo = makeLatheProfile([
            [0, -0.11 * S],
            [L.rVolute * 0.95, -0.11 * S],
            [L.rVolute * 1.06, -0.04 * S],
            [L.rVolute * 1.06, 0.04 * S],
            [L.rVolute * 0.95, 0.11 * S],
            [0, 0.11 * S]
        ], 12, null, 30);
        const volOff = L.abacusW * 0.37;
        for (const [vi, [sx, sz]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
            const vol = makeMesh(`capital_volute_${vi + 1}`, voluteGeo, matTrim);
            vol.position.set(sx * volOff, abacusY - 0.06 * S, sz * volOff);
            vol.rotation.set(Math.PI * 0.5, Math.atan2(sx, sz), 0);
            animGroup.add(vol);
            crownNodes.push(vol);
        }
        voluteGeo.dispose();

        const clampGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (const [ci, [sx, sz]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
            const clp = makeMesh(`capital_bronze_clamp_${ci + 1}`, clampGeo, matBronze);
            clp.position.set(sx * (L.abacusW * 0.44), abacusY + L.abacusH * 0.5, sz * (L.abacusD * 0.44));
            animGroup.add(clp);
        }
        clampGeo.dispose();

        const topRosette = makeMesh(
            'capital_top_rosette',
            makeLatheProfile([
                [0, 0], [0.38 * S, 0], [0.34 * S, 0.045 * S], [0.22 * S, 0.065 * S], [0, 0.075 * S]
            ], 12, null, 30),
            matBronze
        );
        topRosette.position.set(0, abacusY + L.abacusH - 0.01 * S, 0);
        animGroup.add(topRosette);
        crownTopY = abacusY + L.abacusH + 0.06 * S;

        if (hasArchitrave) {
            const archBotY = abacusY + L.abacusH - 0.02 * S;
            const archBeam = markNamedPart(makeMesh(
                'temple_architrave_beam',
                bakeConvexEdgeHighlight(makeRoundedBox(L.archW, L.archH, L.archD, 0.05 * S, 2, 2.45)),
                matStone
            ));
            archBeam.position.set(0.06 * S, archBotY + L.archH * 0.5, 0);
            archBeam.rotation.z = -0.028;
            animGroup.add(archBeam);
            crownNodes.push(archBeam);

            const cornice = markNamedPart(makeMesh(
                'temple_architrave_cornice',
                bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.16 * S, 0.16 * S, L.archD + 0.16 * S, 0.035 * S, 2, 2.5)),
                matTrim
            ));
            cornice.position.set(0.06 * S, archBotY + L.archH + 0.06 * S, 0);
            cornice.rotation.z = -0.028;
            animGroup.add(cornice);
            crownNodes.push(cornice);

            const triGeo = makeRoundedBox(0.22 * S, 0.30 * S, 0.08 * S, 0.015 * S, 1, 2.5);
            for (const sz of [-1, 1]) {
                for (const [ti, dx] of [-0.56 * S, 0.04 * S, 0.64 * S].entries()) {
                    const tri = makeMesh(`architrave_triglyph_${sz > 0 ? 'f' : 'b'}_${ti + 1}`, triGeo, matTrim);
                    tri.position.set(dx, archBotY + L.archH * 0.52, sz * (L.archD * 0.5 + 0.02 * S));
                    tri.rotation.z = -0.028;
                    animGroup.add(tri);
                }
            }
            triGeo.dispose();

            const tieGeo = makeRoundedBox(0.24 * S, 0.08 * S, L.archD + 0.06 * S, 0.016 * S, 1, 2.5);
            for (const [ti, dx] of [-0.36 * S, 0.48 * S].entries()) {
                const tie = makeMesh(`architrave_bronze_tie_${ti + 1}`, tieGeo, matBronze);
                tie.position.set(dx, archBotY + L.archH + 0.14 * S, 0);
                tie.rotation.z = -0.028;
                animGroup.add(tie);
            }
            tieGeo.dispose();
            crownTopY = archBotY + L.archH + 0.18 * S;
        }
    } else {
        const fractureCap = markNamedPart(makeMesh(
            'column_fracture_crown',
            makeFaceted(makeSmoothBlob(L.rShaftTop * 1.02, {
                wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.8, scaleX: 1.0, scaleY: 0.58, scaleZ: 0.96, seed: 17
            })),
            matStone
        ));
        fractureCap.position.set(0.02 * S, shaftTopY + 0.04 * S, -0.02 * S);
        fractureCap.rotation.set(0.16, 0.4, -0.22);
        animGroup.add(fractureCap);

        const dowelPin = makeMesh(
            'fracture_bronze_dowel',
            makeRoundedBox(0.09 * S, 0.24 * S, 0.09 * S, 0.018 * S, 1, 2.5),
            matBronze
        );
        dowelPin.position.set(-0.04 * S, shaftTopY + 0.16 * S, 0.02 * S);
        dowelPin.rotation.set(0.12, 0.2, 0.18);
        animGroup.add(dowelPin);
        crownTopY = shaftTopY + 0.28 * S;

        // Fallen Column Drum resting on Plinth (strictly clamped within plinth footprint)
        const fallenDrumGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rDrum, -0.34 * S], [L.rDrum * 1.02, 0], [L.rDrum * 0.97, 0.34 * S], [0, 0.34 * S]
        ], 16, null, 36);
        const fallenDrum = markNamedPart(makeMesh('fallen_column_drum', fallenDrumGeo, matTrim));
        fallenDrum.position.set(-0.68 * S, L.plinthH + L.rDrum * 0.72, 0.56 * S);
        fallenDrum.rotation.set(Math.PI * 0.48, 0.62, 0.18);
        animGroup.add(fallenDrum);
    }

    // 5. Underwater Biome Storytelling: Porous Coral, Kelp Wrap, Fronds, Barnacles & Glowing Pearls
    if (hasCoralAndKelp) {
        const coralMainGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.16 * S, 0.38 * S, 0.08 * S], r: [0.15 * S, 0.08 * S] },
            { op: 'add', a: [0.06 * S, 0.18 * S, 0.04 * S], b: [0.28 * S, 0.42 * S, -0.06 * S], r: [0.10 * S, 0.065 * S] },
            { op: 'add', a: [-0.04 * S, 0.12 * S, 0.02 * S], b: [-0.18 * S, 0.34 * S, 0.14 * S], r: [0.10 * S, 0.065 * S] },
            { op: 'sub', pos: [0.10 * S, 0.22 * S, 0.14 * S], r: 0.07 * S },
            { op: 'sub', pos: [-0.06 * S, 0.20 * S, -0.06 * S], r: 0.06 * S }
        ], { resolution: 16, blend: 0.07 * S, noiseAmp: 0.022 * S, seed: 31 });
        const coralMain = markNamedPart(makeMesh('coral_colony_main', coralMainGeo, matCoral));
        coralMain.position.set(0.64 * S, styloLowY + L.styloH - 0.03 * S, 0.46 * S);
        coralMain.rotation.y = -0.35;
        animGroup.add(coralMain);

        const coralRearGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [-0.14 * S, 0.32 * S, -0.10 * S], r: [0.14 * S, 0.075 * S] },
            { op: 'add', a: [-0.04 * S, 0.14 * S, -0.04 * S], b: [0.14 * S, 0.30 * S, -0.18 * S], r: [0.095 * S, 0.06 * S] },
            { op: 'sub', pos: [-0.05 * S, 0.18 * S, -0.15 * S], r: 0.06 * S }
        ], { resolution: 16, blend: 0.065 * S, noiseAmp: 0.02 * S, seed: 53 });
        const coralRear = markNamedPart(makeMesh('coral_colony_rear', coralRearGeo, matCoralAlt));
        coralRear.position.set(-0.60 * S, styloLowY + L.styloH - 0.03 * S, -0.52 * S);
        animGroup.add(coralRear);

        // Helical Kelp Ribbon strictly hugging shaft radius r(y)
        const wrapY0 = shaftBotY + 0.12 * S;
        const wrapY1 = shaftBotY + L.shaftH * 0.78;
        const kelpRibbonGeo = wrapRibbonOnSurface(
            (y) => evalShaftRadius((y - shaftBotY) / L.shaftH) + 0.032 * S,
            wrapY0,
            wrapY1,
            { turns: 1.35, samples: 28, thickness: 0.026 * S, width: 0.105 * S, embed: 0.012 * S, startDeg: 25, profile: 'strap' }
        );
        const kelpRibbon = markNamedPart(makeMesh('kelp_spiral_wrap', kelpRibbonGeo, matKelp));
        animGroup.add(kelpRibbon);

        // Swaying Kelp Fronds rooted inside plinth footprint
        const frondSpecs = [
            [0.86 * S, 0.72 * S, 0.78 * S, 0.25],
            [0.92 * S, -0.54 * S, 0.92 * S, -0.4],
            [-0.86 * S, -0.68 * S, 0.84 * S, 0.5],
            [-0.42 * S, -0.88 * S, 0.68 * S, -0.2]
        ];
        for (const [fi, [fx, fz, fh, lean]] of frondSpecs.entries()) {
            const frondPts = [
                [fx, L.plinthH - 0.03 * S, fz],
                [fx + lean * 0.14 * S, L.plinthH + fh * 0.35, fz - lean * 0.10 * S],
                [fx - lean * 0.08 * S, L.plinthH + fh * 0.70, fz + lean * 0.12 * S],
                [fx + lean * 0.18 * S, L.plinthH + fh, fz - lean * 0.06 * S]
            ];
            const frondGeo = makeTaperedTube(frondPts, [0.055 * S, 0.068 * S, 0.048 * S, 0.016 * S], 10, 6, {
                profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`kelp_frond_${fi + 1}`, frondGeo, matKelp));
        }

        // Bioluminescent Sea Pearls nestled in coral & crevices
        const pearlGeo = makeSmoothBlob(L.rPearl, { wSeg: 10, hSeg: 8, amp: 0.04 });
        const pearlCoords = [
            [0.72 * S, styloLowY + L.styloH + 0.18 * S, 0.56 * S],
            [0.52 * S, styloLowY + L.styloH + 0.08 * S, 0.52 * S],
            [-0.58 * S, styloLowY + L.styloH + 0.14 * S, -0.56 * S],
            [-0.36 * S, styloTopY + L.plinthTopH + 0.04 * S, 0.52 * S]
        ];
        for (const [pi, [px, py, pz]] of pearlCoords.entries()) {
            const pearl = makeMesh(`bio_sea_pearl_${pi + 1}`, pearlGeo, matGlow, false);
            pearl.position.set(px, py, pz);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();

        // Encrusted Barnacles & Sea-Shells on lower plinth & base
        const barnacleGeo = makeLatheProfile([
            [0, 0], [L.rBarnacle * 1.15, 0], [L.rBarnacle * 0.92, 0.045 * S], [L.rBarnacle * 0.55, 0.075 * S], [0, 0.075 * S]
        ], 8, null, 28);
        const barnCoords = [
            [0.44 * S, styloTopY + L.plinthTopH - 0.01 * S, 0.54 * S],
            [0.54 * S, styloTopY + L.plinthTopH - 0.01 * S, 0.44 * S],
            [-0.54 * S, styloTopY + L.plinthTopH - 0.01 * S, 0.48 * S],
            [0.48 * S, styloTopY + L.plinthTopH - 0.01 * S, -0.52 * S],
            [-0.46 * S, styloTopY + L.plinthTopH - 0.01 * S, -0.54 * S]
        ];
        for (const [bi, [bx, by, bz]] of barnCoords.entries()) {
            const bMesh = makeMesh(`shell_barnacle_${bi + 1}`, barnacleGeo, matShell);
            bMesh.position.set(bx, by, bz);
            bMesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
            animGroup.add(bMesh);
        }
        barnacleGeo.dispose();
    }

    rivetGeo.dispose();

    // 6. Standard Architecture Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, crownTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, midBandY, rMidBand + 0.03 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinth, styloLow, styloTop], {
        name: 'col_column_plinth', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addCollider({
        name: 'col_column_shaft', type: 'capsule', parentNode: animGroup,
        center: [0, shaftBotY + L.shaftH * 0.5, 0],
        radius: L.rShaftBot * 1.12, height: L.shaftH + L.baseH, axis: 'y', layer: 'architecture'
    });
    if (crownNodes.length > 0) {
        addAutoCollider(crownNodes, {
            name: 'col_column_crown', type: 'box', parentNode: animGroup, layer: 'architecture'
        });
    }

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