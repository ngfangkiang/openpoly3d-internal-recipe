// Asset: midi_keyboard_controller | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Studio MIDI Keyboard Controller (25/37-Key, RGB Pads, OLED Telemetry, Pitch/Mod Wheels, Rear I/O)
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'midi_keyboard_controller',
    name: 'Studio MIDI Keyboard Controller',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'audio_hardware'],
    sceneTags: ['midi', 'keyboard', 'synthesizer', 'music', 'studio', 'electronics', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'arctic_minimal', 'walnut_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyOctaves: { type: 'number', group: 'proportion', default: 2, min: 2, max: 3, step: 1 },
        hasDrumPads: { type: 'boolean', group: 'structure', default: true },
        hasMusicRest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian 25-Key Studio', values: { colorway: 'studio_obsidian', accentColor: '', keyOctaves: 2, hasDrumPads: true, hasMusicRest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Minimal Synth', values: { colorway: 'arctic_minimal', accentColor: '', keyOctaves: 2, hasDrumPads: false, hasMusicRest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Walnut 37-Key Pro', values: { colorway: 'walnut_vintage', accentColor: '', keyOctaves: 3, hasDrumPads: true, hasMusicRest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Session Glow', values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', keyOctaves: 2, hasDrumPads: true, hasMusicRest: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage 37-Key Clean', values: { colorway: 'walnut_vintage', accentColor: '#FF9E2C', keyOctaves: 3, hasDrumPads: false, hasMusicRest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_monitor_speaker', 'podcast_condenser_mic', 'dj_mixer_console', 'studio_monitor_headphones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'arctic_minimal', 'walnut_vintage'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyOctaves = clampInt(options.keyOctaves, 2, 3, 2);
    const hasDrumPads = options.hasDrumPads !== undefined ? Boolean(options.hasDrumPads) : true;
    const hasMusicRest = options.hasMusicRest !== undefined ? Boolean(options.hasMusicRest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, keyOctaves, hasDrumPads, hasMusicRest, nightMode, scale: S });

    const PALETTES = {
        studio_obsidian: { body: '#272C35', deck: '#323844', cheek: '#1C2027', metal: '#B8C4D0', whiteKey: '#F6F3EC', blackKey: '#181B20', felt: '#B82E3A', glow: '#00E5FF', glowAlt: '#FF3B6B' },
        arctic_minimal: { body: '#DCE3EC', deck: '#EBF0F6', cheek: '#B6C2D0', metal: '#8E9AA8', whiteKey: '#FFFFFF', blackKey: '#232830', felt: '#2F6FD6', glow: '#2F6FD6', glowAlt: '#00E5FF' },
        walnut_vintage: { body: '#2D2A28', deck: '#3B3633', cheek: '#7A4C2A', metal: '#D4A24C', whiteKey: '#F5EDD8', blackKey: '#1A1816', felt: '#A82A32', glow: '#FF9E2C', glowAlt: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);
    const glowAltHex = resolveHex(accentColor, pal.glowAlt);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const whiteKeyCount = keyOctaves === 3 ? 22 : 15;
    const whiteKeyPitch = 0.038 * S;
    const keybedW = whiteKeyCount * whiteKeyPitch + 0.022 * S;
    const leftBayW = 0.145 * S;
    const rightMarginW = 0.035 * S;
    const innerW = leftBayW + keybedW + rightMarginW;
    const cheekW = 0.042 * S;
    const bodyW = innerW + cheekW * 2;
    const bodyD = 0.42 * S;
    const baseBotY = 0.012 * S;
    const lowerH = 0.056 * S;
    const lowerTopY = baseBotY + lowerH;
    const upperDeckH = 0.054 * S;
    const upperTopY = lowerTopY + upperDeckH - 0.006 * S;

    const L = strictLayout({
        S, keyOctaves, whiteKeyCount, whiteKeyPitch,
        keybedW, leftBayW, rightMarginW, innerW, cheekW, bodyW, bodyD,
        baseBotY, lowerH, lowerTopY, upperDeckH, upperTopY,
        controlD: 0.225 * S, controlZ: -0.0975 * S,
        keybedD: 0.190 * S, keybedZ: 0.110 * S,
        cheekH: 0.120 * S, rWheel: 0.030 * S, rKnob: 0.017 * S, rDial: 0.023 * S,
        rFoot: 0.024 * S, rDin: 0.013 * S, rJack: 0.010 * S
    });

    const matBody = makeMat('mat_midi_body', 'primary_surface', {
        color: pal.body, roughness: 0.76, metalness: 0.06, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_midi_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.62, metalness: 0.12, microKind: 'metal'
    });
    const matCheek = makeMat('mat_midi_cheek', colorway === 'walnut_vintage' ? 'wood_natural' : 'secondary_trim', {
        color: pal.cheek, roughness: colorway === 'walnut_vintage' ? 0.68 : 0.44, metalness: colorway === 'walnut_vintage' ? 0.02 : 0.18
    });
    const matMetal = makeMat('mat_midi_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_midi_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWhiteKey = makeMat('mat_midi_white_key', 'primary_surface', {
        color: pal.whiteKey, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.80, hdrClearcoatRoughness: 0.10
    });
    const matBlackKey = makeMat('mat_midi_black_key', 'secondary_trim', {
        color: pal.blackKey, roughness: 0.22, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matFelt = makeMat('mat_midi_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_midi_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPadGlow = makeMat('mat_midi_pad_glow', 'emissive_core', {
        color: glowAltHex, roughness: 0.64, metalness: 0.02, microKind: 'rubber',
        emissive: glowAltHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: glowAltHex, dayEmissiveIntensity: 0.28, nightEmissive: glowAltHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matRestGlass = makeMat('mat_midi_rest_glass', 'glass_clear', {
        color: '#8FA8C2', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        const gAlt = rHex(applied.accentColor, p.glowAlt);
        if (matByName.mat_midi_body) matByName.mat_midi_body.color.set(p.body);
        if (matByName.mat_midi_deck) matByName.mat_midi_deck.color.set(p.deck);
        if (matByName.mat_midi_cheek) matByName.mat_midi_cheek.color.set(p.cheek);
        if (matByName.mat_midi_metal) matByName.mat_midi_metal.color.set(p.metal);
        if (matByName.mat_midi_white_key) matByName.mat_midi_white_key.color.set(p.whiteKey);
        if (matByName.mat_midi_black_key) matByName.mat_midi_black_key.color.set(p.blackKey);
        if (matByName.mat_midi_felt) matByName.mat_midi_felt.color.set(p.felt);
        if (matByName.mat_midi_glow) {
            matByName.mat_midi_glow.color.set(g);
            setDayEmissive(matByName.mat_midi_glow, g, 0.35);
            setNightEmissive(matByName.mat_midi_glow, g, 1.45);
        }
        if (matByName.mat_midi_pad_glow) {
            matByName.mat_midi_pad_glow.color.set(gAlt);
            setDayEmissive(matByName.mat_midi_pad_glow, gAlt, 0.28);
            setNightEmissive(matByName.mat_midi_pad_glow, gAlt, 1.25);
        }
    });

    // ---- 1. Primary Chassis, Rubber Feet & Sculpted Side Cheeks ----
    const chassisLower = markNamedPart(makeMesh(
        'midi_chassis_lower',
        makeRoundedBox(L.innerW, L.lowerH, L.bodyD, 0.014 * S, 2, roleProfile.smoothness),
        matBody
    ));
    chassisLower.position.set(0, L.baseBotY + L.lowerH * 0.5, 0);
    animGroup.add(chassisLower);

    const upperDeck = markNamedPart(makeMesh(
        'midi_control_deck',
        makeRoundedBox(L.innerW - 0.008 * S, L.upperDeckH, L.controlD, 0.012 * S, 2, roleProfile.smoothness),
        matDeck
    ));
    upperDeck.position.set(0, L.lowerTopY + L.upperDeckH * 0.5 - 0.006 * S, L.controlZ);
    animGroup.add(upperDeck);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.cheekH, L.bodyD + 0.018 * S, 0.016 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`midi_side_cheek_${tag}`, cheekGeo, matCheek));
        cheek.position.set(sgn * (L.innerW * 0.5 + L.cheekW * 0.5 - 0.008 * S), L.baseBotY + L.cheekH * 0.5 - 0.003 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.014 * S], [0, 0.014 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`midi_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.innerW * 0.44), 0, sz * (L.bodyD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // ---- 2. Keybed Trough, Felt Strip & 25/37 Velocity Piano Keys ----
    const keybedStartX = -L.innerW * 0.5 + L.leftBayW + 0.011 * S;
    const keybedCenterX = keybedStartX + (L.whiteKeyCount * L.whiteKeyPitch) * 0.5;

    const feltStrip = makeMesh('midi_keybed_felt', makeRoundedBox(L.keybedW - 0.012 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matFelt);
    feltStrip.position.set(keybedCenterX, L.lowerTopY + 0.020 * S, 0.022 * S);
    animGroup.add(feltStrip);

    const whiteKeyW = L.whiteKeyPitch - 0.0045 * S;
    const whiteKeyH = 0.026 * S;
    const whiteKeyD = 0.172 * S;
    const whiteKeyGeo = makeRoundedBox(whiteKeyW, whiteKeyH, whiteKeyD, 0.004 * S, 1, 2.4);

    const blackKeyW = L.whiteKeyPitch * 0.56;
    const blackKeyH = 0.024 * S;
    const blackKeyD = 0.106 * S;
    const blackKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(blackKeyW, blackKeyH, blackKeyD, 0.003 * S, 1, 2.4));

    const blackPattern = new Set([0, 1, 3, 4, 5]);
    for (let i = 0; i < L.whiteKeyCount; i++) {
        const kx = keybedStartX + (i + 0.5) * L.whiteKeyPitch;
        const wKey = makeMesh(`midi_white_key_${i + 1}`, whiteKeyGeo, matWhiteKey);
        wKey.position.set(kx, L.lowerTopY + whiteKeyH * 0.5 - 0.003 * S, L.keybedZ + 0.004 * S);
        animGroup.add(wKey);

        if (i < L.whiteKeyCount - 1 && blackPattern.has(i % 7)) {
            const bKey = makeMesh(`midi_black_key_${i + 1}`, blackKeyGeo, matBlackKey);
            bKey.position.set(kx + L.whiteKeyPitch * 0.5, L.lowerTopY + whiteKeyH + blackKeyH * 0.5 - 0.007 * S, 0.028 * S + blackKeyD * 0.5);
            animGroup.add(bKey);
        }
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    // ---- 3. Left Wing: Pitch & Modulation Wheel Bay (Articulated Pivots) ----
    const wheelBayX = -L.innerW * 0.5 + L.leftBayW * 0.5;
    const wheelHousingH = 0.036 * S;
    const wheelHousing = markNamedPart(makeMesh(
        'midi_wheel_housing',
        makeRoundedBox(L.leftBayW - 0.012 * S, wheelHousingH, L.keybedD - 0.012 * S, 0.008 * S, 2, 2.5),
        matDeck
    ));
    wheelHousing.position.set(wheelBayX, L.lowerTopY + wheelHousingH * 0.5 - 0.005 * S, L.keybedZ - 0.004 * S);
    animGroup.add(wheelHousing);

    const wheelSlotGeo = makeRecessedPanel(0.034 * S, 0.016 * S, 0.088 * S, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' });
    const wheelGeo = makeLatheProfile([[0, -0.010 * S], [L.rWheel, -0.010 * S], [L.rWheel, 0.010 * S], [0, 0.010 * S]], 14);
    const wheelNotchGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);

    const wheelNames = ['pitch', 'mod'];
    for (let wi = 0; wi < 2; wi++) {
        const wx = wheelBayX + (wi === 0 ? -0.026 * S : 0.026 * S);
        const wz = L.keybedZ + 0.012 * S;
        const wy = L.lowerTopY + wheelHousingH - 0.005 * S;

        const slot = makeMesh(`midi_${wheelNames[wi]}_slot`, wheelSlotGeo, matRubber);
        slot.position.set(wx, wy - 0.006 * S, wz);
        animGroup.add(slot);

        const wPivot = markNamedPart(mountPivotAtLocal(`${wheelNames[wi]}_wheel_pivot`, animGroup, [wx, wy - 0.008 * S, wz], {
            role: 'control_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
        }));
        const wMesh = makeMesh(`midi_${wheelNames[wi]}_wheel`, wheelGeo, matRubber);
        wMesh.rotation.z = Math.PI * 0.5;
        const wNotch = makeMesh(`midi_${wheelNames[wi]}_notch`, wheelNotchGeo, matGlow, false);
        wNotch.position.set(0, L.rWheel + 0.001 * S, 0);
        wPivot.add(wMesh, wNotch);
    }
    wheelSlotGeo.dispose();
    wheelGeo.dispose();
    wheelNotchGeo.dispose();

    // Octave Up/Down Buttons above Wheels
    const octBtnGeo = makeRoundedBox(0.032 * S, 0.009 * S, 0.020 * S, 0.003 * S, 1, 2.4);
    for (let bi = 0; bi < 2; bi++) {
        const btn = makeMesh(`midi_octave_btn_${bi === 0 ? 'down' : 'up'}`, octBtnGeo, bi === 1 ? matGlow : matMetal, bi === 0);
        btn.position.set(wheelBayX + (bi === 0 ? -0.024 * S : 0.024 * S), L.lowerTopY + wheelHousingH - 0.002 * S, L.keybedZ - 0.062 * S);
        animGroup.add(btn);
    }
    octBtnGeo.dispose();

    // ---- 4. Upper Control Deck: OLED Screen, Master Jog Dial (core_pivot), Encoders & Pads ----
    const oledX = hasDrumPads ? -0.02 * S : -0.10 * S;
    const oledBezel = markNamedPart(makeMesh(
        'midi_oled_bezel',
        makeRoundedBox(0.180 * S, 0.018 * S, 0.106 * S, 0.006 * S, 2, 2.5),
        matRubber
    ));
    oledBezel.position.set(oledX, L.upperTopY + 0.006 * S, L.controlZ);
    animGroup.add(oledBezel);

    const matOledDecal = makeCanvasDecal('mat_midi_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('POLY SYNTH V1', 28, 56, w - 56);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('BPM 124.0   CH 01', 28, 98, w - 56);
        // Stylized synth waveform
        ctx2d.strokeStyle = glowAltHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let px = 28; px <= w - 28; px += 8) {
            const t = (px - 28) / (w - 56);
            const py = 164 + Math.sin(t * Math.PI * 6) * 28 * Math.sin(t * Math.PI);
            if (px === 28) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        // Level bars
        for (let b = 0; b < 10; b++) {
            ctx2d.fillStyle = b < 7 ? glowHex : glowAltHex;
            const bh = 18 + ((b * 13) % 24);
            ctx2d.fillRect(28 + b * 45, h - 24 - bh, 32, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('midi_oled_screen', oledBezel, matOledDecal, [0.156 * S, 0.084 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Master Rotary Jog Dial as core_pivot (with idleMotion hint)
    const dialX = oledX + 0.126 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [dialX, L.upperTopY, L.controlZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dialRingGeo = makeLatheProfile([[0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.18, 0.005 * S], [0, 0.005 * S]], 16);
    const dialBodyGeo = makeLatheProfile([
        [0, 0.003 * S], [L.rDial, 0.003 * S], [L.rDial * 0.96, 0.024 * S], [L.rDial * 0.84, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const dialRing = makeMesh('midi_master_dial_ring', dialRingGeo, matGlow, false);
    const dialBody = makeMesh('midi_master_dial_cap', dialBodyGeo, matMetal);
    const dialMarker = makeMesh('midi_master_dial_marker', makeRoundedBox(0.005 * S, 0.004 * S, 0.010 * S, 0.001 * S, 1, 2.4), matGlow, false);
    dialMarker.position.set(0, 0.029 * S, -L.rDial * 0.52);
    corePivot.add(dialRing, dialBody, dialMarker);
    dialRingGeo.dispose();
    dialBodyGeo.dispose();

    // 8 Macro Rotary Encoder Knobs (2 rows x 4 cols)
    const encStartX = dialX + 0.062 * S;
    const encStepX = 0.056 * S;
    const knobBaseGeo = makeLatheProfile([[0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.12, 0.005 * S], [0, 0.005 * S]], 12);
    const knobCapGeo = makeLatheProfile([
        [0, 0.004 * S], [L.rKnob, 0.004 * S], [L.rKnob * 0.90, 0.022 * S], [L.rKnob * 0.78, 0.025 * S], [0, 0.025 * S]
    ], 12);
    for (let row = 0; row < 2; row++) {
        const kz = L.controlZ + (row === 0 ? -0.044 * S : 0.044 * S);
        for (let col = 0; col < 4; col++) {
            const kx = encStartX + col * encStepX;
            const kBase = makeMesh(`midi_encoder_ring_${row}_${col}`, knobBaseGeo, col === 0 && row === 0 ? matGlow : matRubber, !(col === 0 && row === 0));
            kBase.position.set(kx, L.upperTopY, kz);
            const kCap = makeMesh(`midi_encoder_cap_${row}_${col}`, knobCapGeo, matMetal);
            kCap.position.set(kx, L.upperTopY, kz);
            animGroup.add(kBase, kCap);
        }
    }
    knobBaseGeo.dispose();
    knobCapGeo.dispose();

    // Extra 4 Channel Faders on 3-Octave Pro Layout
    if (L.keyOctaves === 3) {
        const faderStartX = encStartX + 4 * encStepX + 0.018 * S;
        const faderStepX = 0.036 * S;
        const slotGeo = makeRecessedPanel(0.016 * S, 0.012 * S, 0.125 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' });
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4));
        const faderOffsets = [-0.024, 0.014, -0.036, 0.026];
        for (let fi = 0; fi < 4; fi++) {
            const fx = faderStartX + fi * faderStepX;
            const fSlot = makeMesh(`midi_fader_slot_${fi + 1}`, slotGeo, matRubber);
            fSlot.position.set(fx, L.upperTopY - 0.004 * S, L.controlZ);
            const fCap = makeMesh(`midi_fader_cap_${fi + 1}`, capGeo, matMetal);
            fCap.position.set(fx, L.upperTopY + 0.010 * S, L.controlZ + faderOffsets[fi] * S);
            animGroup.add(fSlot, fCap);
        }
        slotGeo.dispose();
        capGeo.dispose();
    }

    // Optional Left-Deck 2x4 RGB Drum Pad Bank + Transport Strip
    if (hasDrumPads) {
        const padBayX = -L.innerW * 0.5 + 0.135 * S;
        const padBezel = markNamedPart(makeMesh(
            'midi_drumpad_bezel',
            makeRecessedPanel(0.228 * S, 0.014 * S, 0.126 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
            matRubber
        ));
        padBezel.position.set(padBayX, L.upperTopY + 0.002 * S, L.controlZ + 0.016 * S);
        animGroup.add(padBezel);

        const padGeo = makeRoundedBox(0.042 * S, 0.012 * S, 0.042 * S, 0.005 * S, 1, 2.4);
        for (let pr = 0; pr < 2; pr++) {
            for (let pc = 0; pc < 4; pc++) {
                const px = padBayX + (pc - 1.5) * 0.050 * S;
                const pz = L.controlZ + 0.016 * S + (pr === 0 ? -0.026 * S : 0.026 * S);
                const isPrimaryGlow = (pr + pc) % 2 === 0;
                const pad = makeMesh(`midi_drum_pad_${pr}_${pc}`, padGeo, isPrimaryGlow ? matGlow : matPadGlow, false);
                pad.position.set(px, L.upperTopY + 0.007 * S, pz);
                animGroup.add(pad);
            }
        }
        padGeo.dispose();

        // 4 Transport Buttons above Pad Bank (Play, Stop, Rec, Loop)
        const trBtnGeo = makeRoundedBox(0.036 * S, 0.009 * S, 0.020 * S, 0.003 * S, 1, 2.4);
        for (let ti = 0; ti < 4; ti++) {
            const tx = padBayX + (ti - 1.5) * 0.050 * S;
            const trBtn = makeMesh(`midi_transport_btn_${ti + 1}`, trBtnGeo, ti === 2 ? matFelt : matMetal);
            trBtn.position.set(tx, L.upperTopY + 0.004 * S, L.controlZ - 0.072 * S);
            animGroup.add(trBtn);
        }
        trBtnGeo.dispose();
    } else {
        // Minimal Synth Mode: Clean Transport & Preset Strip
        const minBtnGeo = makeRoundedBox(0.030 * S, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.4);
        const stripX = -L.innerW * 0.5 + 0.095 * S;
        for (let bi = 0; bi < 4; bi++) {
            const btn = makeMesh(`midi_mode_btn_${bi + 1}`, minBtnGeo, bi === 0 ? matGlow : matMetal, bi !== 0);
            btn.position.set(stripX + (bi % 2) * 0.044 * S, L.upperTopY + 0.004 * S, L.controlZ + (bi < 2 ? -0.022 * S : 0.022 * S));
            animGroup.add(btn);
        }
        minBtnGeo.dispose();
    }

    // ---- 5. Optional Rear Desktop Music / Tablet Stand ----
    if (hasMusicRest) {
        const restW = 0.44 * S;
        const restH = 0.20 * S;
        const restTilt = -0.34;
        const restCenterY = L.upperTopY + 0.115 * S;
        const restCenterZ = -L.bodyD * 0.5 - 0.004 * S;

        for (const sgn of [-1, 1]) {
            const sx = sgn * 0.15 * S;
            makeStrutBetween(
                `midi_rest_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sx, L.upperTopY - 0.012 * S, -L.bodyD * 0.5 + 0.036 * S],
                [sx, restCenterY + 0.02 * S, restCenterZ - 0.012 * S],
                0.008 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
            );
        }

        const restPlate = markNamedPart(makeMesh(
            'midi_music_rest_plate',
            makeRoundedBox(restW, restH, 0.012 * S, 0.006 * S, 2, 2.5),
            matRestGlass, false
        ));
        restPlate.position.set(0, restCenterY, restCenterZ);
        restPlate.rotation.x = restTilt;
        animGroup.add(restPlate);

        const restLip = makeMesh('midi_music_rest_lip', bakeConvexEdgeHighlight(makeRoundedBox(restW, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.5)), matMetal);
        restLip.position.set(0, restCenterY - restH * 0.46 * Math.cos(restTilt), restCenterZ + restH * 0.46 * Math.sin(-restTilt) + 0.014 * S);
        restLip.rotation.x = restTilt;
        animGroup.add(restLip);
    }

    // ---- 6. Rear I/O Panel (-Z Back-3/4 Industrial Detail) ----
    const rearZ = -L.bodyD * 0.5;
    const ioBayX = -L.innerW * 0.18;
    const ioBayY = L.baseBotY + 0.056 * S;
    const rearIoBay = markNamedPart(makeMesh(
        'midi_rear_io_bay',
        makeRecessedPanel(0.30 * S, 0.048 * S, 0.020 * S, 0.010 * S, 0.012 * S, 0.004 * S),
        matRubber
    ));
    rearIoBay.rotation.y = Math.PI;
    rearIoBay.position.set(ioBayX, ioBayY, rearZ + 0.004 * S);
    animGroup.add(rearIoBay);

    const dinGeo = makeLatheProfile([[0, 0], [L.rDin, 0], [L.rDin, 0.012 * S], [0, 0.012 * S]], 12);
    for (let di = 0; di < 2; di++) {
        const din = makeMesh(`midi_rear_din_${di === 0 ? 'out' : 'in'}`, dinGeo, matMetal);
        din.rotation.x = -Math.PI * 0.5;
        din.position.set(ioBayX - 0.095 * S + di * 0.044 * S, ioBayY, rearZ + 0.003 * S);
        animGroup.add(din);
    }
    dinGeo.dispose();

    const sustainJack = makeMesh('midi_rear_sustain_jack', makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.014 * S], [0, 0.014 * S]], 6), matMetal);
    sustainJack.rotation.x = -Math.PI * 0.5;
    sustainJack.position.set(ioBayX + 0.012 * S, ioBayY, rearZ + 0.003 * S);
    const usbPort = makeMesh('midi_rear_usbc_port', makeRoundedBox(0.026 * S, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.4), matMetal);
    usbPort.position.set(ioBayX + 0.062 * S, ioBayY, rearZ + 0.002 * S);
    const pwrSwitch = makeMesh('midi_rear_power_switch', makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.4), matFelt);
    pwrSwitch.position.set(ioBayX + 0.110 * S, ioBayY, rearZ + 0.001 * S);
    animGroup.add(sustainJack, usbPort, pwrSwitch);

    // Rear Branding Plate & Cooling Louvers
    const matRearBrand = makeCanvasDecal('mat_midi_rear_brand', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('OPENPOLY STUDIO', 28, 62, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('MK-PRO MIDI CONTROLLER', 28, 102, w - 56);
    }, { width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('midi_rear_brand_decal', upperDeck, matRearBrand, [0.22 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [L.innerW * 0.20, 0], parent: animGroup
    });

    // ---- 7. Sockets & Analytical Collider ----
    addSocket('label_anchor', animGroup, [0, hasMusicRest ? L.upperTopY + 0.28 * S : L.upperTopY + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.upperTopY, L.controlZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_midi_keyboard_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}