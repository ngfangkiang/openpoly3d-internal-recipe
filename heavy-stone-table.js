// Asset: heavy_stone_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Monolithic carved stone dining/hall table with sculpted trestle piers, recessed aprons, forged bands & optional lanterns.

export const meta = {
    id: 'heavy_stone_table',
    name: 'Heavy Stone Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'surface_placement', 'heavy_cover'],
    sceneTags: ['table', 'stone', 'furniture', 'interior', 'hall', 'monolithic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_iron', options: ['granite_iron', 'sandstone_brass', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.10 },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        hasCenterpiece: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Hall Table', values: { colorway: 'granite_iron', accentColor: '', widthSpan: 1.65, hasIronBands: true, hasCenterpiece: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sandstone Slab', values: { colorway: 'sandstone_brass', accentColor: '', widthSpan: 1.30, hasIronBands: false, hasCenterpiece: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Banquet', values: { colorway: 'obsidian_gold', accentColor: '', widthSpan: 2.00, hasIronBands: true, hasCenterpiece: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Stone Hall', values: { colorway: 'granite_iron', accentColor: '#FF9E2C', widthSpan: 1.75, hasIronBands: true, hasCenterpiece: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Banded Sandstone Altar', values: { colorway: 'sandstone_brass', accentColor: '#00E5FF', widthSpan: 1.55, hasIronBands: true, hasCenterpiece: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_stone_bench', 'forged_iron_chandelier', 'stone_hearth_fireplace', 'carved_stone_goblet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_iron', 'sandstone_brass', 'obsidian_gold'], 'granite_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.00, 1.65);
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const hasCenterpiece = options.hasCenterpiece !== undefined ? Boolean(options.hasCenterpiece) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasIronBands, hasCenterpiece, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_iron: { stone: '#7C8490', stoneDark: '#5B626E', metal: '#3B424C', runner: '#9E3440', glow: '#FF9E2C', motif: '#B8C4D0' },
        sandstone_brass: { stone: '#C6B08E', stoneDark: '#9A8465', metal: '#C89844', runner: '#2E6254', glow: '#FFB84D', motif: '#E8D8BC' },
        obsidian_gold: { stone: '#3E434E', stoneDark: '#2A2E36', metal: '#D4A24C', runner: '#5A3168', glow: '#00E5FF', motif: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.92 * S;
    const tableH = 0.78 * S;
    const slabThick = 0.096 * S;
    const corbelH = 0.044 * S;
    const plinthH = 0.085 * S;
    const pierThick = 0.16 * S;
    const pierX = tableW * 0.5 - 0.25 * S;

    const L = strictLayout({
        S, tableW, tableD, tableH, slabThick,
        slabBotY: tableH - slabThick,
        corbelH, plinthH, pierThick, pierX,
        inlayH: 0.012 * S,
        apronH: 0.115 * S,
        apronD: 0.048 * S,
        stretcherY: 0.21 * S,
        stretcherH: 0.105 * S,
        stretcherD: 0.135 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
    });

    const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRunner = makeMat('mat_cloth_runner', 'cloth_accent', {
        color: pal.runner, roughness: 0.84, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFE8F6', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ember_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_stone_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark, primaryColor: pal.stone, accentColor: pal.motif, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.84, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneDark);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.metal);
        if (matByName.mat_cloth_runner) matByName.mat_cloth_runner.color.set(p.runner);
        if (matByName.mat_ember_glow) {
            matByName.mat_ember_glow.color.set(g);
            setDayEmissive(matByName.mat_ember_glow, g, 0.25);
            setNightEmissive(matByName.mat_ember_glow, g, 1.55);
        }
    });

    const topSlab = markNamedPart(makeMesh(
        'stone_tabletop_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.slabThick, L.tableD, 0.022 * S, 2, L.smooth)),
        matStone
    ));
    topSlab.position.set(0, L.tableH - L.slabThick * 0.5, 0);
    animGroup.add(topSlab);

    const topInlay = markNamedPart(makeMesh(
        'stone_tabletop_inlay',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.22 * S, L.inlayH, L.tableD - 0.22 * S, 0.006 * S, 1, 2.5)),
        matStoneTrim
    ));
    topInlay.position.set(0, L.tableH + L.inlayH * 0.5 - 0.002 * S, 0);
    animGroup.add(topInlay);

    const corbelSlab = markNamedPart(makeMesh(
        'stone_under_corbel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.09 * S, L.corbelH, L.tableD - 0.09 * S, 0.014 * S, 2, 2.4)),
        matStoneTrim
    ));
    corbelSlab.position.set(0, L.slabBotY - L.corbelH * 0.5 + 0.010 * S, 0);
    animGroup.add(corbelSlab);

    const pierTopY = L.slabBotY - L.corbelH + 0.022 * S;
    const pierBotY = L.plinthH - 0.012 * S;
    const halfPierD = (L.tableD - 0.22 * S) * 0.5;
    const waistD = halfPierD * 0.62;
    const pierMidY = (pierBotY + pierTopY) * 0.5;
    const pierProfile = [
        [-halfPierD, pierBotY],
        [halfPierD, pierBotY],
        [halfPierD * 0.94, pierBotY + 0.07 * S],
        [waistD, pierMidY - 0.05 * S],
        [waistD, pierMidY + 0.06 * S],
        [halfPierD * 0.92, pierTopY - 0.06 * S],
        [halfPierD, pierTopY],
        [-halfPierD, pierTopY],
        [-halfPierD * 0.92, pierTopY - 0.06 * S],
        [-waistD, pierMidY + 0.06 * S],
        [-waistD, pierMidY - 0.05 * S],
        [-halfPierD * 0.94, pierBotY + 0.07 * S]
    ];
    const pierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pierProfile, L.pierThick, 0.014 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 2
    }));

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierThick + 0.11 * S, L.plinthH, L.tableD - 0.14 * S, 0.016 * S, 2, 2.4));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierThick + 0.07 * S, 0.056 * S, L.tableD - 0.16 * S, 0.012 * S, 2, 2.4));
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.17 * S, 0.17 * S, 0.008 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthGeo, matStoneTrim));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        const pier = markNamedPart(makeMesh(`stone_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, 0, 0);
        const cap = markNamedPart(makeMesh(`stone_capital_${tag}`, capGeo, matStoneTrim));
        cap.position.set(px, pierTopY - 0.014 * S, 0);

        const boss = makeMesh(`stone_pier_medallion_${tag}`, bossGeo, matStoneTrim);
        boss.position.set(px + sgn * (L.pierThick * 0.5 + 0.008 * S), pierMidY + 0.04 * S, 0);
        animGroup.add(plinth, pier, cap, boss);

        mountSurfaceDecal(`stone_crest_decal_${tag}`, boss, decalCrestMat, [0.135 * S, 0.135 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    pierGeo.dispose(); plinthGeo.dispose(); capGeo.dispose(); bossGeo.dispose();

    const stretcherLen = L.pierX * 2 + L.pierThick + 0.14 * S;
    const stretcher = markNamedPart(makeMesh(
        'stone_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, L.stretcherH, L.stretcherD, 0.015 * S, 2, 2.4)),
        matStoneTrim
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    const apronSpanW = Math.max(0.40 * S, L.pierX * 2 - L.pierThick + 0.024 * S);
    const apronY = L.slabBotY - L.corbelH - L.apronH * 0.5 + 0.016 * S;
    const apronZOff = L.tableD * 0.5 - 0.17 * S;

    const apronFront = markNamedPart(makeMesh(
        'stone_apron_front',
        makeRecessedPanel(apronSpanW, L.apronH, L.apronD, 0.024 * S, 0.018 * S, 0.006 * S, { face: '+z' }),
        matStone
    ));
    apronFront.position.set(0, apronY, apronZOff);

    const apronBack = markNamedPart(makeMesh(
        'stone_apron_back',
        makeRecessedPanel(apronSpanW, L.apronH, L.apronD, 0.024 * S, 0.018 * S, 0.006 * S, { face: '-z' }),
        matStone
    ));
    apronBack.position.set(0, apronY, -apronZOff);
    animGroup.add(apronFront, apronBack);

    if (hasIronBands) {
        const bracketLen = 0.15 * S;
        const bracketH = L.slabThick + 0.012 * S;
        const bracketThick = 0.018 * S;
        const rivetGeo = new THREE.SphereGeometry(0.011 * S, 7, 5);
        const cornerXGeo = bakeConvexEdgeHighlight(makeRoundedBox(bracketLen, bracketH, bracketThick, 0.005 * S, 1, 2.6));
        const cornerZGeo = bakeConvexEdgeHighlight(makeRoundedBox(bracketThick, bracketH, bracketLen, 0.005 * S, 1, 2.6));
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierThick + 0.022 * S, 0.048 * S, waistD * 2 + 0.024 * S, 0.008 * S, 1, 2.6));
        const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.17 * S, 0.044 * S, 0.006 * S, 1, 2.6));

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            for (const sz of [-1, 1]) {
                const tag = `${xTag}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (L.tableW * 0.5 - bracketLen * 0.5 + 0.008 * S);
                const cz = sz * (L.tableD * 0.5 + 0.004 * S);
                const bx = makeMesh(`iron_corner_x_${tag}`, cornerXGeo, matMetal);
                bx.position.set(cx, L.tableH - L.slabThick * 0.5, cz);

                const bz = makeMesh(`iron_corner_z_${tag}`, cornerZGeo, matMetal);
                bz.position.set(sx * (L.tableW * 0.5 + 0.004 * S), L.tableH - L.slabThick * 0.5, sz * (L.tableD * 0.5 - bracketLen * 0.5 + 0.008 * S));

                const riv1 = makeMesh(`iron_rivet_x_${tag}`, rivetGeo, matMetal);
                riv1.position.set(cx - sx * 0.025 * S, L.tableH - L.slabThick * 0.5, cz + sz * (bracketThick * 0.5 + 0.003 * S));
                const riv2 = makeMesh(`iron_rivet_z_${tag}`, rivetGeo, matMetal);
                riv2.position.set(sx * (L.tableW * 0.5 + 0.004 * S + bracketThick * 0.5 + 0.003 * S), L.tableH - L.slabThick * 0.5, sz * (L.tableD * 0.5 - bracketLen * 0.5 - 0.015 * S));
                animGroup.add(bx, bz, riv1, riv2);
            }

            const strap = markNamedPart(makeMesh(`iron_pier_strap_${xTag}`, strapGeo, matMetal));
            strap.position.set(sx * L.pierX, pierMidY - 0.05 * S, 0);
            const wedge = makeMesh(`iron_stretcher_wedge_${xTag}`, wedgeGeo, matMetal);
            wedge.position.set(sx * (L.pierX + L.pierThick * 0.5 + 0.036 * S), L.stretcherY + 0.006 * S, 0);
            wedge.rotation.z = -sx * 0.14;
            animGroup.add(strap, wedge);
        }
        rivetGeo.dispose(); cornerXGeo.dispose(); cornerZGeo.dispose(); strapGeo.dispose(); wedgeGeo.dispose();
    }

    if (hasCenterpiece) {
        const runnerW = 0.34 * S;
        const runnerTopY = L.tableH + L.inlayH + 0.003 * S;
        const runnerTop = markNamedPart(makeMesh(
            'table_cloth_runner_top',
            makeRoundedBox(runnerW, 0.009 * S, L.tableD + 0.018 * S, 0.004 * S, 1, 2.5),
            matRunner
        ));
        runnerTop.position.set(0, runnerTopY, 0);
        animGroup.add(runnerTop);

        const drapeH = 0.15 * S;
        const drapeGeo = makeRoundedBox(runnerW, drapeH, 0.012 * S, 0.005 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const drape = makeMesh(`table_runner_drape_${sz > 0 ? 'f' : 'b'}`, drapeGeo, matRunner);
            drape.position.set(0, L.tableH - drapeH * 0.5 + 0.008 * S, sz * (L.tableD * 0.5 + 0.010 * S));
            animGroup.add(drape);
        }
        drapeGeo.dispose();

        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.022 * S], [0.048 * S, 0.034 * S], [0, 0.034 * S]
        ], 10);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.066 * S, 0], [0.056 * S, 0.024 * S], [0.026 * S, 0.052 * S], [0, 0.058 * S]
        ], 10);
        const candleGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.015 * S, 0.068 * S], [0, 0.068 * S]
        ], 8);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.012 * S], [0.007 * S, 0.028 * S], [0, 0.040 * S]
        ], 8);
        const glassGeo = makeRoundedBox(0.086 * S, 0.118 * S, 0.086 * S, 0.008 * S, 1, 2.6);
        const rRing = 0.018 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.004 * S, 6, 12);

        const lanternBaseY = L.tableH + L.inlayH - 0.002 * S;
        const lanternOffsets = [
            { tag: 'l', x: L.tableW * 0.25, z: -0.05 * S },
            { tag: 'r', x: -L.tableW * 0.25, z: -0.05 * S }
        ];
        for (const lf of lanternOffsets) {
            const base = markNamedPart(makeMesh(`table_lantern_base_${lf.tag}`, lanternBaseGeo, matMetal));
            base.position.set(lf.x, lanternBaseY, lf.z);
            const glass = makeMesh(`table_lantern_glass_${lf.tag}`, glassGeo, matGlass, false);
            glass.position.set(lf.x, lanternBaseY + 0.030 * S + 0.059 * S, lf.z);
            const candle = makeMesh(`table_lantern_candle_${lf.tag}`, candleGeo, matStone);
            candle.position.set(lf.x, lanternBaseY + 0.028 * S, lf.z);
            const flame = makeMesh(`table_lantern_flame_${lf.tag}`, flameGeo, matGlow, false);
            flame.position.set(lf.x, lanternBaseY + 0.094 * S, lf.z);
            const cap = makeMesh(`table_lantern_cap_${lf.tag}`, lanternCapGeo, matMetal);
            cap.position.set(lf.x, lanternBaseY + 0.146 * S, lf.z);
            const ring = makeMesh(`table_lantern_ring_${lf.tag}`, ringGeo, matMetal);
            ring.position.set(lf.x, lanternBaseY + 0.214 * S, lf.z);
            animGroup.add(base, glass, candle, flame, cap, ring);

            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const postX = lf.x + sx * 0.044 * S;
                    const postZ = lf.z + sz * 0.044 * S;
                    makeStrutBetween(
                        `lantern_post_${lf.tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                        [postX, lanternBaseY + 0.026 * S, postZ],
                        [postX, lanternBaseY + 0.152 * S, postZ],
                        0.005 * S, matMetal, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
                    );
                }
            }
        }
        lanternBaseGeo.dispose(); lanternCapGeo.dispose(); candleGeo.dispose();
        flameGeo.dispose(); glassGeo.dispose(); ringGeo.dispose();

        const chaliceGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.030 * S, 0.014 * S], [0.012 * S, 0.024 * S],
            [0.011 * S, 0.068 * S], [0.038 * S, 0.088 * S], [0.042 * S, 0.142 * S],
            [0.035 * S, 0.142 * S], [0.028 * S, 0.096 * S], [0, 0.092 * S]
        ], 10);
        const chalice = markNamedPart(makeMesh('table_stone_chalice', chaliceGeo, matMetal));
        chalice.position.set(-L.tableW * 0.34, L.tableH - 0.002 * S, 0.20 * S);
        chalice.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(chalice);
        chaliceGeo.dispose();

        const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.022 * S, 0.26 * S, 0.006 * S, 1, 2.5));
        const tablet = makeMesh('table_carved_tablet', tabletGeo, matStoneTrim);
        tablet.position.set(L.tableW * 0.31, L.tableH + 0.009 * S, 0.18 * S);
        tablet.rotation.y = 0.16 + (rand() - 0.5) * 0.08;
        animGroup.add(tablet);
        tabletGeo.dispose();
    }

    const topSurfaceY = L.tableH + L.inlayH - 0.002 * S;
    addSocket('tabletop_center', animGroup, [0, topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.34, L.tableH, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-L.tableW * 0.34, L.tableH, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });

    addCollider({
        name: 'col_table_slab', type: 'box', parentNode: animGroup,
        center: [0, L.tableH - L.slabThick * 0.5, 0],
        halfExtents: [L.tableW * 0.5, (L.slabThick + L.corbelH) * 0.5, L.tableD * 0.5],
        layer: 'prop'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_table_pier_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgn * L.pierX, (L.slabBotY) * 0.5, 0],
            halfExtents: [(L.pierThick + 0.10 * S) * 0.5, L.slabBotY * 0.5, (L.tableD - 0.14 * S) * 0.5],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}