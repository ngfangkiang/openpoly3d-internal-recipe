// Asset: modular_tower_roof_cap | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (#12) | Rig: static_diorama | Grid-Locked 2.000m Footprint

export const meta = {
    id: 'modular_tower_roof_cap',
    name: 'Modular Tower Roof Cap',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tower_roof_cap', 'tiling_architecture'],
    sceneTags: ['tower', 'roof', 'cap', 'modular', 'castle', 'spire', 'building_kit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_citadel', options: ['slate_citadel', 'terracotta_keep', 'verdigris_spire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitchHeight: { type: 'number', group: 'proportion', default: 1.7, min: 1.1, max: 2.3, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'pyramidal_spire', options: ['pyramidal_spire', 'octagonal_belfry', 'hipped_watchtower'] },
        hasDormerLantern: { type: 'boolean', group: 'structure', default: true },
        hasSpirePennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Citadel Spire Cap', values: { colorway: 'slate_citadel', accentColor: '', roofPitchHeight: 1.7, roofStyle: 'pyramidal_spire', hasDormerLantern: true, hasSpirePennant: true, nightMode: false } },
        compact_min: { label: 'Low Watchtower Cap', values: { colorway: 'slate_citadel', accentColor: '', roofPitchHeight: 1.1, roofStyle: 'hipped_watchtower', hasDormerLantern: false, hasSpirePennant: false, nightMode: false } },
        grand_max: { label: 'Grand Belfry Spire', values: { colorway: 'verdigris_spire', accentColor: '', roofPitchHeight: 2.3, roofStyle: 'octagonal_belfry', hasDormerLantern: true, hasSpirePennant: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Lantern', values: { colorway: 'slate_citadel', accentColor: '#FF9E2C', roofPitchHeight: 1.9, roofStyle: 'pyramidal_spire', hasDormerLantern: true, hasSpirePennant: false, nightMode: true } },
        alt_silhouette: { label: 'Terracotta Belfry', values: { colorway: 'terracotta_keep', accentColor: '#D4A24C', roofPitchHeight: 1.5, roofStyle: 'octagonal_belfry', hasDormerLantern: false, hasSpirePennant: true, nightMode: false } }
    },
    relatedAssets: ['modular_stone_tower_wall', 'modular_battlement_parapet', 'modular_arch_gate_wall', 'modular_stone_corner_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_citadel', 'terracotta_keep', 'verdigris_spire'], 'slate_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitchHeight = clamp(options.roofPitchHeight, 1.1, 2.3, 1.7);
    const roofStyle = pick(options.roofStyle, ['pyramidal_spire', 'octagonal_belfry', 'hipped_watchtower'], 'pyramidal_spire');
    const hasDormerLantern = options.hasDormerLantern !== undefined ? Boolean(options.hasDormerLantern) : true;
    const hasSpirePennant = options.hasSpirePennant !== undefined ? Boolean(options.hasSpirePennant) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitchHeight, roofStyle, hasDormerLantern, hasSpirePennant, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        slate_citadel: { stone: '#767E8A', trim: '#535A66', roof: '#3B4A62', wood: '#7E5431', metal: '#3A414A', copper: '#C9974A', cloth: '#C93B4B', lantern: '#FF9E2C' },
        terracotta_keep: { stone: '#C4AF92', trim: '#8F7B60', roof: '#B4533C', wood: '#6E4726', metal: '#3B3F46', copper: '#D4A24C', cloth: '#2F6FD6', lantern: '#FFB24A' },
        verdigris_spire: { stone: '#8B949E', trim: '#5D6672', roof: '#3E7B74', wood: '#6A4A2E', metal: '#363D46', copper: '#5BA398', cloth: '#D4A24C', lantern: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_citadel;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const roofBaseY = 0.40;
    const apexY = roofStyle === 'hipped_watchtower'
        ? roofBaseY + roofPitchHeight * 0.72 + 0.34
        : roofBaseY + roofPitchHeight;

    const L = strictLayout({
        baseW: 2.00,
        baseD: 2.00,
        plinthH: 0.24,
        corniceW: 1.94,
        corniceH: 0.16,
        parapetTopY: 0.58,
        deckW: 1.66,
        deckY: 0.38,
        roofBaseY,
        roofH: roofPitchHeight,
        apexY,
        rRoofBase: 0.90,
        rRoofTip: 0.11,
        rHipRib: 0.024,
        rFinial: 0.085,
        rBeacon: 0.052,
        quoinOffset: 0.85,
        quoinSize: 0.24,
        quoinH: 0.36
    });

    const matStone = makeMat('mat_roof_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.parapetTopY], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_roof_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.parapetTopY], microTexture: true, microKind: 'stone'
    });
    const matRoof = makeMat('mat_roof_slate', 'primary_surface', {
        color: pal.roof, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_roof_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_roof_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matCopper = makeMat('mat_roof_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matCloth = makeMat('mat_roof_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02,
        side: THREE.DoubleSide, microTexture: true, microKind: 'cloth_fold'
    });
    const matLantern = makeMat('mat_roof_lantern', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.06,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_roof_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.copper,
            accentColor: pal.cloth,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_citadel;
        const glow = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_roof_stone) matByName.mat_roof_stone.color.set(p.stone);
        if (matByName.mat_roof_trim) matByName.mat_roof_trim.color.set(p.trim);
        if (matByName.mat_roof_slate) matByName.mat_roof_slate.color.set(p.roof);
        if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.wood);
        if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.metal);
        if (matByName.mat_roof_copper) matByName.mat_roof_copper.color.set(p.copper);
        if (matByName.mat_roof_cloth) matByName.mat_roof_cloth.color.set(p.cloth);
        if (matByName.mat_roof_lantern) {
            matByName.mat_roof_lantern.color.set(glow);
            setDayEmissive(matByName.mat_roof_lantern, glow, 0.28);
            setNightEmissive(matByName.mat_roof_lantern, glow, 1.65);
        }
    });

    const makeSquareProfile = (halfW, chamfer) => {
        const c = Math.min(chamfer, halfW * 0.28);
        return [
            [-halfW + c, -halfW], [halfW - c, -halfW],
            [halfW, -halfW + c], [halfW, halfW - c],
            [halfW - c, halfW], [-halfW + c, halfW],
            [-halfW, halfW - c], [-halfW, -halfW + c]
        ];
    };

    const makeOctagonProfile = (r) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Primary 2.000m Grid-Locked Plinth, Cornice, Deck & Crenellations
    const plinth = markNamedPart(makeMesh(
        'roof_base_plinth',
        makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cornice = markNamedPart(makeMesh(
        'roof_cornice_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.014, 1, 2.5)),
        matTrim
    ));
    cornice.position.set(0, L.plinthH + L.corniceH * 0.5 - 0.01, 0);
    animGroup.add(cornice);

    const timberDeck = markNamedPart(makeMesh(
        'roof_walkway_deck',
        makeRoundedBox(L.deckW, 0.08, L.deckW, 0.010, 1, 2.4),
        matWood
    ));
    timberDeck.position.set(0, L.deckY, 0);
    animGroup.add(timberDeck);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.quoinSize, L.quoinH, L.quoinSize, 0.014, 1, 2.5));
    const quoinCapGeo = makeBeveledExtrude([[-0.105, -0.105], [0.105, -0.105], [0.105, 0.105], [-0.105, 0.105]], 0.048, 0.012, { axis: 'y', cornerRadius: 0.014 });
    const cornerSigns = [[-1, -1, 'bl'], [1, -1, 'br'], [-1, 1, 'fl'], [1, 1, 'fr']];
    for (const [sx, sz, tag] of cornerSigns) {
        const q = markNamedPart(makeMesh(`corner_quoin_${tag}`, quoinGeo, matTrim));
        q.position.set(sx * L.quoinOffset, L.plinthH + L.quoinH * 0.5 - 0.02, sz * L.quoinOffset);
        animGroup.add(q);
        const cap = makeMesh(`corner_quoin_cap_${tag}`, quoinCapGeo, matStone);
        cap.position.set(sx * L.quoinOffset, L.plinthH + L.quoinH + 0.002, sz * L.quoinOffset);
        animGroup.add(cap);
    }
    quoinGeo.dispose();
    quoinCapGeo.dispose();

    const corbelGeo = makeBeveledExtrude([[-0.055, 0.08], [0.055, 0.08], [0.042, -0.07], [-0.042, -0.07]], 0.12, 0.010, { axis: 'z', cornerRadius: 0.010 });
    const corbelOffsets = [-0.52, 0, 0.52];
    for (let s = 0; s < 4; s++) {
        const ang = s * Math.PI * 0.5;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        for (let i = 0; i < corbelOffsets.length; i++) {
            const u = corbelOffsets[i];
            const corbel = makeMesh(`cornice_corbel_${s + 1}_${i + 1}`, corbelGeo, matTrim);
            corbel.position.set(u * cosA + 0.91 * sinA, L.plinthH - 0.02, -u * sinA + 0.91 * cosA);
            corbel.rotation.y = ang;
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.18, 0.15, 0.012, 1, 2.5));
    const merlonU = [-0.34, 0.34];
    for (let s = 0; s < 4; s++) {
        const ang = s * Math.PI * 0.5;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        for (let i = 0; i < merlonU.length; i++) {
            const u = merlonU[i];
            const merlon = makeMesh(`parapet_merlon_${s + 1}_${i + 1}`, merlonGeo, matStone);
            merlon.position.set(u * cosA + 0.84 * sinA, L.parapetTopY - 0.09, -u * sinA + 0.84 * cosA);
            merlon.rotation.y = ang;
            animGroup.add(merlon);
        }
    }
    merlonGeo.dispose();

    const friezePlaque = markNamedPart(makeMesh(
        'front_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.15, 0.045, 0.010, 1, 2.5)),
        matTrim
    ));
    friezePlaque.position.set(0, L.plinthH + L.corniceH * 0.5 - 0.01, L.corniceW * 0.5 + 0.008);
    animGroup.add(friezePlaque);
    mountSurfaceDecal('front_heraldic_crest', friezePlaque, matCrest, [0.125, 0.125], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Main Roof Structure (Branching by roofStyle)
    let roofPrimaryMesh = null;

    if (roofStyle === 'pyramidal_spire') {
        const loftPath = [
            [0, L.roofBaseY - 0.02, 0],
            [0, L.roofBaseY + L.roofH * 0.25, 0],
            [0, L.roofBaseY + L.roofH * 0.56, 0],
            [0, L.roofBaseY + L.roofH * 0.82, 0],
            [0, L.roofBaseY + L.roofH, 0]
        ];
        const stations = [
            { t: 0.00, profile: makeSquareProfile(L.rRoofBase, 0.07), scaleX: 1, scaleY: 1 },
            { t: 0.25, profile: makeSquareProfile(L.rRoofBase * 0.72, 0.055), scaleX: 1, scaleY: 1 },
            { t: 0.56, profile: makeSquareProfile(L.rRoofBase * 0.44, 0.040), scaleX: 1, scaleY: 1 },
            { t: 0.82, profile: makeSquareProfile(L.rRoofBase * 0.24, 0.025), scaleX: 1, scaleY: 1 },
            { t: 1.00, profile: makeSquareProfile(L.rRoofTip, 0.016), scaleX: 1, scaleY: 1 }
        ];
        const spireGeo = bakeConvexEdgeHighlight(makeLoftSurface(loftPath, stations, {
            tubularSeg: lodSeg(16, 10),
            radialSeg: 8,
            normalHint: [1, 0, 0],
            binormalHint: [0, 0, 1],
            smoothCapNormals: false
        }));
        roofPrimaryMesh = markNamedPart(makeMesh('roof_pyramidal_spire', spireGeo, matRoof));
        animGroup.add(roofPrimaryMesh);

        for (const [sx, sz, tag] of cornerSigns) {
            const pBot = [sx * (L.rRoofBase - 0.03), L.roofBaseY + 0.01, sz * (L.rRoofBase - 0.03)];
            const pTop = [sx * (L.rRoofTip - 0.01), L.roofBaseY + L.roofH - 0.02, sz * (L.rRoofTip - 0.01)];
            makeStrutBetween(`roof_hip_rib_${tag}`, pBot, pTop, [L.rHipRib, L.rHipRib * 0.72], matCopper, {
                embed: 0.02, radialSeg: 6, parent: animGroup
            });
        }

        const bandY1 = L.roofBaseY + L.roofH * 0.34;
        const bandW1 = L.rRoofBase * 0.62 * 2 + 0.04;
        const trimBand1 = makeMesh('roof_slate_band_lower', makeRoundedBox(bandW1, 0.055, bandW1, 0.010, 1, 2.5), matCopper);
        trimBand1.position.set(0, bandY1, 0);
        animGroup.add(trimBand1);

        const bandY2 = L.roofBaseY + L.roofH * 0.68;
        const bandW2 = L.rRoofBase * 0.34 * 2 + 0.04;
        const trimBand2 = makeMesh('roof_slate_band_upper', makeRoundedBox(bandW2, 0.048, bandW2, 0.010, 1, 2.5), matCopper);
        trimBand2.position.set(0, bandY2, 0);
        animGroup.add(trimBand2);

    } else if (roofStyle === 'octagonal_belfry') {
        const drumH = Math.min(0.46, L.roofH * 0.30);
        const drumGeo = makeLatheProfile([
            [0, 0], [0.76, 0], [0.76, drumH], [0.80, drumH + 0.05], [0, drumH + 0.05]
        ], 8);
        const belfryDrum = markNamedPart(makeMesh('belfry_stone_drum', drumGeo, matStone));
        belfryDrum.position.set(0, L.roofBaseY - 0.02, 0);
        belfryDrum.rotation.y = Math.PI / 8;
        animGroup.add(belfryDrum);

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const louver = makeMesh(`belfry_louver_${i + 1}`, makeRecessedPanel(0.32, drumH * 0.74, 0.10, 0.045, 0.055, 0.008), matWood);
            louver.position.set(Math.sin(ang) * 0.69, L.roofBaseY + drumH * 0.48, Math.cos(ang) * 0.69);
            louver.rotation.y = ang;
            animGroup.add(louver);
        }

        const spireStartY = L.roofBaseY + drumH + 0.02;
        const spireSpan = L.roofH - drumH - 0.02;
        const octPath = [
            [0, spireStartY, 0],
            [0, spireStartY + spireSpan * 0.35, 0],
            [0, spireStartY + spireSpan * 0.72, 0],
            [0, L.roofBaseY + L.roofH, 0]
        ];
        const octStations = [
            { t: 0.00, profile: makeOctagonProfile(0.86), scaleX: 1, scaleY: 1 },
            { t: 0.35, profile: makeOctagonProfile(0.56), scaleX: 1, scaleY: 1 },
            { t: 0.72, profile: makeOctagonProfile(0.28), scaleX: 1, scaleY: 1 },
            { t: 1.00, profile: makeOctagonProfile(0.10), scaleX: 1, scaleY: 1 }
        ];
        const octGeo = bakeConvexEdgeHighlight(makeLoftSurface(octPath, octStations, {
            tubularSeg: lodSeg(14, 8),
            radialSeg: 8,
            normalHint: [1, 0, 0],
            binormalHint: [0, 0, 1],
            smoothCapNormals: false
        }));
        roofPrimaryMesh = markNamedPart(makeMesh('roof_octagonal_spire', octGeo, matRoof));
        animGroup.add(roofPrimaryMesh);

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const pBot = [Math.cos(a) * 0.84, spireStartY + 0.02, Math.sin(a) * 0.84];
            const pTop = [Math.cos(a) * 0.095, L.roofBaseY + L.roofH - 0.02, Math.sin(a) * 0.095];
            makeStrutBetween(`belfry_rib_${i + 1}`, pBot, pTop, [0.020, 0.014], matCopper, {
                embed: 0.02, radialSeg: 6, parent: animGroup
            });
        }

        const collarRing = makeMesh('belfry_brass_ring', makeLatheProfile([[0, 0], [0.83, 0], [0.83, 0.06], [0, 0.06]], 8), matCopper);
        collarRing.position.set(0, spireStartY - 0.03, 0);
        collarRing.rotation.y = Math.PI / 8;
        animGroup.add(collarRing);

    } else {
        const hipH = L.roofH * 0.72;
        const hipPath = [
            [0, L.roofBaseY - 0.02, 0],
            [0, L.roofBaseY + hipH * 0.50, 0],
            [0, L.roofBaseY + hipH, 0]
        ];
        const hipStations = [
            { t: 0.00, profile: makeSquareProfile(0.92, 0.06), scaleX: 1, scaleY: 1 },
            { t: 0.50, profile: makeSquareProfile(0.70, 0.05), scaleX: 1, scaleY: 1 },
            { t: 1.00, profile: makeSquareProfile(0.52, 0.04), scaleX: 1, scaleY: 1 }
        ];
        const hipGeo = bakeConvexEdgeHighlight(makeLoftSurface(hipPath, hipStations, {
            tubularSeg: lodSeg(12, 8),
            radialSeg: 8,
            normalHint: [1, 0, 0],
            binormalHint: [0, 0, 1],
            smoothCapNormals: false
        }));
        roofPrimaryMesh = markNamedPart(makeMesh('roof_hipped_base', hipGeo, matRoof));
        animGroup.add(roofPrimaryMesh);

        for (const [sx, sz, tag] of cornerSigns) {
            const pBot = [sx * 0.89, L.roofBaseY + 0.01, sz * 0.89];
            const pTop = [sx * 0.50, L.roofBaseY + hipH - 0.01, sz * 0.50];
            makeStrutBetween(`hip_ridge_${tag}`, pBot, pTop, [L.rHipRib, L.rHipRib * 0.8], matCopper, {
                embed: 0.02, radialSeg: 6, parent: animGroup
            });
        }

        const nestY = L.roofBaseY + hipH;
        const nestDeck = markNamedPart(makeMesh('watchtower_nest_deck', makeRoundedBox(1.12, 0.08, 1.12, 0.012, 1, 2.5), matWood));
        nestDeck.position.set(0, nestY + 0.03, 0);
        animGroup.add(nestDeck);

        const postGeo = makeRoundedBox(0.065, 0.30, 0.065, 0.008, 1, 2.5);
        for (const [sx, sz, tag] of cornerSigns) {
            const post = makeMesh(`watchtower_post_${tag}`, postGeo, matMetal);
            post.position.set(sx * 0.48, nestY + 0.20, sz * 0.48);
            animGroup.add(post);
        }
        postGeo.dispose();

        const railGeoX = makeRoundedBox(0.94, 0.036, 0.036, 0.006, 1, 2.5);
        const railGeoZ = makeRoundedBox(0.036, 0.036, 0.94, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const rx = makeMesh(`watchtower_rail_x_${tag}`, railGeoX, matMetal);
            rx.position.set(0, nestY + 0.31, sgn * 0.48);
            const rz = makeMesh(`watchtower_rail_z_${tag}`, railGeoZ, matMetal);
            rz.position.set(sgn * 0.48, nestY + 0.31, 0);
            animGroup.add(rx, rz);
        }
        railGeoX.dispose();
        railGeoZ.dispose();

        const cupolaCap = markNamedPart(makeMesh('watchtower_cupola_cap', makeRoundedBox(0.64, 0.26, 0.64, 0.018, 2, 2.4, 0.72), matCopper));
        cupolaCap.position.set(0, nestY + 0.19, 0);
        animGroup.add(cupolaCap);
    }

    // 3. Asymmetric Rear Chimney Stack (Back-3/4 Detail)
    const chimY = L.roofBaseY + L.roofH * 0.42;
    const chimStack = markNamedPart(makeMesh('roof_rear_chimney', makeRoundedBox(0.24, 0.56, 0.24, 0.012, 1, 2.5), matStone));
    chimStack.position.set(-0.36, chimY, -0.38);
    animGroup.add(chimStack);

    const chimCap = makeMesh('roof_chimney_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.29, 0.065, 0.29, 0.010, 1, 2.5)), matTrim);
    chimCap.position.set(-0.36, chimY + 0.29, -0.38);
    animGroup.add(chimCap);

    const chimHood = makeMesh('roof_chimney_hood', makeLatheProfile([[0, 0], [0.10, 0], [0.12, 0.08], [0, 0.14]], 6), matMetal);
    chimHood.position.set(-0.36, chimY + 0.31, -0.38);
    animGroup.add(chimHood);

    // 4. Optional Front Dormer Lantern & Rear Louver
    if (hasDormerLantern) {
        const dormerY = roofStyle === 'octagonal_belfry'
            ? L.roofBaseY + Math.min(0.46, L.roofH * 0.30) + 0.32
            : L.roofBaseY + L.roofH * 0.30;
        const dormerZ = roofStyle === 'hipped_watchtower' ? 0.56 : 0.44;

        const dormerBox = markNamedPart(makeMesh(
            'dormer_window_housing',
            makeRecessedPanel(0.42, 0.44, 0.46, 0.055, 0.12, 0.010),
            matWood
        ));
        dormerBox.position.set(0, dormerY, dormerZ);
        animGroup.add(dormerBox);

        const lanternPane = markNamedPart(makeMesh(
            'dormer_lantern_glass',
            makeRoundedBox(0.28, 0.30, 0.032, 0.006, 1, 2.5),
            matLantern,
            false
        ));
        lanternPane.position.set(0, dormerY, dormerZ + 0.14);
        animGroup.add(lanternPane);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.028, 0.32, 0.042, 0.004, 1, 2.5), matMetal);
        mullionV.position.set(0, dormerY, dormerZ + 0.175);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(0.30, 0.028, 0.042, 0.004, 1, 2.5), matMetal);
        mullionH.position.set(0, dormerY, dormerZ + 0.175);
        animGroup.add(mullionV, mullionH);

        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.27, 0], [0.27, 0], [0, 0.22]
        ], 0.52, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        const dormerGable = markNamedPart(makeMesh('dormer_gable_hood', gableGeo, matCopper));
        dormerGable.position.set(0, dormerY + 0.21, dormerZ - 0.02);
        animGroup.add(dormerGable);
        gableGeo.dispose();

        const dormerSill = makeMesh('dormer_sill_ledge', makeRoundedBox(0.48, 0.055, 0.12, 0.008, 1, 2.5), matTrim);
        dormerSill.position.set(0, dormerY - 0.22, dormerZ + 0.21);
        animGroup.add(dormerSill);

        const rearVent = makeMesh('rear_roof_vent', makeRecessedPanel(0.32, 0.28, 0.34, 0.045, 0.08, 0.008, { upAxis: '-z' }), matWood);
        rearVent.position.set(0.22, dormerY + 0.04, -dormerZ + 0.04);
        animGroup.add(rearVent);
    }

    // 5. Optional Apex Copper Finial, Beacon & Skinned Pennant Flag
    if (hasSpirePennant) {
        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.14, 0],
            [0.12, 0.06],
            [0.055, 0.11],
            [L.rFinial, 0.17],
            [0.036, 0.24],
            [0.026, 0.44],
            [0.048, 0.50],
            [0.014, 0.62],
            [0, 0.65]
        ], lodSeg(12, 8));
        const finialMesh = markNamedPart(makeMesh('roof_apex_finial', finialGeo, matCopper));
        finialMesh.position.set(0, L.apexY - 0.04, 0);
        animGroup.add(finialMesh);

        const beaconGem = markNamedPart(makeMesh(
            'roof_spire_beacon',
            makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)),
            matLantern,
            false
        ));
        beaconGem.position.set(0, L.apexY + 0.13, 0);
        animGroup.add(beaconGem);

        const vaneBarX = makeMesh('weathervane_bar_x', makeRoundedBox(0.34, 0.020, 0.020, 0.004, 1, 2.5), matMetal);
        vaneBarX.position.set(0, L.apexY + 0.28, 0);
        const vaneBarZ = makeMesh('weathervane_bar_z', makeRoundedBox(0.020, 0.020, 0.34, 0.004, 1, 2.5), matMetal);
        vaneBarZ.position.set(0, L.apexY + 0.28, 0);
        animGroup.add(vaneBarX, vaneBarZ);

        const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.apexY + 0.42, 0], {
            role: 'flag_wave',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-35, 35] },
            idleMotion: { swayAmpDeg: 10, swayHz: 0.9 }
        }));

        const flagGeo = makeSubdividedSheet(0.40, 0.17, 0.008, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.020, pleatAmp: 0.012, pleatCount: 2, centered: true
        });
        flagGeo.rotateY(Math.PI * 0.5);
        flagGeo.translate(0, 0, -0.20);
        const flagRig = bindAutoSkinByAxis('roof_pennant_flag', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: flagPivot
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
        }
        flagGeo.dispose();
    }

    // 6. Standard 2m Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.apexY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, cornice], { name: 'col_roof_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofPrimaryMesh) {
        addAutoCollider(roofPrimaryMesh, { name: 'col_roof_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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