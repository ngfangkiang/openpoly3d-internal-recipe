// Asset: post_apocalyptic_salvage_table | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide salvage drawer)
// Hero Massing: Reclaimed multi-plank tabletop, steel angle frame, pipe legs, vise & caged work-lamp.

export const meta = {
    id: 'post_apocalyptic_salvage_table',
    name: 'Post-Apocalyptic Salvage Table',
    pack: 'post_apocalyptic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'crafting_bench'],
    sceneTags: ['post_apocalyptic', 'table', 'salvage', 'wasteland', 'workbench', 'furniture', 'scrap', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_scrap', options: ['rust_scrap', 'bunker_olive', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.18, max: 1.78, step: 0.10 },
        hasWorkRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rust Scrap Workbench', values: { colorway: 'rust_scrap', accentColor: '', widthSpan: 1.48, hasWorkRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bunker Table', values: { colorway: 'bunker_olive', accentColor: '', widthSpan: 1.18, hasWorkRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Hazard Salvage Rig', values: { colorway: 'hazard_yellow', accentColor: '', widthSpan: 1.78, hasWorkRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Outpost Bench', values: { colorway: 'rust_scrap', accentColor: '#FF9E2C', widthSpan: 1.58, hasWorkRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Outpost Table', values: { colorway: 'bunker_olive', accentColor: '#00E5FF', widthSpan: 1.48, hasWorkRig: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wasteland_scrap_chair', 'salvage_tool_locker', 'bunker_generator_unit', 'rust_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_scrap', 'bunker_olive', 'hazard_yellow'], 'rust_scrap');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.18, 1.78, 1.48);
    const hasWorkRig = options.hasWorkRig !== undefined ? Boolean(options.hasWorkRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasWorkRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_scrap: {
            wood: '#7E5A3C', woodAlt: '#68482E', steel: '#6D4334',
            hardware: '#464D57', paint: '#C46835', rubber: '#33373D', glow: '#FF9E2C'
        },
        bunker_olive: {
            wood: '#75634B', woodAlt: '#5D4E3B', steel: '#4D5844',
            hardware: '#3E454E', paint: '#7F8C58', rubber: '#2E3336', glow: '#78FFB8'
        },
        hazard_yellow: {
            wood: '#88653F', woodAlt: '#6C4D2D', steel: '#484D56',
            hardware: '#505862', paint: '#D6A134', rubber: '#2D3036', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_scrap;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.76 * S,
        deskD: 0.74 * S,
        topThick: 0.056 * S,
        frameLip: 0.032 * S,
        apronH: 0.145 * S,
        legH: 0.704 * S,
        legInsetX: 0.085 * S,
        legInsetZ: 0.085 * S,
        stretcherY: 0.18 * S,
        drawerW: 0.44 * S,
        drawerH: 0.12 * S,
        drawerD: 0.56 * S,
        drawerStroke: 0.32 * S,
        rPipe: 0.024 * S,
        rBolt: 0.011 * S,
        rBulb: 0.028 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_salvage_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodAlt = makeMat('mat_salvage_wood_alt', 'wood_natural', {
        color: pal.woodAlt, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_salvage_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_salvage_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPaint = makeMat('mat_salvage_paint', 'secondary_trim', {
        color: pal.paint, roughness: 0.62, metalness: 0.16, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_salvage_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_salvage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const patchDecalMat = makeCanvasDecal('decal_sector_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.paint;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#24272C';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0); ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - h + 20, h); ctx.lineTo(i - h, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#EAE2CF';
        ctx.fillRect(28, 56, w - 56, h - 112);
        ctx.strokeStyle = '#24272C';
        ctx.lineWidth = 8;
        ctx.strokeRect(36, 64, w - 72, h - 128);
        ctx.fillStyle = '#24272C';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-07', w * 0.5, h * 0.5, w - 96);
    }, { size: 256, roughness: 0.68, metalness: 0.08 });

    const drawerDecalMat = makeCanvasDecal('decal_drawer_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2E7CC';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#F2E7CC';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMMO-04', w * 0.5, h * 0.5, w - 44);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

    const dialDecalMat = makeCanvasDecal('decal_radio_dial', (ctx, w, h) => {
        ctx.fillStyle = '#1E2428';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8DFC8';
        ctx.lineWidth = 4;
        for (let i = 0; i < 9; i++) {
            const a = (-140 + i * 35) * Math.PI / 180;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF5A36';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.68, h * 0.30);
        ctx.stroke();
        ctx.fillStyle = '#E8DFC8';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('kHz', w * 0.5, h * 0.76, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_scrap;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_salvage_wood) matByName.mat_salvage_wood.color.set(p.wood);
        if (matByName.mat_salvage_wood_alt) matByName.mat_salvage_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_salvage_steel) matByName.mat_salvage_steel.color.set(p.steel);
        if (matByName.mat_salvage_hardware) matByName.mat_salvage_hardware.color.set(p.hardware);
        if (matByName.mat_salvage_paint) matByName.mat_salvage_paint.color.set(p.paint);
        if (matByName.mat_salvage_rubber) matByName.mat_salvage_rubber.color.set(p.rubber);
        if (matByName.mat_salvage_glow) {
            matByName.mat_salvage_glow.color.set(g);
            setDayEmissive(matByName.mat_salvage_glow, g, 0.22);
            setNightEmissive(matByName.mat_salvage_glow, g, 1.55);
        }
    });

    // 1. Primary Tabletop: Steel Angle Perimeter + 4 Reclaimed Planks + Riveted Road-Sign Patch
    const topY = L.deskH - L.topThick * 0.5;
    const innerW = L.deskW - L.frameLip * 2;
    const innerD = L.deskD - L.frameLip * 2;

    const railFront = markNamedPart(makeMesh('table_frame_front', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick + 0.008 * S, L.frameLip, 0.008 * S, 2, smooth)), matSteel));
    railFront.position.set(0, topY, L.deskD * 0.5 - L.frameLip * 0.5);
    const railBack = makeMesh('table_frame_back', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick + 0.008 * S, L.frameLip, 0.008 * S, 2, smooth)), matSteel);
    railBack.position.set(0, topY, -L.deskD * 0.5 + L.frameLip * 0.5);
    const railLeft = makeMesh('table_frame_left', bakeConvexEdgeHighlight(makeRoundedBox(L.frameLip, L.topThick + 0.008 * S, innerD + 0.012 * S, 0.008 * S, 2, smooth)), matSteel);
    railLeft.position.set(L.deskW * 0.5 - L.frameLip * 0.5, topY, 0);
    const railRight = makeMesh('table_frame_right', bakeConvexEdgeHighlight(makeRoundedBox(L.frameLip, L.topThick + 0.008 * S, innerD + 0.012 * S, 0.008 * S, 2, smooth)), matSteel);
    railRight.position.set(-L.deskW * 0.5 + L.frameLip * 0.5, topY, 0);
    animGroup.add(railFront, railBack, railLeft, railRight);

    const plankCount = 4;
    const plankD = (innerD - 0.018 * S) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const pz = -innerD * 0.5 + plankD * (i + 0.5) + 0.009 * S;
        const microY = (rand() - 0.5) * 0.004 * S;
        const plank = markNamedPart(makeMesh(
            `table_plank_${i}`,
            makeRoundedBox(innerW + 0.012 * S, L.topThick - 0.004 * S, plankD - 0.005 * S, 0.008 * S, 2, 2.35),
            i % 2 === 0 ? matWood : matWoodAlt
        ));
        plank.position.set(0, topY + microY, pz);
        plank.rotation.set((rand() - 0.5) * 0.014, 0, (rand() - 0.5) * 0.008);
        animGroup.add(plank);
    }

    const patchPlate = markNamedPart(makeMesh(
        'table_scrap_patch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.012 * S, 0.24 * S, 0.004 * S, 2, 2.5)),
        matPaint
    ));
    patchPlate.position.set(L.deskW * 0.25, L.deskH + 0.003 * S, 0.08 * S);
    patchPlate.rotation.y = -0.14;
    animGroup.add(patchPlate);
    mountSurfaceDecal('decal_patch_sign', patchPlate, patchDecalMat, [0.27 * S, 0.19 * S], { face: '+y', surfaceOffset: 0.0045 });

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.72, 0.013 * S], [0, 0.013 * S]], 6);
    for (const bx of [-0.125 * S, 0.125 * S]) {
        for (const bz of [-0.085 * S, 0.085 * S]) {
            const bolt = makeMesh(`patch_bolt_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(bx, 0.005 * S, bz);
            patchPlate.add(bolt);
        }
    }

    const workMat = markNamedPart(makeMesh(
        'table_rubber_mat',
        makeRoundedBox(L.deskW * 0.44, 0.010 * S, L.deskD * 0.54, 0.004 * S, 1, 2.55),
        matRubber
    ));
    workMat.position.set(-L.deskW * 0.10, L.deskH + 0.002 * S, 0.03 * S);
    animGroup.add(workMat);

    // 2. Structural Apron, Rear Recessed Panel, Cable Tray, Corner Gussets & Pipe Legs
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.deskW - 0.14 * S, L.apronH + 0.06 * S, 0.044 * S, 0.026 * S, 0.020 * S, 0.006 * S),
        matSteel
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY - 0.03 * S, -L.deskD * 0.5 + 0.07 * S);
    const cableTray = markNamedPart(makeMesh(
        'table_rear_cable_tray',
        makeRecessedPanel(L.deskW * 0.52, 0.082 * S, 0.092 * S, 0.014 * S, 0.064 * S, 0.005 * S, { upAxis: '+y' }),
        matHardware
    ));
    cableTray.position.set(0, apronY - 0.065 * S, -L.deskD * 0.5 + 0.125 * S);
    animGroup.add(apronBack, cableTray);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `table_apron_side_${tag}`,
            makeRoundedBox(0.038 * S, L.apronH, L.deskD - 0.16 * S, 0.007 * S, 1, 2.55),
            matSteel
        );
        sideApron.position.set(sgn * (L.deskW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(sideApron);
    }

    const legGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.040 * S, 0.018 * S], [L.rPipe, 0.026 * S],
        [L.rPipe, 0.28 * S], [0.032 * S, 0.29 * S], [0.032 * S, 0.345 * S],
        [L.rPipe, 0.355 * S], [L.rPipe, L.legH - 0.024 * S],
        [0.038 * S, L.legH - 0.012 * S], [0.038 * S, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 10);

    const legX = L.deskW * 0.5 - L.legInsetX;
    const legZ = L.deskD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matHardware));
            leg.position.set(sx * legX, 0, sz * legZ);
            const gusset = makeMesh(
                `table_gusset_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.068 * S, 0.008 * S, 1, 2.5)),
                matSteel
            );
            gusset.position.set(sx * (legX - 0.012 * S), L.legH - 0.044 * S, sz * (legZ - 0.012 * S));
            animGroup.add(leg, gusset);
        }
        makeStrutBetween(
            `table_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.stretcherY, -legZ],
            [sx * legX, L.stretcherY, legZ],
            0.018 * S, matHardware, { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween('table_stretcher_back', [-legX, L.stretcherY, -legZ], [legX, L.stretcherY, -legZ], 0.018 * S, matHardware, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('table_rear_xbrace_a', [-legX, L.stretcherY + 0.02 * S, -legZ], [legX, L.legH - 0.08 * S, -legZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('table_rear_xbrace_b', [legX, L.stretcherY + 0.02 * S, -legZ], [-legX, L.legH - 0.08 * S, -legZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.016 * S });
    legGeo.dispose();

    // Lower Slatted Salvage Shelf on Left Bay (leaves right knee-space open)
    const shelfW = L.deskW * 0.42;
    const shelfCenterX = -legX + shelfW * 0.5 + 0.02 * S;
    makeStrutBetween('table_shelf_beam_f', [-legX, L.stretcherY, legZ * 0.62], [shelfCenterX + shelfW * 0.5, L.stretcherY, legZ * 0.62], 0.015 * S, matHardware, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('table_shelf_beam_m', [shelfCenterX + shelfW * 0.5, L.stretcherY, -legZ], [shelfCenterX + shelfW * 0.5, L.stretcherY, legZ * 0.62], 0.015 * S, matHardware, { parent: animGroup, embed: 0.016 * S });
    for (let s = 0; s < 3; s++) {
        const sz = -legZ * 0.68 + s * (legZ * 0.56);
        const slat = makeMesh(
            `table_lower_slat_${s}`,
            makeRoundedBox(shelfW, 0.024 * S, 0.125 * S, 0.005 * S, 1, 2.4),
            s === 1 ? matWoodAlt : matWood
        );
        slat.position.set(shelfCenterX, L.stretcherY + 0.020 * S, sz);
        animGroup.add(slat);
    }

    // Side Welded Tool Rail & Hanging Wrench (Right Side)
    makeStrutBetween('table_tool_rail', [legX + 0.042 * S, apronY, -0.18 * S], [legX + 0.042 * S, apronY, 0.18 * S], 0.009 * S, matHardware, { parent: animGroup });
    makeStrutBetween('table_tool_rail_b1', [legX, apronY, -0.16 * S], [legX + 0.042 * S, apronY, -0.16 * S], 0.008 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('table_tool_rail_b2', [legX, apronY, 0.16 * S], [legX + 0.042 * S, apronY, 0.16 * S], 0.008 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
    const wrenchShaft = makeMesh('table_hanging_wrench', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.19 * S, 0.026 * S, 0.004 * S, 1, 2.5)), matHardware);
    wrenchShaft.position.set(legX + 0.046 * S, apronY - 0.08 * S, 0.04 * S);
    wrenchShaft.rotation.x = 0.08;
    animGroup.add(wrenchShaft);

    // 3. Articulated Salvaged Ammo-Crate Drawer (prismatic_slide)
    const drawerX = L.deskW * 0.5 - L.drawerW * 0.5 - 0.12 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, apronY - 0.005 * S, L.deskD * 0.5 - 0.058 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.007 * S, 2, smooth)),
        matPaint
    ));
    drawerFront.position.set(0, 0, 0.010 * S);
    mountSurfaceDecal('decal_drawer_label', drawerFront, drawerDecalMat, [0.16 * S, 0.075 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.09 * S, 0] });

    const pullBar = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.026 * S, 0.005 * S, 1, 2.55)), matHardware);
    pullBar.position.set(0.11 * S, 0, 0.030 * S);
    const hasp = makeMesh('table_drawer_hasp', makeRoundedBox(0.028 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5), matHardware);
    hasp.position.set(0, 0.032 * S, 0.026 * S);

    // Seated salvage contents inside drawer cavity
    const tinGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.068 * S], [0, 0.068 * S]], 10);
    const drawerTin = makeMesh('drawer_salvage_tin', tinGeo, matHardware);
    drawerTin.position.set(-0.09 * S, -L.drawerH * 0.34, -0.18 * S);
    const drawerToolRoll = makeMesh('drawer_tool_roll', makeRoundedBox(0.15 * S, 0.042 * S, 0.072 * S, 0.016 * S, 2, 2.3), matRubber);
    drawerToolRoll.position.set(0.07 * S, -L.drawerH * 0.24, -0.22 * S);
    drawerToolRoll.rotation.y = 0.18;
    drawerOff.add(drawerBox, drawerFront, pullBar, hasp, drawerTin, drawerToolRoll);
    tinGeo.dispose();

    // 4. Optional Salvage Work Rig: Pipe Caged Lamp + Clamped Bench Vise + Field Radio
    if (hasWorkRig) {
        // 4A. Salvaged Pipe Caged Work-Lamp (Back-Left)
        const lx = -L.deskW * 0.37, lz = -L.deskD * 0.27;
        const lampBase = markNamedPart(makeMesh('salvage_lamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.030 * S, 0.15 * S, 0.009 * S, 2, smooth)), matSteel));
        lampBase.position.set(lx, L.deskH + 0.012 * S, lz);
        animGroup.add(lampBase);
        makeStrutBetween('salvage_lamp_pipe_low', [lx, L.deskH + 0.022 * S, lz], [lx - 0.045 * S, L.deskH + 0.25 * S, lz - 0.035 * S], 0.012 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
        const elbow = makeMesh('salvage_lamp_elbow', new THREE.SphereGeometry(0.021 * S, 8, 6), matPaint);
        elbow.position.set(lx - 0.045 * S, L.deskH + 0.25 * S, lz - 0.035 * S);
        animGroup.add(elbow);
        makeStrutBetween('salvage_lamp_pipe_up', [lx - 0.045 * S, L.deskH + 0.25 * S, lz - 0.035 * S], [lx + 0.095 * S, L.deskH + 0.37 * S, lz + 0.085 * S], 0.011 * S, matHardware, { parent: animGroup, embed: 0.012 * S });

        const shadeGeo = makeLatheProfile([
            [0, 0.096 * S], [0.032 * S, 0.096 * S], [0.046 * S, 0.068 * S],
            [0.092 * S, 0.008 * S], [0.088 * S, 0], [0.078 * S, 0],
            [0.038 * S, 0.060 * S], [0.022 * S, 0.084 * S], [0, 0.084 * S]
        ], 12);
        const shade = markNamedPart(makeMesh('salvage_lamp_shade', shadeGeo, matSteel));
        shade.position.set(lx + 0.105 * S, L.deskH + 0.30 * S, lz + 0.095 * S);
        shade.rotation.set(0.30, 0, -0.26);
        const bulb = makeMesh('salvage_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        bulb.position.set(lx + 0.112 * S, L.deskH + 0.315 * S, lz + 0.102 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();

        // 4B. Heavy Clamped Bench Vise (Front-Left Corner)
        const vx = -L.deskW * 0.38, vz = L.deskD * 0.36;
        const viseBody = markNamedPart(makeMesh('salvage_vise_body', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.16 * S, 0.012 * S, 2, smooth)), matPaint));
        viseBody.position.set(vx, L.deskH + 0.048 * S, vz);
        const viseJaw = makeMesh('salvage_vise_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.068 * S, 0.042 * S, 0.008 * S, 2, 2.5)), matHardware);
        viseJaw.position.set(vx, L.deskH + 0.072 * S, vz + 0.088 * S);
        animGroup.add(viseBody, viseJaw);
        makeStrutBetween('salvage_vise_screw', [vx, L.deskH + 0.048 * S, vz + 0.04 * S], [vx, L.deskH + 0.048 * S, vz + 0.148 * S], 0.013 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('salvage_vise_handle', [vx - 0.078 * S, L.deskH + 0.048 * S, vz + 0.142 * S], [vx + 0.078 * S, L.deskH + 0.048 * S, vz + 0.142 * S], 0.008 * S, matHardware, { parent: animGroup });

        // 4C. Salvaged Field Radio / Meter Box (Back-Right)
        const rx = L.deskW * 0.34, rz = -L.deskD * 0.26;
        const radioBody = markNamedPart(makeMesh('salvage_radio_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.135 * S, 0.14 * S, 0.012 * S, 2, smooth)), matSteel));
        radioBody.position.set(rx, L.deskH + 0.064 * S, rz);
        radioBody.rotation.y = -0.26;
        animGroup.add(radioBody);
        mountSurfaceDecal('decal_radio_meter', radioBody, dialDecalMat, [0.088 * S, 0.088 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [-0.045 * S, 0.004 * S] });
        const radioLed = makeMesh('salvage_radio_led', new THREE.SphereGeometry(0.011 * S, 6, 5), matGlow, false);
        radioLed.position.set(0.065 * S, 0.032 * S, 0.068 * S);
        radioBody.add(radioLed);
        makeStrutBetween('salvage_radio_antenna', [rx + 0.07 * S, L.deskH + 0.125 * S, rz - 0.02 * S], [rx + 0.11 * S, L.deskH + 0.39 * S, rz - 0.06 * S], [0.006 * S, 0.003 * S], matHardware, { parent: animGroup, embed: 0.015 * S });
    }

    boltGeo.dispose();

    // 5. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('slot_1', animGroup, [L.deskW * 0.24, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_drawer_slide', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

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