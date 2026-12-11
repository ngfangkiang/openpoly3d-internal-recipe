// Asset: wall_mounted_sentry_gun | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism | Pivot: wall-back

export const meta = {
    id: 'wall_mounted_sentry_gun',
    name: 'Wall-Mounted Sentry Gun',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'wall-back',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'wall_mount'],
    sceneTags: ['sentry', 'turret', 'wall', 'defense', 'scifi', 'security', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'hazard_amber', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelConfig: { type: 'select', group: 'structure', default: 'twin_autocannon', options: ['single_heavy', 'twin_autocannon', 'quad_rotary'] },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Twin Sentry', values: { colorway: 'tactical_slate', accentColor: '', barrelConfig: 'twin_autocannon', hasArmorShield: true, hasAmmoPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Cannon', values: { colorway: 'orbital_white', accentColor: '', barrelConfig: 'single_heavy', hasArmorShield: false, hasAmmoPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Quad Minigun', values: { colorway: 'hazard_amber', accentColor: '', barrelConfig: 'quad_rotary', hasArmorShield: true, hasAmmoPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Alert Red Night Sentry', values: { colorway: 'tactical_slate', accentColor: '#FF3B6B', barrelConfig: 'twin_autocannon', hasArmorShield: true, hasAmmoPod: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Orbital Unshielded Quad', values: { colorway: 'orbital_white', accentColor: '#00E5FF', barrelConfig: 'quad_rotary', hasArmorShield: false, hasAmmoPod: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['corridor_blast_door', 'ceiling_security_camera', 'ammo_supply_crate_scifi', 'security_terminal_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'hazard_amber', 'orbital_white'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelConfig = pick(options.barrelConfig, ['single_heavy', 'twin_autocannon', 'quad_rotary'], 'twin_autocannon');
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const hasAmmoPod = options.hasAmmoPod !== undefined ? Boolean(options.hasAmmoPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelConfig, hasArmorShield, hasAmmoPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_slate: { armor: '#4B5563', trim: '#D4A24C', frame: '#2E3440', barrel: '#9BA6B4', rubber: '#1F232A', glow: '#00E5FF', stripe: '#F5B041' },
        hazard_amber: { armor: '#D9822B', trim: '#3A414A', frame: '#2B303A', barrel: '#B4BECB', rubber: '#1E2228', glow: '#FF9E2C', stripe: '#1E2228' },
        orbital_white: { armor: '#DDE4EC', trim: '#2F6FD6', frame: '#3A4352', barrel: '#B8C4D0', rubber: '#222730', glow: '#00E5FF', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plateW: 0.56 * S,
        plateH: 0.62 * S,
        plateD: 0.065 * S,
        armY: -0.06 * S,
        armW: 0.28 * S,
        armH: 0.14 * S,
        turretZ: 0.46 * S,
        armTopY: 0.01 * S,
        yawY: 0.075 * S,
        rTurret: 0.175 * S,
        pitchLocalY: 0.165 * S,
        cheekX: 0.135 * S,
        recvW: 0.215 * S,
        recvH: 0.185 * S,
        recvD: 0.34 * S,
        recoilLocalZ: 0.165 * S,
        barrelLen: (barrelConfig === 'quad_rotary' ? 0.52 : (barrelConfig === 'single_heavy' ? 0.48 : 0.46)) * S,
        rBarrel: (barrelConfig === 'single_heavy' ? 0.036 : (barrelConfig === 'twin_autocannon' ? 0.024 : 0.016)) * S,
        rCluster: 0.048 * S,
        rOptic: 0.042 * S,
        rDrum: 0.092 * S,
        muzzleLocalZ: (barrelConfig === 'quad_rotary' ? 0.54 : (barrelConfig === 'single_heavy' ? 0.52 : 0.50)) * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matArmor = makeMat('mat_sentry_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_sentry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.78
    });
    const matFrame = makeMat('mat_sentry_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBarrel = makeMat('mat_sentry_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_sentry_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sentry_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_sentry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_sentry_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 18, 0);
            ctx2d.lineTo(i + 18 - 32, 34);
            ctx2d.lineTo(i - 32, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 44, w - 20, h - 54);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SENTRY-04', w * 0.5, h * 0.52, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('AUTO TARGETING', w * 0.5, h * 0.78, w - 36);
    }, {
        width: 256, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matDrumCap = makeCanvasDecal('mat_sentry_drum_cap', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B35';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('20MM', w * 0.5, h * 0.46, w * 0.64);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('AP-I', w * 0.5, h * 0.67, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sentry_armor) matByName.mat_sentry_armor.color.set(p.armor);
        if (matByName.mat_sentry_trim) matByName.mat_sentry_trim.color.set(p.trim);
        if (matByName.mat_sentry_frame) matByName.mat_sentry_frame.color.set(p.frame);
        if (matByName.mat_sentry_barrel) matByName.mat_sentry_barrel.color.set(p.barrel);
        if (matByName.mat_sentry_rubber) matByName.mat_sentry_rubber.color.set(p.rubber);
        if (matByName.mat_sentry_glow) {
            matByName.mat_sentry_glow.color.set(g);
            setDayEmissive(matByName.mat_sentry_glow, g, 0.45);
            setNightEmissive(matByName.mat_sentry_glow, g, 1.65);
        }
        if (matByName.mat_sentry_stencil) {
            setDayEmissive(matByName.mat_sentry_stencil, g, 0.18);
            setNightEmissive(matByName.mat_sentry_stencil, g, 0.95);
        }
    });

    // ---- 1. Wall Mounting Plate & Cantilever Support Bracket (animGroup) ----
    const hw = L.plateW * 0.5;
    const hh = L.plateH * 0.5;
    const ch = 0.085 * S;
    const platePts = [
        [-hw + ch, -hh], [hw - ch, -hh], [hw, -hh + ch], [hw, hh - ch],
        [hw - ch, hh], [-hw + ch, hh], [-hw, hh - ch], [-hw, -hh + ch]
    ];
    const wallPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.012 * S, { axis: 'z', bevelSegments: 2 }));
    const wallPlate = markNamedPart(makeMesh('sentry_wall_plate', wallPlateGeo, matFrame));
    wallPlate.position.set(0, 0, L.plateD * 0.5);
    animGroup.add(wallPlate);
    wallPlateGeo.dispose();

    const wallGasket = makeMesh('sentry_wall_gasket', makeRoundedBox(L.plateW * 0.88, L.plateH * 0.88, 0.016 * S, 0.006 * S, 1, 2.5), matRubber);
    wallGasket.position.set(0, 0, 0.008 * S);
    animGroup.add(wallGasket);

    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.019 * S, 0.036 * S], [0, 0.036 * S]], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    let boltIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            boltIdx++;
            const bolt = makeMesh(`sentry_wall_bolt_${boltIdx}`, boltGeo, matTrim);
            bolt.position.set(sx * (hw - 0.075 * S), sy * (hh - 0.075 * S), L.plateD - 0.008 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const junctionBox = makeMesh('sentry_junction_box', makeRecessedPanel(0.24 * S, 0.13 * S, 0.08 * S, 0.022 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }), matArmor);
    junctionBox.position.set(0, -hh + 0.115 * S, L.plateD + 0.028 * S);
    animGroup.add(junctionBox);

    const armLen = L.turretZ + 0.15 * S - (L.plateD - 0.02 * S);
    const armCenterZ = (L.plateD - 0.02 * S) + armLen * 0.5;
    const cantileverArm = markNamedPart(makeMesh('sentry_cantilever_arm', bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, armLen, 0.024 * S, 2, smooth)), matArmor));
    cantileverArm.position.set(0, L.armY, armCenterZ);
    animGroup.add(cantileverArm);

    const gussetPts = [
        [L.plateD - 0.015 * S, L.armY - 0.20 * S],
        [L.plateD + 0.24 * S, L.armY - 0.04 * S],
        [L.plateD + 0.24 * S, L.armY + 0.02 * S],
        [L.plateD - 0.015 * S, L.armY + 0.02 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const gusset = makeMesh(`sentry_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gusset.position.set(sgn * (L.armW * 0.34), 0, 0);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const powerCableGeo = makeTaperedTube([
        [0.055 * S, -hh + 0.115 * S, L.plateD + 0.045 * S],
        [0.075 * S, L.armY - 0.16 * S, L.plateD + 0.16 * S],
        [0.055 * S, L.armY - 0.13 * S, L.turretZ - 0.08 * S],
        [0.035 * S, L.armY - 0.03 * S, L.turretZ - 0.02 * S]
    ], 0.019 * S, 14, 8);
    animGroup.add(makeMesh('sentry_power_cable', powerCableGeo, matRubber));
    powerCableGeo.dispose();

    const slewCollarGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 0.96, 0], [L.rTurret * 0.96, 0.028 * S],
        [L.rTurret * 0.86, 0.042 * S], [L.rTurret * 0.86, 0.082 * S], [0, 0.082 * S]
    ], 20);
    const slewCollar = markNamedPart(makeMesh('sentry_slew_collar', slewCollarGeo, matFrame));
    slewCollar.position.set(0, L.armTopY - 0.014 * S, L.turretZ);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    // ---- 2. Turret Yaw Assembly (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rTurret, -0.015 * S], [L.rTurret, 0.032 * S],
        [L.rTurret * 0.92, 0.052 * S], [0, 0.052 * S]
    ], 20);
    turretYawPivot.add(markNamedPart(makeMesh('sentry_turret_deck', deckGeo, matArmor)));
    deckGeo.dispose();

    const cheekPts = [
        [-0.085 * S, 0.025 * S], [0.095 * S, 0.025 * S],
        [0.068 * S, L.pitchLocalY + 0.052 * S], [-0.065 * S, L.pitchLocalY + 0.052 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const capGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0.034 * S, 0.034 * S], [0, 0.034 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`sentry_trunnion_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`sentry_trunnion_cap_${tag}`, capGeo, matTrim);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + 0.018 * S), L.pitchLocalY, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const counterweight = markNamedPart(makeMesh('sentry_rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.115 * S, 0.145 * S, 0.02 * S, 2, smooth)), matArmor));
    counterweight.position.set(0, 0.088 * S, -0.115 * S);
    turretYawPivot.add(counterweight);

    const finGeo = makeRoundedBox(0.18 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`sentry_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.058 * S + f * 0.028 * S, -0.192 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const antennaGeo = makeTaperedTube([
        [-0.095 * S, 0.135 * S, -0.14 * S],
        [-0.115 * S, 0.255 * S, -0.165 * S],
        [-0.122 * S, 0.345 * S, -0.175 * S]
    ], [0.012 * S, 0.007 * S, 0.004 * S], 8, 6);
    turretYawPivot.add(makeMesh('sentry_comms_antenna', antennaGeo, matTrim));
    antennaGeo.dispose();

    const beaconCollar = makeMesh('sentry_beacon_collar', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.022 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]], 10), matFrame);
    beaconCollar.position.set(0.082 * S, 0.140 * S, -0.125 * S);
    const beaconDome = makeMesh('sentry_status_beacon', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.082 * S, 0.172 * S, -0.125 * S);
    turretYawPivot.add(beaconCollar, beaconDome);

    // ---- 3. Barrel Pitch Assembly (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 32] }
    }));

    const receiver = markNamedPart(makeMesh('sentry_receiver_body', bakeConvexEdgeHighlight(makeRoundedBox(L.recvW, L.recvH, L.recvD, 0.026 * S, 2, smooth)), matArmor));
    receiver.position.set(0, 0.01 * S, 0.025 * S);
    barrelPitchPivot.add(receiver);

    mountSurfaceDecal('sentry_receiver_decal', receiver, matStencil, [0.155 * S, 0.115 * S], {
        face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
    });

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(
            `sentry_side_vent_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.026 * S, 0.085 * S, 0.16 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        vent.position.set(sgn * (L.recvW * 0.5 + 0.004 * S), 0.01 * S, -0.02 * S);
        barrelPitchPivot.add(vent);
    }

    const railGeo = makeRoundedBox(0.095 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    for (let r = 0; r < 3; r++) {
        const rail = makeMesh(`sentry_top_rail_${r + 1}`, railGeo, matFrame);
        rail.position.set(0, L.recvH * 0.5 + 0.014 * S, 0.085 * S + r * 0.044 * S);
        barrelPitchPivot.add(rail);
    }
    railGeo.dispose();

    // Optical Target-Acquisition Sensor Pod
    const sensorPod = markNamedPart(makeMesh('sentry_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.105 * S, 0.145 * S, 0.018 * S, 2, smooth)), matFrame));
    sensorPod.position.set(-0.072 * S, L.recvH * 0.5 + 0.048 * S, 0.055 * S);
    barrelPitchPivot.add(sensorPod);

    const bezelGeo = makeLatheProfile([[0.028 * S, 0], [L.rOptic, 0], [L.rOptic, 0.028 * S], [0.034 * S, 0.036 * S], [0.028 * S, 0.036 * S]], 14);
    bezelGeo.rotateX(Math.PI * 0.5);
    const opticBezel = makeMesh('sentry_optic_bezel', bezelGeo, matTrim);
    opticBezel.position.set(-0.072 * S, L.recvH * 0.5 + 0.050 * S, 0.122 * S);
    barrelPitchPivot.add(opticBezel);
    bezelGeo.dispose();

    const opticLens = makeMesh('sentry_optic_lens', new THREE.SphereGeometry(0.027 * S, 12, 10), matGlow, false);
    opticLens.scale.set(1, 1, 0.45);
    opticLens.position.set(-0.072 * S, L.recvH * 0.5 + 0.050 * S, 0.138 * S);
    const opticGlass = makeMesh('sentry_optic_glass', new THREE.SphereGeometry(0.032 * S, 12, 10), matGlass, false);
    opticGlass.scale.set(1, 1, 0.52);
    opticGlass.position.set(-0.072 * S, L.recvH * 0.5 + 0.050 * S, 0.144 * S);
    barrelPitchPivot.add(opticLens, opticGlass);

    const laserEmitter = makeMesh('sentry_laser_emitter', makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.042 * S], [0, 0.042 * S]], 8), matTrim);
    laserEmitter.rotation.x = Math.PI * 0.5;
    laserEmitter.position.set(-0.018 * S, L.recvH * 0.5 + 0.028 * S, 0.118 * S);
    barrelPitchPivot.add(laserEmitter);

    // Optional Ballistic Armor Shield
    if (hasArmorShield) {
        const shieldPts = [
            [-0.018 * S, -0.095 * S], [0.028 * S, -0.095 * S],
            [0.052 * S, 0.045 * S], [0.018 * S, 0.115 * S],
            [-0.018 * S, 0.095 * S]
        ];
        const sideShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
        for (const sgn of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`sentry_armor_shield_${sgn > 0 ? 'l' : 'r'}`, sideShieldGeo, matArmor));
            wing.position.set(sgn * (L.recvW * 0.5 + 0.026 * S), 0.015 * S, 0.145 * S);
            wing.rotation.y = -sgn * 0.18;
            barrelPitchPivot.add(wing);
        }
        sideShieldGeo.dispose();

        const browShield = markNamedPart(makeMesh('sentry_shield_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.recvW + 0.08 * S, 0.032 * S, 0.12 * S, 0.009 * S, 1, 2.5)), matTrim));
        browShield.position.set(0, L.recvH * 0.5 + 0.016 * S, 0.175 * S);
        browShield.rotation.x = 0.22;
        barrelPitchPivot.add(browShield);
    }

    // Optional Asymmetric Side Ammo Pod (+X side)
    if (hasAmmoPod) {
        const drumGeo = makeLatheProfile([
            [0, -0.072 * S], [L.rDrum * 0.88, -0.072 * S], [L.rDrum, -0.056 * S],
            [L.rDrum, 0.056 * S], [L.rDrum * 0.88, 0.072 * S], [0, 0.072 * S]
        ], 18);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = markNamedPart(makeMesh('sentry_ammo_drum', drumGeo, matArmor));
        ammoDrum.position.set(L.recvW * 0.5 + 0.095 * S, -0.02 * S, 0.02 * S);
        barrelPitchPivot.add(ammoDrum);
        drumGeo.dispose();

        mountSurfaceDecal('sentry_drum_decal', ammoDrum, matDrumCap, [L.rDrum * 1.56, L.rDrum * 1.56], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
        });

        const feedChuteGeo = makeTaperedTube([
            [L.recvW * 0.5 + 0.068 * S, 0.038 * S, 0.02 * S],
            [L.recvW * 0.5 + 0.035 * S, 0.048 * S, 0.032 * S],
            [L.recvW * 0.5 - 0.015 * S, 0.025 * S, 0.042 * S]
        ], [0.024 * S, 0.022 * S, 0.022 * S], 10, 6, { profile: 'rect', aspect: 1.5, normalHint: [0, 0, 1] });
        barrelPitchPivot.add(makeMesh('sentry_ammo_chute', feedChuteGeo, matFrame));
        feedChuteGeo.dispose();

        makeStrutBetween('sentry_ammo_bracket',
            [L.recvW * 0.5 - 0.015 * S, -0.045 * S, 0.02 * S],
            [L.recvW * 0.5 + 0.065 * S, -0.045 * S, 0.02 * S],
            0.018 * S, matTrim, { parent: barrelPitchPivot, embed: 0.015 * S }
        );
    }

    // Telescoping Hydraulic Elevation Piston
    buildTelescopingPiston(
        'sentry_elev_piston',
        turretYawPivot, [0, 0.042 * S, 0.132 * S],
        barrelPitchPivot, [0, -L.recvH * 0.42, 0.132 * S],
        [0.022 * S, 0.013 * S],
        { cylinder: matFrame, rod: matBarrel },
        { embed: 0.015 * S, overlapRatio: 0.42, maxStrokeRatio: 1.55 }
    );

    // ---- 4. Recoil & Barrel Assembly (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.065 * S, 0] }, slideAxis: [0, 0, -1]
    }));

    const buildMuzzleBrakeGeo = (rB) => {
        const g = makeLatheProfile([
            [rB * 0.65, 0], [rB * 1.42, 0], [rB * 1.48, 0.018 * S],
            [rB * 1.24, 0.026 * S], [rB * 1.45, 0.048 * S], [rB * 1.32, 0.072 * S],
            [rB * 0.72, 0.072 * S], [rB * 0.65, 0]
        ], 12);
        g.rotateX(Math.PI * 0.5);
        return g;
    };

    if (barrelConfig === 'single_heavy') {
        const bGeo = makeLatheProfile([
            [0, -0.03 * S], [L.rBarrel * 1.35, -0.03 * S], [L.rBarrel * 1.35, 0.14 * S],
            [L.rBarrel, 0.16 * S], [L.rBarrel * 0.92, L.barrelLen], [0, L.barrelLen]
        ], 14);
        bGeo.rotateX(Math.PI * 0.5);
        recoilPivot.add(markNamedPart(makeMesh('sentry_barrel_heavy', bGeo, matBarrel)));
        bGeo.dispose();

        const shroud = makeMesh('sentry_barrel_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.21 * S, 0.018 * S, 2, smooth)), matFrame);
        shroud.position.set(0, 0, 0.095 * S);
        recoilPivot.add(shroud);

        const mbGeo = buildMuzzleBrakeGeo(L.rBarrel);
        const mb = makeMesh('sentry_muzzle_brake', mbGeo, matFrame);
        mb.position.set(0, 0, L.barrelLen - 0.012 * S);
        recoilPivot.add(mb);
        mbGeo.dispose();
    } else if (barrelConfig === 'twin_autocannon') {
        const bGeo = makeLatheProfile([
            [0, -0.03 * S], [L.rBarrel * 1.28, -0.03 * S], [L.rBarrel * 1.28, 0.12 * S],
            [L.rBarrel, 0.14 * S], [L.rBarrel * 0.94, L.barrelLen], [0, L.barrelLen]
        ], 12);
        bGeo.rotateX(Math.PI * 0.5);
        const mbGeo = buildMuzzleBrakeGeo(L.rBarrel);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.056 * S;
            const barrel = markNamedPart(makeMesh(`sentry_barrel_${tag}`, bGeo, matBarrel));
            barrel.position.set(bx, 0, 0);
            recoilPivot.add(barrel);

            const mb = makeMesh(`sentry_muzzle_brake_${tag}`, mbGeo, matFrame);
            mb.position.set(bx, 0, L.barrelLen - 0.012 * S);
            recoilPivot.add(mb);
        }
        bGeo.dispose();
        mbGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.072 * S, 0.042 * S, 0.012 * S, 1, 2.5));
        for (const [idx, cz] of [0.12 * S, 0.30 * S].entries()) {
            const cl = makeMesh(`sentry_barrel_clamp_${idx + 1}`, clampGeo, matFrame);
            cl.position.set(0, 0, cz);
            recoilPivot.add(cl);
        }
        clampGeo.dispose();

        const gasGeo = makeLatheProfile([[0, -0.02 * S], [0.014 * S, -0.02 * S], [0.014 * S, 0.31 * S], [0, 0.31 * S]], 8);
        gasGeo.rotateX(Math.PI * 0.5);
        const gasTube = makeMesh('sentry_gas_return_tube', gasGeo, matTrim);
        gasTube.position.set(0, -0.034 * S, 0);
        recoilPivot.add(gasTube);
        gasGeo.dispose();
    } else {
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 90, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const bGeo = makeLatheProfile([[0, -0.03 * S], [L.rBarrel, -0.03 * S], [L.rBarrel, L.barrelLen], [0, L.barrelLen]], 10);
        bGeo.rotateX(Math.PI * 0.5);
        for (let b = 0; b < 4; b++) {
            const ang = Math.PI * 0.25 + b * Math.PI * 0.5;
            const barrel = makeMesh(`sentry_rotary_barrel_${b + 1}`, bGeo, matBarrel);
            barrel.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
            rotorPivot.add(barrel);
        }
        bGeo.dispose();

        const spindleGeo = makeLatheProfile([[0, -0.03 * S], [0.022 * S, -0.03 * S], [0.022 * S, L.barrelLen - 0.03 * S], [0, L.barrelLen - 0.03 * S]], 10);
        spindleGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(makeMesh('sentry_rotor_spindle', spindleGeo, matFrame));
        spindleGeo.dispose();

        const discGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rCluster + L.rBarrel + 0.012 * S, -0.016 * S],
            [L.rCluster + L.rBarrel + 0.012 * S, 0.016 * S], [0, 0.016 * S]
        ], 16);
        discGeo.rotateX(Math.PI * 0.5);
        for (const [idx, dz] of [0.14 * S, 0.36 * S, L.barrelLen - 0.045 * S].entries()) {
            const disc = makeMesh(`sentry_rotor_clamp_${idx + 1}`, discGeo, matBarrel);
            disc.position.set(0, 0, dz);
            rotorPivot.add(disc);
        }
        discGeo.dispose();
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, -hh + 0.115 * S, 0], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([wallPlate, cantileverArm, slewCollar], { name: 'col_wall_mount', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_barrel_assembly', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'wall-back',
        rigMetrics: {}
    });
}