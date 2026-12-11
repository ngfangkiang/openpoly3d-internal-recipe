// Asset: telemetry_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic telemetry command workstation with recessed display bay, prismatic slide keyboard tray & diagnostic drawer.
// Rig: hinge_mechanism (tray_slide_pivot, drawer_diag_pivot, monitor_tilt_pivot) | Align: bottom-only

export const meta = {
    id: 'telemetry_desk',
    name: 'Telemetry Command Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'telemetry_console', 'surface_placement'],
    sceneTags: ['telemetry', 'desk', 'workstation', 'office_tech', 'monitor', 'console', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_cyan', options: ['slate_cyan', 'alpine_white', 'tactical_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasSideMonitors: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mission Control Slate', values: { colorway: 'slate_cyan', accentColor: '', widthSpan: 1.55, hasSideMonitors: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Screen', values: { colorway: 'alpine_white', accentColor: '', widthSpan: 1.25, hasSideMonitors: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Deployed Rig', values: { colorway: 'tactical_amber', accentColor: '', widthSpan: 1.85, hasSideMonitors: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Telemetry', values: { colorway: 'slate_cyan', accentColor: '#00E5FF', widthSpan: 1.55, hasSideMonitors: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Alpine Console', values: { colorway: 'alpine_white', accentColor: '#2F6FD6', widthSpan: 1.40, hasSideMonitors: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'server_telemetry_rack', 'dual_monitor_stand', 'desk_cable_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_cyan', 'alpine_white', 'tactical_amber'], 'slate_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.85, 1.55);
    const hasSideMonitors = options.hasSideMonitors !== undefined ? Boolean(options.hasSideMonitors) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideMonitors, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.55;
    const bSeg = roleProfile.bevelSegments || 2;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const PALETTES = {
        slate_cyan: { top: '#3D4450', frame: '#B8C4D0', trim: '#252A33', pad: '#1E232B', accent: '#D4A24C', glow: '#00E5FF', mug: '#EEF5FB' },
        alpine_white: { top: '#E8EDF3', frame: '#C2CCD6', trim: '#464F5E', pad: '#323A46', accent: '#2F6FD6', glow: '#38BDF8', mug: '#C93B4B' },
        tactical_amber: { top: '#353A42', frame: '#69727E', trim: '#1F232A', pad: '#2C2824', accent: '#D4A24C', glow: '#FF9E2C', mug: '#56A846' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.78 * S;
    const deskH = 0.75 * S;
    const topThick = 0.046 * S;
    const legX = deskW * 0.5 - 0.13 * S;
    const pedW = Math.min(0.38 * S, deskW * 0.25);
    const pedH = 0.28 * S;
    const pedD = 0.56 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.06 * S;
    const trayW = Math.min(0.64 * S, deskW - pedW - 0.34 * S);

    const L = strictLayout({
        S, deskW, deskD, deskH, topThick, legX,
        frameH: 0.065 * S,
        footLen: 0.64 * S, footW: 0.085 * S, footH: 0.036 * S,
        colW: 0.072 * S, colD: 0.11 * S,
        pedW, pedH, pedD, pedX,
        drawerW: pedW - 0.056 * S, drawerH: 0.115 * S, drawerD: pedD - 0.06 * S, drawerStroke: 0.28 * S,
        trayW, trayH: 0.042 * S, trayD: 0.28 * S, trayStroke: 0.22 * S,
        mastZ: -deskD * 0.5 + 0.095 * S, mastH: 0.44 * S,
        mainMonW: Math.min(0.76 * S, deskW * 0.50), mainMonH: 0.34 * S, mainMonD: 0.044 * S,
        sideMonW: 0.34 * S, sideMonH: 0.28 * S, sideMonD: 0.038 * S,
        rKnob: 0.018 * S, rMug: 0.040 * S, rCable: 0.011 * S
    });

    const matTop = makeMat('mat_desk_top', 'primary_surface', {
        color: pal.top, roughness: 0.70, metalness: 0.04, microKind: 'panel_lines', weathering: weather
    });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, weathering: weather
    });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_desk_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matMug = makeMat('mat_desk_mug', 'cloth_accent', {
        color: pal.mug, roughness: 0.42, metalness: 0.05
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMainScreen = makeCanvasDecal('mat_telemetry_main_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0A121C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#19324A';
        ctx.lineWidth = 1.5;
        for (let gx = 32; gx < w; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 28); ctx.lineTo(gx, h - 22); ctx.stroke(); }
        for (let gy = 48; gy < h - 20; gy += 36) { ctx.beginPath(); ctx.moveTo(18, gy); ctx.lineTo(w - 18, gy); ctx.stroke(); }

        ctx.fillStyle = '#12263A';
        ctx.fillRect(16, 12, w - 32, 26);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 14px monospace';
        ctx.fillText('TELEMETRY LINK // LIVE STREAM 01', 26, 30, w * 0.56);
        ctx.fillStyle = '#56E39F';
        ctx.fillText('NOMINAL 99.8%', w - 146, 30, 124);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
            const px = 22 + (i / 40) * (w * 0.58);
            const py = h * 0.54 + Math.sin(i * 0.48) * 28 + Math.cos(i * 1.15) * 12;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
            const px = 22 + (i / 40) * (w * 0.58);
            const py = h * 0.72 + Math.cos(i * 0.36) * 16;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const barX0 = w * 0.65;
        const barVals = [0.78, 0.56, 0.91, 0.64, 0.84, 0.49];
        barVals.forEach((v, idx) => {
            const bx = barX0 + idx * 24;
            const bh = v * (h * 0.52);
            ctx.fillStyle = idx === 2 ? '#FF9E2C' : glowHex;
            ctx.fillRect(bx, h - 36 - bh, 14, bh);
        });

        ctx.fillStyle = '#9BB8D3';
        ctx.font = '12px monospace';
        ctx.fillText('PKT/S: 14,820   LAT: 1.4ms   SYNC: LOCK', 24, h - 14, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    const matSideLeftUI = makeCanvasDecal('mat_telemetry_side_l_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.52;
        ctx.strokeStyle = '#1E405E';
        ctx.lineWidth = 2;
        for (const rr of [34, 62, 88]) { ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke(); }
        ctx.beginPath(); ctx.moveTo(cx - 94, cy); ctx.lineTo(cx + 94, cy); ctx.moveTo(cx, cy - 94); ctx.lineTo(cx, cy + 94); ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 58, cy - 54); ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath(); ctx.arc(cx + 42, cy - 38, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.beginPath(); ctx.arc(cx - 32, cy + 28, 5, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 13px monospace';
        ctx.fillText('ORBITAL RADAR', 16, 24, w - 32);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matSideRightUI = makeCanvasDecal('mat_telemetry_side_r_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 13px monospace';
        ctx.fillText('SYS DIAGNOSTICS', 16, 24, w - 32);
        const rows = [
            ['BUS-A', 0.86, glowHex],
            ['BUS-B', 0.68, glowHex],
            ['THERM', 0.54, '#FF9E2C'],
            ['UPLINK', 0.94, '#56E39F'],
            ['CACHE', 0.72, glowHex]
        ];
        rows.forEach(([label, val, col], idx) => {
            const ry = 54 + idx * 36;
            ctx.fillStyle = '#A8C2DA';
            ctx.font = '12px monospace';
            ctx.fillText(label, 16, ry + 14, 58);
            ctx.fillStyle = '#182A3C';
            ctx.fillRect(80, ry, 156, 18);
            ctx.fillStyle = col;
            ctx.fillRect(80, ry, 156 * val, 18);
        });
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matControlPadUI = makeCanvasDecal('mat_telemetry_pad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D1622';
        ctx.fillRect(0, 0, w, h);
        const colors = [glowHex, '#56E39F', '#FF9E2C', '#2F6FD6'];
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = colors[(r * 4 + c) % colors.length];
                ctx.fillRect(14 + c * 58, 18 + r * 52, 46, 38);
                ctx.fillStyle = '#0A121C';
                ctx.font = 'bold 11px monospace';
                ctx.fillText(`CH${r * 4 + c + 1}`, 24 + c * 58, 41 + r * 52, 34);
            }
        }
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.36,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.36,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_desk_accent) matByName.mat_desk_accent.color.set(p.accent);
        if (matByName.mat_desk_mug) matByName.mat_desk_mug.color.set(p.mug);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.38);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Tabletop, Ergonomic Pad & Rear Cable Grommet ----
    const topY = L.deskH - L.topThick * 0.5;
    const tabletop = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, bSeg, smooth)),
        matTop
    ));
    tabletop.position.set(0, topY, 0);
    animGroup.add(tabletop);

    const frontEdgeTrim = makeMesh(
        'desk_front_bezel_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.94, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matFrame
    );
    frontEdgeTrim.position.set(0, L.deskH - L.topThick * 0.55, L.deskD * 0.5 + 0.004 * S);
    animGroup.add(frontEdgeTrim);

    const deskPad = markNamedPart(makeMesh(
        'desk_work_pad',
        makeRoundedBox(L.deskW * 0.44, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6),
        matPad
    ));
    deskPad.position.set(-L.deskW * 0.06, L.deskH + 0.004 * S, 0.14 * S);
    animGroup.add(deskPad);

    const grommetTray = makeMesh(
        'desk_cable_grommet',
        makeRecessedPanel(L.deskW * 0.36, 0.022 * S, 0.075 * S, 0.012 * S, 0.015 * S, 0.004 * S, { upAxis: '+y' }),
        matTrim
    );
    grommetTray.position.set(0, L.deskH - 0.004 * S, -L.deskD * 0.5 + 0.16 * S);
    animGroup.add(grommetTray);

    // ---- 2. Structural Sit-Stand Dual-Column Frame & Continuous Subframe ----
    const subFrameY = L.deskH - L.topThick - L.frameH * 0.5 + 0.008 * S;
    const subRailFront = makeMesh('desk_subframe_front', makeRoundedBox(L.legX * 2 + 0.06 * S, L.frameH, 0.048 * S, 0.008 * S, 1, 2.5), matTrim);
    subRailFront.position.set(0, subFrameY, 0.18 * S);
    const subRailRear = makeMesh('desk_subframe_rear', makeRoundedBox(L.legX * 2 + 0.06 * S, L.frameH, 0.056 * S, 0.008 * S, 1, 2.5), matTrim);
    subRailRear.position.set(0, subFrameY, -0.22 * S);
    animGroup.add(subRailFront, subRailRear);

    const padGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const lowerColH = (L.deskH - L.topThick) * 0.54;
    const upperColH = (L.deskH - L.topThick) * 0.50;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.legX;

        const foot = markNamedPart(makeMesh(
            `desk_foot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footLen, 0.012 * S, bSeg, smooth)),
            matFrame
        ));
        foot.position.set(cx, L.footH * 0.5 + 0.010 * S, -0.02 * S);
        animGroup.add(foot);

        for (const fz of [-L.footLen * 0.42, L.footLen * 0.42]) {
            const lvl = makeMesh(`desk_leveler_${tag}_${fz > 0 ? 'f' : 'b'}`, padGeo, matPad);
            lvl.position.set(cx, 0, -0.02 * S + fz);
            animGroup.add(lvl);
        }

        const colLower = markNamedPart(makeMesh(
            `desk_col_lower_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.colW, lowerColH, L.colD, 0.010 * S, bSeg, smooth)),
            matTrim
        ));
        colLower.position.set(cx, L.footH + lowerColH * 0.5 - 0.006 * S, -0.08 * S);

        const colCollar = makeMesh(
            `desk_col_collar_${tag}`,
            makeRoundedBox(L.colW + 0.014 * S, 0.024 * S, L.colD + 0.014 * S, 0.006 * S, 1, 2.5),
            matAccent
        );
        colCollar.position.set(cx, L.footH + lowerColH - 0.008 * S, -0.08 * S);

        const colUpper = makeMesh(
            `desk_col_upper_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 0.80, upperColH, L.colD * 0.80, 0.008 * S, bSeg, smooth)),
            matFrame
        );
        colUpper.position.set(cx, L.deskH - L.topThick - upperColH * 0.5 + 0.012 * S, -0.08 * S);

        const sideBracket = makeMesh(
            `desk_side_bracket_${tag}`,
            makeRoundedBox(0.044 * S, L.frameH * 0.92, L.deskD - 0.16 * S, 0.008 * S, 1, 2.5),
            matFrame
        );
        sideBracket.position.set(cx, subFrameY, 0);

        animGroup.add(colLower, colCollar, colUpper, sideBracket);
    }
    padGeo.dispose();

    // Rear Crossbeam, Recessed Modesty Apron, Cable Raceway & PDU (BACK 3/4 polish)
    makeStrutBetween(
        'desk_rear_crossbeam',
        [-L.legX, 0.22 * S, -0.10 * S],
        [L.legX, 0.22 * S, -0.10 * S],
        0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
    );

    const rearApronY = L.deskH - L.topThick - 0.14 * S;
    const rearApron = markNamedPart(makeMesh(
        'desk_rear_apron',
        makeRecessedPanel(L.legX * 2 - 0.08 * S, 0.20 * S, 0.036 * S, 0.024 * S, 0.016 * S, 0.006 * S),
        matTrim
    ));
    rearApron.rotation.y = Math.PI;
    rearApron.position.set(0, rearApronY, -L.deskD * 0.5 + 0.11 * S);

    const rearCableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(L.deskW * 0.54, 0.085 * S, 0.105 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    rearCableTray.position.set(-0.08 * S, rearApronY - 0.03 * S, -L.deskD * 0.5 + 0.06 * S);

    const rearPdu = makeMesh(
        'desk_rear_pdu',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.5)),
        matPad
    );
    rearPdu.position.set(-0.08 * S, rearApronY - 0.01 * S, -L.deskD * 0.5 + 0.025 * S);

    const rearPduLed = makeMesh('desk_rear_pdu_led', makeRoundedBox(0.045 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    rearPduLed.position.set(-0.18 * S, rearApronY - 0.01 * S, -L.deskD * 0.5 + 0.001 * S);

    const powerConduit = makeMesh(
        'desk_power_conduit',
        makeTaperedTube([
            [-0.08 * S, rearApronY - 0.04 * S, -L.deskD * 0.5 + 0.05 * S],
            [L.legX * 0.55, 0.36 * S, -0.15 * S],
            [L.legX - 0.03 * S, 0.24 * S, -0.12 * S],
            [L.legX - 0.02 * S, 0.06 * S, -0.11 * S]
        ], L.rCable, 16, 8),
        matPad
    );
    animGroup.add(rearApron, rearCableTray, rearPdu, rearPduLed, powerConduit);

    // ---- 3. Prismatic Slide #1: Center Telemetry Keyboard Tray ----
    const trayX = -L.pedW * 0.46;
    const trayY = L.deskH - L.topThick - 0.068 * S;
    for (const ts of [-1, 1]) {
        const rail = makeMesh(`desk_tray_rail_${ts > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.028 * S, L.trayD + 0.08 * S, 0.004 * S, 1, 2.4), matFrame);
        rail.position.set(trayX + ts * (L.trayW * 0.5 + 0.012 * S), trayY + 0.018 * S, 0.14 * S);
        animGroup.add(rail);
    }

    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [trayX, trayY, L.deskD * 0.5 - 0.06 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayDeck = markNamedPart(makeMesh(
        'desk_keyboard_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.62, 0.005 * S, { upAxis: '+y' }),
        matTrim
    ));
    trayDeck.position.set(0, 0, -L.trayD * 0.5);

    const kbBody = makeMesh('desk_keyboard_body', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.66, 0.018 * S, 0.135 * S, 0.005 * S, 1, 2.5)), matFrame);
    kbBody.position.set(-0.05 * S, 0.004 * S, -L.trayD * 0.48);

    const kbKeys = makeMesh('desk_keyboard_keys', makeRoundedBox(L.trayW * 0.60, 0.008 * S, 0.105 * S, 0.003 * S, 1, 2.4), matPad);
    kbKeys.position.set(-0.05 * S, 0.014 * S, -L.trayD * 0.48);

    const kbLed = makeMesh('desk_keyboard_led', makeRoundedBox(L.trayW * 0.54, 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    kbLed.position.set(-0.05 * S, 0.015 * S, -L.trayD * 0.48 - 0.060 * S);

    const jogDialGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const jogDial = makeMesh('desk_tray_jog_dial', jogDialGeo, matAccent);
    jogDial.position.set(L.trayW * 0.34, -0.002 * S, -L.trayD * 0.46);
    jogDialGeo.dispose();

    const trayLip = makeMesh('desk_tray_handle', makeRoundedBox(0.16 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5), matAccent);
    trayLip.position.set(0, -0.004 * S, 0.008 * S);

    trayOff.add(trayDeck, kbBody, kbKeys, kbLed, jogDial, trayLip);

    // ---- 4. Right Suspended Telemetry Pedestal & Prismatic Slide #2: Diagnostic Drawer ----
    const pedY = L.deskH - L.topThick - L.pedH * 0.5 + 0.008 * S;
    const pedZ = 0.02 * S;
    const pedHousing = markNamedPart(makeMesh(
        'desk_pedestal_housing',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.022 * S, L.pedD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    pedHousing.position.set(L.pedX, pedY, pedZ);
    animGroup.add(pedHousing);

    // Rear louver vents on pedestal for BACK 3/4 detail
    for (let vi = 0; vi < 3; vi++) {
        const louver = makeMesh(`desk_ped_louver_${vi}`, makeRoundedBox(L.pedW * 0.68, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4), matFrame);
        louver.position.set(L.pedX, pedY + (vi - 1) * 0.048 * S, pedZ - L.pedD * 0.5 - 0.004 * S);
        animGroup.add(louver);
    }

    const drawerY = pedY - 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_diag_pivot', animGroup, [L.pedX, drawerY, pedZ + L.pedD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_diag_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'desk_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'desk_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.012 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.007 * S, bSeg, smooth)),
        matTop
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'desk_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.42, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matAccent
    );
    drawerPull.position.set(0, 0.004 * S, 0.026 * S);

    // Diagnostic drive cartridges inside recessed drawer cavity
    for (let di = 0; di < 2; di++) {
        const cart = makeMesh(`desk_diag_cart_${di}`, makeRoundedBox(L.drawerW * 0.38, 0.036 * S, 0.14 * S, 0.005 * S, 1, 2.5), matPad);
        cart.position.set((di === 0 ? -1 : 1) * L.drawerW * 0.22, -0.012 * S, -L.drawerD * 0.46);
        const cartStripe = makeMesh(`desk_diag_cart_led_${di}`, makeRoundedBox(L.drawerW * 0.26, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4), matGlow, false);
        cartStripe.position.set((di === 0 ? -1 : 1) * L.drawerW * 0.22, 0.008 * S, -L.drawerD * 0.46 + 0.055 * S);
        drawerOff.add(cart, cartStripe);
    }
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Static upper rack module inside pedestal bay above drawer
    const rackBay = makeMesh('desk_ped_rack_unit', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.04 * S, 0.088 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matPad);
    rackBay.position.set(L.pedX, pedY + 0.072 * S, pedZ + L.pedD * 0.5 - 0.012 * S);
    const rackLed = makeMesh('desk_ped_rack_led', makeRoundedBox(0.055 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    rackLed.position.set(L.pedX - L.pedW * 0.26, pedY + 0.072 * S, pedZ + L.pedD * 0.5 + 0.006 * S);
    animGroup.add(rackBay, rackLed);

    // ---- 5. Rear-Clamped Telemetry Monitor Rig & Articulated Tilt Pivot ----
    const clampBase = markNamedPart(makeMesh(
        'desk_mast_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.11 * S, 0.010 * S, bSeg, smooth)),
        matTrim
    ));
    clampBase.position.set(0, L.deskH + 0.016 * S, L.mastZ);

    const mastGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, L.mastH], [0.022 * S, L.mastH + 0.016 * S], [0, L.mastH + 0.016 * S]], 12);
    const mastMesh = markNamedPart(makeMesh('desk_monitor_mast', mastGeo, matFrame));
    mastMesh.position.set(0, L.deskH + 0.02 * S, L.mastZ);
    mastGeo.dispose();

    const vesaCollar = makeMesh('desk_vesa_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.075 * S, 0.085 * S, 0.010 * S, 1, 2.5)), matTrim);
    vesaCollar.position.set(0, L.deskH + 0.34 * S, L.mastZ + 0.015 * S);
    animGroup.add(clampBase, mastMesh, vesaCollar);

    const monitorGroup = makeGroup('desk_monitors_group');
    animGroup.add(monitorGroup);

    const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', monitorGroup, [0, L.deskH + 0.34 * S, L.mastZ + 0.068 * S], {
        role: 'monitor_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-12, 22] }
    }));
    const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.04, 0, 0] });

    // Main Ultrawide Monitor with recessed bezel + unobstructed backing + 512px telemetry UI
    const mainBezel = markNamedPart(makeMesh(
        'desk_main_monitor_bezel',
        makeRecessedPanel(L.mainMonW, L.mainMonH, L.mainMonD, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
        matTrim
    ));
    mainBezel.position.set(0, 0, 0.028 * S);

    const mainScreenBack = makeMesh(
        'desk_main_screen_plate',
        makeRoundedBox(L.mainMonW - 0.044 * S, L.mainMonH - 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matPad
    );
    mainScreenBack.position.set(0, 0, 0.036 * S);
    monitorOff.add(mainBezel, mainScreenBack);

    mountSurfaceDecal(
        'desk_main_telemetry_decal', mainScreenBack, matMainScreen,
        [L.mainMonW - 0.056 * S, L.mainMonH - 0.056 * S],
        { face: '+z', surfaceOffset: 0.0045, parent: monitorOff }
    );

    // Rear monitor housing spine & ambient status strip (BACK 3/4 detail)
    const mainRearSpine = makeMesh(
        'desk_main_rear_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mainMonW * 0.42, L.mainMonH * 0.48, 0.022 * S, 0.008 * S, 1, 2.5)),
        matFrame
    );
    mainRearSpine.position.set(0, 0, 0.002 * S);

    const topSensorBar = makeMesh(
        'desk_overhead_sensor_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mainMonW * 0.36, 0.026 * S, 0.046 * S, 0.008 * S, 1, 2.5)),
        matTrim
    );
    topSensorBar.position.set(0, L.mainMonH * 0.5 + 0.014 * S, 0.032 * S);

    const topSensorLens = makeMesh(
        'desk_overhead_sensor_lens',
        makeRoundedBox(0.052 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matGlass, false
    );
    topSensorLens.position.set(0, L.mainMonH * 0.5 + 0.014 * S, 0.056 * S);

    const topLedStrip = makeMesh(
        'desk_overhead_led_strip',
        makeRoundedBox(L.mainMonW * 0.24, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4),
        matGlow, false
    );
    topLedStrip.position.set(0, L.mainMonH * 0.5 + 0.002 * S, 0.052 * S);
    monitorOff.add(mainRearSpine, topSensorBar, topSensorLens, topLedStrip);

    // Optional Flanking Side Telemetry Monitors (`hasSideMonitors` structure knob)
    if (hasSideMonitors) {
        const wingDistX = L.mainMonW * 0.5 + L.sideMonW * 0.48 + 0.026 * S;
        const wingZ = 0.088 * S;
        const wingYaw = 0.40;
        const knuckleGeo = makeLatheProfile([[0, -0.026 * S], [0.020 * S, -0.026 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const elbowX = sgn * (L.mainMonW * 0.38);
            const elbowZ = -0.018 * S;

            makeStrutBetween(
                `desk_side_arm_in_${tag}`,
                [0, 0, -0.022 * S], [elbowX, 0, elbowZ],
                0.014 * S, matFrame, { parent: monitorOff, embed: 0.012 * S }
            );
            makeStrutBetween(
                `desk_side_arm_out_${tag}`,
                [elbowX, 0, elbowZ], [sgn * wingDistX, 0, wingZ - 0.022 * S],
                0.013 * S, matFrame, { parent: monitorOff, embed: 0.012 * S }
            );

            const knuckle = makeMesh(`desk_side_knuckle_${tag}`, knuckleGeo, matAccent);
            knuckle.position.set(elbowX, 0, elbowZ);
            monitorOff.add(knuckle);

            const wingGrp = makeGroup(`desk_side_monitor_${tag}`);
            wingGrp.position.set(sgn * wingDistX, 0, wingZ);
            wingGrp.rotation.y = -sgn * wingYaw;
            monitorOff.add(wingGrp);

            const sideBezel = markNamedPart(makeMesh(
                `desk_side_bezel_${tag}`,
                makeRecessedPanel(L.sideMonW, L.sideMonH, L.sideMonD, 0.015 * S, 0.014 * S, 0.007 * S, { upAxis: '+z' }),
                matTrim
            ));
            const sideBack = makeMesh(
                `desk_side_plate_${tag}`,
                makeRoundedBox(L.sideMonW - 0.036 * S, L.sideMonH - 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.4),
                matPad
            );
            sideBack.position.set(0, 0, 0.008 * S);

            const sideRearCap = makeMesh(
                `desk_side_rear_${tag}`,
                makeRoundedBox(L.sideMonW * 0.46, L.sideMonH * 0.44, 0.018 * S, 0.006 * S, 1, 2.5),
                matFrame
            );
            sideRearCap.position.set(0, 0, -0.024 * S);
            wingGrp.add(sideBezel, sideBack, sideRearCap);

            mountSurfaceDecal(
                `desk_side_ui_${tag}`, sideBack, sgn < 0 ? matSideLeftUI : matSideRightUI,
                [L.sideMonW - 0.048 * S, L.sideMonH - 0.048 * S],
                { face: '+z', surfaceOffset: 0.0045, parent: wingGrp }
            );
        }
        knuckleGeo.dispose();
    }

    // ---- 6. Asymmetric Desktop Telemetry Props (Control Deck, Trackball Puck, Insulated Mug) ----
    const deckX = -L.deskW * 0.33;
    const deckZ = 0.05 * S;
    const ctrlDeck = markNamedPart(makeMesh(
        'desk_telemetry_pad_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.038 * S, 0.14 * S, 0.009 * S, bSeg, smooth)),
        matTrim
    ));
    ctrlDeck.position.set(deckX, L.deskH + 0.019 * S, deckZ);
    ctrlDeck.rotation.set(0.16, 0.18, 0);
    animGroup.add(ctrlDeck);

    const ctrlScreen = makeMesh(
        'desk_telemetry_pad_screen',
        makeRoundedBox(0.185 * S, 0.006 * S, 0.095 * S, 0.002 * S, 1, 2.4),
        matPad
    );
    ctrlScreen.position.set(deckX, L.deskH + 0.039 * S, deckZ - 0.005 * S);
    ctrlScreen.rotation.set(0.16, 0.18, 0);
    animGroup.add(ctrlScreen);

    mountSurfaceDecal(
        'desk_telemetry_pad_decal', ctrlScreen, matControlPadUI,
        [0.172 * S, 0.084 * S],
        { face: '+y', surfaceOffset: 0.0045, parent: animGroup }
    );

    const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S], [L.rKnob * 0.78, 0.022 * S], [0, 0.022 * S]], 10);
    for (let ki = 0; ki < 2; ki++) {
        const knob = makeMesh(`desk_pad_knob_${ki}`, knobGeo, matAccent);
        knob.position.set(deckX + (ki === 0 ? -0.055 : 0.055) * S, L.deskH + 0.024 * S, deckZ + 0.058 * S);
        animGroup.add(knob);
    }
    knobGeo.dispose();

    // Wireless telemetry trackball / mouse puck
    const puck = makeMesh('desk_mouse_puck', makeRoundedBox(0.068 * S, 0.026 * S, 0.105 * S, 0.014 * S, 2, 2.3), matFrame);
    puck.position.set(L.deskW * 0.10, L.deskH + 0.018 * S, 0.15 * S);
    puck.rotation.y = -0.10 + (rand() - 0.5) * 0.05;
    animGroup.add(puck);

    // Insulated telemetry mug on right deck
    const mugX = L.deskW * 0.35;
    const mugZ = 0.15 * S;
    const mugGeo = makeLatheProfile([
        [0, 0], [L.rMug * 0.90, 0], [L.rMug, 0.016 * S], [L.rMug * 1.04, 0.098 * S],
        [L.rMug * 0.86, 0.102 * S], [L.rMug * 0.82, 0.084 * S], [0, 0.084 * S]
    ], 12);
    const mug = makeMesh('desk_coffee_mug', mugGeo, matMug);
    mug.position.set(mugX, L.deskH - 0.002 * S, mugZ);
    mug.rotation.y = 0.45 + (rand() - 0.5) * 0.08;
    const mugBand = makeMesh('desk_mug_grip_band', makeLatheProfile([[0, 0], [L.rMug * 1.06, 0], [L.rMug * 1.06, 0.032 * S], [0, 0.032 * S]], 12), matPad);
    mugBand.position.set(mugX, L.deskH + 0.032 * S, mugZ);
    animGroup.add(mug, mugBand);
    mugGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', monitorOff, [0, L.mainMonH * 0.5 + 0.032 * S, 0.032 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [mugX, L.deskH, mugZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([tabletop, rearApron, pedHousing], { name: 'col_desk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(monitorGroup, { name: 'col_desk_monitors', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}