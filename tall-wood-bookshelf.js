// Asset: tall_wood_bookshelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Tall artisan wood bookcase with recessed cabinet doors, prismatic utility drawer, and curated shelf decor.
export const meta = {
    id: 'tall_wood_bookshelf',
    name: 'Tall Wood Bookshelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'shelf_display', 'surface_placement'],
    sceneTags: ['bookshelf', 'bookcase', 'furniture', 'interior', 'wood', 'storage', 'library', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'honey_oak', 'espresso_mahogany', 'nordic_birch'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.08, min: 0.84, max: 1.36, step: 0.08 },
        shelfTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBooksAndDecor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Walnut Library', values: { colorway: 'warm_walnut', widthSpan: 1.08, shelfTiers: 4, hasBooksAndDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Case', values: { colorway: 'nordic_birch', widthSpan: 0.84, shelfTiers: 3, hasBooksAndDecor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Mahogany Open', values: { colorway: 'espresso_mahogany', widthSpan: 1.36, shelfTiers: 5, hasBooksAndDecor: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Evening Study Glow', values: { colorway: 'warm_walnut', widthSpan: 1.08, shelfTiers: 4, hasBooksAndDecor: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Honey Oak Empty', values: { colorway: 'honey_oak', widthSpan: 1.20, shelfTiers: 4, hasBooksAndDecor: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_reading_armchair', 'wooden_study_desk', 'rolling_library_ladder', 'vintage_banker_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'honey_oak', 'espresso_mahogany', 'nordic_birch'], 'warm_walnut');
    const widthSpan = clamp(options.widthSpan, 0.84, 1.36, 1.08);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasBooksAndDecor = options.hasBooksAndDecor !== undefined ? Boolean(options.hasBooksAndDecor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasBooksAndDecor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const PALETTES = {
        warm_walnut: { wood: '#8B5A33', woodDark: '#5E3A1E', shelf: '#9C6B3F', brass: '#D4A24C', iron: '#3A414A', ceramic: '#E8DFD1', glow: '#FF9E2C' },
        honey_oak: { wood: '#B9854B', woodDark: '#875C2D', shelf: '#C8975E', brass: '#D8AB54', iron: '#444B56', ceramic: '#DCE6E2', glow: '#FFB84D' },
        espresso_mahogany: { wood: '#5A3324', woodDark: '#3B1F16', shelf: '#6E412F', brass: '#CFA04A', iron: '#2B3038', ceramic: '#E3D5C3', glow: '#FF9E2C' },
        nordic_birch: { wood: '#D6B990', woodDark: '#A88961', shelf: '#E2C9A4', brass: '#B8C4D0', iron: '#4A5260', ceramic: '#F2EFE9', glow: '#FFE58F' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;

    const tierH = 0.255 * S;
    const upperH = shelfTiers * tierH + 0.056 * S;
    const legH = 0.105 * S;
    const plinthH = 0.055 * S;
    const cabH = 0.42 * S;
    const drawerBayH = 0.145 * S;
    const crownLowerH = 0.052 * S;
    const crownUpperH = 0.044 * S;
    const cabY0 = legH + plinthH;
    const drawerY0 = cabY0 + cabH;
    const upperY0 = drawerY0 + drawerBayH;
    const crownY0 = upperY0 + upperH;
    const totalH = crownY0 + crownLowerH + crownUpperH;

    const L = strictLayout({
        S,
        W: widthSpan * S,
        D: 0.40 * S,
        upperD: 0.36 * S,
        sideT: 0.036 * S,
        shelfT: 0.024 * S,
        backT: 0.026 * S,
        legH,
        plinthH,
        cabH,
        cabY0,
        drawerBayH,
        drawerY0,
        drawerW: widthSpan * S - 0.092 * S,
        drawerH: 0.112 * S,
        drawerD: 0.31 * S,
        drawerStroke: 0.22 * S,
        shelfTiers,
        tierH,
        upperH,
        upperY0,
        crownLowerH,
        crownUpperH,
        crownY0,
        totalH,
        innerW: widthSpan * S - 0.072 * S,
        rFootTop: 0.032 * S,
        rFootBot: 0.020 * S,
        rPin: 0.008 * S,
        rBulb: 0.022 * S
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matShelf = makeMat('mat_shelf_plank', 'wood_natural', { color: pal.shelf, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matBookRed = makeMat('mat_book_red', 'cloth_accent', { color: '#B83A4B', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookBlue = makeMat('mat_book_blue', 'cloth_accent', { color: '#2F63A8', roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matBookGreen = makeMat('mat_book_green', 'cloth_accent', { color: '#357852', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookOchre = makeMat('mat_book_ochre', 'cloth_accent', { color: '#C98A3A', roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', { color: '#F3E9D2', roughness: 0.88, metalness: 0.0 });
    const matCeramic = makeMat('mat_decor_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.36, metalness: 0.06 });
    const matLeaf = makeMat('mat_decor_leaf', 'cloth_accent', { color: '#4B9647', roughness: 0.64, metalness: 0.02 });
    const matGlow = makeMat('mat_sconce_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_library_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BE6A';
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVES · IV', w * 0.5, h * 0.42, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('CLASSICS & NATURALIA', w * 0.5, h * 0.74, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_plank) matByName.mat_shelf_plank.color.set(p.shelf);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_decor_ceramic) matByName.mat_decor_ceramic.color.set(p.ceramic);
        if (matByName.mat_sconce_glow) {
            matByName.mat_sconce_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sconce_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_sconce_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Feet & Plinth Base (embedded into solid plinth rail, zero orphaned legs)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFootBot, 0], [L.rFootBot * 1.08, 0.022 * S],
        [L.rFootTop * 0.84, 0.048 * S], [L.rFootTop * 1.12, 0.075 * S],
        [L.rFootTop, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rFootBot * 1.05, 0], [L.rFootBot * 1.13, 0.028 * S], [0, 0.028 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.W * 0.5 - 0.072 * S);
            const fz = sz * (L.D * 0.5 - 0.068 * S);
            const foot = markNamedPart(makeMesh(`bookshelf_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const ferrule = makeMesh(`bookshelf_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(fx, 0, fz);
            animGroup.add(foot, ferrule);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'bookshelf_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.032 * S, L.plinthH, L.D + 0.024 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    plinthBase.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    // 2. Lower Cabinet True Recessed Cavity + Interior Shelf + Archive Boxes
    const cabBody = markNamedPart(makeMesh(
        'bookshelf_lower_cabinet',
        makeRecessedPanel(L.W, L.cabH, L.D, L.sideT, L.D - L.backT - 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(0, L.cabY0 + L.cabH * 0.5, 0);
    animGroup.add(cabBody);

    const cabInnerShelf = makeMesh(
        'bookshelf_cab_inner_shelf',
        makeRoundedBox(L.innerW - 0.012 * S, L.shelfT * 0.85, L.D - L.backT - 0.048 * S, 0.005 * S, 1, smooth),
        matShelf
    );
    cabInnerShelf.position.set(0, L.cabY0 + L.cabH * 0.5, -0.014 * S);
    animGroup.add(cabInnerShelf);

    const cabBox1 = makeMesh('bookshelf_archive_box_l', makeRoundedBox(0.18 * S, 0.13 * S, 0.22 * S, 0.007 * S, 1, smooth), matBookBlue);
    cabBox1.position.set(-L.innerW * 0.24, L.cabY0 + L.sideT + 0.065 * S, -0.02 * S);
    const cabBox2 = makeMesh('bookshelf_archive_box_r', makeRoundedBox(0.16 * S, 0.11 * S, 0.21 * S, 0.007 * S, 1, smooth), matBookOchre);
    cabBox2.position.set(L.innerW * 0.22, L.cabY0 + L.sideT + 0.055 * S, -0.025 * S);
    animGroup.add(cabBox1, cabBox2);

    // 3. Articulated Double Cabinet Doors (Hinged at front outer stiles, swing OUTWARD toward +Z)
    const doorW = L.innerW * 0.5 - 0.005 * S;
    const doorH = L.cabH - L.sideT * 1.45;
    const doorT = 0.024 * S;
    const doorCenterY = L.cabY0 + L.cabH * 0.5;
    const doorHingeZ = L.D * 0.5 + 0.003 * S;
    const hingePinGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.046 * S], [0, 0.046 * S]], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.innerW * 0.5 + 0.002 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorCenterY, doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 110] } : { y: [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.45, 0] });
        const doorPanel = markNamedPart(makeMesh(
            `bookshelf_door_panel_${tag}`,
            makeRecessedPanel(doorW, doorH, doorT, 0.036 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        ));
        doorPanel.position.set(-sgn * doorW * 0.5, 0, doorT * 0.5);
        const pull = makeMesh(
            `bookshelf_door_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.085 * S, 0.024 * S, 0.006 * S, 1, smooth)),
            matBrass
        );
        pull.position.set(-sgn * (doorW - 0.036 * S), 0.02 * S, doorT + 0.011 * S);
        doorOff.add(doorPanel, pull);

        for (const hy of [-doorH * 0.30, doorH * 0.30]) {
            const hinge = makeMesh(`bookshelf_door_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, hingePinGeo, matBrass);
            hinge.position.set(hingeX, doorCenterY + hy - 0.023 * S, doorHingeZ + 0.004 * S);
            animGroup.add(hinge);
        }
    }
    hingePinGeo.dispose();

    // 4. Mid-Level Utility Drawer Bay + Prismatic Sliding Drawer
    const drawerBay = markNamedPart(makeMesh(
        'bookshelf_drawer_bay',
        makeRecessedPanel(L.W, L.drawerBayH, L.D, 0.020 * S, L.D - L.backT - 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    drawerBay.position.set(0, L.drawerY0 + L.drawerBayH * 0.5, 0);
    animGroup.add(drawerBay);

    const drawerCenterY = L.drawerY0 + L.drawerBayH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerCenterY, L.D * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bookshelf_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matShelf
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bookshelf_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sx of [-1, 1]) {
        const cupPull = makeMesh(
            `bookshelf_drawer_pull_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, smooth)),
            matBrass
        );
        cupPull.position.set(sx * L.drawerW * 0.28, 0, 0.028 * S);
        drawerOff.add(cupPull);
    }

    // Waistband ledge between lower cabinet/drawer and upper bookcase
    const waistLedge = markNamedPart(makeMesh(
        'bookshelf_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.036 * S, 0.032 * S, L.D + 0.028 * S, 0.009 * S, 2, smooth)),
        matWoodDark
    ));
    waistLedge.position.set(0, L.upperY0 + 0.010 * S, 0);
    animGroup.add(waistLedge);

    // 5. Upper Open Bookcase Carcase + Adjustable Shelves + Pilasters
    const upperZOffset = -(L.D - L.upperD) * 0.5;
    const upperCarcase = markNamedPart(makeMesh(
        'bookshelf_upper_carcase',
        makeRecessedPanel(L.W - 0.016 * S, L.upperH, L.upperD, L.sideT, L.upperD - L.backT - 0.014 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCarcase.position.set(0, L.upperY0 + L.upperH * 0.5, upperZOffset);
    animGroup.add(upperCarcase);

    // Front fluted pilasters stepping cleanly proud of the carcase stiles
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pilaster = makeMesh(
            `bookshelf_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.upperH - 0.020 * S, 0.022 * S, 0.006 * S, 2, smooth)),
            matWoodDark
        );
        pilaster.position.set(sx * (L.W * 0.5 - 0.026 * S), L.upperY0 + L.upperH * 0.5, upperZOffset + L.upperD * 0.5 + 0.006 * S);
        animGroup.add(pilaster);
    }

    const shelfInnerW = L.W - 0.016 * S - L.sideT * 2 - 0.008 * S;
    const shelfDepth = L.upperD - L.backT - 0.034 * S;
    const shelfCenterZ = upperZOffset + 0.008 * S;
    const shelfSurfaceYs = [];
    const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.018 * S], [0, 0.018 * S]], 6);

    shelfSurfaceYs.push(L.upperY0 + L.sideT);
    for (let t = 1; t < L.shelfTiers; t++) {
        const sy = L.upperY0 + L.sideT + t * L.tierH;
        const plank = markNamedPart(makeMesh(
            `bookshelf_shelf_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(shelfInnerW, L.shelfT, shelfDepth, 0.006 * S, 2, smooth)),
            matShelf
        ));
        plank.position.set(0, sy - L.shelfT * 0.5, shelfCenterZ);
        animGroup.add(plank);
        shelfSurfaceYs.push(sy);

        for (const sx of [-1, 1]) {
            const pin = makeMesh(`bookshelf_pin_${t}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            pin.position.set(sx * (shelfInnerW * 0.5 - 0.004 * S), sy - L.shelfT - 0.012 * S, shelfCenterZ + shelfDepth * 0.34);
            animGroup.add(pin);
        }
    }
    pinGeo.dispose();

    // 6. Stepped Crown Cornice + Brass Classification Plaque
    const crownLower = markNamedPart(makeMesh(
        'bookshelf_crown_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.038 * S, L.crownLowerH, L.upperD + 0.034 * S, 0.010 * S, 2, smooth)),
        matWoodDark
    ));
    crownLower.position.set(0, L.crownY0 + L.crownLowerH * 0.5 - 0.006 * S, upperZOffset + 0.006 * S);
    const crownUpper = markNamedPart(makeMesh(
        'bookshelf_crown_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.088 * S, L.crownUpperH, L.upperD + 0.078 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    crownUpper.position.set(0, L.crownY0 + L.crownLowerH + L.crownUpperH * 0.5 - 0.010 * S, upperZOffset + 0.012 * S);
    const topDustPanel = makeMesh(
        'bookshelf_top_dust_panel',
        makeRoundedBox(L.W - 0.04 * S, 0.014 * S, L.upperD - 0.04 * S, 0.005 * S, 1, smooth),
        matWoodDark
    );
    topDustPanel.position.set(0, L.totalH - 0.008 * S, upperZOffset + 0.012 * S);
    animGroup.add(crownLower, crownUpper, topDustPanel);

    const plaqueW = Math.min(0.24 * S, L.W * 0.28);
    const plaqueH = 0.044 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'bookshelf_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, smooth)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownLower, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bookshelf_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 7. Rear 3/4 Wainscoting Battens & Anti-Tip Wall Brackets (prevents blank back)
    const rearZ = -L.D * 0.5;
    for (let i = 0; i < 4; i++) {
        const bx = -L.W * 0.36 + (i / 3) * (L.W * 0.72);
        const batten = makeMesh(
            `bookshelf_rear_batten_${i + 1}`,
            makeRoundedBox(0.026 * S, L.totalH - L.legH - L.plinthH - L.crownUpperH - 0.04 * S, 0.014 * S, 0.004 * S, 1, smooth),
            matWoodDark
        );
        batten.position.set(bx, L.cabY0 + (L.totalH - L.cabY0 - L.crownUpperH) * 0.5, rearZ - 0.003 * S);
        animGroup.add(batten);
    }
    const rearRail = makeMesh(
        'bookshelf_rear_brace_rail',
        makeRoundedBox(L.W - 0.06 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, smooth),
        matWoodDark
    );
    rearRail.position.set(0, L.upperY0 + L.upperH * 0.52, rearZ - 0.005 * S);
    animGroup.add(rearRail);
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(
            `bookshelf_antitip_bracket_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.048 * S, 0.056 * S, 0.024 * S, 0.005 * S, 1, smooth),
            matIron
        );
        bracket.position.set(sx * (L.W * 0.5 - 0.11 * S), L.crownY0 - 0.04 * S, rearZ - 0.008 * S);
        animGroup.add(bracket);
    }

    // 8. Curated Books, Bookends, Ceramic Plant & Library Reading Sconce
    if (hasBooksAndDecor) {
        const bookMats = [matBookRed, matBookBlue, matBookGreen, matBookOchre];
        const bookDepth = shelfDepth * 0.68;
        const maxBookH = L.tierH - L.shelfT - 0.036 * S;
        const innerHalfX = shelfInnerW * 0.5 - 0.028 * S;

        for (let t = 0; t < shelfSurfaceYs.length; t++) {
            const baseY = shelfSurfaceYs[t];
            const isPlantTier = t === shelfSurfaceYs.length - 1;
            const isStackTier = t === 1;
            let cursorX = -innerHalfX;
            const limitX = isPlantTier ? innerHalfX - 0.18 * S : (isStackTier ? innerHalfX - 0.24 * S : innerHalfX - 0.04 * S);
            let bIdx = 0;

            while (cursorX < limitX - 0.035 * S && bIdx < 9) {
                const bw = (0.026 + rand() * 0.020) * S;
                const bh = maxBookH * (0.72 + rand() * 0.24);
                const bd = bookDepth * (0.86 + rand() * 0.14);
                const bMat = bookMats[(t * 3 + bIdx) % bookMats.length];
                const bookGrp = makeGroup(`book_t${t}_${bIdx}`);

                const cover = makeMesh(`book_cover_t${t}_${bIdx}`, makeRoundedBox(bw, bh, bd, 0.003 * S, 1, 2.5), bMat);
                const pages = makeMesh(`book_pages_t${t}_${bIdx}`, makeRoundedBox(bw * 0.78, bh - 0.012 * S, bd - 0.010 * S, 0.002 * S, 1, 2.6), matPages);
                pages.position.set(0, 0, -0.004 * S);
                bookGrp.add(cover, pages);

                const isLastLeaning = (cursorX + bw + 0.05 * S >= limitX) && !isPlantTier && (t % 2 === 0);
                const tiltZ = isLastLeaning ? -0.24 : (rand() - 0.5) * 0.06;
                bookGrp.rotation.z = tiltZ;
                const cx = cursorX + bw * 0.5 + (isLastLeaning ? 0.022 * S : 0);
                bookGrp.position.set(cx, baseY + bh * 0.5 - 0.002 * S, shelfCenterZ + (rand() - 0.5) * 0.018 * S);
                animGroup.add(bookGrp);

                cursorX += bw + (0.004 + rand() * 0.006) * S;
                bIdx++;
            }

            if (isStackTier) {
                const stackX = innerHalfX - 0.11 * S;
                let stackY = baseY;
                for (let k = 0; k < 3; k++) {
                    const sw = (0.18 - k * 0.016) * S;
                    const sh = (0.030 - k * 0.003) * S;
                    const sd = (0.14 - k * 0.008) * S;
                    const sBook = makeMesh(`book_stack_${k}`, makeRoundedBox(sw, sh, sd, 0.004 * S, 1, 2.5), bookMats[(k + 1) % bookMats.length]);
                    sBook.position.set(stackX, stackY + sh * 0.5 - 0.001 * S, shelfCenterZ + 0.01 * S);
                    sBook.rotation.y = (k - 1) * 0.10;
                    animGroup.add(sBook);
                    stackY += sh - 0.001 * S;
                }
            }

            if (isPlantTier) {
                const px = innerHalfX - 0.085 * S;
                const potGeo = makeLatheProfile([
                    [0, 0], [0.040 * S, 0], [0.056 * S, 0.052 * S],
                    [0.052 * S, 0.082 * S], [0.044 * S, 0.082 * S], [0, 0.072 * S]
                ], 12);
                const pot = markNamedPart(makeMesh('bookshelf_ceramic_pot', potGeo, matCeramic));
                pot.position.set(px, baseY - 0.002 * S, shelfCenterZ + 0.015 * S);
                animGroup.add(pot);
                potGeo.dispose();

                for (let lf = 0; lf < 5; lf++) {
                    const ang = (lf / 5) * Math.PI * 2 + 0.3;
                    const leaf = makeMesh(`bookshelf_plant_leaf_${lf}`, makeRoundedBox(0.026 * S, 0.068 * S, 0.010 * S, 0.005 * S, 1, 2.3), matLeaf);
                    leaf.position.set(px + Math.cos(ang) * 0.024 * S, baseY + 0.095 * S, shelfCenterZ + 0.015 * S + Math.sin(ang) * 0.024 * S);
                    leaf.rotation.set(Math.sin(ang) * 0.45, -ang, -Math.cos(ang) * 0.45);
                    animGroup.add(leaf);
                }
            }
        }

        // Brass Library Reading Sconce mounted to upper crown
        const sconceBaseZ = upperZOffset + L.upperD * 0.5 + 0.042 * S;
        const sconceY = L.totalH - L.crownUpperH * 0.5;
        const sconceMount = markNamedPart(makeMesh('bookshelf_sconce_mount', makeRoundedBox(0.068 * S, 0.036 * S, 0.024 * S, 0.007 * S, 1, smooth), matBrass));
        sconceMount.position.set(0, sconceY, sconceBaseZ);
        const armGeo = makeTaperedTube([
            [0, sconceY, sconceBaseZ],
            [0, sconceY + 0.052 * S, sconceBaseZ + 0.09 * S],
            [0, sconceY + 0.016 * S, sconceBaseZ + 0.175 * S]
        ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 8);
        const sconceArm = makeMesh('bookshelf_sconce_arm', armGeo, matBrass);
        const shadeGeo = makeLatheProfile([
            [0, 0.068 * S], [0.024 * S, 0.068 * S], [0.068 * S, 0.0], [0.058 * S, 0.0], [0.018 * S, 0.060 * S], [0, 0.060 * S]
        ], 14);
        const sconceShade = markNamedPart(makeMesh('bookshelf_sconce_shade', shadeGeo, matIron));
        sconceShade.position.set(0, sconceY - 0.048 * S, sconceBaseZ + 0.175 * S);
        sconceShade.rotation.x = 0.24;
        const bulb = makeMesh('bookshelf_sconce_bulb', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        bulb.position.set(0, sconceY - 0.026 * S, sconceBaseZ + 0.168 * S);
        animGroup.add(sconceMount, sconceArm, sconceShade, bulb);
        armGeo.dispose();
        shadeGeo.dispose();
    }

    // 9. Sockets & Analytical Collider
    addSocket('top_stack', animGroup, [0, L.totalH, upperZOffset + 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.018 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    for (let i = 0; i < Math.min(3, shelfSurfaceYs.length); i++) {
        addSocket(`shelf_slot_${i + 1}`, animGroup, [0, shelfSurfaceYs[i], shelfCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    }
    addAutoCollider(animGroup, { name: 'col_bookshelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}