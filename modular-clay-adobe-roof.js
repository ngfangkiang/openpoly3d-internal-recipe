// Asset: modular_clay_adobe_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless clay adobe roof module with exposed cedar vigas, terracotta tile eaves, rainwater canales & rooftop props.
export const meta = {
    id: 'modular_clay_adobe_roof',
    name: 'Modular Clay Adobe Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'stackable_roof_terrace'],
    sceneTags: ['adobe', 'clay', 'roof', 'modular', 'terracotta', 'desert', 'pueblo', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_ochre', options: ['desert_ochre', 'terracotta_mesa', 'whitewash_kasbah'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        parapetHeight: { type: 'number', group: 'proportion', default: 0.54, min: 0.36, max: 0.72, step: 0.06 },
        tileRows: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        parapetStyle: { type: 'select', group: 'structure', default: 'tiled_eave', options: ['tiled_eave', 'stepped_pueblo', 'flat_terrace'] },
        hasRoofProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ochre Tiled Adobe Roof',
            values: { colorway: 'desert_ochre', accentColor: '', parapetHeight: 0.54, tileRows: 3, parapetStyle: 'tiled_eave', hasRoofProps: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flat Clay Terrace',
            values: { colorway: 'desert_ochre', accentColor: '', parapetHeight: 0.36, tileRows: 2, parapetStyle: 'flat_terrace', hasRoofProps: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Terracotta Mesa Roof',
            values: { colorway: 'terracotta_mesa', accentColor: '', parapetHeight: 0.72, tileRows: 4, parapetStyle: 'tiled_eave', hasRoofProps: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Pueblo Roof Night',
            values: { colorway: 'desert_ochre', accentColor: '#FF9E2C', parapetHeight: 0.60, tileRows: 3, parapetStyle: 'stepped_pueblo', hasRoofProps: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Whitewash Kasbah Parapet',
            values: { colorway: 'whitewash_kasbah', accentColor: '#2F6FD6', parapetHeight: 0.48, tileRows: 2, parapetStyle: 'stepped_pueblo', hasRoofProps: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_adobe_arch_wall', 'modular_adobe_corner_tower', 'desert_clay_kiln', 'adobe_courtyard_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_ochre', 'terracotta_mesa', 'whitewash_kasbah'], 'desert_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const parapetHeight = clamp(options.parapetHeight, 0.36, 0.72, 0.54);
    const tileRows = clampInt(options.tileRows, 2, 4, 3);
    const parapetStyle = pick(options.parapetStyle, ['tiled_eave', 'stepped_pueblo', 'flat_terrace'], 'tiled_eave');
    const hasRoofProps = options.hasRoofProps !== undefined ? Boolean(options.hasRoofProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, parapetHeight, tileRows, parapetStyle, hasRoofProps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        desert_ochre: {
            clay: '#D6A97A',
            trim: '#B88456',
            tile: '#B85436',
            tileAlt: '#9C4229',
            wood: '#7A5233',
            woodDark: '#593A22',
            iron: '#3B3F46',
            glaze: '#2D7D8A',
            flame: '#FF9E2C'
        },
        terracotta_mesa: {
            clay: '#C9835D',
            trim: '#A46242',
            tile: '#9E3E26',
            tileAlt: '#7F2E1B',
            wood: '#694328',
            woodDark: '#4D2F1B',
            iron: '#363A40',
            glaze: '#D49A3A',
            flame: '#FF9E2C'
        },
        whitewash_kasbah: {
            clay: '#E8DEC8',
            trim: '#C9BCA3',
            tile: '#C2613F',
            tileAlt: '#A34A2D',
            wood: '#855B38',
            woodDark: '#5E3E24',
            iron: '#3A414A',
            glaze: '#2F6FD6',
            flame: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_ochre;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 1.96,
        deckH: 0.34,
        parapetH: parapetHeight,
        parapetD: 0.24,
        copingH: 0.07,
        corniceH: 0.10,
        vigaY: 0.21,
        rViga: 0.056,
        vigaProtrude: 0.16,
        eaveSlopeDepth: 0.42 + tileRows * 0.06,
        eaveRiseH: 0.20 + tileRows * 0.04,
        totalH: 0.34 + parapetHeight + (parapetStyle === 'stepped_pueblo' ? 0.24 : 0.16),
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matClay = makeMat('mat_adobe_clay', 'stone_mineral', {
        color: pal.clay,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_adobe_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTile = makeMat('mat_terracotta_tile', 'primary_surface', {
        color: pal.tile,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'roof_tiles',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTileAlt = makeMat('mat_terracotta_tile_alt', 'secondary_trim', {
        color: pal.tileAlt,
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'roof_tiles',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_cedar_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_cedar_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matGlaze = makeMat('mat_ceramic_glaze', 'cloth_accent', {
        color: glazeHex,
        roughness: 0.28,
        metalness: 0.08,
        clearcoat: 0.5,
        clearcoatRoughness: 0.18
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matFriezeDecal = makeCanvasDecal('mat_adobe_frieze_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.trim,
            primaryColor: pal.clay,
            accentColor: pal.tile,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.88, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_ochre;
        const gHex = rHex(applied.accentColor, p.glaze);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_adobe_clay) matByName.mat_adobe_clay.color.set(p.clay);
        if (matByName.mat_adobe_trim) matByName.mat_adobe_trim.color.set(p.trim);
        if (matByName.mat_terracotta_tile) matByName.mat_terracotta_tile.color.set(p.tile);
        if (matByName.mat_terracotta_tile_alt) matByName.mat_terracotta_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.wood);
        if (matByName.mat_cedar_dark) matByName.mat_cedar_dark.color.set(p.woodDark);
        if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(gHex);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(fHex);
            setDayEmissive(matByName.mat_lantern_glow, fHex, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, fHex, 1.6);
        }
    });

    // 1. Primary Roof Deck Slab (strictly 2.000m wide, flat X mating faces)
    const deckSlab = markNamedPart(makeMesh(
        'adobe_deck_slab',
        makeRoundedBox(L.tileW, L.deckH, L.tileD, 0.018, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matClay
    ));
    deckSlab.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    // Lower plaster soffit cornice bands (front +Z & back -Z, flush 2.000m X, proud in Z)
    const corniceGeo = makeRoundedBox(L.tileW, L.corniceH, 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const band = markNamedPart(makeMesh(`adobe_cornice_${tag}`, corniceGeo, matTrim));
        band.position.set(0, L.corniceH * 0.5 + 0.012, sgn * (L.tileD * 0.5 + 0.018));
        animGroup.add(band);
    }
    corniceGeo.dispose();

    // Recessed clay terrace pan seated on top of deck slab (inner courtyard floor)
    const panD = L.tileD - L.parapetD * 2 - 0.04;
    const terracePan = markNamedPart(makeMesh(
        'adobe_terrace_pan',
        makeRecessedPanel(L.tileW - 0.02, 0.052, panD, 0.06, 0.024, 0.008, { upAxis: '+y' }),
        matTrim
    ));
    terracePan.position.set(0, L.deckH + 0.026, 0);
    animGroup.add(terracePan);

    // Subtle packed-clay terrace paving stones for top-down anti-tiling richness
    const paverGeo = makeRoundedBox(0.38, 0.016, 0.34, 0.006, 1, 2.5);
    const paverPositions = [[-0.58, -0.32], [0.02, -0.36], [0.60, -0.28], [-0.52, 0.28], [0.54, 0.30]];
    for (let i = 0; i < paverPositions.length; i++) {
        const pv = makeMesh(`terrace_paver_${i + 1}`, paverGeo, i % 2 === 0 ? matClay : matTrim);
        pv.position.set(paverPositions[i][0], L.deckH + 0.036, paverPositions[i][1]);
        pv.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(pv);
    }
    paverGeo.dispose();

    // 2. Front (+Z) & Back (-Z) Adobe Parapet Walls (strictly 2.000m wide, flat X mating faces, zero Y overlap with deck)
    const parapetGeo = makeRoundedBox(L.tileW, L.parapetH, L.parapetD, 0.020, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const copingGeo = makeRoundedBox(L.tileW - 0.006, L.copingH, L.parapetD + 0.044, 0.022, 2, L.smooth);
    const parapetZ = L.tileD * 0.5 - L.parapetD * 0.5 - 0.008;

    let frontParapetMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const wall = markNamedPart(makeMesh(`parapet_wall_${tag}`, parapetGeo, matClay));
        wall.position.set(0, L.deckH + L.parapetH * 0.5, sgn * parapetZ);
        animGroup.add(wall);
        if (sgn > 0) frontParapetMesh = wall;

        // Parapet coping cap inset >= 3mm on X so adjacent tiles never Z-fight
        if (parapetStyle !== 'tiled_eave' || sgn < 0) {
            const coping = markNamedPart(makeMesh(`parapet_coping_${tag}`, copingGeo, matTrim));
            coping.position.set(0, L.deckH + L.parapetH + L.copingH * 0.5, sgn * parapetZ);
            animGroup.add(coping);
        }
    }
    parapetGeo.dispose();
    copingGeo.dispose();

    // Mount arid desert sunburst frieze motif decal on unobstructed front parapet center
    if (frontParapetMesh) {
        mountSurfaceDecal('adobe_frieze_motif', frontParapetMesh, matFriezeDecal, [0.46, Math.min(0.28, L.parapetH * 0.62)], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // Protruding hand-troweled adobe mud-brick relief patches (4-10mm, inboard of |x| <= 0.85m)
    const brickGeo = makeRoundedBox(0.24, 0.11, 0.018, 0.006, 1, 2.4);
    const brickSpots = [
        [-0.68, L.deckH + L.parapetH * 0.38, parapetZ + L.parapetD * 0.5 + 0.006],
        [0.64, L.deckH + L.parapetH * 0.62, parapetZ + L.parapetD * 0.5 + 0.006],
        [-0.62, L.deckH + L.parapetH * 0.54, -(parapetZ + L.parapetD * 0.5 + 0.006)],
        [0.66, L.deckH + L.parapetH * 0.34, -(parapetZ + L.parapetD * 0.5 + 0.006)]
    ];
    for (let i = 0; i < brickSpots.length; i++) {
        const b = makeMesh(`adobe_relief_brick_${i + 1}`, brickGeo, matTrim);
        b.position.set(brickSpots[i][0], brickSpots[i][1], brickSpots[i][2]);
        b.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(b);
    }
    brickGeo.dispose();

    // 3. Exposed Cedar Viga Beams (protruding front & back through deck, with wrought-iron collar bands)
    const vigaLen = L.tileD + L.vigaProtrude * 2;
    const vigaProfile = [
        [0, -vigaLen * 0.5],
        [L.rViga * 0.86, -vigaLen * 0.5],
        [L.rViga, -vigaLen * 0.5 + 0.025],
        [L.rViga * 0.96, 0],
        [L.rViga, vigaLen * 0.5 - 0.025],
        [L.rViga * 0.86, vigaLen * 0.5],
        [0, vigaLen * 0.5]
    ];
    const vigaGeo = makeLatheProfile(vigaProfile, 10);
    vigaGeo.rotateX(Math.PI * 0.5);

    const collarProfile = [
        [0, -0.022],
        [L.rViga + 0.011, -0.022],
        [L.rViga + 0.013, 0],
        [L.rViga + 0.011, 0.022],
        [0, 0.022]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 10);
    collarGeo.rotateX(Math.PI * 0.5);

    const vigaXs = [-0.72, -0.24, 0.24, 0.72];
    for (let i = 0; i < vigaXs.length; i++) {
        const vx = vigaXs[i];
        const beam = markNamedPart(makeMesh(`cedar_viga_${i + 1}`, vigaGeo, i % 2 === 0 ? matWood : matWoodDark));
        beam.position.set(vx, L.vigaY, 0);
        beam.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(beam);

        for (const sgn of [-1, 1]) {
            const cTag = sgn > 0 ? 'f' : 'b';
            const collar = makeMesh(`viga_collar_${i + 1}_${cTag}`, collarGeo, matIron);
            collar.position.set(vx, L.vigaY, sgn * (L.tileD * 0.5 + 0.048));
            animGroup.add(collar);
        }
    }
    vigaGeo.dispose();
    collarGeo.dispose();

    // 4. Rainwater Drainage Canales (carved timber spouts + iron brackets, front & back asymmetric placement)
    const canaleGeo = makeRecessedPanel(0.11, 0.085, 0.34, 0.022, 0.048, 0.008, { upAxis: '+y' });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.036, 0.055, 0.006, 1, 2.6));
    const canaleSpecs = [
        { tag: 'front', x: 0.46, zSign: 1 },
        { tag: 'back', x: -0.48, zSign: -1 }
    ];
    for (const cs of canaleSpecs) {
        const spout = markNamedPart(makeMesh(`rain_canale_${cs.tag}`, canaleGeo, matWoodDark));
        spout.position.set(cs.x, L.deckH + 0.055, cs.zSign * (L.tileD * 0.5 + 0.09));
        spout.rotation.x = cs.zSign * 0.07;
        animGroup.add(spout);

        const brk = makeMesh(`canale_bracket_${cs.tag}`, bracketGeo, matIron);
        brk.position.set(cs.x, L.deckH + 0.026, cs.zSign * (L.tileD * 0.5 + 0.025));
        animGroup.add(brk);
    }
    canaleGeo.dispose();
    bracketGeo.dispose();

    // 5. Structure Mode: Terracotta Barrel-Tile Eave OR Stepped Pueblo Battlements
    if (parapetStyle === 'tiled_eave') {
        const eaveBaseY = L.deckH + L.parapetH;
        const slopeLen = L.eaveSlopeDepth;
        const slopePitch = Math.atan2(L.eaveRiseH, slopeLen);
        const eaveSpanW = 1.984; // Strictly <= 1.996m (|x| <= 0.992m)

        // Timber purlin beam supporting the clay tile overhang
        const purlin = markNamedPart(makeMesh(
            'eave_timber_purlin',
            makeRoundedBox(eaveSpanW - 0.04, 0.08, 0.08, 0.012, 1, 2.5),
            matWood
        ));
        purlin.position.set(0, eaveBaseY - 0.01, parapetZ + L.parapetD * 0.5 + 0.06);
        animGroup.add(purlin);

        // Angled timber corbel brackets under the eave
        const corbelPts = [[-0.08, 0.06], [0.16, 0.06], [0.16, -0.02], [-0.08, -0.10]];
        const corbelGeo = makeBeveledExtrude(corbelPts, 0.068, 0.008, { axis: 'x', cornerRadius: 0.008 });
        for (const cx of [-0.72, 0.0, 0.72]) {
            const corbel = makeMesh(`eave_corbel_${cx < 0 ? 'r' : cx > 0 ? 'l' : 'c'}`, corbelGeo, matWoodDark);
            corbel.position.set(cx, eaveBaseY - 0.07, parapetZ + L.parapetD * 0.5 + 0.04);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        // Solid clay-mortar roof deck backing slab under barrel tiles (prevents light leaks)
        const eaveBackSlab = markNamedPart(makeMesh(
            'eave_mortar_deck',
            makeRoundedBox(eaveSpanW, 0.055, slopeLen, 0.010, 1, 2.5),
            matTrim
        ));
        eaveBackSlab.position.set(0, eaveBaseY + L.eaveRiseH * 0.5 - 0.01, parapetZ + 0.05);
        eaveBackSlab.rotation.x = slopePitch;
        animGroup.add(eaveBackSlab);

        // Individual sculpted terracotta barrel tiles arranged in overlapping rows (cols x tileRows)
        const colCount = 7;
        const colStep = (eaveSpanW - 0.14) / (colCount - 1);
        const rTile = 0.072;
        const rowLen = (slopeLen / tileRows) * 1.14;
        const barrelPts = [
            [-rTile, 0.0],
            [-rTile * 0.78, rTile * 0.68],
            [0, rTile * 0.96],
            [rTile * 0.78, rTile * 0.68],
            [rTile, 0.0],
            [rTile * 0.66, 0.0],
            [0, rTile * 0.54],
            [-rTile * 0.66, 0.0]
        ];
        const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barrelPts, rowLen, 0.006, { axis: 'z', cornerRadius: 0.006 }));
        const endCapGeo = makeLatheProfile([[0, -0.012], [rTile * 0.86, -0.012], [rTile * 0.90, 0], [rTile * 0.80, 0.012], [0, 0.012]], 10);
        endCapGeo.rotateX(Math.PI * 0.5);

        const eaveGroup = markNamedPart(makeMesh('eave_ridge_beam', makeRoundedBox(eaveSpanW, 0.09, 0.11, 0.024, 2, 2.5), matTileAlt));
        eaveGroup.position.set(0, eaveBaseY + L.eaveRiseH + 0.02, parapetZ + 0.05 - slopeLen * 0.46);
        animGroup.add(eaveGroup);

        for (let r = 0; r < tileRows; r++) {
            const frac = (r + 0.5) / tileRows;
            const zLocal = (frac - 0.5) * slopeLen;
            const yWorld = eaveBaseY + L.eaveRiseH * 0.5 + 0.024 - Math.sin(slopePitch) * zLocal;
            const zWorld = parapetZ + 0.05 + Math.cos(slopePitch) * zLocal;

            for (let c = 0; c < colCount; c++) {
                const tx = -((colCount - 1) * 0.5) * colStep + c * colStep;
                const tileMat = (r + c) % 3 === 0 ? matTileAlt : matTile;
                const tile = makeMesh(`clay_tile_r${r + 1}_c${c + 1}`, barrelGeo, tileMat);
                tile.position.set(tx, yWorld, zWorld);
                tile.rotation.x = slopePitch - 0.04;
                tile.rotation.z = (rand() - 0.5) * 0.03;
                animGroup.add(tile);

                if (r === tileRows - 1) {
                    const cap = makeMesh(`clay_tile_cap_${c + 1}`, endCapGeo, matTrim);
                    cap.position.set(tx, yWorld + 0.018 - Math.sin(slopePitch) * (rowLen * 0.48), zWorld + Math.cos(slopePitch) * (rowLen * 0.48));
                    cap.rotation.x = slopePitch;
                    animGroup.add(cap);
                }
            }
        }
        barrelGeo.dispose();
        endCapGeo.dispose();
    } else if (parapetStyle === 'stepped_pueblo') {
        // Stepped Mesoamerican / Pueblo clay battlements along front and back parapets (clamped |x| <= 0.98m)
        const stepPts = [
            [-0.22, 0], [0.22, 0], [0.22, 0.09],
            [0.13, 0.09], [0.13, 0.18],
            [-0.13, 0.18], [-0.13, 0.09], [-0.22, 0.09]
        ];
        const merlonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stepPts, L.parapetD - 0.03, 0.014, { axis: 'z', cornerRadius: 0.012 }));
        const merlonXs = [-0.62, 0.0, 0.62];
        const merlonBaseY = L.deckH + L.parapetH + L.copingH - 0.01;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'f' : 'b';
            for (let i = 0; i < merlonXs.length; i++) {
                const merlon = markNamedPart(makeMesh(`pueblo_merlon_${sideTag}_${i + 1}`, merlonGeo, i === 1 ? matTrim : matClay));
                merlon.position.set(merlonXs[i], merlonBaseY, sgn * parapetZ);
                animGroup.add(merlon);
            }
        }
        merlonGeo.dispose();
    }

    // 6. Optional Asymmetric Rooftop Props (timber hatch skylight, glazed terracotta amphorae, wrought-iron lantern)
    if (hasRoofProps) {
        // Recessed timber roof access hatch / skylight (offset left-center for organic asymmetry)
        const hatchX = -0.34;
        const hatchZ = -0.06;
        const hatchFrame = markNamedPart(makeMesh(
            'roof_hatch_frame',
            makeRecessedPanel(0.66, 0.11, 0.62, 0.075, 0.055, 0.010, { upAxis: '+y' }),
            matWood
        ));
        hatchFrame.position.set(hatchX, L.deckH + 0.095, hatchZ);
        animGroup.add(hatchFrame);

        // Timber plank slats inside the hatch lid + iron hinges
        const slatGeo = makeRoundedBox(0.49, 0.024, 0.11, 0.005, 1, 2.5);
        for (let s = 0; s < 3; s++) {
            const slat = makeMesh(`hatch_slat_${s + 1}`, slatGeo, s === 1 ? matWoodDark : matWood);
            slat.position.set(hatchX, L.deckH + 0.128, hatchZ - 0.15 + s * 0.15);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.024, 0.12, 0.005, 1, 2.6));
        for (const hx of [-0.18, 0.18]) {
            const hinge = makeMesh(`hatch_hinge_${hx < 0 ? 'r' : 'l'}`, hingeGeo, matIron);
            hinge.position.set(hatchX + hx, L.deckH + 0.148, hatchZ - 0.25);
            animGroup.add(hinge);
        }
        hingeGeo.dispose();

        // Warm interior glow strip beneath hatch grate for night mode
        const hatchGlow = makeMesh('hatch_skylight_glow', makeRoundedBox(0.42, 0.014, 0.36, 0.004, 1, 2.2), matGlow, false);
        hatchGlow.position.set(hatchX, L.deckH + 0.102, hatchZ);
        animGroup.add(hatchGlow);

        // Pair of glazed terracotta amphora clay pots (offset right-rear for silhouette balance)
        const potProfile = [
            [0, 0], [0.095, 0], [0.15, 0.11], [0.165, 0.22],
            [0.12, 0.32], [0.078, 0.37], [0.105, 0.42], [0.088, 0.43], [0, 0.41]
        ];
        const potGeo = makeLatheProfile(potProfile, 14);
        const potTall = markNamedPart(makeMesh('terracotta_amphora_tall', potGeo, matTile));
        potTall.position.set(0.56, L.deckH + 0.042, -0.24);
        animGroup.add(potTall);

        const potGlazeBand = makeMesh(
            'amphora_glaze_band',
            makeLatheProfile([[0, 0.18], [0.168, 0.18], [0.170, 0.24], [0.158, 0.26], [0, 0.26]], 14),
            matGlaze
        );
        potGlazeBand.position.set(0.56, L.deckH + 0.042, -0.24);
        animGroup.add(potGlazeBand);

        const potSmall = markNamedPart(makeMesh('terracotta_amphora_small', potGeo, matGlaze));
        potSmall.scale.set(0.68, 0.66, 0.68);
        potSmall.position.set(0.32, L.deckH + 0.042, -0.34);
        potSmall.rotation.y = 0.8;
        animGroup.add(potSmall);
        potGeo.dispose();

        // Wrought-iron desert lantern mounted on front-right parapet corner (inboard of |x| <= 0.84m)
        const lanX = 0.72;
        const lanY = L.deckH + L.parapetH + (parapetStyle === 'tiled_eave' ? L.eaveRiseH + 0.06 : L.copingH);
        const lanZ = parapetStyle === 'tiled_eave' ? parapetZ - 0.10 : parapetZ;

        const lanBase = markNamedPart(makeMesh('parapet_lantern_base', makeRoundedBox(0.16, 0.05, 0.16, 0.010, 1, 2.5), matIron));
        lanBase.position.set(lanX, lanY + 0.02, lanZ);
        const lanCore = makeMesh('parapet_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.068, 1)), matGlow, false);
        lanCore.position.set(lanX, lanY + 0.145, lanZ);
        const lanCap = makeMesh(
            'parapet_lantern_cap',
            makeLatheProfile([[0, 0], [0.115, 0], [0.082, 0.065], [0.025, 0.11], [0, 0.125]], 8),
            matIron
        );
        lanCap.position.set(lanX, lanY + 0.22, lanZ);
        animGroup.add(lanBase, lanCore, lanCap);

        const strutGeo = makeRoundedBox(0.018, 0.19, 0.018, 0.004, 1, 2.4);
        for (const [sx, sz] of [[-0.06, -0.06], [0.06, -0.06], [-0.06, 0.06], [0.06, 0.06]]) {
            const st = makeMesh(`lantern_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strutGeo, matIron);
            st.position.set(lanX + sx, lanY + 0.135, lanZ + sz);
            animGroup.add(st);
        }
        strutGeo.dispose();
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.deckH + 0.04, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckSlab, { name: 'col_roof_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_roof_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });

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