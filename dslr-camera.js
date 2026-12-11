// Asset: dslr_camera | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Pro Full-Frame DSLR Camera Showcase with modular lens barrel, petal hood, top/rear LCDs & studio plinth.
// Rig: handheld_showcase (core_pivot optical iris + ring_1_pivot focus ring + label_anchor & optic_rail sockets).

export const meta = {
    id: 'dslr_camera',
    name: 'Pro DSLR Camera Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display'],
    sceneTags: ['camera', 'dslr', 'photography', 'electronics', 'product', 'showcase', 'studio'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'silver_retro', 'titanium_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.24, max: 0.62, step: 0.06 },
        hasLensHood: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Pro 24-70mm',
            values: { colorway: 'obsidian_pro', accentColor: '', lensLength: 0.42, hasLensHood: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Retro Prime',
            values: { colorway: 'silver_retro', accentColor: '', lensLength: 0.24, hasLensHood: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Titanium Telephoto Rig',
            values: { colorway: 'titanium_studio', accentColor: '', lensLength: 0.62, hasLensHood: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio LiveView',
            values: { colorway: 'obsidian_pro', accentColor: '#FF3B30', lensLength: 0.48, hasLensHood: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Retro Display Classic',
            values: { colorway: 'silver_retro', accentColor: '#FF9E2C', lensLength: 0.30, hasLensHood: false, hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['studio_tripod_head', 'mirrorless_prime_lens', 'pro_speedlight_flash', 'studio_audio_recorder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'silver_retro', 'titanium_studio'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensLength = clamp(options.lensLength, 0.24, 0.62, 0.42);
    const hasLensHood = options.hasLensHood !== undefined ? Boolean(options.hasLensHood) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensLength, hasLensHood, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        obsidian_pro: { body: '#2B3038', topDeck: '#353B45', grip: '#1D2026', metal: '#C4CDD6', barrel: '#232830', plinth: '#22262E', accent: '#E0342F', lcdGlow: '#00E5FF' },
        silver_retro: { body: '#2E323A', topDeck: '#D8DEE6', grip: '#24211E', metal: '#DCE4EC', barrel: '#2B3038', plinth: '#2B2825', accent: '#D4A24C', lcdGlow: '#FF9E2C' },
        titanium_studio: { body: '#525964', topDeck: '#7B8490', grip: '#252930', metal: '#CFD8E2', barrel: '#323842', plinth: '#242830', accent: '#2F88FF', lcdGlow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lcdHex = resolveHex(accentColor, pal.lcdGlow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const riserH = hasPedestal ? 0.042 * S : 0;
    const camBaseY = hasPedestal ? (plinthH + riserH - 0.008 * S) : 0.014 * S;
    const bodyW = 0.82 * S;
    const bodyH = 0.48 * S;
    const bodyD = 0.30 * S;
    const bodyCy = camBaseY + bodyH * 0.5;
    const bodyTopY = camBaseY + bodyH;
    const bodyFrontZ = bodyD * 0.5;
    const bodyRearZ = -bodyD * 0.5;
    const lensX = 0.045 * S;
    const lensY = bodyCy - 0.015 * S;
    const lensLen = lensLength * S;
    const lensBaseZ = bodyFrontZ - 0.015 * S;
    const lensFrontZ = lensBaseZ + lensLen;

    const L = strictLayout({
        S,
        hasLensHood,
        hasPedestal,
        plinthW: 0.94 * S,
        plinthH,
        plinthD: 0.74 * S,
        riserH,
        camBaseY,
        bodyW,
        bodyH,
        bodyD,
        bodyCy,
        bodyTopY,
        bodyFrontZ,
        bodyRearZ,
        gripW: 0.21 * S,
        gripH: bodyH * 0.96,
        gripD: 0.16 * S,
        gripX: -bodyW * 0.5 + 0.095 * S,
        prismW: 0.32 * S,
        prismH: 0.18 * S,
        prismD: 0.26 * S,
        prismX: lensX,
        prismZ: -0.005 * S,
        prismTopY: bodyTopY + 0.165 * S,
        hotShoeTopY: bodyTopY + 0.195 * S,
        lensX,
        lensY,
        lensLen,
        lensBaseZ,
        lensFrontZ,
        focusRingZ: lensBaseZ + lensLen * 0.66,
        rBayonet: 0.205 * S,
        rLensBase: 0.188 * S,
        rLensMid: 0.198 * S,
        rLensFront: 0.208 * S,
        rDial: 0.068 * S,
        rButton: 0.032 * S,
        smooth: roleProfile.smoothness
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.18, hdrClearcoat: 0.22, microKind: 'panel_lines'
    });
    const matTopDeck = makeMat('mat_cam_top_deck', 'primary_surface', {
        color: pal.topDeck, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68, hdrClearcoat: 0.28
    });
    const matGrip = makeMat('mat_cam_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matKnurl = makeMat('mat_cam_knurl', 'secondary_trim', {
        color: '#1A1E24', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBarrel = makeMat('mat_cam_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.80
    });
    const matPlinth = makeMat('mat_cam_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.22,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matAccent = makeMat('mat_cam_accent', 'emissive_core', {
        color: accentHex, roughness: 0.18, metalness: 0.25,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const aHex = rHex(applied.accentColor, p.accent);
        const lHex = rHex(applied.accentColor, p.lcdGlow);
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_top_deck) matByName.mat_cam_top_deck.color.set(p.topDeck);
        if (matByName.mat_cam_grip) matByName.mat_cam_grip.color.set(p.grip);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_barrel) matByName.mat_cam_barrel.color.set(p.barrel);
        if (matByName.mat_cam_plinth) matByName.mat_cam_plinth.color.set(p.plinth);
        if (matByName.mat_cam_accent) {
            matByName.mat_cam_accent.color.set(aHex);
            setDayEmissive(matByName.mat_cam_accent, aHex, 0.20);
            setNightEmissive(matByName.mat_cam_accent, aHex, 1.45);
        }
        if (matByName.mat_cam_rear_lcd) {
            setDayEmissive(matByName.mat_cam_rear_lcd, lHex, 0.25);
            setNightEmissive(matByName.mat_cam_rear_lcd, lHex, 1.35);
        }
        if (matByName.mat_cam_top_lcd) {
            setDayEmissive(matByName.mat_cam_top_lcd, lHex, 0.20);
            setNightEmissive(matByName.mat_cam_top_lcd, lHex, 1.25);
        }
        if (matByName.mat_cam_plaque_decal) {
            setDayEmissive(matByName.mat_cam_plaque_decal, lHex, 0.20);
            setNightEmissive(matByName.mat_cam_plaque_decal, lHex, 1.25);
        }
    });

    const cameraParts = [];

    // ---- 1. Studio Display Pedestal (Optional Structure Knob) ----
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh('dslr_studio_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.55), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0.08 * S);
        animGroup.add(plinth);

        const plinthTrim = makeMesh('dslr_plinth_trim', makeRoundedBox(L.plinthW * 0.92, 0.022 * S, L.plinthD * 0.90, 0.008 * S, 2, 2.5), matMetal);
        plinthTrim.position.set(0, L.plinthH + 0.004 * S, 0.08 * S);
        animGroup.add(plinthTrim);

        const qrPlate = makeMesh('dslr_quick_release_plate', makeRoundedBox(0.42 * S, L.riserH, 0.26 * S, 0.012 * S, 2, 2.5), matBarrel);
        qrPlate.position.set(0, L.plinthH + L.riserH * 0.5 - 0.004 * S, 0);
        animGroup.add(qrPlate);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dslr_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, 0.08 * S + sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('dslr_spec_plaque_bezel', makeRoundedBox(0.38 * S, 0.095 * S, 0.040 * S, 0.010 * S, 2, 2.55), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cam_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = lcdHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('PRO DSLR FX-1', 34, 68, w - 68);
            ctx2d.fillStyle = lcdHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('FULL FRAME · 45MP · F/2.8', 34, 118, w - 68);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: lcdHex, dayEmissiveIntensity: 0.20,
            nightEmissive: lcdHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dslr_spec_plaque_face', plaqueBezel, matPlaque, [0.33 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        addAutoCollider(plinth, { name: 'col_dslr_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        const padGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.020 * S, 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`dslr_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matKnurl);
                pad.position.set(sx * (L.bodyW * 0.36), L.camBaseY - 0.002 * S, sz * (L.bodyD * 0.34));
                animGroup.add(pad);
                cameraParts.push(pad);
            }
        }
        padGeo.dispose();
    }

    // ---- 2. Main Camera Chassis, Top Deck & Ergonomic Grip ----
    const chassis = markNamedPart(makeMesh('dslr_main_chassis', makeRoundedBox(L.bodyW, L.bodyH * 0.78, L.bodyD, 0.040 * S, 3, 2.55), matBody));
    chassis.position.set(0, L.camBaseY + L.bodyH * 0.39, 0);
    animGroup.add(chassis);
    cameraParts.push(chassis);

    const topPlate = markNamedPart(makeMesh('dslr_top_deck', makeRoundedBox(L.bodyW * 0.98, L.bodyH * 0.28, L.bodyD * 0.97, 0.032 * S, 3, 2.55), matTopDeck));
    topPlate.position.set(0, L.bodyTopY - L.bodyH * 0.12, 0);
    animGroup.add(topPlate);
    cameraParts.push(topPlate);

    const basePlate = makeMesh('dslr_bottom_plate', makeRoundedBox(L.bodyW * 0.96, 0.038 * S, L.bodyD * 0.94, 0.014 * S, 2, 2.5), matBarrel);
    basePlate.position.set(0, L.camBaseY + 0.016 * S, 0);
    animGroup.add(basePlate);
    cameraParts.push(basePlate);

    const leatherWrap = makeMesh('dslr_front_leatherette', makeRoundedBox(L.bodyW * 0.99, L.bodyH * 0.62, L.bodyD * 0.88, 0.034 * S, 2, 2.45), matGrip);
    leatherWrap.position.set(0, L.camBaseY + L.bodyH * 0.38, 0.012 * S);
    animGroup.add(leatherWrap);
    cameraParts.push(leatherWrap);

    const gripBlock = markNamedPart(makeMesh('dslr_hand_grip', makeRoundedBox(L.gripW, L.gripH, L.gripD, 0.056 * S, 3, 2.4), matGrip));
    gripBlock.position.set(L.gripX, L.bodyCy - 0.008 * S, L.bodyFrontZ + 0.042 * S);
    animGroup.add(gripBlock);
    cameraParts.push(gripBlock);

    const gripAccent = makeMesh('dslr_grip_accent_stripe', makeRoundedBox(0.022 * S, L.gripH * 0.56, 0.026 * S, 0.007 * S, 2, 2.5), matAccent);
    gripAccent.position.set(L.gripX + L.gripW * 0.42, L.bodyCy + 0.02 * S, L.bodyFrontZ + L.gripD * 0.54);
    animGroup.add(gripAccent);
    cameraParts.push(gripAccent);

    const shutterDeck = makeMesh('dslr_shutter_deck', makeRoundedBox(0.165 * S, 0.075 * S, 0.135 * S, 0.022 * S, 2, 2.5), matTopDeck);
    shutterDeck.position.set(L.gripX + 0.01 * S, L.bodyTopY - 0.015 * S, L.bodyFrontZ + 0.032 * S);
    shutterDeck.rotation.x = 0.28;
    animGroup.add(shutterDeck);
    cameraParts.push(shutterDeck);

    const shutterCollarGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.016 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]
    ], 18);
    const shutterCollar = makeMesh('dslr_power_collar', shutterCollarGeo, matBarrel);
    shutterCollar.position.set(L.gripX + 0.01 * S, L.bodyTopY + 0.022 * S, L.bodyFrontZ + 0.046 * S);
    shutterCollar.rotation.x = 0.28;
    animGroup.add(shutterCollar);
    cameraParts.push(shutterCollar);

    const shutterBtnGeo = makeLatheProfile([
        [0, 0], [L.rButton, 0], [L.rButton, 0.026 * S], [L.rButton * 0.85, 0.032 * S], [0, 0.028 * S]
    ], 18);
    const shutterBtn = markNamedPart(makeMesh('dslr_shutter_button', shutterBtnGeo, matMetal));
    shutterBtn.position.set(L.gripX + 0.01 * S, L.bodyTopY + 0.030 * S, L.bodyFrontZ + 0.049 * S);
    shutterBtn.rotation.x = 0.28;
    animGroup.add(shutterBtn);
    cameraParts.push(shutterBtn);

    const frontDialGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.030 * S, 16);
    const frontDial = makeMesh('dslr_front_command_dial', frontDialGeo, matKnurl);
    frontDial.rotation.z = Math.PI * 0.5;
    frontDial.position.set(L.gripX + 0.008 * S, L.bodyTopY - 0.085 * S, L.bodyFrontZ + L.gripD * 0.62);
    animGroup.add(frontDial);
    cameraParts.push(frontDial);
    frontDialGeo.dispose();

    // ---- 3. Pentaprism EVF Housing, Hot Shoe & Eyecup ----
    const prismPts = [
        [-L.prismW * 0.5, 0],
        [L.prismW * 0.5, 0],
        [L.prismW * 0.36, L.prismH],
        [-L.prismW * 0.36, L.prismH]
    ];
    const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prismPts, L.prismD, 0.022 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 3
    }));
    const prismHousing = markNamedPart(makeMesh('dslr_pentaprism_housing', prismGeo, matTopDeck));
    prismHousing.position.set(L.prismX, L.bodyTopY - 0.018 * S, L.prismZ);
    animGroup.add(prismHousing);
    cameraParts.push(prismHousing);

    const prismFrontCap = makeMesh('dslr_prism_front_badge', makeRoundedBox(L.prismW * 0.56, 0.068 * S, 0.030 * S, 0.010 * S, 2, 2.5), matBarrel);
    prismFrontCap.position.set(L.prismX, L.bodyTopY + 0.085 * S, L.prismZ + L.prismD * 0.5 + 0.008 * S);
    animGroup.add(prismFrontCap);
    cameraParts.push(prismFrontCap);

    const afLamp = makeMesh('dslr_af_assist_lamp', new THREE.SphereGeometry(0.018 * S, 10, 8), matAccent);
    afLamp.position.set(L.gripX + L.gripW * 0.68, L.bodyTopY - 0.075 * S, L.bodyFrontZ + 0.006 * S);
    animGroup.add(afLamp);
    cameraParts.push(afLamp);

    const hotShoeBase = markNamedPart(makeMesh('dslr_hotshoe_base', makeRoundedBox(0.115 * S, 0.018 * S, 0.115 * S, 0.005 * S, 2, 2.5), matMetal));
    hotShoeBase.position.set(L.prismX, L.prismTopY + 0.010 * S, L.prismZ - 0.008 * S);
    animGroup.add(hotShoeBase);
    cameraParts.push(hotShoeBase);

    for (const sx of [-1, 1]) {
        const rail = makeMesh(`dslr_hotshoe_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.018 * S, 0.105 * S, 0.004 * S, 2, 2.5), matMetal);
        rail.position.set(L.prismX + sx * 0.048 * S, L.prismTopY + 0.022 * S, L.prismZ - 0.008 * S);
        animGroup.add(rail);
        cameraParts.push(rail);
    }

    const eyecup = markNamedPart(makeMesh('dslr_viewfinder_eyecup', makeRecessedPanel(0.145 * S, 0.105 * S, 0.068 * S, 0.024 * S, 0.042 * S, 0.010 * S), matKnurl));
    eyecup.rotation.y = Math.PI;
    eyecup.position.set(L.prismX, L.bodyTopY + 0.062 * S, L.prismZ - L.prismD * 0.5 - 0.024 * S);
    animGroup.add(eyecup);
    cameraParts.push(eyecup);

    const vfGlass = makeMesh('dslr_viewfinder_glass', makeRoundedBox(0.088 * S, 0.056 * S, 0.016 * S, 0.004 * S, 2, 2.5), matGlass);
    vfGlass.position.set(L.prismX, L.bodyTopY + 0.062 * S, L.prismZ - L.prismD * 0.5 - 0.018 * S);
    animGroup.add(vfGlass);
    cameraParts.push(vfGlass);

    // ---- 4. Top Controls: Mode Dial (+X) & Top Status LCD (-X) ----
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.048 * S], [L.rDial * 0.92, 0.058 * S], [0, 0.058 * S]
    ], 24);
    const modeDial = markNamedPart(makeMesh('dslr_mode_dial', dialGeo, matBarrel));
    modeDial.position.set(L.bodyW * 0.34, L.bodyTopY - 0.006 * S, -0.012 * S);
    animGroup.add(modeDial);
    cameraParts.push(modeDial);

    const matDialDecal = makeCanvasDecal('mat_cam_mode_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        const labels = ['M', 'S', 'A', 'P', 'C1', 'C2', 'AUTO'];
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        labels.forEach((lbl, idx) => {
            const ang = (idx / labels.length) * Math.PI * 2 - Math.PI * 0.5;
            const tx = cx + Math.cos(ang) * w * 0.30;
            const ty = cy + Math.sin(ang) * h * 0.30;
            ctx2d.fillStyle = lbl === 'M' ? accentHex : '#F2F6FA';
            ctx2d.fillText(lbl, tx, ty, 84);
        });
        ctx2d.fillStyle = '#525964';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true });
    const dialCapDiam = L.rDial * 2 * 0.86;
    mountSurfaceDecal('dslr_mode_dial_face', modeDial, matDialDecal, [dialCapDiam, dialCapDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const topLcdBezel = makeMesh('dslr_top_lcd_bezel', makeRoundedBox(0.175 * S, 0.022 * S, 0.115 * S, 0.008 * S, 2, 2.5), matBarrel);
    topLcdBezel.position.set(-L.bodyW * 0.27, L.bodyTopY + 0.004 * S, -0.025 * S);
    animGroup.add(topLcdBezel);
    cameraParts.push(topLcdBezel);

    const matTopLcd = makeCanvasDecal('mat_cam_top_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101A1F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B404A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = lcdHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('1/250  F2.8', 24, 72, w - 48);
        ctx2d.fillStyle = '#DCE8EE';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ISO 400  [942]', 24, 134, w - 48);
    }, {
        width: 384, height: 192, transparent: false,
        dayEmissive: lcdHex, dayEmissiveIntensity: 0.20,
        nightEmissive: lcdHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('dslr_top_lcd_screen', topLcdBezel, matTopLcd, [0.150 * S, 0.092 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lugGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const lugMount = makeMesh(`dslr_strap_lug_mount_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.038 * S, 0.008 * S, 2, 2.5), matMetal);
        lugMount.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyTopY - 0.10 * S, 0);
        const lugRing = makeMesh(`dslr_strap_ring_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lugRing.rotation.y = Math.PI * 0.5;
        lugRing.position.set(sx * (L.bodyW * 0.5 + 0.026 * S), L.bodyTopY - 0.10 * S, 0);
        animGroup.add(lugMount, lugRing);
        cameraParts.push(lugMount, lugRing);
    }
    lugGeo.dispose();

    const portCover = makeMesh('dslr_io_port_door', makeRoundedBox(0.024 * S, 0.24 * S, 0.14 * S, 0.008 * S, 2, 2.5), matGrip);
    portCover.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyCy - 0.03 * S, -0.01 * S);
    animGroup.add(portCover);
    cameraParts.push(portCover);

    // ---- 5. Rear LiveView LCD & Tactile Controls (BACK 3/4 Polish) ----
    const rearLcdBezel = markNamedPart(makeMesh('dslr_rear_lcd_bezel', makeRecessedPanel(0.42 * S, 0.29 * S, 0.036 * S, 0.028 * S, 0.016 * S, 0.006 * S), matBarrel));
    rearLcdBezel.rotation.y = Math.PI;
    rearLcdBezel.position.set(0.11 * S, L.bodyCy - 0.02 * S, L.bodyRearZ - 0.010 * S);
    animGroup.add(rearLcdBezel);
    cameraParts.push(rearLcdBezel);

    const matRearLcd = makeCanvasDecal('mat_cam_rear_lcd', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#102130');
        grad.addColorStop(0.55, '#1B3548');
        grad.addColorStop(1, '#0C141C');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx2d.lineWidth = 2;
        for (let i = 1; i <= 2; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo((w * i) / 3, 44);
            ctx2d.lineTo((w * i) / 3, h - 52);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(16, 44 + ((h - 96) * i) / 3);
            ctx2d.lineTo(w - 16, 44 + ((h - 96) * i) / 3);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = lcdHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.38, h * 0.34, w * 0.24, h * 0.28);
        ctx2d.fillStyle = 'rgba(8,12,18,0.78)';
        ctx2d.fillRect(0, 0, w, 42);
        ctx2d.fillRect(0, h - 50, w, 50);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('RAW+J   AF-C   4K60', 18, 29, w - 120);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 72, 11, 48, 20);
        ctx2d.fillStyle = lcdHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('1/250   F2.8   ISO 400   +0.0', 18, h - 16, w - 36);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: lcdHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lcdHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dslr_rear_lcd_screen', rearLcdBezel, matRearLcd, [0.355 * S, 0.228 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.012 * S, parent: animGroup
    });

    const dpadGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.018 * S], [0.052 * S, 0.022 * S], [0, 0.022 * S]
    ], 20);
    const rearDpad = markNamedPart(makeMesh('dslr_rear_dpad', dpadGeo, matBarrel));
    rearDpad.rotation.x = -Math.PI * 0.5;
    rearDpad.position.set(-0.24 * S, L.bodyCy - 0.055 * S, L.bodyRearZ - 0.004 * S);
    animGroup.add(rearDpad);
    cameraParts.push(rearDpad);

    const okBtn = makeMesh('dslr_rear_ok_btn', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.022 * S, 12), matMetal);
    okBtn.rotation.x = -Math.PI * 0.5;
    okBtn.position.set(-0.24 * S, L.bodyCy - 0.055 * S, L.bodyRearZ - 0.018 * S);
    animGroup.add(okBtn);
    cameraParts.push(okBtn);

    const thumbRest = makeMesh('dslr_rear_thumb_rest', makeRoundedBox(0.145 * S, 0.056 * S, 0.036 * S, 0.014 * S, 2, 2.4), matGrip);
    thumbRest.position.set(-0.26 * S, L.bodyTopY - 0.075 * S, L.bodyRearZ - 0.012 * S);
    animGroup.add(thumbRest);
    cameraParts.push(thumbRest);

    const tallyLed = makeMesh('dslr_rear_tally_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matAccent);
    tallyLed.position.set(-0.18 * S, L.bodyTopY - 0.072 * S, L.bodyRearZ - 0.006 * S);
    animGroup.add(tallyLed);
    cameraParts.push(tallyLed);

    const smBtnGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 10);
    const btnCoords = [
        [-0.31 * S, L.bodyCy + 0.065 * S],
        [-0.22 * S, L.bodyCy + 0.065 * S],
        [-0.31 * S, L.bodyCy - 0.155 * S],
        [-0.22 * S, L.bodyCy - 0.155 * S]
    ];
    btnCoords.forEach(([bx, by], idx) => {
        const b = makeMesh(`dslr_rear_btn_${idx + 1}`, smBtnGeo, matBarrel);
        b.rotation.x = -Math.PI * 0.5;
        b.position.set(bx, by, L.bodyRearZ - 0.006 * S);
        animGroup.add(b);
        cameraParts.push(b);
    });
    smBtnGeo.dispose();

    // ---- 6. Bayonet Mount, Multi-Stage Lens Barrel, Focus Ring & Optics ----
    const bayonetGeo = makeLatheProfile([
        [0, 0],
        [L.rBayonet, 0],
        [L.rBayonet, 0.026 * S],
        [L.rBayonet * 0.94, 0.034 * S],
        [0, 0.034 * S]
    ], 28);
    const bayonetRing = markNamedPart(makeMesh('dslr_bayonet_mount', bayonetGeo, matMetal));
    bayonetRing.rotation.x = Math.PI * 0.5;
    bayonetRing.position.set(L.lensX, L.lensY, L.lensBaseZ);
    animGroup.add(bayonetRing);
    cameraParts.push(bayonetRing);

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rLensBase, 0],
        [L.rLensBase, L.lensLen * 0.18],
        [L.rLensMid, L.lensLen * 0.24],
        [L.rLensMid, L.lensLen * 0.80],
        [L.rLensFront, L.lensLen * 0.86],
        [L.rLensFront, L.lensLen],
        [L.rLensFront * 0.84, L.lensLen],
        [L.rLensFront * 0.78, L.lensLen * 0.86],
        [0, L.lensLen * 0.86]
    ], 28);
    const lensBarrel = markNamedPart(makeMesh('dslr_lens_barrel', barrelGeo, matBarrel));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(L.lensX, L.lensY, L.lensBaseZ + 0.020 * S);
    animGroup.add(lensBarrel);
    cameraParts.push(lensBarrel);

    const zoomRingGeo = makeLatheProfile([
        [0, 0],
        [L.rLensMid + 0.011 * S, 0],
        [L.rLensMid + 0.013 * S, L.lensLen * 0.24],
        [L.rLensMid + 0.011 * S, L.lensLen * 0.26],
        [0, L.lensLen * 0.26]
    ], 28);
    const zoomRing = markNamedPart(makeMesh('dslr_zoom_ring', zoomRingGeo, matKnurl));
    zoomRing.rotation.x = Math.PI * 0.5;
    zoomRing.position.set(L.lensX, L.lensY, L.lensBaseZ + L.lensLen * 0.26);
    animGroup.add(zoomRing);
    cameraParts.push(zoomRing);

    const focusPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.lensX, L.lensY, L.focusRingZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const focusRingGeo = makeLatheProfile([
        [0, -L.lensLen * 0.09],
        [L.rLensMid + 0.012 * S, -L.lensLen * 0.09],
        [L.rLensMid + 0.014 * S, 0],
        [L.rLensMid + 0.012 * S, L.lensLen * 0.09],
        [0, L.lensLen * 0.09]
    ], 28);
    const focusRing = makeMesh('dslr_focus_ring', focusRingGeo, matKnurl);
    focusRing.rotation.x = Math.PI * 0.5;
    focusPivot.add(focusRing);
    const ribGeo = makeRoundedBox(0.012 * S, 0.016 * S, L.lensLen * 0.16, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rib = makeMesh(`dslr_focus_rib_${i + 1}`, ribGeo, matBarrel);
        rib.position.set(Math.cos(ang) * (L.rLensMid + 0.012 * S), Math.sin(ang) * (L.rLensMid + 0.012 * S), 0);
        rib.rotation.z = ang;
        focusPivot.add(rib);
    }
    ribGeo.dispose();

    const accentRingGeo = new THREE.TorusGeometry(L.rLensFront + 0.003 * S, 0.010 * S, 10, 28);
    const accentRing = markNamedPart(makeMesh('dslr_lens_accent_ring', accentRingGeo, matAccent));
    accentRing.position.set(L.lensX, L.lensY, L.lensBaseZ + L.lensLen * 0.91);
    animGroup.add(accentRing);
    cameraParts.push(accentRing);
    accentRingGeo.dispose();

    const switchBlock = makeMesh('dslr_af_mf_switch_housing', makeRoundedBox(0.036 * S, 0.095 * S, 0.072 * S, 0.008 * S, 2, 2.5), matBarrel);
    switchBlock.position.set(L.lensX + L.rLensBase + 0.004 * S, L.lensY + 0.02 * S, L.lensBaseZ + L.lensLen * 0.20);
    const switchNub = makeMesh('dslr_af_mf_switch_nub', makeRoundedBox(0.022 * S, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.5), matMetal);
    switchNub.position.set(L.lensX + L.rLensBase + 0.018 * S, L.lensY + 0.036 * S, L.lensBaseZ + L.lensLen * 0.20);
    animGroup.add(switchBlock, switchNub);
    cameraParts.push(switchBlock, switchNub);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensX, L.lensY, L.lensFrontZ - 0.030 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const irisBladeGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        const blade = makeMesh(`dslr_iris_blade_${i + 1}`, irisBladeGeo, matMetal);
        blade.position.set(Math.cos(ang) * 0.095 * S, Math.sin(ang) * 0.095 * S, -0.006 * S);
        blade.rotation.z = ang + 0.55;
        corePivot.add(blade);
    }
    irisBladeGeo.dispose();

    const frontGlassGeo = makeLatheProfile([
        [0, 0.026 * S],
        [L.rLensFront * 0.42, 0.022 * S],
        [L.rLensFront * 0.72, 0.010 * S],
        [L.rLensFront * 0.80, 0],
        [0, 0]
    ], 24);
    const frontGlass = markNamedPart(makeMesh('dslr_front_lens_glass', frontGlassGeo, matGlass, false));
    frontGlass.rotation.x = Math.PI * 0.5;
    frontGlass.position.set(L.lensX, L.lensY, L.lensFrontZ - 0.022 * S);
    animGroup.add(frontGlass);
    cameraParts.push(frontGlass);

    // ---- 7. Petal Lens Hood (Optional Structure Knob) ----
    if (L.hasLensHood) {
        const hoodBaseZ = L.lensFrontZ - 0.014 * S;
        const hoodCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rLensFront + 0.014 * S, 0],
            [L.rLensFront + 0.018 * S, 0.044 * S],
            [L.rLensFront - 0.002 * S, 0.044 * S],
            [L.rLensFront - 0.002 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 28);
        const hoodCollar = markNamedPart(makeMesh('dslr_hood_collar', hoodCollarGeo, matBarrel));
        hoodCollar.rotation.x = Math.PI * 0.5;
        hoodCollar.position.set(L.lensX, L.lensY, hoodBaseZ);
        animGroup.add(hoodCollar);
        cameraParts.push(hoodCollar);

        const petals = [
            { tag: 'top', ang: Math.PI * 0.5, len: 0.145 * S, w: 0.24 * S },
            { tag: 'bot', ang: -Math.PI * 0.5, len: 0.145 * S, w: 0.24 * S },
            { tag: 'l', ang: 0, len: 0.090 * S, w: 0.16 * S },
            { tag: 'r', ang: Math.PI, len: 0.090 * S, w: 0.16 * S }
        ];
        const rHood = L.rLensFront + 0.006 * S;
        petals.forEach((pt) => {
            const pMesh = makeMesh(`dslr_hood_petal_${pt.tag}`, makeRoundedBox(pt.w, 0.024 * S, pt.len, 0.008 * S, 2, 2.5), matBarrel);
            pMesh.position.set(
                L.lensX + Math.cos(pt.ang) * rHood,
                L.lensY + Math.sin(pt.ang) * rHood,
                hoodBaseZ + 0.032 * S + pt.len * 0.5
            );
            pMesh.rotation.z = pt.ang - Math.PI * 0.5;
            animGroup.add(pMesh);
            cameraParts.push(pMesh);
        });
    }

    // ---- 8. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.prismTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('optic_rail', animGroup, [L.prismX, L.hotShoeTopY, L.prismZ - 0.008 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addAutoCollider(cameraParts, { name: 'col_dslr_camera', type: 'box', parentNode: animGroup, layer: 'prop' });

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