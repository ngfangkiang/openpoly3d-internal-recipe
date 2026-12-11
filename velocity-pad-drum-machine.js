// Asset: velocity_pad_drum_machine | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted wedged MPC-style beatmaker with 4x4/4x3 velocity pads, tiltable OLED display (lid_pivot),
// prismatic crossfader (fader_main_pivot), Q-Link encoders, hardwood side cheeks & rear MIDI/TRS I/O.

export const meta = {
    id: 'velocity_pad_drum_machine',
    name: 'Velocity Pad Drum Machine',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'velocity_pads', 'tiltable_display', 'sliding_fader'],
    sceneTags: ['drum_machine', 'sampler', 'music', 'studio', 'beatmaker', 'synthesizer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_cream', options: ['classic_cream', 'stealth_obsidian', 'synth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padGrid: { type: 'select', group: 'structure', default: '4x4_pro', options: ['4x4_pro', '4x3_compact'] },
        hasSideCheeks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cream MPC', values: { colorway: 'classic_cream', accentColor: '', padGrid: '4x4_pro', hasSideCheeks: true, openAmount: 0.55, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stealth Beatbox', values: { colorway: 'stealth_obsidian', accentColor: '', padGrid: '4x3_compact', hasSideCheeks: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Cobalt Studio Unit', values: { colorway: 'synth_cobalt', accentColor: '', padGrid: '4x4_pro', hasSideCheeks: true, openAmount: 1.0, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late Night Live Set', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', padGrid: '4x4_pro', hasSideCheeks: false, openAmount: 0.70, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Walnut 12-Pad Sampler', values: { colorway: 'classic_cream', accentColor: '#FF3B6B', padGrid: '4x3_compact', hasSideCheeks: true, openAmount: 0.30, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_monitor_speaker', 'analog_poly_synthesizer', 'dj_turntable_deck', 'modular_eurorack_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_cream', 'stealth_obsidian', 'synth_cobalt'], 'classic_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padGrid = pick(options.padGrid, ['4x4_pro', '4x3_compact'], '4x4_pro');
    const hasSideCheeks = options.hasSideCheeks !== undefined ? Boolean(options.hasSideCheeks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, padGrid, hasSideCheeks, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_cream: { body: '#EAE3D5', deck: '#363C46', wood: '#7A4F2B', metal: '#C6CED8', brass: '#D4A24C', rubber: '#262A31', leather: '#3B2B23', glow: '#FF9E2C', glowAlt: '#FF3B6B' },
        stealth_obsidian: { body: '#2C313A', deck: '#1E2228', wood: '#5A2D28', metal: '#8C97A6', brass: '#B8C4D0', rubber: '#181B20', leather: '#242830', glow: '#00E5FF', glowAlt: '#FF9E2C' },
        synth_cobalt: { body: '#2F548A', deck: '#242B36', wood: '#9C6B3F', metal: '#D0D8E2', brass: '#D4A24C', rubber: '#20242B', leather: '#2C3340', glow: '#FF3B6B', glowAlt: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isProGrid = padGrid === '4x4_pro';
    const padCols = isProGrid ? 4 : 3;
    const padRows = 4;

    const L = strictLayout({
        S,
        bodyW: (isProGrid ? 0.46 : 0.39) * S,
        bodyD: 0.36 * S,
        footH: 0.014 * S,
        frontTopY: 0.056 * S,
        rearTopY: 0.104 * S,
        cheekThick: 0.020 * S,
        padSize: 0.042 * S,
        padGap: 0.008 * S,
        padH: 0.009 * S,
        screenW: (isProGrid ? 0.195 : 0.168) * S,
        screenH: 0.108 * S,
        screenThick: 0.016 * S,
        faderStroke: 0.068 * S,
        rFoot: 0.018 * S,
        rKnob: 0.013 * S,
        rDial: 0.028 * S,
        rHinge: 0.009 * S,
        rJack: 0.007 * S,
        rBolt: 0.0045 * S
    });

    const deckSlopeRad = Math.atan2(L.rearTopY - L.frontTopY, L.bodyD);
    const deckLen = Math.hypot(L.bodyD, L.rearTopY - L.frontTopY);
    const deckMidY = (L.frontTopY + L.rearTopY) * 0.5;
    const smoothVal = roleProfile.smoothness || 2.45;

    const matBody = makeMat('mat_dm_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.12, weathering: 'subtle'
    });
    const matDeck = makeMat('mat_dm_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.58, metalness: 0.24, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_dm_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matRubber = makeMat('mat_dm_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.0, microKind: 'rubber'
    });
    const matPadIdle = makeMat('mat_dm_pad_idle', 'secondary_trim', {
        color: '#464E5A', roughness: 0.82, metalness: 0.0, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_dm_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_dm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_dm_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_dm_glass', 'glass_clear', {
        color: '#9EE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlowAlt = makeMat('mat_dm_glow_alt', 'emissive_core', {
        color: pal.glowAlt, roughness: 0.18, metalness: 0.04,
        emissive: pal.glowAlt, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: pal.glowAlt, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glowAlt, nightEmissiveIntensity: 1.25
    });
    const matBtnPlay = makeMat('mat_dm_btn_play', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.48, metalness: 0.05
    });
    const matBtnRec = makeMat('mat_dm_btn_rec', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.45, metalness: 0.05,
        emissive: '#C93B4B', emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: '#C93B4B', dayEmissiveIntensity: 0.12,
        nightEmissive: '#C93B4B', nightEmissiveIntensity: 0.95
    });

    const matOledDecal = makeCanvasDecal('mat_dm_oled_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B1018';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#151E2C';
        ctx.fillRect(0, 0, w, 40);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('OP3D BEATLAB MK-IV', 18, 27, 240);
        ctx.fillStyle = '#E8F2FF';
        ctx.fillText('128.0 BPM  4/4', w - 185, 27, 170);

        ctx.strokeStyle = '#233247';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 52, w - 32, 74);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
            const px = 22 + (i / 48) * (w - 44);
            const amp = Math.sin(i * 0.65) * Math.cos(i * 0.22) * 24 + Math.sin(i * 1.4) * 6;
            const py = 89 + amp;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const cols = 16;
        const stepW = (w - 48) / cols;
        const activeSteps = [0, 3, 4, 6, 8, 10, 12, 14, 15];
        for (let c = 0; c < cols; c++) {
            const active = activeSteps.includes(c);
            ctx.fillStyle = active ? (c % 4 === 0 ? glowHex : pal.glowAlt) : '#1D2736';
            ctx.fillRect(24 + c * stepW + 2, 142, stepW - 5, 26);
        }

        const labels = ['FILTER', 'RESO', 'SWING', 'DRIVE'];
        const vals = [0.78, 0.42, 0.62, 0.85];
        for (let i = 0; i < 4; i++) {
            const bx = 24 + i * ((w - 48) / 4);
            const bw = (w - 48) / 4 - 12;
            ctx.fillStyle = '#192231';
            ctx.fillRect(bx, 184, bw, 16);
            ctx.fillStyle = i % 2 === 0 ? glowHex : '#8FD3F4';
            ctx.fillRect(bx, 184, bw * vals[i], 16);
            ctx.fillStyle = '#B8C4D0';
            ctx.font = 'bold 14px monospace';
            ctx.fillText(labels[i], bx, 222, bw);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.48,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.48,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matRearPlate = makeCanvasDecal('mat_dm_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6C7888';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('VELOCITY PAD DRUM MACHINE', 24, 44, w - 48);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = '16px monospace';
        ctx.fillText('MAIN OUT L/R  |  MIDI IN/OUT  |  USB-C  |  12V DC', 24, 82, w - 48);
        ctx.fillStyle = glowHex;
        ctx.fillText('SER. NO. OP3D-MS-0416  •  24-BIT / 96KHZ', 24, 110, w - 48);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.42, metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dm_body) matByName.mat_dm_body.color.set(p.body);
        if (matByName.mat_dm_deck) matByName.mat_dm_deck.color.set(p.deck);
        if (matByName.mat_dm_wood) matByName.mat_dm_wood.color.set(p.wood);
        if (matByName.mat_dm_metal) matByName.mat_dm_metal.color.set(p.metal);
        if (matByName.mat_dm_brass) matByName.mat_dm_brass.color.set(p.brass);
        if (matByName.mat_dm_rubber) matByName.mat_dm_rubber.color.set(p.rubber);
        if (matByName.mat_dm_leather) matByName.mat_dm_leather.color.set(p.leather);
        if (matByName.mat_dm_glow) {
            matByName.mat_dm_glow.color.set(g);
            setDayEmissive(matByName.mat_dm_glow, g, 0.35);
            setNightEmissive(matByName.mat_dm_glow, g, 1.45);
        }
        if (matByName.mat_dm_glow_alt) {
            matByName.mat_dm_glow_alt.color.set(p.glowAlt);
            setDayEmissive(matByName.mat_dm_glow_alt, p.glowAlt, 0.28);
            setNightEmissive(matByName.mat_dm_glow_alt, p.glowAlt, 1.25);
        }
    });

    // 1. Base Rubber Feet & Lower Chassis Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, 0.004 * S],
        [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`dm_foot_${fTag}`, footGeo, matRubber);
            foot.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), 0, sz * (L.bodyD * 0.5 - 0.036 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basePan = markNamedPart(makeMesh(
        'dm_base_pan',
        makeRoundedBox(L.bodyW - 0.016 * S, 0.016 * S, L.bodyD - 0.016 * S, 0.006 * S, 2, smoothVal),
        matDeck
    ));
    basePan.position.set(0, L.footH + 0.006 * S, 0);
    animGroup.add(basePan);

    // 2. Main Wedged Chassis Body (extruded along X: 2D (u, v) -> 3D (-w, v, u))
    const halfD = L.bodyD * 0.5;
    const wedgePts = [
        [-halfD, L.footH + 0.006 * S],
        [halfD, L.footH + 0.006 * S],
        [halfD, L.frontTopY - 0.006 * S],
        [-halfD, L.rearTopY - 0.006 * S]
    ];
    const chassisBody = markNamedPart(makeMesh(
        'dm_chassis_body',
        bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.bodyW - 0.012 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2
        })),
        matBody
    ));
    animGroup.add(chassisBody);

    // 3. Hardwood Side Cheeks + Brass Bolts + Leather Wrist Rest (Structure Knob)
    if (hasSideCheeks) {
        const cheekPts = [
            [-halfD - 0.006 * S, L.footH + 0.002 * S],
            [halfD + 0.010 * S, L.footH + 0.002 * S],
            [halfD + 0.010 * S, L.frontTopY + 0.006 * S],
            [-halfD - 0.006 * S, L.rearTopY + 0.008 * S]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.005 * S, {
            axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
        }));
        const boltGeo = makeLatheProfile([
            [0, 0], [L.rBolt, 0], [L.rBolt, 0.004 * S], [L.rBolt * 0.65, 0.006 * S], [0, 0.006 * S]
        ], 6);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const cheekX = sgn * (L.bodyW * 0.5 + L.cheekThick * 0.35);
            const cheek = markNamedPart(makeMesh(`dm_wood_cheek_${sideTag}`, cheekGeo, matWood));
            cheek.position.set(cheekX, 0, 0);
            animGroup.add(cheek);

            for (const [bi, bz] of [-0.11 * S, 0, 0.11 * S].entries()) {
                const bolt = makeMesh(`dm_cheek_bolt_${sideTag}_${bi}`, boltGeo, matBrass);
                const frac = (halfD - bz) / L.bodyD;
                const by = L.footH + 0.022 * S + frac * 0.024 * S;
                bolt.position.set(cheekX + sgn * (L.cheekThick * 0.5 + 0.003 * S), by, bz);
                bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(bolt);
            }
        }
        cheekGeo.dispose();
        boltGeo.dispose();

        const wristRest = markNamedPart(makeMesh(
            'dm_wrist_rest',
            makeRoundedBox(L.bodyW - 0.012 * S, 0.024 * S, 0.036 * S, 0.010 * S, 2, 2.3),
            matLeather
        ));
        wristRest.position.set(0, L.footH + 0.020 * S, halfD + 0.014 * S);
        animGroup.add(wristRest);
    } else {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bumper = markNamedPart(makeMesh(
                `dm_side_bumper_${sideTag}`,
                makeRoundedBox(0.014 * S, 0.028 * S, L.bodyD - 0.03 * S, 0.006 * S, 2, 2.4),
                matRubber
            ));
            bumper.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.footH + 0.028 * S, 0);
            animGroup.add(bumper);
        }
    }

    // 4. Deck-Aligned Surface Group (Local Y=0 sits flush on top slope, +Y is outward normal)
    const deckGroup = makeGroup('dm_deck_plane');
    deckGroup.position.set(0, deckMidY, 0);
    deckGroup.rotation.x = deckSlopeRad;
    animGroup.add(deckGroup);

    const deckPlateW = L.bodyW - 0.036 * S;
    const deckPlateL = deckLen - 0.030 * S;
    const deckPlate = markNamedPart(makeMesh(
        'dm_deck_faceplate',
        makeRoundedBox(deckPlateW, 0.012 * S, deckPlateL, 0.004 * S, 2, 2.5),
        matDeck
    ));
    deckPlate.position.set(0, 0, 0);
    deckGroup.add(deckPlate);

    const deckSurfaceY = 0.006 * S;

    // 5. Recessed Velocity Pad Matrix (Left/Center-Left Zone)
    const padPitch = L.padSize + L.padGap;
    const gridW = padCols * L.padSize + (padCols - 1) * L.padGap;
    const gridD = padRows * L.padSize + (padRows - 1) * L.padGap;
    const padZoneX = -deckPlateW * 0.5 + gridW * 0.5 + 0.024 * S;
    const padZoneZ = deckPlateL * 0.5 - gridD * 0.5 - 0.022 * S;

    const padWell = markNamedPart(makeMesh(
        'dm_pad_well',
        makeRecessedPanel(gridW + 0.022 * S, 0.010 * S, gridD + 0.022 * S, 0.009 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' }),
        matRubber
    ));
    padWell.position.set(padZoneX, deckSurfaceY + 0.002 * S, padZoneZ);
    deckGroup.add(padWell);

    const padGeo = makeRoundedBox(L.padSize, L.padH, L.padSize, 0.005 * S, 1, 2.4);
    const padRimGeo = makeRoundedBox(L.padSize + 0.004 * S, 0.004 * S, L.padSize + 0.004 * S, 0.003 * S, 1, 2.5);
    for (let r = 0; r < padRows; r++) {
        for (let c = 0; c < padCols; c++) {
            const px = padZoneX - gridW * 0.5 + L.padSize * 0.5 + c * padPitch;
            const pz = padZoneZ - gridD * 0.5 + L.padSize * 0.5 + r * padPitch;
            const isHeroBank = (r === padRows - 1) || (r === 1 && c === 0);
            const padMat = matPadIdle;
            const padMesh = makeMesh(`dm_pad_r${r}_c${c}`, padGeo, padMat);
            padMesh.position.set(px, deckSurfaceY + L.padH * 0.5 + 0.002 * S, pz);
            deckGroup.add(padMesh);

            if (isHeroBank) {
                const rimMat = (c % 2 === 0) ? matGlow : matGlowAlt;
                const rimMesh = makeMesh(`dm_pad_led_r${r}_c${c}`, padRimGeo, rimMat, false);
                rimMesh.position.set(px, deckSurfaceY + 0.002 * S, pz);
                deckGroup.add(rimMesh);
            }
        }
    }
    padGeo.dispose();
    padRimGeo.dispose();

    // 6. Upper-Left Q-Link Rotary Encoders & VU Level Meter Bar
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.12, 0.004 * S],
        [L.rKnob, 0.005 * S], [L.rKnob * 0.94, 0.022 * S],
        [L.rKnob * 0.78, 0.025 * S], [0, 0.025 * S]
    ], 14);
    const knobTickGeo = makeRoundedBox(0.003 * S, 0.003 * S, L.rKnob * 0.72, 0.001 * S, 1, 2.4);
    const knobRowZ = padZoneZ - gridD * 0.5 - 0.044 * S;
    const knobCount = isProGrid ? 4 : 3;
    const knobSpan = gridW - 0.020 * S;
    for (let i = 0; i < knobCount; i++) {
        const kx = padZoneX - knobSpan * 0.5 + (knobCount > 1 ? (i / (knobCount - 1)) * knobSpan : 0);
        const knob = markNamedPart(makeMesh(`dm_qlink_knob_${i + 1}`, knobGeo, matMetal));
        knob.position.set(kx, deckSurfaceY, knobRowZ);
        const tick = makeMesh(`dm_qlink_tick_${i + 1}`, knobTickGeo, matGlow, false);
        tick.position.set(kx, deckSurfaceY + 0.025 * S, knobRowZ - L.rKnob * 0.24);
        tick.rotation.y = (i - 1.5) * 0.55;
        deckGroup.add(knob, tick);
    }
    knobGeo.dispose();
    knobTickGeo.dispose();

    const vuBase = makeMesh('dm_vu_housing', makeRoundedBox(gridW * 0.85, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.5), matRubber);
    vuBase.position.set(padZoneX, deckSurfaceY + 0.002 * S, knobRowZ - 0.036 * S);
    deckGroup.add(vuBase);
    for (let v = 0; v < 6; v++) {
        const vx = padZoneX - gridW * 0.34 + v * (gridW * 0.68 / 5);
        const vMat = v >= 4 ? matGlowAlt : matGlow;
        const led = makeMesh(`dm_vu_led_${v}`, makeRoundedBox(0.012 * S, 0.004 * S, 0.007 * S, 0.001 * S, 1, 2.4), vMat, false);
        led.position.set(vx, deckSurfaceY + 0.005 * S, knobRowZ - 0.036 * S);
        deckGroup.add(led);
    }

    // 7. Right Control Column: Jog/Data Dial + Transport Keys
    const rightColX = deckPlateW * 0.5 - 0.072 * S;
    const dialZ = 0.028 * S;
    const dialBezel = makeMesh(
        'dm_dial_bezel',
        makeLatheProfile([[0, 0], [L.rDial * 1.15, 0], [L.rDial * 1.15, 0.006 * S], [L.rDial * 1.04, 0.008 * S], [0, 0.008 * S]], 18),
        matBrass
    );
    dialBezel.position.set(rightColX, deckSurfaceY, dialZ);
    const dataDial = markNamedPart(makeMesh(
        'dm_data_dial',
        makeLatheProfile([
            [0, 0], [L.rDial, 0], [L.rDial, 0.016 * S],
            [L.rDial * 0.88, 0.020 * S], [L.rDial * 0.45, 0.018 * S], [0, 0.018 * S]
        ], 20),
        matMetal
    ));
    dataDial.position.set(rightColX, deckSurfaceY + 0.002 * S, dialZ);
    const dialDimple = makeMesh('dm_dial_dimple', makeRoundedBox(0.010 * S, 0.003 * S, 0.010 * S, 0.003 * S, 1, 2.2), matDeck);
    dialDimple.position.set(rightColX + L.rDial * 0.45, deckSurfaceY + 0.020 * S, dialZ + L.rDial * 0.25);
    deckGroup.add(dialBezel, dataDial, dialDimple);

    const transportZ = 0.092 * S;
    const transportSpecs = [
        { id: 'stop', dx: -0.042 * S, mat: matRubber },
        { id: 'play', dx: -0.014 * S, mat: matBtnPlay },
        { id: 'rec', dx: 0.014 * S, mat: matBtnRec },
        { id: 'tap', dx: 0.042 * S, mat: matBrass }
    ];
    for (const btn of transportSpecs) {
        const keycap = makeMesh(`dm_btn_${btn.id}`, makeRoundedBox(0.021 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4), btn.mat);
        keycap.position.set(rightColX + btn.dx, deckSurfaceY + 0.004 * S, transportZ);
        deckGroup.add(keycap);
    }

    // 8. Prismatic Horizontal Crossfader (fader_main_pivot, world-aligned X slide)
    const faderDeckZ = deckPlateL * 0.5 - 0.036 * S;
    const faderTrack = markNamedPart(makeMesh(
        'dm_fader_track',
        makeRecessedPanel(L.faderStroke + 0.036 * S, 0.009 * S, 0.026 * S, 0.007 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' }),
        matRubber
    ));
    faderTrack.position.set(rightColX, deckSurfaceY + 0.002 * S, faderDeckZ);
    deckGroup.add(faderTrack);

    const faderWorldY = deckMidY - Math.sin(deckSlopeRad) * faderDeckZ + Math.cos(deckSlopeRad) * (deckSurfaceY + 0.004 * S);
    const faderWorldZ = Math.cos(deckSlopeRad) * faderDeckZ + Math.sin(deckSlopeRad) * (deckSurfaceY + 0.004 * S);
    const faderPivot = markNamedPart(mountPivotAtLocal('fader_main_pivot', animGroup, [rightColX, faderWorldY, faderWorldZ], {
        role: 'fader_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.faderStroke * 0.5, L.faderStroke * 0.5] },
        defaultOpenRatio: openAmount
    }));
    const faderOff = makeOffsetGroup(faderPivot, 'fader_slide_offset', {
        pos: [(openAmount - 0.5) * L.faderStroke, 0, 0]
    });
    const faderStem = makeMesh('dm_fader_stem', makeRoundedBox(0.005 * S, 0.012 * S, 0.006 * S, 0.001 * S, 1, 2.4), matMetal);
    faderStem.position.set(0, 0.002 * S, 0);
    faderStem.rotation.x = deckSlopeRad;
    const faderCap = markNamedPart(makeMesh('dm_fader_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.4)), matMetal));
    faderCap.position.set(0, 0.010 * S, 0.002 * S);
    faderCap.rotation.x = deckSlopeRad;
    const faderLine = makeMesh('dm_fader_line', makeRoundedBox(0.003 * S, 0.003 * S, 0.022 * S, 0.001 * S, 1, 2.4), matGlow, false);
    faderLine.position.set(0, 0.017 * S, 0.003 * S);
    faderLine.rotation.x = deckSlopeRad;
    faderOff.add(faderStem, faderCap, faderLine);

    // 9. Recessed Display Bay & Hinged Tiltable OLED Screen (lid_pivot, opens upward via -X)
    const screenBayX = rightColX - 0.018 * S;
    const screenBayZ = -deckPlateL * 0.5 + L.screenH * 0.5 + 0.022 * S;
    const screenBay = markNamedPart(makeMesh(
        'dm_screen_bay',
        makeRecessedPanel(L.screenW + 0.016 * S, 0.012 * S, L.screenH + 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }),
        matRubber
    ));
    screenBay.position.set(screenBayX, deckSurfaceY + 0.001 * S, screenBayZ);
    deckGroup.add(screenBay);

    const hingeDeckZ = screenBayZ - L.screenH * 0.5;
    const hingeWorldY = deckMidY - Math.sin(deckSlopeRad) * hingeDeckZ + Math.cos(deckSlopeRad) * (deckSurfaceY + 0.008 * S);
    const hingeWorldZ = Math.cos(deckSlopeRad) * hingeDeckZ + Math.sin(deckSlopeRad) * (deckSurfaceY + 0.008 * S);

    const hingeGeo = makeLatheProfile([[0, 0], [L.rHinge, 0], [L.rHinge, 0.024 * S], [0, 0.024 * S]], 12);
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`dm_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
        knuckle.position.set(screenBayX + sgn * (L.screenW * 0.34), hingeWorldY, hingeWorldZ);
        knuckle.rotation.z = Math.PI * 0.5;
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [screenBayX, hingeWorldY, hingeWorldZ], {
        role: 'screen_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidTiltRad = -(openAmount * 1.16);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [lidTiltRad + deckSlopeRad, 0, 0] });

    const screenHousing = markNamedPart(makeMesh(
        'dm_screen_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenThick, L.screenH, 0.006 * S, 2, smoothVal)),
        matBody
    ));
    screenHousing.position.set(0, L.screenThick * 0.5, L.screenH * 0.5);
    lidOff.add(screenHousing);

    mountSurfaceDecal('dm_screen_oled_decal', screenHousing, matOledDecal, [L.screenW * 0.88, L.screenH * 0.80], {
        face: '+y', surfaceOffset: 0.0045
    });

    const screenGlass = makeMesh(
        'dm_screen_glass',
        makeRoundedBox(L.screenW * 0.90, 0.002 * S, L.screenH * 0.82, 0.001 * S, 1, 2.5),
        matGlass, false
    );
    screenGlass.position.set(0, L.screenThick + 0.0055 * S, L.screenH * 0.5);
    lidOff.add(screenGlass);

    const screenBackRibs = makeMesh(
        'dm_screen_back_ribs',
        makeRecessedPanel(L.screenW * 0.72, 0.006 * S, L.screenH * 0.52, 0.008 * S, 0.004 * S, 0.002 * S, { upAxis: '-y' }),
        matDeck
    );
    screenBackRibs.position.set(0, -0.001 * S, L.screenH * 0.5);
    lidOff.add(screenBackRibs);

    // 10. Rear I/O Panel (-Z Face: 1/4" TRS Jacks, MIDI DIN, USB, Power Switch & Louvers)
    const rearY = L.footH + (L.rearTopY - L.footH) * 0.5;
    const rearPanel = markNamedPart(makeMesh(
        'dm_rear_io_panel',
        makeRecessedPanel(L.bodyW * 0.82, (L.rearTopY - L.footH) * 0.62, 0.016 * S, 0.008 * S, 0.009 * S, 0.003 * S, { face: '-z' }),
        matDeck
    ));
    rearPanel.position.set(0, rearY, -halfD + 0.002 * S);
    animGroup.add(rearPanel);

    const jackGeo = makeLatheProfile([
        [0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.005 * S],
        [L.rJack * 0.88, 0.006 * S], [L.rJack * 0.88, 0.011 * S], [0, 0.011 * S]
    ], 8);
    for (let j = 0; j < 4; j++) {
        const jx = -L.bodyW * 0.30 + j * (0.028 * S);
        const jack = makeMesh(`dm_rear_trs_jack_${j + 1}`, jackGeo, matMetal);
        jack.position.set(jx, rearY + 0.006 * S, -halfD - 0.003 * S);
        jack.rotation.x = -Math.PI * 0.5;
        animGroup.add(jack);
    }
    jackGeo.dispose();

    const midiGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 12);
    for (let m = 0; m < 2; m++) {
        const mx = -0.015 * S + m * (0.032 * S);
        const midi = makeMesh(`dm_rear_midi_${m + 1}`, midiGeo, matRubber);
        midi.position.set(mx, rearY + 0.006 * S, -halfD - 0.002 * S);
        midi.rotation.x = -Math.PI * 0.5;
        animGroup.add(midi);
    }
    midiGeo.dispose();

    const usbPort = makeMesh('dm_rear_usb_port', makeRoundedBox(0.018 * S, 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.4), matMetal);
    usbPort.position.set(0.068 * S, rearY + 0.006 * S, -halfD - 0.002 * S);
    const pwrSwitch = makeMesh('dm_rear_power_switch', makeRoundedBox(0.016 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4), matBtnRec);
    pwrSwitch.position.set(L.bodyW * 0.30, rearY + 0.006 * S, -halfD - 0.004 * S);
    animGroup.add(usbPort, pwrSwitch);

    mountSurfaceDecal('dm_rear_spec_decal', rearPanel, matRearPlate, [L.bodyW * 0.44, 0.018 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.014 * S]
    });

    // 11. Standard Sockets & Colliders
    addSocket('slot_1', animGroup, [-L.bodyW * 0.32, L.footH + 0.022 * S, halfD + 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', lidOff, [0, L.screenThick + 0.008 * S, L.screenH * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [screenBayX, deckMidY + 0.015 * S, screenBayZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(chassisBody, { name: 'col_dm_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(screenHousing, { name: 'col_dm_screen', type: 'box', parentNode: lidOff, layer: 'mechanism' });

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