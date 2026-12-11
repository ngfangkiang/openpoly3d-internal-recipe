// Asset: guild_master_oak_desk | Pack: interior | OpenPoly3D V1.0 Recipe
// Guild Master Oak Desk — Pedestal executive oak desk with sliding parchment drawers,
// recessed vault cabinet, rear wainscoted modesty panel, optional pigeonhole hutch, and brass lantern.

export const meta = {
    id: 'guild_master_oak_desk',
    name: 'Guild Master Oak Desk',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['desk', 'furniture', 'guild', 'oak', 'medieval', 'fantasy', 'study', 'artisan', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak_brass', options: ['aged_oak_brass', 'ebony_iron', 'royal_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.30, max: 1.85, step: 0.05 },
        hasHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Guild Master Oak', values: { colorway: 'aged_oak_brass', accentColor: '', widthSpan: 1.56, hasHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scribe Table', values: { colorway: 'ebony_iron', accentColor: '', widthSpan: 1.30, hasHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archivist Desk', values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 1.85, hasHutch: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Ledger Watch', values: { colorway: 'aged_oak_brass', accentColor: '#FF9E2C', widthSpan: 1.65, hasHutch: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Mahogany Desk', values: { colorway: 'royal_mahogany', accentColor: '#00E5FF', widthSpan: 1.50, hasHutch: false, openAmount: 0.50, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['guild_master_leather_chair', 'guild_oak_bookshelf', 'guild_wax_seal_strongbox', 'guild_brass_astrolabe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak_brass', 'ebony_iron', 'royal_mahogany'], 'aged_oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.85, 1.56);
    const hasHutch = options.hasHutch !== undefined ? Boolean(options.hasHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_oak_brass: {
            wood: '#8E5F36', darkWood: '#5E3B1E', leather: '#2E5B46',
            brass: '#D4A24C', iron: '#3A414A', parchment: '#F2E5C9',
            seal: '#B82E3A', glow: '#FF9E2C', bookB: '#2F5588'
        },
        ebony_iron: {
            wood: '#4B443E', darkWood: '#2F2A26', leather: '#5A2A32',
            brass: '#B8C4D0', iron: '#2B3038', parchment: '#EAE0CC',
            seal: '#C93B4B', glow: '#66D9FF', bookB: '#3B6E52'
        },
        royal_mahogany: {
            wood: '#7A3528', darkWood: '#4E1F17', leather: '#24405C',
            brass: '#E0B252', iron: '#3B3438', parchment: '#F5EAD2',
            seal: '#A8263C', glow: '#FFB347', bookB: '#6E3B78'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.80 * S;
    const topThick = 0.062 * S;
    const footH = 0.065 * S;
    const plinthH = 0.045 * S;
    const pedBaseY = footH + plinthH;
    const pedW = Math.min(0.43 * S, deskW * 0.285);
    const pedH = deskH - topThick - pedBaseY + 0.012 * S;
    const pedD = deskD - 0.11 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.055 * S;
    const kneeW = deskW - pedW * 2 - 0.11 * S;
    const apronH = 0.135 * S;
    const drawerStroke = 0.28 * S;
    const hutchW = deskW - 0.12 * S;
    const hutchH = 0.31 * S;
    const hutchD = 0.22 * S;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick, footH, plinthH, pedBaseY,
        pedW, pedH, pedD, pedX, kneeW, apronH, drawerStroke,
        hutchW, hutchH, hutchD,
        smoothness: roleProfile.smoothness || 2.35,
        rFoot: 0.036 * S, rRing: 0.020 * S, rScroll: 0.022 * S, rFlame: 0.022 * S
    });

    const matOak = makeMat('mat_oak_primary', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', weathering: 'subtle'
    });
    const matDarkOak = makeMat('mat_oak_dark', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02,
        microKind: 'wood', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_blotter', 'cloth_accent', {
        color: pal.leather, roughness: 0.82, metalness: 0.02,
        microKind: 'leather', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, microKind: 'metal'
    });
    const matIron = makeMat('mat_iron_straps', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52,
        hdrMetalness: 0.84, microKind: 'metal'
    });
    const matParchment = makeMat('mat_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth'
    });
    const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.seal, roughness: 0.36, metalness: 0.04
    });
    const matBookB = makeMat('mat_book_alt', 'cloth_accent', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E8F4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const decalCharter = makeCanvasDecal('decal_guild_charter', (ctx, w, h) => {
        ctx.fillStyle = '#F2E5C9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5432';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = '#4A2E19';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('GUILD CHARTER', w * 0.5, 84, w - 90);
        ctx.strokeStyle = '#8C5B32';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(76, 102);
        ctx.lineTo(w - 76, 102);
        ctx.stroke();
        ctx.fillStyle = '#5C3D24';
        for (let i = 0; i < 6; i++) {
            const ly = 142 + i * 34;
            const lw = (i % 3 === 2) ? w * 0.48 : w * 0.66;
            ctx.fillRect(72, ly, lw, 6);
        }
        ctx.strokeStyle = '#7A4E28';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.74, 58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.72, h * 0.74 - 46);
        ctx.lineTo(w * 0.72, h * 0.74 + 46);
        ctx.moveTo(w * 0.72 - 46, h * 0.74);
        ctx.lineTo(w * 0.72 + 46, h * 0.74);
        ctx.stroke();
        ctx.fillStyle = '#A8263C';
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.76, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E0B252';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('G', w * 0.28, h * 0.76 + 10, 48);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

    const decalCrest = makeCanvasDecal('decal_guild_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#4A2C16';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B454';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.45, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.32, cy + r * 0.52);
        ctx.lineTo(cx, cy + r * 0.68);
        ctx.lineTo(cx - r * 0.32, cy + r * 0.52);
        ctx.lineTo(cx - r * 0.45, cy - r * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3B2210';
        ctx.font = 'bold 52px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('GM', cx, cy + 18, r * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_primary) matByName.mat_oak_primary.color.set(p.wood);
        if (matByName.mat_oak_dark) matByName.mat_oak_dark.color.set(p.darkWood);
        if (matByName.mat_leather_blotter) matByName.mat_leather_blotter.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_iron_straps) matByName.mat_iron_straps.color.set(p.iron);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_book_alt) matByName.mat_book_alt.color.set(p.bookB);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(g);
            setDayEmissive(matByName.mat_candle_glow, g, 0.35);
            setNightEmissive(matByName.mat_candle_glow, g, 1.85);
        }
    });

    // ---- 1. Tabletop Slab, Under-Molding, Brass Corners & Leather Blotter ----
    const topMesh = markNamedPart(makeMesh(
        'desk_oak_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, L.smoothness)),
        matOak
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const topTrim = makeMesh(
        'desk_top_under_molding',
        makeRoundedBox(L.deskW - 0.036 * S, 0.022 * S, L.deskD - 0.036 * S, 0.008 * S, 2, 2.4),
        matDarkOak
    );
    topTrim.position.set(0, L.deskH - L.topThick - 0.007 * S, 0);
    animGroup.add(topTrim);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.topThick + 0.010 * S, 0.085 * S, 0.012 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.deskW * 0.5 - 0.036 * S);
            const cz = sz * (L.deskD * 0.5 - 0.036 * S);
            const cap = makeMesh(`desk_corner_bracket_${tag}`, cornerGeo, matBrass);
            cap.position.set(cx, L.deskH - L.topThick * 0.5, cz);
            animGroup.add(cap);
            const riv = makeMesh(`desk_corner_rivet_${tag}`, rivetGeo, matIron);
            riv.position.set(cx - sx * 0.016 * S, L.deskH + 0.005 * S, cz - sz * 0.016 * S);
            animGroup.add(riv);
        }
    }
    cornerGeo.dispose();

    const blotterW = Math.min(0.68 * S, L.deskW * 0.44);
    const blotterD = L.deskD * 0.50;
    const blotter = markNamedPart(makeMesh(
        'desk_leather_blotter',
        makeRoundedBox(blotterW, 0.010 * S, blotterD, 0.004 * S, 2, 2.5),
        matLeather
    ));
    blotter.position.set(0, L.deskH + 0.005 * S, 0.09 * S);
    animGroup.add(blotter);

    const tabGeo = makeRoundedBox(0.032 * S, 0.013 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tab = makeMesh(`blotter_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tabGeo, matBrass);
            tab.position.set(sx * (blotterW * 0.5 - 0.012 * S), L.deskH + 0.0065 * S, 0.09 * S + sz * (blotterD * 0.5 - 0.012 * S));
            animGroup.add(tab);
        }
    }
    tabGeo.dispose();

    // ---- 2. Turned Oak Bun Feet & Pedestal Plinths ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.72, 0], [L.rFoot * 1.05, L.footH * 0.42],
        [L.rFoot * 0.78, L.footH * 0.78], [L.rFoot * 0.92, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.028 * S, L.plinthH, L.pedD + 0.028 * S, 0.010 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedX;
        const plinth = markNamedPart(makeMesh(`pedestal_plinth_${sideTag}`, plinthGeo, matDarkOak));
        plinth.position.set(px, L.footH + L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        for (const fx of [-1, 1]) {
            for (const fz of [-1, 1]) {
                const fMesh = makeMesh(`desk_foot_${sideTag}_${fx > 0 ? 'o' : 'i'}_${fz > 0 ? 'f' : 'b'}`, footGeo, matDarkOak);
                fMesh.position.set(px + fx * (L.pedW * 0.5 - 0.055 * S), 0, fz * (L.pedD * 0.5 - 0.065 * S));
                animGroup.add(fMesh);
            }
        }
    }
    footGeo.dispose();
    plinthGeo.dispose();

    // ---- 3. Left Pedestal (+X): 3-Tier Drawer Bank (Top Drawer Articulated Prismatic Slide) ----
    const pedCenterY = L.pedBaseY + L.pedH * 0.5 - 0.006 * S;
    const pedLBody = markNamedPart(makeMesh(
        'pedestal_left_case',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.030 * S, L.pedD * 0.65, 0.008 * S, { upAxis: '+z' }),
        matOak
    ));
    pedLBody.position.set(L.pedX, pedCenterY, 0);
    animGroup.add(pedLBody);

    const pedSidePanelL = makeMesh(
        'pedestal_left_outer_wainscot',
        makeRecessedPanel(0.022 * S, L.pedH - 0.08 * S, L.pedD - 0.09 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' }),
        matDarkOak
    );
    pedSidePanelL.position.set(L.pedX + L.pedW * 0.5 + 0.004 * S, pedCenterY, 0);
    animGroup.add(pedSidePanelL);

    const pedDrawerH = (L.pedH - 0.09 * S) / 3;
    const pedDrawerW = L.pedW - 0.068 * S;
    const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.012 * S, 0.005 * S, 1, 2.5));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 8, 14);

    // Top-left sliding drawer (prismatic_slide)
    const topDrawerY = pedCenterY + pedDrawerH + 0.010 * S;
    const drawerTopLPivot = markNamedPart(mountPivotAtLocal('drawer_top_l_pivot', animGroup, [L.pedX, topDrawerY, L.pedD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerTopLOff = makeOffsetGroup(drawerTopLPivot, 'drawer_top_l_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const topDrawerD = L.pedD * 0.72;
    const topDrawerBox = markNamedPart(makeMesh(
        'drawer_top_l_box',
        makeRecessedPanel(pedDrawerW - 0.012 * S, pedDrawerH - 0.016 * S, topDrawerD, 0.018 * S, (pedDrawerH - 0.016 * S) * 0.75, 0.005 * S, { upAxis: '+y' }),
        matDarkOak
    ));
    topDrawerBox.position.set(0, 0, -topDrawerD * 0.5);
    const topDrawerFront = makeMesh(
        'drawer_top_l_front',
        bakeConvexEdgeHighlight(makeRoundedBox(pedDrawerW + 0.016 * S, pedDrawerH - 0.008 * S, 0.026 * S, 0.007 * S, 2, 2.4)),
        matOak
    );
    topDrawerFront.position.set(0, 0, 0.012 * S);
    const topPullPlate = makeMesh('drawer_top_l_plate', pullPlateGeo, matBrass);
    topPullPlate.position.set(0, 0, 0.028 * S);
    const topPullRing = makeMesh('drawer_top_l_ring', ringGeo, matBrass);
    topPullRing.position.set(0, -0.012 * S, 0.036 * S);
    topPullRing.rotation.x = 0.25;
    // Rolled scroll inside top drawer
    const innerScroll = makeMesh('drawer_inner_scroll', makeLatheProfile([[0, -0.10 * S], [0.018 * S, -0.10 * S], [0.018 * S, 0.10 * S], [0, 0.10 * S]], 10), matParchment);
    innerScroll.rotation.z = Math.PI * 0.5;
    innerScroll.rotation.y = 0.18;
    innerScroll.position.set(0, -0.022 * S, -topDrawerD * 0.36);
    drawerTopLOff.add(topDrawerBox, topDrawerFront, topPullPlate, topPullRing, innerScroll);

    // Middle & Bottom left drawers (sculpted recessed fronts)
    for (let i = 0; i < 2; i++) {
        const dy = pedCenterY - i * (pedDrawerH + 0.010 * S);
        const df = makeMesh(
            `drawer_left_tier_${i + 2}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pedDrawerW + 0.016 * S, pedDrawerH - 0.008 * S, 0.028 * S, 0.007 * S, 2, 2.4)),
            matOak
        );
        df.position.set(L.pedX, dy, L.pedD * 0.5 - 0.006 * S);
        const dp = makeMesh(`drawer_left_plate_${i + 2}`, pullPlateGeo, matBrass);
        dp.position.set(L.pedX, dy, L.pedD * 0.5 + 0.010 * S);
        const dr = makeMesh(`drawer_left_ring_${i + 2}`, ringGeo, matBrass);
        dr.position.set(L.pedX, dy - 0.012 * S, L.pedD * 0.5 + 0.018 * S);
        dr.rotation.x = 0.22;
        animGroup.add(df, dp, dr);
    }

    // ---- 4. Right Pedestal (-X): Openable Guild Vault Cabinet (Recessed Cavity + Outward +Z Door) ----
    const pedRBody = markNamedPart(makeMesh(
        'pedestal_right_vault_case',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.032 * S, L.pedD * 0.72, 0.008 * S, { upAxis: '+z' }),
        matOak
    ));
    pedRBody.position.set(-L.pedX, pedCenterY, 0);
    animGroup.add(pedRBody);

    const pedSidePanelR = makeMesh(
        'pedestal_right_outer_wainscot',
        makeRecessedPanel(0.022 * S, L.pedH - 0.08 * S, L.pedD - 0.09 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' }),
        matDarkOak
    );
    pedSidePanelR.position.set(-L.pedX - L.pedW * 0.5 - 0.004 * S, pedCenterY, 0);
    animGroup.add(pedSidePanelR);

    // Interior shelf & iron-bound guild strongbox inside recessed right cabinet
    const innerShelf = makeMesh(
        'vault_interior_shelf',
        makeRoundedBox(L.pedW - 0.072 * S, 0.022 * S, L.pedD * 0.64, 0.005 * S, 1, 2.5),
        matDarkOak
    );
    innerShelf.position.set(-L.pedX, pedCenterY + 0.02 * S, -0.02 * S);
    const strongbox = makeMesh(
        'vault_inner_strongbox',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.58, 0.14 * S, 0.22 * S, 0.012 * S, 2, 2.4)),
        matIron
    );
    strongbox.position.set(-L.pedX, pedCenterY - L.pedH * 0.24, 0.02 * S);
    const strongboxBand = makeMesh(
        'vault_strongbox_clasp',
        makeRoundedBox(0.036 * S, 0.055 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    strongboxBand.position.set(-L.pedX, pedCenterY - L.pedH * 0.23, 0.135 * S);
    animGroup.add(innerShelf, strongbox, strongboxBand);

    // Articulated right-pedestal cabinet door hinged on outer -X edge, swinging outward toward +Z (rotation.y < 0)
    const doorW = L.pedW - 0.052 * S;
    const doorH = L.pedH - 0.056 * S;
    const doorHingeX = -L.pedX - doorW * 0.5;
    const doorHingeZ = L.pedD * 0.5 + 0.006 * S;
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, pedCenterY, doorHingeZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.45, 0] });
    const doorPanel = markNamedPart(makeMesh(
        'vault_door_panel',
        makeRecessedPanel(doorW, doorH, 0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matOak
    ));
    doorPanel.position.set(doorW * 0.5, 0, 0.010 * S);
    const doorHandlePlate = makeMesh('vault_door_plate', pullPlateGeo, matBrass);
    doorHandlePlate.position.set(doorW - 0.048 * S, 0.03 * S, 0.028 * S);
    const doorHandleRing = makeMesh('vault_door_ring', ringGeo, matBrass);
    doorHandleRing.position.set(doorW - 0.048 * S, 0.018 * S, 0.036 * S);
    doorHandleRing.rotation.x = 0.22;
    doorROff.add(doorPanel, doorHandlePlate, doorHandleRing);

    for (const hy of [-doorH * 0.32, doorH * 0.32]) {
        const strap = makeMesh(`vault_door_hinge_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.082 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron);
        strap.position.set(0.036 * S, hy, 0.026 * S);
        doorROff.add(strap);
    }

    // ---- 5. Center Kneehole Apron, Sliding Parchment Drawer & Rear Wainscoted Modesty Panel ----
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const centerDrawerW = L.kneeW - 0.056 * S;
    const centerDrawerH = L.apronH - 0.028 * S;
    const centerDrawerD = L.pedD * 0.68;

    const drawerCenterPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, apronY, L.pedD * 0.5 - 0.016 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerCenterOff = makeOffsetGroup(drawerCenterPivot, 'drawer_center_offset', { pos: [0, 0, openAmount * L.drawerStroke * 0.85] });
    const centerBox = markNamedPart(makeMesh(
        'drawer_center_box',
        makeRecessedPanel(centerDrawerW, centerDrawerH, centerDrawerD, 0.018 * S, centerDrawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matDarkOak
    ));
    centerBox.position.set(0, 0, -centerDrawerD * 0.5);
    const centerFront = makeMesh(
        'drawer_center_front',
        bakeConvexEdgeHighlight(makeRoundedBox(centerDrawerW + 0.018 * S, centerDrawerH + 0.008 * S, 0.026 * S, 0.007 * S, 2, 2.4)),
        matOak
    );
    centerFront.position.set(0, 0, 0.010 * S);
    const centerPlate = makeMesh('drawer_center_plate', pullPlateGeo, matBrass);
    centerPlate.position.set(0, 0, 0.026 * S);
    const centerRing = makeMesh('drawer_center_ring', ringGeo, matBrass);
    centerRing.position.set(0, -0.012 * S, 0.034 * S);
    centerRing.rotation.x = 0.25;
    drawerCenterOff.add(centerBox, centerFront, centerPlate, centerRing);

    pullPlateGeo.dispose();
    ringGeo.dispose();

    // Rear wainscoted modesty panel (rich BACK 3/4 hero detail)
    const backModestyH = L.pedH - 0.04 * S;
    const backPanelW = L.deskW - 0.14 * S;
    const backPanel = markNamedPart(makeMesh(
        'desk_rear_wainscot_panel',
        makeRecessedPanel(backPanelW, backModestyH, 0.038 * S, 0.036 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matOak
    ));
    backPanel.position.set(0, pedCenterY, -L.pedD * 0.5 - 0.004 * S);
    animGroup.add(backPanel);

    for (const sx of [-1, 1]) {
        const pilaster = makeMesh(
            `desk_rear_pilaster_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, backModestyH + 0.014 * S, 0.046 * S, 0.008 * S, 2, 2.4)),
            matDarkOak
        );
        pilaster.position.set(sx * (L.kneeW * 0.5 + 0.010 * S), pedCenterY, -L.pedD * 0.5 - 0.006 * S);
        animGroup.add(pilaster);
        const strap = makeMesh(
            `desk_rear_iron_strap_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, backModestyH * 0.78, 0.012 * S, 0.004 * S, 1, 2.5),
            matIron
        );
        strap.position.set(sx * (L.kneeW * 0.5 + 0.010 * S), pedCenterY, -L.pedD * 0.5 - 0.030 * S);
        animGroup.add(strap);
    }

    // Rear brass guild crest plaque mounted strictly proud of rear modesty panel via mountOnBounds
    const rearMedallion = markNamedPart(makeMesh(
        'desk_rear_crest_plaque',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.102 * S, 0.010 * S], [0.090 * S, 0.020 * S], [0, 0.020 * S]], 16),
        matBrass
    ));
    rearMedallion.rotation.x = -Math.PI * 0.5;
    mountOnBounds(rearMedallion, backPanel, '-z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('decal_rear_guild_crest', rearMedallion, decalCrest, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- 6. Optional Raised Oak Pigeonhole Hutch + Brass Candle Lantern ----
    const hutchZ = -L.deskD * 0.5 + L.hutchD * 0.5 + 0.032 * S;
    let lanternX = L.deskW * 0.36;
    let lanternBaseY = L.deskH;
    let lanternZ = -L.deskD * 0.26;

    if (hasHutch) {
        const hutchBody = markNamedPart(makeMesh(
            'desk_hutch_body',
            makeRecessedPanel(L.hutchW, L.hutchH, L.hutchD, 0.026 * S, L.hutchD * 0.78, 0.006 * S, { upAxis: '+z' }),
            matOak
        ));
        hutchBody.position.set(0, L.deskH + L.hutchH * 0.5 - 0.006 * S, hutchZ);
        animGroup.add(hutchBody);

        const hutchCrown = makeMesh(
            'desk_hutch_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW + 0.042 * S, 0.036 * S, L.hutchD + 0.036 * S, 0.010 * S, 2, 2.4)),
            matDarkOak
        );
        hutchCrown.position.set(0, L.deskH + L.hutchH + 0.008 * S, hutchZ);
        animGroup.add(hutchCrown);

        // Pigeonhole dividers inside hutch cavity
        for (const sx of [-1, 1]) {
            const div = makeMesh(
                `hutch_divider_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.022 * S, L.hutchH - 0.042 * S, L.hutchD * 0.76, 0.004 * S, 1, 2.5),
                matDarkOak
            );
            div.position.set(sx * (L.hutchW * 0.18), L.deskH + L.hutchH * 0.5 - 0.006 * S, hutchZ + 0.012 * S);
            animGroup.add(div);
        }

        // Front brass guild crest medallion on hutch crown
        const frontCrest = makeMesh(
            'hutch_front_crest_medallion',
            makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.008 * S], [0.052 * S, 0.016 * S], [0, 0.016 * S]], 14),
            matBrass
        );
        frontCrest.rotation.x = Math.PI * 0.5;
        mountOnBounds(frontCrest, hutchCrown, '+z', 0.002 * S, [0, 0.008 * S, 0], animGroup);
        mountSurfaceDecal('decal_hutch_front_crest', frontCrest, decalCrest, [0.095 * S, 0.095 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Rolled scrolls tucked into left & right pigeonholes
        const cubbyScrollGeo = makeLatheProfile([[0, -0.075 * S], [L.rScroll, -0.075 * S], [L.rScroll, 0.075 * S], [0, 0.075 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const sc = makeMesh(`hutch_cubby_scroll_${i + 1}`, cubbyScrollGeo, matParchment);
            sc.rotation.x = Math.PI * 0.5;
            sc.rotation.z = (rand() - 0.5) * 0.12;
            sc.position.set(-L.hutchW * 0.34 + (i - 1) * 0.052 * S, L.deskH + 0.046 * S + (i === 1 ? 0.036 * S : 0), hutchZ + 0.04 * S);
            animGroup.add(sc);
        }
        cubbyScrollGeo.dispose();

        // Upright small ledgers in center cubby
        for (let i = 0; i < 3; i++) {
            const bk = makeMesh(
                `hutch_ledger_${i + 1}`,
                makeRoundedBox(0.032 * S, 0.185 * S, 0.145 * S, 0.006 * S, 1, 2.5),
                i === 1 ? matBookB : matLeather
            );
            bk.position.set(-0.045 * S + i * 0.042 * S, L.deskH + 0.112 * S, hutchZ + 0.015 * S);
            bk.rotation.z = (i === 2 ? -0.14 : (rand() - 0.5) * 0.04);
            animGroup.add(bk);
        }

        lanternX = L.hutchW * 0.36;
        lanternBaseY = L.deskH + L.hutchH + 0.026 * S;
        lanternZ = hutchZ;
    }

    // ---- 7. Hero Asymmetric Brass Guild Candle Lantern ----
    const lBase = markNamedPart(makeMesh(
        'guild_lantern_base',
        makeLatheProfile([[0, 0], [0.064 * S, 0], [0.056 * S, 0.016 * S], [0.046 * S, 0.028 * S], [0, 0.028 * S]], 12),
        matBrass
    ));
    lBase.position.set(lanternX, lanternBaseY - 0.004 * S, lanternZ);
    const lGlass = makeMesh(
        'guild_lantern_glass',
        makeRoundedBox(0.088 * S, 0.135 * S, 0.088 * S, 0.016 * S, 2, 2.4),
        matGlass, false
    );
    lGlass.position.set(lanternX, lanternBaseY + 0.092 * S, lanternZ);
    const lCap = makeMesh(
        'guild_lantern_cap',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.048 * S, 0.036 * S], [0.018 * S, 0.056 * S], [0, 0.062 * S]], 12),
        matBrass
    );
    lCap.position.set(lanternX, lanternBaseY + 0.156 * S, lanternZ);
    const lRing = makeMesh('guild_lantern_ring', new THREE.TorusGeometry(0.020 * S, 0.004 * S, 8, 12), matBrass);
    lRing.position.set(lanternX, lanternBaseY + 0.228 * S, lanternZ);
    const lCandle = makeMesh(
        'guild_lantern_candle',
        makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.056 * S], [0, 0.058 * S]], 10),
        matParchment
    );
    lCandle.position.set(lanternX, lanternBaseY + 0.024 * S, lanternZ);
    const lFlame = markNamedPart(makeMesh(
        'guild_lantern_flame',
        new THREE.SphereGeometry(L.rFlame, 10, 8),
        matGlow, false
    ));
    lFlame.scale.set(0.75, 1.45, 0.75);
    lFlame.position.set(lanternX, lanternBaseY + 0.098 * S, lanternZ);
    animGroup.add(lBase, lGlass, lCap, lRing, lCandle, lFlame);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `guild_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [lanternX + sx * 0.044 * S, lanternBaseY + 0.018 * S, lanternZ + sz * 0.044 * S],
                [lanternX + sx * 0.044 * S, lanternBaseY + 0.162 * S, lanternZ + sz * 0.044 * S],
                0.005 * S, matIron, { parent: animGroup, embed: 0.006 * S }
            );
        }
    }

    // ---- 8. Tabletop Guild Props (Charter Scroll, Wax Seal, Inkwell & Quill, Stacked Grimoires) ----
    const charterW = Math.min(0.38 * S, blotterW * 0.62);
    const charterD = blotterD * 0.66;
    const charterSheet = markNamedPart(makeMesh(
        'guild_charter_sheet',
        makeRoundedBox(charterW, 0.006 * S, charterD, 0.002 * S, 1, 2.5),
        matParchment
    ));
    charterSheet.position.set(-0.02 * S, L.deskH + 0.013 * S, 0.10 * S);
    charterSheet.rotation.y = -0.05;
    animGroup.add(charterSheet);
    mountSurfaceDecal('decal_guild_charter_top', charterSheet, decalCharter, [charterW * 0.92, charterD * 0.92], {
        face: '+y', surfaceOffset: 0.0045
    });

    const rollGeo = makeLatheProfile([[0, -charterD * 0.52], [0.016 * S, -charterD * 0.52], [0.016 * S, charterD * 0.52], [0, charterD * 0.52]], 10);
    for (const sx of [-1, 1]) {
        const roll = makeMesh(`guild_charter_roll_${sx > 0 ? 'l' : 'r'}`, rollGeo, matParchment);
        roll.rotation.x = Math.PI * 0.5;
        roll.rotation.z = 0.05;
        roll.position.set(-0.02 * S + sx * (charterW * 0.5 + 0.004 * S), L.deskH + 0.022 * S, 0.10 * S - sx * 0.010 * S);
        animGroup.add(roll);
    }
    rollGeo.dispose();

    const waxSeal = makeMesh(
        'guild_charter_wax_seal',
        makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.008 * S], [0, 0.009 * S]], 12),
        matSeal
    );
    waxSeal.position.set(-0.09 * S, L.deskH + 0.016 * S, 0.17 * S);
    animGroup.add(waxSeal);

    // Brass Inkwell & Feather Quill (+X front-mid area)
    const inkX = blotterW * 0.5 + 0.12 * S;
    const inkZ = 0.10 * S;
    const inkwell = markNamedPart(makeMesh(
        'guild_brass_inkwell',
        makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.018 * S], [0.026 * S, 0.044 * S], [0.018 * S, 0.058 * S], [0.024 * S, 0.064 * S], [0, 0.064 * S]], 12),
        matBrass
    ));
    inkwell.position.set(inkX, L.deskH - 0.002 * S, inkZ);
    const quillShaft = makeMesh(
        'guild_quill_shaft',
        makeTaperedTube([[0, 0, 0], [0.03 * S, 0.08 * S, -0.02 * S], [0.08 * S, 0.19 * S, -0.05 * S]], [0.004 * S, 0.003 * S, 0.0015 * S], 10, 6),
        matParchment
    );
    quillShaft.position.set(inkX, L.deskH + 0.052 * S, inkZ);
    const quillVane = makeMesh(
        'guild_quill_vane',
        makeBeveledExtrude([[0, 0], [0.022 * S, 0.04 * S], [0.016 * S, 0.12 * S], [0, 0.14 * S], [-0.014 * S, 0.09 * S]], 0.005 * S, 0.0015 * S),
        matSeal
    );
    quillVane.position.set(inkX + 0.026 * S, L.deskH + 0.118 * S, inkZ - 0.016 * S);
    quillVane.rotation.set(-0.26, 0.35, -0.36);
    animGroup.add(inkwell, quillShaft, quillVane);

    // Stacked Leather Grimoires (-X tabletop wing)
    const bookX = -L.deskW * 0.35;
    const bookZ = 0.08 * S;
    const bookBot = markNamedPart(makeMesh(
        'guild_grimoire_bottom',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.28 * S, 0.008 * S, 2, 2.4)),
        matBookB
    ));
    bookBot.position.set(bookX, L.deskH + 0.020 * S, bookZ);
    bookBot.rotation.y = 0.12;
    const bookTop = makeMesh(
        'guild_grimoire_top',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.038 * S, 0.24 * S, 0.007 * S, 2, 2.4)),
        matSeal
    );
    bookTop.position.set(bookX + 0.012 * S, L.deskH + 0.060 * S, bookZ - 0.010 * S);
    bookTop.rotation.y = -0.16;
    const bookClasp = makeMesh(
        'guild_grimoire_clasp',
        makeRoundedBox(0.018 * S, 0.032 * S, 0.046 * S, 0.003 * S, 1, 2.5),
        matBrass
    );
    bookClasp.position.set(bookX + 0.104 * S, L.deskH + 0.060 * S, bookZ + 0.006 * S);
    bookClasp.rotation.y = -0.16;
    animGroup.add(bookBot, bookTop, bookClasp);

    rivetGeo.dispose();

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerCenterOff, [0, -0.02 * S, -centerDrawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.deskW * 0.35, L.deskH + 0.079 * S, bookZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_2', animGroup, [L.deskW * 0.34, L.deskH, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_guild_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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