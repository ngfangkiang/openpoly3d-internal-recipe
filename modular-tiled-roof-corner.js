// Asset: modular_tiled_roof_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2m grid-locked exterior hip tiled roof corner with layered shingle courses, timber eaves, hip ridge cap, and modular features.

export const meta = {
    id: 'modular_tiled_roof_corner',
    name: 'Modular Tiled Roof Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'corner_hip'],
    sceneTags: ['roof', 'tiled', 'corner', 'modular', 'building', 'village', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cottage', options: ['terracotta_cottage', 'slate_manor', 'verdigris_copper', 'mossy_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofHeight: { type: 'number', group: 'proportion', default: 1.4, min: 1.1, max: 1.7, step: 0.15 },
        tileRows: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        hasGutter: { type: 'boolean', group: 'structure', default: true },
        roofFeature: { type: 'select', group: 'structure', default: 'eave_lantern', options: ['eave_lantern', 'dormer_vent', 'chimney_flue', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Terracotta Lantern Corner', values: { colorway: 'terracotta_cottage', accentColor: '', roofHeight: 1.4, tileRows: 5, hasGutter: true, roofFeature: 'eave_lantern', nightMode: false } },
        compact_min: { label: 'Low Bare Roof Corner', values: { colorway: 'terracotta_cottage', accentColor: '', roofHeight: 1.1, tileRows: 4, hasGutter: false, roofFeature: 'none', nightMode: false } },
        grand_max: { label: 'Steep Manor Dormer', values: { colorway: 'slate_manor', accentColor: '', roofHeight: 1.7, tileRows: 7, hasGutter: true, roofFeature: 'dormer_vent', nightMode: false } },
        night_or_state: { label: 'Warm Dusk Eave Lantern', values: { colorway: 'mossy_timber', accentColor: '#FF9E2C', roofHeight: 1.4, tileRows: 6, hasGutter: true, roofFeature: 'eave_lantern', nightMode: true } },
        alt_silhouette: { label: 'Copper Chimney Corner', values: { colorway: 'verdigris_copper', accentColor: '#48E5C2', roofHeight: 1.55, tileRows: 5, hasGutter: false, roofFeature: 'chimney_flue', nightMode: false } }
    },
    relatedAssets: ['modular_tiled_roof_straight', 'modular_timber_wall_window', 'modular_cobble_corner_pillar', 'modular_dormer_roof_gable'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cottage', 'slate_manor', 'verdigris_copper', 'mossy_timber'], 'terracotta_cottage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofHeight = clamp(options.roofHeight, 1.1, 1.7, 1.4);
    const tileRows = clampInt(options.tileRows, 4, 7, 5);
    const hasGutter = options.hasGutter !== undefined ? Boolean(options.hasGutter) : true;
    const roofFeature = pick(options.roofFeature, ['eave_lantern', 'dormer_vent', 'chimney_flue', 'none'], 'eave_lantern');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofHeight, tileRows, hasGutter, roofFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_cottage: {
            tile: '#C65D3B', tileAlt: '#B04D30', ridge: '#D87A4A',
            wood: '#8C5E36', woodDark: '#5E3C20', plaster: '#E5DAC6',
            metal: '#3C434D', brass: '#D4A24C', glow: '#FF9E2C'
        },
        slate_manor: {
            tile: '#4E5B6B', tileAlt: '#3F4B59', ridge: '#657487',
            wood: '#5C4433', woodDark: '#3D2C20', plaster: '#D3D0C8',
            metal: '#313740', brass: '#C99B48', glow: '#FFB85C'
        },
        verdigris_copper: {
            tile: '#4A8B7C', tileAlt: '#3D7669', ridge: '#62A896',
            wood: '#7A5438', woodDark: '#4F3422', plaster: '#DDD6C5',
            metal: '#3A4447', brass: '#D6A44B', glow: '#48E5C2'
        },
        mossy_timber: {
            tile: '#8F5A3C', tileAlt: '#5E7546', ridge: '#A8704E',
            wood: '#785130', woodDark: '#4C321C', plaster: '#D9CEB8',
            metal: '#383F44', brass: '#C89844', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cottage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const eaveY = 0.24;
    const rise = roofHeight - eaveY;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        half: 1.0,
        plateH: 0.10,
        eaveY,
        roofH: roofHeight,
        rise,
        pitchRad: Math.atan2(rise, 2.0),
        slopeLen: Math.hypot(2.0, rise),
        hipRun: Math.hypot(2.0, 2.0),
        hipLen: Math.hypot(Math.hypot(2.0, 2.0), rise),
        hipPitchRad: Math.atan2(rise, Math.hypot(2.0, 2.0)),
        tileRows,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matTile = makeMat('mat_roof_tile_primary', 'primary_surface', {
        color: pal.tile, roughness: 0.70, metalness: 0.04,
        microKind: 'roof_tiles', aoYRange: [0, L.roofH], weathering: 'subtle'
    });
    const matTileAlt = makeMat('mat_roof_tile_alt', 'primary_surface', {
        color: pal.tileAlt, roughness: 0.76, metalness: 0.03,
        microKind: 'roof_tiles', aoYRange: [0, L.roofH], weathering: 'subtle'
    });
    const matRidge = makeMat('mat_roof_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.62, metalness: 0.06,
        microKind: 'roof_tiles', aoYRange: [0, L.roofH]
    });
    const matWood = makeMat('mat_roof_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.roofH]
    });
    const matWoodDark = makeMat('mat_roof_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.roofH]
    });
    const matPlaster = makeMat('mat_roof_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.roofH]
    });
    const matMetal = makeMat('mat_roof_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_roof_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matFasciaDecal = makeCanvasDecal('mat_fascia_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = '#3E2716';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 3;
        for (let i = 0; i < 5; i++) {
            const cx = 42 + i * 43;
            ctx.beginPath();
            ctx.arc(cx, h * 0.5, 13, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, { width: 256, height: 64, roughness: 0.66, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cottage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile_primary) matByName.mat_roof_tile_primary.color.set(p.tile);
        if (matByName.mat_roof_tile_alt) matByName.mat_roof_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_roof_ridge) matByName.mat_roof_ridge.color.set(p.ridge);
        if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.wood);
        if (matByName.mat_roof_wood_dark) matByName.mat_roof_wood_dark.color.set(p.woodDark);
        if (matByName.mat_roof_plaster) matByName.mat_roof_plaster.color.set(p.plaster);
        if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.metal);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_roof_glow) {
            matByName.mat_roof_glow.color.set(g);
            setDayEmissive(matByName.mat_roof_glow, g, 0.28);
            setNightEmissive(matByName.mat_roof_glow, g, 1.6);
        }
    });

    // 1. Primary 2.000m x 2.000m Base Wall Plate & Eave Fascia Frame
    const wallPlateGeo = makeRoundedBox(L.tileW, L.plateH, L.tileD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const wallPlate = markNamedPart(makeMesh('roof_wall_plate', wallPlateGeo, matWoodDark));
    wallPlate.position.set(0, L.plateH * 0.5, 0);
    animGroup.add(wallPlate);
    wallPlateGeo.dispose();

    const frontFascia = markNamedPart(makeMesh('eave_fascia_front', makeRoundedBox(1.988, 0.145, 0.072, 0.010, 1, L.smooth), matWood));
    frontFascia.position.set(0, 0.165, 0.958);
    animGroup.add(frontFascia);
    mountSurfaceDecal('fascia_front_crest', frontFascia, matFasciaDecal, [0.56, 0.11], { face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.28, 0] });

    const rightFascia = markNamedPart(makeMesh('eave_fascia_right', makeRoundedBox(0.072, 0.145, 1.916, 0.010, 1, L.smooth), matWood));
    rightFascia.position.set(0.958, 0.165, -0.036);
    animGroup.add(rightFascia);

    const cornerBlock = markNamedPart(makeMesh('eave_corner_block', bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.162, 0.092, 0.012, 1, L.smooth)), matWoodDark));
    cornerBlock.position.set(0.948, 0.168, 0.948);
    animGroup.add(cornerBlock);

    // Carved eave corbel brackets along front (+Z) and right (+X) soffit
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.06, 0.05], [0.06, 0.05], [0.06, -0.02], [-0.01, -0.05], [-0.06, -0.05]], 0.062, 0.007, { axis: 'x', cornerRadius: 0.008 }));
    for (let i = 0; i < 4; i++) {
        const cPos = -0.72 + i * 0.48;
        const cFront = makeMesh(`eave_corbel_front_${i + 1}`, corbelGeo, matWoodDark);
        cFront.position.set(cPos, 0.115, 0.91);
        animGroup.add(cFront);

        const cRight = makeMesh(`eave_corbel_right_${i + 1}`, corbelGeo, matWoodDark);
        cRight.rotation.y = Math.PI * 0.5;
        cRight.position.set(0.91, 0.115, cPos);
        animGroup.add(cRight);
    }
    corbelGeo.dispose();

    // 2. Mating Back & Left Gable Infill Walls (Closed Back-3/4 Timber Framing)
    const leftGableGeo = makeBeveledExtrude(
        [[-0.992, L.plateH - 0.005], [0.915, L.plateH - 0.005], [0.915, L.eaveY - 0.02], [-0.992, L.roofH - 0.05]],
        0.088, 0.004, { axis: 'x', cornerRadius: 0.004 }
    );
    const leftGable = markNamedPart(makeMesh('mating_gable_left', leftGableGeo, matPlaster));
    leftGable.position.set(-0.950, 0, 0);
    animGroup.add(leftGable);
    leftGableGeo.dispose();

    const backGableGeo = makeBeveledExtrude(
        [[-0.902, L.plateH - 0.005], [0.915, L.plateH - 0.005], [0.915, L.eaveY - 0.02], [-0.902, L.roofH - 0.05]],
        0.088, 0.004, { axis: 'z', cornerRadius: 0.004 }
    );
    const backGable = markNamedPart(makeMesh('mating_gable_back', backGableGeo, matPlaster));
    backGable.position.set(0, 0, -0.950);
    animGroup.add(backGable);
    backGableGeo.dispose();

    // Exposed timber truss rafters on the mating faces (inset strictly inside +-0.994m)
    makeStrutBetween('truss_rafter_left', [-0.946, L.roofH - 0.04, -0.94], [-0.946, L.eaveY - 0.01, 0.90], 0.044, matWoodDark, { parent: animGroup });
    makeStrutBetween('truss_kingpost_left', [-0.946, L.plateH, -0.52], [-0.946, L.roofH - 0.28, -0.52], 0.036, matWood, { parent: animGroup });
    makeStrutBetween('truss_rafter_back', [-0.90, L.roofH - 0.04, -0.946], [0.90, L.eaveY - 0.01, -0.946], 0.044, matWoodDark, { parent: animGroup });
    makeStrutBetween('truss_kingpost_back', [-0.52, L.plateH, -0.946], [-0.52, L.roofH - 0.28, -0.946], 0.036, matWood, { parent: animGroup });
    makeStrutBetween('hip_rafter_core', [-0.92, L.roofH - 0.05, -0.92], [0.90, L.eaveY - 0.02, 0.90], 0.052, matWoodDark, { parent: animGroup });

    // 3. Solid Sloped Roof Sheathing Decks (Zero Light Leaks Between Tiles)
    const deckLen = L.slopeLen - 0.04;
    const deckMidY = (L.roofH + L.eaveY) * 0.5 - 0.025;
    const deckTiltX = -(Math.PI * 0.5 - L.pitchRad);

    const deckFrontGeo = makeBeveledExtrude(
        [[-0.986, deckLen * 0.5], [-0.986, -deckLen * 0.5], [0.986, -deckLen * 0.5]],
        0.046, 0.005, { axis: 'z', cornerRadius: 0.006 }
    );
    const deckFront = markNamedPart(makeMesh('roof_deck_front', deckFrontGeo, matWoodDark));
    deckFront.position.set(0, deckMidY, 0);
    deckFront.rotation.x = deckTiltX;
    animGroup.add(deckFront);
    deckFrontGeo.dispose();

    const deckRightWrap = makeGroup('roof_deck_right_wrap');
    deckRightWrap.rotation.y = Math.PI * 0.5;
    const deckRightGeo = makeBeveledExtrude(
        [[0.986, deckLen * 0.5], [0.986, -deckLen * 0.5], [-0.986, -deckLen * 0.5]],
        0.046, 0.005, { axis: 'z', cornerRadius: 0.006 }
    );
    const deckRight = markNamedPart(makeMesh('roof_deck_right', deckRightGeo, matWoodDark));
    deckRight.position.set(0, deckMidY, 0);
    deckRight.rotation.x = deckTiltX;
    deckRightWrap.add(deckRight);
    animGroup.add(deckRightWrap);
    deckRightGeo.dispose();

    // 4. Layered Sculpted Shingle Roof Tile Courses (Front +Z & Right +X Slopes)
    const tileCourseLen = (L.slopeLen / L.tileRows) * 1.12;
    const tileThick = 0.042;
    let tileIdx = 0;

    for (let r = 0; r < L.tileRows; r++) {
        const tCenter = (r + 0.5) / L.tileRows;
        const tBot = (r + 1) / L.tileRows;
        const spanEnd = Math.min(0.955, -0.98 + tBot * 1.96 - 0.055);
        const spanStart = -0.975;
        const spanLen = Math.max(0.22, spanEnd - spanStart);
        const count = Math.max(1, Math.round(spanLen / 0.31));
        const tileW = (spanLen / count) * 0.93;

        const rowTileGeo = makeRoundedBox(tileW, tileThick, tileCourseLen, 0.014, 1, 2.2);
        const yRow = L.roofH - tCenter * L.rise + 0.024;
        const slopePos = -0.96 + tCenter * 1.92;

        for (let c = 0; c < count; c++) {
            const along = spanStart + (c + 0.5) * (spanLen / count);
            const useAltF = ((r + c) % 3 === 1) || (rand() > 0.72);
            const tiltJitterF = (rand() - 0.5) * 0.045;
            const tileF = makeMesh(`roof_tile_f_${++tileIdx}`, rowTileGeo, useAltF ? matTileAlt : matTile);
            tileF.position.set(along, yRow + (rand() - 0.5) * 0.004, slopePos);
            tileF.rotation.set(L.pitchRad - 0.045 + tiltJitterF, 0, (rand() - 0.5) * 0.025);
            animGroup.add(tileF);

            const useAltR = ((r + c) % 3 === 2) || (rand() > 0.72);
            const tiltJitterR = (rand() - 0.5) * 0.045;
            const tileR = makeMesh(`roof_tile_r_${++tileIdx}`, rowTileGeo, useAltR ? matTileAlt : matTile);
            tileR.rotation.order = 'YXZ';
            tileR.position.set(slopePos, yRow + (rand() - 0.5) * 0.004, along);
            tileR.rotation.set(L.pitchRad - 0.045 + tiltJitterR, Math.PI * 0.5, (rand() - 0.5) * 0.025);
            animGroup.add(tileR);
        }
        rowTileGeo.dispose();
    }

    // 5. Diagonal Hip Ridge Cap Tiles, Apex Crest & Eave Corner Finial
    const hipCapCount = L.tileRows + 1;
    const hipCapLen = (L.hipLen / hipCapCount) * 1.15;
    const hipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.082, hipCapLen, 0.028, 1, 2.2));
    for (let i = 0; i < hipCapCount; i++) {
        const u = (i + 0.5) / hipCapCount;
        const xz = -0.90 + u * 1.80;
        const yCap = L.roofH - u * L.rise + 0.056;
        const cap = markNamedPart(makeMesh(`hip_ridge_cap_${i + 1}`, hipCapGeo, matRidge));
        cap.rotation.order = 'YXZ';
        cap.position.set(xz, yCap, xz);
        cap.rotation.set(L.hipPitchRad - 0.03, Math.PI * 0.25, 0);
        animGroup.add(cap);
    }
    hipCapGeo.dispose();

    const apexCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.10, 0.24, 0.026, 1, 2.3));
    const apexCap = markNamedPart(makeMesh('roof_apex_cap', apexCapGeo, matRidge));
    apexCap.position.set(-0.87, L.roofH + 0.045, -0.87);
    animGroup.add(apexCap);
    apexCapGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.068, 0.0], [0.072, 0.03], [0.042, 0.065],
        [0.058, 0.11], [0.046, 0.16], [0.018, 0.21], [0, 0.235]
    ], 12);
    const cornerFinial = markNamedPart(makeMesh('hip_corner_finial', finialGeo, matBrass));
    cornerFinial.position.set(0.87, L.eaveY + 0.055, 0.87);
    animGroup.add(cornerFinial);
    finialGeo.dispose();

    // 6. Optional Metal Rain Gutter & Corner Collector Hopper
    if (hasGutter) {
        const gutterFront = markNamedPart(makeMesh('eave_gutter_front', makeRoundedBox(1.86, 0.062, 0.064, 0.016, 1, 2.4), matMetal));
        gutterFront.position.set(-0.04, L.eaveY - 0.018, 0.958);
        animGroup.add(gutterFront);

        const gutterRight = markNamedPart(makeMesh('eave_gutter_right', makeRoundedBox(0.064, 0.062, 1.86, 0.016, 1, 2.4), matMetal));
        gutterRight.position.set(0.958, L.eaveY - 0.018, -0.04);
        animGroup.add(gutterRight);

        const hopper = markNamedPart(makeMesh('gutter_corner_hopper', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.095, 0.11, 0.014, 1, 2.5)), matMetal));
        hopper.position.set(0.938, L.eaveY - 0.025, 0.938);
        animGroup.add(hopper);

        const strapGeo = makeRoundedBox(0.026, 0.074, 0.078, 0.005, 1, 2.5);
        for (const p of [-0.66, 0.0, 0.62]) {
            const sF = makeMesh(`gutter_strap_f_${Math.round((p + 1) * 10)}`, strapGeo, matBrass);
            sF.position.set(p, L.eaveY - 0.016, 0.956);
            const sR = makeMesh(`gutter_strap_r_${Math.round((p + 1) * 10)}`, strapGeo, matBrass);
            sR.rotation.y = Math.PI * 0.5;
            sR.position.set(0.956, L.eaveY - 0.016, p);
            animGroup.add(sF, sR);
        }
        strapGeo.dispose();
    }

    // 7. Structure Feature (Eave Lantern / Dormer Vent / Chimney Flue)
    if (roofFeature === 'eave_lantern') {
        const lanternGrp = makeGroup('eave_lantern_assembly');
        lanternGrp.position.set(0.84, 0.14, 0.84);
        const arm = makeMesh('lantern_bracket_arm', makeRoundedBox(0.036, 0.036, 0.16, 0.008, 1, 2.5), matMetal);
        arm.rotation.y = Math.PI * 0.25;
        arm.position.set(0.03, 0.05, 0.03);
        const capGeo = makeLatheProfile([[0, 0], [0.075, 0.0], [0.068, 0.025], [0.028, 0.065], [0, 0.08]], 8);
        const lCap = makeMesh('lantern_cap', capGeo, matBrass);
        lCap.position.set(0.06, -0.02, 0.06);
        const lCore = markNamedPart(makeMesh('lantern_glow_core', makeFaceted(new THREE.OctahedronGeometry(0.056, 0)), matGlow, false));
        lCore.position.set(0.06, -0.072, 0.06);
        const lBase = makeMesh('lantern_base', makeRoundedBox(0.095, 0.028, 0.095, 0.008, 1, 2.4), matMetal);
        lBase.position.set(0.06, -0.118, 0.06);
        lanternGrp.add(arm, lCap, lCore, lBase);
        animGroup.add(lanternGrp);
        capGeo.dispose();
    } else if (roofFeature === 'dormer_vent') {
        const dZ = 0.08;
        const dX = -0.44;
        const dBaseY = L.roofH - ((dZ + 1.0) * 0.5) * L.rise;
        const dormerGrp = makeGroup('roof_dormer_vent');
        dormerGrp.position.set(dX, dBaseY - 0.04, dZ);
        const dBody = markNamedPart(makeMesh('dormer_housing', makeRoundedBox(0.46, 0.38, 0.44, 0.014, 1, L.smooth), matPlaster));
        dBody.position.set(0, 0.16, 0);
        const dFrame = makeMesh('dormer_timber_frame', makeRoundedBox(0.48, 0.32, 0.06, 0.010, 1, L.smooth), matWoodDark);
        dFrame.position.set(0, 0.17, 0.21);
        const dGlow = makeMesh('dormer_window_glow', makeRoundedBox(0.30, 0.22, 0.03, 0.006, 1, 2.4), matGlow, false);
        dGlow.position.set(0, 0.17, 0.228);
        const dRoofL = makeMesh('dormer_roof_l', makeRoundedBox(0.32, 0.052, 0.54, 0.012, 1, 2.3), matRidge);
        dRoofL.position.set(-0.13, 0.40, 0.02);
        dRoofL.rotation.z = 0.56;
        const dRoofR = makeMesh('dormer_roof_r', makeRoundedBox(0.32, 0.052, 0.54, 0.012, 1, 2.3), matRidge);
        dRoofR.position.set(0.13, 0.40, 0.02);
        dRoofR.rotation.z = -0.56;
        dormerGrp.add(dBody, dFrame, dGlow, dRoofL, dRoofR);
        animGroup.add(dormerGrp);
    } else if (roofFeature === 'chimney_flue') {
        const cX = -0.22;
        const cZ = -0.52;
        const cBaseY = L.roofH - ((Math.max(cX, cZ) + 1.0) * 0.5) * L.rise;
        const chimGrp = makeGroup('roof_chimney_flue');
        chimGrp.position.set(cX, cBaseY - 0.10, cZ);
        const cShaft = markNamedPart(makeMesh('chimney_shaft', makeRoundedBox(0.36, 0.62, 0.36, 0.016, 1, L.smooth), matPlaster));
        cShaft.position.set(0, 0.30, 0);
        const cCrown = makeMesh('chimney_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.085, 0.44, 0.014, 1, 2.5)), matWoodDark);
        cCrown.position.set(0, 0.62, 0);
        const potGeo = makeLatheProfile([[0, 0], [0.105, 0], [0.092, 0.14], [0.112, 0.17], [0.095, 0.20], [0, 0.20]], 12);
        const cPot = makeMesh('chimney_flue_pot', potGeo, matRidge);
        cPot.position.set(0, 0.65, 0);
        const cEmber = makeMesh('chimney_ember_glow', makeFaceted(new THREE.OctahedronGeometry(0.055, 0)), matGlow, false);
        cEmber.position.set(0, 0.85, 0);
        chimGrp.add(cShaft, cCrown, cPot, cEmber);
        animGroup.add(chimGrp);
        potGeo.dispose();
    }

    // 8. Standard 2m Modular Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_roof'] });
    addSocket('roof_mount', animGroup, [-0.87, L.roofH + 0.10, -0.87], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(wallPlate, { name: 'col_roof_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_roof_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}