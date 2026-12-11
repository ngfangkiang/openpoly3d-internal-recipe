// Asset: library_paper_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Standing library periodical & newspaper rack with tiered brass-rod bays, archive drawer, and banker's lamp.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'library_paper_rack',
    name: 'Library Paper Rack',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.70, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['periodical_display', 'openable_drawer', 'reading_fixture', 'surface_placement'],
    sceneTags: ['library', 'newspaper', 'magazine', 'rack', 'school', 'campus', 'wood', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_walnut', options: ['heritage_walnut', 'nordic_oak', 'library_emerald'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.16, step: 0.04 },
        tierCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Walnut Rack', values: { colorway: 'heritage_walnut', widthSpan: 0.96, tierCount: 3, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reading Stand', values: { colorway: 'nordic_oak', widthSpan: 0.78, tierCount: 2, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Rack', values: { colorway: 'library_emerald', widthSpan: 1.16, tierCount: 4, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Room', values: { colorway: 'heritage_walnut', widthSpan: 1.04, tierCount: 3, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Nordic Four-Tier', values: { colorway: 'nordic_oak', widthSpan: 1.08, tierCount: 4, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_table', 'library_wooden_bookshelf', 'library_study_chair', 'library_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_walnut', 'nordic_oak', 'library_emerald'], 'heritage_walnut');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.16, 0.96);
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, tierCount, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.35;
    const bevelSeg = Math.max(2, roleProfile.bevelSegments || 2);

    const PALETTES = {
        heritage_walnut: {
            wood: '#7B4F2C', woodDark: '#56341B', brass: '#D4A24C', iron: '#363C45',
            coverA: '#B83A4B', coverB: '#2E5D8E', shade: '#246B47', glow: '#FFAE42'
        },
        nordic_oak: {
            wood: '#C8A372', woodDark: '#9A7548', brass: '#C9B17C', iron: '#454D59',
            coverA: '#2F6FD6', coverB: '#D97B38', shade: '#316C8C', glow: '#FFF0A8'
        },
        library_emerald: {
            wood: '#335948', woodDark: '#233F32', brass: '#DCAD52', iron: '#2B3038',
            coverA: '#C9444B', coverB: '#D49A3A', shade: '#1D5C3E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_walnut;

    const L = strictLayout({
        S,
        tierCount,
        rackW: widthSpan * S,
        rackD: 0.48 * S,
        rackH: (1.28 + (tierCount - 2) * 0.07) * S,
        legH: 0.14 * S,
        cabH: 0.29 * S,
        cabCenterY: 0.27 * S,
        plinthThick: 0.036 * S,
        plinthTopY: 0.445 * S,
        sideThick: 0.038 * S,
        innerW: (widthSpan - 0.10) * S,
        backZ: 0.215 * S,
        frontZBot: 0.215 * S,
        frontZTop: 0.025 * S,
        headerH: 0.155 * S,
        drawerW: (widthSpan - 0.11) * S,
        drawerH: 0.21 * S,
        drawerD: 0.31 * S,
        drawerStroke: 0.26 * S,
        rRod: 0.0085 * S,
        rDowel: 0.009 * S,
        rBulb: 0.024 * S
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matPaper = makeMat('mat_paper_cream', 'primary_surface', { color: '#F3EAD8', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matCoverA = makeMat('mat_paper_cover_a', 'cloth_accent', { color: pal.coverA, roughness: 0.62, metalness: 0.04 });
    const matCoverB = makeMat('mat_paper_cover_b', 'cloth_accent', { color: pal.coverB, roughness: 0.58, metalness: 0.04 });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', { color: pal.shade, roughness: 0.14, metalness: 0.12, clearcoat: 0.75, clearcoatRoughness: 0.12 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#9C7430';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F6E7C1';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PERIODICALS', w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 20px sans-serif';
        ctx.fillText('DAILY PRESS  •  READING ROOM', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.18, transparent: false });

    const matNewsDecal = makeCanvasDecal('mat_rack_news_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2E7D2';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B2622';
        ctx.fillRect(24, 24, w - 48, 8);
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('THE CAMPUS CHRONICLE', w * 0.5, 68, w - 56);
        ctx.fillRect(24, 84, w - 48, 4);
        ctx.fillStyle = '#4A433C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CITY ARCHIVE & DIGITAL EDITION', w * 0.5, 118, w - 56);
        ctx.fillStyle = '#8C7A64';
        ctx.fillRect(28, 138, w * 0.44, 118);
        ctx.fillStyle = '#5C544B';
        for (let r = 0; r < 6; r++) {
            ctx.fillRect(w * 0.54, 142 + r * 20, w * 0.40, 9);
        }
        for (let r = 0; r < 7; r++) {
            ctx.fillRect(28, 274 + r * 24, w * 0.42, 10);
            ctx.fillRect(w * 0.52, 274 + r * 24, w * 0.42, 10);
        }
    }, { width: 384, height: 480, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_walnut;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_paper_cover_a) matByName.mat_paper_cover_a.color.set(p.coverA);
        if (matByName.mat_paper_cover_b) matByName.mat_paper_cover_b.color.set(p.coverB);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Legs, Ferrules & Lower Archive Cabinet Base
    const legGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.021 * S, 0.032 * S], [0.031 * S, L.legH], [0, L.legH]], 10);
    const ferGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.023 * S, 0.044 * S], [0, 0.044 * S]], 10);
    const legOffX = L.rackW * 0.5 - 0.075 * S;
    const legOffZ = L.rackD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferGeo, matBrass);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferGeo.dispose();

    const cabW = L.rackW - 0.024 * S;
    const cabD = L.rackD - 0.024 * S;
    const cabBody = markNamedPart(makeMesh(
        'rack_archive_cabinet',
        makeRecessedPanel(cabW, L.cabH, cabD, 0.034 * S, cabD * 0.72, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabBody);

    const cabRearPanel = makeMesh(
        'rack_cabinet_rear_wainscot',
        makeRecessedPanel(cabW - 0.05 * S, L.cabH - 0.045 * S, 0.022 * S, 0.024 * S, 0.012 * S, 0.005 * S),
        matWoodDark
    );
    cabRearPanel.rotation.y = Math.PI;
    cabRearPanel.position.set(0, L.cabCenterY, -cabD * 0.5 - 0.006 * S);
    animGroup.add(cabRearPanel);

    const plinthLedge = markNamedPart(makeMesh(
        'rack_plinth_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.028 * S, L.plinthThick, L.rackD + 0.024 * S, 0.012 * S, bevelSeg, smooth)),
        matWoodDark
    ));
    plinthLedge.position.set(0, L.plinthTopY - L.plinthThick * 0.5, 0);
    animGroup.add(plinthLedge);

    // 2. Sliding Back-Issue Archive Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, L.cabCenterY, cabD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);

    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.022 * S, 0.024 * S, 0.008 * S, bevelSeg, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerPull = makeMesh(
        'rack_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, -0.012 * S, 0.028 * S);

    const drawerLabelHolder = makeMesh(
        'rack_drawer_label_holder',
        makeRecessedPanel(0.11 * S, 0.044 * S, 0.010 * S, 0.009 * S, 0.005 * S, 0.003 * S),
        matBrass
    );
    drawerLabelHolder.position.set(0, 0.048 * S, 0.023 * S);

    const archiveBundle = makeMesh(
        'rack_archive_bundle',
        makeRoundedBox(L.drawerW * 0.74, L.drawerH * 0.44, L.drawerD * 0.68, 0.008 * S, 1, 2.4),
        matPaper
    );
    archiveBundle.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.5);
    const archiveBand = makeMesh(
        'rack_archive_ribbon',
        makeRoundedBox(0.032 * S, L.drawerH * 0.46, L.drawerD * 0.70, 0.004 * S, 1, 2.4),
        matCoverA
    );
    archiveBand.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLabelHolder, archiveBundle, archiveBand);

    // 3. Sculpted Tapered Side Uprights, Rear Slatted Backboard & Header Crown
    const sideBotY = L.plinthTopY - 0.018 * S;
    const slopeStartY = sideBotY + 0.065 * S;
    const headerBotY = L.rackH - L.headerH;
    const evalFrontZ = (y) => {
        const t = Math.max(0, Math.min(1, (y - slopeStartY) / Math.max(0.01, headerBotY - slopeStartY)));
        return L.frontZBot + (L.frontZTop - L.frontZBot) * t;
    };

    const sidePts = [
        [-L.backZ, sideBotY],
        [L.frontZBot, sideBotY],
        [L.frontZBot, slopeStartY],
        [L.frontZTop, headerBotY],
        [L.frontZTop, L.rackH],
        [-L.backZ, L.rackH]
    ];
    const sideGeo = makeBeveledExtrude(sidePts, L.sideThick, 0.006 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: bevelSeg
    });
    const sideX = L.rackW * 0.5 - L.sideThick * 0.5 - 0.012 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`rack_side_cheek_${tag}`, sideGeo, matWood));
        cheek.position.set(sgn * sideX, 0, 0);
        animGroup.add(cheek);

        const trimBar = makeMesh(
            `rack_side_brass_strip_${tag}`,
            makeRoundedBox(0.010 * S, 0.42 * S, 0.026 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        trimBar.position.set(sgn * (sideX + L.sideThick * 0.5 + 0.004 * S), L.plinthTopY + 0.34 * S, -0.05 * S);
        animGroup.add(trimBar);
    }
    sideGeo.dispose();

    // Rear slatted timber backboard & brass tie-bars for rich back-3/4 view
    const backSpanH = L.rackH - L.plinthTopY - 0.02 * S;
    const backCenterY = L.plinthTopY + backSpanH * 0.5;
    const backBoard = markNamedPart(makeMesh(
        'rack_rear_backboard',
        makeRecessedPanel(L.innerW + 0.028 * S, backSpanH, 0.028 * S, 0.036 * S, 0.014 * S, 0.005 * S),
        matWoodDark
    ));
    backBoard.rotation.y = Math.PI;
    backBoard.position.set(0, backCenterY, -L.backZ + 0.022 * S);
    animGroup.add(backBoard);

    for (const frac of [0.28, 0.66]) {
        const ry = L.plinthTopY + backSpanH * frac;
        makeStrutBetween(
            `rack_rear_tie_bar_${Math.round(frac * 100)}`,
            [-sideX, ry, -L.backZ - 0.002 * S],
            [sideX, ry, -L.backZ - 0.002 * S],
            0.008 * S,
            matIron,
            { parent: animGroup, embed: 0.015 * S }
        );
    }

    // Header signboard & crown molding
    const headerCenterY = L.rackH - L.headerH * 0.5;
    const headerBoard = markNamedPart(makeMesh(
        'rack_header_board',
        makeRoundedBox(L.innerW + 0.036 * S, L.headerH, 0.044 * S, 0.010 * S, bevelSeg, smooth),
        matWood
    ));
    headerBoard.position.set(0, headerCenterY, L.frontZTop - 0.026 * S);
    animGroup.add(headerBoard);

    const crownMolding = markNamedPart(makeMesh(
        'rack_crown_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.032 * S, 0.036 * S, L.backZ + L.frontZTop + 0.042 * S, 0.012 * S, bevelSeg, smooth)),
        matWoodDark
    ));
    crownMolding.position.set(0, L.rackH + 0.016 * S, (-L.backZ + L.frontZTop) * 0.5);
    animGroup.add(crownMolding);

    const plaqueW = Math.min(L.innerW * 0.78, 0.64 * S);
    const plaqueH = L.headerH * 0.66;
    const plaqueFrame = makeMesh(
        'rack_header_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 2, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, headerBoard, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_header_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 4. Tiered Slanted Periodical Bays, Brass Retainer Rods & Folded Newspapers
    const bayMinY = L.plinthTopY + 0.055 * S;
    const bayMaxY = headerBotY - 0.045 * S;
    const tierStepY = (bayMaxY - bayMinY) / L.tierCount;
    const shelfTiltX = -0.24;
    const paperMats = [matPaper, matCoverA, matCoverB];

    for (let t = 0; t < L.tierCount; t++) {
        const yBase = bayMinY + t * tierStepY;
        const zFront = evalFrontZ(yBase + tierStepY * 0.15) - 0.012 * S;
        const shelfD = 0.085 * S;

        const shelfLip = markNamedPart(makeMesh(
            `rack_tier_${t + 1}_ledge`,
            makeRoundedBox(L.innerW + 0.028 * S, 0.022 * S, shelfD, 0.006 * S, 1, 2.5),
            matWoodDark
        ));
        shelfLip.position.set(0, yBase, zFront - shelfD * 0.5);
        animGroup.add(shelfLip);

        const backSlantH = tierStepY * 0.88;
        const shelfBack = makeMesh(
            `rack_tier_${t + 1}_back`,
            makeRoundedBox(L.innerW + 0.024 * S, backSlantH, 0.016 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        shelfBack.position.set(0, yBase + backSlantH * 0.46, zFront - shelfD * 0.84 - Math.sin(-shelfTiltX) * backSlantH * 0.42);
        shelfBack.rotation.x = shelfTiltX;
        animGroup.add(shelfBack);

        const rodY = yBase + tierStepY * 0.34;
        const rodZ = zFront - 0.008 * S;
        makeStrutBetween(
            `rack_tier_${t + 1}_brass_rod`,
            [-sideX + 0.006 * S, rodY, rodZ],
            [sideX - 0.006 * S, rodY, rodZ],
            L.rRod,
            matBrass,
            { parent: animGroup, embed: 0.018 * S }
        );

        for (const sgn of [-1, 1]) {
            const collar = makeMesh(
                `rack_tier_${t + 1}_rod_collar_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.018 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.5),
                matBrass
            );
            collar.position.set(sgn * (sideX - L.sideThick * 0.5 - 0.004 * S), rodY, rodZ);
            animGroup.add(collar);
        }

        // Populate 2-3 folded broadsheets & magazines per tier
        const paperCount = widthSpan >= 1.02 ? 3 : 2;
        const slotW = (L.innerW - 0.05 * S) / paperCount;
        for (let p = 0; p < paperCount; p++) {
            const px = -L.innerW * 0.5 + 0.025 * S + slotW * (p + 0.5);
            const pw = slotW * (0.78 + rand() * 0.08);
            const ph = tierStepY * (0.86 + rand() * 0.10);
            const pd = 0.016 * S;
            const isHeroNews = (t === L.tierCount - 1 && p === 0);
            const pMat = isHeroNews ? matPaper : paperMats[(t + p) % paperMats.length];

            const paperMesh = makeMesh(
                `rack_tier_${t + 1}_paper_${p + 1}`,
                makeRoundedBox(pw, ph, pd, 0.004 * S, 1, 2.4),
                pMat
            );
            const tiltJitter = (rand() - 0.5) * 0.06;
            paperMesh.position.set(px, yBase + ph * 0.48 + 0.010 * S, zFront - shelfD * 0.52 - Math.sin(-shelfTiltX) * ph * 0.40);
            paperMesh.rotation.set(shelfTiltX + 0.03, 0, tiltJitter);
            animGroup.add(paperMesh);

            if (isHeroNews) {
                mountSurfaceDecal(`rack_tier_${t + 1}_news_front`, paperMesh, matNewsDecal, [pw * 0.88, ph * 0.88], {
                    face: '+z', surfaceOffset: 0.0042
                });
            }
        }

        addSocket(`slot_${t + 1}`, animGroup, [0, yBase + 0.012 * S, zFront - shelfD * 0.45], [shelfTiltX, 0, 0], {
            accepts: ['prop_small', 'tome', 'pickup']
        });
    }

    // 5. Hero Asymmetry: Left Side Brass Hooks + Wooden Newspaper Clamping Stick
    const hookX = sideX + L.sideThick * 0.5 + 0.008 * S;
    const hookY = L.plinthTopY + 0.58 * S;
    for (const sz of [-0.055 * S, 0.055 * S]) {
        const hook = makeMesh(
            `rack_side_hook_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        hook.position.set(hookX + 0.006 * S, hookY, sz - 0.04 * S);
        animGroup.add(hook);
    }
    makeStrutBetween(
        'rack_newspaper_dowel',
        [hookX + 0.014 * S, hookY + 0.012 * S, -0.15 * S],
        [hookX + 0.014 * S, hookY + 0.012 * S, 0.08 * S],
        L.rDowel,
        matWoodDark,
        { parent: animGroup, embed: 0.004 * S }
    );
    const drapedPaper = makeMesh(
        'rack_side_draped_paper',
        makeRoundedBox(0.014 * S, 0.28 * S, 0.19 * S, 0.004 * S, 1, 2.4),
        matPaper
    );
    drapedPaper.position.set(hookX + 0.015 * S, hookY - 0.135 * S, -0.04 * S);
    drapedPaper.rotation.z = 0.04;
    animGroup.add(drapedPaper);

    // 6. Optional Classic Library Banker's Reading Lamp
    const crownTopY = L.rackH + 0.034 * S;
    if (hasReadingLamp) {
        const lampZ = (-L.backZ + L.frontZTop) * 0.5;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.042 * S, 0.036 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
        ], 12);
        const lampBase = markNamedPart(makeMesh('rack_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(0, crownTopY - 0.004 * S, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const neckPts = [
            [0, crownTopY + 0.038 * S, lampZ],
            [0, crownTopY + 0.155 * S, lampZ - 0.02 * S],
            [0, crownTopY + 0.215 * S, lampZ + 0.075 * S],
            [0, crownTopY + 0.195 * S, lampZ + 0.165 * S]
        ];
        const lampNeck = makeMesh('rack_lamp_gooseneck', makeTaperedTube(neckPts, [0.011 * S, 0.0095 * S, 0.009 * S, 0.0085 * S], 14, 8), matBrass);
        animGroup.add(lampNeck);

        const shadeW = 0.24 * S;
        const shadePts = [
            [-0.068 * S, -0.036 * S],
            [0.068 * S, -0.036 * S],
            [0.048 * S, 0.038 * S],
            [-0.048 * S, 0.038 * S]
        ];
        const shadeGeo = makeBeveledExtrude(shadePts, shadeW, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 });
        const lampShade = markNamedPart(makeMesh('rack_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(0, crownTopY + 0.185 * S, lampZ + 0.175 * S);
        lampShade.rotation.x = 0.28;
        animGroup.add(lampShade);
        shadeGeo.dispose();

        const lampBulb = makeMesh('rack_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
        lampBulb.position.set(0, crownTopY + 0.156 * S, lampZ + 0.182 * S);
        animGroup.add(lampBulb);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, crownTopY, (-L.backZ + L.frontZTop) * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider([cabBody, plinthLedge], { name: 'col_rack_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backBoard, headerBoard, crownMolding], { name: 'col_rack_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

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