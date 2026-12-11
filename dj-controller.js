// Asset: dj_controller | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Dual-deck pro DJ controller with articulated jog platters, sliding faders, hinged OLED waveform display, and rear I/O panel.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'dj_controller',
    name: 'Pro Dual-Deck DJ Controller',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.52, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dj_controller', 'rotary_jog_wheels', 'sliding_faders', 'openable_display_lid'],
    sceneTags: ['dj_controller', 'music', 'stage', 'mixer', 'turntable', 'electronics', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'club_obsidian', options: ['club_obsidian', 'studio_silver', 'neon_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 0.84, min: 0.74, max: 0.96, step: 0.04 },
        hasSideHandles: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.85, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Club Obsidian Hero', values: { colorway: 'club_obsidian', accentColor: '', deckWidth: 0.84, hasSideHandles: true, openAmount: 0.85, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Folded', values: { colorway: 'studio_silver', accentColor: '', deckWidth: 0.74, hasSideHandles: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Tour Rig', values: { colorway: 'club_obsidian', accentColor: '#FF9E2C', deckWidth: 0.96, hasSideHandles: true, openAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Club Night Booth', values: { colorway: 'neon_cyber', accentColor: '#00E5FF', deckWidth: 0.88, hasSideHandles: true, openAmount: 0.90, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Studio Deck', values: { colorway: 'studio_silver', accentColor: '#FF3B6B', deckWidth: 0.84, hasSideHandles: false, openAmount: 0.75, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dj_booth_stand', 'studio_monitor_speaker', 'dj_headphones', 'stage_moving_head_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['club_obsidian', 'studio_silver', 'neon_cyber'], 'club_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 0.74, 0.96, 0.84);
    const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasSideHandles, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        club_obsidian: { chassis: '#262B34', deck: '#1C2028', platter: '#B8C4D0', trim: '#D4A24C', rubber: '#181B22', ledA: '#00E5FF', ledB: '#FF3B6B' },
        studio_silver: { chassis: '#CFD6DF', deck: '#333A46', platter: '#DCE4EC', trim: '#7F8B99', rubber: '#282D36', ledA: '#2F6FD6', ledB: '#FF9E2C' },
        neon_cyber: { chassis: '#1E2132', deck: '#141724', platter: '#8FA3BC', trim: '#00E5FF', rubber: '#141620', ledA: '#00E5FF', ledB: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.club_obsidian;
    const ledAHex = resolveHex(accentColor, pal.ledA);
    const ledBHex = pal.ledB;

    const bodyW = deckWidth * S;
    const bodyD = 0.44 * S;
    const footH = 0.018 * S;
    const bodyH = 0.082 * S;
    const topY = footH + bodyH;
    const rPlatter = Math.min(0.112 * S, bodyW * 0.135);
    const deckX = bodyW * 0.305;

    const L = strictLayout({
        S, bodyW, bodyD, footH, bodyH, topY,
        deckW: bodyW - 0.044 * S,
        deckD: bodyD - 0.044 * S,
        deckX,
        rPlatter,
        platterZ: -0.022 * S,
        platterH: 0.022 * S,
        mixerW: Math.max(0.21 * S, bodyW * 0.27),
        mixerD: bodyD - 0.072 * S,
        faderStroke: 0.032 * S,
        xfaderStroke: 0.038 * S,
        lidW: Math.min(0.25 * S, bodyW * 0.30),
        lidD: 0.118 * S,
        lidThick: 0.015 * S,
        lidHingeZ: -bodyD * 0.5 + 0.032 * S,
        rKnob: 0.014 * S,
        rBtn: 0.017 * S,
        rFoot: 0.026 * S,
        rJack: 0.008 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matChassis = makeMat('mat_dj_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matDeck = makeMat('mat_dj_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.64, metalness: 0.14, microKind: 'panel_lines'
    });
    const matPlatter = makeMat('mat_dj_platter', 'metal_hardware', {
        color: pal.platter, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matTrim = makeMat('mat_dj_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_dj_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPadBase = makeMat('mat_dj_pad_base', 'secondary_trim', {
        color: '#2B303A', roughness: 0.74, metalness: 0.02, microKind: 'rubber'
    });
    const matLedA = makeMat('mat_dj_led_a', 'emissive_core', {
        color: ledAHex, roughness: 0.14, metalness: 0.05,
        emissive: ledAHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: ledAHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledAHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLedB = makeMat('mat_dj_led_b', 'emissive_core', {
        color: ledBHex, roughness: 0.14, metalness: 0.05,
        emissive: ledBHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: ledBHex, dayEmissiveIntensity: 0.26,
        nightEmissive: ledBHex, nightEmissiveIntensity: 1.45
    });
    const matGlass = makeMat('mat_dj_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });

    const makeDeckDialDecal = (deckLabel, accentHex) => makeCanvasDecal(`mat_decal_jog_${deckLabel}`, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        ctx.fillStyle = '#141821';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.84, -Math.PI * 0.75, Math.PI * 0.45); ctx.stroke();
        ctx.strokeStyle = '#E8EEF5';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cx, cy - rad * 0.18); ctx.lineTo(cx, cy - rad * 0.76); ctx.stroke();
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`DECK ${deckLabel}`, cx, cy + 28, w * 0.68);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('128.0 BPM', cx, cy + 72, w * 0.64);
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matDialA = makeDeckDialDecal('A', ledAHex);
    const matDialB = makeDeckDialDecal('B', ledBHex);

    const matOledScreen = makeCanvasDecal('mat_dj_oled_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1119';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#253042';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = ledAHex;
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CH1: SYNTHWAVE_128', 24, 42, w * 0.56);
        ctx.fillStyle = ledBHex;
        ctx.textAlign = 'right';
        ctx.fillText('SYNC ON  03:42', w - 24, 42, w * 0.36);
        for (let i = 0; i < 42; i++) {
            const x = 24 + i * ((w - 48) / 42);
            const h1 = 14 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 42;
            const h2 = 12 + Math.abs(Math.cos(i * 0.42) * Math.sin(i * 0.31)) * 38;
            ctx.fillStyle = ledAHex;
            ctx.fillRect(x, 102 - h1 * 0.5, 6, h1);
            ctx.fillStyle = ledBHex;
            ctx.fillRect(x, 184 - h2 * 0.5, 6, h2);
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(w * 0.5, 58); ctx.lineTo(w * 0.5, h - 22); ctx.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.club_obsidian;
        const gA = rHex(applied.accentColor, p.ledA);
        if (matByName.mat_dj_chassis) matByName.mat_dj_chassis.color.set(p.chassis);
        if (matByName.mat_dj_deck) matByName.mat_dj_deck.color.set(p.deck);
        if (matByName.mat_dj_platter) matByName.mat_dj_platter.color.set(p.platter);
        if (matByName.mat_dj_trim) matByName.mat_dj_trim.color.set(p.trim);
        if (matByName.mat_dj_rubber) matByName.mat_dj_rubber.color.set(p.rubber);
        if (matByName.mat_dj_led_a) {
            matByName.mat_dj_led_a.color.set(gA);
            setDayEmissive(matByName.mat_dj_led_a, gA, 0.30);
            setNightEmissive(matByName.mat_dj_led_a, gA, 1.55);
        }
        if (matByName.mat_dj_led_b) {
            matByName.mat_dj_led_b.color.set(p.ledB);
            setDayEmissive(matByName.mat_dj_led_b, p.ledB, 0.26);
            setNightEmissive(matByName.mat_dj_led_b, p.ledB, 1.45);
        }
        if (matByName.mat_dj_oled_screen) {
            setDayEmissive(matByName.mat_dj_oled_screen, '#FFFFFF', 0.32);
            setNightEmissive(matByName.mat_dj_oled_screen, '#FFFFFF', 1.15);
        }
        if (matByName.mat_decal_jog_A) {
            setDayEmissive(matByName.mat_decal_jog_A, '#FFFFFF', 0.22);
            setNightEmissive(matByName.mat_decal_jog_A, '#FFFFFF', 0.95);
        }
        if (matByName.mat_decal_jog_B) {
            setDayEmissive(matByName.mat_decal_jog_B, '#FFFFFF', 0.22);
            setNightEmissive(matByName.mat_decal_jog_B, '#FFFFFF', 0.95);
        }
    });

    // 1. Primary Chassis, Rubber Feet & Recessed Top Control Deck
    const chassisMesh = markNamedPart(makeMesh(
        'dj_chassis_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 3, L.smooth, 0.97)),
        matChassis
    ));
    chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
    animGroup.add(chassisMesh);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 1.06, L.footH * 0.45], [L.rFoot * 0.94, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`dj_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.062 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const deckPlate = markNamedPart(makeMesh(
        'dj_top_deck_plate',
        makeRecessedPanel(L.deckW, 0.016 * S, L.deckD, 0.016 * S, 0.006 * S, 0.004 * S, { upAxis: '+y' }),
        matDeck
    ));
    deckPlate.position.set(0, L.topY + 0.002 * S, 0);
    animGroup.add(deckPlate);

    const mixerPlate = markNamedPart(makeMesh(
        'dj_mixer_center_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mixerW, 0.010 * S, L.mixerD, 0.005 * S, 2, 2.5)),
        matChassis
    ));
    mixerPlate.position.set(0, L.topY + 0.005 * S, 0.012 * S);
    animGroup.add(mixerPlate);

    // 2. Dual Articulated Jog Wheels (Rotary Platter Pivots)
    const wellGeo = makeLatheProfile([
        [0, 0], [L.rPlatter + 0.016 * S, 0], [L.rPlatter + 0.018 * S, 0.009 * S],
        [L.rPlatter + 0.006 * S, 0.010 * S], [L.rPlatter + 0.004 * S, 0.003 * S], [0, 0.003 * S]
    ], lodSeg(20, 14));
    const platterGeo = makeLatheProfile([
        [0, 0], [L.rPlatter * 0.99, 0], [L.rPlatter, L.platterH * 0.35],
        [L.rPlatter * 0.96, L.platterH * 0.78], [L.rPlatter * 0.88, L.platterH], [0, L.platterH]
    ], lodSeg(22, 16));
    const ledRingGeo = makeLatheProfile([
        [L.rPlatter * 0.50, 0], [L.rPlatter * 0.56, 0],
        [L.rPlatter * 0.56, 0.005 * S], [L.rPlatter * 0.50, 0.005 * S], [L.rPlatter * 0.50, 0]
    ], lodSeg(20, 12));
    const capGeo = makeLatheProfile([
        [0, 0], [L.rPlatter * 0.49, 0], [L.rPlatter * 0.48, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(18, 12));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.deckX;
        const well = makeMesh(`dj_platter_well_${tag}`, wellGeo, matRubber);
        well.position.set(px, L.topY + 0.002 * S, L.platterZ);
        animGroup.add(well);

        const platterPivot = markNamedPart(mountPivotAtLocal(`platter_${tag}_pivot`, animGroup, [px, L.topY + 0.006 * S, L.platterZ], {
            role: 'jog_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
        }));
        const platterMesh = makeMesh(`dj_platter_disc_${tag}`, platterGeo, matPlatter);
        const ledRing = makeMesh(`dj_platter_ring_${tag}`, ledRingGeo, sgn < 0 ? matLedA : matLedB, false);
        ledRing.position.set(0, L.platterH - 0.001 * S, 0);
        const centerCap = makeMesh(`dj_platter_cap_${tag}`, capGeo, matDeck);
        centerCap.position.set(0, L.platterH - 0.001 * S, 0);
        platterPivot.add(platterMesh, ledRing, centerCap);

        const capDiam = L.rPlatter * 0.90;
        mountSurfaceDecal(`dj_platter_decal_${tag}`, centerCap, sgn < 0 ? matDialA : matDialB, [capDiam, capDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: platterPivot
        });
    }
    wellGeo.dispose(); platterGeo.dispose(); ledRingGeo.dispose(); capGeo.dispose();

    // 3. Performance Pads, Transport Buttons & Pitch Sliders (Both Decks)
    const padW = Math.min(0.036 * S, L.rPlatter * 0.36);
    const padD = 0.028 * S;
    const padGeo = makeRoundedBox(padW, 0.011 * S, padD, 0.003 * S, 1, 2.5);
    const pipGeo = makeRoundedBox(padW * 0.62, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.4);
    const btnGeo = makeLatheProfile([[0, 0], [L.rBtn, 0], [L.rBtn * 0.92, 0.012 * S], [0, 0.012 * S]], lodSeg(12, 8));
    const btnHaloGeo = makeLatheProfile([[L.rBtn * 0.86, 0], [L.rBtn * 1.12, 0], [L.rBtn * 1.12, 0.005 * S], [L.rBtn * 0.86, 0.005 * S], [L.rBtn * 0.86, 0]], lodSeg(12, 8));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const deckCenterX = sgn * L.deckX;
        const padBaseZ = L.platterZ + L.rPlatter + 0.036 * S;
        const padStepX = padW + 0.009 * S;
        const padStepZ = padD + 0.009 * S;

        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 4; col++) {
                const bx = deckCenterX + (col - 1.5) * padStepX;
                const bz = padBaseZ + row * padStepZ;
                const pad = makeMesh(`dj_pad_${tag}_${row}_${col}`, padGeo, matPadBase);
                pad.position.set(bx, L.topY + 0.008 * S, bz);
                const pip = makeMesh(`dj_pad_led_${tag}_${row}_${col}`, pipGeo, (row + col) % 2 === 0 ? matLedA : matLedB, false);
                pip.position.set(bx, L.topY + 0.013 * S, bz - padD * 0.28);
                animGroup.add(pad, pip);
            }
        }

        const btnX = deckCenterX + sgn * (L.rPlatter * 0.72);
        const btnZ0 = L.platterZ + L.rPlatter * 0.92;
        for (let b = 0; b < 2; b++) {
            const bz = btnZ0 + b * (L.rBtn * 2.55);
            const btn = makeMesh(`dj_transport_${tag}_${b === 0 ? 'cue' : 'play'}`, btnGeo, matPlatter);
            btn.position.set(btnX, L.topY + 0.004 * S, bz);
            const halo = makeMesh(`dj_transport_ring_${tag}_${b}`, btnHaloGeo, b === 0 ? matLedB : matLedA, false);
            halo.position.set(btnX, L.topY + 0.005 * S, bz);
            animGroup.add(btn, halo);
        }

        const pitchX = deckCenterX + sgn * (L.rPlatter + 0.036 * S);
        const pitchSlot = makeMesh(`dj_pitch_slot_${tag}`, makeRecessedPanel(0.022 * S, 0.008 * S, 0.115 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }), matRubber);
        pitchSlot.position.set(pitchX, L.topY + 0.005 * S, L.platterZ);
        const pitchCap = makeMesh(`dj_pitch_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5)), matPlatter);
        pitchCap.position.set(pitchX, L.topY + 0.014 * S, L.platterZ + sgn * 0.014 * S);
        animGroup.add(pitchSlot, pitchCap);
    }
    padGeo.dispose(); pipGeo.dispose(); btnGeo.dispose(); btnHaloGeo.dispose();

    // 4. Central Mixer Knobs, VU Meter, Articulated Channel Faders & Crossfader
    const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.88, 0.022 * S], [L.rKnob * 0.76, 0.026 * S], [0, 0.026 * S]], lodSeg(10, 8));
    const knobCapGeo = makeRoundedBox(0.004 * S, 0.004 * S, L.rKnob * 0.72, 0.001 * S, 1, 2.4);
    const knobColX = L.mixerW * 0.28;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        for (let k = 0; k < 4; k++) {
            const kz = -0.072 * S + k * 0.036 * S;
            const knob = makeMesh(`dj_eq_knob_${tag}_${k}`, knobGeo, matRubber);
            knob.position.set(sgn * knobColX, L.topY + 0.008 * S, kz);
            const marker = makeMesh(`dj_eq_mark_${tag}_${k}`, knobCapGeo, k === 3 ? matLedA : matTrim, false);
            marker.position.set(sgn * knobColX, L.topY + 0.034 * S, kz + L.rKnob * 0.16);
            animGroup.add(knob, marker);
        }
    }
    knobGeo.dispose(); knobCapGeo.dispose();

    const vuLedGeo = makeRoundedBox(0.009 * S, 0.005 * S, 0.011 * S, 0.0015 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        for (let v = 0; v < 5; v++) {
            const vu = makeMesh(`dj_vu_${sgn < 0 ? 'l' : 'r'}_${v}`, vuLedGeo, v >= 3 ? matLedB : matLedA, false);
            vu.position.set(sgn * 0.011 * S, L.topY + 0.011 * S, 0.028 * S - v * 0.018 * S);
            animGroup.add(vu);
        }
    }
    vuLedGeo.dispose();

    const faderSlotGeo = makeRecessedPanel(0.020 * S, 0.008 * S, 0.088 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
    const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const fx = sgn * (L.mixerW * 0.24);
        const fz = 0.098 * S;
        const fSlot = makeMesh(`dj_fader_slot_${tag}`, faderSlotGeo, matRubber);
        fSlot.position.set(fx, L.topY + 0.008 * S, fz);
        animGroup.add(fSlot);

        const fPivot = markNamedPart(mountPivotAtLocal(`fader_${tag}_pivot`, animGroup, [fx, L.topY + 0.016 * S, fz], {
            role: 'channel_fader', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.faderStroke, L.faderStroke] }, defaultOpenRatio: sgn < 0 ? 0.75 : 0.45
        }));
        const fOff = makeOffsetGroup(fPivot, `fader_${tag}_offset`, { pos: [0, 0, sgn < 0 ? -0.016 * S : 0.010 * S] });
        const fCap = makeMesh(`dj_fader_cap_${tag}`, faderCapGeo, matPlatter);
        const fLine = makeMesh(`dj_fader_line_${tag}`, makeRoundedBox(0.018 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.4), matTrim);
        fLine.position.set(0, 0.009 * S, 0);
        fOff.add(fCap, fLine);
    }
    faderSlotGeo.dispose(); faderCapGeo.dispose();

    const xfSlot = makeMesh('dj_crossfader_slot', makeRecessedPanel(0.104 * S, 0.008 * S, 0.022 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }), matRubber);
    xfSlot.position.set(0, L.topY + 0.008 * S, 0.165 * S);
    animGroup.add(xfSlot);

    const xfPivot = markNamedPart(mountPivotAtLocal('crossfader_pivot', animGroup, [0, L.topY + 0.016 * S, 0.165 * S], {
        role: 'crossfader_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.xfaderStroke, L.xfaderStroke] }, defaultOpenRatio: 0.5
    }));
    const xfOff = makeOffsetGroup(xfPivot, 'crossfader_offset', { pos: [0, 0, 0] });
    const xfCap = makeMesh('dj_crossfader_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5)), matTrim);
    xfOff.add(xfCap);

    // 5. Hinged Rear OLED Waveform Display Hood (Zeroed Rest Pose via makeOffsetGroup)
    const openAng = openAmount * (Math.PI * 0.58);
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY + 0.008 * S, L.lidHingeZ], {
        role: 'display_lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAng, 0, 0] });

    const hingeGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.032 * S], [0, 0.032 * S]], lodSeg(10, 8));
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`dj_lid_hinge_${sgn < 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sgn * (L.lidW * 0.34) + 0.016 * S, L.topY + 0.008 * S, L.lidHingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const lidHousing = markNamedPart(makeMesh(
        'dj_oled_lid_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.005 * S, 2, 2.5)),
        matChassis
    ));
    lidHousing.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
    const lidBadge = makeMesh('dj_oled_lid_back_trim', makeRoundedBox(L.lidW * 0.58, 0.005 * S, 0.018 * S, 0.002 * S, 1, 2.4), matTrim);
    lidBadge.position.set(0, L.lidThick + 0.002 * S, L.lidD * 0.5);
    const lidGlass = makeMesh('dj_oled_glass_cover', makeRoundedBox(L.lidW * 0.88, 0.002 * S, L.lidD * 0.78, 0.001 * S, 1, 2.4), matGlass, false);
    lidGlass.position.set(0, -0.002 * S, L.lidD * 0.5);
    lidOff.add(lidHousing, lidBadge, lidGlass);

    mountSurfaceDecal('dj_oled_waveform_decal', lidHousing, matOledScreen, [L.lidW * 0.86, L.lidD * 0.76], {
        face: '-y', surfaceOffset: 0.0045, parent: lidOff
    });

    // 6. Front Headphone Strip (+Z) & Rear Audio I/O Bay (-Z) for 4-View Polish
    const frontBay = makeMesh('dj_front_headphone_bay', makeRecessedPanel(L.bodyW * 0.34, L.bodyH * 0.44, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S), matDeck);
    frontBay.position.set(-L.deckX * 0.65, L.footH + L.bodyH * 0.46, L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(frontBay);

    const jackGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.012 * S], [0, 0.012 * S]], lodSeg(10, 8));
    for (let j = 0; j < 2; j++) {
        const jack = makeMesh(`dj_front_jack_${j}`, jackGeo, matTrim);
        jack.rotation.x = Math.PI * 0.5;
        jack.position.set(-L.deckX * 0.65 - 0.036 * S + j * 0.028 * S, L.footH + L.bodyH * 0.46, L.bodyD * 0.5 - 0.004 * S);
        animGroup.add(jack);
    }

    const rearBay = markNamedPart(makeMesh('dj_rear_io_bay', makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.52, 0.018 * S, 0.010 * S, 0.009 * S, 0.003 * S), matDeck));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(rearBay);

    const xlrXs = [-0.22 * S, -0.17 * S, 0.14 * S, 0.19 * S];
    for (let i = 0; i < xlrXs.length; i++) {
        const port = makeMesh(`dj_rear_xlr_${i}`, jackGeo, i < 2 ? matPlatter : matTrim);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(xlrXs[i], L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 + 0.004 * S);
        animGroup.add(port);
    }
    jackGeo.dispose();

    const usbPort = makeMesh('dj_rear_usb_port', makeRoundedBox(0.024 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4), matPlatter);
    usbPort.position.set(0, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 + 0.002 * S);
    const pwrSwitch = makeMesh('dj_rear_power_switch', makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4), matLedB, false);
    pwrSwitch.position.set(-0.07 * S, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 + 0.001 * S);
    animGroup.add(usbPort, pwrSwitch);

    // 7. Structure Knob: Protective Flight-Case Side Carry Handles & Corner Bumpers
    if (hasSideHandles) {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const sx = sgn * (L.bodyW * 0.5 - 0.004 * S);
            const outX = sgn * (L.bodyW * 0.5 + 0.036 * S);
            const hy = L.footH + L.bodyH * 0.50;
            const hz = L.bodyD * 0.28;
            const handleGeo = makeTaperedTube(
                [[sx, hy, -hz], [outX, hy, -hz * 0.86], [outX, hy, hz * 0.86], [sx, hy, hz]],
                0.011 * S, lodSeg(14, 10), lodSeg(10, 8), { profile: 'round', capEnds: true }
            );
            const handle = markNamedPart(makeMesh(`dj_side_handle_${tag}`, handleGeo, matPlatter));
            animGroup.add(handle);

            for (const sz of [-1, 1]) {
                const mount = makeMesh(`dj_handle_bracket_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.016 * S, 0.032 * S, 0.032 * S, 0.004 * S, 1, 2.5), matTrim);
                mount.position.set(sx, hy, sz * hz);
                animGroup.add(mount);
            }
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('slot_1', animGroup, [-L.deckX, L.topY + L.platterH + 0.006 * S, L.platterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.deckX, L.topY + L.platterH + 0.006 * S, L.platterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_dj_controller_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_dj_display_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}