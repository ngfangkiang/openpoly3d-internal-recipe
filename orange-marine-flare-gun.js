// Asset: orange_marine_flare_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'orange_marine_flare_gun',
    name: 'Orange Marine Flare Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'break_action_barrel', 'emergency_signal'],
    sceneTags: ['weapon', 'flare_gun', 'marine', 'rescue', 'nautical', 'signal', 'pistol', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'solas_orange', options: ['solas_orange', 'coastguard_red', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasSideShellCarrier: { type: 'boolean', group: 'structure', default: true },
        hasWristLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SOLAS Rescue Flare Gun', values: { finish: 'solas_orange', accentColor: '', barrelLength: 0.26, hasSideShellCarrier: true, hasWristLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lifeboat Launcher', values: { finish: 'hazard_yellow', accentColor: '', barrelLength: 0.20, hasSideShellCarrier: false, hasWristLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Coastguard 37mm', values: { finish: 'coastguard_red', accentColor: '', barrelLength: 0.34, hasSideShellCarrier: true, hasWristLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Distress Beacon', values: { finish: 'solas_orange', accentColor: '#FF5A1F', barrelLength: 0.28, hasSideShellCarrier: true, hasWristLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Deck Signal', values: { finish: 'hazard_yellow', accentColor: '#00E5FF', barrelLength: 0.24, hasSideShellCarrier: false, hasWristLanyard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['marine_flare_cartridge_pack', 'solas_rescue_life_ring', 'waterproof_marine_radio', 'coastguard_utility_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['solas_orange', 'coastguard_red', 'hazard_yellow'], 'solas_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.20, 0.34, 0.26);
    const hasSideShellCarrier = options.hasSideShellCarrier !== undefined ? Boolean(options.hasSideShellCarrier) : true;
    const hasWristLanyard = options.hasWristLanyard !== undefined ? Boolean(options.hasWristLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, hasSideShellCarrier, hasWristLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        solas_orange: { body: '#F25C19', rubber: '#2B313A', iron: '#3A424D', brass: '#D4A24C', solas: '#EEF5FB', shell: '#C93B4B', lanyard: '#F5C542', glow: '#FF6A1A' },
        coastguard_red: { body: '#D93829', rubber: '#252B33', iron: '#363E48', brass: '#D4A24C', solas: '#F4F7FA', shell: '#F28C28', lanyard: '#EEF5FB', glow: '#FF7B29' },
        hazard_yellow: { body: '#EAB308', rubber: '#262B32', iron: '#343B44', brass: '#C89B46', solas: '#EEF5FB', shell: '#C93B4B', lanyard: '#F25C19', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.solas_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLen = barrelLength * S;
    const breechZ = 0.048 * S;
    const muzzleZ = breechZ + barrelLen;
    const L = strictLayout({
        S,
        gripW: 0.044 * S,
        recW: 0.056 * S,
        recH: 0.088 * S,
        recLen: 0.162 * S,
        recY: 0.086 * S,
        recZ: 0.032 * S,
        breechZ,
        barrelLen,
        muzzleZ,
        barrelY: 0.110 * S,
        rBarrel: 0.029 * S,
        rBreech: 0.036 * S,
        rMuzzle: 0.041 * S,
        rBore: 0.021 * S,
        hingeY: 0.064 * S,
        hingeZ: 0.106 * S,
        hammerY: 0.098 * S,
        hammerZ: -0.034 * S,
        triggerY: 0.046 * S,
        triggerZ: 0.054 * S,
        buttY: -0.078 * S,
        buttZ: -0.028 * S,
        hasSideShellCarrier,
        hasWristLanyard
    });

    const matBody = makeMat('mat_flare_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matRubber = makeMat('mat_flare_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matIron = makeMat('mat_flare_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSolas = makeMat('mat_flare_solas', 'secondary_trim', {
        color: pal.solas, roughness: 0.16, metalness: 0.28,
        emissive: pal.solas, emissiveIntensity: nightMode ? 0.28 : 0.0,
        dayEmissive: pal.solas, dayEmissiveIntensity: 0.0, nightEmissive: pal.solas, nightEmissiveIntensity: 0.28
    });
    const matShell = makeMat('mat_flare_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.56, metalness: 0.04, microKind: 'rubber'
    });
    const matLanyard = makeMat('mat_flare_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBeacon = makeMat('mat_flare_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.solas_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flare_body) matByName.mat_flare_body.color.set(p.body);
        if (matByName.mat_flare_rubber) matByName.mat_flare_rubber.color.set(p.rubber);
        if (matByName.mat_flare_iron) matByName.mat_flare_iron.color.set(p.iron);
        if (matByName.mat_flare_brass) matByName.mat_flare_brass.color.set(p.brass);
        if (matByName.mat_flare_shell) matByName.mat_flare_shell.color.set(p.shell);
        if (matByName.mat_flare_lanyard) matByName.mat_flare_lanyard.color.set(p.lanyard);
        if (matByName.mat_flare_solas) {
            matByName.mat_flare_solas.color.set(p.solas);
            setDayEmissive(matByName.mat_flare_solas, p.solas, 0.0);
            setNightEmissive(matByName.mat_flare_solas, p.solas, 0.28);
        }
        if (matByName.mat_flare_beacon) {
            matByName.mat_flare_beacon.color.set(g);
            setDayEmissive(matByName.mat_flare_beacon, g, 0.35);
            setNightEmissive(matByName.mat_flare_beacon, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip (Grip Center strictly at [0, 0, 0]) ----
    const gripProfile = [
        [-0.048 * S, -0.074 * S],
        [0.012 * S, -0.076 * S],
        [0.028 * S, -0.038 * S],
        [0.024 * S, -0.014 * S],
        [0.032 * S, 0.012 * S],
        [0.034 * S, 0.056 * S],
        [-0.022 * S, 0.060 * S],
        [-0.036 * S, 0.018 * S],
        [-0.044 * S, -0.028 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, L.gripW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const gripMesh = markNamedPart(makeMesh('flare_grip_frame', gripGeo, matBody));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const panelProfile = [
        [-0.032 * S, -0.058 * S],
        [0.006 * S, -0.058 * S],
        [0.018 * S, 0.036 * S],
        [-0.018 * S, 0.040 * S]
    ];
    const panelGeo = makeBeveledExtrude(panelProfile, 0.008 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    });
    const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.006 * S, 6);
    screwGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gPanel = makeMesh(`flare_grip_panel_${tag}`, panelGeo, matRubber);
        gPanel.position.set(sx * (L.gripW * 0.5 + 0.001 * S), 0, 0);
        animGroup.add(gPanel);
        for (const [idx, [sy, sz]] of [[-0.038 * S, -0.012 * S], [0.022 * S, 0.001 * S]].entries()) {
            const screw = makeMesh(`flare_grip_screw_${tag}_${idx}`, screwGeo, matBrass);
            screw.position.set(sx * (L.gripW * 0.5 + 0.0055 * S), sy, sz);
            animGroup.add(screw);
        }
    }
    panelGeo.dispose();
    screwGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.12, 0.018 * S, 0.072 * S, 0.006 * S, 2, 2.4));
    const buttCap = markNamedPart(makeMesh('flare_butt_cap', buttGeo, matRubber));
    buttCap.position.set(0, L.buttY + 0.004 * S, L.buttZ + 0.010 * S);
    buttCap.rotation.x = 0.08;
    animGroup.add(buttCap);
    buttGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 6, 12);
    const lanyardBail = makeMesh('flare_lanyard_bail', bailGeo, matIron);
    lanyardBail.position.set(0, L.buttY - 0.006 * S, L.buttZ - 0.008 * S);
    lanyardBail.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardBail);
    bailGeo.dispose();

    // ---- 2. Oversized Gloved Trigger Guard & Trigger Pivot ----
    const guardTubeGeo = makeTaperedTube([
        [0, -0.014 * S, 0.016 * S],
        [0, -0.014 * S, 0.068 * S],
        [0, 0.004 * S, 0.098 * S],
        [0, 0.046 * S, 0.104 * S],
        [0, 0.058 * S, 0.096 * S]
    ], 0.0075 * S, 16, 8, { profile: 'rect', aspect: 1.5, normalHint: [1, 0, 0] });
    const triggerGuard = markNamedPart(makeMesh('flare_trigger_guard', guardTubeGeo, matBody));
    animGroup.add(triggerGuard);
    guardTubeGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerY, L.triggerZ], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 26] }
    }));
    const triggerGeo = makeBeveledExtrude([
        [-0.004 * S, 0.010 * S],
        [0.010 * S, 0.008 * S],
        [0.016 * S, -0.016 * S],
        [0.006 * S, -0.036 * S],
        [-0.004 * S, -0.032 * S],
        [0.004 * S, -0.014 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const triggerBlade = makeMesh('flare_trigger_blade', triggerGeo, matIron);
    triggerPivot.add(triggerBlade);
    triggerGeo.dispose();

    // ---- 3. Receiver Frame, Inner Breech Block, Safety, Hammer & Decals ----
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.011 * S, 2, 2.5));
    const receiverMesh = markNamedPart(makeMesh('flare_receiver_body', recGeo, matBody));
    receiverMesh.position.set(0, L.recY, L.recZ);
    animGroup.add(receiverMesh);
    recGeo.dispose();

    const breechCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.82, L.recH * 0.88, 0.054 * S, 0.008 * S, 2, 2.4));
    const breechCore = makeMesh('flare_breech_block', breechCoreGeo, matIron);
    breechCore.position.set(0, L.recY + 0.012 * S, L.breechZ - 0.008 * S);
    animGroup.add(breechCore);
    breechCoreGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const recessGeo = makeRecessedPanel(0.014 * S, 0.044 * S, 0.056 * S, 0.007 * S, 0.004 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const cheekPanel = makeMesh(`flare_receiver_cheek_${tag}`, recessGeo, matRubber);
        cheekPanel.position.set(sx * (L.recW * 0.5 + 0.002 * S), L.recY - 0.012 * S, 0.072 * S);
        animGroup.add(cheekPanel);
        recessGeo.dispose();
    }

    const solasDecalMat = makeCanvasDecal('mat_flare_solas_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5C542';
        for (let i = -h; i < w; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i + 20 + 28, 34);
            ctx2d.lineTo(i + 28, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SOLAS 26.5MM', w * 0.5, 96, w - 36);
        ctx2d.fillStyle = '#FF7B29';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('DISTRESS SIGNAL · 45°', w * 0.5, 142, w - 36);
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('MARINE GRADE · WP-IP68', w * 0.5, 180, w - 36);
    }, { width: 512, height: 210, roughness: 0.34, metalness: 0.14 });

    mountSurfaceDecal('flare_stencil_l', receiverMesh, solasDecalMat, [0.082 * S, 0.034 * S], {
        face: '+x', offsetUV: [-0.028 * S, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('flare_stencil_r', receiverMesh, solasDecalMat, [0.082 * S, 0.034 * S], {
        face: '-x', offsetUV: [0.028 * S, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const safetyGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.recW + 0.014 * S, 8);
    safetyGeo.rotateZ(Math.PI * 0.5);
    const safetyPin = makeMesh('flare_safety_crossbolt', safetyGeo, matIron);
    safetyPin.position.set(0, L.recY - 0.020 * S, -0.012 * S);
    animGroup.add(safetyPin);
    safetyGeo.dispose();

    const safetyRingGeo = new THREE.TorusGeometry(0.0085 * S, 0.0024 * S, 6, 12);
    safetyRingGeo.rotateY(Math.PI * 0.5);
    const safetyRing = makeMesh('flare_safety_ring', safetyRingGeo, matBeacon, false);
    safetyRing.position.set(L.recW * 0.5 + 0.005 * S, L.recY - 0.020 * S, -0.012 * S);
    animGroup.add(safetyRing);
    safetyRingGeo.dispose();

    const latchPivot = markNamedPart(mountPivotAtLocal('breech_latch_pivot', animGroup, [0, L.recY + L.recH * 0.5 + 0.002 * S, 0.018 * S], {
        role: 'breech_release', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 0] }
    }));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.4));
    const latchMesh = makeMesh('flare_breech_latch', latchGeo, matIron);
    latchMesh.position.set(0, 0.004 * S, -0.006 * S);
    latchPivot.add(latchMesh);
    latchGeo.dispose();

    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, L.hammerY, L.hammerZ], {
        role: 'firing_hammer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-46, 0] }
    }));
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, -0.012 * S],
        [0.012 * S, -0.010 * S],
        [0.014 * S, 0.024 * S],
        [-0.014 * S, 0.038 * S],
        [-0.028 * S, 0.034 * S],
        [-0.026 * S, 0.022 * S],
        [-0.008 * S, 0.012 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const hammerMesh = makeMesh('flare_hammer_spur', hammerGeo, matIron);
    hammerPivot.add(hammerMesh);
    hammerGeo.dispose();

    // ---- 4. Core Chamber-Loaded Distress Beacon (core_pivot) ----
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.028 * S, 0.004 * S, 2, 2.4));
    const coreBezel = makeMesh('flare_beacon_bezel', bezelGeo, matBrass);
    coreBezel.position.set(0, L.recY + L.recH * 0.5 + 0.003 * S, 0.048 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recY + L.recH * 0.5 + 0.012 * S, 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    corePivot.add(makeMesh('flare_beacon_gem', beaconGeo, matBeacon, false));
    beaconGeo.dispose();

    // ---- 5. Break-Action Flared Marine Barrel (barrel_hinge_pivot) ----
    const barrelHingePivot = markNamedPart(mountPivotAtLocal('barrel_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'break_action_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 58] }
    }));

    const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.recW * 1.06, 12);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    const hingeKnuckle = makeMesh('flare_hinge_knuckle', knuckleGeo, matIron);
    barrelHingePivot.add(hingeKnuckle);
    knuckleGeo.dispose();

    const boltCapGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 6);
    boltCapGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`flare_hinge_bolt_${sx > 0 ? 'l' : 'r'}`, boltCapGeo, matBrass);
        cap.position.set(sx * (L.recW * 0.53 + 0.003 * S), 0, 0);
        barrelHingePivot.add(cap);
    }
    boltCapGeo.dispose();

    const bLocY = L.barrelY - L.hingeY;
    const bLocZ = L.breechZ - L.hingeZ;

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    const barrelLug = makeMesh('flare_barrel_lug', lugGeo, matBody);
    barrelLug.position.set(0, bLocY - 0.028 * S, 0);
    barrelHingePivot.add(barrelLug);
    lugGeo.dispose();

    const bl = L.barrelLen;
    const barrelProfile = [
        [0, 0],
        [L.rBreech, 0],
        [L.rBreech, 0.046 * S],
        [L.rBarrel * 1.08, 0.058 * S],
        [L.rBarrel, 0.072 * S],
        [L.rBarrel * 1.12, 0.080 * S],
        [L.rBarrel * 1.12, 0.092 * S],
        [L.rBarrel, 0.098 * S],
        [L.rBarrel, bl * 0.56],
        [L.rBarrel * 1.12, bl * 0.59],
        [L.rBarrel * 1.12, bl * 0.64],
        [L.rBarrel, bl * 0.67],
        [L.rBarrel * 1.04, bl - 0.046 * S],
        [L.rMuzzle, bl - 0.022 * S],
        [L.rMuzzle, bl - 0.004 * S],
        [L.rMuzzle * 0.88, bl],
        [L.rBore * 1.12, bl],
        [L.rBore, bl - 0.012 * S],
        [L.rBore * 0.94, bl - 0.056 * S],
        [0, bl - 0.056 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 22), 0.10);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('flare_main_barrel', barrelGeo, matBody));
    barrelMesh.position.set(0, bLocY, bLocZ);
    barrelHingePivot.add(barrelMesh);
    barrelGeo.dispose();

    // High-visibility SOLAS reflective bands around mid-barrel
    const bandGeo = makeLatheProfile([
        [0, -0.009 * S],
        [L.rBarrel + 0.0028 * S, -0.009 * S],
        [L.rBarrel + 0.0038 * S, 0],
        [L.rBarrel + 0.0028 * S, 0.009 * S],
        [0, 0.009 * S]
    ], 20);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zFrac] of [0.46, 0.74].entries()) {
        const band = makeMesh(`flare_solas_band_${idx}`, bandGeo, matSolas);
        band.position.set(0, bLocY, bLocZ + bl * zFrac);
        barrelHingePivot.add(band);
    }
    bandGeo.dispose();

    // Ventilated top sight rib + rear notch + glowing front sight (strictly above bore, z <= muzzleZ - 0.016*S)
    const ribLen = bl - 0.058 * S;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, ribLen, 0.003 * S, 2, 2.4));
    const topRib = markNamedPart(makeMesh('flare_top_sight_rib', ribGeo, matIron));
    topRib.position.set(0, bLocY + L.rBarrel + 0.011 * S, bLocZ + 0.036 * S + ribLen * 0.5);
    barrelHingePivot.add(topRib);
    ribGeo.dispose();

    const postGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const u = 0.18 + i * 0.32;
        const post = makeMesh(`flare_rib_post_${i}`, postGeo, matIron);
        post.position.set(0, bLocY + L.rBarrel + 0.004 * S, bLocZ + 0.036 * S + ribLen * u);
        barrelHingePivot.add(post);
    }
    postGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S],
        [0.005 * S, 0.014 * S], [0.004 * S, 0.006 * S],
        [-0.004 * S, 0.006 * S], [-0.005 * S, 0.014 * S], [-0.014 * S, 0.014 * S]
    ], 0.014 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    const rearSight = makeMesh('flare_rear_sight', rearSightGeo, matIron);
    rearSight.position.set(0, bLocY + L.rBreech + 0.002 * S, bLocZ + 0.022 * S);
    barrelHingePivot.add(rearSight);
    rearSightGeo.dispose();

    const frontBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.024 * S, 0.003 * S, 2, 2.4));
    const frontSightBase = makeMesh('flare_front_sight_base', frontBaseGeo, matIron);
    frontSightBase.position.set(0, bLocY + L.rMuzzle + 0.004 * S, bLocZ + bl - 0.024 * S);
    barrelHingePivot.add(frontSightBase);
    frontBaseGeo.dispose();

    const frontDotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const frontDot = makeMesh('flare_front_sight_dot', frontDotGeo, matBeacon, false);
    frontDot.position.set(0, bLocY + L.rMuzzle + 0.011 * S, bLocZ + bl - 0.034 * S);
    barrelHingePivot.add(frontDot);
    frontDotGeo.dispose();

    // ---- 6. Asymmetric +X Side 2-Round Spare Flare Cartridge Carrier ----
    if (L.hasSideShellCarrier) {
        const carrierZ = bLocZ + 0.088 * S;
        const carrierX = L.rBarrel + 0.014 * S;
        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.048 * S, 0.068 * S, 0.006 * S, 2, 2.4));
        const saddle = markNamedPart(makeMesh('flare_shell_carrier', saddleGeo, matRubber));
        saddle.position.set(carrierX - 0.006 * S, bLocY - 0.002 * S, carrierZ);
        barrelHingePivot.add(saddle);
        saddleGeo.dispose();

        const clampBoltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.006 * S, 6);
        clampBoltGeo.rotateZ(Math.PI * 0.5);
        for (const sz of [-0.020 * S, 0.020 * S]) {
            const cBolt = makeMesh(`flare_carrier_bolt_${sz > 0 ? 'f' : 'b'}`, clampBoltGeo, matBrass);
            cBolt.position.set(carrierX + 0.008 * S, bLocY - 0.002 * S, carrierZ + sz);
            barrelHingePivot.add(cBolt);
        }
        clampBoltGeo.dispose();

        const rShell = 0.0125 * S;
        const shellBodyGeo = makeLatheProfile([
            [0, 0], [rShell, 0], [rShell, 0.054 * S], [rShell * 0.82, 0.060 * S], [0, 0.060 * S]
        ], 14);
        shellBodyGeo.rotateX(Math.PI * 0.5);

        const shellRimGeo = makeLatheProfile([
            [0, -0.004 * S], [rShell * 1.18, -0.004 * S], [rShell * 1.18, 0.004 * S],
            [rShell * 1.04, 0.005 * S], [rShell * 1.04, 0.014 * S], [0, 0.014 * S]
        ], 14);
        shellRimGeo.rotateX(Math.PI * 0.5);

        const capTipGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [idx, dy] of [-0.015 * S, 0.015 * S].entries()) {
            const sBaseZ = carrierZ - 0.032 * S;
            const sX = carrierX + 0.010 * S;
            const rim = makeMesh(`flare_spare_rim_${idx}`, shellRimGeo, matBrass);
            rim.position.set(sX, bLocY + dy, sBaseZ);
            barrelHingePivot.add(rim);

            const body = makeMesh(`flare_spare_shell_${idx}`, shellBodyGeo, matShell);
            body.position.set(sX, bLocY + dy, sBaseZ + 0.008 * S);
            barrelHingePivot.add(body);

            const tip = makeMesh(`flare_spare_tip_${idx}`, capTipGeo, matBeacon, false);
            tip.position.set(sX, bLocY + dy, sBaseZ + 0.066 * S);
            barrelHingePivot.add(tip);
        }
        shellBodyGeo.dispose();
        shellRimGeo.dispose();
        capTipGeo.dispose();
    }

    // ---- 7. Skinned Marine Wrist Lanyard (<= 0.145m) ----
    if (L.hasWristLanyard) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.buttY - 0.012 * S, L.buttZ - 0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-48, 48], z: [-48, 48] }
        }));
        const lanyard = makeSkinnedTube('flare_wrist_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.058 * S, -0.012 * S],
            [0.014 * S, -0.128 * S, -0.020 * S]
        ], [0.0065 * S, 0.0075 * S, 0.0060 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
        const toggleGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const toggleBead = makeMesh('flare_lanyard_toggle', toggleGeo, matRubber);
        toggleBead.position.set(...lanyard.tipLocalPos);
        lanyard.tipBone.add(toggleBead);
        toggleGeo.dispose();
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', barrelHingePivot, [0, bLocY, bLocZ + L.barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', barrelHingePivot, [0, bLocY + L.rBarrel + 0.016 * S, bLocZ + 0.095 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([receiverMesh, barrelMesh], { name: 'col_flare_upper', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(gripMesh, { name: 'col_flare_grip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}