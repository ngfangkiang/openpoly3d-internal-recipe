// Asset: usb_audio_interface | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial USB-C desktop audio interface with 2ch/4ch preamps, OLED VU meter, and acoustic riser plinth.
// Rig: handheld_showcase (core_pivot master monitor dial + label_anchor socket).

export const meta = {
    id: 'usb_audio_interface',
    name: 'Studio USB Audio Interface',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_hardware', 'rotary_dials'],
    sceneTags: ['audio', 'usb', 'interface', 'studio', 'product', 'hardware', 'ecommerce'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_studio', options: ['crimson_studio', 'obsidian_pro', 'silver_master'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisWidth: { type: 'number', group: 'proportion', default: 1.05, min: 0.88, max: 1.24, step: 0.06 },
        channelCount: { type: 'select', group: 'structure', default: '2ch', options: ['2ch', '4ch'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson 2-Ch Studio', values: { colorway: 'crimson_studio', accentColor: '', chassisWidth: 1.05, channelCount: '2ch', hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Desktop', values: { colorway: 'silver_master', accentColor: '', chassisWidth: 0.88, channelCount: '2ch', hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian 4-Ch Mastering', values: { colorway: 'obsidian_pro', accentColor: '', chassisWidth: 1.24, channelCount: '4ch', hasDisplayStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late-Night Mix Session', values: { colorway: 'crimson_studio', accentColor: '#00E5FF', chassisWidth: 1.11, channelCount: '4ch', hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver 4-Ch Flat Desk', values: { colorway: 'silver_master', accentColor: '#FF9E2C', chassisWidth: 1.18, channelCount: '4ch', hasDisplayStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_condenser_mic', 'studio_monitor_speaker', 'closed_back_headphones', 'midi_pad_controller'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_studio', 'obsidian_pro', 'silver_master'], 'crimson_studio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisWidth = clamp(options.chassisWidth, 0.88, 1.24, 1.05);
    const channelCount = pick(options.channelCount, ['2ch', '4ch'], '2ch');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const numCh = channelCount === '4ch' ? 4 : 2;

    setAppliedOptions({ colorway, accentColor, chassisWidth, channelCount, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        crimson_studio: { body: '#A82634', face: '#1C2026', knob: '#D4DCE4', plinth: '#23272F', glow: '#3FB950', amber: '#FF9E2C' },
        obsidian_pro: { body: '#262B34', face: '#14171D', knob: '#C4CCD6', plinth: '#1B1E24', glow: '#00E5FF', amber: '#FF7B29' },
        silver_master: { body: '#CFD7E0', face: '#232830', knob: '#3A424E', plinth: '#2A2F38', glow: '#2F81F7', amber: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_studio;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const standH = hasDisplayStand ? 0.14 * S : 0.0;
    const standGapH = hasDisplayStand ? 0.065 * S : 0.032 * S;
    const bodyW = chassisWidth * S;
    const bodyH = 0.25 * S;
    const bodyD = 0.56 * S;
    const bodyY = standH + standGapH + bodyH * 0.5;
    const topY = bodyY + bodyH * 0.5;

    const L = strictLayout({
        S, numCh, standH, standGapH,
        plinthW: bodyW * 0.94, plinthH: 0.115 * S, plinthD: bodyD * 0.92,
        bodyW, bodyH, bodyD, bodyY, topY,
        faceW: bodyW * 0.91, faceH: bodyH * 0.80, faceD: 0.044 * S, faceRecess: 0.016 * S,
        rearW: bodyW * 0.89, rearH: bodyH * 0.74, rearD: 0.040 * S, rearRecess: 0.014 * S,
        meterW: bodyW * 0.50, meterH: 0.032 * S, meterD: bodyD * 0.34, meterRecess: 0.010 * S,
        rFoot: 0.042 * S, rJack: 0.046 * S, rGainKnob: 0.032 * S, rMasterDial: 0.066 * S, rTrs: 0.024 * S
    });

    const matBody = makeMat('mat_interface_chassis', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.34, hdrMetalness: 0.80, hdrClearcoat: 0.45
    });
    const matFace = makeMat('mat_interface_faceplate', 'secondary_trim', {
        color: pal.face, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines'
    });
    const matKnob = makeMat('mat_interface_knob', 'metal_hardware', {
        color: pal.knob, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matDarkMetal = makeMat('mat_interface_dark_metal', 'metal_hardware', {
        color: '#2E343E', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_interface_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_interface_rubber', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_interface_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_interface_led_main', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_interface_led_amber', 'emissive_core', {
        color: pal.amber, roughness: 0.14, metalness: 0.06,
        emissive: pal.amber, emissiveIntensity: nightMode ? 1.40 : 0.32,
        dayEmissive: pal.amber, dayEmissiveIntensity: 0.32, nightEmissive: pal.amber, nightEmissiveIntensity: 1.40
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_studio;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_interface_chassis) matByName.mat_interface_chassis.color.set(p.body);
        if (matByName.mat_interface_faceplate) matByName.mat_interface_faceplate.color.set(p.face);
        if (matByName.mat_interface_knob) matByName.mat_interface_knob.color.set(p.knob);
        if (matByName.mat_interface_rubber) matByName.mat_interface_rubber.color.set(p.plinth);
        if (matByName.mat_interface_led_main) {
            matByName.mat_interface_led_main.color.set(g);
            setDayEmissive(matByName.mat_interface_led_main, g, 0.42);
            setNightEmissive(matByName.mat_interface_led_main, g, 1.55);
        }
        if (matByName.mat_interface_led_amber) {
            matByName.mat_interface_led_amber.color.set(p.amber);
            setDayEmissive(matByName.mat_interface_led_amber, p.amber, 0.32);
            setNightEmissive(matByName.mat_interface_led_amber, p.amber, 1.40);
        }
    });

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.010 * S],
        [L.rFoot * 0.86, 0.036 * S], [0, 0.036 * S]
    ], 14);

    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('interface_acoustic_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matRubber));
        plinth.position.set(0, 0.024 * S + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const trimBand = makeMesh('plinth_metal_trim', makeRoundedBox(L.plinthW + 0.014 * S, 0.022 * S, L.plinthD + 0.014 * S, 0.010 * S, 2, 2.5), matDarkMetal);
        trimBand.position.set(0, 0.024 * S + L.plinthH * 0.72, 0);
        animGroup.add(trimBand);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
            const riser = makeMesh(`plinth_cradle_riser_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.085 * S, L.standGapH + 0.048 * S, L.bodyD * 0.62, 0.016 * S, 2, 2.5), matDarkMetal);
            riser.position.set(sx * (L.bodyW * 0.32), L.standH + L.standGapH * 0.5, -0.02 * S);
            animGroup.add(riser);
        }

        const plaqueHousing = markNamedPart(makeMesh('plinth_spec_plaque_bezel', makeRoundedBox(0.38 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matKnob));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_interface_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10141B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F0F6FC';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText(`STUDIO USB-C ${numCh}x${numCh}`, 32, 62, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('192kHz / 24-BIT PREAMP', 32, 104, w - 64);
        }, { width: 512, height: 140, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('plinth_spec_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    } else {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`chassis_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.bodyW * 0.39), 0, sz * (L.bodyD * 0.36));
                animGroup.add(foot);
            }
        }
    }
    footGeo.dispose();

    const chassis = markNamedPart(makeMesh('interface_unibody_chassis', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, 3, 2.55), matBody));
    chassis.position.set(0, L.bodyY, 0);
    animGroup.add(chassis);

    const frontFaceZ = L.bodyD * 0.5 + 0.002 * S;
    const frontRecessFloorZ = frontFaceZ + L.faceD * 0.5 - L.faceRecess;
    const frontPanel = markNamedPart(makeMesh('interface_front_faceplate', makeRecessedPanel(L.faceW, L.faceH, L.faceD, 0.022 * S, L.faceRecess, 0.006 * S, { upAxis: '+z' }), matFace));
    frontPanel.position.set(0, L.bodyY, frontFaceZ);
    animGroup.add(frontPanel);

    const rearFaceZ = -L.bodyD * 0.5 - 0.002 * S;
    const rearRecessFloorZ = rearFaceZ - L.rearD * 0.5 + L.rearRecess;
    const rearPanel = markNamedPart(makeMesh('interface_rear_io_bay', makeRecessedPanel(L.rearW, L.rearH, L.rearD, 0.022 * S, L.rearRecess, 0.006 * S, { upAxis: '-z' }), matFace));
    rearPanel.position.set(0, L.bodyY, rearFaceZ);
    animGroup.add(rearPanel);

    const finGeo = makeRoundedBox(0.018 * S, 0.016 * S, L.bodyD * 0.64, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`chassis_side_cheek_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, L.bodyH * 0.78, L.bodyD * 0.78, 0.010 * S, 2, 2.5), matRubber);
        rail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyY, 0);
        animGroup.add(rail);
        for (let fi = -1; fi <= 1; fi++) {
            const fin = makeMesh(`chassis_heatsink_fin_${sx > 0 ? 'l' : 'r'}_${fi + 2}`, finGeo, matDarkMetal);
            fin.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.bodyY + fi * 0.046 * S, 0);
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    const meterBezelY = L.topY + 0.002 * S;
    const meterBezel = markNamedPart(makeMesh('top_vu_meter_bezel', makeRecessedPanel(L.meterW, L.meterH, L.meterD, 0.024 * S, L.meterRecess, 0.005 * S, { upAxis: '+y' }), matDarkMetal));
    meterBezel.position.set(-0.04 * S, meterBezelY, 0.02 * S);
    animGroup.add(meterBezel);

    const meterPlate = makeMesh('top_vu_meter_backing', makeRoundedBox(L.meterW * 0.84, 0.006 * S, L.meterD * 0.76, 0.002 * S, 1, 2.0), matFace);
    meterPlate.position.set(-0.04 * S, L.topY + 0.010 * S, 0.02 * S);
    animGroup.add(meterPlate);

    const matMeterDecal = makeCanvasDecal('mat_vu_meter_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B0F15';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('IN 1/2   MASTER VU   48kHz', 28, 42, w - 56);
        const segColors = ['#22C55E', '#22C55E', '#22C55E', '#22C55E', '#22C55E', '#22C55E', '#EAB308', '#EAB308', '#EF4444', '#EF4444'];
        for (let row = 0; row < 2; row++) {
            const ry = 76 + row * 68;
            ctx2d.fillStyle = '#E2E8F0';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText(row === 0 ? 'L' : 'R', 26, ry + 34, 30);
            const litCount = row === 0 ? 8 : 7;
            for (let si = 0; si < 10; si++) {
                ctx2d.fillStyle = si < litCount ? segColors[si] : '#1E293B';
                ctx2d.fillRect(68 + si * 40, ry, 30, 44);
            }
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('DIRECT MONITOR: ON   48V: READY', 28, h - 22, w - 56);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.40, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('top_vu_meter_face', meterPlate, matMeterDecal, [L.meterW * 0.80, L.meterD * 0.70], {
        face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const meterGlass = makeMesh('top_vu_meter_glass', makeRoundedBox(L.meterW * 0.86, 0.004 * S, L.meterD * 0.78, 0.0015 * S, 1, 2.0), matGlass, false);
    meterGlass.position.set(-0.04 * S, L.topY + 0.0175 * S, 0.02 * S);
    animGroup.add(meterGlass);

    const ventGeo = makeRoundedBox(0.014 * S, 0.008 * S, L.meterD * 0.84, 0.003 * S, 1, 2.0);
    for (let vi = 0; vi < 4; vi++) {
        const vent = makeMesh(`top_vent_slot_${vi + 1}`, ventGeo, matFace);
        vent.position.set(L.bodyW * 0.28 + vi * 0.032 * S, L.topY + 0.002 * S, 0.02 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const xlrCollarGeo = makeLatheProfile([
        [0, 0], [L.rJack, 0], [L.rJack, 0.014 * S],
        [L.rJack * 0.88, 0.024 * S], [L.rJack * 0.72, 0.024 * S],
        [L.rJack * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const xlrPinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.016 * S, 6);
    const gainKnobGeo = makeLatheProfile([
        [0, 0], [L.rGainKnob, 0], [L.rGainKnob, 0.036 * S],
        [L.rGainKnob * 0.88, 0.048 * S], [0, 0.048 * S]
    ], 16);
    const gainHaloGeo = new THREE.TorusGeometry(L.rGainKnob * 1.18, 0.0055 * S, 8, 20);
    const latchGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);

    const leftZoneStart = -L.faceW * 0.42;
    const leftZoneSpan = L.faceW * (numCh === 4 ? 0.58 : 0.44);
    const chStep = leftZoneSpan / Math.max(1, numCh);

    for (let ci = 0; ci < numCh; ci++) {
        const cx = leftZoneStart + (ci + 0.5) * chStep;
        const jackY = L.bodyY - 0.022 * S;
        const knobY = L.bodyY + 0.046 * S;

        const collar = makeMesh(`front_xlr_collar_${ci + 1}`, xlrCollarGeo, matDarkMetal);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(cx, jackY, frontRecessFloorZ - 0.004 * S);
        animGroup.add(collar);

        const latch = makeMesh(`front_xlr_latch_${ci + 1}`, latchGeo, matKnob);
        latch.position.set(cx, jackY + L.rJack * 0.86, frontRecessFloorZ + 0.012 * S);
        animGroup.add(latch);

        for (let pi = 0; pi < 3; pi++) {
            const ang = (pi * 120 - 30) * (Math.PI / 180);
            const pin = makeMesh(`front_xlr_pin_${ci + 1}_${pi + 1}`, xlrPinGeo, matBrass);
            pin.rotation.x = Math.PI * 0.5;
            pin.position.set(cx + Math.cos(ang) * L.rJack * 0.34, jackY + Math.sin(ang) * L.rJack * 0.34, frontRecessFloorZ + 0.008 * S);
            animGroup.add(pin);
        }

        const knob = makeMesh(`front_gain_knob_${ci + 1}`, gainKnobGeo, matKnob);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(cx, knobY, frontRecessFloorZ - 0.004 * S);
        animGroup.add(knob);

        const halo = makeMesh(`front_gain_halo_${ci + 1}`, gainHaloGeo, ci % 2 === 0 ? matGlow : matAmber, false);
        halo.position.set(cx, knobY, frontRecessFloorZ + 0.006 * S);
        animGroup.add(halo);
    }
    xlrCollarGeo.dispose();
    xlrPinGeo.dispose();
    gainKnobGeo.dispose();
    gainHaloGeo.dispose();
    latchGeo.dispose();

    const btnGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    const ledDotGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const midX = L.faceW * (numCh === 4 ? 0.16 : 0.07);
    for (let bi = 0; bi < 2; bi++) {
        const by = L.bodyY + (bi === 0 ? 0.036 * S : -0.028 * S);
        const btn = makeMesh(`front_tactile_btn_${bi + 1}`, btnGeo, matDarkMetal);
        btn.position.set(midX, by, frontRecessFloorZ + 0.006 * S);
        const dot = makeMesh(`front_btn_led_${bi + 1}`, ledDotGeo, bi === 0 ? matAmber : matGlow, false);
        dot.position.set(midX, by + 0.020 * S, frontRecessFloorZ + 0.005 * S);
        animGroup.add(btn, dot);
    }
    btnGeo.dispose();
    ledDotGeo.dispose();

    const masterX = L.faceW * 0.31;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [masterX, L.bodyY + 0.006 * S, frontRecessFloorZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const masterDialGeo = makeLatheProfile([
        [0, 0], [L.rMasterDial, 0], [L.rMasterDial, 0.046 * S],
        [L.rMasterDial * 0.90, 0.058 * S], [L.rMasterDial * 0.72, 0.058 * S],
        [L.rMasterDial * 0.68, 0.052 * S], [0, 0.052 * S]
    ], 24);
    const masterDial = makeMesh('master_monitor_dial', masterDialGeo, matKnob);
    masterDial.rotation.x = Math.PI * 0.5;
    masterDial.position.set(0, 0, -0.004 * S);
    const dialPointer = makeMesh('master_dial_indicator', makeRoundedBox(0.010 * S, 0.026 * S, 0.010 * S, 0.002 * S, 1, 2.0), matGlow, false);
    dialPointer.position.set(0, L.rMasterDial * 0.56, 0.054 * S);
    corePivot.add(masterDial, dialPointer);
    masterDialGeo.dispose();

    const masterHalo = makeMesh('master_dial_led_ring', new THREE.TorusGeometry(L.rMasterDial * 1.12, 0.0065 * S, 8, 24), matGlow, false);
    masterHalo.position.set(masterX, L.bodyY + 0.006 * S, frontRecessFloorZ + 0.006 * S);
    animGroup.add(masterHalo);

    const hpX = L.faceW * 0.43;
    const trsGeo = makeLatheProfile([
        [0, 0], [L.rTrs, 0], [L.rTrs, 0.016 * S],
        [L.rTrs * 0.78, 0.022 * S], [L.rTrs * 0.56, 0.022 * S],
        [L.rTrs * 0.56, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const hpJack = makeMesh('front_headphone_jack', trsGeo, matKnob);
    hpJack.rotation.x = Math.PI * 0.5;
    hpJack.position.set(hpX, L.bodyY - 0.036 * S, frontRecessFloorZ - 0.004 * S);
    const hpKnobGeo = makeLatheProfile([
        [0, 0], [L.rGainKnob * 0.78, 0], [L.rGainKnob * 0.78, 0.030 * S],
        [L.rGainKnob * 0.66, 0.040 * S], [0, 0.040 * S]
    ], 14);
    const hpKnob = makeMesh('front_headphone_knob', hpKnobGeo, matDarkMetal);
    hpKnob.rotation.x = Math.PI * 0.5;
    hpKnob.position.set(hpX, L.bodyY + 0.036 * S, frontRecessFloorZ - 0.004 * S);
    animGroup.add(hpJack, hpKnob);
    hpKnobGeo.dispose();

    const usbcHousing = markNamedPart(makeMesh('rear_usbc_port_bezel', makeRoundedBox(0.072 * S, 0.032 * S, 0.020 * S, 0.010 * S, 2, 2.5), matKnob));
    usbcHousing.position.set(L.rearW * 0.34, L.bodyY, rearRecessFloorZ - 0.004 * S);
    const usbcTongue = makeMesh('rear_usbc_tongue', makeRoundedBox(0.044 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.0), matBrass);
    usbcTongue.position.set(L.rearW * 0.34, L.bodyY, rearRecessFloorZ - 0.008 * S);
    animGroup.add(usbcHousing, usbcTongue);

    const rearOutCount = numCh;
    for (let oi = 0; oi < rearOutCount; oi++) {
        const ox = -L.rearW * 0.36 + oi * 0.095 * S;
        const trsOut = makeMesh(`rear_line_out_trs_${oi + 1}`, trsGeo, matKnob);
        trsOut.rotation.x = -Math.PI * 0.5;
        trsOut.position.set(ox, L.bodyY + 0.024 * S, rearRecessFloorZ + 0.004 * S);
        animGroup.add(trsOut);
    }
    trsGeo.dispose();

    const rearSpecPlate = makeMesh('rear_spec_plate', makeRoundedBox(0.32 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.0), matDarkMetal);
    rearSpecPlate.position.set(0.04 * S, L.bodyY - 0.032 * S, rearRecessFloorZ - 0.002 * S);
    animGroup.add(rearSpecPlate);
    const matRearLabel = makeCanvasDecal('mat_rear_io_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#64748B';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('BALANCED LINE OUT  |  USB-C 5V', 26, 54, w - 52);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('DESIGNED FOR STUDIO · CE FC', 26, 98, w - 52);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('rear_spec_label_face', rearSpecPlate, matRearLabel, [0.29 * S, 0.058 * S], {
        face: '-z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_usb_audio_interface', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}