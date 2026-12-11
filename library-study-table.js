// Asset: library_study_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Ergonomic university reading hall study table with dual prismatic drawers,
// central brass banker's lamp divider rail, brass table plaque, and cozy study props.

export const meta = {
    id: 'library_study_table',
    name: 'Library Study Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'study_reading'],
    sceneTags: ['library', 'study', 'table', 'desk', 'school', 'campus', 'wood', 'lamp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'campus_maple', 'archive_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasBankerLamps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Reading Table', values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.80, hasBankerLamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Maple Study', values: { colorway: 'campus_maple', accentColor: '', widthSpan: 1.40, hasBankerLamps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Hall', values: { colorway: 'archive_walnut', accentColor: '', widthSpan: 2.20, hasBankerLamps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Finals', values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', widthSpan: 1.60, hasBankerLamps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Flat Study Table', values: { colorway: 'campus_maple', accentColor: '#2F6FD6', widthSpan: 2.00, hasBankerLamps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_chair', 'campus_tall_bookshelf', 'brass_banker_lamp', 'library_book_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'campus_maple', 'archive_walnut'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const hasBankerLamps = options.hasBankerLamps !== undefined ? Boolean(options.hasBankerLamps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBankerLamps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: {
            wood: '#946238', woodDark: '#6B4323', brass: '#D4A24C', iron: '#363C45',
            leather: '#2F5243', shade: '#2D8A56', bookA: '#9E323C', bookB: '#2C5687', bookC: '#4A6E44', glow: '#FF9E2C'
        },
        campus_maple: {
            wood: '#CFA97A', woodDark: '#9A744B', brass: '#C8A86B', iron: '#444C58',
            leather: '#2F5A88', shade: '#3D8F78', bookA: '#B84A39', bookB: '#3B6E8C', bookC: '#7A5C8A', glow: '#FFD27D'
        },
        archive_walnut: {
            wood: '#5E3D26', woodDark: '#3E2616', brass: '#D9AE5B', iron: '#282C33',
            leather: '#5E2B32', shade: '#24734D', bookA: '#2F5243', bookB: '#8C5B2B', bookC: '#3D4C6E', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.88 * S;
    const deskH = 0.76 * S;
    const topThick = 0.056 * S;
    const apronH = 0.125 * S;
    const legInsetX = 0.10 * S;
    const legInsetZ = 0.10 * S;
    const drawerW = Math.min(0.48 * S, (deskW - 0.42 * S) * 0.44);
    const L = strictLayout({
        S,
        deskW,
        deskH,
        deskD,
        topThick,
        apronH,
        legH: deskH - topThick + 0.012 * S,
        legInsetX,
        legInsetZ,
        apronY: deskH - topThick - apronH * 0.5 + 0.008 * S,
        stretcherY: 0.16 * S,
        drawerW,
        drawerH: 0.098 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        drawerOffsetX: deskW * 0.24,
        dividerW: deskW - 0.18 * S,
        dividerH: 0.115 * S,
        dividerD: 0.068 * S,
        dividerZ: -0.05 * S,
        lampX: deskW * 0.26,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_table_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matPaper = makeMat('mat_study_paper', 'primary_surface', {
        color: '#F5EDD8', roughness: 0.88, metalness: 0.0
    });
    const matBookA = makeMat('mat_book_cover_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_cover_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_book_cover_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matShadeGlass = makeMat('mat_lamp_shade_glass', 'glass_clear', {
        color: pal.shade, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide,
        dayEmissive: pal.shade, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.shade, nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_lamp_bulb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_library_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241C14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#8C6A2E';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F2D28B';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TABLE 04', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#C9A45C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('QUIET STUDY ZONE', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.42, transparent: false });

    const matNotebookDecal = makeCanvasDecal('mat_notebook_pages_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FBF6E8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#DFD4BA';
        ctx.fillRect(w * 0.49, 0, w * 0.02, h);
        ctx.strokeStyle = '#B8C9D9';
        ctx.lineWidth = 2;
        for (let y = 32; y < h - 20; y += 20) {
            ctx.beginPath();
            ctx.moveTo(18, y);
            ctx.lineTo(w * 0.46, y);
            ctx.moveTo(w * 0.54, y);
            ctx.lineTo(w - 18, y);
            ctx.stroke();
        }
        ctx.fillStyle = '#3B4A5A';
        ctx.font = 'bold 16px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('Ch. 4 Notes', 22, 24, w * 0.42);
        ctx.fillText('References', w * 0.56, 24, w * 0.40);
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_book_cover_c) matByName.mat_book_cover_c.color.set(p.bookC);
        if (matByName.mat_lamp_shade_glass) {
            matByName.mat_lamp_shade_glass.color.set(p.shade);
            setDayEmissive(matByName.mat_lamp_shade_glass, p.shade, 0.08);
            setNightEmissive(matByName.mat_lamp_shade_glass, p.shade, 0.55);
        }
        if (matByName.mat_lamp_bulb_glow) {
            matByName.mat_lamp_bulb_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_bulb_glow, g, 0.30);
            setNightEmissive(matByName.mat_lamp_bulb_glow, g, 1.65);
        }
    });

    // 1. Primary Tabletop & Stepped Under-Molding
    const tabletop = markNamedPart(makeMesh(
        'table_top_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, L.smooth)),
        matWood
    ));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const topLip = makeMesh(
        'table_top_molding',
        makeRoundedBox(L.deskW - 0.036 * S, 0.022 * S, L.deskD - 0.036 * S, 0.008 * S, 2, 2.5),
        matWoodDark
    );
    topLip.position.set(0, L.deskH - L.topThick - 0.006 * S, 0);
    animGroup.add(topLip);

    // 2. Continuous Apron Box & Rear Service/Cable Panel (-Z)
    const rearApron = markNamedPart(makeMesh(
        'table_apron_rear',
        makeRecessedPanel(L.deskW - 0.16 * S, L.apronH, 0.038 * S, 0.024 * S, 0.016 * S, 0.005 * S),
        matWoodDark
    ));
    rearApron.rotation.y = Math.PI;
    rearApron.position.set(0, L.apronY, -L.deskD * 0.5 + L.legInsetZ);
    animGroup.add(rearApron);

    const cableTray = markNamedPart(makeMesh(
        'table_rear_cable_tray',
        makeRecessedPanel(L.deskW * 0.56, 0.068 * S, 0.095 * S, 0.012 * S, 0.052 * S, 0.004 * S, { upAxis: '+y' }),
        matIron
    ));
    cableTray.position.set(0, L.apronY - 0.048 * S, -L.deskD * 0.5 + L.legInsetZ + 0.058 * S);
    animGroup.add(cableTray);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.036 * S, L.apronH, L.deskD - L.legInsetZ * 2 - 0.02 * S, 0.022 * S, 0.012 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideApron.position.set(sgn * (L.deskW * 0.5 - L.legInsetX), L.apronY, 0);
        animGroup.add(sideApron);

        const clip = makeMesh(
            `table_cable_clip_${tag}`,
            makeRoundedBox(0.036 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        clip.position.set(sgn * L.deskW * 0.22, L.apronY - 0.018 * S, -L.deskD * 0.5 + L.legInsetZ - 0.022 * S);
        animGroup.add(clip);
    }

    // Front apron stiles flanking the dual drawer openings (zero Z-fighting)
    const frontZ = L.deskD * 0.5 - L.legInsetZ;
    const centerStileW = Math.max(0.06 * S, (L.drawerOffsetX * 2) - L.drawerW - 0.028 * S);
    const centerStile = makeMesh(
        'table_apron_front_center',
        makeRoundedBox(centerStileW, L.apronH, 0.034 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    centerStile.position.set(0, L.apronY, frontZ);
    animGroup.add(centerStile);

    const outerStileW = Math.max(0.045 * S, (L.deskW * 0.5 - L.legInsetX) - (L.drawerOffsetX + L.drawerW * 0.5 + 0.014 * S));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outerX = sgn * ((L.deskW * 0.5 - L.legInsetX) - outerStileW * 0.5);
        const outerStile = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(outerStileW, L.apronH, 0.034 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        outerStile.position.set(outerX, L.apronY, frontZ);
        animGroup.add(outerStile);
    }

    // 3. Turned Corner Legs, Brass Ferrules & H-Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.025 * S, 0.06 * S],
        [0.032 * S, 0.14 * S],
        [0.038 * S, 0.17 * S],
        [0.033 * S, 0.20 * S],
        [0.036 * S, L.legH - 0.15 * S],
        [0.042 * S, L.legH - 0.12 * S],
        [0.042 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.027 * S, 0.068 * S],
        [0.023 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 12);

    const legX = L.deskW * 0.5 - L.legInsetX;
    const legZ = L.deskD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            const leg = markNamedPart(makeMesh(`table_leg_${sideTag}_${fbTag}`, legGeo, matWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`table_ferrule_${sideTag}_${fbTag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `table_stretcher_side_${sideTag}`,
            [sx * legX, L.stretcherY, -legZ],
            [sx * legX, L.stretcherY, legZ],
            0.020 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
        const collar = makeMesh(
            `table_stretcher_collar_${sideTag}`,
            makeRoundedBox(0.048 * S, 0.048 * S, 0.056 * S, 0.008 * S, 1, 2.5),
            matBrass
        );
        collar.position.set(sx * legX, L.stretcherY, 0);
        animGroup.add(collar);
    }
    makeStrutBetween(
        'table_stretcher_center',
        [-legX, L.stretcherY, 0],
        [legX, L.stretcherY, 0],
        0.022 * S,
        matWoodDark,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 4. Dual Prismatic Sliding Study Drawers (Left & Right)
    let drawerLOff = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dX = sgn * L.drawerOffsetX;
        const slideFactor = sgn > 0 ? 1.0 : 0.75;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dX, L.apronY, frontZ], {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount * slideFactor
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke * slideFactor] });
        if (sgn > 0) drawerLOff = dOff;

        const dBox = markNamedPart(makeMesh(
            `table_drawer_box_${tag}`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        dBox.position.set(0, 0, -L.drawerD * 0.5);

        const dFront = makeMesh(
            `table_drawer_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
            matWood
        );
        dFront.position.set(0, 0, 0.012 * S);

        const dPlate = makeMesh(
            `table_drawer_plate_${tag}`,
            makeRoundedBox(0.115 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matBrass
        );
        dPlate.position.set(0, 0, 0.026 * S);

        const dPull = makeMesh(
            `table_drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
            matBrass
        );
        dPull.position.set(0, -0.004 * S, 0.038 * S);

        dOff.add(dBox, dFront, dPlate, dPull);
    }

    if (drawerLOff) {
        const stashNote = makeMesh(
            'drawer_interior_notebook',
            makeRoundedBox(0.18 * S, 0.016 * S, 0.24 * S, 0.004 * S, 1, 2.5),
            matBookB
        );
        stashNote.position.set(0.02 * S, -L.drawerH * 0.24, -L.drawerD * 0.45);
        stashNote.rotation.y = 0.08;
        drawerLOff.add(stashNote);
    }

    // 5. Leather Study Blotters & Cozy Library Props
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const blotter = makeMesh(
            `table_blotter_${tag}`,
            makeRoundedBox(L.deskW * 0.36, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6),
            matLeather
        );
        blotter.position.set(sgn * L.deskW * 0.25, L.deskH + 0.003 * S, 0.20 * S);
        animGroup.add(blotter);
    }

    // Open study notebook on left blotter
    const nbX = L.deskW * 0.24;
    const nbZ = 0.20 * S;
    const nbCover = makeMesh('study_notebook_cover', makeRoundedBox(0.28 * S, 0.010 * S, 0.20 * S, 0.003 * S, 1, 2.5), matBookA);
    nbCover.position.set(nbX, L.deskH + 0.011 * S, nbZ);
    nbCover.rotation.y = -0.09;
    const nbPages = makeMesh('study_notebook_pages', makeRoundedBox(0.262 * S, 0.012 * S, 0.186 * S, 0.003 * S, 1, 2.5), matPaper);
    nbPages.position.set(nbX, L.deskH + 0.018 * S, nbZ);
    nbPages.rotation.y = -0.09;
    animGroup.add(nbCover, nbPages);
    mountSurfaceDecal('study_notebook_decal', nbPages, matNotebookDecal, [0.245 * S, 0.172 * S], {
        face: '+y', surfaceOffset: 0.0045, alignToNormal: true
    });

    // Stacked hardcover books on front-right edge with organic micro-tilts
    const bookMats = [matBookB, matBookA, matBookC];
    const bookSpecs = [
        { w: 0.21 * S, h: 0.036 * S, d: 0.155 * S, rotY: 0.14 + (rand() - 0.5) * 0.06 },
        { w: 0.195 * S, h: 0.032 * S, d: 0.145 * S, rotY: 0.03 + (rand() - 0.5) * 0.06 },
        { w: 0.18 * S, h: 0.028 * S, d: 0.135 * S, rotY: -0.11 + (rand() - 0.5) * 0.06 }
    ];
    let curBookY = L.deskH;
    const stackX = -L.deskW * 0.39;
    const stackZ = 0.19 * S;
    for (let i = 0; i < bookSpecs.length; i++) {
        const b = bookSpecs[i];
        const bCover = makeMesh(`study_book_${i + 1}_cover`, makeRoundedBox(b.w, b.h, b.d, 0.006 * S, 1, 2.5), bookMats[i]);
        bCover.position.set(stackX, curBookY + b.h * 0.5 - 0.002 * S, stackZ);
        bCover.rotation.y = b.rotY;
        const bPages = makeMesh(`study_book_${i + 1}_pages`, makeRoundedBox(b.w - 0.012 * S, b.h - 0.010 * S, b.d - 0.010 * S, 0.003 * S, 1, 2.5), matPaper);
        bPages.position.set(stackX + Math.sin(b.rotY) * 0.004 * S, curBookY + b.h * 0.5 - 0.002 * S, stackZ + Math.cos(b.rotY) * 0.004 * S);
        bPages.rotation.y = b.rotY;
        animGroup.add(bCover, bPages);
        curBookY += b.h - 0.003 * S;
    }

    // Brass pen cup + two pencils on right study zone
    const cupX = -L.deskW * 0.13;
    const cupZ = 0.10 * S;
    const cupGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.036 * S, 0.018 * S],
        [0.034 * S, 0.092 * S],
        [0.028 * S, 0.095 * S],
        [0.026 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 12);
    const penCup = makeMesh('study_pen_cup', cupGeo, matBrass);
    penCup.position.set(cupX, L.deskH - 0.002 * S, cupZ);
    animGroup.add(penCup);
    cupGeo.dispose();

    makeStrutBetween('study_pencil_1', [cupX - 0.008 * S, L.deskH + 0.016 * S, cupZ - 0.006 * S], [cupX - 0.024 * S, L.deskH + 0.145 * S, cupZ - 0.018 * S], 0.005 * S, matBookA, { parent: animGroup, radialSeg: 6 });
    makeStrutBetween('study_pencil_2', [cupX + 0.008 * S, L.deskH + 0.016 * S, cupZ + 0.005 * S], [cupX + 0.028 * S, L.deskH + 0.135 * S, cupZ + 0.014 * S], 0.005 * S, matBrass, { parent: animGroup, radialSeg: 6 });

    // 6. Central Study Divider Rail, Brass Plaque & Twin Banker's Lamps (Structure Knob)
    if (hasBankerLamps) {
        const dividerRail = markNamedPart(makeMesh(
            'table_center_divider_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.dividerW, L.dividerH, L.dividerD, 0.012 * S, 2, 2.5)),
            matWoodDark
        ));
        dividerRail.position.set(0, L.deskH + L.dividerH * 0.5 - 0.004 * S, L.dividerZ);
        animGroup.add(dividerRail);

        const capRail = makeMesh(
            'table_divider_cap',
            makeRoundedBox(L.dividerW + 0.024 * S, 0.022 * S, L.dividerD + 0.020 * S, 0.007 * S, 2, 2.5),
            matWood
        );
        capRail.position.set(0, L.deskH + L.dividerH + 0.004 * S, L.dividerZ);
        animGroup.add(capRail);

        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.022 * S, 0.018 * S],
            [0.012 * S, 0.032 * S],
            [0.020 * S, 0.048 * S],
            [0.008 * S, 0.062 * S],
            [0, 0.064 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const finial = makeMesh(`table_divider_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.position.set(sgn * (L.dividerW * 0.5 - 0.024 * S), L.deskH + L.dividerH + 0.012 * S, L.dividerZ);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        // Recessed brass power/USB grommet bar on top of divider rail
        const powerHub = makeMesh(
            'table_power_hub',
            makeRecessedPanel(0.20 * S, 0.020 * S, 0.048 * S, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' }),
            matIron
        );
        powerHub.position.set(0, L.deskH + L.dividerH + 0.016 * S, L.dividerZ);
        animGroup.add(powerHub);

        // Brass library table number plaque mounted strictly proud of the divider rail (+Z)
        const plaqueFrame = markNamedPart(makeMesh(
            'table_number_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.074 * S, 0.016 * S, 0.005 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, dividerRail, '+z', 0.003 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('table_number_plaque_decal', plaqueFrame, matPlaqueDecal, [0.222 * S, 0.060 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Twin Classic Brass Banker's Lamps
        const lampBaseGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.054 * S, 0.016 * S],
            [0.036 * S, 0.030 * S],
            [0.018 * S, 0.044 * S],
            [0, 0.046 * S]
        ], 12);
        const endCapGeo = makeLatheProfile([
            [0, 0],
            [0.048 * S, 0],
            [0.050 * S, 0.012 * S],
            [0.032 * S, 0.020 * S],
            [0, 0.022 * S]
        ], 10);
        const rBulb = 0.022 * S;
        const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
        const lampTopY = L.deskH + L.dividerH + 0.012 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.lampX;

            const lBase = markNamedPart(makeMesh(`banker_lamp_base_${tag}`, lampBaseGeo, matBrass));
            lBase.position.set(lx, lampTopY, L.dividerZ);
            animGroup.add(lBase);

            const stemGeo = makeTaperedTube([
                [lx, lampTopY + 0.036 * S, L.dividerZ],
                [lx, lampTopY + 0.16 * S, L.dividerZ - 0.02 * S],
                [lx, lampTopY + 0.28 * S, L.dividerZ + 0.02 * S],
                [lx, lampTopY + 0.30 * S, L.dividerZ + 0.075 * S]
            ], [0.012 * S, 0.010 * S, 0.009 * S, 0.009 * S], 10, 8);
            const lStem = makeMesh(`banker_lamp_stem_${tag}`, stemGeo, matBrass);
            animGroup.add(lStem);

            const shadeY = lampTopY + 0.285 * S;
            const shadeZ = L.dividerZ + 0.095 * S;
            const shade = markNamedPart(makeMesh(
                `banker_lamp_shade_${tag}`,
                makeRoundedBox(0.22 * S, 0.088 * S, 0.115 * S, 0.032 * S, 2, 2.4),
                matShadeGlass
            ));
            shade.position.set(lx, shadeY, shadeZ);
            shade.rotation.x = 0.22;
            animGroup.add(shade);

            for (const cSgn of [-1, 1]) {
                const cap = makeMesh(`banker_lamp_cap_${tag}_${cSgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
                cap.position.set(lx + cSgn * 0.106 * S, shadeY, shadeZ);
                cap.rotation.z = cSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(cap);
            }

            const bulb = makeMesh(`banker_lamp_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, shadeY - 0.014 * S, shadeZ + 0.006 * S);
            animGroup.add(bulb);

            makeStrutBetween(
                `banker_lamp_chain_${tag}`,
                [lx + 0.035 * S, shadeY - 0.018 * S, shadeZ - 0.012 * S],
                [lx + 0.035 * S, shadeY - 0.095 * S, shadeZ - 0.012 * S],
                0.003 * S,
                matBrass,
                { parent: animGroup, radialSeg: 6 }
            );
        }
        lampBaseGeo.dispose();
        endCapGeo.dispose();
        bulbGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [L.deskW * 0.25, L.deskH, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_2', animGroup, [-L.deskW * 0.25, L.deskH, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    if (drawerLOff) {
        addSocket('interior_socket', drawerLOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tabletop, { name: 'col_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });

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