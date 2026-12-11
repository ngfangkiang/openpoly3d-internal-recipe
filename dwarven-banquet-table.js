// Asset: dwarven_banquet_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Dwarven stone-and-oak banquet table with forged iron brackets, rune inlay, sliding ledger drawer, and hearth lantern.

export const meta = {
    id: 'dwarven_banquet_table',
    name: 'Dwarven Banquet Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['banquet_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['dwarven', 'table', 'banquet', 'furniture', 'stone', 'oak', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'khazad_oak', options: ['khazad_oak', 'deep_basalt', 'gilded_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.15 },
        hasHearthLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Khazad Oak Hall', values: { colorway: 'khazad_oak', accentColor: '', widthSpan: 1.65, hasHearthLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Basalt Table', values: { colorway: 'deep_basalt', accentColor: '', widthSpan: 1.30, hasHearthLantern: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Gilded Feast', values: { colorway: 'gilded_forge', accentColor: '', widthSpan: 2.00, hasHearthLantern: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Ember Rune Night', values: { colorway: 'khazad_oak', accentColor: '#FF9E2C', widthSpan: 1.65, hasHearthLantern: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Runic War Table', values: { colorway: 'deep_basalt', accentColor: '#00E5FF', widthSpan: 1.80, hasHearthLantern: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_oak_bench', 'dwarven_stone_throne', 'dwarven_runed_brazier', 'dwarven_mead_keg_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['khazad_oak', 'deep_basalt', 'gilded_forge'], 'khazad_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.00, 1.65);
    const hasHearthLantern = options.hasHearthLantern !== undefined ? Boolean(options.hasHearthLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHearthLantern, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        khazad_oak: { wood: '#6E4726', stone: '#68707C', iron: '#383F48', brass: '#D4A24C', parchment: '#E8D5B0', glow: '#FF9E2C' },
        deep_basalt: { wood: '#4C3626', stone: '#49505C', iron: '#2B3038', brass: '#B8C4D0', parchment: '#D6CEBC', glow: '#00E5FF' },
        gilded_forge: { wood: '#7E4D29', stone: '#7C7468', iron: '#3E3834', brass: '#E2B24C', parchment: '#F2E2C2', glow: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.khazad_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.86 * S;
    const tableH = 0.76 * S;
    const topThick = 0.078 * S;
    const apronH = 0.145 * S;
    const apronY = tableH - topThick - apronH * 0.5 + 0.008 * S;
    const trestleX = tableW * 0.5 - 0.24 * S;
    const drawerW = clamp(tableW * 0.34, 0.42 * S, 0.58 * S, 0.50 * S);

    const L = strictLayout({
        S,
        tableW,
        tableD,
        tableH,
        topThick,
        runnerW: tableW - 0.22 * S,
        runnerD: 0.24 * S,
        runnerH: 0.016 * S,
        apronH,
        apronY,
        apronInset: 0.085 * S,
        trestleX,
        plinthH: 0.085 * S,
        plinthW: 0.24 * S,
        plinthD: tableD - 0.12 * S,
        pierThick: 0.14 * S,
        pierH: tableH - topThick - 0.085 * S + 0.025 * S,
        stretcherY: 0.22 * S,
        drawerW,
        drawerH: 0.115 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.30 * S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.55, 2.38),
        rRivet: 0.012 * S,
        rTankard: 0.044 * S,
        rCore: 0.036 * S
    });

    const matWood = makeMat('mat_dwarven_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_dwarven_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_dwarven_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_dwarven_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matParchment = makeMat('mat_dwarven_parchment', 'cloth_accent', {
        color: pal.parchment, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_dwarven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRunnerDecal = makeCanvasDecal('mat_dwarven_runner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, h * 0.035);
        const pad = h * 0.12;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        const innerPad = h * 0.24;
        ctx.lineWidth = Math.max(3, h * 0.022);
        ctx.strokeRect(innerPad, innerPad, w - innerPad * 2, h - innerPad * 2);
        const step = h * 0.65;
        const count = Math.max(3, Math.floor((w - innerPad * 2.4) / step));
        const span = (w - innerPad * 2.4) / count;
        for (let i = 0; i < count; i++) {
            const cx = innerPad * 1.2 + (i + 0.5) * span;
            const cy = h * 0.5;
            const r = h * 0.18;
            ctx.beginPath();
            ctx.moveTo(cx, cy - r);
            ctx.lineTo(cx + r * 0.85, cy);
            ctx.lineTo(cx, cy + r);
            ctx.lineTo(cx - r * 0.85, cy);
            ctx.closePath();
            ctx.stroke();
            ctx.fillStyle = glowHex;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 512, height: 128, roughness: 0.36, metalness: 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_dwarven_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.38;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.55);
        ctx.lineTo(cx, cy + r * 0.55);
        ctx.moveTo(cx - r * 0.38, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.38, cy + r * 0.18);
        ctx.moveTo(cx + r * 0.38, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.38, cy + r * 0.18);
        ctx.stroke();
    }, {
        width: 256, height: 256, roughness: 0.32, metalness: 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.70, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.khazad_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dwarven_wood) matByName.mat_dwarven_wood.color.set(p.wood);
        if (matByName.mat_dwarven_stone) matByName.mat_dwarven_stone.color.set(p.stone);
        if (matByName.mat_dwarven_iron) matByName.mat_dwarven_iron.color.set(p.iron);
        if (matByName.mat_dwarven_brass) matByName.mat_dwarven_brass.color.set(p.brass);
        if (matByName.mat_dwarven_parchment) matByName.mat_dwarven_parchment.color.set(p.parchment);
        if (matByName.mat_dwarven_glow) {
            matByName.mat_dwarven_glow.color.set(g);
            setDayEmissive(matByName.mat_dwarven_glow, g, 0.28);
            setNightEmissive(matByName.mat_dwarven_glow, g, 1.55);
        }
        if (matByName.mat_dwarven_runner_decal) {
            setDayEmissive(matByName.mat_dwarven_runner_decal, g, 0.08);
            setNightEmissive(matByName.mat_dwarven_runner_decal, g, 0.65);
        }
        if (matByName.mat_dwarven_crest_decal) {
            setDayEmissive(matByName.mat_dwarven_crest_decal, g, 0.10);
            setNightEmissive(matByName.mat_dwarven_crest_decal, g, 0.70);
        }
    });

    // --- 1. Heavy Oak Tabletop & Stone Rune Runner ---
    const topSlab = markNamedPart(makeMesh(
        'table_slab_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.020 * S, 2, L.smoothness)),
        matWood
    ));
    topSlab.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topSlab);

    const stoneRunner = markNamedPart(makeMesh(
        'table_stone_runner',
        bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, L.runnerD, 0.006 * S, 2, 2.55)),
        matStone
    ));
    stoneRunner.position.set(0, L.tableH + L.runnerH * 0.5 - 0.004 * S, 0);
    animGroup.add(stoneRunner);

    mountSurfaceDecal('table_runner_rune_decal', stoneRunner, matRunnerDecal, [L.runnerW * 0.92, L.runnerD * 0.84], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const edgeTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.22 * S, L.topThick * 0.56, 0.018 * S, 0.005 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const trim = makeMesh(`table_edge_trim_${sz > 0 ? 'f' : 'b'}`, edgeTrimGeo, matIron);
        trim.position.set(0, L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 + 0.002 * S));
        animGroup.add(trim);
    }
    edgeTrimGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.topThick + 0.016 * S, 0.13 * S, 0.010 * S, 2, 2.5));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.12, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tableW * 0.5 - 0.055 * S);
            const bz = sz * (L.tableD * 0.5 - 0.055 * S);
            const brk = makeMesh(`table_corner_bracket_${tag}`, bracketGeo, matIron);
            brk.position.set(bx, L.tableH - L.topThick * 0.5 + 0.002 * S, bz);
            const riv = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(bx, L.tableH + 0.014 * S, bz);
            animGroup.add(brk, riv);
        }
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    // --- 2. Recessed Apron Frame (Front Split for Drawer + Detailed Rear Panel) ---
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.tableW - L.apronInset * 2, L.apronH, 0.044 * S, 0.028 * S, 0.020 * S, 0.006 * S),
        matWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + L.apronInset);
    animGroup.add(apronBack);

    const rearCrest = makeMesh(
        'table_rear_crest_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.apronH * 0.78, 0.016 * S, 0.005 * S, 1, 2.5)),
        matIron
    );
    mountOnBounds(rearCrest, apronBack, '-z', 0.003 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_rear_crest_decal', rearCrest, matCrestDecal, [0.16 * S, L.apronH * 0.62], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rearTie = makeMesh(
        'table_rear_tie_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.34 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    rearTie.position.set(0, L.apronY - L.apronH * 0.5 - 0.008 * S, -L.tableD * 0.5 + L.apronInset + 0.008 * S);
    animGroup.add(rearTie);

    const frontSideSpan = Math.max(0.16 * S, (L.tableW - L.apronInset * 2 - L.drawerW - 0.036 * S) * 0.5);
    const frontApronGeo = makeRecessedPanel(frontSideSpan, L.apronH, 0.044 * S, 0.024 * S, 0.018 * S, 0.006 * S);
    const sideApronGeo = makeRoundedBox(0.042 * S, L.apronH, L.tableD - L.apronInset * 2 - 0.02 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fApron = makeMesh(`table_apron_front_${tag}`, frontApronGeo, matWood);
        fApron.position.set(sgn * (L.drawerW * 0.5 + 0.018 * S + frontSideSpan * 0.5), L.apronY, L.tableD * 0.5 - L.apronInset);
        const sApron = makeMesh(`table_apron_side_${tag}`, sideApronGeo, matWood);
        sApron.position.set(sgn * (L.tableW * 0.5 - L.apronInset - 0.012 * S), L.apronY, 0);
        animGroup.add(fApron, sApron);
    }
    frontApronGeo.dispose();
    sideApronGeo.dispose();

    // --- 3. Sculpted Dwarven Stone Trestle Piers, Plinths & Mortise Stretcher ---
    const halfD = L.plinthD * 0.5;
    const pierPts = [
        [-halfD * 0.86, 0],
        [halfD * 0.86, 0],
        [halfD * 0.72, L.pierH * 0.24],
        [halfD * 0.46, L.pierH * 0.44],
        [halfD * 0.48, L.pierH * 0.74],
        [halfD * 0.78, L.pierH],
        [-halfD * 0.78, L.pierH],
        [-halfD * 0.48, L.pierH * 0.74],
        [-halfD * 0.46, L.pierH * 0.44],
        [-halfD * 0.72, L.pierH * 0.24]
    ];
    const pierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pierPts, L.pierThick, 0.016 * S, {
        axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, 2.4));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierThick + 0.06 * S, 0.055 * S, L.plinthD * 0.84, 0.010 * S, 1, 2.5));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierThick + 0.032 * S, 0.048 * S, halfD * 0.98, 0.008 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.trestleX;
        const plinth = markNamedPart(makeMesh(`table_trestle_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);

        const pier = markNamedPart(makeMesh(`table_trestle_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.plinthH - 0.012 * S, 0);

        const collar = makeMesh(`table_trestle_collar_${tag}`, collarGeo, matWood);
        collar.position.set(px, L.tableH - L.topThick - 0.022 * S, 0);

        const band = makeMesh(`table_trestle_band_${tag}`, bandGeo, matIron);
        band.position.set(px, L.plinthH + L.pierH * 0.54, 0);

        animGroup.add(plinth, pier, collar, band);

        makeStrutBetween(
            `table_knee_brace_${tag}`,
            [px - sgn * 0.04 * S, L.stretcherY + 0.02 * S, 0],
            [px - sgn * 0.22 * S, L.tableH - L.topThick - 0.02 * S, 0],
            [0.032 * S, 0.028 * S],
            matWood,
            { parent: animGroup, embed: 0.025 * S }
        );
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    collarGeo.dispose();
    bandGeo.dispose();

    const stretcherLen = L.trestleX * 2 + L.pierThick + 0.16 * S;
    const stretcher = markNamedPart(makeMesh(
        'table_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, 0.095 * S, 0.115 * S, 0.014 * S, 2, 2.45)),
        matWood
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.145 * S, 0.042 * S, 0.006 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const wedge = makeMesh(`table_stretcher_wedge_${sgn > 0 ? 'l' : 'r'}`, wedgeGeo, matBrass);
        wedge.position.set(sgn * (L.trestleX + L.pierThick * 0.5 + 0.038 * S), L.stretcherY + 0.006 * S, 0);
        wedge.rotation.z = -sgn * 0.12;
        animGroup.add(wedge);
    }
    wedgeGeo.dispose();

    // --- 4. Sliding Dwarven Ledger Drawer (Prismatic Slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.tableD * 0.5 - L.apronInset], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.45)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerPlate = makeMesh(
        'table_drawer_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matIron
    );
    drawerPlate.position.set(0, 0, 0.024 * S);

    const ringGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12);
    const drawerPull = makeMesh('table_drawer_ring_pull', ringGeo, matBrass);
    drawerPull.position.set(0, -0.006 * S, 0.036 * S);
    drawerPull.rotation.x = 0.22;
    ringGeo.dispose();

    const parchmentRoll = makeMesh(
        'table_drawer_parchment',
        makeRoundedBox(L.drawerW * 0.62, 0.018 * S, L.drawerD * 0.58, 0.006 * S, 1, 2.6),
        matParchment
    );
    parchmentRoll.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
    parchmentRoll.rotation.y = 0.06;

    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerPull, parchmentRoll);

    // --- 5. Optional Asymmetric Hero Tabletop Accents: Rune Hearth Lantern & Pewter Tankard ---
    if (hasHearthLantern) {
        const lx = -L.tableW * 0.30;
        const lz = -L.tableD * 0.22;
        const lanBaseY = L.tableH + 0.014 * S;

        const lanBase = markNamedPart(makeMesh(
            'lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.032 * S, 0.15 * S, 0.010 * S, 2, 2.45)),
            matStone
        ));
        lanBase.position.set(lx, lanBaseY, lz);
        animGroup.add(lanBase);

        const postOffset = 0.052 * S;
        for (let i = 0; i < 4; i++) {
            const sx = i % 2 === 0 ? -1 : 1;
            const sz = i < 2 ? -1 : 1;
            makeStrutBetween(
                `lantern_cage_post_${i}`,
                [lx + sx * postOffset, lanBaseY + 0.010 * S, lz + sz * postOffset],
                [lx + sx * postOffset * 0.86, lanBaseY + 0.165 * S, lz + sz * postOffset * 0.86],
                0.009 * S,
                matIron,
                { parent: animGroup, embed: 0.010 * S }
            );
        }

        const coreGeo = makeLatheProfile([
            [0, 0], [L.rCore * 0.72, 0.012 * S], [L.rCore, 0.062 * S], [L.rCore * 0.52, 0.118 * S], [0, 0.132 * S]
        ], 8);
        const lanCore = markNamedPart(makeMesh('lantern_core', coreGeo, matGlow, false));
        lanCore.position.set(lx, lanBaseY + 0.018 * S, lz);
        coreGeo.dispose();

        const hoodGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.098 * S, 0.018 * S], [0.042 * S, 0.072 * S], [0.016 * S, 0.096 * S], [0, 0.102 * S]
        ], 8);
        const lanHood = makeMesh('lantern_hood', bakeConvexEdgeHighlight(hoodGeo), matBrass);
        lanHood.position.set(lx, lanBaseY + 0.158 * S, lz);
        hoodGeo.dispose();

        const finGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 10);
        const lanFinial = makeMesh('lantern_finial', finGeo, matIron);
        lanFinial.position.set(lx, lanBaseY + 0.268 * S, lz);
        finGeo.dispose();
        animGroup.add(lanCore, lanHood, lanFinial);

        // Dwarven Pewter Tankard on opposite right-front side for balanced asymmetry
        const tx = L.tableW * 0.28;
        const tz = L.tableD * 0.20;
        const tankardGeo = makeLatheProfile([
            [0, 0], [L.rTankard * 1.08, 0], [L.rTankard * 1.10, 0.018 * S],
            [L.rTankard * 0.96, 0.085 * S], [L.rTankard * 0.88, 0.148 * S],
            [L.rTankard * 0.94, 0.158 * S], [L.rTankard * 0.74, 0.158 * S],
            [L.rTankard * 0.72, 0.120 * S], [0, 0.120 * S]
        ], 10);
        const tankardBody = markNamedPart(makeMesh('tankard_body', tankardGeo, matIron));
        tankardBody.position.set(tx, L.tableH - 0.002 * S, tz);
        tankardGeo.dispose();

        const bandTankardGeo = makeLatheProfile([
            [L.rTankard * 0.98, 0.055 * S], [L.rTankard * 1.03, 0.060 * S],
            [L.rTankard * 1.01, 0.085 * S], [L.rTankard * 0.95, 0.090 * S]
        ], 10);
        const tankardBand = makeMesh('tankard_brass_band', bandTankardGeo, matBrass);
        tankardBand.position.set(tx, L.tableH - 0.002 * S, tz);
        bandTankardGeo.dispose();

        const handleGeo = makeTaperedTube([
            [tx + L.rTankard * 0.82, L.tableH + 0.032 * S, tz],
            [tx + L.rTankard * 1.46, L.tableH + 0.052 * S, tz],
            [tx + L.rTankard * 1.48, L.tableH + 0.114 * S, tz],
            [tx + L.rTankard * 0.82, L.tableH + 0.132 * S, tz]
        ], 0.009 * S, 10, 6, { capEnds: true });
        const tankardHandle = makeMesh('tankard_handle', handleGeo, matBrass);
        handleGeo.dispose();

        animGroup.add(tankardBody, tankardBand, tankardHandle);
    }

    // --- 6. Sockets & Analytical Collider ---
    addSocket('tabletop_center', animGroup, [0, L.tableH + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.26, L.tableH, -L.tableD * 0.16], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.016 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addAutoCollider(animGroup, { name: 'col_dwarven_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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