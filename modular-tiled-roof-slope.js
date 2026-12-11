// Asset: modular_tiled_roof_slope | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular tiled roof slope with overlapping barrel shingles, timber rafters, gutter, and optional dormer lantern.
// Strict x in [-1.000, +1.000] flat-X mating faces, shared aoYRange, and OBB pitched roof collider.

export const meta = {
    id: 'modular_tiled_roof_slope',
    name: 'Modular Tiled Roof Slope',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'pitched_canopy'],
    sceneTags: ['modular', 'roof', 'tiled', 'slope', 'building', 'village', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cottage', options: ['terracotta_cottage', 'slate_manor', 'verdigris_estate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitchHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.2 },
        tileRows: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        eaveFeature: { type: 'select', group: 'structure', default: 'gutter_eave', options: ['bare_eave', 'gutter_eave', 'dormer_lantern'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Terracotta Gutter Slope', values: { colorway: 'terracotta_cottage', accentColor: '', roofPitchHeight: 1.2, tileRows: 5, eaveFeature: 'gutter_eave', nightMode: false } },
        compact_min: { label: 'Low Bare Eave', values: { colorway: 'terracotta_cottage', accentColor: '', roofPitchHeight: 0.8, tileRows: 4, eaveFeature: 'bare_eave', nightMode: false } },
        grand_max: { label: 'Steep Slate Dormer', values: { colorway: 'slate_manor', accentColor: '', roofPitchHeight: 1.6, tileRows: 7, eaveFeature: 'dormer_lantern', nightMode: false } },
        night_or_state: { label: 'Warm Lantern Night', values: { colorway: 'terracotta_cottage', accentColor: '#FF9E2C', roofPitchHeight: 1.2, tileRows: 6, eaveFeature: 'dormer_lantern', nightMode: true } },
        alt_silhouette: { label: 'Verdigris Estate Dormer', values: { colorway: 'verdigris_estate', accentColor: '#D4A24C', roofPitchHeight: 1.4, tileRows: 5, eaveFeature: 'dormer_lantern', nightMode: false } }
    },
    relatedAssets: ['modular_timber_wall', 'modular_roof_corner', 'modular_roof_ridge_cap', 'modular_stone_chimney'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cottage', 'slate_manor', 'verdigris_estate'], 'terracotta_cottage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitchHeight = clamp(options.roofPitchHeight, 0.8, 1.6, 1.2);
    const tileRows = clampInt(options.tileRows, 4, 7, 5);
    const eaveFeature = pick(options.eaveFeature, ['bare_eave', 'gutter_eave', 'dormer_lantern'], 'gutter_eave');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitchHeight, tileRows, eaveFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terracotta_cottage: {
            tile: '#C25A3C', tileAlt: '#A8472D', ridge: '#D16D4A',
            wood: '#8C5E36', woodDark: '#5B3A20', plaster: '#E8DCC6',
            metal: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        slate_manor: {
            tile: '#4E5B6B', tileAlt: '#3D4856', ridge: '#5F6E80',
            wood: '#6E4C30', woodDark: '#472E1B', plaster: '#D5CFC4',
            metal: '#2F3640', brass: '#C9A24B', glow: '#FFB14A'
        },
        verdigris_estate: {
            tile: '#4A8C7B', tileAlt: '#397365', ridge: '#5DA391',
            wood: '#7A5434', woodDark: '#4D331E', plaster: '#EFE7D6',
            metal: '#3B4A4A', brass: '#D4A24C', glow: '#FFE082'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cottage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const eaveH = 0.24;
    const zRear = -1.0;
    const zFront = 1.06;
    const dz = zFront - zRear;
    const slopeLen = Math.hypot(dz, roofPitchHeight);
    const slopeAngle = Math.atan2(roofPitchHeight, dz);
    const yRidge = eaveH + roofPitchHeight;
    const totalH = yRidge + 0.18;

    const L = strictLayout({
        roofW: 2.0,
        roofD: 2.0,
        eaveH,
        pitchH: roofPitchHeight,
        zRear,
        zFront,
        dz,
        slopeLen,
        slopeAngle,
        yRidge,
        totalH,
        deckThick: 0.08,
        midY: eaveH + roofPitchHeight * 0.5,
        midZ: (zRear + zFront) * 0.5,
        rearWallH: Math.max(0.6, yRidge - 0.06),
        rearWallD: 0.24,
        eavePlateD: 0.26,
        tileRows,
        hasGutter: eaveFeature !== 'bare_eave',
        hasDormer: eaveFeature === 'dormer_lantern',
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.totalH];
    const matTile = makeMat('mat_roof_tile', 'primary_surface', {
        color: pal.tile, roughness: 0.85, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', aoYRange: aoRange
    });
    const matTileAlt = makeMat('mat_roof_tile_alt', 'secondary_trim', {
        color: pal.tileAlt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', aoYRange: aoRange
    });
    const matRidge = makeMat('mat_roof_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.82, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', aoYRange: aoRange
    });
    const matWood = makeMat('mat_roof_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matWoodDark = makeMat('mat_roof_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: aoRange
    });
    const matPlaster = makeMat('mat_roof_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.89, metalness: 0.01,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matMetal = makeMat('mat_roof_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_roof_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_roof_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matGuildSeal = makeCanvasDecal('mat_roof_guild_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#5B3A20';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2DFB6';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.74, h * 0.52);
        ctx.lineTo(w * 0.64, h * 0.52);
        ctx.lineTo(w * 0.64, h * 0.72);
        ctx.lineTo(w * 0.36, h * 0.72);
        ctx.lineTo(w * 0.36, h * 0.52);
        ctx.lineTo(w * 0.26, h * 0.52);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cottage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile) matByName.mat_roof_tile.color.set(p.tile);
        if (matByName.mat_roof_tile_alt) matByName.mat_roof_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_roof_ridge) matByName.mat_roof_ridge.color.set(p.ridge);
        if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.wood);
        if (matByName.mat_roof_wood_dark) matByName.mat_roof_wood_dark.color.set(p.woodDark);
        if (matByName.mat_roof_plaster) matByName.mat_roof_plaster.color.set(p.plaster);
        if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.metal);
        if (matByName.mat_roof_brass) matByName.mat_roof_brass.color.set(p.brass);
        if (matByName.mat_roof_glow) {
            matByName.mat_roof_glow.color.set(g);
            setDayEmissive(matByName.mat_roof_glow, g, 0.22);
            setNightEmissive(matByName.mat_roof_glow, g, 1.45);
        }
    });

    // 1. Primary Structural Massing (flush flatAxes: ['x'] at x = ±1.000)
    const eavePlateGeo = makeRoundedBox(L.roofW, L.eaveH, L.eavePlateD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const eavePlate = markNamedPart(makeMesh('roof_eave_plate', eavePlateGeo, matWoodDark));
    eavePlate.position.set(0, L.eaveH * 0.5, 0.84);
    animGroup.add(eavePlate);
    eavePlateGeo.dispose();

    const rearWallGeo = makeRoundedBox(L.roofW, L.rearWallH, L.rearWallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const rearWall = markNamedPart(makeMesh('roof_rear_wall', rearWallGeo, matPlaster));
    rearWall.position.set(0, L.rearWallH * 0.5, -0.88);
    animGroup.add(rearWall);
    rearWallGeo.dispose();

    const rearSillGeo = makeRoundedBox(L.roofW, 0.14, L.rearWallD + 0.036, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const rearSill = makeMesh('rear_wall_sill', rearSillGeo, matWoodDark);
    rearSill.position.set(0, 0.07, -0.88);
    animGroup.add(rearSill);
    rearSillGeo.dispose();

    const rearHeaderGeo = makeRoundedBox(L.roofW, 0.12, L.rearWallD + 0.036, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const rearHeader = makeMesh('rear_wall_header', rearHeaderGeo, matWoodDark);
    rearHeader.position.set(0, L.rearWallH - 0.06, -0.88);
    animGroup.add(rearHeader);
    rearHeaderGeo.dispose();

    // Back-3/4 recessed timber-framed attic panel + cross-braces + builder seal
    const panelH = Math.max(0.32, L.rearWallH - 0.34);
    const rearPanelGeo = makeRecessedPanel(1.56, panelH, 0.06, 0.07, 0.036, 0.008, { face: '-z' });
    const rearPanel = markNamedPart(makeMesh('rear_attic_panel', rearPanelGeo, matWood));
    rearPanel.position.set(0, 0.14 + panelH * 0.5, -0.99);
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    makeStrutBetween('rear_brace_l', [-0.72, 0.18, -0.995], [-0.14, L.rearWallH - 0.14, -0.995], 0.032, matWoodDark, { embed: 0.015, parent: animGroup });
    makeStrutBetween('rear_brace_r', [0.72, 0.18, -0.995], [0.14, L.rearWallH - 0.14, -0.995], 0.032, matWoodDark, { embed: 0.015, parent: animGroup });

    mountSurfaceDecal('rear_guild_seal_decal', rearHeader, matGuildSeal, [0.11, 0.11], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Under-roof structural timber deck (tilted at L.slopeAngle)
    const slopeGroup = makeGroup('roof_slope_assembly');
    slopeGroup.position.set(0, L.midY, L.midZ);
    slopeGroup.rotation.set(L.slopeAngle, 0, 0);
    animGroup.add(slopeGroup);

    const deckGeo = makeRoundedBox(L.roofW, L.deckThick, L.slopeLen, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const underDeck = markNamedPart(makeMesh('roof_under_deck', deckGeo, matWood));
    underDeck.position.set(0, -L.deckThick * 0.5, 0);
    slopeGroup.add(underDeck);
    deckGeo.dispose();

    // Exposed rafters underneath the deck (strictly inboard of x = ±1.000)
    const rafterXs = [-0.74, -0.25, 0.25, 0.74];
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.12, L.slopeLen + 0.06, 0.010, 1, L.smoothness));
    for (let i = 0; i < rafterXs.length; i++) {
        const rafter = makeMesh(`roof_rafter_${i + 1}`, rafterGeo, matWoodDark);
        rafter.position.set(rafterXs[i], -L.deckThick - 0.05, 0.02);
        slopeGroup.add(rafter);
    }
    rafterGeo.dispose();

    // Horizontal purlins tying rafters together (flush flatAxes: ['x'])
    const purlinGeo = makeRoundedBox(L.roofW, 0.09, 0.11, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const [pi, pz] of [[1, -L.slopeLen * 0.26], [2, L.slopeLen * 0.24]]) {
        const purlin = makeMesh(`roof_purlin_${pi}`, purlinGeo, matWood);
        purlin.position.set(0, -L.deckThick - 0.11, pz);
        slopeGroup.add(purlin);
    }
    purlinGeo.dispose();

    // Front eave fascia board (flush flatAxes: ['x']) + corbels
    const fasciaGeo = makeRoundedBox(L.roofW, 0.15, 0.048, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const fascia = markNamedPart(makeMesh('roof_front_fascia', fasciaGeo, matWoodDark));
    fascia.position.set(0, -0.055, L.slopeLen * 0.5 + 0.018);
    slopeGroup.add(fascia);
    fasciaGeo.dispose();

    const corbelProfile = [[-0.08, 0.12], [0.14, 0.12], [0.14, 0.04], [0.02, -0.10], [-0.08, -0.10]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelProfile, 0.075, 0.008, { axis: 'x', cornerRadius: 0.012 }));
    for (const [ci, cx] of [[1, -0.74], [2, 0.0], [3, 0.74]]) {
        const corbel = makeMesh(`eave_corbel_${ci}`, corbelGeo, matWood);
        corbel.position.set(cx, L.eaveH - 0.06, 0.96);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 2. Overlapping Shingle Tile Courses + Sculpted Barrel Cover Tiles
    const rowStep = (L.slopeLen - 0.08) / L.tileRows;
    const courseBaseLen = rowStep * 1.14;
    const tileCols = 5;
    const colSpan = 1.96 / tileCols;
    const barrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.058, courseBaseLen * 0.98, 0.024, 2, 2.35));
    const courseBaseGeo = makeRoundedBox(L.roofW, 0.036, courseBaseLen, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });

    for (let r = 0; r < L.tileRows; r++) {
        const zCenter = -L.slopeLen * 0.5 + 0.06 + (r + 0.5) * rowStep;
        const yStep = 0.022 + (r % 2) * 0.006;
        const rowMat = r % 2 === 0 ? matTile : matTileAlt;

        const baseCourse = makeMesh(`tile_course_base_${r + 1}`, courseBaseGeo, rowMat);
        baseCourse.position.set(0, yStep, zCenter);
        baseCourse.rotation.x = -0.055;
        slopeGroup.add(baseCourse);

        for (let c = 0; c < tileCols; c++) {
            const bx = -0.98 + (c + 0.5) * colSpan;
            const jitterPitch = (rand() - 0.5) * 0.045;
            const jitterRoll = (rand() - 0.5) * 0.035;
            const useAlt = ((r + c) % 3 === 0);
            const barrel = makeMesh(`tile_barrel_${r + 1}_${c + 1}`, barrelGeo, useAlt ? matTileAlt : matTile);
            barrel.position.set(bx, yStep + 0.034, zCenter + 0.008);
            barrel.rotation.set(-0.06 + jitterPitch, 0, jitterRoll);
            slopeGroup.add(barrel);
        }
    }
    barrelGeo.dispose();
    courseBaseGeo.dispose();

    // Ridge coping beam (flush flatAxes: ['x']) + sculpted overlapping ridge tiles (inset |x| <= 0.96)
    const ridgeBeamGeo = makeRoundedBox(L.roofW, 0.11, 0.18, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', ridgeBeamGeo, matRidge));
    ridgeBeam.position.set(0, L.yRidge + 0.045, L.zRear + 0.08);
    animGroup.add(ridgeBeam);
    ridgeBeamGeo.dispose();

    const ridgeTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.082, 0.22, 0.026, 2, 2.3));
    for (let i = 0; i < 5; i++) {
        const rx = -0.78 + i * 0.39;
        const rt = makeMesh(`ridge_cap_tile_${i + 1}`, ridgeTileGeo, i % 2 === 0 ? matRidge : matTile);
        rt.position.set(rx, L.yRidge + 0.085, L.zRear + 0.08);
        rt.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(rt);
    }
    ridgeTileGeo.dispose();

    // 3. Optional Rain Gutter & Brackets (eaveFeature !== 'bare_eave')
    if (L.hasGutter) {
        const gutterZ = L.zFront + 0.085;
        const gutterY = L.eaveH - 0.045;

        const troughGeo = makeRoundedBox(L.roofW, 0.078, 0.105, 0.022, { segments: 2, smoothness: 2.35, flatAxes: ['x'] });
        const trough = markNamedPart(makeMesh('eave_gutter_trough', troughGeo, matMetal));
        trough.position.set(0, gutterY, gutterZ);
        animGroup.add(trough);
        troughGeo.dispose();

        const lipGeo = makeRoundedBox(L.roofW, 0.022, 0.024, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
        const lip = makeMesh('eave_gutter_lip', lipGeo, matBrass);
        lip.position.set(0, gutterY + 0.036, gutterZ + 0.046);
        animGroup.add(lip);
        lipGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.092, 0.13, 0.008, 1, 2.5));
        const rivetGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.018, 8);
        rivetGeo.rotateX(Math.PI * 0.5);
        for (const [bi, bx] of [[1, -0.74], [2, 0.0], [3, 0.74]]) {
            const br = makeMesh(`gutter_bracket_${bi}`, bracketGeo, matMetal);
            br.position.set(bx, gutterY - 0.008, gutterZ - 0.01);
            animGroup.add(br);

            const rv = makeMesh(`gutter_rivet_${bi}`, rivetGeo, matBrass);
            rv.position.set(bx, gutterY - 0.005, gutterZ + 0.056);
            animGroup.add(rv);
        }
        bracketGeo.dispose();
        rivetGeo.dispose();
    }

    // 4. Optional Miniature Pitched Dormer & Hanging Lantern (eaveFeature === 'dormer_lantern')
    if (L.hasDormer) {
        const dormerZ = L.midZ + 0.04;
        const dormerBaseY = L.midY + 0.02;
        const dormerGroup = makeGroup('roof_dormer_group');
        dormerGroup.position.set(0, dormerBaseY, dormerZ);
        animGroup.add(dormerGroup);

        const dW = 0.68;
        const dH = 0.56;
        const dD = 0.68;

        const dBodyGeo = makeRoundedBox(dW, dH, dD, 0.014, 1, L.smoothness);
        const dBody = markNamedPart(makeMesh('dormer_housing', dBodyGeo, matPlaster));
        dBody.position.set(0, dH * 0.34, -0.06);
        dormerGroup.add(dBody);
        dBodyGeo.dispose();

        const dFrameGeo = makeRecessedPanel(dW * 0.74, dH * 0.68, 0.09, 0.055, 0.055, 0.008, { face: '+z' });
        const dFrame = markNamedPart(makeMesh('dormer_window_frame', dFrameGeo, matWoodDark));
        dFrame.position.set(0, dH * 0.38, dD * 0.5 - 0.045);
        dormerGroup.add(dFrame);
        dFrameGeo.dispose();

        const dGlassGeo = makeRoundedBox(dW * 0.56, dH * 0.48, 0.024, 0.004, 1, 2.5);
        const dGlass = markNamedPart(makeMesh('dormer_window_glass', dGlassGeo, matGlow, false));
        dGlass.position.set(0, dH * 0.38, dD * 0.5 - 0.055);
        dormerGroup.add(dGlass);
        dGlassGeo.dispose();

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.028, dH * 0.52, 0.032, 0.004, 1, 2.5), matWood);
        mullionV.position.set(0, dH * 0.38, dD * 0.5 - 0.032);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(dW * 0.60, 0.028, 0.032, 0.004, 1, 2.5), matWood);
        mullionH.position.set(0, dH * 0.38, dD * 0.5 - 0.032);
        const dSill = makeMesh('dormer_window_sill', bakeConvexEdgeHighlight(makeRoundedBox(dW * 0.86, 0.052, 0.12, 0.010, 1, 2.5)), matWood);
        dSill.position.set(0, dH * 0.04, dD * 0.5 - 0.01);
        dormerGroup.add(mullionV, mullionH, dSill);

        // Mini pitched dormer gable roof
        const gablePts = [[-dW * 0.58, 0], [0, 0.32], [dW * 0.58, 0], [dW * 0.48, -0.05], [0, 0.22], [-dW * 0.48, -0.05]];
        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, dD + 0.16, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        const gableRoof = markNamedPart(makeMesh('dormer_gable_roof', gableGeo, matRidge));
        gableRoof.position.set(0, dH * 0.66, -0.02);
        dormerGroup.add(gableRoof);
        gableGeo.dispose();

        const gableFillPts = [[-dW * 0.46, 0], [0, 0.23], [dW * 0.46, 0]];
        const gableFillGeo = makeBeveledExtrude(gableFillPts, dD - 0.02, 0.008, { axis: 'z', cornerRadius: 0.008 });
        const gableFill = makeMesh('dormer_gable_tympanum', gableFillGeo, matPlaster);
        gableFill.position.set(0, dH * 0.62, -0.06);
        dormerGroup.add(gableFill);
        gableFillGeo.dispose();

        // Asymmetric hanging brass eave lantern mounted beside the dormer (+X side)
        const lanX = dW * 0.5 + 0.12;
        const lanY = dH * 0.52;
        const lanZ = dD * 0.5 - 0.04;
        makeStrutBetween('dormer_lantern_arm', [dW * 0.44, lanY + 0.04, lanZ], [lanX, lanY + 0.04, lanZ], 0.016, matMetal, { embed: 0.02, parent: dormerGroup });

        const capGeo = makeLatheProfile([[0, 0.08], [0.048, 0.045], [0.064, 0.0], [0, 0.0]], 8);
        const lanCap = makeMesh('dormer_lantern_cap', capGeo, matBrass);
        lanCap.position.set(lanX, lanY - 0.02, lanZ);
        dormerGroup.add(lanCap);
        capGeo.dispose();

        const lanCoreGeo = makeLatheProfile([[0, -0.055], [0.036, -0.042], [0.044, 0.0], [0.036, 0.042], [0, 0.055]], 8);
        const lanCore = markNamedPart(makeMesh('dormer_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanY - 0.075, lanZ);
        dormerGroup.add(lanCore);
        lanCoreGeo.dispose();

        const lanBaseGeo = makeLatheProfile([[0, -0.022], [0.038, 0.0], [0, 0.012]], 8);
        const lanBase = makeMesh('dormer_lantern_base', lanBaseGeo, matMetal);
        lanBase.position.set(lanX, lanY - 0.132, lanZ);
        dormerGroup.add(lanBase);
        lanBaseGeo.dispose();
    }

    // 5. Modular 2m Snap Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.yRidge + 0.09, L.zRear + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.midY + 0.02, L.midZ],
        halfExtents: [1.0, 0.12, L.slopeLen * 0.5],
        rot: [L.slopeAngle, 0, 0],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_support',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rearWallH * 0.5, -0.88],
        halfExtents: [1.0, L.rearWallH * 0.5, 0.14],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_eave_plate',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.eaveH * 0.5, 0.84],
        halfExtents: [1.0, L.eaveH * 0.5, 0.15],
        layer: 'architecture'
    });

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