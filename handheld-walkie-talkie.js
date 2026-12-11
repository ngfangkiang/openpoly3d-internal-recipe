// Asset: handheld_walkie_talkie | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi UHF field walkie-talkie with recessed backlit LCD, rotary dials, whip antenna, and removable rugged bumper/belt-clip kit.
// Rig: handheld_showcase (zeroed rotary channel/volume dial pivots + pickup_center & tool grip sockets).

export const meta = {
    id: 'handheld_walkie_talkie',
    name: 'Handheld Walkie Talkie',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'handheld_comms_tool'],
    sceneTags: ['walkie_talkie', 'radio', 'transceiver', 'handheld', 'detective', 'tactical', 'comms', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'rescue_amber', 'ranger_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        antennaLength: { type: 'number', group: 'proportion', default: 0.20, min: 0.12, max: 0.28, step: 0.04 },
        hasBeltClipAndGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Agent Slate', values: { colorway: 'tactical_slate', accentColor: '', antennaLength: 0.20, hasBeltClipAndGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Mini', values: { colorway: 'ranger_olive', accentColor: '', antennaLength: 0.12, hasBeltClipAndGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Range Rescue Rig', values: { colorway: 'rescue_amber', accentColor: '', antennaLength: 0.28, hasBeltClipAndGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Backlight', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', antennaLength: 0.24, hasBeltClipAndGuard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Slim Signal Amber', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', antennaLength: 0.24, hasBeltClipAndGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_flashlight_pickup', 'detective_evidence_kit', 'field_compass_brass', 'portable_tape_recorder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'rescue_amber', 'ranger_olive'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const antennaLength = clamp(options.antennaLength, 0.12, 0.28, 0.20);
    const hasBeltClipAndGuard = options.hasBeltClipAndGuard !== undefined ? Boolean(options.hasBeltClipAndGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, antennaLength, hasBeltClipAndGuard, nightMode, scale: S });

    const PALETTES = {
        tactical_slate: { body: '#3B4452', rubber: '#232830', metal: '#9AA6B4', ptt: '#E05A2B', led: '#00E5FF', lcdBg: '#162A2C', lcdFg: '#6BF0D8' },
        rescue_amber: { body: '#D67B24', rubber: '#262A30', metal: '#B8C2CC', ptt: '#C93B4B', led: '#FF9E2C', lcdBg: '#242014', lcdFg: '#FFD166' },
        ranger_olive: { body: '#4A5F46', rubber: '#252B24', metal: '#B89B5E', ptt: '#D47E2A', led: '#52E07A', lcdBg: '#18281C', lcdFg: '#7EE89A' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const ledHex = resolveHex(accentColor, pal.led);

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const L = strictLayout({
        S,
        bodyW: 0.146 * S,
        bodyH: 0.275 * S,
        bodyD: 0.084 * S,
        basePadH: 0.024 * S,
        screenW: 0.098 * S,
        screenH: 0.062 * S,
        antennaH: antennaLength * S,
        rAntennaBase: 0.015 * S,
        rAntennaTip: 0.0065 * S,
        rChanKnob: 0.017 * S,
        rVolKnob: 0.0135 * S,
        rLed: 0.0085 * S,
        rScrew: 0.0045 * S
    });

    const bodyCenterY = L.basePadH * 0.72 + L.bodyH * 0.5;
    const topDeckY = bodyCenterY + L.bodyH * 0.5;
    const frontZ = L.bodyD * 0.5;
    const backZ = -L.bodyD * 0.5;

    const matBody = makeMat('mat_wt_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_wt_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_wt_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPtt = makeMat('mat_wt_ptt', 'cloth_accent', {
        color: pal.ptt, roughness: 0.46, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#C8EEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_wt_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35, nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matLcdDecal = makeCanvasDecal('mat_wt_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = ledHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        for (let i = 0; i < 5; i++) {
            const bh = 18 + i * 10;
            ctx2d.fillStyle = i < 4 ? ledHex : '#3A4A4F';
            ctx2d.fillRect(28 + i * 20, 74 - bh, 14, bh);
        }
        ctx2d.strokeStyle = pal.lcdFg;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w - 118, 28, 78, 36);
        ctx2d.fillStyle = pal.lcdFg;
        ctx2d.fillRect(w - 40, 38, 10, 16);
        for (let b = 0; b < 3; b++) {
            ctx2d.fillRect(w - 110 + b * 22, 35, 16, 22);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 78px monospace';
        ctx2d.fillText('CH 07', 28, 178, w - 56);
        ctx2d.fillStyle = pal.lcdFg;
        ctx2d.font = 'bold 40px monospace';
        ctx2d.fillText('462.712 MHz', 28, 236, w - 56);
        ctx2d.fillStyle = ledHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('TX/RX LOCK · SQ 3', 28, 286, w - 56);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.28, metalness: 0.04,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22, nightEmissive: ledHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matBackPlate = makeCanvasDecal('mat_wt_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6B7785';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('UHF TRANSCEIVER WT-460', 26, 62, w - 52);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('5W DUAL-BAND · IP67 SEALED', 26, 106, w - 52);
        ctx2d.fillText('BAT: 7.4V LI-ION 2800mAh', 26, 144, w - 52);
        for (let i = 0; i < 28; i++) {
            const bw = (i % 3 === 0) ? 9 : 4;
            ctx2d.fillStyle = '#D0D7DE';
            ctx2d.fillRect(28 + i * 16, 172, bw, 56);
        }
    }, { width: 512, height: 256, transparent: false, roughness: 0.56, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_wt_body) matByName.mat_wt_body.color.set(p.body);
        if (matByName.mat_wt_rubber) matByName.mat_wt_rubber.color.set(p.rubber);
        if (matByName.mat_wt_metal) matByName.mat_wt_metal.color.set(p.metal);
        if (matByName.mat_wt_ptt) matByName.mat_wt_ptt.color.set(p.ptt);
        if (matByName.mat_wt_led) {
            matByName.mat_wt_led.color.set(g);
            setDayEmissive(matByName.mat_wt_led, g, 0.35);
            setNightEmissive(matByName.mat_wt_led, g, 1.55);
        }
        if (matByName.mat_wt_lcd_decal) {
            setDayEmissive(matByName.mat_wt_lcd_decal, g, 0.22);
            setNightEmissive(matByName.mat_wt_lcd_decal, g, 0.95);
        }
    });

    // Primary chassis + shockproof base boot
    const chassis = markNamedPart(makeMesh('wt_chassis_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 3, 2.45, 1.06), matBody));
    chassis.position.set(0, bodyCenterY, 0);
    animGroup.add(chassis);

    const baseBoot = markNamedPart(makeMesh('wt_base_bumper', makeRoundedBox(L.bodyW * 1.01, L.basePadH, L.bodyD * 1.03, 0.010 * S, 2, 2.40), matRubber));
    baseBoot.position.set(0, L.basePadH * 0.5, 0);
    animGroup.add(baseBoot);

    const chargePadGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    for (const [idx, sx] of [-1, 1].entries()) {
        const pad = makeMesh(`wt_charge_contact_${idx + 1}`, chargePadGeo, matMetal);
        pad.position.set(sx * 0.028 * S, L.basePadH * 0.48, L.bodyD * 0.515 + 0.002 * S);
        animGroup.add(pad);
    }
    chargePadGeo.dispose();

    // Front recessed LCD screen + protective glass
    const lcdY = bodyCenterY + L.bodyH * 0.235;
    const lcdBezel = markNamedPart(makeMesh('wt_lcd_bezel', makeRecessedPanel(L.screenW + 0.022 * S, L.screenH + 0.022 * S, 0.018 * S, 0.011 * S, 0.010 * S, 0.003 * S), matRubber));
    lcdBezel.position.set(0, lcdY, frontZ + 0.003 * S);
    animGroup.add(lcdBezel);

    mountSurfaceDecal('wt_lcd_screen', lcdBezel, matLcdDecal, [L.screenW * 0.94, L.screenH * 0.94], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: animGroup
    });

    const lcdGlass = makeMesh('wt_lcd_glass', makeRoundedBox(L.screenW * 0.95, L.screenH * 0.95, 0.003 * S, 0.001 * S, 1, 2.5), matGlass, false);
    lcdGlass.position.set(0, lcdY, frontZ + 0.009 * S);
    animGroup.add(lcdGlass);

    // Front speaker grille bay + acoustic louver slats + mic pinhole
    const spkY = bodyCenterY - L.bodyH * 0.085;
    const spkW = L.bodyW * 0.72;
    const spkH = L.bodyH * 0.255;
    const spkFrame = markNamedPart(makeMesh('wt_speaker_grille_bay', makeRecessedPanel(spkW, spkH, 0.016 * S, 0.009 * S, 0.009 * S, 0.003 * S), matRubber));
    spkFrame.position.set(0, spkY, frontZ + 0.002 * S);
    animGroup.add(spkFrame);

    const slatGeo = makeRoundedBox(spkW * 0.76, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const sy = spkY + (2 - i) * (spkH * 0.145);
        const slat = makeMesh(`wt_speaker_slat_${i + 1}`, slatGeo, matMetal);
        slat.position.set(0, sy, frontZ + 0.007 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const micBezelGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0.004 * S, 0.007 * S], [0.004 * S, 0.003 * S], [0, 0.003 * S]
    ], 12);
    const micBezel = makeMesh('wt_mic_port', micBezelGeo, matMetal);
    micBezel.rotation.x = Math.PI * 0.5;
    micBezel.position.set(L.bodyW * 0.28, bodyCenterY + L.bodyH * 0.068, frontZ + 0.001 * S);
    animGroup.add(micBezel);
    micBezelGeo.dispose();

    // Front tactile keypad (2 rows x 3 buttons)
    const keyGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.5);
    const keyBaseY = bodyCenterY - L.bodyH * 0.305;
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 3; col++) {
            const isCallKey = row === 0 && col === 1;
            const key = makeMesh(`wt_keypad_btn_${row * 3 + col + 1}`, keyGeo, isCallKey ? matPtt : matRubber);
            key.position.set((col - 1) * 0.034 * S, keyBaseY - row * 0.024 * S, frontZ + 0.003 * S);
            animGroup.add(key);
        }
    }
    keyGeo.dispose();

    // Left side (+X): PTT trigger housing, tactile orange PTT bar & volume rockers
    const pttY = bodyCenterY + L.bodyH * 0.14;
    const pttFrame = markNamedPart(makeMesh('wt_ptt_housing', makeRecessedPanel(0.016 * S, 0.096 * S, 0.044 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' }), matRubber));
    pttFrame.position.set(L.bodyW * 0.5 + 0.002 * S, pttY, 0);
    animGroup.add(pttFrame);

    const pttBtn = markNamedPart(makeMesh('wt_ptt_trigger', makeRoundedBox(0.018 * S, 0.072 * S, 0.028 * S, 0.006 * S, 2, 2.5), matPtt));
    pttBtn.position.set(L.bodyW * 0.5 + 0.007 * S, pttY, 0);
    animGroup.add(pttBtn);

    const sideKeyGeo = makeRoundedBox(0.014 * S, 0.020 * S, 0.022 * S, 0.004 * S, 2, 2.5);
    for (const [idx, dy] of [-0.075, -0.106].entries()) {
        const sBtn = makeMesh(`wt_side_vol_btn_${idx + 1}`, sideKeyGeo, matRubber);
        sBtn.position.set(L.bodyW * 0.5 + 0.004 * S, pttY + dy * S, 0);
        animGroup.add(sBtn);
    }
    sideKeyGeo.dispose();

    // Right side (-X): dust-sealed audio jack flap + textured grip pad
    const jackCover = markNamedPart(makeMesh('wt_audio_jack_flap', makeRoundedBox(0.014 * S, 0.068 * S, 0.032 * S, 0.005 * S, 2, 2.5), matRubber));
    jackCover.position.set(-L.bodyW * 0.5 - 0.002 * S, bodyCenterY + L.bodyH * 0.12, 0);
    const gripPadR = makeMesh('wt_side_grip_r', makeRoundedBox(0.012 * S, 0.105 * S, 0.042 * S, 0.005 * S, 2, 2.5), matRubber);
    gripPadR.position.set(-L.bodyW * 0.5 - 0.001 * S, bodyCenterY - L.bodyH * 0.22, 0);
    animGroup.add(jackCover, gripPadR);

    // Top deck: asymmetric whip antenna (+X), localized TX/RX LED, rotary channel & volume knobs (-X)
    const antX = L.bodyW * 0.28;
    const antCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rAntennaBase * 1.18, 0], [L.rAntennaBase * 1.18, 0.014 * S],
        [L.rAntennaBase * 0.92, 0.022 * S], [0, 0.022 * S]
    ], 14));
    const antCollar = makeMesh('wt_antenna_collar', antCollarGeo, matMetal);
    antCollar.position.set(antX, topDeckY - 0.005 * S, 0);
    animGroup.add(antCollar);
    antCollarGeo.dispose();

    const antBootGeo = makeLatheProfile([
        [0, 0], [L.rAntennaBase * 0.96, 0], [L.rAntennaBase * 0.78, 0.028 * S],
        [L.rAntennaTip * 1.35, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const antBoot = makeMesh('wt_antenna_boot', antBootGeo, matRubber);
    antBoot.position.set(antX, topDeckY + 0.015 * S, 0);
    animGroup.add(antBoot);
    antBootGeo.dispose();

    const antPts = [
        [antX, topDeckY + 0.048 * S, 0],
        [antX + 0.002 * S, topDeckY + 0.048 * S + L.antennaH * 0.35, -0.003 * S],
        [antX + 0.004 * S, topDeckY + 0.048 * S + L.antennaH * 0.72, -0.006 * S],
        [antX + 0.003 * S, topDeckY + 0.048 * S + L.antennaH, -0.004 * S]
    ];
    const antRadii = [L.rAntennaTip * 1.25, L.rAntennaTip * 0.95, L.rAntennaTip * 0.78, L.rAntennaTip * 0.68];
    const antWhip = markNamedPart(makeMesh('wt_antenna_whip', makeTaperedTube(antPts, antRadii, 12, 10), matRubber));
    animGroup.add(antWhip);

    const antTipGeo = makeLatheProfile([
        [0, 0], [L.rAntennaTip * 1.15, 0.004 * S], [L.rAntennaTip * 1.25, 0.012 * S],
        [L.rAntennaTip * 0.75, 0.020 * S], [0, 0.022 * S]
    ], 10);
    const antTip = makeMesh('wt_antenna_tip_cap', antTipGeo, matPtt);
    antTip.position.set(antX + 0.003 * S, topDeckY + 0.044 * S + L.antennaH, -0.004 * S);
    animGroup.add(antTip);
    antTipGeo.dispose();

    // Status LED bezel & glowing dome
    const ledX = L.bodyW * 0.05;
    const ledBezelGeo = makeLatheProfile([
        [0, 0], [L.rLed * 1.38, 0], [L.rLed * 1.38, 0.008 * S], [L.rLed * 1.05, 0.011 * S], [0, 0.011 * S]
    ], 12);
    const ledBezel = makeMesh('wt_status_led_bezel', ledBezelGeo, matMetal);
    ledBezel.position.set(ledX, topDeckY - 0.003 * S, 0.010 * S);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
    const ledDome = markNamedPart(makeMesh('wt_status_led', ledGeo, matLed, false));
    ledDome.position.set(ledX, topDeckY + 0.007 * S, 0.010 * S);
    animGroup.add(ledDome);
    ledGeo.dispose();

    // Channel selector rotary dial (zeroed pivot)
    const chanKnobPivot = markNamedPart(mountPivotAtLocal('channel_knob_pivot', animGroup, [-L.bodyW * 0.14, topDeckY - 0.003 * S, 0], {
        role: 'rotary_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const chanKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rChanKnob * 1.08, 0], [L.rChanKnob * 1.08, 0.010 * S],
        [L.rChanKnob, 0.013 * S], [L.rChanKnob * 0.92, 0.036 * S], [L.rChanKnob * 0.78, 0.040 * S], [0, 0.040 * S]
    ], 14));
    chanKnobPivot.add(makeMesh('wt_channel_knob', chanKnobGeo, matRubber));
    chanKnobGeo.dispose();
    const chanTick = makeMesh('wt_channel_knob_tick', makeRoundedBox(0.004 * S, 0.004 * S, L.rChanKnob * 0.65, 0.001 * S, 1, 2.4), matPtt);
    chanTick.position.set(0, 0.040 * S, L.rChanKnob * 0.35);
    chanKnobPivot.add(chanTick);

    // Volume / power rotary dial (zeroed pivot)
    const volKnobPivot = markNamedPart(mountPivotAtLocal('vol_knob_pivot', animGroup, [-L.bodyW * 0.36, topDeckY - 0.003 * S, 0], {
        role: 'rotary_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-135, 135] }
    }));
    const volKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rVolKnob * 1.08, 0], [L.rVolKnob * 1.08, 0.008 * S],
        [L.rVolKnob, 0.011 * S], [L.rVolKnob * 0.90, 0.030 * S], [L.rVolKnob * 0.76, 0.034 * S], [0, 0.034 * S]
    ], 12));
    volKnobPivot.add(makeMesh('wt_volume_knob', volKnobGeo, matMetal));
    volKnobGeo.dispose();

    // Rear battery pack + screws + spec label (BACK 3/4 detail)
    const batW = L.bodyW * 0.80;
    const batH = L.bodyH * 0.68;
    const batD = 0.016 * S;
    const batPack = markNamedPart(makeMesh('wt_battery_pack', makeRoundedBox(batW, batH, batD, 0.006 * S, 2, 2.5), matRubber));
    batPack.position.set(0, bodyCenterY - L.bodyH * 0.06, backZ - batD * 0.32);
    animGroup.add(batPack);

    mountSurfaceDecal('wt_back_spec_label', batPack, matBackPlate, [batW * 0.78, batH * 0.34], {
        face: '-z', surfaceOffset: 0.004 * S, offsetUV: [0, -batH * 0.22], parent: animGroup
    });

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.006 * S, 8);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`wt_back_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            screw.position.set(sx * (batW * 0.38), bodyCenterY - L.bodyH * 0.06 + sy * (batH * 0.40), backZ - batD * 0.78);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    // Structure knob: rugged corner bumper guards, rear metal belt clip & wrist lanyard
    if (hasBeltClipAndGuard) {
        const clipBase = markNamedPart(makeMesh('wt_belt_clip_mount', makeRoundedBox(0.048 * S, 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.5), matMetal));
        clipBase.position.set(0, bodyCenterY + L.bodyH * 0.14, backZ - batD * 0.75 - 0.004 * S);
        animGroup.add(clipBase);

        const clipProfile = [
            [0.006 * S, 0.024 * S], [-0.016 * S, 0.022 * S], [-0.024 * S, -0.010 * S],
            [-0.022 * S, -0.088 * S], [-0.032 * S, -0.106 * S], [-0.024 * S, -0.112 * S],
            [-0.012 * S, -0.090 * S], [-0.012 * S, -0.006 * S], [0.006 * S, 0.010 * S]
        ];
        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipProfile, 0.034 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
        const clipArm = markNamedPart(makeMesh('wt_belt_clip_arm', clipGeo, matMetal));
        clipArm.position.set(0, bodyCenterY + L.bodyH * 0.13, backZ - batD * 0.75 - 0.006 * S);
        animGroup.add(clipArm);
        clipGeo.dispose();

        const bumperGeo = makeRoundedBox(0.026 * S, 0.056 * S, L.bodyD * 1.08, 0.009 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const guard = makeMesh(`wt_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
                guard.position.set(sx * (L.bodyW * 0.49), bodyCenterY + sy * (L.bodyH * 0.36), 0);
                animGroup.add(guard);
            }
        }
        bumperGeo.dispose();

        const loopPts = [
            [-L.bodyW * 0.44, topDeckY - 0.022 * S, -0.018 * S],
            [-L.bodyW * 0.56, topDeckY - 0.010 * S, -0.026 * S],
            [-L.bodyW * 0.57, topDeckY - 0.038 * S, -0.028 * S],
            [-L.bodyW * 0.44, topDeckY - 0.042 * S, -0.018 * S]
        ];
        const loopMesh = makeMesh('wt_lanyard_anchor', makeTaperedTube(loopPts, 0.0045 * S, 10, 6), matMetal);
        animGroup.add(loopMesh);

        const strapPts = [
            [-L.bodyW * 0.56, topDeckY - 0.024 * S, -0.026 * S],
            [-L.bodyW * 0.68, bodyCenterY + 0.015 * S, -0.038 * S],
            [-L.bodyW * 0.64, bodyCenterY - 0.075 * S, -0.026 * S],
            [-L.bodyW * 0.54, bodyCenterY - 0.068 * S, -0.016 * S],
            [-L.bodyW * 0.55, topDeckY - 0.028 * S, -0.024 * S]
        ];
        const strapMesh = markNamedPart(makeMesh('wt_wrist_lanyard', makeTaperedTube(strapPts, 0.0055 * S, 16, 6, { profile: 'strap', aspect: 0.55 }), matPtt));
        animGroup.add(strapMesh);
    }

    // Standard blind-plug sockets & analytical colliders
    addSocket('pickup_center', animGroup, [0, bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, bodyCenterY - L.bodyH * 0.14, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider([chassis, baseBoot, batPack], { name: 'col_wt_body', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider([antCollar, antWhip, antTip], { name: 'col_wt_antenna', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}