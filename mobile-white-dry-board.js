// Asset: mobile_white_dry_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Double-Sided Revolving Dry-Erase Board
// Primary: Mitered anodized frame + dual glossy enamel plates + H-stand casters | Articulation: X-tilt board + Z-slide supply tray

export const meta = {
    id: 'mobile_white_dry_board',
    name: 'Mobile White Dry-Erase Board',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['whiteboard', 'presentation_board', 'tilting_panel', 'mobile_stand', 'marker_tray'],
    sceneTags: ['whiteboard', 'dry_erase', 'office', 'classroom', 'presentation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_silver', options: ['studio_silver', 'graphite_pro', 'warm_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        hasAccessoryKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Silver Whiteboard', values: { colorway: 'studio_silver', accentColor: '', widthSpan: 1.35, hasAccessoryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Huddle Board', values: { colorway: 'studio_silver', accentColor: '', widthSpan: 1.05, hasAccessoryKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Presentation Tilted', values: { colorway: 'graphite_pro', accentColor: '', widthSpan: 1.65, hasAccessoryKit: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Sprint Mode', values: { colorway: 'graphite_pro', accentColor: '#00E5FF', widthSpan: 1.50, hasAccessoryKit: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Warm Oak Clean Board', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', widthSpan: 1.20, hasAccessoryKit: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'rolling_office_chair', 'conference_projector_cart', 'standing_flip_chart_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_silver', 'graphite_pro', 'warm_oak'], 'studio_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.05, 1.65, 1.35);
    const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasAccessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const PALETTES = {
        studio_silver: {
            enamel: '#F6F8FA', frame: '#C2CCD6', stand: '#46505C', trim: '#2E343D',
            accent: '#2F6FD6', knob: '#3A414A', glow: '#FFF6E0'
        },
        graphite_pro: {
            enamel: '#F3F6F9', frame: '#3C434E', stand: '#262B33', trim: '#B8C4D0',
            accent: '#00B8D4', knob: '#D4A24C', glow: '#00E5FF'
        },
        warm_oak: {
            enamel: '#FAF7F0', frame: '#B6895B', stand: '#4E443B', trim: '#D4A24C',
            accent: '#3B8C5A', knob: '#6E4726', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_silver;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.032 * S;
    const sledY = rWheel * 2 + 0.026 * S;
    const boardW = widthSpan * S;
    const boardH = 0.92 * S;
    const boardD = 0.036 * S;
    const frameRim = 0.034 * S;

    const L = strictLayout({
        S, boardW, boardH, boardD, frameRim,
        innerW: boardW - frameRim * 2,
        innerH: boardH - frameRim * 2,
        boardCenterY: 1.34 * S,
        postX: boardW * 0.5 + 0.048 * S,
        postW: 0.042 * S,
        postD: 0.046 * S,
        postTopY: 1.83 * S,
        sledY,
        sledLen: 0.58 * S,
        sledH: 0.038 * S,
        sledW: 0.052 * S,
        rWheel,
        wheelW: 0.024 * S,
        lowBarY: 0.25 * S,
        midBarY: 0.56 * S,
        ledgeY: 0.80 * S,
        ledgeZ: 0.056 * S,
        ledgeD: 0.072 * S,
        drawerW: Math.min(0.56 * S, boardW * 0.48),
        drawerH: 0.078 * S,
        drawerD: 0.22 * S,
        drawerStroke: 0.16 * S,
        lightBarY: 1.91 * S,
        lightBarZ: 0.15 * S,
        rTrunnion: 0.022 * S,
        rKnob: 0.030 * S,
        rMarker: 0.009 * S,
        rMagnet: 0.017 * S
    });

    const isWoodFrame = colorway === 'warm_oak';
    const matEnamel = makeMat('mat_board_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matFrame = makeMat('mat_board_frame', isWoodFrame ? 'wood_natural' : 'metal_hardware', {
        color: pal.frame, roughness: isWoodFrame ? 0.68 : 0.26, metalness: isWoodFrame ? 0.04 : 0.56,
        hdrMetalness: isWoodFrame ? 0.06 : 0.88, weathering: 'subtle'
    });
    const matStand = makeMat('mat_stand_metal', 'secondary_trim', {
        color: pal.stand, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matHardware = makeMat('mat_board_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_caster_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_board_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.42, metalness: 0.04
    });
    const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
        color: '#3D444E', roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMarkerRed = makeMat('mat_marker_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.38, metalness: 0.04 });
    const matMarkerBlue = makeMat('mat_marker_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.38, metalness: 0.04 });
    const matMarkerGreen = makeMat('mat_marker_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.38, metalness: 0.04 });
    const matMarkerBody = makeMat('mat_marker_body', 'primary_surface', { color: '#EEF2F6', roughness: 0.36, metalness: 0.02 });
    const matNoteYellow = makeMat('mat_note_yellow', 'cloth_accent', { color: '#FFE57F', roughness: 0.86, metalness: 0.01 });
    const matNoteMint = makeMat('mat_note_mint', 'cloth_accent', { color: '#A7F3D0', roughness: 0.86, metalness: 0.01 });
    const matGlow = makeMat('mat_board_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('decal_whiteboard_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(130, 145, 162, 0.26)';
        for (let gx = 28; gx < w - 20; gx += 28) {
            for (let gy = 28; gy < h - 20; gy += 28) {
                ctx.beginPath();
                ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = '#243447';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('Q4 PRODUCT SPRINT', 32, 54, w - 64);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(32, 66);
        ctx.lineTo(310, 66);
        ctx.stroke();

        const boxes = [
            { x: 36, y: 102, bw: 118, bh: 64, col: '#2F6FD6', label: 'IDEATE' },
            { x: 196, y: 102, bw: 118, bh: 64, col: '#3B8C5A', label: 'BUILD' },
            { x: 356, y: 102, bw: 118, bh: 64, col: '#C93B4B', label: 'LAUNCH' }
        ];
        for (const b of boxes) {
            ctx.strokeStyle = b.col;
            ctx.lineWidth = 4;
            ctx.strokeRect(b.x, b.y, b.bw, b.bh);
            ctx.fillStyle = b.col;
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(b.label, b.x + 16, b.y + 39, b.bw - 24);
        }
        ctx.strokeStyle = '#364152';
        ctx.lineWidth = 3.5;
        for (const ax of [156, 316]) {
            ctx.beginPath();
            ctx.moveTo(ax, 134);
            ctx.lineTo(ax + 34, 134);
            ctx.lineTo(ax + 24, 125);
            ctx.moveTo(ax + 34, 134);
            ctx.lineTo(ax + 24, 143);
            ctx.stroke();
        }

        ctx.fillStyle = '#243447';
        ctx.font = 'bold 19px sans-serif';
        ctx.fillText('METRICS', 42, 218, 160);
        const bars = [
            { x: 46, bh: 54, col: '#2F6FD6' },
            { x: 84, bh: 82, col: '#3B8C5A' },
            { x: 122, bh: 104, col: '#FF9E2C' },
            { x: 160, bh: 120, col: '#C93B4B' }
        ];
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(36, 352);
        ctx.lineTo(206, 352);
        ctx.moveTo(36, 352);
        ctx.lineTo(36, 228);
        ctx.stroke();
        for (const bar of bars) {
            ctx.fillStyle = bar.col;
            ctx.fillRect(bar.x, 350 - bar.bh, 24, bar.bh);
        }

        const tasks = ['API v1.0 Spec', 'UX Prototype', 'QA Sign-off'];
        ctx.font = 'bold 18px sans-serif';
        tasks.forEach((t, idx) => {
            const ty = 240 + idx * 40;
            ctx.strokeStyle = '#3B8C5A';
            ctx.lineWidth = 3;
            ctx.strokeRect(248, ty - 18, 20, 20);
            ctx.beginPath();
            ctx.moveTo(252, ty - 8);
            ctx.lineTo(257, ty - 2);
            ctx.lineTo(266, ty - 15);
            ctx.stroke();
            ctx.fillStyle = '#243447';
            ctx.fillText(t, 280, ty, 195);
        });
    }, { width: 512, height: 384, roughness: 0.18, metalness: 0.02, transparent: true });

    const matDecalBack = makeCanvasDecal('decal_whiteboard_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#243447';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('WEEKLY KANBAN', 32, 50, w - 64);
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, 68);
        ctx.lineTo(w - 28, 68);
        ctx.moveTo(174, 72);
        ctx.lineTo(174, h - 28);
        ctx.moveTo(338, 72);
        ctx.lineTo(338, h - 28);
        ctx.stroke();

        const cols = [
            { x: 44, title: 'TO DO', col: '#C93B4B', cards: 3 },
            { x: 200, title: 'IN PROGRESS', col: '#2F6FD6', cards: 2 },
            { x: 368, title: 'DONE', col: '#3B8C5A', cards: 3 }
        ];
        for (const c of cols) {
            ctx.fillStyle = c.col;
            ctx.font = 'bold 17px sans-serif';
            ctx.fillText(c.title, c.x, 96, 128);
            for (let k = 0; k < c.cards; k++) {
                ctx.strokeStyle = c.col;
                ctx.lineWidth = 3;
                ctx.strokeRect(c.x, 114 + k * 74, 112, 54);
                ctx.strokeStyle = '#64748B';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(c.x + 12, 134 + k * 74);
                ctx.lineTo(c.x + 92, 134 + k * 74);
                ctx.moveTo(c.x + 12, 150 + k * 74);
                ctx.lineTo(c.x + 74, 150 + k * 74);
                ctx.stroke();
            }
        }
    }, { width: 512, height: 384, roughness: 0.18, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        const oakMode = applied.colorway === 'warm_oak';
        if (matByName.mat_board_enamel) matByName.mat_board_enamel.color.set(p.enamel);
        if (matByName.mat_board_frame) {
            matByName.mat_board_frame.color.set(p.frame);
            setBasePbr(matByName.mat_board_frame, { roughness: oakMode ? 0.68 : 0.26, metalness: oakMode ? 0.04 : 0.56, hdrMetalness: oakMode ? 0.06 : 0.88 });
        }
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.stand);
        if (matByName.mat_board_hardware) matByName.mat_board_hardware.color.set(p.trim);
        if (matByName.mat_board_accent) matByName.mat_board_accent.color.set(aHex);
        if (matByName.mat_board_glow) {
            matByName.mat_board_glow.color.set(gHex);
            setDayEmissive(matByName.mat_board_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_board_glow, gHex, 1.55);
        }
    });

    // ---- 1. Rolling H-Stand Base, Uprights & 4 Locking Casters ----
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.88, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.32],
        [L.rWheel, L.wheelW * 0.32], [L.rWheel * 0.88, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 12);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.58], [L.rWheel * 0.45, -L.wheelW * 0.58],
        [L.rWheel * 0.45, L.wheelW * 0.58], [0, L.wheelW * 0.58]
    ], 10);
    hubGeo.rotateZ(Math.PI * 0.5);

    const postH = L.postTopY - L.sledY;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.postX;

        const sled = markNamedPart(makeMesh(
            `stand_sled_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledLen, 0.012 * S, 2, smooth)),
            matStand
        ));
        sled.position.set(px, L.sledY, 0);
        animGroup.add(sled);

        const post = markNamedPart(makeMesh(
            `stand_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.010 * S, 2, smooth)),
            matStand
        ));
        post.position.set(px, L.sledY + postH * 0.5, 0);
        animGroup.add(post);

        const postCap = makeMesh(
            `stand_post_cap_${tag}`,
            makeRoundedBox(L.postW * 1.12, 0.022 * S, L.postD * 1.12, 0.008 * S, 2, smooth),
            matRubber
        );
        postCap.position.set(px, L.postTopY + 0.006 * S, 0);
        animGroup.add(postCap);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cz = sz * (L.sledLen * 0.5 - 0.055 * S);

            makeStrutBetween(
                `stand_gusset_${tag}_${zTag}`,
                [px, L.sledY + 0.008 * S, sz * (L.sledLen * 0.34)],
                [px, L.lowBarY + 0.06 * S, sz * 0.01 * S],
                [0.014 * S, 0.012 * S],
                matStand,
                { parent: animGroup, embed: 0.014 * S }
            );

            const fork = makeMesh(
                `caster_fork_${tag}_${zTag}`,
                makeRoundedBox(L.wheelW + 0.018 * S, L.rWheel * 1.35, 0.030 * S, 0.006 * S, 1, 2.5),
                matHardware
            );
            fork.position.set(px, L.rWheel * 1.55, cz);
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}_${zTag}`, wheelGeo, matRubber));
            wheel.position.set(px, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${tag}_${zTag}`, hubGeo, matHardware);
            hub.position.set(px, L.rWheel, cz);
            const brake = makeMesh(
                `caster_brake_${tag}_${zTag}`,
                makeRoundedBox(0.022 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.5),
                matAccent
            );
            brake.position.set(px, L.rWheel * 1.58, cz + sz * 0.022 * S);
            brake.rotation.x = sz * 0.25;
            animGroup.add(fork, wheel, hub, brake);
        }
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    const barSpan = L.postX * 2 - 0.01 * S;
    const lowBar = markNamedPart(makeMesh(
        'stand_crossbar_low',
        makeRoundedBox(barSpan, 0.034 * S, 0.036 * S, 0.008 * S, 2, smooth),
        matStand
    ));
    lowBar.position.set(0, L.lowBarY, 0);
    const midBar = markNamedPart(makeMesh(
        'stand_crossbar_mid',
        makeRoundedBox(barSpan, 0.036 * S, 0.042 * S, 0.008 * S, 2, smooth),
        matStand
    ));
    midBar.position.set(0, L.midBarY, 0);
    animGroup.add(lowBar, midBar);

    // ---- 2. Full-Width Front Marker Ledge (Mounted to Uprights Below Board Sweep) ----
    const ledgeW = L.boardW + 0.04 * S;
    const markerLedge = markNamedPart(makeMesh(
        'board_marker_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(ledgeW, 0.018 * S, L.ledgeD, 0.005 * S, 2, smooth)),
        matFrame
    ));
    markerLedge.position.set(0, L.ledgeY, L.ledgeZ);
    const ledgeLip = makeMesh(
        'board_marker_lip',
        makeRoundedBox(ledgeW, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matFrame
    );
    ledgeLip.position.set(0, L.ledgeY + 0.012 * S, L.ledgeZ + L.ledgeD * 0.5 - 0.006 * S);
    animGroup.add(markerLedge, ledgeLip);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bracket = makeMesh(
            `ledge_bracket_${tag}`,
            makeRoundedBox(0.026 * S, 0.034 * S, L.ledgeZ + 0.024 * S, 0.006 * S, 1, 2.5),
            matStand
        );
        bracket.position.set(sx * L.postX, L.ledgeY - 0.008 * S, L.ledgeZ * 0.5);
        animGroup.add(bracket);
    }

    // ---- 3. Prismatic Pull-Out Supply Tray Under Mid Crossbar ----
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, L.midBarY - 0.052 * S, L.drawerD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const trayBox = markNamedPart(makeMesh(
        'supply_tray_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matStand
    ));
    trayBox.position.set(0, 0, -L.drawerD * 0.5);
    const trayFront = makeMesh(
        'supply_tray_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, 2, smooth)),
        matFrame
    );
    trayFront.position.set(0, 0, 0.006 * S);
    const trayPull = makeMesh(
        'supply_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
        matHardware
    );
    trayPull.position.set(0, 0, 0.020 * S);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.044 * S],
        [0.012 * S, 0.056 * S], [0.012 * S, 0.068 * S], [0, 0.068 * S]
    ], 10);
    const cleanerBottle = makeMesh('tray_cleaner_bottle', bottleGeo, matMarkerBody);
    cleanerBottle.position.set(-L.drawerW * 0.24, -L.drawerH * 0.24, -L.drawerD * 0.52);
    cleanerBottle.rotation.set(Math.PI * 0.5, 0, 0.14);
    const sprayHead = makeMesh('tray_cleaner_cap', makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.5), matAccent);
    sprayHead.position.set(-L.drawerW * 0.23, -L.drawerH * 0.24, -L.drawerD * 0.52 + 0.074 * S);
    bottleGeo.dispose();

    const trayRag = makeMesh('tray_microfiber_cloth', makeRoundedBox(0.14 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.3), matAccent);
    trayRag.position.set(L.drawerW * 0.18, -L.drawerH * 0.22, -L.drawerD * 0.50);
    trayRag.rotation.y = -0.08;
    trayOff.add(trayBox, trayFront, trayPull, cleanerBottle, sprayHead, trayRag);

    // ---- 4. Revolving Double-Sided Whiteboard Assembly (X-Axis Trunnion Pivot) ----
    const boardTiltPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.boardCenterY, 0], {
        role: 'board_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-180, 180] }, defaultOpenRatio: openAmount
    }));
    const boardTiltOff = makeOffsetGroup(boardTiltPivot, 'board_tilt_offset', { rot: [-openAmount * 0.42, 0, 0] });

    const railHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameRim, L.boardD, 0.008 * S, 2, smooth));
    const railVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRim, L.boardH - L.frameRim * 1.4, L.boardD, 0.008 * S, 2, smooth));
    const bumperGeo = makeRoundedBox(L.frameRim * 1.24, L.frameRim * 1.24, L.boardD + 0.008 * S, 0.012 * S, 2, 2.3);

    const railTop = markNamedPart(makeMesh('board_frame_top', railHorizGeo, matFrame));
    railTop.position.set(0, L.boardH * 0.5 - L.frameRim * 0.5, 0);
    const railBot = markNamedPart(makeMesh('board_frame_bot', railHorizGeo, matFrame));
    railBot.position.set(0, -L.boardH * 0.5 + L.frameRim * 0.5, 0);
    const railL = makeMesh('board_frame_l', railVertGeo, matFrame);
    railL.position.set(L.boardW * 0.5 - L.frameRim * 0.5, 0, 0);
    const railR = makeMesh('board_frame_r', railVertGeo, matFrame);
    railR.position.set(-L.boardW * 0.5 + L.frameRim * 0.5, 0, 0);
    boardTiltOff.add(railTop, railBot, railL, railR);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const corner = makeMesh(`board_corner_${cTag}`, bumperGeo, matRubber);
            corner.position.set(sx * (L.boardW * 0.5 - L.frameRim * 0.42), sy * (L.boardH * 0.5 - L.frameRim * 0.42), 0);
            boardTiltOff.add(corner);
        }
    }
    railHorizGeo.dispose();
    railVertGeo.dispose();
    bumperGeo.dispose();

    const plateThick = 0.010 * S;
    const plateCore = makeMesh('board_core_substrate', makeRoundedBox(L.innerW + 0.012 * S, L.innerH + 0.012 * S, L.boardD * 0.42, 0.003 * S, 1, 2.5), matStand);
    const frontPlate = markNamedPart(makeMesh('board_enamel_front', makeRoundedBox(L.innerW + 0.010 * S, L.innerH + 0.010 * S, plateThick, 0.003 * S, 1, 2.5), matEnamel));
    frontPlate.position.set(0, 0, L.boardD * 0.5 - plateThick * 0.5 - 0.006 * S);
    const backPlate = markNamedPart(makeMesh('board_enamel_back', makeRoundedBox(L.innerW + 0.010 * S, L.innerH + 0.010 * S, plateThick, 0.003 * S, 1, 2.5), matEnamel));
    backPlate.position.set(0, 0, -L.boardD * 0.5 + plateThick * 0.5 + 0.006 * S);
    boardTiltOff.add(plateCore, frontPlate, backPlate);

    mountSurfaceDecal('decal_board_front_art', frontPlate, matDecalFront, [L.innerW * 0.92, L.innerH * 0.90], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardTiltOff
    });
    mountSurfaceDecal('decal_board_back_art', backPlate, matDecalBack, [L.innerW * 0.92, L.innerH * 0.90], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardTiltOff
    });

    // Side Trunnion Hubs & Fluted Tension Lock Knobs
    const knobPts = makeCogPoints(8, L.rKnob, L.rKnob * 0.80, 0.48);
    const knobGeo = makeBeveledExtrude(knobPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
    const hubLathe = makeLatheProfile([
        [0, 0], [L.rTrunnion, 0], [L.rTrunnion, 0.056 * S], [0, 0.056 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const trunnion = makeMesh(`trunnion_hub_${tag}`, hubLathe, matHardware);
        trunnion.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        trunnion.position.set(sx * (L.boardW * 0.5 - 0.008 * S), L.boardCenterY, 0);

        const knob = markNamedPart(makeMesh(`tension_knob_${tag}`, knobGeo, matRubber));
        knob.position.set(sx * (L.postX + L.postW * 0.5 + 0.012 * S), L.boardCenterY, 0);

        const knobCap = makeMesh(`tension_knob_cap_${tag}`, makeRoundedBox(0.010 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5), matAccent);
        knobCap.position.set(sx * (L.postX + L.postW * 0.5 + 0.024 * S), L.boardCenterY, 0);
        animGroup.add(trunnion, knob, knobCap);
    }
    knobGeo.dispose();
    hubLathe.dispose();

    // ---- 5. Overhead Presentation LED Light Bar (Clears Full 180-Deg Board Flip) ----
    const barW = L.boardW * 0.72;
    const lightHousing = markNamedPart(makeMesh(
        'light_bar_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.026 * S, 0.044 * S, 0.009 * S, 2, smooth)),
        matStand
    ));
    lightHousing.position.set(0, L.lightBarY, L.lightBarZ);
    const lightDiffuser = makeMesh(
        'light_bar_diffuser',
        makeRoundedBox(barW * 0.90, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    lightDiffuser.position.set(0, L.lightBarY - 0.012 * S, L.lightBarZ - 0.004 * S);
    animGroup.add(lightHousing, lightDiffuser);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `light_arm_up_${tag}`,
            [sx * L.postX, L.postTopY - 0.015 * S, 0],
            [sx * (barW * 0.44), L.lightBarY, 0.02 * S],
            0.009 * S,
            matHardware,
            { parent: animGroup, embed: 0.012 * S }
        );
        makeStrutBetween(
            `light_arm_fwd_${tag}`,
            [sx * (barW * 0.44), L.lightBarY, 0.02 * S],
            [sx * (barW * 0.44), L.lightBarY, L.lightBarZ],
            0.009 * S,
            matHardware,
            { parent: animGroup, embed: 0.012 * S }
        );
    }

    // ---- 6. Optional Accessory Kit (Markers, Eraser, Magnets, Sticky Notes, Paper Clips) ----
    if (hasAccessoryKit) {
        const markerBarrelGeo = makeLatheProfile([
            [0, 0], [L.rMarker * 0.90, 0], [L.rMarker, 0.012 * S],
            [L.rMarker, 0.095 * S], [L.rMarker * 0.85, 0.100 * S], [0, 0.100 * S]
        ], 10);
        const markerCapGeo = makeLatheProfile([
            [0, 0], [L.rMarker * 1.08, 0], [L.rMarker * 1.04, 0.038 * S],
            [L.rMarker * 0.82, 0.042 * S], [0, 0.042 * S]
        ], 10);
        markerBarrelGeo.rotateZ(-Math.PI * 0.5);
        markerCapGeo.rotateZ(-Math.PI * 0.5);

        const markers = [
            { tag: 'blue', x: -0.26 * S, zOff: -0.004 * S, mat: matMarkerBlue },
            { tag: 'red', x: -0.06 * S, zOff: 0.005 * S, mat: matMarkerRed },
            { tag: 'green', x: 0.14 * S, zOff: -0.003 * S, mat: matMarkerGreen }
        ];
        for (const m of markers) {
            const yaw = (rand() - 0.5) * 0.10;
            const barrel = makeMesh(`marker_barrel_${m.tag}`, markerBarrelGeo, matMarkerBody);
            barrel.position.set(m.x, L.ledgeY + 0.017 * S, L.ledgeZ + m.zOff);
            barrel.rotation.y = yaw;
            const cap = makeMesh(`marker_cap_${m.tag}`, markerCapGeo, m.mat);
            cap.position.set(m.x + 0.096 * S, L.ledgeY + 0.017 * S, L.ledgeZ + m.zOff - Math.sin(yaw) * 0.096 * S);
            cap.rotation.y = yaw;
            animGroup.add(barrel, cap);
        }
        markerBarrelGeo.dispose();
        markerCapGeo.dispose();

        const eraserX = L.boardW * 0.30;
        const eraserBody = markNamedPart(makeMesh(
            'magnetic_eraser_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.026 * S, 0.048 * S, 0.008 * S, 2, 2.3)),
            matAccent
        ));
        eraserBody.position.set(eraserX, L.ledgeY + 0.032 * S, L.ledgeZ - 0.002 * S);
        eraserBody.rotation.y = 0.06;
        const eraserFelt = makeMesh(
            'magnetic_eraser_felt',
            makeRoundedBox(0.128 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5),
            matFelt
        );
        eraserFelt.position.set(eraserX, L.ledgeY + 0.016 * S, L.ledgeZ - 0.002 * S);
        eraserFelt.rotation.y = 0.06;
        animGroup.add(eraserBody, eraserFelt);

        // Sticky Notes & Round Magnets on Revolving Board (Move with boardTiltOff)
        const noteGeo = makeRoundedBox(0.115 * S, 0.115 * S, 0.004 * S, 0.002 * S, 1, 2.5);
        const magGeo = makeLatheProfile([
            [0, 0], [L.rMagnet, 0], [L.rMagnet, 0.009 * S], [L.rMagnet * 0.78, 0.012 * S], [0, 0.012 * S]
        ], 12);
        magGeo.rotateX(Math.PI * 0.5);

        const frontZ = L.boardD * 0.5 - 0.004 * S;
        const backZ = -L.boardD * 0.5 + 0.004 * S;
        const notes = [
            { tag: 'front_a', x: L.innerW * 0.36, y: L.innerH * 0.28, z: frontZ, rotZ: 0.05, matNote: matNoteYellow, matMag: matMarkerRed, face: 1 },
            { tag: 'front_b', x: L.innerW * 0.34, y: -L.innerH * 0.14, z: frontZ, rotZ: -0.06, matNote: matNoteMint, matMag: matMarkerBlue, face: 1 },
            { tag: 'back_a', x: -L.innerW * 0.35, y: L.innerH * 0.24, z: backZ, rotZ: -0.04, matNote: matNoteYellow, matMag: matMarkerGreen, face: -1 }
        ];
        for (const n of notes) {
            const note = makeMesh(`sticky_note_${n.tag}`, noteGeo, n.matNote);
            note.position.set(n.x, n.y, n.z + n.face * 0.002 * S);
            note.rotation.z = n.rotZ;
            const mag = makeMesh(`board_magnet_${n.tag}`, magGeo, n.matMag);
            mag.position.set(n.x, n.y + 0.042 * S, n.z + n.face * 0.005 * S);
            if (n.face < 0) mag.rotation.y = Math.PI;
            boardTiltOff.add(note, mag);
        }
        noteGeo.dispose();
        magGeo.dispose();

        // Top Spring Paper Clamp Clips on Board Top Rail
        for (const sx of [-1, 1]) {
            const clip = makeMesh(
                `board_paper_clip_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.048 * S, 0.032 * S, L.boardD + 0.014 * S, 0.006 * S, 1, 2.5),
                matHardware
            );
            clip.position.set(sx * L.boardW * 0.24, L.boardH * 0.5 - 0.004 * S, 0);
            boardTiltOff.add(clip);
        }
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.ledgeY + 0.010 * S, L.ledgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.lightBarY + 0.014 * S, L.lightBarZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([lowBar, midBar], { name: 'col_stand_base', type: 'box', parentNode: animGroup, pad: 0.02 * S, layer: 'prop' });
    addAutoCollider([railTop, railBot, railL, railR], { name: 'col_board_panel', type: 'box', parentNode: boardTiltOff, layer: 'prop' });
    addAutoCollider([trayBox, trayFront], { name: 'col_supply_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}