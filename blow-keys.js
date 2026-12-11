// Asset: blow_keys | Pack: music_stage | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'blow_keys',
    name: 'Blow Keys',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'openable_lid', 'playable_keybed'],
    sceneTags: ['melodica', 'blow_keys', 'instrument', 'keyboard', 'music', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sky_ivory', options: ['sky_ivory', 'coral_retro', 'midnight_stage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyCount: { type: 'select', group: 'proportion', default: '32_standard', options: ['25_compact', '32_standard', '37_stage'] },
        tubeStyle: { type: 'select', group: 'structure', default: 'flex_hose', options: ['flex_hose', 'short_mouthpiece', 'dual_kit'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sky Blue 32-Key', values: { colorway: 'sky_ivory', accentColor: '', keyCount: '32_standard', tubeStyle: 'flex_hose', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 25-Key Direct', values: { colorway: 'coral_retro', accentColor: '', keyCount: '25_compact', tubeStyle: 'short_mouthpiece', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro 37-Key Dual Kit', values: { colorway: 'midnight_stage', accentColor: '', keyCount: '37_stage', tubeStyle: 'dual_kit', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Stage Night Session', values: { colorway: 'midnight_stage', accentColor: '#00E5FF', keyCount: '32_standard', tubeStyle: 'dual_kit', openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Coral 37-Key', values: { colorway: 'coral_retro', accentColor: '#FF9E2C', keyCount: '37_stage', tubeStyle: 'short_mouthpiece', openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_stage_amp', 'retro_drum_machine', 'folding_music_stand', 'vinyl_stage_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sky_ivory', 'coral_retro', 'midnight_stage'], 'sky_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyCount = pick(options.keyCount, ['25_compact', '32_standard', '37_stage'], '32_standard');
    const tubeStyle = pick(options.tubeStyle, ['flex_hose', 'short_mouthpiece', 'dual_kit'], 'flex_hose');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, keyCount, tubeStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sky_ivory: { body: '#3B8FD6', trim: '#23384E', ivory: '#FFF6E5', ebony: '#262B33', brass: '#D4A24C', rubber: '#333942', leather: '#7A4B2A', glow: '#00E5FF' },
        coral_retro: { body: '#D9544D', trim: '#3B2828', ivory: '#FFF3DC', ebony: '#242226', brass: '#DEB058', rubber: '#363234', leather: '#5E3820', glow: '#FF9E2C' },
        midnight_stage: { body: '#2E3542', trim: '#1B2029', ivory: '#F5F2EB', ebony: '#181B21', brass: '#D4A24C', rubber: '#22262E', leather: '#4D3320', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.sky_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const KEY_SPECS = {
        '25_compact': { whiteCount: 15, startOffset: 0 },
        '32_standard': { whiteCount: 19, startOffset: 3 },
        '37_stage': { whiteCount: 22, startOffset: 3 }
    };
    const kSpec = KEY_SPECS[keyCount] || KEY_SPECS['32_standard'];
    const keyPitch = 0.022 * S;
    const keybedW = kSpec.whiteCount * keyPitch;
    const bodyW = keybedW + 0.056 * S;
    const bodyD = 0.175 * S;
    const footH = 0.012 * S;
    const bodyH = 0.052 * S;
    const bodyBaseY = footH;
    const bodyTopY = bodyBaseY + bodyH;
    const reedBayD = 0.068 * S;
    const reedCenterZ = -bodyD * 0.5 + reedBayD * 0.5 + 0.012 * S;
    const lidD = reedBayD + 0.010 * S;
    const lidH = 0.016 * S;
    const lidHingeZ = reedCenterZ - lidD * 0.5;
    const keybedD = 0.092 * S;
    const keybedCenterZ = bodyD * 0.5 - keybedD * 0.5 - 0.008 * S;

    const L = strictLayout({
        S,
        whiteCount: kSpec.whiteCount,
        startOffset: kSpec.startOffset,
        keyPitch,
        keybedW,
        bodyW,
        bodyD,
        bodyH,
        footH,
        bodyBaseY,
        bodyTopY,
        bodyCenterY: bodyBaseY + bodyH * 0.5,
        reedBayW: keybedW - 0.016 * S,
        reedBayD,
        reedCenterZ,
        reedFloorY: bodyTopY - 0.018 * S,
        lidW: keybedW - 0.006 * S,
        lidD,
        lidH,
        lidHingeY: bodyTopY + 0.004 * S,
        lidHingeZ,
        keybedD,
        keybedCenterZ,
        keybedFloorY: bodyTopY - 0.012 * S,
        whiteKeyW: keyPitch - 0.0026 * S,
        whiteKeyD: 0.084 * S,
        whiteKeyH: 0.018 * S,
        blackKeyW: keyPitch * 0.58,
        blackKeyD: 0.052 * S,
        blackKeyH: 0.016 * S,
        drainStroke: 0.012 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_bk_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.04, weathering: 'none' });
    const matTrim = makeMat('mat_bk_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines' });
    const matIvory = makeMat('mat_bk_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.22, metalness: 0.02, weathering: 'none' });
    const matEbony = makeMat('mat_bk_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.34, metalness: 0.04, weathering: 'none' });
    const matBrass = makeMat('mat_bk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_bk_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matRubber = makeMat('mat_bk_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matLeather = makeMat('mat_bk_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_bk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_bk_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLOW KEYS', 32, h * 0.44, w * 0.62);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(`MK-I · ${L.whiteCount + (L.whiteCount === 15 ? 10 : L.whiteCount === 19 ? 13 : 15)}K`, 34, h * 0.78, w * 0.54);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 28; i++) {
            const px = w * 0.68 + (i / 28) * (w * 0.26);
            const py = h * 0.50 + Math.sin(i * 0.72) * (h * 0.22) * Math.sin((i / 28) * Math.PI);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sky_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bk_body) matByName.mat_bk_body.color.set(p.body);
        if (matByName.mat_bk_trim) matByName.mat_bk_trim.color.set(p.trim);
        if (matByName.mat_bk_ivory) matByName.mat_bk_ivory.color.set(p.ivory);
        if (matByName.mat_bk_ebony) matByName.mat_bk_ebony.color.set(p.ebony);
        if (matByName.mat_bk_brass) matByName.mat_bk_brass.color.set(p.brass);
        if (matByName.mat_bk_rubber) matByName.mat_bk_rubber.color.set(p.rubber);
        if (matByName.mat_bk_leather) matByName.mat_bk_leather.color.set(p.leather);
        if (matByName.mat_bk_glow) {
            matByName.mat_bk_glow.color.set(g);
            setDayEmissive(matByName.mat_bk_glow, g, 0.22);
            setNightEmissive(matByName.mat_bk_glow, g, 1.55);
        }
    });

    const bodyLower = markNamedPart(makeMesh(
        'blow_keys_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, 2, L.smoothness)),
        matBody
    ));
    bodyLower.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyLower);

    const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.72, L.bodyD * 0.88, 0.005 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const bumper = makeMesh(`chassis_bumper_${sgn > 0 ? 'r' : 'l'}`, sideTrimGeo, matTrim);
        bumper.position.set(sgn * (L.bodyW * 0.5 - 0.002 * S), L.bodyCenterY, 0);
        animGroup.add(bumper);
    }
    sideTrimGeo.dispose();

    const rFootTop = 0.013 * S;
    const rFootBot = 0.016 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFootBot, 0], [rFootBot, 0.005 * S], [rFootTop, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`rubber_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), 0, sz * (L.bodyD * 0.5 - 0.028 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const keybedWell = markNamedPart(makeMesh(
        'keybed_recess_well',
        makeRecessedPanel(L.keybedW + 0.014 * S, 0.016 * S, L.keybedD, 0.007 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' }),
        matTrim
    ));
    keybedWell.position.set(0, L.bodyTopY - 0.006 * S, L.keybedCenterZ);
    animGroup.add(keybedWell);

    const reedWell = markNamedPart(makeMesh(
        'reed_chamber_bay',
        makeRecessedPanel(L.reedBayW, 0.020 * S, L.reedBayD, 0.008 * S, 0.015 * S, 0.003 * S, { upAxis: '+y' }),
        matTrim
    ));
    reedWell.position.set(0, L.bodyTopY - 0.007 * S, L.reedCenterZ);
    animGroup.add(reedWell);

    const reedPlate = markNamedPart(makeMesh(
        'brass_reed_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.reedBayW - 0.022 * S, 0.006 * S, L.reedBayD - 0.022 * S, 0.002 * S, 1, 2.5)),
        matBrass
    ));
    reedPlate.position.set(0, L.reedFloorY + 0.005 * S, L.reedCenterZ);
    animGroup.add(reedPlate);

    const tongueCount = Math.min(12, Math.floor(L.whiteCount * 0.6));
    const tongueGeo = makeRoundedBox(0.006 * S, 0.004 * S, L.reedBayD * 0.46, 0.001 * S, 1, 2.4);
    for (let i = 0; i < tongueCount; i++) {
        const u = tongueCount > 1 ? (i / (tongueCount - 1)) - 0.5 : 0;
        const tongue = makeMesh(`reed_tongue_${i + 1}`, tongueGeo, matSteel);
        tongue.position.set(u * (L.reedBayW - 0.056 * S), L.reedFloorY + 0.009 * S, L.reedCenterZ);
        animGroup.add(tongue);
    }
    tongueGeo.dispose();

    const ledRail = makeMesh(
        'breath_led_strip',
        makeRoundedBox(L.keybedW * 0.72, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.5),
        matGlow,
        false
    );
    ledRail.position.set(0, L.bodyTopY + 0.002 * S, L.keybedCenterZ - L.keybedD * 0.5 - 0.004 * S);
    animGroup.add(ledRail);

    const whiteKeyGeo = makeRoundedBox(L.whiteKeyW, L.whiteKeyH, L.whiteKeyD, 0.003 * S, 1, 2.4);
    const blackKeyGeo = makeRoundedBox(L.blackKeyW, L.blackKeyH, L.blackKeyD, 0.0025 * S, 1, 2.4);
    const keyStartX = -L.keybedW * 0.5 + L.keyPitch * 0.5;
    const whiteKeyY = L.keybedFloorY + L.whiteKeyH * 0.5 + 0.004 * S;
    const blackKeyY = L.keybedFloorY + L.whiteKeyH + L.blackKeyH * 0.5 + 0.001 * S;
    const blackKeyZ = L.keybedCenterZ - (L.whiteKeyD - L.blackKeyD) * 0.5 - 0.003 * S;
    let blackIdx = 0;

    for (let i = 0; i < L.whiteCount; i++) {
        const kx = keyStartX + i * L.keyPitch;
        const wk = makeMesh(`white_key_${i + 1}`, whiteKeyGeo, matIvory);
        wk.position.set(kx, whiteKeyY, L.keybedCenterZ + 0.002 * S);
        animGroup.add(wk);

        const scaleDeg = (i + L.startOffset) % 7;
        if (i < L.whiteCount - 1 && (scaleDeg === 0 || scaleDeg === 1 || scaleDeg === 3 || scaleDeg === 4 || scaleDeg === 5)) {
            blackIdx += 1;
            const bk = makeMesh(`black_key_${blackIdx}`, blackKeyGeo, matEbony);
            bk.position.set(kx + L.keyPitch * 0.5, blackKeyY, blackKeyZ);
            animGroup.add(bk);
        }
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    const rearVent = markNamedPart(makeMesh(
        'rear_acoustic_louver',
        makeRecessedPanel(L.bodyW * 0.56, L.bodyH * 0.56, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearVent.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 + 0.003 * S);
    animGroup.add(rearVent);

    const strapPts = [
        [-L.bodyW * 0.24, L.bodyBaseY + 0.010 * S, -L.bodyD * 0.36],
        [-L.bodyW * 0.14, L.bodyBaseY + 0.004 * S, -L.bodyD * 0.5 - 0.016 * S],
        [0, L.bodyBaseY + 0.004 * S, -L.bodyD * 0.5 - 0.022 * S],
        [L.bodyW * 0.14, L.bodyBaseY + 0.004 * S, -L.bodyD * 0.5 - 0.016 * S],
        [L.bodyW * 0.24, L.bodyBaseY + 0.010 * S, -L.bodyD * 0.36]
    ];
    const handStrap = markNamedPart(makeMesh(
        'rear_hand_strap',
        makeTaperedTube(strapPts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] }),
        matLeather
    ));
    animGroup.add(handStrap);

    const dRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(`strap_bracket_${sgn > 0 ? 'r' : 'l'}`, dRingGeo, matBrass);
        bracket.position.set(sgn * L.bodyW * 0.24, L.bodyBaseY + 0.016 * S, -L.bodyD * 0.5 + 0.002 * S);
        animGroup.add(bracket);
    }
    dRingGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const lidShell = markNamedPart(makeMesh(
        'acoustic_lid_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.006 * S, 2, L.smoothness)),
        matBody
    ));
    lidShell.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
    lidOff.add(lidShell);

    const lidWindowFrame = makeMesh(
        'lid_reed_window_frame',
        makeRecessedPanel(L.lidW * 0.36, 0.009 * S, L.lidD * 0.58, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' }),
        matBrass
    );
    lidWindowFrame.position.set(L.lidW * 0.24, L.lidH + 0.002 * S, L.lidD * 0.52);
    lidOff.add(lidWindowFrame);

    const lidGlass = makeMesh(
        'lid_reed_window_glass',
        makeRoundedBox(L.lidW * 0.32, 0.004 * S, L.lidD * 0.44, 0.001 * S, 1, 2.4),
        matGlass,
        false
    );
    lidGlass.position.set(L.lidW * 0.24, L.lidH + 0.004 * S, L.lidD * 0.52);
    lidOff.add(lidGlass);

    const lidClasp = makeMesh(
        'lid_front_clasp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    lidClasp.position.set(0, L.lidH * 0.45, L.lidD + 0.003 * S);
    lidOff.add(lidClasp);

    const rPin = 0.005 * S;
    const hingePinGeo = makeLatheProfile([[0, -0.014 * S], [rPin, -0.014 * S], [rPin, 0.014 * S], [0, 0.014 * S]], 8);
    for (const sgn of [-1, 1]) {
        const pin = makeMesh(`lid_hinge_pin_${sgn > 0 ? 'r' : 'l'}`, hingePinGeo, matSteel);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(sgn * (L.lidW * 0.34), L.lidHingeY, L.lidHingeZ);
        animGroup.add(pin);
    }
    hingePinGeo.dispose();

    mountSurfaceDecal('blow_keys_badge_decal', lidShell, matBadge, [L.lidW * 0.40, L.lidD * 0.58], {
        face: '+y',
        offsetUV: [-L.lidW * 0.22, 0],
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: lidOff
    });

    const intakePivot = markNamedPart(mountPivotAtLocal('intake_pivot', animGroup, [-L.bodyW * 0.5, L.bodyCenterY + 0.004 * S, L.reedCenterZ], {
        role: 'mouthpiece_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
        limitsDeg: { y: [-35, 35], z: [-25, 25] }
    }));

    const rCollarOuter = 0.014 * S;
    const rCollarNeck = 0.010 * S;
    const collarGeo = makeLatheProfile([
        [0, -0.012 * S], [rCollarOuter, -0.012 * S], [rCollarOuter, 0.006 * S],
        [rCollarNeck, 0.010 * S], [rCollarNeck, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const intakeCollar = markNamedPart(makeMesh('brass_intake_collar', collarGeo, matBrass));
    intakeCollar.rotation.z = Math.PI * 0.5;
    intakePivot.add(intakeCollar);
    collarGeo.dispose();

    if (tubeStyle === 'flex_hose' || tubeStyle === 'dual_kit') {
        const hosePts = [
            [-0.020 * S, 0, 0],
            [-0.088 * S, 0.010 * S, 0.032 * S],
            [-0.125 * S, 0.030 * S, 0.095 * S],
            [-0.092 * S, 0.044 * S, 0.155 * S],
            [-0.036 * S, 0.050 * S, 0.185 * S]
        ];
        const hoseMesh = markNamedPart(makeMesh(
            'flex_blow_hose',
            makeTaperedTube(hosePts, [0.010 * S, 0.0105 * S, 0.0105 * S, 0.010 * S, 0.009 * S], 22, 10),
            matRubber
        ));
        intakePivot.add(hoseMesh);

        const tipFerrule = makeMesh(
            'hose_tip_ferrule',
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        tipFerrule.position.set(-0.032 * S, 0.050 * S, 0.186 * S);
        intakePivot.add(tipFerrule);

        const hoseMouthpiece = markNamedPart(makeMesh(
            'hose_mouthpiece_tip',
            bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.020 * S, 0.004 * S, 2, 2.4)),
            matIvory
        ));
        hoseMouthpiece.position.set(-0.010 * S, 0.050 * S, 0.190 * S);
        hoseMouthpiece.rotation.y = -0.18;
        intakePivot.add(hoseMouthpiece);
    }

    if (tubeStyle === 'short_mouthpiece') {
        const swanPts = [
            [-0.018 * S, 0, 0],
            [-0.046 * S, 0.008 * S, 0.018 * S],
            [-0.064 * S, 0.016 * S, 0.046 * S]
        ];
        const shortNeck = markNamedPart(makeMesh(
            'short_mouthpiece_neck',
            makeTaperedTube(swanPts, [0.010 * S, 0.009 * S, 0.008 * S], 12, 10),
            matIvory
        ));
        const shortTip = makeMesh(
            'short_mouthpiece_lip',
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.011 * S, 0.032 * S, 0.004 * S, 2, 2.4)),
            matIvory
        );
        shortTip.position.set(-0.070 * S, 0.018 * S, 0.060 * S);
        shortTip.rotation.y = 0.42;
        intakePivot.add(shortNeck, shortTip);
    }

    if (tubeStyle === 'dual_kit') {
        const holsterClip = makeMesh(
            'spare_mouthpiece_holster',
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        holsterClip.position.set(L.bodyW * 0.36, L.bodyCenterY + 0.002 * S, -L.bodyD * 0.5 - 0.008 * S);
        const sparePiece = makeMesh(
            'spare_short_mouthpiece',
            bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.4)),
            matIvory
        );
        sparePiece.position.set(L.bodyW * 0.36, L.bodyCenterY + 0.002 * S, -L.bodyD * 0.5 - 0.014 * S);
        animGroup.add(holsterClip, sparePiece);
    }

    const drainPivot = markNamedPart(mountPivotAtLocal('drain_valve_pivot', animGroup, [L.bodyW * 0.5, L.bodyCenterY - 0.004 * S, L.reedCenterZ], {
        role: 'drain_valve', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.drainStroke, 0] }, defaultOpenRatio: 0
    }));
    const rValve = 0.009 * S;
    const valveGeo = makeLatheProfile([
        [0, -0.010 * S], [rValve * 0.72, -0.010 * S], [rValve * 0.72, 0.008 * S],
        [rValve, 0.010 * S], [rValve, 0.017 * S], [0, 0.018 * S]
    ], 10);
    const drainBtn = markNamedPart(makeMesh('condensation_drain_button', valveGeo, matSteel));
    drainBtn.rotation.z = -Math.PI * 0.5;
    drainPivot.add(drainBtn);
    valveGeo.dispose();

    const jewelGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const statusJewel = makeMesh('stage_status_jewel', jewelGeo, matGlow, false);
    statusJewel.position.set(L.bodyW * 0.5 - 0.020 * S, L.bodyTopY + 0.002 * S, L.reedCenterZ);
    animGroup.add(statusJewel);
    jewelGeo.dispose();

    makeStrutBetween(
        'rear_music_clip_wire_l',
        [-L.bodyW * 0.16, L.bodyTopY - 0.004 * S, -L.bodyD * 0.5 + 0.010 * S],
        [-L.bodyW * 0.14, L.bodyTopY + 0.032 * S, -L.bodyD * 0.5 - 0.012 * S],
        0.0028 * S, matSteel, { parent: animGroup, embed: 0.006 * S }
    );
    makeStrutBetween(
        'rear_music_clip_wire_r',
        [L.bodyW * 0.16, L.bodyTopY - 0.004 * S, -L.bodyD * 0.5 + 0.010 * S],
        [L.bodyW * 0.14, L.bodyTopY + 0.032 * S, -L.bodyD * 0.5 - 0.012 * S],
        0.0028 * S, matSteel, { parent: animGroup, embed: 0.006 * S }
    );
    makeStrutBetween(
        'rear_music_clip_top',
        [-L.bodyW * 0.14, L.bodyTopY + 0.032 * S, -L.bodyD * 0.5 - 0.012 * S],
        [L.bodyW * 0.14, L.bodyTopY + 0.032 * S, -L.bodyD * 0.5 - 0.012 * S],
        0.0028 * S, matSteel, { parent: animGroup, embed: 0.003 * S }
    );

    addSocket('tabletop_center', animGroup, [0, L.bodyTopY, L.keybedCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.reedFloorY + 0.006 * S, L.reedCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('mouthpiece_port', intakePivot, [-0.026 * S, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_blow_keys_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_blow_keys_lid', type: 'box', parentNode: lidPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}