// Asset: office_dry_erase_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Double-sided revolving office dry erase board on locking casters with sliding marker tray & LED light bar.
// Rig: hinge_mechanism (board_pivot, drawer_tray_pivot, lever_pivot) | Align: bottom-only

export const meta = {
    id: 'office_dry_erase_board',
    name: 'Office Dry Erase Board',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['writing_surface', 'revolving_board', 'sliding_tray', 'mobile_stand'],
    sceneTags: ['whiteboard', 'dry_erase', 'office', 'furniture', 'presentation', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apple_silver', options: ['apple_silver', 'studio_obsidian', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.36, min: 1.06, max: 1.66, step: 0.10 },
        hasTopLightBar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apple Silver Studio Board',
            values: { colorway: 'apple_silver', accentColor: '', widthSpan: 1.36, hasTopLightBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Huddle Board',
            values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.06, hasTopLightBar: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide War-Room Tilted',
            values: { colorway: 'studio_obsidian', accentColor: '', widthSpan: 1.66, hasTopLightBar: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Sprint Review',
            values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', widthSpan: 1.46, hasTopLightBar: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Oak Stand',
            values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', widthSpan: 1.46, hasTopLightBar: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['office_ergonomic_chair', 'office_standing_desk', 'office_conference_table', 'office_rolling_drawer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apple_silver', 'studio_obsidian', 'nordic_oak'], 'apple_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.06, 1.66, 1.36);
    const hasTopLightBar = options.hasTopLightBar !== undefined ? Boolean(options.hasTopLightBar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopLightBar, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apple_silver: {
            frame: '#C2CBD4', stand: '#3A424D', surface: '#F7F9FC',
            rubber: '#282C34', hardware: '#D4A24C', glow: '#FFF2CC',
            stickyA: '#FFE57F', stickyB: '#80D8FF'
        },
        studio_obsidian: {
            frame: '#3B424E', stand: '#22262E', surface: '#F4F7FA',
            rubber: '#1C1F26', hardware: '#B8C4D0', glow: '#00E5FF',
            stickyA: '#FF8A80', stickyB: '#80D8FF'
        },
        nordic_oak: {
            frame: '#B88D5E', stand: '#454D59', surface: '#FAF8F2',
            rubber: '#2B2F36', hardware: '#D4A24C', glow: '#FF9E2C',
            stickyA: '#FFF176', stickyB: '#A5D6A7'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apple_silver;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isWoodFrame = colorway === 'nordic_oak';
    const sm = roleProfile.smoothness || 2.55;

    const L = strictLayout({
        S,
        boardW: widthSpan * S,
        boardH: 0.88 * S,
        boardThick: 0.030 * S,
        frameBorder: 0.032 * S,
        frameDepth: 0.044 * S,
        boardCenterY: 1.32 * S,
        postGap: 0.056 * S,
        postW: 0.042 * S,
        postD: 0.050 * S,
        footD: 0.58 * S,
        footH: 0.044 * S,
        footY: 0.095 * S,
        rCaster: 0.032 * S,
        casterW: 0.024 * S,
        crossBarLowY: 0.24 * S,
        trayRailY: 0.74 * S,
        trayW: Math.min(widthSpan * 0.62, 0.86) * S,
        trayH: 0.042 * S,
        trayD: 0.115 * S,
        trayStroke: 0.14 * S,
        rAxle: 0.016 * S,
        rKnob: 0.028 * S,
        rMarker: 0.009 * S,
        rMagnet: 0.018 * S,
        hasTopLightBar: hasTopLightBar ? 1 : 0
    });

    const postX = L.boardW * 0.5 + L.postGap;
    const postBotY = L.footY;
    const postTopY = L.boardCenterY + 0.045 * S;
    const postH = postTopY - postBotY;

    const matSurface = makeMat('mat_board_surface', 'primary_surface', {
        color: pal.surface, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.10
    });
    const matFrame = makeMat('mat_board_frame', isWoodFrame ? 'wood_natural' : 'metal_hardware', {
        color: pal.frame,
        roughness: isWoodFrame ? 0.68 : 0.28,
        metalness: isWoodFrame ? 0.04 : 0.54,
        hdrMetalness: isWoodFrame ? 0.08 : 0.88
    });
    const matStand = makeMat('mat_board_stand', 'secondary_trim', {
        color: pal.stand, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78
    });
    const matHardware = makeMat('mat_board_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMarkerWhite = makeMat('mat_marker_barrel', 'primary_surface', {
        color: '#F2F5F8', roughness: 0.36, metalness: 0.04
    });
    const matAccentRed = makeMat('mat_accent_red', 'cloth_accent', {
        color: '#D64550', roughness: 0.44, metalness: 0.04
    });
    const matAccentBlue = makeMat('mat_accent_blue', 'cloth_accent', {
        color: '#2F6FD6', roughness: 0.44, metalness: 0.04
    });
    const matAccentGreen = makeMat('mat_accent_green', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.44, metalness: 0.04
    });
    const matStickyA = makeMat('mat_sticky_a', 'cloth_accent', {
        color: pal.stickyA, roughness: 0.76, metalness: 0.0
    });
    const matStickyB = makeMat('mat_sticky_b', 'cloth_accent', {
        color: pal.stickyB, roughness: 0.76, metalness: 0.0
    });
    const matGlow = makeMat('mat_board_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apple_silver;
        const g = rHex(applied.accentColor, p.glow);
        const wood = applied.colorway === 'nordic_oak';
        if (matByName.mat_board_surface) matByName.mat_board_surface.color.set(p.surface);
        if (matByName.mat_board_frame) {
            matByName.mat_board_frame.color.set(p.frame);
            setBasePbr(matByName.mat_board_frame, {
                roughness: wood ? 0.68 : 0.28,
                metalness: wood ? 0.04 : 0.54,
                hdrMetalness: wood ? 0.08 : 0.88
            });
        }
        if (matByName.mat_board_stand) matByName.mat_board_stand.color.set(p.stand);
        if (matByName.mat_board_hardware) matByName.mat_board_hardware.color.set(p.hardware);
        if (matByName.mat_board_rubber) matByName.mat_board_rubber.color.set(p.rubber);
        if (matByName.mat_sticky_a) matByName.mat_sticky_a.color.set(p.stickyA);
        if (matByName.mat_sticky_b) matByName.mat_sticky_b.color.set(p.stickyB);
        if (matByName.mat_board_glow) {
            matByName.mat_board_glow.color.set(g);
            setDayEmissive(matByName.mat_board_glow, g, 0.22);
            setNightEmissive(matByName.mat_board_glow, g, 1.65);
        }
    });

    // Front (+Z) whiteboard dry-erase diagram decal
    const decalFront = makeCanvasDecal('decal_board_front_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Subtle dot grid
        ctx.fillStyle = 'rgba(130, 148, 170, 0.22)';
        for (let gx = 28; gx < w - 20; gx += 32) {
            for (let gy = 28; gy < h - 20; gy += 32) {
                ctx.beginPath();
                ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        // Header
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Q4 PRODUCT SPRINT', 32, 48, 280);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(32, 58);
        ctx.lineTo(290, 56);
        ctx.stroke();

        // Flowchart boxes on left
        const boxes = [
            { x: 36, y: 88, label: '1. SPEC', col: '#2F6FD6' },
            { x: 164, y: 88, label: '2. BUILD', col: '#3B8C5A' },
            { x: 100, y: 174, label: '3. LAUNCH', col: '#D64550' }
        ];
        ctx.lineWidth = 3.5;
        ctx.font = 'bold 16px sans-serif';
        for (const b of boxes) {
            ctx.strokeStyle = b.col;
            ctx.strokeRect(b.x, b.y, 102, 48);
            ctx.fillStyle = b.col;
            ctx.fillText(b.label, b.x + 10, b.y + 30, 84);
        }
        // Connector arrows
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(138, 112); ctx.lineTo(162, 112);
        ctx.moveTo(215, 136); ctx.lineTo(175, 172);
        ctx.moveTo(86, 136); ctx.lineTo(125, 172);
        ctx.stroke();

        // Right KPI growth chart
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(318, 224); ctx.lineTo(318, 86);
        ctx.moveTo(318, 224); ctx.lineTo(476, 224);
        ctx.stroke();

        const bars = [
            { x: 334, h: 42, col: '#64748B' },
            { x: 368, h: 68, col: '#2F6FD6' },
            { x: 402, h: 94, col: '#3B8C5A' },
            { x: 436, h: 122, col: '#D64550' }
        ];
        for (const bar of bars) {
            ctx.fillStyle = bar.col;
            ctx.fillRect(bar.x, 222 - bar.h, 22, bar.h);
        }
        ctx.strokeStyle = '#D64550';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(342, 176); ctx.lineTo(378, 148); ctx.lineTo(412, 120); ctx.lineTo(448, 92);
        ctx.stroke();

        // Bottom checklist notes
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 15px sans-serif';
        ctx.fillText('[x] API Freeze   [x] QA Pass   [ ] Ship', 36, 272, 430);
    }, { width: 512, height: 320, roughness: 0.22, alphaTest: 0.08, transparent: true });

    // Back (-Z) whiteboard Kanban board decal
    const decalBack = makeCanvasDecal('decal_board_back_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('WEEKLY KANBAN', 32, 44, 240);

        const cols = ['BACKLOG', 'IN PROGRESS', 'DONE'];
        const colX = [32, 186, 340];
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, 60); ctx.lineTo(484, 60);
        ctx.moveTo(176, 60); ctx.lineTo(176, 286);
        ctx.moveTo(330, 60); ctx.lineTo(330, 286);
        ctx.stroke();

        ctx.font = 'bold 16px sans-serif';
        for (let i = 0; i < 3; i++) {
            ctx.fillStyle = i === 0 ? '#D64550' : i === 1 ? '#2F6FD6' : '#3B8C5A';
            ctx.fillText(cols[i], colX[i] + 6, 86, 130);
        }

        const cards = [
            { x: 40, y: 106, col: '#FFE082', t: 'UI Polish' },
            { x: 40, y: 164, col: '#FFAB91', t: 'Sound FX' },
            { x: 194, y: 106, col: '#81D4FA', t: '3D Rigging' },
            { x: 194, y: 164, col: '#81D4FA', t: 'Lighting' },
            { x: 348, y: 106, col: '#A5D6A7', t: 'Core Spec' },
            { x: 348, y: 164, col: '#A5D6A7', t: 'Assets v1' },
            { x: 348, y: 222, col: '#A5D6A7', t: 'Sign-off' }
        ];
        ctx.font = 'bold 14px sans-serif';
        for (const c of cards) {
            ctx.fillStyle = c.col;
            ctx.fillRect(c.x, c.y, 120, 44);
            ctx.strokeStyle = 'rgba(30,41,59,0.35)';
            ctx.lineWidth = 2;
            ctx.strokeRect(c.x, c.y, 120, 44);
            ctx.fillStyle = '#1E293B';
            ctx.fillText(c.t, c.x + 10, c.y + 27, 100);
        }
    }, { width: 512, height: 320, roughness: 0.22, alphaTest: 0.08, transparent: true });

    // ---- 1. Rolling Base Stand, Foot Sleds, Locking Casters & Uprights ----
    const casterWheelGeo = makeLatheProfile([
        [0, -L.casterW * 0.5],
        [L.rCaster * 0.85, -L.casterW * 0.5],
        [L.rCaster, -L.casterW * 0.32],
        [L.rCaster, L.casterW * 0.32],
        [L.rCaster * 0.85, L.casterW * 0.5],
        [0, L.casterW * 0.5]
    ], 14);
    const casterHubGeo = makeLatheProfile([
        [0, -L.casterW * 0.56],
        [L.rCaster * 0.42, -L.casterW * 0.56],
        [L.rCaster * 0.42, L.casterW * 0.56],
        [0, L.casterW * 0.56]
    ], 10);
    const trunnionGeo = makeLatheProfile([
        [0, -0.028 * S], [0.036 * S, -0.028 * S], [0.040 * S, -0.020 * S],
        [0.040 * S, 0.020 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.65, 0], [L.rKnob, 0.012 * S],
        [L.rKnob, 0.028 * S], [L.rKnob * 0.78, 0.034 * S], [0, 0.034 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const px = sx * postX;

        const footBar = markNamedPart(makeMesh(
            `stand_foot_${sTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH, L.footD, 0.012 * S, 2, sm)),
            matStand
        ));
        footBar.position.set(px, L.footY, 0);
        animGroup.add(footBar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cz = sz * (L.footD * 0.5 - 0.055 * S);

            const cap = makeMesh(
                `foot_cap_${sTag}_${zTag}`,
                makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.026 * S, 0.008 * S, 1, 2.5),
                matRubber
            );
            cap.position.set(px, L.footY, sz * (L.footD * 0.5 + 0.006 * S));
            animGroup.add(cap);

            const fork = makeMesh(
                `caster_fork_${sTag}_${zTag}`,
                makeRoundedBox(0.036 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, 2.5),
                matHardware
            );
            fork.position.set(px, L.rCaster + 0.034 * S, cz);
            animGroup.add(fork);

            const wheel = markNamedPart(makeMesh(`caster_wheel_${sTag}_${zTag}`, casterWheelGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(px, L.rCaster, cz);
            const hub = makeMesh(`caster_hub_${sTag}_${zTag}`, casterHubGeo, matHardware);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(px, L.rCaster, cz);
            const lockTab = makeMesh(
                `caster_lock_${sTag}_${zTag}`,
                makeRoundedBox(0.028 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.5),
                matRubber
            );
            lockTab.position.set(px, L.rCaster + 0.020 * S, cz + sz * 0.024 * S);
            lockTab.rotation.x = sz * 0.35;
            animGroup.add(wheel, hub, lockTab);
        }

        // Main vertical upright column
        const post = markNamedPart(makeMesh(
            `stand_post_${sTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.011 * S, 2, sm)),
            matStand
        ));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        // Front & rear diagonal gusset braces for industrial stability
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `stand_gusset_${sTag}_${sz > 0 ? 'f' : 'b'}`,
                [px, L.footY + 0.012 * S, sz * (L.footD * 0.5 - 0.12 * S)],
                [px, L.footY + 0.22 * S, sz * 0.015 * S],
                0.013 * S,
                matStand,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        // Top trunnion bearing & tension knob
        const trunnion = markNamedPart(makeMesh(`trunnion_housing_${sTag}`, trunnionGeo, matStand));
        trunnion.rotation.z = Math.PI * 0.5;
        trunnion.position.set(px, L.boardCenterY, 0);
        const knob = makeMesh(`trunnion_knob_${sTag}`, knobGeo, matHardware);
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(px + sx * 0.026 * S, L.boardCenterY, 0);
        animGroup.add(trunnion, knob);
    }

    casterWheelGeo.dispose();
    casterHubGeo.dispose();
    trunnionGeo.dispose();
    knobGeo.dispose();

    // Horizontal lower H-crossbar & mid tray support rail
    const spanW = postX * 2 - L.postW * 0.6;
    const lowCrossbar = markNamedPart(makeMesh(
        'stand_lower_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.036 * S, 0.036 * S, 0.009 * S, 2, sm)),
        matStand
    ));
    lowCrossbar.position.set(0, L.crossBarLowY, 0);

    const trayRail = markNamedPart(makeMesh(
        'stand_tray_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.038 * S, 0.044 * S, 0.009 * S, 2, sm)),
        matStand
    ));
    trayRail.position.set(0, L.trayRailY, 0);
    animGroup.add(lowCrossbar, trayRail);

    // ---- 2. Spring-Lock Release Lever (Right Upright) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-postX, L.boardCenterY - 0.14 * S, 0.024 * S], {
        role: 'lock_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-45, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.52, 0, 0] });
    const leverBracket = makeMesh('lever_bracket', makeRoundedBox(0.030 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5), matHardware);
    const leverArm = makeMesh('lever_arm', makeRoundedBox(0.014 * S, 0.014 * S, 0.085 * S, 0.004 * S, 1, 2.5), matHardware);
    leverArm.position.set(0, 0, 0.040 * S);
    const leverGrip = makeMesh('lever_grip', makeRoundedBox(0.024 * S, 0.024 * S, 0.034 * S, 0.008 * S, 2, 2.4), matAccentRed);
    leverGrip.position.set(0, 0, 0.082 * S);
    leverOff.add(leverBracket, leverArm, leverGrip);

    // ---- 3. Revolving Double-Sided Dry Erase Board (board_pivot) ----
    const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.boardCenterY, 0], {
        role: 'board_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-180, 180] }, defaultOpenRatio: openAmount
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [-openAmount * 0.48, 0, 0] });

    const innerW = L.boardW - L.frameBorder * 1.4;
    const innerH = L.boardH - L.frameBorder * 1.4;

    const boardCore = markNamedPart(makeMesh(
        'board_surface_core',
        makeRoundedBox(innerW, innerH, L.boardThick, 0.005 * S, 1, 2.6),
        matSurface
    ));
    boardOff.add(boardCore);

    // Mount front (+Z) and back (-Z) dry-erase decals directly on unobstructed porcelain faces
    mountSurfaceDecal('decal_board_front', boardCore, decalFront, [innerW * 0.92, innerH * 0.90], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });
    mountSurfaceDecal('decal_board_back', boardCore, decalBack, [innerW * 0.92, innerH * 0.90], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardOff
    });

    // 4 Perimeter frame rails + 4 chunky corner bumpers
    const frameTop = markNamedPart(makeMesh(
        'board_frame_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.02 * S, L.frameBorder, L.frameDepth, 0.008 * S, 2, sm)),
        matFrame
    ));
    frameTop.position.set(0, L.boardH * 0.5 - L.frameBorder * 0.5, 0);

    const frameBot = markNamedPart(makeMesh(
        'board_frame_bot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.02 * S, L.frameBorder, L.frameDepth, 0.008 * S, 2, sm)),
        matFrame
    ));
    frameBot.position.set(0, -L.boardH * 0.5 + L.frameBorder * 0.5, 0);

    const frameL = makeMesh(
        'board_frame_l',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameBorder, L.boardH - 0.02 * S, L.frameDepth, 0.008 * S, 2, sm)),
        matFrame
    );
    frameL.position.set(L.boardW * 0.5 - L.frameBorder * 0.5, 0, 0);

    const frameR = makeMesh(
        'board_frame_r',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameBorder, L.boardH - 0.02 * S, L.frameDepth, 0.008 * S, 2, sm)),
        matFrame
    );
    frameR.position.set(-L.boardW * 0.5 + L.frameBorder * 0.5, 0, 0);
    boardOff.add(frameTop, frameBot, frameL, frameR);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cTag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
            const corner = makeMesh(
                `board_corner_${cTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.frameBorder + 0.012 * S, L.frameBorder + 0.012 * S, L.frameDepth + 0.008 * S, 0.011 * S, 2, 2.4)),
                matStand
            );
            corner.position.set(sx * (L.boardW * 0.5 - L.frameBorder * 0.45), sy * (L.boardH * 0.5 - L.frameBorder * 0.45), 0);
            boardOff.add(corner);
        }
        // Trunnion steel axle pins bridging board frame into stand uprights
        makeStrutBetween(
            `board_axle_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.boardW * 0.5 - 0.02 * S), 0, 0],
            [sx * (postX + 0.015 * S), 0, 0],
            L.rAxle,
            matHardware,
            { parent: boardOff, embed: 0.018 * S }
        );
    }

    // Flip-chart top paper clamps
    for (const sx of [-1, 1]) {
        const clip = makeMesh(
            `board_paper_clip_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, L.frameDepth + 0.018 * S, 0.006 * S, 1, 2.5)),
            matHardware
        );
        clip.position.set(sx * L.boardW * 0.24, L.boardH * 0.5 + 0.006 * S, 0);
        boardOff.add(clip);
    }

    // Asymmetric magnetic accents & sticky notes on front face (+Z)
    const magnetGeo = makeLatheProfile([
        [0, 0], [L.rMagnet, 0], [L.rMagnet, 0.008 * S],
        [L.rMagnet * 0.82, 0.013 * S], [0, 0.013 * S]
    ], 12);
    const magnetSpecs = [
        { name: 'board_magnet_1', x: L.boardW * 0.37, y: L.boardH * 0.30, mat: matAccentRed },
        { name: 'board_magnet_2', x: L.boardW * 0.31, y: L.boardH * 0.32, mat: matAccentBlue },
        { name: 'board_magnet_3', x: -L.boardW * 0.38, y: -L.boardH * 0.28, mat: matAccentGreen }
    ];
    for (const m of magnetSpecs) {
        const mag = makeMesh(m.name, magnetGeo, m.mat);
        mag.rotation.x = Math.PI * 0.5;
        mag.position.set(m.x, m.y, L.boardThick * 0.5 + 0.004 * S);
        boardOff.add(mag);
    }
    magnetGeo.dispose();

    const sticky1 = makeMesh('board_sticky_1', makeRoundedBox(0.082 * S, 0.082 * S, 0.004 * S, 0.002 * S, 1, 2.6), matStickyA);
    sticky1.position.set(L.boardW * 0.36, L.boardH * 0.24, L.boardThick * 0.5 + 0.007 * S);
    sticky1.rotation.z = -0.06;
    const sticky2 = makeMesh('board_sticky_2', makeRoundedBox(0.082 * S, 0.082 * S, 0.004 * S, 0.002 * S, 1, 2.6), matStickyB);
    sticky2.position.set(-L.boardW * 0.36, -L.boardH * 0.30, L.boardThick * 0.5 + 0.007 * S);
    sticky2.rotation.z = 0.05;
    boardOff.add(sticky1, sticky2);

    // Optional overhead presentation LED light bar (structure knob)
    if (hasTopLightBar) {
        const barW = L.boardW * 0.58;
        const barY = L.boardH * 0.5 + 0.125 * S;
        const barZ = 0.14 * S;

        for (const sx of [-1, 1]) {
            const ax = sx * (barW * 0.36);
            makeStrutBetween(
                `light_arm_up_${sx > 0 ? 'l' : 'r'}`,
                [ax, L.boardH * 0.5 - 0.005 * S, 0],
                [ax, barY, 0.015 * S],
                0.009 * S,
                matStand,
                { parent: boardOff, embed: 0.012 * S }
            );
            makeStrutBetween(
                `light_arm_fwd_${sx > 0 ? 'l' : 'r'}`,
                [ax, barY, 0.010 * S],
                [ax, barY - 0.012 * S, barZ],
                0.009 * S,
                matStand,
                { parent: boardOff, embed: 0.012 * S }
            );
        }

        const lightHousing = markNamedPart(makeMesh(
            'board_light_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.026 * S, 0.044 * S, 0.009 * S, 2, sm)),
            matStand
        ));
        lightHousing.position.set(0, barY - 0.012 * S, barZ + 0.008 * S);
        lightHousing.rotation.x = 0.28;

        const lightStrip = markNamedPart(makeMesh(
            'board_light_led',
            makeRoundedBox(barW - 0.036 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        ));
        lightStrip.position.set(0, barY - 0.023 * S, barZ + 0.004 * S);
        lightStrip.rotation.x = 0.28;
        boardOff.add(lightHousing, lightStrip);
    }

    // ---- 4. Sliding Marker & Eraser Tray (prismatic_slide) ----
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayRailY, 0.024 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'board_marker_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.68, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    trayBox.position.set(0, 0, L.trayD * 0.5 - 0.004 * S);

    const trayPull = makeMesh(
        'board_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
        matHardware
    );
    trayPull.position.set(0, 0, L.trayD + 0.002 * S);
    trayOff.add(trayBox, trayPull);

    // Dry-erase markers & magnetic felt eraser resting inside tray trough
    const trayFloorY = -L.trayH * 0.5 + (L.trayH * 0.32);
    const markerBodyGeo = makeLatheProfile([
        [0, 0], [L.rMarker, 0], [L.rMarker, 0.095 * S], [L.rMarker * 0.88, 0.102 * S], [0, 0.102 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
        [0, 0], [L.rMarker * 1.08, 0], [L.rMarker * 1.08, 0.036 * S], [L.rMarker * 0.92, 0.040 * S], [0, 0.040 * S]
    ], 10);

    const markerSpecs = [
        { name: 'marker_red', x: -L.trayW * 0.24, z: L.trayD * 0.36, yaw: 0.04, capMat: matAccentRed },
        { name: 'marker_blue', x: -L.trayW * 0.06, z: L.trayD * 0.54, yaw: -0.05, capMat: matAccentBlue },
        { name: 'marker_green', x: L.trayW * 0.12, z: L.trayD * 0.38, yaw: 0.03, capMat: matAccentGreen }
    ];
    for (const mk of markerSpecs) {
        const body = makeMesh(`${mk.name}_body`, markerBodyGeo, matMarkerWhite);
        body.rotation.set(0, mk.yaw, -Math.PI * 0.5);
        body.position.set(mk.x - 0.055 * S, trayFloorY + L.rMarker, mk.z);
        const cap = makeMesh(`${mk.name}_cap`, markerCapGeo, mk.capMat);
        cap.rotation.set(0, mk.yaw, -Math.PI * 0.5);
        cap.position.set(mk.x + 0.042 * S, trayFloorY + L.rMarker, mk.z - Math.sin(mk.yaw) * 0.097 * S);
        trayOff.add(body, cap);
    }
    markerBodyGeo.dispose();
    markerCapGeo.dispose();

    const eraserBody = markNamedPart(makeMesh(
        'board_eraser_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.048 * S, 0.008 * S, 2, 2.4)),
        matStand
    ));
    eraserBody.position.set(L.trayW * 0.30, trayFloorY + 0.020 * S, L.trayD * 0.48);
    eraserBody.rotation.y = -0.06;
    const eraserFelt = makeMesh(
        'board_eraser_felt',
        makeRoundedBox(0.112 * S, 0.010 * S, 0.045 * S, 0.003 * S, 1, 2.6),
        matRubber
    );
    eraserFelt.position.set(L.trayW * 0.30, trayFloorY + 0.005 * S, L.trayD * 0.48);
    eraserFelt.rotation.y = -0.06;
    trayOff.add(eraserBody, eraserFelt);

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('tabletop_center', trayOff, [0, L.trayH * 0.5, L.trayD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, trayFloorY + 0.01 * S, L.trayD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', boardOff, [0, L.boardH * 0.5 + 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_board_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boardOff, { name: 'col_board_panel', type: 'box', parentNode: boardOff, layer: 'prop' });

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