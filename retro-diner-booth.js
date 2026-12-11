// Asset: retro_diner_booth | Pack: interior | OpenPoly3D V1.0 Recipe
// Twin-bench 1950s American diner booth with chrome-trimmed Formica table, tufted vinyl seating, and optional tabletop jukebox & condiment caddy.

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
    sceneTags: ['diner', 'booth', 'retro', 'furniture', 'seating', 'table', 'cafe', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cherry_chrome', options: ['cherry_chrome', 'mint_jukebox', 'mustard_espresso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothDepth: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        hasJukebox: { type: 'boolean', group: 'structure', default: true },
        hasTableProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cherry Chrome Classic', values: { colorway: 'cherry_chrome', accentColor: '', boothDepth: 1.20, hasJukebox: true, hasTableProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Seater Booth', values: { colorway: 'mint_jukebox', accentColor: '', boothDepth: 0.95, hasJukebox: false, hasTableProps: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Deluxe Family Booth', values: { colorway: 'cherry_chrome', accentColor: '', boothDepth: 1.50, hasJukebox: true, hasTableProps: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Neon Diner', values: { colorway: 'mint_jukebox', accentColor: '#FF3B6B', boothDepth: 1.25, hasJukebox: true, hasTableProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mustard Espresso Cafe', values: { colorway: 'mustard_espresso', accentColor: '#FF9E2C', boothDepth: 1.15, hasJukebox: false, hasTableProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_diner_stool', 'vintage_floor_jukebox', 'chrome_diner_counter', 'neon_diner_wall_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cherry_chrome', 'mint_jukebox', 'mustard_espresso'], 'cherry_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothDepth = clamp(options.boothDepth, 0.95, 1.50, 1.20);
    const hasJukebox = options.hasJukebox !== undefined ? Boolean(options.hasJukebox) : true;
    const hasTableProps = options.hasTableProps !== undefined ? Boolean(options.hasTableProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothDepth, hasJukebox, hasTableProps, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'ergonomic_furniture',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cherry_chrome: {
            vinyl: '#C93442', piping: '#FFF6E5', formica: '#F2ECE1', wood: '#6E4726',
            plinth: '#2A2E35', chrome: '#C8D2DC', jukeboxAccent: '#2F6FD6', glow: '#00E5FF',
            mug: '#FFF6E5'
        },
        mint_jukebox: {
            vinyl: '#4AA89B', piping: '#FFF6E5', formica: '#F5EFE6', wood: '#8B5E3C',
            plinth: '#2E343D', chrome: '#CFD8E2', jukeboxAccent: '#D94A5A', glow: '#FF3B6B',
            mug: '#FFE082'
        },
        mustard_espresso: {
            vinyl: '#D49A3A', piping: '#FFF3D6', formica: '#EAE1D3', wood: '#4E3320',
            plinth: '#24201E', chrome: '#D4A857', jukeboxAccent: '#3B6E5C', glow: '#FF9E2C',
            mug: '#D94A4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cherry_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tuftCount = Math.max(4, Math.min(7, Math.round(boothDepth / 0.21)));
    const useTwinPedestal = boothDepth >= 1.35;

    const L = strictLayout({
        S,
        boothD: boothDepth * S,
        totalW: 1.90 * S,
        benchW: 0.54 * S,
        benchCenterX: 0.68 * S,
        plinthH: 0.14 * S,
        seatBaseH: 0.17 * S,
        cushionH: 0.14 * S,
        seatH: 0.45 * S,
        backH: 0.98 * S,
        backThick: 0.13 * S,
        tableW: 0.72 * S,
        tableD: (boothDepth - 0.08) * S,
        tableH: 0.75 * S,
        topThick: 0.052 * S,
        tuftCount,
        useTwinPedestal
    });

    const matVinyl = makeMat('mat_booth_vinyl', 'primary_surface', {
        color: pal.vinyl, roughness: 0.48, metalness: 0.04,
        microKind: 'leather', clearcoat: 0.18, clearcoatRoughness: 0.42
    });
    const matPiping = makeMat('mat_booth_piping', 'cloth_accent', {
        color: pal.piping, roughness: 0.56, metalness: 0.02, microKind: 'leather'
    });
    const matFormica = makeMat('mat_table_formica', 'secondary_trim', {
        color: pal.formica, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.25, clearcoatRoughness: 0.26
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_booth_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matJukeAccent = makeMat('mat_jukebox_accent', 'secondary_trim', {
        color: pal.jukeboxAccent, roughness: 0.38, metalness: 0.10
    });
    const matKetchup = makeMat('mat_prop_ketchup', 'primary_surface', {
        color: '#C93232', roughness: 0.38, metalness: 0.02
    });
    const matMustard = makeMat('mat_prop_mustard', 'cloth_accent', {
        color: '#E5B22C', roughness: 0.40, metalness: 0.02
    });
    const matMug = makeMat('mat_prop_mug', 'secondary_trim', {
        color: pal.mug, roughness: 0.26, metalness: 0.04
    });
    const matCoffee = makeMat('mat_prop_coffee', 'organic_skin', {
        color: '#3A2012', roughness: 0.14, metalness: 0.05
    });
    const matGlow = makeMat('mat_booth_neon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFormicaDecal = makeCanvasDecal('mat_formica_top_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.formica;
        ctx.fillRect(0, 0, w, h);
        const pad = 22;
        ctx.strokeStyle = pal.vinyl;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = '#C4BEB4';
        ctx.lineWidth = 2;
        ctx.strokeRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2);
        ctx.fillStyle = 'rgba(130, 122, 112, 0.22)';
        for (let i = 0; i < 90; i++) {
            const px = 42 + ((i * 73) % (w - 84));
            const py = 42 + ((i * 137) % (h - 84));
            ctx.beginPath();
            ctx.arc(px, py, 2 + (i % 3), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(180, 140, 95, 0.30)';
        ctx.lineWidth = 2.5;
        for (let r = 0; r < 6; r++) {
            const cx = 86 + (r % 2) * (w - 172);
            const cy = 96 + Math.floor(r / 2) * ((h - 192) / 2);
            for (let k = 0; k < 4; k++) {
                const ang = (k * Math.PI) / 4;
                ctx.beginPath();
                ctx.moveTo(cx - Math.cos(ang) * 16, cy - Math.sin(ang) * 16);
                ctx.lineTo(cx + Math.cos(ang) * 16, cy + Math.sin(ang) * 16);
                ctx.stroke();
            }
        }
    }, { size: 512, roughness: 0.32, metalness: 0.04, transparent: false });

    const matJukeDecal = makeCanvasDecal('mat_jukebox_songs_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#B82E3A';
        ctx.fillRect(0, 0, w, 64);
        ctx.fillStyle = '#FFF7E6';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HI-FI 100 SELECT', w * 0.5, 42, w - 32);
        const songs = [
            ['A1  ROCK AROUND', 'B1  BLUE SUEDE'],
            ['A2  JOHNNY GOODE', 'B2  SH-BOOM'],
            ['A3  EARTH ANGEL', 'B3  GREAT BALLS'],
            ['A4  PEGGY SUE', 'B4  LA BAMBA']
        ];
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        for (let row = 0; row < songs.length; row++) {
            const y0 = 84 + row * 98;
            ctx.fillStyle = row % 2 === 0 ? '#FFE6E6' : '#E3F2FD';
            ctx.fillRect(18, y0, w * 0.45, 76);
            ctx.fillRect(w * 0.52, y0, w * 0.45, 76);
            ctx.strokeStyle = '#C93442';
            ctx.lineWidth = 3;
            ctx.strokeRect(18, y0, w * 0.45, 76);
            ctx.strokeRect(w * 0.52, y0, w * 0.45, 76);
            ctx.fillStyle = '#22262E';
            ctx.fillText(songs[row][0], 28, y0 + 46, w * 0.41);
            ctx.fillText(songs[row][1], w * 0.52 + 10, y0 + 46, w * 0.41);
        }
    }, {
        size: 512, roughness: 0.20, metalness: 0.05, transparent: false,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFF0C2', nightEmissiveIntensity: 0.72
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cherry_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_vinyl) matByName.mat_booth_vinyl.color.set(p.vinyl);
        if (matByName.mat_booth_piping) matByName.mat_booth_piping.color.set(p.piping);
        if (matByName.mat_table_formica) matByName.mat_table_formica.color.set(p.formica);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
        if (matByName.mat_booth_chrome) matByName.mat_booth_chrome.color.set(p.chrome);
        if (matByName.mat_jukebox_accent) matByName.mat_jukebox_accent.color.set(p.jukeboxAccent);
        if (matByName.mat_prop_mug) matByName.mat_prop_mug.color.set(p.mug);
        if (matByName.mat_booth_neon) {
            matByName.mat_booth_neon.color.set(g);
            setDayEmissive(matByName.mat_booth_neon, g, 0.22);
            setNightEmissive(matByName.mat_booth_neon, g, 1.55);
        }
    });

    // ---- 1. Central Retro Formica Table & Chrome Pedestal ----
    const tableGroup = makeGroup('diner_table_group');
    animGroup.add(tableGroup);

    const tableTop = markNamedPart(makeMesh(
        'table_formica_top',
        makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.022 * S, 2, 2.45),
        matFormica
    ));
    tableTop.position.set(0, L.tableH - L.topThick * 0.5, 0);
    tableGroup.add(tableTop);

    mountSurfaceDecal('table_formica_pattern', tableTop, matFormicaDecal, [L.tableW * 0.90, L.tableD * 0.90], {
        face: '+y', surfaceOffset: 0.0045
    });

    // Ribbed chrome perimeter bumper (stepped proud in X/Z, inset in Y to avoid coplanar overlap)
    const rimMain = markNamedPart(makeMesh(
        'table_chrome_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.014 * S, L.topThick * 0.72, L.tableD + 0.014 * S, 0.018 * S, 2, 2.5)),
        matChrome
    ));
    rimMain.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const rimBead = makeMesh(
        'table_chrome_rim_bead',
        makeRoundedBox(L.tableW + 0.022 * S, L.topThick * 0.24, L.tableD + 0.022 * S, 0.008 * S, 1, 2.6),
        matChrome
    );
    rimBead.position.set(0, L.tableH - L.topThick * 0.5, 0);
    tableGroup.add(rimMain, rimBead);

    const underApron = makeMesh(
        'table_under_apron',
        makeRoundedBox(L.tableW - 0.14 * S, 0.036 * S, L.tableD - 0.14 * S, 0.010 * S, 1, 2.5),
        matPlinth
    );
    underApron.position.set(0, L.tableH - L.topThick - 0.012 * S, 0);
    tableGroup.add(underApron);

    const rPedFoot = (L.useTwinPedestal ? 0.175 : 0.235) * S;
    const pedBaseGeo = makeLatheProfile([
        [0, 0], [rPedFoot + 0.008 * S, 0], [rPedFoot + 0.008 * S, 0.014 * S],
        [rPedFoot, 0.020 * S], [rPedFoot * 0.86, 0.055 * S],
        [rPedFoot * 0.42, 0.088 * S], [rPedFoot * 0.28, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const rCol = 0.044 * S;
    const colH = L.tableH - L.topThick - 0.06 * S;
    const pedColGeo = makeLatheProfile([
        [0, 0.06 * S], [rCol * 1.15, 0.06 * S], [rCol, 0.12 * S],
        [rCol * 0.94, colH * 0.5], [rCol * 1.12, colH * 0.5 + 0.018 * S],
        [rCol * 0.94, colH * 0.5 + 0.036 * S], [rCol, colH],
        [rCol * 1.35, colH + 0.02 * S], [0, colH + 0.02 * S]
    ], 12);
    const pedGliderGeo = makeLatheProfile([
        [0, 0], [rPedFoot + 0.014 * S, 0], [rPedFoot + 0.014 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);

    const pedZList = L.useTwinPedestal ? [-L.tableD * 0.26, L.tableD * 0.26] : [0];
    for (const [idx, pz] of pedZList.entries()) {
        const pBase = markNamedPart(makeMesh(`table_pedestal_base_${idx + 1}`, pedBaseGeo, matChrome));
        pBase.position.set(0, 0.006 * S, pz);
        const pGlide = makeMesh(`table_pedestal_glide_${idx + 1}`, pedGliderGeo, matPlinth);
        pGlide.position.set(0, 0, pz);
        const pCol = markNamedPart(makeMesh(`table_pedestal_col_${idx + 1}`, pedColGeo, matChrome));
        pCol.position.set(0, 0, pz);
        const pFlange = makeMesh(`table_pedestal_flange_${idx + 1}`, makeRoundedBox(0.24 * S, 0.024 * S, 0.24 * S, 0.008 * S, 1, 2.5), matPlinth);
        pFlange.position.set(0, L.tableH - L.topThick - 0.016 * S, pz);
        tableGroup.add(pBase, pGlide, pCol, pFlange);
    }
    if (L.useTwinPedestal) {
        makeStrutBetween('table_pedestal_tie_bar', [0, 0.16 * S, -L.tableD * 0.26], [0, 0.16 * S, L.tableD * 0.26], 0.020 * S, matChrome, { parent: tableGroup, embed: 0.02 * S });
    }
    pedBaseGeo.dispose();
    pedColGeo.dispose();
    pedGliderGeo.dispose();

    // ---- 2. Twin Facing Tufted Vinyl Benches (Left +X, Right -X) ----
    const benchGroups = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bGroup = makeGroup(`booth_bench_${tag}_group`);
        animGroup.add(bGroup);
        benchGroups.push(bGroup);

        const bx = sgn * L.benchCenterX;
        const innerFaceX = sgn * (L.benchCenterX - L.benchW * 0.5);
        const outerFaceX = sgn * (L.benchCenterX + L.benchW * 0.5);

        // Recessed rubberized toe-kick plinth
        const plinth = markNamedPart(makeMesh(
            `bench_plinth_${tag}`,
            makeRoundedBox(L.benchW - 0.07 * S, L.plinthH, L.boothD - 0.05 * S, 0.012 * S, 1, 2.5),
            matPlinth
        ));
        plinth.position.set(bx + sgn * 0.025 * S, L.plinthH * 0.5, 0);
        bGroup.add(plinth);

        // Subtle under-seat neon accent strip (localized night accent)
        const neonStrip = makeMesh(
            `bench_under_neon_${tag}`,
            makeRoundedBox(0.016 * S, 0.014 * S, L.boothD - 0.16 * S, 0.005 * S, 1, 2.5),
            matGlow,
            false
        );
        neonStrip.position.set(innerFaceX + sgn * 0.052 * S, L.plinthH + 0.004 * S, 0);
        bGroup.add(neonStrip);

        // Lower upholstered bench box
        const seatBase = markNamedPart(makeMesh(
            `bench_base_${tag}`,
            makeRoundedBox(L.benchW - 0.02 * S, L.seatBaseH + 0.015 * S, L.boothD - 0.02 * S, 0.024 * S, 2, 2.3),
            matVinyl
        ));
        seatBase.position.set(bx, L.plinthH + L.seatBaseH * 0.5 - 0.005 * S, 0);
        bGroup.add(seatBase);

        // Plump vinyl seat cushion
        const seatD = L.benchW - L.backThick * 0.72;
        const seatCushion = markNamedPart(makeMesh(
            `bench_seat_${tag}`,
            makeRoundedBox(seatD, L.cushionH, L.boothD - 0.03 * S, 0.048 * S, 3, 2.2),
            matVinyl
        ));
        seatCushion.position.set(innerFaceX + sgn * (seatD * 0.5 + 0.004 * S), L.seatH - L.cushionH * 0.5, 0);
        bGroup.add(seatCushion);

        // Contrast cream vinyl front piping along the seat edge
        const pipeX = innerFaceX + sgn * 0.012 * S;
        const seatPiping = makeMesh(
            `bench_seat_piping_${tag}`,
            makeTaperedTube(
                [[pipeX, L.seatH - 0.024 * S, -L.boothD * 0.47], [pipeX, L.seatH - 0.024 * S, L.boothD * 0.47]],
                0.012 * S, 8, 8
            ),
            matPiping
        );
        bGroup.add(seatPiping);

        // Solid back structural shell with exterior recessed wainscoting panel (detailing outer/back views)
        const backPanelH = L.backH - L.plinthH + 0.02 * S;
        const backPanel = markNamedPart(makeMesh(
            `bench_back_panel_${tag}`,
            makeRecessedPanel(L.backThick, backPanelH, L.boothD, 0.045 * S, 0.024 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        backPanel.position.set(outerFaceX - sgn * (L.backThick * 0.5), L.plinthH + backPanelH * 0.5 - 0.01 * S, 0);
        bGroup.add(backPanel);

        // Exterior chrome bumper rail on outer back face
        const extRail = makeMesh(
            `bench_outer_chrome_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, L.boothD - 0.04 * S, 0.008 * S, 1, 2.5)),
            matChrome
        );
        extRail.position.set(outerFaceX + sgn * 0.006 * S, L.seatH + 0.06 * S, 0);
        bGroup.add(extRail);

        // End-cap cheek trims on both +Z (front aisle) and -Z (rear) for crisp 4-view polish
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const endTrim = makeMesh(
                `bench_end_trim_${tag}_${zTag}`,
                makeRoundedBox(L.backThick + 0.016 * S, backPanelH - 0.02 * S, 0.028 * S, 0.010 * S, 2, 2.4),
                matWood
            );
            endTrim.position.set(outerFaceX - sgn * (L.backThick * 0.5), L.plinthH + backPanelH * 0.5 - 0.01 * S, sz * (L.boothD * 0.5 + 0.004 * S));
            const kickGuard = makeMesh(
                `bench_kick_guard_${tag}_${zTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.06 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
                matChrome
            );
            kickGuard.position.set(bx + sgn * 0.02 * S, 0.028 * S, sz * (L.boothD * 0.5 - 0.018 * S));
            bGroup.add(endTrim, kickGuard);
        }

        // Vertical-channel tufted backrest cushions
        const usableZ = L.boothD - 0.08 * S;
        const ribW = usableZ / L.tuftCount;
        const ribH = L.backH - L.seatH - 0.07 * S;
        const ribGeo = makeRoundedBox(0.095 * S, ribH, ribW - 0.008 * S, 0.034 * S, 2, 2.2);
        const ribBaseX = outerFaceX - sgn * (L.backThick + 0.028 * S);
        for (let i = 0; i < L.tuftCount; i++) {
            const rz = -usableZ * 0.5 + ribW * (i + 0.5);
            const rib = makeMesh(`bench_tuft_${tag}_${i + 1}`, ribGeo, matVinyl);
            rib.position.set(ribBaseX, L.seatH + ribH * 0.5 - 0.012 * S, rz);
            rib.rotation.z = -sgn * 0.075;
            bGroup.add(rib);
        }
        ribGeo.dispose();

        // Contrasting cream vinyl headrest bolster + gleaming chrome crest rail
        const headrest = markNamedPart(makeMesh(
            `bench_headrest_${tag}`,
            makeRoundedBox(0.115 * S, 0.085 * S, L.boothD - 0.05 * S, 0.036 * S, 2, 2.2),
            matPiping
        ));
        headrest.position.set(outerFaceX - sgn * (L.backThick + 0.012 * S), L.backH - 0.062 * S, 0);
        const crestRail = markNamedPart(makeMesh(
            `bench_crest_chrome_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.backThick + 0.038 * S, 0.034 * S, L.boothD + 0.018 * S, 0.014 * S, 2, 2.4)),
            matChrome
        ));
        crestRail.position.set(outerFaceX - sgn * (L.backThick * 0.5 + 0.006 * S), L.backH + 0.002 * S, 0);
        bGroup.add(headrest, crestRail);
    }

    // ---- 3. Optional Tabletop Mini Wall-Box Jukebox (Structure Knob 1) ----
    if (hasJukebox) {
        const jukeGroup = makeGroup('diner_jukebox_group');
        jukeGroup.position.set(0, L.tableH - 0.006 * S, -L.tableD * 0.5 + 0.135 * S);
        tableGroup.add(jukeGroup);

        const jukeBase = markNamedPart(makeMesh(
            'jukebox_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.145 * S, 0.010 * S, 2, 2.4)),
            matChrome
        ));
        jukeBase.position.set(0, 0.016 * S, 0);

        const jukeBody = markNamedPart(makeMesh(
            'jukebox_housing',
            makeRecessedPanel(0.22 * S, 0.25 * S, 0.125 * S, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
            matChrome
        ));
        jukeBody.position.set(0, 0.15 * S, 0);

        const jukeTopArch = makeMesh(
            'jukebox_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(0.224 * S, 0.044 * S, 0.128 * S, 0.020 * S, 2, 2.2)),
            matJukeAccent
        );
        jukeTopArch.position.set(0, 0.285 * S, 0);

        const jukeRearPlate = makeMesh(
            'jukebox_rear_plate',
            makeRoundedBox(0.18 * S, 0.20 * S, 0.016 * S, 0.006 * S, 1, 2.5),
            matPlinth
        );
        jukeRearPlate.position.set(0, 0.15 * S, -0.062 * S);

        jukeGroup.add(jukeBase, jukeBody, jukeTopArch, jukeRearPlate);

        mountSurfaceDecal('jukebox_song_display', jukeBody, matJukeDecal, [0.165 * S, 0.185 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.0045
        });

        // Side glowing neon tubes & chunky selector buttons
        for (const sgn of [-1, 1]) {
            const sideTube = makeMesh(
                `jukebox_neon_tube_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.018 * S, 0.21 * S, 0.024 * S, 0.008 * S, 1, 2.4),
                matGlow,
                false
            );
            sideTube.position.set(sgn * 0.114 * S, 0.15 * S, 0.025 * S);
            jukeGroup.add(sideTube);
        }

        const btnGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5);
        for (let b = 0; b < 5; b++) {
            const btn = makeMesh(`jukebox_btn_${b + 1}`, btnGeo, b % 2 === 0 ? matKetchup : matMustard);
            btn.position.set((-0.068 + b * 0.034) * S, 0.046 * S, 0.066 * S);
            jukeGroup.add(btn);
        }
        btnGeo.dispose();
    }

    // ---- 4. Optional Diner Condiment Caddy & Coffee Mug (Structure Knob 2) ----
    if (hasTableProps) {
        const propsGroup = makeGroup('diner_table_props_group');
        tableGroup.add(propsGroup);

        const caddyX = hasJukebox ? 0.22 * S : 0.0;
        const caddyZ = hasJukebox ? -L.tableD * 0.5 + 0.16 * S : -L.tableD * 0.5 + 0.15 * S;

        const caddyTray = markNamedPart(makeMesh(
            'condiment_caddy_tray',
            makeRecessedPanel(0.17 * S, 0.048 * S, 0.12 * S, 0.010 * S, 0.034 * S, 0.005 * S, { upAxis: '+y' }),
            matChrome
        ));
        caddyTray.position.set(caddyX, L.tableH + 0.020 * S, caddyZ);
        const caddyHandle = makeMesh(
            'condiment_caddy_handle',
            makeTaperedTube([
                [caddyX - 0.06 * S, L.tableH + 0.03 * S, caddyZ],
                [caddyX - 0.06 * S, L.tableH + 0.155 * S, caddyZ],
                [caddyX + 0.06 * S, L.tableH + 0.155 * S, caddyZ],
                [caddyX + 0.06 * S, L.tableH + 0.03 * S, caddyZ]
            ], 0.006 * S, 10, 6),
            matChrome
        );
        propsGroup.add(caddyTray, caddyHandle);

        const rBottle = 0.026 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [rBottle, 0], [rBottle, 0.115 * S], [rBottle * 0.72, 0.135 * S],
            [rBottle * 0.76, 0.150 * S], [rBottle * 0.35, 0.165 * S], [rBottle * 0.12, 0.195 * S], [0, 0.195 * S]
        ], 10);
        const ketchup = makeMesh('prop_ketchup_bottle', bottleGeo, matKetchup);
        ketchup.position.set(caddyX - 0.036 * S, L.tableH + 0.012 * S, caddyZ + 0.015 * S);
        ketchup.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
        const mustard = makeMesh('prop_mustard_bottle', bottleGeo, matMustard);
        mustard.position.set(caddyX + 0.036 * S, L.tableH + 0.012 * S, caddyZ - 0.014 * S);
        mustard.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
        propsGroup.add(ketchup, mustard);
        bottleGeo.dispose();

        // Retro chrome napkin dispenser
        const napX = hasJukebox ? -0.22 * S : -0.18 * S;
        const napZ = -L.tableD * 0.5 + 0.16 * S;
        const napDisp = markNamedPart(makeMesh(
            'prop_napkin_dispenser',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.145 * S, 0.095 * S, 0.014 * S, 2, 2.4)),
            matChrome
        ));
        napDisp.position.set(napX, L.tableH + 0.070 * S, napZ);
        napDisp.rotation.y = 0.18;
        const napPaper = makeMesh(
            'prop_napkin_sheet',
            makeRoundedBox(0.082 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matPiping
        );
        napPaper.position.set(napX, L.tableH + 0.148 * S, napZ);
        napPaper.rotation.y = 0.18;
        propsGroup.add(napDisp, napPaper);

        // Chunky ceramic diner coffee mug
        const mugX = -0.16 * S;
        const mugZ = L.tableD * 0.24;
        const rMug = 0.042 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug * 0.88, 0], [rMug, 0.02 * S], [rMug, 0.092 * S],
            [rMug * 0.84, 0.092 * S], [rMug * 0.82, 0.076 * S], [0, 0.076 * S]
        ], 12);
        const mug = makeMesh('prop_coffee_mug', mugGeo, matMug);
        mug.position.set(mugX, L.tableH - 0.002 * S, mugZ);
        const mugHandle = makeMesh(
            'prop_coffee_mug_handle',
            makeTaperedTube([
                [mugX + rMug * 0.88, L.tableH + 0.072 * S, mugZ],
                [mugX + rMug + 0.026 * S, L.tableH + 0.064 * S, mugZ],
                [mugX + rMug + 0.026 * S, L.tableH + 0.026 * S, mugZ],
                [mugX + rMug * 0.88, L.tableH + 0.020 * S, mugZ]
            ], 0.008 * S, 8, 6),
            matMug
        );
        const coffeeGeo = makeLatheProfile([
            [0, 0], [rMug * 0.82, 0], [rMug * 0.82, 0.008 * S], [0, 0.008 * S]
        ], 10);
        const coffee = makeMesh('prop_coffee_liquid', coffeeGeo, matCoffee);
        coffee.position.set(mugX, L.tableH + 0.074 * S, mugZ);
        propsGroup.add(mug, mugHandle, coffee);
        mugGeo.dispose();
        coffeeGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    const seatOffZ = L.boothD * 0.24;
    addSocket('seat_point_1', animGroup, [-L.benchCenterX + 0.04 * S, L.seatH, -seatOffZ], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchCenterX + 0.04 * S, L.seatH, seatOffZ], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_3', animGroup, [L.benchCenterX - 0.04 * S, L.seatH, -seatOffZ], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_4', animGroup, [L.benchCenterX - 0.04 * S, L.seatH, seatOffZ], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_1', animGroup, [0.16 * S, L.tableH, L.tableD * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot_2', animGroup, [0.16 * S, L.tableH, -L.tableD * 0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(tableGroup, { name: 'col_diner_table', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchGroups[0], { name: 'col_diner_bench_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchGroups[1], { name: 'col_diner_bench_l', type: 'box', parentNode: animGroup, layer: 'prop' });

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