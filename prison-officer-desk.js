// Asset: prison_officer_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (workstation_pro_rig) | Rig: hinge_mechanism
// Industrial steel correctional officer workstation with dual sliding drawers, rear modesty vents, and optional CCTV console.

export const meta = {
    id: 'prison_officer_desk',
    name: 'Prison Officer Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'security_console', 'surface_placement'],
    sceneTags: ['prison', 'officer', 'guard', 'desk', 'security', 'workstation', 'steel', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warden_steel', options: ['warden_steel', 'cellblock_olive', 'nightwatch_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hasSecurityConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Warden Steel Post',
            values: { colorway: 'warden_steel', accentColor: '', widthSpan: 1.50, hasSecurityConsole: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cellblock Desk',
            values: { colorway: 'cellblock_olive', accentColor: '', widthSpan: 1.25, hasSecurityConsole: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Command Post Open',
            values: { colorway: 'nightwatch_charcoal', accentColor: '', widthSpan: 1.75, hasSecurityConsole: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Watch Lockdown',
            values: { colorway: 'nightwatch_charcoal', accentColor: '#FF9E2C', widthSpan: 1.55, hasSecurityConsole: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Olive Intake Desk',
            values: { colorway: 'cellblock_olive', accentColor: '#00E5FF', widthSpan: 1.60, hasSecurityConsole: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['prison_cell_door', 'security_swivel_chair', 'cctv_wall_monitor', 'evidence_filing_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warden_steel', 'cellblock_olive', 'nightwatch_charcoal'], 'warden_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const hasSecurityConsole = options.hasSecurityConsole !== undefined ? Boolean(options.hasSecurityConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSecurityConsole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const PALETTES = {
        warden_steel: {
            steel: '#4C5B6B', top: '#6D757E', dark: '#293038',
            chrome: '#B8C4D0', brass: '#D4A24C', rubber: '#232830',
            folder: '#D6B882', binder: '#2F527A', glow: '#FF9E2C', screen: '#2EE6C5'
        },
        cellblock_olive: {
            steel: '#556151', top: '#7A6C58', dark: '#2B302A',
            chrome: '#B6C0C8', brass: '#CFA04A', rubber: '#262925',
            folder: '#DFC592', binder: '#8C3E35', glow: '#FFB347', screen: '#68F0A8'
        },
        nightwatch_charcoal: {
            steel: '#373E48', top: '#4B525C', dark: '#1F242B',
            chrome: '#C2CDD8', brass: '#D8A852', rubber: '#1C2026',
            folder: '#CFB17E', binder: '#9E323C', glow: '#FF6B35', screen: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warden_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.76 * S,
        deskD: 0.76 * S,
        topThick: 0.054 * S,
        bumperH: 0.020 * S,
        footH: 0.075 * S,
        pedW: 0.43 * S,
        pedH: 0.631 * S,
        pedD: 0.67 * S,
        apronH: 0.11 * S,
        legH: 0.706 * S,
        drawerW: 0.372 * S,
        drawerTopH: 0.175 * S,
        drawerBotH: 0.315 * S,
        drawerD: 0.57 * S,
        drawerStroke: 0.30 * S,
        kneeW: (widthSpan - 0.56) * S
    });

    const matSteel = makeMat('mat_desk_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTop = makeMat('mat_desk_top', 'secondary_trim', {
        color: pal.top, roughness: 0.74, metalness: 0.04,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matDark = makeMat('mat_desk_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_desk_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFolder = makeMat('mat_desk_folder', 'cloth_accent', {
        color: pal.folder, roughness: 0.84, metalness: 0.02
    });
    const matBinder = makeMat('mat_desk_binder', 'cloth_accent', {
        color: pal.binder, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalScreen = makeCanvasDecal('decal_cctv_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0A141A';
        ctx.fillRect(0, 0, w, h);
        const cols = 2, rows = 2;
        const cw = w / cols, ch = h / rows;
        const labels = ['CAM-01 BLOCK A', 'CAM-02 YARD', 'CAM-03 GATE', 'CAM-04 CORRIDOR'];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x0 = c * cw + 8, y0 = r * ch + 8, bw = cw - 16, bh = ch - 16;
                ctx.fillStyle = '#11252E';
                ctx.fillRect(x0, y0, bw, bh);
                ctx.strokeStyle = screenHex;
                ctx.lineWidth = 2;
                ctx.strokeRect(x0, y0, bw, bh);
                ctx.fillStyle = 'rgba(255,255,255,0.08)';
                for (let b = 0; b < 5; b++) {
                    ctx.fillRect(x0 + 18 + b * 36, y0 + 28, 8, bh - 46);
                }
                ctx.fillStyle = screenHex;
                ctx.font = 'bold 16px monospace';
                ctx.fillText(labels[r * 2 + c], x0 + 8, y0 + 22, bw - 16);
                ctx.fillStyle = '#FF4D4D';
                ctx.beginPath();
                ctx.arc(x0 + bw - 14, y0 + 16, 5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: screenHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: screenHex, dayEmissiveIntensity: 0.35,
        nightEmissive: screenHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const decalLogbook = makeCanvasDecal('decal_officer_logbook', (ctx, w, h) => {
        ctx.fillStyle = '#EFE9DA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243447';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#F7F3E8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CELLBLOCK SHIFT LOG', 16, 30, w - 32);
        ctx.strokeStyle = '#9BA8B4';
        ctx.lineWidth = 2;
        for (let i = 0; i < 9; i++) {
            const ly = 74 + i * 24;
            ctx.beginPath();
            ctx.moveTo(16, ly);
            ctx.lineTo(w - 16, ly);
            ctx.stroke();
            ctx.fillStyle = i < 5 ? '#2E6F40' : '#C93B4B';
            ctx.fillRect(20, ly - 14, 12, 12);
            ctx.fillStyle = '#3A414A';
            ctx.fillRect(42, ly - 10, 120 + (i % 3) * 28, 6);
        }
    }, { width: 256, height: 320, transparent: false, roughness: 0.86, metalness: 0.0 });

    const decalPlacard = makeCanvasDecal('decal_security_placard', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F0C65A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SECURITY POST 04', w * 0.5, 68, w - 44);
        ctx.fillStyle = '#CFD8E2';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('AUTHORIZED PERSONNEL ONLY', w * 0.5, 114, w - 44);
    }, { width: 512, height: 160, transparent: false, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warden_steel;
        const g = rHex(applied.accentColor, p.glow);
        const sc = rHex(applied.accentColor, p.screen);
        if (matByName.mat_desk_steel) matByName.mat_desk_steel.color.set(p.steel);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_dark) matByName.mat_desk_dark.color.set(p.dark);
        if (matByName.mat_desk_chrome) matByName.mat_desk_chrome.color.set(p.chrome);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
        if (matByName.mat_desk_folder) matByName.mat_desk_folder.color.set(p.folder);
        if (matByName.mat_desk_binder) matByName.mat_desk_binder.color.set(p.binder);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.35);
            setNightEmissive(matByName.mat_desk_glow, g, 1.65);
        }
        if (matByName.decal_cctv_screen) {
            setDayEmissive(matByName.decal_cctv_screen, sc, 0.35);
            setNightEmissive(matByName.decal_cctv_screen, sc, 0.95);
        }
    });

    // 1. Primary Tabletop & Perimeter Bumper Trim
    const topMesh = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, smooth)),
        matTop
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const bumperRail = makeMesh(
        'desk_edge_bumper',
        makeRoundedBox(L.deskW + 0.014 * S, L.bumperH, L.deskD + 0.014 * S, 0.008 * S, 1, 2.5),
        matDark
    );
    bumperRail.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(bumperRail);

    // 2. Right-Hand Heavy Steel Drawer Pedestal (Recessed Front Bay)
    const pedX = L.deskW * 0.5 - L.pedW * 0.5 - 0.045 * S;
    const pedCenterY = L.footH + L.pedH * 0.5;
    const pedBody = markNamedPart(makeMesh(
        'desk_pedestal_cabinet',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.024 * S, L.pedD * 0.84, 0.008 * S, { upAxis: '+z' }),
        matSteel
    ));
    pedBody.position.set(pedX, pedCenterY, 0);
    animGroup.add(pedBody);

    const pedPlinth = makeMesh(
        'desk_pedestal_plinth',
        makeRoundedBox(L.pedW - 0.02 * S, 0.03 * S, L.pedD - 0.02 * S, 0.006 * S, 1, 2.5),
        matDark
    );
    pedPlinth.position.set(pedX, L.footH + 0.005 * S, 0);
    animGroup.add(pedPlinth);

    const rFootBot = 0.024 * S, rFootTop = 0.020 * S;
    const footGeo = makeLatheProfile([
        [0, 0], [rFootBot, 0], [rFootBot, 0.016 * S], [rFootTop, 0.022 * S],
        [rFootTop, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const f = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            f.position.set(pedX + sx * (L.pedW * 0.5 - 0.06 * S), 0, sz * (L.pedD * 0.5 - 0.06 * S));
            animGroup.add(f);
        }
    }

    // 3. Left-Side Tubular Steel Leg Frame, Apron & Stretcher (Zero Orphaned Legs)
    const leftLegX = -L.deskW * 0.5 + 0.085 * S;
    const legFrontZ = L.deskD * 0.5 - 0.095 * S;
    const legBackZ = -L.deskD * 0.5 + 0.095 * S;
    const rLeg = 0.024 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rFootBot, 0], [rFootBot, 0.018 * S], [rLeg, 0.028 * S],
        [rLeg, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]
    ], 10);
    const legLF = markNamedPart(makeMesh('desk_leg_lf', legGeo, matDark));
    legLF.position.set(leftLegX, 0, legFrontZ);
    const legLB = markNamedPart(makeMesh('desk_leg_lb', legGeo, matDark));
    legLB.position.set(leftLegX, 0, legBackZ);
    animGroup.add(legLF, legLB);

    const leftApronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const leftApron = makeMesh(
        'desk_apron_left',
        makeRoundedBox(0.044 * S, L.apronH, L.deskD - 0.14 * S, 0.008 * S, 1, 2.5),
        matSteel
    );
    leftApron.position.set(leftLegX, leftApronY, 0);
    animGroup.add(leftApron);

    makeStrutBetween('desk_left_stretcher', [leftLegX, 0.16 * S, legBackZ], [leftLegX, 0.16 * S, legFrontZ], 0.018 * S, matDark, { parent: animGroup, embed: 0.015 * S });

    const kneeSpanW = pedX - L.pedW * 0.5 - leftLegX;
    const kneeMidX = leftLegX + kneeSpanW * 0.5;
    const frontBeam = makeMesh(
        'desk_front_structural_beam',
        makeRoundedBox(kneeSpanW + 0.04 * S, 0.062 * S, 0.042 * S, 0.007 * S, 1, 2.5),
        matDark
    );
    frontBeam.position.set(kneeMidX, L.deskH - L.topThick - 0.028 * S, legFrontZ - 0.04 * S);
    animGroup.add(frontBeam);

    const pencilTray = makeMesh(
        'desk_under_keyboard_rail',
        makeRoundedBox(kneeSpanW * 0.72, 0.026 * S, 0.24 * S, 0.006 * S, 1, 2.5),
        matSteel
    );
    pencilTray.position.set(kneeMidX, L.deskH - L.topThick - 0.048 * S, 0.08 * S);
    animGroup.add(pencilTray);

    // 4. Rear Steel Modesty Panel (-Z), Vent Louvers, Cable Tray & Security Placard
    const modestyW = kneeSpanW + 0.04 * S;
    const modestyH = 0.50 * S;
    const modestyZ = legBackZ + 0.02 * S;
    const modestyY = L.deskH - L.topThick - modestyH * 0.5 + 0.008 * S;
    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(modestyW, modestyH, 0.038 * S, 0.035 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matSteel
    ));
    modestyPanel.position.set(kneeMidX, modestyY, modestyZ);
    animGroup.add(modestyPanel);

    const placardFrame = makeMesh(
        'desk_rear_placard_frame',
        makeRoundedBox(Math.min(0.46 * S, modestyW * 0.62), 0.145 * S, 0.016 * S, 0.005 * S, 1, 2.5),
        matDark
    );
    mountOnBounds(placardFrame, modestyPanel, '-z', 0.002 * S, [0, 0.09 * S, 0], animGroup);
    mountSurfaceDecal('desk_rear_placard_decal', placardFrame, decalPlacard, [Math.min(0.42 * S, modestyW * 0.56), 0.125 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `desk_rear_louver_${i + 1}`,
            makeRoundedBox(modestyW * 0.42, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5),
            matDark
        );
        louver.position.set(kneeMidX, modestyY - 0.07 * S - i * 0.032 * S, modestyZ - 0.018 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }

    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(modestyW * 0.74, 0.075 * S, 0.095 * S, 0.012 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }),
        matDark
    ));
    cableTray.position.set(kneeMidX, L.deskH - L.topThick - 0.08 * S, modestyZ + 0.065 * S);
    animGroup.add(cableTray);

    const junctionBox = makeMesh(
        'desk_rear_power_box',
        makeRoundedBox(0.11 * S, 0.13 * S, 0.055 * S, 0.008 * S, 1, 2.5),
        matDark
    );
    junctionBox.position.set(pedX, pedCenterY - 0.05 * S, -L.pedD * 0.5 - 0.022 * S);
    const conduitGeo = makeTaperedTube([
        [pedX, pedCenterY + 0.01 * S, -L.pedD * 0.5 - 0.022 * S],
        [pedX, L.deskH - L.topThick - 0.06 * S, -L.pedD * 0.5 - 0.022 * S],
        [kneeMidX + modestyW * 0.28, L.deskH - L.topThick - 0.06 * S, modestyZ + 0.04 * S]
    ], 0.011 * S, 12, 8);
    const conduitMesh = makeMesh('desk_rear_conduit', conduitGeo, matChrome);
    animGroup.add(junctionBox, conduitMesh);

    footGeo.dispose();
    legGeo.dispose();

    // 5. Articulated Prismatic-Slide Drawers (Top Utility + Bottom Deep File Drawer)
    const drawerFrontZ = L.pedD * 0.5 - 0.012 * S;
    const topDrawerY = L.footH + L.pedH - L.drawerTopH * 0.5 - 0.038 * S;
    const botDrawerY = L.footH + L.drawerBotH * 0.5 + 0.048 * S;

    const rLock = 0.011 * S;
    const lockGeo = makeLatheProfile([[0, 0], [rLock, 0], [rLock, 0.016 * S], [0, 0.016 * S]], 8);

    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [pedX, topDrawerY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTopBox = markNamedPart(makeMesh(
        'drawer_top_box',
        makeRecessedPanel(L.drawerW, L.drawerTopH, L.drawerD, 0.018 * S, L.drawerTopH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matDark
    ));
    drawerTopBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerTopFront = makeMesh(
        'drawer_top_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerTopH + 0.014 * S, 0.026 * S, 0.007 * S, 2, smooth)),
        matSteel
    );
    drawerTopFront.position.set(0, 0, 0.010 * S);
    const drawerTopPull = makeMesh(
        'drawer_top_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matChrome
    );
    drawerTopPull.position.set(0, 0.012 * S, 0.028 * S);
    const drawerTopLock = makeMesh('drawer_top_lock', lockGeo, matChrome);
    drawerTopLock.rotation.x = Math.PI * 0.5;
    drawerTopLock.position.set(L.drawerW * 0.36, L.drawerTopH * 0.28, 0.018 * S);
    const batonInside = makeMesh(
        'drawer_interior_baton',
        makeRoundedBox(0.032 * S, 0.032 * S, 0.34 * S, 0.014 * S, 1, 2.2),
        matRubber
    );
    batonInside.position.set(-0.07 * S, -L.drawerTopH * 0.24, -L.drawerD * 0.48);
    batonInside.rotation.y = 0.12;
    const keyFob = makeMesh(
        'drawer_interior_keys',
        makeRoundedBox(0.08 * S, 0.016 * S, 0.045 * S, 0.005 * S, 1, 2.4),
        matBrass
    );
    keyFob.position.set(0.07 * S, -L.drawerTopH * 0.28, -L.drawerD * 0.36);
    keyFob.rotation.y = -0.35;
    drawerTopOff.add(drawerTopBox, drawerTopFront, drawerTopPull, drawerTopLock, batonInside, keyFob);

    const botStroke = L.drawerStroke * 0.85;
    const botOpenRatio = openAmount * 0.55;
    const drawerFilePivot = markNamedPart(mountPivotAtLocal('drawer_file_pivot', animGroup, [pedX, botDrawerY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, botStroke] }, defaultOpenRatio: botOpenRatio
    }));
    const drawerFileOff = makeOffsetGroup(drawerFilePivot, 'drawer_file_offset', { pos: [0, 0, botOpenRatio * botStroke] });
    const drawerFileBox = markNamedPart(makeMesh(
        'drawer_file_box',
        makeRecessedPanel(L.drawerW, L.drawerBotH, L.drawerD, 0.018 * S, L.drawerBotH * 0.82, 0.005 * S, { upAxis: '+y' }),
        matDark
    ));
    drawerFileBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFileFront = makeMesh(
        'drawer_file_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerBotH + 0.014 * S, 0.026 * S, 0.007 * S, 2, smooth)),
        matSteel
    );
    drawerFileFront.position.set(0, 0, 0.010 * S);
    const drawerFilePull = makeMesh(
        'drawer_file_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matChrome
    );
    drawerFilePull.position.set(0, L.drawerBotH * 0.26, 0.028 * S);
    const labelHolder = makeMesh(
        'drawer_file_label_holder',
        makeRoundedBox(0.088 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    labelHolder.position.set(0, 0.015 * S, 0.024 * S);
    drawerFileOff.add(drawerFileBox, drawerFileFront, drawerFilePull, labelHolder);

    for (let f = 0; f < 3; f++) {
        const folder = makeMesh(
            `drawer_case_folder_${f + 1}`,
            makeRoundedBox(L.drawerW - 0.055 * S, L.drawerBotH * 0.68, 0.022 * S, 0.004 * S, 1, 2.5),
            f === 1 ? matBinder : matFolder
        );
        folder.position.set(0, -0.015 * S, -0.14 * S - f * 0.11 * S);
        folder.rotation.x = -0.05 + f * 0.03;
        drawerFileOff.add(folder);
    }
    lockGeo.dispose();

    // 6. Tabletop Storytelling Props (Blotter, Clipboard + Logbook, Case Binders, Nameplate, Pen Cup)
    const blotter = markNamedPart(makeMesh(
        'desk_rubber_blotter',
        makeRoundedBox(L.deskW * 0.42, 0.009 * S, L.deskD * 0.48, 0.004 * S, 1, 2.5),
        matRubber
    ));
    blotter.position.set(kneeMidX, L.deskH + 0.0045 * S, 0.08 * S);
    animGroup.add(blotter);

    const clipX = kneeMidX - 0.05 * S, clipZ = 0.09 * S;
    const clipboard = markNamedPart(makeMesh(
        'desk_officer_clipboard',
        makeRoundedBox(0.22 * S, 0.014 * S, 0.30 * S, 0.005 * S, 1, 2.5),
        matDark
    ));
    clipboard.position.set(clipX, L.deskH + 0.014 * S, clipZ);
    clipboard.rotation.y = 0.11 + (rand() - 0.5) * 0.05;
    const clipClamp = makeMesh(
        'desk_clipboard_clamp',
        makeRoundedBox(0.085 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.5),
        matChrome
    );
    clipClamp.position.set(0, 0.010 * S, -0.125 * S);
    clipboard.add(clipClamp);
    animGroup.add(clipboard);
    mountSurfaceDecal('desk_logbook_decal', clipboard, decalLogbook, [0.185 * S, 0.245 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.012 * S]
    });

    const stackX = pedX + 0.02 * S, stackZ = 0.12 * S;
    const binder1 = makeMesh('desk_case_binder_1', makeRoundedBox(0.24 * S, 0.036 * S, 0.31 * S, 0.006 * S, 1, 2.5), matBinder);
    binder1.position.set(stackX, L.deskH + 0.018 * S, stackZ);
    binder1.rotation.y = -0.08;
    const binder2 = makeMesh('desk_case_binder_2', makeRoundedBox(0.23 * S, 0.028 * S, 0.29 * S, 0.005 * S, 1, 2.5), matFolder);
    binder2.position.set(stackX - 0.01 * S, L.deskH + 0.050 * S, stackZ - 0.008 * S);
    binder2.rotation.y = 0.06;
    animGroup.add(binder1, binder2);

    const nameplate = makeMesh(
        'desk_brass_nameplate',
        makeRoundedBox(0.21 * S, 0.044 * S, 0.042 * S, 0.006 * S, 1, 2.4, 0.72),
        matBrass
    );
    nameplate.position.set(kneeMidX + 0.18 * S, L.deskH + 0.020 * S, -L.deskD * 0.32);
    nameplate.rotation.y = -0.18;
    animGroup.add(nameplate);

    const rCup = 0.038 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [rCup, 0], [rCup * 1.06, 0.095 * S], [rCup * 0.86, 0.095 * S],
        [rCup * 0.82, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const penCup = makeMesh('desk_pen_cup', cupGeo, matDark);
    penCup.position.set(-L.deskW * 0.40, L.deskH, 0.14 * S);
    animGroup.add(penCup);
    cupGeo.dispose();

    // 7. Optional Security Console (CCTV Monitor, Intercom Gooseneck Mic & Alert Beacon)
    if (hasSecurityConsole) {
        const monX = -L.deskW * 0.16;
        const monZ = -L.deskD * 0.22;
        const riser = markNamedPart(makeMesh(
            'console_steel_riser',
            makeRoundedBox(0.46 * S, 0.055 * S, 0.24 * S, 0.010 * S, 2, smooth),
            matDark
        ));
        riser.position.set(monX, L.deskH + 0.026 * S, monZ);
        animGroup.add(riser);

        const standStem = makeMesh(
            'console_monitor_stem',
            makeRoundedBox(0.075 * S, 0.11 * S, 0.055 * S, 0.008 * S, 1, 2.5),
            matChrome
        );
        standStem.position.set(monX, L.deskH + 0.095 * S, monZ - 0.02 * S);
        animGroup.add(standStem);

        const monW = 0.42 * S, monH = 0.27 * S, monD = 0.068 * S;
        const monHousing = markNamedPart(makeMesh(
            'console_cctv_monitor',
            makeRecessedPanel(monW, monH, monD, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
            matDark
        ));
        monHousing.position.set(monX, L.deskH + 0.255 * S, monZ + 0.01 * S);
        monHousing.rotation.set(-0.08, 0.14, 0);
        animGroup.add(monHousing);

        const screenBacking = makeMesh(
            'console_screen_backing',
            makeRoundedBox(monW - 0.054 * S, monH - 0.054 * S, 0.012 * S, 0.003 * S, 1, 2.5),
            matDark
        );
        screenBacking.position.set(0, 0, monD * 0.5 - 0.020 * S);
        monHousing.add(screenBacking);
        mountSurfaceDecal('console_cctv_decal', screenBacking, decalScreen, [monW - 0.062 * S, monH - 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        const screenGlass = makeMesh(
            'console_screen_glass',
            makeRoundedBox(monW - 0.052 * S, monH - 0.052 * S, 0.006 * S, 0.003 * S, 1, 2.5),
            matGlass,
            false
        );
        screenGlass.position.set(0, 0, monD * 0.5 - 0.006 * S);
        monHousing.add(screenGlass);

        const statusLed = makeMesh(
            'console_power_led',
            makeRoundedBox(0.026 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4),
            matGlow,
            false
        );
        statusLed.position.set(monW * 0.34, -monH * 0.42, monD * 0.5 + 0.002 * S);
        monHousing.add(statusLed);

        // Intercom Speaker Box & Gooseneck Mic
        const micX = monX + 0.31 * S, micZ = monZ + 0.03 * S;
        const intercomBox = markNamedPart(makeMesh(
            'console_intercom_box',
            makeRoundedBox(0.14 * S, 0.056 * S, 0.15 * S, 0.009 * S, 2, smooth, 0.88),
            matSteel
        ));
        intercomBox.position.set(micX, L.deskH + 0.026 * S, micZ);
        intercomBox.rotation.y = -0.16;
        const micNeckGeo = makeTaperedTube([
            [0, 0.024 * S, -0.02 * S],
            [0, 0.14 * S, -0.01 * S],
            [0.01 * S, 0.21 * S, 0.06 * S]
        ], [0.007 * S, 0.006 * S, 0.006 * S], 10, 8);
        const micNeck = makeMesh('console_mic_neck', micNeckGeo, matChrome);
        const micHead = makeMesh('console_mic_head', makeRoundedBox(0.026 * S, 0.024 * S, 0.038 * S, 0.010 * S, 1, 2.2), matRubber);
        micHead.position.set(0.01 * S, 0.212 * S, 0.072 * S);
        intercomBox.add(micNeck, micHead);
        animGroup.add(intercomBox);

        // Compact Amber Security Alert Beacon
        const beaconX = -L.deskW * 0.41, beaconZ = -L.deskD * 0.27;
        const rBeacon = 0.044 * S;
        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [rBeacon * 1.12, 0], [rBeacon * 1.05, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const beaconBase = markNamedPart(makeMesh('console_alert_beacon_base', beaconBaseGeo, matDark));
        beaconBase.position.set(beaconX, L.deskH, beaconZ);
        const beaconCoreGeo = makeLatheProfile([
            [0, 0.034 * S], [rBeacon * 0.56, 0.034 * S], [rBeacon * 0.48, 0.095 * S], [0, 0.105 * S]
        ], 10);
        const beaconCore = makeMesh('console_alert_beacon_core', beaconCoreGeo, matGlow, false);
        beaconCore.position.set(beaconX, L.deskH, beaconZ);
        const beaconDomeGeo = makeLatheProfile([
            [0, 0.034 * S], [rBeacon * 0.88, 0.034 * S], [rBeacon * 0.84, 0.095 * S],
            [rBeacon * 0.60, 0.125 * S], [0, 0.132 * S]
        ], 12);
        const beaconDome = makeMesh('console_alert_beacon_dome', beaconDomeGeo, matGlass, false);
        beaconDome.position.set(beaconX, L.deskH, beaconZ);
        animGroup.add(beaconBase, beaconCore, beaconDome);
        beaconBaseGeo.dispose();
        beaconCoreGeo.dispose();
        beaconDomeGeo.dispose();
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [-L.deskW * 0.16, L.deskH, -L.deskD * 0.22], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', animGroup, [-L.deskW * 0.40, L.deskH, 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerTopOff, { name: 'col_drawer_top', type: 'box', parentNode: drawerTopOff, layer: 'prop' });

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