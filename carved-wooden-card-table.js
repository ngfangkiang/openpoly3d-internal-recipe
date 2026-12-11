// Asset: carved_wooden_card_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Align: bottom-only
// Artisan carved hardwood card table with recessed baize felt, turned legs, X-stretcher, sliding drawer & parlor game set.

export const meta = {
    id: 'carved_wooden_card_table',
    name: 'Carved Wooden Card Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['card_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['card_table', 'table', 'furniture', 'interior', 'carved_wood', 'parlor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_emerald', options: ['mahogany_emerald', 'walnut_burgundy', 'ebony_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableSpan: { type: 'number', group: 'proportion', default: 0.94, min: 0.80, max: 1.12, step: 0.08 },
        hasGameSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Parlor Hero', values: { colorway: 'mahogany_emerald', accentColor: '', tableSpan: 0.94, hasGameSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Walnut Table', values: { colorway: 'walnut_burgundy', accentColor: '', tableSpan: 0.80, hasGameSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Club Table', values: { colorway: 'ebony_navy', accentColor: '', tableSpan: 1.12, hasGameSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Card Night', values: { colorway: 'mahogany_emerald', accentColor: '#FF9E2C', tableSpan: 0.96, hasGameSet: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Walnut Salon', values: { colorway: 'walnut_burgundy', accentColor: '#00E5FF', tableSpan: 1.04, hasGameSet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_parlor_armchair', 'brass_card_table_lamp', 'vintage_poker_chip_caddy', 'mahogany_liquor_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_emerald', 'walnut_burgundy', 'ebony_navy'], 'mahogany_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableSpan = clamp(options.tableSpan, 0.80, 1.12, 0.94);
    const hasGameSet = options.hasGameSet !== undefined ? Boolean(options.hasGameSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableSpan, hasGameSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_emerald: { wood: '#6E3724', woodDark: '#4B2316', felt: '#235E42', brass: '#D4A24C', ivory: '#FFF5E1', chipA: '#C93B4B', chipB: '#2F6FD6', glow: '#FF9E2C' },
        walnut_burgundy: { wood: '#7A5132', woodDark: '#52341D', felt: '#6E2230', brass: '#CFA052', ivory: '#FFF6E5', chipA: '#2E6F40', chipB: '#D4A24C', glow: '#FFB347' },
        ebony_navy: { wood: '#3A363B', woodDark: '#252226', felt: '#1F3B5C', brass: '#D8B36A', ivory: '#F5EFE6', chipA: '#C93B4B', chipB: '#E2C285', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = tableSpan * S;
    const tableD = tableSpan * S;
    const tableH = 0.76 * S;
    const topThick = 0.056 * S;
    const railBorder = 0.072 * S;
    const topRecess = 0.012 * S;
    const feltThick = 0.008 * S;
    const moldH = 0.024 * S;
    const apronH = 0.128 * S;
    const apronInset = 0.074 * S;
    const legInset = 0.088 * S;
    const apronTopY = tableH - topThick - moldH + 0.008 * S;
    const apronY = apronTopY - apronH * 0.5;
    const legH = apronTopY + 0.016 * S;
    const drawerW = clamp(tableW * 0.42, 0.30 * S, 0.46 * S, 0.38 * S);
    const drawerH = apronH * 0.72;
    const drawerD = Math.min(tableD * 0.48, 0.44 * S);
    const drawerStroke = drawerD * 0.62;
    const feltTopY = tableH - topRecess + feltThick;
    const stretcherY = 0.19 * S;

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, railBorder, topRecess, feltThick, feltTopY,
        moldH, apronH, apronInset, legInset, apronTopY, apronY, legH,
        drawerW, drawerH, drawerD, drawerStroke, stretcherY,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_table_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matFelt = makeMat('mat_table_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_cards_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.44, metalness: 0.02
    });
    const matChipA = makeMat('mat_chip_primary', 'primary_surface', {
        color: pal.chipA, roughness: 0.42, metalness: 0.04
    });
    const matChipB = makeMat('mat_chip_secondary', 'secondary_trim', {
        color: pal.chipB, roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBaizeDecal = makeCanvasDecal('mat_baize_filigree', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.06;
        ctx.strokeStyle = '#DFB668';
        ctx.lineWidth = 6;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.lineWidth = 2.5;
        ctx.strokeRect(pad + 14, pad + 14, w - (pad + 14) * 2, h - (pad + 14) * 2);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx.stroke();
        const suits = ['\u2660', '\u2665', '\u2666', '\u2663'];
        const pts = [
            [w * 0.17, h * 0.18], [w * 0.83, h * 0.18],
            [w * 0.83, h * 0.82], [w * 0.17, h * 0.82]
        ];
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#E6C27A';
        for (let i = 0; i < 4; i++) {
            ctx.fillText(suits[i], pts[i][0], pts[i][1], 56);
        }
    }, { size: 512, roughness: 0.55, metalness: 0.35, alphaTest: 0.25 });

    const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#8F2430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF5E1';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E2B866';
        ctx.lineWidth = 5;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#E2B866';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.fill();
    }, { width: 128, height: 180, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_felt) matByName.mat_table_felt.color.set(p.felt);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_cards_ivory) matByName.mat_cards_ivory.color.set(p.ivory);
        if (matByName.mat_chip_primary) matByName.mat_chip_primary.color.set(p.chipA);
        if (matByName.mat_chip_secondary) matByName.mat_chip_secondary.color.set(p.chipB);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // --- 1. Primary Tabletop, Carved Ogee Rim & Recessed Baize Felt ---
    const tabletopFrame = markNamedPart(makeMesh(
        'card_table_top_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topThick, L.tableD, L.railBorder, L.topRecess, 0.010 * S, { upAxis: '+y' })),
        matWood
    ));
    tabletopFrame.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(tabletopFrame);

    const underMolding = markNamedPart(makeMesh(
        'card_table_ogee_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.036 * S, L.moldH, L.tableD - 0.036 * S, 0.008 * S, 2, L.smooth)),
        matWoodDark
    ));
    underMolding.position.set(0, L.tableH - L.topThick - L.moldH * 0.5 + 0.004 * S, 0);
    animGroup.add(underMolding);

    const feltInnerW = L.tableW - L.railBorder * 2 - 0.006 * S;
    const feltInnerD = L.tableD - L.railBorder * 2 - 0.006 * S;
    const feltPad = markNamedPart(makeMesh(
        'card_table_baize_felt',
        makeRoundedBox(feltInnerW, L.feltThick, feltInnerD, 0.003 * S, 1, 2.5),
        matFelt
    ));
    feltPad.position.set(0, L.feltTopY - L.feltThick * 0.5, 0);
    animGroup.add(feltPad);

    mountSurfaceDecal('card_table_baize_filigree', feltPad, matBaizeDecal, [feltInnerW * 0.94, feltInnerD * 0.94], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Brass corner inlays on the carved tabletop rim
    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerGuard = makeMesh(`table_corner_inlay_${tag}`, cornerGuardGeo, matBrass);
            cornerGuard.position.set(
                sx * (L.tableW * 0.5 - 0.040 * S),
                L.tableH - 0.002 * S,
                sz * (L.tableD * 0.5 - 0.040 * S)
            );
            animGroup.add(cornerGuard);
        }
    }
    cornerGuardGeo.dispose();

    // --- 2. Carved Recessed Aprons (All 4 Sides + Framed Drawer Bay) ---
    const apronSpanX = L.tableW - L.apronInset * 2;
    const apronSpanZ = L.tableD - L.apronInset * 2;
    const apronThick = 0.032 * S;
    const apronHalfZ = L.tableD * 0.5 - L.apronInset;
    const apronHalfX = L.tableW * 0.5 - L.apronInset;

    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(apronSpanX - 0.04 * S, L.apronH, apronThick, 0.022 * S, 0.012 * S, 0.005 * S),
        matWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -apronHalfZ);
    animGroup.add(apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(apronThick, L.apronH, apronSpanZ - 0.04 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sgn * apronHalfX, L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Front apron flanking panels + top/bottom drawer rails + interior recessed housing
    const frontCheekW = Math.max(0.08 * S, (apronSpanX - L.drawerW - 0.028 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `table_apron_front_${tag}`,
            makeRecessedPanel(frontCheekW, L.apronH, apronThick, 0.016 * S, 0.010 * S, 0.004 * S),
            matWood
        );
        cheek.position.set(sgn * (L.drawerW * 0.5 + 0.014 * S + frontCheekW * 0.5), L.apronY, apronHalfZ);
        animGroup.add(cheek);
    }
    const frontRailH = (L.apronH - L.drawerH) * 0.5;
    const frontTopRail = makeMesh('table_apron_front_top_rail', makeRoundedBox(L.drawerW + 0.03 * S, frontRailH, apronThick, 0.004 * S, 1, 2.5), matWoodDark);
    frontTopRail.position.set(0, L.apronY + L.drawerH * 0.5 + frontRailH * 0.5, apronHalfZ);
    const frontBotRail = makeMesh('table_apron_front_bot_rail', makeRoundedBox(L.drawerW + 0.03 * S, frontRailH, apronThick, 0.004 * S, 1, 2.5), matWoodDark);
    frontBotRail.position.set(0, L.apronY - L.drawerH * 0.5 - frontRailH * 0.5, apronHalfZ);
    const drawerCavity = makeMesh(
        'table_drawer_cavity',
        makeRecessedPanel(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, L.drawerD + 0.04 * S, 0.014 * S, L.drawerD + 0.016 * S, 0.004 * S, { upAxis: '+z' }),
        matWoodDark
    );
    drawerCavity.position.set(0, L.apronY, apronHalfZ - (L.drawerD + 0.04 * S) * 0.5 - 0.004 * S);
    animGroup.add(frontTopRail, frontBotRail, drawerCavity);

    // Carved apron medallions on back and sides
    const rosetteGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.010 * S], [0.014 * S, 0.016 * S], [0, 0.018 * S]], 10);
    const backRosette = makeMesh('table_apron_rosette_back', rosetteGeo, matBrass);
    backRosette.rotation.x = -Math.PI * 0.5;
    backRosette.position.set(0, L.apronY, -apronHalfZ - apronThick * 0.5 + 0.008 * S);
    animGroup.add(backRosette);
    for (const sgn of [-1, 1]) {
        const sideRos = makeMesh(`table_apron_rosette_${sgn > 0 ? 'l' : 'r'}`, rosetteGeo, matBrass);
        sideRos.rotation.z = -sgn * Math.PI * 0.5;
        sideRos.position.set(sgn * (apronHalfX + apronThick * 0.5 - 0.008 * S), L.apronY, 0);
        animGroup.add(sideRos);
    }

    // --- 3. Turned Carved Legs, Knee Blocks, Ferrules & X-Stretcher ---
    const rLegTop = 0.036 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, 0.06 * S], [0.019 * S, 0.14 * S],
        [0.028 * S, 0.20 * S], [0.020 * S, 0.25 * S], [0.025 * S, 0.36 * S],
        [0.034 * S, 0.48 * S], [0.026 * S, 0.54 * S], [rLegTop, L.legH - 0.04 * S],
        [rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.062 * S], [0.021 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const kneeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.apronH + 0.010 * S, 0.082 * S, 0.010 * S, 2, L.smooth));
    const smallRosetteGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.015 * S, 0.009 * S], [0, 0.012 * S]], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.tableW * 0.5 - L.legInset);
            const lz = sz * (L.tableD * 0.5 - L.legInset);
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const knee = makeMesh(`table_knee_block_${tag}`, kneeBlockGeo, matWoodDark);
            knee.position.set(lx, L.apronY, lz);
            const kneeRos = makeMesh(`table_knee_rosette_${tag}`, smallRosetteGeo, matBrass);
            kneeRos.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            kneeRos.position.set(lx, L.apronY, lz + sz * 0.039 * S);
            animGroup.add(leg, fer, knee, kneeRos);

            makeStrutBetween(
                `table_x_stretcher_${tag}`,
                [lx, L.stretcherY, lz],
                [0, L.stretcherY + 0.018 * S, 0],
                [0.017 * S, 0.020 * S],
                matWoodDark,
                { parent: animGroup, embed: 0.018 * S }
            );
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    kneeBlockGeo.dispose();
    rosetteGeo.dispose();
    smallRosetteGeo.dispose();

    const urnGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.048 * S, 0.024 * S], [0.032 * S, 0.056 * S],
        [0.042 * S, 0.095 * S], [0.022 * S, 0.135 * S], [0.026 * S, 0.155 * S],
        [0.008 * S, 0.185 * S], [0, 0.192 * S]
    ], 12);
    const centerUrn = markNamedPart(makeMesh('table_stretcher_finial', urnGeo, matWood));
    centerUrn.position.set(0, L.stretcherY - 0.012 * S, 0);
    const urnRing = makeMesh('table_stretcher_brass_ring', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.046 * S, 0.012 * S], [0, 0.012 * S]], 12), matBrass);
    urnRing.position.set(0, L.stretcherY + 0.042 * S, 0);
    animGroup.add(centerUrn, urnRing);
    urnGeo.dispose();

    // --- 4. Articulated Sliding Front Card & Chip Drawer ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, apronHalfZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'card_drawer_box',
        makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.008 * S, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh(
        'card_drawer_felt_liner',
        makeRoundedBox(L.drawerW - 0.048 * S, 0.006 * S, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.5),
        matFelt
    );
    drawerLiner.position.set(0, -L.drawerH * 0.30, -L.drawerD * 0.5);
    const drawerDivider = makeMesh(
        'card_drawer_divider',
        makeRoundedBox(0.012 * S, L.drawerH * 0.56, L.drawerD - 0.040 * S, 0.003 * S, 1, 2.5),
        matWoodDark
    );
    drawerDivider.position.set(0, -L.drawerH * 0.06, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'card_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.006 * S, 2, L.smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerEscutcheon = makeMesh(
        'card_drawer_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.008 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    drawerEscutcheon.position.set(0, 0, 0.020 * S);
    const drawerHandleBar = makeMesh(
        'card_drawer_pull_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    drawerHandleBar.position.set(0, -0.004 * S, 0.036 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerDivider, drawerFront, drawerEscutcheon, drawerHandleBar);

    for (const sgn of [-1, 1]) {
        const post = makeMesh(`card_drawer_pull_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.4), matBrass);
        post.position.set(sgn * 0.034 * S, -0.004 * S, 0.028 * S);
        drawerOff.add(post);
    }

    // Spare card deck & chips tucked inside the drawer
    const spareDeck = makeMesh('drawer_spare_deck', makeRoundedBox(0.068 * S, 0.022 * S, 0.094 * S, 0.004 * S, 1, 2.5), matIvory);
    spareDeck.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, -L.drawerD * 0.46);
    spareDeck.rotation.y = 0.06;
    const chipGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.026 * S], [0, 0.026 * S]], 10);
    const drawerChipsA = makeMesh('drawer_chips_a', chipGeo, matChipA);
    drawerChipsA.position.set(L.drawerW * 0.20, -L.drawerH * 0.28, -L.drawerD * 0.36);
    const drawerChipsB = makeMesh('drawer_chips_b', chipGeo, matChipB);
    drawerChipsB.position.set(L.drawerW * 0.24, -L.drawerH * 0.28, -L.drawerD * 0.56);
    drawerOff.add(spareDeck, drawerChipsA, drawerChipsB);

    // --- 5. Optional Parlor Card Game Set & Brass Candle-Lantern ---
    if (hasGameSet) {
        // Parlor brass candle-lantern (back-left asymmetric focal anchor)
        const lanX = -L.tableW * 0.24;
        const lanZ = -L.tableD * 0.22;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.056 * S, 0.018 * S], [0.040 * S, 0.034 * S],
            [0.044 * S, 0.046 * S], [0, 0.046 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('parlor_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, L.feltTopY - 0.002 * S, lanZ);

        const lanGlassGeo = makeLatheProfile([
            [0.038 * S, 0], [0.046 * S, 0.065 * S], [0.042 * S, 0.140 * S], [0.034 * S, 0.145 * S]
        ], 12);
        const lanGlass = makeMesh('parlor_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, L.feltTopY + 0.038 * S, lanZ);

        const lanCandle = makeMesh('parlor_lantern_candle', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, 0.064 * S], [0, 0.064 * S]], 10), matIvory);
        lanCandle.position.set(lanX, L.feltTopY + 0.042 * S, lanZ);

        const lanFlame = makeMesh('parlor_lantern_flame', makeLatheProfile([
            [0, 0], [0.012 * S, 0.010 * S], [0.010 * S, 0.026 * S], [0, 0.042 * S]
        ], 8), matGlow, false);
        lanFlame.position.set(lanX, L.feltTopY + 0.104 * S, lanZ);

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.042 * S, 0.020 * S], [0.024 * S, 0.042 * S],
            [0.010 * S, 0.058 * S], [0, 0.062 * S]
        ], 12);
        const lanCap = makeMesh('parlor_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, L.feltTopY + 0.178 * S, lanZ);
        animGroup.add(lanBase, lanGlass, lanCandle, lanFlame, lanCap);
        lanBaseGeo.dispose();
        lanGlassGeo.dispose();
        lanCapGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const sx = Math.cos(ang) * 0.046 * S;
            const sz = Math.sin(ang) * 0.046 * S;
            makeStrutBetween(
                `parlor_lantern_rib_${i}`,
                [lanX + sx, L.feltTopY + 0.036 * S, lanZ + sz],
                [lanX + sx * 0.92, L.feltTopY + 0.184 * S, lanZ + sz * 0.92],
                0.004 * S,
                matBrass,
                { parent: animGroup, embed: 0.008 * S }
            );
        }

        // Playing card deck + fanned hand near center-right
        const deckX = L.tableW * 0.14;
        const deckZ = -L.tableD * 0.08;
        const mainDeck = markNamedPart(makeMesh(
            'parlor_card_deck',
            makeRoundedBox(0.066 * S, 0.026 * S, 0.092 * S, 0.003 * S, 1, 2.5),
            matIvory
        ));
        mainDeck.position.set(deckX, L.feltTopY + 0.012 * S, deckZ);
        mainDeck.rotation.y = -0.24 + (rand() - 0.5) * 0.06;
        animGroup.add(mainDeck);

        mountSurfaceDecal('parlor_card_deck_top', mainDeck, matCardBackDecal, [0.060 * S, 0.086 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const cardGeo = makeRoundedBox(0.062 * S, 0.0035 * S, 0.088 * S, 0.0015 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const card = makeMesh(`parlor_fanned_card_${i}`, cardGeo, matIvory);
            card.position.set(
                -0.06 * S + i * 0.042 * S,
                L.feltTopY + 0.002 * S + i * 0.0038 * S,
                L.tableD * 0.14 + Math.abs(i - 1.5) * 0.012 * S
            );
            card.rotation.y = -0.35 + i * 0.22 + (rand() - 0.5) * 0.05;
            animGroup.add(card);
        }
        cardGeo.dispose();

        // Staggered poker chip stacks (front-left cluster)
        const chipSpecs = [
            { name: 'parlor_chips_red', x: -L.tableW * 0.22, z: L.tableD * 0.16, h: 0.036 * S, mat: matChipA },
            { name: 'parlor_chips_blue', x: -L.tableW * 0.16, z: L.tableD * 0.20, h: 0.024 * S, mat: matChipB },
            { name: 'parlor_chips_gold', x: -L.tableW * 0.26, z: L.tableD * 0.22, h: 0.018 * S, mat: matBrass }
        ];
        for (const c of chipSpecs) {
            const stackGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.021 * S, c.h], [0, c.h]], 10);
            const stack = makeMesh(c.name, stackGeo, c.mat);
            stack.position.set(c.x + (rand() - 0.5) * 0.006 * S, L.feltTopY - 0.001 * S, c.z + (rand() - 0.5) * 0.006 * S);
            animGroup.add(stack);
            stackGeo.dispose();
        }

        // Brass coaster dish on front-right corner
        const dishGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.054 * S, 0.012 * S], [0.046 * S, 0.014 * S], [0.040 * S, 0.005 * S], [0, 0.005 * S]
        ], 12);
        const coasterDish = makeMesh('parlor_brass_coaster', dishGeo, matBrass);
        coasterDish.position.set(L.tableW * 0.26, L.feltTopY - 0.001 * S, L.tableD * 0.24);
        animGroup.add(coasterDish);
        dishGeo.dispose();
    }
    chipGeo.dispose();

    // --- 6. Sockets & Analytical Physics Collider ---
    addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.26, L.feltTopY, L.tableD * 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_card_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}