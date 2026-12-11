// Asset: checkerboard_floor_cube | Pack: platformer | OpenPoly3D V1.0 Recipe
// Modular 2.0m top-center checkerboard floor cube with recessed side bays, corner bumpers, and night accent strips.

export const meta = {
    id: 'checkerboard_floor_cube',
    name: 'Checkerboard Floor Cube',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'stackable_block'],
    sceneTags: ['platformer', 'checkerboard', 'floor', 'cube', 'modular', 'arcade', 'tile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcade_classic', options: ['arcade_classic', 'royal_marble', 'neon_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cubeHeight: { type: 'number', group: 'proportion', default: 2.0, min: 0.8, max: 2.0, step: 0.4 },
        tileGrid: { type: 'select', group: 'structure', default: '4x4', options: ['2x2', '4x4', '6x6'] },
        hasCornerBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcade 4x4 Cube', values: { colorway: 'arcade_classic', accentColor: '', cubeHeight: 2.0, tileGrid: '4x4', hasCornerBrackets: true, nightMode: false } },
        compact_min: { label: 'Low 2x2 Slab', values: { colorway: 'arcade_classic', accentColor: '', cubeHeight: 0.8, tileGrid: '2x2', hasCornerBrackets: false, nightMode: false } },
        grand_max: { label: 'High-Density 6x6 Cube', values: { colorway: 'royal_marble', accentColor: '', cubeHeight: 2.0, tileGrid: '6x6', hasCornerBrackets: true, nightMode: false } },
        night_or_state: { label: 'Neon Cyber Night', values: { colorway: 'neon_cyber', accentColor: '#FF3B6B', cubeHeight: 1.6, tileGrid: '4x4', hasCornerBrackets: true, nightMode: true } },
        alt_silhouette: { label: 'Royal 2x2 Pedestal', values: { colorway: 'royal_marble', accentColor: '#00E5FF', cubeHeight: 1.2, tileGrid: '2x2', hasCornerBrackets: true, nightMode: false } }
    },
    relatedAssets: ['platformer_bounce_pad', 'platformer_hazard_spike_block', 'platformer_moving_bridge_2m', 'platformer_goal_flagpole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcade_classic', 'royal_marble', 'neon_cyber'], 'arcade_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cubeHeight = clamp(options.cubeHeight, 0.8, 2.0, 2.0);
    const tileGrid = pick(options.tileGrid, ['2x2', '4x4', '6x6'], '4x4');
    const hasCornerBrackets = options.hasCornerBrackets !== undefined ? Boolean(options.hasCornerBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cubeHeight, tileGrid, hasCornerBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        arcade_classic: {
            tileLight: '#FFF6E5',
            tileDark: '#2E333B',
            core: '#525964',
            trim: '#3A414A',
            metal: '#D4A24C',
            glow: '#FF9E2C'
        },
        royal_marble: {
            tileLight: '#F5EFE6',
            tileDark: '#2F6FD6',
            core: '#68717E',
            trim: '#4A515E',
            metal: '#D4A24C',
            glow: '#00E5FF'
        },
        neon_cyber: {
            tileLight: '#DDE6F2',
            tileDark: '#232832',
            core: '#323842',
            trim: '#262C35',
            metal: '#B8C4D0',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcade_classic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const gridN = tileGrid === '2x2' ? 2 : (tileGrid === '6x6' ? 6 : 4);
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

    const tileH = 0.036;
    const collarH = 0.14;
    const plinthH = 0.16;
    const midH = cubeHeight - tileH - collarH - plinthH;
    const midCenterY = -tileH - collarH - midH * 0.5;
    const panelH = midH - 0.068;
    const panelCenterY = midCenterY - 0.014;

    const L = strictLayout({
        cubeW: 2.0,
        cubeD: 2.0,
        cubeH: cubeHeight,
        tileH,
        collarH,
        plinthH,
        midH,
        midCenterY,
        midCoreW: 1.88,
        postPos: 0.905,
        postW: 0.17,
        panelSpan: 1.624,
        panelH,
        panelD: 0.048,
        panelCenterY,
        glowY: -tileH - collarH - 0.014,
        gridN,
        tileMargin: 0.014,
        tileGap: 0.014
    });

    const aoRange = [-L.cubeH, 0];
    const matTileLight = makeMat('mat_checker_light', 'primary_surface', {
        color: pal.tileLight, roughness: 0.28, metalness: 0.04, aoYRange: aoRange
    });
    const matTileDark = makeMat('mat_checker_dark', 'primary_surface', {
        color: pal.tileDark, roughness: 0.46, metalness: 0.05, aoYRange: aoRange
    });
    const matCore = makeMat('mat_checker_core', 'stone_mineral', {
        color: pal.core, roughness: 0.88, metalness: 0.02, aoYRange: aoRange,
        microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone'
    });
    const matTrim = makeMat('mat_checker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, aoYRange: aoRange
    });
    const matMetal = makeMat('mat_checker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoYRange: aoRange
    });
    const matGlow = makeMat('mat_checker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_checker_badge', (ctx, w, h) => {
        ctx.fillStyle = '#232832';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const sq = 22;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 2; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? pal.tileLight : glowHex;
                ctx.fillRect(24 + c * sq, h * 0.5 - sq + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHK-2M', 82, h * 0.5 + 2, w - 102);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcade_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_checker_light) matByName.mat_checker_light.color.set(p.tileLight);
        if (matByName.mat_checker_dark) matByName.mat_checker_dark.color.set(p.tileDark);
        if (matByName.mat_checker_core) matByName.mat_checker_core.color.set(p.core);
        if (matByName.mat_checker_trim) matByName.mat_checker_trim.color.set(p.trim);
        if (matByName.mat_checker_metal) matByName.mat_checker_metal.color.set(p.metal);
        if (matByName.mat_checker_glow) {
            matByName.mat_checker_glow.color.set(g);
            setDayEmissive(matByName.mat_checker_glow, g, 0.25);
            setNightEmissive(matByName.mat_checker_glow, g, 1.50);
        }
    });

    // Primary 2.000m grid-locked structural chassis (top collar + bottom plinth + inset core)
    const topCollar = markNamedPart(makeMesh(
        'cube_top_collar',
        makeRoundedBox(L.cubeW, L.collarH, L.cubeD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    topCollar.position.set(0, -L.tileH - L.collarH * 0.5, 0);
    animGroup.add(topCollar);

    const basePlinth = markNamedPart(makeMesh(
        'cube_base_plinth',
        makeRoundedBox(L.cubeW, L.plinthH, L.cubeD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    basePlinth.position.set(0, -L.cubeH + L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const midCore = markNamedPart(makeMesh(
        'cube_mid_core',
        makeRoundedBox(L.midCoreW, L.midH + 0.02, L.midCoreW, 0.014, 1, smoothVal),
        matCore
    ));
    midCore.position.set(0, L.midCenterY, 0);
    animGroup.add(midCore);

    // Top checkerboard walking surface (y = 0.000)
    const activeSpan = L.cubeW - L.tileMargin * 2;
    const tileW = (activeSpan - (L.gridN - 1) * L.tileGap) / L.gridN;
    const tileFullH = L.tileH + 0.008;
    const tileRadius = Math.min(0.014, tileW * 0.08);
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, tileFullH, tileW, tileRadius, 1, smoothVal));
    const startCoord = -activeSpan * 0.5 + tileW * 0.5;
    const stepCoord = tileW + L.tileGap;
    for (let r = 0; r < L.gridN; r++) {
        for (let c = 0; c < L.gridN; c++) {
            const isLight = (r + c) % 2 === 0;
            const tile = makeMesh(`top_tile_${r}_${c}`, tileGeo, isLight ? matTileLight : matTileDark);
            tile.position.set(startCoord + c * stepCoord, -tileFullH * 0.5, startCoord + r * stepCoord);
            animGroup.add(tile);
        }
    }
    tileGeo.dispose();

    // 4 Corner pilaster posts (strictly inside |x|, |z| <= 0.990m)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.midH + 0.016, L.postW, 0.016, 1, smoothVal));
    const cornerSigns = [[-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']];
    for (const [sx, sz, tag] of cornerSigns) {
        const post = markNamedPart(makeMesh(`cube_corner_post_${tag}`, postGeo, matTrim));
        post.position.set(sx * L.postPos, L.midCenterY, sz * L.postPos);
        animGroup.add(post);
    }
    postGeo.dispose();

    // 4 Recessed side bays + diagonal checkerboard relief inlays + perimeter glow strips
    const sideConfigs = [
        { tag: 'f', axis: 'z', sgn: 1, upAxis: '+z' },
        { tag: 'b', axis: 'z', sgn: -1, upAxis: '-z' },
        { tag: 'l', axis: 'x', sgn: 1, upAxis: '+x' },
        { tag: 'r', axis: 'x', sgn: -1, upAxis: '-x' }
    ];
    const inlaySpan = L.panelSpan * 0.34;
    const inlayH = Math.max(0.11, L.panelH * 0.34);
    const inlayThick = 0.018;
    const inlayGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(inlaySpan, inlayH, inlayThick, 0.008, 1, smoothVal));
    const inlayGeoX = bakeConvexEdgeHighlight(makeRoundedBox(inlayThick, inlayH, inlaySpan, 0.008, 1, smoothVal));
    const glowGeoZ = makeRoundedBox(L.panelSpan - 0.04, 0.020, 0.022, 0.005, 1, 2.4);
    const glowGeoX = makeRoundedBox(0.022, 0.020, L.panelSpan - 0.04, 0.005, 1, 2.4);

    for (const cfg of sideConfigs) {
        const isZ = cfg.axis === 'z';
        const panelGeo = isZ
            ? makeRecessedPanel(L.panelSpan, L.panelH, L.panelD, 0.068, 0.024, 0.008, { upAxis: cfg.upAxis })
            : makeRecessedPanel(L.panelD, L.panelH, L.panelSpan, 0.068, 0.024, 0.008, { upAxis: cfg.upAxis });
        const panel = markNamedPart(makeMesh(`cube_side_panel_${cfg.tag}`, panelGeo, matCore));
        const facePos = cfg.sgn * (L.midCoreW * 0.5 + L.panelD * 0.5 - 0.008);
        panel.position.set(isZ ? 0 : facePos, L.panelCenterY, isZ ? facePos : 0);
        animGroup.add(panel);
        panelGeo.dispose();

        // Diagonal checkerboard relief inlays seated inside the recessed bay
        const inlayPosNormal = cfg.sgn * (L.midCoreW * 0.5 + 0.019);
        const offsetHoriz = L.panelSpan * 0.22;
        const offsetVert = L.panelH * 0.19;
        for (const [idx, hSgn, vSgn, useLight] of [[1, -1, 1, true], [2, 1, -1, false]]) {
            const inlay = makeMesh(
                `side_inlay_${cfg.tag}_${idx}`,
                isZ ? inlayGeoZ : inlayGeoX,
                useLight ? matTileLight : matTileDark
            );
            inlay.position.set(
                isZ ? hSgn * offsetHoriz : inlayPosNormal,
                L.panelCenterY + vSgn * offsetVert,
                isZ ? inlayPosNormal : hSgn * offsetHoriz
            );
            animGroup.add(inlay);
        }

        // Perimeter accent glow strip tucked cleanly under top collar
        const glow = makeMesh(`cube_glow_strip_${cfg.tag}`, isZ ? glowGeoZ : glowGeoX, matGlow, false);
        const glowNormal = cfg.sgn * (L.midCoreW * 0.5 + 0.008);
        glow.position.set(isZ ? 0 : glowNormal, L.glowY, isZ ? glowNormal : 0);
        animGroup.add(glow);
    }
    inlayGeoZ.dispose();
    inlayGeoX.dispose();
    glowGeoZ.dispose();
    glowGeoX.dispose();

    // Front center nameplate + canvas badge decal
    const frontPlate = markNamedPart(makeMesh(
        'cube_front_nameplate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.13, 0.020, 0.006, 1, 2.5)),
        matTrim
    ));
    frontPlate.position.set(0, L.panelCenterY, L.midCoreW * 0.5 + 0.020);
    animGroup.add(frontPlate);
    mountSurfaceDecal('cube_front_badge', frontPlate, matBadge, [0.24, 0.105], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Optional chunky metal corner bumper brackets + rivets
    if (hasCornerBrackets) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.188, 0.072, 0.188, 0.012, 1, smoothVal));
        const rivetGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.014, 8);
        const topBracketY = -L.tileH - L.collarH - 0.052;
        const botBracketY = -L.cubeH + L.plinthH + 0.052;
        for (const [sx, sz, tag] of cornerSigns) {
            const bTop = makeMesh(`corner_bracket_top_${tag}`, bracketGeo, matMetal);
            bTop.position.set(sx * 0.898, topBracketY, sz * 0.898);
            const bBot = makeMesh(`corner_bracket_bot_${tag}`, bracketGeo, matMetal);
            bBot.position.set(sx * 0.898, botBracketY, sz * 0.898);

            const rTop = makeMesh(`corner_rivet_top_${tag}`, rivetGeo, matMetal);
            rTop.rotation.x = Math.PI * 0.5;
            rTop.position.set(sx * 0.898, topBracketY, sz * 0.990);

            const rBot = makeMesh(`corner_rivet_bot_${tag}`, rivetGeo, matMetal);
            rBot.rotation.x = Math.PI * 0.5;
            rBot.position.set(sx * 0.898, botBracketY, sz * 0.990);

            animGroup.add(bTop, bBot, rTop, rBot);
        }
        bracketGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_floor_cube', type: 'box', parentNode: animGroup, layer: 'terrain' });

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