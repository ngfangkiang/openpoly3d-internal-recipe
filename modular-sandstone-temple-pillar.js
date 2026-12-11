// Asset: modular_sandstone_temple_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m Grid-Locked Temple Colonnade Pillar (Stylobate + Fluted Entasis Shaft + Sculpted Capital + Hieroglyphic Entablature)
// Rig: static_diorama | Sockets: snap_left, snap_right, top_stack | Colliders: 3 analytical architecture envelopes

export const meta = {
    id: 'modular_sandstone_temple_pillar',
    name: 'Modular Sandstone Temple Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'colonnade_pillar', 'tiling_architrave'],
    sceneTags: ['temple', 'sandstone', 'pillar', 'column', 'modular', 'ancient', 'dungeon', 'desert'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_sandstone', options: ['sunlit_sandstone', 'weathered_ochre', 'obsidian_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        capitalStyle: { type: 'select', group: 'structure', default: 'lotus_bell', options: ['lotus_bell', 'stepped_abacus', 'gilded_volute'] },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sunlit Lotus Pillar',
            values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 3.0, capitalStyle: 'lotus_bell', hasBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Weathered Abacus',
            values: { colorway: 'weathered_ochre', accentColor: '', wallHeight: 2.6, capitalStyle: 'stepped_abacus', hasBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Volute Colonnade',
            values: { colorway: 'sunlit_sandstone', accentColor: '', wallHeight: 3.6, capitalStyle: 'gilded_volute', hasBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Sanctum Torchlit Night',
            values: { colorway: 'obsidian_sanctum', accentColor: '#FF9E2C', wallHeight: 3.2, capitalStyle: 'lotus_bell', hasBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ochre Volute Bare',
            values: { colorway: 'weathered_ochre', accentColor: '#00E5FF', wallHeight: 3.0, capitalStyle: 'gilded_volute', hasBraziers: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_sandstone_temple_wall',
        'modular_sandstone_temple_arch',
        'modular_sandstone_floor_slab',
        'desert_temple_brazier_stand'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_sandstone', 'weathered_ochre', 'obsidian_sanctum'], 'sunlit_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const capitalStyle = pick(options.capitalStyle, ['lotus_bell', 'stepped_abacus', 'gilded_volute'], 'lotus_bell');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, capitalStyle, hasBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunlit_sandstone: {
            stone: '#D6B686', trim: '#B9925E', darkStone: '#8A6B43',
            brass: '#D4A24C', iron: '#3A3E46', inlay: '#2A9D8F', flame: '#FF9E2C', motifBg: '#A6804E'
        },
        weathered_ochre: {
            stone: '#C19A6B', trim: '#96714A', darkStone: '#6E5035',
            brass: '#C49244', iron: '#353941', inlay: '#3B7EA1', flame: '#FF9E2C', motifBg: '#85623E'
        },
        obsidian_sanctum: {
            stone: '#6B635B', trim: '#4F4943', darkStone: '#383430',
            brass: '#D4A24C', iron: '#2A2F36', inlay: '#00B4D8', flame: '#FF9E2C', motifBg: '#46403A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_sandstone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const inlayHex = resolveHex(accentColor, pal.inlay);

    const stylobateLowerH = 0.16;
    const stylobateUpperH = 0.12;
    const plinthH = 0.16;
    const baseMoldH = 0.18;
    const corniceH = 0.16;
    const friezeH = 0.24;
    const architraveH = 0.16;
    const entablatureH = corniceH + friezeH + architraveH;
    const capitalH = 0.34;
    const shaftBotY = stylobateLowerH + stylobateUpperH + plinthH + baseMoldH;
    const architraveBotY = wallHeight - entablatureH;
    const shaftTopY = architraveBotY - capitalH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        stylobateLowerH,
        stylobateUpperH,
        stylobateD: 0.86,
        plinthW: 0.76,
        plinthH,
        baseMoldH,
        shaftBotY,
        shaftTopY,
        shaftH: Math.max(0.95, shaftTopY - shaftBotY),
        rShaftBot: 0.275,
        rShaftMid: 0.264,
        rShaftTop: 0.236,
        capitalH,
        architraveBotY,
        architraveH,
        architraveD: 0.74,
        friezeH,
        friezeD: 0.68,
        corniceH,
        corniceD: 0.84,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_temple_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_temple_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_temple_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_temple_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_temple_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matInlay = makeMat('mat_temple_inlay', 'glass_clear', {
        color: inlayHex, roughness: 0.14, metalness: 0.16, clearcoat: 0.65,
        emissive: inlayHex, emissiveIntensity: nightMode ? 0.55 : 0.06,
        dayEmissive: inlayHex, dayEmissiveIntensity: 0.06,
        nightEmissive: inlayHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFriezeDecal = makeCanvasDecal('mat_frieze_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.motifBg,
            primaryColor: pal.brass,
            accentColor: inlayHex,
            transparentBg: true
        });
    }, {
        width: 512, height: 128, roughness: 0.72, metalness: 0.18,
        alphaTest: 0.25, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_sandstone;
        const fHex = rHex(applied.accentColor, p.flame);
        const iHex = rHex(applied.accentColor, p.inlay);
        if (matByName.mat_temple_sandstone) matByName.mat_temple_sandstone.color.set(p.stone);
        if (matByName.mat_temple_trim) matByName.mat_temple_trim.color.set(p.trim);
        if (matByName.mat_temple_dark_stone) matByName.mat_temple_dark_stone.color.set(p.darkStone);
        if (matByName.mat_temple_brass) matByName.mat_temple_brass.color.set(p.brass);
        if (matByName.mat_temple_iron) matByName.mat_temple_iron.color.set(p.iron);
        if (matByName.mat_temple_inlay) {
            matByName.mat_temple_inlay.color.set(iHex);
            setDayEmissive(matByName.mat_temple_inlay, iHex, 0.06);
            setNightEmissive(matByName.mat_temple_inlay, iHex, 0.55);
        }
        if (matByName.mat_brazier_flame) {
            matByName.mat_brazier_flame.color.set(fHex);
            setDayEmissive(matByName.mat_brazier_flame, fHex, 0.30);
            setNightEmissive(matByName.mat_brazier_flame, fHex, 1.55);
        }
    });

    // 1. Seamless 2.000m Stepped Stylobate Base (x = ±1.000 flat mating faces)
    const styloLower = markNamedPart(makeMesh(
        'stylobate_lower',
        makeRoundedBox(L.wallW, L.stylobateLowerH, L.stylobateD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    styloLower.position.set(0, L.stylobateLowerH * 0.5, 0);
    animGroup.add(styloLower);

    const styloUpper = markNamedPart(makeMesh(
        'stylobate_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.stylobateUpperH, L.stylobateD - 0.09, 0.014, 1, L.smooth)),
        matStone
    ));
    styloUpper.position.set(0, L.stylobateLowerH + L.stylobateUpperH * 0.5, 0);
    animGroup.add(styloUpper);

    const ashlarGeo = makeRoundedBox(0.28, 0.09, 0.022, 0.008, 1, 2.5);
    const ashlarCoords = [[-0.68, 0.08, L.stylobateD * 0.5 + 0.004], [0.66, 0.08, -L.stylobateD * 0.5 - 0.004]];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const block = makeMesh(`stylobate_ashlar_${i + 1}`, ashlarGeo, matDarkStone);
        block.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 2. Pillar Plinth & Lathe Base Molding
    const plinthY = L.stylobateLowerH + L.stylobateUpperH;
    const plinth = markNamedPart(makeMesh(
        'pillar_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.018, 2, L.smooth)),
        matTrim
    ));
    plinth.position.set(0, plinthY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseMoldGeo = makeLatheProfile([
        [0, 0.0],
        [0.345, 0.0],
        [0.355, 0.038],
        [0.335, 0.072],
        [0.295, 0.115],
        [0.312, 0.148],
        [0.282, L.baseMoldH + 0.012],
        [0, L.baseMoldH + 0.012]
    ], lodSeg(24, 14), null, 36);
    const baseMold = markNamedPart(makeMesh('pillar_base_molding', baseMoldGeo, matStone));
    baseMold.position.set(0, plinthY + L.plinthH - 0.010, 0);
    animGroup.add(baseMold);
    baseMoldGeo.dispose();

    const baseBrassRingGeo = makeLatheProfile([
        [0, 0.0],
        [0.298, 0.0],
        [0.306, 0.016],
        [0.296, 0.034],
        [0, 0.034]
    ], lodSeg(24, 14), null, 28);
    const baseBrassRing = markNamedPart(makeMesh('pillar_base_brass_ring', baseBrassRingGeo, matBrass));
    baseBrassRing.position.set(0, L.shaftBotY - 0.012, 0);
    animGroup.add(baseBrassRing);
    baseBrassRingGeo.dispose();

    // 3. Fluted Entasis Sandstone Shaft + Carved Drum Collars + Gem Inlays
    const shaftGeo = makeLatheProfile([
        [0, -0.02],
        [L.rShaftBot, -0.02],
        [L.rShaftBot * 0.99, L.shaftH * 0.28],
        [L.rShaftMid, L.shaftH * 0.58],
        [L.rShaftTop * 1.03, L.shaftH * 0.86],
        [L.rShaftTop, L.shaftH + 0.025],
        [0, L.shaftH + 0.025]
    ], lodSeg(24, 14), null, 42);
    const shaftMesh = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
    shaftMesh.position.set(0, L.shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const fluteH = L.shaftH - 0.10;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, fluteH, 0.056, 0.018, 1, 2.2, 0.88));
    const fluteCount = 8;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2 + Math.PI / 8;
        const rOrbit = L.rShaftMid - 0.012;
        const flute = makeMesh(`pillar_flute_${i + 1}`, fluteGeo, matTrim);
        flute.position.set(Math.sin(ang) * rOrbit, L.shaftBotY + L.shaftH * 0.5, Math.cos(ang) * rOrbit);
        flute.rotation.y = ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const collarLowGeo = makeLatheProfile([
        [0, 0.0],
        [L.rShaftBot + 0.016, 0.0],
        [L.rShaftBot + 0.024, 0.024],
        [L.rShaftBot + 0.014, 0.048],
        [0, 0.048]
    ], lodSeg(22, 12), null, 32);
    const collarLow = markNamedPart(makeMesh('shaft_collar_low', collarLowGeo, matDarkStone));
    collarLow.position.set(0, L.shaftBotY + L.shaftH * 0.34, 0);
    animGroup.add(collarLow);
    collarLowGeo.dispose();

    const collarHighGeo = makeLatheProfile([
        [0, 0.0],
        [L.rShaftTop + 0.018, 0.0],
        [L.rShaftTop + 0.026, 0.024],
        [L.rShaftTop + 0.016, 0.048],
        [0, 0.048]
    ], lodSeg(22, 12), null, 32);
    const collarHigh = markNamedPart(makeMesh('shaft_collar_high', collarHighGeo, matDarkStone));
    collarHigh.position.set(0, L.shaftTopY - 0.14, 0);
    animGroup.add(collarHigh);
    collarHighGeo.dispose();

    const brassBandGeo = makeLatheProfile([
        [0, 0.0],
        [L.rShaftTop + 0.024, 0.0],
        [L.rShaftTop + 0.030, 0.022],
        [L.rShaftTop + 0.022, 0.044],
        [0, 0.044]
    ], lodSeg(22, 12), null, 28);
    const brassBand = markNamedPart(makeMesh('shaft_brass_band', brassBandGeo, matBrass));
    brassBand.position.set(0, L.shaftTopY - 0.072, 0);
    animGroup.add(brassBand);
    brassBandGeo.dispose();

    const inlayGeo = makeFaceted(makeRoundedBox(0.064, 0.064, 0.028, 0.010, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rInlay = L.rShaftTop + 0.024;
        const gem = makeMesh(`shaft_inlay_${i + 1}`, inlayGeo, matInlay);
        gem.position.set(Math.sin(ang) * rInlay, L.shaftTopY - 0.050, Math.cos(ang) * rInlay);
        gem.rotation.y = ang;
        gem.rotation.z = Math.PI * 0.25;
        animGroup.add(gem);
    }
    inlayGeo.dispose();

    // 4. Sculpted Temple Capital (3 Structure Variants)
    const capY = L.shaftTopY;
    if (capitalStyle === 'lotus_bell') {
        const bellGeo = makeLatheProfile([
            [0, -0.015],
            [L.rShaftTop + 0.01, -0.015],
            [L.rShaftTop + 0.045, 0.08],
            [0.345, 0.17],
            [0.395, 0.24],
            [0.365, 0.26],
            [0, 0.26]
        ], lodSeg(24, 14), null, 34);
        const bell = markNamedPart(makeMesh('capital_lotus_bell', bellGeo, matStone));
        bell.position.set(0, capY, 0);
        animGroup.add(bell);
        bellGeo.dispose();

        const petalPts = [[-0.072, 0], [0.072, 0], [0.088, 0.15], [0.0, 0.23], [-0.088, 0.15]];
        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.042, 0.010, { axis: 'z', cornerRadius: 0.012 }));
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const petal = makeMesh(`capital_lotus_petal_${i + 1}`, petalGeo, matTrim);
            const rPet = 0.295;
            petal.position.set(Math.sin(ang) * rPet, capY + 0.015, Math.cos(ang) * rPet);
            petal.rotation.order = 'YXZ';
            petal.rotation.y = ang;
            petal.rotation.x = 0.34;
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const abacus = markNamedPart(makeMesh(
            'capital_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.092, 0.78, 0.014, 1, L.smooth)),
            matTrim
        ));
        abacus.position.set(0, L.architraveBotY - 0.044, 0);
        animGroup.add(abacus);
    } else if (capitalStyle === 'stepped_abacus') {
        const tierSpecs = [
            { name: 'capital_step_low', w: 0.62, h: 0.10, d: 0.62, y: capY + 0.045, mat: matTrim },
            { name: 'capital_step_mid', w: 0.76, h: 0.11, d: 0.70, y: capY + 0.155, mat: matStone },
            { name: 'capital_step_top', w: 0.90, h: 0.12, d: 0.78, y: capY + 0.275, mat: matTrim }
        ];
        for (const ts of tierSpecs) {
            const tier = markNamedPart(makeMesh(ts.name, bakeConvexEdgeHighlight(makeRoundedBox(ts.w, ts.h, ts.d, 0.014, 1, L.smooth)), ts.mat));
            tier.position.set(0, ts.y, 0);
            animGroup.add(tier);
        }
        const bossGeo = makeRoundedBox(0.072, 0.072, 0.042, 0.012, 1, 2.2);
        const bossPts = [[-0.36, 0.37], [0.36, 0.37], [-0.36, -0.37], [0.36, -0.37]];
        for (let i = 0; i < bossPts.length; i++) {
            const boss = makeMesh(`capital_brass_boss_${i + 1}`, bossGeo, matBrass);
            boss.position.set(bossPts[i][0], capY + 0.275, bossPts[i][1]);
            animGroup.add(boss);
        }
        bossGeo.dispose();
    } else {
        const echinusGeo = makeLatheProfile([
            [0, -0.015],
            [L.rShaftTop + 0.01, -0.015],
            [0.335, 0.12],
            [0.355, 0.19],
            [0, 0.19]
        ], lodSeg(22, 12), null, 34);
        const echinus = markNamedPart(makeMesh('capital_echinus', echinusGeo, matStone));
        echinus.position.set(0, capY, 0);
        animGroup.add(echinus);
        echinusGeo.dispose();

        const voluteScrollGeo = makeLatheProfile([
            [0, -0.33],
            [0.135, -0.33],
            [0.145, -0.26],
            [0.125, 0.0],
            [0.145, 0.26],
            [0.135, 0.33],
            [0, 0.33]
        ], lodSeg(18, 12), null, 30);
        const capMedallionGeo = makeLatheProfile([
            [0, 0],
            [0.095, 0],
            [0.088, 0.026],
            [0, 0.026]
        ], lodSeg(16, 10), null, 28);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const scroll = markNamedPart(makeMesh(`capital_volute_${tag}`, voluteScrollGeo, matTrim));
            scroll.position.set(sgn * 0.36, capY + 0.175, 0);
            scroll.rotation.x = Math.PI * 0.5;
            animGroup.add(scroll);

            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const cap = makeMesh(`capital_volute_cap_${tag}_${zTag}`, capMedallionGeo, matBrass);
                cap.position.set(sgn * 0.36, capY + 0.175, zSgn * 0.325);
                cap.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(cap);
            }
        }
        voluteScrollGeo.dispose();
        capMedallionGeo.dispose();

        const voluteAbacus = markNamedPart(makeMesh(
            'capital_volute_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(0.96, 0.095, 0.78, 0.014, 1, L.smooth)),
            matTrim
        ));
        voluteAbacus.position.set(0, L.architraveBotY - 0.045, 0);
        animGroup.add(voluteAbacus);
    }

    // 5. Seamless 2.000m Temple Entablature (Architrave + Hieroglyphic Frieze + Dentils + Cornice)
    const architrave = markNamedPart(makeMesh(
        'entablature_architrave',
        makeRoundedBox(L.wallW, L.architraveH, L.architraveD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    architrave.position.set(0, L.architraveBotY + L.architraveH * 0.5, 0);
    animGroup.add(architrave);

    const friezeY = L.architraveBotY + L.architraveH + L.friezeH * 0.5;
    const frieze = markNamedPart(makeMesh(
        'entablature_frieze',
        makeRoundedBox(L.wallW, L.friezeH, L.friezeD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    frieze.position.set(0, friezeY, 0);
    animGroup.add(frieze);

    mountSurfaceDecal('frieze_decal_front', frieze, matFriezeDecal, [1.56, L.friezeH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('frieze_decal_back', frieze, matFriezeDecal, [1.56, L.friezeH * 0.78], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const keystonePts = [[-0.11, 0.11], [0.11, 0.11], [0.075, -0.10], [-0.075, -0.10]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.056, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const ks = markNamedPart(makeMesh(`entablature_keystone_${zTag}`, keystoneGeo, matBrass));
        ks.position.set(0, L.architraveBotY + L.architraveH * 0.52, zSgn * (L.architraveD * 0.5 + 0.018));
        animGroup.add(ks);
    }
    keystoneGeo.dispose();

    const corniceY = L.wallH - L.corniceH * 0.5;
    const cornice = markNamedPart(makeMesh(
        'entablature_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, corniceY, 0);
    animGroup.add(cornice);

    const topCap = markNamedPart(makeMesh(
        'entablature_top_cap',
        makeRoundedBox(L.wallW - 0.04, 0.028, L.corniceD - 0.16, 0.008, 1, L.smooth),
        matDarkStone
    ));
    topCap.position.set(0, L.wallH - 0.012, 0);
    animGroup.add(topCap);

    const dentilGeo = makeRoundedBox(0.11, 0.058, 0.064, 0.008, 1, 2.5);
    const dentilX = [-0.78, -0.39, 0.0, 0.39, 0.78];
    for (let i = 0; i < dentilX.length; i++) {
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const dentil = makeMesh(`cornice_dentil_${zTag}_${i + 1}`, dentilGeo, matDarkStone);
            dentil.position.set(dentilX[i], L.wallH - L.corniceH - 0.022, zSgn * (L.friezeD * 0.5 + 0.024));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // 6. Optional Twin Bronze Temple Brazier Sconces (Strictly inside |x| <= 0.85)
    if (hasBraziers) {
        const brazierY = L.shaftBotY + L.shaftH * 0.62;
        const brazierX = 0.50;
        const bowlGeo = makeLatheProfile([
            [0, 0.0],
            [0.052, 0.0],
            [0.095, 0.042],
            [0.145, 0.105],
            [0.132, 0.125],
            [0.095, 0.088],
            [0, 0.075]
        ], lodSeg(18, 12), null, 30);
        const emberGeo = makeLatheProfile([
            [0, 0.0],
            [0.098, 0.0],
            [0.072, 0.032],
            [0, 0.042]
        ], lodSeg(14, 10), null, 32);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mountClamp = makeMesh(`brazier_clamp_${tag}`, makeRoundedBox(0.06, 0.14, 0.10, 0.012, 1, 2.5), matIron);
            mountClamp.position.set(sgn * (L.rShaftMid + 0.004), brazierY - 0.05, 0);
            animGroup.add(mountClamp);

            makeStrutBetween(
                `brazier_strut_${tag}`,
                [sgn * (L.rShaftMid - 0.02), brazierY - 0.08, 0],
                [sgn * brazierX, brazierY + 0.01, 0],
                [0.022, 0.018],
                matIron,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBrass));
            bowl.position.set(sgn * brazierX, brazierY, 0);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matDarkStone);
            ember.position.set(sgn * brazierX, brazierY + 0.072, 0);
            animGroup.add(ember);

            const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sgn * brazierX, brazierY + 0.155, 0);
            flame.scale.set(0.88, 1.45, 0.88);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Mandatory 2m Modular Snap Sockets & Analytical Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });

    addAutoCollider([styloLower, styloUpper], { name: 'col_stylobate_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([plinth, shaftMesh], { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([architrave, frieze, cornice], { name: 'col_entablature_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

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