// Asset: six_drawer_dresser | Pack: interior | OpenPoly3D V1.0 Recipe
// Six-drawer double bedroom dresser with 6 prismatic-slide drawers, turned splayed legs, wainscoted back, and optional arched vanity mirror & ceramic lamp.

export const meta = {
    id: 'six_drawer_dresser',
    name: 'Six Drawer Dresser',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['dresser', 'cabinet', 'bedroom', 'furniture', 'interior', 'wood', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'sage_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.38, min: 1.16, max: 1.62, step: 0.08 },
        hasTopMirror: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Vanity Dresser', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.38, hasTopMirror: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Chest', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.16, hasTopMirror: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sage Dresser Open', values: { colorway: 'sage_cream', accentColor: '', widthSpan: 1.62, hasTopMirror: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Warm Bedside Glow', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 1.46, hasTopMirror: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Sage Credenza', values: { colorway: 'sage_cream', accentColor: '#00E5FF', widthSpan: 1.54, hasTopMirror: false, openAmount: 0.2, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['bedside_nightstand', 'upholstered_double_bed', 'artisan_wardrobe_cabinet', 'vanity_dressing_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'sage_cream'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.16, 1.62, 1.38);
    const hasTopMirror = options.hasTopMirror !== undefined ? Boolean(options.hasTopMirror) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopMirror, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#8B5A34', darkWood: '#5E3A1E', brass: '#D4A24C', ceramic: '#F2E7D5', fabric: '#E8DFCF', bookA: '#B84A39', bookB: '#3B6E5C', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D2B084', darkWood: '#9C7A52', brass: '#C2CDD8', ceramic: '#EBF0F5', fabric: '#DCE4EC', bookA: '#2F6FD6', bookB: '#D4A24C', glow: '#FFF0A8' },
        sage_cream: { wood: '#7D9282', darkWood: '#8A6240', brass: '#D6A856', ceramic: '#FFF6E5', fabric: '#F4E9D8', bookA: '#C95D4B', bookB: '#4A6378', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyW = widthSpan * S;
    const dresserH = 0.86 * S;
    const bodyD = 0.50 * S;
    const legH = 0.14 * S;
    const topThick = 0.044 * S;
    const plinthThick = 0.036 * S;
    const sideThick = 0.034 * S;
    const centerPierW = 0.032 * S;
    const shelfThick = 0.022 * S;
    const carcassBotY = legH;
    const carcassTopY = dresserH - topThick;
    const carcassH = carcassTopY - carcassBotY;
    const innerH = carcassH - plinthThick;
    const bayW = (bodyW - sideThick * 2 - centerPierW) * 0.5;
    const rowH = (innerH - shelfThick * 2) / 3;
    const drawerW = bayW - 0.014 * S;
    const drawerH = rowH - 0.014 * S;
    const drawerD = bodyD - 0.068 * S;

    const L = strictLayout({
        S, bodyW, dresserH, bodyD, legH, topThick, plinthThick, sideThick,
        centerPierW, shelfThick, carcassBotY, carcassTopY, carcassH,
        bayW, rowH, drawerW, drawerH, drawerD,
        drawerStroke: 0.27 * S,
        topW: bodyW + 0.062 * S,
        topD: bodyD + 0.044 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_dresser_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_dresser_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_dresser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_dresser_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.42, metalness: 0.04
    });
    const matFabric = makeMat('mat_dresser_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBookA = makeMat('mat_dresser_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_dresser_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matMirror = makeMat('mat_dresser_mirror', 'glass_clear', {
        color: '#DCEAF4', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_dresser_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_dresser_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5E3F14';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3B2509';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 06', w * 0.5, h * 0.42, w - 36);
        ctx.font = '16px Georgia, serif';
        ctx.fillText('HANDCRAFTED CABINETRY', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dresser_wood) matByName.mat_dresser_wood.color.set(p.wood);
        if (matByName.mat_dresser_dark_wood) matByName.mat_dresser_dark_wood.color.set(p.darkWood);
        if (matByName.mat_dresser_brass) matByName.mat_dresser_brass.color.set(p.brass);
        if (matByName.mat_dresser_ceramic) matByName.mat_dresser_ceramic.color.set(p.ceramic);
        if (matByName.mat_dresser_fabric) matByName.mat_dresser_fabric.color.set(p.fabric);
        if (matByName.mat_dresser_book_a) matByName.mat_dresser_book_a.color.set(p.bookA);
        if (matByName.mat_dresser_book_b) matByName.mat_dresser_book_b.color.set(p.bookB);
        if (matByName.mat_dresser_glow) {
            matByName.mat_dresser_glow.color.set(g);
            setDayEmissive(matByName.mat_dresser_glow, g, 0.22);
            setNightEmissive(matByName.mat_dresser_glow, g, 1.55);
        }
    });

    const bodyGroup = makeGroup('dresser_body_group');
    animGroup.add(bodyGroup);

    // 1. Overhanging Tabletop & Bottom Plinth Deck
    const topMesh = markNamedPart(makeMesh('dresser_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topThick, L.topD, 0.014 * S, 2, L.smooth)), matDarkWood));
    topMesh.position.set(0, L.dresserH - L.topThick * 0.5, 0);
    bodyGroup.add(topMesh);

    const plinthMesh = markNamedPart(makeMesh('dresser_bottom_plinth', makeRoundedBox(L.bodyW + 0.014 * S, L.plinthThick, L.bodyD + 0.012 * S, 0.008 * S, 2, L.smooth), matDarkWood));
    plinthMesh.position.set(0, L.carcassBotY + L.plinthThick * 0.5, 0);
    bodyGroup.add(plinthMesh);

    const plaqueBase = makeMesh('dresser_plaque_plate', makeRoundedBox(0.11 * S, 0.028 * S, 0.008 * S, 0.002 * S, 1, 2.5), matBrass);
    plaqueBase.position.set(0, L.carcassBotY + L.plinthThick * 0.5, (L.bodyD + 0.012 * S) * 0.5 + 0.003 * S);
    bodyGroup.add(plaqueBase);
    mountSurfaceDecal('dresser_maker_plaque', plaqueBase, matPlaqueDecal, [0.098 * S, 0.022 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 2. Side Walls, Wainscoting Trim, Center Divider & Interior Shelves
    const sidePanelH = L.carcassH - L.plinthThick + 0.012 * S;
    const sidePanelY = L.carcassBotY + L.plinthThick + (L.carcassH - L.plinthThick) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`dresser_side_wall_${tag}`, makeRoundedBox(L.sideThick, sidePanelH, L.bodyD - 0.012 * S, 0.008 * S, 2, L.smooth), matWood);
        sideWall.position.set(sgn * (L.bodyW * 0.5 - L.sideThick * 0.5), sidePanelY, 0);
        bodyGroup.add(sideWall);

        const sideRecess = makeMesh(`dresser_side_wainscot_${tag}`, makeRecessedPanel(0.022 * S, sidePanelH - 0.07 * S, L.bodyD - 0.09 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sideRecess.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), sidePanelY, 0);
        bodyGroup.add(sideRecess);
    }

    const centerPier = makeMesh('dresser_center_divider', makeRoundedBox(L.centerPierW, sidePanelH, L.bodyD - 0.05 * S, 0.006 * S, 1, L.smooth), matWood);
    centerPier.position.set(0, sidePanelY, -0.008 * S);
    bodyGroup.add(centerPier);

    const rowCenterYs = [];
    for (let r = 0; r < 3; r++) {
        const yBot = L.carcassBotY + L.plinthThick + r * (L.rowH + L.shelfThick);
        rowCenterYs.push(yBot + L.rowH * 0.5);
        if (r < 2) {
            const shelfY = yBot + L.rowH + L.shelfThick * 0.5;
            const shelf = makeMesh(`dresser_shelf_divider_${r + 1}`, makeRoundedBox(L.bodyW - L.sideThick * 1.8, L.shelfThick, L.bodyD - 0.06 * S, 0.005 * S, 1, L.smooth), matDarkWood);
            shelf.position.set(0, shelfY, -0.012 * S);
            bodyGroup.add(shelf);
        }
    }

    // 3. Detailed Rear Service Panel (-Z Back 3/4 Polish)
    const backPanel = markNamedPart(makeMesh('dresser_back_panel', makeRecessedPanel(L.bodyW - L.sideThick * 1.6, sidePanelH, 0.028 * S, 0.045 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matDarkWood));
    backPanel.position.set(0, sidePanelY, -L.bodyD * 0.5 + 0.018 * S);
    bodyGroup.add(backPanel);

    for (const sgn of [-1, 1]) {
        const rearStile = makeMesh(`dresser_rear_stile_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, sidePanelH - 0.02 * S, 0.016 * S, 0.004 * S, 1, 2.5), matWood);
        rearStile.position.set(sgn * (L.bodyW * 0.24), sidePanelY, -L.bodyD * 0.5 + 0.002 * S);
        bodyGroup.add(rearStile);
    }
    const antiTipBracket = makeMesh('dresser_rear_antitip_bracket', makeRoundedBox(0.08 * S, 0.028 * S, 0.022 * S, 0.004 * S, 1, 2.5), matBrass);
    antiTipBracket.position.set(0, L.carcassTopY - 0.028 * S, -L.bodyD * 0.5 - 0.004 * S);
    bodyGroup.add(antiTipBracket);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`dresser_rear_vent_${i + 1}`, makeRoundedBox(0.24 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matWood);
        slat.position.set(0, L.carcassBotY + L.plinthThick + 0.08 * S + i * 0.026 * S, -L.bodyD * 0.5 - 0.002 * S);
        slat.rotation.x = 0.28;
        bodyGroup.add(slat);
    }

    // 4. Turned Splayed Legs, Brass Ferrules & Continuous Apron Rails
    const legGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.042 * S], [0.032 * S, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.0195 * S, 0], [0.0235 * S, 0.045 * S], [0, 0.045 * S]], 12);
    const legX = L.bodyW * 0.5 - 0.085 * S;
    const legZ = L.bodyD * 0.5 - 0.075 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`dresser_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            leg.rotation.set(sz * 0.07, 0, -sx * 0.07);
            const fer = makeMesh(`dresser_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            fer.rotation.set(sz * 0.07, 0, -sx * 0.07);
            bodyGroup.add(leg, fer);
        }
        makeStrutBetween(`dresser_side_apron_${sx > 0 ? 'l' : 'r'}`, [sx * legX, L.legH - 0.022 * S, -legZ], [sx * legX, L.legH - 0.022 * S, legZ], 0.018 * S, matDarkWood, { parent: bodyGroup, embed: 0.015 * S });
    }
    makeStrutBetween('dresser_front_apron_rail', [-legX, L.legH - 0.022 * S, legZ], [legX, L.legH - 0.022 * S, legZ], 0.018 * S, matDarkWood, { parent: bodyGroup, embed: 0.015 * S });
    makeStrutBetween('dresser_rear_apron_rail', [-legX, L.legH - 0.022 * S, -legZ], [legX, L.legH - 0.022 * S, -legZ], 0.018 * S, matDarkWood, { parent: bodyGroup, embed: 0.015 * S });

    // Center support leg directly under the front/rear apron rails & center divider
    const centerFoot = makeMesh('dresser_center_support_leg', legGeo, matDarkWood);
    centerFoot.position.set(0, 0, 0);
    makeStrutBetween('dresser_center_stretcher', [0, L.legH - 0.022 * S, -legZ], [0, L.legH - 0.022 * S, legZ], 0.016 * S, matDarkWood, { parent: bodyGroup, embed: 0.015 * S });
    bodyGroup.add(centerFoot);
    legGeo.dispose();
    ferruleGeo.dispose();

    // 5. Six Articulated Prismatic-Slide Drawers (2 Columns x 3 Rows)
    const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.008 * S, L.rowH - 0.008 * S, 0.024 * S, 0.007 * S, 2, L.smooth));
    const drawerTrimGeo = makeRecessedPanel(L.bayW - 0.048 * S, L.rowH - 0.048 * S, 0.010 * S, 0.016 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' });
    const pullPlateGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.006 * S], [0, 0.006 * S]], 10);
    const pullKnobGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.012 * S], [0.016 * S, 0.018 * S], [0.015 * S, 0.026 * S], [0, 0.028 * S]], 12);
    pullPlateGeo.rotateX(Math.PI * 0.5);
    pullKnobGeo.rotateX(Math.PI * 0.5);

    const rowTags = ['bot', 'mid', 'top'];
    const staggerRatios = {
        top_r: 1.0, mid_l: 0.65, bot_r: 0.35,
        top_l: 0.15, mid_r: 0.0, bot_l: 0.0
    };
    const drawerOffsets = {};

    for (let r = 0; r < 3; r++) {
        for (const col of [{ sgn: 1, tag: 'l' }, { sgn: -1, tag: 'r' }]) {
            const key = `${rowTags[r]}_${col.tag}`;
            const dx = col.sgn * (L.centerPierW * 0.5 + L.bayW * 0.5);
            const dy = rowCenterYs[r];
            const ratio = openAmount * (staggerRatios[key] || 0);

            const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${key}_pivot`, animGroup, [dx, dy, L.bodyD * 0.5 - 0.012 * S], {
                role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: ratio
            }));
            const dOff = makeOffsetGroup(dPivot, `drawer_${key}_offset`, { pos: [0, 0, ratio * L.drawerStroke] });
            drawerOffsets[key] = dOff;

            const dBox = makeMesh(`drawer_box_${key}`, drawerBoxGeo, matDarkWood);
            dBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
            const dFront = makeMesh(`drawer_front_${key}`, drawerFrontGeo, matWood);
            dFront.position.set(0, 0, 0.012 * S);
            const dTrim = makeMesh(`drawer_trim_${key}`, drawerTrimGeo, matWood);
            dTrim.position.set(0, 0, 0.023 * S);
            dOff.add(dBox, dFront, dTrim);

            const pullSpan = L.bayW * 0.28;
            for (const ps of [-1, 1]) {
                const pTag = ps > 0 ? 'l' : 'r';
                const plate = makeMesh(`drawer_pull_plate_${key}_${pTag}`, pullPlateGeo, matBrass);
                plate.position.set(ps * pullSpan, 0, 0.024 * S);
                const knob = makeMesh(`drawer_pull_knob_${key}_${pTag}`, pullKnobGeo, matBrass);
                knob.position.set(ps * pullSpan, 0, 0.026 * S);
                dOff.add(plate, knob);
            }
        }
    }

    // Cozy folded linen inside the hero top-right drawer
    const linenFold = makeMesh('drawer_folded_linen', makeRoundedBox(L.drawerW * 0.58, L.drawerH * 0.42, L.drawerD * 0.52, 0.016 * S, 2, 2.3), matFabric);
    linenFold.position.set(-0.02 * S, -L.drawerH * 0.14, -L.drawerD * 0.48);
    linenFold.rotation.y = 0.06;
    drawerOffsets.top_r.add(linenFold);

    drawerBoxGeo.dispose();
    drawerFrontGeo.dispose();
    drawerTrimGeo.dispose();
    pullPlateGeo.dispose();
    pullKnobGeo.dispose();

    // 6. Structure Knob: Top Arched Vanity Mirror + Bedside Lamp + Valet Props
    let mirrorGroup = null;
    if (hasTopMirror) {
        mirrorGroup = makeGroup('dresser_vanity_mirror_group');
        animGroup.add(mirrorGroup);

        const mW = Math.min(L.bodyW * 0.52, 0.72 * S);
        const mH = 0.56 * S;
        const mZ = -L.bodyD * 0.30;
        const mBaseY = L.dresserH;

        const mPlinth = markNamedPart(makeMesh('mirror_base_plinth', makeRoundedBox(mW + 0.08 * S, 0.028 * S, 0.10 * S, 0.008 * S, 2, L.smooth), matDarkWood));
        mPlinth.position.set(-0.06 * S, mBaseY + 0.010 * S, mZ);
        mirrorGroup.add(mPlinth);

        const mFrame = markNamedPart(makeMesh('mirror_brass_frame', bakeConvexEdgeHighlight(makeRoundedBox(mW, mH, 0.032 * S, 0.065 * S, 2, 2.35)), matBrass));
        mFrame.position.set(-0.06 * S, mBaseY + 0.045 * S + mH * 0.5, mZ);
        mirrorGroup.add(mFrame);

        const mGlass = makeMesh('mirror_glass_pane', makeRoundedBox(mW - 0.044 * S, mH - 0.044 * S, 0.012 * S, 0.048 * S, 2, 2.35), matMirror);
        mGlass.position.set(-0.06 * S, mBaseY + 0.045 * S + mH * 0.5, mZ + 0.014 * S);
        mirrorGroup.add(mGlass);

        const mBack = makeMesh('mirror_rear_backing', makeRoundedBox(mW - 0.036 * S, mH - 0.036 * S, 0.012 * S, 0.045 * S, 1, 2.4), matDarkWood);
        mBack.position.set(-0.06 * S, mBaseY + 0.045 * S + mH * 0.5, mZ - 0.014 * S);
        mirrorGroup.add(mBack);

        for (const sgn of [-1, 1]) {
            const sx = -0.06 * S + sgn * (mW * 0.44);
            makeStrutBetween(`mirror_stanchion_${sgn > 0 ? 'l' : 'r'}`, [sx, mBaseY + 0.012 * S, mZ], [sx, mBaseY + 0.14 * S, mZ], 0.014 * S, matDarkWood, { parent: mirrorGroup, embed: 0.012 * S });
        }

        // Cozy Ceramic Bedside Lamp (Asymmetric Right Accent)
        const lx = L.bodyW * 0.36;
        const lz = -0.04 * S;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.072 * S, 0.065 * S], [0.062 * S, 0.14 * S], [0.028 * S, 0.175 * S], [0, 0.175 * S]], 14);
        const lampBase = markNamedPart(makeMesh('dresser_lamp_base', lampBaseGeo, matCeramic));
        lampBase.position.set(lx, L.dresserH - 0.004 * S, lz);

        const lampNeckGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.055 * S], [0, 0.055 * S]], 10);
        const lampNeck = makeMesh('dresser_lamp_neck', lampNeckGeo, matBrass);
        lampNeck.position.set(lx, L.dresserH + 0.165 * S, lz);

        const shadeGeo = makeLatheProfile([[0.052 * S, 0.15 * S], [0.105 * S, 0], [0.096 * S, 0], [0.046 * S, 0.142 * S]], 16);
        const lampShade = makeMesh('dresser_lamp_shade', shadeGeo, matFabric);
        lampShade.position.set(lx, L.dresserH + 0.195 * S, lz);

        const lampBulb = makeMesh('dresser_lamp_bulb', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lx, L.dresserH + 0.255 * S, lz);
        animGroup.add(lampBase, lampNeck, lampShade, lampBulb);
        lampBaseGeo.dispose();
        lampNeckGeo.dispose();
        shadeGeo.dispose();

        // Small Valet Tray & Books (Asymmetric Left Accent)
        const trayX = -L.bodyW * 0.36;
        const trayZ = 0.06 * S;
        const tray = makeMesh('dresser_valet_tray', makeRecessedPanel(0.18 * S, 0.022 * S, 0.13 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matCeramic);
        tray.position.set(trayX, L.dresserH + 0.008 * S, trayZ);
        tray.rotation.y = 0.12;
        const bottle = makeMesh('dresser_perfume_bottle', makeRoundedBox(0.042 * S, 0.062 * S, 0.032 * S, 0.008 * S, 1, 2.4), matMirror);
        bottle.position.set(trayX - 0.03 * S, L.dresserH + 0.042 * S, trayZ - 0.01 * S);
        bottle.rotation.y = -0.18;
        const bottleCap = makeMesh('dresser_perfume_cap', makeRoundedBox(0.022 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
        bottleCap.position.set(trayX - 0.03 * S, L.dresserH + 0.078 * S, trayZ - 0.01 * S);
        bottleCap.rotation.y = -0.18;
        animGroup.add(tray, bottle, bottleCap);
    } else {
        // Sleek Low-Profile Rear Brass Gallery Rail + Stacked Books
        const railY = L.dresserH + 0.036 * S;
        const railZ = -L.topD * 0.5 + 0.032 * S;
        const railSpan = L.bodyW * 0.44;
        makeStrutBetween('dresser_gallery_rail_bar', [-railSpan, railY, railZ], [railSpan, railY, railZ], 0.008 * S, matBrass, { parent: animGroup });
        for (const px of [-railSpan, 0, railSpan]) {
            makeStrutBetween(`dresser_gallery_post_${px === 0 ? 'c' : px > 0 ? 'l' : 'r'}`, [px, L.dresserH - 0.006 * S, railZ], [px, railY, railZ], 0.008 * S, matBrass, { parent: animGroup });
        }

        const book1 = makeMesh('dresser_book_bottom', makeRoundedBox(0.20 * S, 0.026 * S, 0.14 * S, 0.005 * S, 1, 2.5), matBookA);
        book1.position.set(-L.bodyW * 0.30, L.dresserH + 0.012 * S, 0.02 * S);
        book1.rotation.y = 0.08;
        const book2 = makeMesh('dresser_book_top', makeRoundedBox(0.17 * S, 0.022 * S, 0.12 * S, 0.005 * S, 1, 2.5), matBookB);
        book2.position.set(-L.bodyW * 0.295, L.dresserH + 0.035 * S, 0.018 * S);
        book2.rotation.y = -0.05;
        animGroup.add(book1, book2);
    }

    // 7. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.dresserH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.dresserH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffsets.top_r, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(bodyGroup, { name: 'col_dresser_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (mirrorGroup) {
        addAutoCollider(mirrorGroup, { name: 'col_dresser_mirror', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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