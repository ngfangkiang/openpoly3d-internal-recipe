// Asset: sliding_shelf_ladder | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan tall library bookcase with brushed brass track rail, rolling wooden sliding ladder,
// recessed wainscoting rear panel, curated stylized books, and optional dual library sconce lamps.

export const meta = {
    id: 'sliding_shelf_ladder',
    name: 'Sliding Shelf Ladder',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_shelf', 'sliding_ladder', 'surface_placement'],
    sceneTags: ['bookshelf', 'library', 'ladder', 'sliding', 'furniture', 'interior', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'mahogany_copper', 'nordic_oak'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.10 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasRailLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Walnut Library Hero', values: { colorway: 'walnut_brass', widthSpan: 1.65, scale: 1.0, shelfTiers: 4, hasRailLamp: true, openAmount: 0.25, nightMode: false } },
        compact_min: { label: 'Compact Nordic Alcove', values: { colorway: 'nordic_oak', widthSpan: 1.30, scale: 0.90, shelfTiers: 3, hasRailLamp: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Mahogany Archive', values: { colorway: 'mahogany_copper', widthSpan: 2.00, scale: 1.10, shelfTiers: 5, hasRailLamp: true, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Late Night Reading', values: { colorway: 'walnut_brass', widthSpan: 1.75, scale: 1.0, shelfTiers: 4, hasRailLamp: true, openAmount: 0.60, nightMode: true } },
        alt_silhouette: { label: 'Open Oak Gallery', values: { colorway: 'nordic_oak', widthSpan: 1.55, scale: 1.0, shelfTiers: 4, hasRailLamp: false, openAmount: 0.50, nightMode: false } }
    },
    relatedAssets: ['reading_wingback_armchair', 'banker_library_desk', 'rolling_book_cart', 'brass_globe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'mahogany_copper', 'nordic_oak'], 'walnut_brass');
    const widthSpan = clamp(options.widthSpan, 1.30, 2.00, 1.65);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasRailLamp = options.hasRailLamp !== undefined ? Boolean(options.hasRailLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, widthSpan, scale: S, shelfTiers, hasRailLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#855834', woodDark: '#5C3A20', metal: '#D4A24C', iron: '#3A414A',
            shade: '#2E6F40', grip: '#4A3222', glow: '#FF9E2C',
            books: ['#B53844', '#2F6FD6', '#3B8C5A', '#C88D3B', '#EFE4CE']
        },
        mahogany_copper: {
            wood: '#6D3528', woodDark: '#472119', metal: '#C97B4B', iron: '#2F333B',
            shade: '#2C4A6B', grip: '#3A231C', glow: '#FFB347',
            books: ['#C93B4B', '#3A6B5C', '#8C5E3C', '#43587A', '#E8D8B9']
        },
        nordic_oak: {
            wood: '#C8A477', woodDark: '#9A764B', metal: '#B8C4D0', iron: '#434B56',
            shade: '#C95A49', grip: '#525964', glow: '#FFE599',
            books: ['#3B7A9E', '#D16B54', '#568C63', '#D9A74A', '#F4EDE1']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

    const shelfW = widthSpan * S;
    const shelfH = 2.04 * S;
    const shelfD = 0.40 * S;
    const plinthH = 0.12 * S;
    const crownH = 0.095 * S;
    const sideWallT = 0.048 * S;
    const backWallT = 0.032 * S;
    const innerW = shelfW - sideWallT * 2;
    const innerD = shelfD - backWallT;
    const bayBotY = plinthH;
    const bayTopY = shelfH - crownH;
    const bayTotalH = bayTopY - bayBotY;
    const shelfBoardT = 0.030 * S;
    const tierH = bayTotalH / shelfTiers;
    const railY = bayTopY - 0.036 * S;
    const railZ = shelfD * 0.5 + 0.068 * S;
    const railLen = shelfW + 0.14 * S;
    const rRail = 0.016 * S;
    const ladderW = 0.42 * S;
    const ladderHalfW = 0.19 * S;
    const rCaster = 0.032 * S;
    const rRoller = 0.026 * S;
    const botY = rCaster;
    const botZ = railZ + 0.46 * S;
    const slideHalfTravel = Math.max(0.18 * S, shelfW * 0.5 - ladderW * 0.5 - 0.06 * S);
    const slideStroke = slideHalfTravel * 2;

    const L = strictLayout({
        S, shelfW, shelfH, shelfD, plinthH, crownH, sideWallT, backWallT,
        innerW, innerD, bayBotY, bayTopY, bayTotalH, shelfBoardT, tierH,
        railY, railZ, railLen, rRail, ladderW, ladderHalfW,
        rCaster, rRoller, botY, botZ, slideHalfTravel, slideStroke,
        shelfTiers, hasRailLamp: hasRailLamp ? 1 : 0
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_rail_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matShade = makeMat('mat_lamp_shade', 'secondary_trim', {
        color: pal.shade, roughness: 0.42, metalness: 0.08
    });
    const matGrip = makeMat('mat_tread_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const bookMats = pal.books.map((hex, i) => makeMat(`mat_book_${i}`, 'cloth_accent', {
        color: hex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    }));
    const matPages = makeMat('mat_book_pages', 'primary_surface', {
        color: '#F3E9D2', roughness: 0.88, metalness: 0.0
    });

    const plaqueDecal = makeCanvasDecal('mat_back_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2A1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2D28B';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ATELIER ARCHIVE', w * 0.5, h * 0.44, w - 48);
        ctx.font = '24px monospace';
        ctx.fillText('NO. 1894 · BRASS RAIL', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rail_brass) matByName.mat_rail_brass.color.set(p.metal);
        if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_tread_grip) matByName.mat_tread_grip.color.set(p.grip);
        p.books.forEach((hex, idx) => {
            if (matByName[`mat_book_${idx}`]) matByName[`mat_book_${idx}`].color.set(hex);
        });
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.55);
        }
    });

    // 1. Primary Bookcase Massing (Plinth, Sides, Crown, Recessed Back Wainscoting)
    const shelfGroup = makeGroup('bookcase_body');
    animGroup.add(shelfGroup);

    const plinthMain = markNamedPart(makeMesh(
        'shelf_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.024 * S, L.plinthH, L.shelfD + 0.024 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    plinthMain.position.set(0, L.plinthH * 0.5, 0);
    const plinthSkirt = makeMesh(
        'shelf_plinth_skirt',
        makeRoundedBox(L.shelfW + 0.044 * S, 0.032 * S, L.shelfD + 0.044 * S, 0.008 * S, 2, smooth),
        matWoodDark
    );
    plinthSkirt.position.set(0, 0.016 * S, 0);
    shelfGroup.add(plinthMain, plinthSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(
            `shelf_side_${tag}`,
            makeRoundedBox(L.sideWallT, L.bayTotalH + 0.012 * S, L.shelfD, 0.010 * S, 2, smooth),
            matWood
        ));
        sideWall.position.set(sgn * (L.shelfW * 0.5 - L.sideWallT * 0.5), L.bayBotY + L.bayTotalH * 0.5, 0);
        const sideTrim = makeMesh(
            `shelf_side_pilaster_${tag}`,
            makeRoundedBox(L.sideWallT * 0.72, L.bayTotalH - 0.02 * S, 0.018 * S, 0.005 * S, 1, smooth),
            matWoodDark
        );
        sideTrim.position.set(sgn * (L.shelfW * 0.5 - L.sideWallT * 0.5), L.bayBotY + L.bayTotalH * 0.5, L.shelfD * 0.5 + 0.006 * S);
        shelfGroup.add(sideWall, sideTrim);
    }

    const backPanel = markNamedPart(makeMesh(
        'shelf_back_wainscoting',
        makeRecessedPanel(L.shelfW - 0.024 * S, L.bayTotalH + 0.012 * S, L.backWallT, 0.065 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, L.bayBotY + L.bayTotalH * 0.5, -L.shelfD * 0.5 + L.backWallT * 0.5);
    shelfGroup.add(backPanel);

    // Back structural brace battens & brass maker plaque (BACK 3/4 polish)
    for (let i = 1; i < L.shelfTiers; i++) {
        const by = L.bayBotY + i * L.tierH;
        const batten = makeMesh(
            `shelf_back_batten_${i}`,
            makeRoundedBox(L.shelfW - 0.08 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, smooth),
            matWood
        );
        batten.position.set(0, by, -L.shelfD * 0.5 - 0.006 * S);
        shelfGroup.add(batten);
    }
    const backPlaque = makeMesh(
        'shelf_back_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.012 * S, 0.004 * S, 1, smooth)),
        matBrass
    );
    mountOnBounds(backPlaque, backPanel, '-z', 0.002 * S, [0, L.bayTotalH * 0.22, 0], shelfGroup);
    mountSurfaceDecal('shelf_back_plaque_face', backPlaque, plaqueDecal, [0.21 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.003 * S });

    // Crown cornice
    const crownFrieze = markNamedPart(makeMesh(
        'shelf_crown_frieze',
        makeRoundedBox(L.shelfW + 0.022 * S, L.crownH * 0.56, L.shelfD + 0.022 * S, 0.010 * S, 2, smooth),
        matWoodDark
    ));
    crownFrieze.position.set(0, L.bayTopY + L.crownH * 0.28, 0);
    const crownCap = markNamedPart(makeMesh(
        'shelf_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.062 * S, L.crownH * 0.48, L.shelfD + 0.062 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    crownCap.position.set(0, L.shelfH - L.crownH * 0.24, 0);
    shelfGroup.add(crownFrieze, crownCap);

    // Center vertical divider (inset cleanly behind shelf board front edges)
    const centerDiv = makeMesh(
        'shelf_center_divider',
        makeRoundedBox(0.028 * S, L.bayTotalH + 0.010 * S, L.innerD - 0.028 * S, 0.006 * S, 1, smooth),
        matWood
    );
    centerDiv.position.set(0, L.bayBotY + L.bayTotalH * 0.5, L.backWallT * 0.5 - 0.008 * S);
    shelfGroup.add(centerDiv);

    // Horizontal shelf boards + brass index label frames
    for (let t = 1; t < L.shelfTiers; t++) {
        const sy = L.bayBotY + t * L.tierH;
        const board = markNamedPart(makeMesh(
            `shelf_board_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, L.shelfBoardT, L.innerD - 0.014 * S, 0.006 * S, 2, smooth)),
            matWood
        ));
        board.position.set(0, sy, L.backWallT * 0.5 - 0.002 * S);
        shelfGroup.add(board);

        for (const sgn of [-1, 1]) {
            const labelFrame = makeMesh(
                `shelf_label_${t}_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.085 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, smooth),
                matBrass
            );
            labelFrame.position.set(sgn * (L.innerW * 0.25), sy, L.shelfD * 0.5 - 0.004 * S);
            shelfGroup.add(labelFrame);
        }
    }

    // 2. Curated Stylized Books & Library Shelf Decor
    const halfBayW = L.innerW * 0.5 - 0.022 * S;
    for (let t = 0; t < L.shelfTiers; t++) {
        const floorY = t === 0 ? L.bayBotY : (L.bayBotY + t * L.tierH + L.shelfBoardT * 0.5);
        const maxBookH = Math.min(L.tierH - L.shelfBoardT - 0.055 * S, 0.25 * S);
        for (const sgn of [-1, 1]) {
            const bayCenterX = sgn * (L.innerW * 0.25 + 0.006 * S);
            // Reserve top-left or top-right corner for a decorative brass urn/globe
            const hasDecor = (t === L.shelfTiers - 1 && sgn > 0);
            const clusterW = hasDecor ? halfBayW * 0.52 : halfBayW * 0.78;
            let cursorX = bayCenterX - clusterW * 0.5;
            const endX = bayCenterX + clusterW * 0.5;
            let bIdx = 0;
            while (cursorX + 0.036 * S < endX && bIdx < 8) {
                const bw = (0.026 + rand() * 0.020) * S;
                const bh = maxBookH * (0.72 + rand() * 0.26);
                const bd = (0.17 + rand() * 0.04) * S;
                const bMat = bookMats[Math.floor(rand() * bookMats.length)];
                const book = makeMesh(
                    `shelf_book_${t}_${sgn > 0 ? 'l' : 'r'}_${bIdx}`,
                    makeRoundedBox(bw, bh, bd, 0.004 * S, 1, 2.3),
                    bMat
                );
                const lean = (bIdx === 0 || bIdx === 7) ? 0 : (rand() - 0.5) * 0.06;
                book.position.set(cursorX + bw * 0.5, floorY + bh * 0.5 - 0.002 * S, 0.02 * S + (rand() - 0.5) * 0.025 * S);
                book.rotation.z = lean;
                shelfGroup.add(book);
                cursorX += bw + 0.006 * S;
                bIdx++;
            }
            if (hasDecor) {
                const urnGeo = makeLatheProfile([
                    [0, 0], [0.042 * S, 0], [0.048 * S, 0.02 * S], [0.028 * S, 0.045 * S],
                    [0.064 * S, 0.11 * S], [0.058 * S, 0.17 * S], [0.032 * S, 0.20 * S],
                    [0.042 * S, 0.22 * S], [0, 0.22 * S]
                ], 14);
                const urn = makeMesh('shelf_decor_urn', urnGeo, matBrass);
                urn.position.set(bayCenterX + halfBayW * 0.28, floorY - 0.002 * S, 0.02 * S);
                shelfGroup.add(urn);
                urnGeo.dispose();
            }
        }
    }

    // Horizontal stacked tomes accent on bottom-right bay
    const stackFloorY = L.bayBotY;
    for (let k = 0; k < 2; k++) {
        const flatBook = makeMesh(
            `shelf_flat_tome_${k}`,
            makeRoundedBox(0.18 * S, 0.032 * S, 0.22 * S, 0.005 * S, 1, 2.3),
            k === 0 ? bookMats[0] : matPages
        );
        flatBook.position.set(-L.innerW * 0.26, stackFloorY + 0.015 * S + k * 0.030 * S, 0.05 * S);
        flatBook.rotation.y = (k === 0 ? 0.12 : -0.08);
        shelfGroup.add(flatBook);
    }

    // 3. Brushed Brass Sliding Track Rail & Mounting Brackets
    const railGeo = makeLatheProfile([
        [0, -L.railLen * 0.5], [L.rRail, -L.railLen * 0.5],
        [L.rRail, L.railLen * 0.5], [0, L.railLen * 0.5]
    ], 12);
    const railBar = markNamedPart(makeMesh('sliding_track_rail', railGeo, matBrass));
    railBar.rotation.z = -Math.PI * 0.5;
    railBar.position.set(0, L.railY, L.railZ);
    shelfGroup.add(railBar);
    railGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rRail * 1.35, 0], [L.rRail * 1.45, 0.016 * S],
        [L.rRail * 0.95, 0.026 * S], [L.rRail * 1.30, 0.044 * S],
        [L.rRail * 0.85, 0.060 * S], [0, 0.066 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const finial = makeMesh(`rail_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        finial.position.set(sgn * (L.railLen * 0.5 - 0.004 * S), L.railY, L.railZ);
        shelfGroup.add(finial);
    }
    finialGeo.dispose();

    const bracketCount = widthSpan >= 1.80 ? 4 : 3;
    const rosetteGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.012 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (let b = 0; b < bracketCount; b++) {
        const u = bracketCount === 1 ? 0.5 : b / (bracketCount - 1);
        const bx = (-L.shelfW * 0.44) + u * (L.shelfW * 0.88);
        makeStrutBetween(
            `rail_bracket_arm_${b}`,
            [bx, L.railY, L.shelfD * 0.5 - 0.012 * S],
            [bx, L.railY, L.railZ],
            0.010 * S, matBrass, { parent: shelfGroup, embed: 0.010 * S }
        );
        const rosette = makeMesh(`rail_bracket_rosette_${b}`, rosetteGeo, matBrass);
        rosette.rotation.x = Math.PI * 0.5;
        rosette.position.set(bx, L.railY, L.shelfD * 0.5);
        shelfGroup.add(rosette);
    }
    rosetteGeo.dispose();

    // 4. Optional Dual Brass Library Sconce Lamps (hasRailLamp structure knob)
    if (hasRailLamp) {
        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.026 * S, 0.095 * S], [0.042 * S, 0.072 * S],
            [0.088 * S, 0.008 * S], [0.094 * S, 0], [0.082 * S, 0],
            [0.036 * S, 0.068 * S], [0, 0.074 * S]
        ], 14);
        const bulbGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.shelfW * 0.31);
            const ly = L.shelfH - L.crownH * 0.35;
            const lz = L.shelfD * 0.5 + 0.024 * S;

            const wallPlate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.072 * S, 0.048 * S, 0.020 * S, 0.006 * S, 1, smooth), matBrass);
            wallPlate.position.set(lx, ly, lz);
            shelfGroup.add(wallPlate);

            const armGeo = makeTaperedTube([
                [lx, ly, lz - 0.005 * S],
                [lx, ly + 0.065 * S, lz + 0.095 * S],
                [lx, ly + 0.082 * S, lz + 0.195 * S],
                [lx, ly + 0.035 * S, lz + 0.235 * S]
            ], 0.009 * S, 12, 8);
            const armMesh = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
            const shade = markNamedPart(makeMesh(`sconce_shade_${tag}`, shadeGeo, matShade));
            shade.position.set(lx, ly - 0.042 * S, lz + 0.238 * S);
            shade.rotation.x = -0.24;
            const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, ly - 0.020 * S, lz + 0.232 * S);
            shelfGroup.add(armMesh, shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // 5. Articulated Sliding Ladder (Zeroed prismatic_slide pivot + preview offset group)
    const ladderPivot = markNamedPart(mountPivotAtLocal('ladder_slide_pivot', animGroup, [-L.slideHalfTravel, 0, 0], {
        role: 'ladder_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [0, L.slideStroke] },
        defaultOpenRatio: openAmount
    }));
    const ladderOff = makeOffsetGroup(ladderPivot, 'ladder_slide_offset', { pos: [openAmount * L.slideStroke, 0, 0] });

    const dy = L.railY - L.botY;
    const dz = L.botZ - L.railZ;
    const stileLen = Math.hypot(dy, dz);
    const tiltRad = -Math.atan2(dz, dy);
    const midY = (L.botY + L.railY) * 0.5;
    const midZ = (L.botZ + L.railZ) * 0.5;

    // Left & right solid wood stiles + top curved brass grab handles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.ladderHalfW;
        const stile = markNamedPart(makeMesh(
            `ladder_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, stileLen + 0.06 * S, 0.072 * S, 0.009 * S, 2, smooth)),
            matWood
        ));
        stile.position.set(sx, midY, midZ);
        stile.rotation.x = tiltRad;
        ladderOff.add(stile);

        // Top C-hook brass carriage wrapping cleanly over the sliding rail
        const hookGeo = makeTaperedTube([
            [sx, L.railY - 0.065 * S, L.railZ + 0.024 * S],
            [sx, L.railY + 0.015 * S, L.railZ + 0.038 * S],
            [sx, L.railY + 0.062 * S, L.railZ + 0.012 * S],
            [sx, L.railY + 0.060 * S, L.railZ - 0.024 * S],
            [sx, L.railY + 0.016 * S, L.railZ - 0.034 * S]
        ], 0.013 * S, 14, 8);
        const hookMesh = markNamedPart(makeMesh(`ladder_hook_${tag}`, hookGeo, matBrass));
        ladderOff.add(hookMesh);

        // Grooved brass roller pulley sitting on top of the rail
        const rollerGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rRoller, -0.016 * S], [L.rRoller, -0.009 * S],
            [L.rRoller * 0.72, 0], [L.rRoller, 0.009 * S], [L.rRoller, 0.016 * S],
            [0, 0.016 * S]
        ], 12);
        const roller = makeMesh(`ladder_roller_${tag}`, rollerGeo, matBrass);
        roller.rotation.z = Math.PI * 0.5;
        roller.position.set(sx, L.railY + L.rRail + L.rRoller * 0.62, L.railZ);
        ladderOff.add(roller);
        rollerGeo.dispose();

        // Brass mounting cheek plate & bolts on upper stile
        const cheekPlate = makeMesh(
            `ladder_hook_plate_${tag}`,
            makeRoundedBox(0.048 * S, 0.13 * S, 0.022 * S, 0.005 * S, 1, smooth),
            matIron
        );
        cheekPlate.position.set(sx, L.railY - 0.09 * S, L.railZ + 0.048 * S);
        cheekPlate.rotation.x = tiltRad;
        ladderOff.add(cheekPlate);

        // Bottom brass boot ferrule & rolling caster wheel kissing y = 0
        const footBoot = makeMesh(
            `ladder_foot_boot_${tag}`,
            makeRoundedBox(0.048 * S, 0.075 * S, 0.084 * S, 0.008 * S, 1, smooth),
            matBrass
        );
        footBoot.position.set(sx, L.botY + 0.034 * S, L.botZ - 0.008 * S);
        footBoot.rotation.x = tiltRad;
        const casterWheelGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rCaster, -0.014 * S], [L.rCaster, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const casterWheel = markNamedPart(makeMesh(`ladder_caster_wheel_${tag}`, casterWheelGeo, matGrip));
        casterWheel.rotation.z = Math.PI * 0.5;
        casterWheel.position.set(sx, L.rCaster, L.botZ);
        const casterHub = makeMesh(`ladder_caster_hub_${tag}`, makeRoundedBox(0.036 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, smooth), matBrass);
        casterHub.position.set(sx, L.rCaster, L.botZ);
        ladderOff.add(footBoot, casterWheel, casterHub);
        casterWheelGeo.dispose();
    }

    // 6 Horizontal stepping treads with non-slip grip pads & under-step brass tie rods
    const stepCount = 6;
    for (let i = 0; i < stepCount; i++) {
        const u = (i + 1) / (stepCount + 1);
        const sy = L.botY + u * (L.railY - 0.14 * S - L.botY);
        const sz = L.botZ - u * (L.botZ - L.railZ) * ((L.railY - 0.14 * S - L.botY) / dy);

        const tread = markNamedPart(makeMesh(
            `ladder_step_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.ladderHalfW * 2 + 0.012 * S, 0.026 * S, 0.096 * S, 0.007 * S, 2, smooth)),
            matWood
        ));
        tread.position.set(0, sy, sz);
        const gripStrip = makeMesh(
            `ladder_step_grip_${i + 1}`,
            makeRoundedBox(L.ladderHalfW * 1.72, 0.006 * S, 0.060 * S, 0.003 * S, 1, smooth),
            matGrip
        );
        gripStrip.position.set(0, sy + 0.016 * S, sz + 0.006 * S);
        ladderOff.add(tread, gripStrip);

        makeStrutBetween(
            `ladder_tie_rod_${i + 1}`,
            [-L.ladderHalfW - 0.022 * S, sy - 0.020 * S, sz],
            [L.ladderHalfW + 0.022 * S, sy - 0.020 * S, sz],
            0.006 * S, matBrass, { parent: ladderOff, embed: 0.004 * S }
        );
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.bayBotY + L.tierH + L.shelfBoardT * 0.5, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.bayBotY + L.tierH * 2 + L.shelfBoardT * 0.5, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_2', animGroup, [L.innerW * 0.25, L.bayBotY + L.tierH + L.shelfBoardT * 0.5, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.shelfH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(shelfGroup, { name: 'col_bookcase_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(ladderOff, { name: 'col_sliding_ladder', type: 'box', parentNode: ladderOff, layer: 'prop' });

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