// Asset: office_dry_erase_board | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Mobile reversible office dry erase board with rolling caster stand, recessed marker tray, and dual-sided canvas decals.

export const meta = {
    id: 'office_dry_erase_board',
    name: 'Office Dry Erase Board',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['presentation_board', 'reversible_hinge', 'rolling_stand', 'marker_tray'],
    sceneTags: ['whiteboard', 'dry_erase', 'office', 'meeting', 'furniture', 'presentation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_aluminum', options: ['studio_aluminum', 'obsidian_pro', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boardWidth: { type: 'number', group: 'proportion', default: 1.32, min: 1.00, max: 1.68, step: 0.12 },
        hasAccessories: { type: 'boolean', group: 'structure', default: true },
        boardTilt: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Aluminum Board', values: { colorway: 'studio_aluminum', accentColor: '', boardWidth: 1.32, hasAccessories: true, boardTilt: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Board', values: { colorway: 'nordic_oak', accentColor: '', boardWidth: 1.00, hasAccessories: false, boardTilt: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Conference Pro', values: { colorway: 'obsidian_pro', accentColor: '', boardWidth: 1.68, hasAccessories: true, boardTilt: 0.4, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Sprint Review', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', boardWidth: 1.32, hasAccessories: true, boardTilt: 0.2, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Clean Oak Tilted', values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', boardWidth: 1.44, hasAccessories: false, boardTilt: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['office_ergonomic_chair', 'conference_meeting_table', 'office_monitor_stand', 'rolling_file_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_aluminum', 'obsidian_pro', 'nordic_oak'], 'studio_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boardWidth = clamp(options.boardWidth, 1.00, 1.68, 1.32);
    const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
    const boardTilt = clamp(options.boardTilt, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boardWidth, hasAccessories, boardTilt, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_aluminum: {
            board: '#F5F7FA', frame: '#C2CCD6', stand: '#464F5C', chrome: '#CFD8E2',
            rubber: '#2A2F38', accent: '#2F6FD6', glow: '#D8F1FF', frameMetal: 0.48, frameRough: 0.32
        },
        obsidian_pro: {
            board: '#F2F5F8', frame: '#323842', stand: '#232830', chrome: '#9BA6B4',
            rubber: '#1E222A', accent: '#00B8D9', glow: '#00E5FF', frameMetal: 0.50, frameRough: 0.34
        },
        nordic_oak: {
            board: '#FAF7F0', frame: '#B58552', stand: '#5C6470', chrome: '#D4A24C',
            rubber: '#30353E', accent: '#E06D3B', glow: '#FFE3A8', frameMetal: 0.04, frameRough: 0.68
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_aluminum;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boardW: boardWidth * S,
        boardH: 0.92 * S,
        boardThick: 0.036 * S,
        coreThick: 0.022 * S,
        railW: 0.032 * S,
        boardCenterY: 1.26 * S,
        baseD: 0.56 * S,
        rWheel: 0.030 * S,
        wheelW: 0.026 * S,
        footY: 0.088 * S,
        footH: 0.038 * S,
        footW: 0.044 * S,
        uprightW: 0.042 * S,
        uprightD: 0.044 * S,
        uprightX: (boardWidth * 0.5 + 0.048) * S,
        lowBarY: 0.22 * S,
        midBarY: 0.64 * S,
        trayY: 0.68 * S,
        trayZ: 0.072 * S,
        trayW: Math.min(boardWidth * 0.78, 1.24) * S,
        trayH: 0.032 * S,
        trayD: 0.095 * S,
        rTrunnion: 0.016 * S,
        rKnob: 0.032 * S,
        rMarker: 0.009 * S,
        rMagnet: 0.016 * S,
        tiltRad: -boardTilt * (26 * Math.PI / 180)
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBoard = makeMat('mat_board_surface', 'primary_surface', {
        color: pal.board, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, surfaceFinish: 'glossy'
    });
    const matFrame = makeMat('mat_board_frame', 'secondary_trim', {
        color: pal.frame, roughness: pal.frameRough, metalness: pal.frameMetal, hdrMetalness: pal.frameMetal > 0.2 ? 0.84 : 0.04
    });
    const matStand = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.stand, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_hardware_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rubber_caster', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_accent_plastic', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.04
    });
    const matMarkerRed = makeMat('mat_marker_red', 'cloth_accent', {
        color: '#D64545', roughness: 0.42, metalness: 0.04
    });
    const matMarkerGreen = makeMat('mat_marker_green', 'cloth_accent', {
        color: '#3B9C5E', roughness: 0.42, metalness: 0.04
    });
    const matNoteYellow = makeMat('mat_sticky_yellow', 'cloth_accent', {
        color: '#FFE066', roughness: 0.78, metalness: 0.02
    });
    const matNoteCoral = makeMat('mat_sticky_coral', 'cloth_accent', {
        color: '#FF9A8B', roughness: 0.78, metalness: 0.02
    });
    const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
        color: '#3D444E', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLed = makeMat('mat_led_bar', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_board_front', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(180, 195, 212, 0.35)';
        ctx.lineWidth = 1;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Q4 SPRINT ROADMAP', 28, 46, w - 56);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(28, 56); ctx.lineTo(270, 56); ctx.stroke();

        const cols = [
            { title: 'PLAN', x: 28, col: '#2F6FD6', lines: ['UX Wireframes', 'API Schema', 'Budget Lock'] },
            { title: 'BUILD', x: 184, col: '#D64545', lines: ['3D Core V1', 'Mobile Sync', 'Unit Tests'] },
            { title: 'SHIP', x: 340, col: '#2E8B57', lines: ['QA Signoff', 'Beta Launch'] }
        ];
        for (const c of cols) {
            ctx.strokeStyle = c.col;
            ctx.lineWidth = 3;
            ctx.strokeRect(c.x, 78, 138, 152);
            ctx.fillStyle = c.col;
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(c.title, c.x + 12, 102, 114);
            ctx.fillStyle = '#334155';
            ctx.font = '14px sans-serif';
            c.lines.forEach((txt, idx) => {
                ctx.fillText('- ' + txt, c.x + 10, 132 + idx * 28, 118);
            });
        }
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(166, 154); ctx.lineTo(182, 154); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(322, 154); ctx.lineTo(338, 154); ctx.stroke();

        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText('VELOCITY TREND', 28, 266, 200);
        const bars = [42, 64, 58, 86, 98];
        bars.forEach((bh, i) => {
            ctx.fillStyle = i === 4 ? '#2F6FD6' : '#64748B';
            ctx.fillRect(36 + i * 38, 378 - bh, 24, bh);
        });
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(28, 380); ctx.lineTo(232, 380); ctx.stroke();

        ctx.strokeStyle = '#D64545';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(368, 326, 92, 46, -0.08, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D64545';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('DEMO FRIDAY!', 302, 332, 132);
    }, { width: 512, height: 420, roughness: 0.16, metalness: 0.02, transparent: false });

    const decalBackMat = makeCanvasDecal('decal_board_back', (ctx, w, h) => {
        ctx.fillStyle = '#F6F8FB';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
        for (let gx = 28; gx < w; gx += 28) {
            for (let gy = 28; gy < h; gy += 28) {
                ctx.fillRect(gx, gy, 2, 2);
            }
        }
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('IDEATION & ARCHITECTURE', 28, 46, w - 56);
        ctx.strokeStyle = '#2E8B57';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(28, 56); ctx.lineTo(310, 56); ctx.stroke();

        const nodes = [
            { x: 256, y: 196, r: 52, col: '#2F6FD6', label: 'CORE HUB' },
            { x: 108, y: 138, r: 38, col: '#2E8B57', label: 'AUTH' },
            { x: 404, y: 138, r: 38, col: '#D64545', label: 'SYNC' },
            { x: 120, y: 312, r: 38, col: '#D97706', label: 'CACHE' },
            { x: 396, y: 312, r: 38, col: '#7C3AED', label: 'UI KIT' }
        ];
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        for (let i = 1; i < nodes.length; i++) {
            ctx.beginPath(); ctx.moveTo(nodes[0].x, nodes[0].y); ctx.lineTo(nodes[i].x, nodes[i].y); ctx.stroke();
        }
        for (const n of nodes) {
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = n.col;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = '#1E293B';
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(n.label, n.x, n.y + 5, n.r * 1.7);
        }
        ctx.textAlign = 'left';
    }, { width: 512, height: 420, roughness: 0.16, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_aluminum;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_board_surface) matByName.mat_board_surface.color.set(p.board);
        if (matByName.mat_board_frame) {
            matByName.mat_board_frame.color.set(p.frame);
            setBasePbr(matByName.mat_board_frame, {
                roughness: p.frameRough, metalness: p.frameMetal, hdrMetalness: p.frameMetal > 0.2 ? 0.84 : 0.04
            });
        }
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.stand);
        if (matByName.mat_hardware_chrome) matByName.mat_hardware_chrome.color.set(p.chrome);
        if (matByName.mat_rubber_caster) matByName.mat_rubber_caster.color.set(p.rubber);
        if (matByName.mat_accent_plastic) matByName.mat_accent_plastic.color.set(aHex);
        if (matByName.mat_led_bar) {
            matByName.mat_led_bar.color.set(gHex);
            setDayEmissive(matByName.mat_led_bar, gHex, 0.18);
            setNightEmissive(matByName.mat_led_bar, gHex, 1.55);
        }
    });

    const standGroup = makeGroup('stand_assembly');
    animGroup.add(standGroup);

    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.86, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.86, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 12);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.54], [L.rWheel * 0.48, -L.wheelW * 0.54],
        [L.rWheel * 0.48, L.wheelW * 0.54], [0, L.wheelW * 0.54]
    ], 10);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.036 * S], [0, 0.036 * S]
    ], 8);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const ux = sx * L.uprightX;

        const footRail = markNamedPart(makeMesh(`stand_foot_${sTag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.footW, L.footH, L.baseD, 0.010 * S, 2, smooth)
        ), matStand));
        footRail.position.set(ux, L.footY, 0);
        standGroup.add(footRail);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cz = sz * (L.baseD * 0.5 - 0.055 * S);

            const cap = makeMesh(`stand_foot_cap_${sTag}_${zTag}`, makeRoundedBox(L.footW + 0.008 * S, L.footH + 0.006 * S, 0.022 * S, 0.008 * S, 1, smooth), matRubber);
            cap.position.set(ux, L.footY, sz * (L.baseD * 0.5 + 0.004 * S));
            standGroup.add(cap);

            const wheel = markNamedPart(makeMesh(`caster_wheel_${sTag}_${zTag}`, wheelGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(ux, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${sTag}_${zTag}`, hubGeo, matChrome);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(ux, L.rWheel, cz);
            const fork = makeMesh(`caster_fork_${sTag}_${zTag}`, makeRoundedBox(L.wheelW + 0.014 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.5), matChrome);
            fork.position.set(ux, L.rWheel + 0.022 * S, cz);
            const stem = makeMesh(`caster_stem_${sTag}_${zTag}`, stemGeo, matChrome);
            stem.position.set(ux, L.rWheel + 0.032 * S, cz);
            standGroup.add(wheel, hub, fork, stem);

            if (sz > 0) {
                const brake = makeMesh(`caster_brake_${sTag}`, makeRoundedBox(0.022 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4), matAccent);
                brake.position.set(ux, L.rWheel + 0.018 * S, cz + 0.026 * S);
                brake.rotation.x = 0.22;
                standGroup.add(brake);
            }
        }

        const upBotY = L.footY + L.footH * 0.35;
        const upTopY = L.boardCenterY + 0.075 * S;
        const upH = upTopY - upBotY;
        const upright = markNamedPart(makeMesh(`stand_upright_${sTag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(L.uprightW, upH, L.uprightD, 0.010 * S, 2, smooth)
        ), matStand));
        upright.position.set(ux, upBotY + upH * 0.5, 0);
        const upCap = makeMesh(`stand_upright_cap_${sTag}`, makeRoundedBox(L.uprightW + 0.006 * S, 0.018 * S, L.uprightD + 0.006 * S, 0.006 * S, 1, smooth), matRubber);
        upCap.position.set(ux, upTopY + 0.004 * S, 0);
        standGroup.add(upright, upCap);

        makeStrutBetween(`stand_gusset_f_${sTag}`, [ux, L.footY + 0.010 * S, L.baseD * 0.34], [ux, L.footY + 0.24 * S, 0.012 * S], 0.012 * S, matStand, { parent: standGroup, embed: 0.014 * S });
        makeStrutBetween(`stand_gusset_b_${sTag}`, [ux, L.footY + 0.010 * S, -L.baseD * 0.34], [ux, L.footY + 0.24 * S, -0.012 * S], 0.012 * S, matStand, { parent: standGroup, embed: 0.014 * S });

        const trunnionGeo = makeLatheProfile([
            [0, -0.036 * S], [L.rTrunnion, -0.036 * S], [L.rTrunnion, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const trunnion = makeMesh(`board_trunnion_${sTag}`, trunnionGeo, matChrome);
        trunnion.rotation.z = Math.PI * 0.5;
        trunnion.position.set(ux - sx * 0.022 * S, L.boardCenterY, 0);

        const knobGeo = makeLatheProfile([
            [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.65, 0.012 * S],
            [L.rKnob, 0.018 * S], [L.rKnob, 0.034 * S], [L.rKnob * 0.72, 0.042 * S], [0, 0.042 * S]
        ], 10);
        const knob = markNamedPart(makeMesh(`board_lock_knob_${sTag}`, knobGeo, matRubber));
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(ux + sx * (L.uprightW * 0.5 - 0.004 * S), L.boardCenterY, 0);
        const knobBolt = makeMesh(`board_knob_cap_${sTag}`, makeRoundedBox(0.012 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matChrome);
        knobBolt.position.set(ux + sx * (L.uprightW * 0.5 + 0.040 * S), L.boardCenterY, 0);
        standGroup.add(trunnion, knob, knobBolt);
        trunnionGeo.dispose();
        knobGeo.dispose();
    }
    wheelGeo.dispose();
    hubGeo.dispose();
    stemGeo.dispose();

    const spanW = L.uprightX * 2 - L.uprightW * 0.5;
    const lowBar = markNamedPart(makeMesh('stand_lower_crossbar', bakeConvexEdgeHighlight(
        makeRoundedBox(spanW, 0.034 * S, 0.034 * S, 0.008 * S, 2, smooth)
    ), matStand));
    lowBar.position.set(0, L.lowBarY, 0);
    const midBar = markNamedPart(makeMesh('stand_mid_crossbar', bakeConvexEdgeHighlight(
        makeRoundedBox(spanW, 0.036 * S, 0.036 * S, 0.008 * S, 2, smooth)
    ), matStand));
    midBar.position.set(0, L.midBarY, 0);
    standGroup.add(lowBar, midBar);

    const trayBody = markNamedPart(makeMesh('marker_tray_body', makeRecessedPanel(
        L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.68, 0.005 * S, { upAxis: '+y' }
    ), matFrame));
    trayBody.position.set(0, L.trayY, L.trayZ);
    standGroup.add(trayBody);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const trayCap = makeMesh(`marker_tray_cap_${sTag}`, makeRoundedBox(0.014 * S, L.trayH + 0.006 * S, L.trayD + 0.006 * S, 0.005 * S, 1, smooth), matRubber);
        trayCap.position.set(sx * (L.trayW * 0.5 + 0.003 * S), L.trayY, L.trayZ);
        standGroup.add(trayCap);
        makeStrutBetween(`tray_bracket_${sTag}`, [sx * L.trayW * 0.34, L.midBarY, 0.010 * S], [sx * L.trayW * 0.34, L.trayY - 0.010 * S, L.trayZ], 0.010 * S, matStand, { parent: standGroup, embed: 0.012 * S });
    }

    const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.boardCenterY, 0], {
        role: 'board_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-180, 180] }, defaultOpenRatio: boardTilt
    }));
    const boardOff = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const coreW = L.boardW - L.railW * 1.5;
    const coreH = L.boardH - L.railW * 1.5;
    const boardCore = markNamedPart(makeMesh('board_porcelain_core', makeRoundedBox(coreW, coreH, L.coreThick, 0.004 * S, 1, 2.6), matBoard));
    boardOff.add(boardCore);

    const railHorizW = L.boardW - 0.018 * S;
    const railVertH = L.boardH - 0.018 * S;
    const topRail = markNamedPart(makeMesh('board_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(railHorizW, L.railW, L.boardThick, 0.007 * S, 2, smooth)), matFrame));
    topRail.position.set(0, L.boardH * 0.5 - L.railW * 0.5, 0);
    const botRail = markNamedPart(makeMesh('board_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(railHorizW, L.railW, L.boardThick, 0.007 * S, 2, smooth)), matFrame));
    botRail.position.set(0, -L.boardH * 0.5 + L.railW * 0.5, 0);
    const leftRail = markNamedPart(makeMesh('board_frame_l', bakeConvexEdgeHighlight(makeRoundedBox(L.railW, railVertH, L.boardThick, 0.007 * S, 2, smooth)), matFrame));
    leftRail.position.set(L.boardW * 0.5 - L.railW * 0.5, 0, 0);
    const rightRail = markNamedPart(makeMesh('board_frame_r', bakeConvexEdgeHighlight(makeRoundedBox(L.railW, railVertH, L.boardThick, 0.007 * S, 2, smooth)), matFrame));
    rightRail.position.set(-L.boardW * 0.5 + L.railW * 0.5, 0, 0);
    boardOff.add(topRail, botRail, leftRail, rightRail);

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cTag = `${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
            const corner = makeMesh(`board_corner_${cTag}`, makeRoundedBox(L.railW + 0.012 * S, L.railW + 0.012 * S, L.boardThick + 0.008 * S, 0.010 * S, 2, smooth), matRubber);
            corner.position.set(sx * (L.boardW * 0.5 - L.railW * 0.45), sy * (L.boardH * 0.5 - L.railW * 0.45), 0);
            boardOff.add(corner);
        }
    }

    for (const sx of [-1, 1]) {
        const clampHook = makeMesh(`board_flip_clamp_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.024 * S, 0.044 * S, 0.005 * S, 1, 2.5), matChrome);
        clampHook.position.set(sx * L.boardW * 0.28, L.boardH * 0.5 + 0.008 * S, 0.004 * S);
        boardOff.add(clampHook);
    }

    const ledW = L.boardW * 0.52;
    const ledY = L.boardH * 0.5 + 0.068 * S;
    const ledZ = 0.088 * S;
    const ledHousing = markNamedPart(makeMesh('board_led_housing', bakeConvexEdgeHighlight(makeRoundedBox(ledW, 0.020 * S, 0.036 * S, 0.006 * S, 2, smooth)), matStand));
    ledHousing.position.set(0, ledY, ledZ);
    ledHousing.rotation.x = 0.28;
    const ledStrip = makeMesh('board_led_strip', makeRoundedBox(ledW - 0.024 * S, 0.008 * S, 0.020 * S, 0.002 * S, 1, 2.4), matLed, false);
    ledStrip.position.set(0, ledY - 0.009 * S, ledZ - 0.003 * S);
    ledStrip.rotation.x = 0.28;
    boardOff.add(ledHousing, ledStrip);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`board_led_arm_${sx > 0 ? 'l' : 'r'}`, [sx * ledW * 0.36, L.boardH * 0.5 - 0.006 * S, 0], [sx * ledW * 0.36, ledY, ledZ - 0.008 * S], 0.007 * S, matChrome, { parent: boardOff, embed: 0.010 * S });
    }

    mountSurfaceDecal('board_decal_front', boardCore, decalFrontMat, [coreW * 0.94, coreH * 0.92], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('board_decal_back', boardCore, decalBackMat, [coreW * 0.94, coreH * 0.92], { face: '-z', surfaceOffset: 0.0045 });

    if (hasAccessories) {
        const markerBarrelGeo = makeLatheProfile([
            [0, 0], [L.rMarker, 0], [L.rMarker, 0.095 * S], [L.rMarker * 0.85, 0.102 * S], [0, 0.102 * S]
        ], 10);
        const markerCapGeo = makeLatheProfile([
            [0, 0.095 * S], [L.rMarker * 1.06, 0.095 * S], [L.rMarker * 1.06, 0.132 * S], [L.rMarker * 0.80, 0.138 * S], [0, 0.138 * S]
        ], 10);
        const markerSpecs = [
            { tag: 'blue', x: -L.trayW * 0.34, mat: matAccent },
            { tag: 'red', x: -L.trayW * 0.14, mat: matMarkerRed },
            { tag: 'green', x: L.trayW * 0.06, mat: matMarkerGreen },
            { tag: 'black', x: L.trayW * 0.22, mat: matRubber }
        ];
        for (const ms of markerSpecs) {
            const mGrp = makeGroup(`marker_${ms.tag}`);
            const barrel = makeMesh(`marker_barrel_${ms.tag}`, markerBarrelGeo, matBoard);
            const cap = makeMesh(`marker_cap_${ms.tag}`, markerCapGeo, ms.mat);
            mGrp.add(barrel, cap);
            mGrp.rotation.set(0, (rand() - 0.5) * 0.10, -Math.PI * 0.5);
            mGrp.position.set(ms.x, L.trayY + 0.006 * S, L.trayZ + (rand() - 0.5) * 0.012 * S);
            standGroup.add(mGrp);
        }
        markerBarrelGeo.dispose();
        markerCapGeo.dispose();

        const eraserX = L.trayW * 0.36;
        const eraserGrip = markNamedPart(makeMesh('board_eraser_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.048 * S, 0.008 * S, 2, smooth)), matAccent));
        eraserGrip.position.set(eraserX, L.trayY + 0.022 * S, L.trayZ);
        eraserGrip.rotation.y = 0.06;
        const eraserPad = makeMesh('board_eraser_felt', makeRoundedBox(0.110 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.4), matFelt);
        eraserPad.position.set(eraserX, L.trayY + 0.006 * S, L.trayZ);
        eraserPad.rotation.y = 0.06;
        standGroup.add(eraserGrip, eraserPad);

        const magnetGeo = makeLatheProfile([
            [0, 0], [L.rMagnet, 0], [L.rMagnet, 0.008 * S], [L.rMagnet * 0.72, 0.013 * S], [0, 0.013 * S]
        ], 10);
        const notes = [
            { x: L.boardW * 0.33, y: L.boardH * 0.26, rotZ: 0.06, noteMat: matNoteYellow, pinMat: matMarkerRed },
            { x: L.boardW * 0.35, y: L.boardH * 0.08, rotZ: -0.05, noteMat: matNoteCoral, pinMat: matAccent },
            { x: -L.boardW * 0.35, y: -L.boardH * 0.24, rotZ: 0.04, noteMat: matNoteYellow, pinMat: matMarkerGreen }
        ];
        notes.forEach((n, idx) => {
            const note = makeMesh(`board_sticky_note_${idx + 1}`, makeRoundedBox(0.085 * S, 0.085 * S, 0.004 * S, 0.001 * S, 1, 2.5), n.noteMat);
            note.position.set(n.x, n.y, L.coreThick * 0.5 + 0.0065 * S);
            note.rotation.z = n.rotZ;
            const mag = makeMesh(`board_magnet_${idx + 1}`, magnetGeo, n.pinMat);
            mag.rotation.x = Math.PI * 0.5;
            mag.position.set(n.x, n.y + 0.026 * S, L.coreThick * 0.5 + 0.008 * S);
            boardOff.add(note, mag);
        });
        magnetGeo.dispose();

        const caddyX = -L.uprightX - 0.044 * S;
        const caddyY = 0.92 * S;
        const caddyCup = markNamedPart(makeMesh('side_marker_caddy', makeRecessedPanel(0.062 * S, 0.095 * S, 0.062 * S, 0.008 * S, 0.075 * S, 0.004 * S, { upAxis: '+y' }), matStand));
        caddyCup.position.set(caddyX, caddyY, 0);
        const caddyBracket = makeMesh('side_caddy_bracket', makeRoundedBox(0.036 * S, 0.024 * S, 0.032 * S, 0.004 * S, 1, 2.4), matChrome);
        caddyBracket.position.set(-L.uprightX - 0.022 * S, caddyY + 0.012 * S, 0);
        const pointer = makeMesh('side_caddy_pointer', makeLatheProfile([[0, 0], [0.006 * S, 0], [0.004 * S, 0.18 * S], [0, 0.18 * S]], 8), matChrome);
        pointer.position.set(caddyX + 0.006 * S, caddyY - 0.018 * S, 0.004 * S);
        pointer.rotation.z = 0.12;
        standGroup.add(caddyCup, caddyBracket, pointer);
    }

    addSocket('top_stack', boardOff, [0, L.boardH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', boardOff, [0, 0, L.boardThick * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', standGroup, [-L.trayW * 0.25, L.trayY + 0.012 * S, L.trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', standGroup, [L.trayW * 0.25, L.trayY + 0.012 * S, L.trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(standGroup, { name: 'col_stand_base', type: 'box', parentNode: standGroup, layer: 'prop' });
    addAutoCollider(boardOff, { name: 'col_board_panel', type: 'box', parentNode: boardOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}