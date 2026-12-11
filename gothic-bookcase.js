// Asset: gothic_bookcase | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Gothic Cathedral Bookcase with openable lower double doors, recessed wainscoting shelves,
// curated micro-tilted tomes, secret tilting grimoire lever, carved rose-window pediment, and night candelabra glow.

export const meta = {
    id: 'gothic_bookcase',
    name: 'Gothic Cathedral Bookcase',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_doors', 'secret_lever', 'surface_placement'],
    sceneTags: ['bookcase', 'bookshelf', 'gothic', 'victorian_gothic', 'library', 'furniture', 'arcane', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ebony_brass', options: ['ebony_brass', 'mahogany_crimson', 'crypt_walnut'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.00, max: 1.50, step: 0.10 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGothicCrown: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ebony Cathedral Bookcase',
            values: { colorway: 'ebony_brass', widthSpan: 1.24, shelfTiers: 3, hasGothicCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Study Shelf',
            values: { colorway: 'crypt_walnut', widthSpan: 1.00, shelfTiers: 2, hasGothicCrown: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Archive Open',
            values: { colorway: 'mahogany_crimson', widthSpan: 1.50, shelfTiers: 4, hasGothicCrown: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Midnight Archive',
            values: { colorway: 'ebony_brass', widthSpan: 1.24, shelfTiers: 3, hasGothicCrown: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Flat-Top Mahogany Case',
            values: { colorway: 'mahogany_crimson', widthSpan: 1.35, shelfTiers: 3, hasGothicCrown: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_reading_desk', 'victorian_armchair', 'gothic_floor_candelabra', 'arcane_globe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ebony_brass', 'mahogany_crimson', 'crypt_walnut'], 'ebony_brass');
    const widthSpan = clamp(options.widthSpan, 1.00, 1.50, 1.24);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasGothicCrown = options.hasGothicCrown !== undefined ? Boolean(options.hasGothicCrown) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasGothicCrown, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ebony_brass: {
            woodMain: '#2C2428', woodTrim: '#45363C', woodBack: '#211A1E',
            iron: '#343A42', brass: '#D4A24C',
            bookA: '#8E2938', bookB: '#28456C', bookC: '#2D5A44', bookD: '#CBB896',
            glow: '#FF9E2C', glass: '#7BC8E8'
        },
        mahogany_crimson: {
            woodMain: '#522622', woodTrim: '#74382F', woodBack: '#3C1B18',
            iron: '#2E3138', brass: '#DEB054',
            bookA: '#A62D3E', bookB: '#353C6E', bookC: '#4A5D3B', bookD: '#E0CFA8',
            glow: '#FFB142', glass: '#92D4F0'
        },
        crypt_walnut: {
            woodMain: '#47372B', woodTrim: '#634D3C', woodBack: '#34271E',
            iron: '#3A4048', brass: '#C49A52',
            bookA: '#7A3248', bookB: '#2D505E', bookC: '#3B5E3E', bookD: '#D6C4A4',
            glow: '#00E5FF', glass: '#84E0D8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ebony_brass;

    const footH = 0.075 * S;
    const plinthH = 0.095 * S;
    const lowerH = 0.56 * S;
    const waistH = 0.052 * S;
    const upperH = (0.31 * shelfTiers + 0.18) * S;
    const corniceH = 0.078 * S;
    const caseW = widthSpan * S;
    const caseD = 0.44 * S;
    const wallThick = 0.046 * S;
    const backThick = 0.036 * S;
    const upperD = caseD - 0.028 * S;
    const lowerBotY = footH + plinthH;
    const waistY = lowerBotY + lowerH + waistH * 0.5;
    const upperBotY = lowerBotY + lowerH + waistH;
    const corniceBotY = upperBotY + upperH;
    const corniceTopY = corniceBotY + corniceH;
    const innerW = caseW - wallThick * 2;
    const doorSingleW = innerW * 0.5 - 0.006 * S;
    const doorH = lowerH - wallThick * 2 - 0.010 * S;
    const doorThick = 0.028 * S;
    const doorZ = caseD * 0.5 + 0.005 * S;

    const L = strictLayout({
        S, shelfTiers, hasGothicCrown,
        footH, plinthH, lowerH, waistH, upperH, corniceH,
        caseW, caseD, upperD, wallThick, backThick, innerW,
        lowerBotY, lowerCenterY: lowerBotY + lowerH * 0.5,
        waistY, upperBotY, upperCenterY: upperBotY + upperH * 0.5,
        corniceBotY, corniceTopY,
        doorSingleW, doorH, doorThick, doorZ,
        doorHingeX: innerW * 0.5,
        upperFrontZ: -0.014 * S + upperD * 0.5,
        upperBackInnerZ: -0.014 * S - upperD * 0.5 + backThick,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bookcase_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bookcase_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.64, metalness: 0.04, weathering: 'subtle'
    });
    const matBack = makeMat('mat_bookcase_back', 'wood_natural', {
        color: pal.woodBack, roughness: 0.80, metalness: 0.02
    });
    const matIron = makeMat('mat_bookcase_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_bookcase_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBookA = makeMat('mat_book_crimson', 'cloth_accent', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_navy', 'cloth_accent', {
        color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBookC = makeMat('mat_book_forest', 'cloth_accent', {
        color: pal.bookC, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_book_pages', 'primary_surface', {
        color: pal.bookD, roughness: 0.86, metalness: 0.0
    });
    const matWax = makeMat('mat_candle_wax', 'primary_surface', {
        color: '#F3E9D2', roughness: 0.46, metalness: 0.02
    });
    const matGlass = makeMat('mat_curio_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matRoseDecal = makeCanvasDecal('decal_gothic_rose', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E1622';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        const petals = 8;
        for (let i = 0; i < petals; i++) {
            const ang = (i / petals) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = i % 2 === 0 ? '#A92D42' : '#2D5A88';
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.18);
            ctx.quadraticCurveTo(r * 0.22, -r * 0.55, 0, -r * 0.88);
            ctx.quadraticCurveTo(-r * 0.22, -r * 0.55, 0, -r * 0.18);
            ctx.fill();
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = Math.max(3, w * 0.022);
            ctx.stroke();
            ctx.restore();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B85C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ebony_brass;
        if (matByName.mat_bookcase_wood) matByName.mat_bookcase_wood.color.set(p.woodMain);
        if (matByName.mat_bookcase_trim) matByName.mat_bookcase_trim.color.set(p.woodTrim);
        if (matByName.mat_bookcase_back) matByName.mat_bookcase_back.color.set(p.woodBack);
        if (matByName.mat_bookcase_iron) matByName.mat_bookcase_iron.color.set(p.iron);
        if (matByName.mat_bookcase_brass) matByName.mat_bookcase_brass.color.set(p.brass);
        if (matByName.mat_book_crimson) matByName.mat_book_crimson.color.set(p.bookA);
        if (matByName.mat_book_navy) matByName.mat_book_navy.color.set(p.bookB);
        if (matByName.mat_book_forest) matByName.mat_book_forest.color.set(p.bookC);
        if (matByName.mat_book_pages) matByName.mat_book_pages.color.set(p.bookD);
        if (matByName.mat_curio_glass) matByName.mat_curio_glass.color.set(p.glass);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_candle_glow, p.glow, 0.35);
            setNightEmissive(matByName.mat_candle_glow, p.glow, 1.85);
        }
    });

    // --- 1. Plinth & Turned Gothic Bun Feet ---
    const footGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.044 * S, 0.022 * S], [0.046 * S, 0.042 * S],
        [0.032 * S, 0.062 * S], [0.038 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`bookcase_foot_${tag}`, footGeo, matWood));
            foot.position.set(sx * (L.caseW * 0.5 - 0.065 * S), 0, sz * (L.caseD * 0.5 - 0.060 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'bookcase_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.056 * S, L.plinthH * 0.62, L.caseD + 0.044 * S, 0.012 * S, 2, L.smoothness)),
        matWood
    ));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.31, 0);

    const plinthMold = makeMesh(
        'bookcase_plinth_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.028 * S, L.plinthH * 0.44, L.caseD + 0.022 * S, 0.010 * S, 2, L.smoothness)),
        matTrim
    );
    plinthMold.position.set(0, L.footH + L.plinthH * 0.80, 0);
    animGroup.add(plinthBase, plinthMold);

    // --- 2. Lower Cabinet Box (True Recessed Cavity) & Waist Ledge ---
    const lowerCavity = markNamedPart(makeMesh(
        'bookcase_lower_cabinet',
        makeRecessedPanel(L.caseW, L.lowerH, L.caseD, L.wallThick, L.caseD - L.backThick, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerCavity.position.set(0, L.lowerCenterY, 0);

    const lowerInnerShelf = makeMesh(
        'bookcase_lower_inner_shelf',
        makeRoundedBox(L.innerW - 0.006 * S, 0.024 * S, L.caseD - L.backThick - 0.04 * S, 0.006 * S, 1, 2.5),
        matBack
    );
    lowerInnerShelf.position.set(0, L.lowerCenterY, -0.012 * S);

    const waistLedge = markNamedPart(makeMesh(
        'bookcase_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.048 * S, L.waistH, L.caseD + 0.036 * S, 0.012 * S, 2, L.smoothness)),
        matTrim
    ));
    waistLedge.position.set(0, L.waistY, 0);
    animGroup.add(lowerCavity, lowerInnerShelf, waistLedge);

    // --- 3. Articulated Lower Gothic Double Doors (Zeroed Pivots + Offset Groups) ---
    const openRad = openAmount * (96 * Math.PI / 180);
    const doorArchW = L.doorSingleW - 0.056 * S;
    const doorArchH = L.doorH * 0.24;
    const doorArchPts = [
        [-doorArchW * 0.5, 0],
        [-doorArchW * 0.48, doorArchH * 0.45],
        [-doorArchW * 0.28, doorArchH * 0.82],
        [0, doorArchH],
        [doorArchW * 0.28, doorArchH * 0.82],
        [doorArchW * 0.48, doorArchH * 0.45],
        [doorArchW * 0.5, 0],
        [doorArchW * 0.36, 0],
        [doorArchW * 0.32, doorArchH * 0.42],
        [doorArchW * 0.16, doorArchH * 0.68],
        [0, doorArchH * 0.78],
        [-doorArchW * 0.16, doorArchH * 0.68],
        [-doorArchW * 0.32, doorArchH * 0.42],
        [-doorArchW * 0.36, 0]
    ];
    const doorArchGeo = makeBeveledExtrude(doorArchPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const ringHandleGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.018 * S, 0.006 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pivotName = `door_${side}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(
            pivotName, animGroup,
            [sgn * L.doorHingeX, L.lowerCenterY, L.doorZ],
            {
                role: 'cabinet_door',
                kind: 'rigid_pivot',
                axes: ['y'],
                limitsDeg: side === 'l' ? { y: [0, 105] } : { y: [-105, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * openRad, 0]
        });

        const panelX = -sgn * (L.doorSingleW * 0.5);
        const doorPanel = makeMesh(
            `bookcase_door_panel_${side}`,
            makeRecessedPanel(L.doorSingleW, L.doorH, L.doorThick, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        );
        doorPanel.position.set(panelX, 0, L.doorThick * 0.5);

        const archTrim = makeMesh(`bookcase_door_arch_${side}`, doorArchGeo, matTrim);
        archTrim.position.set(panelX, L.doorH * 0.14, L.doorThick - 0.002 * S);

        const handleX = -sgn * (L.doorSingleW - 0.052 * S);
        const escutcheon = makeMesh(`bookcase_door_escutcheon_${side}`, ringHandleGeo, matBrass);
        escutcheon.rotation.x = Math.PI * 0.5;
        escutcheon.position.set(handleX, 0.02 * S, L.doorThick);

        const pullDrop = makeMesh(
            `bookcase_door_pull_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        pullDrop.position.set(handleX, -0.018 * S, L.doorThick + 0.016 * S);

        doorOff.add(doorPanel, archTrim, escutcheon, pullDrop);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const strap = makeMesh(
                `bookcase_hinge_strap_${side}_${hy > 0 ? 'top' : 'bot'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.6)),
                matIron
            );
            strap.position.set(-sgn * 0.048 * S, hy, L.doorThick + 0.004 * S);
            doorOff.add(strap);
        }
    }
    doorArchGeo.dispose();
    ringHandleGeo.dispose();

    // --- 4. Upper Open Shelving Case, Fluted Pilasters & Gothic Arch Valance ---
    const upperCavity = markNamedPart(makeMesh(
        'bookcase_upper_case',
        makeRecessedPanel(L.caseW, L.upperH, L.upperD, L.wallThick, L.upperD - L.backThick, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCavity.position.set(0, L.upperCenterY, -0.014 * S);
    animGroup.add(upperCavity);

    const pilasterW = 0.064 * S;
    const pilasterD = 0.036 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.caseW * 0.5 - pilasterW * 0.5 - 0.006 * S);
        const pilaster = markNamedPart(makeMesh(
            `bookcase_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.upperH - 0.012 * S, pilasterD, 0.009 * S, 2, L.smoothness)),
            matTrim
        ));
        pilaster.position.set(px, L.upperCenterY, L.upperFrontZ + 0.006 * S);

        const cap = makeMesh(
            `bookcase_pilaster_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.020 * S, 0.044 * S, pilasterD + 0.018 * S, 0.008 * S, 2, L.smoothness)),
            matTrim
        );
        cap.position.set(px, L.corniceBotY - 0.026 * S, L.upperFrontZ + 0.008 * S);

        const bracket = makeMesh(
            `bookcase_iron_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.095 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
            matIron
        );
        bracket.position.set(px, L.upperBotY + 0.062 * S, L.upperFrontZ + pilasterD * 0.5 + 0.004 * S);
        animGroup.add(pilaster, cap, bracket);
    }

    // Horizontal Shelves + Curated Micro-Tilted Books + Secret Lever Tome
    const baySpanH = (L.upperH - L.wallThick * 2) / L.shelfTiers;
    const shelfDepth = L.upperD - L.backThick - 0.016 * S;
    const shelfZ = L.upperBackInnerZ + shelfDepth * 0.5 + 0.004 * S;
    const bookMats = [matBookA, matBookB, matBookC, matTrim];
    const secretTierIdx = Math.min(1, L.shelfTiers - 1);

    for (let t = 0; t < L.shelfTiers; t++) {
        const floorY = L.upperBotY + L.wallThick + t * baySpanH;
        if (t > 0) {
            const shelf = markNamedPart(makeMesh(
                `bookcase_shelf_${t}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.004 * S, 0.028 * S, shelfDepth, 0.006 * S, 1, 2.5)),
                matTrim
            ));
            shelf.position.set(0, floorY - 0.014 * S, shelfZ);
            animGroup.add(shelf);
        }

        const shelfTopY = floorY;
        const usableW = L.innerW - 0.07 * S;
        const startX = -usableW * 0.5;
        const endX = usableW * 0.5;
        let curX = startX + 0.02 * S;
        let bIdx = 0;

        // Place curated book clusters with micro-tilts and negative space for curios
        while (curX < endX - 0.14 * S) {
            const isGap = (t === 0 && curX > 0.05 * S && curX < 0.24 * S)
                || (t === L.shelfTiers - 1 && curX > -0.18 * S && curX < 0.16 * S);
            if (isGap) {
                curX += 0.18 * S;
                continue;
            }
            // Reserve space on secretTierIdx for the articulated secret grimoire lever
            if (t === secretTierIdx && Math.abs(curX - usableW * 0.18) < 0.075 * S) {
                curX += 0.095 * S;
                continue;
            }

            const bThick = (0.032 + rand() * 0.022) * S;
            const bHeight = Math.min(baySpanH - 0.055 * S, (0.175 + rand() * 0.075) * S);
            const bDepth = (0.165 + rand() * 0.045) * S;
            const bMat = bookMats[(bIdx + t * 2) % bookMats.length];
            const leanDeg = (rand() - 0.5) * 5.0;
            const bookMesh = makeMesh(
                `book_t${t}_${bIdx}`,
                bakeConvexEdgeHighlight(makeRoundedBox(bThick, bHeight, bDepth, 0.004 * S, 1, 2.5)),
                bMat
            );
            bookMesh.position.set(curX + bThick * 0.5, shelfTopY + bHeight * 0.5 - 0.002 * S, shelfZ + (rand() - 0.5) * 0.028 * S);
            bookMesh.rotation.z = leanDeg * Math.PI / 180;
            animGroup.add(bookMesh);

            if (bIdx % 3 === 0) {
                const band = makeMesh(
                    `book_band_t${t}_${bIdx}`,
                    makeRoundedBox(bThick + 0.005 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.5),
                    matBrass
                );
                band.position.set(curX + bThick * 0.5, shelfTopY + bHeight * 0.72, bookMesh.position.z + bDepth * 0.5 - 0.003 * S);
                band.rotation.z = bookMesh.rotation.z;
                animGroup.add(band);
            }
            curX += bThick + (0.005 + rand() * 0.008) * S;
            bIdx++;
        }

        // Add horizontal stacked tomes + parchment scroll on bottom tier gap
        if (t === 0) {
            const stackX = 0.14 * S;
            for (let s = 0; s < 2; s++) {
                const flatBook = makeMesh(
                    `book_stack_${s}`,
                    makeRoundedBox(0.16 * S, 0.036 * S, 0.20 * S, 0.005 * S, 1, 2.5),
                    s === 0 ? matBookB : matBookA
                );
                flatBook.position.set(stackX, shelfTopY + (0.018 + s * 0.035) * S, shelfZ + 0.01 * S);
                flatBook.rotation.y = (s === 0 ? 0.08 : -0.14);
                animGroup.add(flatBook);
            }
            const vialGeo = makeLatheProfile([
                [0, 0], [0.032 * S, 0], [0.040 * S, 0.028 * S], [0.034 * S, 0.062 * S],
                [0.014 * S, 0.082 * S], [0.016 * S, 0.105 * S], [0, 0.105 * S]
            ], 10);
            const vial = makeMesh('shelf_curio_vial', vialGeo, matGlass, false);
            vial.position.set(stackX, shelfTopY + 0.070 * S, shelfZ + 0.01 * S);
            const vialCore = makeMesh('shelf_curio_liquid', makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.016 * S, 2, 2.2), matGlow, false);
            vialCore.position.set(stackX, shelfTopY + 0.095 * S, shelfZ + 0.01 * S);
            animGroup.add(vial, vialCore);
            vialGeo.dispose();
        }

        // Add brass candle holder & wax taper on top tier center
        if (t === L.shelfTiers - 1) {
            const cBaseGeo = makeLatheProfile([
                [0, 0], [0.048 * S, 0], [0.038 * S, 0.018 * S], [0.016 * S, 0.042 * S],
                [0.034 * S, 0.056 * S], [0, 0.056 * S]
            ], 10);
            const cBase = makeMesh('shelf_candle_holder', cBaseGeo, matBrass);
            cBase.position.set(-0.02 * S, shelfTopY, shelfZ + 0.02 * S);
            const waxGeo = makeLatheProfile([
                [0, 0], [0.016 * S, 0], [0.015 * S, 0.095 * S], [0.012 * S, 0.105 * S], [0, 0.105 * S]
            ], 10);
            const wax = makeMesh('shelf_candle_wax', waxGeo, matWax);
            wax.position.set(-0.02 * S, shelfTopY + 0.050 * S, shelfZ + 0.02 * S);
            const flameGeo = makeLatheProfile([
                [0, 0], [0.010 * S, 0.014 * S], [0.008 * S, 0.032 * S], [0, 0.048 * S]
            ], 8);
            const flame = makeMesh('shelf_candle_flame', flameGeo, matGlow, false);
            flame.position.set(-0.02 * S, shelfTopY + 0.152 * S, shelfZ + 0.02 * S);
            animGroup.add(cBase, wax, flame);
            cBaseGeo.dispose(); waxGeo.dispose(); flameGeo.dispose();
        }

        addSocket(`slot_${t + 1}`, animGroup, [0, shelfTopY, shelfZ + 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    }

    // --- 5. Secret Tilting Grimoire Lever (`lever_pivot`) ---
    const secretShelfY = L.upperBotY + L.wallThick + secretTierIdx * baySpanH;
    const secretBookH = Math.min(baySpanH - 0.045 * S, 0.23 * S);
    const secretBookW = 0.054 * S;
    const secretBookD = 0.20 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal(
        'lever_pivot', animGroup,
        [(L.innerW - 0.07 * S) * 0.18, secretShelfY, shelfZ + secretBookD * 0.5],
        {
            role: 'secret_book_lever',
            kind: 'rigid_pivot',
            axes: ['x'],
            limitsDeg: { x: [0, 38] },
            defaultOpenRatio: openAmount
        }
    ));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', {
        rot: [openAmount * (32 * Math.PI / 180), 0, 0]
    });
    const secretTome = makeMesh(
        'bookcase_secret_grimoire',
        bakeConvexEdgeHighlight(makeRoundedBox(secretBookW, secretBookH, secretBookD, 0.006 * S, 2, 2.4)),
        matBookA
    );
    secretTome.position.set(0, secretBookH * 0.5, -secretBookD * 0.5);
    const secretClasp = makeMesh(
        'bookcase_secret_grimoire_clasp',
        bakeConvexEdgeHighlight(makeRoundedBox(secretBookW + 0.008 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    secretClasp.position.set(0, secretBookH * 0.52, -0.002 * S);
    const secretPages = makeMesh(
        'bookcase_secret_grimoire_pages',
        makeRoundedBox(secretBookW - 0.014 * S, secretBookH - 0.018 * S, secretBookD - 0.016 * S, 0.003 * S, 1, 2.6),
        matPages
    );
    secretPages.position.set(0, secretBookH * 0.5, -secretBookD * 0.5 - 0.004 * S);
    leverOff.add(secretTome, secretClasp, secretPages);

    // --- 6. Stepped Cornice & Optional Gothic Cathedral Pediment Crown ---
    const corniceUnder = makeMesh(
        'bookcase_cornice_under',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.044 * S, L.corniceH * 0.48, L.upperD + 0.042 * S, 0.010 * S, 2, L.smoothness)),
        matTrim
    );
    corniceUnder.position.set(0, L.corniceBotY + L.corniceH * 0.24, -0.010 * S);

    const corniceMain = markNamedPart(makeMesh(
        'bookcase_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.096 * S, L.corniceH * 0.56, L.upperD + 0.088 * S, 0.014 * S, 2, L.smoothness)),
        matWood
    ));
    corniceMain.position.set(0, L.corniceBotY + L.corniceH * 0.72, -0.008 * S);
    animGroup.add(corniceUnder, corniceMain);

    if (L.hasGothicCrown) {
        const pedW = L.caseW * 0.76;
        const pedH = 0.34 * S;
        const pedPts = [
            [-pedW * 0.5, 0],
            [-pedW * 0.44, pedH * 0.32],
            [-pedW * 0.24, pedH * 0.72],
            [0, pedH],
            [pedW * 0.24, pedH * 0.72],
            [pedW * 0.44, pedH * 0.32],
            [pedW * 0.5, 0]
        ];
        const pedGeo = makeBeveledExtrude(pedPts, 0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 });
        const pediment = markNamedPart(makeMesh('bookcase_gothic_pediment', pedGeo, matWood));
        pediment.position.set(0, L.corniceTopY - 0.010 * S, L.upperFrontZ - 0.055 * S);
        animGroup.add(pediment);
        pedGeo.dispose();

        // Central Rose-Window Medallion with Circular Canvas Decal
        const rMedallion = 0.092 * S;
        const medGeo = makeLatheProfile([
            [0, 0], [rMedallion, 0], [rMedallion + 0.012 * S, 0.014 * S],
            [rMedallion, 0.028 * S], [rMedallion * 0.86, 0.028 * S], [0, 0.028 * S]
        ], 18);
        const medallion = markNamedPart(makeMesh('bookcase_rose_medallion', medGeo, matBrass));
        medallion.rotation.x = Math.PI * 0.5;
        medallion.position.set(0, L.corniceTopY + pedH * 0.42, L.upperFrontZ - 0.018 * S);
        animGroup.add(medallion);
        medGeo.dispose();

        mountSurfaceDecal('bookcase_rose_decal', medallion, matRoseDecal, [rMedallion * 1.68, rMedallion * 1.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Twin Corner Finials + Central Pinnacle Spire
        const finialGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.042 * S, 0.030 * S], [0.022 * S, 0.068 * S],
            [0.030 * S, 0.115 * S], [0.014 * S, 0.175 * S], [0.004 * S, 0.220 * S], [0, 0.228 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const fin = markNamedPart(makeMesh(`bookcase_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matTrim));
            fin.position.set(sgn * (L.caseW * 0.5 - 0.024 * S), L.corniceTopY - 0.008 * S, L.upperFrontZ - 0.018 * S);
            animGroup.add(fin);
        }
        const apexFin = markNamedPart(makeMesh('bookcase_finial_apex', finialGeo, matBrass));
        apexFin.scale.set(0.72, 0.78, 0.72);
        apexFin.position.set(0, L.corniceTopY + pedH - 0.018 * S, L.upperFrontZ - 0.020 * S);
        animGroup.add(apexFin);
        finialGeo.dispose();
    }

    // --- 7. Rear 3/4 Polish (Recessed Back Wainscoting + Wall-Anchor Brackets) ---
    const rearPanelLower = makeMesh(
        'bookcase_rear_wainscot_lower',
        makeRecessedPanel(L.caseW - 0.10 * S, L.lowerH - 0.08 * S, 0.022 * S, 0.035 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matBack
    );
    rearPanelLower.rotation.y = Math.PI;
    rearPanelLower.position.set(0, L.lowerCenterY, -L.caseD * 0.5 - 0.004 * S);

    const rearPanelUpper = makeMesh(
        'bookcase_rear_wainscot_upper',
        makeRecessedPanel(L.caseW - 0.10 * S, L.upperH - 0.10 * S, 0.022 * S, 0.038 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matBack
    );
    rearPanelUpper.rotation.y = Math.PI;
    rearPanelUpper.position.set(0, L.upperCenterY, -0.014 * S - L.upperD * 0.5 - 0.004 * S);
    animGroup.add(rearPanelLower, rearPanelUpper);

    for (const sgn of [-1, 1]) {
        const wallClip = makeMesh(
            `bookcase_rear_anchor_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.055 * S, 0.075 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        wallClip.position.set(sgn * (L.caseW * 0.36), L.corniceBotY - 0.11 * S, -0.014 * S - L.upperD * 0.5 - 0.014 * S);
        animGroup.add(wallClip);
    }

    // --- 8. Sockets & Analytical Colliders ---
    addSocket('interior_socket', animGroup, [0, L.lowerBotY + L.wallThick + 0.01 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('tabletop_center', animGroup, [0, L.waistY + L.waistH * 0.5, L.caseD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.corniceTopY, -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([plinthBase, lowerCavity, waistLedge, upperCavity, corniceMain], {
        name: 'col_bookcase_body', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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