// Asset: ui_chat_bubble | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ui_chat_bubble',
    name: '3D Chat Bubble Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'chat', 'message', 'bubble', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'mint_messenger', 'coral_social', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.04 },
        hasNotificationBadge: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Chat', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.20, hasNotificationBadge: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Mint Bubble', values: { colorway: 'mint_messenger', accentColor: '', extrudeDepth: 0.16, hasNotificationBadge: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Social', values: { colorway: 'coral_social', accentColor: '', extrudeDepth: 0.28, hasNotificationBadge: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Live Messenger', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', extrudeDepth: 0.24, hasNotificationBadge: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Alert Badge', values: { colorway: 'mint_messenger', accentColor: '#FF9E2C', extrudeDepth: 0.20, hasNotificationBadge: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_notification_bell', 'ui_mail_envelope', 'ui_voice_microphone', 'ui_user_avatar_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'mint_messenger', 'coral_social', 'obsidian_pro'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.20);
    const hasNotificationBadge = options.hasNotificationBadge !== undefined ? Boolean(options.hasNotificationBadge) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasNotificationBadge, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { body: '#2F6FD6', metal: '#DCE4EC', plinth: '#252A34', badge: '#FF3B6B', glow: '#00E5FF' },
        mint_messenger: { body: '#3B8C5A', metal: '#E8F6F2', plinth: '#232C2A', badge: '#FF6B4A', glow: '#64FFDA' },
        coral_social: { body: '#E05A47', metal: '#FFF6E5', plinth: '#2B2424', badge: '#2F6FD6', glow: '#FFCE54' },
        obsidian_pro: { body: '#343B46', metal: '#B8C4D0', plinth: '#1B1F27', badge: '#FF3B6B', glow: '#00E5FF' }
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
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.22 * S,
        bubbleW: 0.88 * S,
        bubbleH: 0.60 * S,
        bubbleD: extrudeDepth * S,
        tailDrop: 0.16 * S,
        bubbleY: (0.15 + 0.20 + 0.30) * S,
        rDot: 0.056 * S,
        rOrbit: 0.59 * S,
        rOrbitNode: 0.032 * S
    });

    const matBody = makeMat('mat_chat_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72
    });
    const matMetal = makeMat('mat_chat_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_chat_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBadge = makeMat('mat_chat_badge', 'secondary_trim', {
        color: pal.badge, roughness: 0.28, metalness: 0.06, hdrClearcoat: 0.78
    });
    const matGlass = makeMat('mat_chat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_chat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chat_body) matByName.mat_chat_body.color.set(p.body);
        if (matByName.mat_chat_metal) matByName.mat_chat_metal.color.set(p.metal);
        if (matByName.mat_chat_plinth) matByName.mat_chat_plinth.color.set(p.plinth);
        if (matByName.mat_chat_badge) matByName.mat_chat_badge.color.set(p.badge);
        if (matByName.mat_chat_glow) {
            matByName.mat_chat_glow.color.set(g);
            setDayEmissive(matByName.mat_chat_glow, g, 0.38);
            setNightEmissive(matByName.mat_chat_glow, g, 1.45);
        }
    });

    // Plinth & Grounding Feet
    const plinth = markNamedPart(makeMesh('chat_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh('chat_plinth_trim', makeRoundedBox(L.plinthW * 0.88, 0.022 * S, L.plinthD * 0.84, 0.024 * S, 2, 2.6), matMetal);
    plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`chat_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Front Telemetry Plaque
    const plaqueBezel = markNamedPart(makeMesh('chat_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_chat_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(54, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LIVE CHAT', 92, h * 0.52, w - 120);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('chat_plaque_face', plaqueBezel, matPlaqueDecal, [0.30 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Support Stand & Collars (offset +X slightly to clear left speech tail)
    const stemX = 0.06 * S;
    const stemPost = makeMesh('chat_stand_post', makeRoundedBox(0.14 * S, L.stemH, 0.13 * S, 0.028 * S, 2, 2.55), matMetal);
    stemPost.position.set(stemX, L.plinthH + L.stemH * 0.5, 0);
    animGroup.add(stemPost);

    const collarGeo = makeRoundedBox(0.22 * S, 0.034 * S, 0.20 * S, 0.014 * S, 2, roleProfile.smoothness);
    const collarBot = makeMesh('chat_stand_collar_bot', collarGeo, matBody);
    collarBot.position.set(stemX, L.plinthH + 0.022 * S, 0);
    const collarTop = makeMesh('chat_stand_collar_top', collarGeo, matMetal);
    collarTop.position.set(stemX, L.bubbleY - L.bubbleH * 0.5 + 0.006 * S, 0);
    animGroup.add(collarBot, collarTop);
    collarGeo.dispose();

    // Primary 3D Chat Bubble Silhouette with Speech Tail
    const halfW = L.bubbleW * 0.5;
    const halfH = L.bubbleH * 0.5;
    const bubblePts = [
        [halfW, halfH],
        [-halfW, halfH],
        [-halfW, -halfH],
        [-halfW * 0.62, -halfH],
        [-halfW * 0.78, -halfH - L.tailDrop],
        [-halfW * 0.16, -halfH],
        [halfW, -halfH]
    ];
    const bubbleGeo = makeBeveledExtrude(bubblePts, L.bubbleD, 0.032 * S, {
        axis: 'z', cornerRadius: 0.048 * S, cornerSegments: 4,
        bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const bubbleBody = markNamedPart(makeMesh('chat_bubble_body', bubbleGeo, matBody));
    bubbleBody.position.set(0, L.bubbleY, 0);
    animGroup.add(bubbleBody);

    // Front Recessed Display Cavity & Glossy Glass Lens
    const frontRecess = markNamedPart(makeMesh('chat_front_recess', makeRecessedPanel(L.bubbleW * 0.74, L.bubbleH * 0.64, 0.044 * S, 0.032 * S, 0.026 * S, 0.008 * S), matPlinth));
    frontRecess.position.set(0, L.bubbleY, L.bubbleD * 0.5 - 0.010 * S);
    animGroup.add(frontRecess);

    const frontGlass = makeMesh('chat_front_glass', makeRoundedBox(L.bubbleW * 0.66, L.bubbleH * 0.54, 0.010 * S, 0.004 * S, 2, 2.5), matGlass, false);
    frontGlass.position.set(0, L.bubbleY, L.bubbleD * 0.5 + 0.004 * S);
    animGroup.add(frontGlass);

    // Energy Core Pivot: 3 Sculpted Typing Indicator Dots + Brushed Metal Halos
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bubbleY, L.bubbleD * 0.5 + 0.026 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.1 }
    }));

    const dotGeo = new THREE.SphereGeometry(L.rDot, 16, 12);
    const dotRingGeo = new THREE.TorusGeometry(L.rDot * 1.22, 0.012 * S, 8, 20);
    const dotOffsets = [
        [-0.17 * S, -0.008 * S],
        [0, 0.014 * S],
        [0.17 * S, -0.006 * S]
    ];
    for (const [idx, [dx, dy]] of dotOffsets.entries()) {
        const dotMesh = makeMesh(`chat_typing_dot_${idx + 1}`, dotGeo, matGlow, false);
        dotMesh.scale.set(1.0, 1.0, 0.72);
        dotMesh.position.set(dx, dy, 0.008 * S);
        const dotRing = makeMesh(`chat_dot_ring_${idx + 1}`, dotRingGeo, matMetal);
        dotRing.position.set(dx, dy, -0.004 * S);
        corePivot.add(dotMesh, dotRing);
    }
    dotGeo.dispose();
    dotRingGeo.dispose();

    // Front Corner Micro-Studs & Side Anodized Bumpers
    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`chat_bezel_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.bubbleW * 0.35), L.bubbleY + sy * (L.bubbleH * 0.30), L.bubbleD * 0.5 + 0.010 * S);
            animGroup.add(stud);
        }
        const bumper = makeMesh(`chat_side_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.bubbleH * 0.44, L.bubbleD * 0.54, 0.014 * S, 2, roleProfile.smoothness), matMetal);
        bumper.position.set(sx * (halfW + 0.012 * S), L.bubbleY, 0);
        animGroup.add(bumper);
    }
    studGeo.dispose();

    // Top-Down Detail: Status Microphone Bar & Acoustic Pins
    const topBar = makeMesh('chat_top_status_bar', makeRoundedBox(L.bubbleW * 0.36, 0.028 * S, 0.056 * S, 0.012 * S, 2, 2.6), matMetal);
    topBar.position.set(0, L.bubbleY + halfH + 0.008 * S, 0);
    animGroup.add(topBar);

    const topPinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 8);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`chat_top_acoustic_pin_${sx > 0 ? 'l' : 'r'}`, topPinGeo, matPlinth);
        pin.position.set(sx * 0.11 * S, L.bubbleY + halfH + 0.018 * S, 0);
        animGroup.add(pin);
    }
    topPinGeo.dispose();

    // Back 3/4 Polish: Recessed Acoustic Panel & Horizontal Louvre Ribs
    const rearRecess = markNamedPart(makeMesh('chat_rear_panel', makeRecessedPanel(L.bubbleW * 0.58, L.bubbleH * 0.48, 0.040 * S, 0.028 * S, 0.022 * S, 0.006 * S), matPlinth));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bubbleY, -L.bubbleD * 0.5 + 0.010 * S);
    animGroup.add(rearRecess);

    const louvreGeo = makeRoundedBox(L.bubbleW * 0.44, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (const [idx, ly] of [-0.075 * S, 0, 0.075 * S].entries()) {
        const louvre = makeMesh(`chat_rear_louvre_${idx + 1}`, louvreGeo, matMetal);
        louvre.position.set(0, L.bubbleY + ly, -L.bubbleD * 0.5 - 0.006 * S);
        animGroup.add(louvre);
    }
    louvreGeo.dispose();

    // Structure Knob 1: 3D Notification Alert Badge (Top-Right Corner)
    if (hasNotificationBadge) {
        const bx = halfW * 0.90;
        const by = L.bubbleY + halfH * 0.86;
        const bz = L.bubbleD * 0.34;

        const badgeBridge = makeMesh('chat_notif_bridge', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.02 * S, 2, 2.4), matMetal);
        badgeBridge.position.set(bx - 0.03 * S, by - 0.03 * S, bz - 0.03 * S);
        animGroup.add(badgeBridge);

        const notifHousing = markNamedPart(makeMesh('chat_notif_housing', makeRoundedBox(0.24 * S, 0.24 * S, 0.068 * S, 0.078 * S, 3, 2.6), matBadge));
        notifHousing.position.set(bx, by, bz);
        animGroup.add(notifHousing);

        const notifRim = makeMesh('chat_notif_rim', new THREE.TorusGeometry(0.118 * S, 0.012 * S, 8, 24), matMetal);
        notifRim.position.set(bx, by, bz + 0.010 * S);
        animGroup.add(notifRim);

        const matNotifDecal = makeCanvasDecal('mat_chat_notif_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.badge;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 156px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('3', w * 0.5, h * 0.53, w * 0.72);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.15,
            nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
        });
        mountSurfaceDecal('chat_notif_numeral', notifHousing, matNotifDecal, [0.18 * S, 0.18 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Structure Knob 2: Orbiting Telemetry Ring & Signal Pips
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bubbleY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringGroup = new THREE.Group();
        ringGroup.name = 'chat_orbit_tilt_group';
        ringGroup.rotation.set(0.38, 0, -0.22);
        ringPivot.add(ringGroup);

        const orbitRing = makeMesh('chat_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.017 * S, 8, 32), matMetal);
        orbitRing.userData.allowFloat = true;
        ringGroup.add(orbitRing);

        const nodeGeo = new THREE.SphereGeometry(L.rOrbitNode, 10, 8);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const node = makeMesh(`chat_orbit_node_${idx + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            node.userData.allowFloat = true;
            ringGroup.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bubbleY + halfH + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_chat_bubble_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}