// Asset: school_whiteboard | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Rolling double-sided magnetic classroom whiteboard with tilting frame,
// pull-out supply drawer, LED task bar, and optional side flip-chart pad.

export const meta = {
    id: 'school_whiteboard',
    name: 'School Whiteboard',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['classroom_whiteboard', 'tilting_board', 'openable_drawer', 'surface_placement'],
    sceneTags: ['whiteboard', 'school', 'campus', 'classroom', 'furniture', 'teaching', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_aluminum', options: ['campus_aluminum', 'warm_oak_frame', 'stem_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.85, step: 0.10 },
        accessoryKit: { type: 'select', group: 'structure', default: 'full', options: ['full', 'light_only', 'minimal'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classroom Hero Board', values: { colorway: 'campus_aluminum', accentColor: '', widthSpan: 1.50, accessoryKit: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Board', values: { colorway: 'warm_oak_frame', accentColor: '', widthSpan: 1.15, accessoryKit: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide STEM Lecture', values: { colorway: 'stem_slate', accentColor: '', widthSpan: 1.85, accessoryKit: 'full', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Lamp', values: { colorway: 'stem_slate', accentColor: '#00E5FF', widthSpan: 1.50, accessoryKit: 'light_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Warm Oak', values: { colorway: 'warm_oak_frame', accentColor: '#FF9E2C', widthSpan: 1.65, accessoryKit: 'minimal', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_teacher_lectern', 'school_student_desk', 'classroom_storage_cabinet', 'campus_bulletin_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_aluminum', 'warm_oak_frame', 'stem_slate'], 'campus_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
    const accessoryKit = pick(options.accessoryKit, ['full', 'light_only', 'minimal'], 'full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, accessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_aluminum: {
            frame: '#C2CDD8', stand: '#4B5563', hardware: '#D4A24C',
            enamel: '#F6F8FA', cork: '#B98754', accent: '#2F6FD6',
            bumper: '#323842', glow: '#FFF2C6', frameRough: 0.34, frameMetal: 0.46
        },
        warm_oak_frame: {
            frame: '#9C6B3F', stand: '#3A414A', hardware: '#D4A24C',
            enamel: '#FAF8F2', cork: '#A87444', accent: '#C93B4B',
            bumper: '#5A3A22', glow: '#FF9E2C', frameRough: 0.72, frameMetal: 0.04
        },
        stem_slate: {
            frame: '#3B424E', stand: '#262B33', hardware: '#B8C4D0',
            enamel: '#F1F6FA', cork: '#8F6A48', accent: '#00B8D4',
            bumper: '#1E2229', glow: '#00E5FF', frameRough: 0.38, frameMetal: 0.42
        }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_aluminum;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLightBar = accessoryKit === 'full' || accessoryKit === 'light_only';
    const hasFlipChart = accessoryKit === 'full';

    const L = strictLayout({
        S,
        boardW: widthSpan * S,
        boardH: 0.96 * S,
        boardD: 0.048 * S,
        frameBorder: 0.042 * S,
        innerW: (widthSpan - 0.084) * S,
        innerH: 0.876 * S,
        boardCenterY: 1.32 * S,
        standColX: (widthSpan * 0.5 + 0.048) * S,
        colW: 0.044 * S,
        colD: 0.048 * S,
        footLen: 0.64 * S,
        footW: 0.054 * S,
        footH: 0.042 * S,
        rWheel: 0.032 * S,
        wheelW: 0.024 * S,
        casterH: 0.080 * S,
        apronY: 0.70 * S,
        lowerBarY: 0.24 * S,
        trayW: Math.min(widthSpan * 0.78, 1.32) * S,
        trayH: 0.028 * S,
        trayD: 0.095 * S,
        trayY: 0.74 * S,
        trayZ: 0.072 * S,
        drawerW: Math.min(widthSpan * 0.42, 0.56) * S,
        drawerH: 0.088 * S,
        drawerD: 0.24 * S,
        drawerY: 0.615 * S,
        drawerStroke: 0.17 * S,
        rKnob: 0.028 * S,
        rMagnet: 0.017 * S,
        rMarker: 0.009 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matEnamel = makeMat('mat_wb_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.14, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.12
    });
    const matFrame = makeMat('mat_wb_frame', 'secondary_trim', {
        color: pal.frame, roughness: pal.frameRough, metalness: pal.frameMetal, hdrMetalness: pal.frameMetal > 0.2 ? 0.82 : 0.06
    });
    const matStand = makeMat('mat_wb_stand', 'metal_hardware', {
        color: pal.stand, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matHardware = makeMat('mat_wb_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCork = makeMat('mat_wb_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.85, metalness: 0.02, microKind: 'cork'
    });
    const matRubber = makeMat('mat_wb_rubber', 'secondary_trim', {
        color: pal.bumper, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_wb_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.04
    });
    const matPaper = makeMat('mat_wb_paper', 'cloth_accent', {
        color: '#FFF8E8', roughness: 0.82, metalness: 0.0
    });
    const matRed = makeMat('mat_wb_marker_red', 'cloth_accent', {
        color: '#D63B4B', roughness: 0.42, metalness: 0.04
    });
    const matGreen = makeMat('mat_wb_marker_green', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.42, metalness: 0.04
    });
    const matYellow = makeMat('mat_wb_sticky_yellow', 'cloth_accent', {
        color: '#FFE066', roughness: 0.78, metalness: 0.0
    });
    const matGlow = makeMat('mat_wb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_wb_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Subtle light-blue grid guide lines
        ctx.strokeStyle = 'rgba(130, 175, 220, 0.22)';
        ctx.lineWidth = 1.5;
        for (let gx = 40; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 18); ctx.lineTo(gx, h - 18); ctx.stroke();
        }
        for (let gy = 40; gy < h; gy += 48) {
            ctx.beginPath(); ctx.moveTo(18, gy); ctx.lineTo(w - 18, gy); ctx.stroke();
        }
        // Header banner
        ctx.fillStyle = '#244A8A';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('STEM LAB · LESSON 04', 28, 56, w - 56);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(28, 70); ctx.lineTo(w * 0.62, 70); ctx.stroke();

        // Geometry triangle diagram (left)
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(46, 250); ctx.lineTo(205, 250); ctx.lineTo(46, 128); ctx.closePath();
        ctx.stroke();
        ctx.strokeRect(46, 226, 24, 24);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('a² + b² = c²', 44, 298, 210);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('a', 26, 195, 24);
        ctx.fillText('b', 118, 274, 24);
        ctx.fillText('c', 136, 180, 24);

        // Sine wave & coordinate axes (center-right)
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(260, 200); ctx.lineTo(474, 200);
        ctx.moveTo(276, 118); ctx.lineTo(276, 268);
        ctx.stroke();
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
            const px = 276 + (i / 40) * 188;
            const py = 200 - Math.sin((i / 40) * Math.PI * 2.2) * 52;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#2E6F40';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('y = A sin(ωt)', 286, 134, 190);

        // Checklist notes (bottom right)
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('• Quiz: Friday 10:00', 266, 314, 220);
        ctx.fillText('• Lab Report Due Mon', 266, 346, 220);
    }, { width: 512, height: 384, roughness: 0.28, metalness: 0.0, transparent: true, alphaTest: 0.05 });

    const decalChartMat = makeCanvasDecal('decal_wb_flipchart', (ctx, w, h) => {
        ctx.fillStyle = '#FFF9EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4C4A8';
        ctx.lineWidth = 3;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#244A8A';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CLASS GOALS', 22, 46, w - 44);
        const bars = [
            { y: 92, len: 168, col: '#2F6FD6', lbl: 'MATH' },
            { y: 158, len: 136, col: '#3B8C5A', lbl: 'SCI' },
            { y: 224, len: 184, col: '#D4A24C', lbl: 'ART' },
            { y: 290, len: 152, col: '#C93B4B', lbl: 'CODE' }
        ];
        ctx.font = 'bold 16px sans-serif';
        for (const b of bars) {
            ctx.fillStyle = '#334155';
            ctx.fillText(b.lbl, 22, b.y - 6, 80);
            ctx.fillStyle = b.col;
            ctx.fillRect(22, b.y, b.len, 24);
        }
    }, { width: 256, height: 384, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_aluminum;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wb_frame) {
            matByName.mat_wb_frame.color.set(p.frame);
            setBasePbr(matByName.mat_wb_frame, { roughness: p.frameRough, metalness: p.frameMetal, hdrMetalness: p.frameMetal > 0.2 ? 0.82 : 0.06 });
        }
        if (matByName.mat_wb_stand) matByName.mat_wb_stand.color.set(p.stand);
        if (matByName.mat_wb_hardware) matByName.mat_wb_hardware.color.set(p.hardware);
        if (matByName.mat_wb_enamel) matByName.mat_wb_enamel.color.set(p.enamel);
        if (matByName.mat_wb_cork) matByName.mat_wb_cork.color.set(p.cork);
        if (matByName.mat_wb_rubber) matByName.mat_wb_rubber.color.set(p.bumper);
        if (matByName.mat_wb_accent) matByName.mat_wb_accent.color.set(aHex);
        if (matByName.mat_wb_glow) {
            matByName.mat_wb_glow.color.set(gHex);
            setDayEmissive(matByName.mat_wb_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_wb_glow, gHex, 1.65);
        }
    });

    // ---- 1. Rolling Stand Base, Casters & Upright Columns ----
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.86, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34],
        [L.rWheel * 0.86, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ], 12);
    const hubCapGeo = makeLatheProfile([
        [0, -L.wheelW * 0.58],
        [L.rWheel * 0.45, -L.wheelW * 0.58],
        [L.rWheel * 0.45, L.wheelW * 0.58],
        [0, L.wheelW * 0.58]
    ], 10);

    const colBotY = L.casterH + L.footH * 0.5;
    const colTopY = L.boardCenterY + 0.048 * S;
    const colH = colTopY - colBotY;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * L.standColX;

        const foot = markNamedPart(makeMesh(
            `stand_foot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footLen, 0.012 * S, 2, L.smooth)),
            matStand
        ));
        foot.position.set(cx, L.casterH + L.footH * 0.5, 0);
        animGroup.add(foot);

        // End bumper caps on T-feet
        for (const sz of [-1, 1]) {
            const fTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const endCap = makeMesh(
                `foot_cap_${fTag}`,
                makeRoundedBox(L.footW + 0.008 * S, L.footH + 0.006 * S, 0.024 * S, 0.008 * S, 1, 2.5),
                matRubber
            );
            endCap.position.set(cx, L.casterH + L.footH * 0.5, sz * (L.footLen * 0.5 + 0.004 * S));
            animGroup.add(endCap);

            // Locking caster wheel assembly
            const wz = sz * (L.footLen * 0.5 - 0.068 * S);
            const wheel = markNamedPart(makeMesh(`caster_wheel_${fTag}`, wheelGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rWheel, wz);

            const hubCap = makeMesh(`caster_hub_${fTag}`, hubCapGeo, matHardware);
            hubCap.rotation.z = Math.PI * 0.5;
            hubCap.position.set(cx, L.rWheel, wz);

            const fork = makeMesh(
                `caster_fork_${fTag}`,
                makeRoundedBox(L.wheelW + 0.018 * S, 0.046 * S, 0.042 * S, 0.006 * S, 1, 2.5),
                matStand
            );
            fork.position.set(cx, L.rWheel + 0.036 * S, wz);

            const brake = makeMesh(
                `caster_brake_${fTag}`,
                makeRoundedBox(0.022 * S, 0.010 * S, 0.030 * S, 0.003 * S, 1, 2.6),
                matAccent
            );
            brake.position.set(cx, L.rWheel + 0.024 * S, wz + sz * 0.028 * S);
            brake.rotation.x = sz * 0.25;
            animGroup.add(wheel, hubCap, fork, brake);

            // Gusset brace from T-foot to upright column
            makeStrutBetween(
                `stand_gusset_${fTag}`,
                [cx, L.casterH + L.footH * 0.7, sz * (L.footLen * 0.34)],
                [cx, L.lowerBarY + 0.14 * S, sz * 0.012 * S],
                0.014 * S, matStand, { parent: animGroup, embed: 0.016 * S }
            );
        }

        // Upright column & top cap
        const col = markNamedPart(makeMesh(
            `stand_column_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.010 * S, 2, L.smooth)),
            matStand
        ));
        col.position.set(cx, colBotY + colH * 0.5, 0);

        const colCap = makeMesh(
            `stand_col_cap_${tag}`,
            makeRoundedBox(L.colW + 0.010 * S, 0.024 * S, L.colD + 0.010 * S, 0.008 * S, 2, 2.4),
            matRubber
        );
        colCap.position.set(cx, colTopY + 0.008 * S, 0);
        animGroup.add(col, colCap);
    }
    wheelGeo.dispose();
    hubCapGeo.dispose();

    // Lower stiffening crossbar & upper apron beam
    const spanBetweenCols = L.standColX * 2 - L.colW * 0.5;
    const lowerBar = markNamedPart(makeMesh(
        'stand_lower_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(spanBetweenCols, 0.040 * S, 0.040 * S, 0.008 * S, 2, 2.5)),
        matStand
    ));
    lowerBar.position.set(0, L.lowerBarY, 0);

    const upperApron = markNamedPart(makeMesh(
        'stand_upper_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(spanBetweenCols, 0.056 * S, 0.052 * S, 0.010 * S, 2, 2.5)),
        matStand
    ));
    upperApron.position.set(0, L.apronY, 0);
    animGroup.add(lowerBar, upperApron);

    // ---- 2. Full-Width Marker Ledge & Classroom Supplies ----
    const markerTray = markNamedPart(makeMesh(
        'whiteboard_marker_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.65, 0.004 * S, { upAxis: '+y' }),
        matFrame
    ));
    markerTray.position.set(0, L.trayY, L.trayZ);
    animGroup.add(markerTray);

    // Twin brackets joining marker tray cleanly into upper apron
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tray_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.trayW * 0.36), L.apronY, 0.015 * S],
            [sx * (L.trayW * 0.36), L.trayY - 0.008 * S, L.trayZ],
            0.010 * S, matStand, { parent: animGroup, embed: 0.014 * S }
        );
    }

    // Dry-erase markers & magnetic eraser resting inside the marker tray
    const markerBodyGeo = makeLatheProfile([
        [0, 0], [L.rMarker, 0], [L.rMarker, 0.095 * S], [L.rMarker * 0.72, 0.102 * S], [0, 0.102 * S]
    ], 10);
    const markerCapGeo = makeLatheProfile([
        [0, 0], [L.rMarker * 1.08, 0], [L.rMarker * 1.08, 0.034 * S], [L.rMarker * 0.85, 0.038 * S], [0, 0.038 * S]
    ], 10);
    const markerSpecs = [
        { tag: 'blue', x: -L.trayW * 0.30, z: L.trayZ - 0.008 * S, mat: matAccent },
        { tag: 'red', x: -L.trayW * 0.12, z: L.trayZ + 0.012 * S, mat: matRed },
        { tag: 'green', x: L.trayW * 0.08, z: L.trayZ - 0.004 * S, mat: matGreen }
    ];
    for (const ms of markerSpecs) {
        const yaw = (rand() - 0.5) * 0.08;
        const mBody = makeMesh(`marker_body_${ms.tag}`, markerBodyGeo, matPaper);
        mBody.rotation.set(0, yaw, -Math.PI * 0.5);
        mBody.position.set(ms.x, L.trayY + 0.006 * S, ms.z);
        const mCap = makeMesh(`marker_cap_${ms.tag}`, markerCapGeo, ms.mat);
        mCap.rotation.set(0, yaw, -Math.PI * 0.5);
        mCap.position.set(ms.x + 0.092 * S, L.trayY + 0.006 * S, ms.z - Math.sin(yaw) * 0.092 * S);
        animGroup.add(mBody, mCap);
    }

    const eraserTop = markNamedPart(makeMesh(
        'whiteboard_eraser_grip',
        makeRoundedBox(0.125 * S, 0.026 * S, 0.048 * S, 0.008 * S, 2, 2.3),
        matAccent
    ));
    eraserTop.position.set(L.trayW * 0.30, L.trayY + 0.020 * S, L.trayZ);
    eraserTop.rotation.y = -0.05;
    const eraserFelt = makeMesh(
        'whiteboard_eraser_felt',
        makeRoundedBox(0.120 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.6),
        matRubber
    );
    eraserFelt.position.set(L.trayW * 0.30, L.trayY + 0.005 * S, L.trayZ);
    eraserFelt.rotation.y = -0.05;
    animGroup.add(eraserTop, eraserFelt);

    // ---- 3. Prismatic Sliding Supply Drawer Under Apron ----
    const drawerCradle = makeMesh(
        'supply_drawer_cradle',
        makeRoundedBox(L.drawerW + 0.032 * S, L.drawerH + 0.022 * S, L.drawerD + 0.018 * S, 0.008 * S, 2, 2.5),
        matStand
    );
    drawerCradle.position.set(0, L.drawerY + 0.010 * S, -0.020 * S);
    animGroup.add(drawerCradle);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, L.drawerD * 0.5 - 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'supply_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'supply_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.020 * S, 0.006 * S, 2, 2.5)),
        matFrame
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'supply_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
        matHardware
    );
    drawerPull.position.set(0, 0, 0.024 * S);

    // Spare supplies inside the sliding drawer cavity
    const spareMarker = makeMesh('drawer_spare_marker', markerBodyGeo, matPaper);
    spareMarker.rotation.z = -Math.PI * 0.5;
    spareMarker.position.set(-0.10 * S, -L.drawerH * 0.22, -L.drawerD * 0.45);
    const spareCap = makeMesh('drawer_spare_cap', markerCapGeo, matAccent);
    spareCap.rotation.z = -Math.PI * 0.5;
    spareCap.position.set(-0.008 * S, -L.drawerH * 0.22, -L.drawerD * 0.45);
    const sprayBottle = makeMesh(
        'drawer_cleaner_bottle',
        makeRoundedBox(0.044 * S, 0.044 * S, 0.115 * S, 0.014 * S, 2, 2.3),
        matEnamel
    );
    sprayBottle.position.set(0.12 * S, -L.drawerH * 0.14, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, drawerPull, spareMarker, spareCap, sprayBottle);

    markerBodyGeo.dispose();
    markerCapGeo.dispose();

    // ---- 4. Tilting Double-Sided Whiteboard Panel (hinge_mechanism) ----
    const boardTiltPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.boardCenterY, 0], {
        role: 'board_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 30] }, defaultOpenRatio: openAmount
    }));
    const boardTiltOff = makeOffsetGroup(boardTiltPivot, 'board_tilt_offset', {
        rot: [-openAmount * 0.24, 0, 0]
    });

    // Core structural backing slab
    const boardCore = markNamedPart(makeMesh(
        'whiteboard_core_panel',
        makeRoundedBox(L.innerW + 0.012 * S, L.innerH + 0.012 * S, L.boardD * 0.52, 0.008 * S, 1, 2.6),
        matStand
    ));
    boardTiltOff.add(boardCore);

    // Front glossy enamel writing surface (+Z) & Rear cork bulletin board (-Z)
    const enamelFront = markNamedPart(makeMesh(
        'whiteboard_enamel_front',
        makeRoundedBox(L.innerW, L.innerH, 0.010 * S, 0.003 * S, 1, 2.6),
        matEnamel
    ));
    enamelFront.position.set(0, 0, 0.013 * S);

    const corkBack = markNamedPart(makeMesh(
        'whiteboard_cork_back',
        makeRoundedBox(L.innerW, L.innerH, 0.010 * S, 0.003 * S, 1, 2.6),
        matCork
    ));
    corkBack.position.set(0, 0, -0.013 * S);
    boardTiltOff.add(enamelFront, corkBack);

    // Front lesson notes decal mounted cleanly onto enamel surface
    mountSurfaceDecal('decal_whiteboard_notes', enamelFront, decalFrontMat, [L.innerW * 0.90, L.innerH * 0.86], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: boardTiltOff
    });

    // 4 sculpted perimeter frame rails (proud of front enamel & rear cork for true recess)
    const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameBorder, L.boardD, 0.010 * S, 2, L.smooth));
    const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameBorder, L.innerH + 0.008 * S, L.boardD, 0.010 * S, 2, L.smooth));
    for (const sy of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`board_frame_${sy > 0 ? 'top' : 'bottom'}`, railHGeo, matFrame));
        rail.position.set(0, sy * (L.boardH * 0.5 - L.frameBorder * 0.5), 0);
        boardTiltOff.add(rail);
    }
    for (const sx of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`board_frame_${sx > 0 ? 'l' : 'r'}`, railVGeo, matFrame));
        rail.position.set(sx * (L.boardW * 0.5 - L.frameBorder * 0.5), 0, 0);
        boardTiltOff.add(rail);
    }
    railHGeo.dispose();
    railVGeo.dispose();

    // 4 chunky protective corner bumpers
    const cornerGeo = makeRoundedBox(L.frameBorder + 0.014 * S, L.frameBorder + 0.014 * S, L.boardD + 0.010 * S, 0.012 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const corner = makeMesh(
                `board_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                cornerGeo, matRubber
            );
            corner.position.set(
                sx * (L.boardW * 0.5 - L.frameBorder * 0.48),
                sy * (L.boardH * 0.5 - L.frameBorder * 0.48),
                0
            );
            boardTiltOff.add(corner);
        }
    }
    cornerGeo.dispose();

    // Side trunnion axles & chunky locking star knobs bridging board frame to upright columns
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.45, 0], [L.rKnob * 0.45, 0.014 * S],
        [L.rKnob, 0.018 * S], [L.rKnob, 0.036 * S], [L.rKnob * 0.72, 0.042 * S], [0, 0.042 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `board_trunnion_axle_${tag}`,
            [sx * (L.boardW * 0.5 - 0.012 * S), L.boardCenterY, 0],
            [sx * (L.standColX + L.colW * 0.45), L.boardCenterY, 0],
            0.012 * S, matHardware, { parent: animGroup, embed: 0.010 * S }
        );
        const knob = markNamedPart(makeMesh(`board_lock_knob_${tag}`, knobGeo, matHardware));
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(sx * (L.standColX + L.colW * 0.5), L.boardCenterY, 0);
        animGroup.add(knob);
    }
    knobGeo.dispose();

    // Front colorful round magnets & pinned worksheet card (top-right corner)
    const magnetGeo = makeLatheProfile([
        [0, 0], [L.rMagnet, 0], [L.rMagnet, 0.008 * S], [L.rMagnet * 0.78, 0.013 * S], [0, 0.013 * S]
    ], 12);
    const worksheet = makeMesh(
        'front_pinned_sheet',
        makeRoundedBox(0.18 * S, 0.23 * S, 0.004 * S, 0.002 * S, 1, 2.6),
        matPaper
    );
    worksheet.position.set(L.innerW * 0.35, L.innerH * 0.24, 0.022 * S);
    worksheet.rotation.z = -0.05;
    boardTiltOff.add(worksheet);

    const magConfigs = [
        { tag: '1', x: L.innerW * 0.35, y: L.innerH * 0.33, z: 0.024 * S, mat: matRed },
        { tag: '2', x: L.innerW * 0.42, y: L.innerH * 0.16, z: 0.019 * S, mat: matAccent },
        { tag: '3', x: L.innerW * 0.42, y: L.innerH * 0.08, z: 0.019 * S, mat: matYellow }
    ];
    for (const mc of magConfigs) {
        const mag = makeMesh(`board_magnet_${mc.tag}`, magnetGeo, mc.mat);
        mag.rotation.x = Math.PI * 0.5;
        mag.position.set(mc.x, mc.y, mc.z);
        boardTiltOff.add(mag);
    }

    // Back-3/4 visual richness: rear cork sticky notes, pin tacks & stiffening rail
    const rearBrace = makeMesh(
        'board_rear_brace',
        makeRoundedBox(L.innerW * 0.96, 0.028 * S, 0.014 * S, 0.005 * S, 1, 2.6),
        matStand
    );
    rearBrace.position.set(0, -L.innerH * 0.34, -0.022 * S);
    boardTiltOff.add(rearBrace);

    const stickySpecs = [
        { tag: '1', x: -L.innerW * 0.28, y: L.innerH * 0.20, rot: 0.06, mat: matYellow },
        { tag: '2', x: -L.innerW * 0.04, y: L.innerH * 0.24, rot: -0.05, mat: matPaper },
        { tag: '3', x: L.innerW * 0.22, y: L.innerH * 0.14, rot: 0.04, mat: matYellow }
    ];
    for (const st of stickySpecs) {
        const note = makeMesh(
            `cork_sticky_note_${st.tag}`,
            makeRoundedBox(0.16 * S, 0.16 * S, 0.005 * S, 0.002 * S, 1, 2.6),
            st.mat
        );
        note.position.set(st.x, st.y, -0.022 * S);
        note.rotation.z = st.rot;
        const pin = makeMesh(`cork_pin_${st.tag}`, magnetGeo, matRed);
        pin.rotation.x = -Math.PI * 0.5;
        pin.scale.set(0.55, 0.55, 0.55);
        pin.position.set(st.x, st.y + 0.058 * S, -0.024 * S);
        boardTiltOff.add(note, pin);
    }
    magnetGeo.dispose();

    // ---- 5. Structure Variant: Overhead LED Task Light Bar ----
    if (hasLightBar) {
        const lightW = L.boardW * 0.56;
        const lightY = L.boardH * 0.5 + 0.085 * S;
        const lightZ = 0.135 * S;

        for (const sx of [-1, 1]) {
            const ax = sx * (lightW * 0.38);
            makeStrutBetween(
                `lightbar_arm_${sx > 0 ? 'l' : 'r'}`,
                [ax, L.boardH * 0.5 - 0.012 * S, 0],
                [ax, lightY, lightZ - 0.018 * S],
                0.009 * S, matStand, { parent: boardTiltOff, embed: 0.012 * S }
            );
        }

        const lightHood = markNamedPart(makeMesh(
            'whiteboard_light_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(lightW, 0.030 * S, 0.064 * S, 0.010 * S, 2, 2.4)),
            matStand
        ));
        lightHood.position.set(0, lightY, lightZ);
        lightHood.rotation.x = 0.24;

        const lightStrip = markNamedPart(makeMesh(
            'whiteboard_light_diffuser',
            makeRoundedBox(lightW - 0.044 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.6),
            matGlow, false
        ));
        lightStrip.position.set(0, lightY - 0.015 * S, lightZ - 0.004 * S);
        lightStrip.rotation.x = 0.24;

        const statusLed = makeMesh(
            'whiteboard_light_status_led',
            new THREE.SphereGeometry(0.007 * S, 8, 6),
            matGlow, false
        );
        statusLed.position.set(lightW * 0.46, lightY + 0.002 * S, lightZ + 0.032 * S);
        boardTiltOff.add(lightHood, lightStrip, statusLed);
    }

    // ---- 6. Structure Variant: Asymmetric Side Flip-Chart Pad ----
    if (hasFlipChart) {
        const armY = L.boardCenterY + L.boardH * 0.36;
        const padCenterX = L.standColX + 0.20 * S;
        const padW = 0.30 * S;
        const padH = 0.42 * S;

        makeStrutBetween(
            'flipchart_support_arm',
            [L.standColX, armY, 0],
            [padCenterX + padW * 0.42, armY, 0.010 * S],
            0.011 * S, matStand, { parent: animGroup, embed: 0.015 * S }
        );
        const clampBar = markNamedPart(makeMesh(
            'flipchart_clamp_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(padW + 0.024 * S, 0.030 * S, 0.026 * S, 0.006 * S, 2, 2.5)),
            matHardware
        ));
        clampBar.position.set(padCenterX, armY, 0.010 * S);

        const flipBacker = makeMesh(
            'flipchart_backer_board',
            makeRoundedBox(padW + 0.012 * S, padH + 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.6),
            matCork
        );
        flipBacker.position.set(padCenterX, armY - padH * 0.5 - 0.008 * S, 0.004 * S);

        const flipPad = markNamedPart(makeMesh(
            'flipchart_paper_pad',
            makeRoundedBox(padW, padH, 0.012 * S, 0.003 * S, 1, 2.6),
            matPaper
        ));
        flipPad.position.set(padCenterX, armY - padH * 0.5 - 0.008 * S, 0.014 * S);
        animGroup.add(clampBar, flipBacker, flipPad);

        mountSurfaceDecal('decal_flipchart_goals', flipPad, decalChartMat, [padW * 0.90, padH * 0.88], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.trayY + 0.014 * S, L.trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', boardTiltOff, [0, L.boardH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_whiteboard_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(boardTiltOff, { name: 'col_whiteboard_panel', type: 'box', parentNode: boardTiltOff, layer: 'prop' });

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