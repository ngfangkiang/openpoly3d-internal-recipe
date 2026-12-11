// Asset: museum_gallery_bench | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator museum gallery bench with tufted leather/velvet cushions, wainscoted plinth, turned legs, optional double-sided backrest & brass plaque.

export const meta = {
    id: 'museum_gallery_bench',
    name: 'Museum Gallery Bench',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gallery_seating', 'double_sided_bench', 'surface_placement'],
    sceneTags: ['bench', 'museum', 'gallery', 'furniture', 'seating', 'leather', 'mahogany', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_burgundy', options: ['mahogany_burgundy', 'walnut_emerald', 'marble_cognac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.70, min: 1.30, max: 2.10, step: 0.10 },
        hasCenterBackrest: { type: 'boolean', group: 'structure', default: true },
        hasGalleryPlaque: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Burgundy Bench', values: { colorway: 'mahogany_burgundy', accentColor: '', widthSpan: 1.70, hasCenterBackrest: true, hasGalleryPlaque: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Marble Bench', values: { colorway: 'marble_cognac', accentColor: '', widthSpan: 1.30, hasCenterBackrest: false, hasGalleryPlaque: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Gallery', values: { colorway: 'walnut_emerald', accentColor: '', widthSpan: 2.10, hasCenterBackrest: true, hasGalleryPlaque: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gallery', values: { colorway: 'mahogany_burgundy', accentColor: '#FF9E2C', widthSpan: 1.70, hasCenterBackrest: true, hasGalleryPlaque: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Curator Bench', values: { colorway: 'walnut_emerald', accentColor: '#D4A24C', widthSpan: 1.90, hasCenterBackrest: false, hasGalleryPlaque: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_glass_vitrine', 'museum_velvet_stanchion', 'museum_sculpture_plinth', 'museum_info_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_burgundy', 'walnut_emerald', 'marble_cognac'], 'mahogany_burgundy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.10, 1.70);
    const hasCenterBackrest = options.hasCenterBackrest !== undefined ? Boolean(options.hasCenterBackrest) : true;
    const hasGalleryPlaque = options.hasGalleryPlaque !== undefined ? Boolean(options.hasGalleryPlaque) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCenterBackrest, hasGalleryPlaque, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_burgundy: {
            wood: '#5E3222', upholstery: '#6E222E', trim: '#3D2218',
            brass: '#D4A24C', glow: '#FFAD42', plaqueBg: '#2A1B14', bookCover: '#283B52'
        },
        walnut_emerald: {
            wood: '#6B462B', upholstery: '#215442', trim: '#422B1A',
            brass: '#CFA052', glow: '#FFD07A', plaqueBg: '#1D2924', bookCover: '#5C2C2C'
        },
        marble_cognac: {
            wood: '#D7D2C8', upholstery: '#9E5830', trim: '#9A9389',
            brass: '#C8A45C', glow: '#FFF0B8', plaqueBg: '#2C2A28', bookCover: '#324840'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_burgundy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchD = 0.64 * S;
    const seatY = 0.45 * S;
    const cushionH = 0.105 * S;
    const apronH = 0.135 * S;
    const legH = seatY - cushionH - apronH + 0.025 * S;
    const cushionCount = widthSpan >= 1.85 ? 4 : 3;

    const L = strictLayout({
        S,
        benchW,
        benchD,
        seatY,
        cushionH,
        apronH,
        legH,
        apronTopY: seatY - cushionH + 0.012 * S,
        apronBotY: seatY - cushionH - apronH + 0.012 * S,
        apronW: benchW - 0.06 * S,
        apronD: benchD - 0.06 * S,
        legInsetX: benchW * 0.5 - 0.12 * S,
        legInsetZ: benchD * 0.5 - 0.11 * S,
        stretcherY: 0.11 * S,
        cushionCount,
        plaqueW: 0.28 * S,
        plaqueH: 0.072 * S,
        backrestTopY: seatY + 0.25 * S,
        backrestW: benchW * 0.68,
        backrestH: 0.125 * S,
        backrestD: 0.115 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const isStoneBase = colorway === 'marble_cognac';
    const matWood = makeMat('mat_bench_wood', isStoneBase ? 'stone_mineral' : 'wood_natural', {
        color: pal.wood, roughness: isStoneBase ? 0.52 : 0.68, metalness: 0.03,
        microKind: isStoneBase ? 'stone' : 'wood'
    });
    const matUpholstery = makeMat('mat_bench_upholstery', 'cloth_accent', {
        color: pal.upholstery, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matTrim = makeMat('mat_bench_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.06, microKind: isStoneBase ? 'stone' : 'wood'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.012);
        ctx.strokeRect(w * 0.03, h * 0.08, w * 0.94, h * 0.84);
        ctx.fillStyle = '#F2D388';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.fillText('GALLERY IV · FINE ARTS', w * 0.5, h * 0.38, w * 0.84);
        ctx.fillStyle = '#C9B28A';
        ctx.font = `${Math.round(h * 0.20)}px Georgia, serif`;
        ctx.fillText('COLLECTION PERMANENT', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    const matCatalogDecal = makeCanvasDecal('mat_bench_catalog_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bookCover;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E8D5B5';
        ctx.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.34);
        ctx.fillStyle = '#8A3B3B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.39, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F2D388';
        ctx.textAlign = 'center';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('EXHIBITION', w * 0.5, h * 0.70, w * 0.76);
        ctx.font = '18px Georgia, serif';
        ctx.fillText('GUIDEBOOK', w * 0.5, h * 0.82, w * 0.76);
    }, { width: 256, height: 320, roughness: 0.62, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_burgundy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_upholstery) matByName.mat_bench_upholstery.color.set(p.upholstery);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.12);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('bench_base_group');
    animGroup.add(baseGroup);

    // 1. Turned architectural legs + brass ferrules + upper collars + continuous H-stretcher
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.024 * S, 0.045 * S],
        [0.032 * S, L.legH * 0.45],
        [0.036 * S, L.legH * 0.78],
        [0.042 * S, L.legH],
        [0, L.legH]
    ], 14);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.026 * S, 0.052 * S],
        [0.022 * S, 0.058 * S],
        [0, 0.058 * S]
    ], 14);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.046 * S, 0.022 * S],
        [0.042 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 14);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legInsetX;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${sTag}_${zTag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`bench_ferrule_${sTag}_${zTag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const col = makeMesh(`bench_leg_collar_${sTag}_${zTag}`, collarGeo, matBrass);
            col.position.set(lx, L.apronBotY - 0.024 * S, lz);
            baseGroup.add(leg, fer, col);
        }
        makeStrutBetween(
            `bench_side_stretcher_${sTag}`,
            [lx, L.stretcherY, -L.legInsetZ],
            [lx, L.stretcherY, L.legInsetZ],
            0.018 * S, matWood, { parent: baseGroup, embed: 0.018 * S }
        );
        const midRing = makeMesh(`bench_stretcher_ring_${sTag}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.048 * S, 0.008 * S, 2, 2.4), matBrass);
        midRing.position.set(lx, L.stretcherY, 0);
        baseGroup.add(midRing);
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    // Continuous central tie-stretcher with decorative brass centerpiece
    makeStrutBetween(
        'bench_center_stretcher',
        [-L.legInsetX, L.stretcherY, 0],
        [L.legInsetX, L.stretcherY, 0],
        0.020 * S, matWood, { parent: baseGroup, embed: 0.022 * S }
    );
    const centerBoss = makeMesh('bench_stretcher_boss', makeRoundedBox(0.14 * S, 0.046 * S, 0.048 * S, 0.010 * S, 2, 2.4), matBrass);
    centerBoss.position.set(0, L.stretcherY, 0);
    baseGroup.add(centerBoss);

    // 2. Wainscoted apron plinth (front +Z, rear -Z, left +X, right -X recessed panels)
    const apronCenterY = (L.apronTopY + L.apronBotY) * 0.5;
    const panelThick = 0.036 * S;
    const apronCore = markNamedPart(makeMesh(
        'bench_apron_core',
        makeRoundedBox(L.apronW - 0.04 * S, L.apronH - 0.016 * S, L.apronD - 0.04 * S, 0.010 * S, 2, 2.4),
        matTrim
    ));
    apronCore.position.set(0, apronCenterY, 0);
    baseGroup.add(apronCore);

    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(L.apronW, L.apronH, panelThick, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    apronFront.position.set(0, apronCenterY, L.apronD * 0.5 - panelThick * 0.5);

    const apronBack = markNamedPart(makeMesh(
        'bench_apron_back',
        makeRecessedPanel(L.apronW, L.apronH, panelThick, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, apronCenterY, -(L.apronD * 0.5 - panelThick * 0.5));

    const sidePanelD = L.apronD - panelThick * 2 - 0.008 * S;
    const apronLeft = markNamedPart(makeMesh(
        'bench_apron_left',
        makeRecessedPanel(panelThick, L.apronH, sidePanelD, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' }),
        matWood
    ));
    apronLeft.position.set(L.apronW * 0.5 - panelThick * 0.5, apronCenterY, 0);

    const apronRight = markNamedPart(makeMesh(
        'bench_apron_right',
        makeRecessedPanel(panelThick, L.apronH, sidePanelD, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '-x' }),
        matWood
    ));
    apronRight.position.set(-(L.apronW * 0.5 - panelThick * 0.5), apronCenterY, 0);
    baseGroup.add(apronFront, apronBack, apronLeft, apronRight);

    // Upper seat sub-deck & lower brass cove molding (stepped >= 0.008*S to prevent coplanar z-fighting)
    const upperDeck = makeMesh(
        'bench_seat_subdeck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.018 * S, 0.026 * S, L.benchD - 0.018 * S, 0.009 * S, 2, 2.5)),
        matTrim
    );
    upperDeck.position.set(0, L.apronTopY + 0.004 * S, 0);

    const brassTopBand = makeMesh(
        'bench_brass_top_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.apronW + 0.018 * S, 0.014 * S, L.apronD + 0.018 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    brassTopBand.position.set(0, L.apronTopY - 0.014 * S, 0);

    const brassBotBand = makeMesh(
        'bench_brass_bot_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.apronW + 0.016 * S, 0.014 * S, L.apronD + 0.016 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    brassBotBand.position.set(0, L.apronBotY + 0.008 * S, 0);
    baseGroup.add(upperDeck, brassTopBand, brassBotBand);

    // Localized museum under-plinth LED cove light strips (front & back, < 4% surface area)
    for (const sz of [-1, 1]) {
        const coveStrip = makeMesh(
            `bench_cove_led_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.apronW * 0.72, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        );
        coveStrip.position.set(0, L.apronBotY - 0.006 * S, sz * (L.apronD * 0.5 - 0.042 * S));
        baseGroup.add(coveStrip);
    }

    // 3. Sculpted multi-channel tufted leather/velvet seat cushions + recessed brass buttons
    const cushionGap = 0.012 * S;
    const totalPadW = L.benchW - 0.02 * S;
    const singleCushW = (totalPadW - cushionGap * (L.cushionCount - 1)) / L.cushionCount;
    const cushCenterY = L.seatY - L.cushionH * 0.5 + 0.006 * S;
    const btnGeo = makeLatheProfile([
        [0, 0],
        [0.015 * S, 0],
        [0.016 * S, 0.007 * S],
        [0.011 * S, 0.011 * S],
        [0, 0.012 * S]
    ], 10);

    for (let i = 0; i < L.cushionCount; i++) {
        const cx = -totalPadW * 0.5 + singleCushW * 0.5 + i * (singleCushW + cushionGap);
        const cush = markNamedPart(makeMesh(
            `bench_cushion_${i + 1}`,
            makeRoundedBox(singleCushW, L.cushionH, L.benchD, 0.036 * S, 3, 2.2),
            matUpholstery
        ));
        cush.position.set(cx, cushCenterY, 0);
        baseGroup.add(cush);

        for (const sz of [-1, 1]) {
            const btn = makeMesh(`bench_tuft_btn_${i + 1}_${sz > 0 ? 'f' : 'b'}`, btnGeo, matBrass);
            btn.position.set(cx, L.seatY - 0.002 * S, sz * (L.benchD * 0.22));
            baseGroup.add(btn);
        }
    }

    // End bolster brass piping rails (left & right cushion ends)
    for (const sx of [-1, 1]) {
        const endWelt = makeMesh(
            `bench_end_welt_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.014 * S, 0.018 * S, L.benchD - 0.06 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        endWelt.position.set(sx * (totalPadW * 0.5 + 0.002 * S), L.apronTopY + 0.022 * S, 0);
        baseGroup.add(endWelt);
    }

    // 4. Optional double-sided center backrest bolster (structure knob: hasCenterBackrest)
    let backrestGroup = null;
    if (hasCenterBackrest) {
        backrestGroup = makeGroup('bench_backrest_group');
        animGroup.add(backrestGroup);

        const postOffsetX = L.backrestW * 0.36;
        const postBotY = L.seatY - 0.025 * S;
        const postTopY = L.backrestTopY - L.backrestH * 0.45;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * postOffsetX;
            const flange = makeMesh(
                `bench_back_flange_${tag}`,
                makeRoundedBox(0.072 * S, 0.024 * S, 0.072 * S, 0.008 * S, 2, 2.4),
                matBrass
            );
            flange.position.set(px, L.seatY + 0.004 * S, 0);
            backrestGroup.add(flange);

            const stanchionGeo = makeTaperedTube([
                [px, postBotY, 0],
                [px, postBotY + 0.09 * S, 0],
                [px * 0.96, postTopY, 0]
            ], [0.020 * S, 0.018 * S, 0.016 * S], 10, 10);
            const stanchion = markNamedPart(makeMesh(`bench_back_stanchion_${tag}`, stanchionGeo, matBrass));
            backrestGroup.add(stanchion);
        }

        const backCushion = markNamedPart(makeMesh(
            'bench_backrest_cushion',
            makeRoundedBox(L.backrestW, L.backrestH, L.backrestD, 0.040 * S, 3, 2.2),
            matUpholstery
        ));
        backCushion.position.set(0, L.backrestTopY - L.backrestH * 0.5, 0);

        const backCrestRail = makeMesh(
            'bench_backrest_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(L.backrestW + 0.024 * S, 0.022 * S, 0.036 * S, 0.008 * S, 2, 2.5)),
            matBrass
        );
        backCrestRail.position.set(0, L.backrestTopY + 0.004 * S, 0);
        backrestGroup.add(backCushion, backCrestRail);

        for (const bx of [-L.backrestW * 0.28, 0, L.backrestW * 0.28]) {
            for (const sz of [-1, 1]) {
                const bBtn = makeMesh(`bench_back_btn_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}_${sz > 0 ? 'f' : 'b'}`, btnGeo, matBrass);
                bBtn.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                bBtn.position.set(bx, L.backrestTopY - L.backrestH * 0.5, sz * (L.backrestD * 0.5 - 0.003 * S));
                backrestGroup.add(bBtn);
            }
        }
    }
    btnGeo.dispose();

    // 5. Optional brass museum plaque, corner kick-plates & exhibition catalog (structure knob: hasGalleryPlaque)
    if (hasGalleryPlaque) {
        const plaqueFrame = markNamedPart(makeMesh(
            'bench_gallery_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.016 * S, 0.005 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], baseGroup);
        mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Corner brass protective brackets on all 4 apron corners
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cornerPlate = makeMesh(
                    `bench_corner_plate_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.apronH - 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5)),
                    matBrass
                );
                cornerPlate.position.set(sx * (L.apronW * 0.5 - 0.010 * S), apronCenterY, sz * (L.apronD * 0.5 - 0.010 * S));
                baseGroup.add(cornerPlate);
            }
        }

        // Subtle asymmetric focal accent: exhibition guidebook resting on the far-right end of the bench
        const catalogBook = markNamedPart(makeMesh(
            'bench_exhibition_catalog',
            makeRoundedBox(0.18 * S, 0.018 * S, 0.23 * S, 0.005 * S, 2, 2.5),
            matTrim
        ));
        const tiltYaw = -0.14 + (rand() - 0.5) * 0.08;
        catalogBook.rotation.y = tiltYaw;
        catalogBook.position.set(-L.benchW * 0.39, L.seatY + 0.005 * S, 0.14 * S);
        baseGroup.add(catalogBook);
        mountSurfaceDecal('bench_catalog_decal', catalogBook, matCatalogDecal, [0.16 * S, 0.205 * S], {
            face: '+y', surfaceOffset: 0.0045
        });
    }

    // Standard ergonomic seating & surface sockets
    addSocket('seat_point', animGroup, [0, L.seatY, 0.10 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.24, L.seatY, 0.10 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.24, L.seatY, 0.10 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('tabletop_center', animGroup, [0, L.seatY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical physics colliders
    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (backrestGroup) {
        addAutoCollider(backrestGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}