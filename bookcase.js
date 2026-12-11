// Asset: bookcase | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'bookcase',
    name: 'Artisan Library Bookcase',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_doors', 'openable_drawer', 'shelf_display'],
    sceneTags: ['bookcase', 'bookshelf', 'furniture', 'interior', 'library', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'mahogany_emerald'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.10 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasReadingLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Library Hero',
            values: { colorway: 'walnut_brass', widthSpan: 1.05, shelfTiers: 3, hasReadingLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Shelf',
            values: { colorway: 'nordic_oak', widthSpan: 0.85, shelfTiers: 2, hasReadingLight: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Archive Open',
            values: { colorway: 'mahogany_emerald', widthSpan: 1.35, shelfTiers: 4, hasReadingLight: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Study Lamp',
            values: { colorway: 'walnut_brass', widthSpan: 1.15, shelfTiers: 3, hasReadingLight: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low Wide Credenza Shelf',
            values: { colorway: 'nordic_oak', widthSpan: 1.25, shelfTiers: 2, hasReadingLight: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['reading_armchair', 'artisan_study_desk', 'brass_floor_lamp', 'library_rolling_ladder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'mahogany_emerald'], 'walnut_brass');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.35, 1.05);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasReadingLight = options.hasReadingLight !== undefined ? Boolean(options.hasReadingLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasReadingLight, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#855630', woodDark: '#5B391E', brass: '#D4A24C',
            bookA: '#B83A4B', bookB: '#2E66B8', bookC: '#387A52', ceramic: '#E8DFCF', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA87A', woodDark: '#9A744B', brass: '#B8C4D0',
            bookA: '#D1604D', bookB: '#3A7CA5', bookC: '#588B68', ceramic: '#F2EFE9', glow: '#FFF0A8'
        },
        mahogany_emerald: {
            wood: '#6B2F24', woodDark: '#471E17', brass: '#DEB156',
            bookA: '#2D6B4F', bookB: '#8C3240', bookC: '#34527A', ceramic: '#DCE8E2', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.45) : 2.45;

    const legH = 0.115 * S;
    const plinthH = 0.055 * S;
    const lowerCabH = 0.48 * S;
    const midRailH = 0.026 * S;
    const drawerBandH = 0.145 * S;
    const upperDividerH = 0.030 * S;
    const tierH = 0.295 * S;
    const upperBayH = shelfTiers * tierH;
    const crownFriezeH = 0.052 * S;
    const crownCapH = 0.036 * S;

    const plinthBotY = legH - 0.015 * S;
    const plinthTopY = plinthBotY + plinthH;
    const lowerCabTopY = plinthTopY + lowerCabH;
    const midRailTopY = lowerCabTopY + midRailH;
    const drawerTopY = midRailTopY + drawerBandH;
    const upperDividerTopY = drawerTopY + upperDividerH;
    const upperBayTopY = upperDividerTopY + upperBayH;
    const crownFriezeTopY = upperBayTopY + crownFriezeH;
    const totalH = crownFriezeTopY + crownCapH;

    const L = strictLayout({
        S,
        caseW: widthSpan * S,
        caseD: 0.42 * S,
        wallT: 0.034 * S,
        backT: 0.024 * S,
        shelfT: 0.026 * S,
        legH,
        plinthH,
        plinthBotY,
        plinthTopY,
        lowerCabH,
        lowerCabTopY,
        midRailH,
        midRailTopY,
        drawerBandH,
        drawerTopY,
        upperDividerH,
        upperDividerTopY,
        tierH,
        upperBayH,
        upperBayTopY,
        crownFriezeH,
        crownFriezeTopY,
        crownCapH,
        totalH,
        innerW: widthSpan * S - 0.068 * S,
        drawerW: widthSpan * S - 0.092 * S,
        drawerH: 0.118 * S,
        drawerD: 0.33 * S,
        drawerStroke: 0.24 * S,
        doorW: (widthSpan * S - 0.088 * S) * 0.5,
        doorH: lowerCabH - 0.022 * S,
        doorT: 0.024 * S,
        shelfTiers,
        hasReadingLight
    });

    const matWood = makeMat('mat_bookcase_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bookcase_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bookcase_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F3EAD8', roughness: 0.88, metalness: 0.01
    });
    const matCeramic = makeMat('mat_bookcase_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matGlow = makeMat('mat_bookcase_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bookcase_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C275';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(h * 0.10, h * 0.10, w - h * 0.20, h - h * 0.20);
        ctx.fillStyle = '#F7DF9E';
        ctx.font = `700 ${Math.round(h * 0.44)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX LIBRIS', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.42, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_bookcase_wood) matByName.mat_bookcase_wood.color.set(p.wood);
        if (matByName.mat_bookcase_wood_dark) matByName.mat_bookcase_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bookcase_brass) matByName.mat_bookcase_brass.color.set(p.brass);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_bookcase_ceramic) matByName.mat_bookcase_ceramic.color.set(p.ceramic);
        if (matByName.mat_bookcase_glow) {
            matByName.mat_bookcase_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_bookcase_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_bookcase_glow, p.glow, 1.55);
        }
    });

    // ---- 1. Turned Feet, Ferrules & Base Plinth ----
    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.026 * S, 0.032 * S], [0.036 * S, 0.068 * S],
        [0.029 * S, 0.095 * S], [0.034 * S, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.caseW * 0.5 - 0.065 * S);
            const lz = sz * (L.caseD * 0.5 - 0.065 * S);
            const leg = markNamedPart(makeMesh(`bookcase_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`bookcase_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'bookcase_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.044 * S, L.plinthH, L.caseD + 0.032 * S, 0.012 * S, 2, smoothVal)),
        matWoodDark
    ));
    plinth.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const frontApron = makeMesh(
        'bookcase_front_apron',
        makeRoundedBox(L.caseW - 0.14 * S, 0.042 * S, 0.026 * S, 0.008 * S, 1, 2.5),
        matWoodDark
    );
    frontApron.position.set(0, L.plinthBotY - 0.012 * S, L.caseD * 0.5 - 0.065 * S);
    animGroup.add(frontApron);

    // ---- 2. Lower Recessed Cabinet Bay & Articulated Double Doors ----
    const lowerBay = markNamedPart(makeMesh(
        'bookcase_lower_cabinet',
        makeRecessedPanel(L.caseW, L.lowerCabH, L.caseD, L.wallT, L.caseD - L.backT - 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerBay.position.set(0, L.plinthTopY + L.lowerCabH * 0.5, 0);
    animGroup.add(lowerBay);

    const innerCabShelf = makeMesh(
        'bookcase_lower_inner_shelf',
        makeRoundedBox(L.innerW - 0.008 * S, 0.022 * S, L.caseD - L.backT - 0.055 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    innerCabShelf.position.set(0, L.plinthTopY + L.lowerCabH * 0.5, -0.018 * S);
    animGroup.add(innerCabShelf);

    // Stored folio stack inside lower cabinet so open doors reveal authentic depth
    for (let i = 0; i < 3; i++) {
        const boxW = (0.22 - i * 0.018) * S;
        const boxH = 0.038 * S;
        const boxD = (0.24 - i * 0.012) * S;
        const folioMat = i === 0 ? matBookB : (i === 1 ? matBookA : matWoodDark);
        const folio = makeMesh(`bookcase_cabinet_folio_${i + 1}`, makeRoundedBox(boxW, boxH, boxD, 0.006 * S, 1, 2.5), folioMat);
        folio.position.set(-L.innerW * 0.20, L.plinthTopY + L.wallT + boxH * 0.5 + i * (boxH - 0.002 * S), -0.02 * S);
        folio.rotation.y = (i - 1) * 0.06;
        animGroup.add(folio);
    }

    const knobGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.006 * S, 0.012 * S], [0.015 * S, 0.020 * S],
        [0.013 * S, 0.028 * S], [0, 0.029 * S]
    ], 10);
    const doorCenterY = L.plinthTopY + L.lowerCabH * 0.5;
    const doorFrontZ = L.caseD * 0.5 + 0.006 * S;
    const doorOpenRad = openAmount * 1.55;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.caseW * 0.5 - L.wallT - 0.004 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(
            `door_${side}_pivot`,
            animGroup,
            [hingeX, doorCenterY, doorFrontZ],
            {
                role: 'cabinet_door',
                kind: 'rigid_pivot',
                axes: ['y'],
                limitsDeg: side === 'l' ? { y: [0, 105] } : { y: [-105, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * doorOpenRad, 0]
        });

        const doorPanel = markNamedPart(makeMesh(
            `bookcase_door_${side}_panel`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.038 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' })),
            matWood
        ));
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, L.doorT * 0.5);

        const doorKnob = makeMesh(`bookcase_door_${side}_knob`, knobGeo, matBrass);
        doorKnob.rotation.x = Math.PI * 0.5;
        doorKnob.position.set(-sgn * (L.doorW - 0.045 * S), 0.03 * S, L.doorT - 0.002 * S);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hinge = makeMesh(
                `bookcase_door_${side}_hinge_${hy > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.014 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5),
                matBrass
            );
            hinge.position.set(-sgn * 0.004 * S, hy, L.doorT * 0.5);
            doorOff.add(hinge);
        }
        doorOff.add(doorPanel, doorKnob);
    }
    knobGeo.dispose();

    // ---- 3. Mid Divider Rail & Sliding Drawer Band ----
    const midRail = makeMesh(
        'bookcase_mid_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.022 * S, L.midRailH, L.caseD + 0.018 * S, 0.008 * S, 2, smoothVal)),
        matWoodDark
    );
    midRail.position.set(0, L.lowerCabTopY + L.midRailH * 0.5, 0);
    animGroup.add(midRail);

    const drawerHousing = markNamedPart(makeMesh(
        'bookcase_drawer_housing',
        makeRecessedPanel(L.caseW, L.drawerBandH, L.caseD, L.wallT, L.caseD - L.backT - 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerHousing.position.set(0, L.midRailTopY + L.drawerBandH * 0.5, 0);
    animGroup.add(drawerHousing);

    const drawerY = L.midRailTopY + L.drawerBandH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot',
        animGroup,
        [0, drawerY, L.caseD * 0.5 - 0.012 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });

    const drawerBox = markNamedPart(makeMesh(
        'bookcase_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFace = makeMesh(
        'bookcase_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, smoothVal)),
        matWood
    );
    drawerFace.position.set(0, 0, 0.012 * S);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(
            `bookcase_drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        pull.position.set(sgn * (L.drawerW * 0.26), 0, 0.028 * S);
        drawerOff.add(pull);
    }

    const notebook = makeMesh(
        'bookcase_drawer_notebook',
        makeRoundedBox(0.18 * S, 0.022 * S, 0.22 * S, 0.005 * S, 1, 2.5),
        matBookC
    );
    notebook.position.set(L.drawerW * 0.14, -L.drawerH * 0.28, -L.drawerD * 0.48);
    notebook.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFace, notebook);

    // ---- 4. Upper Shelf Case, Shelves & Curated Library Books ----
    const upperDivider = makeMesh(
        'bookcase_upper_divider',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.024 * S, L.upperDividerH, L.caseD + 0.020 * S, 0.008 * S, 2, smoothVal)),
        matWoodDark
    );
    upperDivider.position.set(0, L.drawerTopY + L.upperDividerH * 0.5, 0);
    animGroup.add(upperDivider);

    const upperCaseD = L.caseD - 0.024 * S;
    const upperCaseZ = -0.012 * S;
    const upperBay = markNamedPart(makeMesh(
        'bookcase_upper_shell',
        makeRecessedPanel(L.caseW - 0.012 * S, L.upperBayH, upperCaseD, L.wallT, upperCaseD - L.backT - 0.014 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    upperBay.position.set(0, L.upperDividerTopY + L.upperBayH * 0.5, upperCaseZ);
    animGroup.add(upperBay);

    const bookMats = [matBookA, matBookB, matBookC, matWoodDark];
    const innerShelfW = L.innerW - 0.014 * S;
    const innerShelfD = upperCaseD - L.backT - 0.036 * S;
    const shelfCenterZ = upperCaseZ + L.backT * 0.5 + 0.004 * S;

    for (let t = 0; t < shelfTiers; t++) {
        const tierBotY = L.upperDividerTopY + t * L.tierH;
        const shelfTopY = t === 0 ? tierBotY + L.wallT * 0.92 : tierBotY + L.shelfT * 0.5;

        if (t > 0) {
            const plank = markNamedPart(makeMesh(
                `bookcase_shelf_plank_${t}`,
                bakeConvexEdgeHighlight(makeRoundedBox(innerShelfW, L.shelfT, innerShelfD, 0.006 * S, 1, 2.5)),
                matWood
            ));
            plank.position.set(0, tierBotY, shelfCenterZ);
            animGroup.add(plank);
        }

        // Populate each shelf tier with natural vertical book clusters + leaning book + accent prop
        const isEven = t % 2 === 0;
        const leftCount = Math.max(4, Math.floor((innerShelfW * 0.52) / (0.044 * S)));
        let curX = -innerShelfW * 0.46;

        for (let b = 0; b < leftCount; b++) {
            const bw = (0.030 + rand() * 0.012) * S;
            const bh = (0.165 + rand() * 0.055) * S;
            const bd = (0.185 + rand() * 0.035) * S;
            if (curX + bw > innerShelfW * 0.14) break;
            const bMat = bookMats[(t * 3 + b) % bookMats.length];
            const book = makeMesh(`book_t${t + 1}_${b + 1}`, makeRoundedBox(bw, bh, bd, 0.004 * S, 1, 2.5), bMat);
            const microTilt = (rand() - 0.5) * 0.04;
            book.position.set(curX + bw * 0.5, shelfTopY + bh * 0.5 - 0.004 * S, shelfCenterZ - 0.015 * S + (rand() - 0.5) * 0.018 * S);
            book.rotation.set(0, (rand() - 0.5) * 0.05, microTilt);
            animGroup.add(book);
            curX += bw + 0.004 * S;
        }

        // Brass L-shaped bookend
        const bookend = makeMesh(
            `bookcase_bookend_t${t + 1}`,
            makeRoundedBox(0.012 * S, 0.125 * S, 0.11 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        bookend.position.set(curX + 0.010 * S, shelfTopY + 0.060 * S, shelfCenterZ - 0.01 * S);
        animGroup.add(bookend);

        // Right-side storytelling accent per tier (horizontal stack, ceramic vase, or brass globe)
        const rightX = innerShelfW * 0.30;
        if (isEven) {
            for (let s = 0; s < 2; s++) {
                const sb = makeMesh(
                    `book_stack_t${t + 1}_${s + 1}`,
                    makeRoundedBox((0.175 - s * 0.02) * S, 0.032 * S, (0.195 - s * 0.015) * S, 0.005 * S, 1, 2.5),
                    s === 0 ? matPages : bookMats[(t + 1) % bookMats.length]
                );
                sb.position.set(rightX, shelfTopY + 0.014 * S + s * 0.030 * S, shelfCenterZ);
                sb.rotation.y = (s === 0 ? 0.08 : -0.10);
                animGroup.add(sb);
            }
            const vaseGeo = makeLatheProfile([
                [0, 0], [0.034 * S, 0], [0.052 * S, 0.045 * S], [0.044 * S, 0.095 * S],
                [0.024 * S, 0.122 * S], [0.030 * S, 0.138 * S], [0, 0.138 * S]
            ], 12);
            const vase = makeMesh(`bookcase_vase_t${t + 1}`, vaseGeo, matCeramic);
            vase.position.set(rightX, shelfTopY + 0.058 * S, shelfCenterZ);
            animGroup.add(vase);
            vaseGeo.dispose();
        } else {
            const standGeo = makeLatheProfile([
                [0, 0], [0.042 * S, 0], [0.014 * S, 0.028 * S], [0.012 * S, 0.055 * S], [0, 0.055 * S]
            ], 10);
            const stand = makeMesh(`bookcase_globe_stand_t${t + 1}`, standGeo, matBrass);
            stand.position.set(rightX, shelfTopY - 0.002 * S, shelfCenterZ);
            const rGlobe = 0.062 * S;
            const globe = makeMesh(`bookcase_globe_t${t + 1}`, new THREE.SphereGeometry(rGlobe, 12, 10), matBookB);
            globe.position.set(rightX, shelfTopY + 0.055 * S + rGlobe * 0.90, shelfCenterZ);
            const ring = makeMesh(`bookcase_globe_ring_t${t + 1}`, new THREE.TorusGeometry(rGlobe * 1.14, 0.007 * S, 6, 16), matBrass);
            ring.position.copy(globe.position);
            ring.rotation.set(0.25, 0.4, 0.35);
            animGroup.add(stand, globe, ring);
            standGeo.dispose();
        }
    }

    // ---- 5. Stepped Crown Cornice, Front Brass Plaque & Optional Reading Light ----
    const crownFrieze = markNamedPart(makeMesh(
        'bookcase_crown_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.018 * S, L.crownFriezeH, upperCaseD + 0.024 * S, 0.008 * S, 2, smoothVal)),
        matWoodDark
    ));
    crownFrieze.position.set(0, L.upperBayTopY + L.crownFriezeH * 0.5, upperCaseZ + 0.004 * S);

    const crownCap = markNamedPart(makeMesh(
        'bookcase_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.068 * S, L.crownCapH, upperCaseD + 0.064 * S, 0.010 * S, 2, smoothVal)),
        matWood
    ));
    crownCap.position.set(0, L.crownFriezeTopY + L.crownCapH * 0.5, upperCaseZ + 0.012 * S);
    animGroup.add(crownFrieze, crownCap);

    const plaqueW = 0.22 * S;
    const plaqueH = 0.036 * S;
    const plaqueFrame = makeMesh(
        'bookcase_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.003 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bookcase_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.76], {
        face: '+z', surfaceOffset: 0.0045
    });

    if (hasReadingLight) {
        const finialGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.014 * S, 0.022 * S], [0.024 * S, 0.048 * S],
            [0.008 * S, 0.072 * S], [0, 0.078 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`bookcase_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sgn * (L.caseW * 0.5 - 0.02 * S), L.totalH - 0.006 * S, upperCaseZ + upperCaseD * 0.5 - 0.01 * S);
            animGroup.add(fin);
        }
        finialGeo.dispose();

        const lightGroup = makeGroup('bookcase_reading_light');
        const lampBaseZ = upperCaseZ + upperCaseD * 0.25;
        const lampBase = makeMesh('bookcase_lamp_base', makeRoundedBox(0.11 * S, 0.022 * S, 0.08 * S, 0.006 * S, 1, 2.5), matBrass);
        lampBase.position.set(0, L.totalH + 0.008 * S, lampBaseZ);
        lightGroup.add(lampBase);

        const armMidZ = upperCaseZ + upperCaseD * 0.5 + 0.09 * S;
        const armTipZ = upperCaseZ + upperCaseD * 0.5 + 0.17 * S;
        makeStrutBetween('bookcase_lamp_arm_a', [0, L.totalH + 0.012 * S, lampBaseZ], [0, L.totalH + 0.11 * S, armMidZ], 0.009 * S, matBrass, { parent: lightGroup });
        makeStrutBetween('bookcase_lamp_arm_b', [0, L.totalH + 0.11 * S, armMidZ], [0, L.totalH + 0.075 * S, armTipZ], 0.008 * S, matBrass, { parent: lightGroup });

        const lampShade = markNamedPart(makeMesh(
            'bookcase_lamp_shade',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.042 * S, 0.068 * S, 0.012 * S, 2, 2.4)),
            matBrass
        ));
        lampShade.position.set(0, L.totalH + 0.068 * S, armTipZ + 0.012 * S);
        lampShade.rotation.x = 0.28;

        const lampBulb = makeMesh(
            'bookcase_lamp_bulb',
            makeRoundedBox(0.22 * S, 0.018 * S, 0.026 * S, 0.007 * S, 1, 2.4),
            matGlow,
            false
        );
        lampBulb.position.set(0, L.totalH + 0.052 * S, armTipZ + 0.010 * S);
        lampBulb.rotation.x = 0.28;
        lightGroup.add(lampShade, lampBulb);
        animGroup.add(lightGroup);
    }

    // ---- 6. Back 3/4 Polish (Recessed Rear Wainscoting & Brass Wall Brackets) ----
    const rearWainscotZ = -L.caseD * 0.5 - 0.006 * S;
    const rearPanelW = L.caseW * 0.43;
    const rearPanelH = (L.upperBayTopY - L.plinthTopY) * 0.88;
    const rearCenterY = L.plinthTopY + (L.upperBayTopY - L.plinthTopY) * 0.5;
    for (const sgn of [-1, 1]) {
        const rearPanel = makeMesh(
            `bookcase_rear_wainscot_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(rearPanelW, rearPanelH, 0.018 * S, 0.032 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
            matWoodDark
        );
        rearPanel.position.set(sgn * (L.caseW * 0.24), rearCenterY, rearWainscotZ);
        animGroup.add(rearPanel);

        const wallBracket = makeMesh(
            `bookcase_rear_bracket_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.038 * S, 0.065 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        wallBracket.position.set(sgn * (L.caseW * 0.36), L.upperBayTopY - 0.06 * S, rearWainscotZ - 0.008 * S);
        animGroup.add(wallBracket);
    }
    const rearSpine = makeMesh(
        'bookcase_rear_spine',
        makeRoundedBox(0.042 * S, rearPanelH + 0.04 * S, 0.020 * S, 0.005 * S, 1, 2.5),
        matWood
    );
    rearSpine.position.set(0, rearCenterY, rearWainscotZ - 0.002 * S);
    animGroup.add(rearSpine);

    // ---- 7. Sockets & Analytical Collider ----
    addSocket('top_stack', animGroup, [0, L.totalH, upperCaseZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.upperDividerTopY + L.wallT, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_2', animGroup, [0, L.upperDividerTopY + L.tierH + L.shelfT * 0.5, shelfCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_bookcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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