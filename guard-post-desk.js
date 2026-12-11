// Asset: guard_post_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Security checkpoint workstation desk with prismatic drawer, hinged locker door, barrier console & optional dual CCTV rig.

export const meta = {
    id: 'guard_post_desk',
    name: 'Guard Post Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['desk', 'guard_post', 'security', 'checkpoint', 'workstation', 'office', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'security_slate', options: ['security_slate', 'checkpoint_olive', 'facility_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hasCctvRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Security Slate Post', values: { colorway: 'security_slate', accentColor: '', widthSpan: 1.50, hasCctvRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lobby Desk', values: { colorway: 'facility_ivory', accentColor: '', widthSpan: 1.25, hasCctvRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Checkpoint Rig', values: { colorway: 'checkpoint_olive', accentColor: '', widthSpan: 1.75, hasCctvRig: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Watch', values: { colorway: 'security_slate', accentColor: '#00E5FF', widthSpan: 1.55, hasCctvRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Patrol Desk', values: { colorway: 'checkpoint_olive', accentColor: '#FF9E2C', widthSpan: 1.40, hasCctvRig: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['security_barrier_gate', 'guard_swivel_chair', 'wall_cctv_camera', 'checkpoint_key_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['security_slate', 'checkpoint_olive', 'facility_ivory'], 'security_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const hasCctvRig = options.hasCctvRig !== undefined ? Boolean(options.hasCctvRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCctvRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        security_slate: {
            body: '#3C4654', top: '#8B6240', trim: '#B8C4D0', dark: '#272D36',
            pad: '#2D343E', accent: '#E0A82E', glow: '#00E5FF', screenBg: '#0C1A24'
        },
        checkpoint_olive: {
            body: '#485647', top: '#7C5A3B', trim: '#C4B898', dark: '#293029',
            pad: '#343B32', accent: '#D97B29', glow: '#FF9E2C', screenBg: '#101D18'
        },
        facility_ivory: {
            body: '#CFD6DF', top: '#C49F72', trim: '#8E9BAA', dark: '#3B434E',
            pad: '#3B5875', accent: '#2F6FD6', glow: '#34D399', screenBg: '#0E1C28'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.security_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);
    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.76 * S;
    const topThick = 0.052 * S;
    const plinthH = 0.055 * S;
    const pedW = clamp(widthSpan * 0.30, 0.38, 0.48, 0.44) * S;
    const pedD = deskD - 0.12 * S;
    const pedH = deskH - topThick - plinthH + 0.008 * S;
    const pedX = -deskW * 0.5 + pedW * 0.5 + 0.05 * S;
    const pedZ = -0.01 * S;
    const apronH = 0.135 * S;
    const apronY = deskH - topThick - apronH * 0.5 + 0.008 * S;
    const kneeLeftX = deskW * 0.5 - 0.08 * S;
    const kneeRightX = pedX + pedW * 0.5 + 0.04 * S;
    const kneeSpanW = Math.max(0.46 * S, kneeLeftX - kneeRightX);
    const drawerW = clamp(kneeSpanW * 0.78, 0.36 * S, 0.56 * S, 0.46 * S);
    const drawerH = 0.105 * S;
    const drawerD = 0.52 * S;
    const drawerX = (kneeLeftX + kneeRightX) * 0.5;
    const riserW = deskW * 0.86;
    const riserH = 0.095 * S;
    const riserD = 0.21 * S;
    const riserZ = -deskD * 0.5 + riserD * 0.5 + 0.03 * S;
    const plaqueW = Math.min(deskW * 0.42, 0.62 * S);
    const plaqueH = 0.16 * S;

    const L = strictLayout({
        S, smooth, deskW, deskH, deskD, topThick, plinthH,
        pedW, pedD, pedH, pedX, pedZ, pedY: plinthH + pedH * 0.5,
        pedShelfY: plinthH + pedH * 0.46,
        apronH, apronY, kneeLeftX, kneeRightX, kneeSpanW,
        drawerW, drawerH, drawerD, drawerX, drawerStroke: 0.30 * S,
        legH: deskH - topThick + 0.01 * S,
        riserW, riserH, riserD, riserZ,
        plaqueW, plaqueH, hasCctvRig: hasCctvRig ? 1 : 0,
        rLegTop: 0.028 * S, rLegBot: 0.022 * S, rMast: 0.020 * S, rBeacon: 0.032 * S
    });

    const matBody = makeMat('mat_desk_body', 'primary_surface', {
        color: pal.body, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTop = makeMat('mat_desk_top', 'wood_natural', {
        color: pal.top, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_desk_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80
    });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_desk_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.56, metalness: 0.06
    });
    const matPaper = makeMat('mat_desk_paper', 'secondary_trim', {
        color: '#F2EDE2', roughness: 0.88, metalness: 0.0
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRedBtn = makeMat('mat_btn_red', 'emissive_core', {
        color: '#E03E3E', roughness: 0.22, metalness: 0.06,
        emissive: '#FF3B3B', emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: '#FF3B3B', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF3B3B', nightEmissiveIntensity: 1.15
    });
    const matGrnBtn = makeMat('mat_btn_grn', 'emissive_core', {
        color: '#2FB36D', roughness: 0.22, metalness: 0.06,
        emissive: '#34D399', emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: '#34D399', dayEmissiveIntensity: 0.22,
        nightEmissive: '#34D399', nightEmissiveIntensity: 1.15
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E252E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        ctx.strokeStyle = '#DCE4EE';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, h * 0.22, w - 28, h * 0.56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECURITY POST 04', w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CHECKPOINT · STOP & PRESENT ID', w * 0.5, h * 0.66, w - 64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18, transparent: false });

    const matConsoleDecal = makeCanvasDecal('mat_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#182028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384654';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#0D262E';
        ctx.fillRect(20, 20, w - 40, 72);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('GATE-A: LOCKED', 32, 46, w - 64);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = '18px monospace';
        ctx.fillText('CAM 01-04 ONLINE', 32, 74, w - 64);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r === 2 && c === 3) ? '#2FB36D' : '#334150';
                ctx.fillRect(24 + c * 54, 110 + r * 42, 44, 30);
            }
        }
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.12, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        const cols = 2, rows = 2;
        const cw = (w - 30) / cols, ch = (h - 30) / rows;
        const labels = ['CAM-01 GATE', 'CAM-02 LOBBY', 'CAM-03 YARD', 'CAM-04 DOCK'];
        for (let i = 0; i < 4; i++) {
            const cx = 10 + (i % 2) * (cw + 10);
            const cy = 10 + Math.floor(i / 2) * (ch + 10);
            ctx.fillStyle = '#152A36';
            ctx.fillRect(cx, cy, cw, ch);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 3;
            ctx.strokeRect(cx + 2, cy + 2, cw - 4, ch - 4);
            ctx.fillStyle = '#1E3C4C';
            ctx.fillRect(cx + 12, cy + ch * 0.56, cw - 24, ch * 0.34);
            ctx.fillStyle = '#E6F7FF';
            ctx.font = 'bold 22px monospace';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(labels[i], cx + 10, cy + 10, cw - 20);
            ctx.fillStyle = i === 0 ? '#FF4D4D' : '#34D399';
            ctx.beginPath();
            ctx.arc(cx + cw - 18, cy + 20, 7, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 512, height: 320, roughness: 0.18, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.security_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_body) matByName.mat_desk_body.color.set(p.body);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_dark) matByName.mat_desk_dark.color.set(p.dark);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_desk_accent) matByName.mat_desk_accent.color.set(p.accent);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.35);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.mat_screen_decal) {
            setDayEmissive(matByName.mat_screen_decal, g, 0.25);
            setNightEmissive(matByName.mat_screen_decal, g, 0.90);
        }
        if (matByName.mat_console_decal) {
            setDayEmissive(matByName.mat_console_decal, g, 0.12);
            setNightEmissive(matByName.mat_console_decal, g, 0.65);
        }
    });

    // 1. Primary Tabletop, Wrist Bumper & Rear Equipment Riser
    const topMesh = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smooth)),
        matTop
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const frontLip = makeMesh(
        'desk_front_lip',
        makeRoundedBox(L.deskW - 0.04 * S, 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.5),
        matPad
    );
    frontLip.position.set(0, L.deskH - L.topThick * 0.45, L.deskD * 0.5 + 0.004 * S);
    animGroup.add(frontLip);

    const deskPad = makeMesh(
        'desk_leather_mat',
        makeRoundedBox(L.kneeSpanW * 0.78, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6),
        matPad
    );
    deskPad.position.set(L.drawerX, L.deskH + 0.004 * S, 0.12 * S);
    animGroup.add(deskPad);

    const riserTop = markNamedPart(makeMesh(
        'desk_top_riser',
        bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, 0.028 * S, L.riserD, 0.009 * S, 2, L.smooth)),
        matBody
    ));
    riserTop.position.set(0, L.deskH + L.riserH - 0.014 * S, L.riserZ);
    animGroup.add(riserTop);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const riserFoot = makeMesh(
            `desk_riser_post_${tag}`,
            makeRoundedBox(0.036 * S, L.riserH - 0.016 * S, L.riserD - 0.03 * S, 0.008 * S, 1, 2.5),
            matDark
        );
        riserFoot.position.set(sx * (L.riserW * 0.5 - 0.05 * S), L.deskH + (L.riserH - 0.024 * S) * 0.5, L.riserZ);
        animGroup.add(riserFoot);
    }

    // 2. Rear Armored Modesty Panel (-Z), Mounted Security Plaque, Cable Tray & Louver Vent
    const modestyW = L.deskW - 0.14 * S;
    const modestyH = L.deskH - L.topThick - 0.11 * S;
    const modestyZ = -L.deskD * 0.5 + 0.065 * S;
    const modestyPanel = markNamedPart(makeMesh(
        'desk_modesty_panel',
        makeRecessedPanel(modestyW, modestyH, 0.046 * S, 0.042 * S, 0.020 * S, 0.007 * S, { upAxis: '-z' }),
        matBody
    ));
    modestyPanel.position.set(0, L.deskH - L.topThick - modestyH * 0.5 + 0.008 * S, modestyZ);
    animGroup.add(modestyPanel);

    const plaqueFrame = markNamedPart(makeMesh(
        'desk_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 1, 2.5)),
        matDark
    ));
    mountOnBounds(plaqueFrame, modestyPanel, '-z', 0.003 * S, [0, 0.07 * S, 0], animGroup);
    mountSurfaceDecal('desk_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.92, L.plaqueH * 0.84], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rearVent = makeMesh(
        'desk_rear_vent_panel',
        makeRecessedPanel(L.pedW * 0.72, 0.14 * S, 0.024 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
        matDark
    );
    mountOnBounds(rearVent, modestyPanel, '-z', 0.003 * S, [L.pedX, -0.14 * S, 0], animGroup);

    const cableTray = makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(L.kneeSpanW * 0.72, 0.075 * S, 0.095 * S, 0.012 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }),
        matDark
    );
    cableTray.position.set(L.drawerX, L.apronY - 0.07 * S, modestyZ + 0.075 * S);
    animGroup.add(cableTray);

    // 3. Left Tubular Steel Frame (+X Side) with Continuous Side Apron & Stretcher Rail
    const apronLeft = makeMesh(
        'desk_apron_left',
        makeRoundedBox(0.042 * S, L.apronH, L.deskD - 0.14 * S, 0.008 * S, 1, 2.5),
        matBody
    );
    apronLeft.position.set(L.kneeLeftX, L.apronY, 0);
    animGroup.add(apronLeft);

    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot, 0.045 * S],
        [L.rLegTop, L.legH], [0, L.legH]
    ], 10);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.32, 0], [L.rLegBot * 1.25, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const lz = sz * (L.deskD * 0.5 - 0.085 * S);
        const leg = markNamedPart(makeMesh(`desk_leg_l_${tag}`, legGeo, matTrim));
        leg.position.set(L.kneeLeftX, 0, lz);
        const foot = makeMesh(`desk_foot_l_${tag}`, footGeo, matPad);
        foot.position.set(L.kneeLeftX, 0, lz);
        animGroup.add(leg, foot);
    }
    legGeo.dispose();
    footGeo.dispose();

    makeStrutBetween(
        'desk_stretcher_l',
        [L.kneeLeftX, 0.16 * S, -L.deskD * 0.5 + 0.085 * S],
        [L.kneeLeftX, 0.16 * S, L.deskD * 0.5 - 0.085 * S],
        0.017 * S, matDark, { parent: animGroup, embed: 0.016 * S }
    );

    // 4. Right Storage Pedestal Locker (-X Side) with Recessed Cavity & Outward-Swinging Hinged Door
    const pedPlinth = makeMesh(
        'desk_pedestal_plinth',
        makeRoundedBox(L.pedW - 0.024 * S, L.plinthH, L.pedD - 0.024 * S, 0.008 * S, 1, 2.5),
        matDark
    );
    pedPlinth.position.set(L.pedX, L.plinthH * 0.5, L.pedZ);
    animGroup.add(pedPlinth);

    const pedBody = markNamedPart(makeMesh(
        'desk_pedestal_body',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.028 * S, L.pedD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matBody
    ));
    pedBody.position.set(L.pedX, L.pedY, L.pedZ);
    animGroup.add(pedBody);

    const pedShelf = makeMesh(
        'desk_pedestal_shelf',
        makeRoundedBox(L.pedW - 0.072 * S, 0.020 * S, L.pedD * 0.68, 0.004 * S, 1, 2.5),
        matTrim
    );
    pedShelf.position.set(L.pedX, L.pedShelfY, L.pedZ - 0.02 * S);
    animGroup.add(pedShelf);

    const pedFrontZ = L.pedZ + L.pedD * 0.5;
    const doorHingeX = L.pedX - L.pedW * 0.5 + 0.014 * S;
    const doorW = L.pedW - 0.024 * S;
    const doorH = L.pedH - 0.026 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, L.pedY, pedFrontZ + 0.010 * S], {
        role: 'locker_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.15, 0] });

    const doorPanel = markNamedPart(makeMesh(
        'desk_locker_door',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matBody
    ));
    doorPanel.position.set(doorW * 0.5, 0, 0.008 * S);

    const doorStripe = makeMesh(
        'desk_locker_stripe',
        makeRoundedBox(doorW - 0.04 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matAccent
    );
    doorStripe.position.set(doorW * 0.5, doorH * 0.34, 0.022 * S);

    const doorHandle = makeMesh(
        'desk_locker_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.13 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matTrim
    );
    doorHandle.position.set(doorW - 0.045 * S, 0.06 * S, 0.028 * S);

    const lockGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0, 0.014 * S]], 10);
    const doorLock = makeMesh('desk_locker_lock', lockGeo, matTrim);
    doorLock.rotation.x = Math.PI * 0.5;
    doorLock.position.set(doorW - 0.045 * S, 0.18 * S, 0.018 * S);
    lockGeo.dispose();

    doorOff.add(doorPanel, doorStripe, doorHandle, doorLock);

    const hingeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.044 * S], [0, 0.044 * S]], 8);
    for (const hy of [-0.18 * S, 0.18 * S]) {
        const hMesh = makeMesh(`desk_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matDark);
        hMesh.position.set(doorHingeX, L.pedY + hy - 0.022 * S, pedFrontZ + 0.012 * S);
        animGroup.add(hMesh);
    }
    hingeGeo.dispose();

    // 5. Under-Desk Prismatic Slide Security Drawer
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, L.apronY, L.deskD * 0.5 - 0.055 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'desk_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'desk_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matBody
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'desk_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
        matTrim
    );
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 6. Tabletop Gate-Barrier Control Console, RFID Scanner, Clipboard & Comms Radio
    const consoleX = L.pedX + 0.02 * S;
    const consoleZ = 0.09 * S;
    const consoleBody = markNamedPart(makeMesh(
        'desk_console_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.068 * S, 0.22 * S, 0.010 * S, 2, L.smooth)),
        matDark
    ));
    consoleBody.position.set(consoleX, L.deskH + 0.032 * S, consoleZ);
    animGroup.add(consoleBody);

    mountSurfaceDecal('desk_console_decal', consoleBody, matConsoleDecal, [0.16 * S, 0.16 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.03 * S, 0], conformToSurface: 'auto'
    });

    const btnGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.014 * S], [0, 0.014 * S]], 10);
    const btnRed = makeMesh('desk_barrier_btn_red', btnGeo, matRedBtn);
    btnRed.position.set(consoleX + 0.082 * S, L.deskH + 0.064 * S, consoleZ - 0.042 * S);
    const btnGrn = makeMesh('desk_barrier_btn_grn', btnGeo, matGrnBtn);
    btnGrn.position.set(consoleX + 0.082 * S, L.deskH + 0.064 * S, consoleZ + 0.012 * S);
    btnGeo.dispose();
    animGroup.add(btnRed, btnGrn);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [consoleX + 0.082 * S, L.deskH + 0.064 * S, consoleZ + 0.068 * S], {
        role: 'barrier_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));
    const leverStem = makeMesh('desk_barrier_lever_stem', makeRoundedBox(0.012 * S, 0.055 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTrim);
    leverStem.position.set(0, 0.025 * S, 0);
    const leverKnob = makeMesh('desk_barrier_lever_knob', makeRoundedBox(0.030 * S, 0.020 * S, 0.022 * S, 0.007 * S, 1, 2.4), matAccent);
    leverKnob.position.set(0, 0.054 * S, 0);
    leverPivot.add(leverStem, leverKnob);

    // RFID Badge Scanner Pad
    const scanX = L.deskW * 0.5 - 0.16 * S;
    const scanZ = 0.14 * S;
    const badgeScanner = makeMesh('desk_badge_scanner', makeRoundedBox(0.11 * S, 0.020 * S, 0.14 * S, 0.007 * S, 1, 2.5), matDark);
    badgeScanner.position.set(scanX, L.deskH + 0.009 * S, scanZ);
    const scannerLed = makeMesh('desk_scanner_led', makeRoundedBox(0.075 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    scannerLed.position.set(scanX, L.deskH + 0.019 * S, scanZ - 0.045 * S);
    animGroup.add(badgeScanner, scannerLed);

    // Micro-tilted Guard Logbook / Clipboard (hero asymmetry)
    const clipX = L.drawerX + 0.04 * S;
    const clipZ = 0.13 * S;
    const clipYaw = (rand() - 0.5) * 0.10 + 0.14;
    const clipBoard = makeMesh('desk_clipboard_base', makeRoundedBox(0.20 * S, 0.010 * S, 0.27 * S, 0.004 * S, 1, 2.5), matBody);
    clipBoard.position.set(clipX, L.deskH + 0.012 * S, clipZ);
    clipBoard.rotation.y = clipYaw;
    const clipPaper = makeMesh('desk_clipboard_paper', makeRoundedBox(0.175 * S, 0.006 * S, 0.235 * S, 0.002 * S, 1, 2.4), matPaper);
    clipPaper.position.set(0, 0.007 * S, 0.006 * S);
    const clipMetal = makeMesh('desk_clipboard_clip', makeRoundedBox(0.085 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4), matTrim);
    clipMetal.position.set(0, 0.011 * S, -0.112 * S);
    clipBoard.add(clipPaper, clipMetal);
    animGroup.add(clipBoard);

    // Comms Radio Charger & Handset on Left Riser
    const radX = L.riserW * 0.36;
    const radY = L.deskH + L.riserH;
    const radioDock = makeMesh('desk_radio_dock', makeRoundedBox(0.085 * S, 0.036 * S, 0.075 * S, 0.008 * S, 1, 2.5), matDark);
    radioDock.position.set(radX, radY + 0.016 * S, L.riserZ);
    const radioBody = makeMesh('desk_radio_handset', makeRoundedBox(0.056 * S, 0.125 * S, 0.038 * S, 0.009 * S, 2, 2.5), matPad);
    radioBody.position.set(radX, radY + 0.082 * S, L.riserZ);
    const radioAnt = makeMesh('desk_radio_antenna', makeRoundedBox(0.009 * S, 0.095 * S, 0.009 * S, 0.003 * S, 1, 2.4), matDark);
    radioAnt.position.set(radX + 0.018 * S, radY + 0.185 * S, L.riserZ);
    animGroup.add(radioDock, radioBody, radioAnt);

    // 7. Structure Knob: Dual CCTV Monitor Rig, Status Beacon & Gooseneck Intercom Mic
    if (hasCctvRig) {
        const rigY = L.deskH + L.riserH;
        const mastBase = makeMesh('cctv_mast_base', makeRoundedBox(0.14 * S, 0.022 * S, 0.12 * S, 0.008 * S, 1, 2.5), matDark);
        mastBase.position.set(0, rigY + 0.009 * S, L.riserZ - 0.015 * S);
        const mastGeo = makeLatheProfile([[0, 0], [L.rMast, 0], [L.rMast, 0.30 * S], [0, 0.30 * S]], 10);
        const mastPost = markNamedPart(makeMesh('cctv_mast_post', mastGeo, matTrim));
        mastPost.position.set(0, rigY + 0.015 * S, L.riserZ - 0.015 * S);
        mastGeo.dispose();

        const crossBar = makeMesh('cctv_crossbar', makeRoundedBox(0.68 * S, 0.030 * S, 0.030 * S, 0.008 * S, 1, 2.5), matDark);
        crossBar.position.set(0, rigY + 0.25 * S, L.riserZ + 0.005 * S);
        animGroup.add(mastBase, mastPost, crossBar);

        const monW = 0.38 * S, monH = 0.24 * S, monD = 0.034 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const monFrame = markNamedPart(makeMesh(
                `cctv_mon_${tag}_frame`,
                makeRecessedPanel(monW, monH, monD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
                matDark
            ));
            monFrame.position.set(sgn * 0.22 * S, rigY + 0.25 * S, L.riserZ + 0.042 * S);
            monFrame.rotation.y = -sgn * 0.18;

            const screenPlate = makeMesh(
                `cctv_mon_${tag}_screen`,
                makeRoundedBox(monW - 0.040 * S, monH - 0.040 * S, 0.008 * S, 0.002 * S, 1, 2.4),
                matPad
            );
            screenPlate.position.set(0, 0, 0.006 * S);
            monFrame.add(screenPlate);
            mountSurfaceDecal(`cctv_mon_${tag}_decal`, screenPlate, matScreenDecal, [monW - 0.046 * S, monH - 0.046 * S], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });

            const screenGlass = makeMesh(
                `cctv_mon_${tag}_glass`,
                makeRoundedBox(monW - 0.038 * S, monH - 0.038 * S, 0.004 * S, 0.001 * S, 1, 2.4),
                matGlass, false
            );
            screenGlass.position.set(0, 0, 0.015 * S);
            monFrame.add(screenGlass);
            animGroup.add(monFrame);
        }

        // Security Status Beacon on Right Riser (-X)
        const bx = -L.riserW * 0.39;
        const bBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.10, 0.026 * S], [0, 0.026 * S]], 12);
        const beaconBase = makeMesh('cctv_beacon_base', bBaseGeo, matDark);
        beaconBase.position.set(bx, rigY, L.riserZ);
        bBaseGeo.dispose();

        const bCoreGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.62, 0], [L.rBeacon * 0.56, 0.056 * S], [0, 0.068 * S]], 10);
        const beaconCore = makeMesh('cctv_beacon_core', bCoreGeo, matGlow, false);
        beaconCore.position.set(bx, rigY + 0.020 * S, L.riserZ);
        bCoreGeo.dispose();

        const bLensGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.062 * S], [L.rBeacon * 0.60, 0.088 * S], [0, 0.094 * S]], 12);
        const beaconLens = makeMesh('cctv_beacon_lens', bLensGeo, matGlass, false);
        beaconLens.position.set(bx, rigY + 0.022 * S, L.riserZ);
        bLensGeo.dispose();
        animGroup.add(beaconBase, beaconCore, beaconLens);

        // Gooseneck Dispatch Intercom Microphone
        const mx = L.drawerX - 0.24 * S;
        const mz = L.riserZ + 0.14 * S;
        const micBase = makeMesh('cctv_mic_base', makeRoundedBox(0.072 * S, 0.020 * S, 0.082 * S, 0.007 * S, 1, 2.5), matDark);
        micBase.position.set(mx, L.deskH + 0.009 * S, mz);
        const micNeckGeo = makeTaperedTube([
            [mx, L.deskH + 0.016 * S, mz],
            [mx, L.deskH + 0.11 * S, mz - 0.015 * S],
            [mx + 0.015 * S, L.deskH + 0.175 * S, mz + 0.045 * S]
        ], [0.007 * S, 0.006 * S, 0.005 * S], 10, 8);
        const micNeck = makeMesh('cctv_mic_neck', micNeckGeo, matTrim);
        const micHead = makeMesh('cctv_mic_head', makeRoundedBox(0.022 * S, 0.022 * S, 0.036 * S, 0.008 * S, 1, 2.4), matPad);
        micHead.position.set(mx + 0.016 * S, L.deskH + 0.178 * S, mz + 0.056 * S);
        animGroup.add(micBase, micNeck, micHead);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.drawerX, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.pedX, L.pedShelfY + 0.012 * S, L.pedZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.deskH + L.riserH, L.riserZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([topMesh, riserTop, modestyPanel], { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([pedBody, pedPlinth], { name: 'col_desk_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}