// Asset: artisan_lounge_armchair | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan walnut & upholstered wingback lounge armchair with reclining backrest,
// pull-out footrest slide, brass side lever, rear slatted panel, throw pillow, and reading sconce.

export const meta = {
    id: 'artisan_lounge_armchair',
    name: 'Artisan Lounge Armchair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'reclining_backrest', 'pullout_footrest', 'surface_placement'],
    sceneTags: ['armchair', 'chair', 'lounge', 'seating', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_sage', options: ['walnut_sage', 'cognac_leather', 'nordic_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.86, min: 0.74, max: 1.02, step: 0.07 },
        hasWingback: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Sage Wingback', values: { colorway: 'walnut_sage', accentColor: '', widthSpan: 0.86, hasWingback: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Chair', values: { colorway: 'nordic_cream', accentColor: '', widthSpan: 0.74, hasWingback: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cognac Recliner', values: { colorway: 'cognac_leather', accentColor: '', widthSpan: 1.02, hasWingback: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Nook', values: { colorway: 'walnut_sage', accentColor: '#FF9E2C', widthSpan: 0.93, hasWingback: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Side Lounge Chair', values: { colorway: 'cognac_leather', accentColor: '#FFD166', widthSpan: 0.86, hasWingback: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_coffee_table', 'cozy_floor_lamp', 'walnut_bookshelf', 'knitted_ottoman_pouf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_sage', 'cognac_leather', 'nordic_cream'], 'walnut_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.74, 1.02, 0.86);
    const hasWingback = options.hasWingback !== undefined ? Boolean(options.hasWingback) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasWingback, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_sage: { fabric: '#4E6E5D', piping: '#3A5447', wood: '#7A4F2B', leather: '#8C5332', pillow: '#D9A05B', brass: '#D4A24C', steel: '#525964', book: '#C93B4B', glow: '#FF9E2C' },
        cognac_leather: { fabric: '#9E542B', piping: '#6E3618', wood: '#5A3820', leather: '#4B3224', pillow: '#E6D5B8', brass: '#D9AB52', steel: '#3A414A', book: '#2F6FD6', glow: '#FFB347' },
        nordic_cream: { fabric: '#E8DFD1', piping: '#C9BCA8', wood: '#C8A476', leather: '#9B6E46', pillow: '#3B6E8C', brass: '#B8C4D0', steel: '#5C6470', book: '#3B8C5A', glow: '#FFF0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chairW = widthSpan * S;
    const armW = 0.095 * S;
    const seatW = chairW - armW * 2;
    const chairD = 0.84 * S;
    const legH = 0.23 * S;
    const apronH = 0.12 * S;
    const apronY = legH + apronH * 0.5 - 0.015 * S;
    const cushionH = 0.135 * S;
    const seatTopY = apronY + apronH * 0.5 + cushionH - 0.012 * S;
    const armTopY = seatTopY + 0.185 * S;
    const backH = 0.56 * S;
    const backD = 0.145 * S;
    const backShellD = 0.036 * S;

    const L = strictLayout({
        S, chairW, armW, seatW, chairD, legH, apronH, apronY,
        cushionH, seatTopY, armTopY, backH, backD, backShellD,
        seatD: 0.60 * S,
        footrestStroke: 0.28 * S,
        reclineMaxRad: 0.34,
        hasWingback
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
    const matFabric = makeMat('mat_armchair_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.85, metalness: 0.02,
        microTexture: true, microKind: colorway === 'cognac_leather' ? 'leather' : 'cloth_fold',
        normalScale: 0.55, weathering: 'subtle'
    });
    const matPiping = makeMat('mat_armchair_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_armchair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_armchair_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
    });
    const matPillow = makeMat('mat_armchair_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_armchair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_armchair_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBook = makeMat('mat_armchair_book', 'secondary_trim', {
        color: pal.book, roughness: 0.74, metalness: 0.02
    });
    const matPages = makeMat('mat_armchair_pages', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_armchair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_armchair_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2814';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B1B0D';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.42, w - 40);
        ctx.font = '600 20px sans-serif';
        ctx.fillText('EST. 1968 · NO. 042', w * 0.5, h * 0.72, w - 40);
    }, { width: 512, height: 160, roughness: 0.28, metalness: 0.45, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_armchair_fabric) matByName.mat_armchair_fabric.color.set(p.fabric);
        if (matByName.mat_armchair_piping) matByName.mat_armchair_piping.color.set(p.piping);
        if (matByName.mat_armchair_wood) matByName.mat_armchair_wood.color.set(p.wood);
        if (matByName.mat_armchair_leather) matByName.mat_armchair_leather.color.set(p.leather);
        if (matByName.mat_armchair_pillow) matByName.mat_armchair_pillow.color.set(p.pillow);
        if (matByName.mat_armchair_brass) matByName.mat_armchair_brass.color.set(p.brass);
        if (matByName.mat_armchair_steel) matByName.mat_armchair_steel.color.set(p.steel);
        if (matByName.mat_armchair_book) matByName.mat_armchair_book.color.set(p.book);
        if (matByName.mat_armchair_glow) {
            matByName.mat_armchair_glow.color.set(g);
            setDayEmissive(matByName.mat_armchair_glow, g, 0.22);
            setNightEmissive(matByName.mat_armchair_glow, g, 1.55);
        }
    });

    // ---- 1. Turned Walnut Legs, Brass Ferrules & Continuous Apron Frame ----
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.052 * S], [0.032 * S, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.022 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);

    const legX = L.chairW * 0.5 - 0.062 * S;
    const legZf = L.chairD * 0.5 - 0.075 * S;
    const legZb = -L.chairD * 0.5 + 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz > 0 ? legZf : legZb;
            const leg = markNamedPart(makeMesh(`armchair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`armchair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `armchair_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.115 * S, legZb], [sx * legX, 0.115 * S, legZf],
            0.015 * S, matWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'armchair_stretcher_rear',
        [-legX, 0.115 * S, legZb], [legX, 0.115 * S, legZb],
        0.015 * S, matWood, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    const frontBayW = L.seatW + 0.03 * S;
    const frontApron = markNamedPart(makeMesh(
        'armchair_apron_front',
        makeRecessedPanel(frontBayW, L.apronH, 0.075 * S, 0.016 * S, 0.058 * S, 0.005 * S, { upAxis: '+z' }),
        matWood
    ));
    frontApron.position.set(0, L.apronY, L.chairD * 0.5 - 0.075 * S);

    const backApron = makeMesh(
        'armchair_apron_back',
        makeRoundedBox(L.chairW - 0.06 * S, L.apronH, 0.044 * S, 0.008 * S, 2, 2.5),
        matWood
    );
    backApron.position.set(0, L.apronY, -L.chairD * 0.5 + 0.068 * S);

    const seatDeck = makeMesh(
        'armchair_seat_deck',
        makeRoundedBox(L.chairW - 0.08 * S, 0.032 * S, L.chairD - 0.14 * S, 0.008 * S, 1, 2.6),
        matWood
    );
    seatDeck.position.set(0, L.apronY + L.apronH * 0.5 - 0.016 * S, 0);
    animGroup.add(frontApron, backApron, seatDeck);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `armchair_apron_side_${tag}`,
            makeRoundedBox(0.046 * S, L.apronH, L.chairD - 0.10 * S, 0.008 * S, 2, 2.5),
            matWood
        );
        sideApron.position.set(sx * (L.chairW * 0.5 - 0.056 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    // ---- 2. Plump Seat Cushion, Welt Piping & Sculpted Armrests ----
    const seatZ = 0.06 * S;
    const seatGeo = makeRoundedBox(L.seatW + 0.012 * S, L.cushionH, L.seatD, 0.052 * S, 3, 2.2);
    const seatCushion = markNamedPart(makeMesh('armchair_seat_cushion', seatGeo, matFabric));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, seatZ);
    animGroup.add(seatCushion);

    const spX = L.seatW * 0.5 - 0.012 * S;
    const spZf = seatZ + L.seatD * 0.5 - 0.022 * S;
    const spZb = seatZ - L.seatD * 0.5 + 0.022 * S;
    const spY = L.seatTopY - 0.018 * S;
    const seatPipeGeo = makeTaperedTube([
        [-spX, spY, spZf], [spX, spY, spZf], [spX, spY, spZb], [-spX, spY, spZb]
    ], 0.008 * S, 28, 6, { closed: true });
    animGroup.add(makeMesh('armchair_seat_piping', seatPipeGeo, matPiping));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * (L.chairW * 0.5 - L.armW * 0.5);
        const postH = L.armTopY - (L.apronY + L.apronH * 0.25);
        const postMidY = L.apronY + L.apronH * 0.25 + postH * 0.5;

        const frontPost = markNamedPart(makeMesh(
            `armchair_arm_post_f_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, postH, 0.056 * S, 0.014 * S, 2, 2.4)),
            matWood
        ));
        frontPost.position.set(ax, postMidY, L.chairD * 0.5 - 0.11 * S);

        const rearPost = makeMesh(
            `armchair_arm_post_b_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, postH, 0.056 * S, 0.014 * S, 2, 2.4)),
            matWood
        );
        rearPost.position.set(ax, postMidY, -L.chairD * 0.5 + 0.10 * S);

        const sidePanel = makeMesh(
            `armchair_arm_panel_${tag}`,
            makeRoundedBox(L.armW * 0.68, postH * 0.72, L.chairD - 0.22 * S, 0.018 * S, 2, smooth),
            matFabric
        );
        sidePanel.position.set(ax, postMidY - 0.02 * S, -0.005 * S);

        const armRail = markNamedPart(makeMesh(
            `armchair_arm_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.012 * S, 0.044 * S, L.chairD - 0.08 * S, 0.016 * S, 2, 2.4)),
            matWood
        ));
        armRail.position.set(ax, L.armTopY - 0.024 * S, 0.01 * S);

        const armPad = makeMesh(
            `armchair_arm_pad_${tag}`,
            makeRoundedBox(L.armW - 0.014 * S, 0.032 * S, L.chairD - 0.18 * S, 0.014 * S, 2, 2.2),
            matLeather
        );
        armPad.position.set(ax, L.armTopY + 0.006 * S, 0.01 * S);

        animGroup.add(frontPost, rearPost, sidePanel, armRail, armPad);
    }

    // ---- 3. Articulated Reclining Backrest (backrest_pivot) ----
    const backHingeZ = -L.chairD * 0.28;
    const backHingeY = L.seatTopY - 0.045 * S;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, backHingeY, backHingeZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-22, 0] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', {
        rot: [-openAmount * L.reclineMaxRad, 0, 0]
    });
    const backrestCant = makeGroup('backrest_cant_static');
    backrestCant.rotation.set(-0.165, 0, 0);
    backrestOff.add(backrestCant);

    const backMain = markNamedPart(makeMesh(
        'armchair_back_cushion',
        makeRoundedBox(L.seatW - 0.016 * S, L.backH, L.backD, 0.056 * S, 3, 2.2),
        matFabric
    ));
    backMain.position.set(0, L.backH * 0.5, 0);
    backrestCant.add(backMain);

    const bpX = L.seatW * 0.5 - 0.030 * S;
    const bpZ = L.backD * 0.5 - 0.016 * S;
    const backPipeGeo = makeTaperedTube([
        [-bpX, 0.06 * S, bpZ], [bpX, 0.06 * S, bpZ], [bpX, L.backH - 0.03 * S, bpZ], [-bpX, L.backH - 0.03 * S, bpZ]
    ], 0.0075 * S, 28, 6, { closed: true });
    backrestCant.add(makeMesh('armchair_back_piping', backPipeGeo, matPiping));

    const lumbar = makeMesh(
        'armchair_lumbar_bolster',
        makeRoundedBox(L.seatW * 0.80, 0.145 * S, 0.088 * S, 0.038 * S, 2, 2.2),
        matFabric
    );
    lumbar.position.set(0, 0.115 * S, L.backD * 0.5 + 0.018 * S);
    backrestCant.add(lumbar);

    const rButton = 0.013 * S;
    const btnGeo = new THREE.SphereGeometry(rButton, 8, 6);
    btnGeo.scale(1, 1, 0.45);
    for (const bx of [-0.155 * S, 0, 0.155 * S]) {
        for (const by of [0.27 * S, 0.41 * S]) {
            const btn = makeMesh(`armchair_tuft_btn_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}_${by > 0.35 * S ? 'u' : 'd'}`, btnGeo, matBrass);
            btn.position.set(bx, by, L.backD * 0.5 + 0.002 * S);
            backrestCant.add(btn);
        }
    }
    btnGeo.dispose();

    // Sculpted Rear Walnut Shell + Ribs + Artisan Plaque (Anti-Blank Back 3/4)
    const backShellZ = -L.backD * 0.5 - L.backShellD * 0.5 + 0.010 * S;
    const backShell = markNamedPart(makeMesh(
        'armchair_back_wood_shell',
        makeRecessedPanel(L.seatW - 0.02 * S, L.backH - 0.02 * S, L.backShellD, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    backShell.position.set(0, L.backH * 0.5, backShellZ);
    backrestCant.add(backShell);

    for (const rx of [-0.15 * S, 0, 0.15 * S]) {
        const rib = makeMesh(`armchair_back_rib_${rx > 0 ? 'l' : rx < 0 ? 'r' : 'c'}`, makeRoundedBox(0.022 * S, L.backH - 0.10 * S, 0.014 * S, 0.005 * S, 1, 2.5), matWood);
        rib.position.set(rx, L.backH * 0.5, backShellZ - L.backShellD * 0.5 + 0.008 * S);
        backrestCant.add(rib);
    }

    const plaqueD = 0.008 * S;
    const plaque = makeMesh('armchair_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.042 * S, plaqueD, 0.003 * S, 1, 2.6)), matBrass);
    plaque.position.set(0, 0.105 * S, backShellZ - L.backShellD * 0.5 - plaqueD * 0.5 + 0.002 * S);
    backrestCant.add(plaque);
    mountSurfaceDecal('armchair_maker_decal', plaque, matPlaqueDecal, [0.12 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: backrestCant
    });

    // Optional Wingback Side Cheeks + Brass Upholstery Studs (Structure Knob)
    if (L.hasWingback) {
        const wingPts = [
            [-0.02 * S, 0.16 * S], [0.14 * S, 0.19 * S], [0.16 * S, 0.38 * S],
            [0.12 * S, L.backH - 0.02 * S], [-0.02 * S, L.backH - 0.01 * S]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, 0.048 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 });
        const rStud = 0.0075 * S;
        const studGeo = new THREE.SphereGeometry(rStud, 6, 5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wx = sx * (L.seatW * 0.5 - 0.026 * S);
            const wing = markNamedPart(makeMesh(`armchair_wingback_${tag}`, wingGeo, matFabric));
            wing.position.set(wx, 0, 0.02 * S);
            backrestCant.add(wing);

            for (let i = 0; i < 4; i++) {
                const sy = (0.23 + i * 0.088) * S;
                const stud = makeMesh(`armchair_wing_stud_${tag}_${i}`, studGeo, matBrass);
                stud.position.set(wx + sx * 0.004 * S, sy, 0.172 * S);
                backrestCant.add(stud);
            }
        }
        wingGeo.dispose();
        studGeo.dispose();
    }

    // ---- 4. Pull-Out Footrest (footrest_pivot · prismatic_slide) ----
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, L.apronY - 0.004 * S, L.chairD * 0.5 - 0.055 * S], {
        role: 'footrest_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.footrestStroke] }, defaultOpenRatio: openAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_slide_offset', {
        pos: [0, 0, openAmount * L.footrestStroke]
    });

    const footW = frontBayW - 0.044 * S;
    const footFront = markNamedPart(makeMesh(
        'armchair_footrest_front',
        bakeConvexEdgeHighlight(makeRoundedBox(footW, L.apronH - 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matWood
    ));
    footFront.position.set(0, 0, 0.012 * S);

    const footPad = makeMesh(
        'armchair_footrest_pad',
        makeRoundedBox(footW - 0.02 * S, 0.046 * S, 0.22 * S, 0.018 * S, 2, 2.2),
        matFabric
    );
    footPad.position.set(0, 0.028 * S, -0.105 * S);

    const footPull = makeMesh(
        'armchair_footrest_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    footPull.position.set(0, 0, 0.030 * S);
    footrestOff.add(footFront, footPad, footPull);

    for (const sx of [-1, 1]) {
        const rail = makeMesh(
            `armchair_footrest_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.022 * S, 0.44 * S, 0.004 * S, 1, 2.6),
            matSteel
        );
        rail.position.set(sx * (footW * 0.36), -0.014 * S, -0.21 * S);
        footrestOff.add(rail);
    }

    // ---- 5. Brass Side Recliner Lever (lever_pivot) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.chairW * 0.5 + 0.012 * S, L.apronY, 0.12 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.55, 0, 0] });
    const leverCollar = makeMesh('armchair_lever_collar', makeRoundedBox(0.024 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.6), matBrass);
    leverCollar.position.set(-0.012 * S, 0, 0);
    const leverHandle = makeMesh('armchair_lever_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.12 * S, 0.007 * S, 2, 2.5)), matWood);
    leverHandle.position.set(-0.028 * S, 0, 0.045 * S);
    const leverKnob = makeMesh('armchair_lever_knob', makeRoundedBox(0.026 * S, 0.030 * S, 0.032 * S, 0.010 * S, 2, 2.4), matBrass);
    leverKnob.position.set(-0.028 * S, 0, 0.105 * S);
    leverOff.add(leverCollar, leverHandle, leverKnob);

    // ---- 6. Asymmetric Cozy Accents (Throw Pillow, Side Magazine Pouch, Reading Sconce) ----
    const pillow = markNamedPart(makeMesh(
        'armchair_throw_pillow',
        makeRoundedBox(0.26 * S, 0.24 * S, 0.095 * S, 0.042 * S, 3, 2.15),
        matPillow
    ));
    pillow.position.set(L.seatW * 0.22, L.seatTopY + 0.095 * S, -0.055 * S);
    pillow.rotation.set(-0.34, -0.42 + (rand() - 0.5) * 0.06, 0.12);
    animGroup.add(pillow);

    const pouchX = -L.chairW * 0.5 - 0.014 * S;
    const pouch = makeMesh(
        'armchair_side_pouch',
        makeRecessedPanel(0.046 * S, 0.22 * S, 0.28 * S, 0.010 * S, 0.030 * S, 0.005 * S, { upAxis: '+y' }),
        matLeather
    );
    pouch.position.set(pouchX, L.armTopY - 0.15 * S, 0.02 * S);
    const bookCover = makeMesh('armchair_tucked_book', makeRoundedBox(0.022 * S, 0.19 * S, 0.145 * S, 0.004 * S, 1, 2.6), matBook);
    bookCover.position.set(pouchX - 0.002 * S, L.armTopY - 0.08 * S, 0.03 * S);
    bookCover.rotation.set(0.08, 0, 0.04);
    const bookPages = makeMesh('armchair_book_pages', makeRoundedBox(0.016 * S, 0.182 * S, 0.136 * S, 0.002 * S, 1, 2.6), matPages);
    bookPages.position.set(pouchX - 0.002 * S, L.armTopY - 0.076 * S, 0.033 * S);
    bookPages.rotation.copy(bookCover.rotation);
    animGroup.add(pouch, bookCover, bookPages);

    // Compact Brass Reading Sconce on Left Rear Arm Post (Clear of Reclining Backrest)
    const lampX = L.chairW * 0.5 - 0.045 * S;
    const lampZ = -L.chairD * 0.5 + 0.10 * S;
    const lampClamp = makeMesh('armchair_lamp_clamp', makeRoundedBox(0.064 * S, 0.042 * S, 0.064 * S, 0.010 * S, 1, 2.6), matBrass);
    lampClamp.position.set(lampX, L.armTopY - 0.024 * S, lampZ);
    animGroup.add(lampClamp);

    const pLampBase = [lampX + 0.022 * S, L.armTopY - 0.01 * S, lampZ];
    const pLampElbow = [lampX + 0.085 * S, L.armTopY + 0.34 * S, lampZ - 0.02 * S];
    const pLampHead = [lampX + 0.01 * S, L.armTopY + 0.44 * S, lampZ + 0.12 * S];
    makeStrutBetween('armchair_lamp_stem_low', pLampBase, pLampElbow, 0.009 * S, matBrass, { parent: animGroup });
    makeStrutBetween('armchair_lamp_stem_up', pLampElbow, pLampHead, 0.008 * S, matBrass, { parent: animGroup });

    const shadeGeo = makeLatheProfile([
        [0, 0.084 * S], [0.024 * S, 0.084 * S], [0.066 * S, 0], [0.058 * S, 0], [0.020 * S, 0.076 * S], [0, 0.076 * S]
    ], 14);
    const lampShade = markNamedPart(makeMesh('armchair_lamp_shade', shadeGeo, matBrass));
    lampShade.position.set(pLampHead[0], pLampHead[1] - 0.05 * S, pLampHead[2] + 0.02 * S);
    lampShade.rotation.set(0.42, 0, 0.28);
    const rBulb = 0.024 * S;
    const lampBulb = makeMesh('armchair_lamp_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
    lampBulb.position.set(pLampHead[0] - 0.008 * S, pLampHead[1] - 0.032 * S, pLampHead[2] + 0.028 * S);
    animGroup.add(lampShade, lampBulb);
    shadeGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [-L.chairW * 0.5 + L.armW * 0.5, L.armTopY + 0.022 * S, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', footrestOff, [0, 0.052 * S, -0.105 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_armchair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_armchair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    addAutoCollider(footrestOff, { name: 'col_armchair_footrest', type: 'box', parentNode: footrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}