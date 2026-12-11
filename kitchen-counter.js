// Asset: kitchen_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'kitchen_counter',
    name: 'Artisan Kitchen Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['kitchen', 'counter', 'cabinet', 'sink', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_oak', options: ['cream_oak', 'sage_walnut', 'slate_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.00, step: 0.10 },
        hasBacksplashShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cream Oak Kitchen', values: { colorway: 'cream_oak', accentColor: '', widthSpan: 1.60, hasBacksplashShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Island Prep', values: { colorway: 'sage_walnut', accentColor: '', widthSpan: 1.20, hasBacksplashShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Chef Wide Open', values: { colorway: 'slate_marble', accentColor: '', widthSpan: 2.00, hasBacksplashShelf: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Bistro', values: { colorway: 'cream_oak', accentColor: '#FF9E2C', widthSpan: 1.50, hasBacksplashShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sage Island', values: { colorway: 'sage_walnut', accentColor: '#00E5FF', widthSpan: 1.70, hasBacksplashShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_dining_table', 'kitchen_bar_stool', 'vintage_refrigerator', 'kitchen_wall_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_oak', 'sage_walnut', 'slate_marble'], 'cream_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 2.00, 1.60);
    const hasBacksplashShelf = options.hasBacksplashShelf !== undefined ? Boolean(options.hasBacksplashShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBacksplashShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cream_oak: { body: '#EDE4D3', counter: '#D6B892', wood: '#9C6B3F', hardware: '#D4A24C', sink: '#BCC6D0', ceramic: '#F7F3EA', dark: '#3D3834', accent: '#C95A48', glow: '#FFAE42' },
        sage_walnut: { body: '#7C9382', counter: '#EFEAE0', wood: '#6E4726', hardware: '#D6A856', sink: '#B6C0CA', ceramic: '#EAE4D8', dark: '#2F3633', accent: '#D88C4A', glow: '#FFD07A' },
        slate_marble: { body: '#3C4450', counter: '#E5E9EE', wood: '#8B5E3C', hardware: '#C4CDD6', sink: '#AEBAC6', ceramic: '#D6DDE4', dark: '#232830', accent: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.64 * S;
    const counterH = 0.84 * S;
    const topThick = 0.055 * S;
    const kickH = 0.10 * S;
    const carcassH = counterH - topThick - kickH;
    const drawerRowH = 0.165 * S;
    const lowerBayH = carcassH - drawerRowH;
    const doorGap = 0.014 * S;
    const doorW = (cabW - 0.072 * S - doorGap) * 0.5;
    const doorH = lowerBayH - 0.022 * S;
    const drawerW = (cabW - 0.090 * S - 0.028 * S) * 0.5;
    const drawerH = drawerRowH - 0.026 * S;
    const drawerD = cabD * 0.72;

    const L = strictLayout({
        S, cabW, cabD, counterW: cabW + 0.06 * S, counterD: cabD + 0.05 * S,
        counterH, topThick, kickH, carcassH, drawerRowH, lowerBayH,
        doorGap, doorW, doorH, doorThick: 0.024 * S,
        drawerW, drawerH, drawerD, drawerStroke: 0.30 * S,
        sinkW: Math.min(0.56 * S, cabW * 0.36), sinkD: 0.40 * S, sinkH: 0.036 * S,
        splashH: 0.44 * S, shelfD: 0.18 * S, shelfThick: 0.030 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matBody = makeMat('mat_counter_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.02, weathering: 'subtle'
    });
    const matCounter = makeMat('mat_counter_top', 'stone_mineral', {
        color: pal.counter, roughness: 0.34, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.22
    });
    const matWood = makeMat('mat_counter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02
    });
    const matHardware = makeMat('mat_counter_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSink = makeMat('mat_counter_sink', 'metal_hardware', {
        color: pal.sink, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCeramic = makeMat('mat_counter_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.42, metalness: 0.02
    });
    const matDark = makeMat('mat_counter_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_counter_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTimerDecal = makeCanvasDecal('mat_counter_timer_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A4658';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 78px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('18:45', w * 0.5, h * 0.44, w * 0.82);
        ctx.fillStyle = '#9FB4C8';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PREP TIMER  210C', w * 0.5, h * 0.78, w * 0.84);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const matTileDecal = makeCanvasDecal('mat_counter_tile_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.ceramic;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(110, 104, 96, 0.28)';
        ctx.lineWidth = 4;
        const rows = 4;
        const cols = 6;
        const rh = h / rows;
        const cw = w / cols;
        for (let r = 0; r < rows; r++) {
            const y = r * rh;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
            const offset = (r % 2) * cw * 0.5;
            for (let c = 0; c <= cols; c++) {
                const x = (c * cw + offset) % (w + cw);
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + rh);
                ctx.stroke();
            }
        }
    }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.counter);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_hardware) matByName.mat_counter_hardware.color.set(p.hardware);
        if (matByName.mat_counter_sink) matByName.mat_counter_sink.color.set(p.sink);
        if (matByName.mat_counter_ceramic) matByName.mat_counter_ceramic.color.set(p.ceramic);
        if (matByName.mat_counter_dark) matByName.mat_counter_dark.color.set(p.dark);
        if (matByName.mat_counter_accent) matByName.mat_counter_accent.color.set(p.accent);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.18);
            setNightEmissive(matByName.mat_counter_glow, g, 1.45);
        }
    });

    // 1. Toe-kick plinth & leveling feet
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.cabW - 0.05 * S, L.kickH, L.cabD - 0.07 * S, 0.008 * S, 2, 2.5), matDark));
    plinth.position.set(0, L.kickH * 0.5 + 0.006 * S, -0.015 * S);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
            foot.position.set(sx * (L.cabW * 0.5 - 0.09 * S), 0, sz * (L.cabD * 0.5 - 0.10 * S) - 0.01 * S);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Main cabinet carcass (true recessed front bays + interior shelf + rear service panel)
    const lowerBayY = L.kickH + L.lowerBayH * 0.5;
    const lowerCarcass = markNamedPart(makeMesh(
        'counter_lower_carcass',
        makeRecessedPanel(L.cabW, L.lowerBayH, L.cabD, 0.036 * S, L.cabD * 0.72, 0.008 * S, { upAxis: '+z' }),
        matBody
    ));
    lowerCarcass.position.set(0, lowerBayY, 0);
    animGroup.add(lowerCarcass);

    const upperBayY = L.kickH + L.lowerBayH + L.drawerRowH * 0.5;
    const upperCarcass = markNamedPart(makeMesh(
        'counter_drawer_housing',
        makeRecessedPanel(L.cabW, L.drawerRowH, L.cabD, 0.030 * S, L.cabD * 0.74, 0.007 * S, { upAxis: '+z' }),
        matBody
    ));
    upperCarcass.position.set(0, upperBayY, 0);
    animGroup.add(upperCarcass);

    // Interior divider, shelf, and stored cookware (visible when doors open)
    const centerMullion = makeMesh('counter_center_mullion', makeRoundedBox(0.028 * S, L.lowerBayH - 0.04 * S, L.cabD * 0.68, 0.005 * S, 1, 2.5), matWood);
    centerMullion.position.set(0, lowerBayY, -0.02 * S);
    const innerShelf = markNamedPart(makeMesh('counter_interior_shelf', makeRoundedBox(L.cabW - 0.08 * S, 0.024 * S, L.cabD * 0.62, 0.006 * S, 1, 2.5), matWood));
    innerShelf.position.set(0, L.kickH + L.lowerBayH * 0.48, -0.04 * S);
    const potGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.025 * S], [0.102 * S, 0.115 * S], [0.112 * S, 0.125 * S], [0.096 * S, 0.130 * S], [0, 0.130 * S]], 12);
    const storedPot = makeMesh('counter_interior_pot', potGeo, matCeramic);
    storedPot.position.set(-L.cabW * 0.24, L.kickH + L.lowerBayH * 0.48 + 0.010 * S, -0.02 * S);
    const bowlGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.092 * S, 0.052 * S], [0.082 * S, 0.056 * S], [0, 0.046 * S]], 12);
    const storedBowl = makeMesh('counter_interior_bowl', bowlGeo, matAccent);
    storedBowl.position.set(L.cabW * 0.22, L.kickH + L.lowerBayH * 0.48 + 0.010 * S, -0.02 * S);
    animGroup.add(centerMullion, innerShelf, storedPot, storedBowl);
    potGeo.dispose(); bowlGeo.dispose();

    // Rear service paneling & utility plumbing (BACK 3/4 detail)
    const rearPanel = markNamedPart(makeMesh(
        'counter_rear_panel',
        makeRecessedPanel(L.cabW - 0.08 * S, L.carcassH - 0.08 * S, 0.022 * S, 0.036 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matBody
    ));
    rearPanel.position.set(0, L.kickH + L.carcassH * 0.5, -L.cabD * 0.5 - 0.008 * S);
    const rearManifold = makeMesh('counter_rear_utility_box', makeRoundedBox(0.28 * S, 0.18 * S, 0.032 * S, 0.008 * S, 2, 2.5), matDark);
    rearManifold.position.set(-L.cabW * 0.24, L.kickH + 0.20 * S, -L.cabD * 0.5 - 0.022 * S);
    animGroup.add(rearPanel, rearManifold);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`counter_rear_louver_${i + 1}`, makeRoundedBox(0.18 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSink);
        louver.position.set(L.cabW * 0.24, L.kickH + 0.16 * S + i * 0.032 * S, -L.cabD * 0.5 - 0.020 * S);
        animGroup.add(louver);
    }
    const rearPipeGeo = makeTaperedTube([
        [-L.cabW * 0.24 - 0.06 * S, L.kickH + 0.18 * S, -L.cabD * 0.5 - 0.022 * S],
        [-L.cabW * 0.24 - 0.06 * S, L.kickH + 0.18 * S, -L.cabD * 0.5 - 0.058 * S],
        [-L.cabW * 0.24 - 0.06 * S, L.kickH + 0.42 * S, -L.cabD * 0.5 - 0.058 * S],
        [-L.cabW * 0.24 - 0.06 * S, L.kickH + 0.42 * S, -L.cabD * 0.5 - 0.012 * S]
    ], 0.014 * S, 14, 8);
    animGroup.add(makeMesh('counter_rear_supply_pipe', rearPipeGeo, matHardware));

    // Side decorative shaker moldings
    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(
            `counter_side_panel_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.020 * S, L.carcassH - 0.08 * S, L.cabD - 0.10 * S, 0.036 * S, 0.010 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBody
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.008 * S), L.kickH + L.carcassH * 0.5, 0);
        animGroup.add(sidePanel);
    }

    // 3. Articulated lower cabinet double doors (hinge_mechanism)
    const doorOpenRad = openAmount * (80 * Math.PI / 180);
    const doorHingeX = L.cabW * 0.5 - 0.034 * S;
    const doorHingeZ = L.cabD * 0.5 + 0.008 * S;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limitsY = sgn > 0 ? [0, 105] : [-105, 0];
        const previewRotY = sgn > 0 ? doorOpenRad : -doorOpenRad;
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * doorHingeX, lowerBayY, doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${tag}_offset`, { rot: [0, previewRotY, 0] });

        const panelX = -sgn * (L.doorW * 0.5);
        const doorPanel = markNamedPart(makeMesh(
            `counter_door_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.042 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
            matBody
        ));
        doorPanel.position.set(panelX, 0, L.doorThick * 0.5);

        const handleX = -sgn * (L.doorW - 0.052 * S);
        const handleBar = makeMesh(`counter_door_handle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matHardware);
        handleBar.position.set(handleX, 0.08 * S, L.doorThick + 0.022 * S);
        dOff.add(doorPanel, handleBar);

        for (const hy of [0.035 * S, 0.125 * S]) {
            const post = makeMesh(`counter_door_handle_post_${tag}_${hy > 0.08 * S ? 't' : 'b'}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5), matHardware);
            post.position.set(handleX, hy, L.doorThick + 0.008 * S);
            dOff.add(post);
        }
        for (const sy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hingePin = makeMesh(`counter_door_hinge_${tag}_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.018 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5), matHardware);
            hingePin.position.set(0, sy, 0.004 * S);
            dOff.add(hingePin);
        }
    }

    // 4. Twin sliding upper drawers (prismatic_slide)
    let drawerLOff = null;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slideFactor = sgn > 0 ? 1.0 : 0.65;
        const dx = sgn * (L.drawerW * 0.5 + 0.014 * S);
        const drwPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, upperBayY, L.cabD * 0.5 + 0.004 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * slideFactor
        }));
        const drwOff = makeOffsetGroup(drwPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * slideFactor * L.drawerStroke] });
        if (sgn > 0) drawerLOff = drwOff;

        const drwBox = markNamedPart(makeMesh(
            `counter_drawer_box_${tag}`,
            makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.012 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        drwBox.position.set(0, 0, -L.drawerD * 0.5);

        const drwFront = makeMesh(
            `counter_drawer_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH + 0.006 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
            matBody
        );
        drwFront.position.set(0, 0, 0.012 * S);

        const drwPull = makeMesh(
            `counter_drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
            matHardware
        );
        drwPull.position.set(0, 0, 0.032 * S);
        drwOff.add(drwBox, drwFront, drwPull);
    }

    // 5. Overhanging countertop slab
    const counterTop = markNamedPart(makeMesh(
        'counter_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.topThick, L.counterD, 0.016 * S, 2, L.smooth)),
        matCounter
    ));
    counterTop.position.set(0, L.counterH - L.topThick * 0.5, 0.012 * S);
    animGroup.add(counterTop);

    // 6. Recessed stainless sink & gooseneck faucet (left zone)
    const sinkX = -L.counterW * 0.24;
    const sinkZ = 0.02 * S;
    const sinkBasin = markNamedPart(makeMesh(
        'counter_sink_basin',
        makeRecessedPanel(L.sinkW, L.sinkH, L.sinkD, 0.032 * S, L.sinkH * 0.76, 0.008 * S, { upAxis: '+y' }),
        matSink
    ));
    sinkBasin.position.set(sinkX, L.counterH - L.sinkH * 0.5 + 0.012 * S, sinkZ);
    const drainMesh = makeMesh('counter_sink_drain', makeRoundedBox(0.068 * S, 0.008 * S, 0.068 * S, 0.030 * S, 2, 2.5), matDark);
    drainMesh.position.set(sinkX, L.counterH - L.sinkH * 0.28 + 0.004 * S, sinkZ - 0.02 * S);
    animGroup.add(sinkBasin, drainMesh);

    const faucetBaseZ = sinkZ - L.sinkD * 0.5 - 0.038 * S;
    const faucetCollarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.026 * S], [0.015 * S, 0.038 * S], [0, 0.038 * S]], 12);
    const faucetCollar = makeMesh('counter_faucet_collar', faucetCollarGeo, matHardware);
    faucetCollar.position.set(sinkX, L.counterH - 0.004 * S, faucetBaseZ);
    faucetCollarGeo.dispose();

    const faucetSpoutGeo = makeTaperedTube([
        [sinkX, L.counterH + 0.022 * S, faucetBaseZ],
        [sinkX, L.counterH + 0.21 * S, faucetBaseZ],
        [sinkX, L.counterH + 0.265 * S, faucetBaseZ + 0.055 * S],
        [sinkX, L.counterH + 0.245 * S, faucetBaseZ + 0.135 * S],
        [sinkX, L.counterH + 0.175 * S, faucetBaseZ + 0.155 * S]
    ], [0.013 * S, 0.012 * S, 0.011 * S, 0.011 * S, 0.013 * S], 18, 10);
    const faucetSpout = markNamedPart(makeMesh('counter_faucet_spout', faucetSpoutGeo, matHardware));
    animGroup.add(faucetCollar, faucetSpout);

    for (const hs of [-1, 1]) {
        const knobGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
        const knob = makeMesh(`counter_faucet_valve_${hs > 0 ? 'l' : 'r'}`, knobGeo, matHardware);
        knob.position.set(sinkX + hs * 0.072 * S, L.counterH - 0.004 * S, faucetBaseZ);
        const lever = makeMesh(`counter_faucet_lever_${hs > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matHardware);
        lever.position.set(sinkX + hs * 0.092 * S, L.counterH + 0.022 * S, faucetBaseZ);
        animGroup.add(knob, lever);
        knobGeo.dispose();
    }

    // 7. Prep zone props: cutting board, ceramic mug, smart timer display (right zone)
    const boardX = L.counterW * 0.22;
    const cutBoard = markNamedPart(makeMesh('counter_cutting_board', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.022 * S, 0.24 * S, 0.010 * S, 2, 2.4)), matWood));
    cutBoard.position.set(boardX, L.counterH + 0.010 * S, 0.05 * S);
    cutBoard.rotation.y = (rand() - 0.5) * 0.06;
    const boardTab = makeMesh('counter_board_handle', makeRoundedBox(0.07 * S, 0.020 * S, 0.06 * S, 0.008 * S, 1, 2.5), matWood);
    boardTab.position.set(0.185 * S, 0, 0);
    cutBoard.add(boardTab);

    const mugGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.042 * S, 0.078 * S], [0.035 * S, 0.082 * S], [0, 0.072 * S]], 12);
    const mug = makeMesh('counter_ceramic_mug', mugGeo, matAccent);
    mug.position.set(L.counterW * 0.40, L.counterH - 0.002 * S, 0.12 * S);
    mugGeo.dispose();

    const timerHousing = markNamedPart(makeMesh('counter_timer_unit', makeRoundedBox(0.16 * S, 0.085 * S, 0.062 * S, 0.012 * S, 2, 2.5), matDark));
    timerHousing.position.set(L.counterW * 0.36, L.counterH + 0.040 * S, -0.14 * S);
    timerHousing.rotation.set(-0.22, -0.18, 0);
    animGroup.add(cutBoard, mug, timerHousing);
    mountSurfaceDecal('counter_timer_screen', timerHousing, matTimerDecal, [0.132 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // 8. Conditional structure: full tiled backsplash + floating spice shelf + utensil rail OR low island curb
    const rearEdgeZ = -L.counterD * 0.5 + 0.030 * S;
    let topStackY = L.counterH;
    let topStackZ = 0.05 * S;
    let topStackX = boardX;

    if (hasBacksplashShelf) {
        const splashPanel = markNamedPart(makeMesh(
            'counter_backsplash_panel',
            makeRecessedPanel(L.counterW - 0.02 * S, L.splashH, 0.042 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
            matCeramic
        ));
        splashPanel.position.set(0, L.counterH + L.splashH * 0.5 - 0.006 * S, rearEdgeZ);
        animGroup.add(splashPanel);
        mountSurfaceDecal('counter_backsplash_tiles', splashPanel, matTileDecal, [L.counterW - 0.09 * S, L.splashH - 0.07 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.012 * S
        });

        const shelfY = L.counterH + L.splashH - 0.025 * S;
        const shelfZ = rearEdgeZ + L.shelfD * 0.5 + 0.006 * S;
        const upperShelf = markNamedPart(makeMesh(
            'counter_upper_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.06 * S, L.shelfThick, L.shelfD, 0.008 * S, 2, L.smooth)),
            matWood
        ));
        upperShelf.position.set(0, shelfY, shelfZ);
        animGroup.add(upperShelf);

        // Twin brass brackets supporting the upper shelf
        const brkSpan = L.counterW * 0.34;
        for (const sx of [-1, 1]) {
            const bx = sx * brkSpan;
            makeStrutBetween(
                `counter_shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
                [bx, shelfY - 0.10 * S, rearEdgeZ + 0.018 * S],
                [bx, shelfY - 0.012 * S, shelfZ + L.shelfD * 0.32],
                0.009 * S, matHardware, { parent: animGroup, embed: 0.012 * S }
            );
        }

        // Localized under-shelf LED strip (<= 10% accent area)
        const ledHousing = makeMesh('counter_led_housing', makeRoundedBox(L.counterW * 0.62, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matDark);
        ledHousing.position.set(0, shelfY - L.shelfThick * 0.5 - 0.006 * S, shelfZ - 0.02 * S);
        const ledStrip = makeMesh('counter_led_strip', makeRoundedBox(L.counterW * 0.58, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, shelfY - L.shelfThick * 0.5 - 0.011 * S, shelfZ - 0.02 * S);
        animGroup.add(ledHousing, ledStrip);

        // Brass utensil rail + 3 hanging utensils
        const railY = L.counterH + L.splashH * 0.58;
        const railZ = rearEdgeZ + 0.048 * S;
        const railHalfW = L.counterW * 0.24;
        makeStrutBetween('counter_utensil_rail', [L.counterW * 0.08 - railHalfW, railY, railZ], [L.counterW * 0.08 + railHalfW, railY, railZ], 0.008 * S, matHardware, { parent: animGroup, embed: 0.006 * S });
        for (const rx of [L.counterW * 0.08 - railHalfW + 0.03 * S, L.counterW * 0.08 + railHalfW - 0.03 * S]) {
            makeStrutBetween(`counter_rail_mount_${rx > L.counterW * 0.08 ? 'l' : 'r'}`, [rx, railY, rearEdgeZ + 0.012 * S], [rx, railY, railZ], 0.007 * S, matHardware, { parent: animGroup, embed: 0.010 * S });
        }
        for (let u = 0; u < 3; u++) {
            const ux = L.counterW * 0.08 + (u - 1) * 0.095 * S;
            const handle = makeMesh(`counter_utensil_handle_${u + 1}`, makeRoundedBox(0.012 * S, 0.12 * S, 0.010 * S, 0.004 * S, 1, 2.5), matWood);
            handle.position.set(ux, railY - 0.068 * S, railZ);
            const head = makeMesh(`counter_utensil_head_${u + 1}`, makeRoundedBox(0.036 * S, 0.048 * S, 0.010 * S, 0.008 * S, 1, 2.5), matSink);
            head.position.set(ux, railY - 0.140 * S, railZ);
            animGroup.add(handle, head);
        }

        // Spice jars on upper shelf
        const jarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.075 * S], [0.026 * S, 0.082 * S], [0, 0.082 * S]], 10);
        const lidGeo = makeLatheProfile([[0, 0], [0.029 * S, 0], [0.029 * S, 0.018 * S], [0, 0.018 * S]], 10);
        for (let j = 0; j < 3; j++) {
            const jx = -L.counterW * 0.30 + j * 0.092 * S;
            const jar = makeMesh(`counter_spice_jar_${j + 1}`, jarGeo, j === 1 ? matAccent : matCeramic);
            jar.position.set(jx, shelfY + L.shelfThick * 0.5 - 0.002 * S, shelfZ + 0.01 * S);
            const lid = makeMesh(`counter_spice_lid_${j + 1}`, lidGeo, matWood);
            lid.position.set(jx, shelfY + L.shelfThick * 0.5 + 0.078 * S, shelfZ + 0.01 * S);
            animGroup.add(jar, lid);
        }
        jarGeo.dispose(); lidGeo.dispose();

        topStackX = L.counterW * 0.18;
        topStackY = shelfY + L.shelfThick * 0.5;
        topStackZ = shelfZ;
    } else {
        const curb = markNamedPart(makeMesh('counter_island_curb', makeRoundedBox(L.counterW - 0.02 * S, 0.055 * S, 0.034 * S, 0.008 * S, 2, L.smooth), matCounter));
        curb.position.set(0, L.counterH + 0.022 * S, rearEdgeZ);
        animGroup.add(curb);
    }

    // 9. Sockets & analytical collider
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.kickH + L.lowerBayH * 0.48 + 0.014 * S, -0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (drawerLOff) {
        addSocket('slot_1', drawerLOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('top_stack', animGroup, [topStackX, topStackY, topStackZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}