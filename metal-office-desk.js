// Asset: metal_office_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Powder-coated steel chassis, recessed 3-drawer pedestal + pencil tray, rear cable tray & optional tech rail.

export const meta = {
    id: 'metal_office_desk',
    name: 'Metal Office Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'cable_management'],
    sceneTags: ['desk', 'metal', 'office', 'workstation', 'furniture', 'steel', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gunmetal_steel', options: ['gunmetal_steel', 'arctic_aluminum', 'retro_olive_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        hasTechRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gunmetal Pro Desk', values: { colorway: 'gunmetal_steel', accentColor: '', widthSpan: 1.45, hasTechRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Aluminum Desk', values: { colorway: 'arctic_aluminum', accentColor: '', widthSpan: 1.20, hasTechRail: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Executive', values: { colorway: 'retro_olive_steel', accentColor: '', widthSpan: 1.70, hasTechRail: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Workstation', values: { colorway: 'gunmetal_steel', accentColor: '#00E5FF', widthSpan: 1.55, hasTechRail: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Steel Table', values: { colorway: 'arctic_aluminum', accentColor: '#FF9E2C', widthSpan: 1.50, hasTechRail: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'rolling_file_cabinet', 'dual_monitor_arm_rig', 'industrial_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gunmetal_steel', 'arctic_aluminum', 'retro_olive_steel'], 'gunmetal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const hasTechRail = options.hasTechRail !== undefined ? Boolean(options.hasTechRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTechRail, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gunmetal_steel: {
            shell: '#4B5360', topInset: '#3C434E', frame: '#2B3038', trim: '#BAC6D2',
            matPad: '#2E3540', rubber: '#22262C', glow: '#00E5FF', uiBg: '#121A24'
        },
        arctic_aluminum: {
            shell: '#CED7E0', topInset: '#B4BFC9', frame: '#48515E', trim: '#DCE4EC',
            matPad: '#2F6FD6', rubber: '#2B3038', glow: '#FF9E2C', uiBg: '#16202C'
        },
        retro_olive_steel: {
            shell: '#556554', topInset: '#3E4640', frame: '#2E333B', trim: '#D4A24C',
            matPad: '#7D5333', rubber: '#232629', glow: '#FF9E2C', uiBg: '#192018'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gunmetal_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.50);
    const pedWVal = 0.42 * S;
    const deskWVal = widthSpan * S;
    const deskHVal = 0.75 * S;
    const deskDVal = 0.74 * S;
    const topThickVal = 0.048 * S;
    const footHVal = 0.062 * S;
    const underTopYVal = deskHVal - topThickVal;
    const pedHVal = underTopYVal - footHVal + 0.010 * S;
    const pedDVal = deskDVal - 0.08 * S;
    const pedXVal = deskWVal * 0.5 - pedWVal * 0.5 - 0.055 * S;
    const leftLegXVal = -deskWVal * 0.5 + 0.075 * S;
    const kneeSpanVal = (pedXVal - pedWVal * 0.5) - (leftLegXVal + 0.025 * S);
    const kneeCenterXVal = (leftLegXVal + 0.025 * S + (pedXVal - pedWVal * 0.5)) * 0.5;

    const L = strictLayout({
        S,
        deskW: deskWVal,
        deskH: deskHVal,
        deskD: deskDVal,
        topThick: topThickVal,
        underTopY: underTopYVal,
        footH: footHVal,
        pedW: pedWVal,
        pedH: pedHVal,
        pedD: pedDVal,
        pedX: pedXVal,
        pedCenterY: footHVal + pedHVal * 0.5 - 0.005 * S,
        leftLegX: leftLegXVal,
        kneeSpan: kneeSpanVal,
        kneeCenterX: kneeCenterXVal,
        trayW: Math.min(0.56 * S, kneeSpanVal - 0.14 * S),
        trayH: 0.068 * S,
        trayD: 0.36 * S,
        drawerStroke: 0.30 * S,
        trayStroke: 0.22 * S,
        railH: 0.34 * S,
        shelfH: 0.125 * S
    });

    const matShell = makeMat('mat_desk_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.40, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTopInset = makeMat('mat_desk_top_inset', 'primary_surface', {
        color: pal.topInset, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.45,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', {
        color: pal.matPad, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('decal_metal_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#242A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('OP3D // MK-IV', w * 0.5, h * 0.46, w - 36);
        ctx.fillStyle = '#9AA8B8';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('STEEL WORKSTATION 750', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, transparent: false });

    const pegDecalMat = makeCanvasDecal('decal_pegboard_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        const cols = 18;
        const rows = 6;
        const padX = w * 0.06;
        const padY = h * 0.14;
        const stepX = (w - padX * 2) / (cols - 1);
        const stepY = (h - padY * 2) / (rows - 1);
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.beginPath();
                ctx.arc(padX + c * stepX, padY + r * stepY, 5.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.strokeStyle = 'rgba(210, 224, 238, 0.38)';
        ctx.lineWidth = 3;
        ctx.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.20, alphaTest: 0.25, transparent: true });

    const screenDecalMat = makeCanvasDecal('decal_dock_telemetry', (ctx, w, h) => {
        ctx.fillStyle = pal.uiBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('09:42  SYS OK', 34, 72, w - 68);
        ctx.fillStyle = '#DCE6F2';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('PWR 65W   TEMP 24C', 34, 122, w - 68);
        const bars = [0.42, 0.72, 0.58, 0.88, 0.64, 0.92, 0.54, 0.78];
        for (let i = 0; i < bars.length; i++) {
            const bx = 36 + i * 56;
            const bh = bars[i] * 110;
            ctx.fillStyle = i === 5 ? '#FF9E2C' : glowHex;
            ctx.fillRect(bx, h - 36 - bh, 36, bh);
        }
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gunmetal_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_shell) matByName.mat_desk_shell.color.set(p.shell);
        if (matByName.mat_desk_top_inset) matByName.mat_desk_top_inset.color.set(p.topInset);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.matPad);
        if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.decal_dock_telemetry) {
            setDayEmissive(matByName.decal_dock_telemetry, g, 0.25);
            setNightEmissive(matByName.decal_dock_telemetry, g, 0.95);
        }
    });

    // ---- 1. Tabletop & Structural Steel Sub-Frame ----
    const topGroup = makeGroup('desk_top_assembly');
    animGroup.add(topGroup);

    const topFrame = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.014 * S, 2, smooth)),
        matShell
    ));
    topFrame.position.set(0, L.deskH - L.topThick * 0.5, 0);
    topGroup.add(topFrame);

    const topInset = makeMesh(
        'desk_tabletop_inset',
        makeRoundedBox(L.deskW - 0.044 * S, 0.010 * S, L.deskD - 0.044 * S, 0.004 * S, 1, 2.5),
        matTopInset
    );
    topInset.position.set(0, L.deskH + 0.004 * S, 0);
    topGroup.add(topInset);

    const deskPad = makeMesh(
        'desk_work_mat',
        makeRoundedBox(Math.min(0.66 * S, L.kneeSpan * 0.82), 0.008 * S, L.deskD * 0.50, 0.004 * S, 1, 2.5),
        matPad
    );
    deskPad.position.set(L.kneeCenterX, L.deskH + 0.012 * S, 0.06 * S);
    topGroup.add(deskPad);

    const grommetGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.007 * S], [0.024 * S, 0.008 * S], [0.020 * S, 0.003 * S], [0, 0.003 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const grom = makeMesh(`desk_cable_grommet_${tag}`, grommetGeo, matTrim);
        grom.position.set(sx * (L.deskW * 0.5 - 0.14 * S), L.deskH + 0.008 * S, -L.deskD * 0.5 + 0.10 * S);
        topGroup.add(grom);
    }
    grommetGeo.dispose();

    const underRailZPositions = [-L.deskD * 0.5 + 0.095 * S, L.deskD * 0.5 - 0.095 * S];
    for (let i = 0; i < underRailZPositions.length; i++) {
        const rail = makeMesh(
            `desk_under_beam_${i === 0 ? 'rear' : 'front'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.12 * S, 0.038 * S, 0.040 * S, 0.006 * S, 1, 2.5)),
            matFrame
        );
        rail.position.set(0, L.underTopY - 0.014 * S, underRailZPositions[i]);
        topGroup.add(rail);
    }

    // ---- 2. Left Welded Tubular Steel Leg Frame (Continuous Floor-to-Top) ----
    const leftLegGroup = makeGroup('desk_left_leg_frame');
    animGroup.add(leftLegGroup);

    const legFrontZ = L.deskD * 0.5 - 0.095 * S;
    const legRearZ = -L.deskD * 0.5 + 0.095 * S;
    const postH = L.underTopY - L.footH + 0.018 * S;
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.016 * S], [0.018 * S, 0.026 * S],
        [0.015 * S, L.footH], [0, L.footH]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.025 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (const [idx, lz] of [legFrontZ, legRearZ].entries()) {
        const tag = idx === 0 ? 'f' : 'b';
        const legPost = markNamedPart(makeMesh(
            `desk_leg_l_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, postH, 0.052 * S, 0.009 * S, 2, smooth)),
            matFrame
        ));
        legPost.position.set(L.leftLegX, L.footH + postH * 0.5 - 0.004 * S, lz);
        const glide = makeMesh(`desk_leg_glide_l_${tag}`, footGeo, matRubber);
        glide.position.set(L.leftLegX, 0, lz);
        const collar = makeMesh(`desk_leg_collar_l_${tag}`, collarGeo, matTrim);
        collar.position.set(L.leftLegX, L.footH - 0.008 * S, lz);
        leftLegGroup.add(legPost, glide, collar);
    }

    const leftTopBar = makeMesh(
        'desk_leg_l_top_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.deskD - 0.16 * S, 0.008 * S, 1, 2.5)),
        matFrame
    );
    leftTopBar.position.set(L.leftLegX, L.underTopY - 0.016 * S, 0);
    const leftBotBar = makeMesh(
        'desk_leg_l_sled_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, L.deskD - 0.18 * S, 0.007 * S, 1, 2.5)),
        matFrame
    );
    leftBotBar.position.set(L.leftLegX, L.footH + 0.055 * S, 0);
    leftLegGroup.add(leftTopBar, leftBotBar);

    makeStrutBetween('desk_leg_l_diag_brace', [L.leftLegX, L.footH + 0.07 * S, legRearZ], [L.leftLegX, L.underTopY - 0.04 * S, 0], 0.014 * S, matTrim, { parent: leftLegGroup, embed: 0.018 * S });

    // ---- 3. Rear Modesty Panel & Cable Management Channel (BACK 3/4 Detail) ----
    const modestyW = L.kneeSpan + 0.04 * S;
    const modestyH = 0.32 * S;
    const modestyY = L.underTopY - modestyH * 0.5 - 0.022 * S;
    const modestyZ = -L.deskD * 0.5 + 0.095 * S;
    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(modestyW, modestyH, 0.032 * S, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matShell
    ));
    modestyPanel.position.set(L.kneeCenterX, modestyY, modestyZ);
    animGroup.add(modestyPanel);

    const cableTrayW = Math.max(0.46 * S, L.kneeSpan * 0.76);
    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(cableTrayW, 0.088 * S, 0.11 * S, 0.012 * S, 0.072 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    cableTray.position.set(L.kneeCenterX, L.underTopY - 0.082 * S, modestyZ + 0.068 * S);
    animGroup.add(cableTray);

    const rearCrossBar = makeMesh(
        'desk_rear_lower_stretcher',
        bakeConvexEdgeHighlight(makeRoundedBox(L.kneeSpan + 0.08 * S, 0.030 * S, 0.032 * S, 0.006 * S, 1, 2.5)),
        matFrame
    );
    rearCrossBar.position.set(L.kneeCenterX, L.footH + 0.11 * S, modestyZ);
    animGroup.add(rearCrossBar);

    for (const sx of [-0.26, 0.26]) {
        const clip = makeMesh(
            `desk_rear_cable_clip_${sx < 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.055 * S, 0.042 * S, 0.032 * S, 0.006 * S, 1, 2.5),
            matTrim
        );
        clip.position.set(L.kneeCenterX + sx * L.kneeSpan, modestyY - 0.04 * S, modestyZ - 0.022 * S);
        animGroup.add(clip);
    }

    // ---- 4. Right Steel 3-Drawer Pedestal Cabinet (Recessed Cavity) ----
    const pedGroup = makeGroup('desk_pedestal_assembly');
    animGroup.add(pedGroup);

    const pedHousing = markNamedPart(makeMesh(
        'desk_pedestal_housing',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.026 * S, L.pedD - 0.042 * S, 0.008 * S, { upAxis: '+z' }),
        matShell
    ));
    pedHousing.position.set(L.pedX, L.pedCenterY, 0);
    pedGroup.add(pedHousing);

    const pedBackLouvers = makeMesh(
        'desk_pedestal_rear_panel',
        makeRecessedPanel(L.pedW - 0.06 * S, L.pedH - 0.12 * S, 0.022 * S, 0.020 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matFrame
    );
    pedBackLouvers.position.set(L.pedX, L.pedCenterY, -L.pedD * 0.5 - 0.008 * S);
    pedGroup.add(pedBackLouvers);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = L.pedX + sx * (L.pedW * 0.5 - 0.052 * S);
            const fz = sz * (L.pedD * 0.5 - 0.058 * S);
            const pFoot = makeMesh(`desk_pedestal_foot_${fTag}`, footGeo, matRubber);
            pFoot.position.set(fx, 0, fz);
            const pCollar = makeMesh(`desk_pedestal_collar_${fTag}`, collarGeo, matTrim);
            pCollar.position.set(fx, L.footH - 0.010 * S, fz);
            pedGroup.add(pFoot, pCollar);
        }
    }
    footGeo.dispose();
    collarGeo.dispose();

    const specPlate = makeMesh(
        'desk_spec_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
        matFrame
    );
    mountOnBounds(specPlate, pedHousing, '+x', -0.002 * S, [0, L.pedH * 0.30, 0.12 * S], pedGroup);
    specPlate.rotation.y = Math.PI * 0.5;
    mountSurfaceDecal('decal_spec_plate_face', specPlate, badgeDecalMat, [0.094 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045 });

    // ---- 5. Articulated Prismatic Slide Drawers (3 Pedestal + 1 Center Tray) ----
    const drawerSpecs = [
        { name: 'top', hRatio: 0.24, openScale: 1.0, hasLock: true },
        { name: 'mid', hRatio: 0.28, openScale: 0.62, hasLock: false },
        { name: 'bot', hRatio: 0.42, openScale: 0.30, hasLock: false }
    ];
    const cavityInnerW = L.pedW - 0.064 * S;
    const cavityInnerH = L.pedH - 0.068 * S;
    const drawerGap = 0.012 * S;
    const drawerBoxD = L.pedD - 0.08 * S;
    const pedFrontZ = L.pedD * 0.5;

    let cursorY = L.pedCenterY + cavityInnerH * 0.5;
    let drawerTopOff = null;
    const lockGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 10);

    for (let i = 0; i < drawerSpecs.length; i++) {
        const ds = drawerSpecs[i];
        const dh = cavityInnerH * ds.hRatio - drawerGap;
        const dy = cursorY - dh * 0.5;
        cursorY -= (dh + drawerGap);

        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${ds.name}_pivot`, animGroup, [L.pedX, dy, pedFrontZ], {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount * ds.openScale
        }));
        const off = makeOffsetGroup(pivot, `drawer_${ds.name}_offset`, { pos: [0, 0, openAmount * ds.openScale * L.drawerStroke] });
        if (i === 0) drawerTopOff = off;

        const dBox = markNamedPart(makeMesh(
            `desk_drawer_${ds.name}_box`,
            makeRecessedPanel(cavityInnerW - 0.010 * S, dh - 0.010 * S, drawerBoxD, 0.016 * S, (dh - 0.010 * S) * 0.78, 0.004 * S, { upAxis: '+y' }),
            matFrame
        ));
        dBox.position.set(0, 0, -drawerBoxD * 0.5 - 0.008 * S);

        const dFront = makeMesh(
            `desk_drawer_${ds.name}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(cavityInnerW + 0.022 * S, dh + 0.004 * S, 0.022 * S, 0.006 * S, 2, smooth)),
            matShell
        );
        dFront.position.set(0, 0, 0.004 * S);

        const pullW = 0.14 * S;
        const pullBar = makeMesh(
            `desk_drawer_${ds.name}_pull`,
            bakeConvexEdgeHighlight(makeRoundedBox(pullW, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
            matTrim
        );
        pullBar.position.set(0, dh * 0.16, 0.026 * S);
        for (const px of [-1, 1]) {
            const post = makeMesh(
                `desk_drawer_${ds.name}_pull_post_${px > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.016 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, 2.4),
                matTrim
            );
            post.position.set(px * (pullW * 0.42), dh * 0.16, 0.016 * S);
            off.add(post);
        }

        const labelFrame = makeMesh(
            `desk_drawer_${ds.name}_label_holder`,
            makeRoundedBox(0.072 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.4),
            matFrame
        );
        labelFrame.position.set(0, -dh * 0.18, 0.016 * S);
        off.add(dBox, dFront, pullBar, labelFrame);

        if (ds.hasLock) {
            const lockCyl = makeMesh('desk_drawer_top_lock', lockGeo, matTrim);
            lockCyl.rotation.x = Math.PI * 0.5;
            lockCyl.position.set(cavityInnerW * 0.38, dh * 0.16, 0.012 * S);
            off.add(lockCyl);
        }
    }
    lockGeo.dispose();

    const trayY = L.underTopY - L.trayH * 0.5 - 0.014 * S;
    const trayFrontZ = L.deskD * 0.5 - 0.06 * S;
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.kneeCenterX, trayY, trayFrontZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] },
        defaultOpenRatio: openAmount * 0.75
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * 0.75 * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh(
        'desk_center_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matFrame
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayLip = makeMesh(
        'desk_center_tray_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.012 * S, L.trayH + 0.004 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matShell
    );
    trayLip.position.set(0, 0, 0.005 * S);
    const trayPull = makeMesh(
        'desk_center_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
        matTrim
    );
    trayPull.position.set(0, 0, 0.019 * S);
    trayOff.add(trayBox, trayLip, trayPull);

    // ---- 6. Desktop Accessories (Caddy Cup) ----
    const caddyGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.095 * S], [0.036 * S, 0.095 * S], [0.033 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const penCaddy = makeMesh('desk_pen_caddy', caddyGeo, matTrim);
    penCaddy.position.set(L.pedX + 0.08 * S, L.deskH + 0.008 * S, -0.08 * S);
    animGroup.add(penCaddy);
    caddyGeo.dispose();

    // ---- 7. Optional Rear Tech Rail, Pegboard Privacy Panel, Monitor Riser & Telemetry Dock ----
    let techRailGroup = null;
    if (hasTechRail) {
        techRailGroup = makeGroup('desk_tech_rail_assembly');
        animGroup.add(techRailGroup);

        const railZ = -L.deskD * 0.5 + 0.048 * S;
        const postSpanW = L.deskW * 0.72;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * postSpanW * 0.5;
            const clampBase = makeMesh(
                `desk_rail_clamp_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.008 * S, 1, 2.5)),
                matFrame
            );
            clampBase.position.set(px, L.deskH - 0.004 * S, railZ);
            const upright = markNamedPart(makeMesh(
                `desk_rail_post_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.railH, 0.036 * S, 0.006 * S, 1, 2.5)),
                matFrame
            ));
            upright.position.set(px, L.deskH + L.railH * 0.5, railZ);
            techRailGroup.add(clampBase, upright);
        }

        const pegW = postSpanW - 0.02 * S;
        const pegH = L.railH - 0.05 * S;
        const pegPanel = markNamedPart(makeMesh(
            'desk_pegboard_panel',
            makeRecessedPanel(pegW, pegH, 0.024 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
            matShell
        ));
        pegPanel.position.set(0, L.deskH + L.railH * 0.5 + 0.015 * S, railZ);
        techRailGroup.add(pegPanel);
        mountSurfaceDecal('decal_pegboard_front', pegPanel, pegDecalMat, [pegW - 0.045 * S, pegH - 0.045 * S], { face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045 });

        const riserW = Math.min(0.68 * S, L.kneeSpan * 0.88);
        const riserD = 0.23 * S;
        const riserY = L.deskH + L.shelfH;
        const riserZ = -L.deskD * 0.5 + 0.18 * S;
        const riserShelf = markNamedPart(makeMesh(
            'desk_monitor_riser_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(riserW, 0.022 * S, riserD, 0.006 * S, 2, smooth)),
            matTrim
        ));
        riserShelf.position.set(L.kneeCenterX, riserY, riserZ);
        techRailGroup.add(riserShelf);

        for (const sx of [-1, 1]) {
            const bTag = sx > 0 ? 'l' : 'r';
            const riserLeg = makeMesh(
                `desk_riser_leg_${bTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.shelfH, riserD - 0.03 * S, 0.005 * S, 1, 2.5)),
                matFrame
            );
            riserLeg.position.set(L.kneeCenterX + sx * (riserW * 0.5 - 0.045 * S), L.deskH + L.shelfH * 0.5, riserZ);
            techRailGroup.add(riserLeg);
        }

        const ledBarHousing = makeMesh(
            'desk_led_bar_housing',
            makeRoundedBox(riserW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4),
            matFrame
        );
        ledBarHousing.position.set(L.kneeCenterX, riserY - 0.016 * S, riserZ + 0.02 * S);
        const ledStrip = makeMesh(
            'desk_led_task_strip',
            makeRoundedBox(riserW * 0.66, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4),
            matGlow,
            false
        );
        ledStrip.position.set(L.kneeCenterX, riserY - 0.023 * S, riserZ + 0.02 * S);
        techRailGroup.add(ledBarHousing, ledStrip);

        const dockX = L.pedX - 0.05 * S;
        const dockZ = -0.14 * S;
        const dockBase = makeMesh(
            'desk_telemetry_dock_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.11 * S, 0.006 * S, 1, 2.5)),
            matFrame
        );
        dockBase.position.set(dockX, L.deskH + 0.018 * S, dockZ);
        const dockScreenBody = markNamedPart(makeMesh(
            'desk_telemetry_dock_screen',
            bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.095 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
            matFrame
        ));
        dockScreenBody.position.set(dockX, L.deskH + 0.068 * S, dockZ - 0.008 * S);
        dockScreenBody.rotation.x = -0.34;
        const dockGlass = makeMesh(
            'desk_telemetry_dock_glass',
            makeRoundedBox(0.156 * S, 0.078 * S, 0.004 * S, 0.002 * S, 1, 2.4),
            matGlass,
            false
        );
        dockGlass.position.set(0, 0, 0.013 * S);
        dockScreenBody.add(dockGlass);
        techRailGroup.add(dockBase, dockScreenBody);
        mountSurfaceDecal('decal_dock_ui_face', dockScreenBody, screenDecalMat, [0.152 * S, 0.074 * S], { face: '+z', surfaceOffset: 0.0045 });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [L.kneeCenterX, L.deskH + 0.010 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [L.kneeCenterX, hasTechRail ? L.deskH + L.shelfH + 0.011 * S : L.deskH + 0.008 * S, -L.deskD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', animGroup, [L.pedX - 0.06 * S, L.deskH + 0.008 * S, 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (drawerTopOff) {
        addSocket('interior_socket', drawerTopOff, [0, -0.015 * S, -drawerBoxD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(topGroup, { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedGroup, { name: 'col_desk_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leftLegGroup, { name: 'col_desk_leg_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (techRailGroup) {
        addAutoCollider(techRailGroup, { name: 'col_desk_tech_rail', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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