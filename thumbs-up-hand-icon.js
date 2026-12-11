// Asset: thumbs_up_hand_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi 3D thumbs-up hand showcase on a matte pedestal with plaque decal & orbital halo.
// Rig: handheld_showcase (core_pivot + optional ring_1_pivot) | Pivot: bottom-center (auto-bottom).

export const meta = {
    id: 'thumbs_up_hand_icon',
    name: 'Thumbs Up Hand Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'thumbs_up', 'hand', 'like', 'social', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'social_cobalt', options: ['social_cobalt', 'golden_like', 'mint_approve'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Social Cobalt Like', values: { colorway: 'social_cobalt', accentColor: '', handThickness: 1.0, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Mint Approve', values: { colorway: 'mint_approve', accentColor: '', handThickness: 0.85, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Golden Award', values: { colorway: 'golden_like', accentColor: '', handThickness: 1.2, hasOrbitRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Neon Approval', values: { colorway: 'social_cobalt', accentColor: '#00E5FF', handThickness: 1.05, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Gold Desk Icon', values: { colorway: 'golden_like', accentColor: '#FF9E2C', handThickness: 1.1, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heart_like_icon', 'star_rating_badge', 'notification_bell_icon', 'verified_check_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['social_cobalt', 'golden_like', 'mint_approve'], 'social_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handThickness = clamp(options.handThickness, 0.85, 1.2, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handThickness, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        social_cobalt: { skin: '#F6C8A8', nail: '#FFE3D0', cuff: '#2F6FD6', metal: '#B8C4D0', plinth: '#252A34', glass: '#8FD3F4', glow: '#00E5FF' },
        golden_like: { skin: '#EAB448', nail: '#FFF0C2', cuff: '#2B303B', metal: '#D4A24C', plinth: '#2B2420', glass: '#FFE0A3', glow: '#FF9E2C' },
        mint_approve: { skin: '#F7D1B5', nail: '#FFE9D8', cuff: '#3B8C5A', metal: '#C4D0DC', plinth: '#243038', glass: '#A8F0D8', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.social_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        T: handThickness,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        stemH: 0.20 * S,
        handCenterY: (0.14 + 0.39) * S,
        palmW: 0.36 * S,
        palmH: 0.38 * S,
        palmD: 0.22 * S * handThickness,
        cuffX: -0.31 * S,
        cuffW: 0.17 * S,
        cuffH: 0.34 * S,
        cuffD: 0.24 * S * handThickness,
        rOrbit: 0.46 * S
    });

    const matSkin = makeMat('mat_hand_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45, aoMode: 'warm'
    });
    const matNail = makeMat('mat_hand_nail', 'organic_skin', {
        color: pal.nail, roughness: 0.16, metalness: 0.06, hdrClearcoat: 0.85, aoMode: 'warm'
    });
    const matCuff = makeMat('mat_hand_cuff', 'primary_surface', {
        color: pal.cuff, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_hand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_hand_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_hand_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_hand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.social_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hand_skin) matByName.mat_hand_skin.color.set(p.skin);
        if (matByName.mat_hand_nail) matByName.mat_hand_nail.color.set(p.nail);
        if (matByName.mat_hand_cuff) matByName.mat_hand_cuff.color.set(p.cuff);
        if (matByName.mat_hand_metal) matByName.mat_hand_metal.color.set(p.metal);
        if (matByName.mat_hand_plinth) matByName.mat_hand_plinth.color.set(p.plinth);
        if (matByName.mat_hand_glass) matByName.mat_hand_glass.color.set(p.glass);
        if (matByName.mat_hand_glow) {
            matByName.mat_hand_glow.color.set(g);
            setDayEmissive(matByName.mat_hand_glow, g, 0.35);
            setNightEmissive(matByName.mat_hand_glow, g, 1.55);
        }
    });

    // 1. Matte Rubber Pedestal, Stepped Trim, Feet, Front Plaque & Rear Vent
    const plinth = markNamedPart(makeMesh(
        'thumbs_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTier = makeMesh(
        'thumbs_plinth_tier',
        makeRoundedBox(L.plinthW - 0.08 * S, 0.036 * S, L.plinthD - 0.08 * S, 0.022 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthTier.position.set(0, L.plinthH + 0.008 * S, 0);
    const plinthGlowRim = makeMesh(
        'thumbs_plinth_glow_ring',
        makeRoundedBox(L.plinthW - 0.14 * S, 0.018 * S, L.plinthD - 0.14 * S, 0.012 * S, 2, 2.5),
        matGlow,
        false
    );
    plinthGlowRim.position.set(0, L.plinthH + 0.028 * S, 0);
    animGroup.add(plinthTier, plinthGlowRim);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`thumbs_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'thumbs_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_thumbs_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(66, h * 0.5, 32, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#11161F';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('+1', 66, h * 0.5 + 2, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('APPROVED', 122, h * 0.40, 340);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(122, h * 0.64, 240, 14);
        ctx2d.fillStyle = '#334155';
        ctx2d.fillRect(368, h * 0.64, 96, 14);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('thumbs_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVent = makeMesh(
        'thumbs_plinth_rear_vent',
        makeRecessedPanel(0.34 * S, 0.076 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S),
        matPlinth
    );
    rearVent.rotation.y = Math.PI;
    mountOnBounds(rearVent, plinth, '-z', 0.012 * S, [0, 0, 0], animGroup);

    // 2. Sculpted Pedestal Stem, Frosted Glass Collar & Cradle Saddle
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0],
        [0.084 * S, 0.03 * S],
        [0.062 * S, 0.11 * S],
        [0.078 * S, 0.19 * S],
        [0.088 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 18);
    const stem = markNamedPart(makeMesh('thumbs_stem', stemGeo, matMetal));
    stem.position.set(0, L.plinthH + 0.018 * S, 0);
    animGroup.add(stem);

    const collarBot = makeMesh(
        'thumbs_stem_collar_bot',
        makeRoundedBox(0.22 * S, 0.030 * S, 0.22 * S, 0.012 * S, 2, roleProfile.smoothness),
        matCuff
    );
    collarBot.position.set(0, L.plinthH + 0.044 * S, 0);
    const collarTop = makeMesh(
        'thumbs_stem_collar_top',
        makeRoundedBox(0.19 * S, 0.028 * S, 0.19 * S, 0.010 * S, 2, roleProfile.smoothness),
        matCuff
    );
    collarTop.position.set(0, L.plinthH + 0.205 * S, 0);
    const glassHalo = makeMesh('thumbs_glass_halo', new THREE.TorusGeometry(0.135 * S, 0.018 * S, 10, 24), matGlass, false);
    glassHalo.rotation.x = Math.PI * 0.5;
    glassHalo.position.set(0, L.plinthH + 0.125 * S, 0);
    const cradleSaddle = makeMesh(
        'thumbs_cradle_saddle',
        makeRoundedBox(0.28 * S, 0.060 * S, 0.16 * S * L.T, 0.024 * S, 2, roleProfile.smoothness),
        matMetal
    );
    cradleSaddle.position.set(-0.01 * S, L.handCenterY - 0.185 * S, 0);
    animGroup.add(collarBot, collarTop, glassHalo, cradleSaddle);

    // 3. Hero Thumbs-Up Hand: Palm, Dorsal Contour, Wrist & Sleeve Cuff
    const palm = markNamedPart(makeMesh(
        'thumbs_palm',
        makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.085 * S, 3, 2.45),
        matSkin
    ));
    palm.position.set(0.01 * S, L.handCenterY, 0);

    const palmCushion = makeMesh(
        'thumbs_palm_cushion',
        makeSmoothBlob(0.105 * S, { wSeg: 14, hSeg: 12, amp: 0.015, scaleX: 1.15, scaleY: 1.25, scaleZ: 0.65 * L.T, seed: 11 }),
        matSkin
    );
    palmCushion.position.set(-0.03 * S, L.handCenterY - 0.02 * S, 0.068 * S * L.T);

    const dorsalContour = makeMesh(
        'thumbs_dorsal_contour',
        makeRoundedBox(0.26 * S, 0.29 * S, 0.065 * S * L.T, 0.028 * S, 3, 2.4),
        matSkin
    );
    dorsalContour.position.set(0.005 * S, L.handCenterY, -0.088 * S * L.T);

    const wrist = makeMesh(
        'thumbs_wrist',
        makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S * L.T, 0.065 * S, 3, 2.4),
        matSkin
    );
    wrist.position.set(-0.18 * S, L.handCenterY - 0.02 * S, 0);
    animGroup.add(palm, palmCushion, dorsalContour, wrist);

    const cuffBody = markNamedPart(makeMesh(
        'thumbs_cuff_body',
        makeRoundedBox(L.cuffW, L.cuffH, L.cuffD, 0.042 * S, 3, 2.55),
        matCuff
    ));
    cuffBody.position.set(L.cuffX, L.handCenterY - 0.02 * S, 0);

    const cuffCollar = makeMesh(
        'thumbs_cuff_collar',
        makeRoundedBox(0.036 * S, L.cuffH + 0.018 * S, L.cuffD + 0.018 * S, 0.014 * S, 2, 2.55),
        matMetal
    );
    cuffCollar.position.set(L.cuffX + L.cuffW * 0.44, L.handCenterY - 0.02 * S, 0);

    const cuffGlowBand = makeMesh(
        'thumbs_cuff_glow_band',
        makeRoundedBox(0.020 * S, L.cuffH + 0.010 * S, L.cuffD + 0.010 * S, 0.008 * S, 2, 2.5),
        matGlow,
        false
    );
    cuffGlowBand.position.set(L.cuffX + 0.015 * S, L.handCenterY - 0.02 * S, 0);

    const cuffEndRecess = makeMesh(
        'thumbs_cuff_end_recess',
        makeRecessedPanel(0.038 * S, L.cuffH * 0.68, L.cuffD * 0.68, 0.020 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' }),
        matPlinth
    );
    cuffEndRecess.position.set(L.cuffX - L.cuffW * 0.5 + 0.010 * S, L.handCenterY - 0.02 * S, 0);
    animGroup.add(cuffBody, cuffCollar, cuffGlowBand, cuffEndRecess);

    const btnGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.034 * S, 0.012 * S],
        [0.024 * S, 0.022 * S],
        [0, 0.024 * S]
    ], 14);
    const pipGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    for (const sz of [-1, 1]) {
        const btn = makeMesh(`thumbs_cuff_btn_${sz > 0 ? 'f' : 'b'}`, btnGeo, matMetal);
        btn.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        btn.position.set(L.cuffX - 0.022 * S, L.handCenterY - 0.075 * S, sz * (L.cuffD * 0.5 - 0.004 * S));
        const pip = makeMesh(`thumbs_cuff_pip_${sz > 0 ? 'f' : 'b'}`, pipGeo, matGlow, false);
        pip.position.set(L.cuffX - 0.022 * S, L.handCenterY - 0.075 * S, sz * (L.cuffD * 0.5 + 0.018 * S));
        animGroup.add(btn, pip);
    }
    btnGeo.dispose();
    pipGeo.dispose();

    // 4. Four Stacked Curled Fingers + Outer Knuckle Cushions
    const fingerSpecs = [
        { key: 'index', dy: 0.132 * S, rFinger: 0.052 * S, reachX: 0.242 * S, curlX: 0.125 * S },
        { key: 'middle', dy: 0.038 * S, rFinger: 0.054 * S, reachX: 0.256 * S, curlX: 0.132 * S },
        { key: 'ring', dy: -0.054 * S, rFinger: 0.050 * S, reachX: 0.240 * S, curlX: 0.122 * S },
        { key: 'pinky', dy: -0.136 * S, rFinger: 0.044 * S, reachX: 0.214 * S, curlX: 0.108 * S }
    ];
    const knuckleGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    for (let i = 0; i < fingerSpecs.length; i++) {
        const f = fingerSpecs[i];
        const fy = L.handCenterY + f.dy;
        const pts = [
            [0.055 * S, fy, -0.050 * S * L.T],
            [f.reachX * 0.78, fy, -0.025 * S * L.T],
            [f.reachX, fy, 0.032 * S * L.T],
            [f.curlX + 0.04 * S, fy, 0.095 * S * L.T],
            [f.curlX - 0.035 * S, fy, 0.078 * S * L.T]
        ];
        const radii = [f.rFinger * 0.96, f.rFinger * 1.04, f.rFinger * 1.02, f.rFinger * 0.96, f.rFinger * 0.88];
        const fingerMesh = markNamedPart(makeMesh(
            `thumbs_finger_${f.key}`,
            makeTaperedTube(pts, radii, 14, 12, { capEnds: true }),
            matSkin
        ));
        const knuckle = makeMesh(`thumbs_knuckle_${i + 1}`, knuckleGeo, matSkin);
        knuckle.position.set(f.reachX - 0.018 * S, fy, -0.008 * S * L.T);
        knuckle.scale.set(0.85, 0.92, 0.95 * L.T);
        animGroup.add(fingerMesh, knuckle);
    }
    knuckleGeo.dispose();

    // 5. Hero Raised Thumb, Muscular Thenar Pad & Glossy Thumbnail
    const thenarPad = makeMesh(
        'thumbs_thenar_pad',
        makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.016, scaleX: 1.02, scaleY: 1.24, scaleZ: 0.88 * L.T, seed: 23 }),
        matSkin
    );
    thenarPad.position.set(-0.065 * S, L.handCenterY + 0.105 * S, 0.028 * S * L.T);

    const thumbPts = [
        [-0.062 * S, L.handCenterY + 0.075 * S, 0.012 * S * L.T],
        [-0.030 * S, L.handCenterY + 0.215 * S, 0.024 * S * L.T],
        [0.010 * S, L.handCenterY + 0.355 * S, 0.014 * S * L.T],
        [0.048 * S, L.handCenterY + 0.455 * S, -0.004 * S * L.T]
    ];
    const thumbShaft = markNamedPart(makeMesh(
        'thumbs_thumb_shaft',
        makeTaperedTube(thumbPts, [0.080 * S, 0.070 * S, 0.064 * S, 0.058 * S], 16, 14, { capEnds: true }),
        matSkin
    ));

    const thumbNail = makeMesh(
        'thumbs_thumb_nail',
        makeRoundedBox(0.022 * S, 0.068 * S, 0.052 * S, 0.009 * S, 2, 2.5),
        matNail
    );
    thumbNail.position.set(-0.002 * S, L.handCenterY + 0.435 * S, -0.006 * S * L.T);
    thumbNail.rotation.set(0.08, 0.16, -0.34);
    animGroup.add(thenarPad, thumbShaft, thumbNail);

    // 6. Floating Approval Energy Core Gem (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.24 * S, L.handCenterY + 0.34 * S, 0.03 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('thumbs_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    const coreRing = makeMesh('thumbs_core_ring', new THREE.TorusGeometry(0.102 * S, 0.010 * S, 8, 22), matMetal, false);
    coreRing.rotation.set(0.65, 0, 0.35);
    coreRing.userData.allowFloat = true;
    corePivot.add(coreGem, coreRing);

    // 7. Optional Orbiting Halo Ring & Accent Beads (ring_1_pivot)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.handCenterY + 0.08 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
        }));
        const ringTiltOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.42, 0, -0.26] });
        const orbitRing = makeMesh('thumbs_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 10, 32), matMetal, false);
        orbitRing.userData.allowFloat = true;
        ringTiltOffset.add(orbitRing);

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
        for (const sx of [-1, 1]) {
            const orb = makeMesh(`thumbs_orbit_node_${sx > 0 ? '1' : '2'}`, orbGeo, matGlow, false);
            orb.position.set(sx * L.rOrbit, 0, 0);
            orb.userData.allowFloat = true;
            ringTiltOffset.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.handCenterY + 0.62 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_showcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}