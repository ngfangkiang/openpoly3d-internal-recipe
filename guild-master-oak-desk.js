// Asset: guild_master_oak_desk | Pack: interior | OpenPoly3D V1.0 Recipe
// Guild Master Oak Desk — dual-pedestal carved oak desk, articulated drawers & cubby door, optional scroll hutch & brass lantern
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'guild_master_oak_desk',
    name: 'Guild Master Oak Desk',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['desk', 'oak', 'guild', 'medieval', 'fantasy', 'furniture', 'study', 'workstation', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'walnut_emerald', 'ebony_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.35, max: 1.80, step: 0.15 },
        hasGuildHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Guild Desk', values: { colorway: 'royal_oak', accentColor: '', widthSpan: 1.55, hasGuildHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scribe Table', values: { colorway: 'walnut_emerald', accentColor: '', widthSpan: 1.35, hasGuildHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archmaster Desk', values: { colorway: 'ebony_arcane', accentColor: '', widthSpan: 1.80, hasGuildHutch: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Ledger Study', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', widthSpan: 1.55, hasGuildHutch: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Council Desk', values: { colorway: 'walnut_emerald', accentColor: '#00E5FF', widthSpan: 1.65, hasGuildHutch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['guild_master_leather_chair', 'guild_quest_notice_board', 'arcane_oak_bookshelf', 'guild_brass_floor_globe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeFeatherGeo, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'walnut_emerald', 'ebony_arcane'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.80, 1.55);
    const hasGuildHutch = options.hasGuildHutch !== undefined ? Boolean(options.hasGuildHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGuildHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

    const PALETTES = {
        royal_oak: { oak: '#8B5A32', oakDark: '#5E3B1F', leather: '#7A242D', brass: '#D4A24C', iron: '#3A4049', parchment: '#EFE3C8', wax: '#B82D3A', glow: '#FF9E2C' },
        walnut_emerald: { oak: '#6E4726', oakDark: '#472D17', leather: '#235342', brass: '#CFA052', iron: '#343A42', parchment: '#F2E7CF', wax: '#9E2A2B', glow: '#FFB84D' },
        ebony_arcane: { oak: '#463C38', oakDark: '#2B2523', leather: '#283A63', brass: '#C7B07B', iron: '#2A2F38', parchment: '#E8DFCC', wax: '#6A2C70', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.80 * S;
    const pedW = Math.min(0.42 * S, deskW * 0.27);
    const kneeW = deskW - pedW * 2 - 0.12 * S;
    const L = strictLayout({
        S, deskW, deskH: 0.76 * S, deskD,
        topThick: 0.062 * S, trimThick: 0.022 * S,
        footH: 0.068 * S, plinthH: 0.052 * S,
        pedW, pedD: 0.68 * S, pedH: 0.578 * S,
        pedCenterX: deskW * 0.5 - pedW * 0.5 - 0.055 * S,
        kneeW, apronH: 0.128 * S,
        centerDrawerW: kneeW - 0.04 * S, centerDrawerH: 0.098 * S, centerDrawerD: 0.52 * S,
        sideDrawerW: pedW - 0.072 * S, sideDrawerH: 0.145 * S, sideDrawerD: 0.54 * S,
        drawerStroke: 0.30 * S,
        hutchW: deskW - 0.14 * S, hutchH: 0.28 * S, hutchD: 0.22 * S,
        hasGuildHutch: hasGuildHutch ? 1 : 0
    });

    const matOak = makeMat('mat_oak_primary', 'wood_natural', { color: pal.oak, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matOakDark = makeMat('mat_oak_dark', 'wood_natural', { color: pal.oakDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle' });
    const matLeather = makeMat('mat_desk_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_iron_bracket', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matParchment = makeMat('mat_parchment', 'cloth_accent', { color: pal.parchment, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matWax = makeMat('mat_wax_seal', 'primary_surface', { color: pal.wax, roughness: 0.42, metalness: 0.04 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FCEFD4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalLedger = makeCanvasDecal('decal_guild_ledger', (ctx, w, h) => {
        ctx.fillStyle = '#F3E7CC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9C7338';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#B88940';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#5A2B1D';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('GUILD LEDGER', w * 0.5, 68, w - 64);
        ctx.strokeStyle = '#8B5A32';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(46, 84); ctx.lineTo(w - 46, 84);
        ctx.stroke();
        ctx.fillStyle = '#3B2C22';
        for (let i = 0; i < 9; i++) {
            const ly = 118 + i * 34;
            const lw = (w - 110) * (i % 3 === 2 ? 0.68 : 0.94);
            ctx.fillRect(52, ly, lw, 6);
            ctx.fillStyle = '#9A2E2E';
            ctx.beginPath(); ctx.arc(w - 58, ly + 3, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#3B2C22';
        }
        ctx.fillStyle = '#A82832';
        ctx.beginPath(); ctx.arc(w - 92, h - 76, 26, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(w - 92, h - 76, 18, 0, Math.PI * 2); ctx.stroke();
    }, { width: 512, height: 512, roughness: 0.85, metalness: 0.0, transparent: false });

    const decalCrest = makeCanvasDecal('decal_guild_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4A2E19';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const cx = w * 0.5, cy = h * 0.46;
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - 52);
        ctx.lineTo(cx + 46, cy - 26);
        ctx.lineTo(cx + 38, cy + 28);
        ctx.lineTo(cx, cy + 56);
        ctx.lineTo(cx - 38, cy + 28);
        ctx.lineTo(cx - 46, cy - 26);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#7A242D';
        ctx.beginPath();
        ctx.moveTo(cx, cy - 38);
        ctx.lineTo(cx + 32, cy - 18);
        ctx.lineTo(cx + 26, cy + 20);
        ctx.lineTo(cx, cy + 40);
        ctx.lineTo(cx - 26, cy + 20);
        ctx.lineTo(cx - 32, cy - 18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F7E09E';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('GUILD MASTER', cx, h - 28, w - 44);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_primary) matByName.mat_oak_primary.color.set(p.oak);
        if (matByName.mat_oak_dark) matByName.mat_oak_dark.color.set(p.oakDark);
        if (matByName.mat_desk_leather) matByName.mat_desk_leather.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Carved Oak Tabletop, Sub-Cornice Molding, Leather Blotter & Brass Corner Brackets
    const topY = L.deskH - L.topThick * 0.5;
    const topMesh = markNamedPart(makeMesh('desk_oak_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, smooth)), matOak));
    topMesh.position.set(0, topY, 0);
    const subMolding = makeMesh('desk_top_cornice', makeRoundedBox(L.deskW - 0.036 * S, L.trimThick, L.deskD - 0.036 * S, 0.008 * S, 1, 2.5), matOakDark);
    subMolding.position.set(0, L.deskH - L.topThick - L.trimThick * 0.42, 0);
    animGroup.add(topMesh, subMolding);

    const blotterW = L.deskW * 0.44;
    const blotterD = L.deskD * 0.56;
    const blotterZ = hasGuildHutch ? 0.11 * S : 0.04 * S;
    const leatherPad = markNamedPart(makeMesh('desk_leather_blotter', makeRoundedBox(blotterW, 0.010 * S, blotterD, 0.004 * S, 1, 2.6), matLeather));
    leatherPad.position.set(0, L.deskH + 0.005 * S, blotterZ);
    animGroup.add(leatherPad);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`desk_corner_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.topThick + 0.008 * S, 0.068 * S, 0.010 * S, 2, 2.5)), matBrass);
            brk.position.set(sx * (L.deskW * 0.5 - 0.026 * S), topY, sz * (L.deskD * 0.5 - 0.026 * S));
            const padGuard = makeMesh(`blotter_corner_${tag}`, makeRoundedBox(0.032 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5), matBrass);
            padGuard.position.set(sx * (blotterW * 0.5 - 0.012 * S), L.deskH + 0.006 * S, blotterZ + sz * (blotterD * 0.5 - 0.012 * S));
            animGroup.add(brk, padGuard);
        }
    }

    // 2. Dual Oak Pedestals (Left Recessed Cubby + Right Drawer Tower), Sculpted Plinths & Turned Bun Feet
    const pedBaseY = L.footH + L.plinthH;
    const pedCenterY = pedBaseY + L.pedH * 0.5;
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.042 * S, 0.026 * S], [0.038 * S, 0.052 * S], [0.028 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    const footCapGeo = makeLatheProfile([
        [0, 0], [0.029 * S, 0], [0.034 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedCenterX;
        const plinth = markNamedPart(makeMesh(`pedestal_plinth_${tag}`, makeRoundedBox(L.pedW + 0.032 * S, L.plinthH, L.pedD + 0.032 * S, 0.012 * S, 2, 2.5), matOakDark));
        plinth.position.set(px, L.footH + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        for (const fx of [-1, 1]) {
            for (const fz of [-1, 1]) {
                const footX = px + fx * (L.pedW * 0.5 - 0.042 * S);
                const footZ = fz * (L.pedD * 0.5 - 0.048 * S);
                const foot = makeMesh(`desk_foot_${tag}_${fx > 0 ? 'i' : 'o'}_${fz > 0 ? 'f' : 'b'}`, footGeo, matOakDark);
                foot.position.set(footX, 0, footZ);
                const cap = makeMesh(`desk_foot_cap_${tag}_${fx > 0 ? 'i' : 'o'}_${fz > 0 ? 'f' : 'b'}`, footCapGeo, matBrass);
                cap.position.set(footX, 0, footZ);
                animGroup.add(foot, cap);
            }
        }

        const sidePanel = makeMesh(`pedestal_side_panel_${tag}`, makeRecessedPanel(0.036 * S, L.pedH - 0.04 * S, L.pedD - 0.06 * S, 0.042 * S, 0.018 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matOakDark);
        sidePanel.position.set(px + sgn * (L.pedW * 0.5 - 0.004 * S), pedCenterY, 0);
        animGroup.add(sidePanel);

        const cornerPostGeo = makeRoundedBox(0.042 * S, L.pedH + 0.018 * S, 0.042 * S, 0.010 * S, 1, 2.5);
        for (const cz of [-1, 1]) {
            const pilaster = makeMesh(`pedestal_pilaster_${tag}_${cz > 0 ? 'f' : 'b'}`, cornerPostGeo, matOakDark);
            pilaster.position.set(px + sgn * (L.pedW * 0.5 - 0.018 * S), pedCenterY, cz * (L.pedD * 0.5 - 0.018 * S));
            animGroup.add(pilaster);
        }
        cornerPostGeo.dispose();
    }
    footGeo.dispose(); footCapGeo.dispose();

    // Left Pedestal (+X): Recessed Openable Cubby + Interior Shelf & Books
    const pedLBody = markNamedPart(makeMesh('pedestal_left_cubby', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.038 * S, L.pedD * 0.72, 0.008 * S, { upAxis: '+z' }), matOak));
    pedLBody.position.set(L.pedCenterX, pedCenterY, 0);
    const cubbyShelf = makeMesh('cubby_inner_shelf', makeRoundedBox(L.pedW - 0.08 * S, 0.022 * S, L.pedD * 0.64, 0.005 * S, 1, 2.5), matOakDark);
    cubbyShelf.position.set(L.pedCenterX, pedCenterY - 0.02 * S, -0.02 * S);
    const innerTomeA = makeMesh('cubby_tome_a', makeRoundedBox(0.18 * S, 0.042 * S, 0.24 * S, 0.006 * S, 1, 2.4), matLeather);
    innerTomeA.position.set(L.pedCenterX - 0.03 * S, pedCenterY + 0.012 * S, 0.01 * S);
    innerTomeA.rotation.y = 0.08;
    const innerTomeB = makeMesh('cubby_tome_b', makeRoundedBox(0.16 * S, 0.036 * S, 0.22 * S, 0.006 * S, 1, 2.4), matWax);
    innerTomeB.position.set(L.pedCenterX - 0.02 * S, pedCenterY + 0.050 * S, 0.02 * S);
    innerTomeB.rotation.y = -0.11;
    animGroup.add(pedLBody, cubbyShelf, innerTomeA, innerTomeB);

    // Left Pedestal Hinged Door (hinged at outer +X rim, swings outward toward +Z via +Y rotation)
    const doorW = L.pedW - 0.056 * S;
    const doorH = L.pedH - 0.056 * S;
    const doorThick = 0.024 * S;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.pedCenterX + doorW * 0.5, pedCenterY, L.pedD * 0.5 + 0.008 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * (Math.PI * 0.46), 0] });
    const doorLPanel = markNamedPart(makeMesh('pedestal_door_l', makeRecessedPanel(doorW, doorH, doorThick, 0.042 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matOak));
    doorLPanel.position.set(-doorW * 0.5, 0, doorThick * 0.5);
    const doorLHandle = makeMesh('door_l_ring_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.5)), matBrass);
    doorLHandle.position.set(-doorW + 0.055 * S, 0.02 * S, doorThick + 0.014 * S);
    const doorHingeTop = makeMesh('door_l_hinge_top', makeRoundedBox(0.036 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.5), matIron);
    doorHingeTop.position.set(-0.018 * S, doorH * 0.34, doorThick + 0.006 * S);
    const doorHingeBot = makeMesh('door_l_hinge_bot', makeRoundedBox(0.036 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.5), matIron);
    doorHingeBot.position.set(-0.018 * S, -doorH * 0.34, doorThick + 0.006 * S);
    doorLOff.add(doorLPanel, doorLHandle, doorHingeTop, doorHingeBot);

    // Right Pedestal (-X): Solid Drawer Cabinet Housing with Upper Recessed Drawer Bay & Lower Carved Drawers
    const pedRBody = markNamedPart(makeMesh('pedestal_right_body', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.036 * S, L.pedD * 0.72, 0.008 * S, { upAxis: '+z' }), matOak));
    pedRBody.position.set(-L.pedCenterX, pedCenterY, 0);
    animGroup.add(pedRBody);

    const rDrawerTopY = pedCenterY + L.pedH * 0.30;
    const drawerRPivot = markNamedPart(mountPivotAtLocal('drawer_r_pivot', animGroup, [-L.pedCenterX, rDrawerTopY, L.pedD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerROff = makeOffsetGroup(drawerRPivot, 'drawer_r_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerRBox = markNamedPart(makeMesh('desk_drawer_r_box', makeRecessedPanel(L.sideDrawerW, L.sideDrawerH, L.sideDrawerD, 0.020 * S, L.sideDrawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matOakDark));
    drawerRBox.position.set(0, 0, -L.sideDrawerD * 0.5);
    const drawerRFront = makeMesh('desk_drawer_r_front', bakeConvexEdgeHighlight(makeRoundedBox(L.sideDrawerW + 0.022 * S, L.sideDrawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matOak);
    drawerRFront.position.set(0, 0, 0.012 * S);
    const drawerRPull = makeMesh('desk_drawer_r_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.5)), matBrass);
    drawerRPull.position.set(0, 0, 0.030 * S);
    const rCoinStack = makeMesh('drawer_r_seal_case', makeRoundedBox(0.11 * S, 0.034 * S, 0.14 * S, 0.006 * S, 1, 2.5), matLeather);
    rCoinStack.position.set(-0.04 * S, -L.sideDrawerH * 0.24, -L.sideDrawerD * 0.38);
    drawerROff.add(drawerRBox, drawerRFront, drawerRPull, rCoinStack);

    // Two Lower Decorative Carved Drawer Fronts on Right Pedestal (Flush-Stepped)
    for (let i = 0; i < 2; i++) {
        const dy = pedCenterY - 0.015 * S - i * (L.sideDrawerH + 0.028 * S);
        const fFace = makeMesh(`pedestal_r_drawer_face_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideDrawerW + 0.022 * S, L.sideDrawerH + 0.008 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matOak);
        fFace.position.set(-L.pedCenterX, dy, L.pedD * 0.5 + 0.012 * S);
        const fPull = makeMesh(`pedestal_r_drawer_pull_${i + 1}`, makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.5), matBrass);
        fPull.position.set(-L.pedCenterX, dy, L.pedD * 0.5 + 0.030 * S);
        animGroup.add(fFace, fPull);
    }

    // 3. Central Apron, Knee-Well Arch Rail & Articulated Center Ledger Drawer
    const apronY = L.deskH - L.topThick - L.trimThick - L.apronH * 0.5 + 0.012 * S;
    const apronRail = makeMesh('desk_center_apron_frame', makeRoundedBox(L.kneeW + 0.08 * S, L.apronH, L.pedD - 0.08 * S, 0.010 * S, 1, 2.5), matOakDark);
    apronRail.position.set(0, apronY, -0.02 * S);
    animGroup.add(apronRail);

    const drawerCenterPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, apronY, L.pedD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerCenterOff = makeOffsetGroup(drawerCenterPivot, 'drawer_center_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerCBox = markNamedPart(makeMesh('desk_drawer_center_box', makeRecessedPanel(L.centerDrawerW, L.centerDrawerH, L.centerDrawerD, 0.020 * S, L.centerDrawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matOakDark));
    drawerCBox.position.set(0, 0, -L.centerDrawerD * 0.5);
    const drawerCFront = makeMesh('desk_drawer_center_front', bakeConvexEdgeHighlight(makeRoundedBox(L.centerDrawerW + 0.020 * S, L.centerDrawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matOak);
    drawerCFront.position.set(0, 0, 0.010 * S);
    const drawerCLock = makeMesh('desk_drawer_center_escutcheon', makeRoundedBox(0.056 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    drawerCLock.position.set(0, 0, 0.024 * S);
    const scrollInDrawerGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.24 * S], [0, 0.24 * S]], 10);
    const scrollInDrawer = makeMesh('drawer_center_scroll', scrollInDrawerGeo, matParchment);
    scrollInDrawer.rotation.z = Math.PI * 0.5;
    scrollInDrawer.position.set(0.12 * S, -0.012 * S, -L.centerDrawerD * 0.36);
    drawerCenterOff.add(drawerCBox, drawerCFront, drawerCLock, scrollInDrawer);
    scrollInDrawerGeo.dispose();

    // 4. Visitor-Facing Rear Wainscoting Modesty Panel & Brass Guild Crest Plaque (BACK 3/4 Polish)
    const rearPanelW = L.deskW - 0.14 * S;
    const rearPanelH = L.pedH + 0.018 * S;
    const rearModesty = markNamedPart(makeMesh('desk_rear_wainscot', makeRecessedPanel(rearPanelW, rearPanelH, 0.042 * S, 0.052 * S, 0.020 * S, 0.007 * S, { upAxis: '-z' }), matOak));
    rearModesty.position.set(0, pedCenterY, -L.pedD * 0.5 + 0.018 * S);
    animGroup.add(rearModesty);

    for (const mx of [-rearPanelW * 0.20, rearPanelW * 0.20]) {
        const mullion = makeMesh(`rear_wainscot_stiles_${mx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, rearPanelH - 0.04 * S, 0.022 * S, 0.006 * S, 1, 2.5), matOakDark);
        mullion.position.set(mx, pedCenterY, -L.pedD * 0.5 - 0.004 * S);
        animGroup.add(mullion);
    }

    const rearPlaque = markNamedPart(makeMesh('desk_rear_guild_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.19 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(rearPlaque, rearModesty, '-z', -0.004 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('decal_rear_guild_crest', rearPlaque, decalCrest, [0.33 * S, 0.155 * S], { face: '-z', surfaceOffset: 0.0045 });

    // Rear lower stretcher rail connecting left & right plinths for structural continuity
    makeStrutBetween('desk_rear_stretcher', [-L.pedCenterX, L.footH + L.plinthH * 0.5, -L.pedD * 0.5 + 0.06 * S], [L.pedCenterX, L.footH + L.plinthH * 0.5, -L.pedD * 0.5 + 0.06 * S], 0.020 * S, matOakDark, { parent: animGroup, embed: 0.02 * S });

    // 5. Desktop Storytelling Props (Open Guild Ledger, Brass Inkwell & Feather Quill, Wax-Sealed Scrolls)
    const ledgerX = -L.deskW * 0.06;
    const ledgerZ = blotterZ - 0.02 * S;
    const ledgerCover = markNamedPart(makeMesh('guild_ledger_cover', makeRoundedBox(0.36 * S, 0.014 * S, 0.26 * S, 0.005 * S, 1, 2.5), matOakDark));
    ledgerCover.position.set(ledgerX, L.deskH + 0.017 * S, ledgerZ);
    ledgerCover.rotation.y = 0.06;
    const ledgerPages = makeMesh('guild_ledger_pages', makeRoundedBox(0.33 * S, 0.016 * S, 0.235 * S, 0.004 * S, 1, 2.5), matParchment);
    ledgerPages.position.set(ledgerX, L.deskH + 0.028 * S, ledgerZ);
    ledgerPages.rotation.y = 0.06;
    animGroup.add(ledgerCover, ledgerPages);
    mountSurfaceDecal('decal_ledger_spread', ledgerPages, decalLedger, [0.30 * S, 0.21 * S], { face: '+y', surfaceOffset: 0.0045 });

    // Brass Inkwell + Sculpted Quill Feather
    const inkX = L.deskW * 0.22;
    const inkZ = blotterZ + 0.04 * S;
    const inkGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.046 * S], [0.018 * S, 0.056 * S], [0.022 * S, 0.064 * S], [0, 0.064 * S]
    ], 12);
    const inkwell = markNamedPart(makeMesh('desk_brass_inkwell', inkGeo, matBrass));
    inkwell.position.set(inkX, L.deskH, inkZ);
    const quillShaft = makeMesh('desk_quill_shaft', makeTaperedTube([[0, 0, 0], [0.03 * S, 0.11 * S, -0.02 * S], [0.07 * S, 0.21 * S, -0.05 * S]], [0.003 * S, 0.0045 * S, 0.002 * S], 8, 6), matParchment);
    quillShaft.position.set(inkX, L.deskH + 0.048 * S, inkZ);
    const quillVane = makeMesh('desk_quill_vane', makeFeatherGeo(0.15 * S, 0.042 * S, 0.006 * S, { side: 'l', droop: 0.018 * S, style: 'avian_organic' }), matWax);
    quillVane.position.set(inkX + 0.028 * S, L.deskH + 0.145 * S, inkZ - 0.018 * S);
    quillVane.rotation.set(-1.12, 0.35, -0.32);
    animGroup.add(inkwell, quillShaft, quillVane);
    inkGeo.dispose();

    // Wax-Sealed Scroll Stack on Right Wing
    const scrollStackX = -L.deskW * 0.34;
    const scrollStackZ = blotterZ + 0.06 * S;
    const scrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.25 * S], [0, 0.25 * S]], 10);
    const ribbonGeo = makeLatheProfile([[0, 0], [0.0245 * S, 0], [0.0245 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (let s = 0; s < 2; s++) {
        const sc = makeMesh(`desk_scroll_${s + 1}`, scrollGeo, matParchment);
        sc.rotation.set(0, 0.18 + (rand() - 0.5) * 0.08, Math.PI * 0.5);
        sc.position.set(scrollStackX + 0.12 * S, L.deskH + 0.022 * S, scrollStackZ + s * 0.052 * S);
        const rb = makeMesh(`desk_scroll_band_${s + 1}`, ribbonGeo, matWax);
        rb.rotation.copy(sc.rotation);
        rb.position.set(scrollStackX + 0.01 * S, L.deskH + 0.022 * S, scrollStackZ + s * 0.052 * S);
        animGroup.add(sc, rb);
    }
    scrollGeo.dispose(); ribbonGeo.dispose();

    // 6. Optional Raised Guild Scroll Hutch & Brass Guild Lantern (Structure Knob)
    let hutchBody = null;
    if (hasGuildHutch) {
        const hutchZ = -L.deskD * 0.5 + L.hutchD * 0.5 + 0.035 * S;
        const hutchY = L.deskH + L.hutchH * 0.5;
        hutchBody = markNamedPart(makeMesh('desk_guild_hutch', makeRecessedPanel(L.hutchW, L.hutchH, L.hutchD, 0.028 * S, L.hutchD * 0.78, 0.008 * S, { upAxis: '+z' }), matOak));
        hutchBody.position.set(0, hutchY, hutchZ);
        const hutchCrown = makeMesh('desk_hutch_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW + 0.048 * S, 0.034 * S, L.hutchD + 0.040 * S, 0.010 * S, 2, 2.5)), matOakDark);
        hutchCrown.position.set(0, L.deskH + L.hutchH + 0.014 * S, hutchZ);
        animGroup.add(hutchBody, hutchCrown);

        // Pigeonhole dividers inside hutch
        const bayCount = 4;
        const innerW = L.hutchW - 0.06 * S;
        for (let b = 1; b < bayCount; b++) {
            const dx = -innerW * 0.5 + (innerW / bayCount) * b;
            const div = makeMesh(`hutch_divider_${b}`, makeRoundedBox(0.018 * S, L.hutchH - 0.04 * S, L.hutchD * 0.72, 0.004 * S, 1, 2.5), matOakDark);
            div.position.set(dx, hutchY, hutchZ + 0.01 * S);
            animGroup.add(div);
        }

        // Arched Guild Pediment Crest atop Hutch
        const pedPts = [[-0.18 * S, 0], [-0.14 * S, 0.065 * S], [0, 0.11 * S], [0.14 * S, 0.065 * S], [0.18 * S, 0]];
        const pediment = markNamedPart(makeMesh('hutch_crest_pediment', makeBeveledExtrude(pedPts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S }), matOakDark));
        pediment.position.set(0, L.deskH + L.hutchH + 0.028 * S, hutchZ);
        const crestMedallion = makeMesh('hutch_crest_medallion', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.014 * S], [0, 0.014 * S]], 12), matBrass);
        crestMedallion.rotation.x = Math.PI * 0.5;
        crestMedallion.position.set(0, L.deskH + L.hutchH + 0.076 * S, hutchZ + 0.018 * S);
        animGroup.add(pediment, crestMedallion);

        // Brass Guild Lantern perched on Left Hutch Corner (Localized Emissive Core)
        const lanX = L.hutchW * 0.36;
        const lanY = L.deskH + L.hutchH + 0.030 * S;
        const lanBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.024 * S], [0.044 * S, 0.038 * S], [0, 0.038 * S]], 12);
        const lanBase = markNamedPart(makeMesh('guild_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, lanY, hutchZ);
        const lanGlassGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, 0.075 * S], [0.040 * S, 0.145 * S], [0, 0.145 * S]], 12);
        const lanGlass = makeMesh('guild_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY + 0.034 * S, hutchZ);
        const lanFlameGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.016 * S], [0.020 * S, 0.042 * S], [0.008 * S, 0.072 * S], [0, 0.082 * S]], 10);
        const lanFlame = markNamedPart(makeMesh('guild_lantern_core', lanFlameGeo, matGlow, false));
        lanFlame.position.set(lanX, lanY + 0.052 * S, hutchZ);
        const lanCapGeo = makeLatheProfile([[0, 0], [0.066 * S, 0], [0.052 * S, 0.032 * S], [0.022 * S, 0.058 * S], [0, 0.072 * S]], 12);
        const lanCap = makeMesh('guild_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, lanY + 0.175 * S, hutchZ);
        animGroup.add(lanBase, lanGlass, lanFlame, lanCap);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = lanX + Math.cos(ang) * 0.049 * S;
            const pz = hutchZ + Math.sin(ang) * 0.049 * S;
            makeStrutBetween(`lantern_rib_${k + 1}`, [px, lanY + 0.028 * S, pz], [px, lanY + 0.180 * S, pz], 0.0055 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        }
        lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanFlameGeo.dispose(); lanCapGeo.dispose();
    }

    // 7. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, blotterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerCenterOff, [0, -0.01 * S, -L.centerDrawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [L.pedCenterX, pedCenterY - 0.14 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_2', drawerROff, [0, -0.02 * S, -L.sideDrawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([topMesh, subMolding], { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedLBody, { name: 'col_pedestal_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedRBody, { name: 'col_pedestal_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hutchBody) addAutoCollider(hutchBody, { name: 'col_desk_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}