// Asset: tear_off_calendar_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi 3D tear-off calendar icon with layered page stack,
// articulated corner peel, binding rings, rear easel stand, and optional showcase plinth.

export const meta = {
    id: 'tear_off_calendar_icon',
    name: 'Tear-Off Calendar Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'calendar_icon', 'tear_page'],
    sceneTags: ['ui', 'icon', 'calendar', 'tear_off', 'schedule', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_saas', options: ['coral_saas', 'cobalt_pro', 'mint_studio', 'amber_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        ringCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral SaaS Calendar', values: { colorway: 'coral_saas', accentColor: '', extrudeDepth: 0.22, ringCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Mint Widget', values: { colorway: 'mint_studio', accentColor: '', extrudeDepth: 0.16, ringCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Retro Desk Block', values: { colorway: 'amber_retro', accentColor: '', extrudeDepth: 0.30, ringCount: 4, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cobalt Reminder', values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', extrudeDepth: 0.22, ringCount: 3, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Twin-Ring Cobalt Plaque', values: { colorway: 'cobalt_pro', accentColor: '#FF9E2C', extrudeDepth: 0.26, ringCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['notification_bell_icon', 'alarm_clock_icon', 'checklist_clipboard_icon', 'bookmark_ribbon_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_saas', 'cobalt_pro', 'mint_studio', 'amber_retro'], 'coral_saas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const ringCount = clampInt(options.ringCount, 2, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, ringCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        coral_saas: { header: '#D9434F', paper: '#FFF7EB', paperSub: '#F0E4D0', metal: '#C4CDD8', plinth: '#262B35', glow: '#FF6B7A', ink: '#1E2430' },
        cobalt_pro: { header: '#2F6FD6', paper: '#F5F9FF', paperSub: '#E1EAF7', metal: '#B8C4D0', plinth: '#222834', glow: '#00E5FF', ink: '#17223B' },
        mint_studio: { header: '#2F9E6E', paper: '#F4FBF7', paperSub: '#DFEFE6', metal: '#C6D2CE', plinth: '#253136', glow: '#4ADE80', ink: '#173028' },
        amber_retro: { header: '#D97B29', paper: '#FFF5E1', paperSub: '#EBD9B7', metal: '#D4A24C', plinth: '#2F2621', glow: '#FF9E2C', ink: '#322216' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_saas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        stemH: 0.16 * S,
        calW: 0.76 * S,
        calH: 0.80 * S,
        backD: extrudeDepth * 0.44 * S,
        stackBaseD: extrudeDepth * 0.34 * S,
        stackMidD: extrudeDepth * 0.18 * S,
        frontPageD: 0.026 * S,
        headerH: 0.21 * S,
        headerD: extrudeDepth * 0.68 * S,
        pageW: 0.68 * S,
        pageH: 0.54 * S,
        calCenterY: hasPedestal ? (0.14 + 0.16 + 0.40) * S : 0,
        rRing: 0.020 * S,
        rGrommet: 0.036 * S,
        rStud: 0.018 * S,
        rGem: 0.075 * S
    });

    const matHeader = makeMat('mat_cal_header', 'cloth_accent', {
        color: pal.header, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matPaper = makeMat('mat_cal_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matPaperSub = makeMat('mat_cal_paper_sub', 'primary_surface', {
        color: pal.paperSub, roughness: 0.60, metalness: 0.02, aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_cal_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_cal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_saas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cal_header) matByName.mat_cal_header.color.set(p.header);
        if (matByName.mat_cal_paper) matByName.mat_cal_paper.color.set(p.paper);
        if (matByName.mat_cal_paper_sub) matByName.mat_cal_paper_sub.color.set(p.paperSub);
        if (matByName.mat_cal_plinth) matByName.mat_cal_plinth.color.set(p.plinth);
        if (matByName.mat_cal_metal) matByName.mat_cal_metal.color.set(p.metal);
        if (matByName.mat_cal_glow) {
            matByName.mat_cal_glow.color.set(g);
            setDayEmissive(matByName.mat_cal_glow, g, 0.30);
            setNightEmissive(matByName.mat_cal_glow, g, 1.45);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.6;
    const calY = L.calCenterY;

    // 1. Backing board & rear architectural detail (3-layer sandwich)
    const backBoard = markNamedPart(makeMesh(
        'cal_backing_board',
        makeRoundedBox(L.calW, L.calH, L.backD, 0.068 * S, 3, smoothVal),
        matPlinth
    ));
    backBoard.position.set(0, calY, -L.backD * 0.5);
    animGroup.add(backBoard);

    const rearRecess = makeMesh(
        'cal_rear_recess',
        makeRecessedPanel(L.calW * 0.62, L.calH * 0.44, 0.036 * S, 0.032 * S, 0.022 * S, 0.006 * S),
        matPlinth
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, calY + 0.04 * S, -L.backD - 0.006 * S);
    animGroup.add(rearRecess);

    const keyholePlate = makeMesh(
        'cal_rear_keyhole_plate',
        makeRoundedBox(0.16 * S, 0.072 * S, 0.022 * S, 0.012 * S, 2, smoothVal),
        matMetal
    );
    keyholePlate.position.set(0, calY + L.calH * 0.31, -L.backD - 0.006 * S);
    animGroup.add(keyholePlate);

    const easelHinge = makeMesh(
        'cal_rear_easel_hinge',
        makeRoundedBox(0.18 * S, 0.048 * S, 0.044 * S, 0.012 * S, 2, smoothVal),
        matMetal
    );
    easelHinge.position.set(0, calY - 0.02 * S, -L.backD - 0.010 * S);
    animGroup.add(easelHinge);

    const easelArm = markNamedPart(makeMesh(
        'cal_rear_easel_arm',
        makeRoundedBox(0.13 * S, 0.34 * S, 0.032 * S, 0.010 * S, 2, smoothVal),
        matPlinth
    ));
    easelArm.position.set(0, calY - 0.17 * S, -L.backD - 0.088 * S);
    easelArm.rotation.x = 0.42;
    animGroup.add(easelArm);

    const easelFoot = makeMesh(
        'cal_rear_easel_foot',
        makeRoundedBox(0.15 * S, 0.038 * S, 0.068 * S, 0.010 * S, 2, smoothVal),
        matMetal
    );
    easelFoot.position.set(0, calY - 0.31 * S, -L.backD - 0.145 * S);
    animGroup.add(easelFoot);

    // 2. Stepped paper stack (zero coplanar faces)
    const pageCenterY = calY - L.headerH * 0.44;
    const zStackBase = L.stackBaseD * 0.5 - 0.012 * S;
    const stackBase = markNamedPart(makeMesh(
        'cal_page_stack_base',
        makeRoundedBox(L.pageW + 0.024 * S, L.pageH + 0.020 * S, L.stackBaseD, 0.042 * S, 3, smoothVal),
        matPaperSub
    ));
    stackBase.position.set(0, pageCenterY, zStackBase);
    animGroup.add(stackBase);

    const zStackMid = zStackBase + L.stackBaseD * 0.5 + L.stackMidD * 0.5 - 0.010 * S;
    const stackMid = makeMesh(
        'cal_page_stack_mid',
        makeRoundedBox(L.pageW + 0.012 * S, L.pageH + 0.010 * S, L.stackMidD, 0.038 * S, 3, smoothVal),
        matPaper
    );
    stackMid.position.set(0, pageCenterY + 0.004 * S, zStackMid);
    animGroup.add(stackMid);

    const zFrontPage = zStackMid + L.stackMidD * 0.5 + L.frontPageD * 0.5 - 0.008 * S;
    const frontPage = markNamedPart(makeMesh(
        'cal_front_page',
        makeRoundedBox(L.pageW, L.pageH, L.frontPageD, 0.030 * S, 3, smoothVal),
        matPaper
    ));
    frontPage.position.set(0, pageCenterY + 0.008 * S, zFrontPage);
    animGroup.add(frontPage);

    // 512px Front Tear-Off Day Face Decal
    const matPageDecal = makeCanvasDecal('mat_cal_page_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        // Subtle perforated tear dots along top
        ctx2d.fillStyle = '#B8B0A4';
        for (let i = 0; i < 16; i++) {
            const dx = 34 + i * ((w - 68) / 15);
            ctx2d.beginPath();
            ctx2d.arc(dx, 26, 4.5, 0, Math.PI * 2);
            ctx2d.fill();
        }
        // Weekday & Month pill
        ctx2d.fillStyle = pal.header;
        ctx2d.font = '700 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DEC · TUE', w * 0.5, 86, w * 0.80);

        // Bold Hero Date Numeral
        ctx2d.fillStyle = pal.ink;
        ctx2d.font = '900 228px sans-serif';
        ctx2d.fillText('08', w * 0.5, h * 0.55, w * 0.78);

        // Subtle schedule indicator bars at bottom-left (leaving bottom-right clear for peel curl)
        ctx2d.fillStyle = pal.header;
        ctx2d.fillRect(58, h - 76, 138, 18);
        ctx2d.fillStyle = '#B0B8C4';
        ctx2d.fillRect(58, h - 46, 210, 14);
    }, { width: 512, height: 420, roughness: 0.50, metalness: 0.02 });

    mountSurfaceDecal('cal_front_page_decal', frontPage, matPageDecal, [L.pageW * 0.84, L.pageH * 0.80], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.012 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 3. Articulated Tear-Off Corner Curl (bottom-right dog-ear peel)
    const peelCornerX = L.pageW * 0.34;
    const peelCornerY = pageCenterY - L.pageH * 0.33;
    const peelBaseZ = zFrontPage + L.frontPageD * 0.5;

    const peelUnderSheet = makeMesh(
        'cal_peel_under_sheet',
        makeRoundedBox(0.15 * S, 0.13 * S, 0.016 * S, 0.012 * S, 2, smoothVal),
        matPaperSub
    );
    peelUnderSheet.position.set(peelCornerX + 0.02 * S, peelCornerY - 0.02 * S, peelBaseZ - 0.002 * S);
    animGroup.add(peelUnderSheet);

    const pageCurlPivot = markNamedPart(mountPivotAtLocal('page_curl_pivot', animGroup, [peelCornerX - 0.03 * S, peelCornerY + 0.03 * S, peelBaseZ + 0.002 * S], {
        role: 'page_peel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-45, 0], y: [-35, 0] }
    }));
    const pageCurlOffset = makeOffsetGroup(pageCurlPivot, 'page_curl_offset', { rot: [-0.28, -0.34, 0.14], pos: [0, 0, 0] });
    const peelCurlMesh = markNamedPart(makeMesh(
        'cal_peel_corner_curl',
        makeCurvedPatch(0.16 * S, 0.15 * S, 0.014 * S, -0.026 * S, -0.022 * S, { segX: 6, segY: 6, oval: 0.25 }),
        matPaper
    ));
    peelCurlMesh.position.set(0.055 * S, -0.045 * S, 0.018 * S);
    pageCurlOffset.add(peelCurlMesh);

    // 4. Vibrant Top Header Bar, Tear Clamp & Chunky Side Bumpers
    const headerY = calY + L.calH * 0.5 - L.headerH * 0.44;
    const headerZ = (L.headerD * 0.5) - L.backD * 0.58;
    const headerBar = markNamedPart(makeMesh(
        'cal_header_bar',
        makeRoundedBox(L.calW + 0.024 * S, L.headerH, L.headerD, 0.056 * S, 3, smoothVal),
        matHeader
    ));
    headerBar.position.set(0, headerY, headerZ);
    animGroup.add(headerBar);

    const headerTrimLip = makeMesh(
        'cal_header_trim_lip',
        makeRoundedBox(L.calW - 0.04 * S, 0.028 * S, 0.036 * S, 0.010 * S, 2, smoothVal),
        matMetal
    );
    headerTrimLip.position.set(0, headerY - L.headerH * 0.48, headerZ + L.headerD * 0.46);
    animGroup.add(headerTrimLip);

    const tearClampBar = makeMesh(
        'cal_tear_clamp_bar',
        makeRoundedBox(L.pageW * 0.88, 0.022 * S, 0.024 * S, 0.008 * S, 2, smoothVal),
        matMetal
    );
    tearClampBar.position.set(0, pageCenterY + L.pageH * 0.49, zFrontPage + L.frontPageD * 0.35);
    animGroup.add(tearClampBar);

    for (const sx of [-1, 1]) {
        const bumper = makeMesh(
            `cal_side_bumper_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, L.calH * 0.48, L.backD * 0.82, 0.012 * S, 2, smoothVal),
            matMetal
        );
        bumper.position.set(sx * (L.calW * 0.5 + 0.006 * S), calY - 0.06 * S, -L.backD * 0.48);
        animGroup.add(bumper);
    }

    // 5. Dynamic Binding Rings + Front/Rear Grommet Collars (ringCount: 2..4)
    const ringSpanX = L.calW * 0.58;
    const ringTopY = headerY + L.headerH * 0.5;
    const ringFrontZ = headerZ + L.headerD * 0.36;
    const ringRearZ = headerZ - L.headerD * 0.36;
    const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.011 * S, 8, 16);

    for (let i = 0; i < ringCount; i++) {
        const u = ringCount === 1 ? 0 : (i / (ringCount - 1)) * 2 - 1;
        const rx = u * (ringSpanX * 0.5);
        const ringPts = [
            [rx, ringTopY - 0.045 * S, ringFrontZ],
            [rx, ringTopY + 0.035 * S, ringFrontZ + 0.035 * S],
            [rx, ringTopY + 0.095 * S, headerZ],
            [rx, ringTopY + 0.035 * S, ringRearZ - 0.035 * S],
            [rx, ringTopY - 0.045 * S, ringRearZ]
        ];
        const ringMesh = markNamedPart(makeMesh(
            `cal_binding_ring_${i + 1}`,
            makeTaperedTube(ringPts, L.rRing, 18, 10, { profile: 'round', widthHint: [1, 0, 0] }),
            matMetal
        ));
        animGroup.add(ringMesh);

        const gromF = makeMesh(`cal_grommet_front_${i + 1}`, grommetGeo, matMetal);
        gromF.position.set(rx, ringTopY - 0.048 * S, headerZ + L.headerD * 0.48);
        const gromR = makeMesh(`cal_grommet_rear_${i + 1}`, grommetGeo, matMetal);
        gromR.position.set(rx, ringTopY - 0.048 * S, headerZ - L.headerD * 0.48);
        animGroup.add(gromF, gromR);
    }
    grommetGeo.dispose();

    // 6. Corner Hardware Studs & Notification Energy Core (core_pivot)
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`cal_rear_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.calW * 0.41), calY + sy * (L.calH * 0.41), -L.backD - 0.002 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    const headerLedPip = makeMesh(
        'cal_header_led_pip',
        makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, smoothVal),
        matGlow,
        false
    );
    headerLedPip.position.set(-L.calW * 0.34, headerY, headerZ + L.headerD * 0.5 + 0.002 * S);
    animGroup.add(headerLedPip);

    const notifX = L.calW * 0.46;
    const notifY = headerY + L.headerH * 0.34;
    const notifZ = headerZ + L.headerD * 0.44;
    const notifBezel = markNamedPart(makeMesh(
        'cal_notif_bezel',
        new THREE.TorusGeometry(0.088 * S, 0.022 * S, 10, 20),
        matMetal
    ));
    notifBezel.position.set(notifX, notifY, notifZ);
    animGroup.add(notifBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [notifX, notifY, notifZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    corePivot.add(makeMesh(
        'cal_notif_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))),
        matGlow,
        false
    ));

    // 7. Optional Showcase Pedestal, Cradle Brackets & Front Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'cal_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, smoothVal),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, smoothVal);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cal_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stem = makeMesh(
            'cal_showcase_stem',
            makeRoundedBox(0.18 * S, L.stemH + 0.05 * S, 0.14 * S, 0.024 * S, 2, smoothVal),
            matMetal
        );
        stem.position.set(0, L.plinthH + L.stemH * 0.5, -0.02 * S);
        animGroup.add(stem);

        const stemCollar = makeMesh(
            'cal_stem_collar',
            makeRoundedBox(0.26 * S, 0.034 * S, 0.20 * S, 0.012 * S, 2, smoothVal),
            matPaperSub
        );
        stemCollar.position.set(0, L.plinthH + 0.015 * S, -0.02 * S);
        animGroup.add(stemCollar);

        for (const sx of [-1, 1]) {
            const cradle = makeMesh(
                `cal_cradle_bracket_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.064 * S, 0.095 * S, 0.16 * S, 0.014 * S, 2, smoothVal),
                matMetal
            );
            cradle.position.set(sx * 0.22 * S, L.plinthH + L.stemH - 0.006 * S, -0.01 * S);
            animGroup.add(cradle);
        }

        const plaqueHousing = markNamedPart(makeMesh(
            'cal_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, smoothVal),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cal_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = '700 48px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DAILY · 08', 42, h * 0.50, w - 160);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w - 96, h * 0.34, 54, 44);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('cal_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, ringTopY + 0.20 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_calendar_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}