// Asset: artisan_tile_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Artisan glazed ceramic tile table with recessed mosaic bed, turned wood legs, brass hardware, prismatic drawer, and optional lower shelf.

export const meta = {
    id: 'artisan_tile_table',
    name: 'Artisan Ceramic Tile Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'tile', 'ceramic', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mediterranean_cobalt', options: ['mediterranean_cobalt', 'peranakan_jade', 'terracotta_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.50, step: 0.10 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Mosaic Table', values: { colorway: 'mediterranean_cobalt', accentColor: '', widthSpan: 1.20, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bistro Table', values: { colorway: 'terracotta_cream', accentColor: '', widthSpan: 0.90, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Peranakan Table', values: { colorway: 'peranakan_jade', accentColor: '', widthSpan: 1.50, hasLowerShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Glow', values: { colorway: 'mediterranean_cobalt', accentColor: '#FF9E2C', widthSpan: 1.20, hasLowerShelf: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Leg Jade Table', values: { colorway: 'peranakan_jade', accentColor: '#00E5FF', widthSpan: 1.30, hasLowerShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ceramic_tile_stool', 'terracotta_planter_stand', 'woven_rattan_sideboard', 'stained_glass_table_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mediterranean_cobalt', 'peranakan_jade', 'terracotta_cream'], 'mediterranean_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.50, 1.20);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mediterranean_cobalt: {
            wood: '#8A5A32', grout: '#D8CFC2', tileA: '#F6F1E7', tileB: '#2A63B8',
            brass: '#D4A24C', rattan: '#B98C56', darkFoot: '#343A42', glow: '#FF9E2C'
        },
        peranakan_jade: {
            wood: '#6B4226', grout: '#CFC9BE', tileA: '#FFF6E5', tileB: '#2E8B6E',
            brass: '#DCB054', rattan: '#A97B49', darkFoot: '#2E333B', glow: '#FFAE42'
        },
        terracotta_cream: {
            wood: '#9C6B3F', grout: '#DFD4C4', tileA: '#F7EFE2', tileB: '#C75D3B',
            brass: '#C99642', rattan: '#C49A68', darkFoot: '#3A414A', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mediterranean_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileCols = Math.max(4, Math.round(widthSpan / 0.22));
    const tileRows = 3;

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.75 * S,
        tableD: 0.74 * S,
        topThick: 0.064 * S,
        frameBorder: 0.052 * S,
        tileRecess: 0.022 * S,
        tileThick: 0.018 * S,
        groutGap: 0.010 * S,
        apronH: 0.125 * S,
        legH: 0.70 * S,
        legInsetX: 0.088 * S,
        legInsetZ: 0.088 * S,
        shelfY: 0.20 * S,
        drawerW: Math.min(0.46, widthSpan * 0.44) * S,
        drawerH: 0.098 * S,
        drawerD: 0.50 * S,
        drawerStroke: 0.28 * S,
        tileCols,
        tileRows,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matGrout = makeMat('mat_grout_bed', 'stone_mineral', {
        color: pal.grout, roughness: 0.88, metalness: 0.0, microKind: 'stone'
    });
    const matTileA = makeMat('mat_tile_primary', 'primary_surface', {
        color: pal.tileA, roughness: 0.18, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matTileB = makeMat('mat_tile_accent', 'secondary_trim', {
        color: pal.tileB, roughness: 0.20, metalness: 0.06, clearcoat: 0.60, clearcoatRoughness: 0.16
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRattan = makeMat('mat_rattan_basket', 'cloth_accent', {
        color: pal.rattan, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matFoot = makeMat('mat_foot_pad', 'secondary_trim', {
        color: pal.darkFoot, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matTileDecal = makeCanvasDecal('mat_tile_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = pal.tileB;
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.02;
        ctx.strokeRect(w * 0.15, h * 0.15, w * 0.70, h * 0.70);
        for (let i = 0; i < 8; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((i * Math.PI) / 4);
            ctx.fillStyle = i % 2 === 0 ? pal.tileB : pal.brass;
            ctx.beginPath();
            ctx.moveTo(0, -h * 0.04);
            ctx.quadraticCurveTo(w * 0.09, -h * 0.16, 0, -h * 0.30);
            ctx.quadraticCurveTo(-w * 0.09, -h * 0.16, 0, -h * 0.04);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.tileA;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.tileB;
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, { size: 512, roughness: 0.22, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mediterranean_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_grout_bed) matByName.mat_grout_bed.color.set(p.grout);
        if (matByName.mat_tile_primary) matByName.mat_tile_primary.color.set(p.tileA);
        if (matByName.mat_tile_accent) matByName.mat_tile_accent.color.set(p.tileB);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_rattan_basket) matByName.mat_rattan_basket.color.set(p.rattan);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Recessed Tabletop Frame + Grout Bed + Sculpted Ceramic Tile Mosaic
    const topFrameY = L.tableH - L.topThick * 0.5;
    const topFrame = markNamedPart(makeMesh(
        'table_top_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topThick, L.tableD, L.frameBorder, L.tileRecess, 0.010 * S, { upAxis: '+y' })),
        matWood
    ));
    topFrame.position.set(0, topFrameY, 0);
    animGroup.add(topFrame);

    const innerW = L.tableW - L.frameBorder * 2 - 0.008 * S;
    const innerD = L.tableD - L.frameBorder * 2 - 0.008 * S;
    const groutBedY = L.tableH - L.tileRecess + 0.005 * S;
    const groutBed = markNamedPart(makeMesh(
        'table_grout_bed',
        makeRoundedBox(innerW, 0.012 * S, innerD, 0.003 * S, 1, 2.5),
        matGrout
    ));
    groutBed.position.set(0, groutBedY, 0);
    animGroup.add(groutBed);

    const tileW = (innerW - L.groutGap * (L.tileCols + 1)) / L.tileCols;
    const tileD = (innerD - L.groutGap * (L.tileRows + 1)) / L.tileRows;
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, L.tileThick, tileD, Math.min(tileW, tileD) * 0.06, 1, 2.3));
    const tileBaseY = L.tableH - L.tileRecess + 0.008 * S + L.tileThick * 0.5;
    const midCol = Math.floor(L.tileCols / 2);
    const midRow = Math.floor(L.tileRows / 2);
    let centerTileMesh = null;

    for (let r = 0; r < L.tileRows; r++) {
        for (let c = 0; c < L.tileCols; c++) {
            const isCenter = c === midCol && r === midRow;
            const isAccent = ((r + c) % 2 === 1) && !isCenter;
            const tx = -innerW * 0.5 + L.groutGap + tileW * 0.5 + c * (tileW + L.groutGap);
            const tz = -innerD * 0.5 + L.groutGap + tileD * 0.5 + r * (tileD + L.groutGap);
            const tile = makeMesh(`ceramic_tile_${r}_${c}`, tileGeo, isAccent ? matTileB : matTileA);
            tile.position.set(tx, tileBaseY + (rand() - 0.5) * 0.0014 * S, tz);
            tile.rotation.set((rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.012);
            animGroup.add(tile);
            if (isCenter) centerTileMesh = tile;
        }
    }
    tileGeo.dispose();

    if (centerTileMesh) {
        mountSurfaceDecal('tile_center_rosette', centerTileMesh, matTileDecal, [tileW * 0.86, tileD * 0.86], {
            face: '+y', surfaceOffset: 0.0045
        });
    }

    // Corner brass clasps + rivets
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.topThick + 0.008 * S, 0.068 * S, 0.010 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 6, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.tableW * 0.5 - 0.026 * S);
            const cz = sz * (L.tableD * 0.5 - 0.026 * S);
            const clasp = makeMesh(`corner_clasp_${tag}`, claspGeo, matBrass);
            clasp.position.set(cx, topFrameY, cz);
            const riv = makeMesh(`corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(cx + sx * 0.008 * S, L.tableH + 0.005 * S, cz + sz * 0.008 * S);
            animGroup.add(clasp, riv);
        }
    }
    claspGeo.dispose();
    rivetGeo.dispose();

    // 2. Apron Frame (Front Drawer Bay, Recessed Side Panels, Detailed Rear Panel)
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.tableW - L.legInsetX * 2, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    const rearInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.014 * S, 0.005 * S, 1, 2.4));
    for (const offsetFrac of [-0.26, 0, 0.26]) {
        const rearTile = makeMesh(`rear_apron_tile_${offsetFrac === 0 ? 'c' : offsetFrac > 0 ? 'l' : 'r'}`, rearInlayGeo, offsetFrac === 0 ? matTileB : matTileA);
        rearTile.position.set(L.tableW * offsetFrac, apronY, -L.tableD * 0.5 + L.legInsetZ - 0.016 * S);
        animGroup.add(rearTile);
    }
    rearInlayGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.036 * S, L.apronH, L.tableD - L.legInsetZ * 2, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sgn * (L.tableW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(sideApron);
    }

    const frontSpanHalf = (L.tableW - L.legInsetX * 2 - L.drawerW - 0.024 * S) * 0.5;
    if (frontSpanHalf > 0.04 * S) {
        for (const sgn of [-1, 1]) {
            const fPanel = makeMesh(
                `table_apron_front_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(frontSpanHalf, L.apronH, 0.034 * S, 0.006 * S, 1, 2.5),
                matWood
            );
            fPanel.position.set(sgn * (L.drawerW * 0.5 + 0.012 * S + frontSpanHalf * 0.5), apronY, L.tableD * 0.5 - L.legInsetZ);
            animGroup.add(fPanel);
        }
    }

    // 3. Turned Wood Legs, Brass Ferrules, Rubber Glides & Side/Rear Stretchers
    const legGeo = makeLatheProfile([
        [0, 0.010 * S], [0.020 * S, 0.010 * S], [0.024 * S, 0.08 * S],
        [0.030 * S, 0.22 * S], [0.026 * S, 0.36 * S], [0.036 * S, 0.56 * S],
        [0.038 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.010 * S], [0.023 * S, 0.010 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const padGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.tableW * 0.5 - L.legInsetX);
            const lz = sz * (L.tableD * 0.5 - L.legInsetZ);
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const pad = makeMesh(`table_foot_pad_${tag}`, padGeo, matFoot);
            pad.position.set(lx, 0, lz);
            animGroup.add(leg, fer, pad);
        }
        const sideX = sx * (L.tableW * 0.5 - L.legInsetX);
        makeStrutBetween(
            `side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sideX, L.shelfY, -L.tableD * 0.5 + L.legInsetZ],
            [sideX, L.shelfY, L.tableD * 0.5 - L.legInsetZ],
            0.016 * S, matWood, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    padGeo.dispose();

    makeStrutBetween(
        'rear_stretcher',
        [-L.tableW * 0.5 + L.legInsetX, L.shelfY + 0.014 * S, -L.tableD * 0.5 + L.legInsetZ],
        [L.tableW * 0.5 - L.legInsetX, L.shelfY + 0.014 * S, -L.tableD * 0.5 + L.legInsetZ],
        0.015 * S, matWood, { parent: animGroup, embed: 0.018 * S }
    );

    // 4. Prismatic Sliding Drawer with Tile Inlay Front & Ceramic Coasters Inside
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot',
        animGroup,
        [0, apronY, L.tableD * 0.5 - L.legInsetZ],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerInlay = makeMesh(
        'drawer_tile_inlay',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.64, L.drawerH * 0.44, 0.010 * S, 0.004 * S, 1, 2.4)),
        matTileB
    );
    drawerInlay.position.set(0, 0, 0.022 * S);

    const drawerPull = makeMesh(
        'table_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.036 * S);

    const rCoaster = 0.044 * S;
    const coasterGeo = makeLatheProfile([[0, 0], [rCoaster, 0], [rCoaster, 0.009 * S], [rCoaster * 0.86, 0.011 * S], [0, 0.011 * S]], 12);
    const coasterA = makeMesh('drawer_coaster_a', coasterGeo, matTileA);
    coasterA.position.set(-0.08 * S, -L.drawerH * 0.28, -L.drawerD * 0.35);
    const coasterB = makeMesh('drawer_coaster_b', coasterGeo, matTileB);
    coasterB.position.set(-0.072 * S, -L.drawerH * 0.28 + 0.011 * S, -L.drawerD * 0.33);
    coasterGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, drawerInlay, drawerPull, coasterA, coasterB);

    // 5. Optional Slatted Lower Shelf + Woven Rattan Storage Basket
    if (hasLowerShelf) {
        const shelfSpanW = L.tableW - L.legInsetX * 2 + 0.016 * S;
        const railZ = L.tableD * 0.5 - L.legInsetZ - 0.045 * S;
        const railGeo = makeRoundedBox(shelfSpanW, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const rail = makeMesh(`shelf_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matWood);
            rail.position.set(0, L.shelfY + 0.016 * S, sz * railZ);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const slatCount = Math.max(5, Math.round(widthSpan * 5));
        const slatAreaW = shelfSpanW - 0.08 * S;
        const slatW = (slatAreaW / slatCount) * 0.72;
        const slatD = L.tableD - L.legInsetZ * 2 - 0.04 * S;
        const slatGeo = makeRoundedBox(slatW, 0.016 * S, slatD, 0.004 * S, 1, 2.5);
        for (let i = 0; i < slatCount; i++) {
            const sx = -slatAreaW * 0.5 + (i + 0.5) * (slatAreaW / slatCount);
            const slat = makeMesh(`shelf_slat_${i}`, slatGeo, matWood);
            slat.position.set(sx, L.shelfY + 0.030 * S, 0);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const basketW = Math.min(0.32, widthSpan * 0.28) * S;
        const basketH = 0.14 * S;
        const basketD = 0.26 * S;
        const basket = markNamedPart(makeMesh(
            'shelf_woven_basket',
            makeRecessedPanel(basketW, basketH, basketD, 0.022 * S, basketH * 0.78, 0.012 * S, { upAxis: '+y' }),
            matRattan
        ));
        basket.position.set(-L.tableW * 0.20, L.shelfY + 0.034 * S + basketH * 0.5, 0.02 * S);
        basket.rotation.y = 0.06;
        animGroup.add(basket);
    }

    // 6. Tabletop Ceramic Lantern & Espresso Cup Vignette (Localized Night Glow)
    const lx = -L.tableW * 0.31;
    const lz = -L.tableD * 0.22;
    const rLantern = 0.056 * S;
    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [rLantern, 0], [rLantern * 1.06, 0.028 * S], [rLantern * 0.90, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const lanternBase = markNamedPart(makeMesh('table_lantern_base', lanternBaseGeo, matTileB));
    lanternBase.position.set(lx, L.tableH - 0.004 * S, lz);

    const lanternGlassGeo = makeLatheProfile([
        [0, 0], [rLantern * 0.80, 0], [rLantern * 0.86, 0.065 * S], [rLantern * 0.74, 0.135 * S], [0, 0.135 * S]
    ], 14);
    const lanternGlass = makeMesh('table_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lx, L.tableH + 0.036 * S, lz);

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [rLantern * 0.88, 0], [rLantern * 0.62, 0.032 * S], [rLantern * 0.22, 0.048 * S], [0, 0.052 * S]
    ], 14);
    const lanternCap = makeMesh('table_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lx, L.tableH + 0.166 * S, lz);

    const lanternCore = makeMesh('table_lantern_core', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    lanternCore.position.set(lx, L.tableH + 0.095 * S, lz);

    const rMug = 0.036 * S;
    const mugGeo = makeLatheProfile([
        [0, 0], [rMug * 0.84, 0], [rMug, 0.018 * S], [rMug * 0.98, 0.072 * S], [rMug * 0.82, 0.072 * S], [rMug * 0.80, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const mug = makeMesh('table_ceramic_mug', mugGeo, matTileA);
    mug.position.set(lx + 0.125 * S, L.tableH - 0.003 * S, lz + 0.055 * S);
    mug.rotation.y = 0.45;

    animGroup.add(lanternBase, lanternGlass, lanternCap, lanternCore, mug);
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCapGeo.dispose();
    mugGeo.dispose();

    // 7. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (hasLowerShelf) {
        addSocket('slot_1', animGroup, [L.tableW * 0.18, L.shelfY + 0.036 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addAutoCollider(animGroup, { name: 'col_tile_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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