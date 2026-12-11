// Asset: mech_leg_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Heavy articulated mech knee/leg joint with concentric rotary gear drum, telescoping hydraulic pistons, and modular armor guards.
export const meta = {
    id: 'mech_leg_joint',
    name: 'Heavy Mech Leg Joint',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_joint', 'pipe_ports'],
    sceneTags: ['mech', 'leg_joint', 'knee_joint', 'hydraulic', 'actuator', 'factory', 'machinery', 'robotics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'tactical_slate', 'titan_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flexDeg: { type: 'number', group: 'proportion', default: 20, min: 0, max: 45, step: 5 },
        armorShields: { type: 'boolean', group: 'structure', default: true },
        dualPistons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Industrial Joint', values: { colorway: 'hazard_yellow', accentColor: '', flexDeg: 20, armorShields: true, dualPistons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Single-Actuator', values: { colorway: 'tactical_slate', accentColor: '', flexDeg: 5, armorShields: false, dualPistons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Titan Knee Unit', values: { colorway: 'titan_crimson', accentColor: '', flexDeg: 35, armorShields: true, dualPistons: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', flexDeg: 25, armorShields: true, dualPistons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Dual-Piston Rig', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', flexDeg: 40, armorShields: false, dualPistons: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_hydraulic_foot', 'mech_torso_reactor', 'factory_servo_arm', 'heavy_mech_shoulder_joint'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_slate', 'titan_crimson'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flexDeg = clamp(options.flexDeg, 0, 45, 20);
    const armorShields = options.armorShields !== undefined ? Boolean(options.armorShields) : true;
    const dualPistons = options.dualPistons !== undefined ? Boolean(options.dualPistons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flexDeg, armorShields, dualPistons, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#E09F24', frame: '#363D47', drum: '#C2CDD8', base: '#242830', hose: '#2C313A', glow: '#00E5FF' },
        tactical_slate: { armor: '#536273', frame: '#2E343E', drum: '#D4A24C', base: '#20242B', hose: '#272C34', glow: '#FF9E2C' },
        titan_crimson: { armor: '#B83340', frame: '#323842', drum: '#C8D2DC', base: '#22262E', hose: '#2A2E36', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        bevelSeg: roleProfile.bevelSegments || 2,
        baseW: 1.24 * S,
        baseH: 0.16 * S,
        baseD: 1.06 * S,
        lowerH: 0.62 * S,
        axleY: 0.86 * S,
        upperLen: 0.82 * S,
        clevisHalfX: 0.25 * S,
        rDrum: 0.25 * S,
        rGear: 0.30 * S,
        rPin: 0.11 * S,
        rPistonCyl: (dualPistons ? 0.062 : 0.088) * S,
        rPistonRod: (dualPistons ? 0.036 : 0.052) * S,
        pistonX: (dualPistons ? 0.21 : 0.0) * S,
        rGauge: 0.105 * S,
        flexRad: -flexDeg * (Math.PI / 180)
    });

    const matBase = makeMat('mat_joint_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matArmor = makeMat('mat_joint_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.38,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_joint_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matDrum = makeMat('mat_joint_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_joint_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_joint_rubber', 'secondary_trim', {
        color: pal.hose, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_joint_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_joint_armor) matByName.mat_joint_armor.color.set(p.armor);
        if (matByName.mat_joint_frame) matByName.mat_joint_frame.color.set(p.frame);
        if (matByName.mat_joint_drum) matByName.mat_joint_drum.color.set(p.drum);
        if (matByName.mat_joint_base) matByName.mat_joint_base.color.set(p.base);
        if (matByName.mat_joint_rubber) matByName.mat_joint_rubber.color.set(p.hose);
        if (matByName.mat_joint_beacon) {
            matByName.mat_joint_beacon.color.set(g);
            setDayEmissive(matByName.mat_joint_beacon, g, 0.30);
            setNightEmissive(matByName.mat_joint_beacon, g, 1.55);
        }
    });

    // 1. Heavy Mounting Plinth & Lower Shin Clevis Cradle
    const basePlinth = markNamedPart(makeMesh('joint_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, L.bevelSeg, L.smooth)), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.028 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`joint_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.008 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const lowerCore = markNamedPart(makeMesh('joint_lower_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.62 * S, 0.038 * S, L.bevelSeg, L.smooth, 0.90)), matFrame));
    lowerCore.position.set(0, L.baseH + 0.20 * S, 0.02 * S);
    animGroup.add(lowerCore);

    const frontBay = makeMesh('joint_front_recess_bay', makeRecessedPanel(0.46 * S, 0.28 * S, 0.08 * S, 0.045 * S, 0.035 * S, 0.012 * S, { face: '+z' }), matArmor);
    frontBay.position.set(0, L.baseH + 0.22 * S, 0.345 * S);
    animGroup.add(frontBay);

    const matStencil = makeCanvasDecal('mat_joint_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09F24';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 16, 48); ctx2d.lineTo(i - 36, 48);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KJ-09 SERVO', w * 0.5, h * 0.58, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('MAX 420 BAR', w * 0.5, h * 0.82, w * 0.82);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('joint_front_spec_plate', frontBay, matStencil, [0.34 * S, 0.17 * S], { face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    // Twin lower clevis arms cradling the rotary knee axle
    const clevisArmPts = [
        [-0.19 * S, -0.34 * S], [0.19 * S, -0.34 * S],
        [0.15 * S, 0.06 * S], [0.12 * S, 0.18 * S],
        [0, 0.22 * S], [-0.12 * S, 0.18 * S], [-0.15 * S, 0.06 * S]
    ];
    const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisArmPts, 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`joint_lower_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matFrame));
        arm.position.set(sx * L.clevisHalfX, L.axleY - 0.08 * S, 0);
        animGroup.add(arm);

        makeStrutBetween(`joint_clevis_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.42 * S, L.baseH + 0.04 * S, 0.14 * S], [sx * (L.clevisHalfX + 0.02 * S), L.axleY - 0.22 * S, 0.04 * S], 0.036 * S, matArmor, { embed: 0.02 * S, parent: animGroup });
    }
    clevisGeo.dispose();

    // Rear hydraulic manifold block, cooling fins, and side pipe flanges
    const manifold = markNamedPart(makeMesh('joint_hydraulic_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.34 * S, 0.28 * S, 0.028 * S, L.bevelSeg, L.smooth)), matFrame));
    manifold.position.set(0, L.baseH + 0.19 * S, -0.33 * S);
    animGroup.add(manifold);

    const finGeo = makeRoundedBox(0.56 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`joint_rear_cooling_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(0, L.baseH + 0.09 * S + i * 0.068 * S, -0.475 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S],
        [0.082 * S, 0.035 * S], [0.082 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`joint_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * 0.36 * S, L.baseH + 0.20 * S, -0.33 * S);
        animGroup.add(port);

        const hoseGeo = makeTaperedTube([
            [sx * 0.30 * S, L.baseH + 0.32 * S, -0.30 * S],
            [sx * 0.38 * S, L.baseH + 0.44 * S, -0.18 * S],
            [sx * 0.32 * S, L.baseH + 0.48 * S, -0.02 * S],
            [sx * 0.26 * S, L.baseH + 0.38 * S, 0.12 * S]
        ], [0.028 * S, 0.026 * S, 0.026 * S, 0.028 * S], 14, 10);
        animGroup.add(makeMesh(`joint_hydraulic_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }
    flangeGeo.dispose();

    // Asymmetric side telemetry box, circular pressure gauge & status beacon (+X hero asymmetry)
    const teleBox = markNamedPart(makeMesh('joint_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.32 * S, 0.28 * S, 0.024 * S, L.bevelSeg, L.smooth)), matArmor));
    teleBox.position.set(0.42 * S, L.baseH + 0.22 * S, 0.12 * S);
    animGroup.add(teleBox);

    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.042 * S],
        [L.rGauge * 0.98, 0.052 * S], [0, 0.052 * S]
    ], 18);
    dialHousingGeo.rotateZ(-Math.PI * 0.5);
    const dialHousing = makeMesh('joint_gauge_housing', dialHousingGeo, matFrame);
    dialHousing.position.set(0.515 * S, L.baseH + 0.24 * S, 0.12 * S);
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_joint_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E09F24';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.75, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('joint_pressure_gauge', dialHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const beaconBase = makeMesh('joint_beacon_base', makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.042 * S, 0.046 * S], [0, 0.046 * S]
    ], 12), matFrame);
    beaconBase.position.set(0.42 * S, L.baseH + 0.37 * S, 0.12 * S);
    const beaconDome = makeMesh('joint_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0.42 * S, L.baseH + 0.425 * S, 0.12 * S);
    animGroup.add(beaconBase, beaconDome);

    // 2. Concentric Rotary Knee Gear Drum (`gear_pivot` along X-axis, aoAxis: 'radial_x')
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rGear, L.rGear * 0.82, 0.46), 0.18 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('joint_rotary_gear', cogGeo, matDrum)));
    cogGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rPin * 1.25, -0.34 * S], [L.rPin * 1.25, -0.29 * S],
        [L.rDrum, -0.27 * S], [L.rDrum, -0.11 * S], [L.rDrum * 0.88, -0.10 * S],
        [L.rDrum * 0.88, 0.10 * S], [L.rDrum, 0.11 * S], [L.rDrum, 0.27 * S],
        [L.rPin * 1.25, 0.29 * S], [L.rPin * 1.25, 0.34 * S], [0, 0.34 * S]
    ], 20);
    drumGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('joint_axle_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const capBoltGeo = makeRoundedBox(0.032 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
            const lug = makeMesh(`joint_drum_lug_${sx > 0 ? 'l' : 'r'}_${b + 1}`, capBoltGeo, matChrome);
            lug.position.set(sx * 0.345 * S, Math.sin(ang) * (L.rPin * 0.72), Math.cos(ang) * (L.rPin * 0.72));
            gearPivot.add(lug);
        }
    }
    capBoltGeo.dispose();

    // 3. Articulated Upper Thigh Yoke (`boom_pivot` zeroed, preview flexion in `boom_flex_offset`)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [0, L.axleY, 0], {
        role: 'knee_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 45] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_flex_offset', { rot: [L.flexRad, 0, 0] });

    const upperCheekPts = [
        [-0.14 * S, -0.10 * S], [0.14 * S, -0.10 * S],
        [0.16 * S, L.upperLen * 0.45], [0.13 * S, L.upperLen * 0.88],
        [-0.13 * S, L.upperLen * 0.88], [-0.16 * S, L.upperLen * 0.45]
    ];
    const upperCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperCheekPts, 0.085 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`joint_upper_yoke_${sx > 0 ? 'l' : 'r'}`, upperCheekGeo, matFrame));
        cheek.position.set(sx * 0.14 * S, 0, 0);
        boomHost.add(cheek);
    }
    upperCheekGeo.dispose();

    const upperBridge = markNamedPart(makeMesh('joint_upper_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.34 * S, 0.032 * S, L.bevelSeg, L.smooth)), matArmor));
    upperBridge.position.set(0, L.upperLen * 0.62, 0.01 * S);
    boomHost.add(upperBridge);

    const topFlange = markNamedPart(makeMesh('joint_upper_mount_collar', makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.055 * S], [0.175 * S, 0.065 * S],
        [0.175 * S, 0.14 * S], [0.21 * S, 0.15 * S], [0.21 * S, 0.19 * S], [0, 0.19 * S]
    ], 18), matChrome));
    topFlange.position.set(0, L.upperLen * 0.80, 0);
    boomHost.add(topFlange);

    const topBoltGeo = makeRoundedBox(0.038 * S, 0.028 * S, 0.038 * S, 0.008 * S, 1, 2.6);
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const tb = makeMesh(`joint_collar_bolt_${k + 1}`, topBoltGeo, matFrame);
        tb.position.set(Math.cos(a) * 0.165 * S, L.upperLen * 0.80 + 0.195 * S, Math.sin(a) * 0.165 * S);
        boomHost.add(tb);
    }
    topBoltGeo.dispose();

    const upperStrip = makeMesh('joint_upper_status_strip', makeRoundedBox(0.24 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.5), matGlow, false);
    upperStrip.position.set(0, L.upperLen * 0.66, 0.182 * S);
    boomHost.add(upperStrip);

    // Optional Modular Knee Armor Shields (`armorShields` structure knob)
    if (armorShields) {
        const kneeGuardPts = [
            [-0.20 * S, -0.18 * S], [0.20 * S, -0.18 * S],
            [0.24 * S, 0.08 * S], [0.14 * S, 0.28 * S],
            [-0.14 * S, 0.28 * S], [-0.24 * S, 0.08 * S]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kneeGuardPts, 0.08 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }));
        const kneeShield = markNamedPart(makeMesh('joint_knee_armor_shield', guardGeo, matArmor));
        kneeShield.position.set(0, 0.16 * S, 0.30 * S);
        kneeShield.rotation.x = -0.18;
        boomHost.add(kneeShield);
        guardGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.38 * S, 0.26 * S, 0.022 * S, L.bevelSeg, L.smooth));
        for (const sx of [-1, 1]) {
            const shroud = markNamedPart(makeMesh(`joint_side_armor_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matArmor));
            shroud.position.set(sx * 0.255 * S, L.upperLen * 0.56, 0.04 * S);
            boomHost.add(shroud);
        }
        bumperGeo.dispose();
    }

    // 4. Telescoping Hydraulic Actuators (`buildTelescopingPiston` — look_at_pair across joint)
    const pistonSides = dualPistons ? [-1, 1] : [0];
    const lugGeo = makeRoundedBox(0.095 * S, 0.10 * S, 0.12 * S, 0.018 * S, 1, 2.5);
    for (const sx of pistonSides) {
        const tag = sx === 0 ? 'center' : (sx > 0 ? 'l' : 'r');
        const px = sx * L.pistonX;
        const ptA = [px, L.baseH + 0.28 * S, -0.34 * S];
        const ptB = [px, L.upperLen * 0.62, -0.19 * S];

        const lowerLug = makeMesh(`joint_piston_lug_low_${tag}`, lugGeo, matFrame);
        lowerLug.position.set(ptA[0], ptA[1], ptA[2] + 0.03 * S);
        animGroup.add(lowerLug);

        const upperLug = makeMesh(`joint_piston_lug_up_${tag}`, lugGeo, matFrame);
        upperLug.position.set(ptB[0], ptB[1], ptB[2] + 0.04 * S);
        boomHost.add(upperLug);

        buildTelescopingPiston(
            `joint_hydraulic_${tag}`,
            animGroup, ptA,
            boomHost, ptB,
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matArmor, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 0.72 }
        );
    }
    lugGeo.dispose();

    // 5. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.51 * S, L.baseH + 0.20 * S, -0.33 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.51 * S, L.baseH + 0.20 * S, -0.33 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', boomHost, [0, L.upperLen * 0.80 + 0.19 * S, 0], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, lowerCore, manifold, teleBox], { name: 'col_joint_lower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(boomHost, { name: 'col_joint_upper', type: 'box', parentNode: boomHost, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}