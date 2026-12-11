// Asset: ui_bell_notification | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ui_bell_notification',
    name: '3D Bell Notification Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'notification_alert'],
    sceneTags: ['ui', 'icon', 'bell', 'notification', 'alert', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_saas', options: ['golden_saas', 'cobalt_pro', 'crimson_alert', 'mint_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasSoundWaves: { type: 'boolean', group: 'structure', default: true },
        badgeCount: { type: 'select', group: 'structure', default: '3', options: ['1', '3', '9+', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Alert Hero', values: { colorway: 'golden_saas', accentColor: '', bellFlare: 1.0, hasSoundWaves: true, badgeCount: '3', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Clean Bell', values: { colorway: 'mint_frost', accentColor: '', bellFlare: 0.85, hasSoundWaves: false, badgeCount: '1', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Urgent 9+ Broadcast', values: { colorway: 'crimson_alert', accentColor: '', bellFlare: 1.20, hasSoundWaves: true, badgeCount: '9+', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Glow Ping', values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', bellFlare: 1.05, hasSoundWaves: true, badgeCount: '3', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silent Mute Bell', values: { colorway: 'golden_saas', accentColor: '#FF9E2C', bellFlare: 0.95, hasSoundWaves: false, badgeCount: 'none', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_chat_bubble_3d', 'ui_mail_envelope_3d', 'ui_megaphone_alert', 'ui_settings_gear_3d'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_saas', 'cobalt_pro', 'crimson_alert', 'mint_frost'], 'golden_saas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.85, 1.20, 1.0);
    const hasSoundWaves = options.hasSoundWaves !== undefined ? Boolean(options.hasSoundWaves) : true;
    const badgeCount = pick(options.badgeCount, ['1', '3', '9+', 'none'], '3');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bellFlare, hasSoundWaves, badgeCount, nightMode, scale: S });

    const PALETTES = {
        golden_saas: { bell: '#E6B24C', trim: '#DCE4EC', plinth: '#252A34', badge: '#E63946', glow: '#FF9E2C' },
        cobalt_pro: { bell: '#2F6FD6', trim: '#DCE4EC', plinth: '#1E2430', badge: '#FF3B6B', glow: '#00E5FF' },
        crimson_alert: { bell: '#C93B4B', trim: '#E8D5B7', plinth: '#292226', badge: '#FF9E2C', glow: '#FF5252' },
        mint_frost: { bell: '#3B9C7A', trim: '#E8F6F2', plinth: '#232F34', badge: '#E63946', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_saas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bellFlare,
        plinthW: 0.72 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        riserZ: -0.17 * S,
        bellTopY: 0.90 * S,
        bellH: 0.46 * S,
        bellCenterY: 0.57 * S,
        rBellLip: 0.245 * bellFlare * S,
        rBellWaist: 0.195 * S,
        rClapper: 0.068 * S,
        rBadge: 0.125 * S,
        rOrbit: (0.34 + 0.06 * bellFlare) * S,
        armClearZ: -(0.245 * bellFlare + 0.11) * S,
        armTopY: 1.02 * S,
        bellTilt: hasSoundWaves ? 0.14 : 0.0
    });

    const matBell = makeMat('mat_bell_body', 'primary_surface', {
        color: pal.bell, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.90, hdrClearcoat: 0.70
    });
    const matTrim = makeMat('mat_bell_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_plinth_matte', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBadge = makeMat('mat_badge_shell', 'cloth_accent', {
        color: pal.badge, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.80
    });
    const matGlass = makeMat('mat_badge_glass', 'glass_clear', {
        color: '#EEF6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_alert_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_saas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bell_body) matByName.mat_bell_body.color.set(p.bell);
        if (matByName.mat_bell_trim) matByName.mat_bell_trim.color.set(p.trim);
        if (matByName.mat_plinth_matte) matByName.mat_plinth_matte.color.set(p.plinth);
        if (matByName.mat_badge_shell) matByName.mat_badge_shell.color.set(p.badge);
        if (matByName.mat_alert_glow) {
            matByName.mat_alert_glow.color.set(g);
            setDayEmissive(matByName.mat_alert_glow, g, 0.35);
            setNightEmissive(matByName.mat_alert_glow, g, 1.45);
        }
    });

    // --- 1. Plinth, Feet, Status Plaque & Rear Service Bay ---
    const plinth = markNamedPart(makeMesh('bell_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`bell_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTrim = makeMesh('bell_plinth_trim_ring', makeRoundedBox(L.plinthW * 0.86, 0.024 * S, L.plinthD * 0.84, 0.012 * S, 2, 2.6), matTrim);
    plinthTrim.position.set(0, L.plinthH + 0.010 * S, 0);
    animGroup.add(plinthTrim);

    const plaqueHousing = markNamedPart(makeMesh('bell_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.011 * S, 2, 2.6), matTrim));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const statusLabel = badgeCount === 'none' ? 'MUTED' : `ALERT  ${badgeCount}`;
    const matPlaque = makeCanvasDecal('mat_bell_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = badgeCount === 'none' ? '#7A828E' : pal.badge;
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(statusLabel, 108, h * 0.52, w - 140);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('bell_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVent = makeMesh('bell_rear_vent', makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.58, 0.036 * S, 0.018 * S, 0.020 * S, 0.006 * S), matTrim);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearVent);

    const portGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 10);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`bell_rear_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matPlinth);
        port.rotation.x = Math.PI * 0.5;
        port.position.set(sx * 0.11 * S, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // --- 2. Rear Pedestal Riser & Swan-Neck Suspension Arm ---
    const riserGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.028 * S],
        [0.072 * S, 0.055 * S],
        [0.058 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 20);
    const riserMesh = markNamedPart(makeMesh('bell_pedestal_riser', riserGeo, matTrim));
    riserMesh.position.set(0, L.plinthH + 0.006 * S, L.riserZ);
    animGroup.add(riserMesh);

    const riserCollar = makeMesh('bell_riser_collar', makeRoundedBox(0.16 * S, 0.032 * S, 0.16 * S, 0.012 * S, 2, 2.5), matPlinth);
    riserCollar.position.set(0, L.plinthH + 0.024 * S, L.riserZ);
    animGroup.add(riserCollar);

    const armPath = [
        [0, L.plinthH + 0.11 * S, L.riserZ],
        [0, L.plinthH + 0.24 * S, L.armClearZ * 0.85],
        [0, L.bellCenterY, L.armClearZ],
        [0, L.bellTopY + 0.04 * S, L.armClearZ * 0.72],
        [0, L.armTopY, -0.09 * S],
        [0, L.armTopY - 0.015 * S, 0],
        [0, L.bellTopY + 0.018 * S, 0]
    ];
    const armRadii = [0.042 * S, 0.038 * S, 0.034 * S, 0.032 * S, 0.030 * S, 0.028 * S, 0.026 * S];
    const armMesh = markNamedPart(makeMesh('bell_suspension_arm', makeTaperedTube(armPath, armRadii, 28, 12, {
        profile: 'strap', aspect: 0.65, widthHint: [1, 0, 0], capEnds: true
    }), matTrim));
    animGroup.add(armMesh);

    const knuckleMesh = makeMesh('bell_crown_knuckle', makeRoundedBox(0.088 * S, 0.062 * S, 0.088 * S, 0.020 * S, 2, 2.5), matTrim);
    knuckleMesh.position.set(0, L.bellTopY + 0.018 * S, 0);
    animGroup.add(knuckleMesh);

    // --- 3. Articulated Bell Pivot & Offset ---
    const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.bellTopY, 0], {
        role: 'bell_swing', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-28, 28] },
        idleMotion: { swayAmpDeg: hasSoundWaves ? 9 : 2, swayHz: hasSoundWaves ? 1.6 : 0.6 }
    }));
    const bellOffset = makeOffsetGroup(bellPivot, 'bell_rest_offset', { rot: [0, 0, L.bellTilt] });

    const crownLoopGeo = new THREE.TorusGeometry(0.046 * S, 0.015 * S, 10, 20);
    const crownLoop = makeMesh('bell_crown_loop', crownLoopGeo, matTrim);
    crownLoop.position.set(0, -0.028 * S, 0);
    bellOffset.add(crownLoop);
    crownLoopGeo.dispose();

    const crownCapGeo = makeLatheProfile([
        [0, -0.058 * S],
        [0.056 * S, -0.062 * S],
        [0.082 * S, -0.095 * S],
        [0.094 * S, -0.118 * S],
        [0, -0.118 * S]
    ], 24);
    const crownCap = makeMesh('bell_crown_cap', crownCapGeo, matTrim);
    bellOffset.add(crownCap);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rivet = makeMesh(`bell_crown_rivet_${i}`, rivetGeo, matBell);
        rivet.position.set(Math.cos(ang) * 0.086 * S, -0.102 * S, Math.sin(ang) * 0.086 * S);
        bellOffset.add(rivet);
    }
    rivetGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, -0.100 * S],
        [0.072 * S, -0.106 * S],
        [0.136 * S, -0.148 * S],
        [0.174 * S, -0.235 * S],
        [L.rBellWaist, -0.355 * S],
        [0.218 * L.bellFlare * S, -0.455 * S],
        [L.rBellLip, -0.525 * S],
        [L.rBellLip - 0.012 * S, -0.555 * S],
        [L.rBellLip - 0.036 * S, -0.550 * S],
        [L.rBellLip - 0.048 * S, -0.500 * S],
        [0.145 * S, -0.335 * S],
        [0, -0.220 * S]
    ], 32);
    const bellMesh = markNamedPart(makeMesh('bell_body_shell', bellGeo, matBell));
    bellOffset.add(bellMesh);

    const waistBandGeo = makeLatheProfile([
        [0, -0.335 * S],
        [L.rBellWaist + 0.011 * S, -0.335 * S],
        [L.rBellWaist + 0.016 * S, -0.355 * S],
        [L.rBellWaist + 0.011 * S, -0.375 * S],
        [0, -0.375 * S]
    ], 28);
    const waistBand = makeMesh('bell_waist_band', waistBandGeo, matTrim);
    bellOffset.add(waistBand);

    const lipRimGeo = new THREE.TorusGeometry(L.rBellLip - 0.014 * S, 0.019 * S, 10, 32);
    const lipRim = makeMesh('bell_lip_rim', lipRimGeo, matTrim);
    lipRim.rotation.x = Math.PI * 0.5;
    lipRim.position.set(0, -0.542 * S, 0);
    bellOffset.add(lipRim);
    lipRimGeo.dispose();

    const backRib = makeMesh('bell_back_rib', makeRoundedBox(0.038 * S, 0.24 * S, 0.034 * S, 0.012 * S, 2, 2.5), matTrim);
    backRib.position.set(0, -0.29 * S, -(L.rBellWaist + 0.002 * S));
    backRib.rotation.x = -0.14;
    bellOffset.add(backRib);

    // --- 4. Articulated Clapper Pendulum ---
    const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellOffset, [0, -0.26 * S, 0], {
        role: 'pendulum_clapper', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-24, 24] },
        idleMotion: { swayAmpDeg: hasSoundWaves ? 14 : 3, swayHz: hasSoundWaves ? 1.6 : 0.6 }
    }));
    const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_rest_offset', { rot: [0, 0, -L.bellTilt * 0.65] });

    const clapperStemGeo = makeLatheProfile([
        [0, 0.02 * S],
        [0.018 * S, 0.02 * S],
        [0.014 * S, -0.28 * S],
        [0, -0.28 * S]
    ], 12);
    clapperOffset.add(makeMesh('bell_clapper_stem', clapperStemGeo, matTrim));

    const clapperBallGeo = new THREE.SphereGeometry(L.rClapper, 18, 14);
    const clapperBall = markNamedPart(makeMesh('bell_clapper_ball', clapperBallGeo, matBell));
    clapperBall.position.set(0, -0.32 * S, 0);
    clapperOffset.add(clapperBall);
    clapperBallGeo.dispose();

    const clapperRingGeo = new THREE.TorusGeometry(L.rClapper * 0.88, 0.010 * S, 8, 20);
    const clapperRing = makeMesh('bell_clapper_ring', clapperRingGeo, matGlow, false);
    clapperRing.rotation.x = Math.PI * 0.5;
    clapperRing.position.set(0, -0.32 * S, 0);
    clapperOffset.add(clapperRing);
    clapperRingGeo.dispose();

    // --- 5. Notification Counter Badge (core_pivot) ---
    if (badgeCount !== 'none') {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.185 * L.bellFlare * S, L.bellTopY - 0.16 * S, 0.155 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.1 }
        }));

        const badgeHousing = markNamedPart(makeMesh('notif_badge_housing', makeRoundedBox(L.rBadge * 2, L.rBadge * 2, 0.072 * S, L.rBadge * 0.90, 3, 2.6), matBadge));
        badgeHousing.userData.allowFloat = true;
        corePivot.add(badgeHousing);

        const badgeRimGeo = new THREE.TorusGeometry(L.rBadge * 0.98, 0.016 * S, 10, 24);
        const badgeRim = makeMesh('notif_badge_rim', badgeRimGeo, matTrim);
        badgeRim.userData.allowFloat = true;
        corePivot.add(badgeRim);
        badgeRimGeo.dispose();

        const badgeLensGeo = new THREE.CylinderGeometry(L.rBadge * 0.88, L.rBadge * 0.88, 0.008 * S, 24);
        const badgeLens = makeMesh('notif_badge_lens', badgeLensGeo, matGlass, false);
        badgeLens.rotation.x = Math.PI * 0.5;
        badgeLens.position.set(0, 0, 0.043 * S);
        badgeLens.userData.allowFloat = true;
        corePivot.add(badgeLens);
        badgeLensGeo.dispose();

        const matBadgeDecal = makeCanvasDecal('mat_notif_badge_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.badge;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = badgeCount.length > 1 ? 'bold 118px sans-serif' : 'bold 144px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(badgeCount, w * 0.5, h * 0.53, w * 0.72);
        }, {
            size: 256, clipCircle: true,
            dayEmissive: pal.badge, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });

        const decalFront = mountSurfaceDecal('notif_badge_face_f', badgeHousing, matBadgeDecal, [L.rBadge * 1.65, L.rBadge * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
        });
        if (decalFront) decalFront.userData.allowFloat = true;

        const decalBack = mountSurfaceDecal('notif_badge_face_b', badgeHousing, matBadgeDecal, [L.rBadge * 1.65, L.rBadge * 1.65], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
        });
        if (decalBack) decalBack.userData.allowFloat = true;
    }

    // --- 6. 3D Sonic Wave Arcs & Orbit Ring (ring_1_pivot) ---
    if (hasSoundWaves) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bellCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        }));

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, 32);
        const orbitMesh = makeMesh('bell_orbit_ring', orbitGeo, matTrim);
        orbitMesh.rotation.set(0.38, 0, -0.22);
        orbitMesh.userData.allowFloat = true;
        ringPivot.add(orbitMesh);
        orbitGeo.dispose();

        const sparkGeo = new THREE.OctahedronGeometry(0.028 * S, 0);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (const tier of [0, 1]) {
                const rad = (L.rBellLip + 0.08 * S) + tier * 0.075 * S;
                const arcPts = [];
                const arcRads = [];
                const steps = 6;
                for (let k = 0; k <= steps; k++) {
                    const t = k / steps;
                    const ang = (-0.42 + t * 0.84) * Math.PI * 0.5;
                    arcPts.push([
                        sx * Math.cos(ang) * rad,
                        Math.sin(ang) * (0.14 + tier * 0.05) * S + 0.06 * S,
                        0.02 * S
                    ]);
                    const env = Math.sin(t * Math.PI);
                    arcRads.push((0.008 + 0.012 * env) * S);
                }
                const waveMesh = makeMesh(
                    `bell_wave_${sideTag}_${tier === 0 ? 'inner' : 'outer'}`,
                    makeTaperedTube(arcPts, arcRads, 14, 8, { profile: 'round', capEnds: true }),
                    matGlow,
                    false
                );
                waveMesh.userData.allowFloat = true;
                ringPivot.add(waveMesh);
            }

            const spark = makeMesh(`bell_spark_${sideTag}`, sparkGeo, matGlow, false);
            spark.position.set(sx * L.rOrbit * 0.96, sx * 0.10 * S, 0.12 * S);
            spark.userData.allowFloat = true;
            ringPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('label_anchor', animGroup, [0, L.armTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_bell_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bellOffset, { name: 'col_bell_body', type: 'capsule', parentNode: bellPivot, layer: 'prop' });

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