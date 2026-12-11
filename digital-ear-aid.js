// Asset: digital_ear_aid | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted clinical BTE/RIC digital ear aid with translucent earhook, silicone dome & magnetic charging dock.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Clinical Lab / Minimal SaaS PBR Ladder

export const meta = {
    id: 'digital_ear_aid',
    name: 'Digital BTE Ear Aid',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'medical_wearable'],
    sceneTags: ['medical', 'hearing_aid', 'ear_aid', 'audio', 'ecommerce', 'clinical', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_pearl', options: ['clinical_pearl', 'champagne_gold', 'graphite_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasAcousticLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Pearl Docked',
            values: { colorway: 'clinical_pearl', accentColor: '', bodyThickness: 0.16, hasChargingDock: true, hasAcousticLoop: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Standalone Aid',
            values: { colorway: 'clinical_pearl', accentColor: '', bodyThickness: 0.12, hasChargingDock: false, hasAcousticLoop: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Champagne Gold Pro',
            values: { colorway: 'champagne_gold', accentColor: '', bodyThickness: 0.22, hasChargingDock: true, hasAcousticLoop: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Graphite Night Charge',
            values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyThickness: 0.18, hasChargingDock: true, hasAcousticLoop: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Fit Gold Docked',
            values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', bodyThickness: 0.16, hasChargingDock: true, hasAcousticLoop: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['smart_charging_case', 'audiometry_headset', 'wireless_earbud_pod', 'clinical_otoscope'],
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
    const bodyThickness = clamp(options.bodyThickness, 0.12, 0.22, 0.16);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasAcousticLoop = options.hasAcousticLoop !== undefined ? Boolean(options.hasAcousticLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasChargingDock, hasAcousticLoop, nightMode, scale: S });

    const PALETTES = {
        clinical_pearl: { body: '#EDF2F7', metal: '#B8C4D0', plinth: '#252B36', silicone: '#DCE3EA', glow: '#00E5FF' },
        champagne_gold: { body: '#EADBC8', metal: '#D4A24C', plinth: '#2C2622', silicone: '#E4D8CC', glow: '#FF9E2C' },
        graphite_pro: { body: '#4A525E', metal: '#98A4B3', plinth: '#1E232B', silicone: '#6B7482', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockH = hasChargingDock ? 0.155 * S : 0;
    const L = strictLayout({
        S,
        rThick: bodyThickness * 0.5 * S,
        dockW: 0.68 * S,
        dockH,
        dockD: 0.56 * S,
        aidBaseY: hasChargingDock ? dockH + 0.025 * S : 0.04 * S,
        rHook: 0.022 * S,
        rWire: 0.011 * S,
        rDomeOuter: 0.072 * S,
        rDomeInner: 0.052 * S,
        rCollar: 0.036 * S,
        rPad: 0.016 * S,
        smooth: roleProfile.smoothness
    });

    const matBody = makeMat('mat_aid_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_aid_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_aid_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSilicone = makeMat('mat_aid_silicone', 'secondary_trim', {
        color: pal.silicone, roughness: 0.76, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_aid_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matDarkTrim = makeMat('mat_aid_dark_trim', 'secondary_trim', {
        color: '#2A3038', roughness: 0.82, metalness: 0.06
    });
    const matGlass = makeMat('mat_aid_glass', 'glass_clear', {
        color: '#D6EEF8', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_aid_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aid_body) matByName.mat_aid_body.color.set(p.body);
        if (matByName.mat_aid_metal) matByName.mat_aid_metal.color.set(p.metal);
        if (matByName.mat_aid_plinth) matByName.mat_aid_plinth.color.set(p.plinth);
        if (matByName.mat_aid_silicone) matByName.mat_aid_silicone.color.set(p.silicone);
        if (matByName.mat_aid_glow) {
            matByName.mat_aid_glow.color.set(g);
            setDayEmissive(matByName.mat_aid_glow, g, 0.35);
            setNightEmissive(matByName.mat_aid_glow, g, 1.45);
        }
    });

    const bY = L.aidBaseY;

    // 1. Primary BTE Ergonomic Crescent Shell (YZ plane loft, X = thickness)
    const bodyPath = [
        [0, bY + 0.01 * S, -0.02 * S],
        [0, bY + 0.15 * S, -0.15 * S],
        [0, bY + 0.36 * S, -0.20 * S],
        [0, bY + 0.56 * S, -0.14 * S],
        [0, bY + 0.70 * S, -0.01 * S]
    ];
    const bodyStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rThick * 0.56, scaleY: 0.068 * S },
        { t: 0.24, profile: 'circle', scaleX: L.rThick * 0.94, scaleY: 0.106 * S },
        { t: 0.52, profile: 'circle', scaleX: L.rThick * 1.00, scaleY: 0.118 * S },
        { t: 0.80, profile: 'circle', scaleX: L.rThick * 0.84, scaleY: 0.094 * S },
        { t: 1.00, profile: 'circle', scaleX: L.rThick * 0.52, scaleY: 0.058 * S }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: 22, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const aidBody = markNamedPart(makeMesh('aid_housing_body', bodyGeo, matBody));
    animGroup.add(aidBody);

    // 2. Brushed-Metal Rear Spine Trim Rib (60-30-10 contrast & back_34 polish)
    const spinePts = [
        [0, bY + 0.12 * S, -0.22 * S],
        [0, bY + 0.35 * S, -0.305 * S],
        [0, bY + 0.56 * S, -0.225 * S],
        [0, bY + 0.67 * S, -0.09 * S]
    ];
    const spineTrim = markNamedPart(makeMesh(
        'aid_spine_trim',
        makeTaperedTube(spinePts, [0.024 * S, 0.032 * S, 0.028 * S, 0.018 * S], 16, 10, { profile: 'd_trim', normalHint: [0, 0, -1], aspect: 0.72 }),
        matMetal
    ));
    animGroup.add(spineTrim);

    // 3. Flank Parting-Line Cheek Inlays (+X / -X)
    const sideInlayGeo = makeRoundedBox(0.022 * S, 0.24 * S, 0.11 * S, 0.008 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const inlay = makeMesh(`aid_side_inlay_${sx > 0 ? 'l' : 'r'}`, sideInlayGeo, matMetal);
        inlay.position.set(sx * (L.rThick * 0.90), bY + 0.36 * S, -0.19 * S);
        inlay.rotation.x = 0.14;
        animGroup.add(inlay);
    }
    sideInlayGeo.dispose();

    // 4. Recessed Side Telemetry Core Pivot (handheld_showcase energy_core contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.rThick * 0.98, bY + 0.42 * S, -0.18 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'], idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreJewelGeo = makeLatheProfile([[0, -0.008 * S], [0.024 * S, -0.008 * S], [0.028 * S, 0.004 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const coreJewel = makeMesh('aid_side_led_core', coreJewelGeo, matGlow, false);
    coreJewel.rotation.z = -Math.PI * 0.5;
    corePivot.add(coreJewel);

    // 5. Lower Battery Door Heel & Dual Gold Charging Contacts
    const batteryHeel = markNamedPart(makeMesh('aid_battery_heel', makeRoundedBox(L.rThick * 1.18, 0.088 * S, 0.118 * S, 0.022 * S, 2, L.smooth), matMetal));
    batteryHeel.position.set(0, bY + 0.032 * S, -0.035 * S);
    animGroup.add(batteryHeel);

    const padGeo = new THREE.CylinderGeometry(L.rPad, L.rPad, 0.016 * S, 10);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`aid_charge_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matGold);
        pad.position.set(sx * (L.rThick * 0.34), bY - 0.010 * S, -0.035 * S);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // 6. Dual Directional Microphone Ports (Upper & Lower Rear Spine)
    const micPositions = [
        { tag: 'upper', y: bY + 0.57 * S, z: -0.228 * S, rx: -0.58 },
        { tag: 'lower', y: bY + 0.49 * S, z: -0.278 * S, rx: -0.34 }
    ];
    for (const mp of micPositions) {
        const bezel = makeMesh(`aid_mic_bezel_${mp.tag}`, makeRecessedPanel(0.056 * S, 0.044 * S, 0.024 * S, 0.009 * S, 0.012 * S, 0.004 * S), matMetal);
        bezel.position.set(0, mp.y, mp.z);
        bezel.rotation.set(mp.rx, Math.PI, 0);
        const meshCore = makeMesh(`aid_mic_mesh_${mp.tag}`, makeRoundedBox(0.034 * S, 0.022 * S, 0.014 * S, 0.003 * S, 2, 2.2), matDarkTrim);
        meshCore.position.set(0, mp.y, mp.z + 0.003 * S);
        meshCore.rotation.set(mp.rx, 0, 0);
        animGroup.add(bezel, meshCore);
    }

    // 7. Tactile Volume Rocker Switch & Localized LED Status Strip
    const rockerHousing = markNamedPart(makeMesh('aid_rocker_housing', makeRecessedPanel(0.054 * S, 0.165 * S, 0.026 * S, 0.009 * S, 0.012 * S, 0.004 * S), matMetal));
    rockerHousing.position.set(0, bY + 0.34 * S, -0.312 * S);
    rockerHousing.rotation.set(0.06, Math.PI, 0);
    const rockerUp = makeMesh('aid_rocker_btn_up', makeRoundedBox(0.032 * S, 0.064 * S, 0.024 * S, 0.007 * S, 2, L.smooth), matBody);
    rockerUp.position.set(0, bY + 0.376 * S, -0.324 * S);
    rockerUp.rotation.x = 0.14;
    const rockerDown = makeMesh('aid_rocker_btn_down', makeRoundedBox(0.032 * S, 0.064 * S, 0.024 * S, 0.007 * S, 2, L.smooth), matBody);
    rockerDown.position.set(0, bY + 0.304 * S, -0.320 * S);
    rockerDown.rotation.x = -0.10;
    const statusLed = markNamedPart(makeMesh('aid_status_led', makeRoundedBox(0.018 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.4), matGlow, false));
    statusLed.position.set(0, bY + 0.215 * S, -0.278 * S);
    statusLed.rotation.x = -0.36;
    animGroup.add(rockerHousing, rockerUp, rockerDown, statusLed);

    // 8. Top Earhook Collar, Translucent Acoustic Earhook & Receiver Wire
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCollar, -0.022 * S], [L.rCollar * 1.12, -0.004 * S],
        [L.rCollar * 0.92, 0.022 * S], [L.rHook * 1.15, 0.034 * S], [0, 0.034 * S]
    ], 14);
    const hookCollar = markNamedPart(makeMesh('aid_hook_collar', collarGeo, matMetal));
    hookCollar.position.set(0, bY + 0.705 * S, 0.00 * S);
    hookCollar.rotation.x = 0.72;
    animGroup.add(hookCollar);

    const earhookPts = [
        [0, bY + 0.70 * S, 0.00 * S],
        [0, bY + 0.80 * S, 0.11 * S],
        [0, bY + 0.76 * S, 0.24 * S],
        [0, bY + 0.62 * S, 0.32 * S],
        [0, bY + 0.48 * S, 0.33 * S]
    ];
    const earhookMesh = markNamedPart(makeMesh(
        'aid_earhook_tube',
        makeTaperedTube(earhookPts, [L.rHook * 1.18, L.rHook * 1.05, L.rHook * 0.96, L.rHook * 0.82, L.rHook * 0.68], 20, 12, { normalHint: [1, 0, 0] }),
        matGlass
    ));
    animGroup.add(earhookMesh);

    const wirePts = [
        [0, bY + 0.49 * S, 0.33 * S],
        [0.012 * S, bY + 0.36 * S, 0.315 * S],
        [0.024 * S, bY + 0.25 * S, 0.265 * S],
        [0.016 * S, bY + 0.19 * S, 0.215 * S]
    ];
    const receiverWire = markNamedPart(makeMesh(
        'aid_receiver_wire',
        makeTaperedTube(wirePts, [L.rWire * 1.15, L.rWire, L.rWire, L.rWire * 1.1], 16, 8, { normalHint: [1, 0, 0] }),
        matMetal
    ));
    animGroup.add(receiverWire);

    // 9. RIC Nozzle Collar, Double-Flange Silicone Ear Dome & Ceramic Wax Guard
    const nozzlePos = [0.016 * S, bY + 0.185 * S, 0.205 * S];
    const nozzleGeo = makeLatheProfile([
        [0, -0.026 * S], [0.022 * S, -0.026 * S], [0.028 * S, 0.0], [0.020 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const ricNozzle = markNamedPart(makeMesh('aid_ric_nozzle', nozzleGeo, matMetal));
    ricNozzle.position.set(nozzlePos[0], nozzlePos[1], nozzlePos[2]);
    ricNozzle.rotation.set(-1.18, 0.12, 0);
    animGroup.add(ricNozzle);

    const domeOuterGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rDomeOuter * 0.92, -0.014 * S], [L.rDomeOuter, 0.010 * S],
        [L.rDomeOuter * 0.74, 0.048 * S], [L.rDomeOuter * 0.36, 0.068 * S], [0, 0.072 * S]
    ], 16);
    const domeOuter = markNamedPart(makeMesh('aid_dome_outer', domeOuterGeo, matSilicone));
    domeOuter.position.set(nozzlePos[0] - 0.004 * S, nozzlePos[1] - 0.012 * S, nozzlePos[2] - 0.022 * S);
    domeOuter.rotation.set(-1.18, 0.12, 0);

    const domeInnerGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rDomeInner * 0.96, -0.008 * S], [L.rDomeInner, 0.014 * S],
        [L.rDomeInner * 0.64, 0.042 * S], [0, 0.046 * S]
    ], 14);
    const domeInner = makeMesh('aid_dome_inner', domeInnerGeo, matSilicone);
    domeInner.position.set(nozzlePos[0] - 0.009 * S, nozzlePos[1] - 0.024 * S, nozzlePos[2] - 0.048 * S);
    domeInner.rotation.set(-1.18, 0.12, 0);

    const waxGuardGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 10);
    const waxGuard = makeMesh('aid_wax_guard', waxGuardGeo, matBody);
    waxGuard.position.set(nozzlePos[0] - 0.014 * S, nozzlePos[1] - 0.036 * S, nozzlePos[2] - 0.080 * S);
    waxGuard.rotation.set(-1.18, 0.12, 0);
    animGroup.add(domeOuter, domeInner, waxGuard);

    // 10. Brushed-Metal Brand Medallion on -X Flank
    const medallionGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.014 * S, 12);
    const brandMedallion = makeMesh('aid_brand_medallion', medallionGeo, matGold);
    brandMedallion.position.set(-L.rThick * 0.94, bY + 0.42 * S, -0.18 * S);
    brandMedallion.rotation.z = Math.PI * 0.5;
    animGroup.add(brandMedallion);

    // 11. Optional Concha Retention Loop & Directional Wind Guard (structure knob)
    if (hasAcousticLoop) {
        const loopPts = [
            [nozzlePos[0], nozzlePos[1] - 0.005 * S, nozzlePos[2] + 0.010 * S],
            [nozzlePos[0] + 0.028 * S, nozzlePos[1] - 0.068 * S, nozzlePos[2] + 0.072 * S],
            [nozzlePos[0] + 0.018 * S, nozzlePos[1] - 0.082 * S, nozzlePos[2] + 0.155 * S],
            [nozzlePos[0] - 0.010 * S, nozzlePos[1] - 0.028 * S, nozzlePos[2] + 0.182 * S]
        ];
        const retentionLoop = markNamedPart(makeMesh(
            'aid_retention_loop',
            makeTaperedTube(loopPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S], 14, 8, { normalHint: [1, 0, 0] }),
            matGlass
        ));
        const windGuard = makeMesh('aid_mic_windguard', makeRoundedBox(0.072 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, L.smooth), matMetal);
        windGuard.position.set(0, bY + 0.605 * S, -0.205 * S);
        windGuard.rotation.x = -0.62;
        animGroup.add(retentionLoop, windGuard);
    }

    // 12. Optional Magnetic Charging Dock Plinth & Telemetry Plaque (structure knob)
    if (hasChargingDock) {
        const plinth = markNamedPart(makeMesh('dock_plinth', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, L.smooth), matPlinth));
        plinth.position.set(0, L.dockH * 0.5, 0.02 * S);
        animGroup.add(plinth);

        const cradleWell = markNamedPart(makeMesh('dock_cradle_well', makeRecessedPanel(0.32 * S, 0.036 * S, 0.28 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matDarkTrim));
        cradleWell.position.set(0, L.dockH + 0.008 * S, -0.035 * S);
        const cradleCollar = makeMesh('dock_cradle_collar', makeRoundedBox(0.24 * S, 0.034 * S, 0.20 * S, 0.014 * S, 2, L.smooth), matMetal);
        cradleCollar.position.set(0, L.dockH + 0.024 * S, -0.035 * S);
        const dockLed = makeMesh('dock_led_strip', makeRoundedBox(0.38 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.2), matGlow, false);
        dockLed.position.set(0, L.dockH + 0.004 * S, 0.235 * S);
        animGroup.add(cradleWell, cradleCollar, dockLed);

        const footGeo = makeRoundedBox(0.10 * S, 0.022 * S, 0.10 * S, 0.008 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.38), 0.011 * S, 0.02 * S + sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Rear USB-C charging bay (back_34 detail)
        const usbcBay = makeMesh('dock_usbc_recess', makeRecessedPanel(0.11 * S, 0.044 * S, 0.024 * S, 0.010 * S, 0.016 * S, 0.004 * S), matMetal);
        usbcBay.position.set(0, L.dockH * 0.44, 0.02 * S - L.dockD * 0.5 + 0.004 * S);
        usbcBay.rotation.y = Math.PI;
        const usbcTongue = makeMesh('dock_usbc_tongue', makeRoundedBox(0.056 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, 2.2), matDarkTrim);
        usbcTongue.position.set(0, L.dockH * 0.44, 0.02 * S - L.dockD * 0.5 + 0.008 * S);
        animGroup.add(usbcBay, usbcTongue);

        // Front Battery & Acoustic Telemetry Plaque (mounted via mountOnBounds + mountSurfaceDecal)
        const plaqueBezel = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.32 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, L.smooth), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_aid_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E8F1F8';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('BTE PRO · 98%', 34, 68, 280);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('DSP CLARITY ACTIVE', 34, 118, 280);
            const barHeights = [26, 48, 66, 42, 58, 30];
            for (let i = 0; i < barHeights.length; i++) {
                ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#B8C4D0';
                ctx2d.fillRect(346 + i * 22, 126 - barHeights[i], 14, barHeights[i]);
            }
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('dock_plaque_screen', plaqueBezel, matPlaque, [0.275 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, bY + 0.92 * S, 0.06 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ear_aid_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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