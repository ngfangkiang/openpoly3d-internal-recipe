// Asset: space_ceiling_laser_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Ceiling-mounted articulated laser defense turret with 360° yaw, pitch trunnions, recoil slide & modular barrels.

export const meta = {
    id: 'space_ceiling_laser_turret',
    name: 'Space Ceiling Laser Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ceiling', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports'],
    sceneTags: ['turret', 'laser', 'ceiling', 'scifi', 'space', 'security', 'defense', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_amber', 'stealth_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelMode: { type: 'select', group: 'structure', default: 'twin_pulse', options: ['single_heavy', 'twin_pulse', 'tri_beam'] },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Twin-Pulse Turret',
            values: { colorway: 'orbital_white', accentColor: '', barrelMode: 'twin_pulse', hasSensorPod: true, barrelLength: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Heavy Single-Beam',
            values: { colorway: 'hazard_amber', accentColor: '', barrelMode: 'single_heavy', hasSensorPod: false, barrelLength: 0.75, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Tri-Beam Sentinel',
            values: { colorway: 'stealth_crimson', accentColor: '', barrelMode: 'tri_beam', hasSensorPod: true, barrelLength: 1.30, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Active Lock-On',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', barrelMode: 'twin_pulse', hasSensorPod: true, barrelLength: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Tri-Beam Clean',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barrelMode: 'tri_beam', hasSensorPod: false, barrelLength: 0.90, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['space_security_console', 'space_power_conduit_junction', 'space_bulkhead_blast_door', 'space_patrol_hover_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'stealth_crimson'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelMode = pick(options.barrelMode, ['single_heavy', 'twin_pulse', 'tri_beam'], 'twin_pulse');
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const barrelLength = clamp(options.barrelLength, 0.75, 1.35, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelMode, hasSensorPod, barrelLength, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#D4A24C', barrel: '#B8C4D0', gasket: '#252932', glow: '#00E5FF' },
        hazard_amber: { armor: '#525964', frame: '#2A2F38', metal: '#D4A24C', barrel: '#9BA6B2', gasket: '#20242B', glow: '#FF9E2C' },
        stealth_crimson: { armor: '#343B46', frame: '#20242C', metal: '#B8C4D0', barrel: '#7C8694', gasket: '#181B22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPad: 0.52 * S,
        rFlange: 0.48 * S,
        rSlew: 0.34 * S,
        yawPivotY: -0.20 * S,
        pitchPivotY: -0.45 * S,
        yokeHalfW: 0.24 * S,
        breechW: 0.36 * S,
        breechH: 0.24 * S,
        breechD: 0.54 * S,
        recoilPivotZ: 0.28 * S,
        recoilStroke: 0.08 * S,
        barrelL: 0.54 * barrelLength * S,
        rBarrelSingle: 0.068 * S,
        rBarrelTwin: 0.044 * S,
        rBarrelTri: 0.035 * S,
        portX: 0.50 * S,
        portY: -0.095 * S,
        hasSensorPod
    });

    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.26, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.44, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matGasket = makeMat('mat_turret_gasket', 'stone_mineral', {
        color: pal.gasket, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matMetalY = makeMat('mat_turret_metal_y', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBarrel = makeMat('mat_turret_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matLens = makeMat('mat_turret_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_metal_y) matByName.mat_turret_metal_y.color.set(p.metal);
        if (matByName.mat_turret_barrel) matByName.mat_turret_barrel.color.set(p.barrel);
        if (matByName.mat_turret_gasket) matByName.mat_turret_gasket.color.set(p.gasket);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.35);
            setNightEmissive(matByName.mat_turret_glow, g, 1.65);
        }
    });

    // ---- 1. Static Ceiling Mount & Slew Bearing (animGroup, y = 0 flush to ceiling) ----
    const ceilingPadGeo = makeLatheProfile([
        [0, 0], [L.rPad, 0], [L.rPad, -0.028 * S], [L.rPad * 0.96, -0.048 * S], [0, -0.048 * S]
    ], 16);
    const ceilingPad = markNamedPart(makeMesh('turret_ceiling_pad', ceilingPadGeo, matGasket));
    animGroup.add(ceilingPad);
    ceilingPadGeo.dispose();

    const ceilingFlangeGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rFlange, -0.032 * S], [L.rFlange, -0.095 * S],
        [L.rFlange * 0.84, -0.125 * S], [L.rFlange * 0.78, -0.165 * S], [0, -0.165 * S]
    ], 20);
    const ceilingFlange = markNamedPart(makeMesh('turret_ceiling_flange', ceilingFlangeGeo, matArmor));
    animGroup.add(ceilingFlange);
    ceilingFlangeGeo.dispose();

    const boltGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`turret_mount_bolt_${i + 1}`, boltGeo, matMetalY);
        bolt.position.set(Math.cos(ang) * 0.415 * S, -0.105 * S, Math.sin(ang) * 0.415 * S);
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const topRibGeo = makeRoundedBox(0.14 * S, 0.058 * S, 0.068 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const rib = makeMesh(`turret_ceiling_rib_${i + 1}`, topRibGeo, matFrame);
        rib.position.set(Math.cos(ang) * 0.41 * S, -0.072 * S, Math.sin(ang) * 0.41 * S);
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    topRibGeo.dispose();

    const conduitBoxGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.18 * S, 0.016 * S, 2, 2.5);
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.032 * S], [0.056 * S, 0.032 * S], [0.056 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cBox = makeMesh(`turret_conduit_box_${tag}`, conduitBoxGeo, matFrame);
        cBox.position.set(sgn * 0.45 * S, L.portY, 0);
        animGroup.add(cBox);

        const pFlange = makeMesh(`turret_pipe_port_${tag}`, portFlangeGeo, matMetalY);
        pFlange.rotation.z = -sgn * Math.PI * 0.5;
        pFlange.position.set(sgn * L.portX, L.portY, 0);
        animGroup.add(pFlange);
    }
    conduitBoxGeo.dispose();
    portFlangeGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.89, 0.48), 0.058 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('turret_slew_ring', slewGearGeo, matMetalY));
    slewGear.position.set(0, -0.175 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const ledBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, -0.028 * S], [0, -0.028 * S]], 10);
    const ledBase = makeMesh('turret_mount_led_base', ledBaseGeo, matFrame);
    ledBase.position.set(0, -0.102 * S, -0.40 * S);
    const ledDome = makeMesh('turret_mount_led', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    ledDome.position.set(0, -0.132 * S, -0.40 * S);
    animGroup.add(ledBase, ledDome);
    ledBaseGeo.dispose();

    // ---- 2. 360° Yaw Turret Yoke (turret_yaw_pivot) ----
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const yawHubGeo = makeLatheProfile([
        [0, 0.025 * S], [0.30 * S, 0.025 * S], [0.315 * S, -0.035 * S],
        [0.29 * S, -0.125 * S], [0.24 * S, -0.155 * S], [0, -0.155 * S]
    ], 18);
    yawPivot.add(markNamedPart(makeMesh('turret_yaw_hub', yawHubGeo, matFrame)));
    yawHubGeo.dispose();

    const yokeCrown = markNamedPart(makeMesh(
        'turret_yoke_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.115 * S, 0.40 * S, 0.028 * S, 2, 2.45)),
        matArmor
    ));
    yokeCrown.position.set(0, -0.135 * S, -0.015 * S);
    yawPivot.add(yokeCrown);

    const armProfile = [
        [-0.135 * S, 0.02 * S], [0.125 * S, 0.02 * S],
        [0.095 * S, -0.21 * S], [0.072 * S, -0.285 * S],
        [-0.072 * S, -0.285 * S], [-0.105 * S, -0.20 * S]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.078 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.092 * S, 0.028 * S], [0.068 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`turret_yoke_arm_${tag}`, yokeArmGeo, matArmor));
        arm.position.set(sgn * L.yokeHalfW, -0.14 * S, 0);
        yawPivot.add(arm);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, trunnionCapGeo, matMetalY);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.032 * S), L.pitchPivotY - L.yawPivotY, 0);
        yawPivot.add(cap);
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    const rearPack = markNamedPart(makeMesh(
        'turret_rear_capacitor_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.16 * S, 0.16 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    rearPack.position.set(0, -0.145 * S, -0.24 * S);
    yawPivot.add(rearPack);

    const rearFinGeo = makeRoundedBox(0.30 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`turret_rear_fin_${f + 1}`, rearFinGeo, matMetalY);
        fin.position.set(0, -0.095 * S - f * 0.034 * S, -0.325 * S);
        yawPivot.add(fin);
    }
    rearFinGeo.dispose();

    const matStencil = makeCanvasDecal('mat_turret_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEF-09', w * 0.5, h * 0.48, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('LASER', w * 0.5, h * 0.78, w - 48);
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('turret_crown_stencil', yokeCrown, matStencil, [0.22 * S, 0.09 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: yawPivot
    });

    if (hasSensorPod) {
        const podPos = [L.yokeHalfW + 0.135 * S, -0.175 * S, 0.06 * S];
        makeStrutBetween('turret_sensor_bracket', [L.yokeHalfW, -0.165 * S, 0.03 * S], podPos, 0.032 * S, matFrame, { embed: 0.025 * S, parent: yawPivot });

        const podBody = markNamedPart(makeMesh(
            'turret_sensor_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.24 * S, 0.024 * S, 2, 2.45)),
            matArmor
        ));
        podBody.position.set(podPos[0], podPos[1], podPos[2]);
        yawPivot.add(podBody);

        const podLensBezelGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.038 * S, 0.032 * S], [0.038 * S, 0.008 * S], [0, 0.008 * S]], 14);
        podLensBezelGeo.rotateX(Math.PI * 0.5);
        const podBezel = makeMesh('turret_sensor_bezel', podLensBezelGeo, matFrame);
        podBezel.position.set(podPos[0], podPos[1], podPos[2] + 0.112 * S);
        yawPivot.add(podBezel);
        podLensBezelGeo.dispose();

        const podRingGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 16);
        const podRing = makeMesh('turret_sensor_glow_ring', podRingGeo, matGlow, false);
        podRing.position.set(podPos[0], podPos[1], podPos[2] + 0.142 * S);
        yawPivot.add(podRing);
        podRingGeo.dispose();

        const podLens = makeMesh('turret_sensor_lens', new THREE.SphereGeometry(0.036 * S, 12, 8), matLens, false);
        podLens.scale.set(1, 1, 0.45);
        podLens.position.set(podPos[0], podPos[1], podPos[2] + 0.132 * S);
        yawPivot.add(podLens);

        const antGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.008 * S, -0.16 * S], [0, -0.175 * S]], 8);
        const ant = makeMesh('turret_sensor_antenna', antGeo, matMetalY);
        ant.position.set(podPos[0] + 0.035 * S, podPos[1] - 0.055 * S, podPos[2] - 0.06 * S);
        yawPivot.add(ant);
        antGeo.dispose();
    }

    // ---- 3. Pitch Receiver, Energy Core & Hydraulic Actuator (barrel_pitch_pivot) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.pitchPivotY - L.yawPivotY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 75] }
    }));

    const breechBody = markNamedPart(makeMesh(
        'turret_breech_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.032 * S, 2, 2.45)),
        matArmor
    ));
    breechBody.position.set(0, 0, 0.02 * S);
    pitchPivot.add(breechBody);

    const upperShroud = makeMesh(
        'turret_breech_top_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.breechW * 0.78, 0.058 * S, L.breechD * 0.86, 0.016 * S, 2, 2.5)),
        matFrame
    );
    upperShroud.position.set(0, L.breechH * 0.5 + 0.018 * S, 0.03 * S);
    const lowerShroud = makeMesh(
        'turret_breech_bot_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.breechW * 0.74, 0.052 * S, L.breechD * 0.82, 0.015 * S, 2, 2.5)),
        matFrame
    );
    lowerShroud.position.set(0, -L.breechH * 0.5 - 0.016 * S, 0.04 * S);
    pitchPivot.add(upperShroud, lowerShroud);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ventGeo = makeRecessedPanel(0.032 * S, 0.11 * S, 0.24 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const vent = makeMesh(`turret_breech_vent_${tag}`, ventGeo, matFrame);
        vent.position.set(sgn * (L.breechW * 0.5 + 0.006 * S), 0, 0.07 * S);
        pitchPivot.add(vent);
        ventGeo.dispose();
    }

    const rearCapGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, -0.042 * S], [0.088 * S, -0.055 * S], [0, -0.055 * S]], 16);
    rearCapGeo.rotateX(Math.PI * 0.5);
    const rearCap = markNamedPart(makeMesh('turret_breech_rear_cap', rearCapGeo, matFrame));
    rearCap.position.set(0, 0, -L.breechD * 0.5 + 0.02 * S);
    pitchPivot.add(rearCap);
    rearCapGeo.dispose();

    const matRearGauge = makeCanvasDecal('mat_turret_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.75, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('98%', w * 0.5, h * 0.58, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('turret_rear_power_gauge', rearCap, matRearGauge, [0.155 * S, 0.155 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: pitchPivot
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pitchPivot, [0, 0, 0.16 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.075 * S], [0.068 * S, -0.055 * S], [0.082 * S, 0], [0.068 * S, 0.055 * S], [0, 0.075 * S]
    ], 12);
    coreGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('turret_laser_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.095 * S, 0.012 * S, 8, 16);
    corePivot.add(makeMesh('turret_core_cage_ring', coreRingGeo, matMetalY));
    coreRingGeo.dispose();

    buildTelescopingPiston(
        'pitch_actuator',
        yawPivot, [0, -0.20 * S, -0.24 * S],
        pitchPivot, [0, 0.09 * S, -0.19 * S],
        [0.026 * S, 0.015 * S],
        { cylinder: matFrame, rod: matBarrel },
        { embed: 0.02 * S, maxStrokeRatio: 1.75 }
    );

    // ---- 4. Recoil Slide & Modular Laser Barrel Assembly (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', pitchPivot, [0, 0, L.recoilPivotZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const collarPlate = markNamedPart(makeMesh(
        'turret_barrel_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.19 * S, 0.08 * S, 0.020 * S, 2, 2.5)),
        matFrame
    ));
    collarPlate.position.set(0, 0, 0.01 * S);
    recoilPivot.add(collarPlate);

    const barrelOffsets = barrelMode === 'single_heavy'
        ? [[0, 0, L.rBarrelSingle]]
        : barrelMode === 'twin_pulse'
            ? [[-0.088 * S, 0, L.rBarrelTwin], [0.088 * S, 0, L.rBarrelTwin]]
            : [[0, 0.062 * S, L.rBarrelTri], [-0.064 * S, -0.044 * S, L.rBarrelTri], [0.064 * S, -0.044 * S, L.rBarrelTri]];

    for (let idx = 0; idx < barrelOffsets.length; idx++) {
        const [bx, by, rB] = barrelOffsets[idx];
        const bTag = `b${idx + 1}`;
        const tubeGeo = makeLatheProfile([
            [0, -0.04 * S], [rB * 1.18, -0.04 * S], [rB * 1.18, 0.12 * S],
            [rB, 0.15 * S], [rB * 0.92, L.barrelL - 0.07 * S],
            [rB * 1.16, L.barrelL - 0.05 * S], [rB * 1.16, L.barrelL],
            [rB * 0.78, L.barrelL], [0, L.barrelL - 0.02 * S]
        ], 14);
        tubeGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh(`turret_laser_barrel_${bTag}`, tubeGeo, matBarrel));
        barrelMesh.position.set(bx, by, 0);
        recoilPivot.add(barrelMesh);
        tubeGeo.dispose();

        const coilGeo = new THREE.TorusGeometry(rB * 1.12, rB * 0.22, 8, 14);
        for (let c = 0; c < 2; c++) {
            const coil = makeMesh(`turret_focus_coil_${bTag}_${c + 1}`, coilGeo, matMetalY);
            coil.position.set(bx, by, L.barrelL * (0.34 + c * 0.28));
            recoilPivot.add(coil);
        }
        coilGeo.dispose();

        const emitRingGeo = new THREE.TorusGeometry(rB * 0.96, rB * 0.18, 8, 14);
        const emitRing = makeMesh(`turret_muzzle_glow_${bTag}`, emitRingGeo, matGlow, false);
        emitRing.position.set(bx, by, L.barrelL + 0.004 * S);
        recoilPivot.add(emitRing);
        emitRingGeo.dispose();

        const lensMesh = makeMesh(`turret_muzzle_lens_${bTag}`, new THREE.SphereGeometry(rB * 0.76, 10, 8), matLens, false);
        lensMesh.scale.set(1, 1, 0.42);
        lensMesh.position.set(bx, by, L.barrelL - 0.004 * S);
        recoilPivot.add(lensMesh);
    }

    if (barrelMode === 'single_heavy') {
        const railGeo = makeRoundedBox(0.052 * S, 0.036 * S, L.barrelL * 0.76, 0.008 * S, 1, 2.5);
        const topRail = makeMesh('turret_heavy_rail_top', railGeo, matArmor);
        topRail.position.set(0, L.rBarrelSingle + 0.026 * S, L.barrelL * 0.44);
        const botRail = makeMesh('turret_heavy_rail_bot', railGeo, matFrame);
        botRail.position.set(0, -L.rBarrelSingle - 0.026 * S, L.barrelL * 0.44);
        recoilPivot.add(topRail, botRail);
        railGeo.dispose();
    } else if (barrelMode === 'twin_pulse') {
        const bridgeGeo = makeRoundedBox(0.24 * S, 0.058 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const zFrac of [0.36, 0.74]) {
            const bridge = makeMesh(`turret_twin_clamp_${zFrac > 0.5 ? 'fwd' : 'mid'}`, bridgeGeo, matArmor);
            bridge.position.set(0, 0, L.barrelL * zFrac);
            recoilPivot.add(bridge);
        }
        bridgeGeo.dispose();
    } else {
        const triClampGeo = makeLatheProfile([
            [0.032 * S, 0], [0.118 * S, 0], [0.118 * S, 0.052 * S], [0.032 * S, 0.052 * S]
        ], 6);
        triClampGeo.rotateX(Math.PI * 0.5);
        for (const zFrac of [0.34, 0.72]) {
            const clampMesh = makeMesh(`turret_tri_clamp_${zFrac > 0.5 ? 'fwd' : 'mid'}`, triClampGeo, matArmor);
            clampMesh.position.set(0, 0.006 * S, L.barrelL * zFrac);
            recoilPivot.add(clampMesh);
        }
        triClampGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelL + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX - 0.105 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX + 0.105 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([ceilingPad, ceilingFlange, slewGear], { name: 'col_ceiling_mount', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(yawPivot, { name: 'col_turret_yoke', type: 'box', parentNode: yawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}