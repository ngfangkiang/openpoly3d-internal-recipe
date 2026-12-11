// Asset: scroll_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Scholarly Scroll Shelf with recessed cubby grid, rolled parchment scrolls, sliding supply drawer & brass reading lantern.
export const meta = {
    id: 'scroll_shelf',
    name: 'Scholar Scroll Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['scroll_shelf', 'bookshelf', 'library', 'study', 'furniture', 'wood', 'scrolls', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_parchment', options: ['walnut_parchment', 'lacquer_crimson', 'birch_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.90, max: 1.35, step: 0.05 },
        shelfTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Archive Shelf',
            values: { colorway: 'walnut_parchment', accentColor: '', widthSpan: 1.10, shelfTiers: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Birch Rack',
            values: { colorway: 'birch_sage', accentColor: '', widthSpan: 0.90, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Imperial Archive',
            values: { colorway: 'lacquer_crimson', accentColor: '', widthSpan: 1.35, shelfTiers: 5, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Night Study',
            values: { colorway: 'walnut_parchment', accentColor: '#FF9E2C', widthSpan: 1.20, shelfTiers: 4, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low Wide Scroll Console',
            values: { colorway: 'lacquer_crimson', accentColor: '#00E5FF', widthSpan: 1.25, shelfTiers: 3, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scholar_reading_desk', 'wax_seal_stamp_kit', 'library_rolling_ladder', 'arcane_tome_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_parchment', 'lacquer_crimson', 'birch_sage'], 'walnut_parchment');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.35, 1.10);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_parchment: {
            wood: '#7A4E2D', woodDark: '#57351D', brass: '#D4A24C',
            parchment: '#F3E7CC', parchmentAged: '#DFC89E',
            ribbon: '#B8323E', ribbonAlt: '#2F6FD6', book: '#3A5A46', glow: '#FF9E2C'
        },
        lacquer_crimson: {
            wood: '#6E2424', woodDark: '#3E1616', brass: '#E0B45A',
            parchment: '#F6ECD4', parchmentAged: '#E2CCA4',
            ribbon: '#2E6B5C', ribbonAlt: '#D4A24C', book: '#2D3A54', glow: '#FFB84D'
        },
        birch_sage: {
            wood: '#CFAF82', woodDark: '#9A784E', brass: '#B8C4D0',
            parchment: '#FAF3E3', parchmentAged: '#E5D5B8',
            ribbon: '#3B8C5A', ribbonAlt: '#C95B4B', book: '#4E6B8A', glow: '#FFE89A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_parchment;
    const accentHex = resolveHex(accentColor, pal.ribbon);
    const glowHex = resolveHex(accentColor, pal.glow);

    const colCount = clampInt(Math.round(widthSpan / 0.27), 3, 5, 4);
    const legH = 0.11 * S;
    const baseH = 0.28 * S;
    const baseBottomY = legH - 0.012 * S;
    const baseTopY = baseBottomY + baseH;
    const tierH = 0.255 * S;
    const plankT = 0.028 * S;
    const sideT = 0.036 * S;
    const cabW = widthSpan * S;
    const cabD = 0.42 * S;
    const upperH = shelfTiers * tierH + plankT;
    const crownBaseH = 0.038 * S;
    const crownCapH = 0.034 * S;
    const topSurfaceY = baseTopY + upperH + crownBaseH + crownCapH - 0.014 * S;

    const L = strictLayout({
        S, cabW, cabD, legH, baseH, baseBottomY, baseTopY,
        tierH, plankT, sideT, upperH, colCount, shelfTiers,
        innerW: cabW - sideT * 2,
        innerD: cabD - 0.05 * S,
        crownBaseH, crownCapH, topSurfaceY,
        drawerW: cabW - sideT * 2 - 0.036 * S,
        drawerH: baseH - 0.068 * S,
        drawerD: cabD - 0.075 * S,
        drawerStroke: 0.26 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_shelf_trim', 'wood_natural', {
        color: pal.woodDark, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matParchment = makeMat('mat_scroll_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matParchmentAged = makeMat('mat_scroll_aged', 'secondary_trim', {
        color: pal.parchmentAged, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
        color: accentHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbonAlt = makeMat('mat_scroll_ribbon_alt', 'cloth_accent', {
        color: pal.ribbonAlt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
        color: accentHex, roughness: 0.34, metalness: 0.04
    });
    const matBook = makeMat('mat_tome_cover', 'secondary_trim', {
        color: pal.book, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_archive_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE I-V', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_parchment;
        const a = rHex(applied.accentColor, p.ribbon);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_trim) matByName.mat_shelf_trim.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
        if (matByName.mat_scroll_aged) matByName.mat_scroll_aged.color.set(p.parchmentAged);
        if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(a);
        if (matByName.mat_scroll_ribbon_alt) matByName.mat_scroll_ribbon_alt.color.set(p.ribbonAlt);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(a);
        if (matByName.mat_tome_cover) matByName.mat_tome_cover.color.set(p.book);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Turned Bun Feet & Brass Ferrules
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.022 * S], [0.036 * S, 0.055 * S],
        [0.026 * S, 0.088 * S], [0.032 * S, L.legH], [0, L.legH]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0235 * S, 0], [0.029 * S, 0.026 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.cabW * 0.5 - 0.075 * S);
            const lz = sz * (L.cabD * 0.5 - 0.068 * S);
            const leg = markNamedPart(makeMesh(`shelf_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Plinth Cabinet with True Recessed Drawer Cavity (+Z)
    const plinthCenterY = L.baseBottomY + L.baseH * 0.5;
    const plinthHousing = markNamedPart(makeMesh(
        'shelf_plinth_housing',
        makeRecessedPanel(L.cabW + 0.016 * S, L.baseH, L.cabD + 0.012 * S, 0.028 * S, L.cabD - 0.042 * S, 0.008 * S, { face: '+z' }),
        matWoodDark
    ));
    plinthHousing.position.set(0, plinthCenterY, 0);
    animGroup.add(plinthHousing);

    const plinthTopCap = makeMesh(
        'shelf_plinth_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.034 * S, 0.026 * S, L.cabD + 0.028 * S, 0.009 * S, 2, L.smooth)),
        matWoodDark
    );
    plinthTopCap.position.set(0, L.baseTopY - 0.004 * S, 0.004 * S);
    animGroup.add(plinthTopCap);

    // 3. Prismatic Sliding Scroll-Supply Drawer + Interior Props
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, plinthCenterY, L.cabD * 0.5 + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'shelf_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
    const drawerFront = markNamedPart(makeMesh(
        'shelf_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, L.smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.006 * S);
    drawerOff.add(drawerBox, drawerFront);

    const plaqueFrame = makeMesh(
        'shelf_drawer_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, drawerFront, '+z', 0.002 * S, [0, 0.012 * S, 0], drawerOff);
    mountSurfaceDecal('shelf_drawer_plaque_decal', plaqueFrame, matPlaqueDecal, [0.142 * S, 0.040 * S], {
        face: '+z', surfaceOffset: 0.003 * S, conformToSurface: false
    });

    const pullKnobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.009 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0.014 * S, 0.030 * S], [0, 0.030 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const knob = makeMesh(`shelf_drawer_knob_${tag}`, pullKnobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(sx * L.drawerW * 0.30, 0, 0.016 * S);
        drawerOff.add(knob);
    }
    pullKnobGeo.dispose();

    // Spare scrolls & inkwell nested inside drawer cavity
    const spareScrollGeo = makeLatheProfile([
        [0, -0.14 * S], [0.024 * S, -0.14 * S], [0.025 * S, 0], [0.024 * S, 0.14 * S], [0, 0.14 * S]
    ], 8);
    for (let i = 0; i < 2; i++) {
        const sp = makeMesh(`drawer_spare_scroll_${i + 1}`, spareScrollGeo, i === 0 ? matParchment : matParchmentAged);
        sp.rotation.z = Math.PI * 0.5;
        sp.position.set(-L.drawerW * 0.16, -L.drawerH * 0.24, -L.drawerD * (0.34 + i * 0.22));
        drawerOff.add(sp);
    }
    spareScrollGeo.dispose();
    const inkwellGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.032 * S], [0.014 * S, 0.048 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const inkwell = makeMesh('drawer_inkwell', inkwellGeo, matGlass);
    inkwell.position.set(L.drawerW * 0.26, -L.drawerH * 0.36, -L.drawerD * 0.42);
    const inkCap = makeMesh('drawer_ink_cap', makeRoundedBox(0.028 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5), matBrass);
    inkCap.position.set(L.drawerW * 0.26, -L.drawerH * 0.36 + 0.060 * S, -L.drawerD * 0.42);
    drawerOff.add(inkwell, inkCap);
    inkwellGeo.dispose();

    // 4. Upper Carcass Side Walls, Recessed Wainscoting & Rear Paneled Backboard
    const upperCenterY = L.baseTopY + L.upperH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wallX = sx * (L.cabW * 0.5 - L.sideT * 0.5);
        const sideWall = markNamedPart(makeMesh(
            `shelf_side_wall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideT, L.upperH + 0.016 * S, L.cabD, 0.009 * S, 2, L.smooth)),
            matWood
        ));
        sideWall.position.set(wallX, upperCenterY, 0);
        animGroup.add(sideWall);

        // Decorative side recessed panel (proud by 0.008*S on outer face)
        const sidePanel = makeMesh(
            `shelf_side_wainscot_${tag}`,
            makeRecessedPanel(0.018 * S, L.upperH - 0.10 * S, L.cabD - 0.09 * S, 0.026 * S, 0.009 * S, 0.004 * S, { face: sx > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sx * (L.cabW * 0.5 + 0.004 * S), upperCenterY, 0);
        animGroup.add(sidePanel);

        // Brass corner brackets (top & bottom front corners)
        for (const by of [L.baseTopY + 0.045 * S, L.baseTopY + L.upperH - 0.045 * S]) {
            const brk = makeMesh(`shelf_bracket_${tag}_${by > upperCenterY ? 'top' : 'bot'}`, makeRoundedBox(0.046 * S, 0.044 * S, 0.036 * S, 0.005 * S, 1, 2.5), matBrass);
            brk.position.set(wallX + sx * 0.004 * S, by, L.cabD * 0.5 - 0.010 * S);
            animGroup.add(brk);
        }
    }

    // Rear paneled backboard (-Z face detail for BACK 3/4 view)
    const backBoard = markNamedPart(makeMesh(
        'shelf_backboard_panel',
        makeRecessedPanel(L.innerW + 0.012 * S, L.upperH - 0.012 * S, 0.032 * S, 0.045 * S, 0.016 * S, 0.005 * S, { face: '-z' }),
        matWoodDark
    ));
    backBoard.position.set(0, upperCenterY, -L.cabD * 0.5 + 0.018 * S);
    animGroup.add(backBoard);

    for (let r = 0; r < 2; r++) {
        const braceY = L.baseTopY + L.upperH * (0.28 + r * 0.44);
        const rearBrace = makeMesh(`shelf_rear_brace_${r + 1}`, makeRoundedBox(L.innerW - 0.02 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        rearBrace.position.set(0, braceY, -L.cabD * 0.5 - 0.004 * S);
        animGroup.add(rearBrace);
    }

    // 5. Horizontal Shelf Planks, Cubby Dividers & Rolled Scrolls
    const cellW = L.innerW / L.colCount;
    const scrollLen = L.innerD * 0.88;
    const rScroll = 0.028 * S;
    const scrollBodyGeo = makeLatheProfile([
        [0, -scrollLen * 0.5], [rScroll * 0.88, -scrollLen * 0.5], [rScroll, -scrollLen * 0.46],
        [rScroll, scrollLen * 0.46], [rScroll * 0.88, scrollLen * 0.5], [0, scrollLen * 0.5]
    ], 8);
    const scrollRollerGeo = makeLatheProfile([
        [0, -scrollLen * 0.56], [rScroll * 0.36, -scrollLen * 0.56], [rScroll * 0.46, -scrollLen * 0.51],
        [rScroll * 0.32, -scrollLen * 0.48], [rScroll * 0.32, scrollLen * 0.48],
        [rScroll * 0.46, scrollLen * 0.51], [rScroll * 0.36, scrollLen * 0.56], [0, scrollLen * 0.56]
    ], 8);
    const scrollBandGeo = makeLatheProfile([
        [0, -0.022 * S], [rScroll * 1.07, -0.022 * S], [rScroll * 1.07, 0.022 * S], [0, 0.022 * S]
    ], 8);
    const divH = L.tierH - L.plankT + 0.008 * S;

    for (let t = 0; t <= L.shelfTiers; t++) {
        const py = L.baseTopY + t * L.tierH + L.plankT * 0.5;
        const plank = markNamedPart(makeMesh(
            `shelf_plank_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, L.plankT, L.cabD - 0.018 * S, 0.007 * S, 1, L.smooth)),
            matWood
        ));
        plank.position.set(0, py, 0.002 * S);
        animGroup.add(plank);

        if (t < L.shelfTiers) {
            const tierFloorY = py + L.plankT * 0.5;
            const divCenterY = tierFloorY + (L.tierH - L.plankT) * 0.5;

            for (let c = 1; c < L.colCount; c++) {
                const dx = -L.innerW * 0.5 + c * cellW;
                const divider = makeMesh(
                    `shelf_divider_t${t}_c${c}`,
                    makeRoundedBox(0.018 * S, divH, L.innerD - 0.016 * S, 0.004 * S, 1, 2.5),
                    matWoodDark
                );
                divider.position.set(dx, divCenterY, -0.004 * S);
                animGroup.add(divider);
            }

            // Populate each cubby with 2-3 rolled parchment scrolls
            for (let c = 0; c < L.colCount; c++) {
                const cx = -L.innerW * 0.5 + (c + 0.5) * cellW;
                const isPyramided = ((t + c) % 3 !== 2);
                const baseOffsets = [-0.040 * S, 0.040 * S];
                for (let b = 0; b < baseOffsets.length; b++) {
                    const jitterX = (rand() - 0.5) * 0.010 * S;
                    const jitterZ = (rand() - 0.5) * 0.024 * S + 0.012 * S;
                    const yaw = (rand() - 0.5) * 0.07;
                    const matP = ((t + c + b) % 2 === 0) ? matParchment : matParchmentAged;
                    const scr = makeMesh(`scroll_t${t}_c${c}_b${b}`, scrollBodyGeo, matP);
                    scr.rotation.set(Math.PI * 0.5, yaw, 0);
                    scr.position.set(cx + baseOffsets[b] + jitterX, tierFloorY + rScroll - 0.002 * S, jitterZ);
                    animGroup.add(scr);

                    const band = makeMesh(`scroll_band_t${t}_c${c}_b${b}`, scrollBandGeo, ((t + b) % 2 === 0) ? matRibbon : matRibbonAlt);
                    band.rotation.set(Math.PI * 0.5, yaw, 0);
                    band.position.set(cx + baseOffsets[b] + jitterX, tierFloorY + rScroll - 0.002 * S, jitterZ + 0.055 * S);
                    animGroup.add(band);

                    if ((t + c + b) % 2 === 0) {
                        const roller = makeMesh(`scroll_roller_t${t}_c${c}_b${b}`, scrollRollerGeo, matBrass);
                        roller.rotation.set(Math.PI * 0.5, yaw, 0);
                        roller.position.copy(scr.position);
                        animGroup.add(roller);
                    }
                }
                if (isPyramided) {
                    const topJitterZ = (rand() - 0.5) * 0.022 * S + 0.018 * S;
                    const topYaw = (rand() - 0.5) * 0.08;
                    const topScr = makeMesh(`scroll_t${t}_c${c}_top`, scrollBodyGeo, (t % 2 === 0) ? matParchmentAged : matParchment);
                    topScr.rotation.set(Math.PI * 0.5, topYaw, 0);
                    topScr.position.set(cx + (rand() - 0.5) * 0.012 * S, tierFloorY + rScroll * 2.68, topJitterZ);
                    animGroup.add(topScr);

                    const topBand = makeMesh(`scroll_band_t${t}_c${c}_top`, scrollBandGeo, matRibbon);
                    topBand.rotation.set(Math.PI * 0.5, topYaw, 0);
                    topBand.position.set(topScr.position.x, topScr.position.y, topJitterZ + 0.048 * S);
                    animGroup.add(topBand);
                }
            }
        }
    }
    scrollBodyGeo.dispose();
    scrollRollerGeo.dispose();
    scrollBandGeo.dispose();

    // 6. Stepped Crown Cornice (Zero Coplanar Z-Fighting)
    const crownBaseY = L.baseTopY + L.upperH + L.crownBaseH * 0.5 - 0.006 * S;
    const crownBase = markNamedPart(makeMesh(
        'shelf_crown_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.crownBaseH, L.cabD + 0.032 * S, 0.010 * S, 2, L.smooth)),
        matWoodDark
    ));
    crownBase.position.set(0, crownBaseY, 0.004 * S);
    const crownCap = markNamedPart(makeMesh(
        'shelf_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.072 * S, L.crownCapH, L.cabD + 0.064 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    crownCap.position.set(0, L.topSurfaceY - L.crownCapH * 0.5, 0.006 * S);
    animGroup.add(crownBase, crownCap);

    // 7. Top-Down & Hero Asymmetric Props: Brass Scholar Lantern + Royal Scroll Cradle + Reference Tomes
    const lx = L.cabW * 0.30;
    const lz = 0.02 * S;
    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.056 * S, 0.024 * S], [0.046 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.048 * S, 0.028 * S], [0.020 * S, 0.052 * S], [0.014 * S, 0.072 * S], [0, 0.074 * S]
    ], 12);
    const lanternBase = markNamedPart(makeMesh('shelf_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(lx, L.topSurfaceY - 0.004 * S, lz);
    const lanternGlass = makeMesh('shelf_lantern_glass', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.115 * S], [0, 0.115 * S]
    ], 12), matGlass, false);
    lanternGlass.position.set(lx, L.topSurfaceY + 0.026 * S, lz);
    const lanternCore = markNamedPart(makeMesh('shelf_lantern_core', makeLatheProfile([
        [0, 0], [0.016 * S, 0.010 * S], [0.020 * S, 0.032 * S], [0.008 * S, 0.064 * S], [0, 0.074 * S]
    ], 10), matGlow, false));
    lanternCore.position.set(lx, L.topSurfaceY + 0.034 * S, lz);
    const lanternCap = makeMesh('shelf_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lx, L.topSurfaceY + 0.138 * S, lz);
    animGroup.add(lanternBase, lanternGlass, lanternCore, lanternCap);
    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI * 0.5) + Math.PI * 0.25;
        const px = lx + Math.cos(ang) * 0.050 * S;
        const pz = lz + Math.sin(ang) * 0.050 * S;
        makeStrutBetween(`shelf_lantern_bar_${p + 1}`, [px, L.topSurfaceY + 0.024 * S, pz], [px, L.topSurfaceY + 0.144 * S, pz], 0.005 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
    }
    lanternBaseGeo.dispose();
    lanternCapGeo.dispose();

    // Left-side wooden scroll cradle with oversized royal scroll & wax seal
    const rx = -L.cabW * 0.24;
    const rz = 0.02 * S;
    for (const dx of [-0.095 * S, 0.095 * S]) {
        const cradleLeg = makeMesh(`shelf_cradle_${dx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.056 * S, 0.088 * S, 0.006 * S, 1, 2.5), matWoodDark);
        cradleLeg.position.set(rx + dx, L.topSurfaceY + 0.024 * S, rz);
        animGroup.add(cradleLeg);
    }
    const heroScrollGeo = makeLatheProfile([
        [0, -0.17 * S], [0.036 * S, -0.17 * S], [0.038 * S, 0], [0.036 * S, 0.17 * S], [0, 0.17 * S]
    ], 12);
    const heroScroll = markNamedPart(makeMesh('shelf_hero_scroll', heroScrollGeo, matParchment));
    heroScroll.rotation.z = Math.PI * 0.5;
    heroScroll.position.set(rx, L.topSurfaceY + 0.072 * S, rz);
    const heroFinialGeo = makeLatheProfile([
        [0, -0.205 * S], [0.016 * S, -0.205 * S], [0.024 * S, -0.185 * S], [0.016 * S, -0.168 * S],
        [0.016 * S, 0.168 * S], [0.024 * S, 0.185 * S], [0.016 * S, 0.205 * S], [0, 0.205 * S]
    ], 10);
    const heroFinial = makeMesh('shelf_hero_scroll_finials', heroFinialGeo, matBrass);
    heroFinial.rotation.z = Math.PI * 0.5;
    heroFinial.position.copy(heroScroll.position);
    const heroRibbon = makeMesh('shelf_hero_scroll_ribbon', makeLatheProfile([
        [0, -0.026 * S], [0.041 * S, -0.026 * S], [0.041 * S, 0.026 * S], [0, 0.026 * S]
    ], 12), matRibbon);
    heroRibbon.rotation.z = Math.PI * 0.5;
    heroRibbon.position.copy(heroScroll.position);
    const heroWax = makeMesh('shelf_hero_wax_seal', makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.018 * S, 0.008 * S], [0, 0.009 * S]
    ], 10), matWax);
    heroWax.rotation.x = Math.PI * 0.5;
    heroWax.position.set(rx, L.topSurfaceY + 0.072 * S, rz + 0.038 * S);
    animGroup.add(heroScroll, heroFinial, heroRibbon, heroWax);
    heroScrollGeo.dispose();
    heroFinialGeo.dispose();

    // Small stack of two leather reference tomes near center-left
    const bx = 0.04 * S;
    const bz = -0.03 * S;
    const book1 = makeMesh('shelf_top_tome_1', makeRoundedBox(0.18 * S, 0.036 * S, 0.22 * S, 0.006 * S, 1, 2.5), matBook);
    book1.position.set(bx, L.topSurfaceY + 0.014 * S, bz);
    book1.rotation.y = 0.12;
    const book2 = makeMesh('shelf_top_tome_2', makeRoundedBox(0.15 * S, 0.030 * S, 0.19 * S, 0.005 * S, 1, 2.5), matRibbonAlt);
    book2.position.set(bx + 0.008 * S, L.topSurfaceY + 0.046 * S, bz + 0.004 * S);
    book2.rotation.y = -0.18;
    animGroup.add(book1, book2);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-cellW * 0.5, L.baseTopY + L.plankT, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_2', animGroup, [cellW * 0.5, L.baseTopY + L.tierH + L.plankT, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_3', animGroup, [0, L.baseTopY + Math.min(2, L.shelfTiers - 1) * L.tierH + L.plankT, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_shelf_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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