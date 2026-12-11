// Asset: hearing_aid_device | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Clinical BTE-RIC Hearing Aid on Magnetic Charging Dock
export const meta = {
    id: 'hearing_aid_device',
    name: 'Digital BTE-RIC Hearing Aid Device',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_product', 'magnetic_dock'],
    sceneTags: ['hearing_aid', 'medical', 'audio', 'wearable', 'clinical', 'product', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_pearl', options: ['clinical_pearl', 'champagne_gold', 'graphite_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasAcousticRing: { type: 'boolean', group: 'structure', default: true },
        hasRetentionTail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Pearl BTE-RIC',
            values: { colorway: 'clinical_pearl', accentColor: '', shellThickness: 1.0, hasAcousticRing: true, hasRetentionTail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Graphite Micro-RIC',
            values: { colorway: 'graphite_pro', accentColor: '', shellThickness: 0.85, hasAcousticRing: false, hasRetentionTail: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Champagne Gold Power-BTE',
            values: { colorway: 'champagne_gold', accentColor: '', shellThickness: 1.15, hasAcousticRing: true, hasRetentionTail: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Charging Telemetry',
            values: { colorway: 'graphite_pro', accentColor: '#00E5FF', shellThickness: 1.0, hasAcousticRing: true, hasRetentionTail: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Champagne Clean Dock',
            values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', shellThickness: 1.05, hasAcousticRing: false, hasRetentionTail: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hearing_aid_charging_case', 'smart_wireless_earbuds', 'digital_stethoscope_pro', 'medical_pulse_oximeter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_pearl', 'champagne_gold', 'graphite_pro'], 'clinical_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellThickness = clamp(options.shellThickness, 0.85, 1.2, 1.0);
    const hasAcousticRing = options.hasAcousticRing !== undefined ? Boolean(options.hasAcousticRing) : true;
    const hasRetentionTail = options.hasRetentionTail !== undefined ? Boolean(options.hasRetentionTail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellThickness, hasAcousticRing, hasRetentionTail, nightMode, scale: S });

    const PALETTES = {
        clinical_pearl: { shell: '#EEF3F7', trim: '#B8C4D0', plinth: '#262C36', silicone: '#D6DEE6', glow: '#00E5FF' },
        champagne_gold: { shell: '#E6D6C3', trim: '#D4A24C', plinth: '#2B2623', silicone: '#DDD2C4', glow: '#FF9E2C' },
        graphite_pro: { shell: '#444B56', trim: '#98A4B2', plinth: '#1E232B', silicone: '#3A414A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        T: shellThickness,
        plinthW: 0.68 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        bodyY0: 0.175 * S,
        bodyH: 0.72 * S,
        halfW: 0.088 * S * shellThickness,
        halfD: 0.112 * S * shellThickness,
        rHook: 0.024 * S,
        rTube: 0.011 * S,
        rDome: 0.072 * S,
        rOrbit: 0.44 * S
    });

    const matShell = makeMat('mat_ha_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_ha_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_ha_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_ha_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSilicone = makeMat('mat_ha_silicone', 'secondary_trim', {
        color: pal.silicone, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matDarkMesh = makeMat('mat_ha_dark_mesh', 'secondary_trim', {
        color: '#252B33', roughness: 0.76, metalness: 0.12, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_ha_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.12, metalness: 0.06, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_ha_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ha_shell) matByName.mat_ha_shell.color.set(p.shell);
        if (matByName.mat_ha_metal) matByName.mat_ha_metal.color.set(p.trim);
        if (matByName.mat_ha_plinth) matByName.mat_ha_plinth.color.set(p.plinth);
        if (matByName.mat_ha_silicone) matByName.mat_ha_silicone.color.set(p.silicone);
        if (matByName.mat_ha_glow) {
            matByName.mat_ha_glow.color.set(g);
            setDayEmissive(matByName.mat_ha_glow, g, 0.38);
            setNightEmissive(matByName.mat_ha_glow, g, 1.50);
        }
    });

    // --- 1. Magnetic Charging Dock Plinth ---
    const plinth = markNamedPart(makeMesh('charging_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const waistBand = makeMesh('plinth_waist_band', makeRoundedBox(L.plinthW + 0.016 * S, 0.022 * S, L.plinthD + 0.016 * S, 0.010 * S, 2, 2.6), matMetal);
    waistBand.position.set(0, L.plinthH * 0.52, 0);
    animGroup.add(waistBand);

    const footGeo = makeRoundedBox(0.10 * S, 0.022 * S, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMesh);
            foot.position.set(sx * L.plinthW * 0.39, 0.011 * S, sz * L.plinthD * 0.37);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const cradleBay = markNamedPart(makeMesh(
        'charging_cradle_bay',
        makeRecessedPanel(0.32 * S, 0.044 * S, 0.34 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }),
        matMetal
    ));
    cradleBay.position.set(0, L.plinthH + 0.012 * S, -0.02 * S);
    animGroup.add(cradleBay);

    const cradleBackPost = makeMesh('cradle_support_post', makeRoundedBox(0.11 * S, 0.15 * S, 0.055 * S, 0.014 * S, 2, 2.5), matPlinth);
    cradleBackPost.position.set(0, L.plinthH + 0.08 * S, -0.135 * S);
    cradleBackPost.rotation.x = 0.22;
    animGroup.add(cradleBackPost);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.026 * S, -0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const padRingGeo = new THREE.TorusGeometry(0.105 * S, 0.009 * S, 8, 24);
    const padRing = makeMesh('cradle_inductive_ring', padRingGeo, matGlow, false);
    padRing.rotation.x = Math.PI * 0.5;
    corePivot.add(padRing);
    padRingGeo.dispose();

    // Front Telemetry Plaque (mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.32 * S, 0.086 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_ha_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BTE-RIC PRO', 30, 58, 240);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('98% CHG · BT', 30, 106, 230);
        const bars = [26, 46, 68, 52, 74, 38];
        for (let i = 0; i < bars.length; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#7DD3FC';
            ctx2d.fillRect(320 + i * 26, 114 - bars[i], 16, bars[i]);
        }
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('dock_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear USB-C Port & Pairing Button (Back 3/4 Polish)
    const rearUsbcBay = makeMesh('dock_rear_usbc_bay', makeRecessedPanel(0.14 * S, 0.048 * S, 0.028 * S, 0.012 * S, 0.016 * S, 0.005 * S), matDarkMesh);
    rearUsbcBay.rotation.y = Math.PI;
    rearUsbcBay.position.set(0, L.plinthH * 0.44, -L.plinthD * 0.5 + 0.006 * S);
    const rearUsbcTongue = makeMesh('dock_rear_usbc_tongue', makeRoundedBox(0.064 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2), matBrass);
    rearUsbcTongue.position.set(0, L.plinthH * 0.44, -L.plinthD * 0.5 + 0.004 * S);
    const rearPairBtn = makeMesh('dock_rear_pair_btn', makeRoundedBox(0.042 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
    rearPairBtn.position.set(0.14 * S, L.plinthH * 0.44, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearUsbcBay, rearUsbcTongue, rearPairBtn);

    // --- 2. Ergonomic BTE Acoustic Shell (Primary Loft) ---
    const bteProfile = [];
    const profSegs = 12;
    for (let i = 0; i < profSegs; i++) {
        const a = (i / profSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78);
        const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.82);
        bteProfile.push([px, py]);
    }

    const spinePts = [
        [0, L.bodyY0, 0.01 * S],
        [0, L.bodyY0 + 0.14 * S, -0.065 * S],
        [0, L.bodyY0 + 0.32 * S, -0.115 * S],
        [0, L.bodyY0 + 0.50 * S, -0.095 * S],
        [0, L.bodyY0 + 0.64 * S, -0.02 * S],
        [0, L.bodyY0 + L.bodyH, 0.055 * S]
    ];
    const bteStations = [
        { t: 0.00, profile: bteProfile, scaleX: L.halfW * 0.56, scaleY: L.halfD * 0.62 },
        { t: 0.18, profile: bteProfile, scaleX: L.halfW * 0.96, scaleY: L.halfD * 1.00 },
        { t: 0.45, profile: bteProfile, scaleX: L.halfW * 1.04, scaleY: L.halfD * 1.08 },
        { t: 0.74, profile: bteProfile, scaleX: L.halfW * 0.88, scaleY: L.halfD * 0.92 },
        { t: 0.92, profile: bteProfile, scaleX: L.halfW * 0.62, scaleY: L.halfD * 0.64 },
        { t: 1.00, profile: bteProfile, scaleX: L.halfW * 0.38, scaleY: L.halfD * 0.40 }
    ];
    const bteShellGeo = makeLoftSurface(spinePts, bteStations, {
        tubularSeg: 24, radialSeg: profSegs, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bteShell = markNamedPart(makeMesh('bte_acoustic_shell', bteShellGeo, matShell));
    animGroup.add(bteShell);

    // Brushed-Metal Dorsal Spine Trim Rail
    const spineTrimPts = [
        [0, L.bodyY0 + 0.06 * S, -0.08 * S - L.halfD * 0.52],
        [0, L.bodyY0 + 0.22 * S, -0.10 * S - L.halfD * 0.88],
        [0, L.bodyY0 + 0.40 * S, -0.115 * S - L.halfD * 0.94],
        [0, L.bodyY0 + 0.56 * S, -0.075 * S - L.halfD * 0.80],
        [0, L.bodyY0 + 0.68 * S, -0.005 * S - L.halfD * 0.48]
    ];
    const spineTrimGeo = makeTaperedTube(spineTrimPts, [0.022 * S, 0.032 * S, 0.034 * S, 0.028 * S, 0.018 * S], 18, 8, {
        profile: 'd_trim', aspect: 0.65, widthHint: [1, 0, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('bte_spine_trim', spineTrimGeo, matMetal)));

    // Sculpted Left & Right Side Flank Acoustic Panels
    for (const sx of [-1, 1]) {
        const flankPanel = makeMesh(
            `bte_flank_panel_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.026 * S, 0.26 * S, 0.095 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matMetal
        );
        flankPanel.position.set(sx * (L.halfW * 0.92), L.bodyY0 + 0.34 * S, -0.095 * S);
        flankPanel.rotation.x = 0.08;
        animGroup.add(flankPanel);
    }

    // --- 3. Dorsal Controls: Volume Rocker, Dual Mic Ports, LED & Battery Door ---
    const rockerZ = -0.115 * S - L.halfD * 0.96;
    const rockerBezel = makeMesh('bte_rocker_bezel', makeRecessedPanel(0.056 * S, 0.145 * S, 0.030 * S, 0.010 * S, 0.014 * S, 0.004 * S), matDarkMesh);
    rockerBezel.rotation.set(-0.08, Math.PI, 0);
    rockerBezel.position.set(0, L.bodyY0 + 0.33 * S, rockerZ);
    const rockerBar = markNamedPart(makeMesh('bte_volume_rocker', makeRoundedBox(0.032 * S, 0.112 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal));
    rockerBar.rotation.x = -0.08;
    rockerBar.position.set(0, L.bodyY0 + 0.33 * S, rockerZ - 0.012 * S);
    const pipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const pipTop = makeMesh('bte_rocker_pip_top', pipGeo, matShell);
    pipTop.position.set(0, L.bodyY0 + 0.365 * S, rockerZ - 0.024 * S);
    const pipBot = makeMesh('bte_rocker_pip_bot', pipGeo, matShell);
    pipBot.position.set(0, L.bodyY0 + 0.295 * S, rockerZ - 0.021 * S);
    pipGeo.dispose();
    animGroup.add(rockerBezel, rockerBar, pipTop, pipBot);

    const ledStrip = markNamedPart(makeMesh('bte_status_led', makeRoundedBox(0.018 * S, 0.052 * S, 0.018 * S, 0.006 * S, 2, 2.4), matGlow, false));
    ledStrip.rotation.x = 0.22;
    ledStrip.position.set(0, L.bodyY0 + 0.455 * S, -0.105 * S - L.halfD * 0.90);
    animGroup.add(ledStrip);

    // Dual Directional Microphone Ports
    const micGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const micTop = markNamedPart(makeMesh('bte_mic_port_top', micGeo, matDarkMesh));
    micTop.rotation.x = 0.48;
    micTop.position.set(0, L.bodyY0 + 0.595 * S, -0.055 * S - L.halfD * 0.72);
    const micBot = makeMesh('bte_mic_port_bot', micGeo, matDarkMesh);
    micBot.rotation.x = 0.36;
    micBot.position.set(0, L.bodyY0 + 0.535 * S, -0.085 * S - L.halfD * 0.82);
    micGeo.dispose();
    animGroup.add(micTop, micBot);

    // Lower Heel Battery Door & Gold Magnetic Charging Contacts
    const doorCap = makeMesh('bte_battery_door', makeRoundedBox(L.halfW * 1.18, 0.13 * S, 0.068 * S, 0.016 * S, 2, 2.5), matShell);
    doorCap.rotation.x = -0.34;
    doorCap.position.set(0, L.bodyY0 + 0.125 * S, -0.068 * S - L.halfD * 0.56);
    const doorLip = makeMesh('bte_door_nail_lip', makeRoundedBox(0.055 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2), matMetal);
    doorLip.rotation.x = -0.34;
    doorLip.position.set(0, L.bodyY0 + 0.185 * S, -0.088 * S - L.halfD * 0.64);
    animGroup.add(doorCap, doorLip);

    const pogoGeo = makeLatheProfile([[0, -0.006 * S], [0.015 * S, -0.006 * S], [0.015 * S, 0.006 * S], [0, 0.006 * S]], 12);
    for (const sx of [-1, 1]) {
        const pogo = makeMesh(`bte_pogo_pad_${sx > 0 ? 'l' : 'r'}`, pogoGeo, matBrass);
        pogo.rotation.x = Math.PI * 0.5;
        pogo.position.set(sx * 0.028 * S, L.bodyY0 + 0.105 * S, 0.015 * S + L.halfD * 0.68);
        animGroup.add(pogo);
    }
    pogoGeo.dispose();

    // --- 4. Coupler Collar, Translucent Ear Hook, Slim Tube & Silicone Ear Dome ---
    const couplerGeo = makeLatheProfile([
        [0, -0.028 * S], [0.036 * S, -0.028 * S], [0.042 * S, -0.012 * S],
        [0.040 * S, 0.014 * S], [0.030 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const coupler = markNamedPart(makeMesh('bte_coupler_collar', couplerGeo, matMetal));
    coupler.position.set(0, L.bodyY0 + L.bodyH - 0.005 * S, 0.052 * S);
    coupler.rotation.x = 0.68;
    animGroup.add(coupler);

    const hookPts = [
        [0, L.bodyY0 + L.bodyH - 0.01 * S, 0.048 * S],
        [0, L.bodyY0 + L.bodyH + 0.085 * S, 0.115 * S],
        [0, L.bodyY0 + L.bodyH + 0.125 * S, 0.215 * S],
        [0, L.bodyY0 + L.bodyH + 0.075 * S, 0.305 * S],
        [0, L.bodyY0 + L.bodyH - 0.045 * S, 0.345 * S],
        [0, L.bodyY0 + L.bodyH - 0.155 * S, 0.348 * S]
    ];
    const hookRadii = [L.rHook * 1.18, L.rHook * 1.12, L.rHook * 1.0, L.rHook * 0.88, L.rHook * 0.74, L.rHook * 0.62];
    const earHook = markNamedPart(makeMesh('bte_ear_hook', makeTaperedTube(hookPts, hookRadii, 22, 10, { profile: 'round', capEnds: true }), matGlass));
    animGroup.add(earHook);

    const tubePts = [
        [0, L.bodyY0 + L.bodyH - 0.14 * S, 0.348 * S],
        [0.008 * S, L.bodyY0 + L.bodyH - 0.25 * S, 0.346 * S],
        [0.022 * S, L.bodyY0 + L.bodyH - 0.36 * S, 0.334 * S],
        [0.036 * S, L.bodyY0 + L.bodyH - 0.45 * S, 0.312 * S],
        [0.048 * S, L.bodyY0 + L.bodyH - 0.49 * S, 0.292 * S]
    ];
    const acousticTube = markNamedPart(makeMesh('bte_acoustic_tube', makeTaperedTube(tubePts, L.rTube, 18, 8, { profile: 'round', capEnds: true }), matGlass));
    animGroup.add(acousticTube);

    const rxPos = [0.056 * S, L.bodyY0 + L.bodyH - 0.495 * S, 0.285 * S];
    const receiverCapsule = markNamedPart(makeMesh('bte_receiver_capsule', makeRoundedBox(0.056 * S, 0.046 * S, 0.072 * S, 0.016 * S, 2, 2.5), matMetal));
    receiverCapsule.position.set(rxPos[0], rxPos[1], rxPos[2]);
    receiverCapsule.rotation.set(0.18, -0.52, -0.15);
    animGroup.add(receiverCapsule);

    const domeGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rDome * 0.48, -0.028 * S], [L.rDome * 0.96, -0.018 * S],
        [L.rDome * 1.0, 0.012 * S], [L.rDome * 0.78, 0.046 * S], [L.rDome * 0.38, 0.064 * S], [0, 0.068 * S]
    ], 18);
    const earDome = markNamedPart(makeMesh('bte_ear_dome', domeGeo, matSilicone));
    earDome.position.set(rxPos[0] + 0.036 * S, rxPos[1] - 0.010 * S, rxPos[2] - 0.028 * S);
    earDome.rotation.set(-0.22, 0.35, -1.18);
    animGroup.add(earDome);

    const waxGuardGeo = makeLatheProfile([
        [0, -0.008 * S], [0.020 * S, -0.008 * S], [0.022 * S, 0.006 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const waxGuard = makeMesh('bte_wax_guard', waxGuardGeo, matDarkMesh);
    waxGuard.position.set(rxPos[0] + 0.095 * S, rxPos[1] - 0.028 * S, rxPos[2] - 0.044 * S);
    waxGuard.rotation.set(-0.22, 0.35, -1.18);
    animGroup.add(waxGuard);

    if (hasRetentionTail) {
        const tailPts = [
            [rxPos[0] - 0.008 * S, rxPos[1] - 0.012 * S, rxPos[2] + 0.015 * S],
            [rxPos[0] - 0.028 * S, rxPos[1] - 0.085 * S, rxPos[2] - 0.018 * S],
            [rxPos[0] - 0.018 * S, rxPos[1] - 0.135 * S, rxPos[2] - 0.092 * S],
            [rxPos[0] + 0.016 * S, rxPos[1] - 0.125 * S, rxPos[2] - 0.155 * S]
        ];
        const retentionTail = markNamedPart(makeMesh('bte_retention_tail', makeTaperedTube(tailPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.006 * S], 16, 8, { profile: 'round', capEnds: true }), matGlass));
        const outerFlangeGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rDome * 0.65, -0.016 * S], [L.rDome * 1.12, -0.004 * S],
            [L.rDome * 1.06, 0.014 * S], [L.rDome * 0.56, 0.018 * S], [0, 0.018 * S]
        ], 16);
        const outerFlange = makeMesh('bte_dome_outer_flange', outerFlangeGeo, matSilicone);
        outerFlange.position.set(rxPos[0] + 0.018 * S, rxPos[1] - 0.005 * S, rxPos[2] - 0.020 * S);
        outerFlange.rotation.set(-0.22, 0.35, -1.18);
        animGroup.add(retentionTail, outerFlange);
    }

    // --- 5. Optional Orbiting Acoustic Wave Halo ---
    if (hasAcousticRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyY0 + 0.44 * S, 0.10 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.013 * S, 8, 28);
        const orbitRing = makeMesh('acoustic_orbit_ring', orbitGeo, matMetal);
        orbitRing.rotation.set(0.42, 0, 0.24);
        ringPivot.add(orbitRing);
        orbitGeo.dispose();

        const nodeGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.026 * S, 0.009 * S, 2, 2.4);
        const nodeA = makeMesh('acoustic_signal_node_a', nodeGeo, matGlow, false);
        nodeA.position.set(L.rOrbit * 0.97, 0.10 * S, 0);
        const nodeB = makeMesh('acoustic_signal_node_b', nodeGeo, matGlow, false);
        nodeB.position.set(-L.rOrbit * 0.97, -0.10 * S, 0);
        ringPivot.add(nodeA, nodeB);
        nodeGeo.dispose();
    }

    // --- 6. Sockets & Analytical Physics Collider ---
    addSocket('label_anchor', animGroup, [0, L.bodyY0 + L.bodyH + 0.24 * S, 0.12 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hearing_aid_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}