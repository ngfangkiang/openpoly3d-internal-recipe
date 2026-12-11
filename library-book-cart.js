// Asset: library_book_cart | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Three-tier rolling library book cart with prismatic sorting drawer, curated book clusters, and optional brass clip lamp.
export const meta = {
    id: 'library_book_cart',
    name: 'Library Book Cart',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_shelving', 'openable_drawer', 'surface_placement', 'rolling_cart'],
    sceneTags: ['library', 'book_cart', 'books', 'school_campus', 'furniture', 'trolley', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_library', options: ['oak_library', 'sage_steel', 'burgundy_classic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasClipLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Oak Book Cart', values: { colorway: 'oak_library', accentColor: '', widthSpan: 0.96, shelfTiers: 3, hasClipLamp: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact 2-Tier Trolley', values: { colorway: 'sage_steel', accentColor: '', widthSpan: 0.76, shelfTiers: 2, hasClipLamp: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Archive Cart Open', values: { colorway: 'burgundy_classic', accentColor: '', widthSpan: 1.16, shelfTiers: 3, hasClipLamp: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'After-Hours Reshelving', values: { colorway: 'oak_library', accentColor: '#FF9E2C', widthSpan: 1.06, shelfTiers: 3, hasClipLamp: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Reading Room 2-Tier', values: { colorway: 'sage_steel', accentColor: '#00E5FF', widthSpan: 0.86, shelfTiers: 2, hasClipLamp: true, openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['library_study_desk', 'wooden_bookshelf_tall', 'librarian_checkout_counter', 'vintage_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_library', 'sage_steel', 'burgundy_classic'], 'oak_library');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.76, 1.16, 0.96);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
    const hasClipLamp = options.hasClipLamp !== undefined ? Boolean(options.hasClipLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasClipLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_library: { wood: '#9C6B3F', woodDark: '#6E4726', frame: '#3A414A', brass: '#D4A24C', rubber: '#2E333B', basket: '#C9A878', shade: '#2E6F40', glow: '#FF9E2C' },
        sage_steel: { wood: '#D8B98E', woodDark: '#9A7B52', frame: '#48635A', brass: '#B8C4D0', rubber: '#2B3038', basket: '#B8A88A', shade: '#2F6FD6', glow: '#FFF2A6' },
        burgundy_classic: { wood: '#7A3E36', woodDark: '#522520', frame: '#2E323A', brass: '#D4A24C', rubber: '#262A30', basket: '#C49F6E', shade: '#8C2D38', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_library;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        cartW: widthSpan,
        cartD: 0.48,
        innerW: widthSpan - 0.08,
        topShelfY: 0.86,
        topThick: 0.042,
        midShelfY: 0.495,
        botShelfY: 0.165,
        shelfTrayH: 0.048,
        trayRecess: 0.030,
        handleTopY: 1.01,
        rTube: 0.017,
        rWheel: 0.052,
        wheelW: 0.030,
        drawerW: Math.min(0.42, widthSpan * 0.46),
        drawerH: 0.086,
        drawerD: 0.36,
        drawerStroke: 0.24,
        shelfTiers,
        hasClipLamp,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFrame = makeMat('mat_cart_frame', 'primary_surface', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y' });
    const matBasket = makeMat('mat_cart_basket', 'cloth_accent', { color: pal.basket, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matShade = makeMat('mat_lamp_shade', 'primary_surface', { color: pal.shade, roughness: 0.32, metalness: 0.12 });
    const matBookRed = makeMat('mat_book_red', 'cloth_accent', { color: '#B83945', roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matBookBlue = makeMat('mat_book_blue', 'cloth_accent', { color: '#2F63B8', roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matBookGreen = makeMat('mat_book_green', 'cloth_accent', { color: '#3B7A57', roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matBookAmber = makeMat('mat_book_amber', 'secondary_trim', { color: '#C98A36', roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', { color: '#F5EBD6', roughness: 0.84, metalness: 0.01 });
    const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('mat_decal_front', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIBRARY RETURNS', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.25, transparent: false });

    const decalBackMat = makeCanvasDecal('mat_decal_back', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6D6B8';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DEWEY 000 - 999', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_library;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_cart_basket) matByName.mat_cart_basket.color.set(p.basket);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_cart_glow) {
            matByName.mat_cart_glow.color.set(g);
            setDayEmissive(matByName.mat_cart_glow, g, 0.22);
            setNightEmissive(matByName.mat_cart_glow, g, 1.55);
        }
    });

    // ---- 1. Under-Carriage Chassis & 4 Heavy-Duty Swivel Casters ----
    const basePlateY = L.botShelfY - L.shelfTrayH * 0.5;
    const chassisBarW = L.innerW - 0.04;
    const chassisBarD = L.cartD - 0.08;
    const chassisFrame = markNamedPart(makeMesh('cart_chassis_frame', makeRoundedBox(chassisBarW, 0.024, chassisBarD, 0.008, 2, L.smoothness), matFrame));
    chassisFrame.position.set(0, basePlateY - 0.006, 0);
    animGroup.add(chassisFrame);

    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.72, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.72, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 16);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rWheel * 0.48, -L.wheelW * 0.56],
        [L.rWheel * 0.48, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 12);
    const plateGeo = makeRoundedBox(0.068, 0.012, 0.068, 0.003, 1, 2.5);
    const forkCheekGeo = makeRoundedBox(0.010, basePlateY - L.rWheel + 0.008, 0.040, 0.004, 1, 2.5);
    const brakeGeo = makeRoundedBox(0.028, 0.008, 0.034, 0.003, 1, 2.5);

    const casterX = L.innerW * 0.5 - 0.065;
    const casterZ = L.cartD * 0.5 - 0.075;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * casterX;
            const cz = sz * casterZ;
            const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matFrame);
            plate.position.set(cx, basePlateY - 0.016, cz);
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, tireGeo, matRubber));
            wheel.position.set(cx, L.rWheel, cz);
            wheel.rotation.z = Math.PI * 0.5;
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matBrass);
            hub.position.set(cx, L.rWheel, cz);
            hub.rotation.z = Math.PI * 0.5;
            const forkY = (basePlateY - 0.014 + L.rWheel) * 0.5;
            const cheekIn = makeMesh(`caster_fork_in_${tag}`, forkCheekGeo, matFrame);
            cheekIn.position.set(cx - sx * (L.wheelW * 0.5 + 0.006), forkY, cz);
            const cheekOut = makeMesh(`caster_fork_out_${tag}`, forkCheekGeo, matFrame);
            cheekOut.position.set(cx + sx * (L.wheelW * 0.5 + 0.006), forkY, cz);
            animGroup.add(plate, wheel, hub, cheekIn, cheekOut);
            if (sz > 0) {
                const brake = makeMesh(`caster_brake_${tag}`, brakeGeo, matBrass);
                brake.position.set(cx, L.rWheel + 0.046, cz + 0.032);
                brake.rotation.x = 0.28;
                animGroup.add(brake);
            }
        }
    }
    tireGeo.dispose(); hubGeo.dispose(); plateGeo.dispose(); forkCheekGeo.dispose(); brakeGeo.dispose();

    // ---- 2. Twin Tubular Side Frames, Push Handles & End Guard Panels ----
    const postHalfZ = L.cartD * 0.5 - 0.032;
    const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.cartW * 0.5 - L.rTube - 0.008);
        const framePts = [
            [px, basePlateY - 0.005, -postHalfZ],
            [px, L.topShelfY + 0.04, -postHalfZ],
            [px, L.handleTopY - 0.025, -postHalfZ + 0.02],
            [px, L.handleTopY, -postHalfZ + 0.075],
            [px, L.handleTopY, postHalfZ - 0.075],
            [px, L.handleTopY - 0.025, postHalfZ - 0.02],
            [px, L.topShelfY + 0.04, postHalfZ],
            [px, basePlateY - 0.005, postHalfZ]
        ];
        const sideTube = markNamedPart(makeMesh(`cart_side_frame_${tag}`, makeTaperedTube(framePts, L.rTube, 26, 10), matFrame));
        animGroup.add(sideTube);

        const grip = makeMesh(`cart_handle_grip_${tag}`, makeRoundedBox(L.rTube * 2.45, L.rTube * 2.45, L.cartD * 0.54, L.rTube * 0.9, 2, 2.4), matRubber);
        grip.position.set(px, L.handleTopY, 0);
        animGroup.add(grip);

        // Recessed end guard panel (flush with side posts, facing outward +/-X)
        const endPanelH = L.topShelfY - L.botShelfY - 0.06;
        const endPanelY = (L.topShelfY + L.botShelfY) * 0.5 - 0.015;
        const endPanel = markNamedPart(makeMesh(`cart_end_panel_${tag}`, makeRecessedPanel(0.026, endPanelH, L.cartD - 0.11, 0.026, 0.012, 0.005, { upAxis: sx > 0 ? '+x' : '-x' }), matWoodDark));
        endPanel.position.set(px, endPanelY, 0);
        animGroup.add(endPanel);

        // Brass collar bands & rivets on posts
        for (const sz of [-1, 1]) {
            const rivTop = makeMesh(`cart_rivet_top_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivTop.position.set(px + sx * 0.014, L.topShelfY - 0.020, sz * (postHalfZ - 0.01));
            const rivBot = makeMesh(`cart_rivet_bot_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivBot.position.set(px + sx * 0.014, L.botShelfY, sz * (postHalfZ - 0.01));
            animGroup.add(rivTop, rivBot);
        }
    }
    rivetGeo.dispose();

    // ---- 3. Shelves (Bottom, Optional Middle, Top Deck + Rear Retaining Rails) ----
    const botShelf = markNamedPart(makeMesh('cart_shelf_bottom', makeRecessedPanel(L.innerW, L.shelfTrayH, L.cartD - 0.04, 0.022, L.trayRecess, 0.005, { upAxis: '+y' }), matWood));
    botShelf.position.set(0, L.botShelfY, 0);
    animGroup.add(botShelf);
    const botFloorY = L.botShelfY + L.shelfTrayH * 0.5 - L.trayRecess;

    let midFloorY = 0;
    if (L.shelfTiers === 3) {
        const midShelf = markNamedPart(makeMesh('cart_shelf_middle', makeRecessedPanel(L.innerW, L.shelfTrayH, L.cartD - 0.04, 0.022, L.trayRecess, 0.005, { upAxis: '+y' }), matWood));
        midShelf.position.set(0, L.midShelfY, 0);
        animGroup.add(midShelf);
        midFloorY = L.midShelfY + L.shelfTrayH * 0.5 - L.trayRecess;

        makeStrutBetween('cart_mid_rear_rail', [-L.innerW * 0.49, L.midShelfY + 0.09, -postHalfZ], [L.innerW * 0.49, L.midShelfY + 0.09, -postHalfZ], 0.011, matBrass, { parent: animGroup, embed: 0.015 });
        makeStrutBetween('cart_mid_under_brace', [-L.innerW * 0.49, L.midShelfY - 0.026, 0], [L.innerW * 0.49, L.midShelfY - 0.026, 0], 0.012, matFrame, { parent: animGroup, embed: 0.015 });
    }

    const topDeck = markNamedPart(makeMesh('cart_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024, L.topThick, L.cartD - 0.02, 0.014, 2, L.smoothness)), matWood));
    topDeck.position.set(0, L.topShelfY - L.topThick * 0.5, 0);
    animGroup.add(topDeck);

    // Top rear gallery rail & rear louvered spine panel (Back-3/4 polish)
    const topBackRail = makeMesh('cart_top_gallery_rail', makeRoundedBox(L.innerW - 0.02, 0.052, 0.020, 0.006, 2, 2.5), matWoodDark);
    topBackRail.position.set(0, L.topShelfY + 0.022, -L.cartD * 0.5 + 0.032);
    const rearSpinePanel = markNamedPart(makeMesh('cart_rear_spine_panel', makeRecessedPanel(L.innerW * 0.78, 0.11, 0.024, 0.018, 0.012, 0.004, { upAxis: '-z' }), matWoodDark));
    rearSpinePanel.position.set(0, L.topShelfY - L.topThick - 0.058, -L.cartD * 0.5 + 0.044);
    animGroup.add(topBackRail, rearSpinePanel);

    makeStrutBetween('cart_bot_rear_rail', [-L.innerW * 0.49, L.botShelfY + 0.095, -postHalfZ], [L.innerW * 0.49, L.botShelfY + 0.095, -postHalfZ], 0.011, matBrass, { parent: animGroup, embed: 0.015 });

    // Front & Rear Brass Plaques with Crisp Canvas Decals (strictly proud of host panels)
    const plaqueFrontFrame = makeMesh('cart_plaque_front_frame', makeRoundedBox(0.28, 0.040, 0.010, 0.003, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrontFrame, botShelf, '+z', 0.002, [0, 0, 0], animGroup);
    mountSurfaceDecal('cart_plaque_front_decal', plaqueFrontFrame, decalFrontMat, [0.255, 0.034], { face: '+z', surfaceOffset: 0.0045 });

    const plaqueBackFrame = makeMesh('cart_plaque_back_frame', makeRoundedBox(0.26, 0.046, 0.010, 0.003, 1, 2.5), matBrass);
    mountOnBounds(plaqueBackFrame, rearSpinePanel, '-z', 0.002, [0, 0, 0], animGroup);
    mountSurfaceDecal('cart_plaque_back_decal', plaqueBackFrame, decalBackMat, [0.236, 0.038], { face: '-z', surfaceOffset: 0.0045 });

    // ---- 4. Articulated Prismatic Return-Slip Sorting Drawer (drawer_sort_pivot) ----
    const drawerCenterY = L.topShelfY - L.topThick - L.drawerH * 0.5 - 0.004;
    const drawerFrontZ = L.cartD * 0.5 - 0.032;
    const drawerHousing = makeMesh('cart_drawer_apron_l', makeRoundedBox(0.022, L.drawerH + 0.010, L.drawerD + 0.02, 0.005, 1, 2.5), matWoodDark);
    drawerHousing.position.set(-(L.drawerW * 0.5 + 0.018), drawerCenterY, drawerFrontZ - L.drawerD * 0.5);
    const drawerHousingR = makeMesh('cart_drawer_apron_r', makeRoundedBox(0.022, L.drawerH + 0.010, L.drawerD + 0.02, 0.005, 1, 2.5), matWoodDark);
    drawerHousingR.position.set(L.drawerW * 0.5 + 0.018, drawerCenterY, drawerFrontZ - L.drawerD * 0.5);
    animGroup.add(drawerHousing, drawerHousingR);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_sort_pivot', animGroup, [0, drawerCenterY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('cart_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016, L.drawerH * 0.76, 0.004, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('cart_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016, L.drawerH + 0.010, 0.020, 0.006, 2, 2.5)), matWoodDark);
    drawerFace.position.set(0, 0, 0.006);
    const drawerPull = makeMesh('cart_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.022, 0.006, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0.002, 0.022);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // Interior catalog index cards + wooden date-stamper inside sorting drawer
    for (let i = 0; i < 3; i++) {
        const card = makeMesh(`drawer_index_card_${i + 1}`, makeRoundedBox(L.drawerW * 0.42, 0.046, 0.006, 0.002, 1, 2.5), matPages);
        card.position.set(-L.drawerW * 0.20, -0.004, -0.075 - i * 0.068);
        card.rotation.x = -0.14;
        drawerOff.add(card);
    }
    const stamperBase = makeMesh('drawer_stamper_base', makeRoundedBox(0.056, 0.020, 0.036, 0.005, 1, 2.5), matRubber);
    stamperBase.position.set(L.drawerW * 0.22, -L.drawerH * 0.16, -0.14);
    const stamperKnob = makeMesh('drawer_stamper_handle', makeLatheProfile([[0, 0], [0.012, 0], [0.009, 0.024], [0.016, 0.044], [0, 0.050]], 10), matWoodDark);
    stamperKnob.position.set(L.drawerW * 0.22, -L.drawerH * 0.16 + 0.008, -0.14);
    drawerOff.add(stamperBase, stamperKnob);

    // ---- 5. Curated Book Clusters, Bookends, Return Bin & Checkout Scanner ----
    const bookMats = [matBookRed, matBookBlue, matBookGreen, matBookAmber];
    const addBookCluster = (prefix, startX, floorY, centerZ, count, minH, maxH, depth, leanDir = 1) => {
        let curX = startX;
        for (let i = 0; i < count; i++) {
            const bw = 0.030 + rand() * 0.016;
            const bh = minH + rand() * (maxH - minH);
            const bd = depth * (0.88 + rand() * 0.12);
            const bMat = bookMats[(i + Math.floor(rand() * 4)) % bookMats.length];
            const bx = curX + bw * 0.5;
            const cover = makeMesh(`${prefix}_book_${i + 1}`, makeRoundedBox(bw, bh, bd, 0.004, 1, 2.5), bMat);
            const tiltZ = (i === count - 1) ? leanDir * 0.11 : (rand() - 0.5) * 0.04;
            cover.position.set(bx, floorY + bh * 0.5 - 0.004, centerZ + (rand() - 0.5) * 0.018);
            cover.rotation.z = tiltZ;
            const pages = makeMesh(`${prefix}_pages_${i + 1}`, makeRoundedBox(bw * 0.72, bh * 0.94, bd * 0.94, 0.002, 1, 2.5), matPages);
            pages.position.set(0, 0, -0.004);
            cover.add(pages);
            animGroup.add(cover);
            curX += bw + 0.005;
        }
        return curX;
    };

    const addBookend = (name, x, floorY, z, faceSgn) => {
        const base = makeMesh(`${name}_base`, makeRoundedBox(0.068, 0.008, 0.11, 0.002, 1, 2.5), matBrass);
        base.position.set(x - faceSgn * 0.028, floorY + 0.003, z);
        const wall = makeMesh(`${name}_wall`, makeRoundedBox(0.010, 0.125, 0.11, 0.003, 1, 2.5), matBrass);
        wall.position.set(x, floorY + 0.062, z);
        animGroup.add(base, wall);
    };

    // Top Deck: upright hardcover row on left + flat folio stack & return scanner on right
    const topRowEnd = addBookCluster('top_row', -L.innerW * 0.44, L.topShelfY, -0.02, Math.max(4, Math.floor(L.innerW * 6.0)), 0.17, 0.22, 0.17, -1);
    addBookend('top_bookend', topRowEnd + 0.024, L.topShelfY, -0.02, 1);

    const folioX = L.innerW * 0.23;
    const folio1 = makeMesh('top_folio_1', makeRoundedBox(0.24, 0.036, 0.28, 0.006, 2, 2.5), matBookBlue);
    folio1.position.set(folioX, L.topShelfY + 0.016, 0.01);
    folio1.rotation.y = 0.06;
    const folio2 = makeMesh('top_folio_2', makeRoundedBox(0.21, 0.032, 0.25, 0.005, 2, 2.5), matBookRed);
    folio2.position.set(folioX - 0.008, L.topShelfY + 0.048, 0.005);
    folio2.rotation.y = -0.10;
    animGroup.add(folio1, folio2);

    // Compact brass desk-scanner / status dock on front-right of top deck
    const dockBase = makeMesh('cart_scanner_dock', makeRoundedBox(0.072, 0.028, 0.088, 0.008, 2, 2.5), matFrame);
    dockBase.position.set(L.innerW * 0.40, L.topShelfY + 0.012, 0.12);
    const dockLed = makeMesh('cart_scanner_led', makeRoundedBox(0.038, 0.008, 0.010, 0.003, 1, 2.5), matGlow, false);
    dockLed.position.set(L.innerW * 0.40, L.topShelfY + 0.024, 0.160);
    animGroup.add(dockBase, dockLed);

    // Middle Shelf (3-tier mode): two balanced book clusters
    if (L.shelfTiers === 3) {
        const midCountL = Math.max(4, Math.floor(L.innerW * 6.5));
        const midEndL = addBookCluster('mid_left', -L.innerW * 0.44, midFloorY, -0.01, midCountL, 0.165, 0.200, 0.18, -1);
        addBookend('mid_bookend', midEndL + 0.022, midFloorY, -0.01, 1);

        const midCountR = Math.max(3, Math.floor(L.innerW * 4.5));
        addBookCluster('mid_right', L.innerW * 0.08, midFloorY, 0.01, midCountR, 0.160, 0.195, 0.175, 1);
    }

    // Bottom Shelf: oversized reference volumes on left + woven return bin on right
    const botCount = Math.max(4, Math.floor(L.innerW * 5.2));
    const botEnd = addBookCluster('bot_row', -L.innerW * 0.44, botFloorY, 0.0, botCount, 0.20, 0.245, 0.21, -1);
    addBookend('bot_bookend', botEnd + 0.022, botFloorY, 0.0, 1);

    const binW = Math.min(0.32, L.innerW * 0.36);
    const binH = 0.155;
    const binD = 0.28;
    const binX = L.innerW * 0.45 - binW * 0.5;
    const returnBin = markNamedPart(makeMesh('cart_return_bin', makeRecessedPanel(binW, binH, binD, 0.018, binH * 0.78, 0.006, { upAxis: '+y' }), matBasket));
    returnBin.position.set(binX, botFloorY + binH * 0.5 - 0.004, 0.01);
    animGroup.add(returnBin);

    const binBook1 = makeMesh('return_bin_book_1', makeRoundedBox(0.034, 0.19, 0.16, 0.004, 1, 2.5), matBookGreen);
    binBook1.position.set(binX - 0.032, botFloorY + 0.105, 0.01);
    binBook1.rotation.set(0.08, 0.15, -0.22);
    const binBook2 = makeMesh('return_bin_book_2', makeRoundedBox(0.032, 0.18, 0.15, 0.004, 1, 2.5), matBookAmber);
    binBook2.position.set(binX + 0.036, botFloorY + 0.100, -0.01);
    binBook2.rotation.set(-0.06, -0.18, 0.19);
    animGroup.add(binBook1, binBook2);

    // ---- 6. Hero Asymmetry: Articulated Brass Clip-On Reading Lamp (hasClipLamp) ----
    if (L.hasClipLamp) {
        const postX = L.cartW * 0.5 - L.rTube - 0.008;
        const clampY = L.topShelfY + 0.045;
        const clampZ = -postHalfZ;
        const clampBody = markNamedPart(makeMesh('cart_lamp_clamp', makeRoundedBox(0.056, 0.052, 0.058, 0.010, 2, 2.5), matBrass));
        clampBody.position.set(postX, clampY, clampZ);
        animGroup.add(clampBody);

        const neckPts = [
            [postX, clampY + 0.020, clampZ],
            [postX + 0.015, clampY + 0.145, clampZ - 0.02],
            [postX - 0.035, clampY + 0.255, clampZ + 0.03],
            [postX - 0.115, clampY + 0.275, clampZ + 0.11],
            [postX - 0.145, clampY + 0.235, clampZ + 0.15]
        ];
        const lampNeck = makeMesh('cart_lamp_gooseneck', makeTaperedTube(neckPts, 0.0085, 16, 8), matBrass);
        animGroup.add(lampNeck);

        const shadeGeo = makeLatheProfile([
            [0, 0.095], [0.024, 0.092], [0.042, 0.068], [0.072, 0.010],
            [0.075, 0], [0.066, 0], [0.034, 0.064], [0, 0.084]
        ], 14);
        const lampShade = markNamedPart(makeMesh('cart_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(postX - 0.152, clampY + 0.168, clampZ + 0.165);
        lampShade.rotation.set(0.26, 0, 0.34);
        const lampBulb = makeMesh('cart_lamp_bulb', new THREE.SphereGeometry(0.024, 10, 8), matGlow, false);
        lampBulb.position.set(postX - 0.142, clampY + 0.188, clampZ + 0.158);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // ---- 7. Sockets, Colliders & Finalization ----
    addSocket('tabletop_center', animGroup, [0, L.topShelfY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', animGroup, [folioX - 0.008, L.topShelfY + 0.064, 0.005], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.012, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_library_book_cart', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}