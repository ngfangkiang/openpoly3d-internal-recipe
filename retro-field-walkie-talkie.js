// Asset: retro_field_walkie_talkie | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Rugged handheld two-way transceiver with telescoping whip antenna, tactile PTT lever,
// backlit retro LCD, rear spring-steel belt clip, and optional weighted desktop charging dock.

export const meta = {
    id: 'retro_field_walkie_talkie',
    name: 'Retro Field Walkie-Talkie',
    pack: 'retro_tech',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'interactive_prop', 'retro_electronics', 'customizable_colorway'],
    sceneTags: ['retro', 'tech', 'walkie_talkie', 'radio', 'transceiver', 'field', 'prop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    socketDescriptions: {
        top_stack: 'Top chassis deck anchor for status indicators or signal VFX',
        slot_1: 'Right-side rubberized audio jack port for headset or mic attachments',
        interior_socket: 'Rear belt-clip bay anchor for holster or battery pack attachments'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ranger_olive',
            options: ['ranger_olive', 'rescue_amber', 'cyber_slate']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        bodyWidth: {
            type: 'number',
            group: 'proportion',
            default: 0.26,
            min: 0.22,
            max: 0.32,
            step: 0.02
        },
        hasChargingDock: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        antennaExtend: {
            type: 'number',
            group: 'state',
            default: 0.35,
            min: 0.0,
            max: 1.0,
            step: 0.05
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
            min: 0.8,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Ranger Field Unit',
            values: { colorway: 'ranger_olive', accentColor: '', bodyWidth: 0.26, hasChargingDock: true, antennaExtend: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Slate Handset',
            values: { colorway: 'cyber_slate', accentColor: '', bodyWidth: 0.22, hasChargingDock: false, antennaExtend: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rescue Base',
            values: { colorway: 'rescue_amber', accentColor: '', bodyWidth: 0.32, hasChargingDock: true, antennaExtend: 1.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Backlit',
            values: { colorway: 'cyber_slate', accentColor: '#00E5FF', bodyWidth: 0.28, hasChargingDock: true, antennaExtend: 0.65, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Rescue Radio',
            values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', bodyWidth: 0.26, hasChargingDock: false, antennaExtend: 0.8, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'retro_cassette_boombox',
        'field_emergency_lantern',
        'portable_radar_scanner',
        'vintage_crt_monitor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'rescue_amber', 'cyber_slate'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.22, 0.32, 0.26);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const antennaExtend = clamp(options.antennaExtend, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        colorway, accentColor, bodyWidth, hasChargingDock, antennaExtend, nightMode, scale: scaleVal
    });

    const PALETTES = {
        ranger_olive: {
            body: '#4E6248',
            rubber: '#2B3038',
            metal: '#7D8794',
            brass: '#D4A24C',
            ptt: '#D94141',
            dock: '#353C46',
            glow: '#FF9E2C',
            lcdBg: '#3D5238',
            lcdInk: '#172215'
        },
        rescue_amber: {
            body: '#E39A2B',
            rubber: '#262A30',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            ptt: '#D94A2B',
            dock: '#2E333B',
            glow: '#00E5FF',
            lcdBg: '#274B58',
            lcdInk: '#0D1E24'
        },
        cyber_slate: {
            body: '#3D4656',
            rubber: '#1F242D',
            metal: '#98A4B3',
            brass: '#D4A24C',
            ptt: '#FF3B6B',
            dock: '#252B36',
            glow: '#00E5FF',
            lcdBg: '#1D3E4E',
            lcdInk: '#0A1922'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const S = scaleVal;
    const bodyW = bodyWidth * S;
    const bodyH = 0.36 * S;
    const bodyD = 0.115 * S;
    const dockFootH = 0.014 * S;
    const dockH = 0.115 * S;
    const dockW = bodyW + 0.11 * S;
    const dockD = bodyD + 0.13 * S;
    const dockTopY = dockFootH + dockH;
    const dockRecessD = 0.055 * S;
    const bodyBotY = hasChargingDock ? (dockTopY - dockRecessD + 0.010 * S) : 0;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const topDeckY = bodyBotY + bodyH;
    const frontZ = bodyD * 0.5;
    const rearZ = -bodyD * 0.5;
    const antSlideMax = 0.14 * S;
    const rAntBase = 0.022 * S;
    const rKnob = 0.028 * S;
    const rVol = 0.021 * S;
    const rLed = 0.012 * S;
    const rRivet = 0.007 * S;

    const L = strictLayout({
        S, bodyW, bodyH, bodyD, dockFootH, dockH, dockW, dockD, dockTopY, dockRecessD,
        bodyBotY, bodyCenterY, topDeckY, frontZ, rearZ, antSlideMax,
        rAntBase, rKnob, rVol, rLed, rRivet, hasChargingDock
    });

    const matBody = makeMat('mat_wt_body', 'primary_surface', {
        color: pal.body, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_wt_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPtt = makeMat('mat_wt_ptt', 'secondary_trim', {
        color: pal.ptt, roughness: 0.44, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matDock = makeMat('mat_wt_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_wt_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_wt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_wt_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLcdDecal = makeCanvasDecal('mat_wt_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.lcdInk;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        ctx2d.fillStyle = pal.lcdInk;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('TX  FM', 28, 56, 170);

        for (let i = 0; i < 5; i++) {
            const bh = 14 + i * 7;
            ctx2d.fillRect(240 + i * 22, 62 - bh, 14, bh);
        }

        ctx2d.strokeRect(w - 112, 26, 76, 36);
        ctx2d.fillRect(w - 36, 36, 10, 16);
        ctx2d.fillRect(w - 104, 34, 48, 20);

        ctx2d.font = 'bold 96px monospace';
        ctx2d.fillText('CH 07', 26, 166, 340);

        ctx2d.font = 'bold 38px monospace';
        ctx2d.fillText('462.712 MHz', 28, 224, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.32, metalness: 0.04,
        transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_wt_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E6DFD1';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A2F36';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#2A2F36';
        ctx2d.fillRect(20, 20, w - 40, 42);
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RKT-77 TRANSCEIVER', 32, 50, w - 64);
        ctx2d.fillStyle = '#2A2F36';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('UHF 462-467 MHz', 30, 102, w - 60);
        ctx2d.fillText('DC 7.4V · IP67', 30, 138, w - 60);
        ctx2d.fillText('S/N: 04-8821-MY', 30, 174, w - 60);
    }, { width: 384, height: 200, roughness: 0.55, metalness: 0.02, transparent: false });

    const matDockDecal = makeCanvasDecal('mat_wt_dock_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('RAPID CHARGER', 28, 66, w - 56);
    }, { width: 384, height: 96, roughness: 0.36, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_body) matByName.mat_wt_body.color.set(p.body);
        if (matByName.mat_wt_rubber) matByName.mat_wt_rubber.color.set(p.rubber);
        if (matByName.mat_wt_ptt) matByName.mat_wt_ptt.color.set(p.ptt);
        if (matByName.mat_wt_dock) matByName.mat_wt_dock.color.set(p.dock);
        if (matByName.mat_wt_metal) matByName.mat_wt_metal.color.set(p.metal);
        if (matByName.mat_wt_brass) matByName.mat_wt_brass.color.set(p.brass);
        if (matByName.mat_wt_led) {
            matByName.mat_wt_led.color.set(gHex);
            setDayEmissive(matByName.mat_wt_led, gHex, 0.25);
            setNightEmissive(matByName.mat_wt_led, gHex, 1.55);
        }
        if (matByName.mat_wt_lcd_decal) {
            setDayEmissive(matByName.mat_wt_lcd_decal, gHex, 0.16);
            setNightEmissive(matByName.mat_wt_lcd_decal, gHex, 1.20);
        }
    });

    // ---- 1. Primary Transceiver Chassis & Molded Rubber Bumpers ----
    const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, 3, roleProfile.smoothness, 0.96);
    const chassisMesh = markNamedPart(makeMesh('wt_chassis_body', chassisGeo, matBody));
    chassisMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const bumperBotGeo = makeRoundedBox(L.bodyW + 0.018 * S, 0.052 * S, L.bodyD + 0.018 * S, 0.018 * S, 2, 2.5);
    const bumperBot = markNamedPart(makeMesh('wt_bumper_bot', bumperBotGeo, matRubber));
    bumperBot.position.set(0, L.bodyBotY + 0.026 * S, 0);
    animGroup.add(bumperBot);
    bumperBotGeo.dispose();

    const bumperTopGeo = makeRoundedBox(L.bodyW + 0.016 * S, 0.042 * S, L.bodyD + 0.016 * S, 0.016 * S, 2, 2.5);
    const bumperTop = markNamedPart(makeMesh('wt_bumper_top', bumperTopGeo, matRubber));
    bumperTop.position.set(0, L.topDeckY - 0.021 * S, 0);
    animGroup.add(bumperTop);
    bumperTopGeo.dispose();

    const sideGripGeo = makeRoundedBox(0.024 * S, L.bodyH * 0.62, L.bodyD * 0.72, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const grip = makeMesh(`wt_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matRubber);
        grip.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.bodyCenterY, 0);
        animGroup.add(grip);
    }
    sideGripGeo.dispose();

    // ---- 2. Front Face: Speaker Grille, Backlit LCD & Tactile Keypad ----
    const spkW = L.bodyW * 0.76;
    const spkH = L.bodyH * 0.25;
    const spkY = L.topDeckY - 0.088 * S;
    const spkGeo = makeRecessedPanel(spkW, spkH, 0.028 * S, 0.014 * S, 0.014 * S, 0.005 * S);
    const spkMesh = markNamedPart(makeMesh('wt_speaker_recess', spkGeo, matRubber));
    spkMesh.position.set(0, spkY, L.frontZ + 0.002 * S);
    animGroup.add(spkMesh);
    spkGeo.dispose();

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(spkW * 0.80, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.6));
    for (let i = 0; i < 4; i++) {
        const sy = spkY + (1.5 - i) * 0.016 * S;
        const slat = makeMesh(`wt_grille_slat_${i + 1}`, slatGeo, matMetal);
        slat.position.set(0, sy, L.frontZ + 0.011 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const lcdW = L.bodyW * 0.72;
    const lcdH = L.bodyH * 0.21;
    const lcdY = L.bodyCenterY + 0.006 * S;
    const lcdBezelGeo = makeRecessedPanel(lcdW, lcdH, 0.030 * S, 0.013 * S, 0.015 * S, 0.005 * S);
    const lcdBezel = markNamedPart(makeMesh('wt_lcd_bezel', lcdBezelGeo, matRubber));
    lcdBezel.position.set(0, lcdY, L.frontZ + 0.003 * S);
    animGroup.add(lcdBezel);
    lcdBezelGeo.dispose();

    const lcdBackGeo = makeRoundedBox(lcdW * 0.82, lcdH * 0.76, 0.008 * S, 0.002 * S, 1, 2.2);
    const lcdBack = makeMesh('wt_lcd_backplate', lcdBackGeo, matRubber);
    lcdBack.position.set(0, lcdY, L.frontZ + 0.005 * S);
    animGroup.add(lcdBack);
    lcdBackGeo.dispose();

    mountSurfaceDecal('wt_lcd_screen', lcdBack, matLcdDecal, [lcdW * 0.78, lcdH * 0.70], {
        face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const lcdGlassGeo = makeRoundedBox(lcdW * 0.84, lcdH * 0.78, 0.006 * S, 0.002 * S, 1, 2.4);
    const lcdGlass = markNamedPart(makeMesh('wt_lcd_glass', lcdGlassGeo, matGlass, false));
    lcdGlass.position.set(0, lcdY, L.frontZ + 0.016 * S);
    animGroup.add(lcdGlass);
    lcdGlassGeo.dispose();

    const padW = L.bodyW * 0.74;
    const padH = L.bodyH * 0.25;
    const padY = L.bodyBotY + 0.098 * S;
    const padGeo = makeRecessedPanel(padW, padH, 0.026 * S, 0.012 * S, 0.012 * S, 0.004 * S);
    const padMesh = markNamedPart(makeMesh('wt_keypad_recess', padGeo, matRubber));
    padMesh.position.set(0, padY, L.frontZ + 0.002 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const keyGeo = makeRoundedBox(padW * 0.22, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            const key = makeMesh(`wt_key_${row * 3 + col + 1}`, keyGeo, row === 0 && col === 0 ? matPtt : matMetal);
            key.position.set((col - 1) * (padW * 0.27), padY + (1 - row) * 0.024 * S, L.frontZ + 0.011 * S);
            animGroup.add(key);
        }
    }
    keyGeo.dispose();

    // ---- 3. Top Deck: Telescoping Whip Antenna, Rotary Dials, Roll Guard & LED ----
    const antX = -L.bodyW * 0.27;
    const antBootGeo = makeLatheProfile([
        [0, 0],
        [L.rAntBase * 1.18, 0],
        [L.rAntBase * 1.12, 0.022 * S],
        [L.rAntBase * 0.96, 0.028 * S],
        [L.rAntBase * 0.96, 0.046 * S],
        [L.rAntBase * 0.80, 0.056 * S],
        [L.rAntBase * 0.72, 0.098 * S],
        [0, 0.105 * S]
    ], 14);
    const antBoot = markNamedPart(makeMesh('wt_antenna_boot', antBootGeo, matRubber));
    antBoot.position.set(antX, L.topDeckY - 0.010 * S, 0);
    animGroup.add(antBoot);
    antBootGeo.dispose();

    const antCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rAntBase * 1.24, 0],
        [L.rAntBase * 1.24, 0.018 * S],
        [0, 0.018 * S]
    ], 6));
    const antCollar = makeMesh('wt_antenna_collar', antCollarGeo, matBrass);
    antCollar.position.set(antX, L.topDeckY - 0.002 * S, 0);
    animGroup.add(antCollar);
    antCollarGeo.dispose();

    const antennaPivot = markNamedPart(mountPivotAtLocal('drawer_antenna_pivot', animGroup, [antX, L.topDeckY + 0.088 * S, 0], {
        role: 'antenna_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.antSlideMax] },
        defaultOpenRatio: antennaExtend
    }));
    const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_slide_offset', { pos: [0, antennaExtend * L.antSlideMax, 0] });

    const whipGeo = makeLatheProfile([
        [0, -L.antSlideMax - 0.045 * S],
        [0.0085 * S, -L.antSlideMax - 0.045 * S],
        [0.0075 * S, 0.08 * S],
        [0.0055 * S, 0.18 * S],
        [0.0042 * S, 0.27 * S],
        [0, 0.275 * S]
    ], 12);
    const whipMesh = markNamedPart(makeMesh('wt_antenna_whip', whipGeo, matMetal));
    antennaOffset.add(whipMesh);
    whipGeo.dispose();

    const whipTipGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const whipTip = makeMesh('wt_antenna_tip', whipTipGeo, matRubber);
    whipTip.position.set(0, 0.275 * S, 0);
    antennaOffset.add(whipTip);
    whipTipGeo.dispose();

    const dialChPivot = markNamedPart(mountPivotAtLocal('dial_ch_pivot', animGroup, [L.bodyW * 0.26, L.topDeckY - 0.004 * S, 0], {
        role: 'channel_dial',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));
    const dialChOffset = makeOffsetGroup(dialChPivot, 'dial_ch_offset', { rot: [0, 0.4, 0] });

    const chKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rKnob, L.rKnob * 0.84, 0.55),
        0.042 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const chKnob = markNamedPart(makeMesh('wt_channel_knob', chKnobGeo, matRubber));
    chKnob.position.set(0, 0.022 * S, 0);
    dialChOffset.add(chKnob);
    chKnobGeo.dispose();

    const chCapGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.72, 0], [L.rKnob * 0.68, 0.010 * S], [0, 0.012 * S]
    ], 12);
    const chCap = makeMesh('wt_channel_cap', chCapGeo, matBrass);
    chCap.position.set(0, 0.042 * S, 0);
    dialChOffset.add(chCap);
    chCapGeo.dispose();

    const volKnobGeo = makeLatheProfile([
        [0, 0], [L.rVol * 1.05, 0], [L.rVol, 0.032 * S], [L.rVol * 0.82, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const volKnob = markNamedPart(makeMesh('wt_volume_knob', volKnobGeo, matMetal));
    volKnob.position.set(L.bodyW * 0.02, L.topDeckY - 0.004 * S, 0);
    animGroup.add(volKnob);
    volKnobGeo.dispose();

    const ledBezelGeo = makeLatheProfile([
        [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.30, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const ledBezel = makeMesh('wt_status_led_bezel', ledBezelGeo, matMetal);
    ledBezel.position.set(-L.bodyW * 0.09, L.topDeckY - 0.003 * S, L.bodyD * 0.26);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
    const ledDome = markNamedPart(makeMesh('wt_status_led', ledDomeGeo, matLed, false));
    ledDome.position.set(-L.bodyW * 0.09, L.topDeckY + 0.010 * S, L.bodyD * 0.26);
    animGroup.add(ledDome);
    ledDomeGeo.dispose();

    const guardBarGeo = makeTaperedTube([
        [L.bodyW * 0.42, L.topDeckY - 0.012 * S, -L.bodyD * 0.26],
        [L.bodyW * 0.42, L.topDeckY + 0.056 * S, -L.bodyD * 0.24],
        [L.bodyW * 0.42, L.topDeckY + 0.056 * S, L.bodyD * 0.24],
        [L.bodyW * 0.42, L.topDeckY - 0.012 * S, L.bodyD * 0.26]
    ], 0.008 * S, 18, 8);
    const guardBar = makeMesh('wt_knob_guard_bar', guardBarGeo, matMetal);
    animGroup.add(guardBar);
    guardBarGeo.dispose();

    // ---- 4. Side Hardware: Articulated PTT Lever (-X) & Audio Jack Cover (+X) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY + 0.068 * S, 0], {
        role: 'ptt_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-18, 0] },
        defaultOpenRatio: 0
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0] });

    const pttPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.092 * S, 0.056 * S, 0.007 * S, 2, 2.4));
    const pttPaddle = markNamedPart(makeMesh('wt_ptt_paddle', pttPaddleGeo, matPtt));
    pttPaddle.position.set(-0.010 * S, -0.044 * S, 0);
    leverOffset.add(pttPaddle);
    pttPaddleGeo.dispose();

    const auxCoverGeo = makeRoundedBox(0.020 * S, 0.072 * S, 0.044 * S, 0.006 * S, 2, 2.4);
    const auxCover = markNamedPart(makeMesh('wt_aux_port_cover', auxCoverGeo, matRubber));
    auxCover.position.set(L.bodyW * 0.5 + 0.010 * S, L.bodyCenterY + 0.04 * S, 0);
    animGroup.add(auxCover);
    auxCoverGeo.dispose();

    // ---- 5. Back 3/4 Detail: Battery Hatch, Spec Sticker & Spring-Steel Belt Clip ----
    const hatchGeo = makeRecessedPanel(L.bodyW * 0.74, L.bodyH * 0.52, 0.026 * S, 0.014 * S, 0.012 * S, 0.005 * S);
    const hatchMesh = markNamedPart(makeMesh('wt_battery_hatch', hatchGeo, matRubber));
    hatchMesh.rotation.y = Math.PI;
    hatchMesh.position.set(0, L.bodyBotY + 0.145 * S, L.rearZ - 0.002 * S);
    animGroup.add(hatchMesh);
    hatchGeo.dispose();

    mountSurfaceDecal('wt_rear_spec_plate', hatchMesh, matSpecDecal, [L.bodyW * 0.56, L.bodyH * 0.24], {
        face: '-z', offsetUV: [0, -0.028 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.34, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const latchMesh = makeMesh('wt_battery_latch', latchGeo, matBrass);
    latchMesh.position.set(0, L.bodyBotY + 0.068 * S, L.rearZ - 0.014 * S);
    animGroup.add(latchMesh);
    latchGeo.dispose();

    const clipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    const clipMount = markNamedPart(makeMesh('wt_belt_clip_mount', clipMountGeo, matMetal));
    clipMount.position.set(0, L.topDeckY - 0.072 * S, L.rearZ - 0.008 * S);
    animGroup.add(clipMount);
    clipMountGeo.dispose();

    const clipArmGeo = makeTaperedTube([
        [0, L.topDeckY - 0.056 * S, L.rearZ - 0.014 * S],
        [0, L.topDeckY - 0.064 * S, L.rearZ - 0.036 * S],
        [0, L.bodyCenterY + 0.010 * S, L.rearZ - 0.038 * S],
        [0, L.bodyBotY + 0.105 * S, L.rearZ - 0.022 * S],
        [0, L.bodyBotY + 0.088 * S, L.rearZ - 0.034 * S]
    ], 0.018 * S, 18, 8, { profile: 'strap', aspect: 0.28, widthHint: [1, 0, 0] });
    const clipArm = markNamedPart(makeMesh('wt_belt_clip_arm', clipArmGeo, matMetal));
    animGroup.add(clipArm);
    clipArmGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const frontRivet = makeMesh(`wt_front_screw_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        frontRivet.position.set(sx * (L.bodyW * 0.40), L.topDeckY - 0.020 * S, L.frontZ + 0.010 * S);
        animGroup.add(frontRivet);

        const rearRivet = makeMesh(`wt_clip_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rearRivet.position.set(sx * (L.bodyW * 0.13), L.topDeckY - 0.072 * S, L.rearZ - 0.019 * S);
        animGroup.add(rearRivet);
    }
    rivetGeo.dispose();

    // ---- 6. Optional Weighted Desktop Charging Dock ----
    if (L.hasChargingDock) {
        const dockBaseGeo = makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.024 * S, 3, 2.55, 0.88);
        const dockBase = markNamedPart(makeMesh('wt_charging_dock', dockBaseGeo, matDock));
        dockBase.position.set(0, L.dockFootH + L.dockH * 0.5, 0);
        animGroup.add(dockBase);
        dockBaseGeo.dispose();

        const dockBayGeo = makeRecessedPanel(L.bodyW + 0.036 * S, L.dockRecessD + 0.012 * S, L.bodyD + 0.036 * S, 0.014 * S, L.dockRecessD, 0.006 * S, { upAxis: '+y' });
        const dockBay = makeMesh('wt_dock_cradle_bay', dockBayGeo, matRubber);
        dockBay.position.set(0, L.dockTopY - L.dockRecessD * 0.42, 0);
        animGroup.add(dockBay);
        dockBayGeo.dispose();

        const dockFootGeo = makeRoundedBox(0.056 * S, L.dockFootH, 0.056 * S, 0.006 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`wt_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dockFootGeo, matRubber);
                foot.position.set(sx * (L.dockW * 0.36), L.dockFootH * 0.5, sz * (L.dockD * 0.34));
                animGroup.add(foot);
            }
        }
        dockFootGeo.dispose();

        const dockBadgeGeo = makeRoundedBox(L.dockW * 0.54, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.5);
        const dockBadge = makeMesh('wt_dock_nameplate', dockBadgeGeo, matMetal);
        dockBadge.position.set(0, L.dockFootH + L.dockH * 0.48, L.dockD * 0.5 - 0.004 * S);
        animGroup.add(dockBadge);
        dockBadgeGeo.dispose();

        mountSurfaceDecal('wt_dock_label', dockBadge, matDockDecal, [L.dockW * 0.48, 0.028 * S], {
            face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
        });

        const dockLedGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
        const dockLed = markNamedPart(makeMesh('wt_dock_charge_led', dockLedGeo, matLed, false));
        dockLed.position.set(0, L.dockFootH + L.dockH * 0.80, L.dockD * 0.5 - 0.006 * S);
        animGroup.add(dockLed);
        dockLedGeo.dispose();

        const pinGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.018 * S], [0, 0.020 * S]], 8);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`wt_dock_contact_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            pin.position.set(sx * 0.032 * S, L.dockTopY - L.dockRecessD + 0.004 * S, L.bodyD * 0.32);
            animGroup.add(pin);
        }
        pinGeo.dispose();

        const cordBootGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.016 * S, 0.018 * S], [0.011 * S, 0.042 * S], [0, 0.044 * S]
        ], 10);
        const cordBoot = makeMesh('wt_dock_cord_boot', cordBootGeo, matRubber);
        cordBoot.rotation.x = -Math.PI * 0.5;
        cordBoot.position.set(0, L.dockFootH + 0.036 * S, -L.dockD * 0.5 + 0.006 * S);
        animGroup.add(cordBoot);
        cordBootGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Collider ----
    addSocket('top_stack', animGroup, [0, L.topDeckY + 0.015 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.022 * S, L.bodyCenterY + 0.04 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.bodyBotY + 0.14 * S, L.rearZ - 0.038 * S], [0, Math.PI, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, {
        name: 'col_walkie_talkie_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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