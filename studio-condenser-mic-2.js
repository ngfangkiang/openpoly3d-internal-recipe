// Asset: studio_condenser_mic | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Hero desktop studio condenser microphone with articulated U-yoke tilt, spider shock mount,
// swing-away gooseneck pop filter, rotary gain dial, backlit VU meter, and rear XLR port.

export const meta = {
    id: 'studio_condenser_mic',
    name: 'Studio Condenser Microphone',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_microphone', 'tilt_yoke', 'swing_pop_filter', 'rotary_gain_dial'],
    sceneTags: ['microphone', 'studio', 'podcast', 'broadcast', 'creator', 'audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'studio_silver', 'mint_creator'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.18, step: 0.02 },
        hasPopFilter: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Gold Studio', values: { colorway: 'obsidian_gold', accentColor: '', standHeight: 0.12, hasPopFilter: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Mic', values: { colorway: 'studio_silver', accentColor: '', standHeight: 0.08, hasPopFilter: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Broadcast Open', values: { colorway: 'obsidian_gold', accentColor: '', standHeight: 0.18, hasPopFilter: true, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'On-Air Night Stream', values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', standHeight: 0.14, hasPopFilter: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Creator Minimal', values: { colorway: 'mint_creator', accentColor: '#00E5FF', standHeight: 0.10, hasPopFilter: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_boom_arm', 'studio_ring_light', 'studio_headphones', 'audio_mixer_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, cloneGeoSafe,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'studio_silver', 'mint_creator'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.08, 0.18, 0.12);
    const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasPopFilter, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_gold: { body: '#2B303A', trim: '#D4A24C', darkMetal: '#1F232B', grille: '#C8A458', rubber: '#1C1F24', glow: '#FF3B6B' },
        studio_silver: { body: '#D4DCE4', trim: '#B8C4D0', darkMetal: '#3A414A', grille: '#C6D0DA', rubber: '#262B32', glow: '#00E5FF' },
        mint_creator: { body: '#6EC4B4', trim: '#E8EEF2', darkMetal: '#2E3A42', grille: '#D2DCE4', rubber: '#222A30', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.092 * S,
        baseH: 0.036 * S,
        rCol: 0.014 * S,
        standH: standHeight * S,
        yokeHalfW: 0.072 * S,
        yokeArmH: 0.115 * S,
        yokeBarH: 0.018 * S,
        yokeThick: 0.014 * S,
        rMic: 0.034 * S,
        micBodyH: 0.105 * S,
        rGrille: 0.036 * S,
        grilleH: 0.088 * S,
        rShock: 0.056 * S,
        rHoop: 0.064 * S,
        tiltPivotY: (0.036 + standHeight + 0.112) * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.48,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mic_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_mic_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
        color: pal.grille, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'knurled_grip', normalScale: 0.75
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.55
    });
    const matPopMesh = makeMat('mat_pop_mesh', 'cloth_accent', {
        color: '#20242B', roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth', normalScale: 0.65
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_mic_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STUDIO PRO', w * 0.5, h * 0.38, w * 0.84);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CARDIOID 48V', w * 0.5, h * 0.62, w * 0.84);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.82, 16, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.12,
        transparent: false, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    const matVuDecal = makeCanvasDecal('mat_mic_vu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#14181F';
        ctx.fillRect(0, 0, w, h);
        const bars = 8;
        const pad = 18;
        const bw = (w - pad * 2) / bars - 6;
        for (let i = 0; i < bars; i++) {
            const x = pad + i * (bw + 6);
            const frac = (i + 1) / bars;
            const bh = (h - 44) * (0.28 + 0.72 * frac);
            ctx.fillStyle = i < 5 ? '#35D48A' : (i < 7 ? '#FFB830' : '#FF3B6B');
            ctx.fillRect(x, h - 24 - bh, bw, bh);
        }
        ctx.fillStyle = '#C8D4E0';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GAIN dB', w * 0.5, 22, w * 0.88);
    }, {
        width: 256, height: 128, roughness: 0.22, metalness: 0.08,
        transparent: false, dayEmissive: '#35D48A', dayEmissiveIntensity: 0.15,
        nightEmissive: '#35D48A', nightEmissiveIntensity: 0.95
    });

    const matPopDecal = makeCanvasDecal('mat_pop_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(210, 220, 232, 0.22)';
        ctx.lineWidth = 2;
        const step = 12;
        for (let i = 0; i < w; i += step) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.35)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        width: 256, height: 256, roughness: 0.86, metalness: 0.04,
        clipCircle: true, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_trim) matByName.mat_mic_trim.color.set(p.trim);
        if (matByName.mat_mic_dark_metal) matByName.mat_mic_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
        if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.35);
            setNightEmissive(matByName.mat_mic_glow, g, 1.65);
        }
    });

    // 1. Weighted Desk Base + Anti-Vibration Pad + Front Control Console
    const rubberFootGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase * 0.99, 0.005 * S], [L.rBase * 0.96, 0.008 * S], [0, 0.008 * S]
    ], 24);
    const rubberFoot = markNamedPart(makeMesh('mic_base_rubber_pad', rubberFootGeo, matRubber));
    animGroup.add(rubberFoot);

    const basePlinthGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rBase, 0.006 * S], [L.rBase, L.baseH * 0.58],
        [L.rBase * 0.88, L.baseH * 0.88], [L.rBase * 0.78, L.baseH], [0, L.baseH]
    ], 28);
    const basePlinth = markNamedPart(makeMesh('mic_base_plinth', bakeConvexEdgeHighlight(basePlinthGeo), matDarkMetal));
    animGroup.add(basePlinth);

    const baseTrimRing = makeMesh('mic_base_trim_ring', new THREE.TorusGeometry(L.rBase * 0.86, 0.0038 * S, 8, 28), matTrim);
    baseTrimRing.rotation.x = Math.PI * 0.5;
    baseTrimRing.position.set(0, L.baseH * 0.84, 0);
    animGroup.add(baseTrimRing);

    const consoleBox = markNamedPart(makeMesh('mic_base_control_deck', makeRecessedPanel(0.088 * S, 0.026 * S, 0.044 * S, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: '+z' }), matBody));
    consoleBox.position.set(0, L.baseH * 0.54, L.rBase * 0.72);
    animGroup.add(consoleBox);

    const vuPlate = makeMesh('mic_base_vu_plate', makeRoundedBox(0.042 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, L.smooth), matDarkMetal);
    vuPlate.position.set(-0.014 * S, L.baseH * 0.56, L.rBase * 0.72 + 0.019 * S);
    animGroup.add(vuPlate);
    mountSurfaceDecal('mic_vu_meter_decal', vuPlate, matVuDecal, [0.036 * S, 0.012 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const gainKnobPivot = markNamedPart(mountPivotAtLocal('gain_knob_pivot', animGroup, [0.024 * S, L.baseH * 0.56, L.rBase * 0.72 + 0.020 * S], {
        role: 'rotary_dial', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-135, 135] }, defaultOpenRatio: openAmount
    }));
    const gainKnobOff = makeOffsetGroup(gainKnobPivot, 'gain_knob_offset', { rot: [0, 0, -openAmount * 1.4] });
    const knobGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.011 * S], [0.0075 * S, 0.013 * S], [0, 0.013 * S]
    ], 16);
    const gainKnob = makeMesh('mic_gain_knob', knobGeo, matTrim);
    gainKnob.rotation.x = Math.PI * 0.5;
    const knobTick = makeMesh('mic_gain_tick', makeRoundedBox(0.0024 * S, 0.006 * S, 0.003 * S, 0.0008 * S, 1, 2.4), matGlow, false);
    knobTick.position.set(0, 0.004 * S, 0.013 * S);
    gainKnobOff.add(gainKnob, knobTick);

    const muteBtn = makeMesh('mic_mute_button', makeRoundedBox(0.020 * S, 0.009 * S, 0.020 * S, 0.003 * S, 2, L.smooth), matRubber);
    muteBtn.position.set(0.044 * S, L.baseH + 0.003 * S, 0.038 * S);
    const muteLed = makeMesh('mic_mute_led_ring', new THREE.TorusGeometry(0.012 * S, 0.0022 * S, 8, 18), matGlow, false);
    muteLed.rotation.x = Math.PI * 0.5;
    muteLed.position.set(0.044 * S, L.baseH + 0.002 * S, 0.038 * S);
    animGroup.add(muteBtn, muteLed);

    // Rear Base Cable Grommet & USB-C/XLR Interface Block (Back 3/4 Detail)
    const rearPortHousing = markNamedPart(makeMesh('mic_base_rear_port', makeRecessedPanel(0.048 * S, 0.022 * S, 0.032 * S, 0.006 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matBody));
    rearPortHousing.position.set(0, L.baseH * 0.52, -L.rBase * 0.78);
    const rearJackCollar = makeMesh('mic_base_rear_jack', makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.008 * S, 0.012 * S], [0.006 * S, 0.014 * S], [0, 0.014 * S]
    ], 12), matTrim);
    rearJackCollar.rotation.x = -Math.PI * 0.5;
    rearJackCollar.position.set(0, L.baseH * 0.52, -L.rBase * 0.78 - 0.014 * S);
    animGroup.add(rearPortHousing, rearJackCollar);

    // 2. Telescopic Riser Column & Knurled Height Lock Collar
    const colBaseY = L.baseH - 0.008 * S;
    const colTopY = L.baseH + L.standH;
    const riserGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.65, 0], [L.rCol * 1.50, 0.018 * S],
        [L.rCol * 1.12, 0.024 * S], [L.rCol * 1.06, L.standH * 0.55],
        [L.rCol * 0.84, L.standH * 0.58], [L.rCol * 0.84, L.standH + 0.012 * S], [0, L.standH + 0.012 * S]
    ], 18);
    const riserCol = markNamedPart(makeMesh('mic_stand_column', riserGeo, matDarkMetal));
    riserCol.position.set(0, colBaseY, 0);
    animGroup.add(riserCol);

    const lockCollarGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.38, 0], [L.rCol * 1.44, 0.008 * S],
        [L.rCol * 1.44, 0.020 * S], [L.rCol * 1.34, 0.026 * S], [0, 0.026 * S]
    ], 18);
    const lockCollar = makeMesh('mic_height_lock_collar', lockCollarGeo, matGrille);
    lockCollar.position.set(0, colBaseY + L.standH * 0.48, 0);
    animGroup.add(lockCollar);

    // 3. U-Yoke Cradle & Twin Knurled Tension Thumbscrews
    const yokeBase = markNamedPart(makeMesh('mic_yoke_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + L.yokeThick, L.yokeBarH, 0.028 * S, 0.007 * S, 2, L.smooth)), matDarkMetal));
    yokeBase.position.set(0, colTopY + L.yokeBarH * 0.45, 0);
    animGroup.add(yokeBase);

    const thumbGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S],
        [0.015 * S, 0.010 * S], [0.015 * S, 0.022 * S], [0.012 * S, 0.025 * S], [0, 0.025 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`mic_yoke_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThick, L.yokeArmH, 0.024 * S, 0.005 * S, 2, L.smooth)), matDarkMetal));
        arm.position.set(sgn * L.yokeHalfW, colTopY + L.yokeArmH * 0.52, 0);
        const cap = makeMesh(`mic_yoke_cap_${tag}`, makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]
        ], 14), matTrim);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW - 0.004 * S), L.tiltPivotY, 0);
        const thumb = makeMesh(`mic_yoke_thumbscrew_${tag}`, cloneGeoSafe(thumbGeo), matGrille);
        thumb.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        thumb.position.set(sgn * (L.yokeHalfW + L.yokeThick * 0.42), L.tiltPivotY, 0);
        animGroup.add(arm, cap, thumb);
    }
    thumbGeo.dispose();

    // 4. Articulated Mic Head Tilt Pivot (Zeroed Rest Pose + Offset Group)
    const micTiltPivot = markNamedPart(mountPivotAtLocal('mic_tilt_pivot', animGroup, [0, L.tiltPivotY, 0], {
        role: 'hinge_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-45, 45] }, defaultOpenRatio: openAmount
    }));
    const tiltRad = -openAmount * 0.42;
    const micTiltOff = makeOffsetGroup(micTiltPivot, 'mic_tilt_offset', { rot: [tiltRad, 0, 0] });

    // Spider Shock Mount Ring & Suspension Bands
    const shockUpperRing = markNamedPart(makeMesh('mic_shock_ring_upper', new THREE.TorusGeometry(L.rShock, 0.0048 * S, 10, 28), matDarkMetal));
    shockUpperRing.rotation.x = Math.PI * 0.5;
    shockUpperRing.position.set(0, 0.016 * S, 0);
    const shockLowerRing = makeMesh('mic_shock_ring_lower', new THREE.TorusGeometry(L.rShock, 0.0048 * S, 10, 28), matDarkMetal);
    shockLowerRing.rotation.x = Math.PI * 0.5;
    shockLowerRing.position.set(0, -0.022 * S, 0);
    micTiltOff.add(shockUpperRing, shockLowerRing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trunnion = makeMesh(`mic_shock_trunnion_${tag}`, makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.4), matDarkMetal);
        trunnion.position.set(sgn * (L.yokeHalfW - 0.012 * S), -0.003 * S, 0);
        micTiltOff.add(trunnion);
    }
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ox = Math.cos(ang) * L.rShock;
        const oz = Math.sin(ang) * L.rShock;
        const ix = Math.cos(ang) * (L.rMic * 0.94);
        const iz = Math.sin(ang) * (L.rMic * 0.94);
        makeStrutBetween(`mic_shock_band_up_${i}`, [ox, 0.016 * S, oz], [ix, -0.006 * S, iz], 0.0024 * S, matRubber, { parent: micTiltOff, embed: 0.004 * S });
        makeStrutBetween(`mic_shock_band_dn_${i}`, [ox, -0.022 * S, oz], [ix, 0.004 * S, iz], 0.0024 * S, matRubber, { parent: micTiltOff, embed: 0.004 * S });
    }

    // Condenser Microphone Capsule Body (Watertight Lathe)
    const micBodyGeo = makeLatheProfile([
        [0, -0.064 * S],
        [L.rMic * 0.52, -0.064 * S],
        [L.rMic * 0.68, -0.052 * S],
        [L.rMic * 0.96, -0.036 * S],
        [L.rMic, 0.032 * S],
        [L.rMic * 0.96, 0.042 * S],
        [0, 0.042 * S]
    ], 26);
    const micBody = markNamedPart(makeMesh('mic_capsule_body', bakeConvexEdgeHighlight(micBodyGeo), matBody));
    micTiltOff.add(micBody);

    // Lower XLR Tail Connector + 3 Brass Pins (Bottom / Back 3/4 Detail)
    const xlrTail = makeMesh('mic_xlr_tail', makeLatheProfile([
        [0, -0.084 * S], [0.013 * S, -0.084 * S], [0.015 * S, -0.062 * S], [0, -0.062 * S]
    ], 14), matTrim);
    micTiltOff.add(xlrTail);
    for (const [idx, px, pz] of [[0, -0.0045 * S, 0.002 * S], [1, 0.0045 * S, 0.002 * S], [2, 0, -0.0045 * S]]) {
        const pin = makeMesh(`mic_xlr_pin_${idx}`, new THREE.CylinderGeometry(0.0014 * S, 0.0014 * S, 0.008 * S, 6), matGrille);
        pin.position.set(px, -0.086 * S, pz);
        micTiltOff.add(pin);
    }

    // Front Control Badge + Decal & Localized On-Air Status LED Ring
    const frontBadge = markNamedPart(makeMesh('mic_front_badge', makeRoundedBox(0.028 * S, 0.032 * S, 0.008 * S, 0.003 * S, 2, L.smooth), matDarkMetal));
    frontBadge.position.set(0, 0.004 * S, L.rMic * 0.94);
    micTiltOff.add(frontBadge);
    mountSurfaceDecal('mic_front_badge_decal', frontBadge, matBadgeDecal, [0.023 * S, 0.026 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: micTiltOff
    });

    const onAirRing = markNamedPart(makeMesh('mic_on_air_led_ring', new THREE.TorusGeometry(L.rMic * 0.99, 0.0032 * S, 8, 28), matGlow, false));
    onAirRing.rotation.x = Math.PI * 0.5;
    onAirRing.position.set(0, 0.036 * S, 0);
    micTiltOff.add(onAirRing);

    // Rear Polar-Pattern & Low-Cut Switch Panel (Back 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh('mic_rear_switch_panel', makeRecessedPanel(0.028 * S, 0.038 * S, 0.008 * S, 0.004 * S, 0.003 * S, 0.002 * S, { upAxis: '-z' }), matDarkMetal));
    rearPanel.position.set(0, 0.002 * S, -L.rMic * 0.94);
    const rearSwitchTop = makeMesh('mic_rear_switch_pattern', makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.0015 * S, 1, 2.4), matTrim);
    rearSwitchTop.position.set(0, 0.010 * S, -L.rMic * 0.94 - 0.005 * S);
    const rearSwitchBot = makeMesh('mic_rear_switch_lowcut', makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.0015 * S, 1, 2.4), matTrim);
    rearSwitchBot.position.set(0, -0.006 * S, -L.rMic * 0.94 - 0.005 * S);
    micTiltOff.add(rearPanel, rearSwitchTop, rearSwitchBot);

    // Sculpted Acoustic Grille Basket + Brass Trim Bands + Side Ribs
    const grilleCollar = makeMesh('mic_grille_collar', makeLatheProfile([
        [0, 0.038 * S], [L.rGrille * 1.03, 0.038 * S], [L.rGrille * 1.05, 0.046 * S],
        [L.rGrille * 1.03, 0.052 * S], [0, 0.052 * S]
    ], 26), matTrim);
    micTiltOff.add(grilleCollar);

    const grilleDomeGeo = makeLatheProfile([
        [0, 0.050 * S],
        [L.rGrille * 0.98, 0.050 * S],
        [L.rGrille, 0.068 * S],
        [L.rGrille, 0.104 * S],
        [L.rGrille * 0.92, 0.122 * S],
        [L.rGrille * 0.68, 0.135 * S],
        [L.rGrille * 0.34, 0.141 * S],
        [0, 0.142 * S]
    ], 26);
    const grilleDome = markNamedPart(makeMesh('mic_grille_basket', grilleDomeGeo, matGrille));
    micTiltOff.add(grilleDome);

    for (const [idx, gy, gr] of [
        [0, 0.074 * S, L.rGrille * 1.02],
        [1, 0.100 * S, L.rGrille * 1.02],
        [2, 0.122 * S, L.rGrille * 0.94]
    ]) {
        const band = makeMesh(`mic_grille_band_${idx}`, new THREE.TorusGeometry(gr, 0.0024 * S, 8, 26), matTrim);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, gy, 0);
        micTiltOff.add(band);
    }

    const archPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI;
        archPts.push([Math.cos(a) * (L.rGrille * 1.025), 0.052 * S + Math.sin(a) * (0.092 * S), 0]);
    }
    const sideArch = makeMesh('mic_grille_side_arch', makeTaperedTube(archPts, 0.0034 * S, 18, 8), matTrim);
    const topFinial = makeMesh('mic_grille_top_cap', new THREE.SphereGeometry(0.0065 * S, 10, 8), matTrim);
    topFinial.position.set(0, 0.143 * S, 0);
    micTiltOff.add(sideArch, topFinial);

    // 5. Optional Articulated Swing-Away Gooseneck Pop Filter (Structure Knob)
    if (hasPopFilter) {
        const clampY = L.baseH + L.standH * 0.56;
        const popPivot = markNamedPart(mountPivotAtLocal('pop_filter_pivot', animGroup, [-L.rCol * 0.95, clampY, 0], {
            role: 'hinge_swing', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-85, 15] }, defaultOpenRatio: openAmount
        }));
        const popOff = makeOffsetGroup(popPivot, 'pop_filter_offset', { rot: [0, -openAmount * 0.95, 0] });

        const clampBlock = markNamedPart(makeMesh('pop_filter_clamp', makeRoundedBox(0.032 * S, 0.024 * S, 0.034 * S, 0.005 * S, 2, L.smooth), matDarkMetal));
        clampBlock.position.set(L.rCol * 0.95, 0, 0);
        const clampBolt = makeMesh('pop_filter_clamp_bolt', makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.007 * S, 0.012 * S], [0, 0.012 * S]
        ], 10), matTrim);
        clampBolt.rotation.z = Math.PI * 0.5;
        clampBolt.position.set(-0.006 * S, 0, 0);
        popOff.add(clampBlock, clampBolt);

        const targetY = (L.tiltPivotY + 0.094 * S) - clampY;
        const targetX = L.rCol * 0.95;
        const targetZ = L.rGrille + 0.066 * S;
        const goosePts = [
            [0, 0, 0],
            [-0.068 * S, 0.018 * S, 0.018 * S],
            [-0.096 * S, targetY * 0.56, 0.064 * S],
            [-0.068 * S, targetY - L.rHoop * 0.45, targetZ],
            [targetX - L.rHoop * 0.88, targetY - L.rHoop * 0.35, targetZ]
        ];
        const gooseneck = markNamedPart(makeMesh('pop_filter_gooseneck', makeTaperedTube(goosePts, [0.0062 * S, 0.0056 * S, 0.0052 * S, 0.0048 * S, 0.0048 * S], 20, 10), matRubber));
        popOff.add(gooseneck);

        const hoopOuter = markNamedPart(makeMesh('pop_filter_hoop', new THREE.TorusGeometry(L.rHoop, 0.0052 * S, 10, 28), matDarkMetal));
        hoopOuter.position.set(targetX, targetY, targetZ);
        const hoopAccent = makeMesh('pop_filter_hoop_trim', new THREE.TorusGeometry(L.rHoop * 0.95, 0.0022 * S, 8, 28), matTrim);
        hoopAccent.position.set(targetX, targetY, targetZ + 0.002 * S);
        const screenDisc = makeMesh('pop_filter_screen', new THREE.CylinderGeometry(L.rHoop * 0.95, L.rHoop * 0.95, 0.0028 * S, 24), matPopMesh);
        screenDisc.rotation.x = Math.PI * 0.5;
        screenDisc.position.set(targetX, targetY, targetZ);
        popOff.add(hoopOuter, hoopAccent, screenDisc);

        mountSurfaceDecal('pop_filter_mesh_decal', screenDisc, matPopDecal, [L.rHoop * 1.72, L.rHoop * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: popOff
        });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('top_stack', micTiltOff, [0, 0.146 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.baseH * 0.52, -L.rBase - 0.012 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_mic_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(micTiltOff, { name: 'col_mic_capsule_head', type: 'capsule', parentNode: micTiltOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}