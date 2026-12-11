// Asset: library_book_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'library_book_rack',
    name: 'Library Book Rack',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['book_storage', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['library', 'bookshelf', 'book_rack', 'furniture', 'school', 'campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_library', options: ['oak_library', 'mahogany_archive', 'birch_modern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.30, min: 0.96, max: 1.64, step: 0.17 },
        shelfTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Oak Library Rack', values: { colorway: 'oak_library', accentColor: '', widthSpan: 1.30, shelfTiers: 4, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Rack', values: { colorway: 'birch_modern', accentColor: '', widthSpan: 0.96, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Bookcase', values: { colorway: 'mahogany_archive', accentColor: '', widthSpan: 1.64, shelfTiers: 5, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Reading Lamp', values: { colorway: 'oak_library', accentColor: '#FF9E2C', widthSpan: 1.30, shelfTiers: 4, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Low Nordic Rack', values: { colorway: 'birch_modern', accentColor: '#00E5FF', widthSpan: 1.47, shelfTiers: 3, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_table', 'library_rolling_ladder', 'library_study_chair', 'library_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_library', 'mahogany_archive', 'birch_modern'], 'oak_library');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.64, 1.30);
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
        oak_library: {
            wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', iron: '#3A414A',
            plaqueBg: '#2F241C', plaqueText: '#F4DFB0', glow: '#FF9E2C',
            books: ['#B83B45', '#2E5E99', '#387A54', '#D49A3A', '#564B7A']
        },
        mahogany_archive: {
            wood: '#6B3426', woodDark: '#472118', brass: '#DFB15B', iron: '#2A2F38',
            plaqueBg: '#241410', plaqueText: '#F7E3B8', glow: '#FFB347',
            books: ['#8F2D36', '#26466D', '#2D6247', '#C98A32', '#5A3A22']
        },
        birch_modern: {
            wood: '#D6B991', woodDark: '#A88961', brass: '#B8C4D0', iron: '#434B56',
            plaqueBg: '#323A45', plaqueText: '#EEF5FB', glow: '#FFF0B8',
            books: ['#C94C58', '#3474C6', '#469668', '#E0A842', '#646E7D']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_library;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rackW = widthSpan * S;
    const rackD = 0.44 * S;
    const footH = 0.045 * S;
    const plinthH = 0.055 * S;
    const lowerCabH = 0.40 * S;
    const sideThick = 0.042 * S;
    const backThick = 0.028 * S;
    const shelfThick = 0.030 * S;
    const tierH = 0.30 * S;
    const crownH = 0.095 * S;
    const upperStartY = footH + plinthH + lowerCabH;
    const upperH = shelfTiers * tierH;
    const totalH = upperStartY + upperH + crownH;
    const innerW = rackW - sideThick * 2;
    const drawerW = innerW - 0.04 * S;
    const drawerH = 0.115 * S;
    const drawerD = rackD - 0.09 * S;
    const doorGap = 0.012 * S;
    const doorW = (innerW - 0.04 * S - doorGap) * 0.5;
    const doorH = 0.225 * S;

    const L = strictLayout({
        S, rackW, rackD, footH, plinthH, lowerCabH, sideThick, backThick,
        shelfThick, tierH, crownH, upperStartY, upperH, totalH, innerW,
        shelfTiers,
        frontZ: rackD * 0.5,
        backZ: -rackD * 0.5 + backThick * 0.5,
        drawerW, drawerH, drawerD,
        drawerY: footH + plinthH + lowerCabH - drawerH * 0.5 - 0.024 * S,
        drawerStroke: 0.24 * S,
        doorW, doorH, doorGap,
        doorY: footH + plinthH + doorH * 0.5 + 0.024 * S,
        doorHingeX: innerW * 0.5 - 0.02 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F2E7D0', roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const bookMats = pal.books.map((hex, i) => makeMat(`mat_book_${i}`, 'cloth_accent', {
        color: hex, roughness: i % 2 === 0 ? 0.68 : 0.76, metalness: 0.02,
        microKind: i % 2 === 0 ? 'leather' : 'cloth_fold'
    }));

    const matPlaqueDecal = makeCanvasDecal('mat_library_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.plaqueText;
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIBRARY ARCHIVE', w * 0.5, h * 0.52, w - 68);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_library;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        p.books.forEach((hex, idx) => {
            if (matByName[`mat_book_${idx}`]) matByName[`mat_book_${idx}`].color.set(hex);
        });
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // 1. Turned Feet & Stepped Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.032 * S, L.footH * 0.45],
        [0.026 * S, L.footH * 0.82], [0.030 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.027 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.065 * S);
            const fz = sz * (L.rackD * 0.5 - 0.065 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const ferrule = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(fx, 0, fz);
            animGroup.add(foot, ferrule);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('rack_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.034 * S, L.plinthH, L.rackD + 0.034 * S, 0.012 * S, 2, L.smoothness)), matWoodDark));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Lower Cabinet Housing (True Recessed Cavity for Drawer & Doors)
    const lowerCab = markNamedPart(makeMesh('rack_lower_cabinet', makeRecessedPanel(L.rackW, L.lowerCabH, L.rackD, 0.032 * S, L.rackD * 0.74, 0.008 * S, { upAxis: '+z' }), matWood));
    lowerCab.position.set(0, L.footH + L.plinthH + L.lowerCabH * 0.5, 0);
    animGroup.add(lowerCab);

    const cabDivider = makeMesh('rack_lower_divider', makeRoundedBox(L.innerW, 0.022 * S, L.rackD - 0.06 * S, 0.005 * S, 1, 2.5), matWoodDark);
    cabDivider.position.set(0, L.footH + L.plinthH + L.doorH + 0.036 * S, -0.01 * S);
    animGroup.add(cabDivider);

    const cabBeltMolding = makeMesh('rack_belt_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, 0.034 * S, L.rackD + 0.036 * S, 0.010 * S, 2, L.smoothness)), matWoodDark);
    cabBeltMolding.position.set(0, L.upperStartY + 0.004 * S, 0);
    animGroup.add(cabBeltMolding);

    // Interior archive folios visible when lower doors open
    for (let f = 0; f < 2; f++) {
        const folio = makeMesh(`cab_interior_folio_${f + 1}`, makeRoundedBox(0.24 * S, 0.042 * S, 0.22 * S, 0.006 * S, 1, 2.5), bookMats[(f + 1) % bookMats.length]);
        folio.position.set(-0.14 * S + f * 0.28 * S, L.footH + L.plinthH + 0.044 * S, -0.02 * S);
        folio.rotation.y = (f === 0 ? 0.06 : -0.08);
        animGroup.add(folio);
    }

    // 3. Pull-Out Index Catalog Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_index_pivot', animGroup, [0, L.drawerY, L.frontZ - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_index_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rack_drawer_box', makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.012 * S) * 0.76, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('rack_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.006 * S, L.drawerH, 0.024 * S, 0.007 * S, 2, L.smoothness)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.drawerW * 0.26);
        const pullFrame = makeMesh(`rack_drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
        pullFrame.position.set(px, 0, 0.024 * S);
        const labelCard = makeMesh(`rack_drawer_card_${tag}`, makeRoundedBox(0.072 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.5), matPages);
        labelCard.position.set(px, 0, 0.032 * S);
        drawerOff.add(pullFrame, labelCard);
    }
    const indexCards = makeMesh('rack_drawer_index_cards', makeRoundedBox(L.drawerW * 0.72, L.drawerH * 0.52, L.drawerD * 0.62, 0.004 * S, 1, 2.5), matPages);
    indexCards.position.set(0, -0.004 * S, -L.drawerD * 0.48);
    drawerOff.add(indexCards);

    // 4. Twin Hinged Archive Cabinet Doors (Outward +Z Swing)
    const maxDoorRad = (96 * Math.PI) / 180;
    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.doorHingeX, L.doorY, L.frontZ - 0.006 * S], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, {
            rot: [0, (isLeft ? 1 : -1) * openAmount * maxDoorRad, 0]
        });
        const doorPanel = markNamedPart(makeMesh(`rack_door_panel_${tag}`, makeRecessedPanel(L.doorW, L.doorH, 0.024 * S, 0.032 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, 0.010 * S);
        const doorKnob = makeMesh(`rack_door_knob_${tag}`, makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.014 * S], [0.015 * S, 0.024 * S], [0, 0.028 * S]], 10), matBrass);
        doorKnob.rotation.x = Math.PI * 0.5;
        doorKnob.position.set(-sgn * (L.doorW - 0.042 * S), 0.018 * S, 0.020 * S);
        doorOff.add(doorPanel, doorKnob);

        for (const hy of [-L.doorH * 0.30, L.doorH * 0.30]) {
            const hingePin = makeMesh(`rack_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.014 * S, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
            hingePin.position.set(-sgn * 0.006 * S, hy, 0.018 * S);
            doorOff.add(hingePin);
        }
    }

    // 5. Upper Shelving Frame (Side Cheeks, Wainscoted Sides, Detailed Backboard)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`rack_side_cheek_${tag}`, makeRoundedBox(L.sideThick, L.upperH + 0.02 * S, L.rackD, 0.010 * S, 2, L.smoothness), matWood));
        cheek.position.set(sgn * (L.rackW * 0.5 - L.sideThick * 0.5), L.upperStartY + L.upperH * 0.5, 0);
        const sideWainscot = makeMesh(`rack_side_wainscot_${tag}`, makeRecessedPanel(0.018 * S, L.upperH - 0.14 * S, L.rackD - 0.10 * S, 0.032 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sideWainscot.position.set(sgn * (L.rackW * 0.5 + 0.003 * S), L.upperStartY + L.upperH * 0.5, 0);
        animGroup.add(cheek, sideWainscot);
    }

    const backBoard = markNamedPart(makeMesh('rack_backboard', makeRoundedBox(L.innerW + 0.016 * S, L.upperH + 0.02 * S, L.backThick, 0.006 * S, 1, 2.5), matWoodDark));
    backBoard.position.set(0, L.upperStartY + L.upperH * 0.5, L.backZ);
    animGroup.add(backBoard);

    // Rear Service / Wainscoting Detail (-Z face)
    const rearPanelW = (L.rackW - 0.14 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearPanel = makeMesh(`rack_rear_wainscot_${tag}`, makeRecessedPanel(rearPanelW, L.upperH + L.lowerCabH - 0.16 * S, 0.018 * S, 0.034 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWood);
        rearPanel.position.set(sgn * (rearPanelW * 0.5 + 0.018 * S), L.footH + L.plinthH + (L.upperH + L.lowerCabH) * 0.5, -L.rackD * 0.5 - 0.004 * S);
        const wallBracket = makeMesh(`rack_rear_anchor_${tag}`, makeRoundedBox(0.065 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.5), matIron);
        wallBracket.position.set(sgn * (L.rackW * 0.34), L.upperStartY + L.upperH - 0.08 * S, -L.rackD * 0.5 - 0.008 * S);
        animGroup.add(rearPanel, wallBracket);
    }

    // 6. Shelves, Brass Category Label Plates & Procedural Stylized Books
    const shelfDepth = L.rackD - L.backThick - 0.020 * S;
    const shelfCenterZ = L.backThick * 0.5 - 0.002 * S;
    const bookSlotPositions = [];

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfTopY = L.upperStartY + 0.020 * S + t * L.tierH;
        if (t > 0) {
            const shelfPlank = markNamedPart(makeMesh(`rack_shelf_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, L.shelfThick, shelfDepth, 0.007 * S, 2, L.smoothness)), matWood));
            shelfPlank.position.set(0, shelfTopY - L.shelfThick * 0.5, shelfCenterZ);
            const labelHolder = makeMesh(`rack_shelf_label_${t}`, makeRoundedBox(0.11 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
            labelHolder.position.set(0, shelfTopY - L.shelfThick * 0.5, L.frontZ - 0.004 * S);
            animGroup.add(shelfPlank, labelHolder);
        }

        // Populate books with natural variety, brass bookend & occasional horizontal stack
        const usableW = L.innerW - 0.06 * S;
        let cursorX = -usableW * 0.5;
        const leaveGap = (t === 1 || t === L.shelfTiers - 1);
        const targetEndX = leaveGap ? usableW * 0.22 : usableW * 0.44;
        let bIdx = 0;

        while (cursorX < targetEndX - 0.04 * S && bIdx < 16) {
            const bw = (0.028 + rand() * 0.022) * S;
            const bh = (0.175 + rand() * 0.062) * S;
            const bd = (0.195 + rand() * 0.045) * S;
            const matB = bookMats[(t * 3 + bIdx) % bookMats.length];
            const isLean = (bIdx > 3 && cursorX + bw * 2.2 >= targetEndX && leaveGap);
            const book = makeMesh(`book_t${t}_${bIdx}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.5), matB);
            const bx = cursorX + bw * 0.5 + (isLean ? 0.018 * S : 0);
            const bz = shelfCenterZ + (rand() - 0.5) * 0.022 * S + 0.025 * S;
            book.position.set(bx, shelfTopY + bh * 0.5 - 0.004 * S, bz);
            book.rotation.set(0, (rand() - 0.5) * 0.06, isLean ? -0.22 : (rand() - 0.5) * 0.045);
            animGroup.add(book);

            // Small gold spine band on every third book
            if (bIdx % 3 === 0) {
                const band = makeMesh(`book_band_t${t}_${bIdx}`, makeRoundedBox(bw + 0.003 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.5), matBrass);
                band.position.set(bx, shelfTopY + bh * 0.72, bz + bd * 0.5 + 0.001 * S);
                band.rotation.copy(book.rotation);
                animGroup.add(band);
            }

            cursorX += bw + (0.004 + rand() * 0.005) * S;
            bIdx++;
        }

        if (leaveGap) {
            // Brass L-shaped bookend + horizontal book stack in the open zone
            const endX = cursorX + 0.028 * S;
            const bookendV = makeMesh(`rack_bookend_v_${t}`, makeRoundedBox(0.012 * S, 0.13 * S, 0.12 * S, 0.004 * S, 1, 2.5), matBrass);
            bookendV.position.set(endX, shelfTopY + 0.065 * S - 0.004 * S, shelfCenterZ + 0.02 * S);
            const bookendH = makeMesh(`rack_bookend_h_${t}`, makeRoundedBox(0.075 * S, 0.010 * S, 0.12 * S, 0.003 * S, 1, 2.5), matBrass);
            bookendH.position.set(endX + 0.032 * S, shelfTopY + 0.004 * S, shelfCenterZ + 0.02 * S);
            animGroup.add(bookendV, bookendH);

            if (t === 1) {
                const stackX = usableW * 0.34;
                for (let s = 0; s < 2; s++) {
                    const hBook = makeMesh(`book_stack_${s}`, makeRoundedBox(0.18 * S, 0.034 * S, 0.14 * S, 0.005 * S, 1, 2.5), bookMats[(s + 2) % bookMats.length]);
                    hBook.position.set(stackX, shelfTopY + 0.015 * S + s * 0.034 * S, shelfCenterZ + 0.02 * S);
                    hBook.rotation.y = s === 0 ? 0.08 : -0.14;
                    animGroup.add(hBook);
                }
                bookSlotPositions.push([stackX, shelfTopY + 0.068 * S, shelfCenterZ + 0.02 * S]);
            } else {
                bookSlotPositions.push([usableW * 0.34, shelfTopY, shelfCenterZ + 0.02 * S]);
            }
        }
    }

    // 7. Stepped Crown Cornice & Library Signboard Plaque
    const crownFrieze = markNamedPart(makeMesh('rack_crown_frieze', makeRoundedBox(L.rackW + 0.022 * S, L.crownH * 0.56, L.rackD + 0.022 * S, 0.009 * S, 2, L.smoothness), matWood));
    crownFrieze.position.set(0, L.upperStartY + L.upperH + L.crownH * 0.28, 0);
    const crownCap = markNamedPart(makeMesh('rack_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.068 * S, L.crownH * 0.48, L.rackD + 0.064 * S, 0.012 * S, 2, L.smoothness)), matWoodDark));
    crownCap.position.set(0, L.upperStartY + L.upperH + L.crownH * 0.76, 0);
    animGroup.add(crownFrieze, crownCap);

    const plaqueW = Math.min(L.rackW * 0.46, 0.54 * S);
    const plaqueH = 0.095 * S;
    const plaqueFrame = markNamedPart(makeMesh('rack_signboard_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.007 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.004 * S, [0, 0.012 * S, 0], animGroup);
    mountSurfaceDecal('rack_signboard_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

    // 8. Twin Brass Library Picture Lamps on Top Crown (Localized Night Accent)
    const lampSpanX = L.rackW * 0.29;
    const lampBaseY = L.totalH - 0.006 * S;
    const shadeGeo = makeLatheProfile([
        [0, -0.095 * S], [0.026 * S, -0.095 * S], [0.028 * S, 0],
        [0.026 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * lampSpanX;
        const lampBase = makeMesh(`rack_lamp_base_${tag}`, makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.5), matBrass);
        lampBase.position.set(lx, lampBaseY + 0.008 * S, L.frontZ - 0.10 * S);
        const armCurve = [
            [lx, lampBaseY + 0.012 * S, L.frontZ - 0.10 * S],
            [lx, lampBaseY + 0.095 * S, L.frontZ - 0.04 * S],
            [lx, lampBaseY + 0.115 * S, L.frontZ + 0.065 * S],
            [lx, lampBaseY + 0.072 * S, L.frontZ + 0.135 * S]
        ];
        const lampArm = makeMesh(`rack_lamp_arm_${tag}`, makeTaperedTube(armCurve, [0.010 * S, 0.008 * S, 0.008 * S, 0.009 * S], 12, 8), matBrass);
        const lampShade = markNamedPart(makeMesh(`rack_lamp_shade_${tag}`, shadeGeo, matBrass));
        lampShade.rotation.z = Math.PI * 0.5;
        lampShade.position.set(lx, lampBaseY + 0.056 * S, L.frontZ + 0.145 * S);
        const lampBulb = makeMesh(`rack_lamp_bulb_${tag}`, makeRoundedBox(0.155 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false);
        lampBulb.position.set(lx, lampBaseY + 0.036 * S, L.frontZ + 0.145 * S);
        animGroup.add(lampBase, lampArm, lampShade, lampBulb);
    }
    shadeGeo.dispose();

    // 9. Asymmetric Side Folio / Newspaper Holder (+X Outer Cheek)
    const sideHolderY = L.upperStartY + L.tierH * 0.72;
    const sideHolder = markNamedPart(makeMesh('rack_side_folio_pocket', makeRecessedPanel(0.068 * S, 0.24 * S, 0.26 * S, 0.016 * S, 0.048 * S, 0.005 * S, { upAxis: '+y' }), matBrass));
    sideHolder.position.set(L.rackW * 0.5 + 0.030 * S, sideHolderY, 0.01 * S);
    const sideScroll = makeMesh('rack_side_newspaper', makeRoundedBox(0.022 * S, 0.26 * S, 0.18 * S, 0.005 * S, 1, 2.5), matPages);
    sideScroll.position.set(L.rackW * 0.5 + 0.036 * S, sideHolderY + 0.045 * S, 0.01 * S);
    sideScroll.rotation.z = -0.08;
    animGroup.add(sideHolder, sideScroll);

    // 10. Strongly-Bound Sockets & Physics Collider
    addSocket('top_stack', animGroup, [0, L.totalH, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    bookSlotPositions.forEach((pos, idx) => {
        addSocket(`shelf_slot_${idx + 1}`, animGroup, pos, [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    });
    addAutoCollider(animGroup, { name: 'col_book_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}