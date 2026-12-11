// Asset: tactical_thermal_sight | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical thermal optic pickup with QD Picatinny mount, germanium lens, hinged cap & asymmetric LRF pod.

export const meta = {
    id: 'tactical_thermal_sight',
    name: 'Tactical Thermal Sight',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_optic', 'thermal_vision'],
    sceneTags: ['optic', 'thermal', 'sight', 'tactical', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'stealth_noir', 'desert_fde'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.04 },
        hasRangefinder: { type: 'boolean', group: 'structure', default: true },
        hasSunshadeCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'OD Green Thermal',
            values: { colorway: 'tactical_olive', accentColor: '', bodyLength: 0.38, hasRangefinder: true, hasSunshadeCap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Micro Thermal',
            values: { colorway: 'stealth_noir', accentColor: '', bodyLength: 0.30, hasRangefinder: false, hasSunshadeCap: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long-Range Desert FLIR',
            values: { colorway: 'desert_fde', accentColor: '', bodyLength: 0.48, hasRangefinder: true, hasSunshadeCap: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active Night IR Mode',
            values: { colorway: 'stealth_noir', accentColor: '#FF5A1F', bodyLength: 0.40, hasRangefinder: true, hasSunshadeCap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Recon FDE Scout',
            values: { colorway: 'desert_fde', accentColor: '#00E5FF', bodyLength: 0.34, hasRangefinder: true, hasSunshadeCap: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_rail_laser', 'tactical_holo_reflex', 'tactical_ammo_crate', 'scifi_carbine_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeOffsetGroup, mountPivotAtLocal, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'stealth_noir', 'desert_fde'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.30, 0.48, 0.38);
    const hasRangefinder = options.hasRangefinder !== undefined ? Boolean(options.hasRangefinder) : true;
    const hasSunshadeCap = options.hasSunshadeCap !== undefined ? Boolean(options.hasSunshadeCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasRangefinder, hasSunshadeCap, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { body: '#4F5D46', metal: '#5C6672', rubber: '#262A30', brass: '#D4A24C', lens: '#FF8C3B', glow: '#FF6B1A' },
        stealth_noir: { body: '#363C46', metal: '#6E7885', rubber: '#1F2329', brass: '#B8C4D0', lens: '#38D9FF', glow: '#00E5FF' },
        desert_fde: { body: '#A58E6C', metal: '#4D535C', rubber: '#2C2824', brass: '#D9A74A', lens: '#FF9E2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.052 * S;
    const bodyW = 0.128 * S;
    const bodyH = 0.132 * S;
    const bodyD = bodyLength * S;
    const bodyCenterY = baseH + bodyH * 0.50;
    const rObj = 0.056 * S;
    const rEye = 0.044 * S;
    const objLen = 0.088 * S;
    const eyeLen = 0.092 * S;
    const topRailY = baseH + bodyH + 0.024 * S;

    const L = strictLayout({
        S,
        baseH,
        baseW: 0.094 * S,
        baseD: bodyD * 0.72,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY,
        rObj,
        rEye,
        objLen,
        eyeLen,
        frontZ: bodyD * 0.50,
        rearZ: -bodyD * 0.50,
        topRailY,
        rTurret: 0.028 * S,
        rBatt: 0.025 * S,
        lrfW: 0.068 * S,
        lrfH: 0.086 * S,
        lrfD: bodyD * 0.58
    });

    const matBody = makeMat('mat_sight_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_sight_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_sight_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_sight_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLens = makeMat('mat_sight_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.36, transparent: true, opacity: 0.58,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_sight_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const hudDecalMat = makeCanvasDecal('mat_sight_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1318';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('FLIR 4.0X', 26, 62, 220);
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('IR-640  240M', 26, 112, 260);
        ctx2d.strokeStyle = '#3A4A58';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(28, 138, 220, 24);
        ctx2d.fillStyle = '#38E58C';
        ctx2d.fillRect(34, 144, 168, 12);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w - 86, h * 0.52, 42, 0, Math.PI * 2);
        ctx2d.moveTo(w - 138, h * 0.52);
        ctx2d.lineTo(w - 34, h * 0.52);
        ctx2d.moveTo(w - 86, h * 0.52 - 52);
        ctx2d.lineTo(w - 86, h * 0.52 + 52);
        ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const sideDecalMat = makeCanvasDecal('mat_sight_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#DDE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('TH-4X // IR', 16, 48, w - 32);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(16, 64, w - 32, 8);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SN-0942-MY', 16, 102, w - 32);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sight_body) matByName.mat_sight_body.color.set(p.body);
        if (matByName.mat_sight_metal) matByName.mat_sight_metal.color.set(p.metal);
        if (matByName.mat_sight_rubber) matByName.mat_sight_rubber.color.set(p.rubber);
        if (matByName.mat_sight_brass) matByName.mat_sight_brass.color.set(p.brass);
        if (matByName.mat_sight_lens) matByName.mat_sight_lens.color.set(p.lens);
        if (matByName.mat_sight_core) {
            matByName.mat_sight_core.color.set(g);
            setDayEmissive(matByName.mat_sight_core, g, 0.32);
            setNightEmissive(matByName.mat_sight_core, g, 1.45);
        }
        if (matByName.mat_sight_hud) {
            setDayEmissive(matByName.mat_sight_hud, g, 0.28);
            setNightEmissive(matByName.mat_sight_hud, g, 1.15);
        }
    });

    // 1. QD Picatinny Rail Mount Base (flat on y = 0)
    const railFootGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.baseW * 0.50, 0],
        [L.baseW * 0.50, 0],
        [L.baseW * 0.50, L.baseH * 0.42],
        [L.baseW * 0.38, L.baseH * 0.62],
        [L.baseW * 0.46, L.baseH],
        [-L.baseW * 0.46, L.baseH],
        [-L.baseW * 0.38, L.baseH * 0.62],
        [-L.baseW * 0.50, L.baseH * 0.42]
    ], L.baseD, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const railBase = markNamedPart(makeMesh('sight_rail_mount', railFootGeo, matMetal));
    railBase.position.set(0, 0, -0.008 * S);
    animGroup.add(railBase);
    railFootGeo.dispose();

    const clampLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.056 * S, 0.005 * S, 2, 2.4));
    const clampPinGeo = makeLatheProfile([
        [0, -0.012 * S], [0.008 * S, -0.012 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    for (const [idx, zSign] of [-1, 1].entries()) {
        const zPos = -0.008 * S + zSign * (L.baseD * 0.28);
        const lever = makeMesh(`sight_qd_lever_${idx + 1}`, clampLeverGeo, matRubber);
        lever.position.set(-L.baseW * 0.52, L.baseH * 0.38, zPos);
        animGroup.add(lever);

        const pin = makeMesh(`sight_qd_pin_${idx + 1}`, clampPinGeo, matBrass);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(-L.baseW * 0.55, L.baseH * 0.38, zPos + 0.014 * S);
        animGroup.add(pin);
    }
    clampLeverGeo.dispose();
    clampPinGeo.dispose();

    // 2. Main Thermal Chassis Housing & Side Heat-Sink Bays
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.020 * S, 2, 2.55), 0.14);
    const chassis = markNamedPart(makeMesh('sight_main_chassis', chassisGeo, matBody));
    chassis.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassis);
    chassisGeo.dispose();

    const armorBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, L.bodyH + 0.012 * S, L.bodyD * 0.24, 0.016 * S, 2, 2.4));
    const armorBand = markNamedPart(makeMesh('sight_rubber_bumper', armorBandGeo, matRubber));
    armorBand.position.set(0, L.bodyCenterY, L.bodyD * 0.16);
    animGroup.add(armorBand);
    armorBandGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const bayGeo = makeRecessedPanel(0.016 * S, L.bodyH * 0.48, L.bodyD * 0.34, 0.008 * S, 0.010 * S, 0.003 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        const bay = makeMesh(`sight_heatsink_bay_${sideTag}`, bayGeo, matMetal);
        bay.position.set(sgn * (L.bodyW * 0.50 - 0.002 * S), L.bodyCenterY - 0.008 * S, -L.bodyD * 0.12);
        animGroup.add(bay);
        bayGeo.dispose();

        const finGeo = makeRoundedBox(0.010 * S, 0.006 * S, L.bodyD * 0.26, 0.002 * S, 1, 2.2);
        for (let f = -1; f <= 1; f++) {
            const fin = makeMesh(`sight_cooling_fin_${sideTag}_${f + 2}`, finGeo, matRubber);
            fin.position.set(sgn * (L.bodyW * 0.50 + 0.001 * S), L.bodyCenterY - 0.008 * S + f * 0.015 * S, -L.bodyD * 0.12);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // Side military stencil decal on right side (-X)
    mountSurfaceDecal('sight_side_stencil_decal', chassis, sideDecalMat, [0.090 * S, 0.045 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [-0.04 * S, 0.032 * S], parent: animGroup
    });

    // 3. Top Picatinny Accessory Rail & Tactile Control Pad
    const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.020 * S, L.bodyD * 0.72, 0.006 * S, 2, 2.4));
    const topDeck = markNamedPart(makeMesh('sight_top_rail_deck', topDeckGeo, matMetal));
    topDeck.position.set(0, L.baseH + L.bodyH + 0.006 * S, 0.01 * S);
    animGroup.add(topDeck);
    topDeckGeo.dispose();

    const toothGeo = makeRoundedBox(L.bodyW * 0.60, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 5; i++) {
        const zSlot = -L.bodyD * 0.22 + i * (L.bodyD * 0.11);
        const tooth = makeMesh(`sight_top_rail_lug_${i + 1}`, toothGeo, matMetal);
        tooth.position.set(0, L.baseH + L.bodyH + 0.018 * S, zSlot);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const btnGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.3);
    for (let b = -1; b <= 1; b++) {
        const btn = makeMesh(`sight_top_button_${b + 2}`, btnGeo, b === 0 ? matBrass : matRubber);
        btn.position.set(b * 0.024 * S, L.baseH + L.bodyH + 0.005 * S, L.rearZ + 0.044 * S);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const statusLed = makeMesh('sight_status_led', ledGeo, matCore, false);
    statusLed.position.set(0.038 * S, L.baseH + L.bodyH + 0.004 * S, L.rearZ + 0.022 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    // 4. Front Objective Thermal Barrel & Germanium Lens (+Z)
    const objBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S],
        [L.rObj * 0.96, -0.020 * S],
        [L.rObj * 1.06, 0.014 * S],
        [L.rObj * 1.06, L.objLen * 0.62],
        [L.rObj * 0.96, L.objLen * 0.70],
        [L.rObj * 1.02, L.objLen * 0.95],
        [L.rObj * 0.86, L.objLen],
        [L.rObj * 0.78, L.objLen - 0.018 * S],
        [0, L.objLen - 0.022 * S]
    ], 22), 0.14);
    const objBarrel = markNamedPart(makeMesh('sight_objective_barrel', objBarrelGeo, matMetal));
    objBarrel.rotation.x = Math.PI * 0.5;
    objBarrel.position.set(0, L.bodyCenterY, L.frontZ);
    animGroup.add(objBarrel);
    objBarrelGeo.dispose();

    const focusRingGeo = makeLatheProfile([
        [L.rObj * 1.02, 0.020 * S],
        [L.rObj * 1.15, 0.024 * S],
        [L.rObj * 1.15, L.objLen * 0.56],
        [L.rObj * 1.02, L.objLen * 0.60]
    ], 20);
    const focusRing = markNamedPart(makeMesh('sight_focus_collar', focusRingGeo, matRubber));
    focusRing.rotation.x = Math.PI * 0.5;
    focusRing.position.set(0, L.bodyCenterY, L.frontZ);
    animGroup.add(focusRing);
    focusRingGeo.dispose();

    const brassTrimGeo = makeLatheProfile([
        [L.rObj * 0.96, L.objLen * 0.66],
        [L.rObj * 1.08, L.objLen * 0.68],
        [L.rObj * 1.08, L.objLen * 0.76],
        [L.rObj * 0.96, L.objLen * 0.78]
    ], 20);
    const brassTrim = makeMesh('sight_objective_brass_ring', brassTrimGeo, matBrass);
    brassTrim.rotation.x = Math.PI * 0.5;
    brassTrim.position.set(0, L.bodyCenterY, L.frontZ);
    animGroup.add(brassTrim);
    brassTrimGeo.dispose();

    // Thermal sensor core under core_pivot + outer Germanium dome lens
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyCenterY, L.frontZ + L.objLen - 0.020 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z']
    }));
    const sensorCoreGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.54, 0], [L.rObj * 0.42, 0.008 * S], [0, 0.010 * S]
    ], 16);
    const sensorCore = makeMesh('sight_thermal_sensor_core', sensorCoreGeo, matCore, false);
    sensorCore.rotation.x = Math.PI * 0.5;
    corePivot.add(sensorCore);
    sensorCoreGeo.dispose();

    const objLensGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.76, 0], [L.rObj * 0.62, 0.010 * S], [0, 0.015 * S]
    ], 18);
    const objLens = markNamedPart(makeMesh('sight_germanium_lens', objLensGeo, matLens, false));
    objLens.rotation.x = Math.PI * 0.5;
    objLens.position.set(0, L.bodyCenterY, L.frontZ + L.objLen - 0.010 * S);
    animGroup.add(objLens);
    objLensGeo.dispose();

    // 5. Rear Ocular Eyepiece, Rubber Accordion Eyecup & Thermal HUD Screen (-Z)
    const eyeBarrelGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rEye * 0.96, -0.016 * S],
        [L.rEye * 1.06, 0.016 * S],
        [L.rEye * 0.96, 0.032 * S],
        [L.rEye * 1.14, 0.048 * S],
        [L.rEye * 0.98, 0.064 * S],
        [L.rEye * 1.22, L.eyeLen],
        [L.rEye * 0.88, L.eyeLen],
        [L.rEye * 0.74, 0.030 * S],
        [0, 0.024 * S]
    ], 20);
    const eyeCup = markNamedPart(makeMesh('sight_rubber_eyecup', eyeBarrelGeo, matRubber));
    eyeCup.rotation.x = -Math.PI * 0.5;
    eyeCup.position.set(0, L.bodyCenterY - 0.008 * S, L.rearZ);
    animGroup.add(eyeCup);
    eyeBarrelGeo.dispose();

    const eyeLensGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.72, 0], [L.rEye * 0.52, 0.007 * S], [0, 0.010 * S]
    ], 16);
    const eyeLens = makeMesh('sight_ocular_lens', eyeLensGeo, matLens, false);
    eyeLens.rotation.x = -Math.PI * 0.5;
    eyeLens.position.set(0, L.bodyCenterY - 0.008 * S, L.rearZ - 0.028 * S);
    animGroup.add(eyeLens);
    eyeLensGeo.dispose();

    // Rear angled telemetry OLED display bay above eyepiece
    const hudFrameGeo = makeRecessedPanel(0.088 * S, 0.044 * S, 0.018 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
    const hudFrame = markNamedPart(makeMesh('sight_rear_hud_bezel', hudFrameGeo, matMetal));
    hudFrame.position.set(0, L.bodyCenterY + L.bodyH * 0.36, L.rearZ - 0.004 * S);
    hudFrame.rotation.x = 0.24;
    animGroup.add(hudFrame);
    hudFrameGeo.dispose();

    mountSurfaceDecal('sight_rear_hud_screen', hudFrame, hudDecalMat, [0.072 * S, 0.030 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.002 * S, parent: hudFrame
    });

    // 6. Articulated Elevation & Windage Click Turrets + Battery Cap
    const turretElevPivot = markNamedPart(mountPivotAtLocal('turret_elev_pivot', animGroup, [0, L.baseH + L.bodyH + 0.016 * S, L.bodyD * 0.16], {
        role: 'dial_turret', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rTurret * 0.92, -0.010 * S], [L.rTurret * 1.06, 0.006 * S],
        [L.rTurret * 1.06, 0.028 * S], [L.rTurret * 0.90, 0.036 * S], [0, 0.038 * S]
    ], 16), 0.12);
    turretElevPivot.add(makeMesh('sight_elevation_turret', turretGeo, matMetal));

    const turretRingGeo = makeLatheProfile([
        [L.rTurret * 0.94, 0.002 * S], [L.rTurret * 1.10, 0.004 * S],
        [L.rTurret * 1.10, 0.011 * S], [L.rTurret * 0.94, 0.012 * S]
    ], 16);
    turretElevPivot.add(makeMesh('sight_elevation_zero_ring', turretRingGeo, matBrass));

    const turretWindPivot = markNamedPart(mountPivotAtLocal('turret_wind_pivot', animGroup, [-L.bodyW * 0.50 - 0.004 * S, L.bodyCenterY + 0.012 * S, L.bodyD * 0.16], {
        role: 'dial_turret', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
    }));
    const windMesh = makeMesh('sight_windage_turret', turretGeo, matMetal);
    windMesh.rotation.z = Math.PI * 0.5;
    turretWindPivot.add(windMesh);
    const windRing = makeMesh('sight_windage_zero_ring', turretRingGeo, matBrass);
    windRing.rotation.z = Math.PI * 0.5;
    turretWindPivot.add(windRing);
    turretGeo.dispose();
    turretRingGeo.dispose();

    // Right-side battery cap
    const battGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rBatt, -0.012 * S], [L.rBatt * 1.08, 0.008 * S],
        [L.rBatt * 1.04, 0.022 * S], [0, 0.024 * S]
    ], 14));
    const battCap = makeMesh('sight_battery_cap', battGeo, matRubber);
    battCap.rotation.z = Math.PI * 0.5;
    battCap.position.set(-L.bodyW * 0.50, L.bodyCenterY - 0.024 * S, L.bodyD * 0.30);
    animGroup.add(battCap);
    battGeo.dispose();

    // 7. Structure Knob 1: Asymmetric Left-Side Laser Rangefinder (LRF) Pod (+X)
    if (hasRangefinder) {
        const lrfX = L.bodyW * 0.50 + L.lrfW * 0.50 + 0.014 * S;
        const lrfY = L.bodyCenterY + 0.008 * S;
        const lrfZ = L.bodyD * 0.08;

        const bridgeGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.2);
        for (const [bi, bz] of [-1, 1].entries()) {
            const br = makeMesh(`sight_lrf_bracket_${bi + 1}`, bridgeGeo, matMetal);
            br.position.set(L.bodyW * 0.50 + 0.008 * S, lrfY, lrfZ + bz * (L.lrfD * 0.28));
            animGroup.add(br);
        }
        bridgeGeo.dispose();

        const lrfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lrfW, L.lrfH, L.lrfD, 0.012 * S, 2, 2.5), 0.12);
        const lrfPod = markNamedPart(makeMesh('sight_lrf_pod', lrfGeo, matBody));
        lrfPod.position.set(lrfX, lrfY, lrfZ);
        animGroup.add(lrfPod);
        lrfGeo.dispose();

        const lrfBezelGeo = makeLatheProfile([
            [0, -0.012 * S], [0.018 * S, -0.012 * S], [0.020 * S, 0.014 * S], [0.014 * S, 0.014 * S], [0, 0.006 * S]
        ], 14);
        const lrfEmitter = makeMesh('sight_lrf_emitter_bezel', lrfBezelGeo, matMetal);
        lrfEmitter.rotation.x = Math.PI * 0.5;
        lrfEmitter.position.set(lrfX, lrfY + 0.014 * S, lrfZ + L.lrfD * 0.50);
        animGroup.add(lrfEmitter);

        const lrfReceiver = makeMesh('sight_lrf_receiver_bezel', lrfBezelGeo, matMetal);
        lrfReceiver.rotation.x = Math.PI * 0.5;
        lrfReceiver.position.set(lrfX, lrfY - 0.018 * S, lrfZ + L.lrfD * 0.50);
        animGroup.add(lrfReceiver);
        lrfBezelGeo.dispose();

        const diodeGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
        const laserDiode = makeMesh('sight_lrf_laser_diode', diodeGeo, matCore, false);
        laserDiode.position.set(lrfX, lrfY + 0.014 * S, lrfZ + L.lrfD * 0.50 + 0.008 * S);
        animGroup.add(laserDiode);

        const rxLens = makeMesh('sight_lrf_rx_lens', diodeGeo, matLens, false);
        rxLens.position.set(lrfX, lrfY - 0.018 * S, lrfZ + L.lrfD * 0.50 + 0.008 * S);
        animGroup.add(rxLens);
        diodeGeo.dispose();
    }

    // 8. Structure Knob 2: Front Sunshade Shroud & Hinged Flip-Up Lens Cap
    if (hasSunshadeCap) {
        const shadeStartZ = L.frontZ + L.objLen - 0.012 * S;
        const shadeLen = 0.048 * S;
        const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rObj * 0.94, 0],
            [L.rObj * 1.12, 0.004 * S],
            [L.rObj * 1.14, shadeLen],
            [L.rObj * 0.96, shadeLen],
            [L.rObj * 0.92, 0.008 * S]
        ], 20), 0.12);
        const shade = markNamedPart(makeMesh('sight_objective_sunshade', shadeGeo, matBody));
        shade.rotation.x = Math.PI * 0.5;
        shade.position.set(0, L.bodyCenterY, shadeStartZ);
        animGroup.add(shade);
        shadeGeo.dispose();

        const hingeY = L.bodyCenterY + L.rObj * 1.16;
        const hingeZ = shadeStartZ + shadeLen - 0.006 * S;
        const hingeKnuckleGeo = makeLatheProfile([
            [0, -0.022 * S], [0.010 * S, -0.022 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const knuckle = makeMesh('sight_cap_hinge_knuckle', hingeKnuckleGeo, matMetal);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(0, hingeY, hingeZ);
        animGroup.add(knuckle);
        hingeKnuckleGeo.dispose();

        const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, [0, hingeY, hingeZ], {
            role: 'hinged_cover', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-135, 0] }, defaultOpenRatio: 0.85
        }));
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-2.05, 0, 0] });

        const capArmGeo = makeRoundedBox(0.020 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.2);
        const capArm = makeMesh('sight_cap_hinge_arm', capArmGeo, matRubber);
        capArm.position.set(0, -0.014 * S, 0.006 * S);
        lensCapOffset.add(capArm);
        capArmGeo.dispose();

        const capLidGeo = makeLatheProfile([
            [0, 0], [L.rObj * 1.16, 0], [L.rObj * 1.16, 0.016 * S], [L.rObj * 1.04, 0.020 * S], [0, 0.022 * S]
        ], 20);
        const capLid = markNamedPart(makeMesh('sight_flip_lens_cap', capLidGeo, matRubber));
        capLid.rotation.x = Math.PI * 0.5;
        capLid.position.set(0, -L.rObj * 1.16, 0);
        lensCapOffset.add(capLid);
        capLidGeo.dispose();
    }

    // 9. Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.topRailY, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_thermal_sight_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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