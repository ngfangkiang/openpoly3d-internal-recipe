// Asset: studio_audio_interface_box | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Desktop USB-C / XLR Studio Audio Interface Box with Knurled Preamp Dials, Combo Jacks & Optional VU Meter Bridge

export const meta = {
    id: 'studio_audio_interface_box',
    name: 'Studio Audio Interface Box',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_interface', 'studio_hardware', 'rotary_control', 'surface_placement'],
    sceneTags: ['audio', 'interface', 'studio', 'creator', 'music', 'podcast', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scarlett_crimson', options: ['scarlett_crimson', 'volt_walnut', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.46, step: 0.04 },
        channelCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 4, step: 2 },
        hasMeterBridge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson 2i2 Studio Box', values: { colorway: 'scarlett_crimson', accentColor: '', widthSpan: 0.38, channelCount: 2, hasMeterBridge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Obsidian 2-Ch', values: { colorway: 'obsidian_pro', accentColor: '', widthSpan: 0.30, channelCount: 2, hasMeterBridge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Walnut 4i4 Pro Console', values: { colorway: 'volt_walnut', accentColor: '', widthSpan: 0.46, channelCount: 4, hasMeterBridge: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Recording', values: { colorway: 'scarlett_crimson', accentColor: '#00E5FF', widthSpan: 0.42, channelCount: 4, hasMeterBridge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slim Walnut Preamp', values: { colorway: 'volt_walnut', accentColor: '#FF9E2C', widthSpan: 0.34, channelCount: 2, hasMeterBridge: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_condenser_mic_arm', 'studio_monitor_speaker', 'podcast_stream_deck', 'creator_acoustic_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scarlett_crimson', 'volt_walnut', 'obsidian_pro'], 'scarlett_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.30, 0.46, 0.38);
    const channelCount = clamp(Math.round(Number(options.channelCount || 2) / 2) * 2, 2, 4, 2);
    const hasMeterBridge = options.hasMeterBridge !== undefined ? Boolean(options.hasMeterBridge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, channelCount, hasMeterBridge, nightMode, scale: S });

    const PALETTES = {
        scarlett_crimson: { body: '#B82936', cheek: '#262A32', face: '#1E222A', metal: '#C6D0DC', brass: '#D4A24C', rubber: '#23272E', glow: '#3FB950', meter: '#00E5FF' },
        volt_walnut: { body: '#C4CCD4', cheek: '#7D4F2D', face: '#232830', metal: '#B4BEC8', brass: '#D8A64A', rubber: '#24272C', glow: '#FF9E2C', meter: '#FF9E2C' },
        obsidian_pro: { body: '#2C323C', cheek: '#1F242C', face: '#181C22', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#1C2026', glow: '#00E5FF', meter: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.scarlett_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const meterHex = resolveHex(accentColor, pal.meter);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const boxW = Math.max(widthSpan, channelCount === 4 ? 0.40 : 0.30) * S;
    const L = strictLayout({
        S,
        boxW,
        boxH: 0.112 * S,
        boxD: 0.228 * S,
        footH: 0.014 * S,
        cheekThick: 0.016 * S,
        faceDepth: 0.018 * S,
        rFoot: 0.019 * S,
        rXlr: (channelCount === 4 ? 0.0175 : 0.021) * S,
        rGainKnob: (channelCount === 4 ? 0.0125 : 0.0145) * S,
        rMonKnob: 0.023 * S,
        rPhoneKnob: 0.0115 * S,
        rJack: 0.0085 * S,
        rScrew: 0.0042 * S,
        bridgeW: boxW * 0.56,
        bridgeH: 0.056 * S,
        bridgeD: 0.072 * S,
        channelCount,
        hasMeterBridge
    });

    const chassisCenterY = L.footH + L.boxH * 0.5;
    const chassisTopY = L.footH + L.boxH;
    const frontFaceZ = L.boxD * 0.5;
    const rearFaceZ = -L.boxD * 0.5;

    const matBody = makeMat('mat_interface_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCheek = makeMat('mat_interface_cheek', colorway === 'volt_walnut' ? 'wood_natural' : 'secondary_trim', {
        color: pal.cheek, roughness: colorway === 'volt_walnut' ? 0.74 : 0.62, metalness: 0.04,
        microKind: colorway === 'volt_walnut' ? 'wood' : 'rubber'
    });
    const matFace = makeMat('mat_interface_face', 'secondary_trim', {
        color: pal.face, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_interface_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_interface_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_interface_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_interface_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
    });
    const matGlow = makeMat('mat_interface_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPhantomLed = makeMat('mat_interface_phantom_led', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scarlett_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_interface_body) matByName.mat_interface_body.color.set(p.body);
        if (matByName.mat_interface_cheek) matByName.mat_interface_cheek.color.set(p.cheek);
        if (matByName.mat_interface_face) matByName.mat_interface_face.color.set(p.face);
        if (matByName.mat_interface_metal) matByName.mat_interface_metal.color.set(p.metal);
        if (matByName.mat_interface_glow) {
            matByName.mat_interface_glow.color.set(g);
            setDayEmissive(matByName.mat_interface_glow, g, 0.35);
            setNightEmissive(matByName.mat_interface_glow, g, 1.55);
        }
        if (matByName.mat_interface_phantom_led) {
            setDayEmissive(matByName.mat_interface_phantom_led, '#FF3B4E', 0.28);
            setNightEmissive(matByName.mat_interface_phantom_led, '#FF3B4E', 1.45);
        }
    });

    const chassis = markNamedPart(makeMesh(
        'audio_chassis_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.015 * S, 3, roleProfile.smoothness)),
        matBody
    ));
    chassis.position.set(0, chassisCenterY, 0);
    animGroup.add(chassis);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.005 * S],
        [L.rFoot * 0.94, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.boxW * 0.40), 0, sz * (L.boxD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.boxH * 0.92, L.boxD * 0.96, 0.007 * S, 2, 2.5));
    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.006 * S, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`side_cheek_${tag}`, cheekGeo, matCheek));
        cheek.position.set(sx * (L.boxW * 0.5 + L.cheekThick * 0.35), chassisCenterY, 0);
        animGroup.add(cheek);
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const screw = makeMesh(`cheek_bolt_${tag}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matBrass);
                screw.rotation.z = Math.PI * 0.5;
                screw.position.set(
                    sx * (L.boxW * 0.5 + L.cheekThick * 0.84),
                    chassisCenterY + sy * (L.boxH * 0.30),
                    sz * (L.boxD * 0.34)
                );
                animGroup.add(screw);
            }
        }
    }
    cheekGeo.dispose();
    screwGeo.dispose();

    const frontPanelW = L.boxW - 0.028 * S;
    const frontPanelH = L.boxH - 0.020 * S;
    const frontPanel = markNamedPart(makeMesh(
        'front_control_panel',
        makeRecessedPanel(frontPanelW, frontPanelH, L.faceDepth, 0.008 * S, 0.008 * S, 0.003 * S),
        matFace
    ));
    frontPanel.position.set(0, chassisCenterY, frontFaceZ + 0.002 * S);
    animGroup.add(frontPanel);

    const frontSurfaceZ = frontFaceZ + L.faceDepth * 0.5 - 0.004 * S;

    const frontLabelStrip = makeMesh('front_label_plate', makeRoundedBox(frontPanelW * 0.94, 0.015 * S, 0.006 * S, 0.002 * S, 1, 2.6), matFace);
    frontLabelStrip.position.set(0, chassisCenterY + frontPanelH * 0.39, frontSurfaceZ + 0.001 * S);
    animGroup.add(frontLabelStrip);

    const matFrontDecal = makeCanvasDecal('mat_front_silkscreen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(`PRO-IF ${channelCount}x4`, 18, 44, w * 0.36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('24-BIT / 192kHz', w * 0.52, 42, w * 0.30);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('MONITOR  PHONES', w - 18, 42, w * 0.30);
    }, { width: 512, height: 64, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('front_silkscreen_decal', frontLabelStrip, matFrontDecal, [frontPanelW * 0.90, 0.012 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    const xlrRingGeo = makeLatheProfile([
        [0, 0], [L.rXlr, 0], [L.rXlr, 0.007 * S], [L.rXlr * 0.86, 0.010 * S],
        [L.rXlr * 0.64, 0.010 * S], [L.rXlr * 0.64, 0.004 * S], [0, 0.004 * S]
    ], 14);
    const xlrCoreGeo = new THREE.CylinderGeometry(L.rXlr * 0.58, L.rXlr * 0.58, 0.008 * S, 12);
    const xlrPinGeo = new THREE.CylinderGeometry(0.0018 * S, 0.0018 * S, 0.007 * S, 6);
    const xlrLatchGeo = makeRoundedBox(0.009 * S, 0.005 * S, 0.008 * S, 0.0015 * S, 1, 2.5);

    const gainKnobGeo = makeLatheProfile([
        [0, 0], [L.rGainKnob, 0], [L.rGainKnob * 0.96, 0.016 * S],
        [L.rGainKnob * 0.84, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const haloGeo = new THREE.TorusGeometry(L.rGainKnob * 1.12, 0.0022 * S, 8, 18);
    const pointerGeo = makeRoundedBox(0.0026 * S, L.rGainKnob * 0.72, 0.003 * S, 0.001 * S, 1, 2.5);

    const preampLeftX = -frontPanelW * 0.44;
    const preampRightX = frontPanelW * (channelCount === 4 ? 0.08 : -0.02);
    const xlrRowY = chassisCenterY - frontPanelH * 0.14;
    const gainRowY = chassisCenterY + frontPanelH * 0.16;

    for (let i = 0; i < channelCount; i++) {
        const t = channelCount > 1 ? i / (channelCount - 1) : 0.5;
        const cx = preampLeftX + t * (preampRightX - preampLeftX);
        const chTag = `ch${i + 1}`;

        const xlrRing = markNamedPart(makeMesh(`xlr_bezel_${chTag}`, xlrRingGeo, matMetal));
        xlrRing.rotation.x = Math.PI * 0.5;
        xlrRing.position.set(cx, xlrRowY, frontSurfaceZ);

        const xlrCore = makeMesh(`xlr_cavity_${chTag}`, xlrCoreGeo, matRubber);
        xlrCore.rotation.x = Math.PI * 0.5;
        xlrCore.position.set(cx, xlrRowY, frontSurfaceZ + 0.003 * S);

        const latch = makeMesh(`xlr_latch_${chTag}`, xlrLatchGeo, matMetal);
        latch.position.set(cx, xlrRowY + L.rXlr * 0.96, frontSurfaceZ + 0.005 * S);
        animGroup.add(xlrRing, xlrCore, latch);

        const pinOffsets = [[-0.0055 * S, 0.003 * S], [0.0055 * S, 0.003 * S], [0, -0.0055 * S]];
        for (let p = 0; p < pinOffsets.length; p++) {
            const pin = makeMesh(`xlr_pin_${chTag}_${p + 1}`, xlrPinGeo, matBrass);
            pin.rotation.x = Math.PI * 0.5;
            pin.position.set(cx + pinOffsets[p][0], xlrRowY + pinOffsets[p][1], frontSurfaceZ + 0.005 * S);
            animGroup.add(pin);
        }

        const gainKnob = markNamedPart(makeMesh(`gain_knob_${chTag}`, gainKnobGeo, matMetal));
        gainKnob.rotation.x = Math.PI * 0.5;
        gainKnob.position.set(cx, gainRowY, frontSurfaceZ);

        const gainPtr = makeMesh(`gain_ptr_${chTag}`, pointerGeo, matBody);
        gainPtr.position.set(cx, gainRowY + L.rGainKnob * 0.25, frontSurfaceZ + 0.020 * S);

        const gainHalo = makeMesh(`gain_halo_${chTag}`, haloGeo, matGlow, false);
        gainHalo.position.set(cx, gainRowY, frontSurfaceZ + 0.002 * S);
        animGroup.add(gainKnob, gainPtr, gainHalo);
    }
    xlrRingGeo.dispose(); xlrCoreGeo.dispose(); xlrPinGeo.dispose(); xlrLatchGeo.dispose();
    gainKnobGeo.dispose(); haloGeo.dispose(); pointerGeo.dispose();

    const midBtnX = frontPanelW * (channelCount === 4 ? 0.18 : 0.10);
    const btnGeo = makeRoundedBox(0.014 * S, 0.009 * S, 0.009 * S, 0.0025 * S, 1, 2.6);
    const ledDotGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
    const btnYList = [chassisCenterY + frontPanelH * 0.18, chassisCenterY, chassisCenterY - frontPanelH * 0.18];
    for (let b = 0; b < btnYList.length; b++) {
        const btn = makeMesh(`mode_button_${b + 1}`, btnGeo, matRubber);
        btn.position.set(midBtnX, btnYList[b], frontSurfaceZ + 0.003 * S);
        const led = makeMesh(`mode_led_${b + 1}`, ledDotGeo, b === 0 ? matPhantomLed : matGlow, false);
        led.position.set(midBtnX + 0.013 * S, btnYList[b], frontSurfaceZ + 0.0025 * S);
        animGroup.add(btn, led);
    }
    btnGeo.dispose(); ledDotGeo.dispose();

    const monDialX = frontPanelW * 0.29;
    const monDialY = chassisCenterY - frontPanelH * 0.02;
    const monDialPivot = markNamedPart(mountPivotAtLocal('monitor_dial_pivot', animGroup, [monDialX, monDialY, frontSurfaceZ], {
        role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-135, 135] }
    }));
    const monKnobGeo = makeLatheProfile([
        [0, 0], [L.rMonKnob, 0], [L.rMonKnob * 0.96, 0.022 * S],
        [L.rMonKnob * 0.86, 0.026 * S], [0, 0.026 * S]
    ], 18);
    const monKnobMesh = makeMesh('monitor_volume_knob', monKnobGeo, matMetal);
    monKnobMesh.rotation.x = Math.PI * 0.5;
    const monCapMesh = makeMesh('monitor_knob_cap', makeRoundedBox(0.004 * S, L.rMonKnob * 0.72, 0.004 * S, 0.0012 * S, 1, 2.5), matBody);
    monCapMesh.position.set(0, L.rMonKnob * 0.34, 0.025 * S);
    monDialPivot.add(monKnobMesh, monCapMesh);
    monKnobGeo.dispose();

    const monHaloGeo = new THREE.TorusGeometry(L.rMonKnob * 1.12, 0.0026 * S, 8, 22);
    const monHalo = makeMesh('monitor_dial_halo', monHaloGeo, matGlow, false);
    monHalo.position.set(monDialX, monDialY, frontSurfaceZ + 0.002 * S);
    animGroup.add(monHalo);
    monHaloGeo.dispose();

    const phoneX = frontPanelW * 0.42;
    const phoneKnobGeo = makeLatheProfile([
        [0, 0], [L.rPhoneKnob, 0], [L.rPhoneKnob * 0.92, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const phoneKnob = markNamedPart(makeMesh('headphone_level_knob', phoneKnobGeo, matMetal));
    phoneKnob.rotation.x = Math.PI * 0.5;
    phoneKnob.position.set(phoneX, gainRowY, frontSurfaceZ);

    const jackNutGeo = new THREE.CylinderGeometry(L.rJack, L.rJack, 0.008 * S, 6);
    const jackBoreGeo = new THREE.CylinderGeometry(L.rJack * 0.56, L.rJack * 0.56, 0.010 * S, 10);
    const phoneJackNut = markNamedPart(makeMesh('headphone_jack_nut', jackNutGeo, matBrass));
    phoneJackNut.rotation.x = Math.PI * 0.5;
    phoneJackNut.position.set(phoneX, xlrRowY, frontSurfaceZ + 0.002 * S);
    const phoneJackBore = makeMesh('headphone_jack_bore', jackBoreGeo, matRubber);
    phoneJackBore.rotation.x = Math.PI * 0.5;
    phoneJackBore.position.set(phoneX, xlrRowY, frontSurfaceZ + 0.003 * S);
    animGroup.add(phoneKnob, phoneJackNut, phoneJackBore);
    phoneKnobGeo.dispose();

    const ventGeo = makeRoundedBox(0.056 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let v = 0; v < 4; v++) {
            const vent = makeMesh(`top_vent_${sx > 0 ? 'l' : 'r'}_${v + 1}`, ventGeo, matFace);
            vent.position.set(sx * (L.boxW * 0.34), chassisTopY + 0.0005 * S, -0.045 * S + v * 0.016 * S);
            animGroup.add(vent);
        }
    }
    ventGeo.dispose();

    const topBadge = makeMesh('top_brand_badge', makeRoundedBox(0.105 * S, 0.004 * S, 0.028 * S, 0.0015 * S, 1, 2.6), matFace);
    topBadge.position.set(0, chassisTopY + 0.001 * S, L.boxD * 0.28);
    animGroup.add(topBadge);

    if (hasMeterBridge) {
        const bridgeCollar = makeMesh('meter_bridge_collar', makeRoundedBox(L.bridgeW * 1.04, 0.012 * S, L.bridgeD * 1.04, 0.005 * S, 2, 2.5), matFace);
        bridgeCollar.position.set(0, chassisTopY + 0.002 * S, -L.boxD * 0.14);
        animGroup.add(bridgeCollar);

        const bridgeHousing = markNamedPart(makeMesh(
            'meter_bridge_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.010 * S, 2, 2.5)),
            matBody
        ));
        bridgeHousing.rotation.x = -0.26;
        bridgeHousing.position.set(0, chassisTopY + L.bridgeH * 0.42, -L.boxD * 0.14);
        animGroup.add(bridgeHousing);

        const matMeterDecal = makeCanvasDecal('mat_vu_meter_oled', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B1018';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#2A3544';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#DCE6F2';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('L', 24, 62, 30);
            ctx2d.fillText('R', 24, 122, 30);
            for (let row = 0; row < 2; row++) {
                const ry = row === 0 ? 38 : 98;
                const activeSegs = row === 0 ? 11 : 10;
                for (let s = 0; s < 14; s++) {
                    const segCol = s >= 12 ? '#FF3B4E' : (s >= 9 ? '#FF9E2C' : '#3FB950');
                    ctx2d.fillStyle = s < activeSegs ? segCol : '#1B2430';
                    ctx2d.fillRect(58 + s * 30, ry, 23, 30);
                }
            }
            ctx2d.fillStyle = meterHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('INPUT SYNC: 192kHz', 26, 178, w * 0.60);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.textAlign = 'right';
            ctx2d.fillText('48V ON', w - 26, 178, w * 0.30);
            ctx2d.strokeStyle = meterHex;
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            for (let x = 26; x <= w - 26; x += 12) {
                const wy = 216 + Math.sin(x * 0.065) * 16 * Math.cos(x * 0.018);
                if (x === 26) ctx2d.moveTo(x, wy);
                else ctx2d.lineTo(x, wy);
            }
            ctx2d.stroke();
        }, {
            width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.04,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
            nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
        });

        mountSurfaceDecal('meter_bridge_oled_face', bridgeHousing, matMeterDecal, [L.bridgeW * 0.86, L.bridgeH * 0.72], {
            face: '+z', surfaceOffset: 0.003 * S, parent: bridgeHousing
        });

        const meterLens = makeMesh('meter_bridge_glass', makeRoundedBox(L.bridgeW * 0.88, L.bridgeH * 0.74, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
        meterLens.position.set(0, 0, L.bridgeD * 0.5 + 0.0045 * S);
        bridgeHousing.add(meterLens);
    }

    const rearPanel = markNamedPart(makeMesh(
        'rear_io_panel',
        makeRecessedPanel(frontPanelW, frontPanelH, L.faceDepth, 0.008 * S, 0.008 * S, 0.003 * S),
        matFace
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, chassisCenterY, rearFaceZ - 0.002 * S);
    animGroup.add(rearPanel);

    const rearSurfaceZ = rearFaceZ - L.faceDepth * 0.5 + 0.004 * S;

    const lineOutCount = channelCount === 4 ? 4 : 2;
    for (let o = 0; o < lineOutCount; o++) {
        const ox = -frontPanelW * 0.38 + o * 0.036 * S;
        const outNut = makeMesh(`rear_line_out_nut_${o + 1}`, jackNutGeo, matBrass);
        outNut.rotation.x = Math.PI * 0.5;
        outNut.position.set(ox, chassisCenterY - 0.008 * S, rearSurfaceZ - 0.002 * S);
        const outBore = makeMesh(`rear_line_out_bore_${o + 1}`, jackBoreGeo, matRubber);
        outBore.rotation.x = Math.PI * 0.5;
        outBore.position.set(ox, chassisCenterY - 0.008 * S, rearSurfaceZ - 0.003 * S);
        animGroup.add(outNut, outBore);
    }
    jackNutGeo.dispose(); jackBoreGeo.dispose();

    const midiRingGeo = new THREE.CylinderGeometry(0.0115 * S, 0.0115 * S, 0.007 * S, 12);
    const midiCoreGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.009 * S, 10);
    for (let m = 0; m < 2; m++) {
        const mx = frontPanelW * 0.04 + m * 0.034 * S;
        const mRing = makeMesh(`rear_midi_ring_${m === 0 ? 'in' : 'out'}`, midiRingGeo, matMetal);
        mRing.rotation.x = Math.PI * 0.5;
        mRing.position.set(mx, chassisCenterY - 0.008 * S, rearSurfaceZ - 0.002 * S);
        const mCore = makeMesh(`rear_midi_core_${m === 0 ? 'in' : 'out'}`, midiCoreGeo, matRubber);
        mCore.rotation.x = Math.PI * 0.5;
        mCore.position.set(mx, chassisCenterY - 0.008 * S, rearSurfaceZ - 0.003 * S);
        animGroup.add(mRing, mCore);
    }
    midiRingGeo.dispose(); midiCoreGeo.dispose();

    const usbcHousing = markNamedPart(makeMesh('rear_usbc_port', makeRoundedBox(0.022 * S, 0.010 * S, 0.008 * S, 0.004 * S, 2, 2.5), matMetal));
    usbcHousing.position.set(frontPanelW * 0.25, chassisCenterY - 0.008 * S, rearSurfaceZ - 0.002 * S);
    const usbcSlot = makeMesh('rear_usbc_slot', makeRoundedBox(0.016 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.5), matRubber);
    usbcSlot.position.set(frontPanelW * 0.25, chassisCenterY - 0.008 * S, rearSurfaceZ - 0.003 * S);

    const powerSwitch = markNamedPart(makeMesh('rear_power_rocker', makeRoundedBox(0.020 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBody));
    powerSwitch.position.set(frontPanelW * 0.39, chassisCenterY - 0.008 * S, rearSurfaceZ - 0.004 * S);
    animGroup.add(usbcHousing, usbcSlot, powerSwitch);

    const rearLabelPlate = makeMesh('rear_io_label_plate', makeRoundedBox(frontPanelW * 0.92, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.6), matFace);
    rearLabelPlate.position.set(0, chassisCenterY + frontPanelH * 0.34, rearSurfaceZ - 0.001 * S);
    animGroup.add(rearLabelPlate);

    const matRearDecal = makeCanvasDecal('mat_rear_io_legend', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LINE OUT L/R', 20, 40, w * 0.34);
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MIDI IN/OUT', w * 0.54, 40, w * 0.26);
        ctx2d.textAlign = 'right';
        ctx2d.fillText('USB-C   POWER', w - 20, 40, w * 0.30);
    }, { width: 512, height: 64, roughness: 0.45, metalness: 0.08 });
    mountSurfaceDecal('rear_io_legend_decal', rearLabelPlate, matRearDecal, [frontPanelW * 0.88, 0.013 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    addSocket('top_stack', animGroup, [0, chassisTopY + (hasMeterBridge ? L.bridgeH : 0), 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_audio_interface_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}