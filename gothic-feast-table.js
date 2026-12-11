// Asset: gothic_feast_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Gothic banquet trestle table with heraldic velvet runner, wrought-iron candelabras, and feast setting.

export const meta = {
    id: 'gothic_feast_table',
    name: 'Gothic Feast Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['banquet_table', 'surface_placement', 'candle_lighting'],
    sceneTags: ['table', 'gothic', 'feast', 'banquet', 'furniture', 'medieval', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_oak', options: ['obsidian_oak', 'crimson_manor', 'cathedral_bone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.20, min: 1.70, max: 2.80, step: 0.15 },
        hasFeastSetting: { type: 'boolean', group: 'structure', default: true },
        candelabraCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Banquet Hall', values: { colorway: 'obsidian_oak', accentColor: '', tableLength: 2.20, hasFeastSetting: true, candelabraCount: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cloister Table', values: { colorway: 'cathedral_bone', accentColor: '', tableLength: 1.70, hasFeastSetting: false, candelabraCount: 1, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Crimson Feast', values: { colorway: 'crimson_manor', accentColor: '', tableLength: 2.80, hasFeastSetting: true, candelabraCount: 3, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Midnight Supper', values: { colorway: 'obsidian_oak', accentColor: '#FF9E2C', tableLength: 2.35, hasFeastSetting: true, candelabraCount: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Manor Trestle', values: { colorway: 'crimson_manor', accentColor: '#FF3B6B', tableLength: 2.05, hasFeastSetting: false, candelabraCount: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_banquet_chair', 'wrought_iron_chandelier', 'medieval_goblet_set', 'gothic_stone_hearth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_oak', 'crimson_manor', 'cathedral_bone'], 'obsidian_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.70, 2.80, 2.20);
    const hasFeastSetting = options.hasFeastSetting !== undefined ? Boolean(options.hasFeastSetting) : true;
    const candelabraCount = clampInt(options.candelabraCount, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasFeastSetting, candelabraCount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_oak: {
            wood: '#4B3629', woodDark: '#35251C', iron: '#343A44', brass: '#D4A24C',
            runner: '#6E2233', wax: '#F4EAD5', pewter: '#9CA6B2', food: '#B8723B',
            wine: '#7A162B', glow: '#FF9E2C'
        },
        crimson_manor: {
            wood: '#6A3F2B', woodDark: '#4A2B1D', iron: '#2B3038', brass: '#DFB057',
            runner: '#8F1D2C', wax: '#FFF4DD', pewter: '#B4BEC9', food: '#C57E42',
            wine: '#8C1830', glow: '#FFB142'
        },
        cathedral_bone: {
            wood: '#6C645C', woodDark: '#4D4741', iron: '#3B424D', brass: '#C7A462',
            runner: '#3B4861', wax: '#EFECE3', pewter: '#A9B3BE', food: '#B57845',
            wine: '#6A1C3A', glow: '#FFD27D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableLength * S,
        tableH: 0.76 * S,
        tableD: 0.96 * S,
        topThick: 0.068 * S,
        moldingH: 0.026 * S,
        apronH: 0.105 * S,
        apronZ: 0.37 * S,
        trestleX: (tableLength * 0.5 - 0.34) * S,
        footH: 0.145 * S,
        footW: 0.135 * S,
        footD: 0.84 * S,
        capH: 0.085 * S,
        capW: 0.15 * S,
        capD: 0.80 * S,
        colZ: 0.255 * S,
        stretcherY: 0.185 * S,
        runnerW: 0.34 * S,
        runnerTopY: (0.76 + 0.008) * S,
        drapeH: 0.24 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_gothic_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_gothic_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRunner = makeMat('mat_gothic_runner', 'cloth_accent', {
        color: pal.runner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matPewter = makeMat('mat_feast_pewter', 'metal_hardware', {
        color: pal.pewter, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFood = makeMat('mat_feast_food', 'organic_skin', {
        color: pal.food, roughness: 0.52, metalness: 0.02
    });
    const matWine = makeMat('mat_feast_wine', 'glass_clear', {
        color: pal.wine, roughness: 0.12, metalness: 0.15
    });
    const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_runner_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.runner, primaryColor: pal.brass, accentColor: pal.wax, transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.18, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_wood) matByName.mat_gothic_wood.color.set(p.wood);
        if (matByName.mat_gothic_wood_dark) matByName.mat_gothic_wood_dark.color.set(p.woodDark);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_runner) matByName.mat_gothic_runner.color.set(p.runner);
        if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
        if (matByName.mat_feast_pewter) matByName.mat_feast_pewter.color.set(p.pewter);
        if (matByName.mat_feast_food) matByName.mat_feast_food.color.set(p.food);
        if (matByName.mat_feast_wine) matByName.mat_feast_wine.color.set(p.wine);
        if (matByName.mat_candle_flame) {
            matByName.mat_candle_flame.color.set(g);
            setDayEmissive(matByName.mat_candle_flame, g, 0.35);
            setNightEmissive(matByName.mat_candle_flame, g, 1.85);
        }
    });

    // --- 1. Primary Tabletop & Stepped Gothic Cornice ---
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, smooth));
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const moldMesh = makeMesh(
        'table_top_molding',
        makeRoundedBox(L.tableW - 0.04 * S, L.moldingH, L.tableD - 0.04 * S, 0.008 * S, 2, 2.4),
        matWoodDark
    );
    moldMesh.position.set(0, L.tableH - L.topThick - L.moldingH * 0.5 + 0.004 * S, 0);
    animGroup.add(moldMesh);

    // Recessed front (+Z) and back (-Z) gothic aprons for 4-view polish
    const apronSpanX = Math.max(0.45 * S, L.trestleX * 2 - L.capW * 0.65);
    const apronY = L.tableH - L.topThick - L.moldingH - L.apronH * 0.5 + 0.012 * S;
    const apronFront = markNamedPart(makeMesh(
        'table_apron_front',
        makeRecessedPanel(apronSpanX, L.apronH, 0.044 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    apronFront.position.set(0, apronY, L.apronZ);
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(apronSpanX, L.apronH, 0.044 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    apronBack.position.set(0, apronY, -L.apronZ);
    animGroup.add(apronFront, apronBack);

    // --- 2. Twin Sculpted Gothic Trestle Pedestals & Stretcher ---
    const halfFootD = L.footD * 0.5;
    const archSpanZ = 0.17 * S;
    const footProfile = [
        [-halfFootD, 0],
        [-archSpanZ, 0],
        [-archSpanZ * 0.55, 0.048 * S],
        [0, 0.072 * S],
        [archSpanZ * 0.55, 0.048 * S],
        [archSpanZ, 0],
        [halfFootD, 0],
        [halfFootD, 0.055 * S],
        [halfFootD * 0.72, L.footH],
        [-halfFootD * 0.72, L.footH],
        [-halfFootD, 0.055 * S]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, L.footW, 0.012 * S, { axis: 'x', bevelSegments: 2 }));

    const colBotY = L.footH - 0.014 * S;
    const colTopY = L.tableH - L.topThick - L.capH + 0.018 * S;
    const colH = Math.max(0.28 * S, colTopY - colBotY);
    const rCol = 0.046 * S;
    const colGeo = makeLatheProfile([
        [0, 0],
        [rCol * 1.18, 0],
        [rCol * 1.15, colH * 0.08],
        [rCol * 0.86, colH * 0.16],
        [rCol * 1.12, colH * 0.34],
        [rCol * 0.78, colH * 0.54],
        [rCol * 1.08, colH * 0.72],
        [rCol * 0.82, colH * 0.86],
        [rCol * 1.16, colH * 0.94],
        [rCol * 1.18, colH],
        [0, colH]
    ], 12);

    const lancetH = colH - 0.04 * S;
    const lancetD = L.colZ * 2 - rCol * 1.7;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.trestleX;

        const foot = markNamedPart(makeMesh(`trestle_foot_${tag}`, footGeo, matWoodDark));
        foot.position.set(tx, 0, 0);
        animGroup.add(foot);

        const plinthCap = makeMesh(
            `trestle_plinth_${tag}`,
            makeRoundedBox(L.footW + 0.022 * S, 0.026 * S, L.footD * 0.76, 0.008 * S, 2, 2.5),
            matWood
        );
        plinthCap.position.set(tx, L.footH - 0.004 * S, 0);
        animGroup.add(plinthCap);

        const cap = markNamedPart(makeMesh(
            `trestle_capital_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.012 * S, 2, 2.4)),
            matWood
        ));
        cap.position.set(tx, L.tableH - L.topThick - L.capH * 0.5 + 0.006 * S, 0);
        animGroup.add(cap);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const col = markNamedPart(makeMesh(`trestle_col_${tag}_${zTag}`, colGeo, matWood));
            col.position.set(tx, colBotY, sz * L.colZ);
            animGroup.add(col);

            makeStrutBetween(
                `trestle_corbel_${tag}_${zTag}`,
                [tx - sgn * 0.04 * S, colBotY + colH * 0.42, sz * L.colZ * 0.72],
                [tx - sgn * 0.24 * S, apronY - 0.01 * S, sz * L.apronZ],
                0.018 * S,
                matWoodDark,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        const lancet = makeMesh(
            `trestle_lancet_${tag}`,
            makeRecessedPanel(0.056 * S, lancetH, lancetD, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        lancet.position.set(tx, colBotY + colH * 0.5, 0);
        animGroup.add(lancet);

        // Pegged tenon wedge on outer face of each trestle
        const wedge = makeMesh(
            `stretcher_wedge_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.042 * S, 0.006 * S, 1, 2.5, 0.78)),
            matIron
        );
        wedge.position.set(tx + sgn * (L.footW * 0.5 + 0.042 * S), L.stretcherY, 0);
        wedge.rotation.z = -sgn * 0.14;
        animGroup.add(wedge);
    }
    footGeo.dispose();
    colGeo.dispose();

    const stretcherLen = L.trestleX * 2 + L.footW + 0.14 * S;
    const stretcher = markNamedPart(makeMesh(
        'table_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, 0.068 * S, 0.088 * S, 0.012 * S, 2, 2.4)),
        matWoodDark
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    // --- 3. Wrought-Iron Corner Brackets & Chunky Brass Rivets ---
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tableW * 0.5 - 0.052 * S);
            const bz = sz * (L.tableD * 0.5 - 0.052 * S);
            const bracket = makeMesh(
                `iron_corner_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.topThick + 0.012 * S, 0.12 * S, 0.010 * S, 2, 2.5)),
                matIron
            );
            bracket.position.set(bx, L.tableH - L.topThick * 0.5, bz);
            animGroup.add(bracket);

            const rivTop = makeMesh(`iron_rivet_top_${tag}`, rivetGeo, matBrass);
            rivTop.position.set(bx - sx * 0.022 * S, L.tableH + 0.007 * S, bz - sz * 0.022 * S);
            const rivSide = makeMesh(`iron_rivet_side_${tag}`, rivetGeo, matBrass);
            rivSide.position.set(bx, L.tableH - L.topThick * 0.5, bz + sz * 0.061 * S);
            animGroup.add(rivTop, rivSide);
        }
    }
    rivetGeo.dispose();

    // --- 4. Velvet Banquet Runner & Draped Heraldic Ends ---
    const runnerTop = markNamedPart(makeMesh(
        'table_runner_top',
        makeRoundedBox(L.tableW + 0.016 * S, 0.012 * S, L.runnerW, 0.005 * S, 2, 2.6),
        matRunner
    ));
    runnerTop.position.set(0, L.tableH + 0.002 * S, 0);
    animGroup.add(runnerTop);

    const drapeProfile = [
        [-L.runnerW * 0.5, 0],
        [L.runnerW * 0.5, 0],
        [L.runnerW * 0.48, -L.drapeH * 0.68],
        [0, -L.drapeH],
        [-L.runnerW * 0.48, -L.drapeH * 0.68]
    ];
    const drapeGeo = makeBeveledExtrude(drapeProfile, 0.012 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drape = markNamedPart(makeMesh(`table_runner_drape_${tag}`, drapeGeo, matRunner));
        drape.position.set(sgn * (L.tableW * 0.5 + 0.009 * S), L.tableH + 0.004 * S, 0);
        animGroup.add(drape);

        const trimBar = makeMesh(
            `runner_trim_${tag}`,
            makeRoundedBox(0.016 * S, 0.016 * S, L.runnerW + 0.006 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        trimBar.position.set(sgn * (L.tableW * 0.5 + 0.009 * S), L.tableH - 0.012 * S, 0);
        animGroup.add(trimBar);

        mountSurfaceDecal(`runner_heraldry_${tag}`, drape, matHeraldry, [0.16 * S, 0.16 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045 * S,
            offsetUV: [0, -0.025 * S],
            conformToSurface: 'auto'
        });
    }
    drapeGeo.dispose();

    // --- 5. Structure Knob: Gothic Wrought-Iron Candelabras (0..3) ---
    if (candelabraCount > 0) {
        const rStem = 0.018 * S;
        const baseGeo = makeLatheProfile([
            [0, 0],
            [0.078 * S, 0],
            [0.072 * S, 0.018 * S],
            [0.036 * S, 0.048 * S],
            [rStem * 0.85, 0.12 * S],
            [rStem * 1.35, 0.18 * S],
            [rStem * 0.78, 0.25 * S],
            [0.032 * S, 0.285 * S],
            [0.028 * S, 0.30 * S],
            [0, 0.30 * S]
        ], 10);
        const cupGeo = makeLatheProfile([
            [0, 0],
            [0.026 * S, 0.008 * S],
            [0.030 * S, 0.022 * S],
            [0.020 * S, 0.022 * S],
            [0, 0.014 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0],
            [0.011 * S, 0.012 * S],
            [0.008 * S, 0.028 * S],
            [0, 0.048 * S]
        ], 8);

        const cPositions = candelabraCount === 1
            ? [0]
            : candelabraCount === 2
                ? [-L.tableW * 0.27, L.tableW * 0.27]
                : [-L.tableW * 0.32, 0, L.tableW * 0.32];

        for (let idx = 0; idx < cPositions.length; idx++) {
            const cx = cPositions[idx];
            const cy = L.runnerTopY - 0.002 * S;
            const stem = markNamedPart(makeMesh(`candelabra_stem_${idx + 1}`, baseGeo, matIron));
            stem.position.set(cx, cy, 0);
            animGroup.add(stem);

            const armSpanZ = 0.105 * S;
            const armY = cy + 0.21 * S;
            const cupY = cy + 0.265 * S;
            const candleOffsets = [
                { z: 0, y: cy + 0.295 * S, h: 0.135 * S },
                { z: -armSpanZ, y: cupY + 0.016 * S, h: 0.105 * S },
                { z: armSpanZ, y: cupY + 0.016 * S, h: 0.112 * S }
            ];

            for (const sz of [-1, 1]) {
                const armGeo = makeTaperedTube([
                    [cx, armY, 0],
                    [cx, armY - 0.022 * S, sz * armSpanZ * 0.55],
                    [cx, cupY + 0.004 * S, sz * armSpanZ]
                ], [0.009 * S, 0.007 * S, 0.008 * S], 10, 6);
                animGroup.add(makeMesh(`candelabra_arm_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, armGeo, matIron));

                const cup = makeMesh(`candelabra_cup_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, cupGeo, matBrass);
                cup.position.set(cx, cupY, sz * armSpanZ);
                animGroup.add(cup);
            }

            for (let c = 0; c < candleOffsets.length; c++) {
                const cd = candleOffsets[c];
                const rCandle = 0.015 * S;
                const cGeo = makeLatheProfile([
                    [0, 0],
                    [rCandle, 0],
                    [rCandle * 0.96, cd.h * 0.88],
                    [rCandle * 1.05, cd.h * 0.94],
                    [rCandle * 0.78, cd.h],
                    [0, cd.h]
                ], 8);
                const candle = makeMesh(`candle_wax_${idx + 1}_${c + 1}`, cGeo, matWax);
                candle.position.set(cx, cd.y, cd.z);
                const flame = makeMesh(`candle_flame_${idx + 1}_${c + 1}`, flameGeo, matFlame, false);
                flame.position.set(cx, cd.y + cd.h - 0.004 * S, cd.z);
                animGroup.add(candle, flame);
            }
        }
        baseGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();
    }

    // --- 6. Structure Knob: Gothic Feast Tableware & Roast Platter ---
    if (hasFeastSetting) {
        const surfaceY = L.tableH - 0.002 * S;
        const rPlate = 0.112 * S;
        const plateGeo = makeLatheProfile([
            [0, 0],
            [rPlate * 0.65, 0],
            [rPlate, 0.016 * S],
            [rPlate * 0.94, 0.022 * S],
            [rPlate * 0.62, 0.008 * S],
            [0, 0.008 * S]
        ], 14);

        const rGoblet = 0.036 * S;
        const gobletGeo = makeLatheProfile([
            [0, 0],
            [rGoblet * 0.88, 0],
            [rGoblet * 0.78, 0.012 * S],
            [rGoblet * 0.24, 0.028 * S],
            [rGoblet * 0.36, 0.056 * S],
            [rGoblet * 0.24, 0.074 * S],
            [rGoblet * 0.95, 0.105 * S],
            [rGoblet, 0.145 * S],
            [rGoblet * 0.86, 0.145 * S],
            [rGoblet * 0.76, 0.095 * S],
            [0, 0.088 * S]
        ], 12);
        const wineFillGeo = makeLatheProfile([
            [0, 0],
            [rGoblet * 0.84, 0],
            [rGoblet * 0.86, 0.012 * S],
            [0, 0.012 * S]
        ], 10);

        const seatCountPerSide = tableLength >= 2.50 ? 3 : 2;
        const seatSpanX = L.tableW * 0.64;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const pz = sz * (L.tableD * 0.5 - 0.165 * S);
            for (let i = 0; i < seatCountPerSide; i++) {
                const frac = seatCountPerSide === 1 ? 0 : (i / (seatCountPerSide - 1)) * 2 - 1;
                const px = frac * seatSpanX * 0.5;
                const plate = makeMesh(`feast_plate_${zTag}_${i + 1}`, plateGeo, matPewter);
                plate.position.set(px, surfaceY, pz);
                plate.rotation.y = (rand() - 0.5) * 0.12;
                animGroup.add(plate);

                const gx = px + (sz > 0 ? 0.145 * S : -0.145 * S);
                const gz = pz - sz * 0.042 * S;
                const goblet = makeMesh(`feast_goblet_${zTag}_${i + 1}`, gobletGeo, matBrass);
                goblet.position.set(gx, surfaceY, gz);
                const wine = makeMesh(`feast_wine_${zTag}_${i + 1}`, wineFillGeo, matWine, false);
                wine.position.set(gx, surfaceY + 0.118 * S, gz);
                animGroup.add(goblet, wine);
            }
        }
        plateGeo.dispose();
        gobletGeo.dispose();
        wineFillGeo.dispose();

        // Asymmetric centerpiece roast trencher & bread loaf (offset slightly if middle candelabra is present)
        const platterX = candelabraCount === 3 || candelabraCount === 1 ? 0.24 * S : 0.02 * S;
        const platterZ = candelabraCount === 3 || candelabraCount === 1 ? 0.11 * S : 0.0;
        const platterY = Math.abs(platterZ) < L.runnerW * 0.45 ? L.runnerTopY - 0.002 * S : surfaceY;
        const platterGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.19 * S, 0.022 * S],
            [0.175 * S, 0.028 * S],
            [0.13 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 16, [1.28, 1.0, 0.85]);
        const platter = markNamedPart(makeMesh('feast_roast_platter', platterGeo, matPewter));
        platter.position.set(platterX, platterY, platterZ);
        platter.rotation.y = 0.05;
        animGroup.add(platter);
        platterGeo.dispose();

        const loaf = makeMesh(
            'feast_roast_center',
            makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.92, seed: 7 }),
            matFood
        );
        loaf.position.set(platterX, platterY + 0.055 * S, platterZ);
        animGroup.add(loaf);

        // Tall asymmetric gothic wine flagon on opposite side
        const fx = -0.34 * S, fz = 0.14 * S;
        const flagonY = L.runnerTopY - 0.002 * S;
        const rFlagon = 0.058 * S;
        const flagonGeo = makeLatheProfile([
            [0, 0],
            [rFlagon * 0.82, 0],
            [rFlagon * 1.08, 0.075 * S],
            [rFlagon * 0.96, 0.14 * S],
            [rFlagon * 0.46, 0.20 * S],
            [rFlagon * 0.56, 0.245 * S],
            [rFlagon * 0.42, 0.255 * S],
            [0, 0.24 * S]
        ], 12);
        const flagon = markNamedPart(makeMesh('feast_wine_flagon', flagonGeo, matBrass));
        flagon.position.set(fx, flagonY, fz);
        const flagonHandle = makeMesh(
            'feast_flagon_handle',
            makeTaperedTube([
                [fx - rFlagon * 0.42, flagonY + 0.22 * S, fz],
                [fx - rFlagon * 1.38, flagonY + 0.185 * S, fz],
                [fx - rFlagon * 1.32, flagonY + 0.095 * S, fz],
                [fx - rFlagon * 0.88, flagonY + 0.075 * S, fz]
            ], 0.009 * S, 10, 6),
            matIron
        );
        animGroup.add(flagon, flagonHandle);
        flagonGeo.dispose();
    }

    // --- 7. Standard Sockets & Analytical Collider ---
    addSocket('tabletop_center', animGroup, [0, L.runnerTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.34, L.tableH, L.tableD * 0.30], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const seatOffsets = [-L.tableW * 0.24, L.tableW * 0.24];
    let seatIdx = 1;
    for (const sz of [1, -1]) {
        for (const sx of seatOffsets) {
            addSocket(`seat_point_${seatIdx++}`, animGroup, [sx, 0.45 * S, sz * (L.tableD * 0.5 + 0.32 * S)], [0, sz > 0 ? Math.PI : 0, 0], {
                accepts: ['character_rider']
            });
        }
    }

    addAutoCollider(animGroup, { name: 'col_gothic_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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