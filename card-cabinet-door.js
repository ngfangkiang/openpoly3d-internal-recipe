// Asset: card_cabinet_door | Pack: interior | OpenPoly3D V1.0 Recipe
// Archive card catalog cabinet with articulated glazed double doors, recessed interior cubbies, and prismatic pull-out index drawer.
export const meta = {
    id: 'card_cabinet_door',
    name: 'Card Cabinet Door',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cabinet', 'card_catalog', 'door', 'furniture', 'interior', 'archive', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'oak_sage', 'midnight_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.92, min: 0.78, max: 1.10, step: 0.08 },
        hasTopGallery: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.30, min: 0.0, max: 1.0, step: 0.10 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Card Cabinet', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.92, hasTopGallery: true, openAmount: 0.30, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Cabinet', values: { colorway: 'oak_sage', accentColor: '', widthSpan: 0.78, hasTopGallery: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Open', values: { colorway: 'midnight_archive', accentColor: '', widthSpan: 1.10, hasTopGallery: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Archive', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 0.96, hasTopGallery: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Sage Display', values: { colorway: 'oak_sage', accentColor: '#00E5FF', widthSpan: 1.02, hasTopGallery: false, openAmount: 0.65, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['archive_reading_desk', 'brass_card_index_box', 'library_rolling_ladder', 'vintage_banker_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'oak_sage', 'midnight_archive'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.78, 1.10, 0.92);
    const hasTopGallery = options.hasTopGallery !== undefined ? Boolean(options.hasTopGallery) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopGallery, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#8B5A32', darkWood: '#5D391D', brass: '#D4A24C', iron: '#3A414A', pad: '#2E5E4E', card: '#FFF6E5', tabA: '#C93B4B', tabB: '#2F6FD6', glass: '#A7DDF5', glow: '#FF9E2C' },
        oak_sage: { wood: '#C49A6C', darkWood: '#8A6642', brass: '#CFA65B', iron: '#4A5459', pad: '#4F7762', card: '#FAF3E3', tabA: '#D97B43', tabB: '#3B8C5A', glass: '#B8E6F8', glow: '#FFE38A' },
        midnight_archive: { wood: '#3A4352', darkWood: '#252B36', brass: '#D8AC58', iron: '#2A2F38', pad: '#7A2E3A', card: '#F4EDE0', tabA: '#E04F5F', tabB: '#3B9BD9', glass: '#8FD3F4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabH = 1.48 * S;
    const cabD = 0.50 * S;
    const legH = 0.16 * S;
    const plinthH = 0.06 * S;
    const drawerBayH = 0.21 * S;
    const midRailH = 0.036 * S;
    const crownH = 0.068 * S;
    const wallThick = 0.040 * S;
    const baseY = legH + plinthH;
    const drawerBayTopY = baseY + drawerBayH;
    const upperBotY = drawerBayTopY + midRailH;
    const upperTopY = cabH - crownH;
    const upperH = upperTopY - upperBotY;
    const innerW = cabW - wallThick * 2;
    const innerD = cabD - wallThick * 1.25;
    const doorGap = 0.008 * S;
    const doorW = (innerW - doorGap * 3) * 0.5;
    const doorH = upperH - 0.024 * S;
    const doorThick = 0.028 * S;
    const maxDoorRad = (106 * Math.PI) / 180;

    const L = strictLayout({
        S, cabW, cabH, cabD, legH, plinthH, drawerBayH, midRailH, crownH, wallThick,
        baseY, drawerBayTopY, upperBotY, upperTopY, upperH, innerW, innerD,
        doorGap, doorW, doorH, doorThick, maxDoorRad,
        drawerW: innerW - 0.016 * S,
        drawerH: drawerBayH - 0.028 * S,
        drawerD: cabD - 0.075 * S,
        drawerStroke: 0.26 * S,
        shelf0Y: upperBotY + upperH * 0.28,
        shelf1Y: upperBotY + upperH * 0.56,
        shelf2Y: upperBotY + upperH * 0.81,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_cab_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matDarkWood = makeMat('mat_cab_wood_dark', 'secondary_trim', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_cab_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matPad = makeMat('mat_cab_pad', 'cloth_accent', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matCard = makeMat('mat_cab_card', 'primary_surface', { color: pal.card, roughness: 0.86, metalness: 0.0 });
    const matTabA = makeMat('mat_cab_tab_a', 'cloth_accent', { color: pal.tabA, roughness: 0.74, metalness: 0.02 });
    const matTabB = makeMat('mat_cab_tab_b', 'cloth_accent', { color: pal.tabB, roughness: 0.74, metalness: 0.02 });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalLeftLabel = makeCanvasDecal('decal_card_label_l', (ctx, w, h) => {
        ctx.fillStyle = '#2A2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#2A2218';
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A - M', w * 0.5, h * 0.44, w - 64);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#7A4F2B';
        ctx.fillText('INDEX CARDS', w * 0.5, h * 0.74, w - 64);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });

    const decalRightLabel = makeCanvasDecal('decal_card_label_r', (ctx, w, h) => {
        ctx.fillStyle = '#2A2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#2A2218';
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N - Z', w * 0.5, h * 0.44, w - 64);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#7A4F2B';
        ctx.fillText('ARCHIVE BAY', w * 0.5, h * 0.74, w - 64);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });

    const decalDrawerLabel = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8B5A32';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2A2218';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CATALOG REF 01', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.62, metalness: 0.02 });

    const decalBackPlate = makeCanvasDecal('decal_back_plate', (ctx, w, h) => {
        ctx.fillStyle = '#3A3126';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2D08B';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE NO. 04', w * 0.5, h * 0.42, w - 40);
        ctx.font = '22px sans-serif';
        ctx.fillText('OPENPOLY STUDIO', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_wood_dark) matByName.mat_cab_wood_dark.color.set(p.darkWood);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_iron) matByName.mat_cab_iron.color.set(p.iron);
        if (matByName.mat_cab_pad) matByName.mat_cab_pad.color.set(p.pad);
        if (matByName.mat_cab_card) matByName.mat_cab_card.color.set(p.card);
        if (matByName.mat_cab_tab_a) matByName.mat_cab_tab_a.color.set(p.tabA);
        if (matByName.mat_cab_tab_b) matByName.mat_cab_tab_b.color.set(p.tabB);
        if (matByName.mat_cab_glass) matByName.mat_cab_glass.color.set(p.glass);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.22);
            setNightEmissive(matByName.mat_cab_glow, g, 1.55);
        }
    });

    // ---- 1. Turned Feet, Continuous Plinth & Lower Drawer Bay ----
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.025 * S], [0.032 * S, 0.08 * S],
        [0.028 * S, 0.115 * S], [0.036 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.026 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.cabW * 0.5 - 0.072 * S);
            const lz = sz * (L.cabD * 0.5 - 0.072 * S);
            const leg = markNamedPart(makeMesh(`cab_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`cab_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('cab_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.plinthH, L.cabD + 0.024 * S, 0.012 * S, 2, L.smooth)), matDarkWood));
    plinthMesh.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const lowerBayCarcase = markNamedPart(makeMesh(
        'cab_lower_drawer_bay',
        makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, L.wallThick, L.cabD - L.wallThick * 1.15, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerBayCarcase.position.set(0, L.baseY + L.drawerBayH * 0.5, 0);
    animGroup.add(lowerBayCarcase);

    const midRailMesh = markNamedPart(makeMesh('cab_mid_divider_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020 * S, L.midRailH, L.cabD + 0.018 * S, 0.009 * S, 2, L.smooth)), matDarkWood));
    midRailMesh.position.set(0, L.drawerBayTopY + L.midRailH * 0.5, 0);
    animGroup.add(midRailMesh);

    // ---- 2. Prismatic Pull-Out Catalog Reference Drawer ----
    const drawerY = L.baseY + L.drawerBayH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ref_pivot', animGroup, [0, drawerY, L.cabD * 0.5 - 0.020 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_ref_offset', [0, 0, 0], [0, 0, openAmount * L.drawerStroke]);

    const drawerBox = markNamedPart(makeMesh(
        'cab_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('cab_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerLabelHolder = makeMesh('cab_drawer_label_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.062 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
    drawerOff.add(drawerBox, drawerFront, drawerLabelHolder);
    mountOnBounds(drawerLabelHolder, drawerFront, '+z', 0.002 * S, [0, 0, 0], drawerOff);
    mountSurfaceDecal('cab_drawer_label_decal', drawerLabelHolder, decalDrawerLabel, [0.136 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.004 * S, parent: drawerOff });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.drawerW * 0.30);
        const pullBack = makeMesh(`cab_drawer_pull_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
        pullBack.position.set(px, 0, 0.019 * S);
        const pullGrip = makeMesh(`cab_drawer_pull_grip_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
        pullGrip.position.set(px, -0.004 * S, 0.029 * S);
        drawerOff.add(pullBack, pullGrip);
    }

    // Stacked index cards inside the pull-out reference drawer
    for (let i = 0; i < 6; i++) {
        const cz = -0.08 * S - i * (L.drawerD * 0.125);
        const cardStack = makeMesh(`drawer_card_stack_${i}`, makeRoundedBox(L.drawerW * 0.84, L.drawerH * 0.64, 0.028 * S, 0.004 * S, 1, 2.4), matCard);
        cardStack.position.set((rand() - 0.5) * 0.012 * S, 0.008 * S, cz);
        cardStack.rotation.x = (rand() - 0.5) * 0.08;
        drawerOff.add(cardStack);
        if (i % 2 === 0) {
            const tab = makeMesh(`drawer_card_tab_${i}`, makeRoundedBox(0.08 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.4), i % 4 === 0 ? matTabA : matTabB);
            tab.position.set(((i / 2) - 1) * (L.drawerW * 0.24), L.drawerH * 0.36, cz + 0.014 * S);
            drawerOff.add(tab);
        }
    }

    // ---- 3. Upper Recessed Card Cabinet Carcase, Crown & Rear Detailing ----
    const upperCarcase = markNamedPart(makeMesh(
        'cab_upper_carcase',
        makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallThick, L.cabD - L.wallThick * 1.12, 0.009 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCarcase.position.set(0, L.upperBotY + L.upperH * 0.5, 0);
    animGroup.add(upperCarcase);

    // Side recessed decorative panels (stepped proud by >= 8mm so zero Z-fighting)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `cab_side_wainscot_${tag}`,
            makeRecessedPanel(0.018 * S, L.upperH * 0.84, L.cabD * 0.74, 0.024 * S, 0.008 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matDarkWood
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.004 * S), L.upperBotY + L.upperH * 0.5, -0.01 * S);
        animGroup.add(sidePanel);
    }

    // Rear (-Z) sculpted wainscoting, maker's brass plate & lower louver vent
    const backPanel = markNamedPart(makeMesh(
        'cab_rear_wainscot',
        makeRecessedPanel(L.cabW * 0.86, L.upperH * 0.82, 0.020 * S, 0.032 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, L.upperBotY + L.upperH * 0.5, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(backPanel);

    const backPlate = makeMesh('cab_rear_brass_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.088 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
    backPlate.position.set(0, L.upperBotY + L.upperH * 0.76, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(backPlate);
    mountSurfaceDecal('cab_rear_plate_decal', backPlate, decalBackPlate, [0.156 * S, 0.072 * S], { face: '-z', surfaceOffset: 0.004 * S, parent: animGroup });

    for (let v = 0; v < 3; v++) {
        const louver = makeMesh(`cab_rear_louver_${v}`, makeRoundedBox(L.cabW * 0.52, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.4), matIron);
        louver.position.set(0, L.baseY + 0.065 * S + v * 0.036 * S, -L.cabD * 0.5 - 0.006 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }

    // Stepped Crown Cornice Top
    const crownBase = makeMesh('cab_crown_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.crownH * 0.48, L.cabD + 0.026 * S, 0.009 * S, 2, L.smooth)), matDarkWood);
    crownBase.position.set(0, L.upperTopY + L.crownH * 0.24, 0);
    const crownCap = markNamedPart(makeMesh('cab_crown_top', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.crownH * 0.56, L.cabD + 0.050 * S, 0.014 * S, 2, L.smooth)), matWood));
    crownCap.position.set(0, L.upperTopY + L.crownH * 0.72, 0);
    const topBlotter = makeMesh('cab_top_blotter', makeRoundedBox(L.cabW * 0.76, 0.008 * S, L.cabD * 0.64, 0.004 * S, 1, 2.5), matPad);
    topBlotter.position.set(0, L.cabH + 0.004 * S, 0.01 * S);
    animGroup.add(crownBase, crownCap, topBlotter);

    // ---- 4. Interior Shelves, Card Catalog Cubbies & Archive Strip Light ----
    const shelfYs = [L.shelf0Y, L.shelf1Y, L.shelf2Y];
    const shelfW = L.innerW - 0.010 * S;
    const shelfD = L.innerD - 0.055 * S;
    const shelfZ = -0.022 * S;

    for (let si = 0; si < shelfYs.length; si++) {
        const sy = shelfYs[si];
        const shelf = markNamedPart(makeMesh(`cab_shelf_${si}`, makeRoundedBox(shelfW, 0.022 * S, shelfD, 0.005 * S, 1, 2.5), matWood));
        shelf.position.set(0, sy, shelfZ);
        animGroup.add(shelf);
    }

    // Populate 3 tiers of collectible/library card-catalog trays inside the recessed bay
    const tierBases = [L.upperBotY + 0.020 * S, L.shelf0Y + 0.012 * S, L.shelf1Y + 0.012 * S];
    const cols = widthSpan >= 0.98 ? 3 : 2;
    const trayW = (shelfW - 0.04 * S) / cols - 0.018 * S;
    const trayH = 0.135 * S;
    const trayD = shelfD - 0.03 * S;

    for (let ti = 0; ti < tierBases.length; ti++) {
        const ty = tierBases[ti];
        for (let ci = 0; ci < cols; ci++) {
            const tx = -((cols - 1) * 0.5) * (trayW + 0.018 * S) + ci * (trayW + 0.018 * S);
            const tray = makeMesh(`cab_card_tray_${ti}_${ci}`, makeRecessedPanel(trayW, trayH, trayD, 0.014 * S, trayH * 0.72, 0.004 * S, { upAxis: '+y' }), matDarkWood);
            tray.position.set(tx, ty + trayH * 0.5, shelfZ);
            const pull = makeMesh(`cab_tray_pull_${ti}_${ci}`, makeRoundedBox(trayW * 0.34, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.4), matBrass);
            pull.position.set(tx, ty + trayH * 0.52, shelfZ + trayD * 0.5 + 0.005 * S);
            const cards = makeMesh(`cab_tray_cards_${ti}_${ci}`, makeRoundedBox(trayW * 0.78, trayH * 0.68, trayD * 0.72, 0.004 * S, 1, 2.4), matCard);
            cards.position.set(tx, ty + trayH * 0.58, shelfZ - 0.006 * S);
            cards.rotation.y = (rand() - 0.5) * 0.04;
            const divider = makeMesh(`cab_tray_tab_${ti}_${ci}`, makeRoundedBox(trayW * 0.32, 0.026 * S, 0.007 * S, 0.002 * S, 1, 2.4), (ti + ci) % 2 === 0 ? matTabA : matTabB);
            divider.position.set(tx + ((ci % 2) * 2 - 1) * trayW * 0.16, ty + trayH * 0.94, shelfZ + 0.01 * S);
            animGroup.add(tray, pull, cards, divider);
        }
    }

    // Upper display shelf: archive folders & warm cabinet interior light bar
    const topShelfY = L.shelf2Y + 0.012 * S;
    for (let bi = 0; bi < 4; bi++) {
        const bx = -shelfW * 0.34 + bi * (0.044 * S);
        const binderH = (0.125 + (bi % 2) * 0.018) * S;
        const binder = makeMesh(`cab_archive_binder_${bi}`, makeRoundedBox(0.032 * S, binderH, 0.16 * S, 0.005 * S, 1, 2.5), bi % 2 === 0 ? matPad : matTabA);
        binder.position.set(bx, topShelfY + binderH * 0.5, shelfZ - 0.01 * S);
        binder.rotation.z = bi === 3 ? -0.14 : (rand() - 0.5) * 0.03;
        animGroup.add(binder);
    }

    const ledHousing = makeMesh('cab_interior_light_bar', makeRoundedBox(shelfW * 0.62, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4), matIron);
    ledHousing.position.set(0, L.upperTopY - L.wallThick - 0.010 * S, shelfZ + shelfD * 0.28);
    const ledStrip = makeMesh('cab_interior_light_emit', makeRoundedBox(shelfW * 0.54, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4), matGlow, false);
    ledStrip.position.set(0, L.upperTopY - L.wallThick - 0.018 * S, shelfZ + shelfD * 0.28);
    animGroup.add(ledHousing, ledStrip);

    // ---- 5. Articulated Double Hinged Card Cabinet Doors (door_l_pivot, door_r_pivot) ----
    const doorCenterY = L.upperBotY + L.upperH * 0.5;
    const doorHingeZ = L.cabD * 0.5 - 0.006 * S;
    const doorOffsets = {};

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5 - L.wallThick * 0.55);
        const openAngle = sgn > 0 ? openAmount * L.maxDoorRad : -openAmount * L.maxDoorRad;
        const limitsY = sgn > 0 ? [0, 106] : [-106, 0];

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorCenterY, doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, [0, openAngle, 0], [0, 0, 0]);
        doorOffsets[tag] = doorOff;

        // Door leaf center in hinge-local space extends inward toward X=0 by -sgn * (doorW * 0.5)
        const leafCenterX = -sgn * (L.doorW * 0.5 + 0.004 * S);
        const leafZ = 0.008 * S;
        const stileW = 0.044 * S;
        const railH = 0.046 * S;
        const lowerPanelH = L.doorH * 0.34;
        const glassH = L.doorH - lowerPanelH - railH * 2.2;
        const glassW = L.doorW - stileW * 2;
        const midRailY = -L.doorH * 0.5 + lowerPanelH + railH * 0.5;
        const glassCenterY = midRailY + railH * 0.5 + glassH * 0.5;

        // Outer & inner vertical stiles
        const outerStile = markNamedPart(makeMesh(`door_${tag}_stile_outer`, bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.006 * S, 2, L.smooth)), matWood));
        outerStile.position.set(leafCenterX + sgn * (L.doorW * 0.5 - stileW * 0.5), 0, leafZ);
        const innerStile = makeMesh(`door_${tag}_stile_inner`, bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.006 * S, 2, L.smooth)), matWood);
        innerStile.position.set(leafCenterX - sgn * (L.doorW * 0.5 - stileW * 0.5), 0, leafZ);

        // Top, middle, and bottom horizontal rails (inset slightly on X to avoid coplanar overlap with stiles)
        const railSpanW = Math.max(0.05 * S, L.doorW - stileW * 1.90);
        const topRail = makeMesh(`door_${tag}_rail_top`, bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, railH, L.doorThick - 0.004 * S, 0.005 * S, 2, L.smooth)), matWood);
        topRail.position.set(leafCenterX, L.doorH * 0.5 - railH * 0.5, leafZ);
        const midRail = makeMesh(`door_${tag}_rail_mid`, bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, railH, L.doorThick - 0.004 * S, 0.005 * S, 2, L.smooth)), matWood);
        midRail.position.set(leafCenterX, midRailY, leafZ);
        const botRail = makeMesh(`door_${tag}_rail_bot`, bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, railH, L.doorThick - 0.004 * S, 0.005 * S, 2, L.smooth)), matWood);
        botRail.position.set(leafCenterX, -L.doorH * 0.5 + railH * 0.5, leafZ);

        // Lower recessed wooden wainscoting panel
        const wainscotH = Math.max(0.08 * S, lowerPanelH - railH * 0.92);
        const lowerPanel = makeMesh(
            `door_${tag}_lower_panel`,
            makeRecessedPanel(railSpanW + 0.008 * S, wainscotH, L.doorThick * 0.72, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
            matDarkWood
        );
        lowerPanel.position.set(leafCenterX, -L.doorH * 0.5 + railH + wainscotH * 0.5 - 0.002 * S, leafZ - 0.002 * S);

        // Upper glazed display window + brass muntin crossbars
        const glassPane = markNamedPart(makeMesh(`door_${tag}_glass`, makeRoundedBox(glassW + 0.012 * S, glassH + 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlass, false));
        glassPane.position.set(leafCenterX, glassCenterY, leafZ);

        const muntinV = makeMesh(`door_${tag}_muntin_v`, makeRoundedBox(0.012 * S, glassH + 0.006 * S, 0.014 * S, 0.003 * S, 1, 2.4), matBrass);
        muntinV.position.set(leafCenterX, glassCenterY, leafZ + 0.003 * S);
        const muntinH = makeMesh(`door_${tag}_muntin_h`, makeRoundedBox(glassW + 0.006 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4), matBrass);
        muntinH.position.set(leafCenterX, glassCenterY, leafZ + 0.005 * S);

        // Brass card-index plaque mounted cleanly in front of the middle rail (zero wainscoting clip)
        const plaqueW = Math.min(railSpanW * 0.86, 0.14 * S);
        const plaqueFrame = makeMesh(`door_${tag}_plaque`, bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
        doorOff.add(outerStile, innerStile, topRail, midRail, botRail, lowerPanel, glassPane, muntinV, muntinH, plaqueFrame);
        mountOnBounds(plaqueFrame, midRail, '+z', 0.002 * S, [0, 0, 0], doorOff);
        mountSurfaceDecal(
            `door_${tag}_plaque_decal`,
            plaqueFrame,
            sgn > 0 ? decalLeftLabel : decalRightLabel,
            [plaqueW * 0.84, 0.042 * S],
            { face: '+z', surfaceOffset: 0.004 * S, parent: doorOff }
        );

        // Chunky brass vertical handle pull & keyhole escutcheon on the meeting stile
        const handleX = leafCenterX - sgn * (L.doorW * 0.5 - stileW * 0.5);
        const handleEscutcheon = makeMesh(`door_${tag}_escutcheon`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.135 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
        handleEscutcheon.position.set(handleX, midRailY + 0.01 * S, leafZ + L.doorThick * 0.5 + 0.004 * S);
        const handleBar = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.096 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
        handleBar.position.set(handleX, midRailY + 0.01 * S, leafZ + L.doorThick * 0.5 + 0.018 * S);
        doorOff.add(handleEscutcheon, handleBar);

        // Upper & lower brass barrel hinges spanning pivot axis (zero gap at any open angle)
        const barrelGeo = makeLatheProfile([[0, -0.028 * S], [0.010 * S, -0.028 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]], 10);
        for (const hyFrac of [-0.36, 0.36]) {
            const hy = hyFrac * L.doorH;
            const hTag = hyFrac > 0 ? 'top' : 'bot';
            const barrel = makeMesh(`door_${tag}_hinge_barrel_${hTag}`, barrelGeo, matBrass);
            barrel.position.set(0, hy, 0.004 * S);
            const strap = makeMesh(`door_${tag}_hinge_strap_${hTag}`, makeRoundedBox(0.044 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.4), matBrass);
            strap.position.set(-sgn * 0.022 * S, hy, leafZ + L.doorThick * 0.5 + 0.003 * S);
            doorOff.add(barrel, strap);
        }
        barrelGeo.dispose();
    }

    // ---- 6. Optional Structure Knob: Top Brass Gallery Rail, Banker Lamp & Index Box ----
    if (hasTopGallery) {
        const railY = L.cabH + 0.068 * S;
        const postX = L.cabW * 0.45;
        const postZBack = -L.cabD * 0.42;
        const postZFront = L.cabD * 0.24;
        const postGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.068 * S], [0.013 * S, 0.082 * S], [0, 0.090 * S]], 10);
        const postCoords = [
            [-postX, postZFront, 'rf'], [-postX, postZBack, 'rb'],
            [0, postZBack, 'mb'],
            [postX, postZBack, 'lb'], [postX, postZFront, 'lf']
        ];
        for (const [px, pz, ptag] of postCoords) {
            const post = makeMesh(`cab_gallery_post_${ptag}`, postGeo, matBrass);
            post.position.set(px, L.cabH - 0.004 * S, pz);
            animGroup.add(post);
        }
        postGeo.dispose();

        makeStrutBetween('cab_gallery_rail_back', [-postX, railY, postZBack], [postX, railY, postZBack], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('cab_gallery_rail_l', [postX, railY, postZBack], [postX, railY, postZFront], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('cab_gallery_rail_r', [-postX, railY, postZBack], [-postX, railY, postZFront], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

        // Asymmetric hero accent on top-left: miniature brass archive desk lamp
        const lx = L.cabW * 0.24;
        const lz = -L.cabD * 0.14;
        const lampBase = makeMesh('cab_top_lamp_base', makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, 2.5), matBrass);
        lampBase.position.set(lx, L.cabH + 0.010 * S, lz);
        animGroup.add(lampBase);
        makeStrutBetween('cab_top_lamp_stem', [lx, L.cabH + 0.018 * S, lz], [lx - 0.02 * S, L.cabH + 0.20 * S, lz + 0.02 * S], 0.009 * S, matBrass, { parent: animGroup });
        const shadeMesh = makeMesh('cab_top_lamp_shade', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.056 * S, 0.088 * S, 0.016 * S, 2, 2.3)), matPad);
        shadeMesh.position.set(lx - 0.02 * S, L.cabH + 0.215 * S, lz + 0.03 * S);
        shadeMesh.rotation.set(0.22, -0.18, 0.08);
        const bulbMesh = makeMesh('cab_top_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        bulbMesh.position.set(lx - 0.02 * S, L.cabH + 0.198 * S, lz + 0.034 * S);
        animGroup.add(shadeMesh, bulbMesh);

        // Asymmetric hero accent on top-right: tabletop card sorter tray with tilted cards
        const rx = -L.cabW * 0.22;
        const rz = -0.02 * S;
        const sorterBox = makeMesh('cab_top_card_sorter', makeRecessedPanel(0.18 * S, 0.078 * S, 0.13 * S, 0.014 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }), matDarkWood);
        sorterBox.position.set(rx, L.cabH + 0.040 * S, rz);
        sorterBox.rotation.y = 0.12;
        const sorterCards = makeMesh('cab_top_sorter_cards', makeRoundedBox(0.135 * S, 0.068 * S, 0.082 * S, 0.004 * S, 1, 2.4), matCard);
        sorterCards.position.set(rx, L.cabH + 0.056 * S, rz);
        sorterCards.rotation.set(0.06, 0.12, -0.04);
        animGroup.add(sorterBox, sorterCards);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('top_stack', animGroup, [0, L.cabH + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelf1Y + 0.012 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', drawerOff, [0, 0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_cabinet_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOffsets.l, { name: 'col_door_l', type: 'box', parentNode: doorOffsets.l, layer: 'prop' });
    addAutoCollider(doorOffsets.r, { name: 'col_door_r', type: 'box', parentNode: doorOffsets.r, layer: 'prop' });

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