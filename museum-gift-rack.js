// Asset: museum_gift_rack | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Tiered museum gallery gift display rack with wainscoted plinth, sliding stock drawer, curated souvenirs, and optional spotlighted header sign.

export const meta = {
    id: 'museum_gift_rack',
    name: 'Museum Gift Rack',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'openable_drawer', 'surface_placement'],
    sceneTags: ['museum', 'gallery', 'gift_shop', 'display_rack', 'souvenir', 'storage_display_case', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'gallery_oak', 'midnight_curator'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.32, min: 1.04, max: 1.60, step: 0.14 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Rack', values: { colorway: 'royal_mahogany', widthSpan: 1.32, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gallery Stand', values: { colorway: 'gallery_oak', widthSpan: 1.04, shelfTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Curator Showcase', values: { colorway: 'midnight_curator', widthSpan: 1.60, shelfTiers: 4, hasHeaderSign: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gallery', values: { colorway: 'royal_mahogany', widthSpan: 1.46, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Boutique Rack', values: { colorway: 'gallery_oak', widthSpan: 1.18, shelfTiers: 4, hasHeaderSign: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_ticket_kiosk', 'museum_glass_vitrine', 'museum_velvet_stanchion', 'museum_audio_guide_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'gallery_oak', 'midnight_curator'], 'royal_mahogany');
    const widthSpan = clamp(options.widthSpan, 1.04, 1.60, 1.32);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasHeaderSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_mahogany: {
            wood: '#6D3D26', woodDark: '#472517', brass: '#D4A24C', velvet: '#7E2434',
            ceramic: '#F3E9D8', terracotta: '#C76542', stone: '#DCD7CC', bookA: '#2B5B84',
            bookB: '#3B7A57', bookC: '#B84A39', signBg: '#3A1D14', glow: '#FFBE6B'
        },
        gallery_oak: {
            wood: '#C29563', woodDark: '#8A623B', brass: '#C99E4E', velvet: '#2C594B',
            ceramic: '#F7F3EA', terracotta: '#C97A4B', stone: '#E4DFD4', bookA: '#C93B4B',
            bookB: '#2F6FD6', bookC: '#D4A24C', signBg: '#274238', glow: '#FFE099'
        },
        midnight_curator: {
            wood: '#333C4A', woodDark: '#202630', brass: '#DFB15B', velvet: '#29487D',
            ceramic: '#EEF3F8', terracotta: '#B56345', stone: '#D6DBE2', bookA: '#C93B4B',
            bookB: '#3B8C5A', bookC: '#D4A24C', signBg: '#1B222E', glow: '#FFCE75'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;

    const footH = 0.095 * S;
    const plinthH = 0.36 * S;
    const capH = 0.042 * S;
    const tierStep = 0.335 * S;
    const upperH = shelfTiers * tierStep + 0.08 * S;
    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackD: 0.56 * S,
        footH,
        plinthH,
        capH,
        plinthTopY: footH + plinthH + capH,
        tierStep,
        upperH,
        rackTopY: footH + plinthH + capH + upperH,
        postW: 0.068 * S,
        postD: 0.072 * S,
        backThick: 0.036 * S,
        shelfThick: 0.028 * S,
        shelfD: 0.38 * S,
        drawerW: (widthSpan - 0.18) * S,
        drawerH: 0.23 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.30 * S,
        signW: (widthSpan - 0.12) * S,
        signH: 0.24 * S,
        signD: 0.044 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matVelvet = makeMat('mat_rack_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_souvenir_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.04
    });
    const matTerra = makeMat('mat_souvenir_terra', 'primary_surface', {
        color: pal.terracotta, roughness: 0.68, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_souvenir_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.01, microKind: 'stone'
    });
    const matBookA = makeMat('mat_souvenir_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matBookB = makeMat('mat_souvenir_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.74, metalness: 0.02, microKind: 'cloth'
    });
    const matBookC = makeMat('mat_souvenir_book_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_souvenir_glass', 'glass_clear', {
        color: '#9FDDF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matHeaderDecal = makeCanvasDecal('mat_museum_header_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(62, h * 0.5, 16, 0, Math.PI * 2);
        ctx.arc(w - 62, h * 0.5, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUSEUM SHOP', w * 0.5, h * 0.40, w - 160);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CURATED GIFTS & EDITIONS', w * 0.5, h * 0.72, w - 160);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.12, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('mat_curator_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2C1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB15B';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F7E3B0';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GALLERY COLLECTION', w * 0.5, h * 0.40, w - 36);
        ctx.font = '18px sans-serif';
        ctx.fillText('STOCK & ARCHIVE', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 96, roughness: 0.28, metalness: 0.45, transparent: false });

    const matPrintDecal = makeCanvasDecal('mat_art_print_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5EFE2';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B5B84';
        ctx.fillRect(22, 22, w - 44, h * 0.56);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.26, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#C76542';
        ctx.beginPath();
        ctx.moveTo(22, h * 0.56 + 22);
        ctx.lineTo(w * 0.42, h * 0.28);
        ctx.lineTo(w * 0.76, h * 0.56 + 22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#333C4A';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('EXHIBITION PRINT', w * 0.5, h * 0.86, w - 36);
    }, { width: 256, height: 320, roughness: 0.52, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_velvet) matByName.mat_rack_velvet.color.set(p.velvet);
        if (matByName.mat_souvenir_ceramic) matByName.mat_souvenir_ceramic.color.set(p.ceramic);
        if (matByName.mat_souvenir_terra) matByName.mat_souvenir_terra.color.set(p.terracotta);
        if (matByName.mat_souvenir_stone) matByName.mat_souvenir_stone.color.set(p.stone);
        if (matByName.mat_souvenir_book_a) matByName.mat_souvenir_book_a.color.set(p.bookA);
        if (matByName.mat_souvenir_book_b) matByName.mat_souvenir_book_b.color.set(p.bookB);
        if (matByName.mat_souvenir_book_c) matByName.mat_souvenir_book_c.color.set(p.bookC);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_rack_glow, p.glow, 1.55);
        }
    });

    // --- 1. Lower Plinth, Turned Feet & Recessed Drawer Cavity ---
    const plinthGroup = makeGroup('rack_plinth_group');
    animGroup.add(plinthGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.024 * S], [0.021 * S, 0.052 * S],
        [0.036 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.029 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.08 * S);
            const fz = sz * (L.rackD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const ferrule = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(fx, 0, fz);
            plinthGroup.add(foot, ferrule);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthY = L.footH + L.plinthH * 0.5;
    const plinthCarcass = markNamedPart(makeMesh(
        'rack_plinth_carcass',
        makeRecessedPanel(L.rackW, L.plinthH, L.rackD, 0.058 * S, L.rackD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    plinthCarcass.position.set(0, plinthY, 0);
    plinthGroup.add(plinthCarcass);

    const plinthCap = markNamedPart(makeMesh(
        'rack_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.044 * S, L.capH, L.rackD + 0.036 * S, 0.012 * S, 2, L.smooth)),
        matWoodDark
    ));
    plinthCap.position.set(0, L.plinthTopY - L.capH * 0.5, 0);
    plinthGroup.add(plinthCap);

    // Side decorative wainscoting moldings on plinth
    for (const sx of [-1, 1]) {
        const sideMolding = makeMesh(
            `plinth_side_panel_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.022 * S, L.plinthH - 0.08 * S, L.rackD - 0.12 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideMolding.position.set(sx * (L.rackW * 0.5 + 0.005 * S), plinthY, 0);
        plinthGroup.add(sideMolding);
    }

    // --- 2. Sliding Lower Stock Drawer (prismatic_slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_stock_pivot', animGroup,
        [0, plinthY, L.rackD * 0.5 - 0.016 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_stock_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.022 * S, 0.028 * S, 0.008 * S, 2, L.smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPlaqueFrame = makeMesh(
        'rack_drawer_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(drawerPlaqueFrame, drawerFront, '+z', 0.002 * S, [0, 0.015 * S, 0], drawerOff);
    mountSurfaceDecal('rack_drawer_plaque_decal', drawerPlaqueFrame, matPlaqueDecal, [0.195 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    for (const sx of [-1, 1]) {
        const pull = makeMesh(
            `rack_drawer_pull_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.007 * S, 2, 2.4)),
            matBrass
        );
        pull.position.set(sx * (L.drawerW * 0.30), 0.015 * S, 0.032 * S);
        drawerOff.add(pull);
    }

    // Extra wrapped souvenir gift boxes stored inside the sliding drawer
    for (let i = 0; i < 3; i++) {
        const bx = (i - 1) * (L.drawerW * 0.27);
        const boxMat = i === 0 ? matBookA : i === 1 ? matVelvet : matBookB;
        const giftBox = makeMesh(
            `drawer_stock_box_${i + 1}`,
            makeRoundedBox(0.18 * S, 0.095 * S, 0.15 * S, 0.008 * S, 1, 2.5),
            boxMat
        );
        giftBox.position.set(bx, -L.drawerH * 0.14, -L.drawerD * 0.48 + (i % 2) * 0.03 * S);
        giftBox.rotation.y = (rand() - 0.5) * 0.12;
        const ribbon = makeMesh(
            `drawer_stock_ribbon_${i + 1}`,
            makeRoundedBox(0.186 * S, 0.098 * S, 0.022 * S, 0.003 * S, 1, 2.6),
            matBrass
        );
        ribbon.position.copy(giftBox.position);
        ribbon.rotation.copy(giftBox.rotation);
        drawerOff.add(giftBox, ribbon);
    }
    drawerOff.add(drawerBox, drawerFront);

    // --- 3. Upper Display Frame, Backboard & Rear Service Detail ---
    const upperGroup = makeGroup('rack_upper_group');
    animGroup.add(upperGroup);

    const backZ = -L.rackD * 0.5 + 0.065 * S;
    const postX = L.rackW * 0.5 - L.postW * 0.5 - 0.025 * S;
    const postCenterY = L.plinthTopY + L.upperH * 0.5 - 0.01 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * postX;
        const post = markNamedPart(makeMesh(
            `rack_upright_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.upperH + 0.02 * S, L.postD, 0.012 * S, 2, L.smooth)),
            matWood
        ));
        post.position.set(px, postCenterY, backZ + 0.05 * S);

        const collarBot = makeMesh(
            `rack_post_shoe_${tag}`,
            makeRoundedBox(L.postW + 0.018 * S, 0.036 * S, L.postD + 0.018 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        collarBot.position.set(px, L.plinthTopY + 0.016 * S, backZ + 0.05 * S);

        const collarTop = makeMesh(
            `rack_post_capital_${tag}`,
            makeRoundedBox(L.postW + 0.020 * S, 0.038 * S, L.postD + 0.020 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        collarTop.position.set(px, L.rackTopY - 0.026 * S, backZ + 0.05 * S);
        upperGroup.add(post, collarBot, collarTop);

        // Side cheek strut connecting upright forward to front plinth edge
        makeStrutBetween(
            `rack_side_brace_${tag}`,
            [px, L.plinthTopY + 0.04 * S, L.rackD * 0.5 - 0.08 * S],
            [px, L.plinthTopY + 0.34 * S, backZ + 0.05 * S],
            0.014 * S, matBrass, { parent: upperGroup, embed: 0.015 * S }
        );
    }

    const backBoard = markNamedPart(makeMesh(
        'rack_backboard',
        makeRoundedBox(L.rackW - L.postW * 2 - 0.03 * S, L.upperH, L.backThick, 0.008 * S, 1, 2.5),
        matWoodDark
    ));
    backBoard.position.set(0, postCenterY, backZ);
    upperGroup.add(backBoard);

    // Back 3/4 craftsmanship: recessed rear wainscoting panel, brass conduit, and louvered vents
    const rearWainscot = markNamedPart(makeMesh(
        'rack_rear_wainscot',
        makeRecessedPanel(L.rackW - 0.16 * S, L.upperH - 0.14 * S, 0.026 * S, 0.042 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matWood
    ));
    rearWainscot.rotation.y = Math.PI;
    rearWainscot.position.set(0, postCenterY, backZ - L.backThick * 0.5 - 0.010 * S);
    upperGroup.add(rearWainscot);

    const rearPlinthPanel = makeMesh(
        'rack_rear_plinth_panel',
        makeRecessedPanel(L.rackW - 0.16 * S, L.plinthH - 0.08 * S, 0.024 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matWoodDark
    );
    rearPlinthPanel.rotation.y = Math.PI;
    rearPlinthPanel.position.set(0, plinthY, -L.rackD * 0.5 - 0.008 * S);
    plinthGroup.add(rearPlinthPanel);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(
            `rack_rear_louver_${i + 1}`,
            makeRoundedBox(L.rackW * 0.32, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        louver.position.set(0, plinthY - 0.04 * S + i * 0.04 * S, -L.rackD * 0.5 - 0.016 * S);
        louver.rotation.x = 0.25;
        plinthGroup.add(louver);
    }

    makeStrutBetween(
        'rack_rear_conduit',
        [L.rackW * 0.28, L.footH + 0.04 * S, -L.rackD * 0.5 - 0.016 * S],
        [L.rackW * 0.28, L.rackTopY - 0.04 * S, backZ - L.backThick * 0.5 - 0.024 * S],
        0.009 * S, matBrass, { parent: upperGroup, embed: 0.012 * S }
    );

    // --- 4. Dynamic Shelf Tiers & Curated Museum Souvenirs ---
    const corbelPts = [[0, 0], [0.16 * S, 0], [0.16 * S, 0.022 * S], [0.06 * S, 0.045 * S], [0.024 * S, 0.12 * S], [0, 0.12 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.022 * S, 0.004 * S, { axis: 'x' });
    const shelfW = L.rackW - L.postW * 2 - 0.04 * S;
    const shelfZ = backZ + L.backThick * 0.5 + L.shelfD * 0.5 - 0.012 * S;

    const vaseGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.024 * S, 0.018 * S], [0.056 * S, 0.078 * S],
        [0.048 * S, 0.128 * S], [0.022 * S, 0.155 * S], [0.034 * S, 0.185 * S], [0, 0.185 * S]
    ], 14);
    const bustGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.036 * S, 0.024 * S], [0.022 * S, 0.048 * S],
        [0.056 * S, 0.072 * S], [0.048 * S, 0.105 * S], [0.022 * S, 0.122 * S],
        [0.040 * S, 0.158 * S], [0.034 * S, 0.194 * S], [0, 0.205 * S]
    ], 14);
    const mugGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.088 * S], [0.032 * S, 0.088 * S], [0, 0.082 * S]
    ], 12);
    const obeliskGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.015 * S, 0.085 * S], [0, 0.106 * S]
    ], 4);
    const globeDomeGeo = new THREE.SphereGeometry(0.062 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.68);
    const globeBaseGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.018 * S], [0.046 * S, 0.038 * S], [0, 0.038 * S]
    ], 14);

    for (let t = 0; t < shelfTiers; t++) {
        const shelfY = L.plinthTopY + 0.055 * S + t * L.tierStep;
        const surfY = shelfY + L.shelfThick * 0.5 + 0.008 * S;

        const shelf = markNamedPart(makeMesh(
            `rack_shelf_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfThick, L.shelfD, 0.008 * S, 2, L.smooth)),
            matWood
        ));
        shelf.position.set(0, shelfY, shelfZ);
        upperGroup.add(shelf);

        const pad = makeMesh(
            `rack_velvet_pad_${t + 1}`,
            makeRoundedBox(shelfW - 0.04 * S, 0.010 * S, L.shelfD - 0.05 * S, 0.004 * S, 1, 2.5),
            matVelvet
        );
        pad.position.set(0, shelfY + L.shelfThick * 0.5 + 0.004 * S, shelfZ);
        upperGroup.add(pad);

        // Front brass safety gallery rail + stanchions
        const railZ = shelfZ + L.shelfD * 0.5 - 0.022 * S;
        const railY = surfY + 0.038 * S;
        makeStrutBetween(
            `rack_guard_rail_${t + 1}`,
            [-shelfW * 0.46, railY, railZ], [shelfW * 0.46, railY, railZ],
            0.006 * S, matBrass, { parent: upperGroup, embed: 0.005 * S }
        );
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `rack_guard_post_${t + 1}_${sx > 0 ? 'l' : 'r'}`,
                [sx * shelfW * 0.44, shelfY + L.shelfThick * 0.4, railZ],
                [sx * shelfW * 0.44, railY + 0.006 * S, railZ],
                0.0065 * S, matBrass, { parent: upperGroup, embed: 0.006 * S }
            );
            const corbel = makeMesh(`rack_corbel_${t + 1}_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matBrass);
            corbel.position.set(sx * (shelfW * 0.5 - 0.04 * S), shelfY - L.shelfThick * 0.5 - 0.115 * S, backZ + L.backThick * 0.5 - 0.004 * S);
            upperGroup.add(corbel);
        }

        // Subtle under-shelf gallery LED bar (localized accent for nightMode)
        if (t > 0) {
            const ledStrip = makeMesh(
                `rack_shelf_led_${t + 1}`,
                makeRoundedBox(shelfW * 0.72, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5),
                matGlow, false
            );
            ledStrip.position.set(0, shelfY - L.shelfThick * 0.5 - 0.004 * S, shelfZ + L.shelfD * 0.25);
            upperGroup.add(ledStrip);
        }

        // Populate curated souvenirs per tier
        if (t === 0) {
            // Art books stack + upright catalogue books + framed exhibition print
            const bX = -shelfW * 0.30;
            for (let b = 0; b < 4; b++) {
                const bMat = b % 3 === 0 ? matBookA : b % 3 === 1 ? matBookB : matBookC;
                const book = makeMesh(
                    `souvenir_artbook_${b + 1}`,
                    makeRoundedBox(0.036 * S, 0.21 * S - b * 0.01 * S, 0.155 * S, 0.006 * S, 1, 2.5),
                    bMat
                );
                book.position.set(bX + b * 0.042 * S, surfY + (0.21 * S - b * 0.01 * S) * 0.5 - 0.004 * S, shelfZ - 0.02 * S);
                book.rotation.z = b === 3 ? -0.14 : (rand() - 0.5) * 0.03;
                upperGroup.add(book);
            }

            const frameHost = makeMesh(
                'souvenir_print_frame',
                bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
                matBrass
            );
            frameHost.position.set(0.02 * S, surfY + 0.105 * S, shelfZ - 0.02 * S);
            frameHost.rotation.set(-0.20, 0.06, 0);
            upperGroup.add(frameHost);
            mountSurfaceDecal('souvenir_print_art', frameHost, matPrintDecal, [0.152 * S, 0.190 * S], {
                face: '+z', surfaceOffset: 0.0045
            });

            // Rolled museum poster tubes in a small brass ring holder
            const caddyX = shelfW * 0.30;
            const caddyRing = makeMesh('souvenir_poster_caddy', makeLatheProfile([
                [0, 0], [0.064 * S, 0], [0.068 * S, 0.095 * S], [0.060 * S, 0.095 * S], [0, 0.088 * S]
            ], 12), matBrass);
            caddyRing.position.set(caddyX, surfY - 0.004 * S, shelfZ);
            upperGroup.add(caddyRing);
            for (let p = 0; p < 3; p++) {
                const ang = (p / 3) * Math.PI * 2 + 0.4;
                const tube = makeMesh(
                    `souvenir_poster_tube_${p + 1}`,
                    makeRoundedBox(0.032 * S, 0.24 * S, 0.032 * S, 0.014 * S, 1, 2.2),
                    p === 1 ? matCeramic : matBookA
                );
                tube.position.set(caddyX + Math.cos(ang) * 0.022 * S, surfY + 0.115 * S, shelfZ + Math.sin(ang) * 0.022 * S);
                tube.rotation.set(Math.sin(ang) * 0.10, 0, -Math.cos(ang) * 0.10);
                upperGroup.add(tube);
            }
        } else if (t === 1) {
            // Classical stone mini bust + terracotta amphora + glass dome snow-globe + ceramic mugs
            const bust = markNamedPart(makeMesh('souvenir_marble_bust', bustGeo, matStone));
            bust.position.set(-shelfW * 0.32, surfY - 0.004 * S, shelfZ - 0.01 * S);
            bust.rotation.y = 0.22;
            upperGroup.add(bust);

            const vase = markNamedPart(makeMesh('souvenir_amphora_vase', vaseGeo, matTerra));
            vase.position.set(-shelfW * 0.08, surfY - 0.004 * S, shelfZ + 0.01 * S);
            upperGroup.add(vase);

            const globeX = shelfW * 0.14;
            const globeBase = makeMesh('souvenir_globe_base', globeBaseGeo, matWoodDark);
            globeBase.position.set(globeX, surfY - 0.004 * S, shelfZ);
            const obelisk = makeMesh('souvenir_globe_obelisk', obeliskGeo, matBrass);
            obelisk.position.set(globeX, surfY + 0.032 * S, shelfZ);
            const globeDome = makeMesh('souvenir_globe_glass', globeDomeGeo, matGlass, false);
            globeDome.position.set(globeX, surfY + 0.082 * S, shelfZ);
            upperGroup.add(globeBase, obelisk, globeDome);

            for (let m = 0; m < 2; m++) {
                const mug = makeMesh(`souvenir_museum_mug_${m + 1}`, mugGeo, m === 0 ? matCeramic : matBookB);
                mug.position.set(shelfW * 0.34 - m * 0.095 * S, surfY - 0.004 * S, shelfZ + (m === 0 ? 0.02 * S : -0.04 * S));
                upperGroup.add(mug);
            }
        } else if (t === 2) {
            // Slanted postcard display tray + museum souvenir boxes
            const cardCount = Math.max(4, Math.floor(shelfW / (0.19 * S)));
            const cardSpan = shelfW * 0.78;
            for (let c = 0; c < cardCount; c++) {
                const cx = -cardSpan * 0.5 + (c + 0.5) * (cardSpan / cardCount);
                const cMat = c % 3 === 0 ? matCeramic : c % 3 === 1 ? matBookA : matBookC;
                const card = makeMesh(
                    `souvenir_postcard_${c + 1}`,
                    makeRoundedBox(0.115 * S, 0.165 * S, 0.010 * S, 0.003 * S, 1, 2.5),
                    cMat
                );
                card.position.set(cx, surfY + 0.080 * S, shelfZ - 0.01 * S);
                card.rotation.set(-0.24, (rand() - 0.5) * 0.08, 0);
                upperGroup.add(card);
                if (c === 1 || c === cardCount - 2) {
                    mountSurfaceDecal(`souvenir_postcard_art_${c + 1}`, card, matPrintDecal, [0.098 * S, 0.140 * S], {
                        face: '+z', surfaceOffset: 0.0045
                    });
                }
            }
        } else {
            // Tier 4 (grand_max / alt_silhouette): miniature stone pyramids, amphora pair & collector boxes
            for (let k = -1; k <= 1; k++) {
                const kx = k * shelfW * 0.28;
                if (k === 0) {
                    const pyr = makeMesh('souvenir_mini_pyramid', makeLatheProfile([[0, 0], [0.075 * S, 0], [0, 0.125 * S]], 4), matStone);
                    pyr.position.set(kx, surfY - 0.004 * S, shelfZ);
                    pyr.rotation.y = Math.PI * 0.25;
                    upperGroup.add(pyr);
                } else {
                    const col = makeMesh(`souvenir_mini_column_${k > 0 ? 'l' : 'r'}`, bustGeo, k > 0 ? matCeramic : matTerra);
                    col.position.set(kx, surfY - 0.004 * S, shelfZ);
                    upperGroup.add(col);
                }
            }
        }
    }

    corbelGeo.dispose();
    vaseGeo.dispose();
    bustGeo.dispose();
    mugGeo.dispose();
    obeliskGeo.dispose();
    globeDomeGeo.dispose();
    globeBaseGeo.dispose();

    // --- 5. Crown Molding, Finials & Optional Spotlighted Header Sign ---
    const crownMesh = markNamedPart(makeMesh(
        'rack_crown_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.055 * S, 0.056 * S, L.rackD * 0.62, 0.014 * S, 2, L.smooth)),
        matWoodDark
    ));
    crownMesh.position.set(0, L.rackTopY + 0.018 * S, backZ + 0.075 * S);
    upperGroup.add(crownMesh);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.016 * S, 0.022 * S], [0.030 * S, 0.052 * S], [0.010 * S, 0.082 * S], [0, 0.095 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const finial = makeMesh(`rack_crown_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        finial.position.set(sx * postX, L.rackTopY + 0.042 * S, backZ + 0.05 * S);
        upperGroup.add(finial);
    }
    finialGeo.dispose();

    if (hasHeaderSign) {
        const signCenterY = L.rackTopY + 0.046 * S + L.signH * 0.5 + 0.042 * S;
        const signZ = backZ + 0.08 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `rack_sign_post_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.signW * 0.34), L.rackTopY + 0.036 * S, signZ],
                [sx * (L.signW * 0.34), signCenterY - L.signH * 0.42, signZ],
                0.012 * S, matBrass, { parent: upperGroup, embed: 0.014 * S }
            );
        }

        const signBoard = markNamedPart(makeMesh(
            'rack_header_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010 * S, 2, L.smooth)),
            matWood
        ));
        signBoard.position.set(0, signCenterY, signZ);
        upperGroup.add(signBoard);

        const signTopTrim = makeMesh(
            'rack_header_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.024 * S, 0.022 * S, L.signD + 0.016 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        signTopTrim.position.set(0, signCenterY + L.signH * 0.5 + 0.004 * S, signZ);
        upperGroup.add(signTopTrim);

        mountSurfaceDecal('rack_header_sign_decal', signBoard, matHeaderDecal, [L.signW - 0.05 * S, L.signH - 0.04 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Twin curved brass gooseneck gallery spotlights illuminating the sign & top shelves
        const shadeGeo = makeLatheProfile([
            [0, 0.072 * S], [0.024 * S, 0.072 * S], [0.052 * S, 0], [0.044 * S, 0], [0.018 * S, 0.064 * S], [0, 0.064 * S]
        ], 12);
        const bulbGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (L.signW * 0.28);
            const armPts = [
                [lx, signCenterY + L.signH * 0.48, signZ],
                [lx, signCenterY + L.signH * 0.5 + 0.09 * S, signZ + 0.06 * S],
                [lx, signCenterY + L.signH * 0.5 + 0.07 * S, signZ + 0.20 * S],
                [lx, signCenterY + L.signH * 0.5 + 0.01 * S, signZ + 0.23 * S]
            ];
            const armMesh = makeMesh(`rack_spot_arm_${tag}`, makeTaperedTube(armPts, 0.008 * S, 10, 8), matBrass);
            const shade = markNamedPart(makeMesh(`rack_spot_shade_${tag}`, shadeGeo, matBrass));
            shade.position.set(lx, signCenterY + L.signH * 0.5 - 0.036 * S, signZ + 0.215 * S);
            shade.rotation.x = -0.45;
            const bulb = makeMesh(`rack_spot_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, signCenterY + L.signH * 0.5 - 0.032 * S, signZ + 0.210 * S);
            upperGroup.add(armMesh, shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    } else {
        // Open-top boutique brass gallery rail when header sign is disabled
        makeStrutBetween(
            'rack_top_gallery_rail',
            [-postX + 0.04 * S, L.rackTopY + 0.076 * S, backZ + 0.05 * S],
            [postX - 0.04 * S, L.rackTopY + 0.076 * S, backZ + 0.05 * S],
            0.008 * S, matBrass, { parent: upperGroup, embed: 0.008 * S }
        );
    }

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shelf_slot_1', animGroup, [0, L.plinthTopY + 0.055 * S + L.shelfThick * 0.5 + 0.01 * S, shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('shelf_slot_2', animGroup, [0, L.plinthTopY + 0.055 * S + L.tierStep + L.shelfThick * 0.5 + 0.01 * S, shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthGroup, { name: 'col_rack_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_rack_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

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