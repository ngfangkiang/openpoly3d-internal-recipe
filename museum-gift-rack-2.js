// Asset: museum_gift_rack | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal-curator multi-tier museum gift shop display rack with sliding stock drawer,
// recessed wainscoting, optional gallery marquee lamps, and curated souvenir displays.

export const meta = {
    id: 'museum_gift_rack',
    name: 'Museum Gift Rack',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_rack', 'openable_drawer', 'surface_placement', 'retail_souvenirs'],
    sceneTags: ['museum', 'gift_shop', 'display_rack', 'furniture', 'souvenir', 'gallery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'limestone_oak', 'midnight_velvet'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.56, step: 0.12 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Curator Rack', values: { colorway: 'mahogany_brass', widthSpan: 1.28, shelfTiers: 3, hasHeaderCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gift Stand', values: { colorway: 'limestone_oak', widthSpan: 1.04, shelfTiers: 2, hasHeaderCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Exhibition Wall', values: { colorway: 'midnight_velvet', widthSpan: 1.56, shelfTiers: 4, hasHeaderCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Gallery Glow', values: { colorway: 'mahogany_brass', widthSpan: 1.32, shelfTiers: 3, hasHeaderCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Oak Bookcase', values: { colorway: 'limestone_oak', widthSpan: 1.44, shelfTiers: 3, hasHeaderCanopy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_display_vitrine', 'museum_ticket_kiosk', 'museum_velvet_stanchion', 'museum_info_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        mountOnBounds, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'limestone_oak', 'midnight_velvet'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 1.04, 1.56, 1.28);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasHeaderCanopy = options.hasHeaderCanopy !== undefined ? Boolean(options.hasHeaderCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasHeaderCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6E3B26', woodDark: '#4D281A', velvet: '#7C2434', brass: '#D4A24C',
            darkMetal: '#353B45', ceramic: '#2F6FD6', ceramicAlt: '#E2C285',
            marble: '#E9E4DA', glow: '#FFB85C', signBg: '#231512'
        },
        limestone_oak: {
            wood: '#B98C5A', woodDark: '#8A633C', velvet: '#2E5B4F', brass: '#C9A154',
            darkMetal: '#464E59', ceramic: '#C93B4B', ceramicAlt: '#56A846',
            marble: '#F2EFE8', glow: '#FFE59E', signBg: '#1F2F2A'
        },
        midnight_velvet: {
            wood: '#333B4A', woodDark: '#232833', velvet: '#263A66', brass: '#E0B45A',
            darkMetal: '#1F242D', ceramic: '#D85A4A', ceramicAlt: '#4DB6AC',
            marble: '#E4E8EE', glow: '#FFAD42', signBg: '#151B28'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const footH = 0.055 * S;
    const plinthH = 0.40 * S;
    const counterThick = 0.042 * S;
    const tierStep = 0.33 * S;
    const shelfThick = 0.028 * S;
    const rackW = widthSpan * S;
    const rackD = 0.50 * S;
    const upperD = 0.40 * S;
    const postW = 0.062 * S;
    const innerW = rackW - postW * 2 - 0.02 * S;
    const counterY = footH + plinthH + counterThick;
    const upperH = shelfTiers * tierStep + 0.14 * S;
    const crownY = counterY + upperH;
    const crownH = 0.075 * S;
    const crownTopY = crownY + crownH;

    const L = strictLayout({
        S, rackW, rackD, upperD, postW, innerW,
        footH, plinthH, counterThick, counterY,
        tierStep, shelfThick, upperH, crownY, crownH, crownTopY,
        shelfTiers, hasHeaderCanopy: hasHeaderCanopy ? 1 : 0,
        drawerW: rackW - 0.16 * S,
        drawerH: plinthH - 0.11 * S,
        drawerD: rackD - 0.09 * S,
        drawerStroke: 0.28 * S,
        backZ: -rackD * 0.5 + 0.03 * S,
        upperCenterZ: -0.04 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matVelvet = makeMat('mat_rack_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_rack_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82 });
    const matCeramic = makeMat('mat_souvenir_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.14, metalness: 0.08 });
    const matCeramicAlt = makeMat('mat_souvenir_ceramic_alt', 'primary_surface', { color: pal.ceramicAlt, roughness: 0.16, metalness: 0.06 });
    const matMarble = makeMat('mat_souvenir_marble', 'stone_mineral', { color: pal.marble, roughness: 0.78, metalness: 0.02 });
    const matBookRed = makeMat('mat_book_red', 'secondary_trim', { color: '#C93B4B', roughness: 0.66, metalness: 0.02, microKind: 'leather' });
    const matBookBlue = makeMat('mat_book_blue', 'secondary_trim', { color: '#2F6FD6', roughness: 0.66, metalness: 0.02, microKind: 'leather' });
    const matBookGreen = makeMat('mat_book_green', 'secondary_trim', { color: '#3B8C5A', roughness: 0.68, metalness: 0.02, microKind: 'leather' });
    const matCream = makeMat('mat_paper_cream', 'secondary_trim', { color: '#FFF6E5', roughness: 0.76, metalness: 0.01 });
    const matGlass = makeMat('mat_souvenir_glass', 'glass_clear', {
        color: '#9AD9F7', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gallery_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUSEUM GIFT SHOP', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '600 20px Georgia, serif';
        ctx.fillText('CURATED SOUVENIRS  •  ART PRINTS  •  BOOKS', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.10, transparent: false });

    const matDrawerLabelDecal = makeCanvasDecal('mat_drawer_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#2B221E';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE STOCK', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 96, roughness: 0.55, metalness: 0.04, transparent: false });

    const matRearGuideDecal = makeCanvasDecal('mat_rear_guide_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2A2320';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('GALLERY FLOOR MAP', w * 0.5, 48, w - 48);
        ctx.fillStyle = pal.velvet;
        ctx.fillRect(42, 74, w - 84, 58);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '600 18px sans-serif';
        ctx.fillText('HALL A · ANTIQUITIES', w * 0.5, 108, w - 100);
        ctx.fillStyle = '#3B607A';
        ctx.fillRect(42, 146, (w - 96) * 0.5, 58);
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(w * 0.5 + 6, 146, (w - 96) * 0.5, 58);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillText('FOSSILS', 42 + (w - 96) * 0.25, 180, (w - 110) * 0.5);
        ctx.fillText('ART SHOP', w * 0.5 + 6 + (w - 96) * 0.25, 180, (w - 110) * 0.5);
    }, { width: 384, height: 256, roughness: 0.48, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_velvet) matByName.mat_rack_velvet.color.set(p.velvet);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_dark_metal) matByName.mat_rack_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_souvenir_ceramic) matByName.mat_souvenir_ceramic.color.set(p.ceramic);
        if (matByName.mat_souvenir_ceramic_alt) matByName.mat_souvenir_ceramic_alt.color.set(p.ceramicAlt);
        if (matByName.mat_souvenir_marble) matByName.mat_souvenir_marble.color.set(p.marble);
        if (matByName.mat_gallery_lamp_glow) {
            matByName.mat_gallery_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_gallery_lamp_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_gallery_lamp_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Bun Feet with Brass Ferrules
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.036 * S, 0.022 * S], [0.032 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.033 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.08 * S);
            const fz = sz * (L.rackD * 0.5 - 0.07 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    // 2. Plinth Base (Hollow U-Frame + Wainscoting for Drawer Cavity)
    const plinthGroup = makeGroup('rack_plinth_group');
    const baseSkirt = markNamedPart(makeMesh('rack_plinth_skirt', makeRoundedBox(L.rackW + 0.028 * S, 0.048 * S, L.rackD + 0.028 * S, 0.010 * S, 2, smooth), matWoodDark));
    baseSkirt.position.set(0, L.footH + 0.024 * S, 0);
    const plinthFloor = makeMesh('rack_plinth_floor', makeRoundedBox(L.rackW - 0.04 * S, 0.032 * S, L.rackD - 0.04 * S, 0.006 * S, 1, smooth), matWoodDark);
    plinthFloor.position.set(0, L.footH + 0.052 * S, 0);
    plinthGroup.add(baseSkirt, plinthFloor);

    const sideWallW = 0.056 * S;
    const sideWallH = L.plinthH - 0.048 * S;
    const sideWallY = L.footH + 0.048 * S + sideWallH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `rack_plinth_side_${tag}`,
            makeRecessedPanel(sideWallW, sideWallH, L.rackD - 0.016 * S, 0.04 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (L.rackW * 0.5 - sideWallW * 0.5), sideWallY, 0);
        plinthGroup.add(sidePanel);
    }

    const plinthBack = markNamedPart(makeMesh(
        'rack_plinth_back',
        makeRecessedPanel(L.rackW - sideWallW * 2 + 0.012 * S, sideWallH, 0.044 * S, 0.045 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    plinthBack.position.set(0, sideWallY, -L.rackD * 0.5 + 0.026 * S);
    const rearLouverPlate = makeMesh('rack_rear_louver', makeRoundedBox(0.28 * S, 0.11 * S, 0.014 * S, 0.004 * S, 1, smooth), matDarkMetal);
    rearLouverPlate.position.set(0, sideWallY, -L.rackD * 0.5 + 0.006 * S);
    plinthGroup.add(plinthBack, rearLouverPlate);

    const counterLedge = markNamedPart(makeMesh('rack_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, L.counterThick, L.rackD + 0.036 * S, 0.012 * S, 2, smooth)), matWood));
    counterLedge.position.set(0, L.counterY - L.counterThick * 0.5, 0);
    const counterTrim = makeMesh('rack_counter_brass_trim', makeRoundedBox(L.rackW + 0.042 * S, 0.010 * S, L.rackD + 0.042 * S, 0.003 * S, 1, smooth), matBrass);
    counterTrim.position.set(0, L.counterY - L.counterThick + 0.008 * S, 0);
    plinthGroup.add(counterLedge, counterTrim);
    animGroup.add(plinthGroup);

    // 3. Sliding Archive Stock Drawer (Prismatic Slide)
    const drawerCenterY = L.footH + 0.068 * S + L.drawerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stock_pivot', animGroup, [0, drawerCenterY, L.rackD * 0.5 - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_stock_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.028 * S, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const labelFrame = makeMesh('rack_drawer_label_frame', makeRoundedBox(0.18 * S, 0.064 * S, 0.010 * S, 0.003 * S, 1, smooth), matBrass);
    mountOnBounds(labelFrame, drawerFront, '+z', 0.002 * S, [0, 0.012 * S, 0], drawerOff);
    mountSurfaceDecal('rack_drawer_label_decal', labelFrame, matDrawerLabelDecal, [0.156 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const pullX = sgn * (L.drawerW * 0.30);
        const pullPlate = makeMesh(`rack_drawer_pull_plate_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, smooth), matBrass);
        pullPlate.position.set(pullX, -0.012 * S, 0.024 * S);
        const pullBar = makeMesh(`rack_drawer_pull_bar_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, smooth)), matBrass);
        pullBar.position.set(pullX, -0.014 * S, 0.036 * S);
        drawerOff.add(pullPlate, pullBar);
    }

    // Stock items inside drawer (visible when openAmount > 0)
    const drawerInnerFloorY = -L.drawerH * 0.5 + L.drawerH * 0.22;
    const stockBox1 = makeMesh('drawer_gift_box_a', makeRoundedBox(0.22 * S, 0.085 * S, 0.20 * S, 0.008 * S, 1, smooth), matBookRed);
    stockBox1.position.set(-L.drawerW * 0.24, drawerInnerFloorY + 0.040 * S, -L.drawerD * 0.48);
    stockBox1.rotation.y = 0.06;
    const stockBox2 = makeMesh('drawer_gift_box_b', makeRoundedBox(0.20 * S, 0.075 * S, 0.18 * S, 0.008 * S, 1, smooth), matBookBlue);
    stockBox2.position.set(0.02 * S, drawerInnerFloorY + 0.035 * S, -L.drawerD * 0.52);
    stockBox2.rotation.y = -0.05;
    const posterTubeGeo = makeLatheProfile([[0, -0.14 * S], [0.026 * S, -0.14 * S], [0.026 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const posterTube = makeMesh('drawer_poster_tube', posterTubeGeo, matCream);
    posterTube.rotation.z = Math.PI * 0.5;
    posterTube.position.set(L.drawerW * 0.26, drawerInnerFloorY + 0.024 * S, -L.drawerD * 0.44);
    posterTubeGeo.dispose();
    drawerOff.add(drawerBox, drawerFront, stockBox1, stockBox2, posterTube);

    // 4. Upper Display Superstructure (Pilasters, Velvet Backboard, Rear Gallery Map, Crown)
    const upperGroup = makeGroup('rack_upper_group');
    const upperMidY = L.counterY + L.upperH * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.rackW * 0.5 - L.postW * 0.5 - 0.012 * S);
        const pilaster = markNamedPart(makeMesh(`rack_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.upperH + 0.016 * S, L.upperD, 0.010 * S, 2, smooth)), matWood));
        pilaster.position.set(px, upperMidY, L.upperCenterZ);
        const inlay = makeMesh(`rack_pilaster_inlay_${tag}`, makeRoundedBox(0.014 * S, L.upperH - 0.08 * S, 0.012 * S, 0.003 * S, 1, smooth), matBrass);
        inlay.position.set(px, upperMidY, L.upperCenterZ + L.upperD * 0.5 + 0.002 * S);
        upperGroup.add(pilaster, inlay);
    }

    // Front velvet display backing + rear wainscot & museum floor map (rich Back 3/4 detail)
    const backboard = markNamedPart(makeMesh(
        'rack_velvet_backboard',
        makeRecessedPanel(L.innerW + 0.024 * S, L.upperH + 0.012 * S, 0.036 * S, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matVelvet
    ));
    backboard.position.set(0, upperMidY, L.backZ + 0.026 * S);

    const rearUpperWood = markNamedPart(makeMesh(
        'rack_rear_wainscot',
        makeRecessedPanel(L.innerW + 0.036 * S, L.upperH, 0.028 * S, 0.048 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearUpperWood.position.set(0, upperMidY, L.backZ - 0.006 * S);

    const rearMapFrame = makeMesh('rack_rear_map_frame', makeRoundedBox(Math.min(L.innerW * 0.62, 0.66 * S), 0.42 * S, 0.016 * S, 0.005 * S, 1, smooth), matBrass);
    mountOnBounds(rearMapFrame, rearUpperWood, '-z', 0.002 * S, [0, 0.06 * S, 0], upperGroup);
    mountSurfaceDecal('rack_rear_map_decal', rearMapFrame, matRearGuideDecal, [Math.min(L.innerW * 0.56, 0.60 * S), 0.36 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // Stepped Crown Cornice (inset tiers to prevent Z-fighting)
    const crownLower = markNamedPart(makeMesh('rack_crown_lower', makeRoundedBox(L.rackW + 0.032 * S, L.crownH * 0.52, L.upperD + 0.044 * S, 0.010 * S, 2, smooth), matWoodDark));
    crownLower.position.set(0, L.crownY + L.crownH * 0.24, L.upperCenterZ + 0.008 * S);
    const crownCap = markNamedPart(makeMesh('rack_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.072 * S, L.crownH * 0.56, L.upperD + 0.084 * S, 0.012 * S, 2, smooth)), matWood));
    crownCap.position.set(0, L.crownY + L.crownH * 0.72, L.upperCenterZ + 0.012 * S);
    const crownBrassFillet = makeMesh('rack_crown_brass_fillet', makeRoundedBox(L.rackW + 0.052 * S, 0.012 * S, L.upperD + 0.064 * S, 0.003 * S, 1, smooth), matBrass);
    crownBrassFillet.position.set(0, L.crownY + L.crownH * 0.46, L.upperCenterZ + 0.010 * S);
    upperGroup.add(backboard, rearUpperWood, crownLower, crownCap, crownBrassFillet);

    // 5. Macro Asymmetry: Side Brass Hook Rail with Hanging Souvenir Tote & Lanyards (+X side)
    const sideRailX = L.rackW * 0.5 - 0.004 * S;
    const sideRailY = L.counterY + L.upperH * 0.62;
    const hookBar = makeMesh('rack_side_hook_bar', makeRoundedBox(0.018 * S, 0.028 * S, L.upperD * 0.74, 0.005 * S, 1, smooth), matBrass);
    hookBar.position.set(sideRailX, sideRailY, L.upperCenterZ);
    upperGroup.add(hookBar);
    const toteBag = makeMesh('souvenir_hanging_tote', makeRoundedBox(0.032 * S, 0.24 * S, 0.19 * S, 0.009 * S, 2, 2.2), matCream);
    toteBag.position.set(sideRailX + 0.024 * S, sideRailY - 0.16 * S, L.upperCenterZ + 0.04 * S);
    toteBag.rotation.z = 0.05;
    const totePrint = makeMesh('souvenir_tote_badge', makeRoundedBox(0.008 * S, 0.10 * S, 0.09 * S, 0.002 * S, 1, smooth), matVelvet);
    totePrint.position.set(sideRailX + 0.040 * S, sideRailY - 0.17 * S, L.upperCenterZ + 0.04 * S);
    totePrint.rotation.z = 0.05;
    makeStrutBetween('souvenir_tote_hook', [sideRailX, sideRailY, L.upperCenterZ + 0.04 * S], [sideRailX + 0.024 * S, sideRailY - 0.045 * S, L.upperCenterZ + 0.04 * S], 0.007 * S, matBrass, { parent: upperGroup });
    const lanyardTag = makeMesh('souvenir_hanging_lanyard', makeRoundedBox(0.014 * S, 0.14 * S, 0.075 * S, 0.004 * S, 1, smooth), matBookBlue);
    lanyardTag.position.set(sideRailX + 0.018 * S, sideRailY - 0.11 * S, L.upperCenterZ - 0.10 * S);
    makeStrutBetween('souvenir_lanyard_hook', [sideRailX, sideRailY, L.upperCenterZ - 0.10 * S], [sideRailX + 0.018 * S, sideRailY - 0.042 * S, L.upperCenterZ - 0.10 * S], 0.006 * S, matBrass, { parent: upperGroup });
    upperGroup.add(toteBag, totePrint, lanyardTag);

    // 6. Multi-Tier Shelves, Brass Guard Rails, Under-Shelf Warm Strips & Curated Souvenirs
    const bookMats = [matBookRed, matBookBlue, matBookGreen, matVelvet];
    const vaseGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.054 * S, 0.065 * S], [0.046 * S, 0.125 * S],
        [0.024 * S, 0.160 * S], [0.034 * S, 0.182 * S], [0.028 * S, 0.186 * S], [0, 0.186 * S]
    ], 12);
    const mugGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.088 * S], [0.032 * S, 0.092 * S], [0, 0.092 * S]
    ], 10);
    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.042 * S, 0.018 * S], [0.024 * S, 0.048 * S], [0.036 * S, 0.064 * S], [0, 0.064 * S]
    ], 10);
    const domeGeo = new THREE.SphereGeometry(0.062 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);

    const shelfFrontZ = L.upperCenterZ + L.upperD * 0.5 - 0.024 * S;
    const shelfDepth = L.upperD - 0.064 * S;
    const shelfCenterZ = L.upperCenterZ + 0.018 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfTopY = L.counterY + (t + 1) * L.tierStep - 0.06 * S;
        const shelfY = shelfTopY - L.shelfThick * 0.5;
        const shelfMesh = markNamedPart(makeMesh(`rack_shelf_${t + 1}`, makeRoundedBox(L.innerW + 0.012 * S, L.shelfThick, shelfDepth, 0.006 * S, 1, smooth), matWood));
        shelfMesh.position.set(0, shelfY, shelfCenterZ);
        upperGroup.add(shelfMesh);

        // Brass front guard rail
        const railY = shelfTopY + 0.028 * S;
        makeStrutBetween(`rack_shelf_rail_${t + 1}`, [-L.innerW * 0.47, railY, shelfFrontZ], [L.innerW * 0.47, railY, shelfFrontZ], 0.006 * S, matBrass, { parent: upperGroup });
        for (const rx of [-L.innerW * 0.44, 0, L.innerW * 0.44]) {
            makeStrutBetween(`rack_rail_post_${t + 1}_${rx === 0 ? 'c' : rx > 0 ? 'l' : 'r'}`, [rx, shelfTopY - 0.004 * S, shelfFrontZ], [rx, railY + 0.004 * S, shelfFrontZ], 0.005 * S, matBrass, { parent: upperGroup });
        }

        // Subtle recessed under-shelf museum LED accent strip (localized <= 10% emissive)
        const ledStrip = makeMesh(`rack_shelf_led_${t + 1}`, makeRoundedBox(L.innerW * 0.76, 0.006 * S, 0.012 * S, 0.002 * S, 1, smooth), matGlow, false);
        ledStrip.position.set(0, shelfY - L.shelfThick * 0.5 - 0.002 * S, shelfFrontZ - 0.028 * S);
        upperGroup.add(ledStrip);

        // Curated Merchandise per Tier (embedded 0.003*S into shelfTopY for zero float)
        const itemY = shelfTopY - 0.003 * S;
        if (t === 0) {
            // Tier 1: Exhibition Art Books + Rolled Print Caddy + Framed Postcard Easel
            const bookCount = Math.max(4, Math.floor(L.innerW / (0.19 * S)));
            const startX = -L.innerW * 0.40;
            for (let b = 0; b < bookCount; b++) {
                const bh = (0.19 + (b % 3) * 0.022) * S;
                const bt = 0.032 * S;
                const book = makeMesh(`souvenir_book_${b + 1}`, makeRoundedBox(bt, bh, 0.16 * S, 0.005 * S, 1, smooth), bookMats[b % bookMats.length]);
                const tilt = b === bookCount - 1 ? -0.18 : (rand() - 0.5) * 0.04;
                book.position.set(startX + b * 0.042 * S + (b === bookCount - 1 ? 0.024 * S : 0), itemY + bh * 0.5, shelfCenterZ - 0.01 * S);
                book.rotation.z = tilt;
                upperGroup.add(book);
            }
            // Horizontal stacked catalog books in center
            for (let s = 0; s < 3; s++) {
                const flatBook = makeMesh(`souvenir_catalog_${s + 1}`, makeRoundedBox(0.20 * S, 0.026 * S, 0.16 * S, 0.004 * S, 1, smooth), bookMats[(s + 1) % bookMats.length]);
                flatBook.position.set(0.06 * S, itemY + (0.013 + s * 0.025) * S, shelfCenterZ + 0.01 * S);
                flatBook.rotation.y = (s - 1) * 0.09;
                upperGroup.add(flatBook);
            }
            // Brass print caddy with rolled art posters on right
            const caddyX = L.innerW * 0.34;
            const caddy = makeMesh('souvenir_print_caddy', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.064 * S, 0.13 * S], [0.056 * S, 0.13 * S], [0, 0.12 * S]], 12), matBrass);
            caddy.position.set(caddyX, itemY, shelfCenterZ);
            upperGroup.add(caddy);
            for (let r = 0; r < 3; r++) {
                const ang = (r / 3) * Math.PI * 2 + 0.4;
                const roll = makeMesh(`souvenir_art_roll_${r + 1}`, makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.21 * S], [0, 0.21 * S]], 8), r === 1 ? matBookRed : matCream);
                roll.position.set(caddyX + Math.cos(ang) * 0.022 * S, itemY + 0.02 * S, shelfCenterZ + Math.sin(ang) * 0.022 * S);
                roll.rotation.set(Math.sin(ang) * 0.08, 0, -Math.cos(ang) * 0.08);
                upperGroup.add(roll);
            }
        } else if (t === 1) {
            // Tier 2: Ceramic Amphora Vases, Miniature Classical Marble Bust, Postcard Fan
            const vase1 = makeMesh('souvenir_vase_primary', vaseGeo, matCeramic);
            vase1.position.set(-L.innerW * 0.34, itemY, shelfCenterZ);
            const vase2 = makeMesh('souvenir_vase_small', vaseGeo, matCeramicAlt);
            vase2.scale.set(0.76, 0.72, 0.76);
            vase2.position.set(-L.innerW * 0.18, itemY, shelfCenterZ + 0.03 * S);
            upperGroup.add(vase1, vase2);

            // Classical Miniature Bust on Velvet Riser
            const bustRiser = makeMesh('souvenir_bust_riser', makeRoundedBox(0.14 * S, 0.032 * S, 0.13 * S, 0.006 * S, 1, smooth), matVelvet);
            bustRiser.position.set(0.02 * S, itemY + 0.016 * S, shelfCenterZ - 0.01 * S);
            const bustPed = makeMesh('souvenir_bust_pedestal', pedestalGeo, matMarble);
            bustPed.position.set(0.02 * S, itemY + 0.030 * S, shelfCenterZ - 0.01 * S);
            const bustShoulders = makeMesh('souvenir_bust_torso', makeRoundedBox(0.095 * S, 0.068 * S, 0.056 * S, 0.020 * S, 2, 2.2), matMarble);
            bustShoulders.position.set(0.02 * S, itemY + 0.118 * S, shelfCenterZ - 0.01 * S);
            const bustHead = makeMesh('souvenir_bust_head', makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.18, seed: 42 }), matMarble);
            bustHead.position.set(0.02 * S, itemY + 0.184 * S, shelfCenterZ - 0.006 * S);
            upperGroup.add(bustRiser, bustPed, bustShoulders, bustHead);

            // Postcard Fan Rack on Right
            const cardBaseX = L.innerW * 0.30;
            const cardTray = makeMesh('souvenir_postcard_tray', makeRoundedBox(0.22 * S, 0.018 * S, 0.12 * S, 0.004 * S, 1, smooth), matBrass);
            cardTray.position.set(cardBaseX, itemY + 0.009 * S, shelfCenterZ + 0.01 * S);
            upperGroup.add(cardTray);
            for (let c = 0; c < 4; c++) {
                const card = makeMesh(`souvenir_postcard_${c + 1}`, makeRoundedBox(0.095 * S, 0.135 * S, 0.008 * S, 0.002 * S, 1, smooth), c % 2 === 0 ? matCream : bookMats[c % bookMats.length]);
                card.position.set(cardBaseX + (c - 1.5) * 0.048 * S, itemY + 0.082 * S, shelfCenterZ - 0.01 * S + (c % 2) * 0.016 * S);
                card.rotation.set(-0.22, (c - 1.5) * 0.08, 0);
                upperGroup.add(card);
            }
        } else if (t === 2) {
            // Tier 3: Souvenir Snow Globe Vitrine, Ammonite Fossil Plaque, Museum Mugs
            const globeX = -L.innerW * 0.30;
            const globeBase = makeMesh('souvenir_globe_base', makeLatheProfile([[0, 0], [0.066 * S, 0], [0.062 * S, 0.042 * S], [0, 0.042 * S]], 12), matWoodDark);
            globeBase.position.set(globeX, itemY, shelfCenterZ);
            const miniObelisk = makeMesh('souvenir_globe_obelisk', makeRoundedBox(0.026 * S, 0.085 * S, 0.026 * S, 0.004 * S, 1, 2.5, 0.45), matBrass);
            miniObelisk.position.set(globeX, itemY + 0.080 * S, shelfCenterZ);
            const globeDome = makeMesh('souvenir_globe_dome', domeGeo, matGlass, false);
            globeDome.position.set(globeX, itemY + 0.088 * S, shelfCenterZ);
            upperGroup.add(globeBase, miniObelisk, globeDome);

            // Framed Fossil Replica Plaque in Center
            const fossilStand = makeMesh('souvenir_fossil_stand', makeRoundedBox(0.16 * S, 0.024 * S, 0.09 * S, 0.005 * S, 1, smooth), matDarkMetal);
            fossilStand.position.set(0.02 * S, itemY + 0.012 * S, shelfCenterZ);
            const fossilPlaque = makeMesh('souvenir_fossil_plaque', makeRoundedBox(0.15 * S, 0.16 * S, 0.024 * S, 0.008 * S, 2, smooth), matMarble);
            fossilPlaque.position.set(0.02 * S, itemY + 0.098 * S, shelfCenterZ - 0.012 * S);
            fossilPlaque.rotation.x = -0.18;
            const fossilShell = makeMesh('souvenir_fossil_shell', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleZ: 0.42, seed: 19 }), matBrass);
            fossilShell.position.set(0.02 * S, itemY + 0.102 * S, shelfCenterZ + 0.002 * S);
            fossilShell.rotation.x = -0.18;
            upperGroup.add(fossilStand, fossilPlaque, fossilShell);

            // Souvenir Ceramic Mugs on Right
            for (let m = 0; m < 2; m++) {
                const mx = L.innerW * (0.24 + m * 0.14);
                const mug = makeMesh(`souvenir_mug_${m + 1}`, mugGeo, m === 0 ? matCeramic : matCeramicAlt);
                mug.position.set(mx, itemY, shelfCenterZ + (m === 0 ? 0.01 * S : -0.02 * S));
                upperGroup.add(mug);
            }
        } else {
            // Tier 4 (grand_max): Collector's Gilded Statuettes & Deluxe Boxed Sets
            for (let k = -1; k <= 1; k++) {
                const kx = k * L.innerW * 0.30;
                const box = makeMesh(`souvenir_collector_box_${k + 2}`, makeRoundedBox(0.16 * S, 0.045 * S, 0.14 * S, 0.007 * S, 1, smooth), k === 0 ? matVelvet : matWoodDark);
                box.position.set(kx, itemY + 0.022 * S, shelfCenterZ);
                const relic = makeMesh(`souvenir_gilded_relic_${k + 2}`, pedestalGeo, matBrass);
                relic.scale.set(1.15, 1.85, 1.15);
                relic.position.set(kx, itemY + 0.042 * S, shelfCenterZ);
                upperGroup.add(box, relic);
            }
        }
    }
    vaseGeo.dispose();
    mugGeo.dispose();
    pedestalGeo.dispose();
    domeGeo.dispose();

    // Also place curated impulse items on the front counter ledge (left & right corners)
    const counterImpulseY = L.counterY - 0.003 * S;
    const brochureHolder = makeMesh('counter_brochure_holder', makeRecessedPanel(0.16 * S, 0.14 * S, 0.065 * S, 0.012 * S, 0.048 * S, 0.004 * S, { upAxis: '+y' }), matBrass);
    brochureHolder.position.set(-L.innerW * 0.38, counterImpulseY + 0.070 * S, L.rackD * 0.5 - 0.075 * S);
    const brochureStack = makeMesh('counter_brochure_stack', makeRoundedBox(0.125 * S, 0.155 * S, 0.032 * S, 0.004 * S, 1, smooth), matCream);
    brochureStack.position.set(-L.innerW * 0.38, counterImpulseY + 0.095 * S, L.rackD * 0.5 - 0.080 * S);
    brochureStack.rotation.x = -0.12;
    const priceSign = makeMesh('counter_price_easel', makeRoundedBox(0.12 * S, 0.085 * S, 0.014 * S, 0.003 * S, 1, smooth), matBrass);
    priceSign.position.set(L.innerW * 0.36, counterImpulseY + 0.044 * S, L.rackD * 0.5 - 0.072 * S);
    priceSign.rotation.x = -0.26;
    upperGroup.add(brochureHolder, brochureStack, priceSign);

    // 7. Optional Header Canopy Marquee & Twin Brass Gallery Picture Lamps
    if (hasHeaderCanopy) {
        const marqueeW = L.rackW * 0.84;
        const marqueeH = 0.24 * S;
        const hw = marqueeW * 0.5;
        const archPts = [
            [-hw, 0], [hw, 0], [hw, marqueeH * 0.62],
            [hw * 0.72, marqueeH * 0.88], [hw * 0.32, marqueeH],
            [-hw * 0.32, marqueeH], [-hw * 0.72, marqueeH * 0.88], [-hw, marqueeH * 0.62]
        ];
        const marqueeBack = markNamedPart(makeMesh(
            'rack_header_marquee',
            bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.068 * S, 0.012 * S, { cornerRadius: 0.016 * S, bevelSegments: 2 })),
            matWood
        ));
        marqueeBack.position.set(0, L.crownTopY - 0.008 * S, L.upperCenterZ + 0.04 * S);
        upperGroup.add(marqueeBack);

        const signFrame = makeMesh('rack_header_sign_frame', makeRoundedBox(marqueeW * 0.86, marqueeH * 0.66, 0.016 * S, 0.005 * S, 1, smooth), matBrass);
        mountOnBounds(signFrame, marqueeBack, '+z', 0.002 * S, [0, -0.014 * S, 0], upperGroup);
        mountSurfaceDecal('rack_header_sign_decal', signFrame, matHeaderDecal, [marqueeW * 0.80, marqueeH * 0.56], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Twin Brass Gallery Picture Lamps overhanging the top shelves
        const lampShadeGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.18 * S], [0.022 * S, 0.18 * S], [0, 0.18 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.rackW * 0.28);
            const armBaseZ = L.upperCenterZ + 0.06 * S;
            const lampZ = L.upperCenterZ + L.upperD * 0.5 + 0.14 * S;
            const lampY = L.crownTopY + 0.07 * S;
            makeStrutBetween(`rack_lamp_arm_a_${tag}`, [lx, L.crownTopY - 0.005 * S, armBaseZ], [lx, lampY + 0.05 * S, armBaseZ + 0.09 * S], 0.009 * S, matBrass, { parent: upperGroup });
            makeStrutBetween(`rack_lamp_arm_b_${tag}`, [lx, lampY + 0.05 * S, armBaseZ + 0.09 * S], [lx, lampY, lampZ], 0.008 * S, matBrass, { parent: upperGroup });
            const shade = markNamedPart(makeMesh(`rack_lamp_shade_${tag}`, lampShadeGeo, matBrass));
            shade.rotation.z = Math.PI * 0.5;
            shade.position.set(lx + 0.09 * S, lampY, lampZ);
            const lens = makeMesh(`rack_lamp_lens_${tag}`, makeRoundedBox(0.15 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, smooth), matGlow, false);
            lens.position.set(lx, lampY - 0.020 * S, lampZ);
            upperGroup.add(shade, lens);
        }
        lampShadeGeo.dispose();
    }

    animGroup.add(upperGroup);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterY, L.rackD * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, L.upperCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    const slotCount = Math.min(3, L.shelfTiers);
    for (let i = 0; i < slotCount; i++) {
        const sy = L.counterY + (i + 1) * L.tierStep - 0.06 * S;
        addSocket(`slot_${i + 1}`, animGroup, [0, sy, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(plinthGroup, { name: 'col_rack_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_rack_upper', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_stock', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}