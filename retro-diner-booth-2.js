// Asset: retro_diner_booth | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | 1950s Vinyl & Chrome Diner Booth
// Features: Dual channel-tufted benches, Formica pedestal table, optional wallbox jukebox & condiment caddy

export const meta = {
    id: 'retro_diner_booth',
    name: 'Retro Diner Booth',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_booth', 'dining_table', 'surface_placement'],
    sceneTags: ['diner', 'booth', 'retro', 'furniture', 'seating', 'table', 'chrome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cherry_chrome', options: ['cherry_chrome', 'turquoise_mint', 'mustard_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 1.28, min: 1.05, max: 1.55, step: 0.10 },
        hasTabletopProps: { type: 'boolean', group: 'structure', default: true },
        hasWallJukebox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cherry Chrome Classic', values: { colorway: 'cherry_chrome', accentColor: '', boothWidth: 1.28, hasTabletopProps: true, hasWallJukebox: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Booth', values: { colorway: 'turquoise_mint', accentColor: '', boothWidth: 1.05, hasTabletopProps: false, hasWallJukebox: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Family Wide Booth', values: { colorway: 'cherry_chrome', accentColor: '', boothWidth: 1.55, hasTabletopProps: true, hasWallJukebox: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Neon Diner', values: { colorway: 'turquoise_mint', accentColor: '#FF3B6B', boothWidth: 1.28, hasTabletopProps: true, hasWallJukebox: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Walnut Corner Diner', values: { colorway: 'mustard_walnut', accentColor: '#FF9E2C', boothWidth: 1.38, hasTabletopProps: true, hasWallJukebox: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_diner_stool', 'vintage_jukebox_floor', 'diner_neon_sign', 'milkshake_counter_bar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cherry_chrome', 'turquoise_mint', 'mustard_walnut'], 'cherry_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 1.05, 1.55, 1.28);
    const hasTabletopProps = options.hasTabletopProps !== undefined ? Boolean(options.hasTabletopProps) : true;
    const hasWallJukebox = options.hasWallJukebox !== undefined ? Boolean(options.hasWallJukebox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, hasTabletopProps, hasWallJukebox, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cherry_chrome: {
            vinyl: '#C93B4B', piping: '#F6F0E4', formica: '#F2EBE0',
            wood: '#5E3B22', chrome: '#C6D0DA', iron: '#2E333B', glow: '#FF9E2C', checker: '#C93B4B'
        },
        turquoise_mint: {
            vinyl: '#2FA8A4', piping: '#F7F5EE', formica: '#E8F3F1',
            wood: '#46505C', chrome: '#CCD6E0', iron: '#282E36', glow: '#FF3B6B', checker: '#2FA8A4'
        },
        mustard_walnut: {
            vinyl: '#D49B2A', piping: '#FFF6E5', formica: '#E7D7BE',
            wood: '#6E4726', chrome: '#D4A24C', iron: '#342E2A', glow: '#FF9E2C', checker: '#8E4B2A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cherry_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const L = strictLayout({
        S,
        boothW: boothWidth * S,
        tableW: (boothWidth - 0.08) * S,
        tableD: 0.72 * S,
        tableH: 0.75 * S,
        topThick: 0.048 * S,
        seatH: 0.45 * S,
        seatD: 0.46 * S,
        kickH: 0.13 * S,
        apronH: 0.19 * S,
        cushionH: 0.13 * S,
        backH: 0.57 * S,
        backThick: 0.13 * S,
        zSeatFront: 0.31 * S,
        benchSeatCenterZ: (0.31 + 0.23) * S,
        benchBackCenterZ: (0.31 + 0.46 + 0.065) * S,
        pedestalX: (boothWidth - 0.08) * 0.27 * S,
        rPedestal: 0.036 * S,
        rPipe: 0.014 * S,
        hasTabletopProps: hasTabletopProps ? 1 : 0,
        hasWallJukebox: hasWallJukebox ? 1 : 0
    });

    const matVinyl = makeMat('mat_booth_vinyl', 'primary_surface', {
        color: pal.vinyl, roughness: 0.44, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matPiping = makeMat('mat_booth_piping', 'cloth_accent', {
        color: pal.piping, roughness: 0.48, metalness: 0.02, microKind: 'leather'
    });
    const matFormica = makeMat('mat_table_formica', 'secondary_trim', {
        color: pal.formica, roughness: 0.34, metalness: 0.04
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matChrome = makeMat('mat_booth_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_booth_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.52, metalness: 0.48, hdrMetalness: 0.78
    });
    const matKetchup = makeMat('mat_condiment_red', 'primary_surface', {
        color: '#C82D32', roughness: 0.38, metalness: 0.02
    });
    const matMustard = makeMat('mat_condiment_yellow', 'secondary_trim', {
        color: '#E6B422', roughness: 0.38, metalness: 0.02
    });
    const matGlow = makeMat('mat_diner_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalTableTop = makeCanvasDecal('mat_decal_tabletop', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 22;
        ctx.strokeStyle = pal.checker;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        const sq = 18;
        const cols = Math.floor((w - pad * 2) / sq);
        for (let i = 0; i < cols; i++) {
            ctx.fillStyle = i % 2 === 0 ? pal.checker : '#FFFFFF';
            ctx.fillRect(pad + i * sq, pad + 6, sq, 10);
            ctx.fillRect(pad + i * sq, h - pad - 16, sq, 10);
        }
        ctx.fillStyle = 'rgba(180, 170, 155, 0.22)';
        for (let i = 0; i < 18; i++) {
            const rx = 56 + ((i * 73) % (w - 112));
            const ry = 60 + ((i * 47) % (h - 120));
            ctx.beginPath();
            ctx.arc(rx, ry, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.04, transparent: true });

    const decalJukebox = makeCanvasDecal('mat_decal_jukebox', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.vinyl;
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HI-FI SELECT', w * 0.5, 31, w - 20);
        const tracks = ['A1 ROCK AROUND', 'A2 BLUE MOON', 'B1 CHERRY SODA', 'B2 ROUTE 66', 'C1 NEON NIGHTS'];
        ctx.textAlign = 'left';
        ctx.font = 'bold 18px sans-serif';
        tracks.forEach((line, idx) => {
            const ry = 76 + idx * 34;
            ctx.fillStyle = idx % 2 === 0 ? '#EFE4D2' : '#FFFDF8';
            ctx.fillRect(14, ry - 20, w - 28, 28);
            ctx.fillStyle = '#2E333B';
            ctx.fillText(line, 24, ry, w - 48);
        });
    }, {
        width: 256, height: 256, roughness: 0.22, metalness: 0.02, transparent: false,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.95
    });

    const decalMenu = makeCanvasDecal('mat_decal_menu', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.vinyl;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.vinyl;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SPECIALS', w * 0.5, 58, w - 36);
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('BURGER   $2.50', w * 0.5, 114, w - 36);
        ctx.fillText('SHAKE    $1.25', w * 0.5, 154, w - 36);
        ctx.fillText('PIE      $1.00', w * 0.5, 194, w - 36);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cherry_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_vinyl) matByName.mat_booth_vinyl.color.set(p.vinyl);
        if (matByName.mat_booth_piping) matByName.mat_booth_piping.color.set(p.piping);
        if (matByName.mat_table_formica) matByName.mat_table_formica.color.set(p.formica);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_chrome) matByName.mat_booth_chrome.color.set(p.chrome);
        if (matByName.mat_booth_iron) matByName.mat_booth_iron.color.set(p.iron);
        if (matByName.mat_diner_glow) {
            matByName.mat_diner_glow.color.set(g);
            setDayEmissive(matByName.mat_diner_glow, g, 0.22);
            setNightEmissive(matByName.mat_diner_glow, g, 1.55);
        }
    });

    // ---- 1. Central Retro Formica Pedestal Table ----
    const tableGroup = makeGroup('diner_table_group');
    animGroup.add(tableGroup);

    const tableTopMesh = markNamedPart(makeMesh(
        'diner_table_top',
        makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, smooth),
        matFormica
    ));
    tableTopMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    tableGroup.add(tableTopMesh);

    const chromeBand = markNamedPart(makeMesh(
        'diner_table_chrome_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.014 * S, L.topThick * 0.72, L.tableD + 0.014 * S, 0.018 * S, 2, 2.55)),
        matChrome
    ));
    chromeBand.position.set(0, L.tableH - L.topThick * 0.52, 0);
    tableGroup.add(chromeBand);

    mountSurfaceDecal('diner_table_runner_decal', tableTopMesh, decalTableTop, [L.tableW * 0.90, L.tableD * 0.86], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tableGroup
    });

    const tableSubFrame = makeMesh(
        'diner_table_subframe',
        makeRoundedBox(L.tableW * 0.68, 0.042 * S, L.tableD * 0.56, 0.010 * S, 1, 2.5),
        matIron
    );
    tableSubFrame.position.set(0, L.tableH - L.topThick - 0.018 * S, 0);
    tableGroup.add(tableSubFrame);

    const pedBaseGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.018 * S], [0.145 * S, 0.036 * S],
        [0.068 * S, 0.068 * S], [0.052 * S, 0.092 * S], [0, 0.092 * S]
    ], 14);
    const pedColGeo = makeLatheProfile([
        [0, 0.06 * S], [L.rPedestal * 1.18, 0.06 * S], [L.rPedestal, 0.14 * S],
        [L.rPedestal, L.tableH - L.topThick - 0.04 * S], [L.rPedestal * 1.45, L.tableH - L.topThick - 0.01 * S],
        [0, L.tableH - L.topThick - 0.01 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedestalX;
        const baseMesh = markNamedPart(makeMesh(`table_pedestal_base_${tag}`, pedBaseGeo, matIron));
        baseMesh.position.set(px, 0, 0);
        const colMesh = markNamedPart(makeMesh(`table_pedestal_col_${tag}`, pedColGeo, matChrome));
        colMesh.position.set(px, 0, 0);
        tableGroup.add(baseMesh, colMesh);
    }
    pedBaseGeo.dispose();
    pedColGeo.dispose();

    makeStrutBetween(
        'table_footrest_bar',
        [-L.pedestalX, 0.15 * S, 0],
        [L.pedestalX, 0.15 * S, 0],
        0.016 * S, matChrome, { parent: tableGroup, embed: 0.02 * S }
    );

    // ---- 2. Facing Channel-Tufted Diner Benches (+Z Front & -Z Back) ----
    const benchGroups = {};
    const tuftCount = Math.max(4, Math.round(boothWidth / 0.25));
    const innerSpanW = L.boothW - 0.12 * S;
    const tuftW = innerSpanW / tuftCount;

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const faceDir = -sz;
        const bGroup = makeGroup(`diner_bench_${tag}`);
        animGroup.add(bGroup);
        benchGroups[tag] = bGroup;

        const kickMesh = markNamedPart(makeMesh(
            `bench_kickbase_${tag}`,
            makeRoundedBox(L.boothW - 0.06 * S, L.kickH, L.seatD + L.backThick - 0.06 * S, 0.010 * S, 1, 2.5),
            matIron
        ));
        kickMesh.position.set(0, L.kickH * 0.5, sz * (L.zSeatFront + (L.seatD + L.backThick) * 0.5 + 0.025 * S));
        bGroup.add(kickMesh);

        const apronMesh = markNamedPart(makeMesh(
            `bench_apron_${tag}`,
            makeRoundedBox(L.boothW - 0.02 * S, L.apronH, L.seatD + L.backThick - 0.01 * S, 0.014 * S, 2, smooth),
            matWood
        ));
        apronMesh.position.set(0, L.kickH + L.apronH * 0.5 - 0.008 * S, sz * (L.zSeatFront + (L.seatD + L.backThick) * 0.5));
        bGroup.add(apronMesh);

        const seatDeckMesh = makeMesh(
            `bench_seat_deck_${tag}`,
            makeRoundedBox(innerSpanW + 0.02 * S, L.cushionH * 0.62, L.seatD, 0.024 * S, 2, 2.3),
            matVinyl
        );
        seatDeckMesh.position.set(0, L.seatH - L.cushionH * 0.55, sz * L.benchSeatCenterZ);
        bGroup.add(seatDeckMesh);

        const seatBolsterGeo = makeRoundedBox(tuftW - 0.010 * S, L.cushionH * 0.88, L.seatD - 0.02 * S, 0.030 * S, 2, 2.15);
        const backBolsterGeo = makeRoundedBox(tuftW - 0.010 * S, L.backH - 0.04 * S, L.backThick * 0.72, 0.030 * S, 2, 2.15);
        for (let i = 0; i < tuftCount; i++) {
            const tx = -innerSpanW * 0.5 + tuftW * (i + 0.5);
            const sRib = makeMesh(`bench_seat_rib_${tag}_${i}`, seatBolsterGeo, matVinyl);
            sRib.position.set(tx, L.seatH - L.cushionH * 0.42, sz * L.benchSeatCenterZ);
            const bRib = makeMesh(`bench_back_rib_${tag}_${i}`, backBolsterGeo, matVinyl);
            bRib.position.set(tx, L.seatH + L.backH * 0.46, sz * (L.benchBackCenterZ - 0.025 * S));
            bRib.rotation.x = faceDir * 0.08;
            bGroup.add(sRib, bRib);
        }
        seatBolsterGeo.dispose();
        backBolsterGeo.dispose();

        const headerPad = markNamedPart(makeMesh(
            `bench_header_pad_${tag}`,
            makeRoundedBox(innerSpanW + 0.03 * S, 0.11 * S, L.backThick * 0.84, 0.036 * S, 2, 2.2),
            matPiping
        ));
        headerPad.position.set(0, L.seatH + L.backH - 0.055 * S, sz * (L.benchBackCenterZ - 0.012 * S));
        bGroup.add(headerPad);

        const outerBackZ = sz * (L.benchBackCenterZ + L.backThick * 0.34);
        const outerBackH = L.kickH + L.apronH + L.cushionH + L.backH - 0.05 * S;
        const backPanel = markNamedPart(makeMesh(
            `bench_outer_back_${tag}`,
            makeRecessedPanel(L.boothW, outerBackH, 0.055 * S, 0.055 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' }),
            matWood
        ));
        if (sz < 0) backPanel.rotation.y = Math.PI;
        backPanel.position.set(0, outerBackH * 0.5 + 0.01 * S, outerBackZ);
        bGroup.add(backPanel);

        const topChromeCap = markNamedPart(makeMesh(
            `bench_chrome_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.016 * S, 0.034 * S, L.backThick + 0.026 * S, 0.014 * S, 2, 2.5)),
            matChrome
        ));
        topChromeCap.position.set(0, L.seatH + L.backH + 0.012 * S, sz * (L.benchBackCenterZ + 0.006 * S));
        bGroup.add(topChromeCap);

        const outerTrimStrip = makeMesh(
            `bench_outer_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.012 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.6)),
            matChrome
        );
        outerTrimStrip.position.set(0, L.seatH + 0.02 * S, sz * (L.benchBackCenterZ + L.backThick * 0.34 + 0.030 * S));
        bGroup.add(outerTrimStrip);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const endPanel = makeMesh(
                `bench_end_panel_${tag}_${sideTag}`,
                makeRoundedBox(0.052 * S, L.seatH + L.backH - 0.04 * S, L.seatD + L.backThick, 0.016 * S, 2, smooth),
                matWood
            );
            endPanel.position.set(sx * (L.boothW * 0.5 - 0.026 * S), (L.seatH + L.backH) * 0.5 - 0.01 * S, sz * (L.zSeatFront + (L.seatD + L.backThick) * 0.5));
            const endRail = makeMesh(
                `bench_end_chrome_${tag}_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.seatH + L.backH - 0.14 * S, 0.024 * S, 0.007 * S, 1, 2.5)),
                matChrome
            );
            endRail.position.set(sx * (L.boothW * 0.5 + 0.006 * S), (L.seatH + L.backH) * 0.5, sz * (L.zSeatFront + 0.04 * S));
            bGroup.add(endPanel, endRail);
        }

        const pipingCurve = [
            [-innerSpanW * 0.5, L.seatH - 0.01 * S, sz * (L.zSeatFront + 0.012 * S)],
            [0, L.seatH - 0.01 * S, sz * (L.zSeatFront + 0.006 * S)],
            [innerSpanW * 0.5, L.seatH - 0.01 * S, sz * (L.zSeatFront + 0.012 * S)]
        ];
        const seatPiping = makeMesh(
            `bench_seat_piping_${tag}`,
            makeTaperedTube(pipingCurve, L.rPipe, 12, 8),
            matPiping
        );
        bGroup.add(seatPiping);
    }

    // ---- 3. Optional 1950s Chrome Wallbox Jukebox (-X End) ----
    if (hasWallJukebox) {
        const jukeGroup = makeGroup('diner_wallbox_jukebox');
        const jx = -L.tableW * 0.5 + 0.065 * S;
        const jy = L.tableH + 0.015 * S;
        jukeGroup.position.set(jx, jy, 0);
        tableGroup.add(jukeGroup);

        const jukeBase = makeMesh(
            'jukebox_mount_base',
            makeRoundedBox(0.11 * S, 0.036 * S, 0.20 * S, 0.010 * S, 2, 2.5),
            matChrome
        );
        jukeBase.position.set(0, 0.012 * S, 0);
        const jukeBody = markNamedPart(makeMesh(
            'jukebox_chrome_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.24 * S, 0.22 * S, 0.026 * S, 2, 2.35)),
            matChrome
        ));
        jukeBody.position.set(0, 0.14 * S, 0);

        const jukeGlowArch = markNamedPart(makeMesh(
            'jukebox_neon_arch',
            makeRoundedBox(0.126 * S, 0.046 * S, 0.175 * S, 0.018 * S, 2, 2.2),
            matGlow, false
        ));
        jukeGlowArch.position.set(0.006 * S, 0.245 * S, 0);

        const jukeTitleFrame = makeMesh(
            'jukebox_title_frame',
            makeRoundedBox(0.022 * S, 0.145 * S, 0.155 * S, 0.006 * S, 1, 2.5),
            matIron
        );
        jukeTitleFrame.position.set(0.056 * S, 0.145 * S, 0);
        mountSurfaceDecal('jukebox_title_card_decal', jukeTitleFrame, decalJukebox, [0.140 * S, 0.130 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: jukeGroup
        });

        jukeGroup.add(jukeBase, jukeBody, jukeGlowArch, jukeTitleFrame);

        for (let b = 0; b < 4; b++) {
            const btn = makeMesh(
                `jukebox_selector_btn_${b}`,
                makeRoundedBox(0.022 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5),
                b % 2 === 0 ? matKetchup : matPiping
            );
            btn.position.set(0.058 * S, 0.052 * S, (-0.054 + b * 0.036) * S);
            jukeGroup.add(btn);
        }
    }

    // ---- 4. Optional Tabletop Diner Condiment Caddy & Menu ----
    if (hasTabletopProps) {
        const propsGroup = makeGroup('diner_tabletop_props');
        const cx = hasWallJukebox ? -L.tableW * 0.22 : -L.tableW * 0.34;
        const cz = -0.14 * S;
        propsGroup.position.set(cx, L.tableH, cz);
        propsGroup.rotation.y = (rand() - 0.5) * 0.08;
        tableGroup.add(propsGroup);

        const caddyTray = markNamedPart(makeMesh(
            'condiment_caddy_tray',
            makeRecessedPanel(0.20 * S, 0.052 * S, 0.14 * S, 0.012 * S, 0.038 * S, 0.005 * S, { upAxis: '+y' }),
            matChrome
        ));
        caddyTray.position.set(0, 0.024 * S, 0);
        propsGroup.add(caddyTray);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.018 * S], [0.028 * S, 0.105 * S],
            [0.014 * S, 0.128 * S], [0.005 * S, 0.155 * S], [0, 0.155 * S]
        ], 10);
        const ketchupBottle = markNamedPart(makeMesh('diner_ketchup_bottle', bottleGeo, matKetchup));
        ketchupBottle.position.set(-0.044 * S, 0.012 * S, -0.016 * S);
        ketchupBottle.rotation.z = 0.03;
        const mustardBottle = markNamedPart(makeMesh('diner_mustard_bottle', bottleGeo, matMustard));
        mustardBottle.position.set(0.020 * S, 0.012 * S, -0.020 * S);
        mustardBottle.rotation.z = -0.025;
        bottleGeo.dispose();

        const napkinHolder = markNamedPart(makeMesh(
            'diner_napkin_dispenser',
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.125 * S, 0.088 * S, 0.012 * S, 2, 2.4)),
            matChrome
        ));
        napkinHolder.position.set(0.145 * S, 0.060 * S, 0.055 * S);
        napkinHolder.rotation.y = -0.22;
        const napkinStack = makeMesh(
            'diner_napkin_paper',
            makeRoundedBox(0.054 * S, 0.102 * S, 0.094 * S, 0.004 * S, 1, 2.6),
            matPiping
        );
        napkinStack.position.set(0.145 * S, 0.062 * S, 0.055 * S);
        napkinStack.rotation.y = -0.22;

        const menuHolder = markNamedPart(makeMesh(
            'diner_menu_stand',
            makeRoundedBox(0.115 * S, 0.155 * S, 0.022 * S, 0.006 * S, 1, 2.5),
            matChrome
        ));
        menuHolder.position.set(0.01 * S, 0.082 * S, 0.044 * S);
        menuHolder.rotation.x = -0.14;
        mountSurfaceDecal('diner_menu_card_decal', menuHolder, decalMenu, [0.098 * S, 0.135 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: propsGroup
        });

        propsGroup.add(ketchupBottle, mustardBottle, napkinHolder, napkinStack, menuHolder);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [-L.boothW * 0.23, L.seatH, L.benchSeatCenterZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.boothW * 0.23, L.seatH, L.benchSeatCenterZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_3', animGroup, [-L.boothW * 0.23, L.seatH, -L.benchSeatCenterZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_4', animGroup, [L.boothW * 0.23, L.seatH, -L.benchSeatCenterZ], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(tableGroup, { name: 'col_booth_table', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchGroups.front, { name: 'col_booth_bench_front', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchGroups.back, { name: 'col_booth_bench_back', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}