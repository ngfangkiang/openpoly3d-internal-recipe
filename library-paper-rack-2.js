// Asset: library_paper_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Floor-standing artisan wooden library periodical & newspaper rack with sliding archive drawer,
// slanted brass-rod display tiers, broadsheet canvas decals, and optional banker's header lamp.

export const meta = {
    id: 'library_paper_rack',
    name: 'Library Paper Rack',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['periodical_display', 'openable_drawer', 'reading_lamp', 'surface_placement'],
    sceneTags: ['library', 'paper_rack', 'newspaper', 'magazine', 'furniture', 'school_campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_sage', 'walnut_midnight'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.26, step: 0.12 },
        rackTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Mahogany Rack', values: { colorway: 'mahogany_brass', widthSpan: 0.96, rackTiers: 3, hasHeaderLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Stand', values: { colorway: 'oak_sage', widthSpan: 0.78, rackTiers: 2, hasHeaderLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Rack', values: { colorway: 'walnut_midnight', widthSpan: 1.26, rackTiers: 4, hasHeaderLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Reading Room', values: { colorway: 'mahogany_brass', widthSpan: 1.08, rackTiers: 3, hasHeaderLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Four-Tier Rack', values: { colorway: 'oak_sage', widthSpan: 0.96, rackTiers: 4, hasHeaderLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_table', 'library_book_cart', 'card_catalog_cabinet', 'brass_banker_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_sage', 'walnut_midnight'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.26, 0.96);
    const rackTiers = clampInt(options.rackTiers, 2, 4, 3);
    const hasHeaderLamp = options.hasHeaderLamp !== undefined ? Boolean(options.hasHeaderLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, rackTiers, hasHeaderLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#7A4328', woodDark: '#522B18', brass: '#D4A24C', iron: '#343A44',
            paper: '#F4ECDC', paperAlt: '#E9DFC9', coverA: '#B83D4B', coverB: '#2E6B5E',
            shade: '#1F6F50', glow: '#FFAD42'
        },
        oak_sage: {
            wood: '#B48450', woodDark: '#825B32', brass: '#C8A45D', iron: '#3E4750',
            paper: '#F7F1E3', paperAlt: '#ECE4D2', coverA: '#C86442', coverB: '#3A7463',
            shade: '#3B7D5C', glow: '#FFE28A'
        },
        walnut_midnight: {
            wood: '#5A3E2B', woodDark: '#3A2619', brass: '#D6B16A', iron: '#282E38',
            paper: '#EFE8D8', paperAlt: '#E2D8C4', coverA: '#2F5D8C', coverB: '#9E424F',
            shade: '#1D5268', glow: '#FFB85C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const footH = 0.085 * S;
    const baseH = 0.34 * S;
    const ledgeH = 0.036 * S;
    const baseTopY = footH + baseH;
    const ledgeTopY = baseTopY + ledgeH;
    const tierPitchY = 0.255 * S;
    const upperH = rackTiers * tierPitchY + 0.16 * S;
    const rackW = widthSpan * S;
    const rackD = 0.52 * S;
    const sideThick = 0.044 * S;
    const innerW = rackW - sideThick * 2;
    const halfDBot = rackD * 0.45;
    const halfDTop = 0.055 * S;
    const backCheekZ = -rackD * 0.44;
    const slantAngle = Math.atan2(halfDBot - halfDTop, upperH);

    const L = strictLayout({
        S, rackW, rackD, footH, baseH, ledgeH, baseTopY, ledgeTopY,
        tierPitchY, upperH, totalH: ledgeTopY + upperH,
        sideThick, innerW, halfDBot, halfDTop, backCheekZ, slantAngle,
        drawerW: innerW - 0.05 * S,
        drawerH: baseH - 0.085 * S,
        drawerD: rackD - 0.12 * S,
        drawerStroke: 0.28 * S,
        rLegTop: 0.030 * S, rLegBot: 0.018 * S,
        rRod: 0.0085 * S, rFinial: 0.015 * S, rLampArm: 0.0075 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matPaper = makeMat('mat_rack_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matPaperAlt = makeMat('mat_rack_paper_alt', 'primary_surface', {
        color: pal.paperAlt, roughness: 0.89, metalness: 0.0, microKind: 'cloth'
    });
    const matCoverA = makeMat('mat_rack_cover_a', 'cloth_accent', {
        color: pal.coverA, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matCoverB = makeMat('mat_rack_cover_b', 'cloth_accent', {
        color: pal.coverB, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matShade = makeMat('mat_rack_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });

    const decalPlaque = makeCanvasDecal('decal_rack_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2514';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B764';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PERIODICALS', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.48, transparent: false });

    const decalDrawerTag = makeCanvasDecal('decal_drawer_tag', (ctx, w, h) => {
        ctx.fillStyle = '#F5ECD8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4B28';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#332215';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVES', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.82, metalness: 0.02, transparent: false });

    const decalBroadsheetA = makeCanvasDecal('decal_broadsheet_a', (ctx, w, h) => {
        ctx.fillStyle = '#F4ECDC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23201E';
        ctx.fillRect(24, 24, w - 48, 8);
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('DAILY CHRONICLE', w * 0.5, 76, w - 56);
        ctx.fillRect(24, 92, w - 48, 4);
        ctx.fillStyle = '#8C3B3B';
        ctx.fillRect(28, 114, w * 0.44, 130);
        ctx.fillStyle = '#4A433B';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(w * 0.52, 118 + i * 22, w * 0.42, 10);
        }
        for (let c = 0; c < 3; c++) {
            const cx = 28 + c * ((w - 72) / 3 + 8);
            const cw = (w - 72) / 3;
            for (let r = 0; r < 9; r++) {
                ctx.fillRect(cx, 266 + r * 24, cw, 11);
            }
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: false });

    const decalBroadsheetB = makeCanvasDecal('decal_broadsheet_b', (ctx, w, h) => {
        ctx.fillStyle = '#EAE0CC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E3C4C';
        ctx.fillRect(20, 20, w - 40, 74);
        ctx.fillStyle = '#F8F2E4';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CIVIC GAZETTE', w * 0.5, 68, w - 56);
        ctx.fillStyle = '#2D2A26';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('SCIENCE & DESIGN', w * 0.5, 134, w - 56);
        ctx.fillStyle = '#3B6E5C';
        ctx.fillRect(32, 156, w - 64, 156);
        ctx.fillStyle = '#524B42';
        for (let r = 0; r < 6; r++) {
            ctx.fillRect(32, 336 + r * 26, w * 0.42, 12);
            ctx.fillRect(w * 0.52, 336 + r * 26, w * 0.42, 12);
        }
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false });

    const decalMakerPlate = makeCanvasDecal('decal_maker_plate', (ctx, w, h) => {
        ctx.fillStyle = '#3A2C1D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EBD094';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAMPUS LIBRARY', w * 0.5, h * 0.42, w * 0.84);
        ctx.font = '22px Georgia, serif';
        ctx.fillText('EST. 1924 · NO. 04', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_rack_paper) matByName.mat_rack_paper.color.set(p.paper);
        if (matByName.mat_rack_paper_alt) matByName.mat_rack_paper_alt.color.set(p.paperAlt);
        if (matByName.mat_rack_cover_a) matByName.mat_rack_cover_a.color.set(p.coverA);
        if (matByName.mat_rack_cover_b) matByName.mat_rack_cover_b.color.set(p.coverB);
        if (matByName.mat_rack_shade) matByName.mat_rack_shade.color.set(p.shade);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_rack_glow, p.glow, 1.65);
        }
    });

    // 1. Turned wooden feet with brass ferrules
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.025 * S],
        [L.rLegTop * 0.92, L.footH * 0.65], [L.rLegTop, L.footH + 0.02 * S], [0, L.footH + 0.02 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.002 * S, 0], [L.rLegBot * 1.22, 0.032 * S], [0, 0.032 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.rackW * 0.5 - 0.065 * S);
            const lz = sz * (L.rackD * 0.5 - 0.070 * S);
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Base archive cabinet with true +Z recessed bay & thick sorting ledge
    const baseCabinet = markNamedPart(makeMesh(
        'rack_base_cabinet',
        makeRecessedPanel(L.rackW - 0.02 * S, L.baseH, L.rackD - 0.03 * S, 0.032 * S, L.rackD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    baseCabinet.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseCabinet);

    const sortingLedge = markNamedPart(makeMesh(
        'rack_sorting_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, L.ledgeH, L.rackD + 0.024 * S, 0.012 * S, 2, L.smoothness)),
        matWoodDark
    ));
    sortingLedge.position.set(0, L.baseTopY + L.ledgeH * 0.5 - 0.004 * S, 0.008 * S);
    animGroup.add(sortingLedge);

    // 3. Sliding bottom archive drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_archive_pivot', animGroup,
        [0, L.footH + L.baseH * 0.5, L.rackD * 0.5 - 0.022 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.005 * S);
    const drawerFront = markNamedPart(makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smoothness)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.006 * S);
    drawerOff.add(drawerBox, drawerFront);

    // Drawer brass cup pulls & index card holder
    for (const sx of [-1, 1]) {
        const pull = makeMesh(
            `rack_drawer_pull_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
            matBrass
        );
        pull.position.set(sx * L.drawerW * 0.30, 0.010 * S, 0.024 * S);
        drawerOff.add(pull);
    }
    const labelFrame = makeMesh(
        'rack_drawer_label_frame',
        makeRoundedBox(0.14 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    mountOnBounds(labelFrame, drawerFront, '+z', 0.002 * S, [0, 0.004 * S, 0], drawerOff);
    mountSurfaceDecal('rack_drawer_label_decal', labelFrame, decalDrawerTag, [0.118 * S, 0.040 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: drawerOff
    });

    // Interior archive newspaper bundles inside the drawer
    const bundleFloorY = -L.drawerH * 0.34;
    const bundleSpecs = [
        { name: 'archive_bundle_l', x: -L.drawerW * 0.24, w: L.drawerW * 0.40, h: 0.055 * S, d: L.drawerD * 0.72, mat: matPaper, ry: 0.04 },
        { name: 'archive_bundle_r', x: L.drawerW * 0.22, w: L.drawerW * 0.38, h: 0.046 * S, d: L.drawerD * 0.68, mat: matPaperAlt, ry: -0.05 },
        { name: 'archive_ledger_top', x: L.drawerW * 0.21, w: L.drawerW * 0.32, h: 0.028 * S, d: L.drawerD * 0.56, mat: matCoverA, ry: 0.06, yOff: 0.046 * S }
    ];
    for (const b of bundleSpecs) {
        const bm = makeMesh(b.name, makeRoundedBox(b.w, b.h, b.d, 0.006 * S, 1, 2.5), b.mat);
        bm.position.set(b.x, bundleFloorY + b.h * 0.5 + (b.yOff || 0), -L.drawerD * 0.52);
        bm.rotation.y = b.ry;
        drawerOff.add(bm);
    }

    // 4. Sculpted sloped side cheek uprights (extruded along X)
    const cheekPts = [
        [L.backCheekZ, 0],
        [L.halfDBot, 0],
        [L.halfDTop, L.upperH],
        [L.backCheekZ, L.upperH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.007 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.rackW * 0.5 - L.sideThick * 0.5);
        const cheek = markNamedPart(makeMesh(`rack_side_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(cx, L.ledgeTopY - 0.012 * S, 0);
        animGroup.add(cheek);

        // Decorative outer side panel with recessed bevel
        const sidePanelH = L.upperH * 0.62;
        const sidePanelD = (L.halfDBot - L.backCheekZ) * 0.44;
        const sidePanel = makeMesh(
            `rack_side_panel_${tag}`,
            makeRecessedPanel(0.016 * S, sidePanelH, sidePanelD, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(cx + sx * (L.sideThick * 0.5 + 0.004 * S), L.ledgeTopY + L.upperH * 0.44, L.backCheekZ + sidePanelD * 0.5 + 0.055 * S);
        animGroup.add(sidePanel);
    }
    cheekGeo.dispose();

    // 5. Rear (-Z) framed wainscoting panel, lower louver slats & maker plate
    const rearWainscot = markNamedPart(makeMesh(
        'rack_rear_wainscot',
        makeRecessedPanel(L.innerW + 0.016 * S, L.upperH - 0.04 * S, 0.028 * S, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearWainscot.position.set(0, L.ledgeTopY + L.upperH * 0.5 - 0.01 * S, L.backCheekZ + 0.022 * S);
    animGroup.add(rearWainscot);

    // Rear brass tie-bar & vertical beadboard ribs
    const rearBrassBar = makeMesh('rack_rear_brass_bar', makeRoundedBox(L.innerW + 0.012 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
    rearBrassBar.position.set(0, L.ledgeTopY + L.upperH * 0.84, L.backCheekZ + 0.004 * S);
    animGroup.add(rearBrassBar);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`rack_rear_louver_${i + 1}`, makeRoundedBox(L.innerW * 0.72, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.5), matWoodDark);
        louver.position.set(0, L.footH + L.baseH * (0.28 + i * 0.22), -L.rackD * 0.5 + 0.014 * S);
        louver.rotation.x = 0.22;
        animGroup.add(louver);
    }
    const makerPlate = makeMesh('rack_rear_maker_plate', makeRoundedBox(0.15 * S, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(makerPlate, rearWainscot, '-z', 0.002 * S, [0, L.upperH * 0.16, 0], animGroup);
    mountSurfaceDecal('rack_rear_maker_decal', makerPlate, decalMakerPlate, [0.130 * S, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 6. Top crown rail & front brass PERIODICALS plaque
    const crownD = L.halfDTop - L.backCheekZ + 0.024 * S;
    const crownZ = (L.halfDTop + L.backCheekZ) * 0.5;
    const crownRail = markNamedPart(makeMesh(
        'rack_crown_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.044 * S, 0.068 * S, crownD, 0.014 * S, 2, L.smoothness)),
        matWoodDark
    ));
    crownRail.position.set(0, L.totalH - 0.028 * S, crownZ);
    animGroup.add(crownRail);

    const plaqueW = Math.min(L.innerW * 0.62, 0.44 * S);
    const plaqueFrame = markNamedPart(makeMesh(
        'rack_title_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, 0.082 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownRail, '+z', 0.002 * S, [0, -0.006 * S, 0], animGroup);
    mountSurfaceDecal('rack_title_plaque_decal', plaqueFrame, decalPlaque, [plaqueW * 0.88, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 7. Slanted paper display tiers with brass retaining rods & folded periodicals
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial, 0], [L.rFinial * 1.15, 0.014 * S],
        [L.rFinial * 0.65, 0.028 * S], [0, 0.032 * S]
    ], 10);
    const papersPerTier = L.rackW >= 1.10 * S ? 3 : 2;
    const coverMats = [matPaper, matCoverA, matPaperAlt, matCoverB];

    for (let t = 0; t < rackTiers; t++) {
        const yLocal = 0.075 * S + t * L.tierPitchY;
        const fracY = yLocal / L.upperH;
        const frontZ = L.halfDBot + (L.halfDTop - L.halfDBot) * fracY;

        const tierGrp = makeGroup(`rack_tier_${t + 1}_group`);
        tierGrp.position.set(0, L.ledgeTopY + yLocal, frontZ - 0.048 * S);
        tierGrp.rotation.x = -L.slantAngle;
        animGroup.add(tierGrp);

        // Slanted wood backing board & bottom catch lip
        const backBoard = makeMesh(
            `rack_tier_back_${t + 1}`,
            makeRoundedBox(L.innerW + 0.014 * S, L.tierPitchY * 0.82, 0.018 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        backBoard.position.set(0, L.tierPitchY * 0.34, -0.014 * S);
        const catchLip = markNamedPart(makeMesh(
            `rack_tier_lip_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, 0.022 * S, 0.064 * S, 0.006 * S, 2, 2.5)),
            matWoodDark
        ));
        catchLip.position.set(0, -0.004 * S, 0.016 * S);

        // Brass retaining rod & end finials
        const rodGeo = makeLatheProfile([
            [0, -L.innerW * 0.5 - 0.012 * S], [L.rRod, -L.innerW * 0.5 - 0.012 * S],
            [L.rRod, L.innerW * 0.5 + 0.012 * S], [0, L.innerW * 0.5 + 0.012 * S]
        ], 10);
        const rod = markNamedPart(makeMesh(`rack_brass_rod_${t + 1}`, rodGeo, matBrass));
        rod.rotation.z = Math.PI * 0.5;
        rod.position.set(0, L.tierPitchY * 0.24, 0.048 * S);
        rodGeo.dispose();

        tierGrp.add(backBoard, catchLip, rod);

        for (const sx of [-1, 1]) {
            const fin = makeMesh(`rack_rod_finial_${t + 1}_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sx * (L.rackW * 0.5 - 0.002 * S), L.tierPitchY * 0.24, 0.048 * S);
            fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            tierGrp.add(fin);
        }

        // Folded newspapers & journals resting inside the tier
        const slotSpan = (L.innerW - 0.06 * S) / papersPerTier;
        for (let p = 0; p < papersPerTier; p++) {
            const px = -L.innerW * 0.5 + 0.03 * S + slotSpan * (p + 0.5);
            const pw = slotSpan * 0.80;
            const ph = L.tierPitchY * (0.86 + (p % 2) * 0.08);
            const pd = 0.024 * S;
            const pMat = coverMats[(t + p) % coverMats.length];

            const paperTilt = makeGroup(`rack_paper_tilt_${t + 1}_${p + 1}`);
            paperTilt.position.set(px, ph * 0.5 + 0.004 * S, 0.010 * S);
            paperTilt.rotation.z = (rand() - 0.5) * 0.06;
            tierGrp.add(paperTilt);

            const paperMesh = makeMesh(
                `rack_paper_${t + 1}_${p + 1}`,
                makeRoundedBox(pw, ph, pd, 0.006 * S, 2, 2.4),
                pMat
            );
            paperTilt.add(paperMesh);

            // Folded newsprint crease spine on top edge
            const spine = makeMesh(
                `rack_paper_spine_${t + 1}_${p + 1}`,
                makeRoundedBox(pw * 0.96, 0.010 * S, pd * 0.72, 0.004 * S, 1, 2.4),
                matPaper
            );
            spine.position.set(0, ph * 0.5 - 0.002 * S, 0.002 * S);
            paperTilt.add(spine);

            // Mount high-res newspaper masthead decals on front-facing paper sheets
            if ((t + p) % 2 === 0) {
                const useDecal = (t % 2 === 0) ? decalBroadsheetA : decalBroadsheetB;
                mountSurfaceDecal(`rack_paper_decal_${t + 1}_${p + 1}`, paperMesh, useDecal, [pw * 0.88, ph * 0.86], {
                    face: '+z', surfaceOffset: 0.0045, parent: paperTilt
                });
            }
        }

        // Socket per tier for interactive item placement
        addSocket(`slot_${t + 1}`, animGroup, [0, L.ledgeTopY + yLocal + 0.08 * S, frontZ], [0, 0, 0], {
            accepts: ['pickup', 'prop_small', 'tome']
        });
    }
    finialGeo.dispose();

    // 8. Optional vintage brass & emerald banker's reading lamp atop crown
    if (hasHeaderLamp) {
        const lampW = Math.min(L.innerW * 0.56, 0.44 * S);
        const armSpanX = lampW * 0.38;
        const lampBaseY = L.totalH + 0.002 * S;
        const shadeY = L.totalH + 0.145 * S;
        const shadeZ = crownZ + 0.155 * S;

        const flangeGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.024 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * armSpanX;
            const flange = makeMesh(`rack_lamp_flange_${tag}`, flangeGeo, matBrass);
            flange.position.set(ax, lampBaseY - 0.006 * S, crownZ);
            animGroup.add(flange);

            const armPts = [
                [ax, lampBaseY + 0.006 * S, crownZ],
                [ax, lampBaseY + 0.105 * S, crownZ - 0.012 * S],
                [ax, lampBaseY + 0.175 * S, crownZ + 0.068 * S],
                [ax, shadeY + 0.018 * S, shadeZ - 0.012 * S]
            ];
            const armMesh = makeMesh(`rack_lamp_arm_${tag}`, makeTaperedTube(armPts, L.rLampArm, 14, 8), matBrass);
            animGroup.add(armMesh);
        }
        flangeGeo.dispose();

        const shadeGrp = makeGroup('rack_lamp_shade_group');
        shadeGrp.position.set(0, shadeY, shadeZ);
        shadeGrp.rotation.x = 0.28;
        animGroup.add(shadeGrp);

        const shadeHood = markNamedPart(makeMesh(
            'rack_lamp_shade',
            bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.062 * S, 0.105 * S, 0.022 * S, 2, 2.3)),
            matShade
        ));
        const shadeTrim = makeMesh(
            'rack_lamp_trim',
            makeRoundedBox(lampW + 0.014 * S, 0.016 * S, 0.036 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        shadeTrim.position.set(0, 0.026 * S, -0.012 * S);
        const bulbStrip = makeMesh(
            'rack_lamp_bulb',
            makeRoundedBox(lampW * 0.82, 0.022 * S, 0.044 * S, 0.009 * S, 1, 2.4),
            matGlow, false
        );
        bulbStrip.position.set(0, -0.024 * S, 0.006 * S);
        shadeGrp.add(shadeHood, shadeTrim, bulbStrip);
    }

    // 9. Standard furniture sockets & analytical collider
    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, L.rackD * 0.34], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', animGroup, [0, L.totalH + 0.006 * S, crownZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_paper_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}