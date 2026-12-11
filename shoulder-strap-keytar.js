// Asset: shoulder_strap_keytar | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted 80s synth keytar with 25-key beveled keybed, OLED telemetry deck, articulated mod lever, hinged cover, and padded shoulder strap.

export const meta = {
    id: 'shoulder_strap_keytar',
    name: 'Shoulder Strap Keytar',
    pack: 'retro_tech',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'interactive_instrument', 'openable_panel', 'customizable_colorway'],
    sceneTags: ['keytar', 'synthesizer', 'retro_tech', 'music', 'instrument', '80s', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    socketDescriptions: {
        interior_socket: 'Recessed synth control deck bay under the hinged acrylic cover',
        top_stack: 'Upper synth deck cover surface for small studio accessories',
        slot_1: 'Rear MIDI/audio output jack cluster for wireless transmitter pack'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'synth_crimson',
            options: ['synth_crimson', 'cyber_ivory', 'midnight_cobalt']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        bodyLength: {
            type: 'number',
            group: 'proportion',
            default: 0.98,
            min: 0.88,
            max: 1.12,
            step: 0.04
        },
        hasStageStand: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Synth Crimson Stage Hero',
            values: { colorway: 'synth_crimson', accentColor: '', bodyLength: 0.98, hasStageStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivory Floor Keytar',
            values: { colorway: 'cyber_ivory', accentColor: '', bodyLength: 0.88, hasStageStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cobalt Studio Rig',
            values: { colorway: 'midnight_cobalt', accentColor: '', bodyLength: 1.12, hasStageStand: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Neon Encore Night Mode',
            values: { colorway: 'synth_crimson', accentColor: '#00E5FF', bodyLength: 1.02, hasStageStand: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ivory Standalone Synth',
            values: { colorway: 'cyber_ivory', accentColor: '#FF3B6B', bodyLength: 1.06, hasStageStand: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'retro_cassette_boombox',
        'stage_floor_monitor_amp',
        'vintage_drum_machine',
        'neon_synth_headphones'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['synth_crimson', 'cyber_ivory', 'midnight_cobalt'], 'synth_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.88, 1.12, 0.98);
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasStageStand, openAmount, nightMode, scale: S });

    const PALETTES = {
        synth_crimson: {
            body: '#C93B4B',
            dark: '#2A2F38',
            strap: '#3D2B24',
            strapPad: '#242830',
            metal: '#C4CED8',
            whiteKey: '#F6F2E9',
            blackKey: '#1E2229',
            glow: '#00E5FF'
        },
        cyber_ivory: {
            body: '#EAE4D8',
            dark: '#353C47',
            strap: '#5A3A22',
            strapPad: '#2E343D',
            metal: '#D4A24C',
            whiteKey: '#FCFBF7',
            blackKey: '#22262E',
            glow: '#FF3B6B'
        },
        midnight_cobalt: {
            body: '#2F5FA8',
            dark: '#232832',
            strap: '#2B303A',
            strapPad: '#1B1F27',
            metal: '#B8C4D0',
            whiteKey: '#F4F6FA',
            blackKey: '#1A1E24',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.synth_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const totalLen = bodyLength * S;
    const mainW = totalLen * 0.66;
    const neckW = totalLen * 0.34;
    const bodyH = 0.28 * S;
    const bodyD = 0.078 * S;
    const neckH = 0.112 * S;
    const neckD = 0.064 * S;
    const standLiftY = hasStageStand ? 0.30 * S : 0.028 * S;
    const bodyTiltX = hasStageStand ? -0.32 : -0.18;

    const L = strictLayout({
        S, totalLen, mainW, neckW, bodyH, bodyD, neckH, neckD,
        standLiftY, bodyTiltX,
        bodyCenterX: -neckW * 0.30,
        keybedW: mainW * 0.84,
        keybedH: bodyH * 0.44,
        keybedD: 0.036 * S,
        deckW: mainW * 0.80,
        deckH: bodyH * 0.30,
        coverW: mainW * 0.78,
        coverH: bodyH * 0.28,
        coverD: 0.024 * S,
        rKnob: 0.014 * S,
        rPin: 0.013 * S,
        rTube: 0.014 * S,
        rJack: 0.009 * S,
        rWheel: 0.020 * S,
        rFoot: 0.018 * S,
        hasStageStand
    });

    const matBody = makeMat('mat_keytar_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.72
    });
    const matDark = makeMat('mat_keytar_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_keytar_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matStrapPad = makeMat('mat_keytar_strap_pad', 'cloth_accent', {
        color: pal.strapPad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_keytar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWhiteKey = makeMat('mat_keytar_white_key', 'primary_surface', {
        color: pal.whiteKey, roughness: 0.26, metalness: 0.04, hdrClearcoat: 0.45
    });
    const matBlackKey = makeMat('mat_keytar_black_key', 'secondary_trim', {
        color: pal.blackKey, roughness: 0.42, metalness: 0.05
    });
    const matGlass = makeMat('mat_keytar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_keytar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_keytar_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('POLY-84', 28, 62, w - 220);
        ctx2d.fillStyle = '#E8F2FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('BPM 128', w - 175, 58, 150);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const px = 28 + (i / 24) * (w - 56);
            const py = h * 0.64 + Math.sin(i * 0.85) * 26 * (i % 2 === 0 ? 1 : 0.65);
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#9BB2CC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PATCH 08  SYNTH LEAD', 28, h - 24, w - 56);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRearBadge = makeCanvasDecal('mat_keytar_rear_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C4CED8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('POLY-84 KEYTAR', 22, 54, w - 44);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('MIDI OUT  9V DC  SN-8409', 22, 96, w - 44);
    }, { width: 384, height: 128, transparent: false, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.synth_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_keytar_body) matByName.mat_keytar_body.color.set(p.body);
        if (matByName.mat_keytar_dark) matByName.mat_keytar_dark.color.set(p.dark);
        if (matByName.mat_keytar_strap) matByName.mat_keytar_strap.color.set(p.strap);
        if (matByName.mat_keytar_strap_pad) matByName.mat_keytar_strap_pad.color.set(p.strapPad);
        if (matByName.mat_keytar_metal) matByName.mat_keytar_metal.color.set(p.metal);
        if (matByName.mat_keytar_white_key) matByName.mat_keytar_white_key.color.set(p.whiteKey);
        if (matByName.mat_keytar_black_key) matByName.mat_keytar_black_key.color.set(p.blackKey);
        if (matByName.mat_keytar_glow) {
            matByName.mat_keytar_glow.color.set(g);
            setDayEmissive(matByName.mat_keytar_glow, g, 0.30);
            setNightEmissive(matByName.mat_keytar_glow, g, 1.55);
        }
        if (matByName.mat_keytar_screen) {
            setDayEmissive(matByName.mat_keytar_screen, g, 0.35);
            setNightEmissive(matByName.mat_keytar_screen, g, 1.35);
        }
    });

    const keytarGroup = makeGroup('keytar_chassis_group');
    keytarGroup.position.set(0, L.standLiftY + L.bodyH * 0.5, 0);
    keytarGroup.rotation.set(L.bodyTiltX, 0, 0);
    animGroup.add(keytarGroup);

    const xRight = L.bodyCenterX - L.mainW * 0.5;
    const xLeftBody = L.bodyCenterX + L.mainW * 0.5;
    const xNeckTip = xLeftBody + L.neckW;
    const yBot = -L.bodyH * 0.5;
    const yTop = L.bodyH * 0.5;

    // 1. Primary sculpted 80s wedge chassis
    const bodyPts = [
        [xRight - 0.035 * S, yBot + 0.03 * S],
        [xRight + 0.02 * S, yBot],
        [xLeftBody - 0.02 * S, yBot],
        [xLeftBody + 0.02 * S, yBot + L.bodyH * 0.38],
        [xLeftBody + 0.015 * S, yTop],
        [xRight + 0.04 * S, yTop - 0.012 * S],
        [xRight - 0.025 * S, yTop - 0.065 * S]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyD, 0.014 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, smoothBevel: true
    }));
    const bodyMesh = markNamedPart(makeMesh('keytar_main_body', bodyGeo, matBody));
    keytarGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Extended left-hand grip neck (+X)
    const neckYCenter = yTop - L.neckH * 0.52;
    const neckPts = [
        [xLeftBody - 0.03 * S, neckYCenter - L.neckH * 0.52],
        [xNeckTip - 0.02 * S, neckYCenter - L.neckH * 0.36],
        [xNeckTip, neckYCenter - L.neckH * 0.14],
        [xNeckTip, neckYCenter + L.neckH * 0.24],
        [xNeckTip - 0.03 * S, neckYCenter + L.neckH * 0.44],
        [xLeftBody - 0.03 * S, neckYCenter + L.neckH * 0.50]
    ];
    const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(neckPts, L.neckD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true
    }));
    const neckMesh = markNamedPart(makeMesh('keytar_control_neck', neckGeo, matBody));
    neckMesh.position.set(0, 0, -0.004 * S);
    keytarGroup.add(neckMesh);
    neckGeo.dispose();

    // Dark side bumpers and neck nose cap
    const tailBumper = makeMesh('keytar_tail_bumper', makeRoundedBox(0.036 * S, L.bodyH * 0.72, L.bodyD + 0.008 * S, 0.012 * S, 2, roleProfile.smoothness), matDark);
    tailBumper.position.set(xRight - 0.026 * S, -0.01 * S, 0);
    const neckGripPad = makeMesh('keytar_neck_grip_pad', makeRoundedBox(L.neckW * 0.58, L.neckH * 0.36, L.neckD + 0.010 * S, 0.010 * S, 2, roleProfile.smoothness), matDark);
    neckGripPad.position.set(xLeftBody + L.neckW * 0.46, neckYCenter - L.neckH * 0.34, -0.004 * S);
    const neckNoseCap = makeMesh('keytar_neck_nose_cap', makeRoundedBox(0.038 * S, L.neckH * 0.74, L.neckD + 0.006 * S, 0.012 * S, 2, roleProfile.smoothness), matDark);
    neckNoseCap.position.set(xNeckTip - 0.006 * S, neckYCenter, -0.004 * S);
    keytarGroup.add(tailBumper, neckGripPad, neckNoseCap);

    // 2. Recessed 25-key keyboard bed (+Z lower half)
    const keybedY = yBot + L.keybedH * 0.5 + 0.020 * S;
    const keybedZ = L.bodyD * 0.5 - 0.006 * S;
    const keybedMesh = markNamedPart(makeMesh(
        'keytar_keybed_recess',
        makeRecessedPanel(L.keybedW, L.keybedH, L.keybedD, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }),
        matDark
    ));
    keybedMesh.position.set(L.bodyCenterX, keybedY, keybedZ);
    keytarGroup.add(keybedMesh);

    const whiteCount = 15;
    const innerKeyW = L.keybedW - 0.038 * S;
    const pitchW = innerKeyW / whiteCount;
    const whiteKeyGeo = makeRoundedBox(pitchW * 0.88, L.keybedH * 0.80, 0.026 * S, 0.004 * S, 1, 2.6);
    const blackKeyGeo = makeRoundedBox(pitchW * 0.58, L.keybedH * 0.48, 0.026 * S, 0.003 * S, 1, 2.6);

    const keyStartX = L.bodyCenterX - innerKeyW * 0.5 + pitchW * 0.5;
    for (let i = 0; i < whiteCount; i++) {
        const kx = keyStartX + i * pitchW;
        const wk = makeMesh(`keytar_white_key_${i + 1}`, whiteKeyGeo, matWhiteKey);
        wk.position.set(kx, keybedY - 0.003 * S, keybedZ + 0.012 * S);
        keytarGroup.add(wk);
    }

    // Authentic 2-3-2-3 piano sharp/flat pattern across 2 octaves
    const blackOffsets = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];
    for (let b = 0; b < blackOffsets.length; b++) {
        const idx = blackOffsets[b];
        const bx = keyStartX + (idx + 0.5) * pitchW;
        const bk = makeMesh(`keytar_black_key_${b + 1}`, blackKeyGeo, matBlackKey);
        bk.position.set(bx, keybedY + L.keybedH * 0.16, keybedZ + 0.024 * S);
        keytarGroup.add(bk);
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    // 3. Upper Synth Control Deck (+Z upper half)
    const deckY = yTop - L.deckH * 0.5 - 0.022 * S;
    const deckZ = L.bodyD * 0.5 - 0.006 * S;
    const deckPanel = markNamedPart(makeMesh(
        'keytar_control_deck',
        makeRecessedPanel(L.deckW, L.deckH, 0.028 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
        matDark
    ));
    deckPanel.position.set(L.bodyCenterX, deckY, deckZ);
    keytarGroup.add(deckPanel);

    // OLED Telemetry Screen Bezel & Decal
    const screenW = L.deckW * 0.34;
    const screenH = L.deckH * 0.64;
    const screenBezel = markNamedPart(makeMesh(
        'keytar_screen_bezel',
        makeRoundedBox(screenW, screenH, 0.014 * S, 0.005 * S, 1, 2.6),
        matMetal
    ));
    screenBezel.position.set(L.bodyCenterX + L.deckW * 0.24, deckY, deckZ + 0.006 * S);
    keytarGroup.add(screenBezel);
    mountSurfaceDecal('keytar_oled_screen', screenBezel, matScreen, [screenW * 0.88, screenH * 0.80], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: keytarGroup
    });

    // Rotary Synth Knobs (4)
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob, 0], [L.rKnob, 0.014 * S], [L.rKnob * 0.84, 0.022 * S], [0, 0.022 * S]
    ], 10);
    for (let k = 0; k < 4; k++) {
        const knob = makeMesh(`keytar_rotary_knob_${k + 1}`, knobGeo, matMetal);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(L.bodyCenterX - L.deckW * 0.38 + k * 0.042 * S, deckY + L.deckH * 0.14, deckZ + 0.002 * S);
        keytarGroup.add(knob);
    }
    knobGeo.dispose();

    // Channel Sliders / Faders (4)
    const faderTrackGeo = makeRoundedBox(0.008 * S, L.deckH * 0.56, 0.008 * S, 0.002 * S, 1, 2.5);
    const faderCapGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    const faderLevels = [-0.14, 0.18, 0.06, -0.08];
    for (let f = 0; f < 4; f++) {
        const fx = L.bodyCenterX - L.deckW * 0.08 + f * 0.032 * S;
        const track = makeMesh(`keytar_fader_track_${f + 1}`, faderTrackGeo, matBlackKey);
        track.position.set(fx, deckY, deckZ + 0.003 * S);
        const cap = makeMesh(`keytar_fader_cap_${f + 1}`, faderCapGeo, f === 0 ? matBody : matMetal);
        cap.position.set(fx, deckY + faderLevels[f] * L.deckH, deckZ + 0.012 * S);
        keytarGroup.add(track, cap);
    }
    faderTrackGeo.dispose();
    faderCapGeo.dispose();

    // Localized Emissive VU Bar & Status LEDs
    const vuBar = makeMesh('keytar_vu_led_bar', makeRoundedBox(L.deckW * 0.28, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    vuBar.position.set(L.bodyCenterX - L.deckW * 0.30, deckY - L.deckH * 0.24, deckZ + 0.008 * S);
    keytarGroup.add(vuBar);

    const ledGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const led = makeMesh(`keytar_status_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(L.bodyCenterX + L.deckW * 0.12 + i * 0.022 * S, deckY - L.deckH * 0.36, deckZ + 0.010 * S);
        keytarGroup.add(led);
    }
    ledGeo.dispose();

    // 4. Hinged Tinted Protective Synth Deck Cover (lid_pivot, zeroed rest pose)
    const lidHingeY = deckY + L.coverH * 0.5 + 0.006 * S;
    const lidHingeZ = deckZ + 0.018 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', keytarGroup, [L.bodyCenterX, lidHingeY, lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const coverGlass = markNamedPart(makeMesh('keytar_deck_cover_glass', makeRoundedBox(L.coverW, L.coverH, 0.008 * S, 0.004 * S, 1, 2.6), matGlass, false));
    coverGlass.position.set(0, -L.coverH * 0.5, 0.014 * S);
    const coverHingeBar = makeMesh('keytar_deck_cover_hinge', bakeConvexEdgeHighlight(makeRoundedBox(L.coverW, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matMetal);
    coverHingeBar.position.set(0, 0, 0.006 * S);
    const coverLip = makeMesh('keytar_deck_cover_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.coverW * 0.36, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matMetal);
    coverLip.position.set(0, -L.coverH + 0.006 * S, 0.020 * S);
    lidOff.add(coverGlass, coverHingeBar, coverLip);

    // 5. Articulated Left-Hand Neck Pitch/Mod Lever (lever_pivot, zeroed rest pose)
    const modX = xLeftBody + L.neckW * 0.56;
    const modY = neckYCenter + L.neckH * 0.14;
    const modZ = L.neckD * 0.5 - 0.002 * S;
    const modRecess = makeMesh('keytar_mod_housing', makeRecessedPanel(0.072 * S, 0.056 * S, 0.020 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matDark);
    modRecess.position.set(modX, modY, modZ);
    keytarGroup.add(modRecess);

    const modPivot = markNamedPart(mountPivotAtLocal('lever_pivot', keytarGroup, [modX, modY, modZ + 0.006 * S], {
        role: 'lever_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-32, 32] }, defaultOpenRatio: openAmount
    }));
    const modOff = makeOffsetGroup(modPivot, 'mod_lever_offset', { rot: [openAmount * 0.48, 0, 0] });
    const modWheelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rWheel, -0.012 * S], [L.rWheel, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const modWheel = markNamedPart(makeMesh('keytar_pitch_wheel', modWheelGeo, matMetal));
    modWheel.rotation.z = Math.PI * 0.5;
    const modThumbTab = makeMesh('keytar_pitch_thumb_tab', makeRoundedBox(0.022 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBody);
    modThumbTab.position.set(0, 0, L.rWheel);
    modOff.add(modWheel, modThumbTab);
    modWheelGeo.dispose();

    // Neck Octave Buttons & Emissive Ribbon Strip
    const octBtnGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    for (let o = 0; o < 3; o++) {
        const btn = makeMesh(`keytar_neck_btn_${o + 1}`, octBtnGeo, o === 0 ? matBody : matMetal);
        btn.position.set(xLeftBody + L.neckW * 0.14 + o * 0.030 * S, neckYCenter + L.neckH * 0.16, modZ + 0.006 * S);
        keytarGroup.add(btn);
    }
    octBtnGeo.dispose();

    const neckRibbon = makeMesh('keytar_neck_mod_ribbon', makeRoundedBox(L.neckW * 0.68, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    neckRibbon.position.set(xLeftBody + L.neckW * 0.48, neckYCenter - L.neckH * 0.14, modZ + 0.006 * S);
    keytarGroup.add(neckRibbon);

    // 6. Signature Padded Shoulder Strap (neck pin -> over-shoulder arch -> tail pin)
    const pinNeckPos = [xNeckTip + 0.010 * S, neckYCenter + 0.008 * S, -0.004 * S];
    const pinTailPos = [xRight - 0.040 * S, yBot + L.bodyH * 0.54, 0];

    const pinGeo = makeLatheProfile([
        [0, 0], [L.rPin * 0.68, 0], [L.rPin * 0.56, 0.014 * S],
        [L.rPin, 0.016 * S], [L.rPin, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const pinNeck = markNamedPart(makeMesh('keytar_strap_pin_neck', pinGeo, matMetal));
    pinNeck.rotation.z = -Math.PI * 0.5;
    pinNeck.position.set(pinNeckPos[0] - 0.012 * S, pinNeckPos[1], pinNeckPos[2]);
    const pinTail = markNamedPart(makeMesh('keytar_strap_pin_tail', pinGeo, matMetal));
    pinTail.rotation.z = Math.PI * 0.5;
    pinTail.position.set(pinTailPos[0] + 0.012 * S, pinTailPos[1], pinTailPos[2]);
    keytarGroup.add(pinNeck, pinTail);
    pinGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
    const ringNeck = makeMesh('keytar_strap_ring_neck', ringGeo, matMetal);
    ringNeck.position.set(pinNeckPos[0] + 0.014 * S, pinNeckPos[1] + 0.006 * S, pinNeckPos[2]);
    const ringTail = makeMesh('keytar_strap_ring_tail', ringGeo, matMetal);
    ringTail.position.set(pinTailPos[0] - 0.014 * S, pinTailPos[1] + 0.006 * S, pinTailPos[2]);
    keytarGroup.add(ringNeck, ringTail);
    ringGeo.dispose();

    // Sweeping tensioned strap arch curving cleanly behind/above the chassis
    const strapPts = [
        [pinNeckPos[0] + 0.016 * S, pinNeckPos[1] + 0.010 * S, pinNeckPos[2]],
        [pinNeckPos[0] + 0.042 * S, neckYCenter + 0.14 * S, -0.055 * S],
        [xLeftBody + L.neckW * 0.25, yTop + 0.23 * S, -0.115 * S],
        [L.bodyCenterX + 0.06 * S, yTop + 0.28 * S, -0.135 * S],
        [L.bodyCenterX - L.mainW * 0.28, yTop + 0.21 * S, -0.110 * S],
        [pinTailPos[0] - 0.048 * S, yTop + 0.05 * S, -0.052 * S],
        [pinTailPos[0] - 0.016 * S, pinTailPos[1] + 0.010 * S, pinTailPos[2]]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 28, 8, {
        profile: 'strap', aspect: 0.26, widthHint: [0, 0, 1]
    });
    const strapMesh = markNamedPart(makeMesh('keytar_shoulder_strap', strapGeo, matStrap));
    keytarGroup.add(strapMesh);
    strapGeo.dispose();

    // Cushioned Shoulder Pad Bolster along apex of strap
    const padPts = [
        [xLeftBody + L.neckW * 0.22, yTop + 0.235 * S, -0.116 * S],
        [L.bodyCenterX + 0.14 * S, yTop + 0.272 * S, -0.132 * S],
        [L.bodyCenterX + 0.02 * S, yTop + 0.282 * S, -0.136 * S],
        [L.bodyCenterX - 0.12 * S, yTop + 0.258 * S, -0.126 * S],
        [L.bodyCenterX - L.mainW * 0.26, yTop + 0.216 * S, -0.112 * S]
    ];
    const padGeo = makeTaperedTube(padPts, 0.032 * S, 16, 8, {
        profile: 'strap', aspect: 0.38, widthHint: [0, 0, 1]
    });
    const padMesh = markNamedPart(makeMesh('keytar_shoulder_pad', padGeo, matStrapPad));
    keytarGroup.add(padMesh);
    padGeo.dispose();

    // Twin metallic strap adjustment buckles
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.052 * S, 0.004 * S, 1, 2.6));
    const buckleL = makeMesh('keytar_strap_buckle_l', buckleGeo, matMetal);
    buckleL.position.set(pinNeckPos[0] + 0.042 * S, neckYCenter + 0.14 * S, -0.055 * S);
    buckleL.rotation.set(0.28, 0, 0.42);
    const buckleR = makeMesh('keytar_strap_buckle_r', buckleGeo, matMetal);
    buckleR.position.set(pinTailPos[0] - 0.048 * S, yTop + 0.05 * S, -0.052 * S);
    buckleR.rotation.set(0.28, 0, -0.45);
    keytarGroup.add(buckleL, buckleR);
    buckleGeo.dispose();

    // 7. Back-3/4 Polish: Rear Battery Bay, Louvers, Chest Pads & MIDI/Audio Jack Cluster (-Z)
    const rearZ = -L.bodyD * 0.5 + 0.006 * S;
    const rearBay = markNamedPart(makeMesh(
        'keytar_rear_battery_bay',
        makeRecessedPanel(L.mainW * 0.44, L.bodyH * 0.54, 0.024 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matDark
    ));
    rearBay.position.set(L.bodyCenterX - L.mainW * 0.14, 0, rearZ);
    keytarGroup.add(rearBay);

    mountSurfaceDecal('keytar_rear_serial_plate', rearBay, matRearBadge, [L.mainW * 0.34, L.bodyH * 0.32], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: keytarGroup
    });

    const louverGeo = makeRoundedBox(L.mainW * 0.22, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    for (let lv = 0; lv < 4; lv++) {
        const louver = makeMesh(`keytar_rear_louver_${lv + 1}`, louverGeo, matDark);
        louver.position.set(L.bodyCenterX + L.mainW * 0.26, -0.045 * S + lv * 0.028 * S, rearZ - 0.008 * S);
        keytarGroup.add(louver);
    }
    louverGeo.dispose();

    // Rear MIDI & 1/4" Audio Jack Plate
    const jackPlate = makeMesh('keytar_jack_plate', makeRoundedBox(0.11 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.6), matMetal);
    jackPlate.position.set(L.bodyCenterX + L.mainW * 0.24, yBot + 0.048 * S, rearZ - 0.008 * S);
    keytarGroup.add(jackPlate);

    const jackGeo = makeLatheProfile([
        [0, 0], [L.rJack, 0], [L.rJack, 0.014 * S], [L.rJack * 0.65, 0.016 * S], [0, 0.016 * S]
    ], 10);
    for (let j = 0; j < 3; j++) {
        const jack = makeMesh(`keytar_audio_jack_${j + 1}`, jackGeo, matDark);
        jack.rotation.x = -Math.PI * 0.5;
        jack.position.set(L.bodyCenterX + L.mainW * 0.24 - 0.032 * S + j * 0.032 * S, yBot + 0.048 * S, rearZ - 0.014 * S);
        keytarGroup.add(jack);
    }
    jackGeo.dispose();

    // 8. Stage Display Stand OR Standalone Floor Bumper Feet (hasStageStand structure toggle)
    let standGroup = null;
    if (L.hasStageStand) {
        standGroup = makeGroup('keytar_stage_stand_group');
        animGroup.add(standGroup);

        const stHalfW = L.mainW * 0.34;
        const stFrontZ = 0.16 * S;
        const stRearZ = -0.22 * S;
        const stTopY = L.standLiftY + 0.09 * S;
        const stCradleY = L.standLiftY + 0.018 * S;

        const footGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.056 * S, 0.008 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = L.bodyCenterX + sgn * stHalfW;

            makeStrutBetween(`stand_front_leg_${tag}`, [sx, 0.012 * S, stFrontZ], [sx, stTopY, -0.02 * S], L.rTube, matMetal, { parent: standGroup, embed: 0.012 * S });
            makeStrutBetween(`stand_rear_leg_${tag}`, [sx, 0.012 * S, stRearZ], [sx, stTopY, -0.02 * S], L.rTube, matMetal, { parent: standGroup, embed: 0.012 * S });
            makeStrutBetween(`stand_cradle_arm_${tag}`, [sx, stCradleY, -0.01 * S], [sx, stCradleY + 0.035 * S, 0.088 * S], L.rTube * 0.9, matDark, { parent: standGroup, embed: 0.012 * S });

            const cradleTip = makeMesh(`stand_cradle_hook_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.6), matDark);
            cradleTip.position.set(sx, stCradleY + 0.048 * S, 0.088 * S);
            standGroup.add(cradleTip);

            const footF = makeMesh(`stand_foot_front_${tag}`, footGeo, matDark);
            footF.position.set(sx, 0.011 * S, stFrontZ);
            const footB = makeMesh(`stand_foot_rear_${tag}`, footGeo, matDark);
            footB.position.set(sx, 0.011 * S, stRearZ);
            standGroup.add(footF, footB);
        }
        footGeo.dispose();

        makeStrutBetween('stand_crossbar_low', [L.bodyCenterX - stHalfW, 0.14 * S, -0.10 * S], [L.bodyCenterX + stHalfW, 0.14 * S, -0.10 * S], L.rTube * 0.85, matMetal, { parent: standGroup, embed: 0.012 * S });
        makeStrutBetween('stand_crossbar_top', [L.bodyCenterX - stHalfW, stTopY - 0.01 * S, -0.02 * S], [L.bodyCenterX + stHalfW, stTopY - 0.01 * S, -0.02 * S], L.rTube * 0.85, matMetal, { parent: standGroup, embed: 0.012 * S });
    } else {
        const floorFootGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.072 * S, 0.010 * S, 1, 2.6);
        for (const [idx, fx] of [[1, L.bodyCenterX - L.mainW * 0.34], [2, L.bodyCenterX + L.mainW * 0.34]]) {
            const bumperFoot = makeMesh(`keytar_floor_foot_${idx}`, floorFootGeo, matDark);
            bumperFoot.position.set(fx, yBot - 0.008 * S, 0);
            keytarGroup.add(bumperFoot);
        }
        floorFootGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('interior_socket', keytarGroup, [L.bodyCenterX, deckY, deckZ + 0.016 * S], [0, 0, 0], {
        accepts: ['pickup', 'vfx_status']
    });
    addSocket('top_stack', lidOff, [0, -L.coverH * 0.5, 0.024 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', keytarGroup, [L.bodyCenterX + L.mainW * 0.24, yBot + 0.048 * S, rearZ - 0.026 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(keytarGroup, { name: 'col_keytar_chassis', type: 'box', parentNode: keytarGroup, layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_keytar_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    }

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