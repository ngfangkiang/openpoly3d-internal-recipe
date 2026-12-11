// Asset: prison_cafeteria_table | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Heavy bolted institutional stainless-steel prison cafeteria table with 4 swing-out stools,
// recessed under-table contraband stash drawer, compartmentalized meal trays, and optional security divider.

export const meta = {
    id: 'prison_cafeteria_table',
    name: 'Prison Cafeteria Table',
    pack: 'prison_escape',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'cafeteria_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['prison', 'cafeteria', 'table', 'steel', 'industrial', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stainless_steel', options: ['stainless_steel', 'cellblock_olive', 'max_security_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.15, step: 0.15 },
        tableRigging: { type: 'select', group: 'structure', default: 'trays_only', options: ['trays_only', 'clean_mess', 'divider_trays'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cellblock Mess Table', values: { colorway: 'stainless_steel', accentColor: '', widthSpan: 1.80, tableRigging: 'trays_only', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mess Unit', values: { colorway: 'cellblock_olive', accentColor: '', widthSpan: 1.45, tableRigging: 'clean_mess', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Max-Sec Divider Table', values: { colorway: 'max_security_slate', accentColor: '', widthSpan: 2.15, tableRigging: 'divider_trays', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lockdown Night Watch', values: { colorway: 'stainless_steel', accentColor: '#FF9E2C', widthSpan: 1.80, tableRigging: 'divider_trays', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Stool Yard Mess', values: { colorway: 'cellblock_olive', accentColor: '#00E5FF', widthSpan: 1.95, tableRigging: 'clean_mess', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_cell_bunk_bed', 'prison_steel_bar_door', 'prison_cafeteria_tray_set', 'prison_guard_watch_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stainless_steel', 'cellblock_olive', 'max_security_slate'], 'stainless_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.15, 1.80);
    const tableRigging = pick(options.tableRigging, ['trays_only', 'clean_mess', 'divider_trays'], 'trays_only');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tableRigging, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stainless_steel: { top: '#B4BFC9', frame: '#444C56', seat: '#C66A2B', hardware: '#CFD8E0', rubber: '#262A30', cup: '#D8742E', food: '#D9A75A', glow: '#FF9E2C', badgeBg: '#2A3038' },
        cellblock_olive: { top: '#9BA59B', frame: '#4E5B4C', seat: '#6B7A62', hardware: '#B8C2B8', rubber: '#282C28', cup: '#C98B32', food: '#C8A464', glow: '#00E5FF', badgeBg: '#2A332A' },
        max_security_slate: { top: '#7E8894', frame: '#2E343D', seat: '#3D4856', hardware: '#AEB8C4', rubber: '#1F2329', cup: '#D95338', food: '#D4A85E', glow: '#FF3B6B', badgeBg: '#1E232B' }
    };
    const pal = PALETTES[colorway] || PALETTES.stainless_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTrays = tableRigging === 'trays_only' || tableRigging === 'divider_trays';
    const hasDivider = tableRigging === 'divider_trays';
    const tableW = widthSpan * S;
    const tableD = 0.76 * S;
    const tableH = 0.75 * S;
    const topThick = 0.052 * S;
    const apronH = 0.095 * S;
    const legX = tableW * 0.5 - 0.30 * S;

    const L = strictLayout({
        S,
        tableW,
        tableD,
        tableH,
        topThick,
        apronH,
        apronY: tableH - topThick - apronH * 0.5 + 0.008 * S,
        legX,
        seatH: 0.45 * S,
        hingeY: 0.24 * S,
        hingeZ: 0.16 * S,
        armLen: 0.44 * S,
        rStool: 0.155 * S,
        rArmTube: 0.022 * S,
        rBolt: 0.011 * S,
        drawerW: 0.42 * S,
        drawerH: 0.078 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        dividerH: 0.36 * S,
        hasTrays,
        hasDivider
    });

    const matTop = makeMat('mat_table_steel', 'primary_surface', {
        color: pal.top, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_table_bolts', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSeat = makeMat('mat_stool_polymer', 'secondary_trim', {
        color: pal.seat, roughness: 0.62, metalness: 0.05,
        microTexture: true, microKind: 'rubber', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_floor_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matCup = makeMat('mat_cafeteria_cup', 'cloth_accent', {
        color: pal.cup, roughness: 0.44, metalness: 0.02
    });
    const matFood = makeMat('mat_tray_food', 'wood_natural', {
        color: pal.food, roughness: 0.78, metalness: 0.02
    });
    const matGlass = makeMat('mat_security_divider', 'glass_clear', {
        color: '#A8D8EE', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_block_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_table_id_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#CFD8E0';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(26, 26, w - 52, 24);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLOCK C · T-04', w * 0.5, h * 0.52, w - 64);
        ctx.fillStyle = '#AEB8C4';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BOLTED INSTITUTIONAL UNIT', w * 0.5, h * 0.80, w - 64);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stainless_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_steel) matByName.mat_table_steel.color.set(p.top);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_bolts) matByName.mat_table_bolts.color.set(p.hardware);
        if (matByName.mat_stool_polymer) matByName.mat_stool_polymer.color.set(p.seat);
        if (matByName.mat_floor_rubber) matByName.mat_floor_rubber.color.set(p.rubber);
        if (matByName.mat_cafeteria_cup) matByName.mat_cafeteria_cup.color.set(p.cup);
        if (matByName.mat_block_led) {
            matByName.mat_block_led.color.set(g);
            setDayEmissive(matByName.mat_block_led, g, 0.22);
            setNightEmissive(matByName.mat_block_led, g, 1.50);
        }
    });

    // ---- 1. Primary Tabletop & Rolled Steel Bumper ----
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.020 * S, 2, 2.45));
    const topMesh = markNamedPart(makeMesh('table_steel_top', topGeo, matTop));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const rimMesh = makeMesh('table_rolled_bumper', makeRoundedBox(L.tableW + 0.016 * S, 0.022 * S, L.tableD + 0.016 * S, 0.010 * S, 2, 2.5), matFrame);
    rimMesh.position.set(0, L.tableH - L.topThick + 0.010 * S, 0);
    animGroup.add(rimMesh);

    // Recessed under-table apron chassis (detailed front, back & ends)
    const apronW = L.tableW - 0.16 * S;
    const apronD = L.tableD - 0.14 * S;
    const apronCore = markNamedPart(makeMesh('table_apron_frame', makeRoundedBox(apronW, L.apronH, apronD, 0.010 * S, 1, 2.6), matFrame));
    apronCore.position.set(0, L.apronY, 0);
    animGroup.add(apronCore);

    // Back-3/4 industrial louver & utility conduit channel on -Z apron
    const backPanel = markNamedPart(makeMesh('table_rear_service_panel', makeRecessedPanel(apronW * 0.68, L.apronH * 0.84, 0.032 * S, 0.016 * S, 0.014 * S, 0.004 * S), matFrame));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, L.apronY, -apronD * 0.5 - 0.008 * S);
    animGroup.add(backPanel);

    const rearConduit = makeMesh('table_rear_conduit', makeRoundedBox(apronW * 0.58, 0.022 * S, 0.024 * S, 0.008 * S, 1, 2.5), matHardware);
    rearConduit.position.set(0, L.apronY - L.apronH * 0.25, -apronD * 0.5 - 0.018 * S);
    animGroup.add(rearConduit);

    // End-cap institutional nameplate + localized night LED strip (+X and -X ends)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plateFrame = makeMesh(`table_end_plate_${tag}`, makeRoundedBox(0.020 * S, 0.072 * S, 0.19 * S, 0.006 * S, 1, 2.5), matHardware);
        plateFrame.position.set(sgn * (apronW * 0.5 + 0.008 * S), L.apronY, 0);
        animGroup.add(plateFrame);
        mountSurfaceDecal(`table_id_decal_${tag}`, plateFrame, matBadgeDecal, [0.165 * S, 0.056 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const ledStrip = makeMesh(`table_status_led_${tag}`, makeRoundedBox(0.014 * S, 0.012 * S, 0.11 * S, 0.004 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(sgn * (apronW * 0.5 + 0.012 * S), L.apronY - 0.044 * S, 0);
        animGroup.add(ledStrip);
    }

    // ---- 2. Heavy Bolted Pedestal Legs, Floor Plates & Stretcher ----
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.45, 0], [L.rBolt * 1.45, 0.010 * S], [L.rBolt * 1.15, 0.018 * S], [0, 0.018 * S]], 6);
    const colH = L.tableH - L.topThick - 0.020 * S;

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.legX;

        const floorGasket = makeMesh(`pedestal_gasket_${sideTag}`, makeRoundedBox(0.20 * S, 0.010 * S, 0.58 * S, 0.005 * S, 1, 2.5), matRubber);
        floorGasket.position.set(px, 0.005 * S, 0);
        const floorPlate = markNamedPart(makeMesh(`pedestal_baseplate_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.54 * S, 0.008 * S, 2, 2.5)), matFrame));
        floorPlate.position.set(px, 0.019 * S, 0);
        animGroup.add(floorGasket, floorPlate);

        for (const bx of [-0.062 * S, 0.062 * S]) {
            for (const bz of [-0.22 * S, 0.22 * S]) {
                const bMesh = makeMesh(`floor_anchor_bolt_${sideTag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matHardware);
                bMesh.position.set(px + bx, 0.026 * S, bz);
                animGroup.add(bMesh);
            }
        }

        // Main heavy vertical pedestal column + twin fore/aft gusset legs
        const mainCol = markNamedPart(makeMesh(`pedestal_column_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, colH, 0.14 * S, 0.014 * S, 2, 2.45)), matFrame));
        mainCol.position.set(px, 0.024 * S + colH * 0.5, 0);
        animGroup.add(mainCol);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`pedestal_brace_${sideTag}_${zTag}`, [px, 0.03 * S, sz * 0.21 * S], [px, L.apronY - 0.02 * S, sz * 0.06 * S], [0.022 * S, 0.020 * S], matFrame, {
                parent: animGroup, embed: 0.018 * S, radialSeg: 8
            });
            const topGusset = makeMesh(`pedestal_gusset_${sideTag}_${zTag}`, makeRoundedBox(0.064 * S, 0.055 * S, 0.10 * S, 0.008 * S, 1, 2.5), matHardware);
            topGusset.position.set(px, L.apronY - L.apronH * 0.42, sz * 0.09 * S);
            animGroup.add(topGusset);
        }
    }

    // Continuous longitudinal tie-bar stretcher between pedestals
    makeStrutBetween('table_lower_stretcher', [-L.legX, 0.14 * S, 0], [L.legX, 0.14 * S, 0], 0.026 * S, matFrame, {
        parent: animGroup, embed: 0.025 * S, radialSeg: 10
    });
    const stretcherCollar = makeMesh('table_stretcher_collar', makeRoundedBox(0.14 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.5), matHardware);
    stretcherCollar.position.set(0, 0.14 * S, 0);
    animGroup.add(stretcherCollar);

    // ---- 3. Four Articulated Swing-Out Prison Stools ----
    const collarGeo = makeLatheProfile([[0, -0.045 * S], [0.036 * S, -0.045 * S], [0.040 * S, 0], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const cupGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.072 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const seatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStool * 0.86, 0], [L.rStool, 0.012 * S], [L.rStool, 0.034 * S],
        [L.rStool * 0.90, 0.044 * S], [L.rStool * 0.45, 0.040 * S], [0, 0.038 * S]
    ], 16));
    const seatRimGeo = makeLatheProfile([
        [L.rStool * 0.94, 0.008 * S], [L.rStool + 0.007 * S, 0.012 * S],
        [L.rStool + 0.007 * S, 0.032 * S], [L.rStool * 0.94, 0.036 * S]
    ], 16);

    const maxSwingDeg = 32;
    const maxSwingRad = THREE.MathUtils.degToRad(maxSwingDeg);
    const stoolDefs = [
        { key: 'fl', sx: 1, sz: 1, swingSign: 1, socketName: 'seat_point' },
        { key: 'fr', sx: -1, sz: 1, swingSign: -1, socketName: 'seat_point_2' },
        { key: 'bl', sx: 1, sz: -1, swingSign: -1, socketName: 'seat_point_3' },
        { key: 'br', sx: -1, sz: -1, swingSign: 1, socketName: 'seat_point_4' }
    ];

    const stoolOffsets = [];
    for (const sd of stoolDefs) {
        const hx = sd.sx * L.legX;
        const hz = sd.sz * L.hingeZ;
        const limY = sd.swingSign > 0 ? [0, maxSwingDeg] : [-maxSwingDeg, 0];

        // Static welded hinge lug connecting pedestal column to pivot axis
        makeStrutBetween(`stool_lug_${sd.key}`, [hx, L.hingeY, 0], [hx, L.hingeY, hz], 0.024 * S, matFrame, {
            parent: animGroup, embed: 0.018 * S, radialSeg: 8
        });

        const sPivot = markNamedPart(mountPivotAtLocal(`stool_${sd.key}_pivot`, animGroup, [hx, L.hingeY, hz], {
            role: 'stool_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limY }, defaultOpenRatio: openAmount
        }));
        const sOff = makeOffsetGroup(sPivot, `stool_${sd.key}_offset`, { rot: [0, sd.swingSign * openAmount * maxSwingRad, 0] });
        stoolOffsets.push(sOff);

        const collar = makeMesh(`stool_collar_${sd.key}`, collarGeo, matHardware);
        sOff.add(collar);

        const riseY = L.seatH - L.hingeY - 0.044 * S;
        const armGeo = makeTaperedTube([
            [0, 0, 0],
            [0, 0.01 * S, sd.sz * L.armLen * 0.45],
            [0, riseY * 0.48, sd.sz * L.armLen * 0.88],
            [0, riseY + 0.012 * S, sd.sz * L.armLen]
        ], [L.rArmTube * 1.15, L.rArmTube, L.rArmTube * 0.96, L.rArmTube * 0.92], 12, 8);
        const armMesh = makeMesh(`stool_arm_${sd.key}`, armGeo, matFrame);
        sOff.add(armMesh);

        const cupMesh = makeMesh(`stool_cup_${sd.key}`, cupGeo, matHardware);
        cupMesh.position.set(0, riseY - 0.018 * S, sd.sz * L.armLen);
        const seatMesh = markNamedPart(makeMesh(`stool_seat_${sd.key}`, seatGeo, matSeat));
        seatMesh.position.set(0, L.seatH - L.hingeY - 0.044 * S, sd.sz * L.armLen);
        const seatRim = makeMesh(`stool_rim_${sd.key}`, seatRimGeo, matRubber);
        seatRim.position.set(0, L.seatH - L.hingeY - 0.044 * S, sd.sz * L.armLen);
        sOff.add(cupMesh, seatMesh, seatRim);

        // Seat socket at exact world y = 0.45 * S, facing inward toward table center
        const faceRotY = sd.sz > 0 ? Math.PI : 0;
        addSocket(sd.socketName, sOff, [0, L.seatH - L.hingeY, sd.sz * L.armLen], [0, faceRotY, 0], {
            accepts: ['character_driver', 'character_rider']
        });
    }
    collarGeo.dispose(); cupGeo.dispose(); seatGeo.dispose(); seatRimGeo.dispose(); boltGeo.dispose();

    // ---- 4. Concealed Under-Table Sliding Stash / Tray Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stash_pivot', animGroup, [0, L.apronY - 0.008 * S, apronD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_stash_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('stash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('stash_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matTop);
    drawerFace.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('stash_drawer_pull', makeRoundedBox(0.11 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5), matHardware);
    drawerHandle.position.set(0, 0, 0.024 * S);
    // Tiny contraband rolled map/note tucked inside drawer cavity
    const stashNote = makeMesh('stash_contraband_note', makeRoundedBox(0.14 * S, 0.018 * S, 0.026 * S, 0.008 * S, 1, 2.4), matFood);
    stashNote.position.set(-0.06 * S, -L.drawerH * 0.22, -L.drawerD * 0.36);
    stashNote.rotation.y = 0.24;
    drawerOff.add(drawerBox, drawerFace, drawerHandle, stashNote);

    // ---- 5. Structural Rigging: Institutional Meal Trays & Security Divider ----
    if (L.hasTrays) {
        const trayPositions = [
            { x: -L.legX * 0.92, z: 0.16 * S, rotY: (rand() - 0.5) * 0.12 },
            { x: L.legX * 0.88, z: -0.15 * S, rotY: Math.PI + (rand() - 0.5) * 0.12 }
        ];
        const cupGeoProfile = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.038 * S, 0.092 * S], [0.033 * S, 0.095 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);

        for (let i = 0; i < trayPositions.length; i++) {
            const tp = trayPositions[i];
            const trayGrp = new THREE.Group();
            trayGrp.name = `meal_tray_grp_${i + 1}`;
            trayGrp.position.set(tp.x, L.tableH, tp.z);
            trayGrp.rotation.y = tp.rotY;

            const trayBase = markNamedPart(makeMesh(`meal_tray_${i + 1}`, makeRecessedPanel(0.36 * S, 0.022 * S, 0.25 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matHardware));
            trayBase.position.set(0, 0.011 * S, 0);
            const trayDivX = makeMesh(`meal_tray_rib_x_${i + 1}`, makeRoundedBox(0.33 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matHardware);
            trayDivX.position.set(0, 0.012 * S, 0.02 * S);
            const trayDivZ = makeMesh(`meal_tray_rib_z_${i + 1}`, makeRoundedBox(0.010 * S, 0.012 * S, 0.10 * S, 0.003 * S, 1, 2.5), matHardware);
            trayDivZ.position.set(-0.02 * S, 0.012 * S, -0.05 * S);
            const rationLoaf = makeMesh(`meal_ration_${i + 1}`, makeRoundedBox(0.11 * S, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.2), matFood);
            rationLoaf.position.set(-0.085 * S, 0.016 * S, 0.068 * S);

            const tumbler = makeMesh(`meal_tumbler_${i + 1}`, cupGeoProfile, matCup);
            tumbler.position.set(0.24 * S, 0, -0.02 * S);
            const spoon = makeMesh(`meal_spork_${i + 1}`, makeRoundedBox(0.13 * S, 0.006 * S, 0.018 * S, 0.003 * S, 1, 2.4), matTop);
            spoon.position.set(0.08 * S, 0.012 * S, 0.072 * S);
            spoon.rotation.y = 0.14;

            trayGrp.add(trayBase, trayDivX, trayDivZ, rationLoaf, tumbler, spoon);
            animGroup.add(trayGrp);
        }
        cupGeoProfile.dispose();
    }

    if (L.hasDivider) {
        const divW = L.tableW - 0.18 * S;
        const railBot = markNamedPart(makeMesh('divider_bottom_rail', makeRoundedBox(divW + 0.04 * S, 0.028 * S, 0.040 * S, 0.006 * S, 1, 2.5), matFrame));
        railBot.position.set(0, L.tableH + 0.014 * S, 0);
        const railTop = makeMesh('divider_top_rail', makeRoundedBox(divW + 0.04 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5), matFrame);
        railTop.position.set(0, L.tableH + L.dividerH, 0);
        const glassPane = markNamedPart(makeMesh('divider_polycarb_glass', makeRoundedBox(divW, L.dividerH - 0.036 * S, 0.010 * S, 0.002 * S, 1, 2.6), matGlass, false));
        glassPane.position.set(0, L.tableH + 0.022 * S + (L.dividerH - 0.036 * S) * 0.5, 0);
        animGroup.add(railBot, railTop, glassPane);

        for (const px of [-divW * 0.48, 0, divW * 0.48]) {
            const post = makeMesh(`divider_stanchion_${px === 0 ? 'c' : px > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.dividerH + 0.016 * S, 0.046 * S, 0.006 * S, 1, 2.5), matHardware);
            post.position.set(px, L.tableH + (L.dividerH + 0.016 * S) * 0.5, 0);
            animGroup.add(post);
        }
    }

    // ---- 6. Sockets & Analytical Physics Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_table_top', type: 'box', parentNode: animGroup,
        center: [0, L.tableH - (L.topThick + L.apronH) * 0.5, 0],
        halfExtents: [L.tableW * 0.5, (L.topThick + L.apronH) * 0.5, L.tableD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_pedestal_base', type: 'box', parentNode: animGroup,
        center: [0, (L.tableH - L.topThick - L.apronH) * 0.5, 0],
        halfExtents: [L.legX + 0.10 * S, (L.tableH - L.topThick - L.apronH) * 0.5, 0.28 * S],
        layer: 'prop'
    });
    addAutoCollider([stoolOffsets[0], stoolOffsets[2]], { name: 'col_stools_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([stoolOffsets[1], stoolOffsets[3]], { name: 'col_stools_r', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}