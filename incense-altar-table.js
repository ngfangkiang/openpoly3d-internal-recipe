// Asset: incense_altar_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Ceremonial upturned-scroll altar table with sliding offering drawer, bronze tripod censer,
// lotus candlesticks, heritage tablet stand, and lacquered lower shelf.

export const meta = {
    id: 'incense_altar_table',
    name: 'Incense Altar Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ceremonial_altar', 'openable_drawer', 'surface_placement'],
    sceneTags: ['altar', 'incense', 'table', 'furniture', 'interior', 'lacquer', 'wood', 'east_asian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_lacquer', options: ['vermilion_lacquer', 'rosewood_gilt', 'jade_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.40, min: 1.15, max: 1.65, step: 0.10 },
        offeringTier: { type: 'select', group: 'structure', default: 'full_ceremony', options: ['minimal', 'candles', 'full_ceremony'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Vermilion Ceremony Altar', values: { colorway: 'vermilion_lacquer', accentColor: '', widthSpan: 1.40, offeringTier: 'full_ceremony', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rosewood Table', values: { colorway: 'rosewood_gilt', accentColor: '', widthSpan: 1.15, offeringTier: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Jade Shrine Table', values: { colorway: 'jade_ebony', accentColor: '', widthSpan: 1.65, offeringTier: 'full_ceremony', openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Evening Candlelight', values: { colorway: 'vermilion_lacquer', accentColor: '#FF9E2C', widthSpan: 1.45, offeringTier: 'candles', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rosewood Candle Altar', values: { colorway: 'rosewood_gilt', accentColor: '#00E5FF', widthSpan: 1.30, offeringTier: 'candles', openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['carved_incense_censer', 'lacquer_offering_tray', 'temple_kneeling_cushion', 'wooden_folding_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_lacquer', 'rosewood_gilt', 'jade_ebony'], 'vermilion_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.65, 1.40);
    const offeringTier = pick(options.offeringTier, ['minimal', 'candles', 'full_ceremony'], 'full_ceremony');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, offeringTier, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_lacquer: { wood: '#8F2D28', darkWood: '#521B19', brass: '#D4A24C', bronze: '#5B4938', cloth: '#B8333A', wax: '#D63D38', stone: '#9A978E', fruit: '#F29F4B', glow: '#FF9E2C' },
        rosewood_gilt: { wood: '#6E3B26', darkWood: '#3E2015', brass: '#DFB35C', bronze: '#4F4237', cloth: '#9E2A3B', wax: '#C93B4B', stone: '#A6A298', fruit: '#E88F3C', glow: '#FFB347' },
        jade_ebony: { wood: '#2E343B', darkWood: '#1D2126', brass: '#D6B05A', bronze: '#3F564D', cloth: '#2D6B59', wax: '#D9433B', stone: '#8FA89B', fruit: '#F4A652', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCandles = offeringTier === 'candles' || offeringTier === 'full_ceremony';
    const hasFullCeremony = offeringTier === 'full_ceremony';

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        tableW: widthSpan * S,
        tableH: 0.78 * S,
        tableD: 0.56 * S,
        topThick: 0.052 * S,
        apronH: 0.145 * S,
        legH: 0.742 * S,
        legInsetX: 0.088 * S,
        legInsetZ: 0.075 * S,
        shelfY: 0.20 * S,
        shelfThick: 0.030 * S,
        drawerW: clamp(widthSpan * 0.34, 0.36, 0.52, 0.44) * S,
        drawerH: 0.112 * S,
        drawerD: 0.40 * S,
        drawerStroke: 0.24 * S,
        scrollW: 0.085 * S,
        scrollH: 0.095 * S,
        rCenser: 0.092 * S,
        candleX: clamp(widthSpan * 0.29, 0.32, 0.48, 0.40) * S,
        trayX: clamp(widthSpan * 0.19, 0.21, 0.32, 0.26) * S
    });

    const matWood = makeMat('mat_altar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.54, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_altar_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBronze = makeMat('mat_altar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_altar_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.42, metalness: 0.02
    });
    const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matFruit = makeMat('mat_altar_fruit', 'organic_skin', {
        color: pal.fruit, roughness: 0.46, metalness: 0.02
    });
    const matGlow = makeMat('mat_altar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalApronMat = makeCanvasDecal('decal_altar_apron_motif', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    const decalTabletMat = makeCanvasDecal('decal_altar_tablet_seal', (ctx, w, h) => {
        ctx.fillStyle = '#321412';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB35C';
        ctx.lineWidth = Math.round(w * 0.035);
        ctx.strokeRect(w * 0.07, h * 0.05, w * 0.86, h * 0.90);
        ctx.lineWidth = Math.round(w * 0.014);
        ctx.strokeRect(w * 0.13, h * 0.09, w * 0.74, h * 0.82);
        ctx.save();
        ctx.translate(w * 0.18, h * 0.22);
        drawCivilizationMotif(ctx, w * 0.64, w * 0.64, 'east_asian_wadang', {
            bgColor: '#321412', primaryColor: '#DFB35C', accentColor: '#FFF2C8', transparentBg: true
        });
        ctx.restore();
        ctx.fillStyle = '#DFB35C';
        ctx.fillRect(w * 0.30, h * 0.78, w * 0.40, h * 0.03);
        ctx.fillRect(w * 0.36, h * 0.84, w * 0.28, h * 0.025);
    }, { width: 256, height: 384, transparent: false, roughness: 0.36, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_lacquer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_altar_wood) matByName.mat_altar_wood.color.set(p.wood);
        if (matByName.mat_altar_dark_wood) matByName.mat_altar_dark_wood.color.set(p.darkWood);
        if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
        if (matByName.mat_altar_bronze) matByName.mat_altar_bronze.color.set(p.bronze);
        if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
        if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
        if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
        if (matByName.mat_altar_fruit) matByName.mat_altar_fruit.color.set(p.fruit);
        if (matByName.mat_altar_glow) {
            matByName.mat_altar_glow.color.set(g);
            setDayEmissive(matByName.mat_altar_glow, g, 0.45);
            setNightEmissive(matByName.mat_altar_glow, g, 1.65);
        }
    });

    // ---- Primary Structure: Tabletop & Upturned Scroll Ends ----
    const topCoreW = L.tableW - L.scrollW * 1.4;
    const tabletop = markNamedPart(makeMesh(
        'altar_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(topCoreW, L.topThick, L.tableD, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    tabletop.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const topLip = makeMesh(
        'altar_top_waist_trim',
        makeRoundedBox(topCoreW - 0.04 * S, 0.022 * S, L.tableD - 0.04 * S, 0.006 * S, 1, 2.5),
        matDarkWood
    );
    topLip.position.set(0, L.tableH - L.topThick - 0.008 * S, 0);
    animGroup.add(topLip);

    const scrollPts = [
        [0, 0],
        [L.scrollW * 0.65, 0],
        [L.scrollW, L.scrollH * 0.34],
        [L.scrollW * 0.96, L.scrollH],
        [L.scrollW * 0.60, L.scrollH * 0.98],
        [L.scrollW * 0.42, L.topThick * 0.98],
        [0, L.topThick]
    ];
    const scrollGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, L.tableD * 0.96, 0.007 * S, { axis: 'z', bevelSegments: 2 }));
    const scrollPtsR = scrollPts.map(([x, y]) => [-x, y]).reverse();
    const scrollGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPtsR, L.tableD * 0.96, 0.007 * S, { axis: 'z', bevelSegments: 2 }));

    const scrollL = markNamedPart(makeMesh('altar_scroll_l', scrollGeoL, matDarkWood));
    scrollL.position.set(topCoreW * 0.5 - 0.012 * S, L.tableH - L.topThick, 0);
    const scrollR = markNamedPart(makeMesh('altar_scroll_r', scrollGeoR, matDarkWood));
    scrollR.position.set(-topCoreW * 0.5 + 0.012 * S, L.tableH - L.topThick, 0);
    animGroup.add(scrollL, scrollR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`altar_scroll_cap_${tag}`, makeRoundedBox(0.024 * S, 0.016 * S, L.tableD * 0.92, 0.005 * S, 1, 2.5), matBrass);
        cap.position.set(sgn * (topCoreW * 0.5 + L.scrollW * 0.68), L.tableH - L.topThick + L.scrollH + 0.004 * S, 0);
        animGroup.add(cap);
    }

    // Silk embroidered tabletop runner (flush on tabletop, zero drawer interference)
    const runnerW = topCoreW * 0.78;
    const runnerD = L.tableD * 0.74;
    const runner = markNamedPart(makeMesh('altar_silk_runner', makeRoundedBox(runnerW, 0.008 * S, runnerD, 0.003 * S, 1, 2.6), matCloth));
    runner.position.set(0, L.tableH + 0.004 * S, 0);
    animGroup.add(runner);
    for (const sgn of [-1, 1]) {
        const trimBand = makeMesh(`altar_runner_trim_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.010 * S, runnerD - 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
        trimBand.position.set(sgn * (runnerW * 0.5 - 0.024 * S), L.tableH + 0.005 * S, 0);
        animGroup.add(trimBand);
    }

    // ---- Secondary Structure: Apron Frame, Recessed Panels & Drawer Bay ----
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 - 0.010 * S;
    const frameSpanX = topCoreW - L.legInsetX * 1.4;
    const frameSpanZ = L.tableD - L.legInsetZ * 1.4;

    const apronBack = markNamedPart(makeMesh(
        'altar_apron_back',
        makeRecessedPanel(frameSpanX, L.apronH, 0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, apronY, -frameSpanZ * 0.5 + 0.018 * S);
    animGroup.add(apronBack);

    const rearMedallion = makeMesh('altar_rear_plaque', makeRoundedBox(0.22 * S, 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.5), matBrass);
    rearMedallion.position.set(0, apronY, -frameSpanZ * 0.5 - 0.004 * S);
    animGroup.add(rearMedallion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `altar_apron_side_${tag}`,
            makeRecessedPanel(0.036 * S, L.apronH, frameSpanZ - 0.04 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sgn * (frameSpanX * 0.5 - 0.018 * S), apronY, 0);
        animGroup.add(sideApron);
    }

    const sideBayW = Math.max(0.18 * S, (frameSpanX - L.drawerW - 0.06 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayX = sgn * (L.drawerW * 0.5 + sideBayW * 0.5 + 0.016 * S);
        const frontBay = markNamedPart(makeMesh(
            `altar_apron_front_${tag}`,
            makeRecessedPanel(sideBayW, L.apronH, 0.036 * S, 0.022 * S, 0.015 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        ));
        frontBay.position.set(bayX, apronY, frameSpanZ * 0.5 - 0.018 * S);
        animGroup.add(frontBay);

        const rMotif = Math.min(sideBayW * 0.42, L.apronH * 0.56);
        mountSurfaceDecal(`altar_front_motif_${tag}`, frontBay, decalApronMat, [rMotif, rMotif], {
            face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.015 * S, surfaceOffset: 0.003
        });

        const cornerBracket = makeMesh(`altar_corner_bracket_${tag}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        cornerBracket.position.set(sgn * (frameSpanX * 0.5 - 0.032 * S), apronY + L.apronH * 0.25, frameSpanZ * 0.5 + 0.004 * S);
        animGroup.add(cornerBracket);
    }

    // Recessed drawer housing cavity behind the sliding center drawer
    const drawerBay = makeMesh(
        'altar_drawer_housing',
        makeRecessedPanel(L.drawerW + 0.032 * S, L.apronH, L.drawerD + 0.02 * S, 0.016 * S, L.drawerD * 0.92, 0.004 * S, { upAxis: '+z' }),
        matDarkWood
    );
    drawerBay.position.set(0, apronY, frameSpanZ * 0.5 - (L.drawerD + 0.02 * S) * 0.5);
    animGroup.add(drawerBay);

    // ---- Prismatic Sliding Offering Drawer ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, apronY, frameSpanZ * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'altar_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matDarkWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'altar_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.008 * S);

    const pullPlateGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.008 * S], [0, 0.010 * S]], 12);
    const pullPlate = makeMesh('altar_drawer_escutcheon', pullPlateGeo, matBrass);
    pullPlate.rotation.x = Math.PI * 0.5;
    pullPlate.position.set(0, 0, 0.020 * S);
    pullPlateGeo.dispose();

    const ringPts = [];
    const rRing = 0.022 * S;
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing - rRing * 0.65, 0.030 * S]);
    }
    const pullRing = makeMesh('altar_drawer_pull_ring', makeTaperedTube(ringPts, 0.0045 * S, 16, 8, { closed: true }), matBrass);

    // Interior props inside the drawer (spare incense bundle + silk pouch)
    const spareBundle = makeMesh('altar_drawer_incense_bundle', makeRoundedBox(0.20 * S, 0.024 * S, 0.042 * S, 0.008 * S, 1, 2.5), matCloth);
    spareBundle.position.set(-0.06 * S, -L.drawerH * 0.24, -L.drawerD * 0.45);
    spareBundle.rotation.y = 0.06;
    const spareTies = makeMesh('altar_drawer_bundle_tie', makeRoundedBox(0.022 * S, 0.028 * S, 0.046 * S, 0.004 * S, 1, 2.4), matBrass);
    spareTies.position.set(-0.06 * S, -L.drawerH * 0.24, -L.drawerD * 0.45);
    spareTies.rotation.y = 0.06;
    const sparePouch = makeMesh('altar_drawer_pouch', makeRoundedBox(0.095 * S, 0.026 * S, 0.085 * S, 0.010 * S, 2, 2.3), matWax);
    sparePouch.position.set(0.09 * S, -L.drawerH * 0.24, -L.drawerD * 0.48);
    sparePouch.rotation.y = -0.14;
    drawerOff.add(drawerBox, drawerFront, pullPlate, pullRing, spareBundle, spareTies, sparePouch);

    // ---- Legs, Brass Ferrules, Stretchers & Lower Shelf ----
    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.027 * S, 0.035 * S], [0.022 * S, 0.070 * S],
        [0.026 * S, L.shelfY], [0.030 * S, L.shelfY + 0.025 * S],
        [0.025 * S, L.legH - 0.16 * S], [0.032 * S, L.legH - 0.12 * S],
        [0.034 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.029 * S, 0.048 * S], [0.024 * S, 0.056 * S], [0, 0.056 * S]], 12);

    const legX = frameSpanX * 0.5 - 0.020 * S;
    const legZ = frameSpanZ * 0.5 - 0.020 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`altar_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`altar_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `altar_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.shelfY, -legZ],
            [sx * legX, L.shelfY, legZ],
            0.016 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `altar_front_stretcher_${sz > 0 ? 'f' : 'b'}`,
            [-legX, L.shelfY, sz * legZ],
            [legX, L.shelfY, sz * legZ],
            0.016 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S }
        );
    }

    const lowerShelf = markNamedPart(makeMesh(
        'altar_lower_shelf',
        makeRoundedBox(legX * 2 - 0.02 * S, L.shelfThick, legZ * 2 - 0.02 * S, 0.008 * S, 2, L.smooth),
        matWood
    ));
    lowerShelf.position.set(0, L.shelfY + 0.004 * S, 0);
    animGroup.add(lowerShelf);

    // Lower shelf storage props (lacquered incense box + rolled scroll tube)
    const shelfTopY = L.shelfY + 0.004 * S + L.shelfThick * 0.5;
    const storageBox = makeMesh('altar_shelf_incense_box', makeRoundedBox(0.24 * S, 0.072 * S, 0.14 * S, 0.009 * S, 2, 2.4), matDarkWood);
    storageBox.position.set(-legX * 0.42, shelfTopY + 0.036 * S, 0.01 * S);
    storageBox.rotation.y = (rand() - 0.5) * 0.08;
    const boxClasp = makeMesh('altar_shelf_box_clasp', makeRoundedBox(0.038 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.4), matBrass);
    boxClasp.position.set(-legX * 0.42, shelfTopY + 0.044 * S, 0.081 * S);
    animGroup.add(storageBox, boxClasp);

    const scrollTubeGeo = makeLatheProfile([
        [0, -0.14 * S], [0.022 * S, -0.14 * S], [0.024 * S, -0.11 * S],
        [0.020 * S, 0], [0.024 * S, 0.11 * S], [0.022 * S, 0.14 * S], [0, 0.14 * S]
    ], 10);
    const scrollTube = makeMesh('altar_shelf_scroll_tube', scrollTubeGeo, matCloth);
    scrollTube.rotation.set(0, 0.18, Math.PI * 0.5);
    scrollTube.position.set(legX * 0.36, shelfTopY + 0.023 * S, -0.02 * S);
    animGroup.add(scrollTube);
    scrollTubeGeo.dispose();

    // ---- Hero Centerpiece: Bronze Tripod Incense Censer ----
    const censerGroup = makeGroup('altar_censer_group');
    const runnerTopY = L.tableH + 0.008 * S;
    censerGroup.position.set(0, runnerTopY - 0.002 * S, 0.03 * S);
    animGroup.add(censerGroup);

    const censerLegGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.015 * S, 0.020 * S], [0.019 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const cLeg = makeMesh(`altar_censer_leg_${i + 1}`, censerLegGeo, matBronze);
        cLeg.position.set(Math.cos(ang) * L.rCenser * 0.56, 0, Math.sin(ang) * L.rCenser * 0.56);
        censerGroup.add(cLeg);
    }
    censerLegGeo.dispose();

    const censerBodyGeo = makeLatheProfile([
        [0, 0.034 * S], [L.rCenser * 0.62, 0.038 * S], [L.rCenser * 0.98, 0.072 * S],
        [L.rCenser, 0.106 * S], [L.rCenser * 0.84, 0.132 * S], [L.rCenser * 0.94, 0.146 * S],
        [L.rCenser * 0.78, 0.148 * S], [L.rCenser * 0.72, 0.118 * S], [0, 0.116 * S]
    ], 18);
    const censerBody = markNamedPart(makeMesh('altar_censer_body', censerBodyGeo, matBronze));
    censerGroup.add(censerBody);
    censerBodyGeo.dispose();

    const censerRimGeo = makeLatheProfile([
        [L.rCenser * 0.84, 0.132 * S], [L.rCenser * 0.98, 0.140 * S],
        [L.rCenser * 0.96, 0.150 * S], [L.rCenser * 0.80, 0.148 * S]
    ], 18);
    const censerRim = makeMesh('altar_censer_rim', censerRimGeo, matBrass);
    censerGroup.add(censerRim);
    censerRimGeo.dispose();

    const ashBedGeo = makeLatheProfile([
        [0, 0.114 * S], [L.rCenser * 0.72, 0.116 * S], [L.rCenser * 0.54, 0.134 * S], [0, 0.139 * S]
    ], 14);
    const ashBed = makeMesh('altar_censer_ash', ashBedGeo, matStone);
    censerGroup.add(ashBed);
    ashBedGeo.dispose();

    for (const sgn of [-1, 1]) {
        const earPts = [
            [sgn * L.rCenser * 0.86, 0.088 * S, 0],
            [sgn * L.rCenser * 1.24, 0.108 * S, 0],
            [sgn * L.rCenser * 1.22, 0.156 * S, 0],
            [sgn * L.rCenser * 0.88, 0.142 * S, 0]
        ];
        const ear = makeMesh(`altar_censer_ear_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(earPts, 0.0085 * S, 12, 8), matBrass);
        censerGroup.add(ear);
    }

    // Three incense sticks with glowing ember tips
    const stickOffsets = [[-0.018 * S, 0.004 * S], [0, -0.005 * S], [0.018 * S, 0.004 * S]];
    for (let i = 0; i < stickOffsets.length; i++) {
        const [sx, sz] = stickOffsets[i];
        const stickH = (0.135 + i * 0.006) * S;
        const stickGeo = makeLatheProfile([[0, 0], [0.003 * S, 0], [0.0025 * S, stickH], [0, stickH]], 6);
        const stick = makeMesh(`altar_incense_stick_${i + 1}`, stickGeo, matDarkWood);
        stick.position.set(sx, 0.125 * S, sz);
        stick.rotation.set((rand() - 0.5) * 0.09, 0, (i - 1) * 0.07 + (rand() - 0.5) * 0.05);
        const ember = makeMesh(`altar_incense_ember_${i + 1}`, new THREE.SphereGeometry(0.0042 * S, 6, 5), matGlow, false);
        ember.position.set(0, stickH, 0);
        stick.add(ember);
        censerGroup.add(stick);
        stickGeo.dispose();
    }

    // ---- Structure Option 1: Twin Brass Lotus Candlesticks ----
    if (hasCandles) {
        const holderGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.044 * S, 0.016 * S], [0.016 * S, 0.032 * S],
            [0.013 * S, 0.082 * S], [0.024 * S, 0.098 * S], [0.042 * S, 0.118 * S],
            [0.036 * S, 0.126 * S], [0, 0.116 * S]
        ], 14);
        const waxGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.019 * S, 0.105 * S], [0.015 * S, 0.118 * S], [0, 0.118 * S]
        ], 12);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.010 * S], [0.011 * S, 0.022 * S], [0.005 * S, 0.038 * S], [0, 0.046 * S]
        ], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const holder = markNamedPart(makeMesh(`altar_candlestick_${tag}`, holderGeo, matBrass));
            holder.position.set(sgn * L.candleX, runnerTopY - 0.002 * S, 0.04 * S);
            const wax = makeMesh(`altar_candle_wax_${tag}`, waxGeo, matWax);
            wax.position.set(0, 0.114 * S, 0);
            const flame = makeMesh(`altar_candle_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(0, 0.230 * S, 0);
            holder.add(wax, flame);
            animGroup.add(holder);
        }
        holderGeo.dispose();
        waxGeo.dispose();
        flameGeo.dispose();
    }

    // ---- Structure Option 2: Ceremonial Tablet Stand, Offering Tray & Chime Bowl ----
    if (hasFullCeremony) {
        const tabletZ = -L.tableD * 0.27;
        const plinthBase = markNamedPart(makeMesh('altar_tablet_plinth_low', makeRoundedBox(0.20 * S, 0.028 * S, 0.095 * S, 0.006 * S, 2, 2.5), matDarkWood));
        plinthBase.position.set(0, runnerTopY + 0.012 * S, tabletZ);
        const plinthStep = makeMesh('altar_tablet_plinth_top', makeRoundedBox(0.16 * S, 0.022 * S, 0.072 * S, 0.005 * S, 2, 2.5), matBrass);
        plinthStep.position.set(0, runnerTopY + 0.034 * S, tabletZ);
        animGroup.add(plinthBase, plinthStep);

        const tabletPts = [
            [-0.068 * S, 0], [0.068 * S, 0], [0.068 * S, 0.21 * S],
            [0.052 * S, 0.255 * S], [0, 0.278 * S], [-0.052 * S, 0.255 * S], [-0.068 * S, 0.21 * S]
        ];
        const tabletBoard = markNamedPart(makeMesh(
            'altar_tablet_board',
            bakeConvexEdgeHighlight(makeBeveledExtrude(tabletPts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 })),
            matWood
        ));
        tabletBoard.position.set(0, runnerTopY + 0.042 * S, tabletZ);
        animGroup.add(tabletBoard);

        mountSurfaceDecal('altar_tablet_decal', tabletBoard, decalTabletMat, [0.105 * S, 0.175 * S], {
            face: '+z', surfaceOffset: 0.004, offsetUV: [0, -0.012 * S]
        });

        // Asymmetric Footed Offering Tray with 3 stylized fruit offerings on -X
        const trayGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.032 * S, 0.022 * S], [0.026 * S, 0.038 * S],
            [0.096 * S, 0.048 * S], [0.104 * S, 0.062 * S], [0.092 * S, 0.064 * S], [0, 0.052 * S]
        ], 16);
        const offeringTray = markNamedPart(makeMesh('altar_offering_tray', trayGeo, matDarkWood));
        offeringTray.position.set(-L.trayX, runnerTopY - 0.002 * S, -0.06 * S);
        animGroup.add(offeringTray);
        trayGeo.dispose();

        const fruitCoords = [[-0.028 * S, 0.018 * S], [0.028 * S, 0.016 * S], [0, -0.024 * S]];
        for (let i = 0; i < fruitCoords.length; i++) {
            const [fx, fz] = fruitCoords[i];
            const fruit = makeMesh(`altar_offering_fruit_${i + 1}`, makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 0.92, seed: 30 + i }), matFruit);
            fruit.position.set(fx, 0.070 * S, fz);
            offeringTray.add(fruit);
        }

        // Ceremonial Brass Chime Bowl + Mallet on +X for balanced asymmetry
        const chimeGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.056 * S, 0.022 * S], [0.062 * S, 0.052 * S],
            [0.056 * S, 0.056 * S], [0.048 * S, 0.024 * S], [0, 0.016 * S]
        ], 14);
        const chimePad = makeMesh('altar_chime_cushion', makeRoundedBox(0.11 * S, 0.018 * S, 0.11 * S, 0.008 * S, 2, 2.3), matCloth);
        chimePad.position.set(L.trayX, runnerTopY + 0.008 * S, -0.07 * S);
        const chimeBowl = markNamedPart(makeMesh('altar_chime_bowl', chimeGeo, matBrass));
        chimeBowl.position.set(L.trayX, runnerTopY + 0.015 * S, -0.07 * S);
        const mallet = makeMesh('altar_chime_mallet', makeRoundedBox(0.12 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.4), matDarkWood);
        mallet.position.set(L.trayX + 0.02 * S, runnerTopY + 0.008 * S, 0.02 * S);
        mallet.rotation.y = 0.38;
        animGroup.add(chimePad, chimeBowl, mallet);
        chimeGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, shelfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_altar_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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