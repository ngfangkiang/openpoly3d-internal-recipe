// Asset: gallery_bench_seat | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Double-sided museum gallery bench with tufted leather cushion, wainscoted plinth, turned legs, optional center bolster, catalog rack, and brass plaque.

export const meta = {
    id: 'gallery_bench_seat',
    name: 'Gallery Bench Seat',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'museum_furniture', 'surface_placement'],
    sceneTags: ['bench', 'seat', 'gallery', 'museum', 'furniture', 'leather', 'mahogany', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'curator_mahogany', options: ['curator_mahogany', 'modern_limestone', 'velvet_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.35, max: 2.25, step: 0.15 },
        hasCenterBolster: { type: 'boolean', group: 'structure', default: true },
        hasUnderShelf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Curator Mahogany Bench', values: { colorway: 'curator_mahogany', accentColor: '', widthSpan: 1.80, hasCenterBolster: true, hasUnderShelf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Limestone Bench', values: { colorway: 'modern_limestone', accentColor: '', widthSpan: 1.35, hasCenterBolster: false, hasUnderShelf: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Salon', values: { colorway: 'velvet_obsidian', accentColor: '', widthSpan: 2.25, hasCenterBolster: true, hasUnderShelf: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Gallery Glow', values: { colorway: 'curator_mahogany', accentColor: '#FF9E2C', widthSpan: 1.80, hasCenterBolster: true, hasUnderShelf: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Limestone Bench', values: { colorway: 'modern_limestone', accentColor: '#D4A24C', widthSpan: 1.95, hasCenterBolster: false, hasUnderShelf: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_display_vitrine', 'velvet_stanchion_barrier', 'gallery_wall_frame_plinth', 'museum_audio_guide_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountOnBounds, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['curator_mahogany', 'modern_limestone', 'velvet_obsidian'], 'curator_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 2.25, 1.80);
    const hasCenterBolster = options.hasCenterBolster !== undefined ? Boolean(options.hasCenterBolster) : true;
    const hasUnderShelf = options.hasUnderShelf !== undefined ? Boolean(options.hasUnderShelf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCenterBolster, hasUnderShelf, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        curator_mahogany: {
            leather: '#6A2E2A', leatherTrim: '#52211E', wood: '#5E361E',
            brass: '#D4A24C', frame: '#3A2E2B', bookA: '#2F6FD6', bookB: '#FFF6E5', glow: '#FF9E2C'
        },
        modern_limestone: {
            leather: '#C7B8A1', leatherTrim: '#A99880', wood: '#9C6B3F',
            brass: '#B8C4D0', frame: '#525964', bookA: '#3B8C5A', bookB: '#EEF5FB', glow: '#FFF2A6'
        },
        velvet_obsidian: {
            leather: '#2C3545', leatherTrim: '#1F2633', wood: '#3A322E',
            brass: '#DFB15B', frame: '#232830', bookA: '#C93B4B', bookB: '#FFF6E5', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.curator_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const benchW = widthSpan * S;
    const benchD = 0.62 * S;
    const seatH = 0.45 * S;
    const cushionH = 0.115 * S;
    const apronH = 0.095 * S;
    const legH = seatH - cushionH - apronH + 0.020 * S;
    const padCount = widthSpan >= 2.0 ? 4 : 3;

    const L = strictLayout({
        S, benchW, benchD, seatH, cushionH, apronH, legH, padCount,
        seatW: benchW - 0.02 * S,
        seatD: benchD - 0.02 * S,
        apronY: seatH - cushionH - apronH * 0.5 + 0.008 * S,
        cushionY: seatH - cushionH * 0.5,
        legInsetX: benchW * 0.5 - 0.11 * S,
        legInsetZ: benchD * 0.5 - 0.095 * S,
        stretcherY: 0.115 * S,
        rLegBot: 0.022 * S,
        rLegTop: 0.036 * S,
        rButton: 0.015 * S,
        rBolster: 0.072 * S,
        rStrut: 0.015 * S,
        bolsterH: 0.135 * S,
        bolsterW: 0.24 * S,
        shelfY: 0.135 * S,
        hasCenterLegs: widthSpan >= 2.05 ? 1 : 0
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matLeather = makeMat('mat_bench_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matLeatherTrim = makeMat('mat_bench_leather_trim', 'secondary_trim', {
        color: pal.leatherTrim, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matBookA = makeMat('mat_bench_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_bench_book_b', 'stone_mineral', {
        color: pal.bookB, roughness: 0.88, metalness: 0.02
    });
    const matCoveGlow = makeMat('mat_bench_cove_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#E3B962');
        grad.addColorStop(0.5, '#C8963E');
        grad.addColorStop(1, '#9E7128');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = '#3B2810';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);

        ctx2d.fillStyle = '#2B1B0A';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.fillText('GALLERY IV', w * 0.5, h * 0.39, w - 64);
        ctx2d.font = '600 24px Georgia, serif';
        ctx2d.fillText('PERMANENT COLLECTION', w * 0.5, h * 0.69, w - 64);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.curator_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_leather_trim) matByName.mat_bench_leather_trim.color.set(p.leatherTrim);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_book_a) matByName.mat_bench_book_a.color.set(p.bookA);
        if (matByName.mat_bench_book_b) matByName.mat_bench_book_b.color.set(p.bookB);
        if (matByName.mat_bench_cove_glow) {
            matByName.mat_bench_cove_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_cove_glow, g, 0.12);
            setNightEmissive(matByName.mat_bench_cove_glow, g, 1.45);
        }
    });

    // 1. Primary Upholstered Cushion Core & Welt Piping
    const cushionCore = markNamedPart(makeMesh(
        'bench_cushion_core',
        makeRoundedBox(L.seatW, L.cushionH * 0.78, L.seatD, 0.036 * S, 3, 2.2),
        matLeather
    ));
    cushionCore.position.set(0, L.cushionY - L.cushionH * 0.10, 0);
    animGroup.add(cushionCore);

    const cushionPiping = makeMesh(
        'bench_cushion_piping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.012 * S, 0.020 * S, L.seatD + 0.012 * S, 0.009 * S, 2, 2.4)),
        matLeatherTrim
    );
    cushionPiping.position.set(0, L.seatH - L.cushionH + 0.012 * S, 0);
    animGroup.add(cushionPiping);

    // 2. Tufted Cushion Panels & Domed Brass/Leather Buttons
    const padGap = 0.014 * S;
    const padW = (L.seatW - 0.04 * S - padGap * (L.padCount - 1)) / L.padCount;
    const padH = L.cushionH * 0.42;
    const btnGeo = makeLatheProfile([
        [0, 0], [L.rButton, 0.002 * S], [L.rButton * 0.92, 0.009 * S], [L.rButton * 0.50, 0.014 * S], [0, 0.016 * S]
    ], 10);

    for (let i = 0; i < L.padCount; i++) {
        const px = -L.seatW * 0.5 + 0.02 * S + padW * 0.5 + i * (padW + padGap);
        const padMesh = markNamedPart(makeMesh(
            `bench_tuft_pad_${i + 1}`,
            makeRoundedBox(padW, padH, L.seatD - 0.032 * S, 0.024 * S, 3, 2.15),
            matLeather
        ));
        padMesh.position.set(px, L.seatH - padH * 0.5, 0);
        animGroup.add(padMesh);

        for (const sz of [-1, 1]) {
            const btn = makeMesh(`bench_tuft_btn_${i + 1}_${sz > 0 ? 'f' : 'b'}`, btnGeo, matBrass);
            btn.position.set(px, L.seatH - 0.006 * S, sz * (L.seatD * 0.22));
            animGroup.add(btn);
        }
    }
    btnGeo.dispose();

    // 3. Wainscoted Mahogany Plinth Frame (Both +Z Front and -Z Back Detailed)
    const apronSpanW = L.benchW - 0.10 * S;
    const apronThick = 0.042 * S;
    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(apronSpanW, L.apronH, apronThick, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    apronFront.position.set(0, L.apronY, L.benchD * 0.5 - 0.062 * S);

    const apronBack = markNamedPart(makeMesh(
        'bench_apron_back',
        makeRecessedPanel(apronSpanW, L.apronH, apronThick, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, L.apronY, -L.benchD * 0.5 + 0.062 * S);
    animGroup.add(apronFront, apronBack);

    const sideApronD = L.benchD - 0.14 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `bench_apron_side_${tag}`,
            makeRecessedPanel(apronThick, L.apronH, sideApronD, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sx * (L.benchW * 0.5 - 0.072 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Subtle recessed under-apron museum cove lighting strips (front & back)
    for (const sz of [-1, 1]) {
        const coveBar = makeMesh(
            `bench_cove_light_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(apronSpanW * 0.68, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matCoveGlow,
            false
        );
        coveBar.position.set(0, L.apronY - L.apronH * 0.5 + 0.002 * S, sz * (L.benchD * 0.5 - 0.095 * S));
        animGroup.add(coveBar);
    }

    // 4. Curator Brass Plaque Mounted Proud of Front Wainscoting (Zero Clipping)
    const plaqueW = 0.24 * S;
    const plaqueH = 0.076 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'bench_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 5. Turned Gallery Legs, Brass Ferrules & Continuous Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.08, 0.055 * S],
        [L.rLegBot * 1.25, 0.068 * S],
        [L.rLegBot * 1.12, 0.082 * S],
        [L.rLegTop * 0.88, L.legH * 0.72],
        [L.rLegTop * 1.06, L.legH * 0.82],
        [L.rLegTop, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.06, 0],
        [L.rLegBot * 1.15, 0.052 * S],
        [L.rLegBot * 1.05, 0.058 * S],
        [0, 0.058 * S]
    ], 12);

    const legXList = L.hasCenterLegs ? [-L.legInsetX, 0, L.legInsetX] : [-L.legInsetX, L.legInsetX];
    for (let xi = 0; xi < legXList.length; xi++) {
        const lx = legXList[xi];
        const xTag = lx < -0.01 ? 'r' : (lx > 0.01 ? 'l' : 'c');
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${xTag}_${zTag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`bench_ferrule_${xTag}_${zTag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `bench_stretcher_side_${xTag}`,
            [lx, L.stretcherY, -L.legInsetZ],
            [lx, L.stretcherY, L.legInsetZ],
            L.rStrut,
            matFrame,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween(
        'bench_stretcher_center',
        [-L.legInsetX, L.stretcherY, 0],
        [L.legInsetX, L.stretcherY, 0],
        L.rStrut * 1.15,
        matFrame,
        { parent: animGroup, embed: 0.018 * S }
    );

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rStrut * 1.55, -0.018 * S], [L.rStrut * 1.72, 0], [L.rStrut * 1.55, 0.018 * S], [0, 0.018 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`bench_stretcher_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
        collar.rotation.z = Math.PI * 0.5;
        collar.position.set(sx * (L.legInsetX - 0.06 * S), L.stretcherY, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // 6. Optional Structure Knob A: Center Upholstered Armrest Bolster + Brass Cradle
    if (hasCenterBolster) {
        const cradle = markNamedPart(makeMesh(
            'bench_bolster_cradle',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW, 0.026 * S, L.seatD * 0.86, 0.008 * S, 2, smoothVal)),
            matWood
        ));
        cradle.position.set(0, L.seatH + 0.004 * S, 0);
        animGroup.add(cradle);

        const bolsterLen = L.seatD * 0.80;
        const bolsterGeo = makeLatheProfile([
            [0, -bolsterLen * 0.5],
            [L.rBolster * 0.72, -bolsterLen * 0.5],
            [L.rBolster * 0.98, -bolsterLen * 0.42],
            [L.rBolster, 0],
            [L.rBolster * 0.98, bolsterLen * 0.42],
            [L.rBolster * 0.72, bolsterLen * 0.5],
            [0, bolsterLen * 0.5]
        ], 14);
        const bolster = markNamedPart(makeMesh('bench_bolster_cushion', bolsterGeo, matLeather));
        bolster.rotation.x = Math.PI * 0.5;
        bolster.position.set(0, L.seatH + L.rBolster * 0.92, 0);
        animGroup.add(bolster);
        bolsterGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [L.rButton * 1.4, 0.002 * S], [L.rButton * 1.1, 0.012 * S], [0, 0.016 * S]
        ], 10);
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`bench_bolster_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
            cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            cap.position.set(0, L.seatH + L.rBolster * 0.92, sz * (bolsterLen * 0.5 - 0.004 * S));
            animGroup.add(cap);

            const strap = makeMesh(
                `bench_bolster_strap_${sz > 0 ? 'f' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW * 0.78, L.rBolster * 1.05, 0.022 * S, 0.006 * S, 1, 2.5)),
                matBrass
            );
            strap.position.set(0, L.seatH + L.rBolster * 0.45, sz * (bolsterLen * 0.30));
            animGroup.add(strap);
        }
        capGeo.dispose();
    }

    // 7. Optional Structure Knob B: Slatted Under-Seat Catalog Rack + Gallery Guidebooks
    if (hasUnderShelf) {
        const shelfW = L.legInsetX * 1.88;
        const shelfD = L.legInsetZ * 1.62;
        const slatCount = 5;
        const slatD = (shelfD - 0.06 * S) / slatCount - 0.012 * S;
        for (let si = 0; si < slatCount; si++) {
            const sz = -shelfD * 0.5 + 0.03 * S + slatD * 0.5 + si * (slatD + 0.012 * S);
            const slat = makeMesh(
                `bench_shelf_slat_${si + 1}`,
                makeRoundedBox(shelfW, 0.018 * S, slatD, 0.005 * S, 1, 2.5),
                matWood
            );
            slat.position.set(0, L.shelfY, sz);
            animGroup.add(slat);
        }

        // Brass retaining rails along front & back of catalog shelf
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `bench_shelf_rail_${sz > 0 ? 'f' : 'b'}`,
                [-shelfW * 0.48, L.shelfY + 0.032 * S, sz * (shelfD * 0.46)],
                [shelfW * 0.48, L.shelfY + 0.032 * S, sz * (shelfD * 0.46)],
                0.007 * S,
                matBrass,
                { parent: animGroup, embed: 0.010 * S }
            );
        }

        // Asymmetric museum exhibition catalog stack resting on shelf
        const tiltA = (rand() - 0.5) * 0.08;
        const book1 = markNamedPart(makeMesh(
            'bench_catalog_book_1',
            makeRoundedBox(0.26 * S, 0.026 * S, 0.19 * S, 0.004 * S, 1, 2.6),
            matBookA
        ));
        book1.position.set(-shelfW * 0.24, L.shelfY + 0.021 * S, 0.02 * S);
        book1.rotation.y = 0.14 + tiltA;

        const book2 = makeMesh(
            'bench_catalog_book_2',
            makeRoundedBox(0.22 * S, 0.020 * S, 0.16 * S, 0.004 * S, 1, 2.6),
            matBookB
        );
        book2.position.set(-shelfW * 0.22, L.shelfY + 0.044 * S, 0.01 * S);
        book2.rotation.y = -0.18 + tiltA;
        animGroup.add(book1, book2);
    }

    // 8. Ergonomic Sockets & Analytical Colliders
    if (hasCenterBolster) {
        addSocket('seat_point', animGroup, [-L.seatW * 0.27, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
        addSocket('seat_point_2', animGroup, [L.seatW * 0.27, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
        addSocket('tabletop_center', animGroup, [0, L.seatH + L.bolsterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        addSocket('seat_point', animGroup, [0, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
        addSocket('seat_point_2', animGroup, [-L.seatW * 0.30, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
        addSocket('seat_point_3', animGroup, [L.seatW * 0.30, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
        addSocket('tabletop_center', animGroup, [0, L.seatH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}