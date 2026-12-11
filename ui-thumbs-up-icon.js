// Asset: ui_thumbs_up_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Vinyl Chibi 3D Thumbs Up Icon

export const meta = {
    id: 'ui_thumbs_up_icon',
    name: '3D Thumbs Up Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'thumbs_up', 'like', 'approval', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vinyl_gold', options: ['vinyl_gold', 'saas_cobalt', 'coral_pop', 'mint_glass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasSparkleStars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vinyl Gold Like', values: { colorway: 'vinyl_gold', accentColor: '', handPlumpness: 1.0, hasOrbitRing: true, hasSparkleStars: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Mint Icon', values: { colorway: 'mint_glass', accentColor: '', handPlumpness: 0.85, hasOrbitRing: false, hasSparkleStars: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand SaaS Cobalt', values: { colorway: 'saas_cobalt', accentColor: '', handPlumpness: 1.15, hasOrbitRing: true, hasSparkleStars: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Neon Night Like', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', handPlumpness: 1.05, hasOrbitRing: true, hasSparkleStars: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Pop Trophy', values: { colorway: 'coral_pop', accentColor: '#FF9E2C', handPlumpness: 1.1, hasOrbitRing: false, hasSparkleStars: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_heart_like_icon', 'ui_star_rating_badge', 'ui_notification_bell', 'ui_verified_shield_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vinyl_gold', 'saas_cobalt', 'coral_pop', 'mint_glass'], 'vinyl_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handPlumpness = clamp(options.handPlumpness, 0.85, 1.2, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasSparkleStars = options.hasSparkleStars !== undefined ? Boolean(options.hasSparkleStars) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handPlumpness, hasOrbitRing, hasSparkleStars, nightMode, scale: S });

    const PALETTES = {
        vinyl_gold: { skin: '#F7C948', cuff: '#2F6FD6', metal: '#DCE4EC', plinth: '#252A34', nail: '#FFF6E5', glow: '#FF9E2C' },
        saas_cobalt: { skin: '#4A8CF5', cuff: '#EEF4FA', metal: '#D4A24C', plinth: '#1E2430', nail: '#E8F3FF', glow: '#00E5FF' },
        coral_pop: { skin: '#FF7D6B', cuff: '#3B3054', metal: '#F2C97D', plinth: '#26222E', nail: '#FFF0EA', glow: '#FF3B6B' },
        mint_glass: { skin: '#58C996', cuff: '#25394A', metal: '#D8E6E2', plinth: '#222D33', nail: '#ECFFF7', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vinyl_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const P = handPlumpness;
    const L = strictLayout({
        S,
        P,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        stemH: 0.17 * S,
        cuffW: 0.16 * S,
        cuffH: 0.34 * S * P,
        cuffD: 0.25 * S * P,
        palmW: 0.33 * S * P,
        palmH: 0.33 * S * P,
        palmD: 0.22 * S * P,
        palmX: 0.04 * S,
        cuffX: -0.23 * S,
        handY: 0.15 * S + 0.15 * S + 0.165 * S * P,
        rThumbBase: 0.066 * S * P,
        rThumbMid: 0.058 * S * P,
        rThumbTip: 0.050 * S * P,
        rRing: 0.50 * S,
        rGem: 0.052 * S,
        rBead: 0.025 * S
    });

    const matSkin = makeMat('mat_thumb_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matCuff = makeMat('mat_thumb_cuff', 'cloth_accent', {
        color: pal.cuff, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_thumb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_thumb_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matNail = makeMat('mat_thumb_nail', 'primary_surface', {
        color: pal.nail, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.85
    });
    const matGlow = makeMat('mat_thumb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vinyl_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thumb_skin) matByName.mat_thumb_skin.color.set(p.skin);
        if (matByName.mat_thumb_cuff) matByName.mat_thumb_cuff.color.set(p.cuff);
        if (matByName.mat_thumb_metal) matByName.mat_thumb_metal.color.set(p.metal);
        if (matByName.mat_thumb_plinth) matByName.mat_thumb_plinth.color.set(p.plinth);
        if (matByName.mat_thumb_nail) matByName.mat_thumb_nail.color.set(p.nail);
        if (matByName.mat_thumb_glow) {
            matByName.mat_thumb_glow.color.set(g);
            setDayEmissive(matByName.mat_thumb_glow, g, 0.35);
            setNightEmissive(matByName.mat_thumb_glow, g, 1.45);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'thumbs_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.040 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'thumbs_plinth_deck',
        makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.80, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    plinthDeck.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`thumbs_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rearVent = makeMesh(
        'thumbs_plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.56, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S),
        matMetal
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.010 * S);
    animGroup.add(rearVent);

    const plaqueBezel = markNamedPart(makeMesh(
        'thumbs_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_thumbs_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#121824';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('+1', 62, h * 0.52, 48);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LIKED', 112, h * 0.44, w - 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(112, h * 0.68, w * 0.48, 12);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });
    mountSurfaceDecal('thumbs_plaque_face', plaqueBezel, matPlaque, [0.28 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.088 * S, 0.025 * S],
        [0.064 * S, 0.055 * S],
        [0.058 * S, L.stemH - 0.04 * S],
        [0.078 * S, L.stemH],
        [0, L.stemH]
    ], 18);
    const stemMesh = markNamedPart(makeMesh('thumbs_pedestal_stem', stemGeo, matMetal));
    stemMesh.position.set(0, L.plinthH + 0.006 * S, 0);
    animGroup.add(stemMesh);

    const collarBot = makeMesh('thumbs_stem_collar_bot', makeRoundedBox(0.22 * S, 0.032 * S, 0.22 * S, 0.012 * S, 2, roleProfile.smoothness), matPlinth);
    collarBot.position.set(0, L.plinthH + 0.022 * S, 0);
    const collarTop = makeMesh('thumbs_stem_collar_top', makeRoundedBox(0.18 * S, 0.030 * S, 0.18 * S, 0.010 * S, 2, roleProfile.smoothness), matCuff);
    collarTop.position.set(0, L.plinthH + L.stemH - 0.005 * S, 0);
    animGroup.add(collarBot, collarTop);

    const cuffBody = markNamedPart(makeMesh(
        'thumbs_sleeve_cuff',
        makeRoundedBox(L.cuffW, L.cuffH, L.cuffD, 0.038 * S * P, 3, 2.55),
        matCuff
    ));
    cuffBody.position.set(L.cuffX, L.handY - 0.01 * S, 0);
    animGroup.add(cuffBody);

    const cuffTrim = makeMesh(
        'thumbs_cuff_trim_ring',
        makeRoundedBox(0.038 * S, L.cuffH + 0.022 * S, L.cuffD + 0.022 * S, 0.014 * S, 2, 2.5),
        matMetal
    );
    cuffTrim.position.set(L.cuffX + L.cuffW * 0.42, L.handY - 0.01 * S, 0);
    animGroup.add(cuffTrim);

    const cuffLed = makeMesh(
        'thumbs_cuff_led_bar',
        makeRoundedBox(0.018 * S, L.cuffH * 0.46, 0.016 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    );
    cuffLed.position.set(L.cuffX + 0.015 * S, L.handY - 0.01 * S, L.cuffD * 0.5 + 0.002 * S);
    animGroup.add(cuffLed);

    const btnGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0],
        [0.032 * S, 0.010 * S],
        [0.024 * S, 0.020 * S],
        [0, 0.022 * S]
    ], 14);
    const bezelGeo = makeLatheProfile([
        [0, 0],
        [0.038 * S, 0],
        [0.038 * S, 0.012 * S],
        [0.030 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 14);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const bezel = makeMesh(`thumbs_cuff_bezel_${tag}`, bezelGeo, matMetal);
        bezel.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bezel.position.set(L.cuffX - 0.022 * S, L.handY - 0.075 * S, sz * (L.cuffD * 0.5 - 0.004 * S));
        const btn = makeMesh(`thumbs_cuff_button_${tag}`, btnGeo, matNail);
        btn.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        btn.position.set(L.cuffX - 0.022 * S, L.handY - 0.075 * S, sz * (L.cuffD * 0.5 + 0.002 * S));
        animGroup.add(bezel, btn);
    }
    btnGeo.dispose();
    bezelGeo.dispose();

    const wristBridge = makeMesh(
        'thumbs_wrist_bridge',
        makeRoundedBox(0.16 * S, L.palmH * 0.78, L.palmD * 0.84, 0.052 * S * P, 3, 2.5),
        matSkin
    );
    wristBridge.position.set(L.cuffX + L.cuffW * 0.5 + 0.045 * S, L.handY - 0.005 * S, 0);
    animGroup.add(wristBridge);

    const palmCore = markNamedPart(makeMesh(
        'thumbs_palm_core',
        makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.082 * S * P, 3, 2.6),
        matSkin
    ));
    palmCore.position.set(L.palmX, L.handY, 0);
    animGroup.add(palmCore);

    const thenarPad = makeMesh(
        'thumbs_thenar_pad',
        makeSmoothBlob(0.105 * S * P, { wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 1.18, scaleY: 1.04, scaleZ: 0.82, seed: 11 }),
        matSkin
    );
    thenarPad.position.set(L.palmX - 0.055 * S, L.handY + 0.045 * S, L.palmD * 0.28);
    animGroup.add(thenarPad);

    const backArch = makeMesh(
        'thumbs_hand_back_arch',
        makeRoundedBox(L.palmW * 0.82, L.palmH * 0.84, 0.085 * S * P, 0.036 * S * P, 2, 2.5),
        matSkin
    );
    backArch.position.set(L.palmX - 0.01 * S, L.handY, -L.palmD * 0.34);
    animGroup.add(backArch);

    const fingerSpecs = [
        { tag: 'index', dy: 0.118 * S * P, reach: 0.042 * S, r: 0.046 * S * P },
        { tag: 'middle', dy: 0.038 * S * P, reach: 0.054 * S, r: 0.048 * S * P },
        { tag: 'ring', dy: -0.042 * S * P, reach: 0.044 * S, r: 0.045 * S * P },
        { tag: 'pinky', dy: -0.114 * S * P, reach: 0.026 * S, r: 0.040 * S * P }
    ];
    const knuckleGeo = new THREE.SphereGeometry(0.034 * S * P, 10, 8);
    for (const f of fingerSpecs) {
        const fy = L.handY + f.dy;
        const xRight = L.palmX + L.palmW * 0.44 + f.reach;
        const fPts = [
            [L.palmX + 0.04 * S, fy, -L.palmD * 0.22],
            [xRight, fy, -0.015 * S],
            [xRight - 0.008 * S, fy, L.palmD * 0.32],
            [L.palmX + 0.045 * S, fy, L.palmD * 0.36]
        ];
        const fGeo = makeTaperedTube(fPts, [f.r * 0.96, f.r * 1.04, f.r, f.r * 0.88], 16, 12, { capEnds: true });
        const fMesh = markNamedPart(makeMesh(`thumbs_finger_${f.tag}`, fGeo, matSkin));
        animGroup.add(fMesh);

        const knuckle = makeMesh(`thumbs_knuckle_${f.tag}`, knuckleGeo, matSkin);
        knuckle.position.set(xRight - 0.032 * S, fy, -L.palmD * 0.34);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    const thumbPts = [
        [L.palmX - 0.052 * S, L.handY + 0.04 * S, 0.018 * S],
        [L.palmX - 0.025 * S, L.handY + 0.185 * S * P, 0.026 * S],
        [L.palmX - 0.012 * S, L.handY + 0.305 * S * P, 0.012 * S],
        [L.palmX - 0.038 * S, L.handY + 0.405 * S * P, -0.008 * S]
    ];
    const thumbGeo = makeTaperedTube(
        thumbPts,
        [L.rThumbBase, L.rThumbBase * 0.94, L.rThumbMid, L.rThumbTip],
        18,
        14,
        { capEnds: true }
    );
    const thumbMesh = markNamedPart(makeMesh('thumbs_hero_thumb', thumbGeo, matSkin));
    animGroup.add(thumbMesh);

    const thumbCollar = makeMesh(
        'thumbs_base_collar',
        makeRoundedBox(0.145 * S * P, 0.058 * S * P, 0.135 * S * P, 0.024 * S * P, 2, 2.5),
        matSkin
    );
    thumbCollar.position.set(L.palmX - 0.035 * S, L.handY + 0.145 * S * P, 0.018 * S);
    animGroup.add(thumbCollar);

    const thumbNail = markNamedPart(makeMesh(
        'thumbs_nail_plate',
        makeRoundedBox(0.022 * S * P, 0.064 * S * P, 0.056 * S * P, 0.010 * S * P, 2, 2.6),
        matNail
    ));
    thumbNail.position.set(L.palmX - 0.072 * S * P, L.handY + 0.382 * S * P, -0.004 * S);
    thumbNail.rotation.set(0.08, 0, 0.24);
    animGroup.add(thumbNail);

    const coreY = L.handY + 0.54 * S * P;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.palmX - 0.025 * S, coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'thumbs_approval_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    if (hasSparkleStars) {
        const starPts = [
            [0, 0.055 * S], [0.016 * S, 0.016 * S], [0.055 * S, 0], [0.016 * S, -0.016 * S],
            [0, -0.055 * S], [-0.016 * S, -0.016 * S], [-0.055 * S, 0], [-0.016 * S, 0.016 * S]
        ];
        const starGeo = makeBeveledExtrude(starPts, 0.018 * S, 0.005 * S, { bevelSegments: 2 });
        const starOffsets = [
            { tag: 'l', pos: [-0.21 * S, -0.04 * S, 0.06 * S], rot: [0, 0.35, 0.2], sc: 1.0 },
            { tag: 'r', pos: [0.22 * S, -0.07 * S, 0.05 * S], rot: [0, -0.35, -0.18], sc: 0.85 },
            { tag: 'b', pos: [0.02 * S, -0.02 * S, -0.19 * S], rot: [0, Math.PI, 0.12], sc: 0.78 }
        ];
        for (const st of starOffsets) {
            const starMesh = makeMesh(`thumbs_sparkle_star_${st.tag}`, starGeo, matMetal);
            starMesh.position.set(st.pos[0], st.pos[1], st.pos[2]);
            starMesh.rotation.set(st.rot[0], st.rot[1], st.rot[2]);
            starMesh.scale.setScalar(st.sc);
            starMesh.userData.allowFloat = true;
            corePivot.add(starMesh);
        }
        starGeo.dispose();
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.handY + 0.06 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTilt = new THREE.Group();
        ringTilt.name = 'thumbs_orbit_tilt';
        ringTilt.rotation.set(0.42, 0, -0.24);
        ringPivot.add(ringTilt);

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.016 * S, 10, 32);
        const ringMesh = makeMesh('thumbs_orbit_ring', ringGeo, matMetal);
        ringMesh.userData.allowFloat = true;
        ringTilt.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const bead = makeMesh(`thumbs_orbit_bead_${idx + 1}`, beadGeo, matGlow, false);
            bead.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            bead.userData.allowFloat = true;
            ringTilt.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, coreY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_thumbs_up_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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