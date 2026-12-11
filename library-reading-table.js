// Asset: library_reading_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (dual prismatic_slide drawers)
// Style: cozy_artisan_wood | Dual-sided heritage library table with banker's lamps & study props

export const meta = {
    id: 'library_reading_table',
    name: 'Library Reading Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'reading_lamp'],
    sceneTags: ['library', 'reading_table', 'table', 'furniture', 'school_campus', 'study', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'oxford_mahogany', 'campus_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasBankerLamps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Reading Table', values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.80, hasBankerLamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Study Table', values: { colorway: 'campus_birch', accentColor: '', widthSpan: 1.40, hasBankerLamps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Mahogany Open Drawers', values: { colorway: 'oxford_mahogany', accentColor: '', widthSpan: 2.20, hasBankerLamps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Library Glow', values: { colorway: 'oxford_mahogany', accentColor: '#FF9E2C', widthSpan: 1.80, hasBankerLamps: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Open-Top Birch Table', values: { colorway: 'campus_birch', accentColor: '#4FA8C9', widthSpan: 2.00, hasBankerLamps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_wood_chair', 'library_tall_bookshelf', 'library_card_catalog', 'study_carrel_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'oxford_mahogany', 'campus_birch'], 'heritage_oak');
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
            wood: '#8B5E34', woodDark: '#5E3C1E', leather: '#2B5B44', brass: '#D4A24C',
            iron: '#363C46', glass: '#2E9E6B', paper: '#F3E8D0', bookA: '#9E3238', bookB: '#2E568A', glow: '#FFB84D'
        },
        oxford_mahogany: {
            wood: '#6B3626', woodDark: '#472116', leather: '#5C242A', brass: '#DFB057',
            iron: '#2B3038', glass: '#268C60', paper: '#EFE2C6', bookA: '#2D6B4A', bookB: '#B07C2E', glow: '#FF9E2C'
        },
        campus_birch: {
            wood: '#CFA97E', woodDark: '#9A754E', leather: '#334C6B', brass: '#BFC8D4',
            iron: '#444C58', glass: '#4FA8C9', paper: '#F7F2E7', bookA: '#C94A4A', bookB: '#3D7A5A', glow: '#FFF0A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.94 * S,
        topThick: 0.058 * S,
        apronH: 0.118 * S,
        apronInsetX: 0.105 * S,
        apronInsetZ: 0.095 * S,
        legInsetX: 0.115 * S,
        legInsetZ: 0.105 * S,
        legH: 0.712 * S,
        stretcherY: 0.19 * S,
        drawerW: Math.min(0.46, widthSpan * 0.25) * S,
        drawerH: 0.092 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        blotterH: 0.008 * S,
        spineW: widthSpan * 0.76 * S,
        spineH: 0.056 * S,
        spineD: 0.096 * S
    });

    const matWood = makeMat('mat_lib_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_lib_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_lib_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_lib_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_lib_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_lib_lamp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.84,
        depthWrite: false, emissive: pal.glass, emissiveIntensity: nightMode ? 0.32 : 0.04,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.04, nightEmissive: pal.glass, nightEmissiveIntensity: 0.32
    });
    const matPaper = makeMat('mat_lib_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.88, metalness: 0.0
    });
    const matBookA = makeMat('mat_lib_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_lib_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_lib_bulb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_lib_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B962';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F7E2A8';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('READING TABLE 04', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('QUIET STUDY HALL', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.45, transparent: false });

    const matPageDecal = makeCanvasDecal('mat_lib_page_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F3E8D0';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#6E5840';
        ctx.fillRect(28, 28, w - 56, 10);
        for (let i = 0; i < 8; i++) {
            const yy = 58 + i * 24;
            ctx.fillStyle = i % 3 === 0 ? '#8C4A32' : '#5A4A3A';
            ctx.fillRect(28, yy, (w - 64) * (i === 7 ? 0.62 : 0.94), 6);
        }
    }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lib_wood) matByName.mat_lib_wood.color.set(p.wood);
        if (matByName.mat_lib_wood_dark) matByName.mat_lib_wood_dark.color.set(p.woodDark);
        if (matByName.mat_lib_leather) matByName.mat_lib_leather.color.set(p.leather);
        if (matByName.mat_lib_brass) matByName.mat_lib_brass.color.set(p.brass);
        if (matByName.mat_lib_iron) matByName.mat_lib_iron.color.set(p.iron);
        if (matByName.mat_lib_book_a) matByName.mat_lib_book_a.color.set(p.bookA);
        if (matByName.mat_lib_book_b) matByName.mat_lib_book_b.color.set(p.bookB);
        if (matByName.mat_lib_lamp_glass) {
            matByName.mat_lib_lamp_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_lib_lamp_glass, p.glass, 0.04);
            setNightEmissive(matByName.mat_lib_lamp_glass, p.glass, 0.32);
        }
        if (matByName.mat_lib_bulb_glow) {
            matByName.mat_lib_bulb_glow.color.set(g);
            setDayEmissive(matByName.mat_lib_bulb_glow, g, 0.20);
            setNightEmissive(matByName.mat_lib_bulb_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Tabletop & Beveled Under-Molding ----
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, smooth));
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const underTrim = makeMesh('table_under_molding', makeRoundedBox(L.tableW - 0.06 * S, 0.020 * S, L.tableD - 0.06 * S, 0.006 * S, 1, 2.5), matWoodDark);
    underTrim.position.set(0, L.tableH - L.topThick - 0.006 * S, 0);
    animGroup.add(underTrim);

    // Dual leather writing blotters (+Z and -Z sides) with brass corner guards
    const blotterW = L.tableW * 0.36;
    const blotterD = L.tableD * 0.32;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'front' : 'back';
        const bz = sz * (L.tableD * 0.27);
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const bx = sx * (L.tableW * 0.25);
            const blotter = makeMesh(`table_blotter_${zTag}_${xTag}`, makeRoundedBox(blotterW, L.blotterH, blotterD, 0.003 * S, 1, 2.6), matLeather);
            blotter.position.set(bx, L.tableH + L.blotterH * 0.5, bz);
            animGroup.add(blotter);
            const guard = makeMesh(`blotter_brass_trim_${zTag}_${xTag}`, makeRoundedBox(blotterW * 0.22, L.blotterH + 0.003 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
            guard.position.set(bx, L.tableH + (L.blotterH + 0.003 * S) * 0.5, bz + sz * (blotterD * 0.5 + 0.002 * S));
            animGroup.add(guard);
        }
    }

    // ---- 2. Structural Apron Frame, Rear Wainscoting & Under-Table Cable Raceway ----
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const apronSpanW = L.tableW - L.apronInsetX * 2;
    const apronSpanD = L.tableD - L.apronInsetZ * 2;
    const apronFrontZ = L.tableD * 0.5 - L.apronInsetZ;
    const apronBackZ = -apronFrontZ;

    const apronFront = markNamedPart(makeMesh('table_apron_front', makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.020 * S, 0.016 * S, 0.005 * S), matWoodDark));
    apronFront.position.set(0, apronY, apronFrontZ);
    animGroup.add(apronFront);

    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.020 * S, 0.016 * S, 0.005 * S), matWoodDark));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, apronBackZ);
    animGroup.add(apronBack);

    // Front brass plaque mounted proud of center apron via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = markNamedPart(makeMesh('table_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.012 * S, 0.003 * S, 1, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_plaque_decal', plaqueFrame, matPlaqueDecal, [0.164 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Rear service trim & brass label plates for rich BACK 3/4 detail
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rearBay = makeMesh(`table_rear_panel_${tag}`, makeRoundedBox(L.drawerW, L.drawerH, 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        rearBay.position.set(sx * (L.tableW * 0.25), apronY, apronBackZ - 0.020 * S);
        const rearPull = makeMesh(`table_rear_brass_badge_${tag}`, makeRoundedBox(0.08 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        rearPull.position.set(sx * (L.tableW * 0.25), apronY, apronBackZ - 0.032 * S);
        animGroup.add(rearBay, rearPull);
    }

    // Side recessed aprons
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.036 * S, L.apronH, apronSpanD, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matWoodDark));
        sideApron.position.set(sx * (L.tableW * 0.5 - L.apronInsetX), apronY, 0);
        animGroup.add(sideApron);
    }

    // Under-table central steel cable & power raceway tray
    const cableTray = markNamedPart(makeMesh('table_under_cable_tray', makeRecessedPanel(L.tableW * 0.56, 0.068 * S, 0.14 * S, 0.012 * S, 0.052 * S, 0.004 * S, { upAxis: '+y' }), matIron));
    cableTray.position.set(0, apronY - 0.042 * S, 0);
    animGroup.add(cableTray);

    // ---- 3. Turned Heritage Legs, Brass Ferrules & Continuous H-Stretcher ----
    const rLegFoot = 0.022 * S;
    const rLegShaft = 0.034 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rLegFoot, 0], [rLegFoot * 1.18, 0.045 * S], [rLegFoot * 1.05, 0.075 * S],
        [rLegShaft * 0.86, 0.18 * S], [rLegShaft * 1.12, 0.22 * S], [rLegShaft * 0.96, 0.26 * S],
        [rLegShaft * 1.04, 0.52 * S], [rLegShaft * 1.16, 0.56 * S], [rLegShaft * 1.08, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [rLegFoot * 1.06, 0], [rLegFoot * 1.24, 0.050 * S], [rLegFoot * 1.12, 0.072 * S], [0, 0.072 * S]
    ], 12);

    const legX = L.tableW * 0.5 - L.legInsetX;
    const legZ = L.tableD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const capital = makeMesh(`table_leg_capital_${tag}`, makeRoundedBox(0.088 * S, L.apronH + 0.016 * S, 0.088 * S, 0.008 * S, 1, 2.5), matWoodDark);
            capital.position.set(lx, apronY, lz);
            animGroup.add(leg, ferrule, capital);
        }
        // Continuous side stretcher connecting front & rear legs
        makeStrutBetween(`table_side_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * legX, L.stretcherY, -legZ], [sx * legX, L.stretcherY, legZ], 0.022 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
        const collar = makeMesh(`stretcher_collar_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.058 * S, 0.056 * S, 0.068 * S, 0.006 * S, 1, 2.5), matBrass);
        collar.position.set(sx * legX, L.stretcherY, 0);
        animGroup.add(collar);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Central longitudinal H-stretcher footrest rail + proud brass scuff bar
    makeStrutBetween('table_center_stretcher', [-legX, L.stretcherY, 0], [legX, L.stretcherY, 0], 0.025 * S, matWood, { parent: animGroup, embed: 0.020 * S });
    const scuffBar = markNamedPart(makeMesh('table_footrest_scuff_bar', makeRoundedBox(legX * 1.72, 0.012 * S, 0.030 * S, 0.004 * S, 1, 2.5), matBrass));
    scuffBar.position.set(0, L.stretcherY + 0.026 * S, 0);
    animGroup.add(scuffBar);

    // ---- 4. Dual Interactive Prismatic-Slide Study Drawers (+Z) ----
    let drawerLOff = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const dx = sx * (L.tableW * 0.25);
        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, apronY, apronFrontZ + 0.010 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(pivot, `drawer_${tag}_slide_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (sx > 0) drawerLOff = dOff;

        const box = markNamedPart(makeMesh(`drawer_${tag}_box`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
        box.position.set(0, 0, -L.drawerD * 0.5);
        const front = makeMesh(`drawer_${tag}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
        front.position.set(0, 0, 0.012 * S);
        const pullBack = makeMesh(`drawer_${tag}_pull_plate`, makeRoundedBox(0.11 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        pullBack.position.set(0, 0, 0.027 * S);
        const pullBar = makeMesh(`drawer_${tag}_pull_handle`, makeRoundedBox(0.086 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5), matBrass);
        pullBar.position.set(0, 0, 0.038 * S);
        dOff.add(box, front, pullBack, pullBar);

        // Interior study card & brass ruler visible when drawer slides open
        const card = makeMesh(`drawer_${tag}_index_card`, makeRoundedBox(0.12 * S, 0.006 * S, 0.08 * S, 0.002 * S, 1, 2.6), matPaper);
        card.position.set(-0.04 * S, -L.drawerH * 0.24, -L.drawerD * 0.36);
        card.rotation.y = (rand() - 0.5) * 0.14;
        const ruler = makeMesh(`drawer_${tag}_brass_ruler`, makeRoundedBox(0.22 * S, 0.005 * S, 0.024 * S, 0.002 * S, 1, 2.5), matBrass);
        ruler.position.set(0.02 * S, -L.drawerH * 0.24, -L.drawerD * 0.20);
        ruler.rotation.y = (rand() - 0.5) * 0.08;
        dOff.add(card, ruler);
    }

    // ---- 5. Optional Heritage Banker's Reading Lamps & Center Divider Spine ----
    if (hasBankerLamps) {
        const spine = markNamedPart(makeMesh('table_center_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.spineD, 0.010 * S, 2, 2.5)), matWoodDark));
        spine.position.set(0, L.tableH + L.spineH * 0.5 - 0.004 * S, 0);
        animGroup.add(spine);

        // Dual recessed power/cable grommet bays on the spine
        for (const sx of [-1, 1]) {
            const grommet = makeMesh(`spine_power_bay_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.12 * S, 0.018 * S, 0.058 * S, 0.010 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' }), matIron);
            grommet.position.set(sx * (L.spineW * 0.09), L.tableH + L.spineH - 0.004 * S, 0);
            animGroup.add(grommet);
        }

        // Brass center divider gallery rail
        const railH = 0.085 * S;
        const railTopY = L.tableH + L.spineH + railH - 0.006 * S;
        makeStrutBetween('spine_brass_rail_top', [-L.spineW * 0.45, railTopY, 0], [L.spineW * 0.45, railTopY, 0], 0.008 * S, matBrass, { parent: animGroup });
        for (const px of [-0.44, 0, 0.44]) {
            makeStrutBetween(`spine_rail_post_${px < 0 ? 'r' : px > 0 ? 'l' : 'c'}`, [px * L.spineW, L.tableH + L.spineH - 0.010 * S, 0], [px * L.spineW, railTopY, 0], 0.008 * S, matBrass, { parent: animGroup });
        }

        // Two classic green-glass banker's lamps
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.064 * S, 0.014 * S], [0.052 * S, 0.024 * S],
            [0.036 * S, 0.034 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
        ], 14);
        const shadeProfile = [
            [-0.072 * S, -0.026 * S], [-0.068 * S, 0.018 * S], [-0.034 * S, 0.046 * S],
            [0.034 * S, 0.046 * S], [0.068 * S, 0.018 * S], [0.072 * S, -0.026 * S],
            [0.060 * S, -0.026 * S], [0.054 * S, 0.012 * S], [0.026 * S, 0.034 * S],
            [-0.026 * S, 0.034 * S], [-0.054 * S, 0.012 * S], [-0.060 * S, -0.026 * S]
        ];
        const shadeGeo = makeBeveledExtrude(shadeProfile, 0.21 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
        const bulbGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (L.spineW * 0.30);
            const baseY = L.tableH + L.spineH - 0.008 * S;
            const lampBase = markNamedPart(makeMesh(`banker_lamp_base_${tag}`, lampBaseGeo, matBrass));
            lampBase.position.set(lx, baseY, 0);
            animGroup.add(lampBase);

            const stemTopY = baseY + 0.34 * S;
            makeStrutBetween(`banker_lamp_stem_${tag}`, [lx, baseY + 0.032 * S, 0], [lx, stemTopY, 0], 0.011 * S, matBrass, { parent: animGroup });
            const yoke = makeMesh(`banker_lamp_yoke_${tag}`, makeRoundedBox(0.245 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
            yoke.position.set(lx, stemTopY + 0.008 * S, 0);
            const shade = markNamedPart(makeMesh(`banker_lamp_shade_${tag}`, shadeGeo, matGlass));
            shade.position.set(lx, stemTopY - 0.006 * S, 0);
            const bulb = makeMesh(`banker_lamp_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, stemTopY - 0.012 * S, 0);
            const chain = makeMesh(`banker_lamp_pull_${tag}`, makeRoundedBox(0.010 * S, 0.075 * S, 0.010 * S, 0.004 * S, 1, 2.5), matBrass);
            chain.position.set(lx + sx * 0.036 * S, stemTopY - 0.056 * S, 0.018 * S);
            animGroup.add(yoke, shade, bulb, chain);
        }
        lampBaseGeo.dispose();
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // ---- 6. Asymmetric Curated Library Props (Stacked Books, Open Tome & Pen Cup) ----
    // Stacked hardcover books on front-right corner
    const stackX = -L.tableW * 0.32;
    const stackZ = L.tableD * 0.25;
    const bookSpecs = [
        { w: 0.21 * S, h: 0.034 * S, d: 0.155 * S, mat: matBookB, yaw: 0.14 },
        { w: 0.19 * S, h: 0.030 * S, d: 0.142 * S, mat: matBookA, yaw: -0.09 },
        { w: 0.16 * S, h: 0.026 * S, d: 0.122 * S, mat: matLeather, yaw: 0.22 }
    ];
    let curBookY = L.tableH + L.blotterH - 0.002 * S;
    bookSpecs.forEach((bk, idx) => {
        const cover = makeMesh(`study_book_cover_${idx + 1}`, makeRoundedBox(bk.w, bk.h, bk.d, 0.006 * S, 1, 2.4), bk.mat);
        cover.position.set(stackX, curBookY + bk.h * 0.5, stackZ);
        cover.rotation.y = bk.yaw;
        const pages = makeMesh(`study_book_pages_${idx + 1}`, makeRoundedBox(bk.w - 0.014 * S, bk.h - 0.008 * S, bk.d - 0.012 * S, 0.003 * S, 1, 2.5), matPaper);
        pages.position.set(stackX + Math.cos(bk.yaw) * 0.005 * S, curBookY + bk.h * 0.5, stackZ - Math.sin(bk.yaw) * 0.005 * S);
        pages.rotation.y = bk.yaw;
        animGroup.add(cover, pages);
        curBookY += bk.h - 0.001 * S;
    });

    // Open reading tome on front-left blotter with printed page decal
    const tomeX = L.tableW * 0.23;
    const tomeZ = L.tableD * 0.26;
    const tomeY = L.tableH + L.blotterH + 0.006 * S;
    const tomeSpine = markNamedPart(makeMesh('open_tome_spine', makeRoundedBox(0.028 * S, 0.014 * S, 0.22 * S, 0.004 * S, 1, 2.5), matBookA));
    tomeSpine.position.set(tomeX, tomeY, tomeZ);
    animGroup.add(tomeSpine);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const board = makeMesh(`open_tome_cover_${tag}`, makeRoundedBox(0.145 * S, 0.008 * S, 0.224 * S, 0.003 * S, 1, 2.5), matBookA);
        board.position.set(tomeX + sx * 0.076 * S, tomeY + 0.006 * S, tomeZ);
        board.rotation.z = sx * 0.09;
        const leaf = makeMesh(`open_tome_pages_${tag}`, makeRoundedBox(0.134 * S, 0.014 * S, 0.208 * S, 0.004 * S, 1, 2.4), matPaper);
        leaf.position.set(tomeX + sx * 0.073 * S, tomeY + 0.014 * S, tomeZ);
        leaf.rotation.z = sx * 0.09;
        animGroup.add(board, leaf);
        if (sx < 0) {
            mountSurfaceDecal('open_tome_text_decal', leaf, matPageDecal, [0.112 * S, 0.176 * S], { face: '+y', surfaceOffset: 0.0045 });
        }
    }

    // Turned brass pen cup + angled study pencils on rear-left blotter
    const cupX = L.tableW * 0.34;
    const cupZ = -L.tableD * 0.24;
    const cupY = L.tableH + L.blotterH - 0.002 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.02 * S], [0.034 * S, 0.092 * S],
        [0.028 * S, 0.092 * S], [0.026 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const penCup = markNamedPart(makeMesh('table_brass_pen_cup', cupGeo, matBrass));
    penCup.position.set(cupX, cupY, cupZ);
    animGroup.add(penCup);
    cupGeo.dispose();

    makeStrutBetween('study_pencil_1', [cupX - 0.006 * S, cupY + 0.018 * S, cupZ], [cupX + 0.022 * S, cupY + 0.145 * S, cupZ + 0.012 * S], 0.0045 * S, matBookA, { parent: animGroup });
    makeStrutBetween('study_pencil_2', [cupX + 0.008 * S, cupY + 0.018 * S, cupZ - 0.006 * S], [cupX - 0.018 * S, cupY + 0.138 * S, cupZ - 0.016 * S], 0.0045 * S, matBookB, { parent: animGroup });

    // ---- 7. Standard Sockets & Analytical Collider ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.24, L.tableH, -L.tableD * 0.26], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.24, L.tableH, L.tableD * 0.26], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    if (drawerLOff) {
        addSocket('interior_socket', drawerLOff, [0, -L.drawerH * 0.20, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_reading_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}