// Asset: two_deck_dj_controller | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Pro two-deck standalone DJ controller with motorized jog wheels, 16 RGB pads,
// 2-channel mixer, prismatic faders, flip-up OLED waveform screen (lid_pivot), and optional laptop stand.

export const meta = {
    id: 'two_deck_dj_controller',
    name: 'Two-Deck DJ Controller',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dj_controller', 'motorized_jog_wheels', 'sliding_faders', 'flip_up_display', 'music_performance'],
    sceneTags: ['dj', 'controller', 'music', 'stage', 'mixer', 'turntable', 'audio', 'electronics', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'club_obsidian', options: ['club_obsidian', 'studio_silver', 'walnut_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 0.82, min: 0.70, max: 0.94, step: 0.06 },
        hasLaptopStand: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.85, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Club Obsidian Rig',
            values: { colorway: 'club_obsidian', accentColor: '', deckWidth: 0.82, hasLaptopStand: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Portable Silver',
            values: { colorway: 'studio_silver', accentColor: '', deckWidth: 0.70, hasLaptopStand: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Festival Headliner Pro',
            values: { colorway: 'club_obsidian', accentColor: '#FF3B6B', deckWidth: 0.94, hasLaptopStand: true, openAmount: 1.0, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Afterhours Neon Set',
            values: { colorway: 'club_obsidian', accentColor: '#00E5FF', deckWidth: 0.82, hasLaptopStand: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Walnut Vinyl Boutique',
            values: { colorway: 'walnut_retro', accentColor: '#FF9E2C', deckWidth: 0.88, hasLaptopStand: false, openAmount: 0.70, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stage_monitor_speaker', 'dj_booth_table', 'studio_headphones_stand', 'club_moving_head_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['club_obsidian', 'studio_silver', 'walnut_retro'], 'club_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 0.70, 0.94, 0.82);
    const hasLaptopStand = options.hasLaptopStand !== undefined ? Boolean(options.hasLaptopStand) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasLaptopStand, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        club_obsidian: {
            chassis: '#2A2F38', cheek: '#1F232B', mixerPlate: '#1B1E25',
            metal: '#B8C4D0', darkMetal: '#3A414A', rubber: '#22262E',
            ledA: '#00E5FF', ledB: '#FF3B6B', pad: '#FF9E2C'
        },
        studio_silver: {
            chassis: '#C8D0D8', cheek: '#464E59', mixerPlate: '#2D333D',
            metal: '#DCE4EC', darkMetal: '#525964', rubber: '#2B3038',
            ledA: '#2F6FD6', ledB: '#00E5FF', pad: '#FF9E2C'
        },
        walnut_retro: {
            chassis: '#353942', cheek: '#7A4F2B', mixerPlate: '#252830',
            metal: '#D4A24C', darkMetal: '#484E58', rubber: '#262320',
            ledA: '#FF9E2C', ledB: '#56A846', pad: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.club_obsidian;
    const ledAHex = resolveHex(accentColor, pal.ledA);
    const ledBHex = pal.ledB;
    const padHex = resolveHex(accentColor, pal.pad);

    const deckW = deckWidth * S;
    const deckD = 0.44 * S;
    const footH = 0.018 * S;
    const bodyH = 0.068 * S;
    const bodyBotY = footH - 0.004 * S;
    const bodyTopY = bodyBotY + bodyH;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const cheekW = 0.024 * S;
    const mixerW = Math.min(0.24 * S, deckW * 0.30);
    const deckZoneW = (deckW - mixerW) * 0.5;
    const deckX = mixerW * 0.5 + deckZoneW * 0.5;
    const rJog = Math.min(0.092 * S, deckZoneW * 0.36);
    const jogZ = -0.022 * S;
    const jogH = 0.022 * S;
    const screenW = mixerW * 0.92;
    const screenH = 0.118 * S;
    const screenThick = 0.014 * S;
    const screenHingeZ = -deckD * 0.5 + 0.044 * S;
    const xfaderTravel = 0.036 * S;
    const chFaderTravel = 0.034 * S;
    const standPostX = screenW * 0.5 + 0.075 * S;
    const standH = 0.21 * S;
    const standTopY = bodyTopY + standH;
    const standZ = -deckD * 0.5 - 0.015 * S;

    const L = strictLayout({
        S, deckW, deckD, footH, bodyH, bodyBotY, bodyTopY, bodyCenterY,
        cheekW, mixerW, deckZoneW, deckX, rJog, jogZ, jogH,
        screenW, screenH, screenThick, screenHingeZ,
        xfaderTravel, chFaderTravel, standPostX, standH, standTopY, standZ,
        rFoot: 0.022 * S, rKnob: 0.0105 * S, rFilterKnob: 0.0135 * S,
        rBtn: 0.014 * S, rJack: 0.0085 * S,
        smoothness: roleProfile.smoothness || 2.55
    });

    const matChassis = makeMat('mat_dj_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72,
        microKind: 'panel_lines'
    });
    const matCheek = makeMat('mat_dj_cheek', colorway === 'walnut_retro' ? 'wood_natural' : 'secondary_trim', {
        color: pal.cheek, roughness: 0.76, metalness: 0.04,
        microKind: colorway === 'walnut_retro' ? 'wood' : 'rubber'
    });
    const matMixerPlate = makeMat('mat_dj_mixer_plate', 'secondary_trim', {
        color: pal.mixerPlate, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78
    });
    const matMetal = makeMat('mat_dj_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_dj_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_dj_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_dj_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false
    });
    const matLedA = makeMat('mat_dj_led_a', 'emissive_core', {
        color: ledAHex, roughness: 0.14, metalness: 0.06,
        emissive: ledAHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: ledAHex, dayEmissiveIntensity: 0.38,
        nightEmissive: ledAHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLedB = makeMat('mat_dj_led_b', 'emissive_core', {
        color: ledBHex, roughness: 0.14, metalness: 0.06,
        emissive: ledBHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: ledBHex, dayEmissiveIntensity: 0.38,
        nightEmissive: ledBHex, nightEmissiveIntensity: 1.45
    });
    const matPadGlow = makeMat('mat_dj_pad_glow', 'emissive_core', {
        color: padHex, roughness: 0.20, metalness: 0.04,
        emissive: padHex, emissiveIntensity: nightMode ? 1.30 : 0.28,
        dayEmissive: padHex, dayEmissiveIntensity: 0.28,
        nightEmissive: padHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matJogDecalA = makeCanvasDecal('decal_jog_display_a', (ctx, w, h) => {
        ctx.fillStyle = '#0D1118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledAHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, -Math.PI * 0.75, Math.PI * 0.55);
        ctx.stroke();
        ctx.strokeStyle = '#2B3444';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.33, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('128.0', w * 0.5, h * 0.48, w * 0.62);
        ctx.fillStyle = ledAHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('DECK A · SYNC', w * 0.5, h * 0.64, w * 0.64);
        ctx.fillStyle = '#8FA2B8';
        ctx.font = '20px sans-serif';
        ctx.fillText('02:44', w * 0.5, h * 0.77, w * 0.45);
    }, {
        size: 256, clipCircle: true, roughness: 0.18,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matJogDecalB = makeCanvasDecal('decal_jog_display_b', (ctx, w, h) => {
        ctx.fillStyle = '#0D1118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledBHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, -Math.PI * 0.45, Math.PI * 0.85);
        ctx.stroke();
        ctx.strokeStyle = '#2B3444';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.33, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('128.0', w * 0.5, h * 0.48, w * 0.62);
        ctx.fillStyle = ledBHex;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('DECK B · CUE', w * 0.5, h * 0.64, w * 0.64);
        ctx.fillStyle = '#8FA2B8';
        ctx.font = '20px sans-serif';
        ctx.fillText('03:12', w * 0.5, h * 0.77, w * 0.45);
    }, {
        size: 256, clipCircle: true, roughness: 0.18,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matWaveformDecal = makeCanvasDecal('decal_oled_waveform', (ctx, w, h) => {
        ctx.fillStyle = '#0A0E14';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#151C26';
        ctx.fillRect(14, 14, w - 28, 42);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CH 1 · MIDNIGHT PULSE', 26, 42, w * 0.52);
        ctx.fillStyle = ledAHex;
        ctx.textAlign = 'right';
        ctx.fillText('128.0 BPM · 8A', w - 26, 42, w * 0.36);

        for (let i = 0; i < 48; i++) {
            const bx = 22 + i * ((w - 44) / 48);
            const hA = 14 + Math.abs(Math.sin(i * 0.42)) * 46;
            const hB = 12 + Math.abs(Math.cos(i * 0.37 + 0.6)) * 42;
            ctx.fillStyle = ledAHex;
            ctx.fillRect(bx, 108 - hA * 0.5, 6, hA);
            ctx.fillStyle = ledBHex;
            ctx.fillRect(bx, 184 - hB * 0.5, 6, hB);
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.5 - 2, 66, 4, 156);
        ctx.fillStyle = '#151C26';
        ctx.fillRect(14, h - 42, w - 28, 28);
        ctx.fillStyle = '#9FB2C8';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MASTER SYNC · QUANTIZE ON · FX 1/4 BEAT', w * 0.5, h - 22, w - 48);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    const matVuDecal = makeCanvasDecal('decal_vu_meter', (ctx, w, h) => {
        ctx.fillStyle = '#12151C';
        ctx.fillRect(0, 0, w, h);
        const segs = 10;
        for (let i = 0; i < segs; i++) {
            const y = h - 18 - i * ((h - 24) / segs);
            ctx.fillStyle = i >= 8 ? '#FF3B6B' : i >= 6 ? '#FF9E2C' : '#3FD66A';
            ctx.fillRect(10, y - 12, w - 20, 12);
        }
    }, {
        width: 64, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.club_obsidian;
        const gA = rHex(applied.accentColor, p.ledA);
        const gPad = rHex(applied.accentColor, p.pad);
        if (matByName.mat_dj_chassis) matByName.mat_dj_chassis.color.set(p.chassis);
        if (matByName.mat_dj_cheek) matByName.mat_dj_cheek.color.set(p.cheek);
        if (matByName.mat_dj_mixer_plate) matByName.mat_dj_mixer_plate.color.set(p.mixerPlate);
        if (matByName.mat_dj_metal) matByName.mat_dj_metal.color.set(p.metal);
        if (matByName.mat_dj_dark_metal) matByName.mat_dj_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_dj_rubber) matByName.mat_dj_rubber.color.set(p.rubber);
        if (matByName.mat_dj_led_a) {
            matByName.mat_dj_led_a.color.set(gA);
            setDayEmissive(matByName.mat_dj_led_a, gA, 0.38);
            setNightEmissive(matByName.mat_dj_led_a, gA, 1.45);
        }
        if (matByName.mat_dj_led_b) {
            matByName.mat_dj_led_b.color.set(p.ledB);
            setDayEmissive(matByName.mat_dj_led_b, p.ledB, 0.38);
            setNightEmissive(matByName.mat_dj_led_b, p.ledB, 1.45);
        }
        if (matByName.mat_dj_pad_glow) {
            matByName.mat_dj_pad_glow.color.set(gPad);
            setDayEmissive(matByName.mat_dj_pad_glow, gPad, 0.28);
            setNightEmissive(matByName.mat_dj_pad_glow, gPad, 1.30);
        }
    });

    // ---- 1. Main Chassis, Feet, Side Cheeks, Front & Rear I/O ----
    const chassis = markNamedPart(makeMesh(
        'controller_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.bodyH, L.deckD, 0.014 * S, 2, L.smoothness)),
        matChassis
    ));
    chassis.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassis);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, 0.006 * S],
        [L.rFoot * 0.92, L.footH], [0, L.footH]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`chassis_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.deckW * 0.5 - 0.055 * S), 0, sz * (L.deckD * 0.5 - 0.055 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(
            `side_cheek_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.bodyH + 0.010 * S, L.deckD + 0.008 * S, 0.009 * S, 2, 2.4)),
            matCheek
        ));
        cheek.position.set(sgn * (L.deckW * 0.5 + L.cheekW * 0.34), L.bodyCenterY + 0.002 * S, 0);
        animGroup.add(cheek);
    }

    const frontBay = markNamedPart(makeMesh(
        'front_headphone_bay',
        makeRecessedPanel(L.deckW * 0.34, L.bodyH * 0.56, 0.024 * S, 0.008 * S, 0.012 * S, 0.004 * S, { face: '+z' }),
        matDarkMetal
    ));
    frontBay.position.set(-L.deckW * 0.26, L.bodyCenterY - 0.004 * S, L.deckD * 0.5 - 0.004 * S);
    animGroup.add(frontBay);

    const jackGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.012 * S], [L.rJack * 0.65, 0.014 * S], [0, 0.014 * S]], 10);
    for (let i = 0; i < 2; i++) {
        const jack = makeMesh(`front_jack_${i + 1}`, jackGeo, matMetal);
        jack.rotation.x = Math.PI * 0.5;
        jack.position.set(-L.deckW * 0.35 + i * 0.032 * S, L.bodyCenterY - 0.004 * S, L.deckD * 0.5 + 0.001 * S);
        animGroup.add(jack);
    }
    const frontMiniKnobGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.0075 * S, 0.015 * S], [0, 0.016 * S]], 10);
    for (let i = 0; i < 2; i++) {
        const fk = makeMesh(`front_cue_knob_${i + 1}`, frontMiniKnobGeo, matRubber);
        fk.rotation.x = Math.PI * 0.5;
        fk.position.set(-L.deckW * 0.24 + i * 0.034 * S, L.bodyCenterY - 0.004 * S, L.deckD * 0.5 + 0.002 * S);
        animGroup.add(fk);
    }
    frontMiniKnobGeo.dispose();

    const rearIoBay = markNamedPart(makeMesh(
        'rear_io_panel',
        makeRecessedPanel(L.deckW * 0.72, L.bodyH * 0.58, 0.024 * S, 0.009 * S, 0.012 * S, 0.004 * S, { face: '-z' }),
        matDarkMetal
    ));
    rearIoBay.position.set(0, L.bodyCenterY, -L.deckD * 0.5 + 0.004 * S);
    animGroup.add(rearIoBay);

    for (let i = 0; i < 4; i++) {
        const rx = -L.deckW * 0.26 + i * 0.052 * S;
        const xlr = makeMesh(`rear_xlr_port_${i + 1}`, jackGeo, matMetal);
        xlr.rotation.x = -Math.PI * 0.5;
        xlr.position.set(rx, L.bodyCenterY, -L.deckD * 0.5 - 0.001 * S);
        animGroup.add(xlr);
    }
    jackGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const usb = makeMesh(`rear_usb_port_${i + 1}`, makeRoundedBox(0.022 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matMetal);
        usb.position.set(0.06 * S + i * 0.038 * S, L.bodyCenterY, -L.deckD * 0.5 - 0.002 * S);
        animGroup.add(usb);
    }
    const powerBtn = makeMesh('rear_power_switch', makeRoundedBox(0.024 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matLedB);
    powerBtn.position.set(L.deckW * 0.28, L.bodyCenterY, -L.deckD * 0.5 - 0.003 * S);
    animGroup.add(powerBtn);

    // ---- 2. Center 2-Channel Mixer Section ----
    const mixerPlate = markNamedPart(makeMesh(
        'mixer_faceplate',
        makeRoundedBox(L.mixerW, 0.008 * S, L.deckD - 0.044 * S, 0.004 * S, 1, 2.5),
        matMixerPlate
    ));
    mixerPlate.position.set(0, L.bodyTopY + 0.004 * S, 0.006 * S);
    animGroup.add(mixerPlate);

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.08, 0.004 * S],
        [L.rKnob * 0.96, 0.020 * S], [L.rKnob * 0.80, 0.023 * S], [0, 0.023 * S]
    ], 12);
    const filterKnobGeo = makeLatheProfile([
        [0, 0], [L.rFilterKnob * 1.08, 0], [L.rFilterKnob, 0.022 * S],
        [L.rFilterKnob * 0.85, 0.025 * S], [0, 0.025 * S]
    ], 12);
    const knobCapGeo = makeRoundedBox(0.0035 * S, 0.004 * S, L.rKnob * 1.1, 0.001 * S, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const chTag = sgn < 0 ? 'ch1' : 'ch2';
        const kx = sgn * (L.mixerW * 0.28);
        for (let row = 0; row < 3; row++) {
            const kz = -0.060 * S + row * 0.038 * S;
            const eqKnob = makeMesh(`mixer_eq_${chTag}_${row + 1}`, knobGeo, matRubber);
            eqKnob.position.set(kx, L.bodyTopY + 0.007 * S, kz);
            const cap = makeMesh(`mixer_eq_cap_${chTag}_${row + 1}`, knobCapGeo, matMetal);
            cap.position.set(kx, L.bodyTopY + 0.030 * S, kz - 0.002 * S);
            animGroup.add(eqKnob, cap);
        }
        const filterKnob = makeMesh(`mixer_filter_${chTag}`, filterKnobGeo, matMetal);
        filterKnob.position.set(kx, L.bodyTopY + 0.007 * S, 0.056 * S);
        animGroup.add(filterKnob);
    }

    for (const sgn of [-1, 1]) {
        const vuHost = makeMesh(
            `vu_meter_housing_${sgn < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.014 * S, 0.007 * S, 0.088 * S, 0.002 * S, 1, 2.4),
            matDarkMetal
        );
        vuHost.position.set(sgn * 0.012 * S, L.bodyTopY + 0.008 * S, -0.012 * S);
        animGroup.add(vuHost);
        mountSurfaceDecal(`decal_vu_${sgn < 0 ? 'l' : 'r'}`, vuHost, matVuDecal, [0.011 * S, 0.082 * S], {
            face: '+y', surfaceOffset: 0.0042
        });
    }

    const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const fx = sgn * (L.mixerW * 0.26);
        const fz = 0.118 * S;
        const rail = makeMesh(`ch_fader_slot_${tag}`, makeRoundedBox(0.010 * S, 0.006 * S, 0.082 * S, 0.002 * S, 1, 2.4), matDarkMetal);
        rail.position.set(fx, L.bodyTopY + 0.008 * S, fz);
        animGroup.add(rail);

        const faderPivot = markNamedPart(mountPivotAtLocal(`fader_${tag}_pivot`, animGroup, [fx, L.bodyTopY + 0.016 * S, fz], {
            role: 'channel_fader', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.chFaderTravel, L.chFaderTravel] }, defaultOpenRatio: sgn < 0 ? 0.8 : 0.6
        }));
        const fOff = makeOffsetGroup(faderPivot, `fader_${tag}_offset`, { pos: [0, 0, (sgn < 0 ? -0.45 : 0.25) * L.chFaderTravel] });
        const cap = makeMesh(`ch_fader_cap_${tag}`, faderCapGeo, matRubber);
        const stripe = makeMesh(`ch_fader_line_${tag}`, makeRoundedBox(0.018 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.4), matMetal);
        stripe.position.set(0, 0.008 * S, 0);
        fOff.add(cap, stripe);
    }

    const xfZ = 0.178 * S;
    const xfRail = makeMesh('crossfader_slot', makeRoundedBox(0.096 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4), matDarkMetal);
    xfRail.position.set(0, L.bodyTopY + 0.008 * S, xfZ);
    animGroup.add(xfRail);

    const xfPivot = markNamedPart(mountPivotAtLocal('crossfader_pivot', animGroup, [0, L.bodyTopY + 0.016 * S, xfZ], {
        role: 'crossfader_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.xfaderTravel, L.xfaderTravel] }, defaultOpenRatio: 0.5
    }));
    const xfOff = makeOffsetGroup(xfPivot, 'crossfader_offset', { pos: [(openAmount - 0.5) * 0.4 * L.xfaderTravel, 0, 0] });
    const xfCap = makeMesh('crossfader_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.024 * S, 0.003 * S, 1, 2.5)), matMetal);
    xfOff.add(xfCap);

    // ---- 3. Dual Motorized Decks (Jog Wheels, 16 RGB Pads, Transport, Tempo, FX) ----
    const platterGeo = makeLatheProfile([
        [0, 0], [L.rJog * 1.02, 0], [L.rJog * 1.04, 0.006 * S],
        [L.rJog * 0.98, L.jogH * 0.65], [L.rJog * 0.94, L.jogH], [0, L.jogH]
    ], 24);
    const jogRingGeo = makeLatheProfile([
        [L.rJog * 1.01, 0], [L.rJog * 1.09, 0], [L.rJog * 1.09, 0.007 * S],
        [L.rJog * 1.01, 0.007 * S], [L.rJog * 1.01, 0]
    ], 24);
    const wellGeo = makeLatheProfile([
        [0, 0], [L.rJog * 1.14, 0], [L.rJog * 1.12, 0.006 * S], [0, 0.006 * S]
    ], 24);
    const btnGeo = makeLatheProfile([
        [0, 0], [L.rBtn, 0], [L.rBtn * 0.95, 0.009 * S], [L.rBtn * 0.82, 0.011 * S], [0, 0.011 * S]
    ], 14);
    const padGeo = makeRoundedBox(0.032 * S, 0.009 * S, 0.026 * S, 0.004 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dx = sgn * L.deckX;
        const deckLedMat = sgn < 0 ? matLedA : matLedB;
        const deckDecalMat = sgn < 0 ? matJogDecalA : matJogDecalB;

        const well = makeMesh(`jog_well_${tag}`, wellGeo, matDarkMetal);
        well.position.set(dx, L.bodyTopY - 0.001 * S, L.jogZ);
        animGroup.add(well);

        const jogRing = makeMesh(`jog_led_ring_${tag}`, jogRingGeo, deckLedMat, false);
        jogRing.position.set(dx, L.bodyTopY + 0.004 * S, L.jogZ);
        animGroup.add(jogRing);

        const jogPivot = markNamedPart(mountPivotAtLocal(`jog_${tag}_pivot`, animGroup, [dx, L.bodyTopY + 0.003 * S, L.jogZ], {
            role: 'jog_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
        }));
        const platter = markNamedPart(makeMesh(`jog_platter_${tag}`, platterGeo, matMetal));
        jogPivot.add(platter);

        const capDiam = L.rJog * 1.12;
        mountSurfaceDecal(`decal_jog_${tag}`, platter, deckDecalMat, [capDiam, capDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const padOriginX = dx - 0.056 * S;
        const padOriginZ = 0.114 * S;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
                const padMat = (r === 0 && c % 2 === 0) ? deckLedMat : matPadGlow;
                const pad = makeMesh(`perf_pad_${tag}_${r}_${c}`, padGeo, padMat);
                pad.position.set(padOriginX + c * 0.0375 * S, L.bodyTopY + 0.0045 * S, padOriginZ + r * 0.034 * S);
                animGroup.add(pad);
            }
        }

        const playX = dx + sgn * (L.deckZoneW * 0.34);
        const playBtn = markNamedPart(makeMesh(`transport_play_${tag}`, btnGeo, matLedA));
        playBtn.position.set(playX, L.bodyTopY + 0.002 * S, 0.156 * S);
        const cueBtn = markNamedPart(makeMesh(`transport_cue_${tag}`, btnGeo, matLedB));
        cueBtn.position.set(playX, L.bodyTopY + 0.002 * S, 0.118 * S);
        animGroup.add(playBtn, cueBtn);

        const tempoX = dx + sgn * (L.deckZoneW * 0.36);
        const tempoRail = makeMesh(`tempo_rail_${tag}`, makeRoundedBox(0.012 * S, 0.006 * S, 0.096 * S, 0.002 * S, 1, 2.4), matDarkMetal);
        tempoRail.position.set(tempoX, L.bodyTopY + 0.003 * S, L.jogZ + 0.012 * S);
        const tempoCap = makeMesh(`tempo_fader_cap_${tag}`, faderCapGeo, matMetal);
        tempoCap.position.set(tempoX, L.bodyTopY + 0.011 * S, L.jogZ + 0.004 * S);
        animGroup.add(tempoRail, tempoCap);

        for (let f = 0; f < 3; f++) {
            const fxPos = dx - 0.052 * S + f * 0.052 * S;
            const fxKnob = makeMesh(`fx_knob_${tag}_${f + 1}`, knobGeo, matRubber);
            fxKnob.position.set(fxPos, L.bodyTopY + 0.002 * S, -L.deckD * 0.5 + 0.046 * S);
            const fxCap = makeMesh(`fx_knob_cap_${tag}_${f + 1}`, knobCapGeo, matMetal);
            fxCap.position.set(fxPos, L.bodyTopY + 0.025 * S, -L.deckD * 0.5 + 0.044 * S);
            animGroup.add(fxKnob, fxCap);
        }
    }

    platterGeo.dispose(); jogRingGeo.dispose(); wellGeo.dispose();
    btnGeo.dispose(); padGeo.dispose(); faderCapGeo.dispose();
    knobGeo.dispose(); filterKnobGeo.dispose(); knobCapGeo.dispose();

    // ---- 4. Flip-Up Central OLED Waveform Display (lid_pivot — Hinge Mechanism) ----
    const screenCradle = makeMesh(
        'screen_recess_cradle',
        makeRecessedPanel(L.screenW + 0.016 * S, 0.012 * S, L.screenH + 0.012 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }),
        matDarkMetal
    );
    screenCradle.position.set(0, L.bodyTopY + 0.006 * S, L.screenHingeZ + L.screenH * 0.5);
    animGroup.add(screenCradle);

    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(
            `screen_hinge_knuckle_${sgn < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matMetal
        );
        knuckle.position.set(sgn * (L.screenW * 0.34), L.bodyTopY + 0.012 * S, L.screenHingeZ);
        animGroup.add(knuckle);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bodyTopY + 0.014 * S, L.screenHingeZ], {
        role: 'display_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const openAngleRad = -openAmount * (108 * Math.PI / 180);
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openAngleRad, 0, 0] });

    const screenBody = markNamedPart(makeMesh(
        'oled_display_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenThick, L.screenH, 0.005 * S, 2, 2.5)),
        matDarkMetal
    ));
    screenBody.position.set(0, L.screenThick * 0.5, L.screenH * 0.5);
    lidOff.add(screenBody);

    mountSurfaceDecal('decal_oled_screen', screenBody, matWaveformDecal, [L.screenW * 0.88, L.screenH * 0.82], {
        face: '-y', surfaceOffset: 0.0045
    });

    const screenGlass = makeMesh(
        'oled_display_glass',
        makeRoundedBox(L.screenW * 0.90, 0.003 * S, L.screenH * 0.84, 0.001 * S, 1, 2.4),
        matGlass, false
    );
    screenGlass.position.set(0, -0.0055 * S, L.screenH * 0.5);
    lidOff.add(screenGlass);

    // ---- 5. Optional Rear-Mounted Anodized Laptop Stand (Structure Knob) ----
    if (hasLaptopStand) {
        const standGroup = markNamedPart(makeMesh(
            'laptop_stand_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standPostX * 2.1, 0.014 * S, 0.21 * S, 0.006 * S, 2, 2.5)),
            matMetal
        ));
        standGroup.position.set(0, L.standTopY, L.standZ);
        standGroup.rotation.x = 0.22;
        animGroup.add(standGroup);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * L.standPostX;
            const clampBase = makeMesh(`stand_clamp_${tag}`, makeRoundedBox(0.026 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.5), matDarkMetal);
            clampBase.position.set(px, L.bodyTopY + 0.006 * S, -L.deckD * 0.5 + 0.014 * S);
            animGroup.add(clampBase);

            makeStrutBetween(
                `stand_upright_${tag}`,
                [px, L.bodyTopY + 0.012 * S, -L.deckD * 0.5 + 0.012 * S],
                [px, L.standTopY - 0.006 * S, L.standZ - 0.04 * S],
                0.011 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
            );

            const gripStrip = makeMesh(`stand_rubber_pad_${tag}`, makeRoundedBox(0.022 * S, 0.005 * S, 0.16 * S, 0.002 * S, 1, 2.4), matRubber);
            gripStrip.position.set(px * 0.72, L.standTopY + 0.009 * S, L.standZ);
            gripStrip.rotation.x = 0.22;
            const lipStop = makeMesh(`stand_front_lip_${tag}`, makeRoundedBox(0.026 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4), matDarkMetal);
            lipStop.position.set(px * 0.72, L.standTopY - 0.014 * S, L.standZ + 0.102 * S);
            lipStop.rotation.x = 0.22;
            animGroup.add(gripStrip, lipStop);
        }

        makeStrutBetween(
            'stand_crossbar',
            [-L.standPostX, L.bodyTopY + L.standH * 0.52, L.standZ - 0.018 * S],
            [L.standPostX, L.bodyTopY + L.standH * 0.52, L.standZ - 0.018 * S],
            0.009 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S }
        );
    }

    // ---- 6. Sockets & Analytical Colliders ----
    if (hasLaptopStand) {
        addSocket('tabletop_center', animGroup, [0, L.standTopY + 0.012 * S, L.standZ], [0.22, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        addSocket('tabletop_center', animGroup, [0, L.bodyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('top_stack', lidOff, [0, L.screenThick, L.screenH * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.deckW * 0.35, L.bodyCenterY - 0.004 * S, L.deckD * 0.5 + 0.012 * S], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, L.bodyCenterY, -L.deckD * 0.5 - 0.010 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassis, { name: 'col_dj_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(screenBody, { name: 'col_dj_screen', type: 'box', parentNode: lidOff, layer: 'mechanism' });
    if (hasLaptopStand) {
        addAutoCollider(animGroup, { name: 'col_dj_rig_envelope', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}