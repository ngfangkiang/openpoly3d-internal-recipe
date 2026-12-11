// Asset: studio_audio_interface | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Hero desktop USB-C audio interface with XLR combo preamps, LED gain halos, top VU meter bay, rear TRS/MIDI/USB-C I/O, and optional showcase plinth.

export const meta = {
    id: 'studio_audio_interface',
    name: 'Studio USB Audio Interface',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_hardware', 'rotary_control'],
    sceneTags: ['audio', 'interface', 'studio', 'music', 'creator', 'electronics', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_studio', options: ['crimson_studio', 'obsidian_pro', 'silver_master'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 4, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        depthRatio: { type: 'number', group: 'proportion', default: 0.62, min: 0.52, max: 0.74, step: 0.06 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson 2i2 Showcase', values: { colorway: 'crimson_studio', accentColor: '', channelCount: 2, hasPedestal: true, depthRatio: 0.62, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Desk Unit', values: { colorway: 'silver_master', accentColor: '', channelCount: 2, hasPedestal: false, depthRatio: 0.52, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian 4i4 Pro Rack', values: { colorway: 'obsidian_pro', accentColor: '', channelCount: 4, hasPedestal: true, depthRatio: 0.74, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Mastering Session', values: { colorway: 'crimson_studio', accentColor: '#00E5FF', channelCount: 4, hasPedestal: true, depthRatio: 0.68, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desktop Obsidian 4-Channel', values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', channelCount: 4, hasPedestal: false, depthRatio: 0.62, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_condenser_mic', 'studio_monitor_speaker', 'studio_headphone_stand', 'midi_pad_controller'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_studio', 'obsidian_pro', 'silver_master'], 'crimson_studio');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelCount = clampInt(options.channelCount, 2, 4, 2) >= 3 ? 4 : 2;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const depthRatio = clamp(options.depthRatio, 0.52, 0.74, 0.62);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, channelCount, hasPedestal, depthRatio, nightMode, scale: S });

    const PALETTES = {
        crimson_studio: { chassis: '#B8293D', cheek: '#232832', faceplate: '#1C2028', knob: '#C8D2DE', darkMetal: '#343B46', rubber: '#22262E', glow: '#00E5FF', ledRed: '#FF3B5C' },
        obsidian_pro: { chassis: '#2C323D', cheek: '#7A4F2B', faceplate: '#181C23', knob: '#D4A24C', darkMetal: '#3B424E', rubber: '#1F232A', glow: '#FF9E2C', ledRed: '#FF4B4B' },
        silver_master: { chassis: '#CED7E0', cheek: '#414956', faceplate: '#212630', knob: '#3D4552', darkMetal: '#6B7482', rubber: '#262B34', glow: '#3FB950', ledRed: '#FF3B5C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_studio;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseWidth = channelCount === 4 ? 1.32 : 1.06;
    const L = strictLayout({
        S,
        channelCount,
        hasPedestal: hasPedestal ? 1 : 0,
        unitW: baseWidth * S,
        unitH: 0.30 * S,
        unitD: depthRatio * S,
        cheekThick: 0.036 * S,
        footH: 0.034 * S,
        plinthW: (baseWidth + 0.18) * S,
        plinthH: 0.13 * S,
        plinthD: (depthRatio + 0.18) * S,
        cradleH: 0.068 * S,
        rJack: 0.044 * S,
        rGainKnob: 0.036 * S,
        rMonitorKnob: 0.064 * S,
        rPhoneKnob: 0.030 * S,
        rFoot: 0.042 * S
    });

    const matChassis = makeMat('mat_iface_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.35, microKind: 'metal'
    });
    const matCheek = makeMat('mat_iface_cheek', 'wood_natural', {
        color: pal.cheek, roughness: 0.72, metalness: 0.04
    });
    const matFaceplate = makeMat('mat_iface_faceplate', 'secondary_trim', {
        color: pal.faceplate, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matKnob = makeMat('mat_iface_knob', 'metal_hardware', {
        color: pal.knob, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matDarkMetal = makeMat('mat_iface_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_iface_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_iface_glass', 'glass_clear', {
        color: '#A8E2FF', roughness: 0.09, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
    });
    const matGlow = makeMat('mat_iface_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matLedRed = makeMat('mat_iface_led_red', 'emissive_core', {
        color: pal.ledRed, roughness: 0.12, metalness: 0.05,
        emissive: pal.ledRed, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.ledRed, dayEmissiveIntensity: 0.30, nightEmissive: pal.ledRed, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_studio;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_iface_chassis) matByName.mat_iface_chassis.color.set(p.chassis);
        if (matByName.mat_iface_cheek) matByName.mat_iface_cheek.color.set(p.cheek);
        if (matByName.mat_iface_faceplate) matByName.mat_iface_faceplate.color.set(p.faceplate);
        if (matByName.mat_iface_knob) matByName.mat_iface_knob.color.set(p.knob);
        if (matByName.mat_iface_dark_metal) matByName.mat_iface_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_iface_rubber) matByName.mat_iface_rubber.color.set(p.rubber);
        if (matByName.mat_iface_glow) {
            matByName.mat_iface_glow.color.set(g);
            setDayEmissive(matByName.mat_iface_glow, g, 0.35);
            setNightEmissive(matByName.mat_iface_glow, g, 1.50);
        }
        if (matByName.mat_iface_led_red) {
            matByName.mat_iface_led_red.color.set(p.ledRed);
            setDayEmissive(matByName.mat_iface_led_red, p.ledRed, 0.30);
            setNightEmissive(matByName.mat_iface_led_red, p.ledRed, 1.45);
        }
    });

    const chassisBaseY = hasPedestal ? (L.plinthH + L.cradleH) : L.footH;
    const chassisCenterY = chassisBaseY + L.unitH * 0.5;
    const topDeckY = chassisBaseY + L.unitH;
    const frontWallZ = L.unitD * 0.5;
    const rearWallZ = -L.unitD * 0.5;

    // 1. Optional Studio Showcase Plinth + Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('iface_showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matRubber));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pFootGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pf = makeMesh(`iface_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matKnob);
                pf.position.set(sx * (L.plinthW * 0.42), 0.012 * S, sz * (L.plinthD * 0.39));
                animGroup.add(pf);
            }
        }
        pFootGeo.dispose();

        for (const sx of [-1, 1]) {
            const cradle = makeMesh(`iface_plinth_cradle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, L.cradleH + 0.024 * S, L.unitD * 0.72, 0.018 * S, 2, 2.55), matDarkMetal);
            cradle.position.set(sx * (L.unitW * 0.32), L.plinthH + L.cradleH * 0.5, 0);
            animGroup.add(cradle);
        }

        const plaqueHousing = markNamedPart(makeMesh('iface_spec_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6)), matKnob));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_iface_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`STUDIO ${channelCount}i${channelCount} · 192kHz`, w * 0.5, h * 0.42, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('24-BIT USB-C AUDIO INTERFACE', w * 0.5, h * 0.74, w - 56);
        }, { width: 512, height: 144, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('iface_spec_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        addAutoCollider(plinth, { name: 'col_iface_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // 2. Primary Anodized Unibody Chassis + Sculpted Cheek End-Caps + Isolation Feet
    const chassis = markNamedPart(makeMesh('iface_chassis_shell', makeRoundedBox(L.unitW, L.unitH, L.unitD, 0.042 * S, 3, 2.6), matChassis));
    chassis.position.set(0, chassisCenterY, 0);
    animGroup.add(chassis);

    const cheekBoltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.010 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`iface_side_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.unitH * 0.94, L.unitD * 0.96, 0.014 * S, 2, 2.5)), matCheek));
        cheek.position.set(sx * (L.unitW * 0.5 + L.cheekThick * 0.34), chassisCenterY, 0);
        animGroup.add(cheek);

        const boltX = sx * (L.unitW * 0.5 + L.cheekThick * 0.84);
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bolt = makeMesh(`iface_cheek_bolt_${tag}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, cheekBoltGeo, matKnob);
                bolt.position.set(boltX, chassisCenterY + sy * (L.unitH * 0.30), sz * (L.unitD * 0.33));
                bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(bolt);
            }
        }
    }
    cheekBoltGeo.dispose();

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.55], [L.rFoot * 0.92, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`iface_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.unitW * 0.40), chassisBaseY - L.footH, sz * (L.unitD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 3. Front Recessed Control Faceplate (+Z)
    const frontPanelD = 0.036 * S;
    const frontRecessD = 0.018 * S;
    const frontPanelZ = frontWallZ + 0.008 * S;
    const frontFloorZ = frontPanelZ + frontPanelD * 0.5 - frontRecessD;
    const frontPanel = markNamedPart(makeMesh('iface_front_faceplate', makeRecessedPanel(L.unitW * 0.92, L.unitH * 0.78, frontPanelD, 0.022 * S, frontRecessD, 0.007 * S), matFaceplate));
    frontPanel.position.set(0, chassisCenterY, frontPanelZ);
    animGroup.add(frontPanel);

    // Reusable Front Hardware Geometries
    const xlrBezelGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.014 * S], [L.rJack * 0.84, 0.022 * S], [L.rJack * 0.68, 0.022 * S], [L.rJack * 0.68, 0.008 * S], [0, 0.008 * S]], 16);
    const xlrCoreGeo = makeLatheProfile([[0, 0], [L.rJack * 0.64, 0], [L.rJack * 0.64, 0.016 * S], [0, 0.016 * S]], 12);
    const xlrPinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.014 * S, 8);
    const gainKnobGeo = makeLatheProfile([
        [0, 0], [L.rGainKnob * 1.04, 0], [L.rGainKnob * 1.04, 0.012 * S],
        [L.rGainKnob, 0.018 * S], [L.rGainKnob * 0.92, 0.052 * S], [L.rGainKnob * 0.76, 0.060 * S], [0, 0.060 * S]
    ], 16);
    const haloRingGeo = new THREE.TorusGeometry(L.rGainKnob * 1.18, 0.0065 * S, 8, 20);
    const btnGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const ledDotGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const ptrBarGeo = makeRoundedBox(0.006 * S, 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.4);

    // Left Zone: XLR/TRS Combo Inputs + Preamp Gain Knobs with LED Halos
    const chZoneLeft = -L.unitW * 0.39;
    const chZoneRight = L.unitW * 0.06;
    const chStep = (chZoneRight - chZoneLeft) / Math.max(1, channelCount - 1);

    for (let i = 0; i < channelCount; i++) {
        const cx = channelCount === 2
            ? (-L.unitW * 0.34 + i * (L.unitW * 0.22))
            : (chZoneLeft + i * chStep);
        const jackY = chassisCenterY - 0.024 * S;
        const knobY = chassisCenterY + 0.056 * S;

        // XLR/TRS Combo Jack
        const bezel = makeMesh(`iface_xlr_bezel_${i + 1}`, xlrBezelGeo, matDarkMetal);
        bezel.position.set(cx, jackY, frontFloorZ - 0.004 * S);
        bezel.rotation.x = Math.PI * 0.5;
        const core = makeMesh(`iface_xlr_core_${i + 1}`, xlrCoreGeo, matRubber);
        core.position.set(cx, jackY, frontFloorZ - 0.002 * S);
        core.rotation.x = Math.PI * 0.5;
        const tab = makeMesh(`iface_xlr_latch_${i + 1}`, makeRoundedBox(0.020 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matKnob);
        tab.position.set(cx, jackY + L.rJack * 0.96, frontFloorZ + 0.010 * S);
        animGroup.add(bezel, core, tab);

        for (const [px, py] of [[-0.013 * S, 0.008 * S], [0.013 * S, 0.008 * S], [0, -0.013 * S]]) {
            const pin = makeMesh(`iface_xlr_pin_${i + 1}_${px > 0 ? 'l' : px < 0 ? 'r' : 'c'}`, xlrPinGeo, matKnob);
            pin.position.set(cx + px, jackY + py, frontFloorZ + 0.010 * S);
            pin.rotation.x = Math.PI * 0.5;
            animGroup.add(pin);
        }

        // Preamp Gain Knob + Glowing LED Halo Ring
        const halo = makeMesh(`iface_gain_halo_${i + 1}`, haloRingGeo, matGlow, false);
        halo.position.set(cx, knobY, frontFloorZ + 0.006 * S);
        const knob = markNamedPart(makeMesh(`iface_gain_knob_${i + 1}`, gainKnobGeo, matKnob));
        knob.position.set(cx, knobY, frontFloorZ - 0.002 * S);
        knob.rotation.x = Math.PI * 0.5;
        const ptr = makeMesh(`iface_gain_ptr_${i + 1}`, ptrBarGeo, matFaceplate);
        ptr.position.set(cx + 0.008 * S, knobY + 0.014 * S, frontFloorZ + 0.058 * S);
        ptr.rotation.z = -0.55;
        animGroup.add(halo, knob, ptr);

        // Micro-switch button (INST / AIR)
        const sw = makeMesh(`iface_ch_switch_${i + 1}`, btnGeo, matDarkMetal);
        sw.position.set(cx, chassisCenterY - 0.088 * S, frontFloorZ + 0.006 * S);
        animGroup.add(sw);
    }

    // Center-Right Zone: 48V Phantom Power Switch + Master Monitor Volume Knob on core_pivot
    const phantomX = channelCount === 4 ? (L.unitW * 0.165) : (L.unitW * 0.06);
    const phantomBtn = makeMesh('iface_phantom_48v_btn', makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5), matDarkMetal);
    phantomBtn.position.set(phantomX, chassisCenterY - 0.040 * S, frontFloorZ + 0.008 * S);
    const phantomLed = makeMesh('iface_phantom_48v_led', ledDotGeo, matLedRed, false);
    phantomLed.position.set(phantomX, chassisCenterY + 0.006 * S, frontFloorZ + 0.006 * S);
    const directBtn = makeMesh('iface_direct_mon_btn', btnGeo, matDarkMetal);
    directBtn.position.set(phantomX, chassisCenterY + 0.056 * S, frontFloorZ + 0.006 * S);
    animGroup.add(phantomBtn, phantomLed, directBtn);

    // Master Monitor Knob mounted on core_pivot with idleMotion
    const monX = L.unitW * 0.275;
    const monY = chassisCenterY + 0.006 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [monX, monY, frontFloorZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-150, 150] },
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const monHaloGeo = new THREE.TorusGeometry(L.rMonitorKnob * 1.16, 0.0085 * S, 10, 24);
    const monHalo = makeMesh('iface_monitor_halo', monHaloGeo, matGlow, false);
    monHalo.position.set(0, 0, 0.006 * S);
    const monKnobGeo = makeLatheProfile([
        [0, 0], [L.rMonitorKnob * 1.04, 0], [L.rMonitorKnob * 1.04, 0.016 * S],
        [L.rMonitorKnob, 0.024 * S], [L.rMonitorKnob * 0.94, 0.072 * S], [L.rMonitorKnob * 0.80, 0.082 * S], [0, 0.082 * S]
    ], 20);
    const monKnob = markNamedPart(makeMesh('iface_monitor_knob', monKnobGeo, matKnob));
    monKnob.position.set(0, 0, -0.004 * S);
    monKnob.rotation.x = Math.PI * 0.5;
    const monPtr = makeMesh('iface_monitor_pointer', makeRoundedBox(0.009 * S, 0.032 * S, 0.010 * S, 0.002 * S, 1, 2.4), matGlow, false);
    monPtr.position.set(0, L.rMonitorKnob * 0.44, 0.080 * S);
    corePivot.add(monHalo, monKnob, monPtr);
    monHaloGeo.dispose();
    monKnobGeo.dispose();

    // Far-Right Zone: 1/4" Headphone Jack + Headphone Level Knob
    const phoneX = L.unitW * 0.405;
    const phoneKnobGeo = makeLatheProfile([
        [0, 0], [L.rPhoneKnob, 0], [L.rPhoneKnob, 0.044 * S], [L.rPhoneKnob * 0.82, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const phoneKnob = makeMesh('iface_headphone_knob', phoneKnobGeo, matKnob);
    phoneKnob.position.set(phoneX, chassisCenterY + 0.046 * S, frontFloorZ - 0.002 * S);
    phoneKnob.rotation.x = Math.PI * 0.5;
    const phoneNutGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0.016 * S, 0.016 * S], [0.016 * S, 0.006 * S], [0, 0.006 * S]], 6);
    const phoneNut = makeMesh('iface_headphone_jack_nut', phoneNutGeo, matKnob);
    phoneNut.position.set(phoneX, chassisCenterY - 0.042 * S, frontFloorZ - 0.002 * S);
    phoneNut.rotation.x = Math.PI * 0.5;
    const phoneHole = makeMesh('iface_headphone_jack_hole', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 10), matRubber);
    phoneHole.position.set(phoneX, chassisCenterY - 0.042 * S, frontFloorZ + 0.008 * S);
    phoneHole.rotation.x = Math.PI * 0.5;
    animGroup.add(phoneKnob, phoneNut, phoneHole);

    xlrBezelGeo.dispose(); xlrCoreGeo.dispose(); xlrPinGeo.dispose();
    gainKnobGeo.dispose(); haloRingGeo.dispose(); btnGeo.dispose();
    ledDotGeo.dispose(); ptrBarGeo.dispose(); phoneKnobGeo.dispose(); phoneNutGeo.dispose();

    // 4. Top Deck Recessed OLED VU-Meter Bay + Louver Vents (+Y)
    const meterBayW = L.unitW * 0.56;
    const meterBayD = L.unitD * 0.44;
    const meterBayH = 0.030 * S;
    const meterRecessH = 0.014 * S;
    const meterBayY = topDeckY + 0.006 * S;
    const meterFloorY = meterBayY + meterBayH * 0.5 - meterRecessH;

    const meterBay = markNamedPart(makeMesh('iface_top_meter_bay', makeRecessedPanel(meterBayW, meterBayH, meterBayD, 0.024 * S, meterRecessH, 0.006 * S, { upAxis: '+y' }), matFaceplate));
    meterBay.position.set(0, meterBayY, 0.02 * S);
    animGroup.add(meterBay);

    const screenBack = makeMesh('iface_meter_screen_plate', makeRoundedBox(meterBayW - 0.056 * S, 0.008 * S, meterBayD - 0.056 * S, 0.003 * S, 1, 2.5), matRubber);
    screenBack.position.set(0, meterFloorY + 0.004 * S, 0.02 * S);
    animGroup.add(screenBack);

    const matMeterDecal = makeCanvasDecal('mat_iface_vu_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B0F16';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#253142';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);

        // Stereo & Channel LED Meter Bars
        const bars = 14;
        const barW = (w - 96) / bars - 6;
        for (let row = 0; row < 2; row++) {
            const ry = 44 + row * 56;
            ctx2d.fillStyle = '#9FB0C4';
            ctx2d.font = 'bold 20px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(row === 0 ? 'L' : 'R', 20, ry + 26, 24);
            for (let b = 0; b < bars; b++) {
                const bx = 54 + b * (barW + 6);
                const lit = b < (row === 0 ? 11 : 10);
                let col = '#23D160';
                if (b >= 11) col = '#FF3B5C';
                else if (b >= 8) col = '#FFAE2B';
                ctx2d.fillStyle = lit ? col : '#1A222E';
                ctx2d.fillRect(bx, ry, barW, 34);
            }
        }

        // Bottom Status Telemetry Strip
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('48V ON   INST   AIR', 24, h - 28, w * 0.48);
        ctx2d.fillStyle = '#E8F1FA';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('192 kHz / 24-BIT', w - 24, h - 28, w * 0.42);
    }, { width: 512, height: 224, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });

    mountSurfaceDecal('iface_meter_screen_decal', screenBack, matMeterDecal, [meterBayW - 0.068 * S, meterBayD - 0.068 * S], { face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup });

    const screenGlass = makeMesh('iface_meter_glass', makeRoundedBox(meterBayW - 0.052 * S, 0.006 * S, meterBayD - 0.052 * S, 0.002 * S, 1, 2.6), matGlass, false);
    screenGlass.position.set(0, meterFloorY + 0.015 * S, 0.02 * S);
    animGroup.add(screenGlass);

    // Top Deck Side Cooling Louvers
    const finGeo = makeRoundedBox(0.11 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let k = 0; k < 4; k++) {
            const fin = makeMesh(`iface_top_vent_${sx > 0 ? 'l' : 'r'}_${k + 1}`, finGeo, matDarkMetal);
            fin.position.set(sx * (L.unitW * 0.39), topDeckY + 0.003 * S, -0.11 * S + k * 0.075 * S);
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    // 5. Rear I/O Panel (-Z — Balanced TRS Outputs, MIDI In/Out, USB-C Port, Power Switch)
    const rearPanelD = 0.032 * S;
    const rearRecessD = 0.016 * S;
    const rearPanelZ = rearWallZ - 0.008 * S;
    const rearFloorZ = rearPanelZ - rearPanelD * 0.5 + rearRecessD;

    const rearPanel = markNamedPart(makeMesh('iface_rear_io_panel', makeRecessedPanel(L.unitW * 0.90, L.unitH * 0.74, rearPanelD, 0.020 * S, rearRecessD, 0.006 * S), matFaceplate));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, chassisCenterY, rearPanelZ);
    animGroup.add(rearPanel);

    // Rear Balanced 1/4" TRS Outputs
    const trsOutCount = channelCount === 4 ? 4 : 2;
    const trsNutGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.015 * S], [0.014 * S, 0.015 * S], [0.014 * S, 0.005 * S], [0, 0.005 * S]], 6);
    const trsHoleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 8);
    for (let j = 0; j < trsOutCount; j++) {
        const tx = L.unitW * 0.34 - j * (0.088 * S);
        const nut = makeMesh(`iface_rear_trs_out_${j + 1}`, trsNutGeo, matKnob);
        nut.position.set(tx, chassisCenterY - 0.018 * S, rearFloorZ + 0.002 * S);
        nut.rotation.x = -Math.PI * 0.5;
        const hole = makeMesh(`iface_rear_trs_hole_${j + 1}`, trsHoleGeo, matRubber);
        hole.position.set(tx, chassisCenterY - 0.018 * S, rearFloorZ - 0.008 * S);
        hole.rotation.x = -Math.PI * 0.5;
        animGroup.add(nut, hole);
    }
    trsNutGeo.dispose();
    trsHoleGeo.dispose();

    // Rear 5-Pin MIDI DIN In/Out Ports
    const midiGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.014 * S], [0.022 * S, 0.014 * S], [0.022 * S, 0.005 * S], [0, 0.005 * S]], 12);
    for (let m = 0; m < 2; m++) {
        const mx = -L.unitW * 0.06 - m * (0.095 * S);
        const midi = makeMesh(`iface_rear_midi_${m === 0 ? 'in' : 'out'}`, midiGeo, matDarkMetal);
        midi.position.set(mx, chassisCenterY - 0.018 * S, rearFloorZ + 0.002 * S);
        midi.rotation.x = -Math.PI * 0.5;
        animGroup.add(midi);
    }
    midiGeo.dispose();

    // Rear USB-C Port Shroud + Power Rocker Switch
    const usbcShroud = makeMesh('iface_rear_usbc_port', makeRoundedBox(0.064 * S, 0.028 * S, 0.022 * S, 0.009 * S, 2, 2.5), matKnob);
    usbcShroud.position.set(-L.unitW * 0.28, chassisCenterY - 0.018 * S, rearFloorZ - 0.006 * S);
    const usbcCore = makeMesh('iface_rear_usbc_core', makeRoundedBox(0.048 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matRubber);
    usbcCore.position.set(-L.unitW * 0.28, chassisCenterY - 0.018 * S, rearFloorZ - 0.010 * S);
    const pwrSwitch = makeMesh('iface_rear_power_switch', makeRoundedBox(0.044 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.5), matLedRed, false);
    pwrSwitch.position.set(-L.unitW * 0.375, chassisCenterY - 0.018 * S, rearFloorZ - 0.008 * S);
    animGroup.add(usbcShroud, usbcCore, pwrSwitch);

    // Rear Silkscreen Label Strip
    const rearLabelPlate = makeMesh('iface_rear_label_plate', makeRoundedBox(L.unitW * 0.78, 0.046 * S, 0.008 * S, 0.002 * S, 1, 2.5), matRubber);
    rearLabelPlate.position.set(0, chassisCenterY + 0.056 * S, rearFloorZ - 0.004 * S);
    animGroup.add(rearLabelPlate);
    const matRearLabel = makeCanvasDecal('mat_iface_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LINE OUT 1-4   ·   MIDI IN / OUT   ·   USB-C 5V DC   ·   POWER', w * 0.5, h * 0.5, w - 36);
    }, { width: 512, height: 96, transparent: false });
    mountSurfaceDecal('iface_rear_label_decal', rearLabelPlate, matRearLabel, [L.unitW * 0.74, 0.036 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 6. Sockets & Primary Collider
    addSocket('label_anchor', animGroup, [0, topDeckY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, topDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassis, { name: 'col_iface_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}