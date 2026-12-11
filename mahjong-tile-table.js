// Asset: mahjong_tile_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mahjong_tile_table',
    name: 'Mahjong Tile Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tabletop_game', 'openable_drawer', 'surface_placement'],
    sceneTags: ['mahjong', 'table', 'furniture', 'interior', 'parlor', 'boardgame', 'wood', 'vinyl_chibi'],
    region: ['east_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_jade', options: ['rosewood_jade', 'walnut_emerald', 'bamboo_royal'] },
        tableSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.10, step: 0.06 },
        tileLayout: { type: 'select', group: 'structure', default: 'active_game', options: ['active_game', 'stacked_walls', 'clean_felt'] },
        hasCornerTrays: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rosewood Active Match',
            values: { colorway: 'rosewood_jade', tableSpan: 0.96, tileLayout: 'active_game', hasCornerTrays: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bamboo Table',
            values: { colorway: 'bamboo_royal', tableSpan: 0.86, tileLayout: 'clean_felt', hasCornerTrays: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Parlor Open Drawers',
            values: { colorway: 'walnut_emerald', tableSpan: 1.10, tileLayout: 'stacked_walls', hasCornerTrays: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Parlor Session',
            values: { colorway: 'rosewood_jade', tableSpan: 1.02, tileLayout: 'active_game', hasCornerTrays: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Classic Stacked Walls',
            values: { colorway: 'bamboo_royal', tableSpan: 0.96, tileLayout: 'stacked_walls', hasCornerTrays: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carved_parlor_chair', 'lacquer_tea_side_table', 'jade_mahjong_tile_set', 'silk_parlor_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_jade', 'walnut_emerald', 'bamboo_royal'], 'rosewood_jade');
    const tableSpan = clamp(options.tableSpan, 0.86, 1.10, 0.96);
    const tileLayout = pick(options.tileLayout, ['active_game', 'stacked_walls', 'clean_felt'], 'active_game');
    const hasCornerTrays = options.hasCornerTrays !== undefined ? Boolean(options.hasCornerTrays) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, tableSpan, tileLayout, hasCornerTrays, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rosewood_jade: {
            wood: '#6B2F23', woodDark: '#481E16', felt: '#2B7A54', brass: '#D4A24C',
            ivory: '#F7F1E1', tileBack: '#2E7D52', ceramic: '#F2EDE2', tea: '#B86B24',
            chipA: '#C93B4B', chipB: '#2F6FD6', glow: '#FF9E2C'
        },
        walnut_emerald: {
            wood: '#7A4F2B', woodDark: '#52331A', felt: '#1F6B4E', brass: '#D8A84E',
            ivory: '#FFF6E5', tileBack: '#2A5D8F', ceramic: '#E8F0EC', tea: '#A65E1E',
            chipA: '#D44B3E', chipB: '#E2A83B', glow: '#00E5FF'
        },
        bamboo_royal: {
            wood: '#B88644', woodDark: '#855C28', felt: '#274B7A', brass: '#C49444',
            ivory: '#F9F4E8', tileBack: '#B83B3B', ceramic: '#F5EFE4', tea: '#9C5A20',
            chipA: '#3B8C5A', chipB: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_jade;

    const L = strictLayout({
        S,
        tableW: tableSpan * S,
        tableH: 0.76 * S,
        topH: 0.072 * S,
        rimW: 0.088 * S,
        wellDepth: 0.032 * S,
        wellW: (tableSpan - 0.176) * S,
        wellFloorY: (0.76 - 0.032) * S,
        feltThick: 0.010 * S,
        apronH: 0.118 * S,
        apronInset: 0.072 * S,
        legH: (0.76 - 0.068) * S,
        legInset: 0.095 * S,
        stretcherY: 0.165 * S,
        drawerW: 0.34 * S,
        drawerH: 0.082 * S,
        drawerD: 0.24 * S,
        drawerStroke: 0.16 * S,
        rHub: 0.068 * S,
        rCup: 0.034 * S,
        tileW: 0.030 * S,
        tileH: 0.042 * S,
        tileD: 0.022 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_mahjong_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_mahjong_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFelt = makeMat('mat_mahjong_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_mahjong_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIvory = makeMat('mat_mahjong_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.34, metalness: 0.04, surfaceFinish: 'satin' });
    const matTileBack = makeMat('mat_mahjong_tile_back', 'secondary_trim', { color: pal.tileBack, roughness: 0.38, metalness: 0.04 });
    const matCeramic = makeMat('mat_mahjong_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy' });
    const matTea = makeMat('mat_mahjong_tea', 'glass_clear', { color: pal.tea, roughness: 0.10, metalness: 0.08 });
    const matChipA = makeMat('mat_mahjong_chip_a', 'secondary_trim', { color: pal.chipA, roughness: 0.42, metalness: 0.04 });
    const matChipB = makeMat('mat_mahjong_chip_b', 'secondary_trim', { color: pal.chipB, roughness: 0.42, metalness: 0.04 });
    const matGlow = makeMat('mat_mahjong_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const compassDecalMat = makeCanvasDecal('mat_wind_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1D252B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7F1E1';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', cx, cy - r * 0.64, w * 0.22);
        ctx.fillText('W', cx, cy + r * 0.64, w * 0.22);
        ctx.fillText('N', cx - r * 0.64, cy, w * 0.22);
        ctx.fillText('S', cx + r * 0.64, cy, w * 0.22);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.32, metalness: 0.18 });

    const tileFaceDecalMat = makeCanvasDecal('mat_tile_face_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.09, h * 0.09, w * 0.82, h * 0.82);
        ctx.fillStyle = '#2B7A54';
        const pts = [[0.34, 0.30], [0.66, 0.30], [0.50, 0.50], [0.34, 0.70], [0.66, 0.70]];
        for (const [px, py] of pts) {
            ctx.beginPath();
            ctx.arc(w * px, h * py, w * 0.10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#C93B4B';
            ctx.beginPath();
            ctx.arc(w * px, h * py, w * 0.045, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#2B7A54';
        }
    }, { width: 256, height: 320, transparent: false, roughness: 0.34, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_jade;
        if (matByName.mat_mahjong_wood) matByName.mat_mahjong_wood.color.set(p.wood);
        if (matByName.mat_mahjong_wood_dark) matByName.mat_mahjong_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mahjong_felt) matByName.mat_mahjong_felt.color.set(p.felt);
        if (matByName.mat_mahjong_brass) matByName.mat_mahjong_brass.color.set(p.brass);
        if (matByName.mat_mahjong_ivory) matByName.mat_mahjong_ivory.color.set(p.ivory);
        if (matByName.mat_mahjong_tile_back) matByName.mat_mahjong_tile_back.color.set(p.tileBack);
        if (matByName.mat_mahjong_ceramic) matByName.mat_mahjong_ceramic.color.set(p.ceramic);
        if (matByName.mat_mahjong_chip_a) matByName.mat_mahjong_chip_a.color.set(p.chipA);
        if (matByName.mat_mahjong_chip_b) matByName.mat_mahjong_chip_b.color.set(p.chipB);
        if (matByName.mat_mahjong_glow) {
            matByName.mat_mahjong_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_mahjong_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_mahjong_glow, p.glow, 1.55);
        }
    });

    // Primary Tabletop Rim with Recessed Playing Well
    const topRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topH, L.tableW, L.rimW, L.wellDepth, 0.012 * S, { upAxis: '+y' }));
    const tabletopMesh = markNamedPart(makeMesh('tabletop_frame', topRimGeo, matWood));
    tabletopMesh.position.set(0, L.tableH - L.topH * 0.5, 0);
    animGroup.add(tabletopMesh);

    const feltY = L.wellFloorY + L.feltThick * 0.5 + 0.001 * S;
    const feltMatMesh = markNamedPart(makeMesh('tabletop_felt_mat', makeRoundedBox(L.wellW - 0.010 * S, L.feltThick, L.wellW - 0.010 * S, 0.004 * S, 1, 2.5), matFelt));
    feltMatMesh.position.set(0, feltY, 0);
    animGroup.add(feltMatMesh);
    const playSurfaceY = feltY + L.feltThick * 0.5;

    // Brass Corner Brackets & Rivets on Tabletop Rim
    const bracketLong = 0.095 * S, bracketThick = 0.010 * S, bracketH = 0.014 * S;
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 6, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.tableW * 0.5 - 0.012 * S);
            const cz = sz * (L.tableW * 0.5 - 0.012 * S);
            const barX = makeMesh(`rim_bracket_x_${cTag}`, bakeConvexEdgeHighlight(makeRoundedBox(bracketLong, bracketH, bracketThick, 0.003 * S, 1, 2.5)), matBrass);
            barX.position.set(cx - sx * (bracketLong * 0.5 - 0.006 * S), L.tableH + 0.002 * S, cz);
            const barZ = makeMesh(`rim_bracket_z_${cTag}`, bakeConvexEdgeHighlight(makeRoundedBox(bracketThick, bracketH, bracketLong, 0.003 * S, 1, 2.5)), matBrass);
            barZ.position.set(cx, L.tableH + 0.002 * S, cz - sz * (bracketLong * 0.5 - 0.006 * S));
            const riv = makeMesh(`rim_rivet_${cTag}`, rivetGeo, matBrass, false);
            riv.position.set(cx - sx * 0.016 * S, L.tableH + 0.009 * S, cz - sz * 0.016 * S);
            animGroup.add(barX, barZ, riv);
        }
    }
    rivetGeo.dispose();

    // Central Wind-Compass & Electronic Dice Hub
    const hubBezelGeo = makeLatheProfile([
        [0, 0], [L.rHub, 0], [L.rHub, 0.009 * S], [L.rHub * 0.88, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const hubBezel = markNamedPart(makeMesh('center_wind_hub', hubBezelGeo, matBrass));
    hubBezel.position.set(0, playSurfaceY - 0.002 * S, 0);
    animGroup.add(hubBezel);
    hubBezelGeo.dispose();

    const hubRingGeo = makeLatheProfile([
        [L.rHub * 0.89, 0.008 * S], [L.rHub * 0.96, 0.008 * S], [L.rHub * 0.96, 0.013 * S], [L.rHub * 0.89, 0.013 * S], [L.rHub * 0.89, 0.008 * S]
    ], 16);
    const hubGlowRing = markNamedPart(makeMesh('center_hub_glow_ring', hubRingGeo, matGlow, false));
    hubGlowRing.position.set(0, playSurfaceY - 0.002 * S, 0);
    animGroup.add(hubGlowRing);
    hubRingGeo.dispose();

    const compassSize = L.rHub * 1.56;
    mountSurfaceDecal('center_wind_compass_decal', hubBezel, compassDecalMat, [compassSize, compassSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Under-Table Apron, Recessed Side Panels, Legs & Cross-Stretcher Frame
    const apronSpan = L.tableW - L.apronInset * 2;
    const apronY = L.tableH - L.topH - L.apronH * 0.5 + 0.010 * S;
    const apronCore = markNamedPart(makeMesh('table_apron_core', makeRoundedBox(apronSpan - 0.036 * S, L.apronH, apronSpan - 0.036 * S, 0.014 * S, 2, 2.5), matWoodDark));
    apronCore.position.set(0, apronY, 0);
    animGroup.add(apronCore);

    const cheekW = (apronSpan - L.drawerW - 0.05 * S) * 0.5;
    const sideConfigs = [
        { tag: 'f', rotY: 0, dx: 0, dz: 1 },
        { tag: 'b', rotY: Math.PI, dx: 0, dz: -1 },
        { tag: 'l', rotY: Math.PI * 0.5, dx: 1, dz: 0 },
        { tag: 'r', rotY: -Math.PI * 0.5, dx: -1, dz: 0 }
    ];
    for (const sc of sideConfigs) {
        const panelOff = apronSpan * 0.5 - 0.010 * S;
        for (const sgn of [-1, 1]) {
            const cName = `apron_panel_${sc.tag}_${sgn > 0 ? 'a' : 'b'}`;
            const cheek = makeMesh(cName, makeRecessedPanel(cheekW, L.apronH - 0.014 * S, 0.024 * S, 0.018 * S, 0.010 * S, 0.004 * S), matWood);
            const lateral = sgn * (L.drawerW * 0.5 + cheekW * 0.5 + 0.014 * S);
            cheek.rotation.y = sc.rotY;
            if (sc.dz !== 0) {
                cheek.position.set(lateral * sc.dz, apronY, sc.dz * panelOff);
            } else {
                cheek.position.set(sc.dx * panelOff, apronY, -lateral * sc.dx);
            }
            animGroup.add(cheek);
        }
    }

    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.055 * S], [0.028 * S, 0.16 * S],
        [0.032 * S, 0.42 * S], [0.042 * S, L.legH - 0.08 * S], [0.044 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.062 * S], [0.021 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const legOff = L.tableW * 0.5 - L.legInset;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legOff, lz = sz * legOff;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Diagonal Cross-Stretcher Frame & Brass Center Medallion
    makeStrutBetween('stretcher_diag_a', [-legOff, L.stretcherY, -legOff], [legOff, L.stretcherY, legOff], 0.016 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('stretcher_diag_b', [-legOff, L.stretcherY, legOff], [legOff, L.stretcherY, -legOff], 0.016 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
    const finialGeo = makeLatheProfile([
        [0, -0.022 * S], [0.038 * S, -0.014 * S], [0.046 * S, 0], [0.038 * S, 0.016 * S], [0.014 * S, 0.032 * S], [0, 0.038 * S]
    ], 12);
    const stretcherHub = markNamedPart(makeMesh('stretcher_center_finial', finialGeo, matBrass));
    stretcherHub.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcherHub);
    finialGeo.dispose();

    // 4 Articulated Sliding Chip & Tile Drawers (prismatic_slide)
    let drawerFrontOff = null;
    const chipGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.008 * S], [0, 0.008 * S]], 10);
    const drawerAnchorDist = apronSpan * 0.5 - 0.012 * S;
    const drawerDefs = [
        { tag: 'f', axis: 'z', dir: 1, pos: [0, apronY - 0.004 * S, drawerAnchorDist], rotY: 0, limits: { z: [0, L.drawerStroke] }, slidePos: [0, 0, openAmount * L.drawerStroke] },
        { tag: 'b', axis: 'z', dir: -1, pos: [0, apronY - 0.004 * S, -drawerAnchorDist], rotY: Math.PI, limits: { z: [-L.drawerStroke, 0] }, slidePos: [0, 0, -openAmount * L.drawerStroke] },
        { tag: 'l', axis: 'x', dir: 1, pos: [drawerAnchorDist, apronY - 0.004 * S, 0], rotY: Math.PI * 0.5, limits: { x: [0, L.drawerStroke] }, slidePos: [openAmount * L.drawerStroke, 0, 0] },
        { tag: 'r', axis: 'x', dir: -1, pos: [-drawerAnchorDist, apronY - 0.004 * S, 0], rotY: -Math.PI * 0.5, limits: { x: [-L.drawerStroke, 0] }, slidePos: [-openAmount * L.drawerStroke, 0, 0] }
    ];
    for (const dd of drawerDefs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${dd.tag}_pivot`, animGroup, dd.pos, {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: [dd.axis],
            limitsMeters: dd.limits, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${dd.tag}_offset`, { pos: dd.slidePos });
        const dAlign = makeOffsetGroup(dOff, `drawer_${dd.tag}_align`, { rot: [0, dd.rotY, 0] });
        if (dd.tag === 'f') drawerFrontOff = dOff;

        const boxMesh = markNamedPart(makeMesh(`drawer_${dd.tag}_box`, makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        boxMesh.position.set(0, 0, -L.drawerD * 0.5);
        const faceMesh = makeMesh(`drawer_${dd.tag}_face`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matWood);
        faceMesh.position.set(0, 0, 0.006 * S);
        const pullBack = makeMesh(`drawer_${dd.tag}_plate`, makeRoundedBox(0.095 * S, 0.026 * S, 0.006 * S, 0.003 * S, 1, 2.5), matBrass);
        pullBack.position.set(0, 0, 0.018 * S);
        const pullBar = makeMesh(`drawer_${dd.tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5)), matBrass);
        pullBar.position.set(0, 0, 0.028 * S);
        dAlign.add(boxMesh, faceMesh, pullBack, pullBar);

        // Scoring chips inside drawer cavity
        const chipStackA = makeMesh(`drawer_${dd.tag}_chips_a`, chipGeo, matChipA, false);
        chipStackA.position.set(-0.065 * S, -L.drawerH * 0.24, -0.075 * S);
        const chipStackB = makeMesh(`drawer_${dd.tag}_chips_b`, chipGeo, matChipB, false);
        chipStackB.position.set(0.065 * S, -L.drawerH * 0.24, -0.085 * S);
        dAlign.add(chipStackA, chipStackB);
    }
    chipGeo.dispose();

    // Optional Corner Tea Coasters & Asymmetric Porcelain Teacups
    if (hasCornerTrays) {
        const trayOff = L.tableW * 0.5 - L.rimW * 0.52;
        const coasterGeo = makeLatheProfile([
            [0, 0], [L.rCup * 1.38, 0], [L.rCup * 1.44, 0.006 * S], [L.rCup * 1.24, 0.009 * S], [0, 0.005 * S]
        ], 14);
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.68, 0], [L.rCup * 0.96, 0.032 * S], [L.rCup, 0.062 * S],
            [L.rCup * 0.86, 0.064 * S], [L.rCup * 0.78, 0.014 * S], [0, 0.012 * S]
        ], 14);
        const teaGeo = makeLatheProfile([[0, 0], [L.rCup * 0.84, 0], [L.rCup * 0.84, 0.005 * S], [0, 0.005 * S]], 12);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * trayOff, cz = sz * trayOff;
                const coaster = makeMesh(`corner_coaster_${cTag}`, coasterGeo, matBrass);
                coaster.position.set(cx, L.tableH - 0.001 * S, cz);
                animGroup.add(coaster);

                if (sx * sz > 0) {
                    const cup = markNamedPart(makeMesh(`parlor_teacup_${cTag}`, cupGeo, matCeramic));
                    cup.position.set(cx, L.tableH + 0.004 * S, cz);
                    const tea = makeMesh(`parlor_tea_${cTag}`, teaGeo, matTea, false);
                    tea.position.set(cx, L.tableH + 0.048 * S, cz);
                    animGroup.add(cup, tea);
                }
            }
        }
        coasterGeo.dispose();
        cupGeo.dispose();
        teaGeo.dispose();
    }

    // Mahjong Tiles, Wooden Racks & Dice (Controlled by tileLayout)
    if (tileLayout !== 'clean_felt') {
        const diceGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.020 * S, 0.004 * S, 1, 2.4);
        const dieA = markNamedPart(makeMesh('mahjong_die_a', diceGeo, matIvory));
        dieA.position.set(L.rHub * 1.55, playSurfaceY + 0.010 * S, L.rHub * 0.62);
        dieA.rotation.y = 0.42 + (rand() - 0.5) * 0.2;
        const dieB = makeMesh('mahjong_die_b', diceGeo, matIvory);
        dieB.position.set(L.rHub * 1.25, playSurfaceY + 0.010 * S, L.rHub * 1.18);
        dieB.rotation.y = -0.58 + (rand() - 0.5) * 0.2;
        animGroup.add(dieA, dieB);
        diceGeo.dispose();

        const tileFaceGeo = makeRoundedBox(L.tileW, L.tileH, L.tileD * 0.68, 0.003 * S, 1, 2.4);
        const tileBackGeo = makeRoundedBox(L.tileW - 0.001 * S, L.tileH - 0.001 * S, L.tileD * 0.38, 0.003 * S, 1, 2.4);

        if (tileLayout === 'active_game') {
            const rackDist = L.wellW * 0.5 - 0.056 * S;
            const rackLen = L.wellW * 0.64;
            const rackGeo = makeRoundedBox(rackLen, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5);
            const rackSides = [
                { tag: 'f', x: 0, z: rackDist, rotY: 0 },
                { tag: 'b', x: 0, z: -rackDist, rotY: Math.PI },
                { tag: 'l', x: rackDist, z: 0, rotY: Math.PI * 0.5 },
                { tag: 'r', x: -rackDist, z: 0, rotY: -Math.PI * 0.5 }
            ];
            for (const rs of rackSides) {
                const rack = markNamedPart(makeMesh(`tile_rack_${rs.tag}`, rackGeo, matWoodDark));
                rack.position.set(rs.x, playSurfaceY + 0.009 * S, rs.z);
                rack.rotation.y = rs.rotY;
                animGroup.add(rack);

                const tileCount = 5;
                const spacing = L.tileW * 1.14;
                for (let i = 0; i < tileCount; i++) {
                    const u = (i - (tileCount - 1) * 0.5) * spacing;
                    const tGroup = makeOffsetGroup(animGroup, `hand_tile_${rs.tag}_${i}`, {
                        rot: [0, rs.rotY + (rand() - 0.5) * 0.04, 0],
                        pos: [
                            rs.x + Math.cos(rs.rotY) * u,
                            playSurfaceY + 0.016 * S + L.tileH * 0.5,
                            rs.z - Math.sin(rs.rotY) * u
                        ]
                    });
                    const tFront = makeMesh(`hand_tile_${rs.tag}_${i}_front`, tileFaceGeo, matIvory);
                    tFront.position.set(0, 0, -L.tileD * 0.16);
                    const tBack = makeMesh(`hand_tile_${rs.tag}_${i}_back`, tileBackGeo, matTileBack);
                    tBack.position.set(0, 0, L.tileD * 0.32);
                    tGroup.add(tFront, tBack);
                }
            }
            rackGeo.dispose();

            // Central Discard Tiles with Painted Face Decals
            const discardCoords = [
                [-0.14, 0.14, 0.08], [-0.09, 0.15, -0.05], [-0.15, -0.12, 0.12],
                [0.14, -0.13, -0.09], [0.09, -0.15, 0.04], [-0.16, 0.02, -0.06]
            ];
            for (const [idx, [dx, dz, yaw]] of discardCoords.entries()) {
                const dMesh = makeMesh(`discard_tile_${idx}`, makeRoundedBox(L.tileW, L.tileD, L.tileH, 0.003 * S, 1, 2.4), matIvory);
                dMesh.position.set(dx * S, playSurfaceY + L.tileD * 0.5, dz * S);
                dMesh.rotation.y = yaw;
                animGroup.add(dMesh);
                mountSurfaceDecal(`discard_tile_decal_${idx}`, dMesh, tileFaceDecalMat, [L.tileW * 0.84, L.tileH * 0.84], {
                    face: '+y', surfaceOffset: 0.0025
                });
            }
        } else if (tileLayout === 'stacked_walls') {
            const wallDist = L.wellW * 0.28;
            const wallLen = L.wellW * 0.48;
            const wallBaseGeo = makeRoundedBox(wallLen, L.tileD * 1.1, L.tileH, 0.004 * S, 1, 2.5);
            const wallTopGeo = makeRoundedBox(wallLen - 0.004 * S, L.tileD * 0.85, L.tileH - 0.004 * S, 0.004 * S, 1, 2.5);
            const wallSides = [
                { tag: 'f', x: 0, z: wallDist, rotY: 0 },
                { tag: 'b', x: 0, z: -wallDist, rotY: Math.PI },
                { tag: 'l', x: wallDist, z: 0, rotY: Math.PI * 0.5 },
                { tag: 'r', x: -wallDist, z: 0, rotY: -Math.PI * 0.5 }
            ];
            for (const ws of wallSides) {
                const wBot = markNamedPart(makeMesh(`tile_wall_low_${ws.tag}`, wallBaseGeo, matIvory));
                wBot.position.set(ws.x, playSurfaceY + L.tileD * 0.55, ws.z);
                wBot.rotation.y = ws.rotY;
                const wTop = makeMesh(`tile_wall_top_${ws.tag}`, wallTopGeo, matTileBack);
                wTop.position.set(ws.x, playSurfaceY + L.tileD * 1.48, ws.z);
                wTop.rotation.y = ws.rotY;
                animGroup.add(wBot, wTop);
            }
            wallBaseGeo.dispose();
            wallTopGeo.dispose();
        }
        tileFaceGeo.dispose();
        tileBackGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, playSurfaceY + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerFrontOff) {
        addSocket('interior_socket', drawerFrontOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    const cupOff = L.tableW * 0.5 - L.rimW * 0.52;
    addSocket('cup_slot_1', animGroup, [cupOff, L.tableH + 0.005 * S, -cupOff], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_2', animGroup, [-cupOff, L.tableH + 0.005 * S, cupOff], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(tabletopMesh, { name: 'col_mahjong_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(apronCore, { name: 'col_mahjong_apron', type: 'box', parentNode: animGroup, layer: 'prop' });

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