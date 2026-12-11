// Asset: office_filing_cabinet | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawers)
// Features: Recessed carcass cavity, 2-4 sliding drawers with hanging folders & index decals, rear louvered service panel, optional top desk props.

export const meta = {
    id: 'office_filing_cabinet',
    name: 'Office Filing Cabinet',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['filing_cabinet', 'cabinet', 'furniture', 'office', 'storage', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_steel', options: ['slate_steel', 'cream_retro', 'sage_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drawerCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTopProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Slate 3-Drawer Hero', values: { colorway: 'slate_steel', accentColor: '', drawerCount: 3, hasTopProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Drawer', values: { colorway: 'cream_retro', accentColor: '', drawerCount: 2, hasTopProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall 4-Drawer Open', values: { colorway: 'sage_studio', accentColor: '', drawerCount: 4, hasTopProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Smart Lock', values: { colorway: 'slate_steel', accentColor: '#00E5FF', drawerCount: 3, hasTopProps: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low Desk-Side Caddy', values: { colorway: 'cream_retro', accentColor: '#FF9E2C', drawerCount: 2, hasTopProps: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'ergonomic_office_chair', 'office_bookshelf', 'modern_water_cooler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_steel', 'cream_retro', 'sage_studio'], 'slate_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drawerCount = clampInt(options.drawerCount, 2, 4, 3);
    const hasTopProps = options.hasTopProps !== undefined ? Boolean(options.hasTopProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, drawerCount, hasTopProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_steel: { body: '#4A5564', trim: '#2E3540', metal: '#C6D0DA', accent: '#2F6FD6', wood: '#9C6B3F', glow: '#00E5FF' },
        cream_retro: { body: '#E5DEC9', trim: '#5E5347', metal: '#D4A24C', accent: '#C93B4B', wood: '#7A4F2B', glow: '#FF9E2C' },
        sage_studio: { body: '#5D7B6F', trim: '#34443E', metal: '#D0D6DC', accent: '#E29E3B', wood: '#B88958', glow: '#38F2B0' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.048 * S;
    const plinthH = 0.064 * S;
    const drawerBayH = 0.34 * S;
    const bodyH = drawerCount * drawerBayH + 0.064 * S;
    const topCapH = 0.042 * S;
    const cabW = 0.50 * S;
    const cabD = 0.62 * S;
    const wallT = 0.032 * S;

    const L = strictLayout({
        S,
        drawerCount,
        cabW,
        cabD,
        wallT,
        footH,
        plinthH,
        drawerBayH,
        bodyH,
        topCapH,
        bodyBotY: footH + plinthH,
        bodyTopY: footH + plinthH + bodyH,
        cabH: footH + plinthH + bodyH + topCapH,
        drawerW: cabW - wallT * 2 - 0.016 * S,
        drawerH: drawerBayH - 0.022 * S,
        drawerD: cabD - wallT - 0.064 * S,
        drawerStroke: 0.36 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_cab_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.36,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.14, hdrMetalness: 0.30
    });
    const matMetal = makeMat('mat_cab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_cab_paper', 'cloth_accent', {
        color: '#EFE8D5', roughness: 0.86, metalness: 0.01
    });
    const matFolderA = makeMat('mat_cab_folder_a', 'cloth_accent', {
        color: '#E2C285', roughness: 0.82, metalness: 0.01
    });
    const matFolderB = makeMat('mat_cab_folder_b', 'cloth_accent', {
        color: pal.accent, roughness: 0.76, metalness: 0.02
    });
    const matWood = makeMat('mat_cab_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matPlant = makeMat('mat_cab_plant', 'organic_skin', {
        color: '#4E9A51', roughness: 0.52, metalness: 0.02
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
        if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
        if (matByName.mat_cab_metal) matByName.mat_cab_metal.color.set(p.metal);
        if (matByName.mat_cab_folder_b) matByName.mat_cab_folder_b.color.set(p.accent);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.25);
            setNightEmissive(matByName.mat_cab_glow, g, 1.50);
        }
    });

    // 1. Leveling feet & recessed plinth base
    const footGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.016 * S],
        [0.022 * S, 0.022 * S], [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`cab_foot_${tag}`, footGeo, matRubber));
            foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.cabD * 0.5 - 0.075 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'cab_plinth',
        makeRoundedBox(L.cabW - 0.028 * S, L.plinthH + 0.012 * S, L.cabD - 0.036 * S, 0.010 * S, 2, L.smooth),
        matTrim
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, -0.004 * S);
    animGroup.add(plinth);

    // 2. Hollow recessed steel carcass (+Z front cavity)
    const carcass = markNamedPart(makeMesh(
        'cab_carcass',
        makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallT, L.cabD - L.wallT * 1.45, 0.012 * S, { upAxis: '+z' }),
        matBody
    ));
    carcass.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
    animGroup.add(carcass);

    // Internal horizontal divider crossbars & side runner rails
    for (let i = 1; i < L.drawerCount; i++) {
        const divY = L.bodyBotY + 0.032 * S + i * L.drawerBayH;
        const divBar = makeMesh(`cab_divider_${i}`, makeRoundedBox(L.cabW - L.wallT * 1.8, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matTrim);
        divBar.position.set(0, divY, L.cabD * 0.5 - 0.034 * S);
        animGroup.add(divBar);
    }
    for (let i = 0; i < L.drawerCount; i++) {
        const railY = L.bodyBotY + 0.032 * S + (i + 0.5) * L.drawerBayH;
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(
                `cab_slide_rail_${i + 1}_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.010 * S, 0.022 * S, L.drawerD * 0.88, 0.003 * S, 1, 2.5),
                matMetal
            );
            rail.position.set(sgn * (L.cabW * 0.5 - L.wallT - 0.004 * S), railY, -0.01 * S);
            animGroup.add(rail);
        }
    }

    // Side recessed grip panels (proud of carcass sides for zero Z-fighting)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `cab_side_panel_${tag}`,
            makeRecessedPanel(0.016 * S, L.bodyH - 0.10 * S, L.cabD - 0.14 * S, 0.026 * S, 0.008 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBody
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.005 * S), L.bodyBotY + L.bodyH * 0.5, 0);
        animGroup.add(sidePanel);
    }

    // 3. Top cap work surface & non-slip top mat
    const topCap = markNamedPart(makeMesh(
        'cab_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020 * S, L.topCapH, L.cabD + 0.018 * S, 0.014 * S, 2, L.smooth)),
        matBody
    ));
    topCap.position.set(0, L.bodyTopY + L.topCapH * 0.5 - 0.002 * S, 0);
    animGroup.add(topCap);

    const topMat = makeMesh(
        'cab_top_mat',
        makeRoundedBox(L.cabW - 0.044 * S, 0.008 * S, L.cabD - 0.052 * S, 0.004 * S, 1, 2.6),
        matRubber
    );
    topMat.position.set(0, L.cabH + 0.002 * S, 0);
    animGroup.add(topMat);

    // 4. Smart lock cylinder & localized status LED on upper-right bezel
    const lockPlate = markNamedPart(makeMesh(
        'cab_lock_plate',
        makeRoundedBox(0.068 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.5),
        matTrim
    ));
    lockPlate.position.set(-L.cabW * 0.5 + 0.056 * S, L.bodyTopY - 0.018 * S, L.cabD * 0.5 + 0.005 * S);
    animGroup.add(lockPlate);

    const lockCylGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const lockCyl = makeMesh('cab_lock_cylinder', lockCylGeo, matMetal);
    lockCyl.rotation.x = Math.PI * 0.5;
    lockCyl.position.set(-L.cabW * 0.5 + 0.044 * S, L.bodyTopY - 0.018 * S, L.cabD * 0.5 + 0.008 * S);
    animGroup.add(lockCyl);
    lockCylGeo.dispose();

    const lockLed = makeMesh('cab_lock_led', makeRoundedBox(0.012 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
    lockLed.position.set(-L.cabW * 0.5 + 0.072 * S, L.bodyTopY - 0.018 * S, L.cabD * 0.5 + 0.012 * S);
    animGroup.add(lockLed);

    // 5. Rear service panel, louvered vents, anti-tip bracket & serial plate (Back 3/4 polish)
    const rearPanel = markNamedPart(makeMesh(
        'cab_rear_service_panel',
        makeRecessedPanel(L.cabW - 0.08 * S, L.bodyH - 0.12 * S, 0.022 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearPanel.position.set(0, L.bodyBotY + L.bodyH * 0.5, -L.cabD * 0.5 - 0.007 * S);
    animGroup.add(rearPanel);

    const louverCount = 4;
    for (let li = 0; li < louverCount; li++) {
        const ly = L.bodyBotY + L.bodyH * 0.30 + li * 0.046 * S;
        const slat = makeMesh(`cab_rear_louver_${li + 1}`, makeRoundedBox(L.cabW - 0.16 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4), matBody);
        slat.position.set(0, ly, -L.cabD * 0.5 - 0.012 * S);
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }

    const rearBracket = makeMesh('cab_rear_antitip_bracket', makeRoundedBox(0.14 * S, 0.036 * S, 0.026 * S, 0.005 * S, 1, 2.5), matMetal);
    rearBracket.position.set(0, L.bodyTopY - 0.045 * S, -L.cabD * 0.5 - 0.014 * S);
    animGroup.add(rearBracket);

    const rearTagPlate = makeMesh('cab_rear_tag_plate', makeRoundedBox(0.13 * S, 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.5), matMetal);
    rearTagPlate.position.set(0, L.bodyTopY - 0.15 * S, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(rearTagPlate);

    const rearTagDecalMat = makeCanvasDecal('mat_cab_rear_tag', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C6D0DA';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('OP3D-FC01', 28, 62, w - 56);
        ctx.fillStyle = '#9AA8B8';
        ctx.font = '24px monospace';
        ctx.fillText('MAX LOAD 45KG', 28, 106, w - 56);
        for (let b = 0; b < 14; b++) {
            ctx.fillStyle = '#E8EEF5';
            ctx.fillRect(28 + b * 22, 128, (b % 3 === 0 ? 12 : 6), 44);
        }
    }, { width: 384, height: 192, roughness: 0.45, metalness: 0.1 });
    mountSurfaceDecal('cab_rear_tag_decal', rearTagPlate, rearTagDecalMat, [0.118 * S, 0.056 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 6. Articulated prismatic_slide drawers with index decals, D-pulls & hanging folders
    const LABEL_SETS = {
        2: ['ARCHIVE  N - Z', 'ACTIVE  A - M'],
        3: ['ARCHIVE  Q - Z', 'FILES  H - P', 'INDEX  A - G'],
        4: ['VAULT  2024', 'FILES  Q - Z', 'FILES  H - P', 'INDEX  A - G']
    };
    const labels = LABEL_SETS[L.drawerCount] || LABEL_SETS[3];
    let topDrawerOff = null;

    for (let i = 0; i < L.drawerCount; i++) {
        const tierNum = i + 1;
        const isTop = i === L.drawerCount - 1;
        const isSecondTop = i === L.drawerCount - 2;
        const tierOpen = isTop ? openAmount : (isSecondTop ? Math.max(0, openAmount - 0.45) * 0.55 : 0);
        const drawerY = L.bodyBotY + 0.032 * S + (i + 0.5) * L.drawerBayH;

        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tierNum}_pivot`, animGroup, [0, drawerY, L.cabD * 0.5 - 0.012 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: tierOpen
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tierNum}_offset`, { pos: [0, 0, tierOpen * L.drawerStroke] });
        if (isTop) topDrawerOff = dOff;

        const boxH = L.drawerH - 0.056 * S;
        const drawerBox = markNamedPart(makeMesh(
            `cab_drawer_box_${tierNum}`,
            makeRecessedPanel(L.drawerW, boxH, L.drawerD, 0.016 * S, boxH * 0.84, 0.005 * S, { upAxis: '+y' }),
            matTrim
        ));
        drawerBox.position.set(0, -0.022 * S, -L.drawerD * 0.5);
        dOff.add(drawerBox);

        const drawerFront = markNamedPart(makeMesh(
            `cab_drawer_front_${tierNum}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - L.wallT * 1.35, L.drawerH, 0.028 * S, 0.009 * S, 2, L.smooth)),
            matBody
        ));
        drawerFront.position.set(0, 0, 0.014 * S);
        dOff.add(drawerFront);

        // Chunky ergonomic D-pull handle
        const pullY = -L.drawerH * 0.14;
        const pullBar = makeMesh(`cab_drawer_pull_${tierNum}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matMetal);
        pullBar.position.set(0, pullY, 0.046 * S);
        dOff.add(pullBar);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `cab_pull_post_${tierNum}_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.056 * S, pullY, 0.022 * S],
                [sx * 0.056 * S, pullY, 0.044 * S],
                0.009 * S, matMetal, { parent: dOff, embed: 0.008 * S }
            );
        }

        // Index card holder bezel + crisp Canvas decal
        const cardFrame = makeMesh(
            `cab_label_frame_${tierNum}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
            matMetal
        );
        mountOnBounds(cardFrame, drawerFront, '+z', 0.003 * S, [0, L.drawerH * 0.22, 0], dOff);

        const labelText = labels[i] || `DRAWER ${tierNum}`;
        const labelDecalMat = makeCanvasDecal(`mat_cab_label_${tierNum}`, (ctx, w, h) => {
            ctx.fillStyle = '#FAF6EB';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#D4CFC0';
            ctx.lineWidth = 6;
            ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = '#C93B4B';
            ctx.fillRect(14, 14, w - 28, 16);
            ctx.fillStyle = '#262C34';
            ctx.font = 'bold 42px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labelText, w * 0.5, 92, w - 40);
            ctx.strokeStyle = '#9BA4B0';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(36, 114);
            ctx.lineTo(w - 36, 114);
            ctx.stroke();
        }, { width: 384, height: 144, roughness: 0.72, metalness: 0.02 });
        mountSurfaceDecal(`cab_label_decal_${tierNum}`, cardFrame, labelDecalMat, [0.114 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Hanging file folders nestled inside the +Y drawer cavity
        const folderW = L.drawerW - 0.048 * S;
        const folderH = boxH * 0.86;
        for (let fi = 0; fi < 3; fi++) {
            const fz = -L.drawerD * (0.24 + fi * 0.24);
            const fMat = fi % 2 === 0 ? matFolderA : matFolderB;
            const folder = makeMesh(`cab_folder_${tierNum}_${fi + 1}`, makeRoundedBox(folderW, folderH, 0.014 * S, 0.003 * S, 1, 2.4), fMat);
            folder.position.set(0, -0.012 * S, fz);
            folder.rotation.x = (rand() - 0.5) * 0.07;
            const tabX = (-0.28 + fi * 0.28) * folderW;
            const tab = makeMesh(`cab_folder_tab_${tierNum}_${fi + 1}`, makeRoundedBox(0.072 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.4), matPaper);
            tab.position.set(tabX, -0.012 * S + folderH * 0.5 + 0.008 * S, fz);
            dOff.add(folder, tab);
        }
    }

    // 7. Optional asymmetric top desk props (inbox tray, stacked folders, potted succulent)
    if (hasTopProps) {
        const topY = L.cabH + 0.006 * S;
        const tray = markNamedPart(makeMesh(
            'cab_top_inbox_tray',
            makeRecessedPanel(0.24 * S, 0.056 * S, 0.30 * S, 0.016 * S, 0.042 * S, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        tray.position.set(0.08 * S, topY + 0.028 * S, -0.04 * S);
        tray.rotation.y = 0.06;
        animGroup.add(tray);

        for (let pi = 0; pi < 2; pi++) {
            const sheaf = makeMesh(`cab_top_paper_${pi + 1}`, makeRoundedBox(0.19 * S, 0.012 * S, 0.24 * S, 0.002 * S, 1, 2.4), pi === 0 ? matPaper : matFolderA);
            sheaf.position.set(0.08 * S, topY + 0.020 * S + pi * 0.014 * S, -0.04 * S);
            sheaf.rotation.y = 0.06 + (pi === 0 ? -0.04 : 0.05);
            animGroup.add(sheaf);
        }

        const binder = makeMesh('cab_top_binder', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.22 * S, 0.24 * S, 0.007 * S, 2, 2.5)), matFolderB);
        binder.position.set(-0.14 * S, topY + 0.11 * S, -0.10 * S);
        binder.rotation.z = -0.08;
        animGroup.add(binder);

        const bookend = makeMesh('cab_top_bookend', makeRoundedBox(0.024 * S, 0.14 * S, 0.14 * S, 0.005 * S, 1, 2.5), matMetal);
        bookend.position.set(-0.186 * S, topY + 0.07 * S, -0.10 * S);
        animGroup.add(bookend);

        const potGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.054 * S, 0.072 * S], [0.058 * S, 0.082 * S],
            [0.048 * S, 0.086 * S], [0.044 * S, 0.070 * S], [0, 0.070 * S]
        ], 12);
        const pot = markNamedPart(makeMesh('cab_top_plant_pot', potGeo, matPaper));
        pot.position.set(-0.12 * S, topY - 0.002 * S, 0.14 * S);
        animGroup.add(pot);
        potGeo.dispose();

        for (let li = 0; li < 5; li++) {
            const ang = (li / 5) * Math.PI * 2 + 0.3;
            const leaf = makeMesh(`cab_top_leaf_${li + 1}`, makeRoundedBox(0.024 * S, 0.054 * S, 0.012 * S, 0.008 * S, 2, 2.2), matPlant);
            leaf.position.set(-0.12 * S + Math.cos(ang) * 0.022 * S, topY + 0.092 * S, 0.14 * S + Math.sin(ang) * 0.022 * S);
            leaf.rotation.set(Math.sin(ang) * 0.42, -ang, -Math.cos(ang) * 0.42);
            animGroup.add(leaf);
        }
    }

    // 8. Standard sockets & analytical collider
    addSocket('tabletop_center', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (topDrawerOff) {
        addSocket('interior_socket', topDrawerOff, [0, 0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_cabinet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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