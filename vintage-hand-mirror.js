// Asset: vintage_hand_mirror | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted oval boutique hand mirror in a velvet-lined vanity cradle stand with ornate crown filigree and vanity halo bulbs.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'vintage_hand_mirror',
    name: 'Vintage Hand Mirror',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'vanity_mirror', 'handheld_prop'],
    sceneTags: ['mirror', 'hand_mirror', 'vanity', 'vintage', 'boutique', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'rose_pearl', 'walnut_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mirrorWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.42, max: 0.62, step: 0.04 },
        hasCrownFiligree: { type: 'boolean', group: 'structure', default: true },
        hasHaloTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Brass Vanity Mirror',
            values: { colorway: 'royal_brass', accentColor: '', mirrorWidth: 0.50, hasCrownFiligree: true, hasHaloTrim: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Walnut Mirror',
            values: { colorway: 'walnut_studio', accentColor: '', mirrorWidth: 0.42, hasCrownFiligree: false, hasHaloTrim: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Rose Pearl Mirror',
            values: { colorway: 'rose_pearl', accentColor: '', mirrorWidth: 0.62, hasCrownFiligree: true, hasHaloTrim: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Illuminated Vanity Mode',
            values: { colorway: 'royal_brass', accentColor: '#FF9E2C', mirrorWidth: 0.54, hasCrownFiligree: true, hasHaloTrim: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Halo Boutique Mirror',
            values: { colorway: 'rose_pearl', accentColor: '#FF3B6B', mirrorWidth: 0.46, hasCrownFiligree: false, hasHaloTrim: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['boutique_perfume_flacon', 'velvet_jewelry_trinket_box', 'artisan_vanity_comb', 'crystal_cosmetic_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'rose_pearl', 'walnut_studio'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mirrorWidth = clamp(options.mirrorWidth, 0.42, 0.62, 0.50);
    const hasCrownFiligree = options.hasCrownFiligree !== undefined ? Boolean(options.hasCrownFiligree) : true;
    const hasHaloTrim = options.hasHaloTrim !== undefined ? Boolean(options.hasHaloTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mirrorWidth, hasCrownFiligree, hasHaloTrim, nightMode, scale: S });

    const PALETTES = {
        royal_brass: {
            body: '#F4EDE2',
            metal: '#D4A24C',
            velvet: '#7D2938',
            plinth: '#2A2320',
            glass: '#DCEEF8',
            glow: '#FF9E2C',
            labelBg: '#1D1815'
        },
        rose_pearl: {
            body: '#F7E7EB',
            metal: '#D99B92',
            velvet: '#4B3A54',
            plinth: '#2B2630',
            glass: '#E2F1FA',
            glow: '#FF7EA8',
            labelBg: '#231C26'
        },
        walnut_studio: {
            body: '#8B5A34',
            metal: '#C49A52',
            velvet: '#2E5448',
            plinth: '#24282E',
            glass: '#D6EAF6',
            glow: '#FFD17A',
            labelBg: '#1A1E24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.48 * S,
        plinthH: 0.105 * S,
        plinthD: 0.36 * S,
        handleBotY: 0.12 * S,
        handleLen: 0.40 * S,
        handleTopY: 0.52 * S,
        handleMidY: 0.32 * S,
        rHandleBase: 0.044 * S,
        rHandleSwell: 0.048 * S,
        rHandleWaist: 0.030 * S,
        headRx: (mirrorWidth * 0.5) * S,
        headRy: 0.31 * S,
        headD: 0.068 * S,
        headCenterY: 0.52 * S + 0.31 * S - 0.018 * S,
        bezelRimW: 0.042 * S,
        rBulb: 0.013 * S,
        topAnchorY: 0.52 * S + 0.62 * S + (hasCrownFiligree ? 0.18 * S : 0.09 * S)
    });

    const matBody = makeMat('mat_mirror_body', 'primary_surface', {
        color: pal.body,
        roughness: colorway === 'walnut_studio' ? 0.68 : 0.42,
        metalness: 0.05,
        hdrClearcoat: colorway === 'walnut_studio' ? 0.25 : 0.65,
        ...(colorway === 'walnut_studio' ? { microKind: 'wood' } : {})
    });
    const matMetal = makeMat('mat_mirror_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_mirror_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.85,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMirrorGlass = makeMat('mat_mirror_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.44,
        hdrMetalness: 0.90,
        hdrClearcoat: 0.95,
        hdrClearcoatRoughness: 0.05
    });
    const matGlow = makeMat('mat_mirror_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.38 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mirror_body) matByName.mat_mirror_body.color.set(p.body);
        if (matByName.mat_mirror_metal) matByName.mat_mirror_metal.color.set(p.metal);
        if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
        if (matByName.mat_mirror_plinth) matByName.mat_mirror_plinth.color.set(p.plinth);
        if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
        if (matByName.mat_mirror_glow) {
            matByName.mat_mirror_glow.color.set(g);
            setDayEmissive(matByName.mat_mirror_glow, g, 0.28);
            setNightEmissive(matByName.mat_mirror_glow, g, 1.38);
        }
    });

    const makeOvalPts = (rx, ry, count = 28, ccw = true) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2 * (ccw ? 1 : -1);
            pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
        }
        return pts;
    };

    // --- 1. Display Plinth, Velvet Pad, Plaque & Cradle Stand ---
    const plinth = markNamedPart(makeMesh(
        'mirror_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.082 * S, 0.022 * S, 0.082 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`mirror_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.36), 0.011 * S, sz * (L.plinthD * 0.34));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const velvetPad = markNamedPart(makeMesh(
        'mirror_velvet_pad',
        makeRoundedBox(L.plinthW * 0.84, 0.020 * S, L.plinthD * 0.78, 0.018 * S, 2, 2.4),
        matVelvet
    ));
    velvetPad.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(velvetPad);

    const plaqueBezel = markNamedPart(makeMesh(
        'mirror_plaque_bezel',
        makeRoundedBox(0.24 * S, 0.068 * S, 0.030 * S, 0.009 * S, 2, 2.5),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_mirror_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER MIROIR', w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('EDITION NO. 01', w * 0.5, h * 0.74, w - 64);
    }, {
        width: 512,
        height: 144,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    mountSurfaceDecal('mirror_plaque_face', plaqueBezel, matPlaque, [0.205 * S, 0.050 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.005 * S],
        [0.095 * S, L.plinthH - 0.005 * S],
        [0.088 * S, L.plinthH + 0.022 * S],
        [0.068 * S, L.plinthH + 0.052 * S],
        [0.074 * S, L.plinthH + 0.082 * S],
        [0.056 * S, L.plinthH + 0.092 * S],
        [0, L.plinthH + 0.072 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('mirror_cradle_collar', cradleGeo, matMetal)));
    cradleGeo.dispose();

    for (const sx of [-1, 1]) {
        const armPts = [
            [sx * 0.105 * S, L.plinthH + 0.004 * S, -0.095 * S],
            [sx * 0.085 * S, L.plinthH + 0.14 * S, -0.105 * S],
            [sx * 0.054 * S, L.handleTopY - 0.10 * S, -0.060 * S],
            [sx * 0.032 * S, L.handleTopY - 0.038 * S, -0.012 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.012 * S, 0.011 * S, 0.010 * S], 14, 8, { profile: 'round' });
        animGroup.add(makeMesh(`mirror_cradle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matMetal));
        armGeo.dispose();
    }

    // --- 2. Sculpted Ergonomic Handle & Pommel ---
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.handleBotY],
        [L.rHandleBase * 0.72, L.handleBotY + 0.008 * S],
        [L.rHandleBase * 1.08, L.handleBotY + 0.036 * S],
        [L.rHandleBase * 0.86, L.handleBotY + 0.064 * S],
        [0, L.handleBotY + 0.068 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('mirror_handle_pommel', pommelGeo, matMetal)));
    pommelGeo.dispose();

    const pommelGem = makeMesh(
        'mirror_pommel_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))),
        matGlow,
        false
    );
    pommelGem.position.set(0, L.handleBotY + 0.038 * S, L.rHandleBase * 1.02);
    animGroup.add(pommelGem);

    const handleShaftGeo = makeLatheProfile([
        [0, L.handleBotY + 0.056 * S],
        [L.rHandleBase * 0.84, L.handleBotY + 0.058 * S],
        [L.rHandleSwell, L.handleBotY + L.handleLen * 0.34],
        [L.rHandleSwell * 0.94, L.handleBotY + L.handleLen * 0.56],
        [L.rHandleWaist, L.handleBotY + L.handleLen * 0.80],
        [L.rHandleBase * 1.12, L.handleTopY + 0.012 * S],
        [0, L.handleTopY + 0.018 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('mirror_handle_shaft', handleShaftGeo, matBody)));
    handleShaftGeo.dispose();

    const ringSpecs = [
        ['mirror_handle_ring_bot', L.handleBotY + 0.068 * S, L.rHandleBase * 0.96, 0.016 * S],
        ['mirror_handle_ring_mid', L.handleBotY + L.handleLen * 0.64, L.rHandleSwell * 0.94, 0.015 * S],
        ['mirror_handle_ring_top', L.handleTopY - 0.024 * S, L.rHandleWaist * 1.38, 0.020 * S]
    ];
    for (const [rName, rY, rRad, rH] of ringSpecs) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, rY - rH * 0.5],
            [rRad, rY - rH * 0.5],
            [rRad + 0.008 * S, rY],
            [rRad, rY + rH * 0.5],
            [0, rY + rH * 0.5]
        ], 18));
        animGroup.add(makeMesh(rName, ringGeo, matMetal));
        ringGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const flutePts = [
            [sx * (L.rHandleBase * 0.82), L.handleBotY + 0.078 * S, 0],
            [sx * (L.rHandleSwell * 0.98), L.handleBotY + L.handleLen * 0.34, 0],
            [sx * (L.rHandleSwell * 0.90), L.handleBotY + L.handleLen * 0.58, 0],
            [sx * (L.rHandleWaist * 1.04), L.handleBotY + L.handleLen * 0.78, 0]
        ];
        const fluteGeo = makeTaperedTube(flutePts, 0.009 * S, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh(`mirror_handle_flute_${sx > 0 ? 'l' : 'r'}`, fluteGeo, matMetal));
        fluteGeo.dispose();
    }

    // --- 3. Sculpted Neck Calyx Bridge ---
    const calyxPts = [
        [-0.088 * S, 0.036 * S],
        [-0.046 * S, -0.032 * S],
        [0.046 * S, -0.032 * S],
        [0.088 * S, 0.036 * S],
        [0.042 * S, 0.056 * S],
        [-0.042 * S, 0.056 * S]
    ];
    const calyxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(calyxPts, L.headD * 1.12, 0.010 * S, {
        axis: 'z',
        cornerRadius: 0.014 * S,
        bevelSegments: 2,
        smoothBevel: true
    }));
    const neckFlourish = markNamedPart(makeMesh('mirror_neck_flourish', calyxGeo, matMetal));
    neckFlourish.position.set(0, L.handleTopY + 0.010 * S, 0);
    animGroup.add(neckFlourish);
    calyxGeo.dispose();

    // --- 4. Oval Mirror Head, Recessed Glass & Back Cameo ---
    const frameOuterPts = makeOvalPts(L.headRx, L.headRy, 32, true);
    const frameShellGeo = makeBeveledExtrude(frameOuterPts, L.headD, 0.016 * S, {
        axis: 'z',
        bevelSegments: 3,
        smoothBevel: true,
        bevelHighlight: 0.12
    });
    const frameShell = markNamedPart(makeMesh('mirror_frame_shell', frameShellGeo, matBody));
    frameShell.position.set(0, L.headCenterY, 0);
    animGroup.add(frameShell);
    frameShellGeo.dispose();

    const bezelOuterPts = makeOvalPts(L.headRx - 0.008 * S, L.headRy - 0.008 * S, 32, true);
    const bezelHolePts = makeOvalPts(L.headRx - L.bezelRimW - 0.014 * S, L.headRy - L.bezelRimW - 0.014 * S, 28, false);
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, 0.022 * S, 0.007 * S, {
        axis: 'z',
        bevelSegments: 2,
        smoothBevel: true,
        holes: [bezelHolePts]
    }));
    const bezelRim = markNamedPart(makeMesh('mirror_bezel_rim', bezelGeo, matMetal));
    bezelRim.position.set(0, L.headCenterY, L.headD * 0.5 + 0.006 * S);
    animGroup.add(bezelRim);
    bezelGeo.dispose();

    const glassPts = makeOvalPts(L.headRx - L.bezelRimW - 0.006 * S, L.headRy - L.bezelRimW - 0.006 * S, 28, true);
    const glassGeo = makeBeveledExtrude(glassPts, 0.012 * S, 0.003 * S, {
        axis: 'z',
        bevelSegments: 2,
        smoothBevel: true
    });
    const mirrorGlass = markNamedPart(makeMesh('mirror_glass_plate', glassGeo, matMirrorGlass));
    mirrorGlass.position.set(0, L.headCenterY, L.headD * 0.5 + 0.002 * S);
    animGroup.add(mirrorGlass);
    glassGeo.dispose();

    const matReflectionDecal = makeCanvasDecal('mat_mirror_sheen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.46, h * 0.46, 0, 0, Math.PI * 2);
        ctx2d.clip();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.rotate(-0.52);
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.34)';
        ctx2d.fillRect(-w * 0.24, -h * 0.65, w * 0.14, h * 1.3);
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.20)';
        ctx2d.fillRect(-w * 0.02, -h * 0.65, w * 0.055, h * 1.3);
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.48)';
        ctx2d.beginPath();
        ctx2d.arc(-w * 0.16, -h * 0.22, w * 0.026, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
    }, { width: 256, height: 320, roughness: 0.06, metalness: 0.10, transparent: true });
    mountSurfaceDecal('mirror_reflection_sheen', mirrorGlass, matReflectionDecal, [
        (L.headRx - L.bezelRimW - 0.018 * S) * 1.85,
        (L.headRy - L.bezelRimW - 0.018 * S) * 1.85
    ], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Back-3/4 sculpted velvet cameo, raised brass loop, and embossed circular medallion
    const backCushionPts = makeOvalPts(L.headRx * 0.82, L.headRy * 0.82, 28, true);
    const backCushionGeo = makeBeveledExtrude(backCushionPts, 0.020 * S, 0.008 * S, {
        axis: 'z',
        bevelSegments: 2,
        smoothBevel: true
    });
    const backCushion = markNamedPart(makeMesh('mirror_back_cushion', backCushionGeo, matVelvet));
    backCushion.position.set(0, L.headCenterY, -L.headD * 0.5 - 0.005 * S);
    animGroup.add(backCushion);
    backCushionGeo.dispose();

    const backRingPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        backRingPts.push([
            Math.cos(a) * (L.headRx * 0.84),
            L.headCenterY + Math.sin(a) * (L.headRy * 0.84),
            -L.headD * 0.5 - 0.008 * S
        ]);
    }
    const backTrimGeo = makeTaperedTube(backRingPts, 0.010 * S, 28, 6, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('mirror_back_trim_ring', backTrimGeo, matMetal));
    backTrimGeo.dispose();

    const rMedallion = 0.072 * S;
    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rMedallion, 0],
        [rMedallion * 0.94, 0.014 * S],
        [rMedallion * 0.78, 0.018 * S],
        [0, 0.018 * S]
    ], 20));
    const backMedallion = markNamedPart(makeMesh('mirror_back_medallion', medallionGeo, matMetal));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, L.headCenterY, -L.headD * 0.5 - 0.010 * S);
    animGroup.add(backMedallion);
    medallionGeo.dispose();

    const matMedallionDecal = makeCanvasDecal('mat_mirror_monogram_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.velvet;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 110px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M', w * 0.5, h * 0.53, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.30 });
    mountSurfaceDecal('mirror_back_monogram', backMedallion, matMedallionDecal, [rMedallion * 1.42, rMedallion * 1.42], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // --- 5. Structure Knob 1: Ornate Crown Filigree & Energy Core Gem ---
    if (hasCrownFiligree) {
        const crownTopY = L.headCenterY + L.headRy;
        const archPts = [
            [-0.125 * S, crownTopY - 0.022 * S, 0],
            [-0.072 * S, crownTopY + 0.042 * S, 0],
            [0, crownTopY + 0.068 * S, 0],
            [0.072 * S, crownTopY + 0.042 * S, 0],
            [0.125 * S, crownTopY - 0.022 * S, 0]
        ];
        const archGeo = makeTaperedTube(archPts, [0.014 * S, 0.017 * S, 0.020 * S, 0.017 * S, 0.014 * S], 18, 8, {
            profile: 'strap',
            widthHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh('mirror_crown_arch', archGeo, matMetal)));
        archGeo.dispose();

        for (const sx of [-1, 1]) {
            const scrollPts = [
                [sx * 0.048 * S, crownTopY + 0.050 * S, 0],
                [sx * 0.098 * S, crownTopY + 0.062 * S, 0],
                [sx * 0.132 * S, crownTopY + 0.026 * S, 0],
                [sx * 0.118 * S, crownTopY - 0.014 * S, 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`mirror_crown_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matMetal));
            scrollGeo.dispose();
        }

        const crownCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownTopY + 0.044 * S],
            [0.032 * S, crownTopY + 0.048 * S],
            [0.038 * S, crownTopY + 0.074 * S],
            [0.024 * S, crownTopY + 0.082 * S],
            [0, crownTopY + 0.074 * S]
        ], 14));
        animGroup.add(makeMesh('mirror_crown_bezel', crownCupGeo, matMetal));
        crownCupGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownTopY + 0.098 * S, 0], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.75 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
        gemGeo.scale(0.82, 1.25, 0.82);
        corePivot.add(makeMesh('mirror_crown_gem', gemGeo, matGlow, false));
        gemGeo.dispose();
    }

    // --- 6. Structure Knob 2: Boutique Vanity Halo Bulbs ---
    if (hasHaloTrim) {
        const bulbCount = 10;
        const rTrackX = L.headRx - L.bezelRimW * 0.56;
        const rTrackY = L.headRy - L.bezelRimW * 0.56;
        const cupGeo = makeLatheProfile([
            [0, 0],
            [L.rBulb * 1.18, 0],
            [L.rBulb * 1.28, 0.010 * S],
            [0, 0.010 * S]
        ], 10);
        const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
        for (let i = 0; i < bulbCount; i++) {
            const ang = (i / bulbCount) * Math.PI * 2 + Math.PI * 0.1;
            const bx = Math.cos(ang) * rTrackX;
            const by = L.headCenterY + Math.sin(ang) * rTrackY;
            const cup = makeMesh(`mirror_halo_cup_${i + 1}`, cupGeo, matMetal);
            cup.rotation.x = Math.PI * 0.5;
            cup.position.set(bx, by, L.headD * 0.5 + 0.010 * S);
            const bulb = makeMesh(`mirror_halo_bulb_${i + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, by, L.headD * 0.5 + 0.022 * S);
            animGroup.add(cup, bulb);
        }
        cupGeo.dispose();
        bulbGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.handleMidY, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_hand_mirror_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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