// Asset: ui_heart_like_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Spec: OpenPoly3D v1.0
// 3-layer beveled 3D Heart Like icon on a stepped telemetry plinth with orbiting ring & burst sparks.

export const meta = {
    id: 'ui_heart_like_icon',
    name: '3D Heart Like Icon Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'social_like_badge'],
    sceneTags: ['ui', 'icon', 'heart', 'like', 'social', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_pop', options: ['crimson_pop', 'coral_peach', 'rose_gold', 'neon_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        sparkCount: { type: 'integer', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Pop Like', values: { colorway: 'crimson_pop', accentColor: '', extrudeDepth: 0.22, hasOrbitRing: true, sparkCount: 4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Coral Badge', values: { colorway: 'coral_peach', accentColor: '', extrudeDepth: 0.16, hasOrbitRing: false, sparkCount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Rose Gold Award', values: { colorway: 'rose_gold', accentColor: '', extrudeDepth: 0.30, hasOrbitRing: true, sparkCount: 6, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Neon Berry', values: { colorway: 'neon_berry', accentColor: '#FF3B6B', extrudeDepth: 0.24, hasOrbitRing: true, sparkCount: 4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Rose Plaque', values: { colorway: 'rose_gold', accentColor: '#FF9E2C', extrudeDepth: 0.26, hasOrbitRing: false, sparkCount: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_thumbs_up_icon', 'ui_star_rating_badge', 'ui_bell_notification_icon', 'ui_share_arrow_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_pop', 'coral_peach', 'rose_gold', 'neon_berry'], 'crimson_pop');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const sparkCount = clampInt(options.sparkCount, 0, 6, 4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, sparkCount, nightMode, scale: S });

    const PALETTES = {
        crimson_pop: { frame: '#F7F3F5', heart: '#E62E5C', metal: '#D4A24C', plinth: '#252933', glow: '#FF4D79', pill: '#FF3B6B' },
        coral_peach: { frame: '#FFF6F0', heart: '#FF6B5B', metal: '#E0B48A', plinth: '#2C282B', glow: '#FF8A80', pill: '#FF6B5B' },
        rose_gold: { frame: '#F5ECE8', heart: '#C93B5B', metal: '#D89B8C', plinth: '#262124', glow: '#FF9E6D', pill: '#D89B8C' },
        neon_berry: { frame: '#2E3240', heart: '#D92662', metal: '#B8C4D0', plinth: '#1C2029', glow: '#FF3B6B', pill: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_pop;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.13 * S,
        plinthD: 0.56 * S,
        deckH: 0.042 * S,
        stemH: 0.20 * S,
        badgeW: 0.72 * S,
        badgeH: 0.70 * S,
        badgeD: extrudeDepth * S,
        cavityD: 0.055 * S,
        cavityRecess: 0.030 * S,
        rearVentD: 0.048 * S,
        rearVentRecess: 0.022 * S,
        heartDepth: 0.088 * S,
        heartScale: 0.235 * S,
        orbitRadius: 0.50 * S,
        sparkRadius: 0.54 * S
    });

    const plinthTopY = L.plinthH + L.deckH;
    const badgeY = plinthTopY + L.stemH - 0.02 * S + L.badgeH * 0.5;
    const smooth = roleProfile.smoothness || 2.55;

    const matFrame = makeMat('mat_ui_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matHeart = makeMat('mat_ui_heart', 'primary_surface', {
        color: pal.heart, roughness: 0.16, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.90
    });
    const matMetal = makeMat('mat_ui_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_ui_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGloss = makeMat('mat_ui_gloss', 'glass_clear', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matPill = makeMat('mat_ui_pill', 'cloth_accent', {
        color: pal.pill, roughness: 0.32, metalness: 0.06
    });
    const matGlow = makeMat('mat_ui_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_pop;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ui_frame) matByName.mat_ui_frame.color.set(p.frame);
        if (matByName.mat_ui_heart) matByName.mat_ui_heart.color.set(p.heart);
        if (matByName.mat_ui_metal) matByName.mat_ui_metal.color.set(p.metal);
        if (matByName.mat_ui_plinth) matByName.mat_ui_plinth.color.set(p.plinth);
        if (matByName.mat_ui_pill) matByName.mat_ui_pill.color.set(p.pill);
        if (matByName.mat_ui_glow) {
            matByName.mat_ui_glow.color.set(g);
            setDayEmissive(matByName.mat_ui_glow, g, 0.35);
            setNightEmissive(matByName.mat_ui_glow, g, 1.55);
        }
    });

    // Stepped Plinth Base + Feet + Front Counter Plaque + Rear Port
    const plinthBase = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, smooth),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'showcase_plinth_deck',
        makeRoundedBox(L.plinthW - 0.07 * S, L.deckH, L.plinthD - 0.07 * S, 0.014 * S, 2, smooth),
        matMetal
    ));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, smooth),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_heart_like_counter_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Mini heart icon on left
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(82, 114);
        ctx2d.bezierCurveTo(38, 86, 36, 44, 62, 44);
        ctx2d.bezierCurveTo(74, 44, 82, 54, 82, 62);
        ctx2d.bezierCurveTo(82, 54, 90, 44, 102, 44);
        ctx2d.bezierCurveTo(128, 44, 126, 86, 82, 114);
        ctx2d.fill();
        // Counter text
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('99.9K LIKES', 148, h * 0.52, w - 176);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPort = makeMesh(
        'showcase_plinth_rear_port',
        makeRecessedPanel(0.24 * S, 0.064 * S, 0.036 * S, 0.018 * S, 0.016 * S, 0.005 * S, { face: '-z' }),
        matMetal
    );
    rearPort.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearPort);

    // Sculpted Stem + Collars + Twin Cradle Arms
    const stemPts = [
        [0, 0],
        [0.095 * S, 0],
        [0.092 * S, 0.025 * S],
        [0.062 * S, L.stemH * 0.45],
        [0.056 * S, L.stemH * 0.80],
        [0.082 * S, L.stemH],
        [0, L.stemH]
    ];
    const stem = markNamedPart(makeMesh('showcase_stem', makeLatheProfile(stemPts, 20), matMetal));
    stem.position.set(0, plinthTopY - 0.012 * S, 0);
    animGroup.add(stem);

    const collarGeo = makeRoundedBox(0.22 * S, 0.034 * S, 0.22 * S, 0.012 * S, 2, smooth);
    const stemCollarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matFrame);
    stemCollarBot.position.set(0, plinthTopY + 0.008 * S, 0);
    const stemCollarTop = makeMesh('showcase_stem_collar_top', collarGeo, matFrame);
    stemCollarTop.position.set(0, plinthTopY + L.stemH - 0.026 * S, 0);
    animGroup.add(stemCollarBot, stemCollarTop);
    collarGeo.dispose();

    const cradleGeo = makeRoundedBox(0.044 * S, 0.14 * S, 0.072 * S, 0.012 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        const cradle = makeMesh(`showcase_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal);
        cradle.position.set(sx * 0.14 * S, plinthTopY + L.stemH - 0.01 * S, 0);
        cradle.rotation.z = -sx * 0.32;
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // 3-Layer Sandwich Badge Housing (Outer Frame + Front Cavity + Rear Vent & Louvres)
    const badgeOuter = markNamedPart(makeMesh(
        'showcase_badge_frame',
        makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.11 * S, 3, smooth),
        matFrame
    ));
    badgeOuter.position.set(0, badgeY, 0);
    animGroup.add(badgeOuter);

    // Front recessed shadow cavity (back plane strictly proud of badgeOuter +Z by >= 6mm)
    const badgeRecess = markNamedPart(makeMesh(
        'showcase_badge_cavity',
        makeRecessedPanel(L.badgeW * 0.80, L.badgeH * 0.80, L.cavityD, 0.042 * S, L.cavityRecess, 0.009 * S, { face: '+z' }),
        matPlinth
    ));
    const cavityCenterZ = L.badgeD * 0.5 + 0.0085 * S;
    badgeRecess.position.set(0, badgeY, cavityCenterZ);
    animGroup.add(badgeRecess);

    // Rear recessed vent + boss + cooling louvres for back_34 richness
    const rearVent = makeMesh(
        'showcase_rear_vent',
        makeRecessedPanel(L.badgeW * 0.62, L.badgeH * 0.46, L.rearVentD, 0.032 * S, L.rearVentRecess, 0.007 * S, { face: '-z' }),
        matPlinth
    );
    rearVent.position.set(0, badgeY, -L.badgeD * 0.5 - 0.008 * S);
    animGroup.add(rearVent);

    const rearBoss = makeMesh(
        'showcase_rear_boss',
        makeRoundedBox(0.16 * S, 0.16 * S, 0.034 * S, 0.025 * S, 2, smooth),
        matMetal
    );
    rearBoss.position.set(0, badgeY + 0.04 * S, -L.badgeD * 0.5 - 0.012 * S);
    animGroup.add(rearBoss);

    const louvreGeo = makeRoundedBox(L.badgeW * 0.42, 0.022 * S, 0.026 * S, 0.006 * S, 2, smooth);
    for (let i = 0; i < 2; i++) {
        const louvre = makeMesh(`showcase_rear_louvre_${i + 1}`, louvreGeo, matMetal);
        louvre.position.set(0, badgeY - (0.075 + i * 0.048) * S, -L.badgeD * 0.5 - 0.010 * S);
        animGroup.add(louvre);
    }
    louvreGeo.dispose();

    // Top Cap & Localized Accent LED Bar (top_down polish)
    const topCap = makeMesh(
        'showcase_top_cap',
        makeRoundedBox(L.badgeW * 0.46, 0.038 * S, L.badgeD * 0.58, 0.012 * S, 2, smooth),
        matMetal
    );
    topCap.position.set(0, badgeY + L.badgeH * 0.5 + 0.008 * S, 0);
    animGroup.add(topCap);

    const topLed = makeMesh(
        'showcase_top_led_bar',
        makeRoundedBox(L.badgeW * 0.28, 0.018 * S, 0.026 * S, 0.006 * S, 2, smooth),
        matGlow,
        false
    );
    topLed.position.set(0, badgeY + L.badgeH * 0.5 + 0.024 * S, 0);
    animGroup.add(topLed);

    // Side Accent Fins + Front Corner Studs
    const studGeo = new THREE.SphereGeometry(0.019 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`showcase_badge_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.badgeW * 0.42), badgeY + sy * (L.badgeH * 0.42), L.badgeD * 0.5 + 0.006 * S);
            animGroup.add(stud);
        }
        const sideFin = makeMesh(
            `showcase_side_fin_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.038 * S, L.badgeH * 0.44, 0.056 * S, 0.012 * S, 2, smooth),
            matMetal
        );
        sideFin.position.set(sx * (L.badgeW * 0.5 + 0.012 * S), badgeY, 0);
        animGroup.add(sideFin);
    }
    studGeo.dispose();

    // Asymmetric Macro Focal Accent: "+1" Social Notification Pill on Upper-Right Corner
    const plusPill = markNamedPart(makeMesh(
        'showcase_plus_pill',
        makeRoundedBox(0.21 * S, 0.115 * S, 0.068 * S, 0.038 * S, 2, smooth),
        matPill
    ));
    plusPill.position.set(L.badgeW * 0.39, badgeY + L.badgeH * 0.40, L.badgeD * 0.5 + 0.016 * S);
    plusPill.rotation.z = -0.14;
    animGroup.add(plusPill);

    const matPlusDecal = makeCanvasDecal('mat_heart_plus_one_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('+1', w * 0.5, h * 0.54, w * 0.82);
    }, {
        width: 256, height: 128,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plus_pill_face', plusPill, matPlusDecal, [0.15 * S, 0.075 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Sculpted Hero 3D Heart Assembly under core_pivot (Parametric Heart Curve)
    const buildHeartPoints = (scaleVal, steps = 32) => {
        const pts = [];
        for (let i = 0; i < steps; i++) {
            const t = (i / steps) * Math.PI * 2;
            const s = Math.sin(t);
            const x = -(16 * s * s * s) / 16.0;
            const y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2.5) / 16.0;
            pts.push([x * scaleVal, y * scaleVal]);
        }
        return pts;
    };

    const heartAnchorZ = cavityCenterZ + L.cavityD * 0.5 - L.cavityRecess + L.heartDepth * 0.44;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, badgeY, heartAnchorZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
    }));

    const heartPrimaryGeo = makeBeveledExtrude(buildHeartPoints(L.heartScale, 32), L.heartDepth, 0.032 * S, {
        axis: 'z', bevelSegments: 4, smoothBevel: true, bevelHighlight: 0.08
    });
    const heartPrimary = markNamedPart(makeMesh('heart_primary_body', heartPrimaryGeo, matHeart));
    corePivot.add(heartPrimary);

    const heartRimGeo = makeBeveledExtrude(buildHeartPoints(L.heartScale * 1.07, 32), L.heartDepth * 0.42, 0.014 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    });
    const heartRim = makeMesh('heart_rim_bezel', heartRimGeo, matMetal);
    heartRim.position.set(0, 0, -L.heartDepth * 0.14);
    corePivot.add(heartRim);

    const heartCoreGeo = makeBeveledExtrude(buildHeartPoints(L.heartScale * 0.42, 24), L.heartDepth * 1.18, 0.014 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true
    });
    const heartCore = makeMesh('heart_inner_core', heartCoreGeo, matGlow, false);
    heartCore.position.set(0, -0.01 * S, 0.012 * S);
    corePivot.add(heartCore);

    const heartGloss = makeMesh(
        'heart_gloss_drop',
        makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.65, scaleY: 1.35, scaleZ: 0.45, seed: 7 }),
        matGloss,
        false
    );
    heartGloss.position.set(-L.heartScale * 0.46, L.heartScale * 0.34, L.heartDepth * 0.5 + 0.022 * S);
    heartGloss.rotation.z = 0.38;
    corePivot.add(heartGloss);

    // Optional Orbiting Ring (zeroed pivot + tilted offset group)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, badgeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTilt = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.44, 0, 0.24] });
        const ringGeo = new THREE.TorusGeometry(L.orbitRadius, 0.020 * S, 8, 28);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.userData.allowFloat = true;
        ringTilt.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI + 0.4;
            const bead = makeMesh(`showcase_orbit_bead_${i + 1}`, beadGeo, matGlow, false);
            bead.position.set(Math.cos(ang) * L.orbitRadius, Math.sin(ang) * L.orbitRadius, 0);
            bead.userData.allowFloat = true;
            ringTilt.add(bead);
        }
        beadGeo.dispose();
    }

    // Optional Floating Faceted Burst Sparks
    if (sparkCount > 0) {
        const sparkPivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, badgeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 1.1 }
        }));
        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
        for (let i = 0; i < sparkCount; i++) {
            const ang = (i / sparkCount) * Math.PI * 2 + 0.52;
            const yOff = ((i % 2 === 0) ? 1 : -1) * 0.16 * S;
            const spark = makeMesh(`showcase_spark_${i + 1}`, sparkGeo, matGlow, false);
            spark.position.set(Math.cos(ang) * L.sparkRadius, yOff, Math.sin(ang) * L.sparkRadius * 0.55);
            spark.scale.set(0.75, 1.35, 0.75);
            spark.userData.allowFloat = true;
            sparkPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, badgeY + L.badgeH * 0.5 + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_heart_showcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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