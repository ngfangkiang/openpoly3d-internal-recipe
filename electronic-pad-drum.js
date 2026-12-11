// Asset: electronic_pad_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Ergonomic stage electronic pad drum on chrome tripod stand with 9 velocity pads, OLED display & kick pedal.

export const meta = {
    id: 'electronic_pad_drum',
    name: 'Electronic Pad Drum',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'electronic_drum_pad', 'ergonomic_stand', 'interactive_pedal'],
    sceneTags: ['drum_pad', 'electronic_drums', 'music_stage', 'percussion', 'studio_gear', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stage_crimson', options: ['stage_crimson', 'studio_obsidian', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.58, step: 0.06 },
        hasStickHolder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stage Crimson Pro', values: { colorway: 'stage_crimson', accentColor: '', deckWidth: 0.48, hasStickHolder: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Practice Rig', values: { colorway: 'studio_obsidian', accentColor: '', deckWidth: 0.40, hasStickHolder: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Touring Multipad', values: { colorway: 'cyber_cobalt', accentColor: '', deckWidth: 0.58, hasStickHolder: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Live Club Night Mode', values: { colorway: 'stage_crimson', accentColor: '#00E5FF', deckWidth: 0.52, hasStickHolder: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Studio Deck', values: { colorway: 'studio_obsidian', accentColor: '#FF9E2C', deckWidth: 0.46, hasStickHolder: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stage_monitor_wedge', 'studio_synth_workstation', 'dj_turntable_booth', 'acoustic_drum_throne'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stage_crimson', 'studio_obsidian', 'cyber_cobalt'], 'stage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 0.40, 0.58, 0.48);
    const hasStickHolder = options.hasStickHolder !== undefined ? Boolean(options.hasStickHolder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasStickHolder, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stage_crimson: { chassis: '#B8323F', pad: '#2C313A', rubber: '#1F232A', chrome: '#C6D0DC', knob: '#3D4552', wood: '#D2A872', glow: '#FF4E5B' },
        studio_obsidian: { chassis: '#343A45', pad: '#22262E', rubber: '#181B21', chrome: '#B8C4D0', knob: '#D4A24C', wood: '#C99B62', glow: '#00E5FF' },
        cyber_cobalt: { chassis: '#2957A8', pad: '#262C36', rubber: '#1A1E26', chrome: '#CFD9E6', knob: '#3A4352', wood: '#D8B17E', glow: '#38F2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.stage_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckW: deckWidth * S,
        deckD: 0.36 * S,
        deckH: 0.068 * S,
        knuckleY: 0.72 * S,
        deckTopLocalY: 0.098 * S,
        legSpreadR: 0.27 * S,
        lowerCollarY: 0.14 * S,
        clutchY: 0.45 * S,
        rColLow: 0.019 * S,
        rColUp: 0.014 * S,
        rLegTube: 0.011 * S,
        rFoot: 0.022 * S,
        pedalZ: 0.26 * S,
        pedalW: 0.105 * S,
        pedalL: 0.21 * S,
        pedalBaseH: 0.018 * S,
        baseTiltRad: 0.22,
        extraTiltRad: 0.28,
        rKnob: 0.013 * S,
        rJack: 0.008 * S,
        rQuiver: 0.028 * S,
        rStick: 0.007 * S,
        hasStickHolder
    });

    const matChassis = makeMat('mat_pad_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matPad = makeMat('mat_pad_rubber', 'secondary_trim', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matRubberDark = makeMat('mat_rubber_dark', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matKnob = makeMat('mat_knob_metal', 'metal_hardware', {
        color: pal.knob, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matWood = makeMat('mat_drumstick_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02
    });
    const matGlow = makeMat('mat_pad_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matOled = makeCanvasDecal('mat_pad_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0B121C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('KIT 04: NEO-SYNTH', 26, 56, w - 52);
        ctx.fillStyle = '#D8ECFF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('128 BPM   4/4   VOL 88%', 26, 98, w - 52);
        const bars = [0.65, 0.92, 0.48, 0.82, 0.58, 0.76, 0.95, 0.40, 0.70, 0.86, 0.52, 0.68];
        for (let i = 0; i < bars.length; i++) {
            const bx = 26 + i * 38;
            const bh = Math.round(bars[i] * 92);
            ctx.fillStyle = i % 3 === 0 ? glowHex : '#4CC9F0';
            ctx.fillRect(bx, h - 28 - bh, 26, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.55,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stage_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
        if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.pad);
        if (matByName.mat_rubber_dark) matByName.mat_rubber_dark.color.set(p.rubber);
        if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
        if (matByName.mat_knob_metal) matByName.mat_knob_metal.color.set(p.knob);
        if (matByName.mat_pad_led) {
            matByName.mat_pad_led.color.set(g);
            setDayEmissive(matByName.mat_pad_led, g, 0.45);
            setNightEmissive(matByName.mat_pad_led, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Tripod Stage Stand ----
    const colLowGeo = makeLatheProfile([
        [0, 0.08 * S], [L.rColLow, 0.08 * S], [L.rColLow, L.clutchY], [0, L.clutchY]
    ], 12);
    const colLow = markNamedPart(makeMesh('stand_column_lower', colLowGeo, matChrome));
    animGroup.add(colLow);
    colLowGeo.dispose();

    const colUpGeo = makeLatheProfile([
        [0, L.clutchY - 0.02 * S], [L.rColUp, L.clutchY - 0.02 * S], [L.rColUp, L.knuckleY], [0, L.knuckleY]
    ], 12);
    const colUp = markNamedPart(makeMesh('stand_column_upper', colUpGeo, matChrome));
    animGroup.add(colUp);
    colUpGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rColLow * 1.65, 0], [L.rColLow * 1.75, 0.022 * S], [L.rColLow * 1.65, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const lowerCollar = markNamedPart(makeMesh('stand_tripod_collar', collarGeo, matRubberDark));
    lowerCollar.position.set(0, L.lowerCollarY - 0.025 * S, 0);
    const clutchCollar = markNamedPart(makeMesh('stand_height_clutch', collarGeo, matRubberDark));
    clutchCollar.position.set(0, L.clutchY - 0.025 * S, 0);
    animGroup.add(lowerCollar, clutchCollar);
    collarGeo.dispose();

    const wingBolt = makeMesh('stand_clutch_wingbolt', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matKnob);
    wingBolt.position.set(-L.rColLow * 2.1, L.clutchY, 0);
    const wingStem = makeMesh('stand_clutch_stem', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.032 * S, 6), matChrome);
    wingStem.rotation.z = Math.PI * 0.5;
    wingStem.position.set(-L.rColLow * 1.5, L.clutchY, 0);
    animGroup.add(wingBolt, wingStem);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.022 * S], [L.rFoot * 0.65, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const legAngles = [Math.PI, Math.PI * 0.31, -Math.PI * 0.31];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const fx = Math.sin(ang) * L.legSpreadR;
        const fz = Math.cos(ang) * L.legSpreadR;
        const legTopY = L.lowerCollarY + 0.13 * S;
        makeStrutBetween(`stand_tripod_leg_${i + 1}`, [0, legTopY, 0], [fx, 0.024 * S, fz], L.rLegTube, matChrome, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`stand_tripod_brace_${i + 1}`, [0, L.lowerCollarY, 0], [fx * 0.56, 0.115 * S, fz * 0.56], L.rLegTube * 0.72, matChrome, { parent: animGroup, embed: 0.012 * S });
        const foot = makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matRubberDark);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const knuckleBase = markNamedPart(makeMesh('stand_tilter_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.052 * S, 0.010 * S, 2, 2.5)), matKnob));
    knuckleBase.position.set(0, L.knuckleY, 0);
    animGroup.add(knuckleBase);

    // ---- 2. Articulated Kick-Trigger Foot Pedal (lever_pivot) ----
    makeStrutBetween('pedal_stabilizer_bar', [0, 0.014 * S, 0], [0, 0.014 * S, L.pedalZ], 0.010 * S, matRubberDark, { parent: animGroup, embed: 0.012 * S });
    const pedalBase = markNamedPart(makeMesh('pedal_baseplate', makeRoundedBox(L.pedalW, L.pedalBaseH, L.pedalL, 0.007 * S, 2, 2.5), matRubberDark));
    pedalBase.position.set(0, L.pedalBaseH * 0.5, L.pedalZ);
    animGroup.add(pedalBase);

    const heelZ = L.pedalZ + L.pedalL * 0.42;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pedalBaseH + 0.008 * S, heelZ], {
        role: 'foot_pedal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 0] }, defaultOpenRatio: openAmount
    }));
    const pedalRestTilt = 0.26 - openAmount * 0.20;
    const leverOff = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [pedalRestTilt, 0, 0] });
    const pedalPlate = markNamedPart(makeMesh('pedal_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW * 0.82, 0.014 * S, L.pedalL * 0.84, 0.006 * S, 2, 2.5)), matChrome));
    pedalPlate.position.set(0, 0.006 * S, -L.pedalL * 0.40);
    const pedalGrip = makeMesh('pedal_grip_pad', makeRoundedBox(L.pedalW * 0.64, 0.006 * S, L.pedalL * 0.52, 0.003 * S, 1, 2.5), matPad);
    pedalGrip.position.set(0, 0.015 * S, -L.pedalL * 0.44);
    const pedalSpring = makeMesh('pedal_return_spring', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.036 * S, 8), matKnob);
    pedalSpring.position.set(0, L.pedalBaseH + 0.018 * S, L.pedalZ - L.pedalL * 0.24);
    animGroup.add(pedalSpring);
    leverOff.add(pedalPlate, pedalGrip);

    // Trigger cable routed cleanly from pedal to rear jack bay
    const cableGeo = makeTaperedTube([
        [0, 0.018 * S, L.pedalZ - L.pedalL * 0.44],
        [0.045 * S, 0.06 * S, 0.05 * S],
        [0.032 * S, 0.34 * S, -0.025 * S],
        [0.048 * S, L.knuckleY - 0.04 * S, -0.08 * S],
        [0.055 * S, L.knuckleY + 0.05 * S, -L.deckD * 0.46]
    ], 0.0055 * S, 16, 6);
    const triggerCable = makeMesh('pedal_trigger_cable', cableGeo, matRubberDark);
    animGroup.add(triggerCable);
    cableGeo.dispose();

    // ---- 3. Tilting Electronic Pad Drum Module (pad_tilt_pivot) ----
    const padTiltPivot = markNamedPart(mountPivotAtLocal('pad_tilt_pivot', animGroup, [0, L.knuckleY + 0.016 * S, 0], {
        role: 'tilt_joint', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-15, 25] }, defaultOpenRatio: openAmount
    }));
    const padTiltOff = makeOffsetGroup(padTiltPivot, 'pad_tilt_offset', { rot: [L.baseTiltRad + openAmount * L.extraTiltRad, 0, 0] });

    const mountFlange = makeMesh('deck_mount_flange', makeRoundedBox(0.14 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.5), matRubberDark);
    mountFlange.position.set(0, 0.012 * S, 0);
    padTiltOff.add(mountFlange);

    const chassisCenterY = 0.020 * S + L.deckH * 0.5;
    const chassisTopY = 0.020 * S + L.deckH;
    const chassisMesh = markNamedPart(makeMesh('pad_deck_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, 2.45)), matChassis));
    chassisMesh.position.set(0, chassisCenterY, 0);
    padTiltOff.add(chassisMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bumper = markNamedPart(makeMesh(`deck_bumper_${tag}`, makeRoundedBox(0.022 * S, L.deckH * 0.88, L.deckD * 0.90, 0.008 * S, 2, 2.5), matRubberDark));
        bumper.position.set(sgn * (L.deckW * 0.5 + 0.003 * S), chassisCenterY, 0);
        padTiltOff.add(bumper);
    }

    // Recessed pad well bezel on top surface
    const padZoneW = L.deckW - 0.044 * S;
    const padZoneD = L.deckD * 0.66;
    const padZoneZ = -L.deckD * 0.11;
    const padWell = markNamedPart(makeMesh('pad_well_bezel', makeRecessedPanel(padZoneW, 0.016 * S, padZoneD, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matRubberDark));
    padWell.position.set(0, chassisTopY + 0.004 * S, padZoneZ);
    padTiltOff.add(padWell);

    // 6 main square rubber pads (2x3) + 3 raised upper-rear shoulder trigger pads
    const padGap = 0.014 * S;
    const innerPadW = padZoneW - 0.036 * S;
    const singlePadW = (innerPadW - padGap * 2) / 3;
    const mainPadD = (padZoneD - 0.040 * S - padGap * 2) * 0.36;
    const shoulderPadD = (padZoneD - 0.040 * S - padGap * 2) * 0.28;

    const mainPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(singlePadW, 0.018 * S, mainPadD, 0.006 * S, 2, 2.35));
    const shoulderPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(singlePadW, 0.028 * S, shoulderPadD, 0.007 * S, 2, 2.30));

    const rowZShoulder = padZoneZ - padZoneD * 0.5 + 0.018 * S + shoulderPadD * 0.5;
    const rowZMid = rowZShoulder + shoulderPadD * 0.5 + padGap + mainPadD * 0.5;
    const rowZFront = rowZMid + mainPadD + padGap;

    for (let col = 0; col < 3; col++) {
        const px = (col - 1) * (singlePadW + padGap);
        const sPad = markNamedPart(makeMesh(`drum_pad_top_${col + 1}`, shoulderPadGeo, matPad));
        sPad.position.set(px, chassisTopY + 0.016 * S, rowZShoulder);
        sPad.rotation.x = 0.12;
        const mPad = markNamedPart(makeMesh(`drum_pad_mid_${col + 1}`, mainPadGeo, matPad));
        mPad.position.set(px, chassisTopY + 0.011 * S, rowZMid);
        const fPad = markNamedPart(makeMesh(`drum_pad_front_${col + 1}`, mainPadGeo, matPad));
        fPad.position.set(px, chassisTopY + 0.011 * S, rowZFront);
        padTiltOff.add(sPad, mPad, fPad);
    }
    mainPadGeo.dispose();
    shoulderPadGeo.dispose();

    // Localized glowing RGB LED divider strips between pad rows & columns
    const ledHGeo = makeRoundedBox(innerPadW * 0.96, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.6);
    for (const [idx, lz] of [rowZShoulder + shoulderPadD * 0.5 + padGap * 0.5, rowZMid + mainPadD * 0.5 + padGap * 0.5].entries()) {
        const ledBar = makeMesh(`pad_led_row_${idx + 1}`, ledHGeo, matGlow, false);
        ledBar.position.set(0, chassisTopY + 0.012 * S, lz);
        padTiltOff.add(ledBar);
    }
    ledHGeo.dispose();

    const ledVGeo = makeRoundedBox(0.006 * S, 0.005 * S, padZoneD * 0.84, 0.002 * S, 1, 2.6);
    for (const [idx, lx] of [-(singlePadW + padGap) * 0.5, (singlePadW + padGap) * 0.5].entries()) {
        const ledBar = makeMesh(`pad_led_col_${idx + 1}`, ledVGeo, matGlow, false);
        ledBar.position.set(lx, chassisTopY + 0.011 * S, padZoneZ);
        padTiltOff.add(ledBar);
    }
    ledVGeo.dispose();

    // ---- 4. Front Control Console (+Z Lower Deck: OLED Display, Knobs, Fader, Buttons) ----
    const consoleZ = L.deckD * 0.34;
    const oledW = Math.min(0.145 * S, L.deckW * 0.32);
    const oledD = 0.068 * S;
    const displayBezel = markNamedPart(makeMesh('console_oled_bezel', makeRoundedBox(oledW + 0.014 * S, 0.012 * S, oledD + 0.012 * S, 0.004 * S, 1, 2.6), matRubberDark));
    displayBezel.position.set(0, chassisTopY + 0.004 * S, consoleZ);
    padTiltOff.add(displayBezel);
    mountSurfaceDecal('console_oled_screen', displayBezel, matOled, [oledW, oledD], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: padTiltOff
    });

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob, 0], [L.rKnob * 0.94, 0.018 * S], [L.rKnob * 0.82, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const knobCapGeo = makeRoundedBox(L.rKnob * 0.32, 0.004 * S, L.rKnob * 0.85, 0.0015 * S, 1, 2.5);
    const knobXs = [-L.deckW * 0.30, -L.deckW * 0.21, L.deckW * 0.21, L.deckW * 0.30];
    for (let i = 0; i < knobXs.length; i++) {
        const kx = knobXs[i];
        const knob = makeMesh(`console_encoder_${i + 1}`, knobGeo, matKnob);
        knob.position.set(kx, chassisTopY, consoleZ - 0.012 * S);
        const cap = makeMesh(`console_encoder_cap_${i + 1}`, knobCapGeo, matChrome);
        cap.position.set(kx, chassisTopY + 0.022 * S, consoleZ - 0.012 * S);
        cap.rotation.y = (i - 1.5) * 0.6;
        padTiltOff.add(knob, cap);
    }
    knobGeo.dispose();
    knobCapGeo.dispose();

    // Volume fader slot & cap on left (+X) side of console
    const faderX = L.deckW * 0.40;
    const faderSlot = makeMesh('console_fader_track', makeRoundedBox(0.012 * S, 0.006 * S, 0.056 * S, 0.002 * S, 1, 2.5), matRubberDark);
    faderSlot.position.set(faderX, chassisTopY + 0.002 * S, consoleZ);
    const faderCap = makeMesh('console_fader_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.5)), matChrome);
    faderCap.position.set(faderX, chassisTopY + 0.010 * S, consoleZ - 0.008 * S);
    padTiltOff.add(faderSlot, faderCap);

    // 4 tactile illuminated transport/kit buttons along front-left (-X) console
    const btnGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    const btnXs = [-L.deckW * 0.40, -L.deckW * 0.33, -L.deckW * 0.26, -L.deckW * 0.19];
    for (let i = 0; i < btnXs.length; i++) {
        const btn = makeMesh(`console_btn_${i + 1}`, btnGeo, i === 0 ? matGlow : matKnob, i !== 0);
        btn.position.set(btnXs[i], chassisTopY + 0.004 * S, consoleZ + 0.024 * S);
        padTiltOff.add(btn);
    }
    btnGeo.dispose();

    // ---- 5. Rear I/O Audio Jack Bay & Louvers (-Z Face for Back 3/4 Polish) ----
    const rearBay = markNamedPart(makeMesh('rear_io_jack_bay', makeRecessedPanel(L.deckW * 0.68, L.deckH * 0.62, 0.018 * S, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }), matRubberDark));
    rearBay.position.set(0, chassisCenterY, -L.deckD * 0.5 - 0.003 * S);
    padTiltOff.add(rearBay);

    const jackGeo = makeLatheProfile([
        [0, 0], [L.rJack, 0], [L.rJack, 0.012 * S], [L.rJack * 0.55, 0.012 * S], [0, 0.006 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const jx = -L.deckW * 0.24 + i * 0.036 * S;
        const jack = makeMesh(`rear_trs_jack_${i + 1}`, jackGeo, matChrome);
        jack.rotation.x = -Math.PI * 0.5;
        jack.position.set(jx, chassisCenterY, -L.deckD * 0.5 - 0.002 * S);
        padTiltOff.add(jack);
    }
    for (let i = 0; i < 2; i++) {
        const mx = L.deckW * 0.08 + i * 0.042 * S;
        const midi = makeMesh(`rear_midi_port_${i + 1}`, jackGeo, matKnob);
        midi.rotation.x = -Math.PI * 0.5;
        midi.position.set(mx, chassisCenterY, -L.deckD * 0.5 - 0.002 * S);
        padTiltOff.add(midi);
    }
    jackGeo.dispose();

    const pwrSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.022 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
    pwrSwitch.position.set(L.deckW * 0.26, chassisCenterY, -L.deckD * 0.5 - 0.006 * S);
    padTiltOff.add(pwrSwitch);

    const louverGeo = makeRoundedBox(0.052 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const lv = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matRubberDark);
        lv.position.set(-L.deckW * 0.41, chassisCenterY + (i - 1) * 0.012 * S, -L.deckD * 0.5 - 0.003 * S);
        padTiltOff.add(lv);
    }
    louverGeo.dispose();

    // ---- 6. Optional Side Drumstick Quiver & Turned Hickory Drumsticks ----
    if (L.hasStickHolder) {
        const clampY = L.knuckleY - 0.14 * S;
        const quiverX = L.deckW * 0.44 + 0.045 * S;
        const clampMesh = makeMesh('stick_holder_clamp', makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.5), matKnob);
        clampMesh.position.set(0, clampY, 0);
        animGroup.add(clampMesh);
        makeStrutBetween('stick_holder_arm', [0, clampY, 0], [quiverX, clampY + 0.01 * S, 0.02 * S], 0.008 * S, matChrome, { parent: animGroup, embed: 0.010 * S });

        const quiverGeo = makeLatheProfile([
            [0, 0], [L.rQuiver * 0.88, 0], [L.rQuiver, 0.16 * S], [L.rQuiver * 1.08, 0.175 * S],
            [L.rQuiver * 0.86, 0.175 * S], [L.rQuiver * 0.82, 0.02 * S], [0, 0.02 * S]
        ], 12);
        const quiver = markNamedPart(makeMesh('stick_holder_quiver', quiverGeo, matRubberDark));
        quiver.position.set(quiverX, clampY - 0.07 * S, 0.02 * S);
        quiver.rotation.set(0.08, 0, -0.10);
        animGroup.add(quiver);
        quiverGeo.dispose();

        const stickGeo = makeLatheProfile([
            [0, 0], [L.rStick, 0.006 * S], [L.rStick, 0.24 * S],
            [L.rStick * 0.52, 0.35 * S], [L.rStick * 0.85, 0.372 * S], [0, 0.386 * S]
        ], 10);
        for (const [idx, sx] of [-0.009 * S, 0.009 * S].entries()) {
            const stick = markNamedPart(makeMesh(`drumstick_${idx + 1}`, stickGeo, matWood));
            stick.position.set(quiverX + sx, clampY - 0.04 * S, 0.02 * S + (idx === 0 ? -0.005 * S : 0.006 * S));
            stick.rotation.set(0.10 + (rand() - 0.5) * 0.06, 0, -0.12 + (idx === 0 ? -0.04 : 0.05));
            animGroup.add(stick);
        }
        stickGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', padTiltOff, [0, L.deckTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', padTiltOff, [0, L.deckTopLocalY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', padTiltOff, [-L.deckW * 0.34, L.deckTopLocalY, L.deckD * 0.34], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(padTiltOff, { name: 'col_pad_head', type: 'box', parentNode: padTiltOff, layer: 'prop' });
    addAutoCollider([colLow, colUp, lowerCollar], { name: 'col_stand_column', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leverOff, { name: 'col_foot_pedal', type: 'box', parentNode: leverOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}