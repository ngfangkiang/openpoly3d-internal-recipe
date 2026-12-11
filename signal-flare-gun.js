// Asset: signal_flare_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'signal_flare_gun',
    name: 'Signal Flare Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'break_action_reload', 'signal_flare'],
    sceneTags: ['weapon', 'flare_gun', 'pistol', 'rescue', 'maritime', 'signal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'coast_guard', 'brass_maritime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.02 },
        hasSightRail: { type: 'boolean', group: 'structure', default: true },
        breakOpen: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Signal Orange', values: { colorway: 'rescue_orange', accentColor: '', barrelLength: 0.24, hasSightRail: true, breakOpen: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snub Lifeboat Flare', values: { colorway: 'coast_guard', accentColor: '', barrelLength: 0.18, hasSightRail: false, breakOpen: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long Maritime Brass', values: { colorway: 'brass_maritime', accentColor: '#FF9E2C', barrelLength: 0.34, hasSightRail: true, breakOpen: false, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Reload Breach', values: { colorway: 'rescue_orange', accentColor: '#FF3B6B', barrelLength: 0.26, hasSightRail: true, breakOpen: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Vintage Brass', values: { colorway: 'brass_maritime', accentColor: '#00E5FF', barrelLength: 0.22, hasSightRail: false, breakOpen: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['signal_flare_cartridge', 'rescue_first_aid_kit', 'maritime_lifebuoy_ring', 'coast_guard_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'coast_guard', 'brass_maritime'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.18, 0.34, 0.24);
    const hasSightRail = options.hasSightRail !== undefined ? Boolean(options.hasSightRail) : true;
    const breakOpen = Boolean(options.breakOpen);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasSightRail, breakOpen, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        rescue_orange: {
            body: '#E85D24', bodyRough: 0.42, bodyMetal: 0.06, bodyHdr: 0.14,
            receiver: '#343B44', hardware: '#B8C4D0', brass: '#D4A24C',
            grip: '#262B32', shell: '#D63638', glow: '#FF9E2C'
        },
        coast_guard: {
            body: '#C93B4B', bodyRough: 0.40, bodyMetal: 0.08, bodyHdr: 0.18,
            receiver: '#EEF3F7', hardware: '#3A414A', brass: '#D4A24C',
            grip: '#2B323C', shell: '#F29F3D', glow: '#00E5FF'
        },
        brass_maritime: {
            body: '#C8943E', bodyRough: 0.28, bodyMetal: 0.54, bodyHdr: 0.88,
            receiver: '#3A322C', hardware: '#B8C4D0', brass: '#E2B65A',
            grip: '#5A3A22', shell: '#C93B4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frameThickX: 0.052 * S,
        gripThickX: 0.044 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.028 * S,
        rMuzzle: 0.036 * S,
        rBore: 0.017 * S,
        barrelY: 0.106 * S,
        breechZ: 0.012 * S,
        hingeY: 0.064 * S,
        hingeZ: 0.098 * S,
        hammerY: 0.088 * S,
        hammerZ: -0.046 * S,
        triggerY: 0.048 * S,
        triggerZ: 0.056 * S,
        latchY: 0.052 * S,
        latchZ: 0.102 * S,
        rPin: 0.007 * S,
        hasSightRail: hasSightRail ? 1 : 0,
        breakOpen: breakOpen ? 1 : 0
    });

    const matBody = makeMat('mat_fg_body', 'primary_surface', {
        color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdr
    });
    const matReceiver = makeMat('mat_fg_receiver', 'metal_hardware', {
        color: pal.receiver, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
    });
    const matHardware = makeMat('mat_fg_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_fg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_fg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matShell = makeMat('mat_fg_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.56, metalness: 0.04
    });
    const matGlow = makeMat('mat_fg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fg_body) {
            matByName.mat_fg_body.color.set(p.body);
            setBasePbr(matByName.mat_fg_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdr });
        }
        if (matByName.mat_fg_receiver) matByName.mat_fg_receiver.color.set(p.receiver);
        if (matByName.mat_fg_hardware) matByName.mat_fg_hardware.color.set(p.hardware);
        if (matByName.mat_fg_brass) matByName.mat_fg_brass.color.set(p.brass);
        if (matByName.mat_fg_grip) matByName.mat_fg_grip.color.set(p.grip);
        if (matByName.mat_fg_shell) matByName.mat_fg_shell.color.set(p.shell);
        if (matByName.mat_fg_glow) {
            matByName.mat_fg_glow.color.set(g);
            setDayEmissive(matByName.mat_fg_glow, g, 0.30);
            setNightEmissive(matByName.mat_fg_glow, g, 1.55);
        }
    });

    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, 0.042 * S],
        [0.012 * S, 0.042 * S],
        [0.118 * S, 0.046 * S],
        [0.124 * S, 0.078 * S],
        [0.094 * S, 0.088 * S],
        [0.014 * S, 0.084 * S],
        [0.012 * S, 0.136 * S],
        [-0.032 * S, 0.132 * S],
        [-0.062 * S, 0.098 * S],
        [-0.068 * S, 0.062 * S]
    ], L.frameThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const frameMesh = markNamedPart(makeMesh('flare_receiver_frame', frameGeo, matBody));
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const breechShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThickX * 1.12, 0.068 * S, 0.032 * S, 0.009 * S, 2, 2.4));
    const breechShield = markNamedPart(makeMesh('flare_breech_shield', breechShieldGeo, matReceiver));
    breechShield.position.set(0, 0.106 * S, -0.006 * S);
    animGroup.add(breechShield);
    breechShieldGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const flankRecessGeo = makeRecessedPanel(0.010 * S, 0.036 * S, 0.074 * S, 0.007 * S, 0.005 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const flankRecess = makeMesh(`receiver_recess_${sideTag}`, flankRecessGeo, matReceiver);
        flankRecess.position.set(sx * (L.frameThickX * 0.5 + 0.003 * S), 0.064 * S, 0.048 * S);
        animGroup.add(flankRecess);
        flankRecessGeo.dispose();
    }

    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.094 * S],
        [0.012 * S, -0.098 * S],
        [0.032 * S, -0.032 * S],
        [0.034 * S, 0.052 * S],
        [-0.036 * S, 0.054 * S],
        [-0.048 * S, 0.004 * S]
    ], L.gripThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('flare_pistol_grip', gripGeo, matBody));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripPanelGeo = makeRoundedBox(0.012 * S, 0.108 * S, 0.050 * S, 0.005 * S, 2, 2.3);
    const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const panel = makeMesh(`grip_panel_${sideTag}`, gripPanelGeo, matGrip);
        panel.position.set(sx * (L.gripThickX * 0.5 + 0.001 * S), -0.022 * S, -0.012 * S);
        panel.rotation.x = 0.22;
        animGroup.add(panel);
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`grip_screw_${sideTag}_${sy > 0 ? 'top' : 'bot'}`, screwGeo, matBrass);
            screw.position.set(sx * (L.gripThickX * 0.5 + 0.006 * S), -0.022 * S + sy * 0.034 * S, -0.012 * S + sy * 0.007 * S);
            animGroup.add(screw);
        }
    }
    gripPanelGeo.dispose();
    screwGeo.dispose();

    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 1.16, 0.022 * S, 0.078 * S, 0.007 * S, 2, 2.4));
    const heelCap = markNamedPart(makeMesh('flare_grip_heel', heelCapGeo, matReceiver));
    heelCap.position.set(0, -0.096 * S, -0.022 * S);
    animGroup.add(heelCap);
    heelCapGeo.dispose();

    const lanyardBossGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.2);
    const lanyardBoss = makeMesh('lanyard_boss', lanyardBossGeo, matHardware);
    lanyardBoss.position.set(0, -0.108 * S, -0.044 * S);
    animGroup.add(lanyardBoss);
    lanyardBossGeo.dispose();

    const lanyardRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
    const lanyardRing = markNamedPart(makeMesh('flare_lanyard_ring', lanyardRingGeo, matBrass));
    lanyardRing.position.set(0, -0.122 * S, -0.048 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardRingGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.002 * S],
        [0.088 * S, 0.004 * S],
        [0.096 * S, 0.048 * S],
        [0.082 * S, 0.052 * S],
        [0.074 * S, 0.018 * S],
        [0.024 * S, 0.016 * S]
    ], 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const triggerGuard = markNamedPart(makeMesh('flare_trigger_guard', guardGeo, matReceiver));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerY, L.triggerZ], {
        role: 'trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0.006 * S],
        [0.008 * S, 0.006 * S],
        [0.004 * S, -0.018 * S],
        [0.014 * S, -0.032 * S],
        [0.002 * S, -0.036 * S],
        [-0.010 * S, -0.016 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('flare_trigger', triggerGeo, matHardware));
    triggerGeo.dispose();

    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, L.hammerY, L.hammerZ], {
        role: 'trigger_hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 0] }
    }));
    const hammerOffset = makeOffsetGroup(hammerPivot, 'hammer_offset', { rot: [breakOpen ? -0.46 : -0.10, 0, 0] });
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.012 * S],
        [0.014 * S, -0.010 * S],
        [0.020 * S, 0.036 * S],
        [0.004 * S, 0.048 * S],
        [-0.024 * S, 0.042 * S],
        [-0.028 * S, 0.028 * S],
        [-0.010 * S, 0.022 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    hammerOffset.add(makeMesh('flare_hammer', hammerGeo, matHardware));
    hammerGeo.dispose();

    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', animGroup, [0, L.latchY, L.latchZ], {
        role: 'release_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 0] }
    }));
    const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [breakOpen ? -0.34 : 0, 0, 0] });
    const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, -0.008 * S],
        [0.014 * S, -0.008 * S],
        [0.022 * S, -0.028 * S],
        [0.008 * S, -0.034 * S],
        [-0.008 * S, -0.018 * S]
    ], 0.022 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    latchOffset.add(makeMesh('flare_release_latch', latchGeo, matBrass));
    latchGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.frameThickX + 0.010 * S, 10);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const [pName, py, pz, rScale] of [
        ['pin_hinge_bolt', L.hingeY, L.hingeZ, 1.45],
        ['pin_hammer_axis', L.hammerY, L.hammerZ, 1.0],
        ['pin_trigger_axis', L.triggerY, L.triggerZ, 0.9]
    ]) {
        const pin = makeMesh(pName, pinGeo, matBrass);
        pin.position.set(0, py, pz);
        pin.scale.set(1, rScale, rScale);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.018 * S, 0.003 * S, 2, 2.3));
    const rearSight = makeMesh('rear_sight_housing', rearSightGeo, matReceiver);
    rearSight.position.set(0, 0.141 * S, -0.006 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    const dotGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rDot = makeMesh(`rear_tritium_${sx > 0 ? 'l' : 'r'}`, dotGeo, matGlow, false);
        rDot.position.set(sx * 0.0085 * S, 0.143 * S, -0.014 * S);
        animGroup.add(rDot);
    }

    const indicatorDot = makeMesh('chamber_loaded_indicator', dotGeo, matGlow, false);
    indicatorDot.position.set(0, 0.143 * S, 0.003 * S);
    indicatorDot.scale.set(1.2, 1.0, 1.2);
    animGroup.add(indicatorDot);

    const barrelHingePivot = markNamedPart(mountPivotAtLocal('barrel_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }
    }));
    const barrelOffset = makeOffsetGroup(barrelHingePivot, 'barrel_hinge_offset', {
        rot: [breakOpen ? 0.62 : 0, 0, 0]
    });

    const bLocalY = L.barrelY - L.hingeY;
    const bLocalZ = L.breechZ - L.hingeZ;
    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.18, 0.036 * S],
        [L.rBarrel * 1.04, 0.044 * S],
        [L.rBarrel * 0.96, bLen - 0.032 * S],
        [L.rMuzzle, bLen - 0.018 * S],
        [L.rMuzzle, bLen],
        [L.rBore * 1.08, bLen],
        [L.rBore, bLen - 0.006 * S],
        [L.rBore * 0.94, bLen - 0.052 * S],
        [0, bLen - 0.052 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 24, null, 38), 0.14);
    const barrelMesh = markNamedPart(makeMesh('flare_main_barrel', barrelGeo, matBody));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, bLocalY, bLocalZ);
    barrelOffset.add(barrelMesh);
    barrelGeo.dispose();

    const breechCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.26, L.rBarrel * 2.18, 0.072 * S, 0.010 * S, 2, 2.4));
    const breechCollar = markNamedPart(makeMesh('flare_breech_block', breechCollarGeo, matReceiver));
    breechCollar.position.set(0, bLocalY, bLocalZ + 0.038 * S);
    barrelOffset.add(breechCollar);
    breechCollarGeo.dispose();

    const underLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [bLocalZ + 0.014 * S, bLocalY - L.rBarrel * 0.6],
        [0.022 * S, bLocalY - L.rBarrel * 0.6],
        [0.018 * S, -0.012 * S],
        [-0.018 * S, -0.014 * S],
        [bLocalZ + 0.014 * S, 0.004 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const underLug = makeMesh('barrel_hinge_lug', underLugGeo, matReceiver);
    barrelOffset.add(underLug);
    underLugGeo.dispose();

    const muzzleRingGeo = new THREE.TorusGeometry(L.rMuzzle * 0.98, 0.0052 * S, 8, 22);
    const muzzleRing = markNamedPart(makeMesh('flare_muzzle_collar', muzzleRingGeo, matBrass));
    muzzleRing.position.set(0, bLocalY, bLocalZ + bLen - 0.010 * S);
    barrelOffset.add(muzzleRing);
    muzzleRingGeo.dispose();

    const ribRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.02, 0.0042 * S, 8, 20);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`barrel_cooling_rib_${i + 1}`, ribRingGeo, matReceiver);
        rib.position.set(0, bLocalY, bLocalZ + 0.088 * S + i * 0.024 * S);
        barrelOffset.add(rib);
    }
    ribRingGeo.dispose();

    const shellPush = breakOpen ? -0.014 * S : 0.004 * S;
    const shellBrassGeo = makeLatheProfile([
        [0, 0], [L.rBore * 1.18, 0], [L.rBore * 1.18, 0.006 * S],
        [L.rBore * 0.98, 0.006 * S], [L.rBore * 0.98, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const shellBrass = markNamedPart(makeMesh('flare_cartridge_rim', shellBrassGeo, matBrass));
    shellBrass.rotation.x = Math.PI * 0.5;
    shellBrass.position.set(0, bLocalY, bLocalZ + shellPush);
    barrelOffset.add(shellBrass);
    shellBrassGeo.dispose();

    const shellHullGeo = makeLatheProfile([
        [0, 0], [L.rBore * 0.94, 0], [L.rBore * 0.94, 0.048 * S], [0, 0.048 * S]
    ], 16);
    const shellHull = makeMesh('flare_cartridge_hull', shellHullGeo, matShell);
    shellHull.rotation.x = Math.PI * 0.5;
    shellHull.position.set(0, bLocalY, bLocalZ + shellPush + 0.018 * S);
    barrelOffset.add(shellHull);
    shellHullGeo.dispose();

    const primerCap = makeMesh('flare_cartridge_primer', dotGeo, matGlow, false);
    primerCap.position.set(0, bLocalY, bLocalZ + shellPush - 0.002 * S);
    primerCap.scale.set(1.6, 1.6, 0.7);
    barrelOffset.add(primerCap);

    const stencilMat = makeCanvasDecal('mat_fg_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D2228';
        ctx2d.fillRect(8, 12, w - 16, h - 24);
        ctx2d.strokeStyle = '#F5C451';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = '#F5C451';
        for (let i = 0; i < 4; i++) {
            const x0 = 26 + i * 28;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 26);
            ctx2d.lineTo(x0 + 14, h - 26);
            ctx2d.lineTo(x0 + 24, 26);
            ctx2d.lineTo(x0 + 10, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SIGNAL 26.5', 156, h * 0.44, w - 180);
        ctx2d.fillStyle = '#F5C451';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SOLAS MK-IV', 156, h * 0.72, w - 180);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('breech_stencil_l', breechCollar, stencilMat, [0.060 * S, 0.024 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: barrelOffset });
    mountSurfaceDecal('breech_stencil_r', breechCollar, stencilMat, [0.060 * S, 0.024 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: barrelOffset });

    if (hasSightRail) {
        const railLen = Math.max(0.10 * S, bLen - 0.044 * S);
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, railLen, 0.003 * S, 2, 2.3));
        const railMesh = markNamedPart(makeMesh('flare_top_sight_rail', railGeo, matReceiver));
        railMesh.position.set(0, bLocalY + L.rBarrel + 0.007 * S, bLocalZ + 0.024 * S + railLen * 0.5);
        barrelOffset.add(railMesh);
        railGeo.dispose();

        const lugGeo = makeRoundedBox(0.021 * S, 0.006 * S, 0.012 * S, 0.0018 * S, 2, 2.2);
        for (let i = 0; i < 3; i++) {
            const lug = makeMesh(`sight_rail_lug_${i + 1}`, lugGeo, matHardware);
            lug.position.set(0, bLocalY + L.rBarrel + 0.015 * S, bLocalZ + 0.056 * S + i * 0.028 * S);
            barrelOffset.add(lug);
        }
        lugGeo.dispose();

        const frontBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, 0], [0.010 * S, 0], [0.006 * S, 0.022 * S], [-0.008 * S, 0.022 * S]
        ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
        const frontSight = markNamedPart(makeMesh('flare_front_sight', frontBladeGeo, matReceiver));
        frontSight.position.set(0, bLocalY + L.rMuzzle * 0.90, bLocalZ + bLen - 0.020 * S);
        barrelOffset.add(frontSight);
        frontBladeGeo.dispose();

        const frontDot = makeMesh('front_tritium_bead', dotGeo, matGlow, false);
        frontDot.position.set(0, bLocalY + L.rMuzzle * 0.90 + 0.016 * S, bLocalZ + bLen - 0.022 * S);
        frontDot.scale.set(1.25, 1.25, 1.25);
        barrelOffset.add(frontDot);

        addSocket('optic_rail', barrelOffset, [0, bLocalY + L.rBarrel + 0.019 * S, bLocalZ + 0.084 * S], [0, 0, 0], {
            accepts: ['prop_small', 'tool']
        });
    }
    dotGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', barrelOffset, [0, bLocalY, bLocalZ + bLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_flare_gun_frame', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(barrelOffset, { name: 'col_flare_gun_barrel', type: 'capsule', axis: 'z', parentNode: barrelOffset, layer: 'equipment' });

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