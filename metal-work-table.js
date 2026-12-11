// Asset: metal_work_table | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Heavy-duty industrial metal work table with sliding steel tool drawer, bench vise, lower shelf, rear cable tray & optional overhead pegboard LED rack.

export const meta = {
    id: 'metal_work_table',
    name: 'Heavy Metal Work Table',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'crafting_station'],
    sceneTags: ['workbench', 'work_table', 'metal', 'industrial', 'workshop', 'furniture', 'makerspace', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'hazard_amber', 'crimson_shop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.10 },
        hasPegboardRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Slate Shop Workbench', values: { colorway: 'industrial_slate', accentColor: '', widthSpan: 1.50, hasPegboardRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Metal Table', values: { colorway: 'industrial_slate', accentColor: '', widthSpan: 1.20, hasPegboardRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Hazard Bench', values: { colorway: 'hazard_amber', accentColor: '', widthSpan: 1.80, hasPegboardRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Bench', values: { colorway: 'crimson_shop', accentColor: '#00E5FF', widthSpan: 1.50, hasPegboardRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Fab Table', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', widthSpan: 1.60, hasPegboardRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_tool_chest', 'workshop_rolling_stool', 'heavy_bench_grinder', 'mobile_parts_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'hazard_amber', 'crimson_shop'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasPegboardRack = options.hasPegboardRack !== undefined ? Boolean(options.hasPegboardRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPegboardRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_slate: { frame: '#2E3540', top: '#A8B5C2', trim: '#3D7EA6', hardware: '#C8D3DE', rubber: '#25282E', glow: '#E6F7FF' },
        hazard_amber: { frame: '#2B2F36', top: '#B0BAC4', trim: '#D98E2B', hardware: '#CFD8E0', rubber: '#22252A', glow: '#FFD27A' },
        crimson_shop: { frame: '#2A2D34', top: '#AEB9C4', trim: '#B83B44', hardware: '#C6D1DC', rubber: '#23262C', glow: '#FFF0C2' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableH = 0.82 * S;
    const tableD = 0.76 * S;
    const topThick = 0.052 * S;
    const apronH = 0.145 * S;
    const legW = 0.062 * S;
    const footH = 0.042 * S;
    const lowerShelfY = 0.20 * S;
    const lowerShelfH = 0.040 * S;
    const drawerW = Math.min(0.56 * S, tableW * 0.42);
    const drawerH = 0.118 * S;
    const drawerD = 0.56 * S;
    const rackH = 0.76 * S;

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, apronH, legW, footH,
        legH: tableH - topThick - footH + 0.012 * S,
        legOffsetX: tableW * 0.5 - 0.078 * S,
        legOffsetZ: tableD * 0.5 - 0.078 * S,
        apronY: tableH - topThick - apronH * 0.5 + 0.008 * S,
        lowerShelfY, lowerShelfH,
        lowerShelfTopY: lowerShelfY + lowerShelfH * 0.5,
        drawerW, drawerH, drawerD,
        drawerStroke: 0.34 * S,
        drawerX: tableW * 0.5 - drawerW * 0.5 - 0.13 * S,
        rackH,
        topShelfY: tableH + rackH - 0.018 * S,
        topShelfZ: -tableD * 0.5 + 0.14 * S,
        smoothness: Math.max(2.45, Math.min(2.60, roleProfile.smoothness || 2.52))
    });

    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.68,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTop = makeMat('mat_bench_steel_top', 'metal_hardware', {
        color: pal.top, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bench_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('decal_bench_spec', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FAB-BENCH 500KG', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('STEEL SPEC // 14-GA', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.25, transparent: false });

    const decalRuler = makeCanvasDecal('decal_bench_ruler', (ctx, w, h) => {
        ctx.fillStyle = '#CFD8E2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#222830';
        ctx.lineWidth = 3;
        ctx.strokeRect(2, 2, w - 4, h - 4);
        ctx.fillStyle = '#222830';
        for (let i = 0; i <= 40; i++) {
            const x = 16 + (i / 40) * (w - 32);
            const tickH = i % 10 === 0 ? h * 0.55 : (i % 5 === 0 ? h * 0.38 : h * 0.22);
            ctx.fillRect(x - 1, 2, 2, tickH);
            if (i % 10 === 0) {
                ctx.font = 'bold 20px monospace';
                ctx.textAlign = 'center';
                ctx.fillText(String(i * 2), x, h * 0.80, 48);
            }
        }
    }, { width: 512, height: 96, roughness: 0.30, metalness: 0.45, transparent: false });

    const decalPegGrid = makeCanvasDecal('decal_pegboard_grid', (ctx, w, h) => {
        ctx.fillStyle = '#2A313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3C4654';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#14181E';
        const cols = 22, rows = 10;
        const padX = 28, padY = 26;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = padX + (c / (cols - 1)) * (w - padX * 2);
                const cy = padY + (r / (rows - 1)) * (h - padY * 2);
                ctx.beginPath();
                ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_steel_top) matByName.mat_bench_steel_top.color.set(p.top);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_led) {
            matByName.mat_bench_led.color.set(g);
            setDayEmissive(matByName.mat_bench_led, g, 0.22);
            setNightEmissive(matByName.mat_bench_led, g, 1.55);
        }
    });

    const baseGroup = makeGroup('worktable_base_group');
    animGroup.add(baseGroup);

    const topMesh = markNamedPart(makeMesh('bench_steel_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.012 * S, 2, L.smoothness)), matTop));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    baseGroup.add(topMesh);

    const topLip = makeMesh('bench_top_underlip', makeRoundedBox(L.tableW - 0.024 * S, 0.022 * S, L.tableD - 0.024 * S, 0.006 * S, 1, L.smoothness), matTrim);
    topLip.position.set(0, L.tableH - L.topThick - 0.008 * S, 0);
    baseGroup.add(topLip);

    const rubberMat = markNamedPart(makeMesh('bench_rubber_workmat', makeRoundedBox(L.tableW * 0.52, 0.010 * S, L.tableD * 0.62, 0.004 * S, 1, 2.6), matRubber));
    rubberMat.position.set(L.tableW * 0.08, L.tableH + 0.004 * S, -0.02 * S);
    baseGroup.add(rubberMat);

    mountSurfaceDecal('bench_ruler_decal', topMesh, decalRuler, [0.46 * S, 0.055 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [L.tableW * 0.14, -(L.tableD * 0.5 - 0.052 * S)]
    });

    const apronW = L.legOffsetX * 2 - L.legW + 0.016 * S;
    const apronFrontLeftW = L.drawerX - L.drawerW * 0.5 - (-L.legOffsetX + L.legW * 0.5) + 0.012 * S;
    const apronFrontLeftX = (-L.legOffsetX + L.legW * 0.5) + apronFrontLeftW * 0.5 - 0.006 * S;
    const apronFront = markNamedPart(makeMesh('bench_apron_front', makeRoundedBox(apronFrontLeftW, L.apronH, 0.036 * S, 0.006 * S, 1, L.smoothness), matFrame));
    apronFront.position.set(apronFrontLeftX, L.apronY, L.legOffsetZ);
    baseGroup.add(apronFront);

    const plaqueFrame = makeMesh('bench_spec_plaque', makeRoundedBox(Math.min(0.28 * S, apronFrontLeftW * 0.72), 0.095 * S, 0.012 * S, 0.003 * S, 1, 2.6), matHardware);
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], baseGroup);
    mountSurfaceDecal('bench_spec_plaque_decal', plaqueFrame, decalPlaque, [Math.min(0.255 * S, apronFrontLeftW * 0.66), 0.082 * S], {
        face: '+z', surfaceOffset: 0.004
    });

    const apronBack = markNamedPart(makeMesh('bench_apron_back', makeRecessedPanel(apronW, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.005 * S), matFrame));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.legOffsetZ);
    baseGroup.add(apronBack);

    const cableTray = markNamedPart(makeMesh('bench_rear_cable_tray', makeRecessedPanel(L.tableW * 0.58, 0.075 * S, 0.095 * S, 0.012 * S, 0.058 * S, 0.004 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(-0.04 * S, L.apronY - 0.068 * S, -L.legOffsetZ + 0.065 * S);
    baseGroup.add(cableTray);

    const powerBar = makeMesh('bench_rear_power_strip', makeRoundedBox(0.32 * S, 0.044 * S, 0.046 * S, 0.006 * S, 1, 2.6), matTrim);
    powerBar.position.set(L.tableW * 0.24, L.apronY - 0.01 * S, -L.legOffsetZ - 0.036 * S);
    baseGroup.add(powerBar);
    for (let i = 0; i < 3; i++) {
        const outlet = makeMesh(`bench_power_outlet_${i}`, makeRoundedBox(0.042 * S, 0.026 * S, 0.010 * S, 0.002 * S, 1, 2.5), matRubber);
        outlet.position.set(L.tableW * 0.24 - 0.08 * S + i * 0.062 * S, L.apronY - 0.01 * S, -L.legOffsetZ - 0.058 * S);
        baseGroup.add(outlet);
    }
    const powerLed = makeMesh('bench_power_switch_led', makeRoundedBox(0.024 * S, 0.018 * S, 0.010 * S, 0.002 * S, 1, 2.4), matGlow, false);
    powerLed.position.set(L.tableW * 0.24 + 0.115 * S, L.apronY - 0.01 * S, -L.legOffsetZ - 0.058 * S);
    baseGroup.add(powerLed);

    for (const sgn of [-1, 1]) {
        const sideApron = makeMesh(`bench_apron_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.apronH, L.legOffsetZ * 2 - L.legW + 0.016 * S, 0.006 * S, 1, L.smoothness), matFrame);
        sideApron.position.set(sgn * L.legOffsetX, L.apronY, 0);
        baseGroup.add(sideApron);
    }

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, L.legW, 0.009 * S, 2, L.smoothness));
    const footGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.040 * S, 0.016 * S], [0.026 * S, 0.026 * S], [0.014 * S, 0.026 * S], [0.014 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    const gussetPts = [[0, 0], [0.11 * S, 0], [0, -0.11 * S]];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legOffsetX;
            const lz = sz * L.legOffsetZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, L.footH + L.legH * 0.5 - 0.004 * S, lz);
            const foot = makeMesh(`bench_foot_${tag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            baseGroup.add(leg, foot);

            const gusset = makeMesh(`bench_gusset_${tag}`, gussetGeo, matTrim);
            gusset.position.set(lx - sx * (L.legW * 0.5 - 0.006 * S), L.apronY - L.apronH * 0.5 + 0.010 * S, lz);
            if (sx > 0) gusset.rotation.y = Math.PI;
            baseGroup.add(gusset);

            const bolt = makeMesh(`bench_leg_bolt_${tag}`, boltGeo, matHardware);
            bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            bolt.position.set(lx, L.apronY, lz + sz * (L.legW * 0.5 + 0.001 * S));
            baseGroup.add(bolt);
        }
        makeStrutBetween(
            `bench_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legOffsetX, L.lowerShelfY, -L.legOffsetZ],
            [sx * L.legOffsetX, L.lowerShelfY, L.legOffsetZ],
            0.018 * S, matFrame, { parent: baseGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'bench_rear_stretcher',
        [-L.legOffsetX, L.lowerShelfY, -L.legOffsetZ],
        [L.legOffsetX, L.lowerShelfY, -L.legOffsetZ],
        0.018 * S, matFrame, { parent: baseGroup, embed: 0.016 * S }
    );
    legGeo.dispose(); footGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

    const lowerShelfW = L.legOffsetX * 2 - L.legW - 0.010 * S;
    const lowerShelfD = L.legOffsetZ * 2 - L.legW - 0.010 * S;
    const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', makeRecessedPanel(lowerShelfW, L.lowerShelfH, lowerShelfD, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }), matTop));
    lowerShelf.position.set(0, L.lowerShelfY + 0.008 * S, 0);
    baseGroup.add(lowerShelf);

    const drawerBay = markNamedPart(makeMesh('bench_drawer_housing', makeRecessedPanel(L.drawerW + 0.036 * S, L.apronH, L.drawerD + 0.024 * S, 0.018 * S, L.drawerD * 0.92, 0.005 * S, { upAxis: '+z' }), matFrame));
    drawerBay.position.set(L.drawerX, L.apronY, L.legOffsetZ - (L.drawerD + 0.024 * S) * 0.5 + 0.016 * S);
    baseGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, L.apronY, L.legOffsetZ + 0.016 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bench_drawer_tray', makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH, L.drawerD - 0.016 * S, 0.018 * S, L.drawerH * 0.80, 0.004 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -(L.drawerD - 0.016 * S) * 0.5);
    const drawerDiv = makeMesh('bench_drawer_divider', makeRoundedBox(0.010 * S, L.drawerH * 0.62, L.drawerD - 0.06 * S, 0.002 * S, 1, 2.5), matHardware);
    drawerDiv.position.set(0, -0.008 * S, -(L.drawerD - 0.016 * S) * 0.5);
    const drawerFront = markNamedPart(makeMesh('bench_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.007 * S, 2, L.smoothness)), matTrim));
    drawerFront.position.set(0, 0, 0.010 * S);
    const pullSpan = Math.min(0.20 * S, L.drawerW * 0.42);
    makeStrutBetween('bench_drawer_pull_bar', [-pullSpan * 0.5, 0, 0.044 * S], [pullSpan * 0.5, 0, 0.044 * S], 0.009 * S, matHardware, { parent: drawerOff, embed: 0.006 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bench_drawer_pull_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * pullSpan * 0.46, 0, 0.016 * S], [sgn * pullSpan * 0.46, 0, 0.044 * S], 0.008 * S, matHardware, { parent: drawerOff, embed: 0.006 * S });
    }
    drawerOff.add(drawerBox, drawerDiv, drawerFront);

    const viseX = -L.tableW * 0.5 + 0.14 * S;
    const viseZ = L.tableD * 0.5 - 0.075 * S;
    const viseGroup = makeGroup('bench_vise_assembly');
    viseGroup.position.set(viseX, L.tableH, viseZ);
    baseGroup.add(viseGroup);

    const viseBase = markNamedPart(makeMesh('bench_vise_base', makeRoundedBox(0.15 * S, 0.032 * S, 0.15 * S, 0.010 * S, 2, L.smoothness), matTrim));
    viseBase.position.set(0, 0.012 * S, 0);
    const viseFixedJaw = makeMesh('bench_vise_jaw_fixed', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.105 * S, 0.056 * S, 0.008 * S, 2, L.smoothness)), matTrim);
    viseFixedJaw.position.set(0, 0.070 * S, -0.022 * S);
    const viseSlideJaw = makeMesh('bench_vise_jaw_slide', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.098 * S, 0.046 * S, 0.008 * S, 2, L.smoothness)), matTrim);
    viseSlideJaw.position.set(0, 0.068 * S, 0.062 * S);
    const visePlateA = makeMesh('bench_vise_plate_a', makeRoundedBox(0.122 * S, 0.032 * S, 0.012 * S, 0.002 * S, 1, 2.6), matHardware);
    visePlateA.position.set(0, 0.098 * S, 0.009 * S);
    const visePlateB = makeMesh('bench_vise_plate_b', makeRoundedBox(0.122 * S, 0.032 * S, 0.012 * S, 0.002 * S, 1, 2.6), matHardware);
    visePlateB.position.set(0, 0.098 * S, 0.036 * S);
    viseGroup.add(viseBase, viseFixedJaw, viseSlideJaw, visePlateA, visePlateB);

    makeStrutBetween('bench_vise_screw', [0, 0.056 * S, -0.02 * S], [0, 0.056 * S, 0.122 * S], 0.012 * S, matHardware, { parent: viseGroup, embed: 0.008 * S });
    makeStrutBetween('bench_vise_handle', [-0.085 * S, 0.056 * S, 0.118 * S], [0.085 * S, 0.056 * S, 0.118 * S], 0.007 * S, matHardware, { parent: viseGroup, embed: 0.004 * S });
    const viseKnobGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`bench_vise_knob_${sgn > 0 ? 'l' : 'r'}`, viseKnobGeo, matRubber);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(sgn * 0.078 * S, 0.056 * S, 0.118 * S);
        viseGroup.add(knob);
    }
    viseKnobGeo.dispose();

    let rackGroup = null;
    if (hasPegboardRack) {
        rackGroup = makeGroup('worktable_pegboard_rack');
        animGroup.add(rackGroup);

        const postX = L.legOffsetX;
        const postZ = -L.legOffsetZ;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.rackH + 0.02 * S, 0.048 * S, 0.007 * S, 2, L.smoothness));
        for (const sgn of [-1, 1]) {
            const post = markNamedPart(makeMesh(`bench_rack_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matFrame));
            post.position.set(sgn * postX, L.tableH + L.rackH * 0.5 - 0.01 * S, postZ);
            rackGroup.add(post);
            makeStrutBetween(
                `bench_rack_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * postX, L.tableH + 0.01 * S, postZ + 0.12 * S],
                [sgn * postX, L.tableH + 0.16 * S, postZ],
                0.014 * S, matTrim, { parent: rackGroup, embed: 0.012 * S }
            );
            makeStrutBetween(
                `bench_top_shelf_arm_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * postX, L.topShelfY - 0.025 * S, postZ],
                [sgn * postX, L.topShelfY - 0.025 * S, postZ + 0.24 * S],
                0.016 * S, matFrame, { parent: rackGroup, embed: 0.014 * S }
            );
        }
        postGeo.dispose();

        const pegW = postX * 2 - 0.044 * S;
        const pegH = 0.44 * S;
        const pegY = L.tableH + 0.36 * S;
        const pegPanel = markNamedPart(makeMesh('bench_pegboard_panel', makeRoundedBox(pegW, pegH, 0.024 * S, 0.005 * S, 1, 2.6), matFrame));
        pegPanel.position.set(0, pegY, postZ + 0.004 * S);
        rackGroup.add(pegPanel);

        mountSurfaceDecal('bench_pegboard_decal', pegPanel, decalPegGrid, [pegW - 0.036 * S, pegH - 0.036 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        for (const sgn of [-1, 1]) {
            const trimRail = makeMesh(`bench_peg_rail_${sgn > 0 ? 'top' : 'bot'}`, makeRoundedBox(pegW + 0.012 * S, 0.026 * S, 0.038 * S, 0.005 * S, 1, L.smoothness), matTrim);
            trimRail.position.set(0, pegY + sgn * (pegH * 0.5 + 0.008 * S), postZ + 0.006 * S);
            rackGroup.add(trimRail);
        }

        const hookOffsets = [-0.34, -0.18, 0.22, 0.36];
        for (let i = 0; i < hookOffsets.length; i++) {
            const hx = hookOffsets[i] * L.tableW * 0.5;
            const hy = pegY + (i % 2 === 0 ? 0.05 * S : -0.04 * S);
            makeStrutBetween(`bench_peg_hook_${i}`, [hx, hy, postZ + 0.014 * S], [hx, hy, postZ + 0.072 * S], 0.006 * S, matHardware, { parent: rackGroup, embed: 0.008 * S });
            makeStrutBetween(`bench_peg_hook_tip_${i}`, [hx, hy, postZ + 0.068 * S], [hx, hy + 0.024 * S, postZ + 0.078 * S], 0.006 * S, matHardware, { parent: rackGroup, embed: 0.004 * S });
        }

        const topShelf = markNamedPart(makeMesh('bench_rack_top_shelf', makeRecessedPanel(L.tableW - 0.08 * S, 0.036 * S, 0.26 * S, 0.018 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }), matTop));
        topShelf.position.set(0, L.topShelfY, postZ + 0.11 * S);
        rackGroup.add(topShelf);

        const lightHousing = markNamedPart(makeMesh('bench_led_bar_housing', makeRoundedBox(L.tableW * 0.62, 0.030 * S, 0.062 * S, 0.006 * S, 2, L.smoothness), matFrame));
        lightHousing.position.set(0, L.topShelfY - 0.032 * S, postZ + 0.16 * S);
        const lightDiffuser = makeMesh('bench_led_bar_diffuser', makeRoundedBox(L.tableW * 0.56, 0.014 * S, 0.038 * S, 0.004 * S, 1, 2.4), matGlow, false);
        lightDiffuser.position.set(0, L.topShelfY - 0.046 * S, postZ + 0.16 * S);
        rackGroup.add(lightHousing, lightDiffuser);
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_1', animGroup, [0, L.lowerShelfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasPegboardRack) {
        addSocket('top_stack', animGroup, [0, L.topShelfY + 0.018 * S, -L.legOffsetZ + 0.11 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(baseGroup, { name: 'col_worktable_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (rackGroup) {
        addAutoCollider(rackGroup, { name: 'col_worktable_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}