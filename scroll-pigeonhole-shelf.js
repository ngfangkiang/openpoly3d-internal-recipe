// Asset: scroll_pigeonhole_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Scholar's archival scroll pigeonhole cabinet with twin lower doors, sliding index drawer & brass reading lantern.
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'scroll_pigeonhole_shelf',
    name: 'Scroll Pigeonhole Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'scroll_pigeonhole', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['scroll', 'pigeonhole', 'shelf', 'cabinet', 'library', 'study', 'archive', 'wood', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'cedar_bronze', 'ebony_jade'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        tierRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasScrollsAndLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Archive Shelf', values: { colorway: 'mahogany_brass', widthSpan: 1.05, tierRows: 3, hasScrollsAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Cubby', values: { colorway: 'cedar_bronze', widthSpan: 0.85, tierRows: 2, hasScrollsAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Library Rack', values: { colorway: 'ebony_jade', widthSpan: 1.30, tierRows: 4, hasScrollsAndLantern: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Night Archive', values: { colorway: 'mahogany_brass', widthSpan: 1.10, tierRows: 3, hasScrollsAndLantern: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Cedar Pigeonholes', values: { colorway: 'cedar_bronze', widthSpan: 1.20, tierRows: 4, hasScrollsAndLantern: false, openAmount: 0.25, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['scholar_reading_lectern', 'wax_seal_writing_desk', 'brass_library_ladder', 'rolled_map_storage_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'cedar_bronze', 'ebony_jade'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.30, 1.05);
    const tierRows = clampInt(options.tierRows, 2, 4, 3);
    const hasScrollsAndLantern = options.hasScrollsAndLantern !== undefined ? Boolean(options.hasScrollsAndLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, tierRows, hasScrollsAndLantern, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6E3B26', woodDark: '#472416', metal: '#D4A24C',
            parchment: '#EFE2C4', ribbon: '#B8333E', ribbonAlt: '#2F5F8F',
            leather: '#522C1D', glow: '#FFAA3B'
        },
        cedar_bronze: {
            wood: '#9A683E', woodDark: '#6A4425', metal: '#B8894A',
            parchment: '#F4EAD2', ribbon: '#3B7A57', ribbonAlt: '#A84232',
            leather: '#6A462B', glow: '#FFC15E'
        },
        ebony_jade: {
            wood: '#353942', woodDark: '#20232A', metal: '#C9A85B',
            parchment: '#EBE3D0', ribbon: '#2E8B74', ribbonAlt: '#C93B4B',
            leather: '#283E3A', glow: '#78F0D4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const cols = widthSpan >= 1.15 ? 4 : 3;
    const footH = 0.088 * S;
    const plinthH = 0.062 * S;
    const lowerCabH = 0.44 * S;
    const drawerBandH = 0.14 * S;
    const ledgeH = 0.045 * S;
    const rowH = 0.235 * S;
    const gridH = tierRows * rowH;
    const crownH = 0.095 * S;

    const lowerBaseY = footH + plinthH;
    const drawerBotY = lowerBaseY + lowerCabH;
    const ledgeBotY = drawerBotY + drawerBandH;
    const ledgeTopY = ledgeBotY + ledgeH;
    const gridTopY = ledgeTopY + gridH;
    const crownTopY = gridTopY + crownH;

    const L = strictLayout({
        S, cols, tierRows,
        cabW: widthSpan * S,
        cabD: 0.44 * S,
        footH, plinthH, lowerCabH, drawerBandH, ledgeH, rowH, gridH, crownH,
        lowerBaseY, drawerBotY, ledgeBotY, ledgeTopY, gridTopY, crownTopY,
        sideT: 0.036 * S,
        shelfT: 0.026 * S,
        divT: 0.022 * S,
        backT: 0.028 * S,
        drawerStroke: 0.24 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matParchment = makeMat('mat_scroll_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.68, metalness: 0.02, microKind: 'cloth' });
    const matRibbonAlt = makeMat('mat_scroll_ribbon_alt', 'cloth_accent', { color: pal.ribbonAlt, roughness: 0.68, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_folio_leather', 'primary_surface', { color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#DCEFF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const decalLabelMat = makeCanvasDecal('mat_drawer_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2E5C6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A542B';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.09, w * 0.90, h * 0.82);
        ctx.fillStyle = '#3B2314';
        ctx.font = `bold ${Math.round(h * 0.38)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVES  I-IV', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 256, height: 96, roughness: 0.62, metalness: 0.04, transparent: false });

    const decalCrestMat = makeCanvasDecal('mat_crown_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#3A2315';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F2D68A';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.moveTo(cx, cy - r * 0.42);
        ctx.lineTo(cx, cy + r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#E5B95C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.48, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.metal);
        if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
        if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(p.ribbon);
        if (matByName.mat_scroll_ribbon_alt) matByName.mat_scroll_ribbon_alt.color.set(p.ribbonAlt);
        if (matByName.mat_folio_leather) matByName.mat_folio_leather.color.set(p.leather);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Bun Feet & Stepped Base Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.018 * S],
        [0.038 * S, 0.044 * S], [0.034 * S, 0.070 * S],
        [0.028 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.028 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.08 * S);
            const fz = sz * (L.cabD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`shelf_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('shelf_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.plinthH, L.cabD + 0.038 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTrim = makeMesh('shelf_plinth_molding', makeRoundedBox(L.cabW + 0.018 * S, 0.022 * S, L.cabD + 0.014 * S, 0.006 * S, 1, 2.5), matWood);
    plinthTrim.position.set(0, L.lowerBaseY + 0.004 * S, 0);
    animGroup.add(plinthTrim);

    // 2. Lower Twin-Door Archive Cabinet (True Recessed Cavity + Outward-Swinging Doors)
    const lowerBody = markNamedPart(makeMesh('shelf_lower_cabinet', makeRecessedPanel(
        L.cabW, L.lowerCabH, L.cabD,
        L.sideT, L.cabD - L.backT - 0.022 * S, 0.008 * S, { upAxis: '+z' }
    ), matWood));
    lowerBody.position.set(0, L.lowerBaseY + L.lowerCabH * 0.5, 0);
    animGroup.add(lowerBody);

    const innerShelfW = L.cabW - L.sideT * 2 - 0.012 * S;
    const innerShelfD = L.cabD - L.backT - 0.065 * S;
    const lowerInnerShelf = makeMesh('shelf_lower_inner_board', makeRoundedBox(innerShelfW, 0.022 * S, innerShelfD, 0.005 * S, 1, 2.6), matWoodDark);
    lowerInnerShelf.position.set(0, L.lowerBaseY + L.lowerCabH * 0.48, -0.015 * S);
    animGroup.add(lowerInnerShelf);

    // Archival boxes inside lower cabinet so opening doors reveals rich interior detail
    const boxW = innerShelfW * 0.36;
    for (let i = 0; i < 2; i++) {
        const bx = (i === 0 ? -1 : 1) * innerShelfW * 0.24;
        const archBox = makeMesh(`archive_box_${i + 1}`, makeRoundedBox(boxW, 0.13 * S, innerShelfD * 0.78, 0.008 * S, 1, 2.5), i === 0 ? matLeather : matWoodDark);
        archBox.position.set(bx, L.lowerBaseY + L.sideT + 0.065 * S, -0.025 * S);
        const clasp = makeMesh(`archive_box_clasp_${i + 1}`, makeRoundedBox(0.055 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.6), matBrass);
        clasp.position.set(bx, L.lowerBaseY + L.sideT + 0.075 * S, -0.025 * S + innerShelfD * 0.39 + 0.004 * S);
        animGroup.add(archBox, clasp);
    }

    const doorSpanW = L.cabW - L.sideT * 2 - 0.016 * S;
    const singleDoorW = doorSpanW * 0.5 - 0.005 * S;
    const doorH = L.lowerCabH - L.sideT * 1.85;
    const doorT = 0.026 * S;
    const doorCenterY = L.lowerBaseY + L.lowerCabH * 0.5;
    const doorHingeZ = L.cabD * 0.5 - 0.008 * S;
    const knuckleGeo = makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 8);
    const knobGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0.014 * S, 0.030 * S], [0, 0.030 * S]], 10);
    knobGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (doorSpanW * 0.5);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorCenterY, doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * 1.45, 0] });
        const leafX = -sgn * (singleDoorW * 0.5);
        const doorLeaf = markNamedPart(makeMesh(`shelf_door_${tag}`, makeRecessedPanel(
            singleDoorW, doorH, doorT, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }
        ), matWood));
        doorLeaf.position.set(leafX, 0, doorT * 0.5);
        const doorKnob = makeMesh(`shelf_door_knob_${tag}`, knobGeo, matBrass);
        doorKnob.position.set(-sgn * (singleDoorW - 0.045 * S), 0.02 * S, doorT + 0.002 * S);
        doorOff.add(doorLeaf, doorKnob);

        for (const ky of [-doorH * 0.32, doorH * 0.32]) {
            const kn = makeMesh(`door_hinge_${tag}_${ky > 0 ? 'top' : 'bot'}`, knuckleGeo, matBrass);
            kn.position.set(0, ky, 0.006 * S);
            doorOff.add(kn);
        }
    }
    knuckleGeo.dispose();
    knobGeo.dispose();

    // 3. Mid-Level Sliding Index Drawer & Ergonomic Counter Ledge
    const drawerBandBody = markNamedPart(makeMesh('shelf_drawer_housing', makeRecessedPanel(
        L.cabW, L.drawerBandH, L.cabD,
        L.sideT, L.cabD - L.backT - 0.020 * S, 0.006 * S, { upAxis: '+z' }
    ), matWoodDark));
    drawerBandBody.position.set(0, L.drawerBotY + L.drawerBandH * 0.5, 0);
    animGroup.add(drawerBandBody);

    const drawerW = L.cabW - L.sideT * 2 - 0.016 * S;
    const drawerH = L.drawerBandH - 0.030 * S;
    const drawerD = L.cabD - L.backT - 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerBotY + L.drawerBandH * 0.5, L.cabD * 0.5 - 0.010 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('shelf_drawer_box', makeRecessedPanel(
        drawerW, drawerH, drawerD, 0.018 * S, drawerH * 0.78, 0.005 * S, { upAxis: '+y' }
    ), matWood));
    drawerBox.position.set(0, 0, -drawerD * 0.5);

    const drawerFront = makeMesh('shelf_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.014 * S, drawerH + 0.008 * S, 0.024 * S, 0.006 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);

    const labelFrame = makeMesh('drawer_label_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(labelFrame, drawerFront, '+z', 0.002 * S, [0, 0, 0], drawerOff);
    mountSurfaceDecal('drawer_label_decal', labelFrame, decalLabelMat, [0.115 * S, 0.036 * S], { face: '+z', surfaceOffset: 0.0035, parent: drawerOff });

    for (const sx of [-1, 1]) {
        const pull = makeMesh(`drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matBrass);
        pull.position.set(sx * drawerW * 0.30, 0, 0.026 * S);
        drawerOff.add(pull);
    }

    // Interior calligraphy tools inside sliding drawer
    const inkstone = makeMesh('drawer_inkstone', makeRoundedBox(0.09 * S, 0.022 * S, 0.13 * S, 0.006 * S, 1, 2.5), matWoodDark);
    inkstone.position.set(-drawerW * 0.24, -drawerH * 0.26, -drawerD * 0.42);
    const indexStack = makeMesh('drawer_index_cards', makeRoundedBox(0.14 * S, 0.032 * S, 0.10 * S, 0.004 * S, 1, 2.6), matParchment);
    indexStack.position.set(drawerW * 0.18, -drawerH * 0.22, -drawerD * 0.46);
    indexStack.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, inkstone, indexStack);

    // Ergonomic Counter / Writing Ledge
    const counterLedge = markNamedPart(makeMesh('shelf_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(
        L.cabW + 0.056 * S, L.ledgeH, L.cabD + 0.068 * S, 0.012 * S, 2, L.smooth
    )), matWood));
    counterLedge.position.set(0, L.ledgeBotY + L.ledgeH * 0.5, 0.020 * S);
    animGroup.add(counterLedge);

    // 4. Upper Pigeonhole Scroll Grid Carcass
    const upperD = L.cabD - 0.024 * S;
    const upperZ = -0.012 * S;
    const innerGridW = L.cabW - L.sideT * 2;
    const colW = innerGridW / L.cols;

    for (const sx of [-1, 1]) {
        const sideWall = markNamedPart(makeMesh(`shelf_upper_side_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(
            L.sideT, L.gridH, upperD, 0.008 * S, 2, L.smooth
        )), matWood));
        sideWall.position.set(sx * (L.cabW * 0.5 - L.sideT * 0.5), L.ledgeTopY + L.gridH * 0.5, upperZ);
        animGroup.add(sideWall);
    }

    const upperBack = makeMesh('shelf_upper_back', makeRoundedBox(L.cabW - 0.018 * S, L.gridH - 0.010 * S, L.backT, 0.005 * S, 1, 2.6), matWoodDark);
    upperBack.position.set(0, L.ledgeTopY + L.gridH * 0.5, upperZ - upperD * 0.5 + L.backT * 0.5);
    animGroup.add(upperBack);

    // Horizontal pigeonhole shelves + brass front lip trim
    for (let r = 1; r <= L.tierRows; r++) {
        const sy = L.ledgeTopY + r * L.rowH - L.shelfT * 0.5;
        const shelfW = r === L.tierRows ? L.cabW - 0.008 * S : innerGridW + 0.012 * S;
        const shelfBoard = markNamedPart(makeMesh(`pigeonhole_shelf_${r}`, makeRoundedBox(
            shelfW, L.shelfT, upperD - 0.012 * S, 0.005 * S, 1, 2.5
        ), matWood));
        shelfBoard.position.set(0, sy, upperZ + 0.002 * S);
        animGroup.add(shelfBoard);

        if (r < L.tierRows) {
            const lipTrim = makeMesh(`shelf_brass_lip_${r}`, makeRoundedBox(innerGridW - 0.006 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.6), matBrass);
            lipTrim.position.set(0, sy, upperZ + upperD * 0.5 - 0.003 * S);
            animGroup.add(lipTrim);
        }
    }

    // Vertical pigeonhole dividers (inset in Z from shelf edges to avoid any coplanar overlap)
    const divD = upperD - L.backT - 0.022 * S;
    for (let c = 1; c < L.cols; c++) {
        const dx = -innerGridW * 0.5 + c * colW;
        const divider = markNamedPart(makeMesh(`pigeonhole_divider_${c}`, makeRoundedBox(
            L.divT, L.gridH - L.shelfT, divD, 0.005 * S, 1, 2.5
        ), matWoodDark));
        divider.position.set(dx, L.ledgeTopY + (L.gridH - L.shelfT) * 0.5, upperZ + L.backT * 0.5 - 0.004 * S);
        animGroup.add(divider);
    }

    // Small brass index tabs centered under each cubby bay
    for (let r = 0; r < L.tierRows; r++) {
        const tabY = L.ledgeTopY + r * L.rowH + (r === 0 ? 0.012 * S : 0.004 * S);
        for (let c = 0; c < L.cols; c++) {
            const cx = -innerGridW * 0.5 + (c + 0.5) * colW;
            const tab = makeMesh(`cubby_index_tab_${r + 1}_${c + 1}`, makeRoundedBox(0.052 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.6), matBrass);
            tab.position.set(cx, tabY, upperZ + upperD * 0.5 + 0.002 * S);
            animGroup.add(tab);
        }
    }

    // 5. Stepped Crown Cornice, Archival Pediment & Recessed Rear Wainscoting (4-View Polish)
    const crownCove = makeMesh('shelf_crown_cove', makeRoundedBox(L.cabW + 0.026 * S, L.crownH * 0.42, upperD + 0.028 * S, 0.008 * S, 1, 2.5), matWoodDark);
    crownCove.position.set(0, L.gridTopY + L.crownH * 0.21, upperZ + 0.006 * S);
    const crownCap = markNamedPart(makeMesh('shelf_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(
        L.cabW + 0.072 * S, L.crownH * 0.58, upperD + 0.068 * S, 0.012 * S, 2, L.smooth
    )), matWood));
    crownCap.position.set(0, L.gridTopY + L.crownH * 0.71, upperZ + 0.012 * S);
    animGroup.add(crownCove, crownCap);

    // Top-down recessed dust-cap panel on cornice roof
    const topCapPanel = makeMesh('shelf_top_dust_panel', makeRecessedPanel(
        L.cabW - 0.02 * S, 0.020 * S, upperD - 0.02 * S, 0.028 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }
    ), matWoodDark);
    topCapPanel.position.set(0, L.crownTopY + 0.006 * S, upperZ + 0.010 * S);
    animGroup.add(topCapPanel);

    // Sculpted arched archival pediment & circular brass crest medallion
    const pedW = L.cabW * 0.46;
    const pedH = 0.115 * S;
    const pedGeo = makeBeveledExtrude([
        [-pedW * 0.5, 0], [pedW * 0.5, 0],
        [pedW * 0.42, pedH * 0.58], [pedW * 0.18, pedH * 0.94],
        [0, pedH], [-pedW * 0.18, pedH * 0.94], [-pedW * 0.42, pedH * 0.58]
    ], 0.036 * S, 0.008 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
    const pediment = markNamedPart(makeMesh('shelf_crown_pediment', pedGeo, matWood));
    pediment.position.set(0, L.crownTopY - 0.006 * S, upperZ + upperD * 0.5 - 0.008 * S);
    animGroup.add(pediment);

    const crestGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.012 * S], [0.032 * S, 0.016 * S], [0, 0.016 * S]], 16);
    crestGeo.rotateX(Math.PI * 0.5);
    const crestDisc = makeMesh('shelf_crown_crest', crestGeo, matBrass);
    crestDisc.position.set(0, L.crownTopY + pedH * 0.46, upperZ + upperD * 0.5 + 0.010 * S);
    animGroup.add(crestDisc);
    mountSurfaceDecal('shelf_crest_decal', crestDisc, decalCrestMat, [0.060 * S, 0.060 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup });
    crestGeo.dispose();

    // Subtle under-cornice brass reading light strip (localized <= 10% emissive accent)
    const coveBar = makeMesh('shelf_cove_light_bar', makeRoundedBox(innerGridW * 0.68, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
    coveBar.position.set(0, L.gridTopY - L.shelfT - 0.006 * S, upperZ + upperD * 0.5 - 0.022 * S);
    const coveGlow = makeMesh('shelf_cove_light_glow', makeRoundedBox(innerGridW * 0.62, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.6), matGlow, false);
    coveGlow.position.set(0, L.gridTopY - L.shelfT - 0.013 * S, upperZ + upperD * 0.5 - 0.022 * S);
    animGroup.add(coveBar, coveGlow);

    // Back 3/4 view detail: recessed rear wainscoting panels + horizontal battens + brass corner brackets
    const rearWainscot = markNamedPart(makeMesh('shelf_rear_wainscot', makeRecessedPanel(
        L.cabW - 0.08 * S, L.gridH + L.lowerCabH + L.drawerBandH - 0.06 * S, 0.022 * S,
        0.042 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
    ), matWoodDark));
    rearWainscot.rotation.y = Math.PI;
    rearWainscot.position.set(0, L.lowerBaseY + (L.gridH + L.lowerCabH + L.drawerBandH) * 0.5, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearWainscot);

    for (const by of [L.drawerBotY + L.drawerBandH * 0.5, L.ledgeTopY + L.gridH * 0.5]) {
        const batten = makeMesh(`shelf_rear_batten_${by > L.ledgeTopY ? 'up' : 'low'}`, makeRoundedBox(L.cabW - 0.05 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.5), matWood);
        batten.position.set(0, by, -L.cabD * 0.5 - 0.014 * S);
        animGroup.add(batten);
    }

    // 6. Rolled Parchment Scrolls, Wax-Sealed Ribbons & Top Brass Scholar's Lantern
    if (hasScrollsAndLantern) {
        const rScroll = 0.024 * S;
        const scrollLen = upperD * 0.86;
        const scrollTubeGeo = makeLatheProfile([
            [0, -scrollLen * 0.5], [rScroll * 0.72, -scrollLen * 0.5],
            [rScroll, -scrollLen * 0.46], [rScroll * 0.94, 0],
            [rScroll, scrollLen * 0.46], [rScroll * 0.72, scrollLen * 0.5], [0, scrollLen * 0.5]
        ], 8);
        scrollTubeGeo.rotateX(Math.PI * 0.5);

        const rollerGeo = makeLatheProfile([
            [0, -scrollLen * 0.56], [rScroll * 0.36, -scrollLen * 0.56],
            [rScroll * 0.50, -scrollLen * 0.52], [rScroll * 0.34, -scrollLen * 0.46],
            [rScroll * 0.34, scrollLen * 0.46], [rScroll * 0.50, scrollLen * 0.52],
            [rScroll * 0.36, scrollLen * 0.56], [0, scrollLen * 0.56]
        ], 8);
        rollerGeo.rotateX(Math.PI * 0.5);

        const bandGeo = makeLatheProfile([
            [0, -0.012 * S], [rScroll * 1.09, -0.012 * S],
            [rScroll * 1.12, 0], [rScroll * 1.09, 0.012 * S], [0, 0.012 * S]
        ], 8);
        bandGeo.rotateX(Math.PI * 0.5);

        const scrollGroup = K.makeGroup('pigeonhole_scrolls_group');
        animGroup.add(scrollGroup);

        for (let r = 0; r < L.tierRows; r++) {
            const floorY = L.ledgeTopY + r * L.rowH + (r === 0 ? 0.002 * S : L.shelfT * 0.5);
            for (let c = 0; c < L.cols; c++) {
                const bayCenterX = -innerGridW * 0.5 + (c + 0.5) * colW;
                const bayW = colW - L.divT - 0.016 * S;
                const countInBay = (r + c) % 3 === 0 ? 3 : 2;
                for (let k = 0; k < countInBay; k++) {
                    const isTopScroll = countInBay === 3 && k === 2;
                    const sx = isTopScroll
                        ? bayCenterX + (rand() - 0.5) * 0.016 * S
                        : bayCenterX + (k === 0 ? -1 : 1) * Math.min(bayW * 0.24, rScroll * 1.22);
                    const sy = isTopScroll
                        ? floorY + rScroll * 2.55
                        : floorY + rScroll * 0.98;
                    const sz = upperZ + 0.025 * S + rand() * 0.042 * S;
                    const yawTilt = (rand() - 0.5) * 0.08;
                    const sMatRib = (r + c + k) % 2 === 0 ? matRibbon : matRibbonAlt;

                    const sTube = makeMesh(`scroll_${r + 1}_${c + 1}_${k + 1}`, scrollTubeGeo, matParchment);
                    sTube.position.set(sx, sy, sz);
                    sTube.rotation.y = yawTilt;
                    const sBand = makeMesh(`scroll_band_${r + 1}_${c + 1}_${k + 1}`, bandGeo, sMatRib);
                    sBand.position.set(sx, sy, sz + scrollLen * 0.24);
                    sBand.rotation.y = yawTilt;
                    scrollGroup.add(sTube, sBand);

                    if ((r + c + k) % 2 === 0) {
                        const sRoller = makeMesh(`scroll_roller_${r + 1}_${c + 1}_${k + 1}`, rollerGeo, matBrass);
                        sRoller.position.set(sx, sy, sz);
                        sRoller.rotation.y = yawTilt;
                        scrollGroup.add(sRoller);
                    }
                }
            }
        }
        scrollTubeGeo.dispose();
        rollerGeo.dispose();
        bandGeo.dispose();

        // Hero Asymmetric Top Prop 1 (Left): Scholar's Brass Reading Lantern
        const lanX = -L.cabW * 0.31;
        const lanZ = upperZ + 0.02 * S;
        const lanBaseY = L.crownTopY + 0.010 * S;
        const lanBase = markNamedPart(makeMesh('scholar_lantern_base', makeRoundedBox(0.145 * S, 0.028 * S, 0.145 * S, 0.008 * S, 2, 2.5), matBrass));
        lanBase.position.set(lanX, lanBaseY + 0.014 * S, lanZ);
        const lanGlass = makeMesh('scholar_lantern_glass', makeRoundedBox(0.105 * S, 0.145 * S, 0.105 * S, 0.012 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(lanX, lanBaseY + 0.100 * S, lanZ);
        const lanCore = makeMesh('scholar_lantern_core', makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.045 * S], [0.014 * S, 0.088 * S], [0, 0.105 * S]
        ], 10), matGlow, false);
        lanCore.position.set(lanX, lanBaseY + 0.036 * S, lanZ);
        const lanCap = makeMesh('scholar_lantern_cap', makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.068 * S, 0.036 * S], [0.024 * S, 0.068 * S], [0, 0.074 * S]
        ], 12), matBrass);
        lanCap.position.set(lanX, lanBaseY + 0.172 * S, lanZ);
        animGroup.add(lanBase, lanGlass, lanCore, lanCap);

        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                makeStrutBetween(`lantern_strut_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
                    [lanX + cx * 0.056 * S, lanBaseY + 0.022 * S, lanZ + cz * 0.056 * S],
                    [lanX + cx * 0.056 * S, lanBaseY + 0.178 * S, lanZ + cz * 0.056 * S],
                    0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
            }
        }

        // Hero Asymmetric Top Prop 2 (Right): Stacked Leather Archival Folios
        const folX = L.cabW * 0.29;
        const folZ = upperZ + 0.01 * S;
        const folio1 = makeMesh('top_archival_folio_1', makeRoundedBox(0.20 * S, 0.036 * S, 0.15 * S, 0.006 * S, 1, 2.5), matLeather);
        folio1.position.set(folX, lanBaseY + 0.018 * S, folZ);
        folio1.rotation.y = -0.14;
        const folio2 = makeMesh('top_archival_folio_2', makeRoundedBox(0.175 * S, 0.030 * S, 0.132 * S, 0.006 * S, 1, 2.5), matRibbon);
        folio2.position.set(folX - 0.01 * S, lanBaseY + 0.051 * S, folZ + 0.005 * S);
        folio2.rotation.y = 0.09;
        animGroup.add(folio1, folio2);
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, L.cabD * 0.5 + 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -drawerH * 0.15, -drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-innerShelfW * 0.22, L.lowerBaseY + L.lowerCabH * 0.50, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_2', animGroup, [innerShelfW * 0.22, L.lowerBaseY + L.lowerCabH * 0.50, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY + 0.012 * S, upperZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_scroll_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}