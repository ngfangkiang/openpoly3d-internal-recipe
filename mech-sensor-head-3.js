// Asset: mech_sensor_head | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_sensor_head',
    name: 'Mech Sensor Head',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'sensor_turret', 'pipe_ports'],
    sceneTags: ['mech', 'mecha', 'sensor', 'head', 'radar', 'optics', 'turret', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'stealth_graphite', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        opticCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasRadarCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Tri-Optic', values: { colorway: 'vanguard_white', accentColor: '', headWidth: 1.0, opticCount: 3, hasRadarCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Mono-Eye', values: { colorway: 'tactical_olive', accentColor: '', headWidth: 0.88, opticCount: 1, hasRadarCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Command Array', values: { colorway: 'hazard_amber', accentColor: '', headWidth: 1.15, opticCount: 3, hasRadarCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Stealth Optics', values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', headWidth: 1.02, opticCount: 2, hasRadarCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Optic Low Profile', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', headWidth: 1.08, opticCount: 2, hasRadarCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_torso_core', 'mech_shoulder_missile_pod', 'mech_articulated_arm', 'mech_hydraulic_leg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'stealth_graphite', 'hazard_amber'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headWidth = clamp(options.headWidth, 0.85, 1.18, 1.0);
    const opticCount = clampInt(options.opticCount, 1, 3, 3);
    const hasRadarCrest = options.hasRadarCrest !== undefined ? Boolean(options.hasRadarCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headWidth, opticCount, hasRadarCrest, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_white: { armor: '#DCE4EC', trim: '#2F6FD6', frame: '#3A414A', metal: '#C4CED8', rubber: '#262B32', glow: '#00E5FF', glass: '#7BC8F6' },
        tactical_olive: { armor: '#53624C', trim: '#C98A3A', frame: '#32383D', metal: '#B8C0C8', rubber: '#22262A', glow: '#FF9E2C', glass: '#8ED2B4' },
        stealth_graphite: { armor: '#383F4B', trim: '#C93B4B', frame: '#232830', metal: '#9AA5B4', rubber: '#1C2026', glow: '#FF3B6B', glass: '#5FA8D3' },
        hazard_amber: { armor: '#D9922B', trim: '#3A414A', frame: '#2D323A', metal: '#D4B05A', rubber: '#23262C', glow: '#00E5FF', glass: '#9CE0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = headWidth * S;
    const L = strictLayout({
        S, W,
        rBase: 0.45 * S,
        baseH: 0.22 * S,
        slewY: 0.25 * S,
        rSlew: 0.34 * S,
        trunnionRelY: 0.25 * S,
        headW: 0.72 * W,
        headH: 0.46 * S,
        headD: 0.62 * S,
        visorW: 0.56 * W,
        visorH: 0.21 * S,
        visorD: 0.12 * S,
        rEar: 0.14 * S,
        rLensMain: 0.082 * S,
        rLensSide: 0.052 * S,
        crownTopRelY: 0.315 * S,
        rRadar: 0.155 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.20, hdrMetalness: 0.44,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_mech_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_mech_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_visor_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mech_sensor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_metal) matByName.mat_mech_metal.color.set(p.metal);
        if (matByName.mat_mech_visor_glass) matByName.mat_mech_visor_glass.color.set(p.glass);
        if (matByName.mat_mech_sensor_glow) {
            matByName.mat_mech_sensor_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_sensor_glow, g, 0.38);
            setNightEmissive(matByName.mat_mech_sensor_glow, g, 1.65);
        }
    });

    // ---- 1. Static Neck Mounting Collar & Base Plinth (animGroup) ----
    const baseRubberGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.045 * S], [L.rBase * 0.94, 0.065 * S], [0, 0.065 * S]
    ], 16);
    const baseRubber = markNamedPart(makeMesh('mech_base_gasket', baseRubberGeo, matRubber));
    animGroup.add(baseRubber);

    const baseCollarGeo = makeLatheProfile([
        [0, 0.055 * S], [L.rBase * 0.92, 0.055 * S], [L.rBase * 0.90, 0.14 * S],
        [L.rSlew * 1.08, 0.19 * S], [L.rSlew * 1.04, L.slewY], [0, L.slewY]
    ], 16);
    const baseCollar = markNamedPart(makeMesh('mech_neck_collar_base', bakeConvexEdgeHighlight(baseCollarGeo), matFrame));
    animGroup.add(baseCollar);

    const slewRingGeo = makeLatheProfile([
        [0, L.slewY - 0.025 * S], [L.rSlew * 1.07, L.slewY - 0.025 * S],
        [L.rSlew * 1.07, L.slewY + 0.015 * S], [0, L.slewY + 0.015 * S]
    ], 20);
    animGroup.add(makeMesh('mech_slew_bearing_ring', slewRingGeo, matMetal));

    const boltGeo = makeRoundedBox(0.046 * S, 0.032 * S, 0.046 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`mech_collar_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * L.rBase * 0.84, 0.145 * S, Math.sin(ang) * L.rBase * 0.84);
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.068 * S, 0.032 * S],
        [0.068 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mech_data_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBase * 0.86), 0.105 * S, 0);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    const rearManifold = markNamedPart(makeMesh(
        'mech_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.13 * S, 0.16 * S, 0.02 * S, 2, 2.4)),
        matFrame
    ));
    rearManifold.position.set(0, 0.115 * S, -(L.rBase * 0.82));
    animGroup.add(rearManifold);

    for (const sgn of [-1, 1]) {
        const hoseGeo = makeTaperedTube([
            [sgn * 0.10 * S, 0.11 * S, -(L.rBase * 0.86)],
            [sgn * 0.24 * S, 0.12 * S, -(L.rBase * 0.88)],
            [sgn * 0.34 * S, 0.11 * S, -(L.rBase * 0.56)],
            [sgn * 0.36 * S, 0.10 * S, -(L.rBase * 0.25)]
        ], [0.026 * S, 0.024 * S, 0.024 * S, 0.026 * S], 12, 8);
        animGroup.add(makeMesh(`mech_base_conduit_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matRubber));
    }

    // ---- 2. Yaw Gimbal Turntable & Trunnion Yokes (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turntableGeo = makeLatheProfile([
        [0, -0.01 * S], [L.rSlew, -0.01 * S], [L.rSlew, 0.055 * S], [L.rSlew * 0.88, 0.075 * S], [0, 0.075 * S]
    ], 16);
    turretYaw.add(markNamedPart(makeMesh('mech_yaw_turntable', bakeConvexEdgeHighlight(turntableGeo), matFrame)));

    const bellowsGeo = makeLatheProfile([
        [0, 0.06 * S], [0.16 * S, 0.06 * S], [0.14 * S, 0.10 * S], [0.165 * S, 0.13 * S],
        [0.14 * S, 0.16 * S], [0.165 * S, 0.19 * S], [0.145 * S, 0.22 * S], [0.16 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    turretYaw.add(markNamedPart(makeMesh('mech_neck_bellows', bellowsGeo, matRubber)));

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.24 * S, 0.16 * S, 0.018 * S, 2, 2.4));
    const axleCapGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.04 * S], [0.044 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`mech_trunnion_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matFrame);
        yoke.position.set(sgn * (0.21 * W), 0.15 * S, 0);
        turretYaw.add(yoke);

        const cap = makeMesh(`mech_trunnion_axle_${sgn > 0 ? 'l' : 'r'}`, axleCapGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (0.24 * W), L.trunnionRelY, 0);
        turretYaw.add(cap);
    }
    yokeGeo.dispose();
    axleCapGeo.dispose();

    const frontNeckGuard = makeMesh(
        'mech_front_neck_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * W, 0.10 * S, 0.10 * S, 0.018 * S, 2, 2.4)),
        matArmor
    );
    frontNeckGuard.position.set(0, 0.08 * S, 0.22 * S);
    frontNeckGuard.rotation.x = -0.22;
    turretYaw.add(frontNeckGuard);

    // ---- 3. Pitching Sensor Head Assembly (barrel_pitch_pivot) ----
    const headPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionRelY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 18] }
    }));

    // Coupled telescoping hydraulic pitch pistons bridging turretYaw -> headPitch
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `mech_pitch_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.16 * W, 0.05 * S, -0.21 * S],
            headPitch, [sgn * 0.16 * W, -0.04 * S, -0.25 * S],
            [0.026 * S, 0.015 * S],
            { cylinder: matFrame, rod: matMetal },
            { embed: 0.018 * S, maxStrokeRatio: 1.45 }
        );
    }

    // Primary sculpted mecha cranium
    const cranium = markNamedPart(makeMesh(
        'mech_head_cranium',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.058 * S, 2, L.smooth, 0.90)),
        matArmor
    ));
    cranium.position.set(0, 0.05 * S, 0);
    headPitch.add(cranium);

    // Sculpted upper brow cowl overhanging visor
    const browPlate = markNamedPart(makeMesh(
        'mech_brow_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.03, 0.115 * S, L.headD * 0.86, 0.026 * S, 2, 2.45)),
        matArmor
    ));
    browPlate.position.set(0, 0.225 * S, 0.06 * S);
    headPitch.add(browPlate);

    // Brow accent trim strip
    const browTrim = makeMesh(
        'mech_brow_trim_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, 0.042 * S, 0.08 * S, 0.010 * S, 1, 2.5)),
        matTrim
    );
    browTrim.position.set(0, 0.255 * S, 0.305 * S);
    headPitch.add(browTrim);

    // Front brow insignia decal
    const matBrowDecal = makeCanvasDecal('mat_mech_brow_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UNIT-09', w * 0.5, h * 0.52, w - 72);
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('mech_brow_decal', browPlate, matBrowDecal, [0.22 * W, 0.075 * S], {
        face: '+z', offsetUV: [0, -0.01 * S], surfaceOffset: 0.0045 * S, parent: headPitch
    });

    // Recessed front optical visor bay (+Z)
    const visorBay = markNamedPart(makeMesh(
        'mech_visor_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.visorW, L.visorH, L.visorD, 0.030 * S, 0.082 * S, 0.012 * S, { upAxis: '+z' })),
        matFrame
    ));
    visorBay.position.set(0, 0.045 * S, L.headD * 0.5 + 0.032 * S);
    headPitch.add(visorBay);

    // Internal optic mounting rail
    const opticRail = makeMesh(
        'mech_optic_rail',
        makeRoundedBox(L.visorW * 0.84, 0.055 * S, 0.036 * S, 0.008 * S, 1, 2.5),
        matFrame
    );
    opticRail.position.set(0, 0.045 * S, L.headD * 0.5 + 0.016 * S);
    headPitch.add(opticRail);

    // Configurable multi-optic camera lens array (opticCount = 1, 2, or 3)
    const opticSpecs = opticCount === 1
        ? [{ id: 'center', x: 0, r: L.rLensMain * 1.12, len: 0.062 * S }]
        : opticCount === 2
            ? [
                { id: 'l', x: 0.135 * W, r: L.rLensMain * 0.92, len: 0.056 * S },
                { id: 'r', x: -0.135 * W, r: L.rLensMain * 0.92, len: 0.056 * S }
            ]
            : [
                { id: 'center', x: 0, r: L.rLensMain, len: 0.062 * S },
                { id: 'l', x: 0.185 * W, r: L.rLensSide, len: 0.048 * S },
                { id: 'r', x: -0.185 * W, r: L.rLensSide, len: 0.048 * S }
            ];

    for (const spec of opticSpecs) {
        const barrelGeo = makeLatheProfile([
            [0, 0], [spec.r * 1.06, 0], [spec.r * 1.06, spec.len * 0.62],
            [spec.r * 0.92, spec.len * 0.72], [spec.r * 0.92, spec.len],
            [spec.r * 0.72, spec.len], [0, spec.len * 0.82]
        ], 16);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrel = markNamedPart(makeMesh(`mech_optic_barrel_${spec.id}`, barrelGeo, matMetal));
        barrel.position.set(spec.x, 0.045 * S, L.headD * 0.5 + 0.014 * S);
        headPitch.add(barrel);

        const irisGeo = makeLatheProfile([
            [0, 0], [spec.r * 0.62, 0], [spec.r * 0.56, 0.014 * S], [0, 0.018 * S]
        ], 14);
        irisGeo.rotateX(Math.PI * 0.5);
        const iris = makeMesh(`mech_optic_iris_${spec.id}`, irisGeo, matGlow, false);
        iris.position.set(spec.x, 0.045 * S, L.headD * 0.5 + 0.014 * S + spec.len * 0.78);
        headPitch.add(iris);
    }

    // Protective curved front visor glass
    const visorGlass = markNamedPart(makeMesh(
        'mech_visor_glass',
        makeCurvedPatch(L.visorW * 0.88, L.visorH * 0.72, 0.012 * S, 0.042 * S, 0.012 * S, { segX: 10, segY: 4 }),
        matGlass,
        false
    ));
    visorGlass.position.set(0, 0.045 * S, L.headD * 0.5 + 0.088 * S);
    headPitch.add(visorGlass);

    // Lower chin / mandible armor guard + rangefinder slit
    const chinGuard = markNamedPart(makeMesh(
        'mech_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.62, 0.115 * S, 0.22 * S, 0.024 * S, 2, 2.4, 0.86)),
        matTrim
    ));
    chinGuard.position.set(0, -0.145 * S, L.headD * 0.5 - 0.02 * S);
    headPitch.add(chinGuard);

    const chinSensor = makeMesh(
        'mech_chin_rangefinder',
        makeRoundedBox(0.14 * W, 0.032 * S, 0.03 * S, 0.006 * S, 1, 2.5),
        matGlow,
        false
    );
    chinSensor.position.set(0, -0.145 * S, L.headD * 0.5 + 0.086 * S);
    headPitch.add(chinSensor);

    // Cheek vents & side armor plates
    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.34 * S, 0.02 * S, 2, 2.4));
    const earPodGeo = makeLatheProfile([
        [0, 0], [L.rEar, 0], [L.rEar, 0.055 * S], [L.rEar * 0.82, 0.085 * S], [0, 0.085 * S]
    ], 16);
    const earRingGeo = makeLatheProfile([
        [0, 0], [L.rEar * 0.74, 0], [L.rEar * 0.74, 0.024 * S], [L.rEar * 0.58, 0.032 * S], [0, 0.032 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`mech_cheek_plate_${sgn > 0 ? 'l' : 'r'}`, cheekPlateGeo, matArmor);
        cheek.position.set(sgn * (L.headW * 0.5 + 0.01 * S), -0.02 * S, 0.05 * S);
        headPitch.add(cheek);

        const earPod = markNamedPart(makeMesh(`mech_ear_pod_${sgn > 0 ? 'l' : 'r'}`, earPodGeo, matFrame));
        earPod.rotation.z = -sgn * Math.PI * 0.5;
        earPod.position.set(sgn * (L.headW * 0.5 + 0.025 * S), 0.05 * S, -0.03 * S);
        headPitch.add(earPod);

        const earRing = makeMesh(`mech_ear_ring_${sgn > 0 ? 'l' : 'r'}`, earRingGeo, matMetal);
        earRing.rotation.z = -sgn * Math.PI * 0.5;
        earRing.position.set(sgn * (L.headW * 0.5 + 0.095 * S), 0.05 * S, -0.03 * S);
        headPitch.add(earRing);
    }
    cheekPlateGeo.dispose();
    earPodGeo.dispose();
    earRingGeo.dispose();

    // Circular telemetry gauge on left ear pod
    const matEarDial = makeCanvasDecal('mat_mech_ear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, -Math.PI * 0.75, Math.PI * 0.45); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    const leftEarCap = makeMesh(
        'mech_ear_dial_mount',
        makeLatheProfile([[0, 0], [L.rEar * 0.54, 0], [L.rEar * 0.54, 0.018 * S], [0, 0.018 * S]], 14),
        matFrame
    );
    leftEarCap.rotation.z = -Math.PI * 0.5;
    leftEarCap.position.set(L.headW * 0.5 + 0.118 * S, 0.05 * S, -0.03 * S);
    headPitch.add(leftEarCap);
    mountSurfaceDecal('mech_ear_dial_decal', leftEarCap, matEarDial, [L.rEar * 0.94, L.rEar * 0.94], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: headPitch
    });

    // ---- 4. Hero Asymmetry Accents (Left Comms Antenna vs Right Target Designator Pod) ----
    const antBladePts = [
        [0, 0], [0.075 * S, 0], [0.045 * S, 0.24 * S], [-0.035 * S, 0.36 * S], [-0.07 * S, 0.34 * S], [-0.02 * S, 0.14 * S]
    ];
    const antBlade = markNamedPart(makeMesh(
        'mech_comms_antenna_blade',
        bakeConvexEdgeHighlight(makeBeveledExtrude(antBladePts, 0.026 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 })),
        matTrim
    ));
    antBlade.position.set(L.headW * 0.5 + 0.065 * S, 0.12 * S, -0.05 * S);
    headPitch.add(antBlade);

    const antWhip = makeMesh(
        'mech_comms_whip',
        makeTaperedTube([[0, 0, 0], [0.01 * S, 0.18 * S, -0.06 * S], [0.02 * S, 0.36 * S, -0.13 * S]], [0.012 * S, 0.008 * S, 0.005 * S], 8, 6),
        matMetal
    );
    antWhip.position.set(L.headW * 0.5 + 0.065 * S, 0.34 * S, -0.10 * S);
    headPitch.add(antWhip);

    const antBeacon = makeMesh('mech_antenna_beacon', new THREE.SphereGeometry(0.019 * S, 8, 8), matGlow, false);
    antBeacon.position.set(L.headW * 0.5 + 0.085 * S, 0.70 * S, -0.23 * S);
    headPitch.add(antBeacon);

    // Right side tactical target-designator pod + armored cable loop
    const sidePod = markNamedPart(makeMesh(
        'mech_right_designator_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, 0.24 * S, 0.02 * S, 2, 2.4)),
        matFrame
    ));
    sidePod.position.set(-(L.headW * 0.5 + 0.095 * S), 0.12 * S, 0.02 * S);
    headPitch.add(sidePod);

    const sidePodLensGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0, 0.036 * S]], 12);
    sidePodLensGeo.rotateX(Math.PI * 0.5);
    const sidePodLens = makeMesh('mech_right_pod_lens', sidePodLensGeo, matMetal);
    sidePodLens.position.set(-(L.headW * 0.5 + 0.095 * S), 0.12 * S, 0.135 * S);
    headPitch.add(sidePodLens);

    const sidePodCore = makeMesh('mech_right_pod_emitter', new THREE.SphereGeometry(0.026 * S, 8, 8), matGlow, false);
    sidePodCore.position.set(-(L.headW * 0.5 + 0.095 * S), 0.12 * S, 0.165 * S);
    headPitch.add(sidePodCore);

    const podCable = makeMesh(
        'mech_right_pod_cable',
        makeTaperedTube([
            [-(L.headW * 0.5 + 0.09 * S), 0.10 * S, -0.09 * S],
            [-(L.headW * 0.5 + 0.12 * S), 0.06 * S, -0.18 * S],
            [-(L.headW * 0.5 - 0.01 * S), 0.04 * S, -0.22 * S]
        ], 0.018 * S, 10, 8),
        matRubber
    );
    headPitch.add(podCable);

    // ---- 5. Rear Cranial Heat-Sink Pack & Top Crown Polish (back_34 & top_down) ----
    const rearHousing = markNamedPart(makeMesh(
        'mech_rear_heatsink_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, 0.34 * S, 0.16 * S, 0.026 * S, 2, 2.4)),
        matFrame
    ));
    rearHousing.position.set(0, 0.06 * S, -(L.headD * 0.5 + 0.04 * S));
    headPitch.add(rearHousing);

    const finGeo = makeRoundedBox(L.headW * 0.66, 0.022 * S, 0.065 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mech_rear_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, -0.04 * S + f * 0.044 * S, -(L.headD * 0.5 + 0.115 * S));
        headPitch.add(fin);
    }
    finGeo.dispose();

    const matRearScreen = makeCanvasDecal('mat_mech_rear_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const bars = [0.78, 0.62, 0.92, 0.48, 0.84];
        bars.forEach((b, idx) => {
            ctx2d.fillStyle = idx === 2 ? glowHex : '#4A7C9B';
            ctx2d.fillRect(28 + idx * 42, h - 28 - b * 66, 28, b * 66);
        });
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('OPTIC SYS OK', 26, 36, w - 52);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('mech_rear_screen_decal', rearHousing, matRearScreen, [0.24 * W, 0.085 * S], {
        face: '-z', offsetUV: [0, 0.105 * S], surfaceOffset: 0.0045 * S, parent: headPitch
    });

    const crownPlate = markNamedPart(makeMesh(
        'mech_crown_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.64, 0.075 * S, L.headD * 0.72, 0.02 * S, 2, 2.4)),
        matArmor
    ));
    crownPlate.position.set(0, 0.28 * S, -0.04 * S);
    headPitch.add(crownPlate);

    const crownVentGeo = makeRoundedBox(0.09 * W, 0.028 * S, 0.26 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`mech_crown_vent_${sgn > 0 ? 'l' : 'r'}`, crownVentGeo, matFrame);
        vent.position.set(sgn * (L.headW * 0.24), 0.312 * S, -0.04 * S);
        headPitch.add(vent);
    }
    crownVentGeo.dispose();

    // ---- 6. Optional Rotating Top LiDAR / Radar Crest (hasRadarCrest) ----
    if (hasRadarCrest) {
        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', headPitch, [0, L.crownTopRelY, -0.04 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarPedestalGeo = makeLatheProfile([
            [0, -0.015 * S], [L.rRadar * 0.76, -0.015 * S], [L.rRadar * 0.72, 0.055 * S],
            [L.rRadar, 0.075 * S], [L.rRadar, 0.145 * S], [L.rRadar * 0.84, 0.168 * S], [0, 0.168 * S]
        ], 16);
        radarPivot.add(markNamedPart(makeMesh('mech_lidar_drum', bakeConvexEdgeHighlight(radarPedestalGeo), matMetal)));

        const radarBar = markNamedPart(makeMesh(
            'mech_radar_sweep_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * W, 0.048 * S, 0.075 * S, 0.012 * S, 2, 2.4)),
            matTrim
        ));
        radarBar.position.set(0, 0.115 * S, 0);
        radarPivot.add(radarBar);

        const scannerSlit = makeMesh(
            'mech_lidar_scanner_slit',
            makeRoundedBox(0.28 * W, 0.018 * S, 0.082 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        scannerSlit.position.set(0, 0.115 * S, 0);
        radarPivot.add(scannerSlit);

        // Classic angled mecha V-fin crest on front brow
        const vFinPts = [[0, 0], [0.24 * W, 0.11 * S], [0.22 * W, 0.145 * S], [0, 0.048 * S]];
        const vFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vFinPts, 0.020 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`mech_brow_vfin_${sgn > 0 ? 'l' : 'r'}`, vFinGeo, matTrim);
            fin.position.set(0, 0.25 * S, 0.33 * S);
            fin.rotation.y = sgn > 0 ? -0.18 : Math.PI + 0.18;
            headPitch.add(fin);
        }
        vFinGeo.dispose();

        const crestGem = makeMesh(
            'mech_vfin_center_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.044 * S, 0.010 * S, 1, 2.4)),
            matFrame
        );
        crestGem.position.set(0, 0.275 * S, 0.34 * S);
        headPitch.add(crestGem);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rBase * 0.96), 0.105 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBase * 0.96, 0.105 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', headPitch, [0, 0.045 * S, L.headD * 0.5 + 0.11 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', headPitch, [0, L.crownTopRelY + (hasRadarCrest ? 0.18 * S : 0.015 * S), -0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([baseRubber, baseCollar, rearManifold], { name: 'col_neck_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cranium, browPlate, visorBay, rearHousing], { name: 'col_sensor_head', type: 'box', parentNode: headPitch, layer: 'mechanism' });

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