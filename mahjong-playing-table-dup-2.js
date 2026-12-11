// Asset: mahjong_playing_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional 4-player hardwood Mahjong table with recessed jade felt playfield, 4 sliding chip drawers,
// center wind compass dice-well, turned legs with cross-stretcher, porcelain tea set, and modular tile setup.

export const meta = {
    id: 'mahjong_playing_table',
    name: 'Mahjong Playing Table',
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
        colorway: { type: 'select', group: 'style', default: 'rosewood_jade', options: ['rosewood_jade', 'teahouse_walnut', 'modern_parlor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.08, step: 0.06 },
        hasTileSetup: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.06 }
    },
    presets: {
        default_hero: {
            label: 'Rosewood & Jade Parlor',
            values: { colorway: 'rosewood_jade', accentColor: '', tableSpan: 0.96, hasTileSetup: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Empty Teahouse',
            values: { colorway: 'teahouse_walnut', accentColor: '', tableSpan: 0.86, hasTileSetup: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Modern Club Open',
            values: { colorway: 'modern_parlor', accentColor: '', tableSpan: 1.08, hasTileSetup: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Parlor Match',
            values: { colorway: 'rosewood_jade', accentColor: '#FF9E2C', tableSpan: 1.02, hasTileSetup: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Walnut Open Drawers',
            values: { colorway: 'teahouse_walnut', accentColor: '#00E5FF', tableSpan: 1.00, hasTileSetup: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['teahouse_stool_pair', 'carved_mahjong_tile_box', 'brass_parlor_pendant_lamp', 'porcelain_gongfu_tea_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_jade', 'teahouse_walnut', 'modern_parlor'], 'rosewood_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableSpan = clamp(options.tableSpan, 0.86, 1.08, 0.96);
    const hasTileSetup = options.hasTileSetup !== undefined ? Boolean(options.hasTileSetup) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, tableSpan, hasTileSetup, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rosewood_jade: {
            wood: '#6B2D26',
            woodDark: '#471C18',
            felt: '#246E52',
            brass: '#D4A24C',
            tileIvory: '#F7F1E1',
            tileBack: '#2C8A61',
            porcelain: '#F6F3EB',
            tea: '#B8641F',
            chipRed: '#C93B4B',
            chipBlue: '#2F6FD6',
            glow: '#FF9E2C'
        },
        teahouse_walnut: {
            wood: '#7A4F2B',
            woodDark: '#52331A',
            felt: '#2D7A54',
            brass: '#C99648',
            tileIvory: '#F5ECD7',
            tileBack: '#B86B2B',
            porcelain: '#EFE9DC',
            tea: '#A85818',
            chipRed: '#C43F3B',
            chipBlue: '#3A7D6C',
            glow: '#FFD56B'
        },
        modern_parlor: {
            wood: '#3A404D',
            woodDark: '#232730',
            felt: '#234B78',
            brass: '#B8C4D0',
            tileIvory: '#F8F9FA',
            tileBack: '#268C9B',
            porcelain: '#EEF2F6',
            tea: '#C2742B',
            chipRed: '#D94350',
            chipBlue: '#3D8AF7',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = tableSpan * S;
    const tableH = 0.76 * S;
    const rimThick = 0.068 * S;
    const rimBorder = 0.088 * S;
    const playRecess = 0.022 * S;
    const feltThick = 0.009 * S;
    const feltFloorY = tableH - playRecess;
    const feltTopY = feltFloorY + feltThick;
    const apronH = 0.112 * S;
    const apronY = tableH - rimThick - apronH * 0.5 + 0.008 * S;
    const legH = tableH - rimThick + 0.018 * S;
    const legOffset = tableW * 0.5 - 0.082 * S;
    const drawerW = clamp(tableSpan * 0.34, 0.28, 0.38, 0.32) * S;
    const drawerH = 0.082 * S;
    const drawerD = 0.22 * S;
    const drawerStroke = 0.155 * S;

    const L = strictLayout({
        S,
        tableW,
        tableH,
        rimThick,
        rimBorder,
        playRecess,
        playInnerW: tableW - rimBorder * 2,
        feltThick,
        feltFloorY,
        feltTopY,
        apronH,
        apronY,
        apronInset: tableW * 0.5 - 0.068 * S,
        legH,
        legOffset,
        stretcherY: 0.195 * S,
        drawerW,
        drawerH,
        drawerD,
        drawerStroke,
        rWell: 0.068 * S,
        rCoaster: 0.036 * S,
        rCup: 0.025 * S,
        rHub: 0.044 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_mahjong_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.70,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_mahjong_wood_dark', 'secondary_trim', {
        color: pal.woodDark,
        roughness: 0.66,
        metalness: 0.04,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matFelt = makeMat('mat_mahjong_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_mahjong_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTileIvory = makeMat('mat_mahjong_tile_ivory', 'primary_surface', {
        color: pal.tileIvory,
        roughness: 0.34,
        metalness: 0.04
    });
    const matTileBack = makeMat('mat_mahjong_tile_back', 'primary_surface', {
        color: pal.tileBack,
        roughness: 0.32,
        metalness: 0.05
    });
    const matPorcelain = makeMat('mat_mahjong_porcelain', 'primary_surface', {
        color: pal.porcelain,
        roughness: 0.16,
        metalness: 0.06
    });
    const matTea = makeMat('mat_mahjong_tea', 'secondary_trim', {
        color: pal.tea,
        roughness: 0.10,
        metalness: 0.12
    });
    const matChipRed = makeMat('mat_mahjong_chip_red', 'secondary_trim', {
        color: pal.chipRed,
        roughness: 0.38,
        metalness: 0.04
    });
    const matChipBlue = makeMat('mat_mahjong_chip_blue', 'secondary_trim', {
        color: pal.chipBlue,
        roughness: 0.38,
        metalness: 0.04
    });
    const matGlow = makeMat('mat_mahjong_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const compassDecalMat = makeCanvasDecal('mat_mahjong_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#193D30';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(212, 162, 76, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.42, cy);
        ctx.lineTo(cx + w * 0.42, cy);
        ctx.moveTo(cx, cy - h * 0.42);
        ctx.lineTo(cx, cy + h * 0.42);
        ctx.stroke();

        ctx.fillStyle = '#F7E7B4';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E', cx + w * 0.36, cy, 34);
        ctx.fillText('W', cx - w * 0.36, cy, 34);
        ctx.fillText('S', cx, cy + h * 0.36, 34);
        ctx.fillText('N', cx, cy - h * 0.36, 34);

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.12
    });

    const tileFaceDecalMat = makeCanvasDecal('mat_mahjong_tile_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#246E52';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#246E52';
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.68, w * 0.13, 0, Math.PI * 2);
        ctx.arc(w * 0.66, h * 0.68, w * 0.13, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F7F1E1';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        roughness: 0.34,
        metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mahjong_wood) matByName.mat_mahjong_wood.color.set(p.wood);
        if (matByName.mat_mahjong_wood_dark) matByName.mat_mahjong_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mahjong_felt) matByName.mat_mahjong_felt.color.set(p.felt);
        if (matByName.mat_mahjong_brass) matByName.mat_mahjong_brass.color.set(p.brass);
        if (matByName.mat_mahjong_tile_ivory) matByName.mat_mahjong_tile_ivory.color.set(p.tileIvory);
        if (matByName.mat_mahjong_tile_back) matByName.mat_mahjong_tile_back.color.set(p.tileBack);
        if (matByName.mat_mahjong_porcelain) matByName.mat_mahjong_porcelain.color.set(p.porcelain);
        if (matByName.mat_mahjong_tea) matByName.mat_mahjong_tea.color.set(p.tea);
        if (matByName.mat_mahjong_chip_red) matByName.mat_mahjong_chip_red.color.set(p.chipRed);
        if (matByName.mat_mahjong_chip_blue) matByName.mat_mahjong_chip_blue.color.set(p.chipBlue);
        if (matByName.mat_mahjong_glow) {
            matByName.mat_mahjong_glow.color.set(g);
            setDayEmissive(matByName.mat_mahjong_glow, g, 0.22);
            setNightEmissive(matByName.mat_mahjong_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Tabletop Rim & Recessed Felt Playfield ----
    const rimMesh = markNamedPart(makeMesh(
        'mahjong_tabletop_rim',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.rimThick, L.tableW, L.rimBorder, L.playRecess, 0.010 * S, { upAxis: '+y' })),
        matWood
    ));
    rimMesh.position.set(0, L.tableH - L.rimThick * 0.5, 0);
    animGroup.add(rimMesh);

    const feltMesh = markNamedPart(makeMesh(
        'mahjong_felt_surface',
        makeRoundedBox(L.playInnerW - 0.008 * S, L.feltThick, L.playInnerW - 0.008 * S, 0.003 * S, 1, 2.5),
        matFelt
    ));
    feltMesh.position.set(0, L.feltFloorY + L.feltThick * 0.5, 0);
    animGroup.add(feltMesh);

    const innerTrimW = L.playInnerW + 0.006 * S;
    const trimRailGeo = makeRoundedBox(innerTrimW, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tZ = makeMesh(`rim_brass_inlay_z_${sz > 0 ? 'f' : 'b'}`, trimRailGeo, matBrass);
        tZ.position.set(0, L.tableH + 0.002 * S, sz * (L.playInnerW * 0.5 + 0.006 * S));
        animGroup.add(tZ);
        const tX = makeMesh(`rim_brass_inlay_x_${sz > 0 ? 'l' : 'r'}`, trimRailGeo, matBrass);
        tX.rotation.y = Math.PI * 0.5;
        tX.position.set(sz * (L.playInnerW * 0.5 + 0.006 * S), L.tableH + 0.002 * S, 0);
        animGroup.add(tX);
    }
    trimRailGeo.dispose();

    // ---- 2. Center Compass Dice-Well & Night Accent Ring ----
    const wellBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rWell, 0],
        [L.rWell, 0.008 * S],
        [L.rWell * 0.90, 0.012 * S],
        [0, 0.012 * S]
    ], 20);
    const wellBase = markNamedPart(makeMesh('center_dice_well_bezel', wellBaseGeo, matBrass));
    wellBase.position.set(0, L.feltTopY - 0.002 * S, 0);
    animGroup.add(wellBase);
    wellBaseGeo.dispose();

    mountSurfaceDecal('center_compass_decal', wellBase, compassDecalMat, [L.rWell * 1.62, L.rWell * 1.62], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.003 * S
    });

    const glowRingGeo = new THREE.TorusGeometry(L.rWell * 0.94, 0.0045 * S, 8, 24);
    const glowRing = makeMesh('center_well_glow_ring', glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.feltTopY + 0.008 * S, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    // ---- 3. Apron Rails, Corner Brackets, Turned Legs & Lower Cross-Stretcher ----
    const apronSpan = L.tableW - 0.16 * S;
    const apronRailGeo = makeRoundedBox(apronSpan, L.apronH, 0.036 * S, 0.008 * S, 2, L.smoothness);
    const apronBeadGeo = makeRoundedBox(apronSpan + 0.012 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.5);
    const apronSides = [
        { tag: 's', pos: [0, L.apronY, L.apronInset], ry: 0 },
        { tag: 'n', pos: [0, L.apronY, -L.apronInset], ry: Math.PI },
        { tag: 'e', pos: [L.apronInset, L.apronY, 0], ry: Math.PI * 0.5 },
        { tag: 'w', pos: [-L.apronInset, L.apronY, 0], ry: -Math.PI * 0.5 }
    ];
    for (const side of apronSides) {
        const rail = markNamedPart(makeMesh(`table_apron_${side.tag}`, apronRailGeo, matWoodDark));
        rail.position.set(side.pos[0], side.pos[1], side.pos[2]);
        rail.rotation.y = side.ry;
        const bead = makeMesh(`table_apron_bead_${side.tag}`, apronBeadGeo, matWood);
        bead.position.set(side.pos[0], L.apronY - L.apronH * 0.5 + 0.004 * S, side.pos[2]);
        bead.rotation.y = side.ry;
        animGroup.add(rail, bead);
    }
    apronRailGeo.dispose();
    apronBeadGeo.dispose();

    const legGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.026 * S, 0.048 * S],
        [0.023 * S, 0.075 * S],
        [0.034 * S, 0.195 * S],
        [0.029 * S, 0.240 * S],
        [0.038 * S, L.legH - 0.12 * S],
        [0.044 * S, L.legH - 0.04 * S],
        [0.044 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.028 * S, 0.052 * S],
        [0.024 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 12);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.5));
    const coasterGeo = makeLatheProfile([
        [0, 0],
        [L.rCoaster, 0],
        [L.rCoaster, 0.010 * S],
        [L.rCoaster * 0.86, 0.010 * S],
        [L.rCoaster * 0.82, 0.004 * S],
        [0, 0.004 * S]
    ], 16);

    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rCup * 0.68, 0],
        [L.rCup * 0.82, 0.014 * S],
        [L.rCup, 0.042 * S],
        [L.rCup * 0.90, 0.046 * S],
        [L.rCup * 0.80, 0.014 * S],
        [0, 0.012 * S]
    ], 14);
    const teaGeo = makeLatheProfile([
        [0, 0],
        [L.rCup * 0.84, 0],
        [L.rCup * 0.84, 0.004 * S],
        [0, 0.004 * S]
    ], 12);

    const cornerCoords = [
        { sx: 1, sz: 1, tag: 'se', hasCup: true },
        { sx: -1, sz: -1, tag: 'nw', hasCup: true },
        { sx: -1, sz: 1, tag: 'sw', hasCup: false },
        { sx: 1, sz: -1, tag: 'ne', hasCup: false }
    ];
    for (const c of cornerCoords) {
        const lx = c.sx * L.legOffset;
        const lz = c.sz * L.legOffset;
        const leg = markNamedPart(makeMesh(`table_leg_${c.tag}`, legGeo, matWood));
        leg.position.set(lx, 0, lz);
        const fer = makeMesh(`table_ferrule_${c.tag}`, ferruleGeo, matBrass);
        fer.position.set(lx, 0, lz);
        animGroup.add(leg, fer);

        const cap = makeMesh(`rim_corner_bracket_${c.tag}`, cornerCapGeo, matBrass);
        cap.position.set(c.sx * (L.tableW * 0.5 - 0.044 * S), L.tableH - 0.001 * S, c.sz * (L.tableW * 0.5 - 0.044 * S));
        const coaster = makeMesh(`corner_coaster_${c.tag}`, coasterGeo, matWoodDark);
        coaster.position.set(c.sx * (L.tableW * 0.5 - 0.045 * S), L.tableH + 0.004 * S, c.sz * (L.tableW * 0.5 - 0.045 * S));
        animGroup.add(cap, coaster);

        if (c.hasCup) {
            const cupGroup = makeGroup(`teacup_set_${c.tag}`);
            cupGroup.position.set(c.sx * (L.tableW * 0.5 - 0.045 * S), L.tableH + 0.007 * S, c.sz * (L.tableW * 0.5 - 0.045 * S));
            const cup = makeMesh(`teacup_body_${c.tag}`, cupGeo, matPorcelain);
            const tea = makeMesh(`teacup_tea_${c.tag}`, teaGeo, matTea);
            tea.position.set(0, 0.032 * S, 0);
            cupGroup.add(cup, tea);
            animGroup.add(cupGroup);
        }

        makeStrutBetween(
            `table_stretcher_${c.tag}`,
            [lx, L.stretcherY, lz],
            [0, L.stretcherY, 0],
            0.015 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    cornerCapGeo.dispose();
    coasterGeo.dispose();
    cupGeo.dispose();
    teaGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, 0],
        [L.rHub, 0],
        [L.rHub * 1.08, 0.024 * S],
        [L.rHub * 0.88, 0.052 * S],
        [L.rHub * 0.42, 0.068 * S],
        [0, 0.072 * S]
    ], 14);
    const hub = markNamedPart(makeMesh('table_stretcher_hub', hubGeo, matWood));
    hub.position.set(0, L.stretcherY - 0.026 * S, 0);
    animGroup.add(hub);
    hubGeo.dispose();

    // ---- 4. Four Articulated Player Chip Drawers (prismatic_slide) ----
    const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.020 * S, 0.006 * S, 2, L.smoothness));
    const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5));
    const pullBarGeo = makeRoundedBox(0.062 * S, 0.011 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const chipStackGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.018 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 10);

    const drawerDefs = [
        { dir: 'south', pos: [0, L.apronY, L.apronInset + 0.012 * S], axis: 'z', sign: 1, ry: 0 },
        { dir: 'north', pos: [0, L.apronY, -(L.apronInset + 0.012 * S)], axis: 'z', sign: -1, ry: Math.PI },
        { dir: 'east', pos: [L.apronInset + 0.012 * S, L.apronY, 0], axis: 'x', sign: 1, ry: Math.PI * 0.5 },
        { dir: 'west', pos: [-(L.apronInset + 0.012 * S), L.apronY, 0], axis: 'x', sign: -1, ry: -Math.PI * 0.5 }
    ];
    let drawerSouthOff = null;

    for (const d of drawerDefs) {
        const limitsMeters = d.axis === 'z'
            ? { z: d.sign > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] }
            : { x: d.sign > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] };
        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${d.dir}_pivot`, animGroup, d.pos, {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: [d.axis],
            limitsMeters,
            defaultOpenRatio: openAmount
        }));
        const slideDist = openAmount * L.drawerStroke * d.sign;
        const slidePos = d.axis === 'z' ? [0, 0, slideDist] : [slideDist, 0, 0];
        const off = makeOffsetGroup(pivot, `drawer_${d.dir}_offset`, { pos: slidePos });
        if (d.dir === 'south') drawerSouthOff = off;

        const bodyWrap = makeGroup(`drawer_${d.dir}_orient`);
        bodyWrap.rotation.y = d.ry;

        const box = makeMesh(`drawer_box_${d.dir}`, drawerBoxGeo, matWood);
        box.position.set(0, 0, -L.drawerD * 0.5);
        const front = makeMesh(`drawer_front_${d.dir}`, drawerFrontGeo, matWood);
        front.position.set(0, 0, 0.008 * S);
        const plate = makeMesh(`drawer_pull_plate_${d.dir}`, pullPlateGeo, matBrass);
        plate.position.set(0, 0, 0.020 * S);
        const bar = makeMesh(`drawer_pull_bar_${d.dir}`, pullBarGeo, matBrass);
        bar.position.set(0, -0.002 * S, 0.028 * S);

        const chipR = makeMesh(`drawer_chips_red_${d.dir}`, chipStackGeo, matChipRed);
        chipR.position.set(-0.048 * S, -L.drawerH * 0.34, -L.drawerD * 0.42);
        const chipB = makeMesh(`drawer_chips_blue_${d.dir}`, chipStackGeo, matChipBlue);
        chipB.position.set(0.002 * S, -L.drawerH * 0.34, -L.drawerD * 0.48);
        const chipI = makeMesh(`drawer_chips_ivory_${d.dir}`, chipStackGeo, matTileIvory);
        chipI.position.set(0.052 * S, -L.drawerH * 0.34, -L.drawerD * 0.40);

        bodyWrap.add(box, front, plate, bar, chipR, chipB, chipI);
        off.add(bodyWrap);
    }
    drawerBoxGeo.dispose();
    drawerFrontGeo.dispose();
    pullPlateGeo.dispose();
    pullBarGeo.dispose();
    chipStackGeo.dispose();

    // ---- 5. Modular Mahjong Tile Setup (Walls, Player Racks, Hands, Discard River & Dice) ----
    if (hasTileSetup) {
        const rackLen = L.playInnerW * 0.56;
        const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackLen, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.5));
        const wallLen = L.playInnerW * 0.48;
        const wallBaseGeo = makeRoundedBox(wallLen, 0.026 * S, 0.022 * S, 0.004 * S, 1, 2.5);
        const wallCapGeo = makeRoundedBox(wallLen, 0.008 * S, 0.023 * S, 0.003 * S, 1, 2.5);
        const handRowGeo = makeRoundedBox(rackLen * 0.84, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5);
        const handBackGeo = makeRoundedBox(rackLen * 0.84, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.5);
        const singleTileGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.032 * S, 0.003 * S, 1, 2.5);
        const singleBackGeo = makeRoundedBox(0.024 * S, 0.005 * S, 0.032 * S, 0.002 * S, 1, 2.5);
        const dieGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.5);

        const seatAngles = [
            { tag: 's', ry: 0 },
            { tag: 'e', ry: Math.PI * 0.5 },
            { tag: 'n', ry: Math.PI },
            { tag: 'w', ry: -Math.PI * 0.5 }
        ];
        const rackZ = L.playInnerW * 0.42;
        const wallZ = L.playInnerW * 0.27;

        for (const seat of seatAngles) {
            const seatGroup = makeGroup(`mahjong_seat_setup_${seat.tag}`);
            seatGroup.position.set(0, L.feltTopY, 0);
            seatGroup.rotation.y = seat.ry;

            const rack = markNamedPart(makeMesh(`tile_rack_${seat.tag}`, rackGeo, matWood));
            rack.position.set(0, 0.008 * S, rackZ);

            const handIvory = makeMesh(`player_hand_ivory_${seat.tag}`, handRowGeo, matTileIvory);
            handIvory.position.set(0, 0.031 * S, rackZ - 0.002 * S);
            const handBack = makeMesh(`player_hand_back_${seat.tag}`, handBackGeo, matTileBack);
            handBack.position.set(0, 0.031 * S, rackZ - 0.011 * S);

            const wallIvory = makeMesh(`tile_wall_ivory_${seat.tag}`, wallBaseGeo, matTileIvory);
            wallIvory.position.set(0.012 * S, 0.013 * S, wallZ);
            wallIvory.rotation.y = (rand() - 0.5) * 0.04;
            const wallCap = makeMesh(`tile_wall_cap_${seat.tag}`, wallCapGeo, matTileBack);
            wallCap.position.set(0.012 * S, 0.028 * S, wallZ);
            wallCap.rotation.y = wallIvory.rotation.y;

            seatGroup.add(rack, handIvory, handBack, wallIvory, wallCap);
            animGroup.add(seatGroup);
        }

        const discardCoords = [
            [-0.088, 0.105], [-0.056, 0.108], [-0.022, 0.104], [0.095, -0.092],
            [0.062, -0.096], [-0.102, -0.045], [0.106, 0.036], [0.024, 0.106]
        ];
        for (const [idx, [dx, dz]] of discardCoords.entries()) {
            const tile = makeMesh(`discard_tile_${idx + 1}`, singleTileGeo, matTileIvory);
            tile.position.set(dx * S, L.feltTopY + 0.009 * S, dz * S);
            tile.rotation.y = (rand() - 0.5) * 0.24;
            const tBack = makeMesh(`discard_tile_back_${idx + 1}`, singleBackGeo, matTileBack);
            tBack.position.set(dx * S, L.feltTopY + 0.0025 * S, dz * S);
            tBack.rotation.y = tile.rotation.y;
            animGroup.add(tile, tBack);
            if (idx < 4) {
                mountSurfaceDecal(`discard_face_${idx + 1}`, tile, tileFaceDecalMat, [0.020 * S, 0.026 * S], {
                    face: '+y',
                    surfaceOffset: 0.002 * S
                });
            }
        }

        const dieA = makeMesh('mahjong_die_a', dieGeo, matTileIvory);
        dieA.position.set(-0.022 * S, L.feltTopY + 0.018 * S, 0.016 * S);
        dieA.rotation.y = 0.42;
        const dieB = makeMesh('mahjong_die_b', dieGeo, matTileIvory);
        dieB.position.set(0.024 * S, L.feltTopY + 0.018 * S, -0.014 * S);
        dieB.rotation.y = -0.58;
        animGroup.add(dieA, dieB);

        const windMarkerGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.022 * S, 0.012 * S],
            [0.018 * S, 0.016 * S],
            [0, 0.016 * S]
        ], 14);
        const windMarker = makeMesh('dealer_wind_marker', windMarkerGeo, matChipRed);
        windMarker.position.set(L.playInnerW * 0.34, L.feltTopY, L.playInnerW * 0.36);
        animGroup.add(windMarker);
        windMarkerGeo.dispose();

        rackGeo.dispose();
        wallBaseGeo.dispose();
        wallCapGeo.dispose();
        handRowGeo.dispose();
        handBackGeo.dispose();
        singleTileGeo.dispose();
        singleBackGeo.dispose();
        dieGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    if (drawerSouthOff) {
        addSocket('interior_socket', drawerSouthOff, [0, -0.012 * S, -L.drawerD * 0.46], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }
    addSocket('cup_slot_1', animGroup, [-(L.tableW * 0.5 - 0.045 * S), L.tableH + 0.008 * S, L.tableW * 0.5 - 0.045 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cup_slot_2', animGroup, [L.tableW * 0.5 - 0.045 * S, L.tableH + 0.008 * S, -(L.tableW * 0.5 - 0.045 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([rimMesh, feltMesh], {
        name: 'col_mahjong_tabletop',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    addAutoCollider(animGroup, {
        name: 'col_mahjong_table_bounds',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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