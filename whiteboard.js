// Asset: whiteboard | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Rolling double-sided studio whiteboard with 360-deg trunnion tilt, lower recessed supply drawer, 512px diagram/kanban decals, and clip-on LED bar.

export const meta = {
    id: 'whiteboard',
    name: 'Rolling Studio Whiteboard',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['presentation_board', 'flip_panel', 'openable_drawer', 'surface_placement'],
    sceneTags: ['whiteboard', 'office', 'studio', 'presentation', 'workstation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_white', options: ['studio_white', 'walnut_studio', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.28, min: 1.00, max: 1.56, step: 0.14 },
        hasAccessoryKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio White Board', values: { colorway: 'studio_white', accentColor: '', widthSpan: 1.28, hasAccessoryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Walnut Easel', values: { colorway: 'walnut_studio', accentColor: '', widthSpan: 1.00, hasAccessoryKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Obsidian Studio', values: { colorway: 'obsidian_pro', accentColor: '', widthSpan: 1.56, hasAccessoryKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Sprint Session', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', widthSpan: 1.28, hasAccessoryKit: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Warm Studio', values: { colorway: 'walnut_studio', accentColor: '#FF9E2C', widthSpan: 1.42, hasAccessoryKit: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['office_ergonomic_chair', 'modular_standing_desk', 'conference_projector_cart', 'studio_bookshelf_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_white', 'walnut_studio', 'obsidian_pro'], 'studio_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.00, 1.56, 1.28);
    const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasAccessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.5;

    const PALETTES = {
        studio_white: { enamel: '#F6F8FB', frame: '#B8C4D0', stand: '#E4E9F0', hardware: '#D4A24C', wood: '#B98A5C', rubber: '#323741', glow: '#FFF2C6' },
        walnut_studio: { enamel: '#FAF7F0', frame: '#6E4726', stand: '#3A414A', hardware: '#D4A24C', wood: '#9C6B3F', rubber: '#2C3038', glow: '#FF9E2C' },
        obsidian_pro: { enamel: '#EEF3F8', frame: '#3A414A', stand: '#262B33', hardware: '#B8C4D0', wood: '#5A4638', rubber: '#1F232A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boardW: widthSpan * S,
        boardH: 0.90 * S,
        boardD: 0.036 * S,
        railW: 0.034 * S,
        coreD: 0.024 * S,
        boardCenterY: 1.32 * S,
        uprightX: (widthSpan * 0.5 + 0.044) * S,
        uprightW: 0.042 * S,
        uprightD: 0.046 * S,
        baseD: 0.58 * S,
        rCaster: 0.034 * S,
        footY: 0.098 * S,
        crossbarY: 0.22 * S,
        shelfY: 0.72 * S,
        shelfH: 0.12 * S,
        shelfD: 0.28 * S,
        shelfTopY: 0.78 * S,
        drawerW: Math.min(0.56, widthSpan * 0.46) * S,
        drawerH: 0.088 * S,
        drawerD: 0.24 * S,
        drawerStroke: 0.18 * S,
        rTrunnion: 0.032 * S,
        rMarker: 0.0085 * S,
        rMagnet: 0.018 * S
    });

    const matEnamel = makeMat('mat_wb_enamel', 'primary_surface', { color: pal.enamel, roughness: 0.15, metalness: 0.04 });
    const matFrame = makeMat('mat_wb_frame', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matStand = makeMat('mat_wb_stand', 'secondary_trim', { color: pal.stand, roughness: 0.48, metalness: 0.24 });
    const matHardware = makeMat('mat_wb_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matWood = makeMat('mat_wb_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matRubber = makeMat('mat_wb_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBlue = makeMat('mat_wb_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.46, metalness: 0.04 });
    const matRed = makeMat('mat_wb_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.46, metalness: 0.04 });
    const matGreen = makeMat('mat_wb_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.46, metalness: 0.04 });
    const matStickyY = makeMat('mat_wb_sticky_y', 'cloth_accent', { color: '#FFE066', roughness: 0.82, metalness: 0.01 });
    const matStickyC = makeMat('mat_wb_sticky_c', 'cloth_accent', { color: '#FF8A80', roughness: 0.82, metalness: 0.01 });
    const matGlow = makeMat('mat_wb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('mat_wb_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(140, 160, 185, 0.18)';
        ctx.lineWidth = 1;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w - 16, gy); ctx.stroke();
        }
        ctx.fillStyle = '#2F6FD6';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Q4 SPRINT ARCHITECTURE', 34, 52, w - 68);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(34, 62); ctx.lineTo(310, 62); ctx.stroke();

        const boxes = [
            { x: 38, y: 92, bw: 118, bh: 62, col: '#2F6FD6', txt: 'INGEST' },
            { x: 196, y: 92, bw: 122, bh: 62, col: '#3B8C5A', txt: 'SOLVER' },
            { x: 358, y: 92, bw: 118, bh: 62, col: '#C93B4B', txt: 'DEPLOY' }
        ];
        ctx.font = 'bold 18px sans-serif';
        for (const b of boxes) {
            ctx.strokeStyle = b.col;
            ctx.lineWidth = 3.5;
            ctx.strokeRect(b.x, b.y, b.bw, b.bh);
            ctx.fillStyle = b.col;
            ctx.fillText(b.txt, b.x + 18, b.y + 38, b.bw - 24);
        }
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 3;
        for (const ax of [156, 318]) {
            ctx.beginPath(); ctx.moveTo(ax + 4, 123); ctx.lineTo(ax + 34, 123); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ax + 26, 115); ctx.lineTo(ax + 36, 123); ctx.lineTo(ax + 26, 131); ctx.stroke();
        }

        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(44, 324); ctx.lineTo(234, 324); ctx.moveTo(44, 324); ctx.lineTo(44, 200); ctx.stroke();
        const bars = [
            { x: 64, bh: 54, col: '#2F6FD6' },
            { x: 104, bh: 82, col: '#3B8C5A' },
            { x: 144, bh: 102, col: '#FF9E2C' },
            { x: 184, bh: 114, col: '#C93B4B' }
        ];
        for (const bar of bars) {
            ctx.fillStyle = bar.col;
            ctx.fillRect(bar.x, 322 - bar.bh, 26, bar.bh);
        }

        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText('ACTION ITEMS', 278, 212, 190);
        const items = ['[x] Rig Contracts', '[x] PBR Ladder', '[ ] Final QA Pass'];
        ctx.font = '16px sans-serif';
        items.forEach((line, idx) => {
            ctx.fillStyle = idx < 2 ? '#3B8C5A' : '#C93B4B';
            ctx.fillText(line, 278, 246 + idx * 30, 200);
        });
    }, { width: 512, height: 384, roughness: 0.20, metalness: 0.02, transparent: true });

    const backDecalMat = makeCanvasDecal('mat_wb_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(110, 125, 145, 0.25)';
        for (let dx = 28; dx < w; dx += 28) {
            for (let dy = 28; dy < h; dy += 28) {
                ctx.beginPath(); ctx.arc(dx, dy, 1.8, 0, Math.PI * 2); ctx.fill();
            }
        }
        ctx.fillStyle = '#3A414A';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('KANBAN ROADMAP', 34, 48, w - 68);
        const cols = [
            { x: 34, title: 'BACKLOG', col: '#2F6FD6' },
            { x: 186, title: 'IN PROGRESS', col: '#FF9E2C' },
            { x: 338, title: 'DONE', col: '#3B8C5A' }
        ];
        ctx.font = 'bold 15px sans-serif';
        for (const c of cols) {
            ctx.strokeStyle = c.col;
            ctx.lineWidth = 2.5;
            ctx.strokeRect(c.x, 68, 136, 278);
            ctx.fillStyle = c.col;
            ctx.fillText(c.title, c.x + 12, 92, 112);
            ctx.beginPath(); ctx.moveTo(c.x, 102); ctx.lineTo(c.x + 136, 102); ctx.stroke();
            for (let r = 0; r < 3; r++) {
                ctx.strokeStyle = 'rgba(58,65,74,0.45)';
                ctx.lineWidth = 2;
                ctx.strokeRect(c.x + 12, 118 + r * 68, 112, 52);
            }
        }
    }, { width: 512, height: 384, roughness: 0.20, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wb_enamel) matByName.mat_wb_enamel.color.set(p.enamel);
        if (matByName.mat_wb_frame) matByName.mat_wb_frame.color.set(p.frame);
        if (matByName.mat_wb_stand) matByName.mat_wb_stand.color.set(p.stand);
        if (matByName.mat_wb_hardware) matByName.mat_wb_hardware.color.set(p.hardware);
        if (matByName.mat_wb_wood) matByName.mat_wb_wood.color.set(p.wood);
        if (matByName.mat_wb_rubber) matByName.mat_wb_rubber.color.set(p.rubber);
        if (matByName.mat_wb_glow) {
            matByName.mat_wb_glow.color.set(g);
            setDayEmissive(matByName.mat_wb_glow, g, 0.20);
            setNightEmissive(matByName.mat_wb_glow, g, 1.45);
        }
    });

    // 1. Mobile H-Frame Stand & 4 Locking Casters
    const wheelGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rCaster * 0.78, -0.015 * S], [L.rCaster, -0.010 * S],
        [L.rCaster, 0.010 * S], [L.rCaster * 0.78, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -0.019 * S], [L.rCaster * 0.42, -0.019 * S], [L.rCaster * 0.42, 0.019 * S], [0, 0.019 * S]
    ], 10);
    const trunnionGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rTrunnion, -0.028 * S], [L.rTrunnion * 1.06, 0],
        [L.rTrunnion, 0.028 * S], [0, 0.028 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ux = sx * L.uprightX;

        const sled = markNamedPart(makeMesh(`stand_foot_sled_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.baseD, 0.014 * S, 2, smooth)), matStand));
        sled.position.set(ux, L.footY, 0);
        animGroup.add(sled);

        const uprightH = L.boardCenterY - L.footY + 0.036 * S;
        const upright = markNamedPart(makeMesh(`stand_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, uprightH, L.uprightD, 0.012 * S, 2, smooth)), matStand));
        upright.position.set(ux, L.footY + uprightH * 0.5, 0);
        animGroup.add(upright);

        const trunnionCap = makeMesh(`stand_trunnion_cap_${tag}`, trunnionGeo, matHardware);
        trunnionCap.rotation.z = Math.PI * 0.5;
        trunnionCap.position.set(ux, L.boardCenterY, 0);
        animGroup.add(trunnionCap);

        makeStrutBetween(`stand_gusset_f_${tag}`, [ux, L.footY + 0.01 * S, L.baseD * 0.34], [ux, L.footY + 0.24 * S, 0], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`stand_gusset_b_${tag}`, [ux, L.footY + 0.01 * S, -L.baseD * 0.34], [ux, L.footY + 0.24 * S, 0], 0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const cz = sz * (L.baseD * 0.5 - 0.058 * S);

            const wheel = makeMesh(`caster_wheel_${cTag}`, wheelGeo, matRubber);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(ux, L.rCaster, cz);
            const hub = makeMesh(`caster_hub_${cTag}`, hubGeo, matHardware);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(ux, L.rCaster, cz);
            const yoke = makeMesh(`caster_yoke_${cTag}`, makeRoundedBox(0.044 * S, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.6), matFrame);
            yoke.position.set(ux, L.rCaster + 0.038 * S, cz);
            const brake = makeMesh(`caster_brake_${cTag}`, makeRoundedBox(0.022 * S, 0.010 * S, 0.034 * S, 0.004 * S, 1, 2.6), matHardware);
            brake.position.set(ux, L.rCaster + 0.026 * S, cz + sz * 0.028 * S);
            brake.rotation.x = sz * 0.35;
            animGroup.add(wheel, hub, yoke, brake);
        }
    }
    wheelGeo.dispose(); hubGeo.dispose(); trunnionGeo.dispose();

    makeStrutBetween('stand_lower_crossbar', [-L.uprightX, L.crossbarY, 0], [L.uprightX, L.crossbarY, 0], 0.018 * S, matFrame, { parent: animGroup, embed: 0.020 * S });

    // 2. Lower Supply Shelf & Recessed Sliding Drawer
    const shelfSpanW = L.uprightX * 2 - L.uprightW * 0.4;
    const shelfHousing = markNamedPart(makeMesh('supply_shelf_housing', makeRecessedPanel(shelfSpanW, L.shelfH, L.shelfD, 0.020 * S, L.shelfD * 0.78, 0.008 * S, { upAxis: '+z' }), matStand));
    shelfHousing.position.set(0, L.shelfY, 0);
    const shelfWoodTop = makeMesh('supply_shelf_wood_inlay', makeRoundedBox(shelfSpanW - 0.04 * S, 0.014 * S, L.shelfD - 0.02 * S, 0.005 * S, 1, 2.6), matWood);
    shelfWoodTop.position.set(0, L.shelfTopY + 0.005 * S, 0);
    const shelfRearLouvers = makeMesh('supply_shelf_rear_panel', makeRecessedPanel(shelfSpanW * 0.74, L.shelfH * 0.62, 0.018 * S, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }), matFrame);
    shelfRearLouvers.position.set(0, L.shelfY, -L.shelfD * 0.5 - 0.004 * S);
    animGroup.add(shelfHousing, shelfWoodTop, shelfRearLouvers);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.shelfY, L.shelfD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('supply_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.007 * S, 2, smooth)), matFrame);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matHardware);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const bottleGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.021 * S, 0.044 * S], [0.009 * S, 0.056 * S], [0.009 * S, 0.068 * S], [0, 0.068 * S]], 10);
    const cleanerBottle = makeMesh('drawer_cleaner_bottle', bottleGeo, matBlue);
    cleanerBottle.position.set(-L.drawerW * 0.24, -L.drawerH * 0.34, -L.drawerD * 0.48);
    cleanerBottle.rotation.z = -Math.PI * 0.5;
    const sparePad = makeMesh('drawer_spare_notes', makeRoundedBox(0.072 * S, 0.020 * S, 0.072 * S, 0.004 * S, 1, 2.6), matStickyY);
    sparePad.position.set(L.drawerW * 0.22, -L.drawerH * 0.32, -L.drawerD * 0.45);
    sparePad.rotation.y = 0.08;
    drawerOff.add(cleanerBottle, sparePad);
    bottleGeo.dispose();

    // 3. Tilt-Lock Lever on Right Upright
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.uprightX - 0.026 * S, L.boardCenterY, 0], {
        role: 'tilt_lock_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const leverHub = makeMesh('tilt_lock_hub', makeRoundedBox(0.024 * S, 0.034 * S, 0.034 * S, 0.008 * S, 1, 2.6), matHardware);
    const leverHandle = makeMesh('tilt_lock_handle', makeRoundedBox(0.018 * S, 0.092 * S, 0.020 * S, 0.007 * S, 1, 2.6), matRubber);
    leverHandle.position.set(-0.010 * S, -0.040 * S, 0);
    leverPivot.add(leverHub, leverHandle);

    // 4. Double-Sided Pivoting Whiteboard Panel
    const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.boardCenterY, 0], {
        role: 'board_flip_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [-0.22 * openAmount, 0, 0] });

    const innerW = L.boardW - L.railW * 2;
    const innerH = L.boardH - L.railW * 2;
    const boardCore = markNamedPart(makeMesh('whiteboard_surface_core', makeRoundedBox(innerW + 0.016 * S, innerH + 0.016 * S, L.coreD, 0.004 * S, 1, 2.6), matEnamel));
    boardOff.add(boardCore);

    const railTop = makeMesh('board_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.04 * S, L.railW, L.boardD, 0.009 * S, 2, smooth)), matFrame);
    railTop.position.set(0, L.boardH * 0.5 - L.railW * 0.5, 0);
    const railBot = makeMesh('board_rail_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.04 * S, L.railW, L.boardD, 0.009 * S, 2, smooth)), matFrame);
    railBot.position.set(0, -L.boardH * 0.5 + L.railW * 0.5, 0);
    const railL = makeMesh('board_rail_l', bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.boardH - 0.04 * S, L.boardD, 0.009 * S, 2, smooth)), matFrame);
    railL.position.set(L.boardW * 0.5 - L.railW * 0.5, 0, 0);
    const railR = makeMesh('board_rail_r', bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.boardH - 0.04 * S, L.boardD, 0.009 * S, 2, smooth)), matFrame);
    railR.position.set(-L.boardW * 0.5 + L.railW * 0.5, 0, 0);
    boardOff.add(railTop, railBot, railL, railR);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cName = `board_corner_${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const corner = makeMesh(cName, makeRoundedBox(0.050 * S, 0.050 * S, L.boardD + 0.008 * S, 0.014 * S, 2, smooth), matRubber);
            corner.position.set(sx * (L.boardW * 0.5 - 0.018 * S), sy * (L.boardH * 0.5 - 0.018 * S), 0);
            boardOff.add(corner);
        }
        const pTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`board_trunnion_pin_${pTag}`, [sx * (L.boardW * 0.5 - 0.010 * S), 0, 0], [sx * (L.uprightX + 0.006 * S), 0, 0], 0.015 * S, matHardware, { parent: boardOff, embed: 0.012 * S });
    }

    mountSurfaceDecal('board_front_diagram', boardCore, frontDecalMat, [innerW * 0.90, innerH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });
    mountSurfaceDecal('board_back_kanban', boardCore, backDecalMat, [innerW * 0.90, innerH * 0.88], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });

    // 5. Front Marker Tray, Markers & Eraser
    const trayW = L.boardW * 0.68;
    const trayY = -L.boardH * 0.5 + 0.006 * S;
    const trayZ = L.boardD * 0.5 + 0.032 * S;
    const markerTray = markNamedPart(makeMesh('board_marker_tray', bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.016 * S, 0.068 * S, 0.006 * S, 2, smooth)), matFrame));
    markerTray.position.set(0, trayY, trayZ);
    const trayLip = makeMesh('board_marker_tray_lip', makeRoundedBox(trayW, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.6), matHardware);
    trayLip.position.set(0, trayY + 0.008 * S, trayZ + 0.030 * S);
    boardOff.add(markerTray, trayLip);

    const markerBarrelGeo = makeLatheProfile([[0, -0.055 * S], [L.rMarker, -0.055 * S], [L.rMarker, 0.030 * S], [0, 0.030 * S]], 8);
    const markerCapGeo = makeLatheProfile([[0, 0.028 * S], [L.rMarker * 1.12, 0.028 * S], [L.rMarker * 1.04, 0.066 * S], [0, 0.066 * S]], 8);
    const markerSpecs = [
        { name: 'blue', x: -trayW * 0.30, mat: matBlue },
        { name: 'red', x: -trayW * 0.08, mat: matRed },
        { name: 'green', x: trayW * 0.14, mat: matGreen }
    ];
    for (const ms of markerSpecs) {
        const mBarrel = makeMesh(`marker_barrel_${ms.name}`, markerBarrelGeo, matEnamel);
        mBarrel.rotation.z = -Math.PI * 0.5;
        mBarrel.rotation.y = (rand() - 0.5) * 0.06;
        mBarrel.position.set(ms.x, trayY + 0.015 * S, trayZ + 0.002 * S);
        const mCap = makeMesh(`marker_cap_${ms.name}`, markerCapGeo, ms.mat);
        mCap.rotation.z = -Math.PI * 0.5;
        mCap.rotation.y = mBarrel.rotation.y;
        mCap.position.copy(mBarrel.position);
        boardOff.add(mBarrel, mCap);
    }
    markerBarrelGeo.dispose(); markerCapGeo.dispose();

    const eraserHandle = makeMesh('whiteboard_eraser_handle', makeRoundedBox(0.125 * S, 0.024 * S, 0.044 * S, 0.008 * S, 2, smooth), matWood);
    eraserHandle.position.set(trayW * 0.36, trayY + 0.024 * S, trayZ - 0.002 * S);
    const eraserFelt = makeMesh('whiteboard_eraser_felt', makeRoundedBox(0.122 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.6), matRubber);
    eraserFelt.position.set(trayW * 0.36, trayY + 0.011 * S, trayZ - 0.002 * S);
    boardOff.add(eraserHandle, eraserFelt);

    // 6. Optional Accessory Kit (Sticky Notes, Magnets, Clip-On Presentation LED Bar)
    if (hasAccessoryKit) {
        const magnetGeo = makeLatheProfile([[0, 0], [L.rMagnet, 0], [L.rMagnet, 0.010 * S], [L.rMagnet * 0.72, 0.014 * S], [0, 0.014 * S]], 12);
        const noteSpecs = [
            { x: innerW * 0.34, y: innerH * 0.28, mat: matStickyY, magMat: matRed },
            { x: innerW * 0.38, y: innerH * 0.08, mat: matStickyC, magMat: matBlue },
            { x: -innerW * 0.36, y: -innerH * 0.28, mat: matStickyY, magMat: matGreen }
        ];
        noteSpecs.forEach((ns, i) => {
            const note = makeMesh(`board_sticky_note_${i + 1}`, makeRoundedBox(0.086 * S, 0.086 * S, 0.004 * S, 0.002 * S, 1, 2.6), ns.mat);
            note.position.set(ns.x, ns.y, L.coreD * 0.5 + 0.006 * S);
            note.rotation.z = (rand() - 0.5) * 0.14;
            const mag = makeMesh(`board_magnet_f_${i + 1}`, magnetGeo, ns.magMat);
            mag.rotation.x = Math.PI * 0.5;
            mag.position.set(ns.x, ns.y + 0.028 * S, L.coreD * 0.5 + 0.008 * S);
            boardOff.add(note, mag);
        });

        for (let b = 0; b < 2; b++) {
            const bx = (b === 0 ? -0.32 : 0.32) * innerW;
            const magBack = makeMesh(`board_magnet_b_${b + 1}`, magnetGeo, b === 0 ? matHardware : matBlue);
            magBack.rotation.x = -Math.PI * 0.5;
            magBack.position.set(bx, innerH * 0.34, -L.coreD * 0.5 - 0.002 * S);
            boardOff.add(magBack);
        }
        magnetGeo.dispose();

        const lampW = L.boardW * 0.52;
        const lampY = L.boardH * 0.5 + 0.068 * S;
        const lampZ = 0.072 * S;
        for (const sx of [-1, 1]) {
            const bx = sx * lampW * 0.36;
            makeStrutBetween(`lamp_arm_${sx > 0 ? 'l' : 'r'}`, [bx, L.boardH * 0.5 - 0.006 * S, 0], [bx, lampY, lampZ], 0.009 * S, matHardware, { parent: boardOff, embed: 0.012 * S });
        }
        const lampHood = markNamedPart(makeMesh('board_led_hood', bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.024 * S, 0.044 * S, 0.009 * S, 2, smooth)), matStand));
        lampHood.position.set(0, lampY, lampZ);
        lampHood.rotation.x = 0.32;
        const lampStrip = makeMesh('board_led_diffuser', makeRoundedBox(lampW * 0.88, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.6), matGlow, false);
        lampStrip.position.set(0, lampY - 0.010 * S, lampZ + 0.004 * S);
        lampStrip.rotation.x = 0.32;
        boardOff.add(lampHood, lampStrip);
    }

    // 7. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.shelfTopY + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', boardOff, [0, L.boardH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_whiteboard_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}