// Asset: wall_display_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted boutique display shelf with slatted backboard, iron ladder frame, sliding keepsake drawer, under-shelf LEDs & curated props.

export const meta = {
    id: 'wall_display_shelf',
    name: 'Wall Display Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'wall-back',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_mounted_storage', 'openable_drawer', 'surface_placement', 'accent_lighting'],
    sceneTags: ['shelf', 'display_shelf', 'wall_shelf', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'gallery_slate'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.80, max: 1.40, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCurioProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Gallery Shelf', values: { colorway: 'walnut_brass', widthSpan: 1.10, shelfTiers: 3, hasCurioProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic 2-Tier', values: { colorway: 'nordic_oak', widthSpan: 0.80, shelfTiers: 2, hasCurioProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 4-Tier Showcase', values: { colorway: 'gallery_slate', widthSpan: 1.40, shelfTiers: 4, hasCurioProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Gallery', values: { colorway: 'walnut_brass', widthSpan: 1.20, shelfTiers: 3, hasCurioProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Tall Oak', values: { colorway: 'nordic_oak', widthSpan: 1.00, shelfTiers: 4, hasCurioProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['reading_armchair_cozy', 'brass_table_lamp', 'framed_gallery_triptych', 'midcentury_credenza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'gallery_slate'], 'walnut_brass');
    const widthSpan = clamp(options.widthSpan, 0.80, 1.40, 1.10);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasCurioProps = options.hasCurioProps !== undefined ? Boolean(options.hasCurioProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasCurioProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#8A5A34', backPanel: '#5B3A21', iron: '#2F353F', brass: '#D4A24C',
            ceramic: '#E9DFCE', bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A',
            felt: '#374B45', foliage: '#4B9648', pot: '#B86443', led: '#FFAE42'
        },
        nordic_oak: {
            wood: '#CFA97A', backPanel: '#9E7B52', iron: '#464E5B', brass: '#C8A55C',
            ceramic: '#F4F0E8', bookA: '#2F6FD6', bookB: '#E07A5F', bookC: '#4D8B6F',
            felt: '#4C5C68', foliage: '#56A846', pot: '#D2C4B0', led: '#FFE08A'
        },
        gallery_slate: {
            wood: '#4B525E', backPanel: '#303640', iron: '#20242B', brass: '#C4CFD9',
            ceramic: '#DCE3EA', bookA: '#D4A24C', bookB: '#C93B4B', bookC: '#3A7CA5',
            felt: '#27303A', foliage: '#3B8C5A', pot: '#68717D', led: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;

    const tierGapBase = 0.285;
    const consoleHBase = 0.165;
    const totalHBase = consoleHBase + shelfTiers * tierGapBase + 0.11;

    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        totalH: totalHBase * S,
        shelfD: 0.255 * S,
        shelfThick: 0.028 * S,
        cleatD: 0.018 * S,
        backD: 0.026 * S,
        backFrontZ: (0.018 + 0.026 - 0.004) * S,
        railW: 0.028 * S,
        railD: 0.036 * S,
        consoleH: consoleHBase * S,
        consoleD: 0.24 * S,
        consoleW: (widthSpan - 0.088) * S,
        drawerW: (widthSpan - 0.148) * S,
        drawerH: (consoleHBase - 0.058) * S,
        drawerD: 0.195 * S,
        drawerStroke: 0.155 * S,
        tierGap: tierGapBase * S,
        shelfTiers,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBack = makeMat('mat_back_panel', 'primary_surface', {
        color: pal.backPanel, roughness: 0.82, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_frame_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.18, metalness: 0.05
    });
    const matPot = makeMat('mat_terracotta', 'stone_mineral', {
        color: pal.pot, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFelt = makeMat('mat_drawer_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.60, metalness: 0.02
    });
    const matGlass = makeMat('mat_glass_cloche', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_led_strip', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.04,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_back_panel) matByName.mat_back_panel.color.set(p.backPanel);
        if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_ceramic) matByName.mat_ceramic.color.set(p.ceramic);
        if (matByName.mat_terracotta) matByName.mat_terracotta.color.set(p.pot);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_drawer_felt) matByName.mat_drawer_felt.color.set(p.felt);
        if (matByName.mat_foliage) matByName.mat_foliage.color.set(p.foliage);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(p.led);
            setDayEmissive(matByName.mat_led_strip, p.led, 0.15);
            setNightEmissive(matByName.mat_led_strip, p.led, 1.65);
        }
    });

    // 1. Rear French Cleats, Cable Routing Channel & Slatted Architectural Backboard
    const cleatW = L.shelfW * 0.78;
    const cleatH = 0.056 * S;
    const cleatYs = [L.consoleH + 0.06 * S, L.totalH - 0.12 * S];
    for (let i = 0; i < cleatYs.length; i++) {
        const cleat = markNamedPart(makeMesh(
            `rear_cleat_${i === 0 ? 'bot' : 'top'}`,
            makeRecessedPanel(cleatW, cleatH, L.cleatD, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
            matIron
        ));
        cleat.position.set(0, cleatYs[i], L.cleatD * 0.5);
        animGroup.add(cleat);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(
                `rear_cleat_bolt_${i}_${sx > 0 ? 'l' : 'r'}`,
                new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8),
                matBrass
            );
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sx * (cleatW * 0.38), cleatYs[i], 0.006 * S);
            animGroup.add(bolt);
        }
    }

    const cableChH = Math.max(0.18 * S, cleatYs[1] - cleatYs[0] - cleatH - 0.02 * S);
    const cableChannel = makeMesh(
        'rear_cable_channel',
        makeRecessedPanel(0.052 * S, cableChH, L.cleatD - 0.004 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
        matIron
    );
    cableChannel.position.set(0, (cleatYs[0] + cleatYs[1]) * 0.5, (L.cleatD - 0.004 * S) * 0.5 + 0.004 * S);
    animGroup.add(cableChannel);

    const backBoardW = L.shelfW - L.railW * 2 - 0.012 * S;
    const backBoardH = L.totalH - 0.08 * S;
    const backBoard = markNamedPart(makeMesh(
        'shelf_backboard',
        makeRecessedPanel(backBoardW, backBoardH, L.backD, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matBack
    ));
    backBoard.position.set(0, L.totalH * 0.5, L.cleatD - 0.004 * S + L.backD * 0.5);
    animGroup.add(backBoard);

    const slatCount = Math.max(5, Math.round(widthSpan * 7));
    const slatSpanW = backBoardW - 0.088 * S;
    const slatH = backBoardH - 0.084 * S;
    const slatGeo = makeRoundedBox(0.016 * S, slatH, 0.012 * S, 0.004 * S, 1, L.smooth);
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slat = makeMesh(`back_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(u * slatSpanW, L.totalH * 0.5, L.backFrontZ - 0.008 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 2. Forged Iron Side Ladder Rails, Finials, Wall Flanges & Top Crown Bar
    const rCap = L.railW * 0.62;
    const capGeo = makeLatheProfile([
        [0, 0], [rCap * 0.85, 0], [rCap, 0.012 * S], [rCap * 0.68, 0.030 * S], [0, 0.036 * S]
    ], 10);
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.shelfW * 0.5 - L.railW * 0.5);
        const rail = markNamedPart(makeMesh(
            `rail_side_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.totalH, L.railD, 0.007 * S, 2, L.smooth)),
            matIron
        ));
        rail.position.set(rx, L.totalH * 0.5, L.cleatD + L.railD * 0.5 - 0.004 * S);
        animGroup.add(rail);

        const capTop = makeMesh(`rail_cap_top_${tag}`, capGeo, matBrass);
        capTop.position.set(rx, L.totalH - 0.004 * S, L.cleatD + L.railD * 0.5 - 0.004 * S);
        const capBot = makeMesh(`rail_cap_bot_${tag}`, capGeo, matBrass);
        capBot.rotation.z = Math.PI;
        capBot.position.set(rx, 0.004 * S, L.cleatD + L.railD * 0.5 - 0.004 * S);
        animGroup.add(capTop, capBot);

        for (let fi = 0; fi < 2; fi++) {
            const fy = fi === 0 ? 0.14 * S : L.totalH - 0.14 * S;
            const flange = makeMesh(
                `wall_flange_${tag}_${fi + 1}`,
                makeRoundedBox(L.railW + 0.018 * S, 0.048 * S, L.cleatD + 0.008 * S, 0.005 * S, 1, L.smooth),
                matIron
            );
            flange.position.set(rx, fy, (L.cleatD + 0.008 * S) * 0.5);
            const rivet = makeMesh(`wall_flange_rivet_${tag}_${fi + 1}`, rivetGeo, matBrass);
            rivet.position.set(rx, fy, L.cleatD + L.railD - 0.002 * S);
            animGroup.add(flange, rivet);
        }
    }
    capGeo.dispose();

    const topBar = markNamedPart(makeMesh(
        'rail_top_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.016 * S, 0.030 * S, L.railD + 0.012 * S, 0.008 * S, 2, L.smooth)),
        matIron
    ));
    topBar.position.set(0, L.totalH - 0.018 * S, L.cleatD + (L.railD + 0.012 * S) * 0.5 - 0.004 * S);
    animGroup.add(topBar);

    const plaqueFrame = markNamedPart(makeMesh(
        'shelf_maker_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, L.smooth)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, topBar, '+z', 0.002 * S, [0, 0, 0], animGroup);

    const plaqueDecalMat = makeCanvasDecal('decal_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3A2A14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C574';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 8, w - 20, h - 16);
        ctx.fillStyle = '#FFF4D4';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 08', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });
    mountSurfaceDecal('maker_plaque_text', plaqueFrame, plaqueDecalMat, [0.132 * S, 0.020 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Lower Keepsake Drawer Console & Prismatic Sliding Drawer
    const consoleZCenter = L.backFrontZ - 0.006 * S + L.consoleD * 0.5;
    const consoleHousing = markNamedPart(makeMesh(
        'console_housing',
        makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.022 * S, L.consoleD - 0.028 * S, 0.007 * S, { upAxis: '+z' }),
        matWood
    ));
    consoleHousing.position.set(0, L.consoleH * 0.5, consoleZCenter);
    animGroup.add(consoleHousing);

    const consoleTopCap = markNamedPart(makeMesh(
        'console_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.012 * S, L.shelfThick, L.shelfD, 0.010 * S, 2, L.smooth)),
        matWood
    ));
    consoleTopCap.position.set(0, L.consoleH + L.shelfThick * 0.5 - 0.006 * S, L.backFrontZ - 0.008 * S + L.shelfD * 0.5);
    animGroup.add(consoleTopCap);

    const consoleFrontZ = L.backFrontZ - 0.006 * S + L.consoleD;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_keepsake_pivot', animGroup, [0, L.consoleH * 0.5, consoleFrontZ - 0.010 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_keepsake_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_keepsake_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFelt = makeMesh(
        'drawer_felt_liner',
        makeRoundedBox(L.drawerW - 0.036 * S, 0.006 * S, L.drawerD - 0.036 * S, 0.002 * S, 1, L.smooth),
        matFelt
    );
    drawerFelt.position.set(0, -L.drawerH * 0.5 + 0.022 * S, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'drawer_keepsake_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, L.smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.008 * S);

    const pullPts = [
        [-0.056 * S, 0, 0.014 * S], [-0.054 * S, 0, 0.036 * S],
        [0, 0, 0.040 * S], [0.054 * S, 0, 0.036 * S], [0.056 * S, 0, 0.014 * S]
    ];
    const drawerPull = markNamedPart(makeMesh(
        'drawer_brass_pull',
        makeTaperedTube(pullPts, 0.007 * S, 16, 8, { profile: 'round', capEnds: true }),
        matBrass
    ));
    drawerOff.add(drawerBox, drawerFelt, drawerFront, drawerPull);

    for (const sx of [-1, 1]) {
        const washer = makeMesh(
            `drawer_pull_washer_${sx > 0 ? 'l' : 'r'}`,
            new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.006 * S, 8),
            matBrass
        );
        washer.rotation.x = Math.PI * 0.5;
        washer.position.set(sx * 0.056 * S, 0, 0.020 * S);
        drawerOff.add(washer);
    }

    // Interior keepsake trinkets inside drawer cavity
    const keepsakeJournal = makeMesh(
        'drawer_keepsake_journal',
        makeRoundedBox(0.11 * S, 0.020 * S, 0.13 * S, 0.005 * S, 1, L.smooth),
        matBookA
    );
    keepsakeJournal.position.set(-L.drawerW * 0.22, -L.drawerH * 0.5 + 0.034 * S, -L.drawerD * 0.48);
    keepsakeJournal.rotation.y = 0.08;
    const keepsakeCoin = makeMesh(
        'drawer_keepsake_medallion',
        new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.008 * S, 10),
        matBrass
    );
    keepsakeCoin.position.set(L.drawerW * 0.20, -L.drawerH * 0.5 + 0.028 * S, -L.drawerD * 0.45);
    drawerOff.add(keepsakeJournal, keepsakeCoin);

    // 4. Multi-Tier Shelves, Diagonal Support Struts, Brass Guard Lips & Under-Shelf LEDs
    const shelfTopYs = [L.consoleH + L.shelfThick - 0.006 * S];
    const shelfBoardZCenter = L.backFrontZ - 0.008 * S + L.shelfD * 0.5;
    const shelfFrontZ = L.backFrontZ - 0.008 * S + L.shelfD;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.010 * S, L.shelfThick, L.shelfD, 0.010 * S, 2, L.smooth));
    const ledHousingGeo = makeRoundedBox(L.shelfW * 0.72, 0.010 * S, 0.018 * S, 0.003 * S, 1, L.smooth);
    const ledStripGeo = makeRoundedBox(L.shelfW * 0.68, 0.005 * S, 0.010 * S, 0.002 * S, 1, L.smooth);

    for (let t = 1; t <= L.shelfTiers; t++) {
        const boardY = L.consoleH + t * L.tierGap;
        const board = markNamedPart(makeMesh(`shelf_board_${t}`, boardGeo, matWood));
        board.position.set(0, boardY, shelfBoardZCenter);
        animGroup.add(board);

        const topY = boardY + L.shelfThick * 0.5;
        shelfTopYs.push(topY);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const rx = sx * (L.shelfW * 0.5 - L.railW * 0.5);
            makeStrutBetween(
                `shelf_strut_${t}_${tag}`,
                [rx, boardY - 0.115 * S, L.backFrontZ + 0.006 * S],
                [rx, boardY - L.shelfThick * 0.35, shelfFrontZ - 0.042 * S],
                0.0085 * S,
                matIron,
                { parent: animGroup, embed: 0.012 * S }
            );
            const pin = makeMesh(`shelf_lip_pin_${t}_${tag}`, rivetGeo, matBrass);
            pin.position.set(sx * (L.shelfW * 0.44), topY + 0.012 * S, shelfFrontZ - 0.018 * S);
            animGroup.add(pin);
        }

        makeStrutBetween(
            `shelf_brass_lip_${t}`,
            [-L.shelfW * 0.44, topY + 0.014 * S, shelfFrontZ - 0.018 * S],
            [L.shelfW * 0.44, topY + 0.014 * S, shelfFrontZ - 0.018 * S],
            0.0045 * S,
            matBrass,
            { parent: animGroup, embed: 0.006 * S }
        );

        const ledH = makeMesh(`shelf_led_housing_${t}`, ledHousingGeo, matIron);
        ledH.position.set(0, boardY - L.shelfThick * 0.5 - 0.004 * S, L.backFrontZ + 0.042 * S);
        const ledS = makeMesh(`shelf_led_strip_${t}`, ledStripGeo, matLed, false);
        ledS.position.set(0, boardY - L.shelfThick * 0.5 - 0.008 * S, L.backFrontZ + 0.042 * S);
        animGroup.add(ledH, ledS);

        addSocket(`shelf_slot_${t}`, animGroup, [0, topY, shelfBoardZCenter], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }
    boardGeo.dispose();
    ledHousingGeo.dispose();
    ledStripGeo.dispose();
    rivetGeo.dispose();

    // 5. Curated Display Props (when hasCurioProps === true)
    if (hasCurioProps) {
        const tier0Y = shelfTopYs[0];
        const zProp = shelfBoardZCenter + 0.006 * S;

        // Console Top (Tier 0): Stacked Art Books + Ceramic Amphora Vase
        const bookSpecs = [
            { w: 0.19 * S, h: 0.026 * S, d: 0.145 * S, mat: matBookA, yaw: 0.03 },
            { w: 0.175 * S, h: 0.024 * S, d: 0.135 * S, mat: matBookB, yaw: -0.05 },
            { w: 0.155 * S, h: 0.022 * S, d: 0.125 * S, mat: matBookC, yaw: 0.04 }
        ];
        let stackY = tier0Y - 0.003 * S;
        const bookX = -L.shelfW * 0.24;
        for (let bi = 0; bi < bookSpecs.length; bi++) {
            const bs = bookSpecs[bi];
            const book = makeMesh(`curio_book_${bi + 1}`, makeRoundedBox(bs.w, bs.h, bs.d, 0.005 * S, 1, L.smooth), bs.mat);
            book.position.set(bookX, stackY + bs.h * 0.5, zProp);
            book.rotation.y = bs.yaw + (rand() - 0.5) * 0.04;
            animGroup.add(book);
            stackY += bs.h - 0.001 * S;
        }

        const vaseGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.056 * S, 0.065 * S], [0.048 * S, 0.125 * S],
            [0.024 * S, 0.165 * S], [0.030 * S, 0.195 * S], [0.024 * S, 0.195 * S], [0, 0.180 * S]
        ], 14);
        const vase = markNamedPart(makeMesh('curio_ceramic_vase', vaseGeo, matCeramic));
        vase.position.set(L.shelfW * 0.25, tier0Y - 0.003 * S, zProp);
        const vaseCollar = makeMesh('curio_vase_collar', new THREE.TorusGeometry(0.026 * S, 0.004 * S, 6, 14), matBrass);
        vaseCollar.rotation.x = Math.PI * 0.5;
        vaseCollar.position.set(L.shelfW * 0.25, tier0Y + 0.162 * S, zProp);
        animGroup.add(vase, vaseCollar);
        vaseGeo.dispose();

        // Tier 1: Framed Botanical Art Plaque + Glass Cloche over Faceted Brass Crystal
        const tier1Y = shelfTopYs[1];
        const frameW = 0.165 * S, frameH = 0.195 * S, frameD = 0.020 * S;
        const artFrame = markNamedPart(makeMesh(
            'curio_art_frame',
            makeRecessedPanel(frameW, frameH, frameD, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
            matBrass
        ));
        artFrame.position.set(-L.shelfW * 0.22, tier1Y + frameH * 0.5 - 0.002 * S, zProp - 0.030 * S);
        artFrame.rotation.set(-0.10, 0.06, 0);
        animGroup.add(artFrame);

        const artDecalMat = makeCanvasDecal('decal_art_print', (ctx, w, h) => {
            ctx.fillStyle = '#F6EFE2';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#C96F4B';
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.42, w * 0.24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#2F4858';
            ctx.fillRect(w * 0.22, h * 0.62, w * 0.56, h * 0.16);
            ctx.fillStyle = '#2A2520';
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('SOLSTICE STUDY', w * 0.5, h * 0.88, w - 48);
        }, { width: 256, height: 320, roughness: 0.78, metalness: 0.02, transparent: false });
        mountSurfaceDecal('curio_art_canvas', artFrame, artDecalMat, [frameW - 0.042 * S, frameH - 0.042 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.003, parent: artFrame
        });

        const clocheX = L.shelfW * 0.20;
        const clocheBaseGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.064 * S, 0.016 * S], [0.056 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const clocheBase = makeMesh('curio_cloche_base', clocheBaseGeo, matBack);
        clocheBase.position.set(clocheX, tier1Y - 0.003 * S, zProp);
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
        const crystal = makeMesh('curio_cloche_crystal', crystalGeo, matBrass);
        crystal.position.set(clocheX, tier1Y + 0.062 * S, zProp);
        crystal.rotation.set(0.18, 0.45, 0.12);
        const clocheGlassGeo = makeLatheProfile([
            [0.054 * S, 0.018 * S], [0.054 * S, 0.115 * S], [0.046 * S, 0.148 * S],
            [0.026 * S, 0.168 * S], [0, 0.174 * S]
        ], 16);
        const clocheGlass = markNamedPart(makeMesh('curio_cloche_glass', clocheGlassGeo, matGlass, false));
        clocheGlass.position.set(clocheX, tier1Y - 0.002 * S, zProp);
        animGroup.add(clocheBase, crystal, clocheGlass);
        clocheBaseGeo.dispose();
        clocheGlassGeo.dispose();

        // Tier 2: Potted Succulent Planter + Brass Orbital Astrolabe
        if (L.shelfTiers >= 2 && shelfTopYs[2] !== undefined) {
            const tier2Y = shelfTopYs[2];
            const potX = -L.shelfW * 0.25;
            const potGeo = makeLatheProfile([
                [0, 0], [0.036 * S, 0], [0.052 * S, 0.072 * S], [0.056 * S, 0.088 * S],
                [0.046 * S, 0.088 * S], [0, 0.076 * S]
            ], 12);
            const pot = markNamedPart(makeMesh('curio_planter_pot', potGeo, matPot));
            pot.position.set(potX, tier2Y - 0.003 * S, zProp);
            animGroup.add(pot);
            potGeo.dispose();

            const plantCore = makeMesh('curio_succulent_core', makeSmoothBlob(0.034 * S, { scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15, amp: 0.10, seed: 17 }), matFoliage);
            plantCore.position.set(potX, tier2Y + 0.095 * S, zProp);
            animGroup.add(plantCore);
            for (let li = 0; li < 5; li++) {
                const ang = (li / 5) * Math.PI * 2 + 0.3;
                const leaf = makeMesh(`curio_succulent_leaf_${li + 1}`, makeSmoothBlob(0.022 * S, { scaleX: 0.75, scaleY: 1.35, scaleZ: 0.55, amp: 0.06, seed: 30 + li }), matFoliage);
                leaf.position.set(potX + Math.cos(ang) * 0.030 * S, tier2Y + 0.102 * S, zProp + Math.sin(ang) * 0.030 * S);
                leaf.rotation.set(Math.sin(ang) * 0.55, -ang, -Math.cos(ang) * 0.55);
                animGroup.add(leaf);
            }

            const orbX = L.shelfW * 0.22;
            const orbFootGeo = makeLatheProfile([
                [0, 0], [0.040 * S, 0], [0.012 * S, 0.032 * S], [0.012 * S, 0.054 * S], [0, 0.054 * S]
            ], 10);
            const orbFoot = makeMesh('curio_astrolabe_stand', orbFootGeo, matIron);
            orbFoot.position.set(orbX, tier2Y - 0.003 * S, zProp);
            const orbRingA = makeMesh('curio_astrolabe_ring_a', new THREE.TorusGeometry(0.052 * S, 0.005 * S, 6, 18), matBrass);
            orbRingA.position.set(orbX, tier2Y + 0.104 * S, zProp);
            orbRingA.rotation.set(0.28, 0.35, 0);
            const orbRingB = makeMesh('curio_astrolabe_ring_b', new THREE.TorusGeometry(0.042 * S, 0.0045 * S, 6, 16), matBrass);
            orbRingB.position.set(orbX, tier2Y + 0.104 * S, zProp);
            orbRingB.rotation.set(-0.42, 1.15, 0.22);
            const orbCore = makeMesh('curio_astrolabe_sphere', new THREE.SphereGeometry(0.016 * S, 10, 8), matCeramic);
            orbCore.position.set(orbX, tier2Y + 0.104 * S, zProp);
            animGroup.add(orbFoot, orbRingA, orbRingB, orbCore);
            orbFootGeo.dispose();
        }

        // Tier 3 (when shelfTiers >= 3): Mini Mantle Clock with Circular Dial + Decorative Ceramic Bowl
        if (L.shelfTiers >= 3 && shelfTopYs[3] !== undefined) {
            const tier3Y = shelfTopYs[3];
            const clockX = -L.shelfW * 0.18;
            const rClock = 0.052 * S;
            const clockBodyGeo = makeLatheProfile([
                [0, 0], [rClock, 0], [rClock, 0.038 * S], [rClock * 0.90, 0.046 * S], [0, 0.046 * S]
            ], 16);
            const clockBody = markNamedPart(makeMesh('curio_mantle_clock', clockBodyGeo, matBrass));
            clockBody.rotation.x = Math.PI * 0.5;
            clockBody.position.set(clockX, tier3Y + rClock + 0.008 * S, zProp - 0.022 * S);
            const clockFoot = makeMesh('curio_clock_foot', makeRoundedBox(0.074 * S, 0.018 * S, 0.046 * S, 0.005 * S, 1, L.smooth), matIron);
            clockFoot.position.set(clockX, tier3Y + 0.007 * S, zProp);
            animGroup.add(clockBody, clockFoot);
            clockBodyGeo.dispose();

            const clockFaceMat = makeCanvasDecal('decal_clock_dial', (ctx, w, h) => {
                const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
                ctx.fillStyle = '#FFF9EC';
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#3A2E20';
                ctx.lineWidth = 8;
                ctx.stroke();
                for (let hi = 0; hi < 12; hi++) {
                    const a = (hi / 12) * Math.PI * 2;
                    ctx.beginPath();
                    ctx.moveTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
                    ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
                    ctx.lineWidth = hi % 3 === 0 ? 7 : 3;
                    ctx.stroke();
                }
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(cx + r * 0.46, cy - r * 0.36);
                ctx.lineWidth = 7;
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(cx - r * 0.22, cy - r * 0.60);
                ctx.lineWidth = 5;
                ctx.stroke();
            }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });
            mountSurfaceDecal('curio_clock_dial', clockBody, clockFaceMat, [rClock * 1.62, rClock * 1.62], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
            });

            const bowlX = L.shelfW * 0.20;
            const bowlGeo = makeLatheProfile([
                [0, 0], [0.036 * S, 0], [0.070 * S, 0.044 * S], [0.074 * S, 0.068 * S],
                [0.064 * S, 0.068 * S], [0.030 * S, 0.016 * S], [0, 0.016 * S]
            ], 14);
            const bowl = makeMesh('curio_ceramic_bowl', bowlGeo, matCeramic);
            bowl.position.set(bowlX, tier3Y - 0.003 * S, zProp);
            animGroup.add(bowl);
            bowlGeo.dispose();
        }
    }

    // 6. Standard Sockets & Colliders
    const topShelfY = shelfTopYs[shelfTopYs.length - 1];
    addSocket('top_stack', animGroup, [0, topShelfY, shelfBoardZCenter], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.25, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('wall_mount', animGroup, [0, L.totalH * 0.5, 0], [0, Math.PI, 0], {
        provides: 'prop_small'
    });

    addAutoCollider([backBoard, consoleHousing, topBar], {
        name: 'col_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([drawerBox, drawerFront], {
        name: 'col_shelf_drawer', type: 'box', parentNode: drawerOff, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'wall-back',
        rigMetrics: {}
    });
}