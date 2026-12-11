// Asset: office_whiteboard | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Double-sided mobile office whiteboard with 360-degree flip pivot, sliding supply drawer,
// recessed porcelain writing surfaces, 512px diagram decals, markers, eraser, and optional sticky notes & task light.

export const meta = {
    id: 'office_whiteboard',
    name: 'Office Whiteboard',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['whiteboard_surface', 'flip_board', 'openable_drawer', 'rolling_casters'],
    sceneTags: ['whiteboard', 'office', 'furniture', 'meeting', 'presentation', 'easel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_silver', options: ['studio_silver', 'warm_oak', 'matte_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.40, min: 1.10, max: 1.70, step: 0.10 },
        hasStickyNotes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Silver Board', values: { colorway: 'studio_silver', accentColor: '', widthSpan: 1.40, hasStickyNotes: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Huddle', values: { colorway: 'warm_oak', accentColor: '', widthSpan: 1.10, hasStickyNotes: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Wide Open', values: { colorway: 'matte_graphite', accentColor: '', widthSpan: 1.70, hasStickyNotes: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Sprint Review', values: { colorway: 'studio_silver', accentColor: '#00E5FF', widthSpan: 1.40, hasStickyNotes: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimalist Oak Board', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', widthSpan: 1.50, hasStickyNotes: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['office_ergonomic_chair', 'conference_meeting_table', 'standing_workstation_desk', 'rolling_filing_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_silver', 'warm_oak', 'matte_graphite'], 'studio_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.70, 1.40);
    const hasStickyNotes = options.hasStickyNotes !== undefined ? Boolean(options.hasStickyNotes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasStickyNotes, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        studio_silver: { frame: '#B8C4D0', trim: '#525964', board: '#F6F8FB', hardware: '#D4A24C', rubber: '#2E333B', glow: '#00E5FF' },
        warm_oak: { frame: '#9C6B3F', trim: '#6E4726', board: '#FAF7F0', hardware: '#D4A24C', rubber: '#332C28', glow: '#FF9E2C' },
        matte_graphite: { frame: '#3A414A', trim: '#525964', board: '#F2F5F9', hardware: '#B8C4D0', rubber: '#23272D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_silver;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const boardW = widthSpan * S;
    const boardH = 0.92 * S;
    const postSpanX = boardW * 0.5 + 0.055 * S;
    const L = strictLayout({
        S,
        boardW,
        boardH,
        boardD: 0.040 * S,
        coreD: 0.024 * S,
        railW: 0.036 * S,
        boardCenterY: 1.32 * S,
        postSpanX,
        postW: 0.044 * S,
        postD: 0.050 * S,
        footD: 0.56 * S,
        footW: 0.056 * S,
        footH: 0.046 * S,
        rWheel: 0.032 * S,
        casterH: 0.072 * S,
        crossbarY: 0.72 * S,
        trayY: 0.76 * S,
        trayZ: 0.085 * S,
        drawerW: Math.min(boardW * 0.44, 0.58 * S),
        drawerH: 0.095 * S,
        drawerD: 0.24 * S,
        drawerY: 0.655 * S,
        drawerStroke: 0.20 * S,
        rKnob: 0.028 * S,
        rMarker: 0.0095 * S,
        rMagnet: 0.017 * S
    });

    const isOak = colorway === 'warm_oak';
    const matBoard = makeMat('mat_wb_board', 'primary_surface', {
        color: pal.board, roughness: 0.14, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.12
    });
    const matFrame = makeMat('mat_wb_frame', isOak ? 'wood_natural' : 'metal_hardware', {
        color: pal.frame,
        roughness: isOak ? 0.70 : 0.28,
        metalness: isOak ? 0.03 : 0.55,
        hdrMetalness: isOak ? 0.05 : 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.10, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_wb_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_wb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matRed = makeMat('mat_wb_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.44, metalness: 0.04 });
    const matBlue = makeMat('mat_wb_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.44, metalness: 0.04 });
    const matGreen = makeMat('mat_wb_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.46, metalness: 0.04 });
    const matYellow = makeMat('mat_wb_yellow', 'cloth_accent', { color: '#F2C14E', roughness: 0.78, metalness: 0.02 });
    const matPaper = makeMat('mat_wb_paper', 'primary_surface', { color: '#FFF6E5', roughness: 0.82, metalness: 0.01 });
    const matGlow = makeMat('mat_wb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('decal_wb_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(47, 111, 214, 0.16)';
        ctx.lineWidth = 1.5;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w - 16, gy); ctx.stroke();
        }
        ctx.fillStyle = '#243042';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Q4 SPRINT ROADMAP', 32, 46, w - 64);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(32, 58); ctx.lineTo(295, 58); ctx.stroke();

        const cols = [
            { x: 32, title: 'BACKLOG', col: '#525964' },
            { x: 184, title: 'IN PROGRESS', col: '#2F6FD6' },
            { x: 344, title: 'DONE', col: '#3B8C5A' }
        ];
        for (const c of cols) {
            ctx.fillStyle = c.col;
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText(c.title, c.x, 90, 130);
            ctx.strokeStyle = c.col;
            ctx.lineWidth = 2.5;
            ctx.strokeRect(c.x, 100, 132, 56);
            ctx.strokeRect(c.x, 168, 132, 52);
            ctx.fillStyle = '#3A414A';
            ctx.fillRect(c.x + 12, 118, 92, 6);
            ctx.fillRect(c.x + 12, 134, 68, 6);
            ctx.fillRect(c.x + 12, 186, 84, 6);
            ctx.fillRect(c.x + 12, 200, 56, 6);
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(164, 128); ctx.lineTo(182, 128);
        ctx.moveTo(316, 128); ctx.lineTo(342, 128);
        ctx.stroke();

        const bars = [42, 66, 54, 82, 74];
        for (let i = 0; i < bars.length; i++) {
            const bx = 36 + i * 32;
            const bh = bars[i] * 0.65;
            ctx.fillStyle = i === 3 ? '#C93B4B' : '#2F6FD6';
            ctx.fillRect(bx, h - 26 - bh, 20, bh);
        }
        ctx.strokeStyle = '#243042';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(28, h - 26); ctx.lineTo(204, h - 26); ctx.stroke();

        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(386, h - 54, 24, 0, Math.PI * 1.55);
        ctx.stroke();
        ctx.fillStyle = '#243042';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('78% VELOCITY', 418, h - 48, 84);
    }, { width: 512, height: 320, roughness: 0.18, metalness: 0.02, transparent: true });

    const matDecalBack = makeCanvasDecal('decal_wb_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(82, 89, 100, 0.18)';
        ctx.lineWidth = 1.5;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w - 16, gy); ctx.stroke();
        }
        ctx.fillStyle = '#243042';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('SYSTEM ARCHITECTURE', 32, 46, w - 64);

        const nodes = [
            { x: 256, y: 158, r: 42, lbl: 'CORE', col: '#2F6FD6' },
            { x: 108, y: 112, r: 30, lbl: 'API', col: '#3B8C5A' },
            { x: 404, y: 112, r: 30, lbl: 'UI', col: '#C93B4B' },
            { x: 116, y: 238, r: 30, lbl: 'DB', col: '#D4A24C' },
            { x: 396, y: 238, r: 30, lbl: 'AUTH', col: '#525964' }
        ];
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 3;
        for (let i = 1; i < nodes.length; i++) {
            ctx.beginPath();
            ctx.moveTo(nodes[0].x, nodes[0].y);
            ctx.lineTo(nodes[i].x, nodes[i].y);
            ctx.stroke();
        }
        for (const n of nodes) {
            ctx.fillStyle = '#F6F8FB';
            ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = n.col;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = '#243042';
            ctx.font = 'bold 15px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(n.lbl, n.x, n.y + 5, n.r * 1.7);
        }
        ctx.textAlign = 'left';
    }, { width: 512, height: 320, roughness: 0.18, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wb_frame) matByName.mat_wb_frame.color.set(p.frame);
        if (matByName.mat_wb_trim) matByName.mat_wb_trim.color.set(p.trim);
        if (matByName.mat_wb_board) matByName.mat_wb_board.color.set(p.board);
        if (matByName.mat_wb_hardware) matByName.mat_wb_hardware.color.set(p.hardware);
        if (matByName.mat_wb_rubber) matByName.mat_wb_rubber.color.set(p.rubber);
        if (matByName.mat_wb_glow) {
            matByName.mat_wb_glow.color.set(g);
            setDayEmissive(matByName.mat_wb_glow, g, 0.22);
            setNightEmissive(matByName.mat_wb_glow, g, 1.45);
        }
    });

    // ---- 1. Rolling Base, Swivel Casters & Upright Columns ----
    const wheelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rWheel * 0.72, -0.014 * S], [L.rWheel, -0.009 * S],
        [L.rWheel, 0.009 * S], [L.rWheel * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rWheel * 0.42, -0.016 * S], [L.rWheel * 0.42, 0.016 * S], [0, 0.016 * S]
    ], 10);
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.42, 0], [L.rKnob * 0.46, 0.018 * S],
        [L.rKnob, 0.022 * S], [L.rKnob * 0.95, 0.044 * S], [L.rKnob * 0.65, 0.052 * S], [0, 0.052 * S]
    ], 12);

    const footY = L.casterH + L.footH * 0.5;
    const postBotY = footY + L.footH * 0.35;
    const postTopY = L.boardCenterY + 0.07 * S;
    const postH = postTopY - postBotY;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.postSpanX;

        const foot = markNamedPart(makeMesh(
            `stand_foot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.014 * S, 2, smooth)),
            matFrame
        ));
        foot.position.set(px, footY, 0);
        animGroup.add(foot);

        const baseCollar = makeMesh(
            `stand_base_collar_${tag}`,
            makeRoundedBox(L.postW + 0.022 * S, 0.065 * S, L.postD + 0.032 * S, 0.012 * S, 2, smooth),
            matTrim
        );
        baseCollar.position.set(px, postBotY + 0.028 * S, 0);
        animGroup.add(baseCollar);

        const post = markNamedPart(makeMesh(
            `stand_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012 * S, 2, smooth)),
            matFrame
        ));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        const trunnion = makeMesh(
            `stand_trunnion_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.095 * S, L.postD + 0.024 * S, 0.014 * S, 2, smooth)),
            matTrim
        );
        trunnion.position.set(px, L.boardCenterY, 0);
        animGroup.add(trunnion);

        const lockKnob = markNamedPart(makeMesh(`stand_lock_knob_${tag}`, knobGeo, matHardware));
        lockKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        lockKnob.position.set(px + sx * (L.postW * 0.5 + 0.004 * S), L.boardCenterY, 0);
        animGroup.add(lockKnob);

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const cz = sz * (L.footD * 0.5 - 0.055 * S);

            const wheel = makeMesh(`caster_wheel_${cTag}`, wheelGeo, matRubber);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(px, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${cTag}`, hubGeo, matHardware);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(px, L.rWheel, cz);
            const fork = makeMesh(
                `caster_fork_${cTag}`,
                makeRoundedBox(0.036 * S, 0.052 * S, 0.038 * S, 0.008 * S, 1, 2.5),
                matHardware
            );
            fork.position.set(px, L.rWheel + 0.032 * S, cz);
            animGroup.add(wheel, hub, fork);

            if (sz > 0) {
                const brake = makeMesh(
                    `caster_brake_${cTag}`,
                    makeRoundedBox(0.022 * S, 0.010 * S, 0.034 * S, 0.003 * S, 1, 2.5),
                    matTrim
                );
                brake.position.set(px, L.rWheel + 0.028 * S, cz + 0.026 * S);
                brake.rotation.x = 0.28;
                animGroup.add(brake);
            }

            makeStrutBetween(
                `stand_gusset_${cTag}`,
                [px, footY + L.footH * 0.3, sz * (L.footD * 0.34)],
                [px, footY + 0.22 * S, sz * 0.015 * S],
                0.012 * S,
                matTrim,
                { parent: animGroup, embed: 0.014 * S }
            );
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();
    knobGeo.dispose();

    // Lower H-bar & mid structural beam
    const lowerBar = markNamedPart(makeMesh(
        'stand_lower_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanX * 2.0, 0.036 * S, 0.038 * S, 0.010 * S, 2, smooth)),
        matTrim
    ));
    lowerBar.position.set(0, footY + 0.06 * S, 0);
    animGroup.add(lowerBar);

    const midBeam = markNamedPart(makeMesh(
        'stand_mid_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanX * 2.0, 0.044 * S, 0.064 * S, 0.010 * S, 2, smooth)),
        matFrame
    ));
    midBeam.position.set(0, L.crossbarY, 0);
    animGroup.add(midBeam);

    // Rear lower stabilizer panel for back_34 visual richness
    const rearRail = makeMesh(
        'stand_rear_stabilizer',
        makeRecessedPanel(L.postSpanX * 1.65, 0.075 * S, 0.028 * S, 0.014 * S, 0.012 * S, 0.004 * S, { face: '-z' }),
        matTrim
    );
    rearRail.position.set(0, L.crossbarY - 0.055 * S, -0.048 * S);
    animGroup.add(rearRail);

    // ---- 2. Full-Width Marker Tray & Desk-Height Props ----
    const trayW = L.boardW - 0.06 * S;
    const trayMesh = markNamedPart(makeMesh(
        'marker_tray_ledge',
        makeRecessedPanel(trayW, 0.034 * S, 0.095 * S, 0.012 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    trayMesh.position.set(0, L.trayY, L.trayZ);
    animGroup.add(trayMesh);

    for (const sx of [-1, 1]) {
        const cap = makeMesh(
            `marker_tray_cap_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.020 * S, 0.040 * S, 0.102 * S, 0.008 * S, 1, 2.5),
            matRubber
        );
        cap.position.set(sx * (trayW * 0.5 + 0.004 * S), L.trayY, L.trayZ);
        animGroup.add(cap);
        makeStrutBetween(
            `tray_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * (trayW * 0.38), L.crossbarY, 0.015 * S],
            [sx * (trayW * 0.38), L.trayY - 0.008 * S, L.trayZ],
            0.010 * S,
            matTrim,
            { parent: animGroup, embed: 0.012 * S }
        );
    }

    // Dry-erase markers in tray
    const markerBodyGeo = makeLatheProfile([
        [0, 0], [L.rMarker, 0], [L.rMarker, 0.095 * S], [L.rMarker * 0.85, 0.105 * S], [0, 0.105 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
        [0, 0], [L.rMarker * 1.06, 0], [L.rMarker * 1.02, 0.036 * S], [L.rMarker * 0.72, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const markerSpecs = [
        { tag: 'red', x: -0.26 * S, z: 0.004 * S, mat: matRed },
        { tag: 'blue', x: -0.09 * S, z: -0.006 * S, mat: matBlue },
        { tag: 'green', x: 0.08 * S, z: 0.008 * S, mat: matGreen }
    ];
    for (const m of markerSpecs) {
        const mBody = makeMesh(`marker_body_${m.tag}`, markerBodyGeo, matBoard);
        mBody.rotation.set(0, (rand() - 0.5) * 0.08, -Math.PI * 0.5);
        mBody.position.set(m.x - 0.05 * S, L.trayY + 0.005 * S, L.trayZ + m.z);
        const mCap = makeMesh(`marker_cap_${m.tag}`, markerCapGeo, m.mat);
        mCap.rotation.copy(mBody.rotation);
        mCap.position.set(m.x + 0.048 * S, L.trayY + 0.005 * S, L.trayZ + m.z);
        animGroup.add(mBody, mCap);
    }
    markerBodyGeo.dispose();
    markerCapGeo.dispose();

    // Felt whiteboard eraser
    const eraserTop = markNamedPart(makeMesh(
        'whiteboard_eraser_grip',
        bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.026 * S, 0.056 * S, 0.009 * S, 2, 2.4)),
        matBlue
    ));
    eraserTop.position.set(trayW * 0.32, L.trayY + 0.022 * S, L.trayZ);
    eraserTop.rotation.y = -0.05;
    const eraserFelt = makeMesh(
        'whiteboard_eraser_felt',
        makeRoundedBox(0.132 * S, 0.014 * S, 0.054 * S, 0.004 * S, 1, 2.5),
        matRubber
    );
    eraserFelt.position.set(trayW * 0.32, L.trayY + 0.005 * S, L.trayZ);
    eraserFelt.rotation.y = -0.05;
    animGroup.add(eraserTop, eraserFelt);

    // ---- 3. Under-Board Sliding Supply Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, 0.04 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'supply_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matTrim
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'supply_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, smooth)),
        matFrame
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh(
        'supply_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matHardware
    );
    drawerPull.position.set(0, 0, 0.024 * S);

    // Interior drawer supplies (spray cleaner bottle + spare eraser block)
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.08 * S], [0.012 * S, 0.11 * S], [0.013 * S, 0.135 * S], [0, 0.135 * S]
    ], 10);
    const cleanerBottle = makeMesh('drawer_cleaner_bottle', bottleGeo, matBoard);
    cleanerBottle.rotation.z = Math.PI * 0.5;
    cleanerBottle.position.set(-L.drawerW * 0.12, -0.012 * S, -L.drawerD * 0.48);
    const sparePad = makeMesh(
        'drawer_spare_pad',
        makeRoundedBox(0.11 * S, 0.032 * S, 0.075 * S, 0.006 * S, 1, 2.5),
        matYellow
    );
    sparePad.position.set(L.drawerW * 0.22, -0.014 * S, -L.drawerD * 0.52);
    sparePad.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, cleanerBottle, sparePad);
    bottleGeo.dispose();

    // Drawer runner rails under mid beam
    for (const sx of [-1, 1]) {
        const rail = makeMesh(
            `drawer_runner_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.016 * S, 0.030 * S, L.drawerD + 0.02 * S, 0.004 * S, 1, 2.5),
            matHardware
        );
        rail.position.set(sx * (L.drawerW * 0.5 + 0.012 * S), L.drawerY + 0.028 * S, -L.drawerD * 0.42);
        animGroup.add(rail);
    }

    // ---- 4. Double-Sided Pivoting Whiteboard (rigid_pivot) ----
    const boardPivot = markNamedPart(mountPivotAtLocal('board_flip_pivot', animGroup, [0, L.boardCenterY, 0], {
        role: 'board_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-180, 180] },
        defaultOpenRatio: openAmount
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [-openAmount * 0.28, 0, 0] });

    const innerW = L.boardW - L.railW * 2.0 + 0.012 * S;
    const innerH = L.boardH - L.railW * 2.0 + 0.012 * S;
    const boardCore = markNamedPart(makeMesh(
        'whiteboard_porcelain_core',
        makeRoundedBox(innerW, innerH, L.coreD, 0.004 * S, 1, 2.6),
        matBoard
    ));
    boardOff.add(boardCore);

    // 4 sculpted perimeter rails framing the recessed front & back writing surfaces
    const topRail = markNamedPart(makeMesh(
        'board_rail_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railW, L.boardD, 0.010 * S, 2, smooth)),
        matFrame
    ));
    topRail.position.set(0, L.boardH * 0.5 - L.railW * 0.5, 0);

    const botRail = makeMesh(
        'board_rail_bottom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.railW, L.boardD, 0.010 * S, 2, smooth)),
        matFrame
    );
    botRail.position.set(0, -L.boardH * 0.5 + L.railW * 0.5, 0);

    const sideRailH = L.boardH - L.railW * 1.6;
    const leftRail = makeMesh(
        'board_rail_left',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railW, sideRailH, L.boardD, 0.010 * S, 2, smooth)),
        matFrame
    );
    leftRail.position.set(L.boardW * 0.5 - L.railW * 0.5, 0, 0);

    const rightRail = makeMesh(
        'board_rail_right',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railW, sideRailH, L.boardD, 0.010 * S, 2, smooth)),
        matFrame
    );
    rightRail.position.set(-L.boardW * 0.5 + L.railW * 0.5, 0, 0);
    boardOff.add(topRail, botRail, leftRail, rightRail);

    // 4 chunky protective vinyl corner bumpers
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cName = `board_bumper_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
            const bumper = makeMesh(
                cName,
                makeRoundedBox(L.railW + 0.018 * S, L.railW + 0.018 * S, L.boardD + 0.010 * S, 0.014 * S, 2, 2.3),
                matRubber
            );
            bumper.position.set(sx * (L.boardW * 0.5 - L.railW * 0.42), sy * (L.boardH * 0.5 - L.railW * 0.42), 0);
            boardOff.add(bumper);
        }
        // Pivot axle pins bridging board rails into upright trunnions
        makeStrutBetween(
            `board_axle_pin_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.boardW * 0.5 - 0.01 * S), 0, 0],
            [sx * (L.postSpanX + 0.008 * S), 0, 0],
            0.013 * S,
            matHardware,
            { parent: boardOff, embed: 0.014 * S }
        );
    }

    // Mount 512px diagram decals on both front (+Z) and back (-Z) porcelain surfaces
    const decalW = innerW * 0.90;
    const decalH = innerH * 0.86;
    mountSurfaceDecal('wb_front_diagram', boardCore, matDecalFront, [decalW, decalH], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });
    mountSurfaceDecal('wb_back_diagram', boardCore, matDecalBack, [decalW, decalH], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });

    // ---- 5. Structure Knob: Sticky Notes, Magnets & Localized LED Task Light ----
    if (hasStickyNotes) {
        const magnetGeo = makeLatheProfile([
            [0, 0], [L.rMagnet, 0], [L.rMagnet, 0.008 * S], [L.rMagnet * 0.78, 0.013 * S], [0, 0.013 * S]
        ], 12);

        const frontZ = L.coreD * 0.5 + 0.003 * S;
        const notes = [
            { tag: '1', x: L.boardW * 0.34, y: L.boardH * 0.24, mat: matYellow, rot: 0.06 },
            { tag: '2', x: L.boardW * 0.36, y: L.boardH * 0.06, mat: matRed, rot: -0.05 },
            { tag: '3', x: L.boardW * 0.33, y: -L.boardH * 0.14, mat: matGreen, rot: 0.04 },
            { tag: '4', x: -L.boardW * 0.36, y: L.boardH * 0.25, mat: matPaper, rot: -0.04 }
        ];
        for (const n of notes) {
            const noteW = n.tag === '4' ? 0.13 * S : 0.092 * S;
            const noteH = n.tag === '4' ? 0.16 * S : 0.092 * S;
            const note = makeMesh(
                `wb_sticky_note_${n.tag}`,
                makeRoundedBox(noteW, noteH, 0.005 * S, 0.002 * S, 1, 2.5),
                n.mat
            );
            note.position.set(n.x, n.y, frontZ + 0.003 * S);
            note.rotation.z = n.rot + (rand() - 0.5) * 0.04;
            boardOff.add(note);
        }

        const frontMagnets = [
            { tag: 'f1', x: -L.boardW * 0.36, y: L.boardH * 0.31, mat: matRed },
            { tag: 'f2', x: L.boardW * 0.34, y: L.boardH * 0.28, mat: matBlue },
            { tag: 'f3', x: L.boardW * 0.26, y: -L.boardH * 0.28, mat: matHardware }
        ];
        for (const mg of frontMagnets) {
            const mag = makeMesh(`wb_magnet_${mg.tag}`, magnetGeo, mg.mat);
            mag.rotation.x = Math.PI * 0.5;
            mag.position.set(mg.x, mg.y, frontZ + 0.005 * S);
            boardOff.add(mag);
        }

        const backZ = -L.coreD * 0.5 - 0.003 * S;
        const backNote = makeMesh(
            'wb_back_memo_card',
            makeRoundedBox(0.14 * S, 0.17 * S, 0.005 * S, 0.002 * S, 1, 2.5),
            matPaper
        );
        backNote.position.set(-L.boardW * 0.34, L.boardH * 0.22, backZ - 0.003 * S);
        backNote.rotation.z = 0.05;
        const backMag = makeMesh('wb_magnet_b1', magnetGeo, matGreen);
        backMag.rotation.x = -Math.PI * 0.5;
        backMag.position.set(-L.boardW * 0.34, L.boardH * 0.29, backZ - 0.005 * S);
        boardOff.add(backNote, backMag);
        magnetGeo.dispose();

        // Clip-on overhead LED task light bar (localized nightMode accent)
        const lampW = L.boardW * 0.42;
        const lampY = L.boardH * 0.5 + 0.045 * S;
        const lampHood = markNamedPart(makeMesh(
            'wb_task_lamp_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.028 * S, 0.068 * S, 0.010 * S, 2, smooth)),
            matTrim
        ));
        lampHood.position.set(0, lampY, 0.036 * S);
        lampHood.rotation.x = 0.18;
        const lampLens = makeMesh(
            'wb_task_lamp_lens',
            makeRoundedBox(lampW - 0.036 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        );
        lampLens.position.set(0, lampY - 0.013 * S, 0.038 * S);
        lampLens.rotation.x = 0.18;
        boardOff.add(lampHood, lampLens);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `wb_lamp_clamp_${sx > 0 ? 'l' : 'r'}`,
                [sx * (lampW * 0.36), L.boardH * 0.5 - 0.006 * S, 0],
                [sx * (lampW * 0.36), lampY, 0.022 * S],
                0.009 * S,
                matHardware,
                { parent: boardOff, embed: 0.010 * S }
            );
        }
    } else {
        // Subtle status indicator LED on right trunnion when overhead task light is absent
        const statusLed = makeMesh(
            'stand_status_led',
            makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        statusLed.position.set(L.postSpanX, L.boardCenterY + 0.028 * S, L.postD * 0.5 + 0.012 * S);
        animGroup.add(statusLed);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.trayY + 0.018 * S, L.trayZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', boardOff, [0, L.boardH * 0.5, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([lowerBar, midBeam, trayMesh], { name: 'col_wb_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([boardCore, topRail, botRail, leftRail, rightRail], { name: 'col_wb_panel', type: 'box', parentNode: boardOff, layer: 'prop' });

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