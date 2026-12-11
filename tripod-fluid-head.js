// Asset: tripod_fluid_head | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Cinema Tripod Fluid Head — 2-axis pan/tilt damped cinema head with sliding dovetail plate & rosette pan bar
// Hierarchy: anim_root -> pan_base_pivot [Y] -> tilt_cradle_pivot [X] -> tilt_preview_offset -> plate_slide_pivot [Z] & pan_arm_pivot [X]

export const meta = {
    id: 'tripod_fluid_head',
    name: 'Cinema Tripod Fluid Head',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'pan_tilt_mechanism', 'camera_mount'],
    sceneTags: ['tripod', 'fluid_head', 'cinema', 'camera_rig', 'studio', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cinema_obsidian', options: ['cinema_obsidian', 'titanium_pro', 'broadcast_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasDualPanBar: { type: 'boolean', group: 'structure', default: false },
        tiltAngleDeg: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cinema Head', values: { colorway: 'cinema_obsidian', accentColor: '', plateLength: 1.0, hasDualPanBar: false, tiltAngleDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Head', values: { colorway: 'titanium_pro', accentColor: '', plateLength: 0.85, hasDualPanBar: false, tiltAngleDeg: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dual-Bar Studio Rig', values: { colorway: 'titanium_pro', accentColor: '', plateLength: 1.20, hasDualPanBar: true, tiltAngleDeg: -15, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Set Telemetry', values: { colorway: 'cinema_obsidian', accentColor: '#00E5FF', plateLength: 1.05, hasDualPanBar: true, tiltAngleDeg: 15, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broadcast Crimson Tilt', values: { colorway: 'broadcast_crimson', accentColor: '#FF9E2C', plateLength: 1.15, hasDualPanBar: true, tiltAngleDeg: -30, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['cinema_matte_box', 'carbon_tripod_legs', 'studio_field_monitor', 'wireless_follow_focus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cinema_obsidian', 'titanium_pro', 'broadcast_crimson'], 'cinema_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateLength = clamp(options.plateLength, 0.85, 1.20, 1.0);
    const hasDualPanBar = options.hasDualPanBar !== undefined ? Boolean(options.hasDualPanBar) : false;
    const tiltAngleDeg = clamp(options.tiltAngleDeg, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plateLength, hasDualPanBar, tiltAngleDeg, nightMode, scale: S });

    const PALETTES = {
        cinema_obsidian: { body: '#2B303A', metal: '#B8C4D0', accent: '#C93B4B', rubber: '#1F232A', knurl: '#383E48', plinth: '#232832', glow: '#3FB950' },
        titanium_pro: { body: '#6D7784', metal: '#D4DCE4', accent: '#D4A24C', rubber: '#22262E', knurl: '#434B56', plinth: '#282E38', glow: '#00E5FF' },
        broadcast_crimson: { body: '#313640', metal: '#C6D0DA', accent: '#D63E4A', rubber: '#1E2128', knurl: '#42383D', plinth: '#24262E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cinema_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness,
        plinthH: 0.13 * S,
        rPlinth: 0.36 * S,
        bowlH: 0.12 * S,
        rBowl: 0.19 * S,
        panBaseY: 0.235 * S,
        panBaseH: 0.145 * S,
        rPanBase: 0.185 * S,
        yokeW: 0.34 * S,
        yokeH: 0.30 * S,
        yokeD: 0.31 * S,
        cheekThick: 0.068 * S,
        tiltAxisY: 0.365 * S,
        rDrum: 0.132 * S,
        drumSpan: 0.25 * S,
        rDial: 0.088 * S,
        rKnob: 0.072 * S,
        rRosette: 0.068 * S,
        saddleW: 0.25 * S,
        saddleH: 0.072 * S,
        saddleD: 0.29 * S,
        plateW: 0.19 * S,
        plateH: 0.044 * S,
        plateLen: 0.44 * plateLength * S,
        plateStroke: 0.075 * S,
        rBubble: 0.036 * S,
        rTube: 0.020 * S,
        rGrip: 0.034 * S,
        tiltRad: (tiltAngleDeg * Math.PI) / 180
    });

    const matBody = makeMat('mat_head_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.82, hdrClearcoat: 0.22
    });
    const matMetal = makeMat('mat_head_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_head_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_head_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matKnurl = makeMat('mat_head_knurl', 'metal_hardware', {
        color: pal.knurl, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.74, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_head_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCarbon = makeMat('mat_head_carbon', 'primary_surface', {
        color: '#2A2F38', roughness: 0.36, metalness: 0.28, hdrClearcoat: 0.45, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_head_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_head_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_head_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11151D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FLUID-PRO 100', 34, h * 0.38, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('360° PAN · ±75° TILT · 18KG', 34, h * 0.72, w - 68);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matDialScale = makeCanvasDecal('mat_head_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx2d.fillStyle = '#191D26';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4DCE4';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.strokeStyle = i === 0 ? pal.accent : '#C8D2DC';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.62, cy + Math.sin(ang) * r * 0.62);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRAG', cx, cy - 16, r * 1.1);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('0-10', cx, cy + 32, r * 1.0);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });

    const matOled = makeCanvasDecal('mat_head_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0C1118';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CB: 07  PAN: 04', 24, h * 0.35, w - 48);
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText(`TILT: ${tiltAngleDeg >= 0 ? '+' : ''}${tiltAngleDeg}°`, 24, h * 0.72, w - 48);
    }, {
        width: 512, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuler = makeCanvasDecal('mat_head_ruler_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 5;
        for (let i = 0; i <= 20; i++) {
            const y = 24 + (i / 20) * (h - 48);
            const len = i % 5 === 0 ? w * 0.42 : w * 0.24;
            ctx2d.beginPath();
            ctx2d.moveTo(14, y);
            ctx2d.lineTo(14 + len, y);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w - 14, y);
            ctx2d.lineTo(w - 14 - len, y);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(w * 0.38, h * 0.48, w * 0.24, 10);
    }, { width: 128, height: 512, transparent: false, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cinema_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_head_body) matByName.mat_head_body.color.set(p.body);
        if (matByName.mat_head_metal) matByName.mat_head_metal.color.set(p.metal);
        if (matByName.mat_head_accent) matByName.mat_head_accent.color.set(p.accent);
        if (matByName.mat_head_knurl) matByName.mat_head_knurl.color.set(p.knurl);
        if (matByName.mat_head_plinth) matByName.mat_head_plinth.color.set(p.plinth);
        if (matByName.mat_head_glow) {
            matByName.mat_head_glow.color.set(g);
            setDayEmissive(matByName.mat_head_glow, g, 0.30);
            setNightEmissive(matByName.mat_head_glow, g, 1.55);
        }
    });

    // ---- 1. Studio Plinth, Spec Plaque & 100mm Bowl Receiver (Static Base) ----
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, 0.018 * S],
        [L.rPlinth, L.plinthH * 0.68], [L.rPlinth * 0.92, L.plinthH], [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('head_showcase_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRingGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.88, 0], [L.rPlinth * 0.88, 0.018 * S], [L.rPlinth * 0.82, 0.024 * S], [0, 0.024 * S]
    ], 24);
    const plinthRing = makeMesh('head_plinth_trim_ring', plinthRingGeo, matMetal);
    plinthRing.position.set(0, L.plinthH - 0.006 * S, 0);
    animGroup.add(plinthRing);
    plinthRingGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, L.smooth);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const foot = makeMesh(`head_plinth_pad_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.82, 0.012 * S, Math.sin(ang) * L.rPlinth * 0.82);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'head_plaque_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.092 * S, 0.044 * S, 0.010 * S, 2, L.smooth)),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.012 * S, [0, -0.006 * S, 0], animGroup);
    mountSurfaceDecal('head_plaque_face', plaqueHousing, matPlaque, [0.258 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bowlGeo = makeLatheProfile([
        [0, 0], [L.rBowl * 1.12, 0], [L.rBowl * 1.12, 0.028 * S],
        [L.rBowl * 0.92, 0.045 * S], [L.rBowl * 0.86, L.bowlH * 0.72],
        [L.rBowl * 0.98, L.bowlH], [0, L.bowlH]
    ], 20);
    const bowlMesh = markNamedPart(makeMesh('head_bowl_collar', bowlGeo, matBody));
    bowlMesh.position.set(0, L.plinthH - 0.008 * S, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.010 * S, 0.020 * S], [0, 0.020 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const bolt = makeMesh(`head_bowl_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * L.rBowl * 1.02, L.plinthH + 0.014 * S, Math.sin(ang) * L.rBowl * 1.02);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 2. 360° Panning Base & Yoke Chassis (pan_base_pivot [Y]) ----
    const panPivot = markNamedPart(mountPivotAtLocal('pan_base_pivot', animGroup, [0, L.panBaseY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const panRingGeo = makeLatheProfile([
        [0, 0], [L.rPanBase * 0.94, 0], [L.rPanBase, 0.016 * S],
        [L.rPanBase, 0.056 * S], [L.rPanBase * 0.94, 0.068 * S],
        [L.rPanBase * 1.03, 0.080 * S], [L.rPanBase * 1.03, L.panBaseH * 0.88],
        [L.rPanBase * 0.95, L.panBaseH], [0, L.panBaseH]
    ], 24);
    const panRingMesh = markNamedPart(makeMesh('pan_degree_ring', panRingGeo, matBody));
    panPivot.add(panRingMesh);
    panRingGeo.dispose();

    const panAccentGeo = makeLatheProfile([
        [0, 0], [L.rPanBase * 1.015, 0], [L.rPanBase * 1.015, 0.016 * S], [0, 0.016 * S]
    ], 24);
    const panAccentRing = makeMesh('pan_index_accent_ring', panAccentGeo, matAccent);
    panAccentRing.position.set(0, 0.052 * S, 0);
    panPivot.add(panAccentRing);
    panAccentGeo.dispose();

    const ribGeo = makeRoundedBox(0.022 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, L.smooth);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rib = makeMesh(`pan_drag_rib_${i + 1}`, ribGeo, matKnurl);
        rib.position.set(Math.cos(ang) * (L.rPanBase * 1.01), 0.108 * S, Math.sin(ang) * (L.rPanBase * 1.01));
        rib.rotation.y = -ang;
        panPivot.add(rib);
    }
    ribGeo.dispose();

    // Pan lock lever on rear-left (+X, -Z)
    const lockBossGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.044 * S], [0, 0.044 * S]], 10);
    const lockBoss = makeMesh('pan_lock_boss', lockBossGeo, matMetal);
    lockBoss.rotation.z = -Math.PI * 0.5;
    lockBoss.position.set(L.rPanBase * 0.90, 0.058 * S, -0.055 * S);
    const lockPaddle = makeMesh('pan_lock_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.088 * S, 0.008 * S, 2, L.smooth)), matAccent);
    lockPaddle.position.set(L.rPanBase * 1.12, 0.058 * S, -0.085 * S);
    panPivot.add(lockBoss, lockPaddle);
    lockBossGeo.dispose();

    // Illuminated spirit bubble level on rear pan deck (-Z)
    const bubbleBezelGeo = makeLatheProfile([
        [0, 0], [L.rBubble * 1.18, 0], [L.rBubble * 1.18, 0.030 * S],
        [L.rBubble * 0.96, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const bubbleBezel = markNamedPart(makeMesh('pan_bubble_housing', bubbleBezelGeo, matMetal));
    bubbleBezel.position.set(-0.085 * S, L.panBaseH - 0.008 * S, -L.rPanBase * 0.88);
    const bubbleCore = makeMesh('pan_bubble_vial', new THREE.SphereGeometry(L.rBubble * 0.78, 12, 8), matGlow, false);
    bubbleCore.scale.set(1, 0.42, 1);
    bubbleCore.position.set(-0.085 * S, L.panBaseH + 0.024 * S, -L.rPanBase * 0.88);
    const bubbleDome = makeMesh('pan_bubble_lens', new THREE.SphereGeometry(L.rBubble * 0.92, 12, 8), matGlass, false);
    bubbleDome.scale.set(1, 0.55, 1);
    bubbleDome.position.set(-0.085 * S, L.panBaseH + 0.028 * S, -L.rPanBase * 0.88);
    panPivot.add(bubbleBezel, bubbleCore, bubbleDome);
    bubbleBezelGeo.dispose();

    // Main lower fluid-head yoke chassis & twin U-shaped trunnion cheeks
    const yokeBase = markNamedPart(makeMesh(
        'pan_yoke_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, 0.13 * S, L.yokeD, 0.022 * S, 3, L.smooth)),
        matBody
    ));
    yokeBase.position.set(0, L.panBaseH + 0.052 * S, 0);
    panPivot.add(yokeBase);

    const cheekPts = [
        [-L.yokeD * 0.46, 0],
        [L.yokeD * 0.46, 0],
        [L.yokeD * 0.36, L.yokeH],
        [-L.yokeD * 0.36, L.yokeH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
        axis: 'x', cornerRadius: 0.036 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const cheekOffsetX = L.yokeW * 0.5 - L.cheekThick * 0.5 - 0.004 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`pan_yoke_cheek_${tag}`, cheekGeo, matBody));
        cheek.position.set(sgn * cheekOffsetX, L.panBaseH + 0.085 * S, 0);
        panPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Rear counterbalance tension dial (-Z face for back_34 richness)
    const cbDialGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.90, 0], [L.rDial, 0.018 * S],
        [L.rDial, 0.068 * S], [L.rDial * 0.90, 0.082 * S], [0, 0.082 * S]
    ], 20);
    const cbDial = markNamedPart(makeMesh('rear_counterbalance_dial', cbDialGeo, matKnurl));
    cbDial.rotation.x = -Math.PI * 0.5;
    cbDial.position.set(0.055 * S, L.panBaseH + 0.095 * S, -L.yokeD * 0.5 + 0.012 * S);
    panPivot.add(cbDial);
    cbDialGeo.dispose();

    mountSurfaceDecal('rear_counterbalance_scale', cbDial, matDialScale, [L.rDial * 1.56, L.rDial * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: panPivot
    });

    // Rear OLED digital telemetry module (-Z)
    const oledBezel = markNamedPart(makeMesh(
        'rear_oled_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.058 * S, 0.032 * S, 0.008 * S, 2, L.smooth)),
        matMetal
    ));
    oledBezel.position.set(-0.072 * S, L.panBaseH + 0.092 * S, -L.yokeD * 0.5 - 0.006 * S);
    panPivot.add(oledBezel);
    mountSurfaceDecal('rear_oled_screen', oledBezel, matOled, [0.118 * S, 0.042 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: panPivot
    });

    // Front recessed mechanical branding bay (+Z)
    const frontBay = makeMesh(
        'pan_front_recess_bay',
        makeRecessedPanel(L.yokeW * 0.62, 0.085 * S, 0.034 * S, 0.018 * S, 0.018 * S, 0.005 * S),
        matMetal
    );
    frontBay.position.set(0, L.panBaseH + 0.056 * S, L.yokeD * 0.5 - 0.004 * S);
    panPivot.add(frontBay);

    // ---- 3. Tilt Cradle & Fluid Drum Assembly (tilt_cradle_pivot [X]) ----
    const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_cradle_pivot', panPivot, [0, L.tiltAxisY, 0], {
        role: 'tilt_cradle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 90] }
    }));
    const tiltOffset = makeOffsetGroup(tiltPivot, 'tilt_preview_offset', { rot: [L.tiltRad, 0, 0] });

    const drumGeo = makeLatheProfile([
        [0, -L.drumSpan * 0.5], [L.rDrum * 0.90, -L.drumSpan * 0.5],
        [L.rDrum, -L.drumSpan * 0.44], [L.rDrum, L.drumSpan * 0.44],
        [L.rDrum * 0.90, L.drumSpan * 0.5], [0, L.drumSpan * 0.5]
    ], 24);
    const drumMesh = markNamedPart(makeMesh('tilt_drum_core', drumGeo, matMetal));
    drumMesh.rotation.z = -Math.PI * 0.5;
    tiltOffset.add(drumMesh);
    drumGeo.dispose();

    // Left-side (+X) stepped tilt-drag dial with circular scale decal
    const tiltDialGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.92, 0], [L.rKnob, 0.014 * S],
        [L.rKnob, 0.058 * S], [L.rKnob * 0.88, 0.072 * S], [0, 0.072 * S]
    ], 20);
    const tiltDialL = markNamedPart(makeMesh('tilt_drag_knob_l', tiltDialGeo, matKnurl));
    tiltDialL.rotation.z = -Math.PI * 0.5;
    tiltDialL.position.set(L.yokeW * 0.5 - 0.012 * S, 0, 0);
    tiltOffset.add(tiltDialL);
    mountSurfaceDecal('tilt_drag_scale_l', tiltDialL, matDialScale, [L.rKnob * 1.56, L.rKnob * 1.56], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tiltOffset
    });

    // Right-side (-X) tilt-lock brake knob + accent ring
    const tiltLockR = markNamedPart(makeMesh('tilt_lock_knob_r', tiltDialGeo, matBody));
    tiltLockR.rotation.z = Math.PI * 0.5;
    tiltLockR.position.set(-L.yokeW * 0.5 + 0.012 * S, 0, 0);
    const lockAccentGeo = makeLatheProfile([[0, 0], [L.rKnob * 1.03, 0], [L.rKnob * 1.03, 0.016 * S], [0, 0.016 * S]], 20);
    const tiltLockRing = makeMesh('tilt_lock_accent_r', lockAccentGeo, matAccent);
    tiltLockRing.rotation.z = Math.PI * 0.5;
    tiltLockRing.position.set(-L.yokeW * 0.5 - 0.022 * S, 0, 0);
    tiltOffset.add(tiltLockR, tiltLockRing);
    tiltDialGeo.dispose();
    lockAccentGeo.dispose();

    // Upper tilt saddle & dovetail receiver channel
    const saddleY = L.rDrum + L.saddleH * 0.36;
    const saddleBase = markNamedPart(makeMesh(
        'tilt_cradle_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW, L.saddleH, L.saddleD, 0.014 * S, 2, L.smooth)),
        matBody
    ));
    saddleBase.position.set(0, saddleY, 0);
    const saddleChannel = makeMesh(
        'tilt_dovetail_channel',
        makeRecessedPanel(L.saddleW * 0.86, 0.032 * S, L.saddleD * 0.94, 0.022 * S, 0.022 * S, 0.004 * S, { upAxis: '+y' }),
        matMetal
    );
    saddleChannel.position.set(0, saddleY + L.saddleH * 0.5 - 0.006 * S, 0);
    tiltOffset.add(saddleBase, saddleChannel);

    // Quick-release clamp lever & red safety release button on left (+X) of saddle
    const clampLever = markNamedPart(makeMesh(
        'cradle_clamp_lever',
        bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.034 * S, 0.11 * S, 0.009 * S, 2, L.smooth)),
        matAccent
    ));
    clampLever.position.set(L.saddleW * 0.5 + 0.012 * S, saddleY + 0.008 * S, 0.035 * S);
    const safetyBtnGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.028 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const safetyBtn = makeMesh('cradle_safety_button', safetyBtnGeo, matAccent);
    safetyBtn.rotation.z = -Math.PI * 0.5;
    safetyBtn.position.set(L.saddleW * 0.5 - 0.004 * S, saddleY + 0.010 * S, -0.075 * S);
    tiltOffset.add(clampLever, safetyBtn);
    safetyBtnGeo.dispose();

    // ---- 4. Quick-Release Sliding Camera Plate (plate_slide_pivot [Z, prismatic_slide]) ----
    const plateY = saddleY + L.saddleH * 0.5 + L.plateH * 0.42;
    const platePivot = markNamedPart(mountPivotAtLocal('plate_slide_pivot', tiltOffset, [0, plateY, 0], {
        role: 'plate_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.plateStroke, L.plateStroke] }, defaultOpenRatio: 0.5
    }));

    const dovetailPts = [
        [-L.plateW * 0.42, -L.plateH * 0.5],
        [L.plateW * 0.42, -L.plateH * 0.5],
        [L.plateW * 0.50, 0],
        [L.plateW * 0.50, L.plateH * 0.5],
        [-L.plateW * 0.50, L.plateH * 0.5],
        [-L.plateW * 0.50, 0]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dovetailPts, L.plateLen, 0.006 * S, {
        axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const plateMesh = markNamedPart(makeMesh('qr_plate_body', plateGeo, matBody));
    platePivot.add(plateMesh);
    plateGeo.dispose();

    const stripGeo = makeRoundedBox(0.036 * S, 0.012 * S, L.plateLen * 0.88, 0.004 * S, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`qr_rubber_grip_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matRubber);
        strip.position.set(sgn * (L.plateW * 0.34), L.plateH * 0.5 + 0.003 * S, 0);
        platePivot.add(strip);
    }
    stripGeo.dispose();

    mountSurfaceDecal('qr_scale_decal', plateMesh, matRuler, [L.plateW * 0.36, L.plateLen * 0.86], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: platePivot
    });

    const studGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S],
        [0.011 * S, 0.018 * S], [0.011 * S, 0.044 * S], [0.008 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const studFront = markNamedPart(makeMesh('qr_camera_screw_1', studGeo, matMetal));
    studFront.position.set(0, L.plateH * 0.5 - 0.004 * S, L.plateLen * 0.22);
    const studRear = makeMesh('qr_camera_screw_2', studGeo, matMetal);
    studRear.position.set(0, L.plateH * 0.5 - 0.004 * S, -L.plateLen * 0.16);
    platePivot.add(studFront, studRear);
    studGeo.dispose();

    // ---- 5. Toothed ARRI Rosette & Telescopic Pan Handle(s) (pan_arm_pivot [X]) ----
    const rosettePts = makeCogPoints(18, L.rRosette, L.rRosette * 0.85, 0.52);
    const rosetteGeo = makeBeveledExtrude(rosettePts, 0.022 * S, 0.003 * S, {
        axis: 'x', bevelSegments: 1
    });
    const thumbGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.036 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const collarLockGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.48, 0], [L.rTube * 1.48, 0.052 * S], [L.rTube * 1.25, 0.060 * S], [0, 0.060 * S]
    ], 14);

    const armSides = hasDualPanBar ? [-1, 1] : [-1];
    for (const sgn of armSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rosX = sgn * (L.saddleW * 0.5 + 0.006 * S);
        const rosY = saddleY - 0.012 * S;
        const rosZ = -L.saddleD * 0.28;

        const rosette = markNamedPart(makeMesh(`tilt_rosette_${tag}`, rosetteGeo, matMetal));
        rosette.position.set(rosX, rosY, rosZ);
        tiltOffset.add(rosette);

        const armPivotName = sgn < 0 ? 'pan_arm_pivot' : 'pan_arm_l_pivot';
        const armPivot = markNamedPart(mountPivotAtLocal(armPivotName, tiltOffset, [rosX + sgn * 0.018 * S, rosY, rosZ], {
            role: 'pan_handle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-60, 60] }
        }));

        const clampKnuckle = makeMesh(
            `pan_arm_clamp_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.082 * S, 0.012 * S, 2, L.smooth)),
            matBody
        );
        clampKnuckle.position.set(sgn * 0.016 * S, 0, -0.012 * S);
        const thumbScrew = makeMesh(`pan_arm_thumbscrew_${tag}`, thumbGeo, matAccent);
        thumbScrew.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        thumbScrew.position.set(sgn * 0.036 * S, 0, 0);
        armPivot.add(clampKnuckle, thumbScrew);

        const barPts = [
            [sgn * 0.028 * S, 0, -0.025 * S],
            [sgn * 0.068 * S, -0.028 * S, -0.18 * S],
            [sgn * 0.105 * S, -0.075 * S, -0.36 * S],
            [sgn * 0.118 * S, -0.115 * S, -0.52 * S]
        ];
        const barGeo = makeTaperedTube(barPts, [L.rTube, L.rTube * 0.96, L.rTube * 0.92, L.rTube * 0.90], 18, 10);
        const barMesh = markNamedPart(makeMesh(`pan_arm_tube_${tag}`, barGeo, matCarbon));
        armPivot.add(barMesh);
        barGeo.dispose();

        const lockCollar = makeMesh(`pan_arm_lock_collar_${tag}`, collarLockGeo, matMetal);
        lockCollar.position.set(sgn * 0.088 * S, -0.052 * S, -0.275 * S);
        lockCollar.rotation.set(Math.PI * 0.5 - 0.24, -sgn * 0.18, 0);
        armPivot.add(lockCollar);

        const gripPts = [
            [sgn * 0.114 * S, -0.106 * S, -0.485 * S],
            [sgn * 0.125 * S, -0.132 * S, -0.60 * S],
            [sgn * 0.132 * S, -0.152 * S, -0.72 * S]
        ];
        const gripGeo = makeTaperedTube(gripPts, [L.rGrip * 0.88, L.rGrip * 1.05, L.rGrip * 0.96], 14, 12);
        const gripMesh = markNamedPart(makeMesh(`pan_arm_grip_${tag}`, gripGeo, matRubber));
        const endCap = makeMesh(`pan_arm_cap_${tag}`, new THREE.SphereGeometry(L.rGrip * 0.94, 10, 8), matAccent);
        endCap.position.set(sgn * 0.133 * S, -0.154 * S, -0.724 * S);
        armPivot.add(gripMesh, endCap);
        gripGeo.dispose();
    }
    rosetteGeo.dispose();
    thumbGeo.dispose();
    collarLockGeo.dispose();

    // ---- 6. Sockets & Analytical Physics Colliders ----
    addSocket('label_anchor', animGroup, [0, L.panBaseY + L.tiltAxisY + L.rDrum + L.saddleH + L.plateH + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('top_stack', platePivot, [0, L.plateH * 0.5 + 0.010 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([plinthMesh, bowlMesh, panRingMesh, yokeBase], {
        name: 'col_head_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([drumMesh, saddleBase, plateMesh], {
        name: 'col_head_cradle', type: 'box', parentNode: tiltOffset, layer: 'equipment'
    });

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