// Asset: library_book_trolley | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Rolling wood-and-brass library book cart with slide-out sorting drawer, tilted book load, and clip-on reading lamp.
// Ergonomic top sorting deck at 0.78 m, recessed end/rear paneling, rubber corner bumpers, and 4 swivel casters.

export const meta = {
    id: 'library_book_trolley',
    name: 'Library Book Trolley',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['book_storage', 'rolling_cart', 'openable_drawer', 'surface_placement'],
    sceneTags: ['library', 'book_trolley', 'cart', 'campus', 'school', 'furniture', 'books', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'campus_teal', 'archive_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.18, step: 0.08 },
        hasBookLoad: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Trolley', values: { colorway: 'heritage_oak', accentColor: '', cartLength: 0.96, hasBookLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Empty Compact Cart', values: { colorway: 'campus_teal', accentColor: '', cartLength: 0.78, hasBookLoad: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Cart', values: { colorway: 'archive_slate', accentColor: '', cartLength: 1.18, hasBookLoad: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Reshelving', values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', cartLength: 0.96, hasBookLoad: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Campus Teal Empty', values: { colorway: 'campus_teal', accentColor: '#00E5FF', cartLength: 1.06, hasBookLoad: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_desk', 'wooden_bookshelf_arch', 'campus_study_chair', 'brass_banker_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'campus_teal', 'archive_slate'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartLength = clamp(options.cartLength, 0.78, 1.18, 0.96);
    const hasBookLoad = options.hasBookLoad !== undefined ? Boolean(options.hasBookLoad) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartLength, hasBookLoad, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.4;

    const PALETTES = {
        heritage_oak: { wood: '#8C5B32', trim: '#633D1F', brass: '#D4A24C', frame: '#323842', rubber: '#262A30', glow: '#FF9E2C', plaque: '#2D241C', label: '#F6E3B4' },
        campus_teal: { wood: '#356D6E', trim: '#254E50', brass: '#C8D1DA', frame: '#2E343D', rubber: '#23282E', glow: '#FFF2A6', plaque: '#1D393B', label: '#EAF4F4' },
        archive_slate: { wood: '#4A5260', trim: '#323844', brass: '#D4A24C', frame: '#22262E', rubber: '#1D2026', glow: '#00E5FF', plaque: '#232830', label: '#E8EEF5' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cartW: cartLength * S,
        cartD: 0.48 * S,
        endThick: 0.044 * S,
        rCaster: 0.048 * S,
        casterDeckY: 0.125 * S,
        deckThick: 0.038 * S,
        shelfMidY: 0.445 * S,
        topDeckY: 0.78 * S,
        endTopY: 0.90 * S,
        handleTopY: 1.01 * S,
        drawerW: Math.min(0.46, cartLength * 0.50) * S,
        drawerH: 0.095 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S
    });

    const innerW = L.cartW - L.endThick * 2;
    const innerD = L.cartD - 0.06 * S;

    const matWood = makeMat('mat_trolley_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_trolley_trim', 'secondary_trim', { color: pal.trim, roughness: 0.64, metalness: 0.04 });
    const matBrass = makeMat('mat_trolley_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_trolley_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_trolley_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber' });
    const matPlaque = makeMat('mat_trolley_plaque', 'secondary_trim', { color: pal.plaque, roughness: 0.44, metalness: 0.14 });
    const matPages = makeMat('mat_book_pages', 'primary_surface', { color: '#F5EBD6', roughness: 0.86, metalness: 0.0 });
    const matBookRed = makeMat('mat_book_red', 'cloth_accent', { color: '#B83A46', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookBlue = makeMat('mat_book_blue', 'cloth_accent', { color: '#2F63A8', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookGreen = makeMat('mat_book_green', 'cloth_accent', { color: '#387A52', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookOchre = makeMat('mat_book_ochre', 'cloth_accent', { color: '#C68B3A', roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matBookPlum = makeMat('mat_book_plum', 'cloth_accent', { color: '#6E4278', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_trolley_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const makeLabelDecal = (name, title, subtitle) => makeCanvasDecal(name, (ctx, w, h) => {
        ctx.fillStyle = pal.plaque;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(6, Math.round(h * 0.055));
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.label;
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, w * 0.5, h * 0.38, w * 0.84);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px monospace';
        ctx.fillText(subtitle, w * 0.5, h * 0.72, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12, transparent: false });

    const matFrontSign = makeLabelDecal('mat_sign_front', 'LIBRARY RETURN', 'DEWEY 800-899 · CART 04');
    const matRearSign = makeLabelDecal('mat_sign_rear', 'ARCHIVE EXPRESS', 'HANDLE WITH CARE');

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trolley_wood) matByName.mat_trolley_wood.color.set(p.wood);
        if (matByName.mat_trolley_trim) matByName.mat_trolley_trim.color.set(p.trim);
        if (matByName.mat_trolley_brass) matByName.mat_trolley_brass.color.set(p.brass);
        if (matByName.mat_trolley_frame) matByName.mat_trolley_frame.color.set(p.frame);
        if (matByName.mat_trolley_plaque) matByName.mat_trolley_plaque.color.set(p.plaque);
        if (matByName.mat_trolley_glow) {
            matByName.mat_trolley_glow.color.set(g);
            setDayEmissive(matByName.mat_trolley_glow, g, 0.22);
            setNightEmissive(matByName.mat_trolley_glow, g, 1.55);
        }
    });

    // Bottom plinth deck & corner rubber bumpers
    const bottomDeck = markNamedPart(makeMesh('trolley_bottom_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cartW, L.deckThick, L.cartD, 0.012 * S, 2, smooth)), matWood));
    bottomDeck.position.set(0, L.casterDeckY + L.deckThick * 0.5, 0);
    animGroup.add(bottomDeck);

    const bumperGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.012 * S], [0.042 * S, 0.026 * S], [0.034 * S, 0.034 * S], [0, 0.034 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bump = makeMesh(`trolley_bumper_${tag}`, bumperGeo, matRubber);
            bump.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.casterDeckY + 0.002 * S, sz * (L.cartD * 0.5 - 0.012 * S));
            animGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    // 4 Swivel caster assemblies grounded at y = 0
    const casterWheelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCaster * 0.92, -0.016 * S], [L.rCaster, -0.010 * S],
        [L.rCaster, 0.010 * S], [L.rCaster * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const casterHubGeo = makeLatheProfile([
        [0, -0.020 * S], [L.rCaster * 0.45, -0.020 * S], [L.rCaster * 0.48, 0], [L.rCaster * 0.45, 0.020 * S], [0, 0.020 * S]
    ], 10);
    const casterPlateGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.5);
    const casterStemGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.032 * S], [0, 0.032 * S]], 8);
    const forkCheekGeo = makeRoundedBox(0.034 * S, 0.068 * S, 0.009 * S, 0.003 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.cartW * 0.5 - 0.095 * S);
            const cz = sz * (L.cartD * 0.5 - 0.085 * S);
            const plate = makeMesh(`trolley_caster_plate_${tag}`, casterPlateGeo, matFrame);
            plate.position.set(cx, L.casterDeckY - 0.004 * S, cz);
            const stem = makeMesh(`trolley_caster_stem_${tag}`, casterStemGeo, matBrass);
            stem.position.set(cx, L.casterDeckY - 0.034 * S, cz);
            const wheel = markNamedPart(makeMesh(`trolley_caster_wheel_${tag}`, casterWheelGeo, matRubber));
            wheel.rotation.x = Math.PI * 0.5;
            wheel.position.set(cx, L.rCaster, cz);
            const hub = makeMesh(`trolley_caster_hub_${tag}`, casterHubGeo, matBrass);
            hub.rotation.x = Math.PI * 0.5;
            hub.position.set(cx, L.rCaster, cz);
            animGroup.add(plate, stem, wheel, hub);
            for (const fz of [-1, 1]) {
                const cheek = makeMesh(`trolley_caster_fork_${tag}_${fz > 0 ? 'a' : 'b'}`, forkCheekGeo, matFrame);
                cheek.position.set(cx, L.rCaster + 0.032 * S, cz + fz * 0.022 * S);
                animGroup.add(cheek);
            }
        }
    }
    casterWheelGeo.dispose(); casterHubGeo.dispose(); casterPlateGeo.dispose(); casterStemGeo.dispose(); forkCheekGeo.dispose();

    // Recessed left/right end panels + curved brass push handles with rubber grips
    const endPanelH = L.endTopY - (L.casterDeckY + L.deckThick * 0.4);
    const endPanelY = L.casterDeckY + L.deckThick * 0.4 + endPanelH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ex = sgn * (L.cartW * 0.5 - L.endThick * 0.5);
        const endPanel = markNamedPart(makeMesh(
            `trolley_end_panel_${tag}`,
            makeRecessedPanel(L.endThick, endPanelH, L.cartD - 0.016 * S, 0.042 * S, 0.016 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        endPanel.position.set(ex, endPanelY, 0);
        const endCap = makeMesh(`trolley_end_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.endThick + 0.012 * S, 0.028 * S, L.cartD + 0.006 * S, 0.010 * S, 2, smooth)), matTrim);
        endCap.position.set(ex, L.endTopY + 0.006 * S, 0);
        animGroup.add(endPanel, endCap);

        const hSpan = L.cartD * 0.34;
        const hxOut = ex + sgn * 0.055 * S;
        const handlePts = [
            [ex, L.endTopY - 0.012 * S, -hSpan],
            [ex + sgn * 0.018 * S, L.handleTopY - 0.025 * S, -hSpan],
            [hxOut, L.handleTopY, -hSpan * 0.82],
            [hxOut, L.handleTopY, hSpan * 0.82],
            [ex + sgn * 0.018 * S, L.handleTopY - 0.025 * S, hSpan],
            [ex, L.endTopY - 0.012 * S, hSpan]
        ];
        const handleMesh = markNamedPart(makeMesh(`trolley_handle_${tag}`, makeTaperedTube(handlePts, 0.014 * S, 16, 8), matBrass));
        const gripMesh = makeMesh(`trolley_handle_grip_${tag}`, makeTaperedTube([[hxOut, L.handleTopY, -hSpan * 0.58], [hxOut, L.handleTopY, hSpan * 0.58]], 0.019 * S, 8, 8), matRubber);
        animGroup.add(handleMesh, gripMesh);
    }

    // Rear wainscoting panel (detailed back_34 view) + brass cross-struts
    const rearPanelH = L.topDeckY - (L.casterDeckY + L.deckThick);
    const rearPanelY = L.casterDeckY + L.deckThick + rearPanelH * 0.5;
    const rearPanel = markNamedPart(makeMesh(
        'trolley_rear_panel',
        makeRecessedPanel(innerW + 0.02 * S, rearPanelH, 0.028 * S, 0.045 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearPanel.position.set(0, rearPanelY, -L.cartD * 0.5 + 0.026 * S);
    animGroup.add(rearPanel);

    // Rear plaque & decal via mountOnBounds + mountSurfaceDecal
    const rearPlaqueW = Math.min(0.36 * S, innerW * 0.44);
    const rearPlaqueH = 0.13 * S;
    const rearPlaque = makeMesh('trolley_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(rearPlaqueW, rearPlaqueH, 0.014 * S, 0.005 * S, 1, 2.5)), matBrass);
    mountOnBounds(rearPlaque, rearPanel, '-z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('trolley_rear_decal', rearPlaque, matRearSign, [rearPlaqueW * 0.90, rearPlaqueH * 0.84], { face: '-z', surfaceOffset: 0.0045 });

    // Lower & middle book shelves with front retaining lips and brass side rails
    const shelfThick = 0.028 * S;
    const shelfSpecs = [
        { tag: 'low', y: L.casterDeckY + L.deckThick + 0.012 * S },
        { tag: 'mid', y: L.shelfMidY }
    ];
    for (const sh of shelfSpecs) {
        const board = markNamedPart(makeMesh(`trolley_shelf_${sh.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.016 * S, shelfThick, innerD, 0.008 * S, 2, smooth)), matWood));
        board.position.set(0, sh.y, 0.008 * S);
        const lip = makeMesh(`trolley_shelf_lip_${sh.tag}`, makeRoundedBox(innerW + 0.012 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5), matTrim);
        lip.position.set(0, sh.y + 0.016 * S, L.cartD * 0.5 - 0.026 * S);
        animGroup.add(board, lip);
        makeStrutBetween(`trolley_shelf_rail_${sh.tag}`, [-innerW * 0.5, sh.y + 0.065 * S, L.cartD * 0.5 - 0.036 * S], [innerW * 0.5, sh.y + 0.065 * S, L.cartD * 0.5 - 0.036 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
    }

    // Top ergonomic sorting deck (recessed tray top at y = 0.78m) + front apron + front plaque
    const topTrayH = 0.056 * S;
    const topTray = markNamedPart(makeMesh('trolley_top_tray', makeRecessedPanel(innerW + 0.024 * S, topTrayH, L.cartD - 0.012 * S, 0.026 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matWood));
    topTray.position.set(0, L.topDeckY - topTrayH * 0.5, 0);
    animGroup.add(topTray);

    const apronH = 0.115 * S;
    const apronY = L.topDeckY - topTrayH - apronH * 0.5 + 0.006 * S;
    const drawerHousing = makeMesh('trolley_drawer_housing', makeRoundedBox(L.drawerW + 0.044 * S, apronH + 0.016 * S, L.drawerD + 0.024 * S, 0.008 * S, 1, 2.5), matTrim);
    drawerHousing.position.set(-innerW * 0.22, apronY, L.cartD * 0.5 - (L.drawerD + 0.024 * S) * 0.5 - 0.016 * S);
    animGroup.add(drawerHousing);

    // Front catalog plaque on right side of top apron
    const frontApronW = Math.max(0.24 * S, innerW * 0.42);
    const frontApron = makeMesh('trolley_front_apron', makeRoundedBox(frontApronW, apronH, 0.026 * S, 0.006 * S, 1, 2.5), matWood);
    frontApron.position.set(innerW * 0.25, apronY, L.cartD * 0.5 - 0.032 * S);
    animGroup.add(frontApron);

    const frontPlaqueW = frontApronW * 0.84;
    const frontPlaqueH = apronH * 0.72;
    const frontPlaque = markNamedPart(makeMesh('trolley_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(frontPlaqueW, frontPlaqueH, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass));
    mountOnBounds(frontPlaque, frontApron, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('trolley_front_decal', frontPlaque, matFrontSign, [frontPlaqueW * 0.90, frontPlaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Articulated slide-out sorting/catalog drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_return_pivot', animGroup, [-innerW * 0.22, apronY, L.cartD * 0.5 - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_return_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('trolley_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('trolley_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('trolley_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.022 * S);
    const indexCards = makeMesh('trolley_index_cards', makeRoundedBox(L.drawerW * 0.44, 0.036 * S, 0.085 * S, 0.003 * S, 1, 2.5), matPages);
    indexCards.position.set(-L.drawerW * 0.16, -0.012 * S, -L.drawerD * 0.45);
    const stampBlock = makeMesh('trolley_date_stamp', makeRoundedBox(0.055 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.5), matTrim);
    stampBlock.position.set(L.drawerW * 0.20, -0.010 * S, -L.drawerD * 0.38);
    stampBlock.rotation.y = 0.28;
    drawerOff.add(drawerBox, drawerFront, drawerPull, indexCards, stampBlock);

    // Optional rich book load, brass bookends, and clip-on brass reading lamp
    if (hasBookLoad) {
        const bookMats = [matBookRed, matBookBlue, matBookGreen, matBookOchre, matBookPlum];
        const addBook = (name, bw, bh, bd, x, y, z, matCover, rotZ = 0, rotY = 0) => {
            const cover = makeMesh(name, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.4), matCover);
            cover.position.set(x, y, z);
            cover.rotation.set(0, rotY, rotZ);
            const pages = makeMesh(`${name}_pages`, makeRoundedBox(bw * 0.78, bh * 0.90, bd * 0.94, 0.003 * S, 1, 2.5), matPages);
            pages.position.set(0, 0, 0.006 * S);
            cover.add(pages);
            animGroup.add(cover);
        };

        // Populate bottom and middle shelves with varied leaning books + brass bookends
        const bookCount = Math.max(5, Math.floor((innerW / S) * 9));
        for (const [tierIdx, sh] of shelfSpecs.entries()) {
            let curX = -innerW * 0.44;
            const baseY = sh.y + shelfThick * 0.5;
            for (let i = 0; i < bookCount; i++) {
                const bw = (0.034 + (i % 3) * 0.010) * S;
                const bh = (0.185 + ((i * 7 + tierIdx * 3) % 4) * 0.024) * S;
                const bd = (0.175 + ((i + tierIdx) % 3) * 0.018) * S;
                if (curX + bw > innerW * 0.30) break;
                const tiltZ = (i === bookCount - 1) ? -0.14 : (rand() - 0.5) * 0.04;
                addBook(
                    `trolley_book_${sh.tag}_${i}`,
                    bw, bh, bd,
                    curX + bw * 0.5, baseY + bh * 0.5 - 0.003 * S, -0.02 * S + (rand() - 0.5) * 0.018 * S,
                    bookMats[(i + tierIdx * 2) % bookMats.length],
                    tiltZ, (rand() - 0.5) * 0.05
                );
                curX += bw + 0.008 * S;
            }
            const bookendX = Math.min(innerW * 0.38, curX + 0.038 * S);
            const beBase = makeMesh(`trolley_bookend_base_${sh.tag}`, makeRoundedBox(0.08 * S, 0.010 * S, 0.13 * S, 0.003 * S, 1, 2.5), matBrass);
            beBase.position.set(bookendX, baseY + 0.004 * S, -0.02 * S);
            const beWall = makeMesh(`trolley_bookend_wall_${sh.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.15 * S, 0.13 * S, 0.004 * S, 1, 2.5)), matBrass);
            beWall.position.set(bookendX - 0.028 * S, baseY + 0.078 * S, -0.02 * S);
            animGroup.add(beBase, beWall);
        }

        // Top tray asymmetric stack of reference tomes (left side)
        const trayFloorY = L.topDeckY - 0.024 * S;
        const tome1 = makeMesh('trolley_top_tome_a', makeRoundedBox(0.24 * S, 0.042 * S, 0.19 * S, 0.007 * S, 1, 2.4), matBookGreen);
        tome1.position.set(-innerW * 0.24, trayFloorY + 0.020 * S, -0.02 * S);
        tome1.rotation.y = 0.08;
        const tome2 = makeMesh('trolley_top_tome_b', makeRoundedBox(0.21 * S, 0.036 * S, 0.17 * S, 0.006 * S, 1, 2.4), matBookRed);
        tome2.position.set(-innerW * 0.23, trayFloorY + 0.058 * S, -0.015 * S);
        tome2.rotation.y = -0.14;
        const tome3 = makeMesh('trolley_top_tome_c', makeRoundedBox(0.18 * S, 0.028 * S, 0.14 * S, 0.005 * S, 1, 2.4), matBookOchre);
        tome3.position.set(-innerW * 0.22, trayFloorY + 0.089 * S, -0.01 * S);
        tome3.rotation.y = 0.22;
        animGroup.add(tome1, tome2, tome3);

        // Clip-on brass reading lamp on right-rear corner (night focal point)
        const lampX = innerW * 0.42;
        const lampZ = -L.cartD * 0.42;
        const clampBox = makeMesh('trolley_lamp_clamp', makeRoundedBox(0.068 * S, 0.044 * S, 0.062 * S, 0.008 * S, 1, 2.5), matFrame);
        clampBox.position.set(lampX, L.topDeckY + 0.012 * S, lampZ);
        const neckPts = [
            [lampX, L.topDeckY + 0.026 * S, lampZ],
            [lampX + 0.015 * S, L.topDeckY + 0.16 * S, lampZ - 0.01 * S],
            [lampX - 0.035 * S, L.topDeckY + 0.26 * S, lampZ + 0.045 * S],
            [lampX - 0.085 * S, L.topDeckY + 0.24 * S, lampZ + 0.095 * S]
        ];
        const lampNeck = makeMesh('trolley_lamp_neck', makeTaperedTube(neckPts, 0.009 * S, 12, 8), matBrass);
        const shadeGeo = makeLatheProfile([[0, 0.075 * S], [0.022 * S, 0.075 * S], [0.068 * S, 0], [0.058 * S, 0], [0.018 * S, 0.066 * S], [0, 0.066 * S]], 12);
        const lampShade = markNamedPart(makeMesh('trolley_lamp_shade', shadeGeo, matBrass));
        lampShade.position.set(lampX - 0.095 * S, L.topDeckY + 0.185 * S, lampZ + 0.105 * S);
        lampShade.rotation.set(0.32, 0, 0.28);
        const bulbGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        const lampBulb = makeMesh('trolley_lamp_bulb', bulbGeo, matGlow, false);
        lampBulb.position.set(lampX - 0.092 * S, L.topDeckY + 0.205 * S, lampZ + 0.102 * S);
        animGroup.add(clampBox, lampNeck, lampShade, lampBulb);
        shadeGeo.dispose(); bulbGeo.dispose();
    }

    // Standard sockets & analytical physics collider
    addSocket('tabletop_center', animGroup, [0, L.topDeckY - 0.024 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.shelfMidY + shelfThick * 0.5, 0], [0, 0, 0], { accepts: ['tome', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, L.casterDeckY + L.deckThick + 0.026 * S, 0], [0, 0, 0], { accepts: ['tome', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_trolley_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}