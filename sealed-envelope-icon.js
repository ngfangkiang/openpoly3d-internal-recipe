// Asset: sealed_envelope_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'sealed_envelope_icon',
    name: 'Sealed Envelope UI Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'notification_badge'],
    sceneTags: ['ui', 'icon', 'envelope', 'mail', 'message', 'seal', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'royal_crimson', 'mint_glass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasNotificationBadge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt Mail',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, hasOrbitRing: true, hasNotificationBadge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Mint Mail',
            values: { colorway: 'mint_glass', accentColor: '', extrudeDepth: 0.14, hasOrbitRing: false, hasNotificationBadge: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Dispatch',
            values: { colorway: 'royal_crimson', accentColor: '', extrudeDepth: 0.26, hasOrbitRing: true, hasNotificationBadge: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Encrypted Mail',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.20, hasOrbitRing: true, hasNotificationBadge: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Royal Alert Badge',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasOrbitRing: false, hasNotificationBadge: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['notification_bell_icon', 'padlock_security_icon', 'cloud_inbox_icon', 'verified_shield_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'royal_crimson', 'mint_glass'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasNotificationBadge = options.hasNotificationBadge !== undefined ? Boolean(options.hasNotificationBadge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasNotificationBadge, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { paper: '#EDF2F8', flap: '#DCE6F4', metal: '#2F6FD6', plinth: '#232833', seal: '#C93B4B', badge: '#E03E52', glow: '#00E5FF' },
        royal_crimson: { paper: '#FFF6E5', flap: '#F2E3C9', metal: '#D4A24C', plinth: '#2B2320', seal: '#B8293D', badge: '#D4A24C', glow: '#FF9E2C' },
        mint_glass: { paper: '#EAF7F3', flap: '#D5EDE6', metal: '#3B8C5A', plinth: '#242F36', seal: '#2F8F6B', badge: '#FF6B6B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const stemH = 0.17 * S;
    const envH = 0.62 * S;
    const envY = plinthH + stemH + envH * 0.5;

    const L = strictLayout({
        S,
        plinthW: 0.86 * S,
        plinthH,
        plinthD: 0.56 * S,
        stemH,
        envW: 0.92 * S,
        envH,
        envD: extrudeDepth * S,
        envY,
        rSealOuter: 0.105 * S,
        rSealInner: 0.090 * S,
        rBadge: 0.105 * S,
        rOrbit: 0.65 * S,
        rOrb: 0.032 * S,
        rStud: 0.018 * S,
        hasOrbitRing,
        hasNotificationBadge
    });

    const matPaper = makeMat('mat_env_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matFlap = makeMat('mat_env_flap', 'cloth_accent', {
        color: pal.flap, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_env_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_env_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSeal = makeMat('mat_env_seal', 'glass_clear', {
        color: pal.seal, roughness: 0.16, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matBadge = makeMat('mat_env_badge', 'secondary_trim', {
        color: pal.badge, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.70
    });
    const matGlow = makeMat('mat_env_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_env_paper) matByName.mat_env_paper.color.set(p.paper);
        if (matByName.mat_env_flap) matByName.mat_env_flap.color.set(p.flap);
        if (matByName.mat_env_metal) matByName.mat_env_metal.color.set(p.metal);
        if (matByName.mat_env_plinth) matByName.mat_env_plinth.color.set(p.plinth);
        if (matByName.mat_env_seal) matByName.mat_env_seal.color.set(p.seal);
        if (matByName.mat_env_badge) matByName.mat_env_badge.color.set(p.badge);
        if (matByName.mat_env_glow) {
            matByName.mat_env_glow.color.set(g);
            setDayEmissive(matByName.mat_env_glow, g, 0.35);
            setNightEmissive(matByName.mat_env_glow, g, 1.50);
        }
    });

    // 1. Plinth & Front Spec Plaque
    const plinth = markNamedPart(makeMesh('envelope_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh('envelope_plinth_collar', makeRoundedBox(L.plinthW - 0.08 * S, 0.024 * S, L.plinthD - 0.08 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal);
    plinthCollar.position.set(0, L.plinthH + 0.006 * S, 0);
    animGroup.add(plinthCollar);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`envelope_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('envelope_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_env_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEALED MAIL', 36, h * 0.40, w - 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, h * 0.68, w * 0.46, 16);
        ctx2d.beginPath();
        ctx2d.arc(w - 58, h * 0.50, 20, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('envelope_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Pedestal Stem & Cradle Saddle
    const stem = makeMesh('envelope_stem', makeRoundedBox(0.14 * S, L.stemH + 0.03 * S, 0.13 * S, 0.024 * S, 2, 2.5), matMetal);
    stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
    const stemCollarBot = makeMesh('envelope_stem_collar_bot', makeRoundedBox(0.22 * S, 0.032 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness), matPaper);
    stemCollarBot.position.set(0, L.plinthH + 0.024 * S, 0);
    const stemCollarTop = makeMesh('envelope_stem_collar_top', makeRoundedBox(0.24 * S, 0.034 * S, 0.18 * S, 0.012 * S, 2, roleProfile.smoothness), matPaper);
    stemCollarTop.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
    const cradleBar = makeMesh('envelope_cradle_bar', makeRoundedBox(0.46 * S, 0.044 * S, L.envD + 0.036 * S, 0.014 * S, 2, 2.5), matMetal);
    cradleBar.position.set(0, L.envY - L.envH * 0.5 + 0.006 * S, 0);
    animGroup.add(stem, stemCollarBot, stemCollarTop, cradleBar);

    const cradleLipGeo = makeRoundedBox(0.056 * S, 0.085 * S, L.envD + 0.044 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const cradleLip = makeMesh(`envelope_cradle_${sx > 0 ? 'l' : 'r'}`, cradleLipGeo, matMetal);
        cradleLip.position.set(sx * (0.22 * S), L.envY - L.envH * 0.5 + 0.032 * S, 0);
        animGroup.add(cradleLip);
    }
    cradleLipGeo.dispose();

    // 3. Hero Envelope Body & Layered Front Fold Sandwich
    const bodyShell = markNamedPart(makeMesh('envelope_body_shell', makeRoundedBox(L.envW, L.envH, L.envD, 0.052 * S, 3, 2.6), matPaper));
    bodyShell.position.set(0, L.envY, 0);
    animGroup.add(bodyShell);

    const frontZ = L.envD * 0.5;
    const frontRecess = makeMesh('envelope_front_recess', makeRecessedPanel(L.envW * 0.84, L.envH * 0.80, 0.036 * S, 0.030 * S, 0.016 * S, 0.008 * S), matFlap);
    frontRecess.position.set(0, L.envY, frontZ + 0.010 * S);
    animGroup.add(frontRecess);

    const foldBotGeo = makeBeveledExtrude([
        [-L.envW * 0.36, -L.envH * 0.33],
        [L.envW * 0.36, -L.envH * 0.33],
        [0, 0.02 * S]
    ], 0.012 * S, 0.004 * S, { cornerRadius: 0.022 * S, bevelSegments: 2 });
    const foldBot = makeMesh('envelope_fold_bot', foldBotGeo, matPaper);
    foldBot.position.set(0, L.envY, frontZ + 0.014 * S);
    animGroup.add(foldBot);

    for (const sx of [-1, 1]) {
        const foldSidePts = sx > 0
            ? [[L.envW * 0.37, -L.envH * 0.31], [L.envW * 0.37, L.envH * 0.31], [0.06 * S, 0]]
            : [[-L.envW * 0.37, L.envH * 0.31], [-L.envW * 0.37, -L.envH * 0.31], [-0.06 * S, 0]];
        const foldSide = makeMesh(`envelope_fold_${sx > 0 ? 'l' : 'r'}`, makeBeveledExtrude(foldSidePts, 0.010 * S, 0.004 * S, { cornerRadius: 0.018 * S, bevelSegments: 2 }), matFlap);
        foldSide.position.set(0, L.envY, frontZ + 0.016 * S);
        animGroup.add(foldSide);
    }

    const flapGeo = makeBeveledExtrude([
        [-L.envW * 0.39, L.envH * 0.36],
        [0, -L.envH * 0.09],
        [L.envW * 0.39, L.envH * 0.36]
    ], 0.022 * S, 0.007 * S, { cornerRadius: 0.032 * S, bevelSegments: 3 });
    const flapMain = markNamedPart(makeMesh('envelope_flap_main', flapGeo, matPaper));
    flapMain.position.set(0, L.envY, frontZ + 0.030 * S);

    const flapTrimGeo = makeBeveledExtrude([
        [-L.envW * 0.33, L.envH * 0.33],
        [0, -L.envH * 0.02],
        [L.envW * 0.33, L.envH * 0.33]
    ], 0.010 * S, 0.004 * S, { cornerRadius: 0.024 * S, bevelSegments: 2 });
    const flapTrim = makeMesh('envelope_flap_trim', flapTrimGeo, matMetal);
    flapTrim.position.set(0, L.envY, frontZ + 0.039 * S);
    animGroup.add(flapMain, flapTrim);

    // 4. Wax Seal, Ribbon Tails & Spinning Core Emblem
    const sealY = L.envY - L.envH * 0.08;
    const waxSeal = markNamedPart(makeMesh(
        'envelope_wax_seal',
        makeBeveledExtrude(makeCogPoints(12, L.rSealOuter, L.rSealInner, 0.54), 0.024 * S, 0.007 * S, { bevelSegments: 3, cornerRadius: 0.005 * S }),
        matSeal
    ));
    waxSeal.position.set(0, sealY, frontZ + 0.048 * S);
    animGroup.add(waxSeal);

    const ribbonGeo = makeBeveledExtrude([
        [-0.026 * S, 0.02 * S],
        [-0.034 * S, -0.145 * S],
        [0, -0.115 * S],
        [0.034 * S, -0.145 * S],
        [0.026 * S, 0.02 * S]
    ], 0.010 * S, 0.003 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const ribbon = makeMesh(`envelope_seal_ribbon_${sx > 0 ? 'l' : 'r'}`, ribbonGeo, matMetal);
        ribbon.position.set(sx * (0.032 * S), sealY - 0.035 * S, frontZ + 0.024 * S);
        ribbon.rotation.z = sx * 0.34;
        animGroup.add(ribbon);
    }
    ribbonGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, sealY, frontZ + 0.072 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    gemGeo.scale(1.0, 1.0, 0.55);
    corePivot.add(makeMesh('envelope_core_gem', gemGeo, matGlow, false));

    // 5. Corner Bumpers & Side Clasps
    const cornerGeo = makeRoundedBox(0.078 * S, 0.078 * S, L.envD + 0.016 * S, 0.018 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const corner = makeMesh(`envelope_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matMetal);
            corner.position.set(sx * (L.envW * 0.46), L.envY + sy * (L.envH * 0.44), 0);
            animGroup.add(corner);
        }
        const sideClasp = makeMesh(`envelope_side_clasp_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, L.envH * 0.34, 0.052 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal);
        sideClasp.position.set(sx * (L.envW * 0.5 + 0.010 * S), L.envY, 0);
        animGroup.add(sideClasp);
    }
    cornerGeo.dispose();

    // 6. Rear Detail & Routing Label (BACK 3/4 Polish)
    const rearZ = -L.envD * 0.5;
    const rearRecess = makeMesh('envelope_rear_recess', makeRecessedPanel(L.envW * 0.66, L.envH * 0.54, 0.032 * S, 0.026 * S, 0.014 * S, 0.006 * S), matPlinth);
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.envY, rearZ - 0.008 * S);

    const rearPlate = makeMesh('envelope_rear_plate', makeRoundedBox(L.envW * 0.56, L.envH * 0.42, 0.012 * S, 0.004 * S, 2, 2.4), matPaper);
    rearPlate.position.set(0, L.envY, rearZ - 0.014 * S);
    animGroup.add(rearRecess, rearPlate);

    const matRearLabel = makeCanvasDecal('mat_env_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F9FC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#232833';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(28, 28, w - 56, 52);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRIORITY · ENCRYPTED', 44, 54, w - 96);
        ctx2d.fillStyle = '#232833';
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 14 : 7;
            ctx2d.fillRect(42 + i * 24, 112, bw, 96);
        }
    }, { width: 512, height: 256, transparent: false, roughness: 0.52 });
    mountSurfaceDecal('envelope_rear_label', rearPlate, matRearLabel, [L.envW * 0.50, L.envH * 0.36], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        const rearStud = makeMesh(`envelope_rear_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matMetal);
        rearStud.position.set(sx * (L.envW * 0.38), L.envY, rearZ - 0.006 * S);
        animGroup.add(rearStud);
    }
    studGeo.dispose();

    // 7. Optional Notification Badge (Structure Knob)
    if (L.hasNotificationBadge) {
        const badgePos = [L.envW * 0.48, L.envY + L.envH * 0.46, frontZ + 0.026 * S];
        const badgePin = makeMesh('envelope_badge_pin', makeRoundedBox(0.065 * S, 0.065 * S, 0.055 * S, 0.012 * S, 2, 2.4), matMetal);
        badgePin.position.set(L.envW * 0.44, L.envY + L.envH * 0.42, frontZ + 0.006 * S);

        const badgeDiscGeo = new THREE.CylinderGeometry(L.rBadge, L.rBadge, 0.048 * S, 20);
        badgeDiscGeo.rotateX(Math.PI * 0.5);
        const badgeDisc = markNamedPart(makeMesh('envelope_notification_badge', badgeDiscGeo, matBadge));
        badgeDisc.position.set(badgePos[0], badgePos[1], badgePos[2]);
        animGroup.add(badgePin, badgeDisc);

        const matBadgeNum = makeCanvasDecal('mat_env_badge_num', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.badge;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 150px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('1', w * 0.5, h * 0.53, w * 0.65);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('envelope_badge_num', badgeDisc, matBadgeNum, [L.rBadge * 1.72, L.rBadge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 8. Optional Orbital Ring (Structure Knob)
    if (L.hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.envY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTilt = new THREE.Group();
        ringTilt.name = 'envelope_orbit_tilt';
        ringTilt.rotation.set(0.42, 0, -0.24);
        ringPivot.add(ringTilt);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        ringTilt.add(makeMesh('envelope_orbit_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const orbGeo = new THREE.SphereGeometry(L.rOrb, 10, 8);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const orb = makeMesh(`orb_${idx + 1}`, orbGeo, matGlow, false);
            orb.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            ringTilt.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.envY + L.envH * 0.5 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sealed_envelope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}