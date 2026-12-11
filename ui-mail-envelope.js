// Asset: ui_mail_envelope | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Web3D showcase 3D mail envelope with hinged flap, rising message card, and notification badge.

export const meta = {
    id: 'ui_mail_envelope',
    name: '3D Mail Envelope Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'hinged_flap'],
    sceneTags: ['ui', 'icon', 'mail', 'envelope', 'inbox', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airmail_cobalt', options: ['airmail_cobalt', 'crimson_alert', 'mint_inbox', 'gold_vip'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        flapOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasNotificationBadge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Airmail Cobalt Inbox', values: { colorway: 'airmail_cobalt', accentColor: '', extrudeDepth: 0.22, flapOpen: 0.35, hasNotificationBadge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Minimal Mail', values: { colorway: 'mint_inbox', accentColor: '', extrudeDepth: 0.16, flapOpen: 0.0, hasNotificationBadge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand VIP Dispatch', values: { colorway: 'gold_vip', accentColor: '', extrudeDepth: 0.30, flapOpen: 0.85, hasNotificationBadge: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Priority Alert', values: { colorway: 'crimson_alert', accentColor: '#00E5FF', extrudeDepth: 0.24, flapOpen: 0.55, hasNotificationBadge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Clean Letter', values: { colorway: 'airmail_cobalt', accentColor: '#FF9E2C', extrudeDepth: 0.20, flapOpen: 0.90, hasNotificationBadge: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_notification_bell', 'ui_chat_bubble_stack', 'ui_paper_plane_send', 'ui_verified_shield_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airmail_cobalt', 'crimson_alert', 'mint_inbox', 'gold_vip'], 'airmail_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const flapOpen = clamp(options.flapOpen, 0.0, 1.0, 0.35);
    const hasNotificationBadge = options.hasNotificationBadge !== undefined ? Boolean(options.hasNotificationBadge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, flapOpen, hasNotificationBadge, nightMode, scale: S });

    const PALETTES = {
        airmail_cobalt: { body: '#EEF3F9', metal: '#2F6FD6', plinth: '#232934', paper: '#FFF8EC', seal: '#E84358', glow: '#00E5FF' },
        crimson_alert: { body: '#F7F1F3', metal: '#C93B4B', plinth: '#262129', paper: '#FFF7F2', seal: '#FF5A6E', glow: '#FF3B6B' },
        mint_inbox: { body: '#ECF7F3', metal: '#3B8C5A', plinth: '#222E2C', paper: '#F9FFF8', seal: '#2F9E68', glow: '#3FB950' },
        gold_vip: { body: '#FAF3E6', metal: '#D4A24C', plinth: '#2A241E', paper: '#FFFDF5', seal: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.airmail_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.86 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        envW: 0.88 * S,
        envH: 0.58 * S,
        envD: extrudeDepth * S,
        envBotY: 0.29 * S,
        envCenterY: 0.58 * S,
        envTopY: 0.87 * S,
        flapH: 0.33 * S,
        flapThick: 0.020 * S,
        rSeal: 0.068 * S,
        rBadge: 0.105 * S
    });

    const matBody = makeMat('mat_env_body', 'primary_surface', { color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55 });
    const matMetal = makeMat('mat_env_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPlinth = makeMat('mat_env_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matPaper = makeMat('mat_env_paper', 'cloth_accent', { color: pal.paper, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matSeal = makeMat('mat_env_seal', 'glass_clear', { color: pal.seal, roughness: 0.12, metalness: 0.14, hdrClearcoat: 0.85 });
    const matGlow = makeMat('mat_env_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airmail_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_env_body) matByName.mat_env_body.color.set(p.body);
        if (matByName.mat_env_metal) matByName.mat_env_metal.color.set(p.metal);
        if (matByName.mat_env_plinth) matByName.mat_env_plinth.color.set(p.plinth);
        if (matByName.mat_env_paper) matByName.mat_env_paper.color.set(p.paper);
        if (matByName.mat_env_seal) matByName.mat_env_seal.color.set(p.seal);
        if (matByName.mat_env_glow) {
            matByName.mat_env_glow.color.set(g);
            setDayEmissive(matByName.mat_env_glow, g, 0.35);
            setNightEmissive(matByName.mat_env_glow, g, 1.45);
        }
    });

    // ---- 1. Pedestal Plinth & Front Telemetry Plaque ----
    const plinth = markNamedPart(makeMesh('env_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh('env_plinth_collar', makeRoundedBox(L.plinthW - 0.08 * S, 0.026 * S, L.plinthD - 0.08 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal);
    plinthCollar.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthCollar);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`env_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), 0.014 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('env_plaque_bezel', makeRoundedBox(0.36 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_env_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 34, 24, h - 68);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('MAIL INBOX', 72, 76, w - 96);
        ctx2d.fillStyle = '#A8B8CC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PRIORITY · SYNC READY', 72, 122, w - 96);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('env_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const ledBar = makeMesh('env_plinth_led_bar', makeRoundedBox(0.28 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.4), matGlow, false);
    ledBar.position.set(0, L.plinthH + 0.012 * S, (L.plinthD - 0.08 * S) * 0.5 + 0.004 * S);
    animGroup.add(ledBar);

    // ---- 2. Support Cradle Bridges ----
    const cradleGeo = makeRoundedBox(0.11 * S, 0.19 * S, 0.12 * S, 0.022 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const cradle = makeMesh(`env_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal);
        cradle.position.set(sx * (L.envW * 0.24), L.plinthH + 0.08 * S, 0);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const cradleSpine = makeMesh('env_cradle_spine', makeRoundedBox(L.envW * 0.56, 0.045 * S, 0.095 * S, 0.016 * S, 2, roleProfile.smoothness), matPlinth);
    cradleSpine.position.set(0, L.plinthH + 0.125 * S, 0);
    animGroup.add(cradleSpine);

    // ---- 3. Primary Envelope Body & Layered Front Flaps ----
    const envBody = markNamedPart(makeMesh('env_body_shell', makeRoundedBox(L.envW, L.envH, L.envD, 0.052 * S, 3, 2.6), matBody));
    envBody.position.set(0, L.envCenterY, 0);
    animGroup.add(envBody);

    const frontCavity = makeMesh('env_front_cavity', makeRecessedPanel(L.envW * 0.88, L.envH * 0.82, 0.050 * S, 0.036 * S, 0.032 * S, 0.008 * S), matPlinth);
    frontCavity.position.set(0, L.envCenterY, L.envD * 0.5 - 0.018 * S);
    animGroup.add(frontCavity);

    const sideFlapLGeo = makeBeveledExtrude([
        [-L.envW * 0.43, -L.envH * 0.37],
        [-L.envW * 0.05, -0.02 * S],
        [-L.envW * 0.43, L.envH * 0.35]
    ], 0.016 * S, 0.004 * S, { cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2 });
    const foldLeft = makeMesh('env_fold_left', sideFlapLGeo, matBody);
    foldLeft.position.set(0, L.envCenterY, L.envD * 0.5 + 0.010 * S);

    const sideFlapRGeo = makeBeveledExtrude([
        [L.envW * 0.43, -L.envH * 0.37],
        [L.envW * 0.43, L.envH * 0.35],
        [L.envW * 0.05, -0.02 * S]
    ], 0.016 * S, 0.004 * S, { cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2 });
    const foldRight = makeMesh('env_fold_right', sideFlapRGeo, matBody);
    foldRight.position.set(0, L.envCenterY, L.envD * 0.5 + 0.010 * S);

    const botFlapGeo = makeBeveledExtrude([
        [-L.envW * 0.42, -L.envH * 0.39],
        [L.envW * 0.42, -L.envH * 0.39],
        [L.envW * 0.11, L.envH * 0.04],
        [-L.envW * 0.11, L.envH * 0.04]
    ], 0.018 * S, 0.005 * S, { cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 });
    const foldBottom = markNamedPart(makeMesh('env_fold_bottom', botFlapGeo, matBody));
    foldBottom.position.set(0, L.envCenterY, L.envD * 0.5 + 0.024 * S);
    animGroup.add(foldLeft, foldRight, foldBottom);

    const matAirmailStripe = makeCanvasDecal('mat_env_airmail_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const stripeW = 42;
        for (let i = -2; i < 16; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? pal.metal : pal.seal;
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW, h);
            ctx2d.lineTo(i * stripeW + 24, h);
            ctx2d.lineTo(i * stripeW + 44, 0);
            ctx2d.lineTo(i * stripeW + 20, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 64 });
    mountSurfaceDecal('env_airmail_stripe_decal', foldBottom, matAirmailStripe, [L.envW * 0.68, 0.042 * S], {
        face: '+z', offsetUV: [0, -L.envH * 0.135], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`env_side_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.envH * 0.62, L.envD * 0.54, 0.010 * S, 2, roleProfile.smoothness), matMetal);
        rail.position.set(sx * (L.envW * 0.5 + 0.008 * S), L.envCenterY, 0);
        animGroup.add(rail);
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`env_corner_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.envW * 0.44), L.envCenterY + sy * (L.envH * 0.42), L.envD * 0.5 + 0.006 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // ---- 4. Back 3/4 Detail (Recessed Bay, Address Stamp Plaque & Vent Ribs) ----
    const rearBay = makeMesh('env_rear_bay', makeRecessedPanel(L.envW * 0.76, L.envH * 0.66, 0.048 * S, 0.032 * S, 0.026 * S, 0.006 * S), matPlinth);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.envCenterY, -L.envD * 0.5 + 0.014 * S);
    animGroup.add(rearBay);

    const rearPlaque = markNamedPart(makeMesh('env_rear_plaque', makeRoundedBox(L.envW * 0.56, L.envH * 0.36, 0.026 * S, 0.008 * S, 2, 2.5), matPaper));
    rearPlaque.position.set(0, L.envCenterY + 0.045 * S, -L.envD * 0.5 - 0.010 * S);
    animGroup.add(rearPlaque);

    const matRearStamp = makeCanvasDecal('mat_env_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F2E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.seal;
        ctx2d.fillRect(w - 130, 32, 92, 92);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AIR', w - 116, 90, 74);
        ctx2d.fillStyle = '#2A3342';
        ctx2d.fillRect(36, 48, 250, 18);
        ctx2d.fillRect(36, 92, 210, 14);
        ctx2d.fillRect(36, 130, 280, 14);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PAR AVION · EXPRESS', 36, 206, 360);
    }, { width: 512, height: 256 });
    mountSurfaceDecal('env_rear_stamp_decal', rearPlaque, matRearStamp, [L.envW * 0.50, L.envH * 0.30], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ribGeo = makeRoundedBox(L.envW * 0.44, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 2; i++) {
        const rib = makeMesh(`env_rear_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(0, L.envCenterY - 0.115 * S - i * 0.036 * S, -L.envD * 0.5 - 0.008 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rearLed = makeMesh('env_rear_led', makeRoundedBox(0.08 * S, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.4), matGlow, false);
    rearLed.position.set(L.envW * 0.28, L.envCenterY - 0.133 * S, -L.envD * 0.5 - 0.008 * S);
    animGroup.add(rearLed);

    // ---- 5. Articulated Top Flap (Zeroed lid_pivot -> lid_offset) ----
    const hingeGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.038 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const hinge = makeMesh(`env_flap_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
        hinge.position.set(sx * (L.envW * 0.30), L.envTopY - 0.018 * S, L.envD * 0.5 + 0.014 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.envTopY - 0.018 * S, L.envD * 0.5 + 0.020 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-165, 0] }, defaultOpenRatio: flapOpen
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-flapOpen * 2.50, 0, 0] });

    const topFlapGeo = makeBeveledExtrude([
        [-L.envW * 0.43, 0.008 * S],
        [L.envW * 0.43, 0.008 * S],
        [0, -L.flapH]
    ], L.flapThick, 0.005 * S, { cornerRadius: 0.024 * S, cornerSegments: 4, bevelSegments: 2 });
    const topFlap = markNamedPart(makeMesh('env_top_flap', topFlapGeo, matBody));
    topFlap.position.set(0, 0, 0.040 * S);
    lidOffset.add(topFlap);

    const flapTrimGeo = makeBeveledExtrude([
        [-L.envW * 0.32, -0.018 * S],
        [L.envW * 0.32, -0.018 * S],
        [0, -L.flapH * 0.72]
    ], 0.012 * S, 0.003 * S, { cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 });
    const flapTrim = makeMesh('env_flap_trim', flapTrimGeo, matMetal);
    flapTrim.position.set(0, 0, 0.050 * S);
    lidOffset.add(flapTrim);

    const sealRingGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rSeal, -0.012 * S], [L.rSeal, 0.008 * S],
        [L.rSeal * 0.78, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const sealRing = makeMesh('env_wax_seal_ring', sealRingGeo, matMetal);
    sealRing.rotation.x = Math.PI * 0.5;
    sealRing.position.set(0, -L.flapH * 0.80, 0.058 * S);

    const sealCoreGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rSeal * 0.74, -0.006 * S], [L.rSeal * 0.70, 0.016 * S],
        [L.rSeal * 0.45, 0.024 * S], [0, 0.026 * S]
    ], 18);
    const sealCore = markNamedPart(makeMesh('env_wax_seal_core', sealCoreGeo, matSeal));
    sealCore.rotation.x = Math.PI * 0.5;
    sealCore.position.set(0, -L.flapH * 0.80, 0.064 * S);
    lidOffset.add(sealRing, sealCore);

    // ---- 6. Rising Inner Message Card (Zeroed letter_pivot -> letter_offset) ----
    const letterPivot = markNamedPart(mountPivotAtLocal('letter_pivot', animGroup, [0, L.envCenterY + 0.06 * S, 0], {
        role: 'drawer_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'], limitsMeters: { y: [0, 0.30 * S] }, defaultOpenRatio: flapOpen
    }));
    const letterLift = flapOpen >= 0.25 ? (0.09 + flapOpen * 0.20) * S : flapOpen * 0.16 * S;
    const letterOffset = makeOffsetGroup(letterPivot, 'letter_offset', { pos: [0, letterLift, 0] });

    const letterCard = markNamedPart(makeMesh('env_letter_card', makeRoundedBox(L.envW * 0.76, L.envH * 0.62, 0.028 * S, 0.012 * S, 2, 2.5), matPaper));
    letterOffset.add(letterCard);

    if (flapOpen >= 0.25) {
        const matLetterDecal = makeCanvasDecal('mat_env_letter_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFFDF7';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.metal;
            ctx2d.fillRect(24, 24, 52, 52);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('@', 35, 62, 34);
            ctx2d.fillStyle = '#1E2736';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('NEW MESSAGE', 96, 62, w - 120);
            ctx2d.fillStyle = '#B8C4D4';
            ctx2d.fillRect(24, 102, w - 48, 16);
            ctx2d.fillRect(24, 134, w - 120, 14);
        }, { width: 512, height: 176 });
        mountSurfaceDecal('env_letter_header_decal', letterCard, matLetterDecal, [L.envW * 0.60, 0.095 * S], {
            face: '+z', offsetUV: [0, L.envH * 0.18], surfaceOffset: 0.0045 * S, parent: letterOffset
        });
    }

    // ---- 7. Optional Notification Badge & Orbiting Halo Ring ----
    if (hasNotificationBadge) {
        const badgePos = [L.envW * 0.48, L.envTopY + 0.06 * S, L.envD * 0.30];
        makeStrutBetween('env_badge_strut', [L.envW * 0.36, L.envTopY - 0.05 * S, L.envD * 0.14], badgePos, [0.022 * S, 0.018 * S], matMetal, { embed: 0.016 * S, radialSeg: 10, parent: animGroup });

        const badgeBodyGeo = makeLatheProfile([
            [0, -0.036 * S], [L.rBadge * 0.92, -0.036 * S], [L.rBadge, -0.014 * S],
            [L.rBadge, 0.014 * S], [L.rBadge * 0.92, 0.036 * S], [0, 0.036 * S]
        ], 20);
        const badgeBody = markNamedPart(makeMesh('env_notif_badge_body', badgeBodyGeo, matSeal));
        badgeBody.rotation.x = Math.PI * 0.5;
        badgeBody.position.set(badgePos[0], badgePos[1], badgePos[2]);
        animGroup.add(badgeBody);

        const badgeRingGeo = new THREE.TorusGeometry(L.rBadge * 1.02, 0.014 * S, 8, 22);
        const badgeRing = makeMesh('env_notif_badge_ring', badgeRingGeo, matMetal);
        badgeRing.position.set(badgePos[0], badgePos[1], badgePos[2]);
        animGroup.add(badgeRing);
        badgeRingGeo.dispose();

        const matBadgeNum = makeCanvasDecal('mat_env_badge_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.seal;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 170px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('3', w * 0.5, h * 0.54, w * 0.72);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
        mountSurfaceDecal('env_notif_badge_decal', badgeBody, matBadgeNum, [L.rBadge * 1.48, L.rBadge * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [badgePos[0], badgePos[1] + L.rBadge + 0.055 * S, badgePos[2]], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
        }));
        const coreGem = makeMesh('env_badge_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
        coreGem.userData.allowFloat = true;
        corePivot.add(coreGem);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.envCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.envW * 0.64, 0.016 * S, 8, 28);
        const orbitRing = makeMesh('env_orbit_ring', orbitGeo, matMetal);
        orbitRing.rotation.set(0.42, 0, -0.22);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.envTopY + 0.34 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_mail_envelope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}