// Asset: scholar_research_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'scholar_research_desk',
    name: 'Scholar Research Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'tilting_lectern', 'surface_placement'],
    sceneTags: ['desk', 'scholar', 'research', 'study', 'library', 'campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxford_walnut', options: ['oxford_walnut', 'royal_mahogany', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.20, max: 1.76, step: 0.08 },
        hasHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oxford Scholar Study',
            values: { colorway: 'oxford_walnut', accentColor: '', widthSpan: 1.48, hasHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reading Table',
            values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.20, hasHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Archive Desk',
            values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 1.76, hasHutch: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Research',
            values: { colorway: 'oxford_walnut', accentColor: '#FF9E2C', widthSpan: 1.56, hasHutch: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Nordic Drafting',
            values: { colorway: 'nordic_oak', accentColor: '#2EE59D', widthSpan: 1.44, hasHutch: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_study_chair', 'arcane_globe_orrery', 'scholar_bookcase_tall', 'brass_reading_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxford_walnut', 'royal_mahogany', 'nordic_oak'], 'oxford_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.76, 1.48);
    const hasHutch = options.hasHutch !== undefined ? Boolean(options.hasHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxford_walnut: {
            wood: '#7E5330', woodDark: '#56361D', leather: '#2A4E3E',
            brass: '#D4A24C', iron: '#363C45', parchment: '#F2E5C8',
            bookA: '#9E343E', bookB: '#2C5B8C', bookC: '#3F6E4A',
            shade: '#278A5B', glow: '#FF9E2C'
        },
        royal_mahogany: {
            wood: '#693228', woodDark: '#471E17', leather: '#4B2836',
            brass: '#DFB054', iron: '#2D3038', parchment: '#F5E9CE',
            bookA: '#2F5C7E', bookB: '#7E4E28', bookC: '#583A6E',
            shade: '#2B8E6C', glow: '#FFB347'
        },
        nordic_oak: {
            wood: '#C8A373', woodDark: '#9A764A', leather: '#334C63',
            brass: '#C9B06B', iron: '#444C57', parchment: '#F7EEDB',
            bookA: '#B84B3E', bookB: '#3E6F8C', bookC: '#4C7A57',
            shade: '#3B9C7A', glow: '#FFF0A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxford_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.76 * S;
    const topThick = 0.056 * S;
    const pedW = 0.40 * S;
    const pedFootH = 0.14 * S;
    const pedBodyH = deskH - topThick - pedFootH;
    const pedD = deskD - 0.10 * S;
    const kneeW = deskW - pedW - 0.16 * S;
    const apronH = 0.125 * S;
    const hutchW = deskW - 0.08 * S;
    const hutchH = 0.28 * S;
    const hutchD = 0.22 * S;
    const lecternW = Math.min(0.46 * S, kneeW * 0.62);
    const lecternD = 0.30 * S;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick,
        pedW, pedFootH, pedBodyH, pedD,
        pedX: deskW * 0.5 - pedW * 0.5 - 0.05 * S,
        kneeW,
        kneeCenterX: -pedW * 0.5 - 0.02 * S,
        apronH,
        apronY: deskH - topThick - apronH * 0.5 + 0.006 * S,
        legH: deskH - topThick + 0.012 * S,
        pedDrawerW: pedW - 0.056 * S,
        pedDrawerH: (pedBodyH - 0.08 * S) / 3,
        pedDrawerD: pedD - 0.06 * S,
        drawerStroke: 0.30 * S,
        centerDrawerW: Math.max(0.36 * S, kneeW - 0.10 * S),
        centerDrawerH: apronH - 0.028 * S,
        centerDrawerD: 0.42 * S,
        centerDrawerStroke: 0.24 * S,
        hutchW, hutchH, hutchD,
        hutchZ: -deskD * 0.5 + hutchD * 0.5 + 0.02 * S,
        lecternW, lecternD,
        lecternX: -pedW * 0.45 - 0.02 * S,
        lecternHingeZ: -deskD * 0.5 + (hasHutch ? hutchD + 0.09 * S : 0.15 * S),
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_scholar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_scholar_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_scholar_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_scholar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_scholar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matParchment = makeMat('mat_scholar_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.88, metalness: 0.0
    });
    const matBookA = makeMat('mat_scholar_book_a', 'secondary_trim', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_scholar_book_b', 'secondary_trim', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookC = makeMat('mat_scholar_book_c', 'secondary_trim', {
        color: pal.bookC, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matShade = makeMat('mat_banker_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matManuscriptDecal = makeCanvasDecal('mat_manuscript_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4E7CA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5430';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 14);
        ctx.lineTo(w * 0.5, h - 14);
        ctx.stroke();

        ctx.fillStyle = '#8B2E2E';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('CODEX ASTRONOMICA', 30, 56, w * 0.42);

        ctx.strokeStyle = '#3B3026';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 8; i++) {
            const ly = 84 + i * 28;
            ctx.beginPath();
            ctx.moveTo(30, ly);
            ctx.lineTo(w * 0.45 - (i % 3) * 18, ly);
            ctx.stroke();
        }

        const cx = w * 0.75;
        const cy = h * 0.48;
        ctx.strokeStyle = '#9C6B32';
        ctx.lineWidth = 3;
        for (const r of [72, 48, 22]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - 86, cy);
        ctx.lineTo(cx + 86, cy);
        ctx.moveTo(cx, cy - 86);
        ctx.lineTo(cx, cy + 86);
        ctx.stroke();
        ctx.fillStyle = '#3B3026';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillText('FIG. IV — ORBITA', w * 0.56, h - 42, w * 0.38);
    }, { width: 512, height: 340, roughness: 0.86, metalness: 0.0, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C9963B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3114';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B1B0A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVUM SCHOLAE', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxford_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scholar_wood) matByName.mat_scholar_wood.color.set(p.wood);
        if (matByName.mat_scholar_wood_dark) matByName.mat_scholar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_scholar_leather) matByName.mat_scholar_leather.color.set(p.leather);
        if (matByName.mat_scholar_brass) matByName.mat_scholar_brass.color.set(p.brass);
        if (matByName.mat_scholar_iron) matByName.mat_scholar_iron.color.set(p.iron);
        if (matByName.mat_scholar_book_a) matByName.mat_scholar_book_a.color.set(p.bookA);
        if (matByName.mat_scholar_book_b) matByName.mat_scholar_book_b.color.set(p.bookB);
        if (matByName.mat_scholar_book_c) matByName.mat_scholar_book_c.color.set(p.bookC);
        if (matByName.mat_banker_shade) matByName.mat_banker_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.65);
        }
    });

    // 1. Primary Tabletop & Molded Under-Edge Trim
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, L.smoothness));
    const topMesh = markNamedPart(makeMesh('desk_tabletop', topGeo, matWood));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const underTrim = makeMesh(
        'desk_top_under_molding',
        makeRoundedBox(L.deskW - 0.024 * S, 0.018 * S, L.deskD - 0.024 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    underTrim.position.set(0, L.deskH - L.topThick - 0.005 * S, 0);
    animGroup.add(underTrim);

    // 2. Tooled Leather Desk Blotter with Brass Corner Guards
    const blotterW = Math.min(0.64 * S, L.kneeW * 0.84);
    const blotterD = 0.40 * S;
    const blotterZ = L.lecternHingeZ + L.lecternD * 0.5 + 0.01 * S;
    const deskBlotter = markNamedPart(makeMesh(
        'desk_leather_blotter',
        makeRoundedBox(blotterW, 0.008 * S, blotterD, 0.004 * S, 1, 2.6),
        matLeather
    ));
    deskBlotter.position.set(L.lecternX, L.deskH + 0.004 * S, blotterZ);
    animGroup.add(deskBlotter);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const corner = makeMesh(
                `blotter_corner_${tag}`,
                makeRoundedBox(0.036 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.6),
                matBrass
            );
            corner.position.set(
                L.lecternX + sx * (blotterW * 0.5 - 0.015 * S),
                L.deskH + 0.005 * S,
                blotterZ + sz * (blotterD * 0.5 - 0.015 * S)
            );
            animGroup.add(corner);
        }
    }

    // 3. Right-Side 3-Drawer Pedestal Cabinet (Recessed Cavity + Turned Feet)
    const pedCenterY = L.pedFootH + L.pedBodyH * 0.5;
    const pedCarcass = markNamedPart(makeMesh(
        'desk_pedestal_carcass',
        makeRecessedPanel(L.pedW, L.pedBodyH, L.pedD, 0.026 * S, L.pedD * 0.82, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    pedCarcass.position.set(L.pedX, pedCenterY, 0);
    animGroup.add(pedCarcass);

    const pedPlinth = makeMesh(
        'desk_pedestal_plinth',
        makeRoundedBox(L.pedW + 0.016 * S, 0.032 * S, L.pedD + 0.016 * S, 0.008 * S, 2, 2.5),
        matWoodDark
    );
    pedPlinth.position.set(L.pedX, L.pedFootH + 0.012 * S, 0);
    animGroup.add(pedPlinth);

    // Side decorative recessed wainscoting on outer +X face of pedestal
    const pedSidePanel = makeMesh(
        'desk_pedestal_outer_panel',
        makeRecessedPanel(0.022 * S, L.pedBodyH - 0.08 * S, L.pedD - 0.08 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '+x' }),
        matWoodDark
    );
    pedSidePanel.position.set(L.pedX + L.pedW * 0.5 + 0.005 * S, pedCenterY, 0);
    animGroup.add(pedSidePanel);

    const pedFootGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, 0.035 * S],
        [0.032 * S, L.pedFootH + 0.015 * S], [0, L.pedFootH + 0.015 * S]
    ], 10);
    const pedFerruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.023 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = L.pedX + sx * (L.pedW * 0.5 - 0.048 * S);
            const fz = sz * (L.pedD * 0.5 - 0.052 * S);
            const foot = makeMesh(`pedestal_foot_${tag}`, pedFootGeo, matWoodDark);
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`pedestal_ferrule_${tag}`, pedFerruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    pedFootGeo.dispose();
    pedFerruleGeo.dispose();

    // Lower 2 static pedestal drawers + Top articulated sliding drawer (`drawer_top_pivot`)
    const pedFrontZ = L.pedD * 0.5;
    for (let i = 0; i < 2; i++) {
        const dy = L.pedFootH + 0.042 * S + L.pedDrawerH * (0.5 + i) + i * 0.012 * S;
        const face = makeMesh(
            `pedestal_drawer_face_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedDrawerW, L.pedDrawerH - 0.006 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
            matWood
        );
        face.position.set(L.pedX, dy, pedFrontZ + 0.006 * S);
        const pull = makeMesh(
            `pedestal_drawer_pull_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
            matBrass
        );
        pull.position.set(L.pedX, dy, pedFrontZ + 0.022 * S);
        animGroup.add(face, pull);
    }

    const topDrawerY = L.pedFootH + 0.042 * S + L.pedDrawerH * 2.5 + 0.024 * S;
    const topDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.pedX, topDrawerY, pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const topDrawerOff = makeOffsetGroup(topDrawerPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const topDrawerBox = markNamedPart(makeMesh(
        'desk_top_drawer_box',
        makeRecessedPanel(L.pedDrawerW - 0.012 * S, L.pedDrawerH - 0.010 * S, L.pedDrawerD, 0.018 * S, (L.pedDrawerH - 0.010 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    topDrawerBox.position.set(0, 0, -L.pedDrawerD * 0.5);
    const topDrawerFace = makeMesh(
        'desk_top_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedDrawerW, L.pedDrawerH - 0.006 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    topDrawerFace.position.set(0, 0, 0.006 * S);
    const topDrawerPull = makeMesh(
        'desk_top_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    topDrawerPull.position.set(0, 0, 0.022 * S);
    const scrollGeo = makeLatheProfile([
        [0, -0.095 * S], [0.022 * S, -0.095 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const scrollProp = makeMesh('drawer_parchment_scroll', scrollGeo, matParchment);
    scrollProp.rotation.set(0, 0.14, Math.PI * 0.5);
    scrollProp.position.set(0, -0.014 * S, -L.pedDrawerD * 0.36);
    const scrollBand = makeMesh('drawer_scroll_ribbon', makeRoundedBox(0.016 * S, 0.048 * S, 0.048 * S, 0.004 * S, 1, 2.5), matBookA);
    scrollBand.position.set(0, -0.014 * S, -L.pedDrawerD * 0.36);
    topDrawerOff.add(topDrawerBox, topDrawerFace, topDrawerPull, scrollProp, scrollBand);
    scrollGeo.dispose();

    // 4. Left-Side Turned Legs, Side Apron, Stretcher & Back-3/4 Wainscoted Modesty Panel
    const leftLegX = -L.deskW * 0.5 + 0.085 * S;
    const legZFront = L.deskD * 0.5 - 0.085 * S;
    const legZBack = -L.deskD * 0.5 + 0.085 * S;
    const tallLegGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.023 * S, 0.06 * S],
        [0.032 * S, L.legH * 0.65], [0.038 * S, L.legH * 0.78],
        [0.030 * S, L.legH * 0.86], [0.036 * S, L.legH], [0, L.legH]
    ], 12);
    const tallFerruleGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);
    for (const [lz, tag] of [[legZFront, 'l_f'], [legZBack, 'l_b']]) {
        const leg = markNamedPart(makeMesh(`desk_leg_${tag}`, tallLegGeo, matWoodDark));
        leg.position.set(leftLegX, 0, lz);
        const fer = makeMesh(`desk_ferrule_${tag}`, tallFerruleGeo, matBrass);
        fer.position.set(leftLegX, 0, lz);
        animGroup.add(leg, fer);
    }
    tallLegGeo.dispose();
    tallFerruleGeo.dispose();

    makeStrutBetween(
        'desk_stretcher_left',
        [leftLegX, 0.16 * S, legZBack],
        [leftLegX, 0.16 * S, legZFront],
        0.017 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
    );
    makeStrutBetween(
        'desk_stretcher_rear',
        [leftLegX, 0.18 * S, legZBack],
        [L.pedX - L.pedW * 0.5 + 0.02 * S, 0.18 * S, legZBack],
        0.016 * S, matIron, { parent: animGroup, embed: 0.018 * S }
    );

    const sideApronL = makeMesh(
        'desk_apron_left',
        makeRoundedBox(0.038 * S, L.apronH, L.deskD - 0.16 * S, 0.008 * S, 1, 2.5),
        matWood
    );
    sideApronL.position.set(leftLegX, L.apronY, 0);
    animGroup.add(sideApronL);

    // Back 3/4 Wainscoting Modesty Panel & Rear Cable/Scroll Channel (Zero blank back)
    const modestyW = L.deskW - 0.16 * S;
    const modestyH = 0.42 * S;
    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(modestyW, modestyH, 0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    modestyPanel.position.set(0, L.deskH - L.topThick - modestyH * 0.5 + 0.008 * S, legZBack);
    animGroup.add(modestyPanel);

    const rearCableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(L.kneeW * 0.72, 0.078 * S, 0.088 * S, 0.012 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }),
        matIron
    ));
    rearCableTray.position.set(L.kneeCenterX, L.apronY - 0.07 * S, legZBack - 0.048 * S);
    animGroup.add(rearCableTray);

    // 5. Articulated Center Knee-Space Manuscript Drawer (`drawer_center_pivot`)
    const centerDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [L.kneeCenterX, L.apronY, legZFront], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.centerDrawerStroke] }, defaultOpenRatio: openAmount
    }));
    const centerDrawerOff = makeOffsetGroup(centerDrawerPivot, 'drawer_center_offset', { pos: [0, 0, openAmount * 0.65 * L.centerDrawerStroke] });
    const centerDrawerBox = markNamedPart(makeMesh(
        'desk_center_drawer_box',
        makeRecessedPanel(L.centerDrawerW, L.centerDrawerH, L.centerDrawerD, 0.018 * S, L.centerDrawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    centerDrawerBox.position.set(0, 0, -L.centerDrawerD * 0.5);
    const centerDrawerFace = makeMesh(
        'desk_center_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.centerDrawerW + 0.014 * S, L.centerDrawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    centerDrawerFace.position.set(0, 0, 0.006 * S);
    centerDrawerOff.add(centerDrawerBox, centerDrawerFace);
    for (const sx of [-1, 1]) {
        const pull = makeMesh(
            `center_drawer_pull_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
            matBrass
        );
        pull.position.set(sx * L.centerDrawerW * 0.24, 0, 0.020 * S);
        centerDrawerOff.add(pull);
    }

    // 6. Articulated Tilting Reading Lectern & Open Illuminated Manuscript (`lid_pivot`)
    const lecternBase = makeMesh(
        'desk_lectern_cradle',
        makeRoundedBox(L.lecternW + 0.02 * S, 0.012 * S, L.lecternD + 0.02 * S, 0.004 * S, 1, 2.5),
        matWoodDark
    );
    lecternBase.position.set(L.lecternX, L.deskH + 0.012 * S, L.lecternHingeZ + L.lecternD * 0.5);
    animGroup.add(lecternBase);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lecternX, L.deskH + 0.018 * S, L.lecternHingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-38, 0] }, defaultOpenRatio: openAmount
    }));
    const lecternOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.42, 0, 0] });

    const lecternBoard = markNamedPart(makeMesh(
        'desk_lectern_board',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lecternW, 0.016 * S, L.lecternD, 0.005 * S, 2, 2.5)),
        matWood
    ));
    lecternBoard.position.set(0, 0.008 * S, L.lecternD * 0.5);
    const lecternLip = makeMesh(
        'desk_lectern_book_lip',
        makeRoundedBox(L.lecternW - 0.02 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    lecternLip.position.set(0, 0.020 * S, L.lecternD - 0.014 * S);

    const bookCover = makeMesh(
        'desk_open_codex_cover',
        makeRoundedBox(L.lecternW * 0.84, 0.012 * S, L.lecternD * 0.78, 0.004 * S, 1, 2.5),
        matBookA
    );
    bookCover.position.set(0, 0.021 * S, L.lecternD * 0.48);
    const bookPages = makeMesh(
        'desk_open_codex_pages',
        makeRoundedBox(L.lecternW * 0.78, 0.014 * S, L.lecternD * 0.72, 0.003 * S, 1, 2.5),
        matParchment
    );
    bookPages.position.set(0, 0.028 * S, L.lecternD * 0.48);
    lecternOff.add(lecternBoard, lecternLip, bookCover, bookPages);
    mountSurfaceDecal(
        'codex_manuscript_decal', bookPages, matManuscriptDecal,
        [L.lecternW * 0.74, L.lecternD * 0.66],
        { face: '+y', surfaceOffset: 0.0045 * S, parent: lecternOff }
    );

    // 7. Structure Knob (`hasHutch`): Carved Pigeonhole Organizer Hutch, Gallery Rail, Books & Brass Plaque
    let hutchGroup = null;
    if (hasHutch) {
        hutchGroup = makeGroup('desk_hutch_assembly');
        animGroup.add(hutchGroup);

        const hutchBack = markNamedPart(makeMesh(
            'desk_hutch_backboard',
            makeRecessedPanel(L.hutchW, L.hutchH, 0.028 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
            matWood
        ));
        hutchBack.position.set(0, L.deskH + L.hutchH * 0.5 - 0.006 * S, L.hutchZ - L.hutchD * 0.5 + 0.014 * S);
        hutchGroup.add(hutchBack);

        const hutchTop = markNamedPart(makeMesh(
            'desk_hutch_top_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW + 0.024 * S, 0.028 * S, L.hutchD + 0.016 * S, 0.008 * S, 2, 2.5)),
            matWood
        ));
        hutchTop.position.set(0, L.deskH + L.hutchH, L.hutchZ);
        hutchGroup.add(hutchTop);

        // 4 vertical dividers creating 3 pigeonhole cubbies
        const divPositions = [-L.hutchW * 0.5 + 0.016 * S, -L.hutchW * 0.16, L.hutchW * 0.16, L.hutchW * 0.5 - 0.016 * S];
        for (const [idx, dx] of divPositions.entries()) {
            const div = makeMesh(
                `desk_hutch_divider_${idx + 1}`,
                makeRoundedBox(0.024 * S, L.hutchH - 0.01 * S, L.hutchD - 0.012 * S, 0.005 * S, 1, 2.5),
                matWoodDark
            );
            div.position.set(dx, L.deskH + L.hutchH * 0.5 - 0.004 * S, L.hutchZ);
            hutchGroup.add(div);
        }

        // Mid-shelf inside center cubby
        const midShelf = makeMesh(
            'desk_hutch_center_shelf',
            makeRoundedBox(L.hutchW * 0.31, 0.018 * S, L.hutchD - 0.03 * S, 0.004 * S, 1, 2.5),
            matWood
        );
        midShelf.position.set(0, L.deskH + L.hutchH * 0.46, L.hutchZ);
        hutchGroup.add(midShelf);

        // Brass Gallery Railing along top of hutch
        const railTopY = L.deskH + L.hutchH + 0.056 * S;
        const railBaseY = L.deskH + L.hutchH + 0.006 * S;
        const railZ = L.hutchZ - L.hutchD * 0.5 + 0.024 * S;
        for (let i = 0; i < 5; i++) {
            const px = -L.hutchW * 0.46 + (L.hutchW * 0.92) * (i / 4);
            makeStrutBetween(`hutch_rail_post_${i + 1}`, [px, railBaseY, railZ], [px, railTopY, railZ], 0.006 * S, matBrass, { parent: hutchGroup, embed: 0.008 * S });
        }
        makeStrutBetween('hutch_rail_bar_back', [-L.hutchW * 0.46, railTopY, railZ], [L.hutchW * 0.46, railTopY, railZ], 0.007 * S, matBrass, { parent: hutchGroup, embed: 0.004 * S });

        // Stacked & leaning leather-bound reference tomes on top of hutch
        const bookMats = [matBookA, matBookB, matBookC];
        for (let i = 0; i < 4; i++) {
            const bH = (0.17 + (i % 2) * 0.035) * S;
            const bW = 0.034 * S;
            const bD = 0.135 * S;
            const book = makeMesh(
                `hutch_tome_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(bW, bH, bD, 0.005 * S, 1, 2.5)),
                bookMats[i % 3]
            );
            book.position.set(-L.hutchW * 0.34 + i * 0.039 * S, L.deskH + L.hutchH + 0.014 * S + bH * 0.5, L.hutchZ + 0.01 * S);
            book.rotation.z = (i === 3 ? -0.14 : (rand() - 0.5) * 0.04);
            hutchGroup.add(book);
        }

        // Brass Academic Plaque mounted strictly IN FRONT of hutch top trim
        const plaqueFrame = markNamedPart(makeMesh(
            'desk_brass_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, hutchTop, '+z', 0.002 * S, [0, 0, 0], hutchGroup);
        mountSurfaceDecal(
            'desk_brass_plaque_decal', plaqueFrame, matPlaqueDecal,
            [0.21 * S, 0.044 * S],
            { face: '+z', surfaceOffset: 0.0045 * S, parent: hutchGroup }
        );
    }

    // 8. Classic Emerald-Glass Banker's Lamp (Left-Rear Tabletop Focal Accent)
    const lampX = -L.deskW * 0.38;
    const lampZ = hasHutch ? L.hutchZ + L.hutchD * 0.5 + 0.11 * S : -L.deskD * 0.28;
    const lampBaseGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S],
        [0.044 * S, 0.036 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
    ], 14);
    const lampBase = markNamedPart(makeMesh('banker_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, L.deskH - 0.004 * S, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const stemMid = [lampX - 0.025 * S, L.deskH + 0.24 * S, lampZ - 0.015 * S];
    const stemTop = [lampX + 0.045 * S, L.deskH + 0.34 * S, lampZ + 0.035 * S];
    makeStrutBetween('banker_lamp_stem_low', [lampX, L.deskH + 0.035 * S, lampZ], stemMid, 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('banker_lamp_stem_up', stemMid, stemTop, 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

    const shadeFrame = makeMesh(
        'banker_lamp_shade_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.022 * S, 0.085 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    shadeFrame.position.set(stemTop[0] + 0.01 * S, stemTop[1] + 0.005 * S, stemTop[2] + 0.01 * S);
    shadeFrame.rotation.set(0.24, -0.35, -0.14);

    const shadeGlass = markNamedPart(makeMesh(
        'banker_lamp_shade_glass',
        makeRoundedBox(0.18 * S, 0.072 * S, 0.115 * S, 0.024 * S, 2, 2.4),
        matShade
    ));
    shadeGlass.position.set(stemTop[0] + 0.015 * S, stemTop[1] - 0.024 * S, stemTop[2] + 0.018 * S);
    shadeGlass.rotation.set(0.24, -0.35, -0.14);

    const bulbMesh = makeMesh('banker_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
    bulbMesh.position.set(stemTop[0] + 0.018 * S, stemTop[1] - 0.036 * S, stemTop[2] + 0.020 * S);
    animGroup.add(shadeFrame, shadeGlass, bulbMesh);

    // 9. Scholar Props: Inkwell, Feather Quill & Stacked Research Notebooks (Right Tabletop)
    const inkX = L.pedX - 0.06 * S;
    const inkZ = hasHutch ? L.hutchZ + L.hutchD * 0.5 + 0.14 * S : -L.deskD * 0.18;
    const inkwellGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.028 * S],
        [0.018 * S, 0.044 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const inkwell = makeMesh('scholar_inkwell', inkwellGeo, matIron);
    inkwell.position.set(inkX, L.deskH - 0.003 * S, inkZ);
    const inkCollar = makeMesh('scholar_inkwell_collar', makeRoundedBox(0.042 * S, 0.012 * S, 0.042 * S, 0.005 * S, 1, 2.5), matBrass);
    inkCollar.position.set(inkX, L.deskH + 0.046 * S, inkZ);
    animGroup.add(inkwell, inkCollar);
    inkwellGeo.dispose();

    const quillShaft = makeMesh(
        'scholar_quill_shaft',
        makeTaperedTube([[0, 0, 0], [0.02 * S, 0.09 * S, -0.02 * S], [0.055 * S, 0.18 * S, -0.05 * S]], [0.003 * S, 0.0025 * S, 0.0015 * S], 8, 6),
        matParchment
    );
    quillShaft.position.set(inkX, L.deskH + 0.040 * S, inkZ);
    const quillPlume = makeMesh(
        'scholar_quill_plume',
        makeFeatherGeo(0.14 * S, 0.042 * S, 0.005 * S, { droop: 0.014 * S, side: 'r', style: 'avian_organic' }),
        matParchment
    );
    quillPlume.position.set(inkX + 0.015 * S, L.deskH + 0.105 * S, inkZ - 0.015 * S);
    quillPlume.rotation.set(-1.05, 0.45, -0.35);
    animGroup.add(quillShaft, quillPlume);

    const stackX = L.pedX + 0.02 * S;
    const stackZ = L.deskD * 0.18;
    const note1 = makeMesh('scholar_notebook_bottom', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.16 * S, 0.005 * S, 1, 2.5)), matBookB);
    note1.position.set(stackX, L.deskH + 0.013 * S, stackZ);
    note1.rotation.y = 0.08;
    const note2 = makeMesh('scholar_notebook_top', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.022 * S, 0.14 * S, 0.005 * S, 1, 2.5)), matBookC);
    note2.position.set(stackX - 0.008 * S, L.deskH + 0.036 * S, stackZ - 0.005 * S);
    note2.rotation.y = -0.11;
    animGroup.add(note1, note2);

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', lecternOff, [0, 0.034 * S, L.lecternD * 0.48], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addSocket('interior_socket', topDrawerOff, [0, -0.012 * S, -L.pedDrawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', centerDrawerOff, [0, -0.012 * S, -L.centerDrawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([topMesh, pedCarcass, modestyPanel], { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hutchGroup) {
        addAutoCollider(hutchGroup, { name: 'col_desk_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}