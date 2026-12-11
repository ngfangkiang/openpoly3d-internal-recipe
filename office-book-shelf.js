// Asset: office_book_shelf | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'office_book_shelf',
    name: 'Office Bookshelf',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_bookshelf', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookshelf', 'bookcase', 'cabinet', 'furniture', 'office', 'storage', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'matte_obsidian'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasTopGallery: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Executive Shelf', values: { colorway: 'walnut_brass', widthSpan: 1.05, shelfTiers: 4, hasTopGallery: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Shelf', values: { colorway: 'nordic_oak', widthSpan: 0.85, shelfTiers: 3, hasTopGallery: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Library', values: { colorway: 'matte_obsidian', widthSpan: 1.30, shelfTiers: 5, hasTopGallery: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Glow', values: { colorway: 'walnut_brass', widthSpan: 1.10, shelfTiers: 4, hasTopGallery: true, openAmount: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Open Bookcase', values: { colorway: 'nordic_oak', widthSpan: 1.20, shelfTiers: 4, hasTopGallery: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['executive_office_desk', 'ergonomic_mesh_chair', 'rolling_file_cabinet', 'office_potted_monstera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_obsidian'], 'walnut_brass');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.30, 1.05);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasTopGallery = options.hasTopGallery !== undefined ? Boolean(options.hasTopGallery) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasTopGallery, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#82542F', woodDark: '#5A381D', trim: '#D4A24C', frame: '#2E343E',
            bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A', box: '#DDD3C2',
            pot: '#EAE2D6', leaf: '#4B9444', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#D2B184', woodDark: '#A8875B', trim: '#B8C4D0', frame: '#454E5C',
            bookA: '#2F6FD6', bookB: '#E07A5F', bookC: '#3D7A6E', box: '#ECE7DF',
            pot: '#F2EFEA', leaf: '#56A846', glow: '#FFF0A8'
        },
        matte_obsidian: {
            wood: '#3A404B', woodDark: '#262B33', trim: '#D09F4A', frame: '#1F232A',
            bookA: '#D1495B', bookB: '#00798C', bookC: '#EDAE49', box: '#5E6673',
            pot: '#C8CFD8', leaf: '#3B8C5A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const tierH = 0.285 * S;
    const legH = 0.115 * S;
    const plinthH = 0.055 * S;
    const cabH = 0.44 * S;
    const drawerBayH = 0.145 * S;
    const crownH = 0.048 * S;
    const upperBaseY = legH + plinthH + cabH + drawerBayH;
    const upperH = shelfTiers * tierH;
    const totalH = upperBaseY + upperH + crownH;

    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        shelfD: 0.38 * S,
        halfW: widthSpan * S * 0.5,
        halfD: 0.38 * S * 0.5,
        wallT: 0.032 * S,
        backT: 0.022 * S,
        shelfT: 0.026 * S,
        innerW: widthSpan * S - 0.064 * S,
        innerD: 0.38 * S - 0.036 * S,
        legH,
        plinthH,
        cabH,
        cabBaseY: legH + plinthH,
        drawerBayH,
        drawerBaseY: legH + plinthH + cabH,
        drawerStroke: 0.22 * S,
        tierH,
        shelfTiers,
        upperBaseY,
        upperH,
        crownH,
        totalH,
        doorW: (widthSpan * S - 0.064 * S - 0.008 * S) * 0.5,
        doorH: cabH - 0.028 * S,
        doorT: 0.020 * S,
        maxDoorDeg: 102
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matTrim = makeMat('mat_shelf_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_shelf_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.80, metalness: 0.01, microKind: 'leather' });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.84, metalness: 0.01, microKind: 'cloth' });
    const matBox = makeMat('mat_archive_box', 'secondary_trim', { color: pal.box, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', { color: '#F2EAD9', roughness: 0.88, metalness: 0.0 });
    const matPot = makeMat('mat_ceramic_pot', 'primary_surface', { color: pal.pot, roughness: 0.38, metalness: 0.04 });
    const matLeaf = makeMat('mat_plant_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.58, metalness: 0.02 });
    const matGlow = makeMat('mat_shelf_led', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalIndexMat = makeCanvasDecal('mat_shelf_index_decal', (ctx, w, h) => {
        ctx.fillStyle = '#202630';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#F5ECD8';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE · SEC 04', w * 0.5, h * 0.42, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `600 ${Math.round(h * 0.18)}px monospace`;
        ctx.fillText('REF · DESIGN · TECH', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.12, transparent: false });

    const decalBinderMat = makeCanvasDecal('mat_binder_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E3';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B323D';
        ctx.fillRect(w * 0.10, h * 0.14, w * 0.80, h * 0.16);
        ctx.fillStyle = '#2B323D';
        ctx.font = `bold ${Math.round(w * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Q4', w * 0.5, h * 0.54, w * 0.80);
        ctx.fillStyle = '#9C6B3F';
        ctx.fillRect(w * 0.16, h * 0.76, w * 0.68, h * 0.10);
    }, { width: 128, height: 256, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_trim) matByName.mat_shelf_trim.color.set(p.trim);
        if (matByName.mat_shelf_frame) matByName.mat_shelf_frame.color.set(p.frame);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_archive_box) matByName.mat_archive_box.color.set(p.box);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_led, p.glow, 0.18);
            setNightEmissive(matByName.mat_shelf_led, p.glow, 1.45);
        }
    });

    // 1. Base Plinth & 4 Tapered Turned Legs with Brass Ferrules
    const plinth = markNamedPart(makeMesh('shelf_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.02 * S, L.plinthH, L.shelfD - 0.016 * S, 0.010 * S, 2, smoothVal)), matWoodDark));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const legGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, 0.032 * S], [0.028 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.0175 * S, 0], [0.0215 * S, 0.038 * S], [0, 0.038 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.halfW - 0.075 * S);
            const lz = sz * (L.halfD - 0.068 * S);
            const leg = markNamedPart(makeMesh(`shelf_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matTrim);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Main Side Uprights, Top Crown & Rear Paneling
    const carcassH = L.cabH + L.drawerBayH + L.upperH;
    const carcassCenterY = L.cabBaseY + carcassH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const upright = markNamedPart(makeMesh(`shelf_side_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, carcassH, L.shelfD, 0.008 * S, 2, smoothVal)), matWood));
        upright.position.set(sx * (L.halfW - L.wallT * 0.5), carcassCenterY, 0);
        animGroup.add(upright);
    }

    const crown = markNamedPart(makeMesh('shelf_top_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.028 * S, L.crownH, L.shelfD + 0.024 * S, 0.012 * S, 2, smoothVal)), matWood));
    crown.position.set(0, L.totalH - L.crownH * 0.5, 0);
    animGroup.add(crown);

    const crownTrim = makeMesh('shelf_crown_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.008 * S, 0.012 * S, L.shelfD + 0.008 * S, 0.004 * S, 1, 2.5)), matTrim);
    crownTrim.position.set(0, L.totalH - L.crownH - 0.004 * S, 0);
    animGroup.add(crownTrim);

    const backPanel = markNamedPart(makeMesh('shelf_back_panel', makeRecessedPanel(L.innerW + 0.012 * S, carcassH - 0.008 * S, L.backT, 0.045 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }), matWoodDark));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, carcassCenterY, -L.halfD + L.backT * 0.5 + 0.006 * S);
    animGroup.add(backPanel);

    // Rear cable-management spine & louver detail (BACK 3/4 polish)
    const rearSpine = makeMesh('shelf_rear_cable_spine', makeRoundedBox(0.068 * S, carcassH * 0.78, 0.022 * S, 0.006 * S, 1, 2.5), matFrame);
    rearSpine.position.set(0, carcassCenterY - 0.04 * S, -L.halfD - 0.004 * S);
    animGroup.add(rearSpine);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`shelf_rear_louver_${i + 1}`, makeRoundedBox(L.innerW * 0.42, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matFrame);
        louver.position.set(0, L.cabBaseY + L.cabH * (0.34 + i * 0.16), -L.halfD - 0.003 * S);
        animGroup.add(louver);
    }

    // 3. Lower Enclosed Cabinet Cavity + Interior Shelf + Dual Hinged Doors
    const cabBody = markNamedPart(makeMesh('shelf_lower_cabinet_bay', makeRecessedPanel(L.innerW, L.cabH, L.innerD, 0.016 * S, L.innerD - 0.024 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark));
    cabBody.position.set(0, L.cabBaseY + L.cabH * 0.5, 0.004 * S);
    animGroup.add(cabBody);

    const cabInnerShelf = makeMesh('shelf_cabinet_inner_plank', makeRoundedBox(L.innerW - 0.036 * S, 0.018 * S, L.innerD - 0.06 * S, 0.004 * S, 1, 2.5), matWood);
    cabInnerShelf.position.set(0, L.cabBaseY + L.cabH * 0.48, -0.01 * S);
    animGroup.add(cabInnerShelf);

    // Interior archive folders visible when doors open
    for (let f = 0; f < 3; f++) {
        const folderMat = f === 0 ? matBookB : (f === 1 ? matBox : matBookC);
        const folder = makeMesh(`shelf_cab_folder_${f + 1}`, makeRoundedBox(0.22 * S, 0.032 * S, 0.24 * S, 0.005 * S, 1, 2.5), folderMat);
        folder.position.set(-L.innerW * 0.22 + f * 0.012 * S, L.cabBaseY + L.cabH * 0.48 + 0.025 * S + f * 0.034 * S, -0.02 * S);
        folder.rotation.y = (f - 1) * 0.06;
        animGroup.add(folder);
    }

    const openRad = THREE.MathUtils.degToRad(L.maxDoorDeg * openAmount);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.innerW * 0.5 - 0.004 * S);
        const hingeY = L.cabBaseY + L.cabH * 0.5;
        const hingeZ = L.halfD + 0.002 * S;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, hingeY, hingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, L.maxDoorDeg] : [-L.maxDoorDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openRad, 0] });
        const doorCenterX = -sgn * (L.doorW * 0.5);
        const doorPanel = markNamedPart(makeMesh(`shelf_door_panel_${tag}`, makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.034 * S, 0.007 * S, 0.004 * S, { upAxis: '+z' }), matWood));
        doorPanel.position.set(doorCenterX, 0, L.doorT * 0.5);
        const doorHandle = makeMesh(`shelf_door_handle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matTrim);
        doorHandle.position.set(-sgn * (L.doorW - 0.034 * S), 0.04 * S, L.doorT + 0.011 * S);
        doorOff.add(doorPanel, doorHandle);
    }

    // 4. Mid Stationery / File Drawer Bay (Prismatic Slide)
    const drawerBay = markNamedPart(makeMesh('shelf_drawer_bay', makeRecessedPanel(L.innerW, L.drawerBayH, L.innerD, 0.016 * S, L.innerD - 0.024 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark));
    drawerBay.position.set(0, L.drawerBaseY + L.drawerBayH * 0.5, 0.004 * S);
    animGroup.add(drawerBay);

    const drawerW = L.innerW - 0.038 * S;
    const drawerH = L.drawerBayH - 0.036 * S;
    const drawerD = L.innerD - 0.048 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_mid_pivot', animGroup, [0, L.drawerBaseY + L.drawerBayH * 0.5, L.halfD - 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_mid_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('shelf_drawer_box', makeRecessedPanel(drawerW, drawerH, drawerD, 0.016 * S, drawerH * 0.76, 0.004 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -drawerD * 0.5);
    const drawerFront = makeMesh('shelf_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.006 * S, L.drawerBayH - 0.016 * S, 0.020 * S, 0.006 * S, 2, smoothVal)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('shelf_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matTrim);
    drawerPull.position.set(0, 0, 0.028 * S);
    const drawerPad = makeMesh('shelf_drawer_notebook', makeRoundedBox(0.18 * S, 0.016 * S, 0.22 * S, 0.004 * S, 1, 2.5), matBookA);
    drawerPad.position.set(-drawerW * 0.18, -drawerH * 0.22, -drawerD * 0.50);
    drawerPad.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerPad);

    // 5. Upper Open Bookcase Shelves + Under-Shelf LED Accent Strips + Office Props
    const bookMats = [matBookA, matBookB, matBookC, matWoodDark];
    for (let t = 0; t < L.shelfTiers; t++) {
        const plankY = L.upperBaseY + t * L.tierH;
        const plank = markNamedPart(makeMesh(`shelf_tier_plank_${t + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, L.shelfT, L.innerD, 0.006 * S, 2, smoothVal)), matWood));
        plank.position.set(0, plankY + L.shelfT * 0.5, 0.004 * S);
        animGroup.add(plank);

        const surfaceY = plankY + L.shelfT;

        // Subtle recessed LED bar under the upper shelf roof
        if (t === 0 || t === L.shelfTiers - 1) {
            const ledY = (t === L.shelfTiers - 1 ? L.totalH - L.crownH : plankY + L.tierH) - 0.005 * S;
            const ledBar = makeMesh(`shelf_led_strip_${t + 1}`, makeRoundedBox(L.innerW * 0.78, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
            ledBar.position.set(0, ledY, -L.halfD + 0.085 * S);
            animGroup.add(ledBar);
        }

        // Populate each shelf tier with distinct office books, binders, archive boxes & decor
        if (t % 2 === 0) {
            // Left cluster: upright books + leaning book + brass bookend
            const bookCount = 5;
            let cursorX = -L.innerW * 0.44;
            for (let b = 0; b < bookCount; b++) {
                const bw = (0.030 + (b % 2) * 0.008) * S;
                const bh = (0.185 + ((b + t) % 3) * 0.022) * S;
                const bd = (0.205 + (b % 2) * 0.018) * S;
                const bMat = bookMats[(b + t) % bookMats.length];
                const book = makeMesh(`shelf_t${t + 1}_book_${b + 1}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.5), bMat);
                const tiltZ = b === bookCount - 1 ? -0.18 : (rand() - 0.5) * 0.04;
                const bx = cursorX + bw * 0.5 + (b === bookCount - 1 ? 0.022 * S : 0);
                book.position.set(bx, surfaceY + bh * 0.5 - 0.002 * S, 0.01 * S + (rand() - 0.5) * 0.018 * S);
                book.rotation.z = tiltZ;
                animGroup.add(book);
                cursorX += bw + 0.005 * S;
            }
            const bookend = makeMesh(`shelf_t${t + 1}_bookend`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.12 * S, 0.13 * S, 0.004 * S, 1, 2.5)), matTrim);
            bookend.position.set(cursorX + 0.048 * S, surfaceY + 0.06 * S, 0.01 * S);
            animGroup.add(bookend);

            // Right side: woven archive storage box with brass pull
            const boxW = Math.min(0.28 * S, L.innerW * 0.34);
            const boxH = 0.175 * S;
            const boxD = 0.25 * S;
            const boxX = L.innerW * 0.28;
            const archiveBox = markNamedPart(makeMesh(`shelf_t${t + 1}_archive_box`, makeRoundedBox(boxW, boxH, boxD, 0.010 * S, 2, 2.5), matBox));
            archiveBox.position.set(boxX, surfaceY + boxH * 0.5 - 0.002 * S, 0.008 * S);
            const boxLid = makeMesh(`shelf_t${t + 1}_box_lid`, makeRoundedBox(boxW + 0.010 * S, 0.024 * S, boxD + 0.010 * S, 0.006 * S, 1, 2.5), matWoodDark);
            boxLid.position.set(boxX, surfaceY + boxH - 0.008 * S, 0.008 * S);
            const boxTag = makeMesh(`shelf_t${t + 1}_box_label`, makeRoundedBox(0.064 * S, 0.030 * S, 0.008 * S, 0.002 * S, 1, 2.5), matTrim);
            boxTag.position.set(boxX, surfaceY + boxH * 0.54, 0.008 * S + boxD * 0.5 + 0.004 * S);
            animGroup.add(archiveBox, boxLid, boxTag);
        } else {
            // Right cluster: thick ring binders with spine decal on hero binder
            const binderCount = 4;
            let cursorX = L.innerW * 0.44;
            for (let b = 0; b < binderCount; b++) {
                const bw = 0.046 * S;
                const bh = 0.225 * S;
                const bd = 0.235 * S;
                const bMat = b % 2 === 0 ? matFrame : matBookB;
                const binder = makeMesh(`shelf_t${t + 1}_binder_${b + 1}`, makeRoundedBox(bw, bh, bd, 0.006 * S, 1, 2.5), bMat);
                const bx = cursorX - bw * 0.5;
                binder.position.set(bx, surfaceY + bh * 0.5 - 0.002 * S, 0.008 * S);
                animGroup.add(binder);
                if (b === 0 && t === 1) {
                    mountSurfaceDecal('shelf_binder_spine_decal', binder, decalBinderMat, [bw * 0.76, bh * 0.46], {
                        face: '+z', surfaceOffset: 0.0035, offsetUV: [0, 0.02 * S]
                    });
                }
                cursorX -= bw + 0.007 * S;
            }

            // Left side: horizontal stacked reference volumes + ceramic planter on top-most odd tier
            const stackX = -L.innerW * 0.24;
            for (let s = 0; s < 2; s++) {
                const sw = (0.21 - s * 0.02) * S;
                const sh = 0.032 * S;
                const sd = 0.17 * S;
                const vol = makeMesh(`shelf_t${t + 1}_stack_book_${s + 1}`, makeRoundedBox(sw, sh, sd, 0.005 * S, 1, 2.5), s === 0 ? matBookC : matBookA);
                vol.position.set(stackX, surfaceY + sh * 0.5 + s * sh - 0.002 * S, 0.01 * S);
                vol.rotation.y = (s === 0 ? 0.05 : -0.07);
                animGroup.add(vol);
                const pages = makeMesh(`shelf_t${t + 1}_stack_pages_${s + 1}`, makeRoundedBox(sw - 0.012 * S, sh - 0.008 * S, sd - 0.010 * S, 0.002 * S, 1, 2.5), matPages);
                pages.position.set(stackX + 0.003 * S, surfaceY + sh * 0.5 + s * sh - 0.002 * S, 0.012 * S);
                pages.rotation.y = vol.rotation.y;
                animGroup.add(pages);
            }

            if (t === 1) {
                const potGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.050 * S, 0.072 * S], [0.044 * S, 0.076 * S], [0, 0.070 * S]], 12);
                const pot = markNamedPart(makeMesh('shelf_succulent_pot', potGeo, matPot));
                pot.position.set(stackX, surfaceY + 0.062 * S, 0.012 * S);
                animGroup.add(pot);
                potGeo.dispose();

                for (let lf = 0; lf < 4; lf++) {
                    const ang = (lf / 4) * Math.PI * 2 + 0.35;
                    const leaf = makeMesh(`shelf_succulent_leaf_${lf + 1}`, makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.55, seed: 30 + lf }), matLeaf);
                    leaf.position.set(stackX + Math.cos(ang) * 0.018 * S, surfaceY + 0.148 * S, 0.012 * S + Math.sin(ang) * 0.018 * S);
                    leaf.rotation.set(Math.sin(ang) * 0.28, -ang, -Math.cos(ang) * 0.28);
                    animGroup.add(leaf);
                }
            }
        }
    }

    // 6. Optional Top Brass Gallery Rail & Directory Plaque (Structure Knob)
    if (hasTopGallery) {
        const railH = 0.078 * S;
        const railY = L.totalH + railH;
        const railX = L.halfW - 0.045 * S;
        const railZ = L.halfD - 0.045 * S;
        const posts = [
            [-railX, -railZ], [0, -railZ], [railX, -railZ],
            [-railX, railZ], [railX, railZ]
        ];
        posts.forEach(([px, pz], idx) => {
            makeStrutBetween(`shelf_gallery_post_${idx + 1}`, [px, L.totalH - 0.01 * S, pz], [px, railY, pz], 0.008 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
        });
        makeStrutBetween('shelf_gallery_bar_back', [-railX, railY, -railZ], [railX, railY, -railZ], 0.007 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('shelf_gallery_bar_l', [railX, railY, -railZ], [railX, railY, railZ], 0.007 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('shelf_gallery_bar_r', [-railX, railY, -railZ], [-railX, railY, railZ], 0.007 * S, matTrim, { parent: animGroup, embed: 0.008 * S });

        const plaqueW = Math.min(0.28 * S, L.shelfW * 0.30);
        const plaqueH = 0.088 * S;
        const plaqueFrame = markNamedPart(makeMesh('shelf_top_directory_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, 2.5)), matTrim));
        mountOnBounds(plaqueFrame, crown, '+z', 0.002 * S, [0, 0.018 * S, 0], animGroup);
        mountSurfaceDecal('shelf_directory_decal', plaqueFrame, decalIndexMat, [plaqueW * 0.88, plaqueH * 0.82], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.005 * S, -drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.upperBaseY + L.shelfT, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_2', animGroup, [0, L.upperBaseY + L.tierH + L.shelfT, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_3', animGroup, [0, L.upperBaseY + Math.min(2, L.shelfTiers - 1) * L.tierH + L.shelfT, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_bookshelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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