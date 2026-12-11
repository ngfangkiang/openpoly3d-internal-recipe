// Asset: overdrive_pedal | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Classic stepped die-cast guitar overdrive stompbox with hinged battery/switch treadle,
// 2-4 rotary potentiometers, 1/4" audio & 9V DC jacks, silkscreen control faceplate, and stage LED.

export const meta = {
    id: 'overdrive_pedal',
    name: 'Overdrive Pedal',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foot_stomp_treadle', 'rotary_control_knobs', 'audio_io_jacks', 'stage_status_led'],
    sceneTags: ['overdrive', 'pedal', 'stompbox', 'guitar', 'music_stage', 'audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_screamer', options: ['vintage_screamer', 'super_amber', 'boutique_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        knobCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGuardRails: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Vintage Screamer', values: { colorway: 'vintage_screamer', accentColor: '', widthSpan: 0.30, knobCount: 3, hasGuardRails: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Mini Amber Stomp', values: { colorway: 'super_amber', accentColor: '', widthSpan: 0.24, knobCount: 2, hasGuardRails: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Boutique 4-Knob Open', values: { colorway: 'boutique_crimson', accentColor: '', widthSpan: 0.38, knobCount: 4, hasGuardRails: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Stage High-Gain Glow', values: { colorway: 'vintage_screamer', accentColor: '#FF3B6B', widthSpan: 0.32, knobCount: 3, hasGuardRails: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Clean Amber Quad', values: { colorway: 'super_amber', accentColor: '#00E5FF', widthSpan: 0.34, knobCount: 4, hasGuardRails: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['tube_guitar_amp', 'stage_pedalboard_case', 'studio_condenser_mic', 'electric_guitar_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_screamer', 'super_amber', 'boutique_crimson'], 'vintage_screamer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.24, 0.38, 0.30);
    const knobCount = clampInt(options.knobCount, 2, 4, 3);
    const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthSpan, knobCount, hasGuardRails, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_screamer: { body: '#2E8B57', trim: '#232830', metal: '#C6D0DA', knob: '#1E2229', pointer: '#FFF6E5', battery: '#C96A2B', led: '#FF3B4E', faceplateBg: '#1E242B', faceplateInk: '#E8F5EC' },
        super_amber: { body: '#E5A91A', trim: '#252A32', metal: '#CFD8E2', knob: '#1C2026', pointer: '#FFF6E5', battery: '#2F6FD6', led: '#FF4D3B', faceplateBg: '#23272E', faceplateInk: '#FFF2C6' },
        boutique_crimson: { body: '#B82E3D', trim: '#2A2528', metal: '#D4A24C', knob: '#F4ECDC', pointer: '#2A2528', battery: '#3B8C5A', led: '#00E5FF', faceplateBg: '#231D20', faceplateInk: '#F9EEDB' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_screamer;
    const ledHex = resolveHex(accentColor, pal.led);

    const chassisW = widthSpan;
    const chassisD = 0.44;
    const footH = 0.014;
    const basePlateH = 0.016;
    const lowerDeckH = 0.068;
    const upperDeckH = 0.112;
    const upperDeckD = 0.195;
    const lowerDeckD = chassisD - upperDeckD;
    const stepZ = -chassisD * 0.5 + upperDeckD;
    const treadleD = lowerDeckD - 0.022;
    const treadleW = chassisW - 0.032;
    const treadleH = 0.022;

    const L = strictLayout({
        chassisW, chassisD, footH, basePlateH,
        lowerDeckH, upperDeckH, upperDeckD, lowerDeckD,
        stepZ, treadleW, treadleD, treadleH,
        baseTopY: footH + basePlateH,
        lowerTopY: footH + basePlateH + lowerDeckH,
        upperTopY: footH + basePlateH + upperDeckH,
        hingeY: footH + basePlateH + lowerDeckH + 0.012,
        hingeZ: stepZ + 0.014,
        knobCount,
        hasGuardRails: hasGuardRails ? 1 : 0,
        rFoot: 0.022,
        rKnob: clamp(chassisW / (knobCount * 2.95), 0.024, 0.034, 0.030),
        rJack: 0.018,
        rLed: 0.013,
        rThumb: 0.016,
        rScrew: 0.0085
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const matBody = makeMat('mat_pedal_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.40,
        clearcoat: 0.28, clearcoatRoughness: 0.30, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_pedal_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matKnob = makeMat('mat_pedal_knob', 'secondary_trim', {
        color: pal.knob, roughness: 0.62, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matPointer = makeMat('mat_pedal_pointer', 'secondary_trim', {
        color: pal.pointer, roughness: 0.44, metalness: 0.04
    });
    const matMetal = makeMat('mat_pedal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_pedal_dark', 'metal_hardware', {
        color: '#2B313A', roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80
    });
    const matBattery = makeMat('mat_pedal_battery', 'cloth_accent', {
        color: pal.battery, roughness: 0.54, metalness: 0.16
    });
    const matGlass = makeMat('mat_pedal_glass', 'glass_clear', {
        color: '#EEF6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_pedal_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const knobLabels = knobCount === 2 ? ['DRIVE', 'LEVEL'] : (knobCount === 3 ? ['DRIVE', 'TONE', 'LEVEL'] : ['DRIVE', 'TONE', 'LEVEL', 'BOOST']);

    const matFaceplate = makeCanvasDecal('mat_pedal_faceplate', (ctx, w, h) => {
        ctx.fillStyle = pal.faceplateBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.faceplateInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = pal.faceplateInk;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OVERDRIVE OD-100', w * 0.5, 84, w - 76);

        ctx.font = 'bold 20px monospace';
        ctx.fillText('CHECK', w * 0.5, 130, 140);

        const stepX = (w - 96) / knobCount;
        for (let i = 0; i < knobCount; i++) {
            const cx = 48 + stepX * (i + 0.5);
            const cy = 278;
            ctx.strokeStyle = pal.faceplateInk;
            ctx.lineWidth = 3;
            for (let t = 0; t <= 8; t++) {
                const ang = (-215 + t * 31.25) * (Math.PI / 180);
                const rIn = 46, rOut = (t % 4 === 0) ? 62 : 55;
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
                ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
                ctx.stroke();
            }
            ctx.fillStyle = pal.faceplateInk;
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText(knobLabels[i], cx, 386, stepX - 10);
        }

        ctx.fillStyle = pal.body;
        ctx.fillRect(42, h - 74, w - 84, 34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('ANALOG TUBE CIRCUIT · TRUE BYPASS', w * 0.5, h - 50, w - 100);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08, transparent: false });

    const matRearLabel = makeCanvasDecal('mat_pedal_rear_label', (ctx, w, h) => {
        ctx.fillStyle = '#1B2027';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C6D0DA';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('9V DC  (+)--(o--(-)', 28, 62, w - 56);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = '#A8B6C6';
        ctx.fillText('OPENPOLY3D AUDIO LAB · MODEL OD-100', 28, 114, w - 56);
        ctx.fillText('INPUT: 1M OHM  |  OUTPUT: 10K OHM', 28, 152, w - 56);
        ctx.fillStyle = '#E8EEF5';
        for (let b = 0; b < 26; b++) {
            const bw = (b % 3 === 0) ? 7 : 3;
            ctx.fillRect(28 + b * 14, 178, bw, 46);
        }
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_screamer;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_pedal_body) matByName.mat_pedal_body.color.set(p.body);
        if (matByName.mat_pedal_rubber) matByName.mat_pedal_rubber.color.set(p.trim);
        if (matByName.mat_pedal_metal) matByName.mat_pedal_metal.color.set(p.metal);
        if (matByName.mat_pedal_knob) matByName.mat_pedal_knob.color.set(p.knob);
        if (matByName.mat_pedal_pointer) matByName.mat_pedal_pointer.color.set(p.pointer);
        if (matByName.mat_pedal_battery) matByName.mat_pedal_battery.color.set(p.battery);
        if (matByName.mat_pedal_led) {
            matByName.mat_pedal_led.color.set(g);
            setDayEmissive(matByName.mat_pedal_led, g, 0.30);
            setNightEmissive(matByName.mat_pedal_led, g, 1.85);
        }
    });

    // 1. Rubber Corner Feet & Dark Steel Baseplate
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.88, L.footH + 0.008], [0, L.footH + 0.008]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`pedal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.chassisW * 0.5 - 0.036), 0, sz * (L.chassisD * 0.5 - 0.038));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basePlate = markNamedPart(makeMesh(
        'pedal_baseplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.012, L.basePlateH, L.chassisD - 0.012, 0.006, 2, 2.5)),
        matDarkMetal
    ));
    basePlate.position.set(0, L.footH + L.basePlateH * 0.5, 0);
    animGroup.add(basePlate);

    // 2. Stepped Die-Cast Stompbox Chassis (Rear Upper Control Deck + Hollow Front Battery/Switch Bay)
    const upperDeck = markNamedPart(makeMesh(
        'pedal_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.upperDeckH, L.upperDeckD, 0.014, 3, smoothVal, 0.96)),
        matBody
    ));
    upperDeck.position.set(0, L.baseTopY + L.upperDeckH * 0.5 - 0.004, -L.chassisD * 0.5 + L.upperDeckD * 0.5);
    animGroup.add(upperDeck);

    const faceplatePlinth = markNamedPart(makeMesh(
        'pedal_faceplate_plinth',
        makeRoundedBox(L.chassisW - 0.036, 0.012, L.upperDeckD - 0.032, 0.005, 2, 2.5),
        matDarkMetal
    ));
    faceplatePlinth.position.set(0, L.upperTopY - 0.001, -L.chassisD * 0.5 + L.upperDeckD * 0.5);
    animGroup.add(faceplatePlinth);

    mountSurfaceDecal(
        'decal_faceplate',
        faceplatePlinth,
        matFaceplate,
        [L.chassisW - 0.048, L.upperDeckD - 0.044],
        { face: '+y', surfaceOffset: 0.0045 }
    );

    // Hollow lower deck cavity (reveals 9V battery & microswitch when treadle opens)
    const lowerBay = markNamedPart(makeMesh(
        'pedal_lower_bay',
        makeRecessedPanel(L.chassisW, L.lowerDeckH, L.lowerDeckD + 0.012, 0.022, L.lowerDeckH * 0.72, 0.008, { upAxis: '+y' }),
        matBody
    ));
    lowerBay.position.set(0, L.baseTopY + L.lowerDeckH * 0.5 - 0.004, L.stepZ + L.lowerDeckD * 0.5 - 0.006);
    animGroup.add(lowerBay);

    // Interior cavity guts: 9V battery + snap terminals + momentary microswitch plunger
    const bayFloorY = L.baseTopY + L.lowerDeckH * 0.24;
    const battery = markNamedPart(makeMesh(
        'pedal_9v_battery',
        makeRoundedBox(0.068, 0.036, 0.098, 0.006, 2, 2.5),
        matBattery
    ));
    battery.position.set(-L.chassisW * 0.16, bayFloorY + 0.018, L.stepZ + L.lowerDeckD * 0.56);
    const batteryCap = makeMesh('pedal_9v_cap', makeRoundedBox(0.068, 0.036, 0.024, 0.005, 1, 2.6), matDarkMetal);
    batteryCap.position.set(-L.chassisW * 0.16, bayFloorY + 0.018, L.stepZ + L.lowerDeckD * 0.56 - 0.046);
    animGroup.add(battery, batteryCap);

    const switchBase = makeMesh('pedal_microswitch_base', makeRoundedBox(0.042, 0.022, 0.042, 0.005, 1, 2.6), matDarkMetal);
    switchBase.position.set(L.chassisW * 0.16, bayFloorY + 0.011, L.stepZ + L.lowerDeckD * 0.34);
    const plungerGeo = makeLatheProfile([[0, 0], [0.013, 0], [0.013, 0.016], [0.009, 0.018], [0.009, 0.032], [0, 0.032]], 10);
    const switchPlunger = markNamedPart(makeMesh('pedal_microswitch_plunger', plungerGeo, matMetal));
    switchPlunger.position.set(L.chassisW * 0.16, bayFloorY + 0.018, L.stepZ + L.lowerDeckD * 0.34);
    animGroup.add(switchBase, switchPlunger);
    plungerGeo.dispose();

    // 3. Articulated Hinged Foot Treadle (lid_pivot at mid-chassis rear hinge Z <= baseCenter.z)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

    const treadlePlate = markNamedPart(makeMesh(
        'pedal_treadle_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.treadleW, L.treadleH, L.treadleD, 0.008, 2, smoothVal)),
        matBody
    ));
    treadlePlate.position.set(0, 0, L.treadleD * 0.5 - 0.006);
    lidOff.add(treadlePlate);

    const stompPad = markNamedPart(makeMesh(
        'pedal_stomp_pad',
        makeRoundedBox(L.treadleW - 0.022, 0.012, L.treadleD - 0.044, 0.005, 2, 2.5),
        matRubber
    ));
    stompPad.position.set(0, L.treadleH * 0.5 + 0.005, L.treadleD * 0.5 - 0.008);
    lidOff.add(stompPad);

    for (let r = 0; r < 5; r++) {
        const ribZ = L.treadleD * 0.22 + r * (L.treadleD * 0.135);
        const rib = makeMesh(`pedal_stomp_rib_${r + 1}`, makeRoundedBox(L.treadleW - 0.042, 0.006, 0.010, 0.003, 1, 2.6), matDarkMetal);
        rib.position.set(0, L.treadleH * 0.5 + 0.013, ribZ);
        lidOff.add(rib);
    }

    // Iconic front knurled thumbscrew on the treadle nose
    const thumbGeo = makeLatheProfile([[0, 0], [0.007, 0], [0.007, 0.012], [L.rThumb, 0.014], [L.rThumb, 0.028], [L.rThumb * 0.85, 0.032], [0, 0.032]], 12);
    const thumbScrew = markNamedPart(makeMesh('pedal_front_thumbscrew', thumbGeo, matMetal));
    thumbScrew.position.set(0, L.treadleH * 0.5 - 0.004, L.treadleD - 0.018);
    thumbScrew.rotation.x = 0.28;
    lidOff.add(thumbScrew);
    thumbGeo.dispose();

    // Hinge pin & twin knuckles along lid_pivot axis
    const hingePin = makeMesh('pedal_hinge_pin', makeLatheProfile([[0, -L.treadleW * 0.44], [0.007, -L.treadleW * 0.44], [0.007, L.treadleW * 0.44], [0, L.treadleW * 0.44]], 10), matMetal);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingePin);

    // 4. Rotary Potentiometer Knobs (knobCount: 2..4, each with own *_pivot + asymmetric dial setting)
    const knobAngles = [-0.85, 0.45, -0.35, 0.92];
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.08, 0.008],
        [L.rKnob * 0.96, 0.010], [L.rKnob * 0.88, 0.040], [L.rKnob * 0.78, 0.044], [0, 0.044]
    ], 14);
    const capGeo = makeLatheProfile([[0, 0], [L.rKnob * 0.72, 0], [L.rKnob * 0.68, 0.006], [0, 0.006]], 12);
    const knobZ = -L.chassisD * 0.5 + L.upperDeckD * 0.54;
    const knobSpan = L.chassisW - 0.092;

    for (let i = 0; i < L.knobCount; i++) {
        const kx = L.knobCount === 1 ? 0 : -knobSpan * 0.5 + (knobSpan * i) / (L.knobCount - 1);
        const kPivot = markNamedPart(mountPivotAtLocal(`knob_${i + 1}_pivot`, animGroup, [kx, L.upperTopY + 0.005, knobZ], {
            role: 'rotary_knob', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-135, 135] }
        }));
        const kOff = makeOffsetGroup(kPivot, `knob_${i + 1}_offset`, { rot: [0, knobAngles[i % knobAngles.length], 0] });
        const barrel = makeMesh(`pedal_knob_barrel_${i + 1}`, knobGeo, matKnob);
        const topCap = makeMesh(`pedal_knob_cap_${i + 1}`, capGeo, matMetal);
        topCap.position.set(0, 0.043, 0);
        const ptr = makeMesh(`pedal_knob_pointer_${i + 1}`, makeRoundedBox(0.006, 0.010, L.rKnob * 0.62, 0.002, 1, 2.6), matPointer);
        ptr.position.set(0, 0.044, -L.rKnob * 0.28);
        kOff.add(barrel, topCap, ptr);
    }
    knobGeo.dispose();
    capGeo.dispose();

    // 5. Status LED Jewel Dome & Asymmetric Clipping-Mode Mini Toggle Switch
    const ledZ = -L.chassisD * 0.5 + L.upperDeckD * 0.21;
    const ledBezel = markNamedPart(makeMesh(
        'pedal_led_bezel',
        makeLatheProfile([[0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.35, 0.009], [L.rLed * 1.05, 0.012], [0, 0.012]], 12),
        matMetal
    ));
    ledBezel.position.set(0, L.upperTopY + 0.004, ledZ);
    const ledCore = markNamedPart(makeMesh('pedal_led_core', new THREE.SphereGeometry(L.rLed * 0.72, 10, 8), matLed, false));
    ledCore.position.set(0, L.upperTopY + 0.016, ledZ);
    const ledGlass = makeMesh('pedal_led_lens', new THREE.SphereGeometry(L.rLed * 1.04, 12, 8), matGlass, false);
    ledGlass.position.set(0, L.upperTopY + 0.016, ledZ);
    animGroup.add(ledBezel, ledCore, ledGlass);

    // Asymmetric mini clipping toggle switch on right-rear of upper deck
    const togX = -L.chassisW * 0.34, togZ = ledZ;
    const togNut = makeMesh('pedal_toggle_nut', makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.010], [0.008, 0.016], [0, 0.016]], 6), matMetal);
    togNut.position.set(togX, L.upperTopY + 0.004, togZ);
    animGroup.add(togNut);
    makeStrutBetween('pedal_toggle_bat', [togX, L.upperTopY + 0.014, togZ], [togX - 0.010, L.upperTopY + 0.044, togZ - 0.006], [0.004, 0.0055], matMetal, { parent: animGroup });

    // 6. Optional Protective Stage Guard Rails (hasGuardRails structure knob)
    if (hasGuardRails) {
        for (const sgn of [-1, 1]) {
            const rx = sgn * (L.chassisW * 0.5 - 0.016);
            const railPts = [
                [rx, L.upperTopY - 0.006, -L.chassisD * 0.5 + 0.022],
                [rx, L.upperTopY + 0.036, -L.chassisD * 0.5 + 0.030],
                [rx, L.upperTopY + 0.036, L.stepZ - 0.024],
                [rx, L.upperTopY - 0.006, L.stepZ - 0.016]
            ];
            const rail = markNamedPart(makeMesh(`pedal_guard_rail_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(railPts, 0.0075, 16, 8), matMetal));
            animGroup.add(rail);
        }
    }

    // 7. Side 1/4-Inch Audio Jacks (+X Output, -X Input)
    const jackGeo = makeLatheProfile([
        [0, 0], [L.rJack * 1.18, 0], [L.rJack * 1.18, 0.007],
        [L.rJack * 0.92, 0.008], [L.rJack * 0.92, 0.018], [L.rJack * 0.55, 0.018], [0, 0.018]
    ], 6);
    const jackBoreGeo = makeLatheProfile([[0, 0], [L.rJack * 0.48, 0], [L.rJack * 0.48, 0.006], [0, 0.006]], 10);
    const jackY = L.baseTopY + L.upperDeckH * 0.48;
    const jackZ = -L.chassisD * 0.5 + L.upperDeckD * 0.52;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'out_l' : 'in_r';
        const jack = markNamedPart(makeMesh(`pedal_jack_${tag}`, jackGeo, matMetal));
        jack.position.set(sgn * (L.chassisW * 0.5 - 0.004), jackY, jackZ);
        jack.rotation.z = -sgn * Math.PI * 0.5;
        const bore = makeMesh(`pedal_jack_bore_${tag}`, jackBoreGeo, matDarkMetal);
        bore.position.set(sgn * (L.chassisW * 0.5 + 0.013), jackY, jackZ);
        bore.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(jack, bore);
    }
    jackGeo.dispose();
    jackBoreGeo.dispose();

    // 8. Rear Panel Detail (9V DC Power Jack, Heat-Sink Recess, 4 Chassis Screws, Spec Label Decal)
    const rearZ = -L.chassisD * 0.5;
    const rearPanel = markNamedPart(makeMesh(
        'pedal_rear_panel',
        makeRoundedBox(L.chassisW - 0.044, L.upperDeckH - 0.028, 0.012, 0.004, 2, 2.5),
        matDarkMetal
    ));
    rearPanel.position.set(0, L.baseTopY + L.upperDeckH * 0.5 - 0.002, rearZ - 0.002);
    animGroup.add(rearPanel);

    mountSurfaceDecal(
        'decal_rear_spec',
        rearPanel,
        matRearLabel,
        [L.chassisW - 0.068, L.upperDeckH - 0.048],
        { face: '-z', surfaceOffset: 0.0045 }
    );

    const dcJack = markNamedPart(makeMesh(
        'pedal_dc_9v_jack',
        makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.014], [0.011, 0.014], [0, 0.014]], 10),
        matMetal
    ));
    dcJack.rotation.x = -Math.PI * 0.5;
    dcJack.position.set(L.chassisW * 0.30, L.baseTopY + L.upperDeckH * 0.72, rearZ - 0.004);
    const dcPin = makeMesh('pedal_dc_center_pin', makeLatheProfile([[0, 0], [0.0035, 0], [0.0035, 0.010], [0, 0.010]], 8), matDarkMetal);
    dcPin.rotation.x = -Math.PI * 0.5;
    dcPin.position.set(L.chassisW * 0.30, L.baseTopY + L.upperDeckH * 0.72, rearZ - 0.010);
    animGroup.add(dcJack, dcPin);

    const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.005], [L.rScrew * 0.7, 0.008], [0, 0.008]], 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const scr = makeMesh(`pedal_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            scr.rotation.x = -Math.PI * 0.5;
            scr.position.set(sx * (L.chassisW * 0.5 - 0.022), L.baseTopY + L.upperDeckH * 0.5 + sy * (L.upperDeckH * 0.34), rearZ - 0.004);
            animGroup.add(scr);
        }
    }
    screwGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('top_stack', lidOff, [0, L.treadleH * 0.5 + 0.016, L.treadleD * 0.5 - 0.008], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.chassisW * 0.5 - 0.018, jackY, jackZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.chassisW * 0.5 + 0.018, jackY, jackZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('slot_3', animGroup, [L.chassisW * 0.30, L.baseTopY + L.upperDeckH * 0.72, rearZ - 0.018], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([basePlate, upperDeck, lowerBay], { name: 'col_pedal_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([treadlePlate, stompPad], { name: 'col_pedal_treadle', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}