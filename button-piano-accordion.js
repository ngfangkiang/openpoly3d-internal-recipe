// Asset: button_piano_accordion | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Hybrid button-piano accordion with articulated pleated bellows, 20-key treble piano board,
// 24-button Stradella bass matrix, recessed chrome grille, and rear leather harness straps.

export const meta = {
    id: 'button_piano_accordion',
    name: 'Button Piano Accordion',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'expandable_bellows', 'stage_prop'],
    sceneTags: ['accordion', 'music', 'instrument', 'piano', 'stage', 'folk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_pearl', options: ['crimson_pearl', 'emerald_vintage', 'ebony_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pleatCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasShoulderStraps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Pearl Concert', values: { colorway: 'crimson_pearl', accentColor: '', pleatCount: 7, hasShoulderStraps: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Folk Student', values: { colorway: 'emerald_vintage', accentColor: '', pleatCount: 5, hasShoulderStraps: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Maestro Expanded', values: { colorway: 'ebony_gold', accentColor: '', pleatCount: 9, hasShoulderStraps: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stage Spotlight Encore', values: { colorway: 'crimson_pearl', accentColor: '#FF9E2C', pleatCount: 7, hasShoulderStraps: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emerald Studio Display', values: { colorway: 'emerald_vintage', accentColor: '#00E5FF', pleatCount: 8, hasShoulderStraps: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_stage_microphone', 'concert_music_stand', 'wooden_acoustic_stool', 'classic_tube_amplifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_pearl', 'emerald_vintage', 'ebony_gold'], 'crimson_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pleatCount = clampInt(options.pleatCount, 5, 9, 7);
    const hasShoulderStraps = options.hasShoulderStraps !== undefined ? Boolean(options.hasShoulderStraps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pleatCount, hasShoulderStraps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_pearl: { body: '#B82538', bellows: '#232028', inner: '#E6C98A', metal: '#CFD7E0', leather: '#4E301C', glow: '#FF9E2C' },
        emerald_vintage: { body: '#1F6E52', bellows: '#1C2624', inner: '#E8D59E', metal: '#D4A24C', leather: '#5A3A22', glow: '#00E5FF' },
        ebony_gold: { body: '#272B34', bellows: '#2E1E24', inner: '#D8A94E', metal: '#D8A94E', leather: '#3A2316', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pleatCount,
        hasShoulderStraps: hasShoulderStraps ? 1 : 0,
        footH: 0.032 * S,
        rFoot: 0.018 * S,
        bodyH: 0.48 * S,
        bodyD: 0.23 * S,
        trebleW: 0.165 * S,
        bassW: 0.150 * S,
        bellowsBaseW: 0.195 * S,
        bellowsStroke: 0.135 * S,
        bellowsH: 0.425 * S,
        bellowsD: 0.205 * S,
        keyBedW: 0.088 * S,
        keyBedH: 0.415 * S,
        keyBedD: 0.068 * S,
        rBtn: 0.0085 * S,
        rPip: 0.0055 * S,
        rSnap: 0.007 * S,
        rWheel: 0.020 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const bodyCenterY = L.footH + L.bodyH * 0.5;
    const activeBellowsW = L.bellowsBaseW + openAmount * L.bellowsStroke;
    const trebleInnerX = -L.bellowsBaseW * 0.5;
    const trebleCenterX = trebleInnerX - L.trebleW * 0.5;
    const bassPivotX = L.bellowsBaseW * 0.5;

    const matBody = makeMat('mat_acc_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.08,
        clearcoat: 0.72, clearcoatRoughness: 0.14
    });
    const matBellows = makeMat('mat_acc_bellows', 'cloth_accent', {
        color: pal.bellows, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBellowsInner = makeMat('mat_acc_bellows_inner', 'secondary_trim', {
        color: pal.inner, roughness: 0.76, metalness: 0.04, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_acc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_acc_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matIvory = makeMat('mat_acc_ivory', 'primary_surface', {
        color: '#FAF3E3', roughness: 0.16, metalness: 0.02
    });
    const matEbony = makeMat('mat_acc_ebony', 'secondary_trim', {
        color: '#1E2128', roughness: 0.18, metalness: 0.04
    });
    const matRubber = makeMat('mat_acc_rubber', 'secondary_trim', {
        color: '#252830', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_acc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_acc_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B1E26';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#E4C16F';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#B89342';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(26, 26, w - 52, h - 52, 14);
        ctx.stroke();
        ctx.fillStyle = '#FFF5DC';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAESTRO', w * 0.5, h * 0.44, w - 96);
        ctx.fillStyle = '#E4C16F';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CONCERTINA · MILANO', w * 0.5, h * 0.74, w - 104);
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_acc_body) matByName.mat_acc_body.color.set(p.body);
        if (matByName.mat_acc_bellows) matByName.mat_acc_bellows.color.set(p.bellows);
        if (matByName.mat_acc_bellows_inner) matByName.mat_acc_bellows_inner.color.set(p.inner);
        if (matByName.mat_acc_metal) matByName.mat_acc_metal.color.set(p.metal);
        if (matByName.mat_acc_leather) matByName.mat_acc_leather.color.set(p.leather);
        if (matByName.mat_acc_glow) {
            matByName.mat_acc_glow.color.set(g);
            setDayEmissive(matByName.mat_acc_glow, g, 0.18);
            setNightEmissive(matByName.mat_acc_glow, g, 1.55);
        }
    });

    // 1. TREBLE CASING (Stationary -X Side)
    const trebleBody = markNamedPart(makeMesh(
        'treble_casing_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trebleW, L.bodyH, L.bodyD, 0.022 * S, 3, L.smooth)),
        matBody
    ));
    trebleBody.position.set(trebleCenterX, bodyCenterY, 0);
    animGroup.add(trebleBody);

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const capTrim = makeMesh(
            `treble_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trebleW + 0.012 * S, 0.022 * S, L.bodyD + 0.012 * S, 0.008 * S, 2, 2.5)),
            matMetal
        );
        capTrim.position.set(trebleCenterX, bodyCenterY + sy * (L.bodyH * 0.5 - 0.024 * S), 0);
        animGroup.add(capTrim);
    }

    // Ornate Recessed Chrome Treble Grille (+Z Face)
    const grilleW = L.trebleW * 0.56;
    const grilleH = L.bodyH * 0.72;
    const grilleD = 0.036 * S;
    const grilleX = trebleCenterX + L.trebleW * 0.16;
    const grilleZ = L.bodyD * 0.5 + grilleD * 0.5 - 0.010 * S;
    const trebleGrille = markNamedPart(makeMesh(
        'treble_chrome_grille',
        makeRecessedPanel(grilleW, grilleH, grilleD, 0.014 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }),
        matMetal
    ));
    trebleGrille.position.set(grilleX, bodyCenterY, grilleZ);
    animGroup.add(trebleGrille);

    const grilleBack = makeMesh(
        'treble_grille_mesh_back',
        makeRoundedBox(grilleW - 0.024 * S, grilleH - 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.5),
        matRubber
    );
    grilleBack.position.set(grilleX, bodyCenterY, grilleZ - 0.006 * S);
    animGroup.add(grilleBack);

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(grilleW - 0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
        const ly = bodyCenterY - grilleH * 0.34 + i * (grilleH * 0.62 / 5);
        const louver = makeMesh(`treble_grille_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(grilleX, ly, grilleZ + 0.008 * S);
        louver.rotation.x = 0.22;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Vintage Crest Plaque + 512px Canvas Decal
    const crestPlate = markNamedPart(makeMesh(
        'treble_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.5)),
        matMetal
    ));
    crestPlate.position.set(grilleX, bodyCenterY + grilleH * 0.36, grilleZ + 0.016 * S);
    animGroup.add(crestPlate);
    mountSurfaceDecal('accordion_crest_decal', crestPlate, matCrestDecal, [0.080 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 2. TREBLE PIANO KEYBOARD (-X Front Edge)
    const keyBedX = trebleCenterX - L.trebleW * 0.42;
    const keyBedZ = L.bodyD * 0.5 + L.keyBedD * 0.26;
    const keyBed = markNamedPart(makeMesh(
        'treble_keyboard_bed',
        makeRoundedBox(L.keyBedW, L.keyBedH, L.keyBedD, 0.012 * S, 2, 2.4),
        matBody
    ));
    keyBed.position.set(keyBedX, bodyCenterY, keyBedZ);
    animGroup.add(keyBed);

    for (const sy of [-1, 1]) {
        const cheek = makeMesh(
            `keyboard_cheek_${sy > 0 ? 'top' : 'bot'}`,
            makeRoundedBox(L.keyBedW + 0.014 * S, 0.022 * S, L.keyBedD + 0.016 * S, 0.007 * S, 2, 2.4),
            matBody
        );
        cheek.position.set(keyBedX - 0.004 * S, bodyCenterY + sy * (L.keyBedH * 0.5 + 0.006 * S), keyBedZ + 0.004 * S);
        animGroup.add(cheek);
    }

    const whiteKeyCount = 12;
    const keySpanH = L.keyBedH - 0.020 * S;
    const whiteKeyPitch = keySpanH / whiteKeyCount;
    const whiteKeyGeo = makeRoundedBox(0.068 * S, whiteKeyPitch * 0.86, 0.024 * S, 0.004 * S, 1, 2.5);
    const blackKeyGeo = makeRoundedBox(0.042 * S, whiteKeyPitch * 0.56, 0.022 * S, 0.003 * S, 1, 2.5);
    const blackKeySlots = [0, 1, 3, 4, 5, 7, 8, 10];

    for (let i = 0; i < whiteKeyCount; i++) {
        const ky = bodyCenterY - keySpanH * 0.5 + (i + 0.5) * whiteKeyPitch;
        const wKey = makeMesh(`piano_white_key_${i + 1}`, whiteKeyGeo, matIvory);
        wKey.position.set(keyBedX - 0.010 * S, ky, keyBedZ + L.keyBedD * 0.5 + 0.006 * S);
        animGroup.add(wKey);
    }
    for (let bi = 0; bi < blackKeySlots.length; bi++) {
        const slot = blackKeySlots[bi];
        const by = bodyCenterY - keySpanH * 0.5 + (slot + 1.0) * whiteKeyPitch;
        const bKey = makeMesh(`piano_black_key_${bi + 1}`, blackKeyGeo, matEbony);
        bKey.position.set(keyBedX + 0.006 * S, by, keyBedZ + L.keyBedD * 0.5 + 0.020 * S);
        animGroup.add(bKey);
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    // Treble Register Switches & Backlit Pips
    const regStripX = keyBedX + L.keyBedW * 0.5 + 0.014 * S;
    const regStripZ = L.bodyD * 0.5 + 0.012 * S;
    const regRail = makeMesh('treble_register_rail', makeRoundedBox(0.024 * S, 0.24 * S, 0.018 * S, 0.005 * S, 1, 2.5), matMetal);
    regRail.position.set(regStripX, bodyCenterY, regStripZ);
    animGroup.add(regRail);

    const regBtnGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const pipGeo = new THREE.SphereGeometry(L.rPip, 8, 6);
    for (let r = 0; r < 5; r++) {
        const ry = bodyCenterY - 0.088 * S + r * 0.044 * S;
        const rBtn = makeMesh(`treble_register_btn_${r + 1}`, regBtnGeo, r % 2 === 0 ? matIvory : matEbony);
        rBtn.position.set(regStripX, ry, regStripZ + 0.010 * S);
        const rPip = makeMesh(`treble_register_pip_${r + 1}`, pipGeo, matGlow, false);
        rPip.position.set(regStripX, ry, regStripZ + 0.019 * S);
        animGroup.add(rBtn, rPip);
    }
    regBtnGeo.dispose();

    // Articulated Master Palm Register Lever (Zeroed Hinge Pivot)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [keyBedX - L.keyBedW * 0.5 - 0.004 * S, bodyCenterY, keyBedZ + 0.010 * S], {
        role: 'master_register_lever', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [0, 22] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [0, 0, openAmount * 0.24] });
    const leverBar = markNamedPart(makeMesh('master_palm_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.21 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matMetal));
    leverBar.position.set(-0.008 * S, 0, 0);
    leverOff.add(leverBar);

    // 3. ARTICULATED PLEATED BELLOWS (Spans -X Treble to +X Bass across openAmount)
    const pleatPitch = activeBellowsW / L.pleatCount;
    const pleatThick = Math.min(pleatPitch * 0.52, 0.018 * S);
    const gussetThick = pleatPitch + 0.012 * S;
    const outerPleatGeo = makeRoundedBox(pleatThick, L.bellowsH, L.bellowsD, 0.007 * S, 2, 2.4);
    const innerGussetGeo = makeRoundedBox(gussetThick, L.bellowsH - 0.026 * S, L.bellowsD - 0.026 * S, 0.006 * S, 1, 2.5);
    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(pleatThick + 0.004 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5));

    // Anchor end gussets deeply into treble & bass casings so zero gap appears
    const endAnchorW = 0.032 * S;
    const anchorGeo = makeRoundedBox(endAnchorW, L.bellowsH - 0.024 * S, L.bellowsD - 0.024 * S, 0.006 * S, 1, 2.5);
    const anchorL = makeMesh('bellows_anchor_treble', anchorGeo, matBellowsInner);
    anchorL.position.set(trebleInnerX + 0.004 * S, bodyCenterY, 0);
    const anchorR = makeMesh('bellows_anchor_bass', anchorGeo, matBellowsInner);
    anchorR.position.set(trebleInnerX + activeBellowsW - 0.004 * S, bodyCenterY, 0);
    animGroup.add(anchorL, anchorR);
    anchorGeo.dispose();

    for (let p = 0; p < L.pleatCount; p++) {
        const px = trebleInnerX + (p + 0.5) * pleatPitch;
        const pleat = makeMesh(`bellows_pleat_${p + 1}`, outerPleatGeo, matBellows);
        pleat.position.set(px, bodyCenterY, 0);
        animGroup.add(pleat);

        if (p < L.pleatCount - 1) {
            const gx = px + pleatPitch * 0.5;
            const gusset = makeMesh(`bellows_gusset_${p + 1}`, innerGussetGeo, matBellowsInner);
            gusset.position.set(gx, bodyCenterY, 0);
            animGroup.add(gusset);
        }

        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cTag = `${p + 1}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`;
                const guard = makeMesh(`bellows_corner_${cTag}`, cornerGuardGeo, matMetal);
                guard.position.set(px, bodyCenterY + sy * (L.bellowsH * 0.5 - 0.008 * S), sz * (L.bellowsD * 0.5 - 0.008 * S));
                animGroup.add(guard);
            }
        }
    }
    outerPleatGeo.dispose();
    innerGussetGeo.dispose();
    cornerGuardGeo.dispose();

    // Top & Bottom Leather Bellows Clasp Straps (mounted on treble edge)
    const snapGeo = new THREE.SphereGeometry(L.rSnap, 8, 6);
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const strap = makeMesh(`bellows_clasp_strap_${tag}`, makeRoundedBox(0.056 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.5), matLeather);
        strap.position.set(trebleInnerX + 0.010 * S, bodyCenterY + sy * (L.bodyH * 0.5 + 0.004 * S), 0);
        const snap = makeMesh(`bellows_clasp_snap_${tag}`, snapGeo, matMetal);
        snap.position.set(trebleInnerX - 0.012 * S, bodyCenterY + sy * (L.bodyH * 0.5 + 0.010 * S), 0);
        animGroup.add(strap, snap);
    }
    snapGeo.dispose();

    // 4. SLIDING BASS CASING (+X Side, Prismatic Hinge Mechanism)
    const bellowsPivot = markNamedPart(mountPivotAtLocal('drawer_bellows_pivot', animGroup, [bassPivotX, bodyCenterY, 0], {
        role: 'bellows_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.bellowsStroke] }, defaultOpenRatio: openAmount
    }));
    const bellowsOff = makeOffsetGroup(bellowsPivot, 'bellows_slide_offset', { pos: [openAmount * L.bellowsStroke, 0, 0] });

    const bassLocalX = L.bassW * 0.5;
    const bassBody = markNamedPart(makeMesh(
        'bass_casing_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bassW, L.bodyH * 0.94, L.bodyD * 0.96, 0.020 * S, 3, L.smooth)),
        matBody
    ));
    bassBody.position.set(bassLocalX, -L.bodyH * 0.03, 0);
    bellowsOff.add(bassBody);

    for (const sy of [-1, 1]) {
        const bTrim = makeMesh(
            `bass_trim_${sy > 0 ? 'top' : 'bot'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bassW + 0.012 * S, 0.020 * S, L.bodyD * 0.96 + 0.012 * S, 0.007 * S, 2, 2.5)),
            matMetal
        );
        bTrim.position.set(bassLocalX, -L.bodyH * 0.03 + sy * (L.bodyH * 0.47 - 0.022 * S), 0);
        bellowsOff.add(bTrim);
    }

    // Recessed Stradella Bass Button Board (+Z Face)
    const btnPlateW = L.bassW * 0.72;
    const btnPlateH = L.bodyH * 0.68;
    const btnPlateD = 0.024 * S;
    const btnPlateZ = L.bodyD * 0.48 + btnPlateD * 0.5 - 0.008 * S;
    const bassPlate = markNamedPart(makeMesh(
        'bass_button_plate',
        makeRecessedPanel(btnPlateW, btnPlateH, btnPlateD, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
        matRubber
    ));
    bassPlate.position.set(bassLocalX + 0.006 * S, -L.bodyH * 0.03, btnPlateZ);
    bellowsOff.add(bassPlate);

    const bassBtnGeo = new THREE.SphereGeometry(L.rBtn, 8, 6);
    bassBtnGeo.scale(1.0, 1.0, 0.68);
    const cols = 4, rows = 6;
    const colSpan = btnPlateW - 0.034 * S;
    const rowSpan = btnPlateH - 0.044 * S;
    for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
            const bx = bassLocalX + 0.006 * S - colSpan * 0.5 + c * (colSpan / (cols - 1));
            const by = -L.bodyH * 0.03 - rowSpan * 0.5 + r * (rowSpan / (rows - 1)) + (c % 2 === 0 ? 0.006 * S : -0.006 * S);
            const isMarker = (c === 1 && r === 2) || (c === 1 && r === 4);
            const btn = makeMesh(`bass_button_c${c + 1}_r${r + 1}`, bassBtnGeo, isMarker ? matMetal : matIvory);
            btn.position.set(bx, by, btnPlateZ + 0.008 * S);
            bellowsOff.add(btn);
        }
    }
    bassBtnGeo.dispose();

    // Bass Air-Release Button (Top Front of Bass Casing)
    const airBtn = makeMesh('bass_air_release_btn', pipGeo, matMetal);
    airBtn.scale.set(1.6, 1.6, 1.4);
    airBtn.position.set(bassLocalX, L.bodyH * 0.36, btnPlateZ + 0.006 * S);
    bellowsOff.add(airBtn);
    pipGeo.dispose();

    // Left-Hand Leather Bass Wrist Strap (+X Outer Face)
    const bassOuterX = L.bassW;
    const wristStrapPts = [
        [bassOuterX - 0.008 * S, L.bodyH * 0.34, 0],
        [bassOuterX + 0.026 * S, L.bodyH * 0.16, 0.004 * S],
        [bassOuterX + 0.032 * S, -L.bodyH * 0.03, 0.006 * S],
        [bassOuterX + 0.026 * S, -L.bodyH * 0.22, 0.004 * S],
        [bassOuterX - 0.008 * S, -L.bodyH * 0.38, 0]
    ];
    const wristStrap = markNamedPart(makeMesh(
        'bass_wrist_strap',
        makeTaperedTube(wristStrapPts, 0.028 * S, 12, 8, { profile: 'strap', aspect: 0.26, widthHint: [0, 0, 1] }),
        matLeather
    ));
    bellowsOff.add(wristStrap);

    const wheelGeo = makeLatheProfile([
        [0, 0], [L.rWheel, 0], [L.rWheel, 0.012 * S], [L.rWheel * 0.45, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const thumbWheel = makeMesh('bass_strap_adjuster_wheel', wheelGeo, matMetal);
    thumbWheel.position.set(bassLocalX, L.bodyH * 0.44 + 0.004 * S, 0);
    bellowsOff.add(thumbWheel);
    wheelGeo.dispose();

    // 5. FOUR RUBBERIZED FLOOR FEET (2 Treble + 2 Bass, Flush at y = 0)
    const footRubberGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [0, L.footH * 0.65]
    ], 10);
    const footFerruleGeo = makeLatheProfile([
        [0, L.footH * 0.55], [L.rFoot * 0.85, L.footH * 0.55], [L.rFoot * 0.72, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
    ], 10);
    for (const sz of [-1, 1]) {
        const fz = sz * (L.bodyD * 0.34);
        const fTag = sz > 0 ? 'f' : 'b';
        const tfRub = makeMesh(`treble_foot_rubber_${fTag}`, footRubberGeo, matRubber);
        tfRub.position.set(trebleCenterX, 0, fz);
        const tfFer = makeMesh(`treble_foot_ferrule_${fTag}`, footFerruleGeo, matMetal);
        tfFer.position.set(trebleCenterX, 0, fz);
        animGroup.add(tfRub, tfFer);

        const bfRub = makeMesh(`bass_foot_rubber_${fTag}`, footRubberGeo, matRubber);
        bfRub.position.set(bassLocalX, -bodyCenterY, fz);
        const bfFer = makeMesh(`bass_foot_ferrule_${fTag}`, footFerruleGeo, matMetal);
        bfFer.position.set(bassLocalX, -bodyCenterY, fz);
        bellowsOff.add(bfRub, bfFer);
    }
    footRubberGeo.dispose();
    footFerruleGeo.dispose();

    // 6. REAR (-Z) DETAIL: BACK PAD, TUNING PANEL & OPTIONAL SHOULDER STRAPS
    const backPad = markNamedPart(makeMesh(
        'rear_bellows_pad',
        makeRoundedBox(L.trebleW * 0.84, L.bodyH * 0.78, 0.022 * S, 0.009 * S, 2, 2.3),
        matLeather
    ));
    backPad.position.set(trebleCenterX + 0.008 * S, bodyCenterY, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(backPad);

    const bassRearPanel = makeMesh(
        'bass_rear_vent_panel',
        makeRecessedPanel(L.bassW * 0.64, L.bodyH * 0.62, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
        matRubber
    );
    bassRearPanel.position.set(bassLocalX, -L.bodyH * 0.03, -L.bodyD * 0.48 - 0.002 * S);
    bellowsOff.add(bassRearPanel);

    if (hasShoulderStraps) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const sx = trebleCenterX + sgn * (L.trebleW * 0.24);
            const zBack = -L.bodyD * 0.5 - 0.008 * S;
            const brTop = makeMesh(`strap_bracket_top_${sTag}`, bracketGeo, matMetal);
            brTop.position.set(sx, bodyCenterY + L.bodyH * 0.40, zBack);
            const brBot = makeMesh(`strap_bracket_bot_${sTag}`, bracketGeo, matMetal);
            brBot.position.set(sx, bodyCenterY - L.bodyH * 0.40, zBack);
            animGroup.add(brTop, brBot);

            const strapPts = [
                [sx, bodyCenterY + L.bodyH * 0.40, zBack + 0.006 * S],
                [sx + sgn * 0.016 * S, bodyCenterY + L.bodyH * 0.18, zBack - 0.048 * S],
                [sx + sgn * 0.020 * S, bodyCenterY, zBack - 0.058 * S],
                [sx + sgn * 0.014 * S, bodyCenterY - L.bodyH * 0.20, zBack - 0.044 * S],
                [sx, bodyCenterY - L.bodyH * 0.40, zBack + 0.006 * S]
            ];
            const shoulderStrap = markNamedPart(makeMesh(
                `shoulder_strap_${sTag}`,
                makeTaperedTube(strapPts, 0.024 * S, 14, 8, { profile: 'strap', aspect: 0.28, widthHint: [1, 0, 0] }),
                matLeather
            ));
            const buckle = makeMesh(`shoulder_buckle_${sTag}`, buckleGeo, matMetal);
            buckle.position.set(sx + sgn * 0.016 * S, bodyCenterY - L.bodyH * 0.14, zBack - 0.048 * S);
            buckle.rotation.x = 0.20;
            animGroup.add(shoulderStrap, buckle);
        }
        bracketGeo.dispose();
        buckleGeo.dispose();
    }

    // 7. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('top_stack', animGroup, [trebleCenterX, L.footH + L.bodyH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [grilleX, bodyCenterY, grilleZ + 0.022 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', bellowsOff, [bassLocalX, L.bodyH * 0.44, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([trebleBody, keyBed], { name: 'col_accordion_treble', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bellowsOff, { name: 'col_accordion_bass', type: 'box', parentNode: bellowsOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}