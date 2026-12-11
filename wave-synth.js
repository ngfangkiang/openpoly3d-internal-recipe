// Asset: wave_synth | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Stage Wavetable Synthesizer Workstation with hinged OLED oscilloscope hood, sliding cable drawer, sculpted keybed & optional modular patchbay.

export const meta = {
    id: 'wave_synth',
    name: 'Wave Synth',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'openable_hood', 'openable_drawer', 'surface_placement'],
    sceneTags: ['synth', 'synthesizer', 'wavetable', 'music', 'stage', 'studio', 'keyboard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_walnut', options: ['studio_walnut', 'cyber_cobalt', 'retro_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyOctaves: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasPatchbayRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Walnut 37-Key', values: { colorway: 'studio_walnut', accentColor: '', keyOctaves: 3, hasPatchbayRack: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 25-Key Cream', values: { colorway: 'retro_cream', accentColor: '', keyOctaves: 2, hasPatchbayRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Stage 49-Key Cobalt', values: { colorway: 'cyber_cobalt', accentColor: '', keyOctaves: 4, hasPatchbayRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Live Session', values: { colorway: 'studio_walnut', accentColor: '#00E5FF', keyOctaves: 3, hasPatchbayRack: true, openAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal 49-Key Deck', values: { colorway: 'cyber_cobalt', accentColor: '#FF3B6B', keyOctaves: 4, hasPatchbayRack: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_monitor_pair', 'analog_drum_machine', 'modular_synth_rack', 'stage_amp_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_walnut', 'cyber_cobalt', 'retro_cream'], 'studio_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyOctaves = clampInt(options.keyOctaves, 2, 4, 3);
    const hasPatchbayRack = options.hasPatchbayRack !== undefined ? Boolean(options.hasPatchbayRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, keyOctaves, hasPatchbayRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_walnut: {
            body: '#323842', deck: '#252A33', wood: '#7E4F2C', frame: '#23272F',
            metal: '#C2CDD8', brass: '#D4A24C', keyWhite: '#F7F3EA', keyBlack: '#1E2228',
            knobCap: '#E07A38', glow: '#00E5FF', padAlt: '#FF9E2C'
        },
        cyber_cobalt: {
            body: '#233A63', deck: '#1A2740', wood: '#3A414A', frame: '#1C222D',
            metal: '#B8C4D0', brass: '#D4A24C', keyWhite: '#EEF5FB', keyBlack: '#181C24',
            knobCap: '#00E5FF', glow: '#FF3B6B', padAlt: '#00E5FF'
        },
        retro_cream: {
            body: '#E8DFCE', deck: '#D8CEBC', wood: '#9C6B3F', frame: '#3A414A',
            metal: '#B8C4D0', brass: '#D4A24C', keyWhite: '#FFF9EE', keyBlack: '#2A2D34',
            knobCap: '#C93B4B', glow: '#FF9E2C', padAlt: '#3B8C5A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const whiteCount = keyOctaves * 7;
    const keyPitch = 0.025 * S;
    const keybedW = whiteCount * keyPitch + 0.018 * S;
    const wheelBayW = 0.13 * S;
    const chassisW = keybedW + wheelBayW + 0.10 * S;
    const chassisD = 0.44 * S;
    const chassisH = 0.095 * S;
    const standTopY = 0.675 * S;
    const deckTopY = standTopY + chassisH;
    const hoodW = Math.min(0.36 * S, chassisW * 0.42);
    const hoodD = 0.175 * S;
    const hoodThick = 0.028 * S;
    const hoodHingeZ = -chassisD * 0.5 + 0.032 * S;
    const drawerW = Math.min(0.46 * S, chassisW * 0.52);
    const drawerH = 0.068 * S;
    const drawerD = 0.28 * S;

    const L = strictLayout({
        S, keyOctaves, whiteCount, keyPitch, keybedW, wheelBayW,
        chassisW, chassisD, chassisH, standTopY, deckTopY,
        playY: standTopY + chassisH * 0.88,
        cheekThick: 0.032 * S,
        hoodW, hoodD, hoodThick, hoodHingeZ,
        hoodX: hasPatchbayRack ? -chassisW * 0.10 : 0,
        drawerW, drawerH, drawerD,
        drawerY: standTopY - drawerH * 0.5 - 0.012 * S,
        drawerStroke: 0.22 * S,
        patchW: 0.22 * S, patchH: 0.11 * S, patchD: 0.14 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_synth_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.18, microKind: 'panel_lines' });
    const matDeck = makeMat('mat_synth_deck', 'primary_surface', { color: pal.deck, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.55 });
    const matWood = makeMat('mat_synth_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matFrame = makeMat('mat_synth_frame', 'secondary_trim', { color: pal.frame, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.82 });
    const matMetal = makeMat('mat_synth_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_synth_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matRubber = makeMat('mat_synth_rubber', 'secondary_trim', { color: pal.keyBlack, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matKeyWhite = makeMat('mat_synth_key_w', 'primary_surface', { color: pal.keyWhite, roughness: 0.22, metalness: 0.04 });
    const matKnobCap = makeMat('mat_synth_knob_cap', 'cloth_accent', { color: pal.knobCap, roughness: 0.44, metalness: 0.06 });
    const matPadAlt = makeMat('mat_synth_pad_alt', 'emissive_core', {
        color: pal.padAlt, roughness: 0.24, metalness: 0.04,
        emissive: pal.padAlt, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: pal.padAlt, dayEmissiveIntensity: 0.22, nightEmissive: pal.padAlt, nightEmissiveIntensity: 1.15
    });
    const matGlow = makeMat('mat_synth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matOledDecal = makeCanvasDecal('mat_synth_oled', (ctx, w, h) => {
        ctx.fillStyle = '#09111A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.18)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 36); ctx.lineTo(gx, h - 38); ctx.stroke();
        }
        for (let gy = 48; gy < h - 36; gy += 38) {
            ctx.beginPath(); ctx.moveTo(18, gy); ctx.lineTo(w - 18, gy); ctx.stroke();
        }
        for (let layer = 0; layer < 4; layer++) {
            const yBase = 86 + layer * 24;
            ctx.strokeStyle = layer === 0 ? glowHex : (layer === 1 ? '#5EF2FF' : 'rgba(130, 220, 255, 0.42)');
            ctx.lineWidth = layer === 0 ? 5 : 2.5;
            ctx.beginPath();
            for (let x = 22; x <= w - 22; x += 6) {
                const t = (x - 22) / (w - 44);
                const wave = Math.sin(t * Math.PI * (4 + layer * 0.6) + layer * 0.7) * (28 - layer * 4)
                    + Math.sin(t * Math.PI * 11) * (8 - layer * 1.5);
                const py = yBase + wave;
                if (x === 22) ctx.moveTo(x, py); else ctx.lineTo(x, py);
            }
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('WAVE-01 HYPER', 22, 28, 240);
        ctx.fillStyle = '#FF9E2C';
        ctx.textAlign = 'right';
        ctx.fillText('124 BPM  POLY-8', w - 22, 28, 220);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#9BD8F0';
        ctx.font = 'bold 17px monospace';
        ctx.fillText('WT: 64%   CUT: 2.4kHz   RES: 42%', 22, h - 14, w - 44);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matRearPlate = makeCanvasDecal('mat_synth_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C2CDD8';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('OPENPOLY WAVE-X', 24, 48, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('AUDIO L/R   MIDI   CV/GATE   12V DC', 24, 92, w - 48);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_synth_body) matByName.mat_synth_body.color.set(p.body);
        if (matByName.mat_synth_deck) matByName.mat_synth_deck.color.set(p.deck);
        if (matByName.mat_synth_wood) matByName.mat_synth_wood.color.set(p.wood);
        if (matByName.mat_synth_frame) matByName.mat_synth_frame.color.set(p.frame);
        if (matByName.mat_synth_key_w) matByName.mat_synth_key_w.color.set(p.keyWhite);
        if (matByName.mat_synth_knob_cap) matByName.mat_synth_knob_cap.color.set(p.knobCap);
        if (matByName.mat_synth_pad_alt) {
            matByName.mat_synth_pad_alt.color.set(p.padAlt);
            setDayEmissive(matByName.mat_synth_pad_alt, p.padAlt, 0.22);
            setNightEmissive(matByName.mat_synth_pad_alt, p.padAlt, 1.15);
        }
        if (matByName.mat_synth_glow) {
            matByName.mat_synth_glow.color.set(g);
            setDayEmissive(matByName.mat_synth_glow, g, 0.35);
            setNightEmissive(matByName.mat_synth_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Stage Stand (Floor y=0 to standTopY)
    const legSpanX = L.chassisW * 0.43;
    const legTopZ = L.chassisD * 0.36;
    const legBotZ = L.chassisD * 0.48;
    const rLeg = 0.019 * S;
    const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.025 * S, 0.022 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const collarGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 10);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const topX = sx * legSpanX;
        const botX = sx * (legSpanX + 0.045 * S);
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const pBot = [botX, 0.022 * S, sz * legBotZ];
            const pTop = [topX, L.standTopY + 0.012 * S, sz * legTopZ];
            markNamedPart(makeStrutBetween(`stand_leg_${sideTag}_${zTag}`, pBot, pTop, [rLeg * 0.9, rLeg], matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }));
            const foot = makeMesh(`stand_foot_${sideTag}_${zTag}`, footGeo, matRubber);
            foot.position.set(botX, 0, sz * legBotZ);
            const collar = makeMesh(`stand_collar_${sideTag}_${zTag}`, collarGeo, matBrass);
            collar.position.set(topX, L.standTopY - 0.042 * S, sz * legTopZ);
            animGroup.add(foot, collar);
        }
        makeStrutBetween(`stand_side_top_${sideTag}`, [topX, L.standTopY - 0.012 * S, -legTopZ], [topX, L.standTopY - 0.012 * S, legTopZ], 0.017 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`stand_side_low_${sideTag}`, [botX - sx * 0.010 * S, 0.18 * S, -legBotZ * 0.92], [botX - sx * 0.010 * S, 0.18 * S, legBotZ * 0.92], 0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    }
    footGeo.dispose(); collarGeo.dispose();

    markNamedPart(makeStrutBetween('stand_cradle_front', [-legSpanX, L.standTopY - 0.014 * S, legTopZ], [legSpanX, L.standTopY - 0.014 * S, legTopZ], 0.017 * S, matFrame, { parent: animGroup, embed: 0.018 * S }));
    markNamedPart(makeStrutBetween('stand_cradle_rear', [-legSpanX, L.standTopY - 0.014 * S, -legTopZ], [legSpanX, L.standTopY - 0.014 * S, -legTopZ], 0.017 * S, matFrame, { parent: animGroup, embed: 0.018 * S }));
    makeStrutBetween('stand_rear_stretcher', [-legSpanX - 0.03 * S, 0.18 * S, -legBotZ * 0.90], [legSpanX + 0.03 * S, 0.18 * S, -legBotZ * 0.90], 0.016 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('stand_rear_diag', [-legSpanX - 0.02 * S, 0.18 * S, -legBotZ * 0.90], [legSpanX, L.standTopY - 0.014 * S, -legTopZ], 0.011 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

    // Floor Sustain Pedal + Coiled Audio Cable to Rear Panel
    const pedalBase = markNamedPart(makeMesh('sustain_pedal_base', makeRoundedBox(0.088 * S, 0.026 * S, 0.165 * S, 0.008 * S, 2, smooth), matRubber));
    pedalBase.position.set(-0.08 * S, 0.013 * S, 0.04 * S);
    const pedalTongue = makeMesh('sustain_pedal_tongue', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.095 * S, 0.004 * S, 1, 2.5)), matMetal);
    pedalTongue.position.set(-0.08 * S, 0.030 * S, 0.085 * S);
    pedalTongue.rotation.x = -0.14;
    const pedalCable = makeMesh('sustain_pedal_cable', makeTaperedTube([
        [-0.08 * S, 0.016 * S, -0.04 * S],
        [-0.08 * S, 0.016 * S, -legBotZ * 0.82],
        [-0.06 * S, 0.19 * S, -legBotZ * 0.88],
        [-0.06 * S, L.standTopY + 0.025 * S, -L.chassisD * 0.48]
    ], 0.0055 * S, 18, 6), matRubber);
    animGroup.add(pedalBase, pedalTongue, pedalCable);

    // 2. Main Wave Synth Chassis & Sculpted Wood Cheek Panels
    const chassisMesh = markNamedPart(makeMesh('synth_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.014 * S, 2, smooth)), matBody));
    chassisMesh.position.set(0, L.standTopY + L.chassisH * 0.5, 0);
    animGroup.add(chassisMesh);

    const cheekProfile = [
        [-L.chassisD * 0.52, -L.chassisH * 0.52],
        [L.chassisD * 0.52, -L.chassisH * 0.52],
        [L.chassisD * 0.52, L.chassisH * 0.28],
        [L.chassisD * 0.06, L.chassisH * 0.62],
        [-L.chassisD * 0.52, L.chassisH * 0.72]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekThick, 0.006 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`synth_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
        cheek.position.set(sx * (L.chassisW * 0.5 + L.cheekThick * 0.42), L.standTopY + L.chassisH * 0.5, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Top Control Deck Plate (stepped +0.008*S above chassis)
    const deckBackD = L.chassisD * 0.50;
    const deckBackZ = -L.chassisD * 0.5 + deckBackD * 0.5 + 0.018 * S;
    const deckPlate = markNamedPart(makeMesh('synth_control_deck', makeRoundedBox(L.chassisW - 0.036 * S, 0.012 * S, deckBackD, 0.004 * S, 1, 2.5), matDeck));
    deckPlate.position.set(0, L.deckTopY + 0.005 * S, deckBackZ);
    animGroup.add(deckPlate);

    // 3. Recessed Keybed & Sculpted Piano Keys
    const keybedX = L.wheelBayW * 0.5 - 0.01 * S;
    const keybedZ = L.chassisD * 0.5 - 0.098 * S;
    const keybedD = 0.175 * S;
    const keybedWell = markNamedPart(makeMesh('synth_keybed_well', makeRecessedPanel(L.keybedW, 0.026 * S, keybedD, 0.010 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matDeck));
    keybedWell.position.set(keybedX, L.deckTopY - 0.006 * S, keybedZ);
    animGroup.add(keybedWell);

    const wKeyGeo = makeRoundedBox(L.keyPitch * 0.88, 0.022 * S, keybedD - 0.026 * S, 0.003 * S, 1, 2.4);
    const bKeyGeo = makeRoundedBox(L.keyPitch * 0.56, 0.020 * S, (keybedD - 0.026 * S) * 0.58, 0.0025 * S, 1, 2.4);
    const startKeyX = keybedX - (L.whiteCount - 1) * L.keyPitch * 0.5;
    const blackOffsets = [0, 1, 3, 4, 5];

    for (let i = 0; i < L.whiteCount; i++) {
        const kx = startKeyX + i * L.keyPitch;
        const wKey = makeMesh(`key_w_${i}`, wKeyGeo, matKeyWhite);
        wKey.position.set(kx, L.deckTopY + 0.005 * S, keybedZ + 0.004 * S);
        animGroup.add(wKey);
    }
    for (let oct = 0; oct < L.keyOctaves; oct++) {
        for (const bo of blackOffsets) {
            const idx = oct * 7 + bo;
            const bx = startKeyX + (idx + 0.5) * L.keyPitch;
            const bKey = makeMesh(`key_b_${oct}_${bo}`, bKeyGeo, matRubber);
            bKey.position.set(bx, L.deckTopY + 0.019 * S, keybedZ - 0.028 * S);
            animGroup.add(bKey);
        }
    }
    wKeyGeo.dispose(); bKeyGeo.dispose();

    // 4. Pitch Bend & Modulation Wheels (Left Performance Bay on -X)
    const wheelBayX = -L.chassisW * 0.5 + L.wheelBayW * 0.5 + 0.032 * S;
    const wheelBay = markNamedPart(makeMesh('synth_wheel_bay', makeRecessedPanel(L.wheelBayW - 0.016 * S, 0.022 * S, 0.145 * S, 0.010 * S, 0.015 * S, 0.004 * S, { upAxis: '+y' }), matDeck));
    wheelBay.position.set(wheelBayX, L.deckTopY - 0.002 * S, keybedZ);
    animGroup.add(wheelBay);

    const rWheel = 0.028 * S;
    const wheelGeo = makeLatheProfile([[0, -0.011 * S], [rWheel, -0.011 * S], [rWheel * 1.03, 0], [rWheel, 0.011 * S], [0, 0.011 * S]], 14);
    const wheelRingGeo = makeLatheProfile([[0, -0.003 * S], [rWheel * 1.045, -0.003 * S], [rWheel * 1.045, 0.003 * S], [0, 0.003 * S]], 14);
    for (const [wi, wOff] of [-0.022 * S, 0.022 * S].entries()) {
        const wx = wheelBayX + wOff;
        const wheel = markNamedPart(makeMesh(wi === 0 ? 'wheel_pitch' : 'wheel_mod', wheelGeo, matRubber));
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(wx, L.deckTopY + 0.004 * S, keybedZ + 0.014 * S);
        const wGlow = makeMesh(`wheel_glow_${wi}`, wheelRingGeo, matGlow, false);
        wGlow.rotation.z = Math.PI * 0.5;
        wGlow.position.set(wx, L.deckTopY + 0.004 * S, keybedZ + 0.014 * S);
        animGroup.add(wheel, wGlow);
    }
    wheelGeo.dispose(); wheelRingGeo.dispose();

    // 5. Rotary Encoders, Linear Faders & Backlit Step-Sequencer Pads
    const rKnob = 0.016 * S;
    const knobBodyGeo = makeLatheProfile([[0, 0], [rKnob * 1.15, 0], [rKnob * 1.05, 0.006 * S], [rKnob * 0.92, 0.024 * S], [0, 0.024 * S]], 12);
    const knobCapGeo = makeLatheProfile([[0, 0.023 * S], [rKnob * 0.86, 0.023 * S], [rKnob * 0.80, 0.028 * S], [0, 0.028 * S]], 12);

    const knobStartX = L.hoodX + L.hoodW * 0.5 + 0.048 * S;
    const knobRightMax = L.chassisW * 0.5 - 0.048 * S;
    const knobCols = Math.max(2, Math.min(4, Math.floor((knobRightMax - knobStartX) / (0.056 * S)) + 1));
    for (let row = 0; row < 2; row++) {
        const kz = deckBackZ - 0.045 * S + row * 0.068 * S;
        for (let col = 0; col < knobCols; col++) {
            const kx = knobStartX + col * 0.056 * S;
            if (kx > knobRightMax) continue;
            const kBody = makeMesh(`synth_knob_${row}_${col}`, knobBodyGeo, matRubber);
            kBody.position.set(kx, L.deckTopY + 0.010 * S, kz);
            const kCap = makeMesh(`synth_knob_cap_${row}_${col}`, knobCapGeo, (row === 0 && col === 0) ? matKnobCap : matMetal);
            kCap.position.set(kx, L.deckTopY + 0.010 * S, kz);
            animGroup.add(kBody, kCap);
        }
    }
    knobBodyGeo.dispose(); knobCapGeo.dispose();

    // 4 Linear Channel Faders on the left deck zone
    const faderBaseX = -L.chassisW * 0.5 + 0.065 * S;
    const faderVal = [0.72, 0.35, 0.85, 0.50];
    const faderSlotGeo = makeRoundedBox(0.010 * S, 0.006 * S, 0.088 * S, 0.002 * S, 1, 2.4);
    const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    for (let fi = 0; fi < 4; fi++) {
        const fx = faderBaseX + fi * 0.036 * S;
        if (fx > L.hoodX - L.hoodW * 0.5 - 0.025 * S) break;
        const fSlot = makeMesh(`fader_slot_${fi}`, faderSlotGeo, matRubber);
        fSlot.position.set(fx, L.deckTopY + 0.012 * S, deckBackZ + 0.005 * S);
        const fCap = makeMesh(`fader_cap_${fi}`, faderCapGeo, fi === 0 ? matKnobCap : matMetal);
        fCap.position.set(fx, L.deckTopY + 0.021 * S, deckBackZ + 0.042 * S - faderVal[fi] * 0.074 * S);
        animGroup.add(fSlot, fCap);
    }
    faderSlotGeo.dispose(); faderCapGeo.dispose();

    // 8 Backlit Step-Sequencer Pads above Keybed
    const padCount = 8;
    const padSpacing = Math.min(0.044 * S, (L.keybedW * 0.72) / padCount);
    const padGeo = makeRoundedBox(padSpacing * 0.78, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5);
    const padStartX = keybedX - (padCount - 1) * padSpacing * 0.5;
    const padZ = deckBackZ + deckBackD * 0.5 - 0.022 * S;
    for (let pi = 0; pi < padCount; pi++) {
        const activeGlow = (pi === 0 || pi === 3 || pi === 6);
        const padMat = activeGlow ? matGlow : (pi === 4 ? matPadAlt : matRubber);
        const pad = makeMesh(`seq_pad_${pi}`, padGeo, padMat, !activeGlow);
        pad.position.set(padStartX + pi * padSpacing, L.deckTopY + 0.014 * S, padZ);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // 6. Articulated Hinged Wavetable OLED Oscilloscope Hood (lid_pivot, opens -X upward)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hoodX, L.deckTopY + 0.012 * S, L.hoodHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.34), 0, 0] });

    const hoodShell = markNamedPart(makeMesh('synth_oled_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodThick, L.hoodD, 0.009 * S, 2, smooth)), matBody));
    hoodShell.position.set(0, L.hoodThick * 0.5, L.hoodD * 0.5);
    const hoodBezel = makeMesh('synth_oled_bezel', makeRecessedPanel(L.hoodW - 0.028 * S, 0.010 * S, L.hoodD - 0.028 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' }), matFrame);
    hoodBezel.position.set(0, L.hoodThick + 0.003 * S, L.hoodD * 0.5);
    const screenBacking = makeMesh('synth_oled_backing', makeRoundedBox(L.hoodW - 0.056 * S, 0.006 * S, L.hoodD - 0.056 * S, 0.002 * S, 1, 2.5), matDeck);
    screenBacking.position.set(0, L.hoodThick + 0.004 * S, L.hoodD * 0.5);
    lidOff.add(hoodShell, hoodBezel, screenBacking);

    mountSurfaceDecal('synth_oled_screen', screenBacking, matOledDecal, [L.hoodW - 0.060 * S, L.hoodD - 0.060 * S], {
        face: '+y', surfaceOffset: 0.0045
    });

    const hingeGeo = makeLatheProfile([[0, -0.018 * S], [0.010 * S, -0.018 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const hs of [-1, 1]) {
        const knuckle = makeMesh(`hood_hinge_${hs > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(L.hoodX + hs * (L.hoodW * 0.34), L.deckTopY + 0.014 * S, L.hoodHingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // 7. Articulated Under-Keybed Utility / Patch-Cable Drawer (prismatic_slide on +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerY, L.chassisD * 0.5 - 0.036 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('synth_cable_drawer', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('synth_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('synth_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 8. Optional Modular CV Patchbay Expander & Gooseneck Task Light (outside hood sweep!)
    if (hasPatchbayRack) {
        const px = L.chassisW * 0.5 - L.patchW * 0.5 - 0.032 * S;
        const pz = -L.chassisD * 0.5 + L.patchD * 0.5 + 0.028 * S;
        const patchRack = markNamedPart(makeMesh('synth_patchbay_rack', bakeConvexEdgeHighlight(makeRoundedBox(L.patchW, L.patchH, L.patchD, 0.010 * S, 2, smooth)), matBody));
        patchRack.position.set(px, L.deckTopY + L.patchH * 0.45, pz);
        patchRack.rotation.x = 0.22;
        animGroup.add(patchRack);

        const rJack = 0.008 * S;
        const jackGeo = makeLatheProfile([[0, 0], [rJack, 0], [rJack, 0.009 * S], [rJack * 0.55, 0.009 * S], [0, 0.006 * S]], 8);
        const jackPts = [];
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
                const jx = px - 0.066 * S + c * 0.044 * S;
                const jy = L.deckTopY + 0.038 * S + r * 0.038 * S;
                const jz = pz + L.patchD * 0.50 + 0.004 * S - r * 0.008 * S;
                const jack = makeMesh(`patch_jack_${r}_${c}`, jackGeo, matBrass);
                jack.rotation.x = Math.PI * 0.5 + 0.22;
                jack.position.set(jx, jy, jz);
                animGroup.add(jack);
                jackPts.push([jx, jy, jz]);
            }
        }
        jackGeo.dispose();

        const cordA = makeMesh('patch_cord_a', makeTaperedTube([
            jackPts[0],
            [jackPts[0][0] + 0.02 * S, jackPts[0][1] - 0.025 * S, jackPts[0][2] + 0.055 * S],
            [jackPts[5][0] - 0.01 * S, jackPts[5][1] - 0.020 * S, jackPts[5][2] + 0.050 * S],
            jackPts[5]
        ], 0.0042 * S, 14, 6), matKnobCap);
        const cordB = makeMesh('patch_cord_b', makeTaperedTube([
            jackPts[2],
            [jackPts[2][0] + 0.015 * S, jackPts[2][1] - 0.022 * S, jackPts[2][2] + 0.048 * S],
            [jackPts[7][0] - 0.01 * S, jackPts[7][1] - 0.015 * S, jackPts[7][2] + 0.042 * S],
            jackPts[7]
        ], 0.0042 * S, 14, 6), matMetal);
        animGroup.add(cordA, cordB);

        // Gooseneck LED Studio Lamp anchored on rear-right corner of patchbay
        const gx = px + L.patchW * 0.36;
        const gz = pz - L.patchD * 0.28;
        const neck = makeMesh('studio_lamp_neck', makeTaperedTube([
            [gx, L.deckTopY + L.patchH * 0.85, gz],
            [gx + 0.015 * S, L.deckTopY + L.patchH + 0.14 * S, gz - 0.01 * S],
            [gx - 0.04 * S, L.deckTopY + L.patchH + 0.20 * S, gz + 0.08 * S],
            [gx - 0.08 * S, L.deckTopY + L.patchH + 0.17 * S, gz + 0.15 * S]
        ], 0.006 * S, 14, 6), matFrame);
        const lampHead = makeMesh('studio_lamp_head', makeRoundedBox(0.068 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.5), matFrame);
        lampHead.position.set(gx - 0.085 * S, L.deckTopY + L.patchH + 0.168 * S, gz + 0.155 * S);
        lampHead.rotation.set(0.32, 0.25, 0);
        const lampLed = makeMesh('studio_lamp_led', makeRoundedBox(0.052 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.4), matGlow, false);
        lampLed.position.set(gx - 0.085 * S, L.deckTopY + L.patchH + 0.158 * S, gz + 0.158 * S);
        lampLed.rotation.set(0.32, 0.25, 0);
        animGroup.add(neck, lampHead, lampLed);
    }

    // 9. Back-3/4 Rear I/O Panel, Heatsink Fins & Nameplate (on -Z face)
    const rearY = L.standTopY + L.chassisH * 0.50;
    const rearZ = -L.chassisD * 0.5;
    const rearBay = markNamedPart(makeMesh('synth_rear_io_bay', makeRecessedPanel(L.chassisW * 0.44, L.chassisH * 0.62, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S), matFrame));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(-L.chassisW * 0.18, rearY, rearZ - 0.006 * S);
    animGroup.add(rearBay);

    const rearJackGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0, 0.012 * S]], 8);
    for (let rj = 0; rj < 5; rj++) {
        const rjMesh = makeMesh(`rear_io_jack_${rj}`, rearJackGeo, rj < 2 ? matBrass : matMetal);
        rjMesh.rotation.x = -Math.PI * 0.5;
        rjMesh.position.set(-L.chassisW * 0.34 + rj * 0.044 * S, rearY, rearZ - 0.008 * S);
        animGroup.add(rjMesh);
    }
    rearJackGeo.dispose();

    const finGeo = makeRoundedBox(0.008 * S, L.chassisH * 0.54, 0.016 * S, 0.002 * S, 1, 2.4);
    for (let hf = 0; hf < 6; hf++) {
        const fin = makeMesh(`rear_heatsink_${hf}`, finGeo, matMetal);
        fin.position.set(L.chassisW * 0.26 + hf * 0.020 * S, rearY, rearZ - 0.008 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const plateHost = makeMesh('synth_rear_plate_host', makeRoundedBox(0.18 * S, 0.046 * S, 0.008 * S, 0.002 * S, 1, 2.4), matFrame);
    plateHost.position.set(L.chassisW * 0.06, rearY, rearZ - 0.006 * S);
    animGroup.add(plateHost);
    mountSurfaceDecal('synth_rear_nameplate', plateHost, matRearPlate, [0.168 * S, 0.040 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.playY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.hoodThick, L.hoodD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.chassisW * 0.30, L.deckTopY + 0.012 * S, -L.chassisD * 0.10], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_synth_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_synth_hood', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}