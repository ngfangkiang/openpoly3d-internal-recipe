// Asset: cafe_bookshelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism
// Cozy artisan cafe bookshelf with openable lower cabinet doors, recessed cavities, books & cafe decor

export const meta = {
    id: 'cafe_bookshelf',
    name: 'Cozy Cafe Bookshelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_shelf', 'openable_cabinet', 'surface_placement', 'ambient_lamp'],
    sceneTags: ['cafe', 'bookshelf', 'bookcase', 'furniture', 'interior', 'wood', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_oak', options: ['espresso_oak', 'nordic_latte', 'sage_bistro'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.05 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCafeDecor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Oak Hero', values: { colorway: 'espresso_oak', widthSpan: 1.15, shelfTiers: 3, hasCafeDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Corner Shelf', values: { colorway: 'nordic_latte', widthSpan: 0.90, shelfTiers: 2, hasCafeDecor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sage Library', values: { colorway: 'sage_bistro', widthSpan: 1.45, shelfTiers: 4, hasCafeDecor: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Glow', values: { colorway: 'espresso_oak', widthSpan: 1.20, shelfTiers: 3, hasCafeDecor: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Nordic Open Rack', values: { colorway: 'nordic_latte', widthSpan: 1.30, shelfTiers: 4, hasCafeDecor: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_espresso_bar', 'bistro_wood_chair', 'pastry_display_case', 'cafe_pendant_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_oak', 'nordic_latte', 'sage_bistro'], 'espresso_oak');
    const widthSpan = clamp(options.widthSpan, 0.90, 1.45, 1.15);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasCafeDecor = options.hasCafeDecor !== undefined ? Boolean(options.hasCafeDecor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasCafeDecor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_oak: {
            wood: '#8D5B34', woodDark: '#5E3B20', brass: '#D4A24C', iron: '#3A414A',
            ceramic: '#FFF6E5', terracotta: '#C66B48', leaf: '#4B8B52',
            books: ['#C93B4B', '#2F6FD6', '#3B8C5A', '#D4A24C', '#E8D9C0'],
            chalkBg: '#27312D', glow: '#FF9E2C'
        },
        nordic_latte: {
            wood: '#CFA97E', woodDark: '#9A744D', brass: '#C7A15A', iron: '#4B525C',
            ceramic: '#F7F1E3', terracotta: '#D27D56', leaf: '#5C9B60',
            books: ['#4E7A9E', '#D98A4E', '#6E9B78', '#C85A53', '#EFE7D6'],
            chalkBg: '#2F363C', glow: '#FFB84D'
        },
        sage_bistro: {
            wood: '#627A67', woodDark: '#445849', brass: '#D8AB54', iron: '#343B3A',
            ceramic: '#FFF8EB', terracotta: '#C9704E', leaf: '#3D7E4A',
            books: ['#B84A39', '#D9A74A', '#3B5E7A', '#EFE3CE', '#7B4F3A'],
            chalkBg: '#232C28', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_oak;

    const L = strictLayout({
        S,
        shelfTiers,
        hasCafeDecor: hasCafeDecor ? 1 : 0,
        totalW: widthSpan * S,
        cabD: 0.40 * S,
        upperD: 0.33 * S,
        legH: 0.14 * S,
        plinthH: 0.048 * S,
        cabH: 0.52 * S,
        ledgeThick: 0.044 * S,
        tierH: 0.30 * S,
        shelfThick: 0.028 * S,
        stileW: 0.042 * S,
        backThick: 0.024 * S,
        crownH: 0.068 * S,
        doorThick: 0.026 * S,
        doorGap: 0.008 * S,
        wallT: 0.036 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const cabBaseY = L.legH + L.plinthH;
    const ledgeY = cabBaseY + L.cabH;
    const upperStartY = ledgeY + L.ledgeThick;
    const upperH = L.shelfTiers * L.tierH;
    const crownBaseY = upperStartY + upperH;
    const upperZ = -(L.cabD - L.upperD) * 0.5;
    const innerUpperW = L.totalW - L.stileW * 2;

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm' });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84 });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.15, metalness: 0.06, surfaceFinish: 'glossy' });
    const matTerracotta = makeMat('mat_cafe_pot', 'stone_mineral', { color: pal.terracotta, roughness: 0.88, metalness: 0.02 });
    const matLeaf = makeMat('mat_cafe_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.54, metalness: 0.02 });
    const matSoil = makeMat('mat_cafe_soil', 'stone_mineral', { color: '#4A3728', roughness: 0.92, metalness: 0.0 });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const bookMats = pal.books.map((hex, i) =>
        makeMat(`mat_book_${i}`, 'cloth_accent', { color: hex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' })
    );
    const matPages = makeMat('mat_book_pages', 'primary_surface', { color: '#F5EBD6', roughness: 0.88, metalness: 0.0 });

    const matChalkSign = makeCanvasDecal('mat_cafe_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.chalkBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8D9B5';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAFE & BOOKS', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('READ · SIP · UNWIND', w * 0.5, h * 0.73, w - 64);
    }, { width: 512, height: 192, roughness: 0.82, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_oak;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_pot) matByName.mat_cafe_pot.color.set(p.terracotta);
        if (matByName.mat_cafe_leaf) matByName.mat_cafe_leaf.color.set(p.leaf);
        p.books.forEach((hex, i) => {
            if (matByName[`mat_book_${i}`]) matByName[`mat_book_${i}`].color.set(hex);
        });
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_shelf_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Wood Legs + Brass Ferrules + Continuous Base Plinth
    const rLegBot = 0.017 * S;
    const rLegTop = 0.032 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rLegBot, 0], [0.021 * S, 0.038 * S],
        [0.029 * S, L.legH * 0.65], [rLegTop, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [rLegBot + 0.002 * S, 0], [0.0225 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);

    const legInsetX = L.totalW * 0.5 - 0.075 * S;
    const legInsetZ = L.cabD * 0.5 - 0.068 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`shelf_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legInsetX, 0, sz * legInsetZ);
            const ferrule = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legInsetX, 0, sz * legInsetZ);
            animGroup.add(leg, ferrule);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinth = markNamedPart(makeMesh('shelf_base_plinth', makeRoundedBox(L.totalW - 0.016 * S, L.plinthH, L.cabD - 0.016 * S, 0.012 * S, 2, smooth), matWoodDark));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Cabinet with True Recessed Cavity (+Z) & Interior Props
    const cabBodyW = L.totalW - 0.024 * S;
    const cabBodyD = L.cabD - 0.024 * S;
    const cabBody = markNamedPart(makeMesh(
        'cabinet_body_recessed',
        makeRecessedPanel(cabBodyW, L.cabH, cabBodyD, L.wallT, cabBodyD - 0.048 * S, 0.010 * S, { face: '+z' }),
        matWood
    ));
    cabBody.position.set(0, cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(cabBody);

    const cabInnerW = cabBodyW - L.wallT * 2;
    const cabInnerD = cabBodyD - 0.062 * S;
    const cabInnerShelf = makeMesh('cabinet_inner_shelf', makeRoundedBox(cabInnerW - 0.008 * S, 0.022 * S, cabInnerD - 0.02 * S, 0.006 * S, 1, 2.5), matWoodDark);
    cabInnerShelf.position.set(0, cabBaseY + L.cabH * 0.48, -0.008 * S);
    const cabDivider = makeMesh('cabinet_inner_divider', makeRoundedBox(0.022 * S, L.cabH - L.wallT * 2 + 0.008 * S, cabInnerD - 0.03 * S, 0.005 * S, 1, 2.5), matWoodDark);
    cabDivider.position.set(0, cabBaseY + L.cabH * 0.5, -0.012 * S);
    animGroup.add(cabInnerShelf, cabDivider);

    // Coffee bean canisters stored inside lower cabinet
    const rTin = 0.048 * S;
    const tinGeo = makeLatheProfile([
        [0, 0], [rTin, 0], [rTin, 0.145 * S], [rTin * 0.94, 0.155 * S], [0, 0.155 * S]
    ], 10);
    const tinLidGeo = makeLatheProfile([
        [0, 0.152 * S], [rTin * 1.04, 0.152 * S], [rTin * 1.04, 0.172 * S], [0, 0.176 * S]
    ], 10);
    for (const [idx, tx] of [-cabInnerW * 0.24, cabInnerW * 0.22].entries()) {
        const tin = makeMesh(`cabinet_coffee_tin_${idx + 1}`, tinGeo, idx === 0 ? matCeramic : matTerracotta);
        tin.position.set(tx, cabBaseY + L.cabH * 0.49 + 0.011 * S, -0.01 * S);
        const tinLid = makeMesh(`cabinet_coffee_tin_lid_${idx + 1}`, tinLidGeo, matBrass);
        tinLid.position.set(tx, cabBaseY + L.cabH * 0.49 + 0.011 * S, -0.01 * S);
        animGroup.add(tin, tinLid);
    }
    tinGeo.dispose();
    tinLidGeo.dispose();

    // 3. Articulated Twin Lower Cabinet Doors (door_l_pivot at +X, door_r_pivot at -X)
    const doorW = (cabBodyW - L.wallT * 1.2 - L.doorGap * 3) * 0.5;
    const doorH = L.cabH - L.wallT * 1.1;
    const doorHingeX = cabBodyW * 0.5 - L.wallT * 0.6;
    const doorHingeZ = cabBodyD * 0.5 + L.doorThick * 0.48;
    const doorCenterY = cabBaseY + L.cabH * 0.5;
    const maxDoorRad = (105 * Math.PI) / 180;
    const openRad = openAmount * maxDoorRad;

    const rKnob = 0.016 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.007 * S, 0.016 * S], [rKnob, 0.022 * S], [rKnob * 0.92, 0.032 * S], [0, 0.034 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(
            `door_${side}_pivot`,
            animGroup,
            [sgn * doorHingeX, doorCenterY, doorHingeZ],
            {
                role: 'cabinet_door',
                kind: 'rigid_pivot',
                axes: ['y'],
                limitsDeg: { y: side === 'l' ? [0, 105] : [-105, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * openRad, 0]
        });

        const panelGeo = makeRecessedPanel(doorW, doorH, L.doorThick, 0.036 * S, 0.010 * S, 0.006 * S, { face: '+z' });
        const doorPanel = markNamedPart(makeMesh(`cabinet_door_${side}`, panelGeo, matWood));
        doorPanel.position.set(-sgn * (doorW * 0.5 + L.doorGap * 0.5), 0, 0);

        const knob = makeMesh(`cabinet_knob_${side}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(-sgn * (doorW - 0.045 * S), 0.04 * S, L.doorThick * 0.5 - 0.002 * S);

        doorOff.add(doorPanel, knob);

        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const hinge = makeMesh(`cabinet_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.018 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.5), matBrass);
            hinge.position.set(0, hy, -0.004 * S);
            doorOff.add(hinge);
        }
    }
    knobGeo.dispose();

    // 4. Stepped Credenza Ledge Separating Cabinet & Upper Open Shelves
    const ledge = markNamedPart(makeMesh(
        'shelf_credenza_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.024 * S, L.ledgeThick, L.cabD + 0.020 * S, 0.014 * S, 2, smooth)),
        matWoodDark
    ));
    ledge.position.set(0, ledgeY + L.ledgeThick * 0.5, 0.004 * S);
    animGroup.add(ledge);

    // 5. Upper Open Bookshelf Frame, Back Wainscot & Cable Channel (Back-3/4 Polish)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(
            `shelf_side_stile_${tag}`,
            makeRoundedBox(L.stileW, upperH + 0.02 * S, L.upperD, 0.010 * S, 2, smooth),
            matWood
        ));
        stile.position.set(sgn * (L.totalW * 0.5 - L.stileW * 0.5), upperStartY + upperH * 0.5, upperZ);
        animGroup.add(stile);
    }

    const backPanel = markNamedPart(makeMesh(
        'shelf_back_panel',
        makeRecessedPanel(L.totalW - L.stileW * 1.4, upperH + 0.016 * S, L.backThick, 0.042 * S, 0.010 * S, 0.005 * S, { face: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, upperStartY + upperH * 0.5, upperZ - L.upperD * 0.5 + L.backThick * 0.5);
    animGroup.add(backPanel);

    const rearCabWainscot = makeMesh(
        'cabinet_rear_wainscot',
        makeRecessedPanel(cabBodyW - 0.06 * S, L.cabH - 0.05 * S, 0.018 * S, 0.036 * S, 0.008 * S, 0.004 * S, { face: '-z' }),
        matWoodDark
    );
    rearCabWainscot.position.set(0, cabBaseY + L.cabH * 0.5, -cabBodyD * 0.5 - 0.006 * S);
    animGroup.add(rearCabWainscot);

    const rearCableChannel = makeMesh(
        'shelf_rear_cable_channel',
        makeRoundedBox(0.032 * S, upperH + L.cabH * 0.85, 0.018 * S, 0.005 * S, 1, 2.5),
        matIron
    );
    rearCableChannel.position.set(L.totalW * 0.22, cabBaseY + (upperH + L.cabH * 0.85) * 0.5, upperZ - L.upperD * 0.5 - 0.008 * S);
    animGroup.add(rearCableChannel);

    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(
            `shelf_wall_bracket_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.046 * S, 0.026 * S, 0.032 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        bracket.position.set(sgn * (L.totalW * 0.34), crownBaseY - 0.025 * S, upperZ - L.upperD * 0.5 - 0.012 * S);
        animGroup.add(bracket);
    }

    // 6. Upper Shelf Planks, Brass Edge Strips & Curated Cafe Books
    for (let t = 0; t < L.shelfTiers; t++) {
        const tierBotY = upperStartY + t * L.tierH;
        if (t > 0) {
            const plank = markNamedPart(makeMesh(
                `shelf_plank_${t}`,
                makeRoundedBox(innerUpperW + 0.012 * S, L.shelfThick, L.upperD - 0.018 * S, 0.008 * S, 1, smooth),
                matWood
            ));
            plank.position.set(0, tierBotY - L.shelfThick * 0.5, upperZ + 0.004 * S);
            const trimBar = makeMesh(
                `shelf_brass_trim_${t}`,
                makeRoundedBox(innerUpperW - 0.02 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.6),
                matBrass
            );
            trimBar.position.set(0, tierBotY - L.shelfThick * 0.5, upperZ + L.upperD * 0.5 - 0.004 * S);
            animGroup.add(plank, trimBar);
        }

        // Populate books on each tier with organic micro-tilts and horizontal stacks
        const usableW = innerUpperW - 0.07 * S;
        const leftStart = -usableW * 0.5;
        const decorReserve = (hasCafeDecor && (t === 0 || t === L.shelfTiers - 1)) ? usableW * 0.34 : 0;
        const bookSpan = usableW - decorReserve;
        const bookCount = Math.max(4, Math.floor(bookSpan / (0.044 * S)));
        let cursorX = leftStart + (t % 2 === 1 ? 0.03 * S : 0.01 * S);

        for (let b = 0; b < bookCount; b++) {
            const bw = (0.026 + rand() * 0.016) * S;
            const bh = (0.165 + rand() * 0.068) * S;
            const bd = (0.175 + rand() * 0.035) * S;
            if (cursorX + bw > leftStart + bookSpan) break;

            const isLeaning = b === bookCount - 1 && t % 2 === 0;
            const bMat = bookMats[(t * 3 + b) % bookMats.length];
            const book = makeMesh(
                `book_t${t + 1}_${b + 1}`,
                makeRoundedBox(bw, bh, bd, 0.004 * S, 1, 2.4),
                bMat
            );
            const pages = makeMesh(
                `book_pages_t${t + 1}_${b + 1}`,
                makeRoundedBox(bw * 0.72, bh * 0.90, bd * 0.92, 0.002 * S, 1, 2.6),
                matPages
            );
            const tiltZ = isLeaning ? -0.18 : (rand() - 0.5) * 0.055;
            const bx = cursorX + bw * 0.5 + (isLeaning ? 0.022 * S : 0);
            const by = tierBotY + bh * 0.5 - (isLeaning ? 0.005 * S : 0.001 * S);
            const bz = upperZ + (rand() - 0.5) * 0.024 * S + 0.018 * S;
            book.position.set(bx, by, bz);
            book.rotation.set(0, (rand() - 0.5) * 0.06, tiltZ);
            pages.position.set(bx, by, bz - 0.008 * S);
            pages.rotation.copy(book.rotation);
            animGroup.add(book, pages);
            cursorX += bw + 0.0045 * S;
        }

        // Brass L-bookend on alternate tiers
        if (t % 2 === 1) {
            const beX = Math.min(cursorX + 0.018 * S, usableW * 0.44);
            const beVert = makeMesh(`bookend_v_${t + 1}`, makeRoundedBox(0.010 * S, 0.13 * S, 0.095 * S, 0.003 * S, 1, 2.5), matBrass);
            beVert.position.set(beX, tierBotY + 0.065 * S, upperZ + 0.015 * S);
            const beFoot = makeMesh(`bookend_f_${t + 1}`, makeRoundedBox(0.068 * S, 0.008 * S, 0.095 * S, 0.002 * S, 1, 2.5), matBrass);
            beFoot.position.set(beX + 0.028 * S, tierBotY + 0.004 * S, upperZ + 0.015 * S);
            animGroup.add(beVert, beFoot);
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [usableW * 0.30, tierBotY, upperZ + 0.02 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup', 'tome']
        });
    }

    // 7. Stepped Crown Cornice (Two Non-Coplanar Tiers for Top-Down Polish)
    const crownLow = markNamedPart(makeMesh(
        'shelf_crown_lower',
        makeRoundedBox(L.totalW + 0.036 * S, L.crownH * 0.52, L.upperD + 0.032 * S, 0.012 * S, 2, smooth),
        matWood
    ));
    crownLow.position.set(0, crownBaseY + L.crownH * 0.26, upperZ + 0.006 * S);

    const crownTop = markNamedPart(makeMesh(
        'shelf_crown_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.068 * S, L.crownH * 0.50, L.upperD + 0.060 * S, 0.014 * S, 2, smooth)),
        matWoodDark
    ));
    crownTop.position.set(0, crownBaseY + L.crownH * 0.76, upperZ + 0.010 * S);
    animGroup.add(crownLow, crownTop);

    const topSurfaceY = crownBaseY + L.crownH;

    // 8. Curated Cafe Decor (Chalkboard Sign, Brass Sconce Lamp, Pour-Over Set, Potted Plant)
    if (hasCafeDecor) {
        // 8a. Framed Cafe Chalkboard Pediment Sign on Top Crown
        const signW = Math.min(0.58 * S, L.totalW * 0.52);
        const signH = 0.21 * S;
        const signFrame = markNamedPart(makeMesh(
            'cafe_sign_frame',
            makeRoundedBox(signW, signH, 0.034 * S, 0.010 * S, 2, smooth),
            matWoodDark
        ));
        mountOnBounds(signFrame, crownTop, '+y', 0.010 * S, [-L.totalW * 0.10, 0, 0.02 * S], animGroup);
        mountSurfaceDecal('cafe_sign_face', signFrame, matChalkSign, [signW * 0.88, signH * 0.80], {
            face: '+z', surfaceOffset: 0.0045
        });

        // 8b. Warm Brass Reading Sconce Lamp + Localized Under-Crown Accent Strip
        const lampX = -L.totalW * 0.10;
        const lampMountY = crownBaseY + L.crownH * 0.30;
        const lampMountZ = upperZ + L.upperD * 0.5 + 0.022 * S;
        const lampPlate = makeMesh('sconce_wall_plate', makeRoundedBox(0.068 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.5), matBrass);
        lampPlate.position.set(lampX, lampMountY, lampMountZ);
        animGroup.add(lampPlate);

        const armPts = [
            [lampX, lampMountY, lampMountZ + 0.004 * S],
            [lampX, lampMountY + 0.055 * S, lampMountZ + 0.085 * S],
            [lampX, lampMountY + 0.038 * S, lampMountZ + 0.165 * S]
        ];
        const armMesh = makeMesh('sconce_goose_arm', makeTaperedTube(armPts, [0.009 * S, 0.008 * S, 0.007 * S], 10, 8), matBrass);
        animGroup.add(armMesh);

        const shadeGeo = makeLatheProfile([
            [0.016 * S, 0.065 * S], [0.058 * S, 0], [0.050 * S, 0], [0.012 * S, 0.058 * S]
        ], 12);
        const shade = markNamedPart(makeMesh('sconce_brass_shade', shadeGeo, matBrass));
        shade.position.set(lampX, lampMountY - 0.022 * S, lampMountZ + 0.165 * S);
        shade.rotation.x = -0.22;
        const bulb = makeMesh('sconce_warm_bulb', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        bulb.position.set(lampX, lampMountY - 0.004 * S, lampMountZ + 0.160 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();

        const ledStrip = makeMesh('shelf_under_glow_bar', makeRoundedBox(innerUpperW * 0.72, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlow, false);
        ledStrip.position.set(0, crownBaseY - 0.006 * S, upperZ + L.upperD * 0.5 - 0.048 * S);
        animGroup.add(ledStrip);

        // 8c. Ceramic Pour-Over Carafe & Latte Mugs on First Open Tier
        const rPot = 0.046 * S;
        const carafeGeo = makeLatheProfile([
            [0, 0], [rPot, 0], [rPot * 0.92, 0.075 * S], [rPot * 0.54, 0.135 * S],
            [rPot * 0.64, 0.160 * S], [0, 0.160 * S]
        ], 10);
        const carafeX = innerUpperW * 0.30;
        const carafeZ = upperZ + 0.03 * S;
        const carafe = makeMesh('cafe_pourover_carafe', carafeGeo, matCeramic);
        carafe.position.set(carafeX, upperStartY - 0.002 * S, carafeZ);
        const carafeCollar = makeMesh('cafe_pourover_collar', makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.010 * S, 1, 2.4), matWoodDark);
        carafeCollar.position.set(carafeX, upperStartY + 0.105 * S, carafeZ);
        animGroup.add(carafe, carafeCollar);
        carafeGeo.dispose();

        const rMug = 0.032 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug * 0.88, 0], [rMug, 0.072 * S], [rMug * 0.84, 0.072 * S], [0, 0.062 * S]
        ], 10);
        const mugX = carafeX + 0.095 * S;
        const mug = makeMesh('cafe_latte_mug', mugGeo, matCeramic);
        mug.position.set(mugX, upperStartY - 0.002 * S, carafeZ + 0.02 * S);
        const handlePts = [
            [mugX + rMug * 0.85, upperStartY + 0.055 * S, carafeZ + 0.02 * S],
            [mugX + rMug * 1.48, upperStartY + 0.044 * S, carafeZ + 0.02 * S],
            [mugX + rMug * 1.44, upperStartY + 0.022 * S, carafeZ + 0.02 * S],
            [mugX + rMug * 0.82, upperStartY + 0.016 * S, carafeZ + 0.02 * S]
        ];
        const mugHandle = makeMesh('cafe_latte_mug_handle', makeTaperedTube(handlePts, 0.0055 * S, 8, 6), matCeramic);
        animGroup.add(mug, mugHandle);
        mugGeo.dispose();

        // 8d. Asymmetric Terracotta Potted Trailing Plant on Top-Right Crown
        const plantX = L.totalW * 0.34;
        const plantZ = upperZ + 0.02 * S;
        const rPlanter = 0.068 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [rPlanter * 0.72, 0], [rPlanter, 0.115 * S],
            [rPlanter * 1.08, 0.118 * S], [rPlanter * 1.08, 0.142 * S], [0, 0.142 * S]
        ], 10);
        const pot = markNamedPart(makeMesh('cafe_terracotta_pot', potGeo, matTerracotta));
        pot.position.set(plantX, topSurfaceY - 0.004 * S, plantZ);
        const soil = makeMesh('cafe_pot_soil', makeSmoothBlob(rPlanter * 0.78, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.35, seed: 11 }), matSoil);
        soil.position.set(plantX, topSurfaceY + 0.132 * S, plantZ);
        animGroup.add(pot, soil);
        potGeo.dispose();

        const foliageOffsets = [
            [0, 0.195, 0, 0.056], [-0.042, 0.185, 0.032, 0.044], [0.046, 0.180, -0.022, 0.046],
            [0.058, 0.142, 0.048, 0.038], [0.072, 0.095, 0.066, 0.034], [0.080, 0.045, 0.075, 0.030],
            [-0.030, 0.175, -0.044, 0.042]
        ];
        for (const [idx, [fx, fy, fz, fr]] of foliageOffsets.entries()) {
            const leaf = makeMesh(
                `cafe_plant_leaf_${idx + 1}`,
                makeSmoothBlob(fr * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 20 + idx }),
                matLeaf
            );
            leaf.position.set(plantX + fx * S, topSurfaceY + fy * S, plantZ + fz * S);
            leaf.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
            animGroup.add(leaf);
        }
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, upperStartY, L.cabD * 0.5 - 0.035 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, cabBaseY + L.wallT, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, topSurfaceY, upperZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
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