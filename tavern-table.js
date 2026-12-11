// Asset: tavern_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawer) | Vinyl Chibi

export const meta = {
    id: 'tavern_table',
    name: 'Tavern Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['tavern', 'table', 'medieval', 'inn', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_oak', options: ['hearth_oak', 'aged_walnut', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.85, step: 0.10 },
        hasTableProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hearth Oak Tavern Table', values: { colorway: 'hearth_oak', accentColor: '', widthSpan: 1.50, hasTableProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pine Table', values: { colorway: 'nordic_pine', accentColor: '', widthSpan: 1.20, hasTableProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Banquet Table', values: { colorway: 'aged_walnut', accentColor: '', widthSpan: 1.80, hasTableProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Tavern Night', values: { colorway: 'hearth_oak', accentColor: '#FF9E2C', widthSpan: 1.60, hasTableProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Walnut Feast Table', values: { colorway: 'aged_walnut', accentColor: '#FF6B35', widthSpan: 1.40, hasTableProps: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tavern_bench', 'wooden_ale_tankard', 'hearth_bar_stool', 'tavern_wall_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_oak', 'aged_walnut', 'nordic_pine'], 'hearth_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.85, 1.50);
    const hasTableProps = options.hasTableProps !== undefined ? Boolean(options.hasTableProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTableProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hearth_oak: { wood: '#9C6B3F', woodDark: '#6B4423', iron: '#383E47', brass: '#D4A24C', cloth: '#B83A44', wax: '#FFF4DC', glow: '#FF9E2C' },
        aged_walnut: { wood: '#6E4726', woodDark: '#472C16', iron: '#2F343D', brass: '#C9963E', cloth: '#2E6B4E', wax: '#F7EBD2', glow: '#FFB347' },
        nordic_pine: { wood: '#C9A06C', woodDark: '#8F683D', iron: '#434A54', brass: '#DFB15B', cloth: '#2F63A8', wax: '#FFF8EA', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.hearth_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.84 * S,
        topThick: 0.068 * S,
        cleatW: 0.105 * S,
        apronH: 0.132 * S,
        apronInsetX: 0.13 * S,
        apronInsetZ: 0.11 * S,
        trestleX: widthSpan * 0.5 * S - 0.21 * S,
        footH: 0.072 * S,
        footW: 0.125 * S,
        footD: 0.70 * S,
        postH: 0.65 * S,
        stretcherY: 0.22 * S,
        stretcherH: 0.064 * S,
        stretcherD: 0.056 * S,
        drawerW: 0.42 * S,
        drawerH: 0.104 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.28 * S,
        runnerW: 0.30 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_tavern_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_tavern_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_tavern_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_tavern_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matFlame = makeMat('mat_tavern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalMenu = makeCanvasDecal('decal_tavern_menu', (ctx, w, h) => {
        ctx.fillStyle = '#F2DFB6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#B83A44';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = '#3B2312';
        ctx.textAlign = 'center';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('GOLDEN BOAR', w * 0.5, h * 0.28, w - 90);
        ctx.fillStyle = '#8C2D36';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('TAVERN & INN', w * 0.5, h * 0.42, w - 90);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.50);
        ctx.lineTo(w * 0.78, h * 0.50);
        ctx.stroke();
        ctx.fillStyle = '#4A2F1B';
        ctx.font = '24px Georgia, serif';
        ctx.fillText('HONEY ALE .... 2c', w * 0.5, h * 0.64, w - 96);
        ctx.fillText('HEARTH STEW .. 4c', w * 0.5, h * 0.77, w - 96);
        ctx.fillText('ROAST LOAF ... 3c', w * 0.5, h * 0.89, w - 96);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_wood) matByName.mat_tavern_wood.color.set(p.wood);
        if (matByName.mat_tavern_wood_dark) matByName.mat_tavern_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tavern_iron) matByName.mat_tavern_iron.color.set(p.iron);
        if (matByName.mat_tavern_brass) matByName.mat_tavern_brass.color.set(p.brass);
        if (matByName.mat_tavern_cloth) matByName.mat_tavern_cloth.color.set(p.cloth);
        if (matByName.mat_tavern_wax) matByName.mat_tavern_wax.color.set(p.wax);
        if (matByName.mat_tavern_flame) {
            matByName.mat_tavern_flame.color.set(g);
            setDayEmissive(matByName.mat_tavern_flame, g, 0.45);
            setNightEmissive(matByName.mat_tavern_flame, g, 1.65);
        }
    });

    const topY = L.tableH - L.topThick * 0.5;
    const plankLen = L.tableW - L.cleatW * 2 + 0.012 * S;
    const plankD = (L.tableD - 0.016 * S) / 3;
    for (let i = 0; i < 3; i++) {
        const pz = (i - 1) * (plankD + 0.006 * S);
        const plank = markNamedPart(makeMesh(
            `tavern_top_plank_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plankLen, L.topThick, plankD, 0.014 * S, 2, L.smoothness)),
            matWood
        ));
        plank.position.set(0, topY + (rand() - 0.5) * 0.003 * S, pz);
        plank.rotation.x = (rand() - 0.5) * 0.012;
        animGroup.add(plank);
    }

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.tableW * 0.5 - L.cleatW * 0.5);
        const cleat = markNamedPart(makeMesh(
            `tavern_breadboard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW, L.topThick + 0.008 * S, L.tableD + 0.012 * S, 0.015 * S, 2, L.smoothness)),
            matWoodDark
        ));
        cleat.position.set(cx, topY - 0.004 * S, 0);
        animGroup.add(cleat);

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const strap = makeMesh(
                `tavern_corner_strap_${cTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW + 0.014 * S, L.topThick + 0.020 * S, 0.072 * S, 0.008 * S, 2, 2.5)),
                matIron
            );
            strap.position.set(cx + sx * 0.002 * S, topY - 0.004 * S, sz * (L.tableD * 0.5 - 0.026 * S));
            animGroup.add(strap);

            const studTop = makeMesh(`tavern_stud_top_${cTag}`, rivetGeo, matBrass);
            studTop.position.set(cx, L.tableH + 0.009 * S, sz * (L.tableD * 0.5 - 0.032 * S));
            const studSide = makeMesh(`tavern_stud_side_${cTag}`, rivetGeo, matBrass);
            studSide.position.set(sx * (L.tableW * 0.5 + 0.009 * S), topY - 0.004 * S, sz * (L.tableD * 0.5 - 0.032 * S));
            animGroup.add(studTop, studSide);
        }
    }

    const runnerX = -L.tableW * 0.14;
    const runnerTop = markNamedPart(makeMesh(
        'tavern_cloth_runner_top',
        makeRoundedBox(L.runnerW, 0.010 * S, L.tableD + 0.024 * S, 0.004 * S, 1, 2.5),
        matCloth
    ));
    runnerTop.position.set(runnerX, L.tableH + 0.005 * S, 0);
    animGroup.add(runnerTop);
    for (const sz of [-1, 1]) {
        const drop = makeMesh(
            `tavern_cloth_drop_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.runnerW - 0.010 * S, 0.14 * S, 0.012 * S, 0.005 * S, 1, 2.5),
            matCloth
        );
        drop.position.set(runnerX, L.tableH - 0.064 * S, sz * (L.tableD * 0.5 + 0.016 * S));
        drop.rotation.x = sz * -0.05;
        const trim = makeMesh(
            `tavern_cloth_trim_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.runnerW - 0.006 * S, 0.016 * S, 0.015 * S, 0.004 * S, 1, 2.6),
            matBrass
        );
        trim.position.set(runnerX, L.tableH - 0.122 * S, sz * (L.tableD * 0.5 + 0.020 * S));
        animGroup.add(drop, trim);
    }

    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.010 * S;
    const apronSpanW = L.tableW - L.apronInsetX * 2;
    const apronSpanD = L.tableD - L.apronInsetZ * 2;

    const apronBack = markNamedPart(makeMesh(
        'tavern_apron_back',
        makeRecessedPanel(apronSpanW, L.apronH, 0.044 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -apronSpanD * 0.5);
    animGroup.add(apronBack);

    for (const sx of [-1, 1]) {
        const backStrap = makeMesh(
            `tavern_rear_bracket_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.055 * S, L.apronH + 0.012 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        backStrap.position.set(sx * (apronSpanW * 0.34), apronY, -apronSpanD * 0.5 - 0.024 * S);
        const sideApron = makeMesh(
            `tavern_apron_side_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.040 * S, L.apronH, apronSpanD - 0.04 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        sideApron.position.set(sx * (apronSpanW * 0.5 - 0.020 * S), apronY, 0);
        animGroup.add(backStrap, sideApron);
    }

    const drawerX = L.tableW * 0.5 - L.apronInsetX - L.drawerW * 0.5 - 0.045 * S;
    const leftApronW = Math.max(0.28 * S, apronSpanW - L.drawerW - 0.10 * S);
    const frontLeftApron = markNamedPart(makeMesh(
        'tavern_apron_front_l',
        makeRecessedPanel(leftApronW, L.apronH, 0.044 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    frontLeftApron.position.set(-apronSpanW * 0.5 + leftApronW * 0.5 + 0.015 * S, apronY, apronSpanD * 0.5);
    animGroup.add(frontLeftApron);

    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot',
        animGroup,
        [drawerX, apronY, apronSpanD * 0.5],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'tavern_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'tavern_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, L.smoothness)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPlate = makeMesh(
        'tavern_drawer_escutcheon',
        makeRoundedBox(0.11 * S, 0.048 * S, 0.012 * S, 0.005 * S, 1, 2.5),
        matIron
    );
    drawerPlate.position.set(0, 0, 0.026 * S);
    const drawerRing = makeMesh(
        'tavern_drawer_ring_pull',
        new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12),
        matBrass
    );
    drawerRing.position.set(0, -0.010 * S, 0.036 * S);
    drawerRing.rotation.x = 0.25;

    const coinGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.008 * S, 10);
    const coinA = makeMesh('tavern_drawer_coin_a', coinGeo, matBrass);
    coinA.position.set(-0.06 * S, -L.drawerH * 0.5 + 0.026 * S, -L.drawerD * 0.36);
    const coinB = makeMesh('tavern_drawer_coin_b', coinGeo, matBrass);
    coinB.position.set(-0.045 * S, -L.drawerH * 0.5 + 0.034 * S, -L.drawerD * 0.38);
    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerRing, coinA, coinB);
    coinGeo.dispose();

    const footProfile = [
        [-L.footD * 0.5, 0],
        [L.footD * 0.5, 0],
        [L.footD * 0.44, L.footH * 0.72],
        [L.footD * 0.20, L.footH * 1.15],
        [-L.footD * 0.20, L.footH * 1.15],
        [-L.footD * 0.44, L.footH * 0.72]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, L.footW, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    const postProfile = [
        [0, 0],
        [0.068 * S, 0],
        [0.072 * S, 0.05 * S],
        [0.056 * S, 0.16 * S],
        [0.068 * S, 0.24 * S],
        [0.052 * S, 0.42 * S],
        [0.066 * S, 0.56 * S],
        [0.074 * S, L.postH],
        [0, L.postH]
    ];
    const postGeo = makeLatheProfile(postProfile, 12, [0.92, 1.0, 1.15]);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.trestleX;
        const foot = markNamedPart(makeMesh(`tavern_trestle_foot_${tag}`, footGeo, matWoodDark));
        foot.position.set(tx, 0, 0);
        const post = markNamedPart(makeMesh(`tavern_trestle_post_${tag}`, postGeo, matWoodDark));
        post.position.set(tx, L.footH * 0.85, 0);
        const collar = makeMesh(
            `tavern_trestle_collar_${tag}`,
            makeRoundedBox(L.footW + 0.030 * S, 0.044 * S, 0.145 * S, 0.008 * S, 1, 2.5),
            matIron
        );
        collar.position.set(tx, L.stretcherY, 0);
        animGroup.add(foot, post, collar);

        makeStrutBetween(
            `tavern_knee_brace_${tag}`,
            [tx, L.stretcherY + 0.06 * S, 0],
            [tx - sx * 0.22 * S, L.tableH - L.topThick + 0.015 * S, 0],
            0.026 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.020 * S }
        );

        for (const sz of [-1, 1]) {
            const footCap = makeMesh(
                `tavern_foot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(L.footW + 0.014 * S, 0.044 * S, 0.058 * S, 0.008 * S, 1, 2.5),
                matIron
            );
            footCap.position.set(tx, 0.024 * S, sz * (L.footD * 0.45));
            animGroup.add(footCap);
        }

        const wedge = makeMesh(
            `tavern_tenon_wedge_${tag}`,
            makeRoundedBox(0.024 * S, 0.095 * S, 0.032 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        wedge.position.set(tx + sx * (L.footW * 0.5 + 0.048 * S), L.stretcherY, 0);
        wedge.rotation.z = sx * -0.14;
        animGroup.add(wedge);
    }
    footGeo.dispose();
    postGeo.dispose();

    const stretcher = markNamedPart(makeMesh(
        'tavern_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trestleX * 2 + 0.24 * S, L.stretcherH, L.stretcherD, 0.010 * S, 2, L.smoothness)),
        matWood
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    if (hasTableProps) {
        const cx = -L.tableW * 0.22;
        const cz = -L.tableD * 0.16;
        const dishGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.088 * S, 0.016 * S],
            [0.082 * S, 0.024 * S], [0.060 * S, 0.010 * S], [0, 0.010 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('tavern_candle_dish', dishGeo, matBrass));
        dish.position.set(cx, L.tableH + 0.008 * S, cz);
        const dishHandle = makeMesh(
            'tavern_candle_dish_handle',
            new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 10),
            matBrass
        );
        dishHandle.position.set(cx - 0.094 * S, L.tableH + 0.024 * S, cz);
        animGroup.add(dish, dishHandle);
        dishGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0.014 * S], [0.009 * S, 0.032 * S], [0, 0.048 * S]
        ], 10);
        const candles = [
            { tag: 'tall', dx: -0.018 * S, dz: -0.010 * S, h: 0.145 * S, r: 0.022 * S, tiltZ: 0.03 },
            { tag: 'short', dx: 0.024 * S, dz: 0.016 * S, h: 0.092 * S, r: 0.020 * S, tiltZ: -0.04 }
        ];
        for (const c of candles) {
            const cGeo = makeLatheProfile([
                [0, 0], [c.r * 1.08, 0], [c.r, c.h * 0.85], [c.r * 0.92, c.h], [0, c.h]
            ], 12);
            const cMesh = makeMesh(`tavern_candle_${c.tag}`, cGeo, matWax);
            cMesh.position.set(cx + c.dx, L.tableH + 0.016 * S, cz + c.dz);
            cMesh.rotation.z = c.tiltZ;
            const fMesh = makeMesh(`tavern_candle_flame_${c.tag}`, flameGeo, matFlame, false);
            fMesh.position.set(cx + c.dx - Math.sin(c.tiltZ) * c.h, L.tableH + 0.018 * S + c.h, cz + c.dz);
            animGroup.add(cMesh, fMesh);
            cGeo.dispose();
        }
        flameGeo.dispose();

        const tx = L.tableW * 0.24;
        const tz = L.tableD * 0.14;
        const tankardGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.06 * S],
            [0.058 * S, 0.13 * S], [0.052 * S, 0.155 * S], [0, 0.155 * S]
        ], 14);
        const tankard = markNamedPart(makeMesh('tavern_ale_tankard', tankardGeo, matWoodDark));
        tankard.position.set(tx, L.tableH - 0.002 * S, tz);
        const hoopGeo = new THREE.TorusGeometry(0.061 * S, 0.005 * S, 6, 14);
        const hoopLow = makeMesh('tavern_tankard_hoop_low', hoopGeo, matBrass);
        hoopLow.rotation.x = Math.PI * 0.5;
        hoopLow.position.set(tx, L.tableH + 0.036 * S, tz);
        const hoopHigh = makeMesh('tavern_tankard_hoop_high', hoopGeo, matBrass);
        hoopHigh.rotation.x = Math.PI * 0.5;
        hoopHigh.position.set(tx, L.tableH + 0.118 * S, tz);
        const handleGeo = makeTaperedTube([
            [0.050 * S, 0.125 * S, 0],
            [0.092 * S, 0.112 * S, 0],
            [0.094 * S, 0.056 * S, 0],
            [0.052 * S, 0.038 * S, 0]
        ], 0.011 * S, 10, 8);
        const handle = makeMesh('tavern_tankard_handle', handleGeo, matWoodDark);
        handle.position.set(tx, L.tableH, tz);
        handle.rotation.y = -0.45;
        const foam = makeMesh(
            'tavern_tankard_foam',
            makeSmoothBlob(0.050 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.62, scaleZ: 1.05, seed: 17 }),
            matWax
        );
        foam.position.set(tx, L.tableH + 0.158 * S, tz);
        animGroup.add(tankard, hoopLow, hoopHigh, handle, foam);
        tankardGeo.dispose();
        hoopGeo.dispose();
        handleGeo.dispose();

        const menuBoard = markNamedPart(makeMesh(
            'tavern_menu_board',
            makeRoundedBox(0.22 * S, 0.012 * S, 0.28 * S, 0.005 * S, 1, 2.5),
            matWoodDark
        ));
        menuBoard.position.set(L.tableW * 0.08, L.tableH + 0.006 * S, -L.tableD * 0.14);
        menuBoard.rotation.y = -0.14;
        animGroup.add(menuBoard);
        mountSurfaceDecal('tavern_menu_decal', menuBoard, decalMenu, [0.19 * S, 0.24 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: menuBoard
        });
    }

    rivetGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.28, L.tableH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.28, L.tableH, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tavern_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}