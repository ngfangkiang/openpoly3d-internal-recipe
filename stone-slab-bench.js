// Asset: stone_slab_bench | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Blueprint: Monolithic carved museum stone slab bench with twin beveled pedestals, bronze stretcher,
// recessed front/rear relief panels, engraved curator plaque, optional leather pad & backrest.

export const meta = {
    id: 'stone_slab_bench',
    name: 'Stone Slab Bench',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'gallery_fixture', 'surface_placement'],
    sceneTags: ['bench', 'stone', 'slab', 'museum', 'gallery', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_bronze', options: ['granite_bronze', 'travertine_gold', 'basalt_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.00, step: 0.10 },
        hasCushionPad: { type: 'boolean', group: 'structure', default: true },
        hasBackrest: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Gallery Bench', values: { colorway: 'granite_bronze', accentColor: '', widthSpan: 1.60, hasCushionPad: true, hasBackrest: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travertine Slab', values: { colorway: 'travertine_gold', accentColor: '', widthSpan: 1.20, hasCushionPad: false, hasBackrest: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Backed Monolith', values: { colorway: 'granite_bronze', accentColor: '', widthSpan: 2.00, hasCushionPad: true, hasBackrest: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Basalt Glow', values: { colorway: 'basalt_slate', accentColor: '#FF9E2C', widthSpan: 1.70, hasCushionPad: true, hasBackrest: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Travertine Backed Bench', values: { colorway: 'travertine_gold', accentColor: '#D4A24C', widthSpan: 1.50, hasCushionPad: false, hasBackrest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_pedestal_vitrine', 'gallery_stanchion_rope', 'marble_bust_plinth', 'curator_info_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_bronze', 'travertine_gold', 'basalt_slate'], 'granite_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 2.00, 1.60);
    const hasCushionPad = options.hasCushionPad !== undefined ? Boolean(options.hasCushionPad) : true;
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCushionPad, hasBackrest, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_bronze: { stone: '#868D98', stoneTrim: '#636B76', bronze: '#D4A24C', darkMetal: '#3A414A', pad: '#5A3A22', glow: '#FF9E2C' },
        travertine_gold: { stone: '#D8C7AE', stoneTrim: '#B9A386', bronze: '#C99842', darkMetal: '#4C463E', pad: '#7A2E3A', glow: '#FFD07A' },
        basalt_slate: { stone: '#4E5560', stoneTrim: '#383E47', bronze: '#B8C4D0', darkMetal: '#262B32', pad: '#2E4A44', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.54 * S,
        slabTopY: 0.448 * S,
        slabThick: 0.092 * S,
        subApronH: 0.048 * S,
        plinthH: 0.056 * S,
        pedW: 0.21 * S,
        pedD: 0.43 * S,
        pedOffsetX: Math.max(widthSpan * 0.5 - 0.27, 0.34) * S,
        pedPanelW: 0.135 * S,
        pedPanelH: 0.19 * S,
        pedPanelD: 0.028 * S,
        stretcherH: 0.064 * S,
        stretcherD: 0.072 * S,
        stretcherY: 0.145 * S,
        plaqueW: 0.20 * S,
        plaqueH: 0.040 * S,
        plaqueD: 0.010 * S,
        padThick: 0.024 * S,
        seatTopY: (0.448 + (hasCushionPad ? 0.018 : 0)) * S,
        seatOffsetX: widthSpan * 0.24 * S,
        backH: 0.26 * S,
        backThick: 0.052 * S,
        backCenterY: 0.69 * S,
        backCenterZ: -0.245 * S,
        rMedallion: 0.028 * S,
        rRivet: 0.013 * S,
        rTuft: 0.014 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const matStone = makeMat('mat_bench_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_bench_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.78, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_bench_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_bench_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matPad = makeMat('mat_bench_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E4BA68';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#B88A3B';
        ctx.lineWidth = 2;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#F6DFB0';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GALLERY IV · MONOLITH', w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = '#C9A463';
        ctx.font = '600 22px Georgia, serif';
        ctx.fillText('OPENPOLY3D CURATORIAL COLLECTION', w * 0.5, h * 0.74, w - 84);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_stone) matByName.mat_bench_stone.color.set(p.stone);
        if (matByName.mat_bench_stone_trim) matByName.mat_bench_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_bench_bronze) matByName.mat_bench_bronze.color.set(p.bronze);
        if (matByName.mat_bench_dark_metal) matByName.mat_bench_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_glow, g, 1.45);
        }
    });

    const slabCenterY = L.slabTopY - L.slabThick * 0.5;
    const slabMesh = markNamedPart(makeMesh(
        'bench_stone_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slabThick, L.benchD, 0.022 * S, 2, smooth)),
        matStone
    ));
    slabMesh.position.set(0, slabCenterY, 0);
    animGroup.add(slabMesh);

    const subApronY = L.slabTopY - L.slabThick - L.subApronH * 0.5 + 0.010 * S;
    const subApron = markNamedPart(makeMesh(
        'bench_slab_undercap',
        makeRoundedBox(L.benchW - 0.10 * S, L.subApronH, L.benchD - 0.08 * S, 0.012 * S, 2, smooth),
        matStoneTrim
    ));
    subApron.position.set(0, subApronY, 0);
    animGroup.add(subApron);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const inlay = makeMesh(
            `bench_slab_inlay_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.16 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matBronze
        );
        inlay.position.set(0, slabCenterY - 0.008 * S, sz * (L.benchD * 0.5 - 0.001 * S));
        animGroup.add(inlay);
    }

    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.010 * S],
        [L.rMedallion * 0.72, 0.018 * S], [0, 0.020 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const med = makeMesh(`bench_end_medallion_${tag}`, medGeo, matBronze);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        med.position.set(sx * (L.benchW * 0.5 - 0.006 * S), slabCenterY, 0);
        animGroup.add(med);
    }
    medGeo.dispose();

    const pedTopY = subApronY - L.subApronH * 0.5 + 0.014 * S;
    const pedBotY = L.plinthH - 0.012 * S;
    const pedH = pedTopY - pedBotY;
    const pedHalfBot = L.pedW * 0.54;
    const pedHalfTop = L.pedW * 0.46;
    const pedPts = [
        [-pedHalfBot, -pedH * 0.5],
        [pedHalfBot, -pedH * 0.5],
        [pedHalfTop, pedH * 0.5],
        [-pedHalfTop, pedH * 0.5]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, L.pedD, 0.014 * S, {
        axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.056 * S, L.plinthH, L.pedD + 0.064 * S, 0.014 * S, 2, smooth));
    const panelGeo = makeRecessedPanel(L.pedPanelW, L.pedPanelH, L.pedPanelD, 0.022 * S, 0.012 * S, 0.005 * S);
    const corbelPts = [
        [0, 0], [0.095 * S, 0], [0.095 * S, -0.028 * S], [0.024 * S, -0.095 * S], [0, -0.095 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.pedD * 0.62, 0.008 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.010 * S], [0, 0.013 * S]], 10);
    const clampGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.034 * S, 0.006 * S, 1, 2.5);

    const baseColliderTargets = [slabMesh, subApron];
    let rivetIdx = 1;
    let clampIdx = 1;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pedOffsetX;

        const plinth = markNamedPart(makeMesh(`bench_plinth_${tag}`, plinthGeo, matStoneTrim));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        baseColliderTargets.push(plinth);

        const ped = markNamedPart(makeMesh(`bench_pedestal_${tag}`, pedGeo, matStone));
        ped.position.set(px, pedBotY + pedH * 0.5, 0);
        animGroup.add(ped);
        baseColliderTargets.push(ped);

        const panelY = pedBotY + pedH * 0.5;
        const panelFront = makeMesh(`bench_pedestal_panel_front_${tag}`, panelGeo, matStoneTrim);
        panelFront.position.set(px, panelY, L.pedD * 0.5 + 0.006 * S);
        const panelBack = makeMesh(`bench_pedestal_panel_back_${tag}`, panelGeo, matStoneTrim);
        panelBack.rotation.y = Math.PI;
        panelBack.position.set(px, panelY, -L.pedD * 0.5 - 0.006 * S);
        animGroup.add(panelFront, panelBack);

        const corbel = makeMesh(`bench_corbel_${tag}`, corbelGeo, matStoneTrim);
        if (sx < 0) corbel.rotation.y = Math.PI;
        corbel.position.set(px + sx * (pedHalfTop - 0.010 * S), pedTopY - 0.004 * S, 0);
        animGroup.add(corbel);

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`bench_corner_rivet_${rivetIdx++}`, rivetGeo, matBronze);
            riv.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            riv.position.set(px, subApronY, sz * ((L.benchD - 0.08 * S) * 0.5 - 0.003 * S));
            animGroup.add(riv);

            const clp = makeMesh(`bench_plinth_clamp_${clampIdx++}`, clampGeo, matDarkMetal);
            clp.position.set(
                px + sx * (L.pedW * 0.5 + 0.018 * S),
                0.016 * S,
                sz * (L.pedD * 0.5 + 0.022 * S)
            );
            animGroup.add(clp);
        }
    }
    pedGeo.dispose(); plinthGeo.dispose(); panelGeo.dispose(); corbelGeo.dispose(); rivetGeo.dispose(); clampGeo.dispose();

    const stretcherSpan = L.pedOffsetX * 2 - L.pedW * 0.72;
    const stretcher = markNamedPart(makeMesh(
        'bench_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherSpan, L.stretcherH, L.stretcherD, 0.012 * S, 2, smooth)),
        matStoneTrim
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.stretcherH + 0.018 * S, L.stretcherD + 0.018 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`bench_stretcher_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBronze);
        collar.position.set(sx * (L.pedOffsetX - L.pedW * 0.48), L.stretcherY, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    const plaqueFrame = markNamedPart(makeMesh(
        'bench_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.003 * S, 1, 2.5)),
        matBronze
    ));
    mountOnBounds(plaqueFrame, subApron, '+z', 0.004 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045
    });

    const lightSpan = Math.max(L.pedOffsetX * 1.42, 0.44 * S);
    const lightHousing = makeMesh(
        'bench_under_light_housing',
        makeRoundedBox(lightSpan + 0.03 * S, 0.016 * S, 0.038 * S, 0.005 * S, 1, 2.5),
        matDarkMetal
    );
    lightHousing.position.set(0, subApronY - L.subApronH * 0.5 - 0.004 * S, 0);
    const lightStrip = markNamedPart(makeMesh(
        'bench_under_light_strip',
        makeRoundedBox(lightSpan, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    ));
    lightStrip.position.set(0, subApronY - L.subApronH * 0.5 - 0.012 * S, 0);
    animGroup.add(lightHousing, lightStrip);

    if (hasCushionPad) {
        const padW = L.benchW - 0.16 * S;
        const padD = L.benchD - 0.10 * S;
        const padCenterY = L.slabTopY + L.padThick * 0.5 - 0.006 * S;
        const cushionPad = markNamedPart(makeMesh(
            'bench_cushion_pad',
            makeRoundedBox(padW, L.padThick, padD, 0.011 * S, 3, 2.2),
            matPad
        ));
        cushionPad.position.set(0, padCenterY, 0);
        animGroup.add(cushionPad);

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.5));
        let strapIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const strap = makeMesh(`bench_pad_strap_${strapIdx++}`, strapGeo, matBronze);
                strap.position.set(sx * (padW * 0.44), L.slabTopY + 0.004 * S, sz * (padD * 0.5 - 0.002 * S));
                animGroup.add(strap);
            }
        }
        strapGeo.dispose();

        const tuftGeo = makeLatheProfile([[0, 0], [L.rTuft, 0], [L.rTuft * 0.82, 0.006 * S], [0, 0.009 * S]], 10);
        const tuftOffsets = [-padW * 0.30, 0, padW * 0.30];
        for (const [idx, tx] of tuftOffsets.entries()) {
            const tuft = makeMesh(`bench_pad_tuft_${idx + 1}`, tuftGeo, matBronze);
            tuft.position.set(tx, L.slabTopY + L.padThick - 0.008 * S, 0);
            animGroup.add(tuft);
        }
        tuftGeo.dispose();
    }

    if (hasBackrest) {
        const backW = L.benchW - 0.18 * S;
        const backTilt = -0.14;
        const backSlab = markNamedPart(makeMesh(
            'bench_back_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(backW, L.backH, L.backThick, 0.016 * S, 2, smooth)),
            matStone
        ));
        backSlab.position.set(0, L.backCenterY, L.backCenterZ);
        backSlab.rotation.x = backTilt;
        animGroup.add(backSlab);

        const backTopTrim = makeMesh(
            'bench_back_trim_top',
            bakeConvexEdgeHighlight(makeRoundedBox(backW - 0.06 * S, 0.016 * S, L.backThick - 0.012 * S, 0.005 * S, 1, 2.5)),
            matBronze
        );
        backTopTrim.position.set(
            0,
            L.backCenterY + Math.cos(backTilt) * (L.backH * 0.5 + 0.002 * S),
            L.backCenterZ + Math.sin(backTilt) * (L.backH * 0.5 + 0.002 * S)
        );
        backTopTrim.rotation.x = backTilt;
        animGroup.add(backTopTrim);

        const backRelief = makeMesh(
            'bench_back_relief',
            makeRecessedPanel(backW * 0.68, L.backH * 0.56, 0.022 * S, 0.022 * S, 0.010 * S, 0.005 * S),
            matStoneTrim
        );
        backRelief.rotation.set(-backTilt, Math.PI, 0);
        backRelief.position.set(0, L.backCenterY, L.backCenterZ - L.backThick * 0.5 - 0.005 * S);
        animGroup.add(backRelief);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * (L.pedOffsetX * 0.78);
            makeStrutBetween(
                `bench_back_strut_${tag}`,
                [bx, slabCenterY, -L.benchD * 0.42],
                [bx, L.backCenterY - 0.02 * S, L.backCenterZ + 0.01 * S],
                [0.022 * S, 0.018 * S],
                matDarkMetal,
                { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
            );
        }

        addAutoCollider(backSlab, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.seatOffsetX, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.seatOffsetX, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addAutoCollider(baseColliderTargets, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}