// Asset: speech_bubble_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi SaaS Icon
export const meta = {
    id: 'speech_bubble_icon',
    name: 'Speech Bubble 3D Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'chat_signifier'],
    sceneTags: ['ui', 'icon', 'speech_bubble', 'chat', 'message', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'mint_messenger', 'sunset_coral', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.04 },
        dotCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Chat', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.20, dotCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Mint Mini', values: { colorway: 'mint_messenger', accentColor: '', extrudeDepth: 0.16, dotCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Studio', values: { colorway: 'sunset_coral', accentColor: '', extrudeDepth: 0.28, dotCount: 4, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Chat', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', extrudeDepth: 0.24, dotCount: 3, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Floating Mint Badge', values: { colorway: 'mint_messenger', accentColor: '#FF9E2C', extrudeDepth: 0.20, dotCount: 3, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['notification_bell_icon', 'heart_reaction_icon', 'envelope_mail_icon', 'search_magnifier_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'mint_messenger', 'sunset_coral', 'obsidian_pro'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.20);
    const dotCount = clampInt(options.dotCount, 2, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, dotCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { body: '#2F6FD6', metal: '#DCE4EC', plinth: '#252A34', badge: '#E63E51', glow: '#00E5FF', glass: '#8FD3F4' },
        mint_messenger: { body: '#2E9E6B', metal: '#E6EFEA', plinth: '#222D2B', badge: '#FF7A3D', glow: '#5BFFB0', glass: '#A8F0DC' },
        sunset_coral: { body: '#E05A4F', metal: '#F2E5D5', plinth: '#2D2426', badge: '#D4A24C', glow: '#FF9E2C', glass: '#FFD1B8' },
        obsidian_pro: { body: '#363E4D', metal: '#B8C4D0', plinth: '#1E222A', badge: '#C93B4B', glow: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.16 * S,
        plinthD: 0.54 * S,
        stemH: 0.26 * S,
        bubbleW: 0.92 * S,
        bubbleH: 0.62 * S,
        bubbleD: extrudeDepth * S,
        bubbleTopY: 0.34 * S,
        bubbleBotY: -0.28 * S,
        cavityW: 0.70 * S,
        cavityH: 0.42 * S,
        cavityD: 0.046 * S,
        rearPanelW: 0.58 * S,
        rearPanelH: 0.38 * S,
        rearPanelD: 0.042 * S,
        rDot: (dotCount >= 4 ? 0.042 : 0.050) * S,
        rBadge: 0.122 * S,
        rRing: 0.56 * S,
        dotCount,
        hasPedestal
    });

    const bubbleY = hasPedestal ? (L.plinthH + 0.49 * S) : (0.05 * S);
    const halfD = L.bubbleD * 0.5;

    const matBody = makeMat('mat_bubble_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matMetal = makeMat('mat_bubble_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_bubble_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBadge = makeMat('mat_bubble_badge', 'cloth_accent', {
        color: pal.badge, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.65
    });
    const matGlass = makeMat('mat_bubble_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bubble_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bubble_body) matByName.mat_bubble_body.color.set(p.body);
        if (matByName.mat_bubble_metal) matByName.mat_bubble_metal.color.set(p.metal);
        if (matByName.mat_bubble_plinth) matByName.mat_bubble_plinth.color.set(p.plinth);
        if (matByName.mat_bubble_badge) matByName.mat_bubble_badge.color.set(p.badge);
        if (matByName.mat_bubble_glass) matByName.mat_bubble_glass.color.set(p.glass);
        if (matByName.mat_bubble_glow) {
            matByName.mat_bubble_glow.color.set(g);
            setDayEmissive(matByName.mat_bubble_glow, g, 0.36);
            setNightEmissive(matByName.mat_bubble_glow, g, 1.48);
        }
    });

    const bubblePts = [];
    const rCorner = 0.13 * S;
    const hw = L.bubbleW * 0.5;
    const yTop = L.bubbleTopY;
    const yBot = L.bubbleBotY;
    const arcSeg = 5;
    const addCornerArc = (cx, cy, a0, a1) => {
        for (let i = 0; i <= arcSeg; i++) {
            const a = a0 + (a1 - a0) * (i / arcSeg);
            bubblePts.push([cx + Math.cos(a) * rCorner, cy + Math.sin(a) * rCorner]);
        }
    };
    addCornerArc(hw - rCorner, yTop - rCorner, 0, Math.PI * 0.5);
    addCornerArc(-hw + rCorner, yTop - rCorner, Math.PI * 0.5, Math.PI);
    addCornerArc(-hw + rCorner, yBot + rCorner, Math.PI, Math.PI * 1.42);
    bubblePts.push([-0.30 * S, yBot]);
    bubblePts.push([-0.37 * S, yBot - 0.16 * S]);
    bubblePts.push([-0.12 * S, yBot]);
    addCornerArc(hw - rCorner, yBot + rCorner, Math.PI * 1.5, Math.PI * 2.0);

    const bubbleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bubblePts, L.bubbleD, 0.026 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    }));
    const bubbleShell = markNamedPart(makeMesh('bubble_outer_shell', bubbleGeo, matBody));
    bubbleShell.position.set(0, bubbleY, 0);
    animGroup.add(bubbleShell);

    const frontBezel = markNamedPart(makeMesh(
        'bubble_front_bezel',
        makeRecessedPanel(L.cavityW, L.cavityH, L.cavityD, 0.032 * S, 0.024 * S, 0.008 * S),
        matMetal
    ));
    frontBezel.position.set(0, bubbleY + 0.03 * S, halfD + 0.012 * S);
    animGroup.add(frontBezel);

    const screenBack = makeMesh(
        'bubble_screen_back',
        makeRoundedBox(L.cavityW - 0.068 * S, L.cavityH - 0.068 * S, 0.014 * S, 0.006 * S, 2, roleProfile.smoothness),
        matPlinth
    );
    screenBack.position.set(0, bubbleY + 0.03 * S, halfD + 0.014 * S);
    animGroup.add(screenBack);

    const tailAccentPts = [
        [-0.27 * S, yBot + 0.02 * S],
        [-0.33 * S, yBot - 0.105 * S],
        [-0.17 * S, yBot + 0.02 * S]
    ];
    const tailAccent = makeMesh(
        'bubble_tail_accent',
        makeBeveledExtrude(tailAccentPts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }),
        matMetal
    );
    tailAccent.position.set(0, bubbleY, halfD + 0.002 * S);
    animGroup.add(tailAccent);

    const rearPanel = markNamedPart(makeMesh(
        'bubble_rear_backplate',
        makeRecessedPanel(L.rearPanelW, L.rearPanelH, L.rearPanelD, 0.030 * S, 0.020 * S, 0.007 * S),
        matPlinth
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, bubbleY + 0.03 * S, -halfD - 0.010 * S);
    animGroup.add(rearPanel);

    const ventGeo = makeRoundedBox(L.rearPanelW * 0.68, 0.022 * S, 0.016 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 3; i++) {
        const vent = makeMesh(`bubble_rear_vent_${i + 1}`, ventGeo, matMetal);
        vent.position.set(0, bubbleY + (0.11 - i * 0.065) * S, -halfD - 0.014 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const matRearSpec = makeCanvasDecal('mat_bubble_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MSG-UI // 3D', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 80, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('bubble_rear_badge_decal', rearPanel, matRearSpec, [0.24 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.115 * S], parent: animGroup
    });

    const topRail = makeMesh('bubble_top_trim_rail', makeRoundedBox(L.bubbleW * 0.54, 0.032 * S, L.bubbleD * 0.56, 0.010 * S, 2, roleProfile.smoothness), matMetal);
    topRail.position.set(-0.04 * S, bubbleY + yTop + 0.012 * S, 0);
    const topGlassBar = makeMesh('bubble_top_glass_bar', makeRoundedBox(L.bubbleW * 0.36, 0.018 * S, L.bubbleD * 0.30, 0.006 * S, 2, roleProfile.smoothness), matGlass);
    topGlassBar.position.set(-0.04 * S, bubbleY + yTop + 0.030 * S, 0);
    const botRail = makeMesh('bubble_bot_trim_rail', makeRoundedBox(L.bubbleW * 0.34, 0.026 * S, L.bubbleD * 0.52, 0.008 * S, 2, roleProfile.smoothness), matMetal);
    botRail.position.set(0.14 * S, bubbleY + yBot - 0.008 * S, 0);
    animGroup.add(topRail, topGlassBar, botRail);

    const bumperGeo = makeRoundedBox(0.034 * S, L.bubbleH * 0.44, L.bubbleD * 0.58, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const bumper = makeMesh(`bubble_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matMetal);
        bumper.position.set(sx * (hw + 0.010 * S), bubbleY + 0.03 * S, 0);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const rivetCoords = [
        [-L.cavityW * 0.44, L.cavityH * 0.42],
        [L.cavityW * 0.44, L.cavityH * 0.42],
        [-L.cavityW * 0.44, -L.cavityH * 0.42],
        [L.cavityW * 0.44, -L.cavityH * 0.42]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rx, ry] = rivetCoords[i];
        const rivet = makeMesh(`bubble_corner_rivet_${i + 1}`, rivetGeo, matMetal);
        rivet.position.set(rx, bubbleY + 0.03 * S + ry, halfD + 0.035 * S);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bubbleY + 0.03 * S, halfD + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
    }));

    const dotSpan = (dotCount === 2 ? 0.24 : dotCount === 3 ? 0.34 : 0.42) * S;
    const dotCollarGeo = new THREE.CylinderGeometry(L.rDot * 1.16, L.rDot * 1.28, 0.022 * S, 12);
    dotCollarGeo.rotateX(Math.PI * 0.5);
    const dotOrbGeo = new THREE.SphereGeometry(L.rDot, 16, 12);
    for (let i = 0; i < dotCount; i++) {
        const u = dotCount > 1 ? (i / (dotCount - 1)) - 0.5 : 0;
        const dx = u * dotSpan;
        const dy = Math.sin((i + 0.5) * 1.15) * 0.024 * S + 0.025 * S;
        const collar = makeMesh(`typing_dot_collar_${i + 1}`, dotCollarGeo, matMetal);
        collar.position.set(dx, dy, 0.004 * S);
        const orb = makeMesh(`typing_dot_orb_${i + 1}`, dotOrbGeo, matGlow, false);
        orb.position.set(dx, dy, 0.020 * S);
        corePivot.add(collar, orb);
    }
    dotCollarGeo.dispose();
    dotOrbGeo.dispose();

    const statusBar = makeMesh('typing_status_bar', makeRoundedBox(L.cavityW * 0.46, 0.024 * S, 0.016 * S, 0.008 * S, 2, roleProfile.smoothness), matGlow, false);
    statusBar.position.set(0, -0.105 * S, 0.010 * S);
    corePivot.add(statusBar);

    const badgeX = hw - 0.06 * S;
    const badgePosY = bubbleY + yTop - 0.04 * S;
    const badgeZ = halfD + 0.020 * S;
    const badgeCollar = makeMesh('notif_badge_collar', makeRoundedBox(0.11 * S, 0.11 * S, 0.06 * S, 0.025 * S, 2, roleProfile.smoothness), matMetal);
    badgeCollar.position.set(badgeX - 0.02 * S, badgePosY - 0.02 * S, halfD - 0.004 * S);
    animGroup.add(badgeCollar);

    const badgePillGeo = makeLatheProfile([
        [0, -0.034 * S],
        [L.rBadge * 0.86, -0.034 * S],
        [L.rBadge, -0.018 * S],
        [L.rBadge, 0.018 * S],
        [L.rBadge * 0.86, 0.034 * S],
        [0, 0.034 * S]
    ], 24);
    badgePillGeo.rotateX(Math.PI * 0.5);
    const notifBadge = markNamedPart(makeMesh('notif_badge_housing', badgePillGeo, matBadge));
    notifBadge.position.set(badgeX, badgePosY, badgeZ);
    animGroup.add(notifBadge);

    const badgeRingGeo = new THREE.TorusGeometry(L.rBadge * 0.98, 0.012 * S, 8, 24);
    const badgeRing = makeMesh('notif_badge_rim', badgeRingGeo, matMetal);
    badgeRing.position.set(badgeX, badgePosY, badgeZ + 0.012 * S);
    animGroup.add(badgeRing);
    badgeRingGeo.dispose();

    const matNotifCount = makeCanvasDecal('mat_notif_count_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.badge;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 148px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(dotCount), w * 0.5, h * 0.54, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });
    mountSurfaceDecal('notif_badge_decal', notifBadge, matNotifCount, [L.rBadge * 1.54, L.rBadge * 1.54], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, bubbleY + 0.02 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.016 * S, 8, 28);
    const orbitRing = makeMesh('signal_orbit_ring', ringGeo, matMetal);
    orbitRing.rotation.set(1.18, 0.12, -0.28);
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);
    ringGeo.dispose();

    const nodeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (let i = 0; i < 2; i++) {
        const ang = i * Math.PI + 0.4;
        const node = makeMesh(`signal_orbit_node_${i + 1}`, nodeGeo, matGlow, false);
        node.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
        node.userData.allowFloat = true;
        orbitRing.add(node);
    }
    nodeGeo.dispose();

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthRim = makeMesh('showcase_plinth_rim', makeRoundedBox(L.plinthW - 0.04 * S, 0.022 * S, L.plinthD - 0.04 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal);
        plinthRim.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthRim);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stem = makeMesh('showcase_stem', makeRoundedBox(0.15 * S, L.stemH, 0.14 * S, 0.026 * S, 2, roleProfile.smoothness), matMetal);
        stem.position.set(0, L.plinthH + 0.11 * S, 0);
        const collarGeo = makeRoundedBox(0.22 * S, 0.034 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matBody);
        collarBot.position.set(0, L.plinthH + 0.024 * S, 0);
        const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matBody);
        collarTop.position.set(0, L.plinthH + 0.20 * S, 0);
        animGroup.add(stem, collarBot, collarTop);
        collarGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_bubble_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LIVE CHAT', 36, h * 0.40, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(`${dotCount} NEW MESSAGES`, 36, h * 0.72, w - 72);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.32,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, bubbleY + yTop + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_speech_bubble_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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