// Asset: office_file_rack | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'office_file_rack',
    name: 'Modular Office File Rack',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_shelving', 'openable_drawer', 'surface_placement'],
    sceneTags: ['file_rack', 'office', 'furniture', 'storage', 'archive', 'binders', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_slate', options: ['studio_slate', 'walnut_brass', 'arctic_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.16, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Slate 4-Tier Rack', values: { colorway: 'studio_slate', accentColor: '', widthSpan: 0.92, shelfTiers: 4, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Arctic 3-Tier', values: { colorway: 'arctic_steel', accentColor: '', widthSpan: 0.76, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut 5-Tier Open', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.16, shelfTiers: 5, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Archive Bay', values: { colorway: 'studio_slate', accentColor: '#00E5FF', widthSpan: 0.96, shelfTiers: 4, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Credenza File Rack', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.06, shelfTiers: 3, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['executive_ergonomic_desk', 'rolling_office_chair', 'desktop_monitor_stand', 'modular_storage_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_slate', 'walnut_brass', 'arctic_steel'], 'studio_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.76, 1.16, 0.92);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.48);

    const PALETTES = {
        studio_slate: {
            frame: '#343B46', cabinet: '#48515E', trim: '#B8C4D0',
            binderA: '#2F6FD6', binderB: '#C93B4B', binderC: '#3B8C5A', binderD: '#D4A24C',
            paper: '#FFF6E5', glow: '#00E5FF'
        },
        walnut_brass: {
            frame: '#2E333B', cabinet: '#7A4F2B', trim: '#D4A24C',
            binderA: '#3B8C5A', binderB: '#C93B4B', binderC: '#2F6FD6', binderD: '#9C6B3F',
            paper: '#FFF6E5', glow: '#FF9E2C'
        },
        arctic_steel: {
            frame: '#525964', cabinet: '#DCE3EC', trim: '#8F9AA8',
            binderA: '#2F6FD6', binderB: '#FF9E2C', binderC: '#3B8C5A', binderD: '#525964',
            paper: '#FFF6E5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.062 * S;
    const plinthH = 0.044 * S;
    const drawerBayH = 0.34 * S;
    const midDeckThick = 0.036 * S;
    const tierPitch = 0.325 * S;
    const crownH = 0.056 * S;
    const baseTopY = footH + plinthH + drawerBayH + midDeckThick;
    const totalH = baseTopY + shelfTiers * tierPitch + crownH;

    const L = strictLayout({
        S,
        shelfTiers,
        rackW: widthSpan * S,
        rackD: 0.44 * S,
        footH,
        plinthH,
        drawerBayH,
        midDeckThick,
        tierPitch,
        crownH,
        baseTopY,
        totalH,
        postW: 0.036 * S,
        shelfThick: 0.026 * S,
        drawerW: (widthSpan - 0.11) * S,
        drawerH: 0.285 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.28 * S
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matCabinet = makeMat('mat_rack_cabinet', colorway === 'walnut_brass' ? 'wood_natural' : 'secondary_trim', {
        color: pal.cabinet, roughness: colorway === 'walnut_brass' ? 0.72 : 0.48, metalness: colorway === 'walnut_brass' ? 0.02 : 0.18
    });
    const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBinderA = makeMat('mat_binder_a', 'cloth_accent', {
        color: pal.binderA, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBinderB = makeMat('mat_binder_b', 'cloth_accent', {
        color: pal.binderB, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matBinderC = makeMat('mat_binder_c', 'cloth_accent', {
        color: pal.binderC, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBinderD = makeMat('mat_binder_d', 'cloth_accent', {
        color: pal.binderD, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_file_paper', 'secondary_trim', {
        color: pal.paper, roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_rack_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const headerDecalMat = makeCanvasDecal('decal_rack_header', (ctx, w, h) => {
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(10, 10, 14, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE · SEC 01', 38, h * 0.42, w - 54);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('A–Z  DOCS  ·  INDEX', 38, h * 0.74, w - 54);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

    const drawerLabelMat = makeCanvasDecal('decal_drawer_card', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FILES A–Z', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.76, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_cabinet) matByName.mat_rack_cabinet.color.set(p.cabinet);
        if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.trim);
        if (matByName.mat_binder_a) matByName.mat_binder_a.color.set(p.binderA);
        if (matByName.mat_binder_b) matByName.mat_binder_b.color.set(p.binderB);
        if (matByName.mat_binder_c) matByName.mat_binder_c.color.set(p.binderC);
        if (matByName.mat_binder_d) matByName.mat_binder_d.color.set(p.binderD);
        if (matByName.mat_rack_status_led) {
            matByName.mat_rack_status_led.color.set(g);
            setDayEmissive(matByName.mat_rack_status_led, g, 0.20);
            setNightEmissive(matByName.mat_rack_status_led, g, 1.45);
        }
    });

    // 1. Leveling feet & base plinth
    const rFootBot = 0.024 * S;
    const rFootTop = 0.016 * S;
    const footGeo = makeLatheProfile([
        [0, 0], [rFootBot, 0], [rFootBot, 0.014 * S],
        [rFootTop, 0.022 * S], [rFootTop, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 10);
    const footOffX = L.rackW * 0.5 - 0.065 * S;
    const footOffZ = L.rackD * 0.5 - 0.065 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matHardware));
            foot.position.set(sx * footOffX, 0, sz * footOffZ);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'rack_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.plinthH, L.rackD, 0.012 * S, 2, smoothVal)),
        matFrame
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Archive Drawer Cabinet Housing (true recessed bay)
    const cabWallT = 0.032 * S;
    const cabCenterY = L.footH + L.plinthH + L.drawerBayH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWall = makeMesh(
            `rack_cab_side_${tag}`,
            makeRoundedBox(cabWallT, L.drawerBayH + 0.012 * S, L.rackD - 0.016 * S, 0.008 * S, 2, smoothVal),
            matCabinet
        );
        sideWall.position.set(sx * (L.rackW * 0.5 - cabWallT * 0.5 - 0.008 * S), cabCenterY, 0);
        animGroup.add(sideWall);
    }

    const cabRearPanel = markNamedPart(makeMesh(
        'rack_cab_rear_panel',
        makeRecessedPanel(L.rackW - cabWallT * 2 - 0.02 * S, L.drawerBayH + 0.008 * S, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matCabinet
    ));
    cabRearPanel.position.set(0, cabCenterY, -L.rackD * 0.5 + 0.024 * S);
    animGroup.add(cabRearPanel);

    const midDeck = markNamedPart(makeMesh(
        'rack_mid_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.012 * S, L.midDeckThick, L.rackD + 0.010 * S, 0.010 * S, 2, smoothVal)),
        matCabinet
    ));
    midDeck.position.set(0, L.baseTopY - L.midDeckThick * 0.5, 0);
    animGroup.add(midDeck);

    // 3. Articulated Prismatic Archive Drawer
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, cabCenterY, L.rackD * 0.5 - 0.026 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, -0.006 * S, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.020 * S, 0.026 * S, 0.009 * S, 2, smoothVal)),
        matCabinet
    ));
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerPull = makeMesh(
        'rack_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.55)),
        matHardware
    );
    drawerPull.position.set(0, 0.068 * S, 0.032 * S);

    for (const sx of [-1, 1]) {
        const post = makeMesh(`rack_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matHardware);
        post.position.set(sx * 0.068 * S, 0.068 * S, 0.020 * S);
        drawerOff.add(post);
    }

    const cardFrame = makeMesh('rack_drawer_card_frame', makeRoundedBox(0.14 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.5), matHardware);
    drawerOff.add(drawerBox, drawerFront, drawerPull, cardFrame);
    mountOnBounds(cardFrame, drawerFront, '+z', 0.002 * S, [0, -0.024 * S, 0], drawerOff);
    mountSurfaceDecal('rack_drawer_card_decal', cardFrame, drawerLabelMat, [0.118 * S, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: drawerOff
    });

    // Hanging folders inside the archive drawer cavity
    const folderMats = [matBinderA, matBinderB, matBinderC, matBinderD];
    const hangCount = 5;
    const hangInnerW = L.drawerW - 0.055 * S;
    for (let f = 0; f < hangCount; f++) {
        const fz = -0.06 * S - f * ((L.drawerD - 0.11 * S) / Math.max(1, hangCount - 1));
        const folder = makeMesh(
            `drawer_hang_folder_${f + 1}`,
            makeRoundedBox(hangInnerW, L.drawerH * 0.68, 0.014 * S, 0.003 * S, 1, 2.4),
            f % 2 === 0 ? matPaper : folderMats[f % folderMats.length]
        );
        folder.position.set(0, 0.010 * S, fz);
        const tabX = ((f % 3) - 1) * (hangInnerW * 0.28);
        const tab = makeMesh(
            `drawer_hang_tab_${f + 1}`,
            makeRoundedBox(0.075 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.4),
            folderMats[(f + 1) % folderMats.length]
        );
        tab.position.set(tabX, L.drawerH * 0.36, fz);
        drawerOff.add(folder, tab);
    }

    // 4. Upper Open Multi-Tier Upright Frame & Rear Bracing
    const upperH = L.totalH - L.baseTopY - L.crownH;
    const postCenterY = L.baseTopY + upperH * 0.5;
    const postX = L.rackW * 0.5 - L.postW * 0.5 - 0.016 * S;
    const postZ = L.rackD * 0.5 - L.postW * 0.5 - 0.016 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const upright = markNamedPart(makeMesh(
                `rack_upright_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW, upperH + 0.028 * S, L.postW, 0.009 * S, 2, smoothVal)),
                matFrame
            ));
            upright.position.set(sx * postX, postCenterY, sz * postZ);
            animGroup.add(upright);
        }
    }

    // Rear X-bracing struts & vertical center spine for Back 3/4 detail
    const braceZ = -postZ;
    makeStrutBetween('rack_rear_brace_a', [-postX, L.baseTopY + 0.06 * S, braceZ], [postX, L.totalH - L.crownH - 0.06 * S, braceZ], 0.009 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('rack_rear_brace_b', [postX, L.baseTopY + 0.06 * S, braceZ], [-postX, L.totalH - L.crownH - 0.06 * S, braceZ], 0.009 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
    const rearSpine = makeMesh('rack_rear_center_spine', makeRoundedBox(0.055 * S, upperH + 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matFrame);
    rearSpine.position.set(0, postCenterY, braceZ - 0.008 * S);
    animGroup.add(rearSpine);

    // 5. Multi-Tier Shelf Decks, Wire Dividers & Populated Office Binders/Boxes
    const shelfW = L.rackW - L.postW * 2 - 0.044 * S;
    const shelfD = L.rackD - 0.046 * S;
    const rSpineRing = 0.011 * S;
    const ringGeo = makeLatheProfile([
        [rSpineRing * 0.55, -0.004 * S], [rSpineRing, -0.004 * S],
        [rSpineRing, 0.004 * S], [rSpineRing * 0.55, 0.004 * S], [rSpineRing * 0.55, -0.004 * S]
    ], 10);
    const magBoxPts = [
        [-0.13 * S, 0], [0.13 * S, 0], [0.13 * S, 0.13 * S],
        [0.01 * S, 0.255 * S], [-0.13 * S, 0.255 * S]
    ];
    const magBoxGeo = makeBeveledExtrude(magBoxPts, 0.072 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S });

    for (let t = 0; t < L.shelfTiers; t++) {
        const tierDeckY = L.baseTopY + t * L.tierPitch;
        const deckTopY = t === 0 ? L.baseTopY : tierDeckY + L.shelfThick * 0.5;

        if (t > 0) {
            const shelf = markNamedPart(makeMesh(
                `rack_shelf_tier_${t + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfThick, shelfD, 0.007 * S, 2, smoothVal)),
                matCabinet
            ));
            shelf.position.set(0, tierDeckY, 0);
            const lip = makeMesh(
                `rack_shelf_lip_${t + 1}`,
                makeRoundedBox(shelfW - 0.012 * S, L.shelfThick * 0.55, 0.010 * S, 0.003 * S, 1, 2.5),
                matHardware
            );
            lip.position.set(0, tierDeckY, shelfD * 0.5 + 0.004 * S);
            animGroup.add(shelf, lip);
        }

        // Side retaining bars & rear bookstop rail per tier
        const barY = deckTopY + 0.115 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(`rack_side_rail_${t + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * postX, barY, -postZ], [sx * postX, barY, postZ], 0.008 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
        }
        makeStrutBetween(`rack_backstop_${t + 1}`, [-postX, barY + 0.02 * S, braceZ], [postX, barY + 0.02 * S, braceZ], 0.008 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

        // Vertical metal file dividers
        const divCount = widthSpan >= 1.0 ? 3 : 2;
        for (let d = 0; d < divCount; d++) {
            const frac = (d + 1) / (divCount + 1);
            const dx = -shelfW * 0.5 + frac * shelfW;
            const divider = makeMesh(
                `rack_divider_${t + 1}_${d + 1}`,
                makeRoundedBox(0.008 * S, 0.175 * S, shelfD * 0.76, 0.003 * S, 1, 2.4),
                matHardware
            );
            divider.position.set(dx, deckTopY + 0.082 * S, -0.015 * S);
            animGroup.add(divider);
        }

        // Populated binders, magazine holders & horizontal folder stacks
        const bayStartX = -shelfW * 0.45;
        const bayEndX = shelfW * 0.45;
        let cursorX = bayStartX;
        let itemIdx = 0;

        if (t === 1) {
            // Left side: 2 slanted magazine file boxes
            for (let m = 0; m < 2; m++) {
                const bx = cursorX + 0.044 * S;
                const box = makeMesh(`rack_magbox_${t + 1}_${m + 1}`, magBoxGeo, folderMats[(t + m) % folderMats.length]);
                box.position.set(bx, deckTopY - 0.004 * S, -0.01 * S);
                animGroup.add(box);
                cursorX += 0.090 * S;
            }
            cursorX += 0.045 * S;
        }

        if (t === L.shelfTiers - 1) {
            // Topmost shelf: horizontal neat stack of folders on the left, upright binders on right
            const stackW = Math.min(0.26 * S, shelfW * 0.34);
            const stackX = bayStartX + stackW * 0.5;
            for (let s = 0; s < 4; s++) {
                const sheetH = 0.024 * S;
                const yawJitter = (rand() - 0.5) * 0.08;
                const flatFolder = makeMesh(
                    `rack_flat_stack_${t + 1}_${s + 1}`,
                    makeRoundedBox(stackW, sheetH, shelfD * 0.72, 0.005 * S, 1, 2.4),
                    s % 2 === 0 ? folderMats[s % folderMats.length] : matPaper
                );
                flatFolder.position.set(stackX, deckTopY + sheetH * 0.5 + s * (sheetH + 0.002 * S) - 0.002 * S, 0.01 * S);
                flatFolder.rotation.y = yawJitter;
                animGroup.add(flatFolder);
            }
            cursorX = bayStartX + stackW + 0.055 * S;
        }

        while (cursorX < bayEndX - 0.052 * S && itemIdx < 10) {
            const bW = (0.044 + rand() * 0.018) * S;
            const bH = (0.225 + rand() * 0.048) * S;
            const bD = (0.265 + rand() * 0.032) * S;
            const bx = cursorX + bW * 0.5;
            const bMat = folderMats[(t * 3 + itemIdx) % folderMats.length];

            const binder = makeMesh(
                `rack_binder_${t + 1}_${itemIdx + 1}`,
                makeRoundedBox(bW, bH, bD, 0.006 * S, 1, 2.45),
                bMat
            );
            const leanZ = (itemIdx === 0 || cursorX + bW + 0.055 * S >= bayEndX) ? (rand() - 0.5) * 0.06 : 0;
            binder.position.set(bx, deckTopY + bH * 0.5 - 0.004 * S, 0.015 * S + (rand() - 0.5) * 0.012 * S);
            binder.rotation.z = leanZ;
            animGroup.add(binder);

            // Spine label patch & metallic finger pull ring on +Z spine
            const label = makeMesh(
                `rack_binder_lbl_${t + 1}_${itemIdx + 1}`,
                makeRoundedBox(bW * 0.68, bH * 0.24, 0.006 * S, 0.002 * S, 1, 2.4),
                matPaper
            );
            label.position.set(0, bH * 0.16, bD * 0.5 + 0.002 * S);
            binder.add(label);

            const ring = makeMesh(`rack_binder_ring_${t + 1}_${itemIdx + 1}`, ringGeo, matHardware);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(0, -bH * 0.24, bD * 0.5 + 0.003 * S);
            binder.add(ring);

            cursorX += bW + (0.010 + rand() * 0.018) * S;
            if (itemIdx === 3) cursorX += 0.036 * S;
            itemIdx++;
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    }
    ringGeo.dispose();
    magBoxGeo.dispose();

    // 6. Top Crown Cap, Front Index Plaque, Status LED Strip & Top-Down Desk Tray
    const crown = markNamedPart(makeMesh(
        'rack_top_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.020 * S, L.crownH, L.rackD + 0.018 * S, 0.012 * S, 2, smoothVal)),
        matFrame
    ));
    crown.position.set(0, L.totalH - L.crownH * 0.5, 0);
    animGroup.add(crown);

    const headerPlaque = markNamedPart(makeMesh(
        'rack_header_plaque',
        makeRoundedBox(Math.min(0.42 * S, L.rackW * 0.52), L.crownH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5),
        matHardware
    ));
    animGroup.add(headerPlaque);
    mountOnBounds(headerPlaque, crown, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_header_decal', headerPlaque, headerDecalMat, [Math.min(0.39 * S, L.rackW * 0.48), L.crownH * 0.58], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Subtle under-crown status LED strip (localized emissive <= 4% surface area)
    const ledBar = markNamedPart(makeMesh(
        'rack_status_led_bar',
        makeRoundedBox(L.rackW * 0.44, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledBar.position.set(0, L.totalH - L.crownH - 0.004 * S, L.rackD * 0.5 - 0.032 * S);
    animGroup.add(ledBar);

    // Top-surface inbox tray & pen cup (asymmetric top-down focal detail)
    const inboxW = 0.28 * S;
    const inboxD = 0.22 * S;
    const inboxX = -L.rackW * 0.20;
    const inboxTray = markNamedPart(makeMesh(
        'rack_top_inbox_tray',
        makeRecessedPanel(inboxW, 0.048 * S, inboxD, 0.012 * S, 0.036 * S, 0.004 * S, { upAxis: '+y' }),
        matCabinet
    ));
    inboxTray.position.set(inboxX, L.totalH + 0.020 * S, 0.01 * S);
    const inboxPaper = makeMesh(
        'rack_top_inbox_papers',
        makeRoundedBox(inboxW - 0.040 * S, 0.018 * S, inboxD - 0.040 * S, 0.003 * S, 1, 2.4),
        matPaper
    );
    inboxPaper.position.set(inboxX, L.totalH + 0.022 * S, 0.01 * S);
    inboxPaper.rotation.y = 0.04;

    const rCup = 0.034 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [rCup, 0], [rCup * 1.06, 0.088 * S],
        [rCup * 0.88, 0.088 * S], [rCup * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const penCup = makeMesh('rack_top_pen_cup', cupGeo, matHardware);
    penCup.position.set(L.rackW * 0.28, L.totalH - 0.004 * S, -0.04 * S);
    animGroup.add(inboxTray, inboxPaper, penCup);
    cupGeo.dispose();

    // 7. Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_file_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_file_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}