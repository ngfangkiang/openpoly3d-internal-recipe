// Asset: athenaeum_bookcase | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Blueprint: Grand classical athenaeum bookcase with recessed display shelves, twin reading sconces,
// asymmetric lower credenza (double glass-frame doors + sliding catalog drawer + scroll cubby), and rolling ladder.

export const meta = {
    id: 'athenaeum_bookcase',
    name: 'Athenaeum Bookcase',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display_case', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookcase', 'library', 'athenaeum', 'furniture', 'museum', 'mahogany', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'walnut_emerald', 'obsidian_archive'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.32, min: 1.06, max: 1.58, step: 0.13 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasRollingLadder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Athenaeum Hero', values: { colorway: 'mahogany_brass', widthSpan: 1.32, shelfTiers: 4, hasRollingLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Case', values: { colorway: 'walnut_emerald', widthSpan: 1.06, shelfTiers: 3, hasRollingLadder: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Archive', values: { colorway: 'mahogany_brass', widthSpan: 1.58, shelfTiers: 5, hasRollingLadder: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Reading Room', values: { colorway: 'obsidian_archive', widthSpan: 1.45, shelfTiers: 4, hasRollingLadder: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Emerald Scholar', values: { colorway: 'walnut_emerald', widthSpan: 1.19, shelfTiers: 5, hasRollingLadder: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['curator_reading_desk', 'brass_armillary_orrery', 'library_card_catalog', 'velvet_reading_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_emerald', 'obsidian_archive'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 1.06, 1.58, 1.32);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasRollingLadder = options.hasRollingLadder !== undefined ? Boolean(options.hasRollingLadder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasRollingLadder, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6E3B28', woodDark: '#472318', brass: '#D4A24C',
            bookA: '#9E2B3B', bookB: '#264A73', bookC: '#2D6348',
            parchment: '#EFE3C8', glass: '#9AD4E8', glow: '#FFAD42', velvet: '#7A1F2B'
        },
        walnut_emerald: {
            wood: '#7A5434', woodDark: '#4D331E', brass: '#C9A45C',
            bookA: '#1F5C4A', bookB: '#8C3B2B', bookC: '#334E6E',
            parchment: '#F3E9D2', glass: '#A2DCE8', glow: '#FFC266', velvet: '#1F5C4A'
        },
        obsidian_archive: {
            wood: '#333842', woodDark: '#20242B', brass: '#D9AE59',
            bookA: '#A63446', bookB: '#3A5E8C', bookC: '#496E52',
            parchment: '#E8DEC6', glass: '#8FD3F4', glow: '#FFB84D', velvet: '#2E3A59'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const cabW = widthSpan * S;
    const cabD = 0.44 * S;
    const upperW = cabW - 0.04 * S;
    const upperD = 0.36 * S;
    const footH = 0.055 * S;
    const plinthH = 0.075 * S;
    const baseBotY = footH + plinthH;
    const doorBayH = 0.42 * S;
    const drawerBandH = 0.13 * S;
    const ledgeH = 0.042 * S;
    const baseCabH = doorBayH + drawerBandH;
    const ledgeTopY = baseBotY + baseCabH + ledgeH;
    const tierH = 0.285 * S;
    const upperH = shelfTiers * tierH + 0.05 * S;
    const upperTopY = ledgeTopY + upperH;
    const crownH = 0.135 * S;
    const crownTopY = upperTopY + crownH;
    const sideWall = 0.048 * S;
    const ladderW = 0.25 * S;
    const bayLeftX = -cabW * 0.5 + 0.055 * S;
    const bayRightX = cabW * 0.5 - 0.335 * S;
    const cabBayW = bayRightX - bayLeftX;
    const cabBayCenterX = (bayLeftX + bayRightX) * 0.5;
    const cubbyLeftX = bayRightX + 0.032 * S;
    const cubbyRightX = cabW * 0.5 - 0.055 * S;
    const cubbyW = cubbyRightX - cubbyLeftX;
    const cubbyCenterX = (cubbyLeftX + cubbyRightX) * 0.5;
    const upperZ = -(cabD - upperD) * 0.5;

    const L = strictLayout({
        S, cabW, cabD, upperW, upperD, upperZ,
        footH, plinthH, baseBotY, doorBayH, drawerBandH, ledgeH, baseCabH, ledgeTopY,
        tierH, upperH, upperTopY, crownH, crownTopY, sideWall,
        ladderW, bayLeftX, bayRightX, cabBayW, cabBayCenterX,
        cubbyLeftX, cubbyRightX, cubbyW, cubbyCenterX,
        drawerStroke: 0.24 * S,
        shelfTiers,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_athenaeum_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_athenaeum_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_athenaeum_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBookA = makeMat('mat_athenaeum_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_athenaeum_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookC = makeMat('mat_athenaeum_book_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matVelvet = makeMat('mat_athenaeum_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_athenaeum_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.88, metalness: 0.0
    });
    const matGlass = makeMat('mat_athenaeum_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_athenaeum_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_athenaeum_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1F14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = Math.max(4, w * 0.014);
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9C7430';
        ctx.lineWidth = Math.max(2, w * 0.006);
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F2D28B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.fillText('ATHENAEUM ARCHIVE', w * 0.5, h * 0.40, w * 0.82);
        ctx.fillStyle = '#D4A857';
        ctx.font = `600 ${Math.round(h * 0.17)}px Georgia, serif`;
        ctx.fillText('FOLIO COLLECTION · SEC. IV', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_athenaeum_wood) matByName.mat_athenaeum_wood.color.set(p.wood);
        if (matByName.mat_athenaeum_wood_dark) matByName.mat_athenaeum_wood_dark.color.set(p.woodDark);
        if (matByName.mat_athenaeum_brass) matByName.mat_athenaeum_brass.color.set(p.brass);
        if (matByName.mat_athenaeum_book_a) matByName.mat_athenaeum_book_a.color.set(p.bookA);
        if (matByName.mat_athenaeum_book_b) matByName.mat_athenaeum_book_b.color.set(p.bookB);
        if (matByName.mat_athenaeum_book_c) matByName.mat_athenaeum_book_c.color.set(p.bookC);
        if (matByName.mat_athenaeum_velvet) matByName.mat_athenaeum_velvet.color.set(p.velvet);
        if (matByName.mat_athenaeum_glow) {
            matByName.mat_athenaeum_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_athenaeum_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_athenaeum_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Bun Feet & Stepped Base Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.036 * S, 0.018 * S],
        [0.038 * S, 0.038 * S], [0.028 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
    ], 12);
    const footRimGeo = makeLatheProfile([
        [0, 0], [0.027 * S, 0], [0.029 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.08 * S);
            const fz = sz * (L.cabD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`bookcase_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const footCap = makeMesh(`bookcase_foot_cap_${tag}`, footRimGeo, matBrass);
            footCap.position.set(fx, 0, fz);
            animGroup.add(foot, footCap);
        }
    }
    footGeo.dispose();
    footRimGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('bookcase_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.plinthH, L.cabD + 0.024 * S, 0.014 * S, 2, L.smooth)), matWoodDark));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const plinthTrim = makeMesh('bookcase_plinth_trim', makeRoundedBox(L.cabW + 0.032 * S, 0.016 * S, L.cabD + 0.032 * S, 0.005 * S, 1, 2.5), matBrass);
    plinthTrim.position.set(0, L.baseBotY - 0.004 * S, 0);
    animGroup.add(plinthTrim);

    // 2. Lower Credenza Base (Left Double-Door Recessed Bay + Upper Catalog Drawer + Right Scroll Cubby)
    const lowerCoreBack = makeMesh('bookcase_base_back', makeRoundedBox(L.cabW, L.baseCabH, 0.036 * S, 0.008 * S, 1, 2.5), matWoodDark);
    lowerCoreBack.position.set(0, L.baseBotY + L.baseCabH * 0.5, -L.cabD * 0.5 + 0.018 * S);
    animGroup.add(lowerCoreBack);

    const lowerBayCarcass = markNamedPart(makeMesh('bookcase_lower_cavity', makeRecessedPanel(L.cabBayW + 0.06 * S, L.doorBayH, L.cabD - 0.016 * S, 0.032 * S, L.cabD - 0.056 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    lowerBayCarcass.position.set(L.cabBayCenterX, L.baseBotY + L.doorBayH * 0.5, 0.008 * S);
    animGroup.add(lowerBayCarcass);

    const innerShelf = makeMesh('bookcase_lower_inner_shelf', makeRoundedBox(L.cabBayW - 0.02 * S, 0.022 * S, L.cabD - 0.11 * S, 0.005 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(L.cabBayCenterX, L.baseBotY + L.doorBayH * 0.48, -0.01 * S);
    animGroup.add(innerShelf);

    // Interior curated folio box & scrolls visible when doors open
    const archiveBox = makeMesh('bookcase_inner_archive_box', makeRoundedBox(0.20 * S, 0.11 * S, 0.24 * S, 0.008 * S, 2, 2.5), matBookB);
    archiveBox.position.set(L.cabBayCenterX - L.cabBayW * 0.22, L.baseBotY + 0.085 * S, -0.02 * S);
    const archiveBoxClasp = makeMesh('bookcase_inner_box_clasp', makeRoundedBox(0.055 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    archiveBoxClasp.position.set(L.cabBayCenterX - L.cabBayW * 0.22, L.baseBotY + 0.095 * S, 0.102 * S);
    const innerFolioStack = makeMesh('bookcase_inner_folio_stack', makeRoundedBox(0.18 * S, 0.075 * S, 0.22 * S, 0.006 * S, 1, 2.5), matBookA);
    innerFolioStack.position.set(L.cabBayCenterX + L.cabBayW * 0.16, L.baseBotY + L.doorBayH * 0.48 + 0.048 * S, -0.02 * S);
    animGroup.add(archiveBox, archiveBoxClasp, innerFolioStack);

    // Articulated Double Front Cabinet Doors (Swing outward toward +Z, zero ladder clip)
    const doorW = L.cabBayW * 0.5 - 0.008 * S;
    const doorH = L.doorBayH - 0.026 * S;
    const doorThick = 0.024 * S;
    const doorY = L.baseBotY + L.doorBayH * 0.5;
    const doorZ = L.cabD * 0.5 + 0.004 * S;
    const maxDoorOpenRad = openAmount * 1.38;

    const buildCabinetDoor = (sideTag, hingeX, dirToCenter, maxDegMin, maxDegMax, previewAngle) => {
        const pivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [hingeX, doorY, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [maxDegMin, maxDegMax] }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${sideTag}_offset`, { rot: [0, previewAngle, 0] });
        const cx = dirToCenter * (doorW * 0.5);
        const frame = markNamedPart(makeMesh(`bookcase_door_${sideTag}_frame`, makeRecessedPanel(doorW, doorH, doorThick, 0.036 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matWood));
        frame.position.set(cx, 0, doorThick * 0.5);
        const pane = makeMesh(`bookcase_door_${sideTag}_glass`, makeRoundedBox(doorW - 0.068 * S, doorH - 0.068 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        pane.position.set(cx, 0, doorThick * 0.46);
        const mullionV = makeMesh(`bookcase_door_${sideTag}_mullion_v`, makeRoundedBox(0.012 * S, doorH - 0.066 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        mullionV.position.set(cx, 0, doorThick * 0.62);
        const mullionH = makeMesh(`bookcase_door_${sideTag}_mullion_h`, makeRoundedBox(doorW - 0.066 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        mullionH.position.set(cx, 0, doorThick * 0.72);
        const pullX = dirToCenter * (doorW - 0.034 * S);
        const pullPlate = makeMesh(`bookcase_door_${sideTag}_pull`, makeRoundedBox(0.022 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
        pullPlate.position.set(pullX, 0.02 * S, doorThick + 0.008 * S);
        const hingeTop = makeMesh(`bookcase_door_${sideTag}_hinge_t`, makeRoundedBox(0.014 * S, 0.038 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        hingeTop.position.set(dirToCenter * 0.006 * S, doorH * 0.34, doorThick * 0.55);
        const hingeBot = makeMesh(`bookcase_door_${sideTag}_hinge_b`, makeRoundedBox(0.014 * S, 0.038 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        hingeBot.position.set(dirToCenter * 0.006 * S, -doorH * 0.34, doorThick * 0.55);
        off.add(frame, pane, mullionV, mullionH, pullPlate, hingeTop, hingeBot);
        return { pivot, off };
    };

    // Asset +X hinge (`door_l_pivot`) extends in -X and swings outward with +Y rotation; -X hinge (`door_r_pivot`) swings outward with -Y rotation
    buildCabinetDoor('l', L.bayRightX, -1, 0, 92, +maxDoorOpenRad);
    buildCabinetDoor('r', L.bayLeftX, +1, -92, 0, -maxDoorOpenRad);

    // Upper Catalog Drawer Band (Directly above double doors)
    const drawerBandY = L.baseBotY + L.doorBayH + L.drawerBandH * 0.5;
    const drawerHousing = makeMesh('bookcase_drawer_housing', makeRecessedPanel(L.cabBayW + 0.06 * S, L.drawerBandH, L.cabD - 0.016 * S, 0.022 * S, L.cabD - 0.06 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark);
    drawerHousing.position.set(L.cabBayCenterX, drawerBandY, 0.008 * S);
    animGroup.add(drawerHousing);

    const drawerW = L.cabBayW - 0.018 * S;
    const drawerH = L.drawerBandH - 0.022 * S;
    const drawerD = L.cabD - 0.075 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_catalog_pivot', animGroup, [L.cabBayCenterX, drawerBandY, L.cabD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_catalog_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bookcase_drawer_box', makeRecessedPanel(drawerW, drawerH, drawerD, 0.016 * S, drawerH * 0.76, 0.004 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -drawerD * 0.5);
    const drawerFront = makeMesh('bookcase_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.014 * S, drawerH + 0.008 * S, 0.022 * S, 0.006 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const indexCards = makeMesh('bookcase_drawer_cards', makeRoundedBox(drawerW - 0.055 * S, drawerH * 0.62, drawerD * 0.68, 0.004 * S, 1, 2.5), matParchment);
    indexCards.position.set(0, 0.006 * S, -drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, indexCards);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const labelFrame = makeMesh(`bookcase_drawer_label_${tag}`, makeRoundedBox(0.095 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        labelFrame.position.set(sx * drawerW * 0.24, 0, 0.026 * S);
        const cardInsert = makeMesh(`bookcase_drawer_card_${tag}`, makeRoundedBox(0.068 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.5), matParchment);
        cardInsert.position.set(sx * drawerW * 0.24, 0, 0.032 * S);
        drawerOff.add(labelFrame, cardInsert);
    }

    // Right-Side Recessed Scroll & Map Folio Cubby (Keeps right zone clear of door swing & behind rolling ladder)
    const cubbyMesh = markNamedPart(makeMesh('bookcase_scroll_cubby', makeRecessedPanel(L.cubbyW + 0.04 * S, L.baseCabH, L.cabD - 0.016 * S, 0.028 * S, L.cabD - 0.06 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    cubbyMesh.position.set(L.cubbyCenterX, L.baseBotY + L.baseCabH * 0.5, 0.008 * S);
    animGroup.add(cubbyMesh);

    const scrollGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.40 * S], [0, 0.40 * S]], 10);
    const scrollBandGeo = makeLatheProfile([[0, 0], [0.027 * S, 0], [0.027 * S, 0.024 * S], [0, 0.024 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const sxOff = (i - 1) * 0.056 * S;
        const szOff = (i === 1 ? 0.045 : -0.025) * S;
        const scr = makeMesh(`bookcase_scroll_${i + 1}`, scrollGeo, matParchment);
        scr.position.set(L.cubbyCenterX + sxOff, L.baseBotY + 0.032 * S, szOff);
        scr.rotation.set((rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.10);
        const sBand = makeMesh(`bookcase_scroll_band_${i + 1}`, scrollBandGeo, i === 1 ? matBookA : matBrass);
        sBand.position.copy(scr.position);
        sBand.position.y += 0.18 * S;
        sBand.rotation.copy(scr.rotation);
        animGroup.add(scr, sBand);
    }
    scrollGeo.dispose();
    scrollBandGeo.dispose();

    // Credenza Counter Ledge
    const ledgeMesh = markNamedPart(makeMesh('bookcase_credenza_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.ledgeH, L.cabD + 0.032 * S, 0.012 * S, 2, L.smooth)), matWood));
    ledgeMesh.position.set(0, L.ledgeTopY - L.ledgeH * 0.5, 0.006 * S);
    animGroup.add(ledgeMesh);

    // 3. Upper Bookcase Recessed Shell, Fluted Pilasters & Dynamic Shelf Tiers
    const upperShell = markNamedPart(makeMesh('bookcase_upper_shell', makeRecessedPanel(L.upperW, L.upperH, L.upperD, L.sideWall, L.upperD - 0.042 * S, 0.010 * S, { upAxis: '+z' }), matWood));
    upperShell.position.set(0, L.ledgeTopY + L.upperH * 0.5, L.upperZ);
    animGroup.add(upperShell);

    // Fluted Front Pilasters (Stepped proud in +Z to avoid coplanar overlap)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.upperW * 0.5 - L.sideWall * 0.45);
        const pz = L.upperZ + L.upperD * 0.5 + 0.012 * S;
        const pilaster = markNamedPart(makeMesh(`bookcase_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideWall * 1.12, L.upperH - 0.02 * S, 0.028 * S, 0.006 * S, 2, L.smooth)), matWoodDark));
        pilaster.position.set(px, L.ledgeTopY + L.upperH * 0.5, pz);
        const flute = makeMesh(`bookcase_pilaster_flute_${tag}`, makeRoundedBox(0.012 * S, L.upperH - 0.14 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        flute.position.set(px, L.ledgeTopY + L.upperH * 0.5, pz + 0.015 * S);
        const cap = makeMesh(`bookcase_pilaster_cap_${tag}`, makeRoundedBox(L.sideWall * 1.38, 0.044 * S, 0.042 * S, 0.007 * S, 2, 2.5), matBrass);
        cap.position.set(px, L.upperTopY - 0.028 * S, pz + 0.004 * S);
        animGroup.add(pilaster, flute, cap);
    }

    // Dynamic Shelves + Curated Leather-Bound Tomes & Museum Relics
    const innerSpanW = L.upperW - L.sideWall * 2 - 0.02 * S;
    const shelfD = L.upperD - 0.068 * S;
    const bookMats = [matBookA, matBookB, matBookC, matWoodDark];
    const shelfSocketPositions = [];

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfTopY = L.ledgeTopY + (t === 0 ? 0.025 * S : t * L.tierH + 0.025 * S);
        if (t > 0) {
            const shelf = markNamedPart(makeMesh(`bookcase_shelf_${t}`, makeRoundedBox(innerSpanW + 0.014 * S, 0.024 * S, shelfD, 0.006 * S, 1, 2.5), matWood));
            shelf.position.set(0, shelfTopY - 0.012 * S, L.upperZ + 0.012 * S);
            const shelfStrip = makeMesh(`bookcase_shelf_trim_${t}`, makeRoundedBox(innerSpanW, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.5), matBrass);
            shelfStrip.position.set(0, shelfTopY - 0.012 * S, L.upperZ + 0.012 * S + shelfD * 0.5 + 0.003 * S);
            animGroup.add(shelf, shelfStrip);
        }

        // Populate books across tier while reserving 1 focal display niche per bookcase
        const isRelicTier = t === Math.floor(L.shelfTiers * 0.5);
        const isVitrineTier = t === L.shelfTiers - 1;
        let cursorX = -innerSpanW * 0.5 + 0.032 * S;
        const maxCursorX = innerSpanW * 0.5 - 0.032 * S;
        let bookIdx = 0;

        while (cursorX < maxCursorX - 0.045 * S) {
            // Reserve asymmetric center-left focal relic niche on middle tier
            if (isRelicTier && cursorX > -0.16 * S && cursorX < 0.14 * S) {
                const riser = makeMesh('bookcase_relic_riser', makeRoundedBox(0.22 * S, 0.026 * S, 0.18 * S, 0.006 * S, 2, 2.5), matVelvet);
                riser.position.set(-0.01 * S, shelfTopY + 0.013 * S, L.upperZ + 0.02 * S);
                const orbBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.024 * S, 0.032 * S], [0.016 * S, 0.062 * S], [0, 0.062 * S]], 12);
                const orbBase = makeMesh('bookcase_armillary_stand', orbBaseGeo, matBrass);
                orbBase.position.set(-0.01 * S, shelfTopY + 0.024 * S, L.upperZ + 0.02 * S);
                orbBaseGeo.dispose();
                const ringA = makeMesh('bookcase_armillary_ring_a', new THREE.TorusGeometry(0.068 * S, 0.007 * S, 8, 18), matBrass);
                ringA.position.set(-0.01 * S, shelfTopY + 0.145 * S, L.upperZ + 0.02 * S);
                ringA.rotation.set(0.35, 0.42, 0.25);
                const ringB = makeMesh('bookcase_armillary_ring_b', new THREE.TorusGeometry(0.056 * S, 0.006 * S, 8, 16), matBrass);
                ringB.position.copy(ringA.position);
                ringB.rotation.set(-0.45, 0.85, -0.30);
                const coreSphere = makeMesh('bookcase_armillary_core', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
                coreSphere.position.copy(ringA.position);
                animGroup.add(riser, orbBase, ringA, ringB, coreSphere);
                shelfSocketPositions.push([-0.01 * S, shelfTopY + 0.026 * S, L.upperZ + 0.02 * S]);
                cursorX = 0.16 * S;
                continue;
            }

            // Reserve top-right glass specimen cloche on top tier
            if (isVitrineTier && cursorX > innerSpanW * 0.14 && cursorX < innerSpanW * 0.40) {
                const cx = innerSpanW * 0.27;
                const clocheBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.066 * S, 0.022 * S], [0, 0.022 * S]], 14);
                const clocheBase = makeMesh('bookcase_cloche_base', clocheBaseGeo, matWoodDark);
                clocheBase.position.set(cx, shelfTopY, L.upperZ + 0.02 * S);
                clocheBaseGeo.dispose();
                const clocheGlassGeo = makeLatheProfile([
                    [0.060 * S, 0.018 * S], [0.060 * S, 0.14 * S], [0.048 * S, 0.175 * S], [0.024 * S, 0.195 * S], [0, 0.20 * S]
                ], 14);
                const clocheGlass = makeMesh('bookcase_cloche_dome', clocheGlassGeo, matGlass, false);
                clocheGlass.position.set(cx, shelfTopY, L.upperZ + 0.02 * S);
                clocheGlassGeo.dispose();
                const relicCore = makeMesh('bookcase_cloche_relic', makeRoundedBox(0.046 * S, 0.095 * S, 0.046 * S, 0.012 * S, 2, 2.2), matBrass);
                relicCore.position.set(cx, shelfTopY + 0.068 * S, L.upperZ + 0.02 * S);
                relicCore.rotation.y = 0.45;
                animGroup.add(clocheBase, clocheGlass, relicCore);
                shelfSocketPositions.push([cx, shelfTopY + 0.022 * S, L.upperZ + 0.02 * S]);
                cursorX = innerSpanW * 0.41;
                continue;
            }

            // Horizontal book stack accent every few groups
            if (bookIdx === 3 && t % 2 === 0 && cursorX + 0.19 * S < maxCursorX) {
                const stackW = 0.165 * S;
                const stackX = cursorX + stackW * 0.5 + 0.01 * S;
                for (let k = 0; k < 3; k++) {
                    const bh = 0.032 * S;
                    const hb = makeMesh(`bookcase_hbook_${t}_${k}`, makeRoundedBox(stackW - k * 0.012 * S, bh, 0.18 * S, 0.005 * S, 1, 2.5), bookMats[(t + k) % 3]);
                    hb.position.set(stackX, shelfTopY + bh * 0.5 + k * (bh + 0.001 * S), L.upperZ + 0.025 * S);
                    hb.rotation.y = (rand() - 0.5) * 0.10;
                    animGroup.add(hb);
                }
                if (shelfSocketPositions.length < 3) {
                    shelfSocketPositions.push([stackX, shelfTopY + 0.098 * S, L.upperZ + 0.025 * S]);
                }
                cursorX += stackW + 0.028 * S;
                bookIdx++;
                continue;
            }

            // Clustered vertical leather-bound tomes
            const bw = (0.030 + rand() * 0.018) * S;
            const bh = (0.165 + rand() * 0.058) * S;
            const bd = (0.175 + rand() * 0.035) * S;
            const bx = cursorX + bw * 0.5;
            const bMat = bookMats[(t * 3 + bookIdx) % bookMats.length];
            const book = makeMesh(`bookcase_tome_${t}_${bookIdx}`, makeRoundedBox(bw, bh, bd, 0.004 * S, 1, 2.5), bMat);
            book.position.set(bx, shelfTopY + bh * 0.5, L.upperZ + 0.035 * S + (rand() - 0.5) * 0.016 * S);
            book.rotation.z = (rand() - 0.5) * 0.05;
            animGroup.add(book);

            if (bookIdx % 2 === 0) {
                const spineBand = makeMesh(`bookcase_tome_band_${t}_${bookIdx}`, makeRoundedBox(bw + 0.003 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.5), matBrass);
                spineBand.position.set(bx, shelfTopY + bh * 0.72, book.position.z + bd * 0.5 + 0.002 * S);
                spineBand.rotation.z = book.rotation.z;
                animGroup.add(spineBand);
            }

            cursorX += bw + 0.005 * S;
            bookIdx++;
        }
    }

    // 4. Stepped Pediment Cornice, Classical Finial, 512px Catalog Plaque & Twin Reading Sconces
    const crownFrieze = markNamedPart(makeMesh('bookcase_crown_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.05 * S, 0.078 * S, L.upperD + 0.055 * S, 0.010 * S, 2, L.smooth)), matWoodDark));
    crownFrieze.position.set(0, L.upperTopY + 0.039 * S, L.upperZ + 0.012 * S);
    const crownCap = markNamedPart(makeMesh('bookcase_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.11 * S, 0.057 * S, L.upperD + 0.105 * S, 0.014 * S, 2, L.smooth)), matWood));
    crownCap.position.set(0, L.upperTopY + 0.078 * S + 0.0285 * S, L.upperZ + 0.020 * S);
    const crownBrassBand = makeMesh('bookcase_crown_brass_band', makeRoundedBox(L.upperW + 0.068 * S, 0.014 * S, L.upperD + 0.072 * S, 0.004 * S, 1, 2.5), matBrass);
    crownBrassBand.position.set(0, L.upperTopY + 0.078 * S, L.upperZ + 0.015 * S);
    animGroup.add(crownFrieze, crownCap, crownBrassBand);

    // Classical Curved Pediment Crest + Brass Finial
    const pedW = Math.min(0.46 * S, L.upperW * 0.42);
    const pedPts = [
        [-pedW * 0.5, 0], [pedW * 0.5, 0],
        [pedW * 0.42, 0.045 * S], [pedW * 0.18, 0.092 * S],
        [0, 0.112 * S], [-pedW * 0.18, 0.092 * S], [-pedW * 0.42, 0.045 * S]
    ];
    const pediment = markNamedPart(makeMesh('bookcase_pediment_crest', makeBeveledExtrude(pedPts, 0.048 * S, 0.008 * S, { cornerRadius: 0.012 * S }), matWoodDark));
    pediment.position.set(0, L.crownTopY - 0.008 * S, L.upperZ + L.upperD * 0.5 + 0.018 * S);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.014 * S, 0.024 * S], [0.028 * S, 0.056 * S],
        [0.014 * S, 0.088 * S], [0.005 * S, 0.112 * S], [0, 0.116 * S]
    ], 12);
    const finial = makeMesh('bookcase_pediment_finial', finialGeo, matBrass);
    finial.position.set(0, L.crownTopY + 0.098 * S, L.upperZ + L.upperD * 0.5 + 0.018 * S);
    finialGeo.dispose();
    animGroup.add(pediment, finial);

    // Front Brass Plaque mounted strictly IN FRONT of cornice frieze via mountOnBounds + mountSurfaceDecal
    const plaqueW = Math.min(0.38 * S, L.upperW * 0.34);
    const plaqueH = 0.068 * S;
    const plaqueFrame = markNamedPart(makeMesh('bookcase_catalog_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bookcase_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Twin Brass Library Reading Sconces
    const shadeGeo = makeLatheProfile([
        [0, 0.068 * S], [0.022 * S, 0.068 * S], [0.062 * S, 0.004 * S],
        [0.054 * S, 0], [0.018 * S, 0.060 * S], [0, 0.060 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.upperW * 0.32);
        const sy = L.upperTopY + 0.038 * S;
        const sz = L.upperZ + L.upperD * 0.5 + 0.036 * S;
        const mountPlate = makeMesh(`bookcase_sconce_plate_${tag}`, makeRoundedBox(0.048 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
        mountPlate.position.set(sx, sy, sz);
        const armGeo = makeTaperedTube([
            [sx, sy, sz], [sx, sy + 0.035 * S, sz + 0.095 * S], [sx, sy - 0.006 * S, sz + 0.165 * S]
        ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 8);
        const arm = makeMesh(`bookcase_sconce_arm_${tag}`, armGeo, matBrass);
        const shade = markNamedPart(makeMesh(`bookcase_sconce_shade_${tag}`, shadeGeo, matBrass));
        shade.position.set(sx, sy - 0.052 * S, sz + 0.172 * S);
        shade.rotation.x = 0.24;
        const bulb = makeMesh(`bookcase_sconce_bulb_${tag}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        bulb.position.set(sx, sy - 0.034 * S, sz + 0.166 * S);
        animGroup.add(mountPlate, arm, shade, bulb);
    }
    shadeGeo.dispose();

    // 5. Rear Back-3/4 Craftsmanship Paneling & Brass Corner Brackets
    const rearPanel = markNamedPart(makeMesh('bookcase_rear_wainscot', makeRecessedPanel(L.upperW - 0.04 * S, L.upperH + L.baseCabH - 0.06 * S, 0.024 * S, 0.055 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark));
    rearPanel.position.set(0, L.baseBotY + (L.upperH + L.baseCabH) * 0.5, -L.cabD * 0.5 - 0.004 * S);
    const rearStiffener = makeMesh('bookcase_rear_rail', makeRoundedBox(L.upperW - 0.08 * S, 0.045 * S, 0.022 * S, 0.005 * S, 1, 2.5), matWood);
    rearStiffener.position.set(0, L.ledgeTopY, -L.cabD * 0.5 - 0.012 * S);
    animGroup.add(rearPanel, rearStiffener);
    for (const sx of [-1, 1]) {
        for (const sy of [L.baseBotY + 0.08 * S, L.upperTopY - 0.08 * S]) {
            const brk = makeMesh(`bookcase_rear_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 1 ? 't' : 'b'}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
            brk.position.set(sx * (L.upperW * 0.5 - 0.05 * S), sy, -L.cabD * 0.5 - 0.012 * S);
            animGroup.add(brk);
        }
    }

    // 6. Brass Rolling Rail & Optional Angled Library Ladder (Positioned cleanly in right cubby zone)
    const railY = L.upperTopY - 0.065 * S;
    const railZ = L.upperZ + L.upperD * 0.5 + 0.052 * S;
    makeStrutBetween('bookcase_ladder_rail', [-L.upperW * 0.47, railY, railZ], [L.upperW * 0.47, railY, railZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    for (const bx of [-L.upperW * 0.44, 0, L.upperW * 0.44]) {
        makeStrutBetween(`bookcase_rail_bracket_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, [bx, railY, L.upperZ + L.upperD * 0.5 - 0.01 * S], [bx, railY, railZ], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }

    let ladderGroup = null;
    if (hasRollingLadder) {
        const ladderX = L.cubbyCenterX;
        const topZ = railZ + 0.008 * S;
        const botZ = L.cabD * 0.5 + 0.24 * S;
        const botY = 0.012 * S;
        ladderGroup = makeGroup('bookcase_rolling_ladder');
        animGroup.add(ladderGroup);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = ladderX + sgn * (L.ladderW * 0.5);
            makeStrutBetween(`bookcase_ladder_stile_${tag}`, [rx, botY, botZ], [rx, railY + 0.03 * S, topZ], 0.016 * S, matWoodDark, { parent: ladderGroup, embed: 0.006 * S });
            const hook = makeMesh(`bookcase_ladder_hook_${tag}`, new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 12, Math.PI * 1.35), matBrass);
            hook.position.set(rx, railY + 0.008 * S, railZ);
            hook.rotation.y = Math.PI * 0.5;
            const shoe = makeMesh(`bookcase_ladder_shoe_${tag}`, makeRoundedBox(0.034 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.5), matBrass);
            shoe.position.set(rx, botY, botZ);
            ladderGroup.add(hook, shoe);
        }

        const rungCount = L.shelfTiers + 2;
        for (let r = 0; r < rungCount; r++) {
            const u = (r + 0.65) / (rungCount + 0.3);
            const ry = botY + (railY - botY) * u;
            const rz = botZ + (topZ - botZ) * u;
            const rung = makeMesh(`bookcase_ladder_rung_${r + 1}`, makeRoundedBox(L.ladderW - 0.008 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5), matWood);
            rung.position.set(ladderX, ry, rz);
            ladderGroup.add(rung);
        }
    }

    // 7. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [L.cabBayCenterX, L.ledgeTopY, L.cabD * 0.5 - 0.055 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.cabBayCenterX, L.baseBotY + 0.04 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, L.upperZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    for (let i = 0; i < Math.min(3, shelfSocketPositions.length); i++) {
        addSocket(`slot_${i + 1}`, animGroup, shelfSocketPositions[i], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    }

    addAutoCollider([plinthMesh, lowerBayCarcass, upperShell, crownCap], { name: 'col_bookcase_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (ladderGroup) {
        addAutoCollider(ladderGroup, { name: 'col_bookcase_ladder', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}