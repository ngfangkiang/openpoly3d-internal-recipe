// Asset: library_study_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'library_study_table',
    name: 'Library Study Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'study_reading'],
    sceneTags: ['library', 'study', 'table', 'desk', 'school', 'campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'oxford_walnut', 'birch_academy'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.25, max: 1.95, step: 0.15 },
        hasCarrelDivider: { type: 'boolean', group: 'structure', default: true },
        hasReadingLamps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Library Table', values: { colorway: 'heritage_oak', widthSpan: 1.60, hasCarrelDivider: true, hasReadingLamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Reading Table', values: { colorway: 'birch_academy', widthSpan: 1.25, hasCarrelDivider: false, hasReadingLamps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Oxford Study Hall', values: { colorway: 'oxford_walnut', widthSpan: 1.95, hasCarrelDivider: true, hasReadingLamps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Archive Study', values: { colorway: 'oxford_walnut', widthSpan: 1.75, hasCarrelDivider: true, hasReadingLamps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Banker Lamp Table', values: { colorway: 'heritage_oak', widthSpan: 1.60, hasCarrelDivider: false, hasReadingLamps: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_chair', 'wooden_library_bookshelf', 'campus_study_carrel', 'vintage_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        inferSpatialPropRoleProfile, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'oxford_walnut', 'birch_academy'], 'heritage_oak');
    const widthSpan = clamp(options.widthSpan, 1.25, 1.95, 1.60);
    const hasCarrelDivider = options.hasCarrelDivider !== undefined ? Boolean(options.hasCarrelDivider) : true;
    const hasReadingLamps = options.hasReadingLamps !== undefined ? Boolean(options.hasReadingLamps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasCarrelDivider, hasReadingLamps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: { wood: '#9C6B3F', woodDark: '#6E4726', leather: '#2E5A44', brass: '#D4A24C', iron: '#383E47', shade: '#1F7A4C', bookA: '#A8323E', bookB: '#2A4E85', glow: '#FFAA3B' },
        oxford_walnut: { wood: '#6B442A', woodDark: '#472B19', leather: '#6B242B', brass: '#DCAC54', iron: '#2B3038', shade: '#1A6E44', bookA: '#2B6148', bookB: '#8C5B2E', glow: '#FF9E2C' },
        birch_academy: { wood: '#D6B68B', woodDark: '#A88255', leather: '#2F5E8E', brass: '#C8CFD8', iron: '#4A525E', shade: '#2D6BA3', bookA: '#C94B4B', bookB: '#3B7A57', glow: '#FFE58F' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;

    const tableW = widthSpan * S;
    const tableH = 0.75 * S;
    const tableD = 0.86 * S;
    const topThick = 0.052 * S;
    const apronH = 0.132 * S;
    const legInsetX = 0.105 * S;
    const legInsetZ = 0.105 * S;
    const rLegTop = 0.038 * S;
    const innerSpanX = tableW - 2 * (legInsetX + rLegTop + 0.02 * S);
    const centerPierW = 0.075 * S;
    const bayW = (innerSpanX - centerPierW) * 0.5;
    const drawerW = Math.min(0.46 * S, bayW - 0.024 * S);

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, apronH,
        apronY: tableH - topThick - apronH * 0.5 + 0.008 * S,
        apronFrontZ: tableD * 0.5 - legInsetZ + 0.012 * S,
        apronBackZ: -tableD * 0.5 + legInsetZ - 0.012 * S,
        legInsetX, legInsetZ,
        legTopY: tableH - topThick + 0.012 * S,
        rLegBot: 0.021 * S, rLegMid: 0.034 * S, rLegTop,
        stretcherY: 0.19 * S,
        innerSpanX, centerPierW, bayW,
        drawerW, drawerH: 0.098 * S, drawerD: 0.44 * S,
        drawerCenterX: centerPierW * 0.5 + bayW * 0.5,
        drawerStroke: 0.28 * S,
        dividerH: 0.25 * S, dividerD: 0.044 * S, dividerZ: -0.04 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_table_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_table_leather', 'cloth_accent', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', { color: pal.shade, roughness: 0.12, metalness: 0.14, clearcoat: 0.75, clearcoatRoughness: 0.12 });
    const matPaper = makeMat('mat_study_paper', 'primary_surface', { color: '#F5EEDB', roughness: 0.88, metalness: 0.0 });
    const matBookA = makeMat('mat_book_cover_a', 'cloth_accent', { color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_cover_b', 'cloth_accent', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_library_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B862';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F3D283';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUDY TABLE 04', w * 0.5, h * 0.40, w - 48);
        ctx.fillStyle = '#D4A857';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('QUIET READING ZONE', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.42, transparent: false });

    const matNoteDecal = makeCanvasDecal('mat_notebook_pages_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BB2C9';
        ctx.lineWidth = 3;
        for (let y = 52; y < h - 28; y += 28) {
            ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(w - 28, y); ctx.stroke();
        }
        ctx.strokeStyle = '#D98880';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(w * 0.5, 16); ctx.lineTo(w * 0.5, h - 16); ctx.stroke();
        ctx.fillStyle = '#3C4856';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('NOTES: ARCHIVE', 36, 38, w * 0.42);
    }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    // 1. Primary Tabletop & Under-bevel Plinth
    const topMesh = markNamedPart(makeMesh('table_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, smoothVal)), matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const topTrim = makeMesh('table_top_trim', makeRoundedBox(L.tableW - 0.044 * S, 0.018 * S, L.tableD - 0.044 * S, 0.006 * S, 1, 2.5), matWoodDark);
    topTrim.position.set(0, L.tableH - L.topThick - 0.004 * S, 0);
    animGroup.add(topMesh, topTrim);

    // Writing Blotter Pad(s) with Brass Corner Protectors
    const blotterW = hasCarrelDivider ? Math.min(0.56 * S, L.tableW * 0.36) : Math.min(0.76 * S, L.tableW * 0.50);
    const blotterD = hasCarrelDivider ? 0.30 * S : 0.42 * S;
    const blotterPositions = hasCarrelDivider
        ? [[-L.tableW * 0.24, 0.20 * S, 'l'], [L.tableW * 0.24, 0.20 * S, 'r']]
        : [[0, 0.06 * S, 'center']];
    for (const [bx, bz, bTag] of blotterPositions) {
        const pad = makeMesh(`table_blotter_${bTag}`, makeRoundedBox(blotterW, 0.008 * S, blotterD, 0.003 * S, 1, 2.5), matLeather);
        pad.position.set(bx, L.tableH + 0.003 * S, bz);
        animGroup.add(pad);
        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                const cap = makeMesh(`table_blotter_corner_${bTag}_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.022 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5), matBrass);
                cap.position.set(bx + cx * (blotterW * 0.5 - 0.006 * S), L.tableH + 0.004 * S, bz + cz * (blotterD * 0.5 - 0.006 * S));
                animGroup.add(cap);
            }
        }
    }

    // 2. Turned Academic Legs, Brass Sabots, Corner Gussets & H-Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.06 * S], [L.rLegBot * 1.05, 0.14 * S],
        [L.rLegMid * 0.96, L.stretcherY - 0.02 * S], [L.rLegMid * 1.12, L.stretcherY],
        [L.rLegMid * 0.95, L.stretcherY + 0.025 * S], [L.rLegTop * 0.92, L.legTopY - 0.14 * S],
        [L.rLegTop, L.legTopY - 0.11 * S], [L.rLegTop, L.legTopY], [0, L.legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.003 * S, 0], [L.rLegBot * 1.16 + 0.003 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const bracketGeo = makeRoundedBox(0.088 * S, 0.032 * S, 0.088 * S, 0.006 * S, 1, 2.5);

    const legXAbs = L.tableW * 0.5 - L.legInsetX;
    const legZAbs = L.tableD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legXAbs;
            const lz = sz * legZAbs;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const brk = makeMesh(`table_leg_collar_${tag}`, bracketGeo, matWoodDark);
            brk.position.set(lx, L.apronY + L.apronH * 0.38, lz);
            animGroup.add(leg, fer, brk);
        }
        makeStrutBetween(
            `table_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legXAbs, L.stretcherY, -legZAbs],
            [sx * legXAbs, L.stretcherY, legZAbs],
            [0.020 * S, 0.020 * S], matWoodDark, { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'table_stretcher_center',
        [-legXAbs, L.stretcherY, 0],
        [legXAbs, L.stretcherY, 0],
        [0.022 * S, 0.022 * S], matWoodDark, { parent: animGroup, embed: 0.018 * S }
    );
    for (const sx of [-1, 1]) {
        const tieCollar = makeMesh(`table_stretcher_collar_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.052 * S, 0.052 * S, 0.006 * S, 1, 2.5), matBrass);
        tieCollar.position.set(sx * (legXAbs - 0.035 * S), L.stretcherY, 0);
        animGroup.add(tieCollar);
    }
    legGeo.dispose(); ferruleGeo.dispose(); bracketGeo.dispose();

    // 3. Recessed Side & Rear Aprons + Cable Routing Tray + Front Apron Framing
    const sideApronLen = L.tableD - 2 * (L.legInsetZ + L.rLegTop * 0.45);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.038 * S, L.apronH, sideApronLen, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sx * (legXAbs - 0.004 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    const backApron = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.innerSpanX + 0.05 * S, L.apronH, 0.040 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    backApron.position.set(0, L.apronY, L.apronBackZ);
    const cableTray = markNamedPart(makeMesh(
        'table_rear_cable_tray',
        makeRecessedPanel(L.innerSpanX * 0.68, 0.072 * S, 0.085 * S, 0.012 * S, 0.058 * S, 0.004 * S, { upAxis: '+y' }),
        matIron
    ));
    cableTray.position.set(0, L.apronY - 0.052 * S, L.apronBackZ + 0.062 * S);
    animGroup.add(backApron, cableTray);

    for (const sx of [-1, 1]) {
        const rearPort = makeMesh(`table_rear_port_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.042 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        rearPort.position.set(sx * L.innerSpanX * 0.28, L.apronY, L.apronBackZ - 0.018 * S);
        animGroup.add(rearPort);
    }

    // Front Apron Center Pier + Outer Side Piers + Drawer Cavity Backing Rail
    const frontCenterPier = makeMesh('table_apron_front_center', makeRoundedBox(L.centerPierW, L.apronH, 0.038 * S, 0.006 * S, 1, 2.5), matWood);
    frontCenterPier.position.set(0, L.apronY, L.apronFrontZ);
    const frontTopRail = makeMesh('table_apron_front_top', makeRoundedBox(L.innerSpanX + 0.05 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.5), matWoodDark);
    frontTopRail.position.set(0, L.apronY + L.apronH * 0.5 - 0.008 * S, L.apronFrontZ);
    const frontBotRail = makeMesh('table_apron_front_bot', makeRoundedBox(L.innerSpanX + 0.05 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.5), matWoodDark);
    frontBotRail.position.set(0, L.apronY - L.apronH * 0.5 + 0.008 * S, L.apronFrontZ);
    animGroup.add(frontCenterPier, frontTopRail, frontBotRail);

    // 4. Twin Prismatic-Slide Study Drawers (Upward-Opening Recessed Boxes)
    let drawerOffL = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const slideRatio = sx > 0 ? openAmount : openAmount * 0.55;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [sx * L.drawerCenterX, L.apronY, L.apronFrontZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
        if (sx > 0) drawerOffL = dOff;

        const dBox = markNamedPart(makeMesh(
            `table_drawer_box_${tag}`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(
            `table_drawer_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
            matWood
        );
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(
            `table_drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.022 * S, 0.007 * S, 1, 2.5)),
            matBrass
        );
        dPull.position.set(0, -0.006 * S, 0.025 * S);
        const dLabel = makeMesh(`table_drawer_label_${tag}`, makeRoundedBox(0.068 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        dLabel.position.set(0, 0.024 * S, 0.020 * S);
        dOff.add(dBox, dFront, dPull, dLabel);

        // Interior study ruler & notepad tucked inside drawer cavity
        const ruler = makeMesh(`drawer_ruler_${tag}`, makeRoundedBox(0.20 * S, 0.006 * S, 0.026 * S, 0.002 * S, 1, 2.5), matBrass);
        ruler.position.set(sx * 0.04 * S, -L.drawerH * 0.30, -L.drawerD * 0.36);
        ruler.rotation.y = sx * 0.14;
        const notePad = makeMesh(`drawer_notepad_${tag}`, makeRoundedBox(0.13 * S, 0.014 * S, 0.17 * S, 0.003 * S, 1, 2.5), matPaper);
        notePad.position.set(-sx * 0.06 * S, -L.drawerH * 0.28, -L.drawerD * 0.52);
        notePad.rotation.y = -sx * 0.08;
        dOff.add(ruler, notePad);
    }

    // 5. Optional Carrel Divider Spine + Engraved Brass Library Plaque
    if (hasCarrelDivider) {
        const divW = L.tableW - 0.16 * S;
        const divWall = markNamedPart(makeMesh(
            'carrel_divider_wall',
            makeRecessedPanel(divW, L.dividerH, L.dividerD, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        ));
        divWall.position.set(0, L.tableH + L.dividerH * 0.5 - 0.010 * S, L.dividerZ);

        const divCap = makeMesh(
            'carrel_divider_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(divW + 0.04 * S, 0.026 * S, 0.096 * S, 0.008 * S, 2, 2.5)),
            matWoodDark
        );
        divCap.position.set(0, L.tableH + L.dividerH + 0.002 * S, L.dividerZ);

        const divBackRail = makeMesh('carrel_divider_back_trim', makeRoundedBox(divW - 0.06 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        divBackRail.position.set(0, L.tableH + L.dividerH * 0.62, L.dividerZ - L.dividerD * 0.5 - 0.005 * S);

        const powerHub = makeMesh('carrel_power_hub', makeRecessedPanel(0.16 * S, 0.044 * S, 0.026 * S, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' }), matIron);
        powerHub.position.set(0, L.tableH + 0.032 * S, L.dividerZ + L.dividerD * 0.5 + 0.006 * S);

        const wingPts = [
            [-0.14 * S, 0], [0.14 * S, 0], [0.10 * S, 0.05 * S], [0.03 * S, L.dividerH - 0.01 * S],
            [-0.03 * S, L.dividerH - 0.01 * S], [-0.10 * S, 0.05 * S]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S });
        for (const sx of [-1, 1]) {
            const wing = makeMesh(`carrel_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matWoodDark);
            wing.position.set(sx * (divW * 0.5 - 0.012 * S), L.tableH - 0.008 * S, L.dividerZ);
            animGroup.add(wing);
        }
        wingGeo.dispose();

        const plaqueFrame = makeMesh('carrel_plaque_frame', makeRoundedBox(0.19 * S, 0.084 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        animGroup.add(divWall, divCap, divBackRail, powerHub, plaqueFrame);
        mountOnBounds(plaqueFrame, divWall, '+z', 0.002 * S, [0, 0.032 * S, 0]);
        mountSurfaceDecal('carrel_plaque_decal', plaqueFrame, matPlaqueDecal, [0.168 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 });
    } else {
        const grommetGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.010 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const grommet = makeMesh('table_center_grommet', grommetGeo, matBrass);
        grommet.position.set(0, L.tableH - 0.002 * S, -L.tableD * 0.28);
        grommetGeo.dispose();

        const apronPlaque = makeMesh('apron_plaque_frame', makeRoundedBox(0.068 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
        animGroup.add(grommet, apronPlaque);
        mountOnBounds(apronPlaque, frontCenterPier, '+z', 0.002 * S, [0, 0, 0]);
        mountSurfaceDecal('apron_plaque_decal', apronPlaque, matPlaqueDecal, [0.056 * S, 0.032 * S], { face: '+z', surfaceOffset: 0.0045 });
    }

    // 6. Iconic Banker's Reading Lamp & Asymmetric Library Study Props
    if (hasReadingLamps) {
        const lampZ = hasCarrelDivider ? 0.08 * S : -0.20 * S;
        const lampPositions = widthSpan >= 1.75
            ? [[-L.tableW * 0.32, lampZ, 'l'], [L.tableW * 0.32, lampZ, 'r']]
            : [[-L.tableW * 0.30, lampZ, 'main']];

        const baseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.014 * S], [0.052 * S, 0.026 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
        ], 12);
        for (const [lx, lz, lTag] of lampPositions) {
            const lBase = markNamedPart(makeMesh(`banker_lamp_base_${lTag}`, baseGeo, matBrass));
            lBase.position.set(lx, L.tableH - 0.004 * S, lz);
            const stemPts = [
                [lx, L.tableH + 0.026 * S, lz],
                [lx, L.tableH + 0.22 * S, lz - 0.015 * S],
                [lx, L.tableH + 0.33 * S, lz + 0.015 * S],
                [lx, L.tableH + 0.34 * S, lz + 0.058 * S]
            ];
            const stem = makeMesh(`banker_lamp_stem_${lTag}`, makeTaperedTube(stemPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 10, 8), matBrass);
            const shade = markNamedPart(makeMesh(
                `banker_lamp_shade_${lTag}`,
                makeRoundedBox(0.21 * S, 0.068 * S, 0.112 * S, 0.026 * S, 2, 2.2),
                matShade
            ));
            shade.position.set(lx, L.tableH + 0.335 * S, lz + 0.068 * S);
            shade.rotation.x = 0.26;
            const bulb = makeMesh(`banker_lamp_bulb_${lTag}`, new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
            bulb.position.set(lx, L.tableH + 0.312 * S, lz + 0.072 * S);
            const pullChain = makeMesh(`banker_lamp_chain_${lTag}`, new THREE.CylinderGeometry(0.003 * S, 0.003 * S, 0.075 * S, 6), matBrass);
            pullChain.position.set(lx + 0.045 * S, L.tableH + 0.275 * S, lz + 0.060 * S);
            animGroup.add(lBase, stem, shade, bulb, pullChain);
        }
        baseGeo.dispose();

        // Asymmetric Stack of 3 Hardcover Books on Right Side
        const bookX = L.tableW * 0.31;
        const bookZ = hasCarrelDivider ? 0.22 * S : 0.14 * S;
        const bookSpecs = [
            { w: 0.18 * S, h: 0.032 * S, d: 0.24 * S, mat: matBookA, yaw: 0.06 + (rand() - 0.5) * 0.06 },
            { w: 0.165 * S, h: 0.028 * S, d: 0.22 * S, mat: matBookB, yaw: -0.10 + (rand() - 0.5) * 0.06 },
            { w: 0.15 * S, h: 0.024 * S, d: 0.20 * S, mat: matLeather, yaw: 0.14 + (rand() - 0.5) * 0.06 }
        ];
        let curBookY = L.tableH - 0.002 * S;
        for (let i = 0; i < bookSpecs.length; i++) {
            const b = bookSpecs[i];
            const cover = makeMesh(`study_book_cover_${i + 1}`, makeRoundedBox(b.w, b.h, b.d, 0.005 * S, 1, 2.5), b.mat);
            cover.position.set(bookX, curBookY + b.h * 0.5, bookZ);
            cover.rotation.y = b.yaw;
            const pages = makeMesh(`study_book_pages_${i + 1}`, makeRoundedBox(b.w - 0.014 * S, b.h - 0.010 * S, b.d - 0.014 * S, 0.002 * S, 1, 2.5), matPaper);
            pages.position.set(bookX + 0.005 * S, curBookY + b.h * 0.5, bookZ);
            pages.rotation.y = b.yaw;
            animGroup.add(cover, pages);
            curBookY += b.h - 0.002 * S;
        }

        // Open Study Notebook on Left Writing Blotter
        const nbX = hasCarrelDivider ? -L.tableW * 0.22 : -0.14 * S;
        const nbZ = hasCarrelDivider ? 0.22 * S : 0.08 * S;
        const nbCover = makeMesh('study_notebook_cover', makeRoundedBox(0.30 * S, 0.010 * S, 0.21 * S, 0.003 * S, 1, 2.5), matBookB);
        nbCover.position.set(nbX, L.tableH + 0.010 * S, nbZ);
        nbCover.rotation.y = -0.08;
        const nbPages = makeMesh('study_notebook_pages', makeRoundedBox(0.282 * S, 0.012 * S, 0.194 * S, 0.003 * S, 1, 2.5), matPaper);
        nbPages.position.set(nbX, L.tableH + 0.016 * S, nbZ);
        nbPages.rotation.y = -0.08;
        animGroup.add(nbCover, nbPages);
        mountSurfaceDecal('study_notebook_decal', nbPages, matNoteDecal, [0.268 * S, 0.180 * S], { face: '+y', surfaceOffset: 0.0045 });

        // Brass Pen Cup with 2 Pencils
        const cupX = -L.tableW * 0.12;
        const cupZ = hasCarrelDivider ? 0.07 * S : -0.16 * S;
        const cupGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.085 * S], [0.028 * S, 0.085 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const penCup = makeMesh('study_pen_cup', cupGeo, matBrass);
        penCup.position.set(cupX, L.tableH - 0.003 * S, cupZ);
        const pencil1 = makeMesh('study_pencil_1', new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.14 * S, 6), matBookA);
        pencil1.position.set(cupX - 0.008 * S, L.tableH + 0.078 * S, cupZ + 0.004 * S);
        pencil1.rotation.set(0.18, 0, 0.22);
        const pencil2 = makeMesh('study_pencil_2', new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.135 * S, 6), matShade);
        pencil2.position.set(cupX + 0.009 * S, L.tableH + 0.076 * S, cupZ - 0.005 * S);
        pencil2.rotation.set(-0.16, 0, -0.20);
        animGroup.add(penCup, pencil1, pencil2);
        cupGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, hasCarrelDivider ? 0.20 * S : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.24, L.tableH, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.24, L.tableH, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    if (drawerOffL) {
        addSocket('interior_socket', drawerOffL, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(topMesh, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}