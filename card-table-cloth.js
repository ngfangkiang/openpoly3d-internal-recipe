// Asset: card_table_cloth | Pack: interior | OpenPoly3D V1.0 Recipe
// Parlor card table with pleated baize tablecloth, corner tassels, sliding card drawer, and tabletop game props.

export const meta = {
    id: 'card_table_cloth',
    name: 'Card Table Cloth',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['card_table', 'draped_tablecloth', 'openable_drawer', 'surface_placement'],
    sceneTags: ['card_table', 'tablecloth', 'parlor', 'salon', 'casino', 'interior', 'furniture', 'cloth', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_salon', options: ['emerald_salon', 'crimson_parlor', 'royal_velvet'] },
        tableSpan: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.28, step: 0.06 },
        clothDrapeStyle: { type: 'select', group: 'structure', default: 'tasseled_drape', options: ['tasseled_drape', 'trimmed_fitted', 'layered_runner'] },
        hasCardProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Salon Table',
            values: { colorway: 'emerald_salon', tableSpan: 1.08, clothDrapeStyle: 'tasseled_drape', hasCardProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Fitted Parlor',
            values: { colorway: 'crimson_parlor', tableSpan: 0.92, clothDrapeStyle: 'trimmed_fitted', hasCardProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Royal Layered',
            values: { colorway: 'royal_velvet', tableSpan: 1.28, clothDrapeStyle: 'layered_runner', hasCardProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight High-Stakes',
            values: { colorway: 'emerald_salon', tableSpan: 1.14, clothDrapeStyle: 'tasseled_drape', hasCardProps: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Layered Salon',
            values: { colorway: 'crimson_parlor', tableSpan: 1.02, clothDrapeStyle: 'layered_runner', hasCardProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['parlor_card_chair', 'brass_banker_lamp', 'poker_chip_caddy', 'velvet_salon_sideboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_salon', 'crimson_parlor', 'royal_velvet'], 'emerald_salon');
    const tableSpan = clamp(options.tableSpan, 0.92, 1.28, 1.08);
    const clothDrapeStyle = pick(options.clothDrapeStyle, ['tasseled_drape', 'trimmed_fitted', 'layered_runner'], 'tasseled_drape');
    const hasCardProps = options.hasCardProps !== undefined ? Boolean(options.hasCardProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, tableSpan, clothDrapeStyle, hasCardProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_salon: {
            cloth: '#246A47', runner: '#1B4D35', wood: '#6E4526', braid: '#E0B95B',
            brass: '#D4A24C', chipA: '#C93B4B', chipB: '#2F6FD6', glow: '#FF9E2C'
        },
        crimson_parlor: {
            cloth: '#8F2634', runner: '#5E1824', wood: '#5A3620', braid: '#E8C670',
            brass: '#CFA049', chipA: '#2E6F40', chipB: '#E2C285', glow: '#FFB347'
        },
        royal_velvet: {
            cloth: '#264682', runner: '#1A305C', wood: '#4D3322', braid: '#DFB960',
            brass: '#D8AD58', chipA: '#C93B4B', chipB: '#FFF6E5', glow: '#FFD27D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_salon;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const L = strictLayout({
        S,
        tableW: tableSpan * S,
        tableD: tableSpan * S,
        tableH: 0.75 * S,
        topThick: 0.044 * S,
        clothThick: 0.014 * S,
        apronH: 0.115 * S,
        legH: 0.695 * S,
        legInset: 0.095 * S,
        drapeDrop: (clothDrapeStyle === 'trimmed_fitted' ? 0.135 : 0.275) * S,
        valanceDrop: 0.036 * S,
        drawerW: Math.min(0.42 * S, tableSpan * 0.42 * S),
        drawerH: 0.086 * S,
        drawerD: tableSpan * 0.46 * S,
        drawerStroke: 0.25 * S,
        rChip: 0.022 * S,
        rCoaster: 0.046 * S,
        rTassel: 0.022 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_table_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRunner = makeMat('mat_cloth_runner', 'primary_surface', {
        color: pal.runner, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBraid = makeMat('mat_cloth_braid', 'secondary_trim', {
        color: pal.braid, roughness: 0.54, metalness: 0.18
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCard = makeMat('mat_card_stock', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.42, metalness: 0.02
    });
    const matChipA = makeMat('mat_chip_a', 'secondary_trim', {
        color: pal.chipA, roughness: 0.46, metalness: 0.04
    });
    const matChipB = makeMat('mat_chip_b', 'secondary_trim', {
        color: pal.chipB, roughness: 0.46, metalness: 0.04
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#FFF2DC', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matDecalTop = makeCanvasDecal('mat_cloth_felt_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.065;
        ctx.strokeStyle = '#E6C36A';
        ctx.lineWidth = w * 0.012;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.lineWidth = w * 0.005;
        ctx.strokeRect(pad * 1.45, pad * 1.45, w - pad * 2.9, h - pad * 2.9);

        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.19, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E6C36A';
        ctx.font = `bold ${Math.round(w * 0.07)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const cOff = w * 0.16;
        ctx.fillText('\u2660', cOff, cOff, w * 0.12);
        ctx.fillText('\u2665', w - cOff, cOff, w * 0.12);
        ctx.fillText('\u2663', cOff, h - cOff, w * 0.12);
        ctx.fillText('\u2666', w - cOff, h - cOff, w * 0.12);
    }, { size: 512, roughness: 0.72, metalness: 0.16 });

    const matDecalCardFace = makeCanvasDecal('mat_card_ace_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D9C8AA';
        ctx.lineWidth = w * 0.03;
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
        ctx.fillStyle = '#1E242B';
        ctx.font = `bold ${Math.round(w * 0.22)}px Georgia, serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('A', w * 0.11, h * 0.08, w * 0.28);
        ctx.font = `bold ${Math.round(w * 0.44)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('\u2660', w * 0.5, h * 0.54, w * 0.55);
    }, { width: 256, height: 356, roughness: 0.40, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_salon;
        if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
        if (matByName.mat_cloth_runner) matByName.mat_cloth_runner.color.set(p.runner);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_cloth_braid) matByName.mat_cloth_braid.color.set(p.braid);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_chip_a) matByName.mat_chip_a.color.set(p.chipA);
        if (matByName.mat_chip_b) matByName.mat_chip_b.color.set(p.chipB);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_candle_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_candle_glow, p.glow, 1.55);
        }
    });

    // 1. Structural Wood Frame, Molded Aprons & Turned Legs
    const woodTopY = L.tableH - L.clothThick - L.topThick * 0.5;
    const woodTop = markNamedPart(makeMesh(
        'table_wood_core',
        makeRoundedBox(L.tableW - 0.012 * S, L.topThick, L.tableD - 0.012 * S, 0.014 * S, 2, smoothVal),
        matWood
    ));
    woodTop.position.set(0, woodTopY, 0);
    animGroup.add(woodTop);

    const apronY = woodTopY - L.topThick * 0.5 - L.apronH * 0.5 + 0.008 * S;
    const apronSpan = L.tableW - L.legInset * 2;

    const backApron = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(apronSpan, L.apronH, 0.032 * S, 0.020 * S, 0.012 * S, 0.005 * S),
        matWood
    ));
    backApron.rotation.y = Math.PI;
    backApron.position.set(0, apronY, -L.tableD * 0.5 + L.legInset);
    animGroup.add(backApron);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(apronSpan, L.apronH, 0.032 * S, 0.020 * S, 0.012 * S, 0.005 * S),
            matWood
        );
        sideApron.rotation.y = sgn * Math.PI * 0.5;
        sideApron.position.set(sgn * (L.tableW * 0.5 - L.legInset), apronY, 0);
        animGroup.add(sideApron);

        const cheekW = Math.max(0.08 * S, (apronSpan - L.drawerW - 0.024 * S) * 0.5);
        const frontCheek = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(cheekW, L.apronH, 0.032 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        frontCheek.position.set(sgn * (L.drawerW * 0.5 + 0.012 * S + cheekW * 0.5), apronY, L.tableD * 0.5 - L.legInset);
        animGroup.add(frontCheek);
    }

    const legGeo = makeLatheProfile([
        [0, 0],
        [0.017 * S, 0],
        [0.021 * S, 0.055 * S],
        [0.018 * S, 0.14 * S],
        [0.029 * S, 0.36 * S],
        [0.024 * S, 0.50 * S],
        [0.036 * S, 0.57 * S],
        [0.035 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.019 * S, 0],
        [0.023 * S, 0.062 * S],
        [0.019 * S, 0.066 * S],
        [0, 0.066 * S]
    ], 12);
    const legHalfX = L.tableW * 0.5 - L.legInset;
    const legHalfZ = L.tableD * 0.5 - L.legInset;
    const stretcherY = 0.19 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legHalfX;
            const lz = sz * legHalfZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween('table_stretcher_diag_a', [-legHalfX, stretcherY, -legHalfZ], [legHalfX, stretcherY, legHalfZ], 0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('table_stretcher_diag_b', [legHalfX, stretcherY, -legHalfZ], [-legHalfX, stretcherY, legHalfZ], 0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S });
    const hubGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.006 * S], [0.056 * S, 0.020 * S],
        [0.032 * S, 0.044 * S], [0.016 * S, 0.064 * S], [0, 0.072 * S]
    ], 14);
    const stretcherHub = makeMesh('table_stretcher_finial', hubGeo, matWood);
    stretcherHub.position.set(0, stretcherY - 0.016 * S, 0);
    const hubRing = makeMesh('table_stretcher_brass_ring', makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.050 * S, 0.010 * S], [0, 0.010 * S]
    ], 14), matBrass);
    hubRing.position.set(0, stretcherY - 0.008 * S, 0);
    animGroup.add(stretcherHub, hubRing);
    hubGeo.dispose();

    // 2. Hero Draped Card Table Cloth (Top Baize + Pleated Side Skirts + Corner Folds & Tassels)
    const clothW = L.tableW + 0.020 * S;
    const clothD = L.tableD + 0.020 * S;
    const clothTopY = L.tableH - L.clothThick * 0.5;
    const clothTop = markNamedPart(makeMesh(
        'cloth_top_surface',
        makeRoundedBox(clothW, L.clothThick, clothD, 0.007 * S, 2, 2.3),
        matCloth
    ));
    clothTop.position.set(0, clothTopY, 0);
    animGroup.add(clothTop);

    mountSurfaceDecal('cloth_gold_emblem_decal', clothTop, matDecalTop, [clothW * 0.90, clothD * 0.90], {
        face: '+y', surfaceOffset: 0.0045
    });

    const pipeThick = 0.010 * S;
    const pipeY = L.tableH - L.clothThick * 0.25;
    for (const sz of [-1, 1]) {
        const pipeZ = makeMesh(
            `cloth_edge_piping_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(clothW + 0.008 * S, pipeThick, pipeThick, 0.004 * S, 1, 2.5),
            matBraid
        );
        pipeZ.position.set(0, pipeY, sz * (clothD * 0.5 + 0.001 * S));
        animGroup.add(pipeZ);
    }
    for (const sx of [-1, 1]) {
        const pipeX = makeMesh(
            `cloth_edge_piping_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(pipeThick, pipeThick, clothD - 0.006 * S, 0.004 * S, 1, 2.5),
            matBraid
        );
        pipeX.position.set(sx * (clothW * 0.5 + 0.001 * S), pipeY, 0);
        animGroup.add(pipeX);
    }

    const drapeAnchorY = L.tableH - L.clothThick * 0.65;
    const pleatAmp = clothDrapeStyle === 'trimmed_fitted' ? 0.006 * S : 0.014 * S;
    const skirtSlopeZ = clothDrapeStyle === 'trimmed_fitted' ? 0.006 * S : 0.020 * S;
    const fullSkirtW = clothW - 0.055 * S;

    const sideSkirtGeo = makeSubdividedSheet(fullSkirtW, L.drapeDrop, 0.009 * S, {
        segX: 16, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
        slopeZ: skirtSlopeZ, pleatAmp, pleatCount: 5, centered: false
    });
    const hemTrimGeo = makeRoundedBox(fullSkirtW * 1.03, 0.013 * S, 0.014 * S, 0.004 * S, 1, 2.4);

    const skirtSpecs = [
        { tag: 'back', pos: [0, drapeAnchorY, -clothD * 0.5], rotY: Math.PI },
        { tag: 'left', pos: [clothW * 0.5, drapeAnchorY, 0], rotY: Math.PI * 0.5 },
        { tag: 'right', pos: [-clothW * 0.5, drapeAnchorY, 0], rotY: -Math.PI * 0.5 }
    ];
    for (const sk of skirtSpecs) {
        const skirt = markNamedPart(makeMesh(`cloth_drape_${sk.tag}`, sideSkirtGeo, matCloth));
        skirt.position.set(sk.pos[0], sk.pos[1], sk.pos[2]);
        skirt.rotation.y = sk.rotY;
        const hem = makeMesh(`cloth_hem_trim_${sk.tag}`, hemTrimGeo, matBraid);
        hem.position.set(0, -L.drapeDrop + 0.010 * S, skirtSlopeZ);
        skirt.add(hem);
        animGroup.add(skirt);
    }
    sideSkirtGeo.dispose();
    hemTrimGeo.dispose();

    // Front (+Z) skirt: short valance above drawer bay + flanking pleated side panels so drawer slides unobstructed
    const frontValance = markNamedPart(makeMesh(
        'cloth_drape_front_valance',
        makeSubdividedSheet(fullSkirtW, L.valanceDrop, 0.009 * S, {
            segX: 14, segY: 3, slopeZ: 0.005 * S, pleatAmp: 0.004 * S, pleatCount: 6, centered: false
        }),
        matCloth
    ));
    frontValance.position.set(0, drapeAnchorY, clothD * 0.5);
    const frontValanceTrim = makeMesh(
        'cloth_front_valance_trim',
        makeRoundedBox(fullSkirtW * 0.99, 0.011 * S, 0.013 * S, 0.004 * S, 1, 2.4),
        matBraid
    );
    frontValanceTrim.position.set(0, -L.valanceDrop + 0.008 * S, 0.005 * S);
    frontValance.add(frontValanceTrim);
    animGroup.add(frontValance);

    const flankW = Math.max(0.11 * S, (fullSkirtW - L.drawerW - 0.06 * S) * 0.5);
    const flankGeo = makeSubdividedSheet(flankW, L.drapeDrop, 0.009 * S, {
        segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.06,
        slopeZ: skirtSlopeZ, pleatAmp: pleatAmp * 0.85, pleatCount: 2, centered: false
    });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const flank = makeMesh(`cloth_drape_front_flank_${tag}`, flankGeo, matCloth);
        flank.position.set(sx * (L.drawerW * 0.5 + 0.032 * S + flankW * 0.5), drapeAnchorY, clothD * 0.5);
        const fTrim = makeMesh(`cloth_front_flank_trim_${tag}`, makeRoundedBox(flankW * 1.04, 0.013 * S, 0.014 * S, 0.004 * S, 1, 2.4), matBraid);
        fTrim.position.set(0, -L.drapeDrop + 0.010 * S, skirtSlopeZ);
        flank.add(fTrim);
        animGroup.add(flank);
    }
    flankGeo.dispose();

    // 4 Corner Waterfall Folds + Sculpted Gold Tassels
    const cornerDrop = L.drapeDrop + (clothDrapeStyle === 'trimmed_fitted' ? 0.025 * S : 0.075 * S);
    const cornerGeo = makeSubdividedSheet(0.125 * S, cornerDrop, 0.010 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 0.42,
        slopeZ: skirtSlopeZ * 1.35, wrapCurvX: 1.6 / S, pleatAmp: pleatAmp * 0.7, pleatCount: 2, centered: false
    });
    const tasselGeo = makeLatheProfile([
        [0, 0],
        [L.rTassel, 0.006 * S],
        [L.rTassel * 0.78, 0.048 * S],
        [L.rTassel * 0.42, 0.058 * S],
        [L.rTassel * 0.58, 0.074 * S],
        [L.rTassel * 0.22, 0.088 * S],
        [0, 0.094 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerFold = markNamedPart(makeMesh(`cloth_corner_fold_${tag}`, cornerGeo, matCloth));
            cornerFold.position.set(sx * (clothW * 0.5 - 0.016 * S), drapeAnchorY, sz * (clothD * 0.5 - 0.016 * S));
            cornerFold.rotation.y = Math.atan2(sx, sz);
            animGroup.add(cornerFold);

            if (clothDrapeStyle !== 'trimmed_fitted') {
                const tassel = makeMesh(`cloth_corner_tassel_${tag}`, tasselGeo, matBraid);
                tassel.position.set(0, -cornerDrop - 0.068 * S, skirtSlopeZ * 1.32);
                cornerFold.add(tassel);
            }
        }
    }
    cornerGeo.dispose();

    // Optional Layered Diamond Overlay Runner (clothDrapeStyle === 'layered_runner')
    if (clothDrapeStyle === 'layered_runner') {
        const diagSide = L.tableW * 0.68;
        const runnerTop = markNamedPart(makeMesh(
            'cloth_diamond_runner_top',
            makeRoundedBox(diagSide, 0.008 * S, diagSide, 0.004 * S, 1, 2.4),
            matRunner
        ));
        runnerTop.position.set(0, L.tableH + 0.0045 * S, 0);
        runnerTop.rotation.y = Math.PI * 0.25;
        animGroup.add(runnerTop);

        const tipW = 0.24 * S;
        const tipDrop = 0.16 * S;
        const tipPts = [[-tipW * 0.5, 0], [tipW * 0.5, 0], [0, -tipDrop]];
        const tipGeo = makeBeveledExtrude(tipPts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.012 * S });
        const cardinalTips = [
            { tag: 'back', pos: [0, drapeAnchorY + 0.006 * S, -clothD * 0.5 - 0.012 * S], rotY: Math.PI, hasTassel: true },
            { tag: 'left', pos: [clothW * 0.5 + 0.012 * S, drapeAnchorY + 0.006 * S, 0], rotY: Math.PI * 0.5, hasTassel: true },
            { tag: 'right', pos: [-clothW * 0.5 - 0.012 * S, drapeAnchorY + 0.006 * S, 0], rotY: -Math.PI * 0.5, hasTassel: true }
        ];
        for (const ct of cardinalTips) {
            const tip = makeMesh(`cloth_runner_flap_${ct.tag}`, tipGeo, matRunner);
            tip.position.set(ct.pos[0], ct.pos[1], ct.pos[2]);
            tip.rotation.y = ct.rotY;
            tip.rotation.x = -0.09;
            animGroup.add(tip);
            if (ct.hasTassel) {
                const miniTassel = makeMesh(`cloth_runner_tassel_${ct.tag}`, tasselGeo, matBraid);
                miniTassel.scale.set(0.72, 0.72, 0.72);
                miniTassel.position.set(0, -tipDrop - 0.052 * S, 0.004 * S);
                tip.add(miniTassel);
            }
        }
        tipGeo.dispose();
    }
    tasselGeo.dispose();

    // 3. Articulated Sliding Card & Chip Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cards_pivot', animGroup, [0, apronY, L.tableD * 0.5 - L.legInset + 0.012 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cards_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'drawer_cards_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh(
        'drawer_cards_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matWood
    );
    drawerFace.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'drawer_cards_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // Interior tucked deck & spare chips inside drawer
    const spareDeck = makeMesh('drawer_spare_deck', makeRoundedBox(0.068 * S, 0.024 * S, 0.094 * S, 0.004 * S, 1, 2.5), matCard);
    spareDeck.position.set(-L.drawerW * 0.22, -L.drawerH * 0.22, -L.drawerD * 0.36);
    spareDeck.rotation.y = 0.08;
    const spareChipGeo = makeLatheProfile([[0, 0], [L.rChip, 0], [L.rChip, 0.036 * S], [0, 0.036 * S]], 12);
    const spareChips = makeMesh('drawer_spare_chips', spareChipGeo, matChipA);
    spareChips.position.set(L.drawerW * 0.18, -L.drawerH * 0.36, -L.drawerD * 0.34);
    drawerOff.add(spareDeck, spareChips);
    spareChipGeo.dispose();

    // 4. Tabletop Card-Game Props & Asymmetric Parlor Candle Lamp (hasCardProps)
    const surfaceTopY = L.tableH + (clothDrapeStyle === 'layered_runner' ? 0.009 * S : 0.001 * S);

    if (hasCardProps) {
        const coasterGeo = makeLatheProfile([
            [0, 0], [L.rCoaster, 0], [L.rCoaster, 0.009 * S],
            [L.rCoaster * 0.84, 0.009 * S], [L.rCoaster * 0.82, 0.004 * S], [0, 0.004 * S]
        ], 14);
        for (const [cx, cz, tag] of [
            [L.tableW * 0.34, L.tableD * 0.32, 'rf'],
            [-L.tableW * 0.34, L.tableD * 0.32, 'lf'],
            [L.tableW * 0.34, -L.tableD * 0.32, 'rb']
        ]) {
            const coaster = makeMesh(`table_brass_coaster_${tag}`, coasterGeo, matBrass);
            coaster.position.set(cx, surfaceTopY, cz);
            animGroup.add(coaster);
        }
        coasterGeo.dispose();

        // Center draw deck + fanned hero playing cards
        const deckW = 0.066 * S, deckH = 0.026 * S, deckD = 0.094 * S;
        const drawDeck = markNamedPart(makeMesh(
            'table_draw_deck',
            makeRoundedBox(deckW, deckH, deckD, 0.004 * S, 1, 2.5),
            matCard
        ));
        drawDeck.position.set(-0.08 * S, surfaceTopY + deckH * 0.5, -0.02 * S);
        drawDeck.rotation.y = 0.18 + (rand() - 0.5) * 0.06;
        animGroup.add(drawDeck);

        const singleCardGeo = makeRoundedBox(deckW, 0.004 * S, deckD, 0.0015 * S, 1, 2.5);
        const cardPositions = [
            { name: 'table_hero_card_1', x: 0.06 * S, z: 0.06 * S, rotY: -0.28, yOff: 0.002 * S },
            { name: 'table_hero_card_2', x: 0.12 * S, z: 0.03 * S, rotY: 0.14, yOff: 0.008 * S },
            { name: 'table_hero_card_3', x: -0.02 * S, z: 0.24 * S, rotY: 0.06, yOff: 0.002 * S },
            { name: 'table_hero_card_4', x: 0.04 * S, z: 0.25 * S, rotY: -0.16, yOff: 0.008 * S }
        ];
        for (const cp of cardPositions) {
            const cardMesh = makeMesh(cp.name, singleCardGeo, matCard);
            cardMesh.position.set(cp.x, surfaceTopY + cp.yOff, cp.z);
            cardMesh.rotation.y = cp.rotY;
            mountSurfaceDecal(`${cp.name}_face`, cardMesh, matDecalCardFace, [deckW * 0.90, deckD * 0.90], {
                face: '+y', surfaceOffset: 0.0025
            });
            animGroup.add(cardMesh);
        }
        singleCardGeo.dispose();

        // Multi-tiered poker chip stacks
        const chipStackSpecs = [
            { tag: 'red_tall', x: 0.22 * S, z: -0.06 * S, h: 0.052 * S, mat: matChipA },
            { tag: 'blue_mid', x: 0.27 * S, z: -0.02 * S, h: 0.036 * S, mat: matChipB },
            { tag: 'red_low', x: 0.23 * S, z: 0.01 * S, h: 0.022 * S, mat: matChipA },
            { tag: 'pot_center', x: -0.18 * S, z: 0.14 * S, h: 0.030 * S, mat: matChipB }
        ];
        for (const cs of chipStackSpecs) {
            const sGeo = makeLatheProfile([
                [0, 0], [L.rChip, 0], [L.rChip * 1.02, cs.h * 0.5], [L.rChip, cs.h], [0, cs.h]
            ], 12);
            const stack = makeMesh(`table_chip_stack_${cs.tag}`, sGeo, cs.mat);
            stack.position.set(cs.x, surfaceTopY, cs.z);
            const capRing = makeMesh(
                `table_chip_rim_${cs.tag}`,
                makeLatheProfile([[0, 0], [L.rChip * 0.65, 0], [L.rChip * 0.65, 0.004 * S], [0, 0.004 * S]], 10),
                matBrass
            );
            capRing.position.set(0, cs.h, 0);
            stack.add(capRing);
            animGroup.add(stack);
            sGeo.dispose();
        }

        // Asymmetric Hero Accent: Brass Parlor Hurricane Candle Lamp
        const lampX = -L.tableW * 0.28;
        const lampZ = -L.tableD * 0.26;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.066 * S, 0.012 * S],
            [0.036 * S, 0.024 * S], [0.022 * S, 0.052 * S],
            [0.044 * S, 0.062 * S], [0, 0.062 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('table_candle_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, surfaceTopY, lampZ);
        const candleWax = makeMesh(
            'table_candle_wax',
            makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, 0.068 * S], [0, 0.070 * S]], 10),
            matCard
        );
        candleWax.position.set(lampX, surfaceTopY + 0.058 * S, lampZ);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.012 * S], [0.007 * S, 0.032 * S], [0, 0.044 * S]
        ], 8);
        const flame = makeMesh('table_candle_flame', flameGeo, matGlow, false);
        flame.position.set(lampX, surfaceTopY + 0.125 * S, lampZ);
        const chimneyGeo = makeLatheProfile([
            [0.036 * S, 0], [0.052 * S, 0.065 * S], [0.044 * S, 0.145 * S],
            [0.040 * S, 0.145 * S], [0.048 * S, 0.065 * S], [0.032 * S, 0]
        ], 14);
        const chimney = makeMesh('table_candle_glass_chimney', chimneyGeo, matGlass, false);
        chimney.position.set(lampX, surfaceTopY + 0.058 * S, lampZ);
        animGroup.add(lampBase, candleWax, flame, chimney);
        lampBaseGeo.dispose();
        flameGeo.dispose();
        chimneyGeo.dispose();
    }

    // 5. Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, surfaceTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.20, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.34, surfaceTopY + 0.005 * S, L.tableD * 0.32], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_card_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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