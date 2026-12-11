// Asset: tactical_pump_shotgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'tactical_pump_shotgun',
    name: 'Tactical Pump Shotgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'pump_action', 'optic_mountable'],
    sceneTags: ['weapon', 'firearm', 'shotgun', 'pump_shotgun', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'classic_walnut', 'hazard_coyote'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        stockStyle: { type: 'select', group: 'structure', default: 'full_stock', options: ['full_stock', 'folding_cage', 'breacher_stub'] },
        hasHeatshieldAndSaddle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical 870 Hero',
            values: { finish: 'tactical_slate', accentColor: '', barrelLength: 0.48, stockStyle: 'full_stock', hasHeatshieldAndSaddle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'CQB Breacher Stub',
            values: { finish: 'tactical_slate', accentColor: '', barrelLength: 0.36, stockStyle: 'breacher_stub', hasHeatshieldAndSaddle: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Field Walnut Long',
            values: { finish: 'classic_walnut', accentColor: '', barrelLength: 0.62, stockStyle: 'full_stock', hasHeatshieldAndSaddle: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Tritium',
            values: { finish: 'tactical_slate', accentColor: '#00E5FF', barrelLength: 0.50, stockStyle: 'folding_cage', hasHeatshieldAndSaddle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Cage Carbine',
            values: { finish: 'hazard_coyote', accentColor: '#FF9E2C', barrelLength: 0.44, stockStyle: 'folding_cage', hasHeatshieldAndSaddle: false, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['shotgun_shell_bandolier', 'tactical_ammo_crate', 'reflex_holo_sight', 'heavy_riot_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_slate', 'classic_walnut', 'hazard_coyote'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const stockStyle = pick(options.stockStyle, ['full_stock', 'folding_cage', 'breacher_stub'], 'full_stock');
    const hasHeatshieldAndSaddle = options.hasHeatshieldAndSaddle !== undefined ? Boolean(options.hasHeatshieldAndSaddle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, stockStyle, hasHeatshieldAndSaddle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        tactical_slate: {
            receiver: '#3E4550', barrel: '#2D333C', bolt: '#C4CFD9',
            furniture: '#2E3238', rubber: '#22262B', shell: '#C93B4B',
            brass: '#D4A24C', glow: '#39FF88'
        },
        classic_walnut: {
            receiver: '#3A4048', barrel: '#2B3038', bolt: '#CCD6DF',
            furniture: '#8C5832', rubber: '#262424', shell: '#B8323E',
            brass: '#D9A74A', glow: '#FF9E2C'
        },
        hazard_coyote: {
            receiver: '#9E7F56', barrel: '#343942', bolt: '#BFCAD4',
            furniture: '#4A433B', rubber: '#25282D', shell: '#E06C28',
            brass: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recStartZ = 0.015 * S;
    const recLen = 0.245 * S;
    const recEndZ = recStartZ + recLen;
    const bLen = barrelLength * S;
    const muzzleZ = recEndZ + bLen;
    const forendLen = clamp(bLen * 0.44, 0.16 * S, 0.24 * S, 0.20 * S);
    const forendZ = recEndZ + forendLen * 0.5 + 0.055 * S;

    const L = strictLayout({
        S,
        recStartZ,
        recLen,
        recEndZ,
        recCenterZ: recStartZ + recLen * 0.5,
        recY: 0.098 * S,
        recW: 0.068 * S,
        recH: 0.104 * S,
        barrelLen: bLen,
        muzzleZ,
        barrelY: 0.124 * S,
        rBarrel: 0.022 * S,
        magY: 0.072 * S,
        rMag: 0.0175 * S,
        magEndZ: muzzleZ - 0.042 * S,
        forendLen,
        forendZ,
        rForend: 0.029 * S,
        pumpStroke: 0.088 * S,
        rShell: 0.0115 * S,
        rPin: 0.0065 * S
    });

    const matReceiver = makeMat('mat_sg_receiver', 'primary_surface', {
        color: pal.receiver, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matBarrel = makeMat('mat_sg_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBolt = makeMat('mat_sg_bolt', 'metal_hardware', {
        color: pal.bolt, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFurniture = makeMat('mat_sg_furniture', 'wood_natural', {
        color: pal.furniture, roughness: 0.72, metalness: 0.03,
        microKind: finish === 'classic_walnut' ? 'wood' : 'knurled_grip'
    });
    const matRubber = makeMat('mat_sg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matShell = makeMat('mat_sg_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.48, metalness: 0.04
    });
    const matBrass = makeMat('mat_sg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEmissive = makeMat('mat_sg_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sg_receiver) matByName.mat_sg_receiver.color.set(p.receiver);
        if (matByName.mat_sg_barrel) matByName.mat_sg_barrel.color.set(p.barrel);
        if (matByName.mat_sg_bolt) matByName.mat_sg_bolt.color.set(p.bolt);
        if (matByName.mat_sg_furniture) matByName.mat_sg_furniture.color.set(p.furniture);
        if (matByName.mat_sg_rubber) matByName.mat_sg_rubber.color.set(p.rubber);
        if (matByName.mat_sg_shell) matByName.mat_sg_shell.color.set(p.shell);
        if (matByName.mat_sg_brass) matByName.mat_sg_brass.color.set(p.brass);
        if (matByName.mat_sg_tritium) {
            matByName.mat_sg_tritium.color.set(g);
            setDayEmissive(matByName.mat_sg_tritium, g, 0.35);
            setNightEmissive(matByName.mat_sg_tritium, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (centered on [0, 0, 0]) & Trigger Assembly
    const gripGroup = markNamedPart(makeGroup('shotgun_grip_assembly'));
    const gripCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.145 * S, 0.058 * S, 0.014 * S, 2, 2.45));
    const gripCore = makeMesh('grip_body', gripCoreGeo, matFurniture);
    gripCore.position.set(0, -0.008 * S, -0.004 * S);
    gripCore.rotation.x = -0.28;
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const backstrapGeo = makeRoundedBox(0.036 * S, 0.125 * S, 0.022 * S, 0.009 * S, 2, 2.4);
    const backstrap = makeMesh('grip_rubber_backstrap', backstrapGeo, matRubber);
    backstrap.position.set(0, -0.012 * S, -0.027 * S);
    backstrap.rotation.x = -0.28;
    gripGroup.add(backstrap);
    backstrapGeo.dispose();

    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.024 * S, 0.068 * S, 0.009 * S, 2, 2.5));
    const heelCap = makeMesh('grip_heel_cap', heelCapGeo, matBarrel);
    heelCap.position.set(0, -0.076 * S, -0.022 * S);
    heelCap.rotation.x = -0.24;
    gripGroup.add(heelCap);
    heelCapGeo.dispose();

    const guardLoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * S, 0.048 * S], [0.095 * S, 0.048 * S], [0.092 * S, 0.010 * S],
        [0.058 * S, -0.004 * S], [0.012 * S, 0.004 * S]
    ], 0.024 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2,
        holes: [[
            [0.024 * S, 0.038 * S], [0.080 * S, 0.038 * S],
            [0.078 * S, 0.018 * S], [0.056 * S, 0.008 * S], [0.024 * S, 0.014 * S]
        ]]
    }));
    const triggerGuard = makeMesh('shotgun_trigger_guard', guardLoopGeo, matBarrel);
    triggerGuard.position.set(0, 0.006 * S, 0);
    gripGroup.add(triggerGuard);
    guardLoopGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0, 0.022 * S], [0.011 * S, 0.022 * S], [0.005 * S, 0.005 * S],
        [0.012 * S, -0.008 * S], [0.002 * S, -0.010 * S], [-0.004 * S, 0.006 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const triggerBlade = makeMesh('shotgun_trigger', triggerGeo, matBolt);
    triggerBlade.position.set(0, 0.024 * S, 0.054 * S);
    gripGroup.add(triggerBlade);
    triggerGeo.dispose();

    animGroup.add(gripGroup);

    // 2. Receiver Core, Ejection Port Recess, Loading Gate & Top Rail
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.014 * S, 2, 2.55), 0.12);
    const receiverMesh = markNamedPart(makeMesh('shotgun_receiver', receiverGeo, matReceiver));
    receiverMesh.position.set(0, L.recY, L.recCenterZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const ejectFrameGeo = makeRecessedPanel(0.014 * S, 0.044 * S, 0.108 * S, 0.007 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
    const ejectFrame = markNamedPart(makeMesh('receiver_ejection_port', ejectFrameGeo, matBarrel));
    ejectFrame.position.set(-(L.recW * 0.5 + 0.003 * S), L.recY + 0.016 * S, L.recCenterZ + 0.024 * S);
    animGroup.add(ejectFrame);
    ejectFrameGeo.dispose();

    const loadGateGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.088 * S, 0.005 * S, 2, 2.4);
    const loadGate = makeMesh('receiver_loading_gate', loadGateGeo, matBolt);
    loadGate.position.set(0, L.recY - L.recH * 0.5 - 0.001 * S, L.recCenterZ + 0.016 * S);
    animGroup.add(loadGate);
    loadGateGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -L.recW * 0.56], [L.rPin, -L.recW * 0.56], [L.rPin, L.recW * 0.56], [0, L.recW * 0.56]
    ], 10);
    for (const [idx, zOff] of [-0.055 * S, 0.012 * S].entries()) {
        const pin = makeMesh(`receiver_pin_${idx + 1}`, pinGeo, matBrass);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, L.recY - 0.018 * S, L.recCenterZ + zOff);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const safetyGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const safetyBtn = makeMesh('receiver_tang_safety', safetyGeo, matShell);
    safetyBtn.position.set(0, L.recY + L.recH * 0.5 + 0.004 * S, L.recStartZ + 0.022 * S);
    animGroup.add(safetyBtn);
    safetyGeo.dispose();

    const railGroup = markNamedPart(makeGroup('receiver_optic_rail'));
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.190 * S, 0.004 * S, 2, 2.6));
    const railBase = makeMesh('picatinny_rail_base', railBaseGeo, matBarrel);
    railBase.position.set(0, L.recY + L.recH * 0.5 + 0.006 * S, L.recCenterZ + 0.012 * S);
    railGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = makeRoundedBox(0.038 * S, 0.009 * S, 0.014 * S, 0.003 * S, 2, 2.5);
    for (let i = 0; i < 6; i++) {
        const lug = makeMesh(`picatinny_lug_${i + 1}`, lugGeo, matBarrel);
        lug.position.set(0, L.recY + L.recH * 0.5 + 0.014 * S, L.recCenterZ - 0.058 * S + i * 0.027 * S);
        railGroup.add(lug);
    }
    lugGeo.dispose();

    const rearSightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.5));
    const rearSightBase = makeMesh('rear_ghost_sight_base', rearSightBaseGeo, matBarrel);
    rearSightBase.position.set(0, L.recY + L.recH * 0.5 + 0.018 * S, L.recStartZ + 0.048 * S);
    railGroup.add(rearSightBase);
    rearSightBaseGeo.dispose();

    const tritiumDotGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const earGeo = makeRoundedBox(0.009 * S, 0.020 * S, 0.022 * S, 0.003 * S, 2, 2.5);
        const ear = makeMesh(`rear_sight_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBarrel);
        ear.position.set(sx * 0.015 * S, L.recY + L.recH * 0.5 + 0.032 * S, L.recStartZ + 0.048 * S);
        railGroup.add(ear);
        earGeo.dispose();

        const dot = makeMesh(`rear_tritium_${sx > 0 ? 'l' : 'r'}`, tritiumDotGeo, matEmissive, false);
        dot.position.set(sx * 0.013 * S, L.recY + L.recH * 0.5 + 0.033 * S, L.recStartZ + 0.036 * S);
        railGroup.add(dot);
    }
    animGroup.add(railGroup);

    const decalMat = makeCanvasDecal('mat_sg_receiver_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12 GA', w * 0.5, h * 0.36, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('OP-870', w * 0.5, h * 0.70, w - 40);
    }, { width: 256, height: 192, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('receiver_spec_plate', receiverMesh, decalMat, [0.068 * S, 0.048 * S], {
        face: '-x', offsetUV: [-0.065 * S, -0.010 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Heavy Barrel (with recessed dark bore), Muzzle Breacher Collar & Tubular Magazine
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.18, 0.055 * S],
        [L.rBarrel, 0.075 * S],
        [L.rBarrel, L.barrelLen - 0.045 * S],
        [L.rBarrel * 1.12, L.barrelLen - 0.040 * S],
        [L.rBarrel * 1.12, L.barrelLen],
        [L.rBarrel * 0.68, L.barrelLen],
        [L.rBarrel * 0.68, L.barrelLen - 0.036 * S],
        [0, L.barrelLen - 0.036 * S]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('shotgun_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.recEndZ - 0.015 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const chokeGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.28, 0],
        [L.rBarrel * 1.32, 0.012 * S],
        [L.rBarrel * 1.24, 0.036 * S],
        [L.rBarrel * 0.80, 0.036 * S],
        [L.rBarrel * 0.80, 0.006 * S],
        [0, 0.006 * S]
    ], 12);
    const chokeMesh = makeMesh('muzzle_breacher_collar', chokeGeo, matReceiver);
    chokeMesh.rotation.x = Math.PI * 0.5;
    chokeMesh.position.set(0, L.barrelY, L.muzzleZ - 0.044 * S);
    animGroup.add(chokeMesh);
    chokeGeo.dispose();

    const frontSightBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, 0.024 * S], [-0.010 * S, 0.024 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }));
    const frontSight = makeMesh('front_sight_ramp', frontSightBaseGeo, matBarrel);
    frontSight.position.set(0, L.barrelY + L.rBarrel - 0.003 * S, L.muzzleZ - 0.055 * S);
    animGroup.add(frontSight);
    frontSightBaseGeo.dispose();

    const frontDot = makeMesh('front_tritium_bead', tritiumDotGeo, matEmissive, false);
    frontDot.position.set(0, L.barrelY + L.rBarrel + 0.019 * S, L.muzzleZ - 0.060 * S);
    animGroup.add(frontDot);
    tritiumDotGeo.dispose();

    const magLen = L.magEndZ - (L.recEndZ - 0.015 * S);
    const magTubeGeo = makeLatheProfile([
        [0, 0],
        [L.rMag, 0],
        [L.rMag, magLen - 0.032 * S],
        [L.rMag * 1.18, magLen - 0.028 * S],
        [L.rMag * 1.18, magLen - 0.006 * S],
        [L.rMag * 0.92, magLen],
        [0, magLen]
    ], 14);
    const magTube = markNamedPart(makeMesh('shotgun_mag_tube', magTubeGeo, matReceiver));
    magTube.rotation.x = Math.PI * 0.5;
    magTube.position.set(0, L.magY, L.recEndZ - 0.015 * S);
    animGroup.add(magTube);
    magTubeGeo.dispose();

    const clampZ = L.magEndZ - 0.058 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.088 * S, 0.034 * S, 0.009 * S, 2, 2.5));
    const barrelClamp = makeMesh('barrel_mag_clamp', clampGeo, matBarrel);
    barrelClamp.position.set(0, (L.barrelY + L.magY) * 0.5, clampZ);
    animGroup.add(barrelClamp);
    clampGeo.dispose();

    // Side tactical light pod on -X of clamp (asymmetric detail + night focal point)
    const lightPodGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.015 * S, 0.058 * S], [0.017 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const lightPod = makeMesh('tactical_light_pod', lightPodGeo, matBarrel);
    lightPod.rotation.x = Math.PI * 0.5;
    lightPod.position.set(-(0.032 * S), L.magY + 0.008 * S, clampZ - 0.024 * S);
    animGroup.add(lightPod);
    lightPodGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    lensGeo.scale(1, 1, 0.35);
    const lightLens = makeMesh('tactical_light_lens', lensGeo, matEmissive, false);
    lightLens.position.set(-(0.032 * S), L.magY + 0.008 * S, clampZ + 0.048 * S);
    animGroup.add(lightLens);
    lensGeo.dispose();

    // 4. Prismatic Pump-Action Forend, Dual Action Bars & Breech Bolt Carrier (-Z slide)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.magY, L.forendZ], {
        role: 'pump_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.pumpStroke, 0] },
        defaultOpenRatio: 0
    }));

    const halfF = L.forendLen * 0.5;
    const forendPts = [[0, -halfF], [L.rForend * 1.06, -halfF], [L.rForend * 1.12, -halfF + 0.016 * S]];
    const ribCount = 6;
    const ribSpan = L.forendLen - 0.044 * S;
    for (let i = 0; i < ribCount; i++) {
        const z0 = -ribSpan * 0.5 + (i / ribCount) * ribSpan;
        const zMid = z0 + (ribSpan / ribCount) * 0.5;
        const z1 = z0 + (ribSpan / ribCount);
        forendPts.push([L.rForend * 0.90, z0], [L.rForend * 1.06, zMid], [L.rForend * 0.90, z1]);
    }
    forendPts.push([L.rForend * 1.14, halfF - 0.016 * S], [L.rForend * 1.06, halfF], [0, halfF]);
    const forendGeo = bakeConvexEdgeHighlight(makeLatheProfile(forendPts, 14, [1.0, 1.0, 1.08]));
    const forendMesh = markNamedPart(makeMesh('pump_forend_grip', forendGeo, matFurniture));
    forendMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(forendMesh);
    forendGeo.dispose();

    const forendRidgeGeo = makeRoundedBox(0.028 * S, 0.016 * S, L.forendLen * 0.78, 0.006 * S, 2, 2.4);
    const forendRidge = makeMesh('pump_forend_bottom_ridge', forendRidgeGeo, matRubber);
    forendRidge.position.set(0, -L.rForend * 0.96, 0);
    recoilPivot.add(forendRidge);
    forendRidgeGeo.dispose();

    const barLen = (L.forendZ - halfF) - (L.recCenterZ + 0.02 * S) + 0.05 * S;
    for (const sx of [-1, 1]) {
        const barGeo = makeRoundedBox(0.007 * S, 0.014 * S, barLen, 0.0025 * S, 2, 2.5);
        const bar = makeMesh(`pump_action_bar_${sx > 0 ? 'l' : 'r'}`, barGeo, matBolt);
        bar.position.set(sx * 0.026 * S, 0.018 * S, -halfF - barLen * 0.5 + 0.025 * S);
        recoilPivot.add(bar);
        barGeo.dispose();
    }

    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.088 * S, 0.005 * S, 2, 2.6));
    const boltMesh = makeMesh('breech_bolt_carrier', boltGeo, matBolt);
    boltMesh.position.set(-(L.recW * 0.5 - 0.006 * S), (L.recY + 0.016 * S) - L.magY, (L.recCenterZ + 0.024 * S) - L.forendZ);
    recoilPivot.add(boltMesh);
    boltGeo.dispose();

    // 5. Optional Perforated Barrel Heatshield & Left-Side Shell Carrier Saddle
    if (hasHeatshieldAndSaddle) {
        const shieldLen = Math.max(0.14 * S, L.barrelLen - 0.12 * S);
        const shieldCenterZ = L.recEndZ + shieldLen * 0.5 + 0.016 * S;
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.28, L.rBarrel * 1.25, shieldLen, 0.009 * S, 2, 2.45));
        const shieldMesh = markNamedPart(makeMesh('barrel_heatshield', shieldGeo, matBarrel));
        shieldMesh.position.set(0, L.barrelY + L.rBarrel * 0.52, shieldCenterZ);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        const bandCount = Math.max(4, Math.round(shieldLen / (0.048 * S)));
        const bandGeo = makeRoundedBox(L.rBarrel * 2.42, L.rBarrel * 1.10, 0.012 * S, 0.004 * S, 2, 2.5);
        for (let i = 0; i < bandCount; i++) {
            const zPos = (L.recEndZ + 0.032 * S) + (i / Math.max(1, bandCount - 1)) * (shieldLen - 0.032 * S);
            const band = makeMesh(`heatshield_rib_${i + 1}`, bandGeo, matReceiver);
            band.position.set(0, L.barrelY + L.rBarrel * 0.56, zPos);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const saddleGroup = markNamedPart(makeGroup('receiver_shell_saddle'));
        const saddlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.148 * S, 0.005 * S, 2, 2.5));
        const saddlePlate = makeMesh('saddle_carrier_plate', saddlePlateGeo, matBarrel);
        saddlePlate.position.set(L.recW * 0.5 + 0.007 * S, L.recY + 0.004 * S, L.recCenterZ + 0.008 * S);
        saddleGroup.add(saddlePlate);
        saddlePlateGeo.dispose();

        const hullGeo = makeLatheProfile([
            [0, -0.028 * S], [L.rShell, -0.028 * S], [L.rShell, 0.014 * S], [L.rShell * 0.82, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const rimGeo = makeLatheProfile([
            [0, -0.030 * S], [L.rShell * 1.15, -0.030 * S], [L.rShell * 1.15, -0.024 * S],
            [L.rShell * 1.05, -0.024 * S], [L.rShell * 1.05, -0.008 * S], [0, -0.008 * S]
        ], 10);
        for (let i = 0; i < 4; i++) {
            const zShell = L.recCenterZ - 0.044 * S + i * 0.034 * S;
            const xShell = L.recW * 0.5 + 0.018 * S;
            const hull = makeMesh(`saddle_shell_hull_${i + 1}`, hullGeo, matShell);
            hull.position.set(xShell, L.recY + 0.010 * S, zShell);
            saddleGroup.add(hull);
            const rim = makeMesh(`saddle_shell_brass_${i + 1}`, rimGeo, matBrass);
            rim.position.set(xShell, L.recY + 0.010 * S, zShell);
            saddleGroup.add(rim);
        }
        hullGeo.dispose();
        rimGeo.dispose();
        animGroup.add(saddleGroup);
    }

    // 6. Modular Stock Assembly (strictly z < 0 behind grip)
    const stockGroup = markNamedPart(makeGroup('shotgun_stock_assembly'));
    if (stockStyle === 'full_stock') {
        const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.024 * S, 0.068 * S], [0.024 * S, 0.132 * S],
            [-0.255 * S, 0.114 * S], [-0.268 * S, -0.032 * S],
            [-0.085 * S, 0.044 * S], [-0.018 * S, 0.050 * S]
        ], 0.052 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.10);
        const stockBody = makeMesh('stock_full_body', stockGeo, matFurniture);
        stockGroup.add(stockBody);
        stockGeo.dispose();

        const buttpadGeo = makeRoundedBox(0.058 * S, 0.152 * S, 0.030 * S, 0.011 * S, 2, 2.4);
        const buttpad = makeMesh('stock_rubber_buttpad', buttpadGeo, matRubber);
        buttpad.position.set(0, 0.042 * S, -0.272 * S);
        buttpad.rotation.x = 0.09;
        stockGroup.add(buttpad);
        buttpadGeo.dispose();

        const cheekGeo = makeRoundedBox(0.058 * S, 0.024 * S, 0.118 * S, 0.009 * S, 2, 2.5);
        const cheekRiser = makeMesh('stock_cheek_comb', cheekGeo, matRubber);
        cheekRiser.position.set(0, 0.122 * S, -0.155 * S);
        cheekRiser.rotation.x = 0.07;
        stockGroup.add(cheekRiser);
        cheekGeo.dispose();

        const swivelGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
        const swivel = makeMesh('stock_sling_swivel', swivelGeo, matBarrel);
        swivel.position.set(0, -0.004 * S, -0.220 * S);
        swivel.rotation.y = Math.PI * 0.5;
        stockGroup.add(swivel);
        swivelGeo.dispose();
    } else if (stockStyle === 'folding_cage') {
        const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.076 * S, 0.044 * S, 0.010 * S, 2, 2.5));
        const knuckle = makeMesh('stock_hinge_knuckle', knuckleGeo, matBarrel);
        knuckle.position.set(0, 0.096 * S, -0.008 * S);
        stockGroup.add(knuckle);
        knuckleGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`stock_upper_rod_${sx > 0 ? 'l' : 'r'}`, [sx * 0.020 * S, 0.118 * S, -0.016 * S], [sx * 0.020 * S, 0.104 * S, -0.242 * S], 0.0085 * S, matBarrel, { embed: 0.012 * S, parent: stockGroup });
            makeStrutBetween(`stock_lower_rod_${sx > 0 ? 'l' : 'r'}`, [sx * 0.020 * S, 0.076 * S, -0.016 * S], [sx * 0.020 * S, 0.002 * S, -0.248 * S], 0.0075 * S, matBarrel, { embed: 0.012 * S, parent: stockGroup });
        }

        const cagePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.132 * S, 0.028 * S, 0.010 * S, 2, 2.45));
        const cagePad = makeMesh('stock_cage_buttpad', cagePadGeo, matRubber);
        cagePad.position.set(0, 0.052 * S, -0.252 * S);
        stockGroup.add(cagePad);
        cagePadGeo.dispose();

        const restGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.105 * S, 0.008 * S, 2, 2.4);
        const restPad = makeMesh('stock_cage_cheek_pad', restGeo, matFurniture);
        restPad.position.set(0, 0.114 * S, -0.138 * S);
        stockGroup.add(restPad);
        restGeo.dispose();
    } else {
        const stubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.078 * S, 0.048 * S, 0.014 * S, 2, 2.5));
        const stubCap = makeMesh('stock_breacher_cap', stubGeo, matBarrel);
        stubCap.position.set(0, 0.092 * S, -0.006 * S);
        stockGroup.add(stubCap);
        stubGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const qdRing = makeMesh('stock_breacher_sling_ring', ringGeo, matBolt);
        qdRing.position.set(0, 0.092 * S, -0.040 * S);
        qdRing.rotation.y = Math.PI * 0.5;
        stockGroup.add(qdRing);
        ringGeo.dispose();
    }
    animGroup.add(stockGroup);

    // 7. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', recoilPivot, [0, -0.012 * S, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.010 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.recY + L.recH * 0.5 + 0.018 * S, L.recCenterZ + 0.018 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_shotgun_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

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