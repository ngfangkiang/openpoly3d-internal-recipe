// Asset: urban_diner_booth | Pack: interior | OpenPoly3D V1.0 Recipe
// Classic urban retro diner booth with twin tufted vinyl benches, chrome-rimmed Formica pedestal table,
// optional art-deco wainscoting sconce wall, and tabletop jukebox/condiment/coffee props.

export const meta = {
    id: 'urban_diner_booth',
    name: 'Urban Diner Booth',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_booth', 'dining_table', 'surface_placement'],
    sceneTags: ['diner', 'booth', 'furniture', 'urban', 'retro', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cherry_chrome', options: ['cherry_chrome', 'mint_cream', 'midnight_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.05, max: 1.55, step: 0.05 },
        hasTableProps: { type: 'boolean', group: 'structure', default: true },
        hasWallSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cherry Retro Diner', values: { colorway: 'cherry_chrome', accentColor: '', boothLength: 1.28, hasTableProps: true, hasWallSconce: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Seater Mint', values: { colorway: 'mint_cream', accentColor: '', boothLength: 1.05, hasTableProps: false, hasWallSconce: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Midnight Lounge', values: { colorway: 'midnight_amber', accentColor: '', boothLength: 1.55, hasTableProps: true, hasWallSconce: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Neon Booth', values: { colorway: 'cherry_chrome', accentColor: '#00E5FF', boothLength: 1.35, hasTableProps: true, hasWallSconce: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Island Diner Set', values: { colorway: 'mint_cream', accentColor: '#FF9E2C', boothLength: 1.20, hasTableProps: true, hasWallSconce: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_diner_counter_stool', 'vintage_neon_jukebox', 'chrome_espresso_bar', 'checkerboard_diner_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cherry_chrome', 'mint_cream', 'midnight_amber'], 'cherry_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothLength = clamp(options.boothLength, 1.05, 1.55, 1.28);
    const hasTableProps = options.hasTableProps !== undefined ? Boolean(options.hasTableProps) : true;
    const hasWallSconce = options.hasWallSconce !== undefined ? Boolean(options.hasWallSconce) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothLength, hasTableProps, hasWallSconce, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cherry_chrome: {
            vinyl: '#C93B4B', piping: '#FFF6E5', formica: '#F2ECE1',
            wood: '#7A4F2B', chrome: '#C8D2DC', baseDark: '#2E333B',
            ceramic: '#FFF6E5', glow: '#FF9E2C'
        },
        mint_cream: {
            vinyl: '#4CA892', piping: '#FFF8EB', formica: '#F7EFE2',
            wood: '#9C6B3F', chrome: '#CFD8E2', baseDark: '#3A414A',
            ceramic: '#F5E6D0', glow: '#FFE082'
        },
        midnight_amber: {
            vinyl: '#2B4C7E', piping: '#E6C280', formica: '#D8CFC4',
            wood: '#56361D', chrome: '#B8C4D0', baseDark: '#232830',
            ceramic: '#E8DFD3', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cherry_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boothLen: boothLength * S,
        tableW: 0.72 * S,
        tableD: (boothLength - 0.08) * S,
        tableH: 0.75 * S,
        tableThick: 0.052 * S,
        seatH: 0.46 * S,
        seatThick: 0.13 * S,
        seatDepth: 0.46 * S,
        backThick: 0.14 * S,
        backH: 1.02 * S,
        plinthH: 0.345 * S,
        kickH: 0.085 * S,
        benchDepth: 0.58 * S,
        benchInnerX: 0.35 * S,
        benchCenterX: 0.64 * S,
        benchOuterX: 0.93 * S,
        wallThick: 0.075 * S,
        wallH: 1.22 * S,
        tuftCount: boothLength >= 1.38 ? 5 : 4,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matVinyl = makeMat('mat_booth_vinyl', 'primary_surface', {
        color: pal.vinyl, roughness: 0.44, metalness: 0.04,
        microKind: 'leather', clearcoat: 0.18, clearcoatRoughness: 0.32
    });
    const matPiping = makeMat('mat_booth_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.48, metalness: 0.02, microKind: 'leather'
    });
    const matFormica = makeMat('mat_table_formica', 'secondary_trim', {
        color: pal.formica, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matChrome = makeMat('mat_booth_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBaseDark = makeMat('mat_booth_kick', 'stone_mineral', {
        color: pal.baseDark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
        color: '#FFF6E8', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matKetchup = makeMat('mat_condiment_red', 'cloth_accent', {
        color: '#C9302C', roughness: 0.32, metalness: 0.02
    });
    const matMustard = makeMat('mat_condiment_yellow', 'cloth_accent', {
        color: '#E5A922', roughness: 0.34, metalness: 0.02
    });
    const matCeramic = makeMat('mat_diner_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.18, metalness: 0.04
    });
    const matCoffee = makeMat('mat_diner_coffee', 'organic_skin', {
        color: '#3B2314', roughness: 0.14, metalness: 0.04
    });

    const matTableDecal = makeCanvasDecal('mat_table_pinstripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(195, 58, 72, 0.45)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = 'rgba(46, 51, 59, 0.25)';
        ctx.lineWidth = 2;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        for (let i = 0; i < 12; i++) {
            const bx = 46 + i * ((w - 92) / 12);
            ctx.fillStyle = i % 2 === 0 ? 'rgba(46, 51, 59, 0.22)' : 'rgba(195, 58, 72, 0.22)';
            ctx.fillRect(bx, 34, 14, 10);
            ctx.fillRect(bx, h - 44, 14, 10);
        }
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.02, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('mat_booth_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOTH 04', w * 0.5, h * 0.40, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('OPEN 24 HOURS', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.15, transparent: false });

    const matJukeDecal = makeCanvasDecal('mat_jukebox_ui', (ctx, w, h) => {
        ctx.fillStyle = '#F7EFE0';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, 34);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SELECT 25c', w * 0.5, 18, w - 16);
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 14px sans-serif';
        const tracks = ['A1 ROUTE 66', 'A2 BLUE MOON', 'B1 MIDNIGHT', 'B2 STARDUST'];
        for (let i = 0; i < tracks.length; i++) {
            const ry = 54 + i * 32;
            ctx.fillStyle = i % 2 === 0 ? '#EFE5D4' : '#E4D6C0';
            ctx.fillRect(14, ry - 12, w - 28, 24);
            ctx.fillStyle = '#2E333B';
            ctx.fillText(tracks[i], w * 0.5, ry, w - 36);
        }
    }, { width: 256, height: 192, roughness: 0.25, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cherry_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_vinyl) matByName.mat_booth_vinyl.color.set(p.vinyl);
        if (matByName.mat_booth_piping) matByName.mat_booth_piping.color.set(p.piping);
        if (matByName.mat_table_formica) matByName.mat_table_formica.color.set(p.formica);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_chrome) matByName.mat_booth_chrome.color.set(p.chrome);
        if (matByName.mat_booth_kick) matByName.mat_booth_kick.color.set(p.baseDark);
        if (matByName.mat_diner_ceramic) matByName.mat_diner_ceramic.color.set(p.ceramic);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.30);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    // 1. Twin Facing Tufted Vinyl Benches (+X left bench facing -X, -X right bench facing +X)
    const benchSides = [
        { sgn: 1, tag: 'l', outFace: '+x' },
        { sgn: -1, tag: 'r', outFace: '-x' }
    ];
    for (const side of benchSides) {
        const { sgn, tag, outFace } = side;
        const bGroup = makeGroup(`bench_group_${tag}`);
        animGroup.add(bGroup);

        const kickW = L.benchDepth - 0.09 * S;
        const kick = makeMesh(`bench_kick_${tag}`, makeRoundedBox(kickW, L.kickH, L.boothLen - 0.05 * S, 0.012 * S, 1, 2.5), matBaseDark);
        kick.position.set(sgn * (L.benchCenterX + 0.03 * S), L.kickH * 0.5, 0);

        const plinthHNet = L.plinthH - L.kickH + 0.015 * S;
        const plinth = markNamedPart(makeMesh(`bench_plinth_${tag}`, makeRoundedBox(L.benchDepth - 0.02 * S, plinthHNet, L.boothLen - 0.02 * S, 0.016 * S, 2, L.smooth), matWood));
        plinth.position.set(sgn * L.benchCenterX, L.kickH + plinthHNet * 0.5 - 0.01 * S, 0);

        const seatX = sgn * (L.benchInnerX + L.seatDepth * 0.5);
        const seatY = L.seatH - L.seatThick * 0.5;
        const seat = markNamedPart(makeMesh(`bench_seat_${tag}`, makeRoundedBox(L.seatDepth, L.seatThick, L.boothLen, 0.044 * S, 3, 2.2), matVinyl));
        seat.position.set(seatX, seatY, 0);

        const pipePts = [
            [sgn * (L.benchInnerX + 0.016 * S), L.seatH - 0.012 * S, -L.boothLen * 0.47],
            [sgn * (L.benchInnerX + 0.012 * S), L.seatH - 0.010 * S, 0],
            [sgn * (L.benchInnerX + 0.016 * S), L.seatH - 0.012 * S, L.boothLen * 0.47]
        ];
        const seatPipe = makeMesh(`bench_seat_pipe_${tag}`, makeTaperedTube(pipePts, 0.012 * S, 12, 8), matPiping);

        const backShellH = L.backH - L.kickH + 0.012 * S;
        const backShellX = sgn * (L.benchOuterX - 0.036 * S);
        const backShell = markNamedPart(makeMesh(`bench_back_shell_${tag}`, makeRoundedBox(0.068 * S, backShellH, L.boothLen + 0.02 * S, 0.018 * S, 2, L.smooth), matWood));
        backShell.position.set(backShellX, L.kickH + backShellH * 0.5 - 0.008 * S, 0);

        const outPanelW = 0.024 * S;
        const outPanel = makeMesh(`bench_outer_panel_${tag}`, makeRecessedPanel(outPanelW, backShellH - 0.14 * S, L.boothLen - 0.14 * S, 0.035 * S, 0.014 * S, 0.006 * S, { upAxis: outFace }), matWood);
        outPanel.position.set(sgn * (L.benchOuterX + 0.004 * S), L.kickH + backShellH * 0.5, 0);

        const chromeCap = makeMesh(`bench_chrome_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, L.boothLen + 0.03 * S, 0.010 * S, 2, 2.5)), matChrome);
        chromeCap.position.set(sgn * (L.benchOuterX - 0.055 * S), L.backH + 0.008 * S, 0);

        bGroup.add(kick, plinth, seat, seatPipe, backShell, outPanel, chromeCap);

        const tuftSpan = L.boothLen - 0.05 * S;
        const tuftW = tuftSpan / L.tuftCount;
        const tuftH = L.backH - L.seatH + 0.02 * S;
        const tuftX = sgn * (L.benchOuterX - 0.095 * S);
        const tuftY = L.seatH + tuftH * 0.5 - 0.025 * S;
        for (let i = 0; i < L.tuftCount; i++) {
            const tz = -tuftSpan * 0.5 + (i + 0.5) * tuftW;
            const tuft = makeMesh(`bench_tuft_${tag}_${i}`, makeRoundedBox(0.105 * S, tuftH, tuftW - 0.010 * S, 0.034 * S, 3, 2.2), matVinyl);
            tuft.position.set(tuftX, tuftY, tz);
            bGroup.add(tuft);
        }

        const headband = makeMesh(`bench_headband_${tag}`, makeRoundedBox(0.118 * S, 0.075 * S, L.boothLen - 0.03 * S, 0.024 * S, 2, 2.3), matPiping);
        headband.position.set(sgn * (L.benchOuterX - 0.092 * S), L.backH - 0.055 * S, 0);
        bGroup.add(headband);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const endCheek = makeMesh(`bench_endcheek_${tag}_${zTag}`, makeRoundedBox(L.benchDepth - 0.04 * S, 0.24 * S, 0.036 * S, 0.012 * S, 2, 2.4), matWood);
            endCheek.position.set(sgn * (L.benchCenterX + 0.01 * S), L.seatH - 0.06 * S, sz * (L.boothLen * 0.5 + 0.004 * S));
            const endStrip = makeMesh(`bench_endtrim_${tag}_${zTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, backShellH - 0.04 * S, 0.022 * S, 0.008 * S, 1, 2.5)), matChrome);
            endStrip.position.set(sgn * (L.benchOuterX - 0.036 * S), L.kickH + backShellH * 0.5, sz * (L.boothLen * 0.5 + 0.012 * S));
            bGroup.add(endCheek, endStrip);
        }
    }

    // 2. Central Chrome-Trimmed Formica Pedestal Table
    const tableGroup = makeGroup('diner_table_group');
    animGroup.add(tableGroup);

    const rFoot = 0.25 * S;
    const rCol = 0.052 * S;
    const footGeo = makeLatheProfile([
        [0, 0], [rFoot, 0], [rFoot, 0.022 * S],
        [rFoot * 0.86, 0.048 * S], [rFoot * 0.42, 0.088 * S],
        [rCol * 1.32, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const tableFoot = markNamedPart(makeMesh('table_pedestal_foot', footGeo, matChrome));
    tableFoot.position.set(0, 0, 0);

    const basePlateGeo = makeLatheProfile([
        [0, 0], [rFoot + 0.012 * S, 0], [rFoot + 0.012 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const tableBaseRing = makeMesh('table_base_pad', basePlateGeo, matBaseDark);
    tableBaseRing.position.set(0, 0, 0);

    const colH = L.tableH - L.tableThick - 0.06 * S;
    const colGeo = makeLatheProfile([
        [0, 0.08 * S], [rCol, 0.08 * S], [rCol * 0.92, colH * 0.5],
        [rCol * 1.04, colH], [0, colH]
    ], 14);
    const tableCol = markNamedPart(makeMesh('table_pedestal_col', colGeo, matChrome));

    const collarGeo = makeLatheProfile([
        [0, 0.18 * S], [rCol * 1.28, 0.18 * S], [rCol * 1.28, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const tableCollar = makeMesh('table_pedestal_collar', collarGeo, matBaseDark);

    const spiderFrame = makeMesh('table_spider_bracket', makeRoundedBox(L.tableW * 0.56, 0.036 * S, L.tableD * 0.64, 0.008 * S, 1, 2.5), matBaseDark);
    spiderFrame.position.set(0, L.tableH - L.tableThick - 0.014 * S, 0);

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `table_pedestal_strut_${sz > 0 ? 'f' : 'b'}`,
            [0, 0.24 * S, 0],
            [0, L.tableH - L.tableThick - 0.012 * S, sz * L.tableD * 0.26],
            0.016 * S, matChrome, { parent: tableGroup, embed: 0.018 * S }
        );
    }

    const tableTop = markNamedPart(makeMesh('table_formica_top', makeRoundedBox(L.tableW, L.tableThick, L.tableD, 0.022 * S, 3, 2.35), matFormica));
    tableTop.position.set(0, L.tableH - L.tableThick * 0.5, 0);

    const rimTop = makeMesh('table_chrome_rim_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.014 * S, 0.013 * S, L.tableD + 0.014 * S, 0.006 * S, 2, 2.4)), matChrome);
    rimTop.position.set(0, L.tableH - L.tableThick * 0.30, 0);
    const rimBot = makeMesh('table_chrome_rim_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.014 * S, 0.013 * S, L.tableD + 0.014 * S, 0.006 * S, 2, 2.4)), matChrome);
    rimBot.position.set(0, L.tableH - L.tableThick * 0.72, 0);

    tableGroup.add(tableFoot, tableBaseRing, tableCol, tableCollar, spiderFrame, tableTop, rimTop, rimBot);
    footGeo.dispose(); basePlateGeo.dispose(); colGeo.dispose(); collarGeo.dispose();

    mountSurfaceDecal('table_pinstripe_decal', tableTop, matTableDecal, [L.tableW * 0.76, L.tableD * 0.80], {
        face: '+y', surfaceOffset: 0.0045
    });

    // 3. Optional -Z Wainscoting Backwall & Art-Deco Booth Sconce (or low rear tie-rail)
    const wallGroup = makeGroup('booth_rear_group');
    animGroup.add(wallGroup);

    if (hasWallSconce) {
        const wallW = L.benchOuterX * 2 + 0.05 * S;
        const wallZ = -L.boothLen * 0.5 - L.wallThick * 0.5 - 0.012 * S;
        const wallPanel = markNamedPart(makeMesh('booth_rear_wall', makeRoundedBox(wallW, L.wallH, L.wallThick, 0.016 * S, 2, L.smooth), matWood));
        wallPanel.position.set(0, L.wallH * 0.5, wallZ);

        const wallCap = makeMesh('booth_wall_cap', bakeConvexEdgeHighlight(makeRoundedBox(wallW + 0.04 * S, 0.042 * S, L.wallThick + 0.036 * S, 0.012 * S, 2, 2.4)), matWood);
        wallCap.position.set(0, L.wallH + 0.015 * S, wallZ);

        const wallChromeBar = makeMesh('booth_wall_chrome_trim', bakeConvexEdgeHighlight(makeRoundedBox(wallW + 0.02 * S, 0.018 * S, L.wallThick + 0.024 * S, 0.006 * S, 1, 2.5)), matChrome);
        wallChromeBar.position.set(0, L.tableH + 0.06 * S, wallZ);

        const frontWainscot = makeMesh('booth_wall_wainscot_front', makeRecessedPanel(L.tableW + 0.08 * S, L.wallH * 0.56, 0.024 * S, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matWood);
        frontWainscot.position.set(0, L.wallH * 0.42, wallZ + L.wallThick * 0.5 + 0.006 * S);

        const rearWainscot = makeMesh('booth_wall_wainscot_back', makeRecessedPanel(wallW - 0.16 * S, L.wallH * 0.68, 0.024 * S, 0.045 * S, 0.015 * S, 0.006 * S, { upAxis: '-z' }), matWood);
        rearWainscot.position.set(0, L.wallH * 0.50, wallZ - L.wallThick * 0.5 - 0.006 * S);

        const rearConduitBox = makeMesh('booth_rear_junction_box', makeRoundedBox(0.11 * S, 0.14 * S, 0.045 * S, 0.008 * S, 1, 2.5), matBaseDark);
        rearConduitBox.position.set(0.28 * S, 0.34 * S, wallZ - L.wallThick * 0.5 - 0.026 * S);
        makeStrutBetween('booth_rear_conduit_pipe', [0.28 * S, 0.40 * S, wallZ - L.wallThick * 0.5 - 0.022 * S], [0.28 * S, L.wallH - 0.16 * S, wallZ - L.wallThick * 0.5 - 0.022 * S], 0.010 * S, matChrome, { parent: wallGroup });

        wallGroup.add(wallPanel, wallCap, wallChromeBar, frontWainscot, rearWainscot, rearConduitBox);

        const plaqueFrame = markNamedPart(makeMesh('booth_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.12 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matChrome));
        mountOnBounds(plaqueFrame, wallPanel, '+z', 0.002 * S, [0, L.wallH * 0.18, 0], wallGroup);
        mountSurfaceDecal('booth_plaque_decal', plaqueFrame, matPlaqueDecal, [0.23 * S, 0.098 * S], { face: '+z', surfaceOffset: 0.0045 });

        const sconceY = L.wallH - 0.18 * S;
        const sconceZ = wallZ + L.wallThick * 0.5;
        const sconcePlate = makeMesh('sconce_backplate', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.18 * S, 0.022 * S, 0.008 * S, 2, 2.4)), matChrome);
        sconcePlate.position.set(0, sconceY, sconceZ + 0.008 * S);

        makeStrutBetween('sconce_bracket_arm', [0, sconceY - 0.02 * S, sconceZ + 0.012 * S], [0, sconceY - 0.02 * S, sconceZ + 0.11 * S], 0.012 * S, matChrome, { parent: wallGroup });

        const rGlobe = 0.068 * S;
        const shadeGeo = makeLatheProfile([
            [0.018 * S, -0.04 * S], [rGlobe * 0.72, 0.0], [rGlobe, 0.065 * S],
            [rGlobe * 0.88, 0.125 * S], [0.032 * S, 0.145 * S], [0, 0.145 * S]
        ], 14);
        const sconceGlobe = markNamedPart(makeMesh('sconce_glass_globe', shadeGeo, matGlass, false));
        sconceGlobe.position.set(0, sconceY - 0.02 * S, sconceZ + 0.115 * S);

        const bulbCore = makeMesh('sconce_glow_core', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        bulbCore.position.set(0, sconceY + 0.045 * S, sconceZ + 0.115 * S);

        const sconceFinial = makeMesh('sconce_chrome_finial', makeRoundedBox(0.046 * S, 0.022 * S, 0.046 * S, 0.008 * S, 1, 2.4), matChrome);
        sconceFinial.position.set(0, sconceY + 0.132 * S, sconceZ + 0.115 * S);

        wallGroup.add(sconcePlate, sconceGlobe, bulbCore, sconceFinial);
        shadeGeo.dispose();
    } else {
        const railZ = -L.boothLen * 0.5 + 0.03 * S;
        makeStrutBetween('booth_rear_tie_rail_low', [-L.benchOuterX + 0.06 * S, 0.22 * S, railZ], [L.benchOuterX - 0.06 * S, 0.22 * S, railZ], 0.014 * S, matChrome, { parent: wallGroup, embed: 0.02 * S });
        makeStrutBetween('booth_rear_tie_rail_high', [-L.benchOuterX + 0.06 * S, L.seatH - 0.04 * S, railZ], [L.benchOuterX - 0.06 * S, L.seatH - 0.04 * S, railZ], 0.014 * S, matChrome, { parent: wallGroup, embed: 0.02 * S });
    }

    // 4. Optional Retro Tabletop Props (Mini-Jukebox, Condiment Caddy, Napkin Dispenser, Coffee Mugs)
    if (hasTableProps) {
        const propGroup = makeGroup('tabletop_props_group');
        animGroup.add(propGroup);
        const topY = L.tableH;

        // 4A. Retro Tabletop Mini-Jukebox Selector
        const jukeZ = -L.tableD * 0.34;
        const jukeBase = makeMesh('jukebox_base', makeRoundedBox(0.22 * S, 0.034 * S, 0.12 * S, 0.010 * S, 2, 2.4), matBaseDark);
        jukeBase.position.set(0, topY + 0.015 * S, jukeZ);
        const jukeBody = markNamedPart(makeMesh('jukebox_chrome_body', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.23 * S, 0.10 * S, 0.032 * S, 2, 2.2)), matChrome));
        jukeBody.position.set(0, topY + 0.135 * S, jukeZ);
        const jukeArchGlow = makeMesh('jukebox_neon_strip', makeRoundedBox(0.212 * S, 0.16 * S, 0.026 * S, 0.010 * S, 2, 2.3), matGlow, false);
        jukeArchGlow.position.set(0, topY + 0.155 * S, jukeZ);
        propGroup.add(jukeBase, jukeBody, jukeArchGlow);

        mountSurfaceDecal('jukebox_track_decal', jukeBody, matJukeDecal, [0.145 * S, 0.135 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        // 4B. Condiment Caddy (Ketchup, Mustard, Chrome Napkin Dispenser)
        const caddyX = 0.15 * S;
        const caddyZ = 0.06 * S;
        const caddyYaw = (rand() - 0.5) * 0.09;
        const caddyGroup = makeGroup('condiment_caddy_group');
        caddyGroup.position.set(caddyX, topY, caddyZ);
        caddyGroup.rotation.y = caddyYaw;
        propGroup.add(caddyGroup);

        const caddyTray = makeMesh('caddy_chrome_tray', makeRecessedPanel(0.18 * S, 0.032 * S, 0.14 * S, 0.010 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' }), matChrome);
        caddyTray.position.set(0, 0.014 * S, 0);
        caddyGroup.add(caddyTray);

        const rBottle = 0.024 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [rBottle, 0], [rBottle * 1.04, 0.115 * S],
            [rBottle * 0.72, 0.145 * S], [rBottle * 0.28, 0.172 * S],
            [0.005 * S, 0.195 * S], [0, 0.195 * S]
        ], 10);
        const ketchup = makeMesh('condiment_ketchup', bottleGeo, matKetchup);
        ketchup.position.set(-0.044 * S, 0.012 * S, -0.024 * S);
        const mustard = makeMesh('condiment_mustard', bottleGeo, matMustard);
        mustard.position.set(0.016 * S, 0.012 * S, -0.026 * S);

        const napkinBox = makeMesh('napkin_dispenser', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.125 * S, 0.056 * S, 0.010 * S, 2, 2.4)), matChrome);
        napkinBox.position.set(0.012 * S, 0.072 * S, 0.028 * S);
        const napkinPaper = makeMesh('napkin_paper_insert', makeRoundedBox(0.068 * S, 0.088 * S, 0.062 * S, 0.004 * S, 1, 2.5), matCeramic);
        napkinPaper.position.set(0.012 * S, 0.075 * S, 0.028 * S);

        caddyGroup.add(ketchup, mustard, napkinBox, napkinPaper);
        bottleGeo.dispose();

        // 4C. Pair of Ceramic Diner Coffee Mugs
        const rMug = 0.036 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug * 0.88, 0], [rMug, 0.022 * S],
            [rMug * 1.02, 0.088 * S], [rMug * 0.86, 0.088 * S],
            [rMug * 0.84, 0.072 * S], [0, 0.072 * S]
        ], 12);
        const coffeeGeo = makeLatheProfile([[0, 0.070 * S], [rMug * 0.84, 0.070 * S], [rMug * 0.84, 0.076 * S], [0, 0.076 * S]], 10);
        const handlePts = [
            [rMug * 0.88, 0.068 * S, 0],
            [rMug * 1.48, 0.066 * S, 0],
            [rMug * 1.48, 0.026 * S, 0],
            [rMug * 0.88, 0.024 * S, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 10, 6);

        const mugSpecs = [
            { name: 'l', x: -0.18 * S, z: 0.20 * S, yaw: 0.55 + (rand() - 0.5) * 0.2 },
            { name: 'r', x: 0.18 * S, z: -0.16 * S, yaw: -2.45 + (rand() - 0.5) * 0.2 }
        ];
        for (const ms of mugSpecs) {
            const mGrp = makeGroup(`diner_mug_${ms.name}`);
            mGrp.position.set(ms.x, topY - 0.002 * S, ms.z);
            mGrp.rotation.y = ms.yaw;
            mGrp.add(
                makeMesh(`mug_body_${ms.name}`, mugGeo, matCeramic),
                makeMesh(`mug_coffee_${ms.name}`, coffeeGeo, matCoffee),
                makeMesh(`mug_handle_${ms.name}`, handleGeo, matCeramic)
            );
            propGroup.add(mGrp);
        }
        mugGeo.dispose(); coffeeGeo.dispose(); handleGeo.dispose();
    }

    // 5. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [-L.benchCenterX + 0.04 * S, L.seatH, L.boothLen * 0.24], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchCenterX + 0.04 * S, L.seatH, -L.boothLen * 0.24], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_3', animGroup, [L.benchCenterX - 0.04 * S, L.seatH, L.boothLen * 0.24], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_4', animGroup, [L.benchCenterX - 0.04 * S, L.seatH, -L.boothLen * 0.24], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    const benchLNode = animGroup.getObjectByName('bench_group_l');
    const benchRNode = animGroup.getObjectByName('bench_group_r');
    if (benchLNode) addAutoCollider(benchLNode, { name: 'col_bench_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (benchRNode) addAutoCollider(benchRNode, { name: 'col_bench_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tableGroup, { name: 'col_table_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasWallSconce) {
        addAutoCollider(wallGroup, { name: 'col_booth_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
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