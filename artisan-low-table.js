// Asset: artisan_low_table | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'artisan_low_table',
    name: 'Artisan Low Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['low_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['low_table', 'coffee_table', 'chabudai', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'hinoki_cream', 'charcoal_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.50, step: 0.10 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Walnut Low Table', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.20, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hinoki Table', values: { colorway: 'hinoki_cream', accentColor: '', widthSpan: 0.90, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Lacquer Lounge', values: { colorway: 'charcoal_lacquer', accentColor: '', widthSpan: 1.50, hasLowerShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Tea Lantern', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 1.30, hasLowerShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Open Chabudai', values: { colorway: 'hinoki_cream', accentColor: '#00E5FF', widthSpan: 1.10, hasLowerShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['floor_zabuton_cushion', 'artisan_tea_set', 'shoji_floor_lamp', 'low_media_credenza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'hinoki_cream', 'charcoal_lacquer'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.50, 1.20);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#8B5A32', woodDark: '#5C381C', brass: '#D4A24C', cloth: '#3B6E5C', ceramic: '#E8DEC8', tea: '#6B8E4E', basket: '#C79F6B', bookA: '#C93B4B', bookB: '#2F6FD6', glow: '#FF9E2C' },
        hinoki_cream: { wood: '#D9B98B', woodDark: '#A88254', brass: '#C8A65C', cloth: '#2F6FD6', ceramic: '#F4F1EA', tea: '#7CA35B', basket: '#B89262', bookA: '#3B8C5A', bookB: '#D4A24C', glow: '#FFF0A8' },
        charcoal_lacquer: { wood: '#3A3E46', woodDark: '#23262C', brass: '#D9AE59', cloth: '#B83A4B', ceramic: '#D8E2DC', tea: '#88A65E', basket: '#8E6D4B', bookA: '#D4A24C', bookB: '#3B6E5C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableH = 0.42 * S;
    const tableD = 0.68 * S;
    const topThick = 0.046 * S;
    const apronH = 0.092 * S;
    const apronY = tableH - topThick - apronH * 0.5 + 0.006 * S;
    const legH = tableH - topThick + 0.014 * S;
    const drawerW = Math.min(0.42 * S, tableW * 0.44);

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, apronH, apronY, legH,
        shelfY: 0.132 * S,
        legInsetX: 0.088 * S, legInsetZ: 0.084 * S,
        drawerW, drawerH: 0.072 * S, drawerD: 0.44 * S, drawerStroke: 0.25 * S,
        hasLowerShelf: hasLowerShelf ? 1 : 0,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.45)
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_table_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_table_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy' });
    const matTea = makeMat('mat_table_tea', 'primary_surface', { color: pal.tea, roughness: 0.12, metalness: 0.05 });
    const matBasket = makeMat('mat_table_basket', 'wood_natural', { color: pal.basket, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matBookA = makeMat('mat_table_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_table_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', { color: '#DDF2FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMakerDecal = makeCanvasDecal('mat_table_maker_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3A2616';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C472';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7DF9C';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KOBO', w * 0.5, h * 0.42, w * 0.62);
        ctx.font = `600 ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('CRAFT', w * 0.5, h * 0.64, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_basket) matByName.mat_table_basket.color.set(p.basket);
        if (matByName.mat_table_book_a) matByName.mat_table_book_a.color.set(p.bookA);
        if (matByName.mat_table_book_b) matByName.mat_table_book_b.color.set(p.bookB);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.22);
            setNightEmissive(matByName.mat_table_glow, g, 1.55);
        }
    });

    // Primary tabletop + stepped underside bevel molding
    const topMesh = markNamedPart(makeMesh('table_top_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, L.smooth)), matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const underTrim = makeMesh('table_top_under_bevel', makeRoundedBox(L.tableW - 0.036 * S, 0.016 * S, L.tableD - 0.036 * S, 0.006 * S, 1, 2.5), matWoodDark);
    underTrim.position.set(0, L.tableH - L.topThick - 0.004 * S, 0);
    animGroup.add(topMesh, underTrim);

    // Woven runner across tabletop center
    const runnerW = Math.min(0.28 * S, L.tableW * 0.26);
    const runner = markNamedPart(makeMesh('table_woven_runner', makeRoundedBox(runnerW, 0.008 * S, L.tableD - 0.04 * S, 0.003 * S, 1, 2.5), matCloth));
    runner.position.set(0.06 * S, L.tableH + 0.003 * S, 0);
    animGroup.add(runner);
    for (const sz of [-1, 1]) {
        const trimBar = makeMesh(`table_runner_trim_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(runnerW + 0.006 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        trimBar.position.set(0.06 * S, L.tableH + 0.004 * S, sz * (L.tableD * 0.5 - 0.03 * S));
        animGroup.add(trimBar);
    }

    // Apron enclosure: recessed back panel (-Z) + side aprons + front framing rails + drawer cavity floor
    const apronBackW = L.tableW - L.legInsetX * 2 + 0.02 * S;
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(apronBackW, L.apronH, 0.034 * S, 0.020 * S, 0.014 * S, 0.005 * S), matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    const makerMedallion = makeMesh('table_maker_plaque', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.005 * S], [0.022 * S, 0.009 * S], [0, 0.009 * S]], 16), matBrass);
    makerMedallion.rotation.x = -Math.PI * 0.5;
    mountOnBounds(makerMedallion, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_maker_decal', makerMedallion, matMakerDecal, [0.040 * S, 0.040 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup });

    const sideApronD = L.tableD - L.legInsetZ * 2 + 0.02 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.034 * S, L.apronH, sideApronD, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matWood);
        sideApron.position.set(sx * (L.tableW * 0.5 - L.legInsetX), L.apronY, 0);
        animGroup.add(sideApron);
    }

    const frontSideW = Math.max(0.06 * S, (apronBackW - L.drawerW - 0.024 * S) * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const frontPanel = makeMesh(`table_apron_front_${tag}`, makeRoundedBox(frontSideW, L.apronH, 0.032 * S, 0.006 * S, 1, 2.5), matWood);
        frontPanel.position.set(sx * (L.drawerW * 0.5 + 0.012 * S + frontSideW * 0.5), L.apronY, L.tableD * 0.5 - L.legInsetZ);
        animGroup.add(frontPanel);
    }

    const cavityFloor = makeMesh('table_drawer_cavity_floor', makeRoundedBox(L.drawerW + 0.04 * S, 0.016 * S, L.drawerD + 0.04 * S, 0.004 * S, 1, 2.5), matWoodDark);
    cavityFloor.position.set(0, L.apronY - L.apronH * 0.5 + 0.004 * S, L.tableD * 0.5 - L.legInsetZ - L.drawerD * 0.5);
    animGroup.add(cavityFloor);

    // 4 turned legs with brass ferrules, corner brackets & continuous side stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.045 * S], [0.028 * S, L.legH * 0.55],
        [0.033 * S, L.legH - 0.03 * S], [0.031 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.022 * S, 0.052 * S], [0.019 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const bracketGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const xPos = sx * (L.tableW * 0.5 - L.legInsetX);
        for (const sz of [-1, 1]) {
            const zPos = sz * (L.tableD * 0.5 - L.legInsetZ);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(xPos, 0, zPos);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(xPos, 0, zPos);
            const brk = makeMesh(`table_corner_bracket_${tag}`, bracketGeo, matBrass);
            brk.position.set(xPos, L.apronY - L.apronH * 0.25, zPos);
            animGroup.add(leg, fer, brk);
        }
        makeStrutBetween(
            `table_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [xPos, L.shelfY, -L.tableD * 0.5 + L.legInsetZ],
            [xPos, L.shelfY, L.tableD * 0.5 - L.legInsetZ],
            0.015 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    bracketGeo.dispose();

    // Articulated sliding drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.tableD * 0.5 - L.legInsetZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.004 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0.002 * S, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0.002 * S, 0.010 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0.002 * S, 0.028 * S);
    const coasterStack = makeMesh('table_drawer_coasters', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0, 0.022 * S]], 12), matBasket);
    coasterStack.position.set(-0.08 * S, -L.drawerH * 0.28, -L.drawerD * 0.42);
    drawerOff.add(drawerBox, drawerFront, drawerPull, coasterStack);

    for (const sx of [-1, 1]) {
        const stud = makeMesh(`table_drawer_stud_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
        stud.position.set(sx * 0.046 * S, 0.002 * S, 0.022 * S);
        drawerOff.add(stud);
    }

    // Optional lower slatted shelf + woven basket & art books
    if (L.hasLowerShelf) {
        const spanHalfX = L.tableW * 0.5 - L.legInsetX;
        const railZ = L.tableD * 0.5 - L.legInsetZ - 0.09 * S;
        for (const sz of [-1, 1]) {
            makeStrutBetween(`table_shelf_rail_${sz > 0 ? 'f' : 'b'}`, [-spanHalfX, L.shelfY, sz * railZ], [spanHalfX, L.shelfY, sz * railZ], 0.013 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
        }
        const slatCount = 5;
        const slatSpanW = (spanHalfX - 0.05 * S) * 2;
        const slatD = 0.068 * S;
        const slatGap = (railZ * 2) / (slatCount - 1);
        for (let i = 0; i < slatCount; i++) {
            const zSlat = -railZ + i * slatGap;
            const slat = makeMesh(`table_shelf_slat_${i + 1}`, makeRoundedBox(slatSpanW, 0.016 * S, slatD, 0.005 * S, 1, 2.5), matWood);
            slat.position.set(0, L.shelfY + 0.014 * S, zSlat);
            animGroup.add(slat);
        }
        const shelfTopY = L.shelfY + 0.022 * S;
        const basketW = Math.min(0.28 * S, L.tableW * 0.26);
        const basket = markNamedPart(makeMesh('table_shelf_basket', makeRecessedPanel(basketW, 0.095 * S, 0.24 * S, 0.018 * S, 0.072 * S, 0.008 * S, { upAxis: '+y' }), matBasket));
        basket.position.set(-L.tableW * 0.20, shelfTopY + 0.044 * S, 0.01 * S);
        basket.rotation.y = (rand() - 0.5) * 0.08;
        const bookBot = makeMesh('table_shelf_book_bot', makeRoundedBox(0.22 * S, 0.026 * S, 0.16 * S, 0.004 * S, 1, 2.5), matBookA);
        bookBot.position.set(L.tableW * 0.18, shelfTopY + 0.012 * S, -0.02 * S);
        bookBot.rotation.y = 0.06;
        const bookTop = makeMesh('table_shelf_book_top', makeRoundedBox(0.19 * S, 0.022 * S, 0.14 * S, 0.004 * S, 1, 2.5), matBookB);
        bookTop.position.set(L.tableW * 0.175, shelfTopY + 0.035 * S, -0.018 * S);
        bookTop.rotation.y = -0.09;
        animGroup.add(basket, bookBot, bookTop);
    }

    // Tabletop artisan tea tray + ceramic teapot + 2 teacups
    const trayX = -L.tableW * 0.21;
    const trayZ = 0.03 * S;
    const trayMesh = markNamedPart(makeMesh('table_tea_tray', makeRecessedPanel(0.32 * S, 0.024 * S, 0.22 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    trayMesh.position.set(trayX, L.tableH + 0.010 * S, trayZ);
    trayMesh.rotation.y = 0.04;
    animGroup.add(trayMesh);

    const trayFloorY = L.tableH + 0.008 * S;
    const potX = trayX - 0.055 * S;
    const potZ = trayZ - 0.012 * S;
    const potBodyGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.058 * S, 0.036 * S], [0.056 * S, 0.072 * S],
        [0.038 * S, 0.094 * S], [0.034 * S, 0.102 * S], [0, 0.102 * S]
    ], 14);
    const potLidGeo = makeLatheProfile([
        [0, 0], [0.033 * S, 0], [0.028 * S, 0.014 * S], [0.010 * S, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const potBody = markNamedPart(makeMesh('table_teapot_body', potBodyGeo, matCeramic));
    potBody.position.set(potX, trayFloorY, potZ);
    const potLid = makeMesh('table_teapot_lid', potLidGeo, matCeramic);
    potLid.position.set(potX, trayFloorY + 0.098 * S, potZ);
    const potSpout = makeMesh('table_teapot_spout', makeTaperedTube([
        [potX + 0.042 * S, trayFloorY + 0.042 * S, potZ],
        [potX + 0.078 * S, trayFloorY + 0.068 * S, potZ],
        [potX + 0.090 * S, trayFloorY + 0.094 * S, potZ]
    ], [0.013 * S, 0.009 * S, 0.006 * S], 10, 8), matCeramic);
    const potHandle = makeMesh('table_teapot_handle', makeTaperedTube([
        [potX - 0.044 * S, trayFloorY + 0.076 * S, potZ],
        [potX - 0.084 * S, trayFloorY + 0.068 * S, potZ],
        [potX - 0.082 * S, trayFloorY + 0.034 * S, potZ],
        [potX - 0.044 * S, trayFloorY + 0.028 * S, potZ]
    ], 0.007 * S, 12, 8), matBrass);
    animGroup.add(potBody, potLid, potSpout, potHandle);
    potBodyGeo.dispose();
    potLidGeo.dispose();

    const cupGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.025 * S, 0.026 * S], [0.027 * S, 0.044 * S],
        [0.023 * S, 0.044 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const teaDiscGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.021 * S, 0.004 * S], [0, 0.004 * S]], 10);
    const cupOffsets = [[0.072 * S, -0.034 * S], [0.082 * S, 0.038 * S]];
    for (let i = 0; i < cupOffsets.length; i++) {
        const [cx, cz] = cupOffsets[i];
        const cup = makeMesh(`table_teacup_${i + 1}`, cupGeo, matCeramic);
        cup.position.set(trayX + cx, trayFloorY, trayZ + cz);
        const teaFill = makeMesh(`table_teacup_tea_${i + 1}`, teaDiscGeo, matTea);
        teaFill.position.set(trayX + cx, trayFloorY + 0.034 * S, trayZ + cz);
        animGroup.add(cup, teaFill);
    }
    cupGeo.dispose();
    teaDiscGeo.dispose();

    // Mini brass & frosted-glass tabletop tea lantern (asymmetric focal accent + localized night glow)
    const lanX = L.tableW * 0.30;
    const lanZ = -0.14 * S;
    const lanBase = markNamedPart(makeMesh('table_lantern_base', makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]
    ], 14), matBrass));
    lanBase.position.set(lanX, L.tableH - 0.002 * S, lanZ);
    const lanGlass = makeMesh('table_lantern_glass', makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.045 * S, 0.060 * S], [0.038 * S, 0.118 * S], [0, 0.118 * S]
    ], 14), matGlass, false);
    lanGlass.position.set(lanX, L.tableH + 0.018 * S, lanZ);
    const lanFlame = makeMesh('table_lantern_flame', makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.015 * S, 0.018 * S], [0.008 * S, 0.044 * S], [0, 0.054 * S]
    ], 10), matGlow, false);
    lanFlame.position.set(lanX, L.tableH + 0.024 * S, lanZ);
    const lanCap = makeMesh('table_lantern_cap', makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.042 * S, 0.018 * S], [0.016 * S, 0.030 * S], [0, 0.032 * S]
    ], 14), matBrass);
    lanCap.position.set(lanX, L.tableH + 0.132 * S, lanZ);
    animGroup.add(lanBase, lanGlass, lanFlame, lanCap);

    // Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0.06 * S, L.tableH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.24, L.tableH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.010 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_low_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}