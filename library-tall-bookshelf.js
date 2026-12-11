// Asset: library_tall_bookshelf | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Breakfront tall library bookcase with dual archive drawers, sculpted book rows, brass sconces & rolling ladder.

export const meta = {
    id: 'library_tall_bookshelf',
    name: 'Library Tall Bookshelf',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.95,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['book_storage', 'openable_drawer', 'shelf_display', 'reading_light'],
    sceneTags: ['library', 'bookshelf', 'bookcase', 'furniture', 'campus', 'wood', 'books', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'mahogany_brass',
            options: ['mahogany_brass', 'oak_sage', 'ebony_gilt']
        },
        widthSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.00, max: 1.56, step: 0.08 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLadder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mahogany Grand Bookcase',
            values: { colorway: 'mahogany_brass', widthSpan: 1.28, shelfTiers: 4, hasLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reading Alcove',
            values: { colorway: 'oak_sage', widthSpan: 1.00, shelfTiers: 3, hasLadder: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Archive Tower Open',
            values: { colorway: 'ebony_gilt', widthSpan: 1.56, shelfTiers: 5, hasLadder: true, openAmount: 0.8, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Late Night Study',
            values: { colorway: 'mahogany_brass', widthSpan: 1.36, shelfTiers: 4, hasLadder: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Oak Study Case',
            values: { colorway: 'oak_sage', widthSpan: 1.44, shelfTiers: 4, hasLadder: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'library_reading_table',
        'wooden_study_chair',
        'brass_banker_lamp',
        'rolling_book_cart'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_sage', 'ebony_gilt'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 1.00, 1.56, 1.28);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasLadder = options.hasLadder !== undefined ? Boolean(options.hasLadder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasLadder, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#7A4329',
            woodDark: '#4F2A1A',
            brass: '#D4A24C',
            iron: '#363C45',
            bookA: '#9E323C',
            bookB: '#2E6347',
            bookC: '#2C4D7A',
            bookD: '#B8843B',
            paper: '#EFE3C8',
            glow: '#FFAE42'
        },
        oak_sage: {
            wood: '#B38554',
            woodDark: '#7C5A37',
            brass: '#C9A45C',
            iron: '#424952',
            bookA: '#4C7A63',
            bookB: '#B85A42',
            bookC: '#3F5D7D',
            bookD: '#C69D4F',
            paper: '#F4ECDA',
            glow: '#FFD27A'
        },
        ebony_gilt: {
            wood: '#3E393A',
            woodDark: '#262326',
            brass: '#E0B252',
            iron: '#22262E',
            bookA: '#8E2A38',
            bookB: '#2E4C6E',
            bookC: '#495E44',
            bookD: '#A87634',
            paper: '#E8DEC6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const plinthH = 0.095 * S;
    const lowerH = 0.52 * S;
    const ledgeH = 0.048 * S;
    const tierH = 0.285 * S;
    const upperH = shelfTiers * tierH + 0.05 * S;
    const crownH = 0.115 * S;
    const caseW = widthSpan * S;
    const caseD = 0.44 * S;
    const upperW = caseW - 0.03 * S;
    const upperD = 0.34 * S;
    const backZ = -caseD * 0.5;
    const lowerFrontZ = caseD * 0.5;
    const upperCenterZ = backZ + upperD * 0.5;
    const upperFrontZ = backZ + upperD;
    const ledgeTopY = plinthH + lowerH + ledgeH;
    const upperTopY = ledgeTopY + upperH;
    const totalH = upperTopY + crownH;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        caseW,
        caseD,
        upperW,
        upperD,
        plinthH,
        lowerH,
        ledgeH,
        tierH,
        upperH,
        crownH,
        backZ,
        lowerFrontZ,
        upperCenterZ,
        upperFrontZ,
        ledgeTopY,
        upperTopY,
        totalH,
        shelfTiers,
        drawerW: caseW - 0.11 * S,
        drawerH: (lowerH - 0.105 * S) * 0.5,
        drawerD: caseD - 0.08 * S,
        drawerStroke: 0.20 * S,
        railY: upperTopY - 0.035 * S,
        railZ: upperFrontZ + 0.048 * S,
        ladderW: 0.36 * S,
        ladderFootZ: upperFrontZ + 0.50 * S,
        rRail: 0.011 * S,
        rCaster: 0.022 * S
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'secondary_trim', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matBookA = makeMat('mat_book_crimson', 'cloth_accent', {
        color: pal.bookA,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_emerald', 'cloth_accent', {
        color: pal.bookB,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_book_navy', 'cloth_accent', {
        color: pal.bookC,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matBookD = makeMat('mat_book_ochre', 'cloth_accent', {
        color: pal.bookD,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_book_paper', 'primary_surface', {
        color: pal.paper,
        roughness: 0.88,
        metalness: 0.0
    });
    const matGlow = makeMat('mat_sconce_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.05,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_library_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2219';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB15B';
        ctx.lineWidth = Math.max(4, Math.floor(h * 0.06));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#9E7634';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2D082';
        ctx.font = `bold ${Math.floor(h * 0.42)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE · IV', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_book_crimson) matByName.mat_book_crimson.color.set(p.bookA);
        if (matByName.mat_book_emerald) matByName.mat_book_emerald.color.set(p.bookB);
        if (matByName.mat_book_navy) matByName.mat_book_navy.color.set(p.bookC);
        if (matByName.mat_book_ochre) matByName.mat_book_ochre.color.set(p.bookD);
        if (matByName.mat_book_paper) matByName.mat_book_paper.color.set(p.paper);
        if (matByName.mat_sconce_glow) {
            matByName.mat_sconce_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sconce_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_sconce_glow, p.glow, 1.65);
        }
    });

    // 1. Plinth Base & Corner Molding Blocks
    const plinthBase = markNamedPart(makeMesh(
        'bookshelf_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.036 * S, L.plinthH, L.caseD + 0.028 * S, 0.010 * S, 2, L.smooth)),
        matWoodDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0.006 * S);
    animGroup.add(plinthBase);

    for (const sx of [-1, 1]) {
        const footBlock = makeMesh(
            `plinth_corner_block_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.085 * S, L.plinthH + 0.012 * S, 0.048 * S, 0.008 * S, 1, L.smooth),
            matWood
        );
        footBlock.position.set(sx * (L.caseW * 0.5 - 0.025 * S), (L.plinthH + 0.012 * S) * 0.5, L.lowerFrontZ + 0.004 * S);
        animGroup.add(footBlock);
    }

    // 2. Lower Credenza Carcass (True Recessed Cavity for Dual Drawers)
    const lowerCarcass = markNamedPart(makeMesh(
        'bookshelf_lower_cabinet',
        makeRecessedPanel(L.caseW, L.lowerH, L.caseD, 0.046 * S, L.caseD - 0.042 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerCarcass.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
    animGroup.add(lowerCarcass);

    const lowerDivider = makeMesh(
        'lower_drawer_divider',
        makeRoundedBox(L.caseW - 0.095 * S, 0.022 * S, L.caseD - 0.07 * S, 0.005 * S, 1, L.smooth),
        matWoodDark
    );
    lowerDivider.position.set(0, L.plinthH + L.lowerH * 0.5, -0.008 * S);
    animGroup.add(lowerDivider);

    // 3. Dual Prismatic-Slide Archive Drawers (Upward-Opening Cavity)
    const drawerSpecs = [
        { name: 'drawer_upper', y: L.plinthH + L.lowerH * 0.745, ratio: openAmount },
        { name: 'drawer_lower', y: L.plinthH + L.lowerH * 0.255, ratio: openAmount * 0.45 }
    ];
    let drawerUpperOff = null;

    for (const ds of drawerSpecs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`${ds.name}_pivot`, animGroup, [0, ds.y, L.lowerFrontZ - 0.02 * S], {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: ds.ratio
        }));
        const dOff = makeOffsetGroup(dPivot, `${ds.name}_offset`, { pos: [0, 0, ds.ratio * L.drawerStroke] });
        if (ds.name === 'drawer_upper') drawerUpperOff = dOff;

        const boxMesh = markNamedPart(makeMesh(
            `${ds.name}_box`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        boxMesh.position.set(0, 0, -L.drawerD * 0.5);

        const frontMesh = makeMesh(
            `${ds.name}_front`,
            makeRecessedPanel(L.drawerW + 0.016 * S, L.drawerH + 0.008 * S, 0.026 * S, 0.026 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        );
        frontMesh.position.set(0, 0, 0.010 * S);
        dOff.add(boxMesh, frontMesh);

        // Twin brass cup pulls + center index card holder
        const labelFrame = makeMesh(
            `${ds.name}_label_holder`,
            makeRoundedBox(0.082 * S, 0.040 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        labelFrame.position.set(0, 0, 0.022 * S);
        const labelCard = makeMesh(
            `${ds.name}_label_card`,
            makeRoundedBox(0.062 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.5),
            matPaper
        );
        labelCard.position.set(0, 0, 0.026 * S);
        dOff.add(labelFrame, labelCard);

        for (const sx of [-1, 1]) {
            const pull = makeMesh(
                `${ds.name}_pull_${sx > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
                matBrass
            );
            pull.position.set(sx * L.drawerW * 0.28, 0, 0.028 * S);
            dOff.add(pull);
        }

        // Stored archive folios inside each drawer cavity
        const folioMats = [matPaper, matBookB, matBookA];
        for (let fi = 0; fi < 3; fi++) {
            const fx = (fi - 1) * (L.drawerW * 0.26);
            const folio = makeMesh(
                `${ds.name}_folio_${fi}`,
                makeRoundedBox(L.drawerW * 0.22, 0.024 * S, L.drawerD * 0.66, 0.004 * S, 1, 2.4),
                folioMats[fi % folioMats.length]
            );
            folio.position.set(fx, -L.drawerH * 0.24, -L.drawerD * 0.48);
            folio.rotation.y = (rand() - 0.5) * 0.08;
            dOff.add(folio);
        }
    }

    // 4. Stepped Waist Reading Ledge
    const waistLedge = markNamedPart(makeMesh(
        'bookshelf_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.048 * S, L.ledgeH, L.caseD + 0.036 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    waistLedge.position.set(0, L.plinthH + L.lowerH + L.ledgeH * 0.5, 0.012 * S);
    animGroup.add(waistLedge);

    // 5. Upper Bookcase Carcass (Deep Recessed +Z Cavity)
    const upperCarcass = markNamedPart(makeMesh(
        'bookshelf_upper_case',
        makeRecessedPanel(L.upperW, L.upperH, L.upperD, 0.042 * S, L.upperD - 0.034 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCarcass.position.set(0, L.ledgeTopY + L.upperH * 0.5, L.upperCenterZ);
    animGroup.add(upperCarcass);

    const innerBackPanel = makeMesh(
        'bookshelf_inner_back_liner',
        makeRoundedBox(L.upperW - 0.090 * S, L.upperH - 0.090 * S, 0.012 * S, 0.003 * S, 1, 2.4),
        matWoodDark
    );
    innerBackPanel.position.set(0, L.ledgeTopY + L.upperH * 0.5, L.backZ + 0.038 * S);
    animGroup.add(innerBackPanel);

    // Sculpted Front Side Pilasters with Capitals & Bases
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.upperW * 0.5 - 0.022 * S);
        const pilaster = markNamedPart(makeMesh(
            `bookshelf_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.upperH - 0.02 * S, 0.024 * S, 0.006 * S, 2, L.smooth)),
            matWood
        ));
        pilaster.position.set(px, L.ledgeTopY + L.upperH * 0.5, L.upperFrontZ + 0.008 * S);

        const cap = makeMesh(
            `bookshelf_pilaster_cap_${tag}`,
            makeRoundedBox(0.072 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, L.smooth),
            matWoodDark
        );
        cap.position.set(px, L.upperTopY - 0.022 * S, L.upperFrontZ + 0.012 * S);

        const base = makeMesh(
            `bookshelf_pilaster_base_${tag}`,
            makeRoundedBox(0.070 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, L.smooth),
            matWoodDark
        );
        base.position.set(px, L.ledgeTopY + 0.018 * S, L.upperFrontZ + 0.011 * S);
        animGroup.add(pilaster, cap, base);
    }

    // 6. Horizontal Shelves & Curated Library Books + Props
    const innerSpanW = L.upperW - 0.096 * S;
    const shelfD = L.upperD - 0.056 * S;
    const shelfThick = 0.026 * S;
    const bookMats = [matBookA, matBookB, matBookC, matBookD];
    const shelfSlotPositions = [];

    for (let t = 0; t < L.shelfTiers; t++) {
        const tierFloorY = L.ledgeTopY + 0.042 * S + t * L.tierH;
        if (t > 0) {
            const shelfPlank = markNamedPart(makeMesh(
                `bookshelf_tier_${t}`,
                bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.008 * S, shelfThick, shelfD, 0.005 * S, 1, L.smooth)),
                matWood
            ));
            shelfPlank.position.set(0, tierFloorY - shelfThick * 0.5, L.upperCenterZ + 0.010 * S);
            animGroup.add(shelfPlank);

            for (const sx of [-1, 1]) {
                const cleat = makeMesh(
                    `shelf_cleat_${t}_${sx > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(0.016 * S, 0.014 * S, shelfD * 0.72, 0.003 * S, 1, 2.4),
                    matBrass
                );
                cleat.position.set(sx * (innerSpanW * 0.5 - 0.008 * S), tierFloorY - shelfThick - 0.007 * S, L.upperCenterZ + 0.010 * S);
                animGroup.add(cleat);
            }
        }

        // Populate books with organic micro-variation + an intentional open display pocket
        const pocketIdx = (t % 2 === 0) ? 1 : 2;
        const zoneCount = 3;
        const zoneW = (innerSpanW - 0.04 * S) / zoneCount;

        for (let zIdx = 0; zIdx < zoneCount; zIdx++) {
            const zStartX = -innerSpanW * 0.5 + 0.02 * S + zIdx * zoneW;
            const zCenterX = zStartX + zoneW * 0.5;

            if (zIdx === pocketIdx) {
                // Curated display pocket: horizontal book stack or brass armillary globe
                shelfSlotPositions.push([zCenterX, tierFloorY, L.upperCenterZ + 0.02 * S]);
                if (t === 1) {
                    const globeStandGeo = makeLatheProfile([
                        [0, 0], [0.045 * S, 0], [0.040 * S, 0.014 * S],
                        [0.010 * S, 0.024 * S], [0.010 * S, 0.056 * S], [0, 0.056 * S]
                    ], 10);
                    const globeStand = makeMesh(`library_globe_stand_${t}`, globeStandGeo, matBrass);
                    globeStand.position.set(zCenterX, tierFloorY, L.upperCenterZ + 0.02 * S);
                    const globeOrb = makeMesh(`library_globe_orb_${t}`, new THREE.SphereGeometry(0.062 * S, 12, 10), matBookC);
                    globeOrb.position.set(zCenterX, tierFloorY + 0.112 * S, L.upperCenterZ + 0.02 * S);
                    const meridian = makeMesh(`library_globe_ring_${t}`, new THREE.TorusGeometry(0.072 * S, 0.005 * S, 6, 16), matBrass);
                    meridian.position.set(zCenterX, tierFloorY + 0.112 * S, L.upperCenterZ + 0.02 * S);
                    meridian.rotation.z = 0.38;
                    animGroup.add(globeStand, globeOrb, meridian);
                    globeStandGeo.dispose();
                } else {
                    // Horizontal stacked reference tomes
                    let stackY = tierFloorY;
                    for (let si = 0; si < 2; si++) {
                        const sbW = (zoneW * 0.68) * (1 - si * 0.10);
                        const sbH = (0.036 - si * 0.004) * S;
                        const sbD = (0.17 - si * 0.015) * S;
                        const hBook = makeMesh(
                            `book_stack_${t}_${si}`,
                            makeRoundedBox(sbW, sbH, sbD, 0.005 * S, 1, 2.4),
                            bookMats[(t + si * 2) % bookMats.length]
                        );
                        hBook.position.set(zCenterX + (si * 0.008 * S), stackY + sbH * 0.5, L.upperCenterZ + 0.02 * S);
                        hBook.rotation.y = (rand() - 0.5) * 0.14;
                        animGroup.add(hBook);
                        stackY += sbH;
                    }
                }
                continue;
            }

            // Standing book cluster (3-4 sculpted volumes per zone)
            const booksInZone = widthSpan >= 1.35 ? 4 : 3;
            let cursorX = zStartX + 0.012 * S;
            const maxCursorX = zStartX + zoneW - 0.018 * S;
            for (let bi = 0; bi < booksInZone; bi++) {
                const bw = (0.038 + rand() * 0.020) * S;
                if (cursorX + bw > maxCursorX) break;
                const bh = (0.175 + rand() * 0.058) * S;
                const bd = (0.175 + rand() * 0.036) * S;
                const bMat = bookMats[(t * 3 + zIdx * 2 + bi) % bookMats.length];
                const isLeaning = (bi === booksInZone - 1 && rand() > 0.45 && cursorX + bw + 0.025 * S < maxCursorX);
                const tiltZ = isLeaning ? -0.18 : (rand() - 0.5) * 0.04;

                const bookMesh = makeMesh(
                    `book_t${t}_z${zIdx}_b${bi}`,
                    makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.4),
                    bMat
                );
                const bx = cursorX + bw * 0.5 + (isLeaning ? 0.016 * S : 0);
                bookMesh.position.set(bx, tierFloorY + bh * 0.5, L.upperCenterZ + 0.022 * S + (rand() - 0.5) * 0.012 * S);
                bookMesh.rotation.z = tiltZ;
                animGroup.add(bookMesh);

                // Subtle brass spine band on alternating hero volumes
                if (bi % 2 === 0) {
                    const spineBand = makeMesh(
                        `book_band_t${t}_z${zIdx}_b${bi}`,
                        makeRoundedBox(bw + 0.003 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.4),
                        matBrass
                    );
                    spineBand.position.set(bx, tierFloorY + bh * 0.72, bookMesh.position.z + bd * 0.5);
                    spineBand.rotation.z = tiltZ;
                    animGroup.add(spineBand);
                }
                cursorX += bw + 0.005 * S;
            }
        }
    }

    // 7. Crown Cornice, Recessed Top Cap & Brass Archive Plaque
    const crownFrieze = markNamedPart(makeMesh(
        'bookshelf_crown_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.036 * S, L.crownH * 0.56, L.upperD + 0.030 * S, 0.008 * S, 2, L.smooth)),
        matWood
    ));
    crownFrieze.position.set(0, L.upperTopY + L.crownH * 0.28, L.upperCenterZ + 0.012 * S);
    animGroup.add(crownFrieze);

    const crownCap = markNamedPart(makeMesh(
        'bookshelf_crown_cap',
        makeRecessedPanel(L.upperW + 0.088 * S, L.crownH * 0.48, L.upperD + 0.072 * S, 0.040 * S, 0.018 * S, 0.010 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    crownCap.position.set(0, L.upperTopY + L.crownH * 0.76, L.upperCenterZ + 0.026 * S);
    animGroup.add(crownCap);

    // Brass Archive Plaque mounted cleanly IN FRONT of crown frieze + Canvas Decal
    const plaqueW = 0.26 * S;
    const plaqueH = 0.048 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'library_brass_plaque',
        makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.003 * S, 1, 2.5),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('library_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.80], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // 8. Twin Brass Library Sconce Lamps (Night Mode Focal Accent <= 10%)
    const sconceOffsetX = L.upperW * 0.30;
    const sconceBaseY = L.upperTopY + L.crownH * 0.36;
    const sconceBaseZ = L.upperFrontZ + 0.024 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * sconceOffsetX;
        const rosette = makeMesh(
            `sconce_rosette_${tag}`,
            makeRoundedBox(0.048 * S, 0.042 * S, 0.016 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        rosette.position.set(lx, sconceBaseY, sconceBaseZ);
        animGroup.add(rosette);

        makeStrutBetween(
            `sconce_arm_${tag}`,
            [lx, sconceBaseY, sconceBaseZ],
            [lx, sconceBaseY + 0.026 * S, sconceBaseZ + 0.125 * S],
            0.008 * S,
            matBrass,
            { parent: animGroup, embed: 0.010 * S }
        );

        const shade = markNamedPart(makeMesh(
            `sconce_shade_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.042 * S, 0.068 * S, 0.014 * S, 2, 2.4)),
            matBrass
        ));
        shade.position.set(lx, sconceBaseY + 0.020 * S, sconceBaseZ + 0.145 * S);
        shade.rotation.x = 0.24;

        const diffuser = makeMesh(
            `sconce_bulb_${tag}`,
            makeRoundedBox(0.135 * S, 0.016 * S, 0.036 * S, 0.006 * S, 1, 2.4),
            matGlow,
            false
        );
        diffuser.position.set(lx, sconceBaseY + 0.002 * S, sconceBaseZ + 0.142 * S);
        diffuser.rotation.x = 0.24;
        animGroup.add(shade, diffuser);
    }

    // 9. Rear Service Paneling & Anti-Tip Wall Anchors (Back 3/4 Polish)
    const rearUpperPanel = makeMesh(
        'bookshelf_rear_wainscot_upper',
        makeRecessedPanel(L.upperW - 0.08 * S, L.upperH - 0.08 * S, 0.022 * S, 0.045 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearUpperPanel.position.set(0, L.ledgeTopY + L.upperH * 0.5, L.backZ - 0.006 * S);

    const rearLowerPanel = makeMesh(
        'bookshelf_rear_wainscot_lower',
        makeRecessedPanel(L.caseW - 0.08 * S, L.lowerH - 0.06 * S, 0.022 * S, 0.040 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearLowerPanel.position.set(0, L.plinthH + L.lowerH * 0.5, L.backZ - 0.006 * S);

    const cableChannel = makeMesh(
        'bookshelf_rear_cable_channel',
        makeRoundedBox(0.036 * S, L.totalH - 0.26 * S, 0.018 * S, 0.005 * S, 1, 2.4),
        matIron
    );
    cableChannel.position.set(0, L.plinthH + (L.totalH - 0.26 * S) * 0.5, L.backZ - 0.014 * S);
    animGroup.add(rearUpperPanel, rearLowerPanel, cableChannel);

    for (const sx of [-1, 1]) {
        const bracket = makeMesh(
            `rear_antitip_bracket_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.045 * S, 0.055 * S, 0.022 * S, 0.004 * S, 1, 2.4),
            matIron
        );
        bracket.position.set(sx * (L.upperW * 0.36), L.upperTopY - 0.04 * S, L.backZ - 0.012 * S);
        animGroup.add(bracket);
    }

    // 10. Optional Brass Rail & Sliding Rolling Library Ladder
    let ladderOff = null;
    if (hasLadder) {
        const railSpanW = L.upperW + 0.02 * S;
        makeStrutBetween(
            'ladder_brass_rail',
            [-railSpanW * 0.5, L.railY, L.railZ],
            [railSpanW * 0.5, L.railY, L.railZ],
            L.rRail,
            matBrass,
            { parent: animGroup, embed: 0.0 }
        );

        for (const bx of [-railSpanW * 0.46, 0, railSpanW * 0.46]) {
            makeStrutBetween(
                `ladder_rail_bracket_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`,
                [bx, L.railY, L.upperFrontZ],
                [bx, L.railY, L.railZ],
                0.008 * S,
                matBrass,
                { parent: animGroup, embed: 0.010 * S }
            );
        }

        const slideMax = Math.max(0.14 * S, L.upperW * 0.5 - L.ladderW * 0.5 - 0.08 * S);
        const startX = -slideMax * 0.72;
        const slideDeltaX = openAmount * (slideMax * 1.44);

        const ladderPivot = markNamedPart(mountPivotAtLocal('ladder_slide_pivot', animGroup, [startX, 0, 0], {
            role: 'ladder_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: [0, slideMax * 1.44] },
            defaultOpenRatio: openAmount
        }));
        ladderOff = makeOffsetGroup(ladderPivot, 'ladder_slide_offset', { pos: [slideDeltaX, 0, 0] });

        const topHookY = L.railY + 0.02 * S;
        const botWheelY = L.rCaster;
        const halfLadW = L.ladderW * 0.5;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const rx = sx * halfLadW;

            makeStrutBetween(
                `ladder_stile_${tag}`,
                [rx, botWheelY, L.ladderFootZ],
                [rx, topHookY, L.railZ],
                [0.017 * S, 0.015 * S],
                matWood,
                { parent: ladderOff, embed: 0.008 * S }
            );

            // Top brass roller hook carriage
            const hook = makeMesh(
                `ladder_top_hook_${tag}`,
                makeRoundedBox(0.034 * S, 0.056 * S, 0.048 * S, 0.008 * S, 1, 2.4),
                matBrass
            );
            hook.position.set(rx, L.railY + 0.006 * S, L.railZ);

            // Bottom floor caster wheel + brass yoke
            const wheelGeo = makeLatheProfile([
                [0, -0.010 * S], [L.rCaster, -0.010 * S], [L.rCaster, 0.010 * S], [0, 0.010 * S]
            ], 12);
            const wheel = makeMesh(`ladder_caster_${tag}`, wheelGeo, matIron);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(rx, L.rCaster, L.ladderFootZ);

            const yoke = makeMesh(
                `ladder_yoke_${tag}`,
                makeRoundedBox(0.032 * S, 0.038 * S, 0.034 * S, 0.006 * S, 1, 2.4),
                matBrass
            );
            yoke.position.set(rx, L.rCaster + 0.024 * S, L.ladderFootZ);
            ladderOff.add(hook, wheel, yoke);
            wheelGeo.dispose();
        }

        const rungCount = L.shelfTiers + 2;
        for (let ri = 0; ri < rungCount; ri++) {
            const u = (ri + 0.75) / (rungCount + 0.5);
            const ry = botWheelY + u * (topHookY - botWheelY - 0.14 * S);
            const rz = L.ladderFootZ + u * (L.railZ - L.ladderFootZ);
            const rung = makeMesh(
                `ladder_rung_${ri}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.ladderW - 0.012 * S, 0.022 * S, 0.052 * S, 0.005 * S, 1, 2.4)),
                matWoodDark
            );
            rung.position.set(0, ry, rz);
            const tieRod = makeMesh(
                `ladder_tierod_${ri}`,
                makeRoundedBox(L.ladderW + 0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4),
                matBrass
            );
            tieRod.position.set(0, ry - 0.015 * S, rz);
            ladderOff.add(rung, tieRod);
        }
    }

    // 11. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, L.lowerFrontZ - 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    if (drawerUpperOff) {
        addSocket('interior_socket', drawerUpperOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], {
            accepts: ['pickup', 'prop_small', 'tome']
        });
    }
    for (let si = 0; si < Math.min(3, shelfSlotPositions.length); si++) {
        addSocket(`slot_${si + 1}`, animGroup, shelfSlotPositions[si], [0, 0, 0], {
            accepts: ['prop_small', 'pickup', 'tome']
        });
    }
    addSocket('top_stack', animGroup, [0, L.totalH, L.upperCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([plinthBase, lowerCarcass, waistLedge, upperCarcass, crownCap], {
        name: 'col_bookshelf_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    if (ladderOff) {
        addAutoCollider(ladderOff, {
            name: 'col_bookshelf_ladder',
            type: 'box',
            parentNode: ladderOff,
            layer: 'prop'
        });
    }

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