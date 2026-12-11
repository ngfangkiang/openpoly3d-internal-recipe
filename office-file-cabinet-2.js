// Asset: office_file_cabinet | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawers)
// Proportions: Vertical steel filing cabinet with hollow carcass, sliding tubs & hanging folders

export const meta = {
    id: 'office_file_cabinet',
    name: 'Office File Cabinet',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement', 'lockable'],
    sceneTags: ['file_cabinet', 'cabinet', 'office', 'furniture', 'storage', 'drawer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_slate', options: ['steel_slate', 'sage_studio', 'retro_putty'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drawerCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3', '4'] },
        hasTopOrganizer: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '3-Drawer Slate Cabinet', values: { colorway: 'steel_slate', accentColor: '', drawerCount: '3', hasTopOrganizer: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '2-Drawer Under-Desk', values: { colorway: 'retro_putty', accentColor: '', drawerCount: '2', hasTopOrganizer: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: '4-Drawer Open Archive', values: { colorway: 'sage_studio', accentColor: '', drawerCount: '4', hasTopOrganizer: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Smart Lock', values: { colorway: 'steel_slate', accentColor: '#00E5FF', drawerCount: '3', hasTopOrganizer: true, openAmount: 0.45, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Retro Archive', values: { colorway: 'retro_putty', accentColor: '#FF9E2C', drawerCount: '4', hasTopOrganizer: false, openAmount: 0.60, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_artisan_desk', 'ergonomic_office_chair', 'office_bookshelf_unit', 'desktop_workstation_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_slate', 'sage_studio', 'retro_putty'], 'steel_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drawerCount = pick(String(options.drawerCount ?? '3'), ['2', '3', '4'], '3');
    const hasTopOrganizer = options.hasTopOrganizer !== undefined ? Boolean(options.hasTopOrganizer) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, drawerCount, hasTopOrganizer, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_slate: { body: '#4A5564', trim: '#2E343E', hardware: '#C4D0DC', folderA: '#E2B86B', folderB: '#3B8C5A', folderC: '#2F6FD6', cup: '#C93B4B', glow: '#00E5FF' },
        sage_studio: { body: '#6B8578', trim: '#394640', hardware: '#D4A24C', folderA: '#F2E4C8', folderB: '#C95B48', folderC: '#487AA1', cup: '#E8A848', glow: '#56E39F' },
        retro_putty: { body: '#CFC6B4', trim: '#5B564D', hardware: '#B8C4D0', folderA: '#D9824C', folderB: '#4B7D6A', folderC: '#7A688A', cup: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const tiers = parseInt(drawerCount, 10);

    const plinthH = 0.068 * S;
    const headerH = 0.058 * S;
    const drawerPitchH = 0.315 * S;
    const cabBodyH = tiers * drawerPitchH + headerH + 0.024 * S;
    const topCapH = 0.032 * S;
    const L = strictLayout({
        S,
        tiers,
        cabW: 0.48 * S,
        cabD: 0.62 * S,
        plinthH,
        headerH,
        drawerPitchH,
        cabBodyH,
        topCapH,
        cabTopY: plinthH + cabBodyH + topCapH,
        wallT: 0.024 * S,
        drawerW: 0.422 * S,
        drawerH: 0.286 * S,
        drawerD: 0.530 * S,
        drawerStroke: 0.36 * S,
        rFoot: 0.022 * S,
        rLock: 0.015 * S,
        rCup: 0.038 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_cab_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_cab_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFolderA = makeMat('mat_folder_a', 'cloth_accent', { color: pal.folderA, roughness: 0.86, metalness: 0.02 });
    const matFolderB = makeMat('mat_folder_b', 'cloth_accent', { color: pal.folderB, roughness: 0.86, metalness: 0.02 });
    const matFolderC = makeMat('mat_folder_c', 'cloth_accent', { color: pal.folderC, roughness: 0.86, metalness: 0.02 });
    const matPaper = makeMat('mat_office_paper', 'primary_surface', { color: '#F6F1E6', roughness: 0.88, metalness: 0.0 });
    const matCup = makeMat('mat_desk_cup', 'cloth_accent', { color: pal.cup, roughness: 0.38, metalness: 0.04 });
    const matGlass = makeMat('mat_label_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lock_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
        if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
        if (matByName.mat_cab_hardware) matByName.mat_cab_hardware.color.set(p.hardware);
        if (matByName.mat_folder_a) matByName.mat_folder_a.color.set(p.folderA);
        if (matByName.mat_folder_b) matByName.mat_folder_b.color.set(p.folderB);
        if (matByName.mat_folder_c) matByName.mat_folder_c.color.set(p.folderC);
        if (matByName.mat_desk_cup) matByName.mat_desk_cup.color.set(p.cup);
        if (matByName.mat_lock_led) {
            matByName.mat_lock_led.color.set(g);
            setDayEmissive(matByName.mat_lock_led, g, 0.22);
            setNightEmissive(matByName.mat_lock_led, g, 1.55);
        }
    });

    const rearPlateMat = makeCanvasDecal('decal_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#262C34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA8B8';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6EEF6';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('OP3D ARCHIVE UNIT', 22, 46, w - 44);
        ctx.fillStyle = '#A8B8C8';
        ctx.font = '18px monospace';
        ctx.fillText('SERIES FC-400  |  MAX 45KG', 22, 82, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(22, 98, w - 44, 10);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.25, transparent: false });

    // Base plinth & 4 leveling feet
    const footH = 0.018 * S;
    const plinthBox = markNamedPart(makeMesh('cabinet_plinth', makeRoundedBox(L.cabW - 0.044 * S, L.plinthH - footH * 0.4, L.cabD - 0.044 * S, 0.008 * S, 2, smooth), matTrim));
    plinthBox.position.set(0, footH * 0.4 + (L.plinthH - footH * 0.4) * 0.5, 0);
    animGroup.add(plinthBox);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, footH * 0.6], [L.rFoot * 0.65, footH + 0.012 * S], [0, footH + 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
            foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // True hollow cabinet carcass (front +Z recessed cavity so open drawers never clip a solid wall)
    const carcass = markNamedPart(makeMesh('cabinet_carcass', bakeConvexEdgeHighlight(makeRecessedPanel(
        L.cabW, L.cabBodyH, L.cabD, L.wallT, L.cabD - 0.048 * S, 0.010 * S, { upAxis: '+z' }
    )), matBody));
    carcass.position.set(0, L.plinthH + L.cabBodyH * 0.5, 0);
    animGroup.add(carcass);

    // Top beveled steel cap & recessed rubber mat
    const topCap = markNamedPart(makeMesh('cabinet_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(
        L.cabW + 0.014 * S, L.topCapH, L.cabD + 0.014 * S, 0.011 * S, 2, smooth
    )), matBody));
    topCap.position.set(0, L.plinthH + L.cabBodyH + L.topCapH * 0.5, 0);
    const topMat = makeMesh('cabinet_top_pad', makeRoundedBox(L.cabW - 0.036 * S, 0.008 * S, L.cabD - 0.036 * S, 0.004 * S, 1, 2.6), matTrim);
    topMat.position.set(0, L.cabTopY + 0.003 * S, 0);
    animGroup.add(topCap, topMat);

    // Upper header fascia, master key lock cylinder & smart status LED
    const headerY = L.plinthH + L.cabBodyH - L.headerH * 0.5 - 0.006 * S;
    const headerBar = markNamedPart(makeMesh('cabinet_header_fascia', makeRoundedBox(L.drawerW + 0.016 * S, L.headerH - 0.010 * S, 0.022 * S, 0.006 * S, 2, smooth), matBody));
    headerBar.position.set(0, headerY, L.cabD * 0.5 - 0.006 * S);
    animGroup.add(headerBar);

    const lockGeo = makeLatheProfile([[0, 0], [L.rLock, 0], [L.rLock, 0.016 * S], [L.rLock * 0.72, 0.022 * S], [0, 0.022 * S]], 12);
    const lockCyl = markNamedPart(makeMesh('cabinet_master_lock', lockGeo, matHardware));
    lockCyl.rotation.x = Math.PI * 0.5;
    lockCyl.position.set(L.cabW * 0.5 - 0.068 * S, headerY, L.cabD * 0.5 - 0.002 * S);
    lockGeo.dispose();

    const ledBezel = makeMesh('cabinet_led_bezel', makeRoundedBox(0.056 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
    ledBezel.position.set(-L.cabW * 0.5 + 0.075 * S, headerY, L.cabD * 0.5 + 0.003 * S);
    const ledStrip = makeMesh('cabinet_status_led', makeRoundedBox(0.038 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.6), matGlow, false);
    ledStrip.position.set(-L.cabW * 0.5 + 0.075 * S, headerY, L.cabD * 0.5 + 0.008 * S);
    animGroup.add(lockCyl, ledBezel, ledStrip);

    // Side recessed stiffener ribs (+/-X) & Rear service panel / ventilation louvers (-Z)
    for (const sx of [-1, 1]) {
        const sideRib = makeMesh(`cabinet_side_trim_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.cabBodyH - 0.09 * S, L.cabD - 0.12 * S, 0.004 * S, 1, 2.5), matTrim);
        sideRib.position.set(sx * (L.cabW * 0.5 - 0.001 * S), L.plinthH + L.cabBodyH * 0.5, 0);
        animGroup.add(sideRib);
    }

    const rearPanel = markNamedPart(makeMesh('cabinet_rear_panel', makeRecessedPanel(
        L.cabW - 0.068 * S, L.cabBodyH - 0.08 * S, 0.018 * S, 0.022 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' }
    ), matTrim));
    rearPanel.position.set(0, L.plinthH + L.cabBodyH * 0.5, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(rearPanel);

    for (let v = 0; v < 4; v++) {
        const louver = makeMesh(`cabinet_rear_louver_${v + 1}`, makeRoundedBox(L.cabW * 0.56, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBody);
        louver.position.set(0, L.plinthH + L.cabBodyH - 0.11 * S - v * 0.034 * S, -L.cabD * 0.5 - 0.011 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }

    const rearSpecFrame = makeMesh('cabinet_rear_spec_frame', makeRoundedBox(0.15 * S, 0.075 * S, 0.010 * S, 0.003 * S, 1, 2.5), matHardware);
    rearSpecFrame.position.set(0, L.plinthH + 0.14 * S, -L.cabD * 0.5 - 0.011 * S);
    animGroup.add(rearSpecFrame);
    mountSurfaceDecal('cabinet_rear_spec_decal', rearSpecFrame, rearPlateMat, [0.136 * S, 0.064 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Articulated sliding drawers (top-down indexing: drawer_1_pivot is top drawer)
    const labelCodes = ['A - F', 'G - M', 'N - S', 'T - Z'];
    const folderMats = [matFolderA, matFolderB, matFolderC];
    const standoffGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.007 * S, 0.026 * S], [0, 0.026 * S]], 8);
    let topDrawerOff = null;
    let secondDrawerOff = null;

    for (let i = 0; i < tiers; i++) {
        const tierIndexFromBottom = tiers - 1 - i;
        const drawerY = L.plinthH + 0.014 * S + (tierIndexFromBottom + 0.5) * L.drawerPitchH;

        if (i < tiers - 1) {
            const divBar = makeMesh(`cabinet_divider_${i + 1}`, makeRoundedBox(L.drawerW + 0.01 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5), matTrim);
            divBar.position.set(0, drawerY - L.drawerPitchH * 0.5, L.cabD * 0.5 - 0.028 * S);
            animGroup.add(divBar);
        }

        const tierOpen = i === 0 ? openAmount : (i === 1 && openAmount > 0.5 ? (openAmount - 0.5) * 0.42 : 0.0);
        const drawerPivot = markNamedPart(mountPivotAtLocal(`drawer_${i + 1}_pivot`, animGroup, [0, drawerY, L.cabD * 0.5 - L.wallT * 0.4], {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: tierOpen
        }));
        const drawerOff = makeOffsetGroup(drawerPivot, `drawer_${i + 1}_offset`, { pos: [0, 0, tierOpen * L.drawerStroke] });
        if (i === 0) topDrawerOff = drawerOff;
        if (i === 1) secondDrawerOff = drawerOff;

        // Upward-opening drawer tub
        const tubH = L.drawerH * 0.80;
        const tub = markNamedPart(makeMesh(`drawer_${i + 1}_tub`, makeRecessedPanel(
            L.drawerW - 0.014 * S, tubH, L.drawerD, 0.014 * S, tubH * 0.78, 0.005 * S, { upAxis: '+y' }
        ), matTrim));
        tub.position.set(0, -0.012 * S, -L.drawerD * 0.5 - 0.004 * S);
        drawerOff.add(tub);

        // Dual telescopic side slide rails
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`drawer_${i + 1}_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.026 * S, L.drawerD * 0.92, 0.004 * S, 1, 2.6), matHardware);
            rail.position.set(sx * ((L.drawerW - 0.014 * S) * 0.5 + 0.003 * S), -0.012 * S, -L.drawerD * 0.5);
            drawerOff.add(rail);
        }

        // Sculpted drawer faceplate
        const frontFace = markNamedPart(makeMesh(`drawer_${i + 1}_front`, bakeConvexEdgeHighlight(makeRoundedBox(
            L.drawerW + 0.012 * S, L.drawerH, 0.026 * S, 0.008 * S, 2, smooth
        )), matBody));
        frontFace.position.set(0, 0, 0.006 * S);
        drawerOff.add(frontFace);

        // Chunky D-bar pull handle
        const pullY = -0.048 * S;
        const pullBar = makeMesh(`drawer_${i + 1}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.020 * S, 0.018 * S, 0.007 * S, 2, 2.5)), matHardware);
        pullBar.position.set(0, pullY, 0.036 * S);
        drawerOff.add(pullBar);
        for (const sx of [-1, 1]) {
            const post = makeMesh(`drawer_${i + 1}_pull_post_${sx > 0 ? 'l' : 'r'}`, standoffGeo, matHardware);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(sx * 0.056 * S, pullY, 0.012 * S);
            drawerOff.add(post);
        }

        // Framed brass/steel index label holder + canvas decal + protective acrylic glass
        const labelY = 0.056 * S;
        const labelFrame = makeMesh(`drawer_${i + 1}_label_frame`, makeRecessedPanel(0.118 * S, 0.056 * S, 0.012 * S, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }), matHardware);
        labelFrame.position.set(0, labelY, 0.021 * S);
        drawerOff.add(labelFrame);

        const codeText = labelCodes[i] || `0${i + 1}`;
        const labelDecalMat = makeCanvasDecal(`decal_drawer_label_${i + 1}`, (ctx, w, h) => {
            ctx.fillStyle = '#FAF5E8';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#C8BDA4';
            ctx.lineWidth = 4;
            ctx.strokeRect(6, 6, w - 12, h - 12);
            ctx.fillStyle = '#252B33';
            ctx.font = 'bold 46px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(codeText, w * 0.5, h * 0.54, w - 28);
        }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02, transparent: false });
        mountSurfaceDecal(`drawer_${i + 1}_label_card`, labelFrame, labelDecalMat, [0.094 * S, 0.036 * S], { face: '+z', insideRecess: true, recessDepth: 0.005 * S, surfaceOffset: 0.0025 });

        const labelGlass = makeMesh(`drawer_${i + 1}_label_glass`, makeRoundedBox(0.096 * S, 0.038 * S, 0.004 * S, 0.001 * S, 1, 2.5), matGlass, false);
        labelGlass.position.set(0, labelY, 0.026 * S);
        drawerOff.add(labelGlass);

        // Hanging file folders & staggered paper tabs inside the tub
        const folderCount = 5;
        for (let f = 0; f < folderCount; f++) {
            const fz = -0.08 * S - f * 0.088 * S;
            const fMat = folderMats[(i + f) % folderMats.length];
            const tiltX = (rand() - 0.5) * 0.05;
            const folder = makeMesh(`drawer_${i + 1}_folder_${f + 1}`, makeRoundedBox(L.drawerW - 0.056 * S, tubH * 0.84, 0.018 * S, 0.004 * S, 1, 2.5), fMat);
            folder.position.set(0, 0.008 * S, fz);
            folder.rotation.x = tiltX;
            const tabX = (-0.11 + (f % 3) * 0.11) * S;
            const tab = makeMesh(`drawer_${i + 1}_tab_${f + 1}`, makeRoundedBox(0.072 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5), matPaper);
            tab.position.set(tabX, tubH * 0.44 + 0.008 * S, fz);
            tab.rotation.x = tiltX;
            drawerOff.add(folder, tab);
        }
    }
    standoffGeo.dispose();

    // Optional Top Organizer: inbox tray + paper stack + ceramic pen cup + stylised pens
    if (hasTopOrganizer) {
        const trayX = -0.075 * S;
        const trayZ = -0.04 * S;
        const tray = markNamedPart(makeMesh('cabinet_inbox_tray', makeRecessedPanel(
            0.25 * S, 0.048 * S, 0.32 * S, 0.012 * S, 0.038 * S, 0.005 * S, { upAxis: '+y' }
        ), matTrim));
        tray.position.set(trayX, L.cabTopY + 0.029 * S, trayZ);
        animGroup.add(tray);

        for (let p = 0; p < 3; p++) {
            const sheet = makeMesh(`cabinet_inbox_paper_${p + 1}`, makeRoundedBox(0.205 * S, 0.009 * S, 0.275 * S, 0.002 * S, 1, 2.5), p === 2 ? matFolderC : matPaper);
            sheet.position.set(trayX + (p - 1) * 0.004 * S, L.cabTopY + 0.019 * S + p * 0.010 * S, trayZ + (p - 1) * 0.005 * S);
            sheet.rotation.y = (rand() - 0.5) * 0.06;
            animGroup.add(sheet);
        }

        const cupX = 0.135 * S;
        const cupZ = -0.11 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.86, 0], [L.rCup, 0.098 * S],
            [L.rCup * 0.84, 0.098 * S], [L.rCup * 0.74, 0.014 * S], [0, 0.014 * S]
        ], 14);
        const cup = markNamedPart(makeMesh('cabinet_pen_cup', cupGeo, matCup));
        cup.position.set(cupX, L.cabTopY + 0.006 * S, cupZ);
        animGroup.add(cup);
        cupGeo.dispose();

        makeStrutBetween('cabinet_pen_1', [cupX - 0.010 * S, L.cabTopY + 0.022 * S, cupZ], [cupX - 0.032 * S, L.cabTopY + 0.145 * S, cupZ + 0.018 * S], [0.005 * S, 0.004 * S], matHardware, { parent: animGroup });
        makeStrutBetween('cabinet_pen_2', [cupX + 0.012 * S, L.cabTopY + 0.022 * S, cupZ - 0.006 * S], [cupX + 0.028 * S, L.cabTopY + 0.138 * S, cupZ - 0.024 * S], [0.005 * S, 0.004 * S], matFolderA, { parent: animGroup });
    }

    // Standard sockets & analytical physics collider
    addSocket('tabletop_center', animGroup, [0, L.cabTopY + 0.007 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.cabTopY + 0.007 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (topDrawerOff) {
        addSocket('interior_socket', topDrawerOff, [0, 0.02 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    if (secondDrawerOff) {
        addSocket('slot_1', secondDrawerOff, [0, 0.02 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_office_file_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}