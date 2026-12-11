// Asset: studio_audio_mixer | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Sculpted pro-audio mixing console with sloped control deck, channel faders/EQ knobs,
// prismatic master fader, hinged backlit VU meter bridge, and rear XLR patchbay.

export const meta = {
    id: 'studio_audio_mixer',
    name: 'Studio Audio Mixer',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_mixing', 'prismatic_fader', 'tilting_meter_bridge', 'studio_equipment'],
    sceneTags: ['audio_mixer', 'creator_studio', 'music', 'podcast', 'console', 'pro_audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'vintage_walnut', 'arctic_broadcast'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasMeterBridge: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio 6-Ch Console', values: { colorway: 'studio_graphite', accentColor: '', channelCount: 6, hasMeterBridge: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Ch Podcast', values: { colorway: 'arctic_broadcast', accentColor: '', channelCount: 4, hasMeterBridge: false, openAmount: 0.2, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 8-Ch Analog Desk', values: { colorway: 'vintage_walnut', accentColor: '', channelCount: 8, hasMeterBridge: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Mastering', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', channelCount: 6, hasMeterBridge: true, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low-Profile 8-Ch Live', values: { colorway: 'arctic_broadcast', accentColor: '#FF9E2C', channelCount: 8, hasMeterBridge: false, openAmount: 0.4, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['broadcast_condenser_mic', 'studio_monitor_speaker', 'podcast_boom_desk', 'rackmount_audio_interface'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'vintage_walnut', 'arctic_broadcast'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawCh = clampInt(options.channelCount, 4, 8, 6);
    const channelCount = rawCh % 2 === 0 ? rawCh : clampInt(rawCh + 1, 4, 8, 6);
    const hasMeterBridge = options.hasMeterBridge !== undefined ? Boolean(options.hasMeterBridge) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, channelCount, hasMeterBridge, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_graphite: {
            body: '#323842', cheek: '#232830', wrist: '#3D3530', metal: '#C2CDD8',
            dark: '#1C2026', knobA: '#D4A24C', knobB: '#2F6FD6', knobC: '#E6ECEF',
            masterCap: '#C93B4B', glow: '#00E5FF', vuGlow: '#FF9E2C'
        },
        vintage_walnut: {
            body: '#444A52', cheek: '#7A4B28', wrist: '#52341F', metal: '#D4A24C',
            dark: '#22262C', knobA: '#C93B4B', knobB: '#3B8C5A', knobC: '#FFF6E5',
            masterCap: '#E05A2B', glow: '#FF9E2C', vuGlow: '#FFB84D'
        },
        arctic_broadcast: {
            body: '#DDE4EC', cheek: '#4A5464', wrist: '#3A424E', metal: '#B8C4D0',
            dark: '#2B313B', knobA: '#2F6FD6', knobB: '#FF9E2C', knobC: '#525964',
            masterCap: '#D6384C', glow: '#00E5FF', vuGlow: '#4CF0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);
    const vuGlowHex = resolveHex(accentColor, pal.vuGlow);

    const chanPitch = 0.056 * S;
    const masterW = 0.168 * S;
    const bodyW = channelCount * chanPitch + masterW + 0.044 * S;
    const bodyD = 0.44 * S;
    const halfD = bodyD * 0.5;
    const footH = 0.016 * S;
    const frontH = 0.064 * S;
    const rearH = 0.140 * S;
    const zDeckF = halfD - 0.036 * S;
    const zDeckR = -halfD + 0.068 * S;
    const yDeckF = footH + frontH;
    const yDeckR = footH + rearH;
    const deckRunZ = zDeckF - zDeckR;
    const deckRiseY = yDeckR - yDeckF;
    const deckLen = Math.hypot(deckRunZ, deckRiseY);
    const deckAngle = Math.atan2(deckRiseY, deckRunZ);

    const L = strictLayout({
        S, channelCount, hasMeterBridge, chanPitch, masterW,
        bodyW, bodyD, halfW: bodyW * 0.5, halfD,
        cheekW: 0.030 * S, footH, frontH, rearH,
        zDeckF, zDeckR, yDeckF, yDeckR, deckLen, deckAngle,
        deckMidZ: (zDeckF + zDeckR) * 0.5,
        deckMidY: (yDeckF + yDeckR) * 0.5,
        faderTrackLen: 0.118 * S,
        faderStroke: 0.088 * S,
        rKnob: 0.0115 * S,
        rDial: 0.028 * S,
        rJack: 0.0135 * S,
        rFoot: 0.022 * S,
        bridgeW: bodyW - 0.024 * S,
        bridgeH: 0.086 * S,
        bridgeD: 0.048 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_mixer_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.62,
        microTexture: true, microKind: 'panel_lines'
    });
    const matCheek = makeMat('mat_mixer_cheek', colorway === 'vintage_walnut' ? 'wood_natural' : 'secondary_trim', {
        color: pal.cheek, roughness: colorway === 'vintage_walnut' ? 0.72 : 0.48, metalness: colorway === 'vintage_walnut' ? 0.02 : 0.22
    });
    const matWrist = makeMat('mat_mixer_wrist', 'cloth_accent', {
        color: pal.wrist, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'leather'
    });
    const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_mixer_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_mixer_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.58, metalness: 0.16
    });
    const matKnobA = makeMat('mat_knob_a', 'primary_surface', { color: pal.knobA, roughness: 0.36, metalness: 0.08 });
    const matKnobB = makeMat('mat_knob_b', 'primary_surface', { color: pal.knobB, roughness: 0.36, metalness: 0.08 });
    const matKnobC = makeMat('mat_knob_c', 'primary_surface', { color: pal.knobC, roughness: 0.38, metalness: 0.06 });
    const matMasterCap = makeMat('mat_fader_master', 'primary_surface', { color: pal.masterCap, roughness: 0.34, metalness: 0.08 });
    const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
        color: '#A8DDF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLedWarm = makeMat('mat_led_warm', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.40 : 0.26,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.40
    });
    const matLedGreen = makeMat('mat_led_green', 'emissive_core', {
        color: '#34D97B', roughness: 0.16, metalness: 0.05,
        emissive: '#34D97B', emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: '#34D97B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#34D97B', nightEmissiveIntensity: 1.35
    });

    const matOledDecal = makeCanvasDecal('mat_oled_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B121A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3448';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MIX BUS 48kHz', 24, 46, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('-3.2 dB  124 BPM', 24, 82, w - 48);
        ctx.strokeStyle = '#34D97B';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 32; i++) {
            const x = 24 + (i / 32) * (w - 48);
            const y = h * 0.64 + Math.sin(i * 0.65) * 28 + Math.cos(i * 1.4) * 14;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const barColors = ['#34D97B', '#34D97B', '#34D97B', '#FF9E2C', '#FF3B6B'];
        for (let b = 0; b < 10; b++) {
            const bx = 24 + b * ((w - 48) / 10);
            ctx.fillStyle = barColors[Math.min(4, Math.floor(b / 2))];
            ctx.fillRect(bx, h - 42, (w - 48) / 10 - 6, 18);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matVuDecal = makeCanvasDecal('mat_vu_bridge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        const drawDial = (cx, label) => {
            const rw = w * 0.42, rh = h * 0.78;
            const x0 = cx - rw * 0.5, y0 = (h - rh) * 0.5;
            ctx.fillStyle = '#FFF2D6';
            ctx.fillRect(x0, y0, rw, rh);
            ctx.strokeStyle = '#2B313B';
            ctx.lineWidth = 5;
            ctx.strokeRect(x0, y0, rw, rh);
            const pivotY = y0 + rh * 0.90;
            const arcR = rh * 0.66;
            ctx.strokeStyle = '#2B313B';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(cx, pivotY, arcR, -Math.PI * 0.80, -Math.PI * 0.34);
            ctx.stroke();
            ctx.strokeStyle = '#C93B4B';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(cx, pivotY, arcR, -Math.PI * 0.34, -Math.PI * 0.20);
            ctx.stroke();
            ctx.strokeStyle = '#14181F';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx, pivotY);
            ctx.lineTo(cx + Math.cos(-Math.PI * 0.38) * (arcR + 8), pivotY + Math.sin(-Math.PI * 0.38) * (arcR + 8));
            ctx.stroke();
            ctx.fillStyle = '#22262E';
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, cx, y0 + rh * 0.80, rw - 24);
        };
        drawDial(w * 0.26, 'VU LEFT');
        drawDial(w * 0.74, 'VU RIGHT');
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.22,
        emissive: vuGlowHex, emissiveIntensity: nightMode ? 1.05 : 0.24,
        dayEmissive: vuGlowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: vuGlowHex, nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        const vg = rHex(applied.accentColor, p.vuGlow);
        if (matByName.mat_mixer_body) matByName.mat_mixer_body.color.set(p.body);
        if (matByName.mat_mixer_cheek) matByName.mat_mixer_cheek.color.set(p.cheek);
        if (matByName.mat_mixer_wrist) matByName.mat_mixer_wrist.color.set(p.wrist);
        if (matByName.mat_mixer_metal) matByName.mat_mixer_metal.color.set(p.metal);
        if (matByName.mat_mixer_dark) matByName.mat_mixer_dark.color.set(p.dark);
        if (matByName.mat_knob_a) matByName.mat_knob_a.color.set(p.knobA);
        if (matByName.mat_knob_b) matByName.mat_knob_b.color.set(p.knobB);
        if (matByName.mat_knob_c) matByName.mat_knob_c.color.set(p.knobC);
        if (matByName.mat_fader_master) matByName.mat_fader_master.color.set(p.masterCap);
        if (matByName.mat_led_glow) {
            matByName.mat_led_glow.color.set(g);
            setDayEmissive(matByName.mat_led_glow, g, 0.32);
            setNightEmissive(matByName.mat_led_glow, g, 1.55);
        }
        if (matByName.mat_oled_screen) {
            setDayEmissive(matByName.mat_oled_screen, g, 0.30);
            setNightEmissive(matByName.mat_oled_screen, g, 1.15);
        }
        if (matByName.mat_vu_bridge_decal) {
            setDayEmissive(matByName.mat_vu_bridge_decal, vg, 0.24);
            setNightEmissive(matByName.mat_vu_bridge_decal, vg, 1.05);
        }
    });

    // 1. Primary Wedge Chassis (extruded along X so 2D (z, y) profiles the ergonomic slope)
    const chassisPts = [
        [-L.halfD, L.footH],
        [L.halfD, L.footH],
        [L.halfD, L.footH + L.frontH * 0.72],
        [L.zDeckF, L.yDeckF],
        [L.zDeckR, L.yDeckR],
        [-L.halfD, L.yDeckR]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.bodyW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const chassisMesh = markNamedPart(makeMesh('mixer_chassis_main', chassisGeo, matBody));
    animGroup.add(chassisMesh);

    // 2. Sculpted Side Cheeks & Hex Bolts
    const cheekPts = [
        [-L.halfD - 0.008 * S, L.footH - 0.002 * S],
        [L.halfD + 0.010 * S, L.footH - 0.002 * S],
        [L.halfD + 0.010 * S, L.footH + L.frontH * 0.80],
        [L.zDeckF, L.yDeckF + 0.010 * S],
        [L.zDeckR, L.yDeckR + 0.012 * S],
        [-L.halfD - 0.008 * S, L.yDeckR + 0.012 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.007 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const boltGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0075 * S, 0.004 * S], [0.005 * S, 0.007 * S], [0, 0.007 * S]], 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekX = sgn * (L.halfW + L.cheekW * 0.5 - 0.004 * S);
        const cheekMesh = markNamedPart(makeMesh(`mixer_side_cheek_${tag}`, cheekGeo, matCheek));
        cheekMesh.position.set(cheekX, 0, 0);
        animGroup.add(cheekMesh);
        const boltPositions = [
            [L.halfD * 0.62, L.footH + L.frontH * 0.42],
            [0, L.footH + (L.frontH + L.rearH) * 0.34],
            [-L.halfD * 0.68, L.footH + L.rearH * 0.52]
        ];
        for (const [bi, [bz, by]] of boltPositions.entries()) {
            const bolt = makeMesh(`mixer_cheek_bolt_${tag}_${bi}`, boltGeo, matMetal);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(cheekX + sgn * (L.cheekW * 0.5 + 0.002 * S), by, bz);
            animGroup.add(bolt);
        }
    }
    cheekGeo.dispose();
    boltGeo.dispose();

    // 3. Four Rubber Isolation Feet with Brass Trim Rings
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]], 12);
    const footRingGeo = makeLatheProfile([[0, 0.004 * S], [L.rFoot * 1.03, 0.004 * S], [L.rFoot * 1.03, 0.011 * S], [0, 0.011 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.halfW - 0.036 * S);
            const fz = sz * (L.halfD - 0.044 * S);
            const foot = makeMesh(`mixer_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`mixer_foot_ring_${tag}`, footRingGeo, matMetal);
            ring.position.set(fx, 0, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footRingGeo.dispose();

    // 4. Padded Leather Front Wrist Bolster & Headphone Jack
    const wristMesh = markNamedPart(makeMesh('mixer_wrist_bolster', makeRoundedBox(L.bodyW - 0.012 * S, 0.026 * S, 0.042 * S, 0.010 * S, 2, 2.3), matWrist));
    wristMesh.position.set(0, L.yDeckF - 0.010 * S, L.halfD - 0.014 * S);
    animGroup.add(wristMesh);

    const hpCollarGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const hpJack = makeMesh('mixer_front_headphone_jack', hpCollarGeo, matMetal);
    hpJack.rotation.x = Math.PI * 0.5;
    hpJack.position.set(L.halfW - 0.045 * S, L.footH + L.frontH * 0.42, L.halfD - 0.002 * S);
    animGroup.add(hpJack);
    hpCollarGeo.dispose();

    // 5. Sloped Control Deck Frame (local +Y normal to slope, +Z down-slope toward front)
    const deckGroup = makeGroup('mixer_control_deck');
    deckGroup.position.set(0, L.deckMidY, L.deckMidZ);
    deckGroup.rotation.x = L.deckAngle;
    animGroup.add(deckGroup);

    const deckPlate = markNamedPart(makeMesh('mixer_deck_plate', makeRecessedPanel(L.bodyW - 0.026 * S, 0.016 * S, L.deckLen - 0.018 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }), matDark));
    deckPlate.position.set(0, -0.004 * S, 0);
    deckGroup.add(deckPlate);

    // Reusable geometries for channel strips
    const slotGeo = makeRoundedBox(0.010 * S, 0.008 * S, L.faderTrackLen, 0.002 * S, 1, 2.5);
    const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.032 * S, 0.004 * S, 2, 2.4));
    const faderStripeGeo = makeRoundedBox(0.025 * S, 0.004 * S, 0.005 * S, 0.001 * S, 1, 2.5);
    const knobBaseGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.88, 0.018 * S], [0, 0.018 * S]], 10);
    const knobCapGeo = makeLatheProfile([[0, 0.016 * S], [L.rKnob * 0.84, 0.016 * S], [L.rKnob * 0.78, 0.023 * S], [0, 0.023 * S]], 10);
    const padGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const ledDotGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);

    const chStartX = L.halfW - 0.048 * S;
    const knobMats = [matKnobA, matKnobB, matKnobC];
    for (let i = 0; i < L.channelCount; i++) {
        const cx = chStartX - i * L.chanPitch;
        const chSlot = makeMesh(`ch_${i + 1}_fader_slot`, slotGeo, matRubber);
        chSlot.position.set(cx, 0.001 * S, L.deckLen * 0.22);
        deckGroup.add(chSlot);

        const faderTravel = (rand() - 0.5) * (L.faderStroke * 0.72);
        const chCap = makeMesh(`ch_${i + 1}_fader_cap`, faderCapGeo, matKnobC);
        chCap.position.set(cx, 0.013 * S, L.deckLen * 0.22 + faderTravel);
        const chStripe = makeMesh(`ch_${i + 1}_fader_stripe`, faderStripeGeo, matDark);
        chStripe.position.set(cx, 0.021 * S, L.deckLen * 0.22 + faderTravel);
        deckGroup.add(chCap, chStripe);

        const muteBtn = makeMesh(`ch_${i + 1}_mute_pad`, padGeo, i % 3 === 0 ? matLedWarm : matGlow);
        muteBtn.position.set(cx, 0.006 * S, -L.deckLen * 0.01);
        deckGroup.add(muteBtn);

        const eqZPositions = [-L.deckLen * 0.13, -L.deckLen * 0.25, -L.deckLen * 0.37];
        for (let k = 0; k < 3; k++) {
            const kBase = makeMesh(`ch_${i + 1}_knob_${k + 1}_base`, knobBaseGeo, matRubber);
            kBase.position.set(cx, 0.001 * S, eqZPositions[k]);
            const kCap = makeMesh(`ch_${i + 1}_knob_${k + 1}_cap`, knobCapGeo, knobMats[k]);
            kCap.position.set(cx, 0.001 * S, eqZPositions[k]);
            deckGroup.add(kBase, kCap);
        }

        const peakLed = makeMesh(`ch_${i + 1}_peak_led`, ledDotGeo, i % 2 === 0 ? matLedGreen : matGlow);
        peakLed.position.set(cx + L.chanPitch * 0.34, 0.004 * S, L.deckLen * 0.06);
        deckGroup.add(peakLed);
    }

    // 6. Master Section (Right Side, -X)
    const masterCenterX = -L.halfW + L.masterW * 0.5 + 0.020 * S;
    const masterFaderX = masterCenterX + L.masterW * 0.26;
    const masterSlot = makeMesh('master_fader_slot', slotGeo, matRubber);
    masterSlot.position.set(masterFaderX, 0.001 * S, L.deckLen * 0.22);
    deckGroup.add(masterSlot);

    // Prismatic Master Fader Joint (Zeroed Rest Pose + Offset Preview)
    const faderMasterPivot = markNamedPart(mountPivotAtLocal('fader_master_pivot', deckGroup, [masterFaderX, 0.013 * S, L.deckLen * 0.22], {
        role: 'fader_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.faderStroke * 0.5, L.faderStroke * 0.5] },
        defaultOpenRatio: openAmount
    }));
    const masterSlideZ = (0.5 - openAmount) * L.faderStroke;
    const faderMasterOff = makeOffsetGroup(faderMasterPivot, 'fader_master_offset', { pos: [0, 0, masterSlideZ] });
    const masterCapMesh = markNamedPart(makeMesh('master_fader_cap', faderCapGeo, matMasterCap));
    const masterStripe = makeMesh('master_fader_stripe', faderStripeGeo, matKnobC);
    masterStripe.position.set(0, 0.008 * S, 0);
    faderMasterOff.add(masterCapMesh, masterStripe);

    // Large Master Monitor Jog Dial
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial * 0.96, 0.022 * S],
        [L.rDial * 0.84, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const dialMesh = markNamedPart(makeMesh('master_monitor_dial', dialGeo, matMetal));
    dialMesh.position.set(masterCenterX - L.masterW * 0.16, 0.001 * S, L.deckLen * 0.04);
    const dialNotch = makeMesh('master_dial_indicator', makeRoundedBox(0.005 * S, 0.005 * S, 0.012 * S, 0.001 * S, 1, 2.4), matGlow);
    dialNotch.position.set(masterCenterX - L.masterW * 0.16, 0.029 * S, L.deckLen * 0.04 - L.rDial * 0.48);
    deckGroup.add(dialMesh, dialNotch);
    dialGeo.dispose();

    // 2x2 Illuminated Sound-Pad / Transport Matrix
    const transportPadGeo = makeRoundedBox(0.026 * S, 0.011 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const padMats = [matGlow, matLedGreen, matLedWarm, matMasterCap];
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
            const pIdx = r * 2 + c;
            const px = masterCenterX - L.masterW * 0.24 + c * 0.036 * S;
            const pz = L.deckLen * 0.20 + r * 0.036 * S;
            const tPad = makeMesh(`master_sound_pad_${pIdx + 1}`, transportPadGeo, padMats[pIdx]);
            tPad.position.set(px, 0.006 * S, pz);
            deckGroup.add(tPad);
        }
    }
    transportPadGeo.dispose();

    // Recessed OLED Telemetry Screen in Upper Master Section
    const oledBezel = markNamedPart(makeMesh('master_oled_bezel', makeRoundedBox(L.masterW * 0.82, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.5), matMetal));
    oledBezel.position.set(masterCenterX, 0.006 * S, -L.deckLen * 0.26);
    deckGroup.add(oledBezel);
    mountSurfaceDecal('master_oled_display', oledBezel, matOledDecal, [L.masterW * 0.72, 0.056 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: deckGroup
    });

    slotGeo.dispose();
    faderCapGeo.dispose();
    faderStripeGeo.dispose();
    knobBaseGeo.dispose();
    knobCapGeo.dispose();
    padGeo.dispose();
    ledDotGeo.dispose();

    // 7. Hinged Tiltable Backlit VU Meter Bridge (Zeroed Rest Pose via lid_pivot)
    let topStackHost = animGroup;
    let topStackPos = [0, L.yDeckR, -L.halfD + 0.034 * S];
    if (L.hasMeterBridge) {
        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.yDeckR - 0.004 * S, -L.halfD + 0.044 * S], {
            role: 'meter_bridge_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-40, 10] }, defaultOpenRatio: openAmount
        }));
        const previewTilt = -(openAmount * 0.42);
        const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [previewTilt, 0, 0] });

        const knuckleGeo = makeLatheProfile([[0, -0.018 * S], [0.012 * S, -0.018 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 10);
        for (const sgn of [-1, 1]) {
            const kn = makeMesh(`bridge_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
            kn.rotation.z = Math.PI * 0.5;
            kn.position.set(sgn * (L.bridgeW * 0.36), 0.002 * S, 0);
            lidOff.add(kn);
        }
        knuckleGeo.dispose();

        const bridgeHousing = markNamedPart(makeMesh('meter_bridge_housing', makeRecessedPanel(L.bridgeW, L.bridgeH, L.bridgeD, 0.012 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matBody));
        bridgeHousing.position.set(0, L.bridgeH * 0.5 + 0.004 * S, 0);
        lidOff.add(bridgeHousing);

        const vuBackdrop = makeMesh('meter_bridge_vu_panel', makeRoundedBox(L.bridgeW - 0.030 * S, L.bridgeH - 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.5), matDark);
        vuBackdrop.position.set(0, L.bridgeH * 0.5 + 0.004 * S, L.bridgeD * 0.5 - 0.011 * S);
        lidOff.add(vuBackdrop);

        mountSurfaceDecal('meter_bridge_vu_decal', vuBackdrop, matVuDecal, [L.bridgeW - 0.036 * S, L.bridgeH - 0.032 * S], {
            face: '+z', surfaceOffset: 0.003 * S, parent: lidOff
        });

        const vuGlass = makeMesh('meter_bridge_glass', makeRoundedBox(L.bridgeW - 0.026 * S, L.bridgeH - 0.022 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
        vuGlass.position.set(0, L.bridgeH * 0.5 + 0.004 * S, L.bridgeD * 0.5 - 0.002 * S);
        lidOff.add(vuGlass);

        // Rear nameplate & vents on meter bridge for back_34 polish
        const bridgeRearPlate = makeMesh('meter_bridge_rear_badge', makeRoundedBox(L.bridgeW * 0.34, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5), matMetal);
        bridgeRearPlate.position.set(0, L.bridgeH * 0.5 + 0.004 * S, -L.bridgeD * 0.5 - 0.002 * S);
        lidOff.add(bridgeRearPlate);

        topStackHost = lidOff;
        topStackPos = [0, L.bridgeH + 0.004 * S, 0];
    }

    // 8. Rear Patchbay (-Z Face): XLR Inputs, Main Outs, Power Rocker & Cooling Fins
    const rearPanelH = L.rearH * 0.72;
    const rearPanelY = L.footH + L.rearH * 0.50;
    const rearBay = markNamedPart(makeMesh('mixer_rear_patchbay', makeRecessedPanel(L.bodyW - 0.036 * S, rearPanelH, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matDark));
    rearBay.position.set(0, rearPanelY, -L.halfD + 0.004 * S);
    animGroup.add(rearBay);

    const xlrCollarGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.012 * S], [L.rJack * 0.76, 0.014 * S], [0, 0.014 * S]], 10);
    const xlrCoreGeo = makeLatheProfile([[0, 0], [L.rJack * 0.62, 0], [L.rJack * 0.62, 0.015 * S], [0, 0.015 * S]], 8);
    for (let i = 0; i < L.channelCount; i++) {
        const jx = chStartX - i * L.chanPitch;
        const collar = makeMesh(`rear_xlr_collar_${i + 1}`, xlrCollarGeo, matMetal);
        collar.rotation.x = -Math.PI * 0.5;
        collar.position.set(jx, rearPanelY + 0.016 * S, -L.halfD - 0.001 * S);
        const core = makeMesh(`rear_xlr_core_${i + 1}`, xlrCoreGeo, matRubber);
        core.rotation.x = -Math.PI * 0.5;
        core.position.set(jx, rearPanelY + 0.016 * S, -L.halfD - 0.002 * S);
        animGroup.add(collar, core);
    }
    xlrCollarGeo.dispose();
    xlrCoreGeo.dispose();

    // Rear Power Rocker Switch & Heat-Sink Cooling Fins
    const pwrSwitch = makeMesh('rear_power_rocker', makeRoundedBox(0.028 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4), matMasterCap);
    pwrSwitch.position.set(masterCenterX - L.masterW * 0.18, rearPanelY + 0.012 * S, -L.halfD - 0.004 * S);
    const iecSocket = makeMesh('rear_power_iec', makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.4), matRubber);
    iecSocket.position.set(masterCenterX + L.masterW * 0.20, rearPanelY + 0.012 * S, -L.halfD - 0.003 * S);
    animGroup.add(pwrSwitch, iecSocket);

    const finGeo = makeRoundedBox(L.bodyW * 0.42, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`rear_cooling_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0.04 * S, rearPanelY - 0.016 * S - f * 0.012 * S, -L.halfD - 0.002 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 9. Standard Sockets & Analytical Collider
    addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.halfW - 0.045 * S, L.footH + L.frontH * 0.42, L.halfD + 0.010 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_mixer_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}