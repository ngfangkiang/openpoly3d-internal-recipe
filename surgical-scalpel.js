// Asset: surgical_scalpel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (#4) | Rig: handheld_showcase | Pivot: grip-center [0,0,0]
// Primary +Y tip, +Z cutting edge, X spine thickness; 5-layer vinyl_chibi surgical instrument.

export const meta = {
    id: 'surgical_scalpel',
    name: 'Surgical Precision Scalpel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'precision_tool', 'blade_lock'],
    sceneTags: ['scalpel', 'surgical', 'medical', 'blade', 'tool', 'dagger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'clinical_steel', options: ['clinical_steel', 'titanium_teal', 'ceramic_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeProfile: { type: 'select', group: 'structure', default: 'curved_10', options: ['curved_10', 'pointed_11', 'hooked_12'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'No.10 Surgical Scalpel',
            values: { finish: 'clinical_steel', accentColor: '', bladeProfile: 'curved_10', bladeLength: 0.18, hasSafetyGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Micro Ophthalmic Blade',
            values: { finish: 'clinical_steel', accentColor: '', bladeProfile: 'pointed_11', bladeLength: 0.14, hasSafetyGuard: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Autopsy Scalpel',
            values: { finish: 'titanium_teal', accentColor: '', bladeProfile: 'curved_10', bladeLength: 0.24, hasSafetyGuard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Laser-Guided Bio-Scalpel',
            values: { finish: 'titanium_teal', accentColor: '#00E5FF', bladeProfile: 'pointed_11', bladeLength: 0.20, hasSafetyGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooked Suture Cutter',
            values: { finish: 'ceramic_gold', accentColor: '#FF9E2C', bladeProfile: 'hooked_12', bladeLength: 0.18, hasSafetyGuard: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['surgical_tray_kit', 'medical_syringe_tool', 'surgical_forceps', 'clinic_operating_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['clinical_steel', 'titanium_teal', 'ceramic_gold'], 'clinical_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeProfile = pick(options.bladeProfile, ['curved_10', 'pointed_11', 'hooked_12'], 'curved_10');
    const bladeLength = clamp(options.bladeLength, 0.14, 0.24, 0.18);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeProfile, bladeLength, hasSafetyGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'ceramic_gold' ? 'legendary' : (finish === 'titanium_teal' ? 'epic' : 'rare')
    });

    const PALETTES = {
        clinical_steel: {
            handle: '#C8D3DE', blade: '#E4ECF2', collar: '#2F6FD6',
            dark: '#38404A', grip: '#2C3540', guard: '#8FD3F4', glow: '#00E5FF'
        },
        titanium_teal: {
            handle: '#8BA2B2', blade: '#DCE6EE', collar: '#1E9E89',
            dark: '#2A333C', grip: '#232D35', guard: '#7EE8DA', glow: '#00E5FF'
        },
        ceramic_gold: {
            handle: '#D8CFC2', blade: '#ECE6D8', collar: '#D4A24C',
            dark: '#3E3630', grip: '#4A3828', guard: '#F6D89C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.clinical_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const handleBotY = -0.22 * S;
    const handleTopY = 0.095 * S;
    const bolsterY = 0.112 * S;
    const bladeBaseY = 0.148 * S;
    const bladeLen = bladeLength * S;

    const L = strictLayout({
        S,
        handleBotY,
        handleTopY,
        handleLen: handleTopY - handleBotY,
        handleThickX: 0.024 * S,
        handleHalfZ: 0.025 * S,
        bolsterY,
        bolsterThickX: 0.036 * S,
        bolsterHalfZ: 0.044 * S,
        tangY: 0.150 * S,
        tangThickX: 0.022 * S,
        bladeBaseY,
        bladeLen,
        bladeThickX: 0.011 * S,
        bladeHalfZ: 0.030 * S,
        tipY: bladeBaseY + bladeLen,
        rCollar: 0.022 * S,
        rBolt: 0.0075 * S,
        rEyelet: 0.015 * S,
        rCore: 0.012 * S,
        hasSafetyGuard: hasSafetyGuard ? 1 : 0
    });

    const matBlade = makeMat('mat_scalpel_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94,
        weathering: roleProfile.weatheringPreset
    });
    const matHandle = makeMat('mat_scalpel_handle', 'primary_surface', {
        color: pal.handle, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'panel_lines'
    });
    const matCollar = makeMat('mat_scalpel_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_scalpel_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_scalpel_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matGuard = makeMat('mat_scalpel_guard', 'glass_clear', {
        color: pal.guard, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_scalpel_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.clinical_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scalpel_blade) matByName.mat_scalpel_blade.color.set(p.blade);
        if (matByName.mat_scalpel_handle) matByName.mat_scalpel_handle.color.set(p.handle);
        if (matByName.mat_scalpel_collar) matByName.mat_scalpel_collar.color.set(p.collar);
        if (matByName.mat_scalpel_dark) matByName.mat_scalpel_dark.color.set(p.dark);
        if (matByName.mat_scalpel_grip) matByName.mat_scalpel_grip.color.set(p.grip);
        if (matByName.mat_scalpel_guard) matByName.mat_scalpel_guard.color.set(p.guard);
        if (matByName.mat_scalpel_led) {
            matByName.mat_scalpel_led.color.set(g);
            setDayEmissive(matByName.mat_scalpel_led, g, 0.30);
            setNightEmissive(matByName.mat_scalpel_led, g, 1.45);
        }
    });

    // 1. Primary Sculpted Handle Spine (ergonomic waist & flared butt for strong silhouette CV)
    const handlePts = [
        [-0.028 * S, L.handleBotY],
        [0.026 * S, L.handleBotY],
        [0.032 * S, L.handleBotY + 0.045 * S],
        [0.024 * S, -0.04 * S],
        [0.022 * S, 0.025 * S],
        [0.030 * S, L.handleTopY],
        [-0.028 * S, L.handleTopY],
        [-0.021 * S, 0.025 * S],
        [-0.023 * S, -0.04 * S],
        [-0.032 * S, L.handleBotY + 0.045 * S]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, L.handleThickX, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.12);
    const handleMesh = markNamedPart(makeMesh('scalpel_handle_body', handleGeo, matHandle));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // 2. Overmolded Silicone Side Grip Pads & Transverse Tactile Ribs (high roughness contrast)
    const gripPadGeo = makeRoundedBox(0.011 * S, 0.145 * S, 0.036 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = markNamedPart(makeMesh(`scalpel_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matGrip));
        pad.position.set(sx * (L.handleThickX * 0.44), -0.010 * S, 0);
        animGroup.add(pad);
    }
    gripPadGeo.dispose();

    const ribGeo = makeRoundedBox(0.007 * S, 0.0085 * S, 0.032 * S, 0.0025 * S, 2, 2.3);
    for (let i = 0; i < 6; i++) {
        const ry = -0.062 * S + i * 0.021 * S;
        for (const sx of [-1, 1]) {
            const rib = makeMesh(`scalpel_grip_rib_${sx > 0 ? 'l' : 'r'}_${i}`, ribGeo, matDark);
            rib.position.set(sx * (L.handleThickX * 0.62), ry, 0);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 3. Recessed Metric Scale Panel & Engraved Surgical Graduation Decals (+X and -X)
    const scaleBayGeo = makeRecessedPanel(0.008 * S, 0.095 * S, 0.032 * S, 0.0045 * S, 0.003 * S, 0.0015 * S, { upAxis: '+x' });
    const scaleBay = markNamedPart(makeMesh('scalpel_scale_bay', scaleBayGeo, matDark));
    scaleBay.position.set(L.handleThickX * 0.48, -0.145 * S, 0);
    animGroup.add(scaleBay);
    scaleBayGeo.dispose();

    const bladeCode = bladeProfile === 'pointed_11' ? 'NO.11' : (bladeProfile === 'hooked_12' ? 'NO.12' : 'NO.10');
    const rulerDecalMat = makeCanvasDecal('mat_scalpel_ruler_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252C34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8E4EE';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i <= 10; i++) {
            const y = 32 + i * ((h - 64) / 10);
            const len = i % 5 === 0 ? 48 : 26;
            ctx2d.beginPath();
            ctx2d.moveTo(14, y);
            ctx2d.lineTo(14 + len, y);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E6F0F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(bladeCode, w * 0.62, h * 0.34, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.56, h * 0.52, w * 0.14, h * 0.24);
        ctx2d.fillRect(w * 0.49, h * 0.60, w * 0.28, h * 0.08);
    }, { width: 256, height: 512, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('scalpel_ruler_decal_l', scaleBay, rulerDecalMat, [0.022 * S, 0.080 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Anodized Identification Collars & Pommel Sterilization Eyelet
    const collarProfile = [
        [0, -0.011 * S],
        [L.rCollar * 1.08, -0.011 * S],
        [L.rCollar * 1.18, -0.004 * S],
        [L.rCollar * 1.18, 0.004 * S],
        [L.rCollar * 1.08, 0.011 * S],
        [0, 0.011 * S]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 16, [0.76, 1.0, 1.24]), 0.12);
    const upperCollar = markNamedPart(makeMesh('scalpel_upper_collar', collarGeo, matCollar));
    upperCollar.position.set(0, 0.082 * S, 0);
    animGroup.add(upperCollar);

    const lowerCollar = markNamedPart(makeMesh('scalpel_lower_collar', collarGeo, matCollar));
    lowerCollar.position.set(0, L.handleBotY + 0.024 * S, 0);
    animGroup.add(lowerCollar);
    collarGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [0.016 * S, -0.022 * S],
        [0.025 * S, -0.010 * S],
        [0.026 * S, 0.008 * S],
        [0, 0.012 * S]
    ], 16, [0.72, 1.0, 1.18]), 0.14);
    const pommelCap = markNamedPart(makeMesh('scalpel_pommel_cap', pommelGeo, matDark));
    pommelCap.position.set(0, L.handleBotY - 0.004 * S, 0);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0042 * S, 8, 16);
    const eyeletMesh = markNamedPart(makeMesh('scalpel_pommel_eyelet', eyeletGeo, matCollar));
    eyeletMesh.position.set(0, L.handleBotY - 0.032 * S, 0);
    eyeletMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    // 5. Flared Ergonomic Finger-Guard Bolster & Dorsal Thumb Serrations (back_34 + top_down detail)
    const bolsterPts = [
        [-L.bolsterHalfZ * 0.72, -0.018 * S],
        [L.bolsterHalfZ * 0.96, -0.020 * S],
        [L.bolsterHalfZ * 1.06, 0.006 * S],
        [L.bolsterHalfZ * 0.76, 0.028 * S],
        [-L.bolsterHalfZ * 0.68, 0.028 * S],
        [-L.bolsterHalfZ * 0.88, 0.004 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, L.bolsterThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const bolsterMesh = markNamedPart(makeMesh('scalpel_finger_bolster', bolsterGeo, matCollar));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const serrationGeo = makeRoundedBox(L.bolsterThickX * 0.62, 0.007 * S, 0.010 * S, 0.002 * S, 2, 2.3);
    for (let i = 0; i < 5; i++) {
        const ser = makeMesh(`scalpel_spine_serration_${i}`, serrationGeo, matDark);
        ser.position.set(0, L.bolsterY - 0.014 * S + i * 0.0105 * S, -L.bolsterHalfZ * 0.78);
        animGroup.add(ser);
    }
    serrationGeo.dispose();

    // 6. Bayonet Blade-Lock Tang Carrier, Asymmetric Release Latch & Domed Pivot Bolts
    const tangPts = [
        [-0.022 * S, -0.014 * S],
        [0.024 * S, -0.014 * S],
        [0.018 * S, 0.044 * S],
        [-0.014 * S, 0.048 * S]
    ];
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tangPts, L.tangThickX, 0.0035 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.14);
    const tangMesh = markNamedPart(makeMesh('scalpel_bayonet_tang', tangGeo, matDark));
    tangMesh.position.set(0, L.tangY, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.032 * S, 0.018 * S, 0.003 * S, 2, 2.4));
    const releaseLatch = markNamedPart(makeMesh('scalpel_release_latch', latchGeo, matCollar));
    releaseLatch.position.set(L.tangThickX * 0.56, L.tangY + 0.014 * S, -0.004 * S);
    animGroup.add(releaseLatch);
    latchGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`scalpel_bolster_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBlade);
        bolt.scale.set(0.55, 1.0, 1.0);
        bolt.position.set(sx * (L.bolsterThickX * 0.50), L.bolsterY + 0.004 * S, 0.002 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 7. Optical Laser-Guide Core under core_pivot (role: 'energy_core')
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const coreBezel = markNamedPart(makeMesh('scalpel_core_bezel', bezelGeo, matDark));
    coreBezel.position.set(0, L.bolsterY + 0.012 * S, L.bolsterHalfZ * 0.80);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.012 * S, L.bolsterHalfZ * 0.96], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('scalpel_laser_core', coreGeo, matLed, false));
    coreGeo.dispose();

    // 8. Sculpted Surgical Blade (3 authentic surgical profiles, +Y tip, +Z cutting edge)
    const bLen = L.bladeLen;
    const bZ = L.bladeHalfZ;
    let bladePts;
    if (bladeProfile === 'pointed_11') {
        bladePts = [
            [-bZ * 0.44, -0.010 * S],
            [bZ * 0.88, -0.010 * S],
            [bZ * 0.72, bLen * 0.24],
            [bZ * 0.42, bLen * 0.58],
            [bZ * 0.12, bLen * 0.86],
            [-bZ * 0.16, bLen],
            [-bZ * 0.36, bLen * 0.66],
            [-bZ * 0.42, bLen * 0.28]
        ];
    } else if (bladeProfile === 'hooked_12') {
        bladePts = [
            [-bZ * 0.42, -0.010 * S],
            [bZ * 0.78, -0.010 * S],
            [bZ * 0.46, bLen * 0.28],
            [bZ * 0.36, bLen * 0.54],
            [bZ * 0.62, bLen * 0.78],
            [bZ * 0.92, bLen * 0.94],
            [bZ * 0.48, bLen],
            [-bZ * 0.14, bLen * 0.86],
            [-bZ * 0.44, bLen * 0.46]
        ];
    } else {
        bladePts = [
            [-bZ * 0.44, -0.010 * S],
            [bZ * 0.84, -0.010 * S],
            [bZ * 1.12, bLen * 0.28],
            [bZ * 1.06, bLen * 0.58],
            [bZ * 0.74, bLen * 0.84],
            [bZ * 0.14, bLen],
            [-bZ * 0.22, bLen * 0.88],
            [-bZ * 0.40, bLen * 0.48]
        ];
    }
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0038 * S, {
        axis: 'x', cornerRadius: 0.0045 * S, bevelSegments: 2
    }), 0.18);
    const bladeMesh = markNamedPart(makeMesh('scalpel_surgical_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const keywayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.35, 0.044 * S, 0.012 * S, 0.0025 * S, 2, 2.4));
    const keywayMesh = markNamedPart(makeMesh('scalpel_blade_keyway', keywayGeo, matDark));
    keywayMesh.position.set(0, L.bladeBaseY + 0.022 * S, 0.002 * S);
    animGroup.add(keywayMesh);
    keywayGeo.dispose();

    const bladeMarkMat = makeCanvasDecal('mat_scalpel_blade_mark', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B3440';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(bladeCode.replace('NO.', '#'), w * 0.5, h * 0.62, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.26, metalness: 0.40 });
    mountSurfaceDecal('scalpel_blade_number', bladeMesh, bladeMarkMat, [0.024 * S, 0.046 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.018 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 9. Optional Retractable Sterile Safety Guard (prismatic_slide along +Y)
    if (hasSafetyGuard) {
        const guardSlidePivot = markNamedPart(mountPivotAtLocal('guard_slide_pivot', animGroup, [0, L.bolsterY + 0.024 * S, 0], {
            role: 'safety_guard_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, 0.085 * S] }, defaultOpenRatio: 0
        }));
        const guardOffset = makeOffsetGroup(guardSlidePivot, 'guard_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.072 * S, 0.016 * S, 0.002 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`scalpel_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matCollar);
            rail.position.set(sx * (L.tangThickX * 0.72), 0.024 * S, -0.010 * S);
            guardOffset.add(rail);
        }
        railGeo.dispose();

        const shieldGeo = makeRoundedBox(L.tangThickX * 1.56, 0.064 * S, 0.048 * S, 0.006 * S, 2, 2.4);
        const shieldMesh = markNamedPart(makeMesh('scalpel_safety_shield', shieldGeo, matGuard, false));
        shieldMesh.position.set(0, 0.032 * S, 0.008 * S);
        guardOffset.add(shieldMesh);
        shieldGeo.dispose();

        const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4));
        const thumbKnob = markNamedPart(makeMesh('scalpel_guard_thumb_slider', thumbGeo, matDark));
        thumbKnob.position.set(0, 0.004 * S, -0.028 * S);
        guardOffset.add(thumbKnob);
        thumbGeo.dispose();
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scalpel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}