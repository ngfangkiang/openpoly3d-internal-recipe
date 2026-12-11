// Asset: tactical_flashlight | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi tactical flashlight with crenellated bezel, recessed parabolic reflector,
// LED core_pivot, asymmetric deep-carry clip, rail lug, and optional skinned wrist lanyard.

export const meta = {
    id: 'tactical_flashlight',
    name: 'Tactical Flashlight',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'tactical_light', 'energy_core'],
    sceneTags: ['flashlight', 'tactical', 'torch', 'scifi_trooper', 'gear', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'obsidian', options: ['obsidian', 'fde_tan', 'od_green', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.40, min: 0.32, max: 0.48, step: 0.04 },
        bezelStyle: { type: 'select', group: 'structure', default: 'crenellated_strike', options: ['crenellated_strike', 'smooth_flood', 'deep_thrower'] },
        hasWristLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Tactical', values: { finish: 'obsidian', accentColor: '', bodyLength: 0.40, bezelStyle: 'crenellated_strike', hasWristLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'EDC Pocket Torch', values: { finish: 'fde_tan', accentColor: '', bodyLength: 0.32, bezelStyle: 'smooth_flood', hasWristLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Searchlight', values: { finish: 'od_green', accentColor: '', bodyLength: 0.48, bezelStyle: 'deep_thrower', hasWristLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'High-Lumen Night Beam', values: { finish: 'obsidian', accentColor: '#00E5FF', bodyLength: 0.42, bezelStyle: 'crenellated_strike', hasWristLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Strobe Baton', values: { finish: 'rescue_amber', accentColor: '#FF9E2C', bodyLength: 0.44, bezelStyle: 'smooth_flood', hasWristLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_knife', 'tactical_radio_handset', 'night_vision_goggles', 'tactical_medkit_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['obsidian', 'fde_tan', 'od_green', 'rescue_amber'], 'obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.32, 0.48, 0.40);
    const bezelStyle = pick(options.bezelStyle, ['crenellated_strike', 'smooth_flood', 'deep_thrower'], 'crenellated_strike');
    const hasWristLanyard = options.hasWristLanyard !== undefined ? Boolean(options.hasWristLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bodyLength, bezelStyle, hasWristLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        obsidian: { body: '#343B44', metal: '#A8B4C2', grip: '#24282F', accent: '#D4A24C', lanyard: '#4A525D', glow: '#E6F7FF' },
        fde_tan: { body: '#9B8261', metal: '#5C5347', grip: '#352F29', accent: '#D4A24C', lanyard: '#6E5A42', glow: '#FFF3D1' },
        od_green: { body: '#465845', metal: '#8C968C', grip: '#272E28', accent: '#D4A24C', lanyard: '#3B4A3A', glow: '#D9FFEC' },
        rescue_amber: { body: '#D97B29', metal: '#3B424C', grip: '#24282F', accent: '#F2C14E', lanyard: '#C93B4B', glow: '#FFE5B4' }
    };
    const pal = PALETTES[finish] || PALETTES.obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = bodyLength * S;
    const rHeadVal = (bezelStyle === 'deep_thrower' ? 0.066 : bezelStyle === 'crenellated_strike' ? 0.056 : 0.048) * S;
    const L = strictLayout({
        S,
        totalLen,
        tailEndZ: -totalLen * 0.44,
        tailCapZ: -totalLen * 0.31,
        combatRingZ: -totalLen * 0.24,
        gripStartZ: -totalLen * 0.23,
        gripEndZ: totalLen * 0.13,
        switchStartZ: totalLen * 0.12,
        switchEndZ: totalLen * 0.27,
        heatStartZ: totalLen * 0.26,
        heatEndZ: totalLen * 0.39,
        headStartZ: totalLen * 0.38,
        headFrontZ: totalLen * 0.56,
        rGrip: 0.029 * S,
        rTail: 0.036 * S,
        rCombatRing: 0.047 * S,
        rSwitchCollar: 0.042 * S,
        rHeatSink: 0.046 * S,
        rHead: rHeadVal,
        rLens: rHeadVal * 0.78,
        rReflectorBack: rHeadVal * 0.26
    });
    const switchMidZ = (L.switchStartZ + L.switchEndZ) * 0.5;
    const switchLen = L.switchEndZ - L.switchStartZ;
    const lensZ = L.headFrontZ - 0.016 * S;
    const ledZ = L.headFrontZ - 0.048 * S;
    const flatHalfSwitch = L.rSwitchCollar * Math.cos(Math.PI / 8);

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const matBody = makeMat('mat_fl_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_fl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matReflector = makeMat('mat_fl_reflector', 'metal_hardware', {
        color: '#E6EEF5', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matBrass = makeMat('mat_fl_brass', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_fl_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLanyard = makeMat('mat_fl_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_fl_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matLed = makeMat('mat_fl_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fl_body) matByName.mat_fl_body.color.set(p.body);
        if (matByName.mat_fl_metal) matByName.mat_fl_metal.color.set(p.metal);
        if (matByName.mat_fl_grip) matByName.mat_fl_grip.color.set(p.grip);
        if (matByName.mat_fl_brass) matByName.mat_fl_brass.color.set(p.accent);
        if (matByName.mat_fl_lanyard) matByName.mat_fl_lanyard.color.set(p.lanyard);
        if (matByName.mat_fl_led) {
            matByName.mat_fl_led.color.set(g);
            setDayEmissive(matByName.mat_fl_led, g, 0.42);
            setNightEmissive(matByName.mat_fl_led, g, 1.85);
        }
    });

    // 1. Inner structural chassis tube (watertight lathe aligned +Y -> +Z)
    const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tailEndZ + 0.010 * S],
        [L.rGrip * 0.88, L.tailEndZ + 0.010 * S],
        [L.rGrip * 0.90, L.headStartZ + 0.020 * S],
        [0, L.headStartZ + 0.020 * S]
    ], 16, null, 28), 0.08);
    const coreMesh = markNamedPart(makeMesh('fl_chassis_core', coreGeo, matBody));
    coreMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 2. Sculpted knurled grip sleeve & traction ribs centered on z = 0
    const gripGeo = makeLatheProfile([
        [0, L.gripStartZ],
        [L.rGrip * 0.96, L.gripStartZ],
        [L.rGrip * 1.08, L.gripStartZ + 0.012 * S],
        [L.rGrip * 1.02, -0.020 * S],
        [L.rGrip * 1.06, 0.0],
        [L.rGrip * 1.02, 0.020 * S],
        [L.rGrip * 1.09, L.gripEndZ - 0.012 * S],
        [L.rGrip * 0.96, L.gripEndZ],
        [0, L.gripEndZ]
    ], 20, null, 26);
    const gripMesh = markNamedPart(makeMesh('fl_grip_sleeve', gripGeo, matGrip));
    gripMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const ribGeo = makeLatheProfile([
        [0, -0.005 * S], [L.rGrip * 1.12, -0.004 * S],
        [L.rGrip * 1.15, 0], [L.rGrip * 1.12, 0.004 * S], [0, 0.005 * S]
    ], 16, null, 24);
    for (let i = 0; i < 4; i++) {
        const t = (i + 0.5) / 4;
        const zPos = L.gripStartZ + 0.018 * S + t * (L.gripEndZ - L.gripStartZ - 0.036 * S);
        const rib = makeMesh(`fl_grip_ring_${i}`, ribGeo, matBody);
        rib.rotation.x = Math.PI * 0.5;
        rib.position.set(0, 0, zPos);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Octagonal anti-roll tactical combat ring
    const combatRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctagonPts(L.rCombatRing), 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
    ), 0.14);
    const combatRing = markNamedPart(makeMesh('fl_combat_ring', combatRingGeo, matMetal));
    combatRing.position.set(0, 0, L.combatRingZ);
    animGroup.add(combatRing);
    combatRingGeo.dispose();

    // 4. Stepped tailcap housing, protective tail-stand ears, and recessed rubber tail switch
    const tailGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tailEndZ],
        [L.rTail * 0.88, L.tailEndZ],
        [L.rTail, L.tailEndZ + 0.008 * S],
        [L.rTail, L.tailCapZ - 0.010 * S],
        [L.rTail * 0.92, L.tailCapZ],
        [0, L.tailCapZ]
    ], 18, null, 28), 0.12);
    const tailMesh = markNamedPart(makeMesh('fl_tailcap_body', tailGeo, matBody));
    tailMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.034 * S, 0.026 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`fl_tail_guard_${sx > 0 ? 'l' : 'r'}`, earGeo, matBody);
        ear.position.set(sx * (L.rTail * 0.78), 0, L.tailEndZ - 0.006 * S);
        animGroup.add(ear);
    }
    earGeo.dispose();

    const tailBtnGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rTail * 0.44, -0.009 * S],
        [L.rTail * 0.54, 0.002 * S],
        [L.rTail * 0.54, 0.012 * S],
        [0, 0.012 * S]
    ], 16, null, 24);
    const tailBtn = markNamedPart(makeMesh('fl_tail_switch', tailBtnGeo, matGrip));
    tailBtn.rotation.x = Math.PI * 0.5;
    tailBtn.position.set(0, 0, L.tailEndZ);
    animGroup.add(tailBtn);
    tailBtnGeo.dispose();

    // 5. Chunky octagonal switch & telemetry collar
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctagonPts(L.rSwitchCollar), switchLen, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
    ), 0.14);
    const switchCollar = markNamedPart(makeMesh('fl_switch_collar', collarGeo, matBody));
    switchCollar.position.set(0, 0, switchMidZ);
    animGroup.add(switchCollar);
    collarGeo.dispose();

    // Top recessed tactical mode switch boss (+Y)
    const switchBossGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        0.028 * S, 0.014 * S, 0.036 * S, 0.005 * S, 0.005 * S, 0.002 * S, { face: '+y' }
    ), 0.12);
    const switchBoss = markNamedPart(makeMesh('fl_top_switch_housing', switchBossGeo, matMetal));
    switchBoss.position.set(0, flatHalfSwitch + 0.002 * S, switchMidZ);
    animGroup.add(switchBoss);
    switchBossGeo.dispose();

    const switchBtnGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.022 * S, 0.003 * S, 2, 2.4);
    const switchBtn = markNamedPart(makeMesh('fl_top_switch_btn', switchBtnGeo, matGrip));
    switchBtn.position.set(0, flatHalfSwitch + 0.008 * S, switchMidZ);
    animGroup.add(switchBtn);
    switchBtnGeo.dispose();

    const statusLedGeo = makeRoundedBox(0.012 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 2, 2.2);
    const statusLed = makeMesh('fl_status_led', statusLedGeo, matLed, false);
    statusLed.position.set(0, flatHalfSwitch + 0.010 * S, switchMidZ + 0.012 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    // Telemetry & spec decal mounted cleanly on unobstructed -X flat of switchCollar
    const specDecalMat = makeCanvasDecal('mat_fl_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TAC-1800', w * 0.5, h * 0.38, w - 36);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = b < 3 ? '#00E5FF' : '#3E4856';
            ctx2d.fillRect(36 + b * 48, h * 0.56, 36, 44);
        }
        ctx2d.fillStyle = '#A8B4C2';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('IP68 // LED', w * 0.5, h * 0.88, w - 36);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, transparent: false });
    mountSurfaceDecal('fl_telemetry_decal', switchCollar, specDecalMat, [switchLen * 0.72, 0.024 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Stepped cooling fin stack
    const finSpan = L.heatEndZ - L.heatStartZ;
    const finCount = 4;
    const finThick = 0.008 * S;
    for (let i = 0; i < finCount; i++) {
        const u = i / (finCount - 1);
        const rFin = L.rHeatSink * (0.94 + u * 0.14);
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeOctagonPts(rFin), finThick, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
        ), 0.12);
        const finMesh = makeMesh(`fl_cooling_fin_${i}`, finGeo, i % 2 === 0 ? matBody : matMetal);
        finMesh.position.set(0, 0, L.heatStartZ + 0.008 * S + u * (finSpan - 0.016 * S));
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    // 7. Flared optical head housing with recessed parabolic reflector cup (watertight lathe)
    const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headStartZ],
        [L.rHeatSink * 0.86, L.headStartZ],
        [L.rHead * 0.92, L.headStartZ + 0.014 * S],
        [L.rHead, L.headStartZ + 0.032 * S],
        [L.rHead, L.headFrontZ - 0.006 * S],
        [L.rHead * 0.94, L.headFrontZ],
        [L.rLens, L.headFrontZ],
        [L.rLens, lensZ],
        [L.rReflectorBack, ledZ],
        [0, ledZ]
    ], 24, null, 28), 0.14);
    const headMesh = markNamedPart(makeMesh('fl_head_housing', headGeo, matBody));
    headMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(headMesh);
    headGeo.dispose();

    // Bright parabolic reflector mirror liner seated inside cavity
    const reflGeo = makeLatheProfile([
        [0, ledZ + 0.003 * S],
        [L.rReflectorBack * 0.94, ledZ + 0.003 * S],
        [L.rLens * 0.94, lensZ - 0.003 * S],
        [L.rLens * 0.90, lensZ - 0.003 * S],
        [L.rReflectorBack * 0.86, ledZ + 0.005 * S],
        [0, ledZ + 0.005 * S]
    ], 24, null, 20);
    const reflMesh = markNamedPart(makeMesh('fl_reflector_cup', reflGeo, matReflector));
    reflMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(reflMesh);
    reflGeo.dispose();

    // 8. LED emitter core under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, ledZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pcbGeo = makeLatheProfile([
        [0, -0.003 * S], [L.rReflectorBack * 0.82, -0.003 * S],
        [L.rReflectorBack * 0.78, 0.002 * S], [0, 0.002 * S]
    ], 12, null, 24);
    const pcbMesh = makeMesh('fl_led_pcb', pcbGeo, matBrass);
    pcbMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(pcbMesh);
    pcbGeo.dispose();

    const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rReflectorBack * 0.62, 1)));
    const ledMesh = makeMesh('fl_led_emitter', ledGeo, matLed, false);
    ledMesh.scale.set(1, 1, 0.65);
    ledMesh.position.set(0, 0, 0.004 * S);
    corePivot.add(ledMesh);
    ledGeo.dispose();

    // 9. Recessed convex optical TIR glass lens
    const lensGeo = makeLatheProfile([
        [0, -0.003 * S],
        [L.rLens * 0.96, -0.003 * S],
        [L.rLens * 0.96, 0.002 * S],
        [L.rLens * 0.55, 0.006 * S],
        [0, 0.007 * S]
    ], 22, null, 20);
    const lensMesh = markNamedPart(makeMesh('fl_optical_lens', lensGeo, matGlass, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, 0, lensZ);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // 10. Structural bezel style variants (adds/removes meshes; keeps +Z bore corridor 100% clear)
    let muzzleZ = L.headFrontZ + 0.006 * S;
    if (bezelStyle === 'crenellated_strike') {
        const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rLens * 1.01, L.headFrontZ - 0.006 * S],
            [L.rHead * 1.04, L.headFrontZ - 0.006 * S],
            [L.rHead * 1.04, L.headFrontZ + 0.006 * S],
            [L.rLens * 1.01, L.headFrontZ + 0.006 * S],
            [L.rLens * 1.01, L.headFrontZ - 0.006 * S]
        ], 24, null, 28), 0.14);
        const crownRing = markNamedPart(makeMesh('fl_strike_ring', crownRingGeo, matMetal));
        crownRing.rotation.x = Math.PI * 0.5;
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.011 * S, 0.022 * S, 0.003 * S, 2, 2.3), 0.14);
        const rTooth = (L.rHead + L.rLens) * 0.50;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 + Math.PI / 6;
            const tooth = makeMesh(`fl_strike_tooth_${i}`, toothGeo, matMetal);
            tooth.position.set(Math.cos(ang) * rTooth, Math.sin(ang) * rTooth, L.headFrontZ + 0.008 * S);
            tooth.rotation.z = ang + Math.PI * 0.5;
            animGroup.add(tooth);
        }
        toothGeo.dispose();
        muzzleZ = L.headFrontZ + 0.022 * S;
    } else if (bezelStyle === 'deep_thrower') {
        const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rLens * 1.02, L.headFrontZ - 0.010 * S],
            [L.rHead * 1.08, L.headFrontZ - 0.010 * S],
            [L.rHead * 1.10, L.headFrontZ + 0.028 * S],
            [L.rLens * 1.06, L.headFrontZ + 0.032 * S],
            [L.rLens * 1.02, L.headFrontZ + 0.026 * S],
            [L.rLens * 1.02, L.headFrontZ - 0.010 * S]
        ], 24, null, 28), 0.14);
        const shroud = markNamedPart(makeMesh('fl_thrower_shroud', shroudGeo, matMetal));
        shroud.rotation.x = Math.PI * 0.5;
        animGroup.add(shroud);
        shroudGeo.dispose();

        const ribHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.056 * S, 0.003 * S, 2, 2.4), 0.12);
        for (let i = 0; i < 4; i++) {
            const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
            const hRib = makeMesh(`fl_head_rib_${i}`, ribHeadGeo, matBrass);
            hRib.position.set(Math.cos(ang) * (L.rHead * 0.96), Math.sin(ang) * (L.rHead * 0.96), L.headFrontZ - 0.016 * S);
            hRib.rotation.z = ang + Math.PI * 0.5;
            animGroup.add(hRib);
        }
        ribHeadGeo.dispose();
        muzzleZ = L.headFrontZ + 0.034 * S;
    } else {
        const bumperGeo = makeLatheProfile([
            [L.rLens * 1.01, L.headFrontZ - 0.010 * S],
            [L.rHead * 1.05, L.headFrontZ - 0.010 * S],
            [L.rHead * 1.05, L.headFrontZ + 0.006 * S],
            [L.rLens * 1.01, L.headFrontZ + 0.008 * S],
            [L.rLens * 1.01, L.headFrontZ - 0.010 * S]
        ], 24, null, 24);
        const bumper = markNamedPart(makeMesh('fl_flood_bumper', bumperGeo, matGrip));
        bumper.rotation.x = Math.PI * 0.5;
        animGroup.add(bumper);
        bumperGeo.dispose();
        muzzleZ = L.headFrontZ + 0.010 * S;
    }

    // 11. Asymmetric deep-carry spring-steel pocket clip (+X side) & Torx bolts
    const clipLen = L.gripEndZ - L.gripStartZ + 0.020 * S;
    const clipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.024 * S, 0.003 * S, 2, 2.4), 0.12);
    const clipMount = markNamedPart(makeMesh('fl_pocket_clip_mount', clipMountGeo, matMetal));
    clipMount.position.set(flatHalfSwitch + 0.003 * S, 0, switchMidZ - 0.006 * S);
    animGroup.add(clipMount);
    clipMountGeo.dispose();

    const clipArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.016 * S, clipLen, 0.002 * S, 2, 2.4), 0.12);
    const clipArm = markNamedPart(makeMesh('fl_pocket_clip_arm', clipArmGeo, matMetal));
    clipArm.position.set(flatHalfSwitch + 0.010 * S, 0, switchMidZ - clipLen * 0.5);
    animGroup.add(clipArm);
    clipArmGeo.dispose();

    const clipTipGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    const clipTip = makeMesh('fl_pocket_clip_tip', clipTipGeo, matMetal);
    clipTip.position.set(flatHalfSwitch + 0.013 * S, 0, switchMidZ - clipLen + 0.006 * S);
    clipTip.rotation.y = 0.28;
    animGroup.add(clipTip);
    clipTipGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.006 * S, 6);
    for (const sy of [-1, 1]) {
        const bolt = makeMesh(`fl_clip_bolt_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(flatHalfSwitch + 0.010 * S, sy * 0.006 * S, switchMidZ - 0.006 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 12. Under-lug Picatinny rail clamp (-Y bottom of switch collar) & thumbscrew nut
    const railLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, switchLen * 0.84, 0.003 * S, 2, 2.4), 0.12);
    const railLug = markNamedPart(makeMesh('fl_rail_mount', railLugGeo, matMetal));
    railLug.position.set(0, -(flatHalfSwitch + 0.004 * S), switchMidZ);
    animGroup.add(railLug);
    railLugGeo.dispose();

    const thumbNutGeo = makeLatheProfile([
        [0, -0.006 * S], [0.009 * S, -0.005 * S], [0.009 * S, 0.005 * S], [0, 0.006 * S]
    ], 10, null, 24);
    const thumbNut = makeMesh('fl_rail_clamp_nut', thumbNutGeo, matBrass);
    thumbNut.rotation.z = Math.PI * 0.5;
    thumbNut.position.set(-0.016 * S, -(flatHalfSwitch + 0.005 * S), switchMidZ);
    animGroup.add(thumbNut);
    thumbNutGeo.dispose();

    // 13. Optional tailcap lanyard ring & skinned paracord wrist strap
    if (hasWristLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
        const lanyardRing = makeMesh('fl_lanyard_ring', ringGeo, matMetal);
        lanyardRing.rotation.y = Math.PI * 0.5;
        lanyardRing.position.set(0, -L.rTail * 0.72, L.tailEndZ - 0.006 * S);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.rTail * 0.88, L.tailEndZ - 0.012 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('fl_wrist_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.055 * S, -0.022 * S],
            [0.010 * S, -0.125 * S, -0.036 * S]
        ], [0.010 * S, 0.014 * S, 0.008 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.42
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const beadGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.3);
        const beadMesh = makeMesh('fl_lanyard_bead', beadGeo, matBrass);
        beadMesh.position.set(0, 0, 0);
        lanyard.bones[1].add(beadMesh);
        beadGeo.dispose();
    }

    // 14. Standard sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, 0, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_flashlight_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}