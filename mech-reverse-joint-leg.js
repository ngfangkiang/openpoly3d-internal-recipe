// Asset: mech_reverse_joint_leg | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (articulated reverse-joint bipedal legs + waist slew ring)

export const meta = {
    id: 'mech_reverse_joint_leg',
    name: 'Mech Reverse Joint Leg',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'articulated_walker', 'reverse_joint_legs', 'rotating_turret'],
    sceneTags: ['mech', 'mecha', 'reverse_joint', 'digitigrade', 'walker', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_gunmetal', options: ['tactical_gunmetal', 'desert_striker', 'crimson_ace', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stanceWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        armorClass: { type: 'select', group: 'structure', default: 'assault_std', options: ['recon_light', 'assault_std', 'heavy_siege'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Assault Reverse-Joint', values: { colorway: 'tactical_gunmetal', accentColor: '', stanceWidth: 1.0, armorClass: 'assault_std', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Scout Legs', values: { colorway: 'arctic_ghost', accentColor: '', stanceWidth: 0.85, armorClass: 'recon_light', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Strider', values: { colorway: 'crimson_ace', accentColor: '', stanceWidth: 1.15, armorClass: 'heavy_siege', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Jump Unit', values: { colorway: 'tactical_gunmetal', accentColor: '#00E5FF', stanceWidth: 1.05, armorClass: 'assault_std', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Heavy Wide', values: { colorway: 'desert_striker', accentColor: '#FF9E2C', stanceWidth: 1.2, armorClass: 'heavy_siege', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_assault_torso', 'mech_railgun_arm', 'mech_jump_booster_pack', 'mech_hangar_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_gunmetal', 'desert_striker', 'crimson_ace', 'arctic_ghost'], 'tactical_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stanceWidth = clamp(options.stanceWidth, 0.85, 1.2, 1.0);
    const armorClass = pick(options.armorClass, ['recon_light', 'assault_std', 'heavy_siege'], 'assault_std');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stanceWidth, armorClass, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tactical_gunmetal: { armor: '#5A6674', trim: '#2E343D', frame: '#363C46', chrome: '#C0CCD8', rubber: '#23272E', glow: '#FF9E2C', stripe: '#E8A838' },
        desert_striker: { armor: '#C7A97C', trim: '#4F4436', frame: '#383430', chrome: '#C8C4B8', rubber: '#272420', glow: '#00E5FF', stripe: '#D95B38' },
        crimson_ace: { armor: '#B6343E', trim: '#2A252C', frame: '#333640', chrome: '#D4A24C', rubber: '#222126', glow: '#00E5FF', stripe: '#F2C94C' },
        arctic_ghost: { armor: '#DCE4EC', trim: '#4A5666', frame: '#353C46', chrome: '#C8D6E4', rubber: '#262B33', glow: '#00E5FF', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isStd = armorClass === 'assault_std' || armorClass === 'heavy_siege';
    const isHeavy = armorClass === 'heavy_siege';
    const bulkMul = isHeavy ? 1.14 : (isStd ? 1.0 : 0.88);

    const L = strictLayout({
        S,
        hipY: 1.48 * S,
        pelvisW: 0.72 * S,
        pelvisH: 0.36 * S,
        pelvisD: 0.68 * S,
        hipX: 0.46 * S * stanceWidth,
        kneeX: 0.52 * S * stanceWidth,
        ankleX: 0.48 * S * stanceWidth,
        coxaLocalY: -0.04 * S,
        coxaLocalZ: 0.04 * S,
        kneeLocalY: -0.42 * S,
        kneeLocalZ: 0.38 * S,
        hockLocalY: -1.04 * S,
        hockLocalZ: -0.26 * S,
        tarsusDropY: -0.34 * S,
        tarsusFwdZ: 0.30 * S,
        footSoleBottomY: -0.44 * S,
        waistRingY: 0.22 * S,
        rWaistOuter: 0.34 * S,
        bulkMul
    });

    const matArmor = makeMat('mat_rj_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.min(0.28, roleProfile.roughnessLadder.armorOrPaint || 0.26),
        metalness: 0.24,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_rj_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.14,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_rj_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: roleProfile.roughnessLadder.innerFrame || 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_rj_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: roleProfile.roughnessLadder.chromePiston || 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_rj_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: roleProfile.roughnessLadder.rubberTire || 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rj_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_rj_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(28, 36, w - 56, 28);
        ctx.fillStyle = '#1E232B';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(40 + i * 76, 36);
            ctx.lineTo(74 + i * 76, 36);
            ctx.lineTo(54 + i * 76, 64);
            ctx.lineTo(20 + i * 76, 64);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RJ-09', w * 0.5, h * 0.52, w - 72);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('JUMP STRIDER', w * 0.5, h * 0.80, w - 80);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rj_armor) matByName.mat_rj_armor.color.set(p.armor);
        if (matByName.mat_rj_trim) matByName.mat_rj_trim.color.set(p.trim);
        if (matByName.mat_rj_frame) matByName.mat_rj_frame.color.set(p.frame);
        if (matByName.mat_rj_chrome) matByName.mat_rj_chrome.color.set(p.chrome);
        if (matByName.mat_rj_glow) {
            matByName.mat_rj_glow.color.set(g);
            setDayEmissive(matByName.mat_rj_glow, g, 0.35);
            setNightEmissive(matByName.mat_rj_glow, g, 1.6);
        }
    });

    // 1. Pelvic Chassis Root
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-18, 18], z: [-12, 12] }
    }));

    const pelvisCore = markNamedPart(makeMesh(
        'pelvis_core_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.048 * S, 2, 2.55)),
        matArmor
    ));
    chassisPivot.add(pelvisCore);

    const codpiece = makeMesh(
        'pelvis_front_codpiece',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.40 * S, 0.28 * S, 0.036 * S, { segments: 2, smoothness: 2.55, taper: 1.24, taperAnchor: 'bottom' })),
        matArmor
    );
    codpiece.position.set(0, -0.06 * S, L.pelvisD * 0.5 - 0.04 * S);
    chassisPivot.add(codpiece);
    mountSurfaceDecal('pelvis_unit_decal', codpiece, matUnitDecal, [0.24 * S, 0.12 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.04 * S] });

    const frontSensorBay = makeMesh(
        'pelvis_front_sensor_bay',
        makeRecessedPanel(0.24 * S, 0.10 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.008 * S),
        matTrim
    );
    frontSensorBay.position.set(0, 0.10 * S, L.pelvisD * 0.5 + 0.07 * S);
    const frontSensorCore = makeMesh(
        'pelvis_front_sensor_glow',
        makeRoundedBox(0.16 * S, 0.042 * S, 0.03 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    frontSensorCore.position.set(0, 0.10 * S, L.pelvisD * 0.5 + 0.095 * S);
    chassisPivot.add(frontSensorBay, frontSensorCore);

    const rearBustle = makeMesh(
        'pelvis_rear_thruster_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.24 * S, 0.036 * S, 2, 2.55)),
        matTrim
    );
    rearBustle.position.set(0, 0.02 * S, -L.pelvisD * 0.5 - 0.06 * S);
    const rearVent = makeMesh(
        'pelvis_rear_vent_bay',
        makeRecessedPanel(0.42 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S),
        matFrame
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, 0.02 * S, -L.pelvisD * 0.5 - 0.16 * S);
    chassisPivot.add(rearBustle, rearVent);

    const hipAxleGeo = makeLatheProfile([
        [0, -L.hipX], [0.095 * S, -L.hipX], [0.115 * S, -L.hipX * 0.65],
        [0.115 * S, L.hipX * 0.65], [0.095 * S, L.hipX], [0, L.hipX]
    ], 14);
    hipAxleGeo.rotateZ(-Math.PI * 0.5);
    const hipAxle = makeMesh('pelvis_hip_axle', hipAxleGeo, matFrame);
    hipAxle.position.set(0, L.coxaLocalY, L.coxaLocalZ);
    chassisPivot.add(hipAxle);
    hipAxleGeo.dispose();

    // Asymmetric telemetry transceiver on left rear hip bustle (strictly below & outside waist slew-ring sweep)
    const sidePod = makeMesh(
        'pelvis_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.20 * S, 0.022 * S, 2, 2.55)),
        matTrim
    );
    sidePod.position.set(L.pelvisW * 0.5 + 0.04 * S, 0.02 * S, -0.22 * S);
    const sideMast = makeMesh(
        'pelvis_telemetry_mast',
        makeRoundedBox(0.026 * S, 0.22 * S, 0.026 * S, 0.006 * S, 1, 2.5),
        matChrome
    );
    sideMast.position.set(L.pelvisW * 0.5 + 0.09 * S, 0.08 * S, -0.28 * S);
    sideMast.rotation.set(-0.42, 0, -0.35);
    chassisPivot.add(sidePod, sideMast);

    // 2. Waist Slew-Ring Turntable (Modular Torso Mount)
    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rWaistOuter + 0.03 * S, 0], [L.rWaistOuter + 0.03 * S, 0.045 * S],
        [L.rWaistOuter, 0.075 * S], [0, 0.075 * S]
    ], 18);
    const slewBase = makeMesh('waist_slew_ring_base', slewBaseGeo, matFrame);
    slewBase.position.set(0, L.pelvisH * 0.5 - 0.015 * S, -0.02 * S);
    chassisPivot.add(slewBase);
    slewBaseGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.waistRingY, -0.02 * S], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turntableGeo = makeLatheProfile([
        [0, 0], [L.rWaistOuter - 0.01 * S, 0], [L.rWaistOuter - 0.01 * S, 0.06 * S],
        [L.rWaistOuter - 0.05 * S, 0.11 * S], [0, 0.11 * S]
    ], 18);
    const turntableDeck = markNamedPart(makeMesh('waist_turntable_deck', turntableGeo, matArmor));
    turretYaw.add(turntableDeck);
    turntableGeo.dispose();

    const lugAngles = [['fl', 45], ['fr', -45], ['rl', 135], ['rr', -135]];
    for (const [tag, deg] of lugAngles) {
        const rad = (deg * Math.PI) / 180;
        const rLug = L.rWaistOuter - 0.04 * S;
        const lug = makeMesh(
            `waist_lock_lug_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.12 * S, 0.018 * S, 2, 2.55)),
            matTrim
        );
        lug.position.set(Math.sin(rad) * rLug, 0.07 * S, Math.cos(rad) * rLug);
        lug.rotation.y = rad;
        turretYaw.add(lug);
    }

    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const coupler = makeMesh(
            `waist_power_conduit_${tag}`,
            makeRoundedBox(0.08 * S, 0.07 * S, 0.16 * S, 0.016 * S, 2, 2.5),
            matChrome
        );
        coupler.position.set(sgn * (L.rWaistOuter - 0.06 * S), 0.055 * S, 0);
        turretYaw.add(coupler);
    }

    const coaxPort = makeMesh(
        'waist_coax_port',
        makeRoundedBox(0.12 * S, 0.07 * S, 0.10 * S, 0.016 * S, 2, 2.5),
        matFrame
    );
    coaxPort.position.set(0, 0.055 * S, L.rWaistOuter - 0.02 * S);
    turretYaw.add(coaxPort);

    // 3. Twin Articulated Reverse-Joint (Digitigrade) Mechanical Legs
    let sampleLegLen = 1.48 * S;
    let legL = null;
    let legR = null;
    const thrusterPivots = {};

    for (const [sgn, side] of [[1, 'l'], [-1, 'r']]) {
        const leg = buildMechanicalLeg(`leg_${side}1`, chassisPivot, {
            coxaPos: [sgn * L.hipX, L.coxaLocalY, L.coxaLocalZ],
            kneePos: [sgn * L.kneeX, L.kneeLocalY, L.kneeLocalZ],
            footPos: [sgn * L.ankleX, L.hockLocalY, L.hockLocalZ],
            yawDeg: 0,
            includeFemurPivot: true,
            includeAnklePivot: true,
            coxaAxes: ['y', 'z'],
            coxaLimitsDeg: { y: [-22, 22], z: [-18, 18] },
            femurLimitsDeg: { x: [-48, 38] },
            kneeLimitsDeg: { x: [-55, 45] },
            ankleLimitsDeg: { x: [-42, 48] }
        });
        if (side === 'l') legL = leg;
        else legR = leg;
        sampleLegLen = leg.legLength + Math.hypot(L.tarsusDropY, L.tarsusFwdZ);

        // Hip / Coxa drum + armor skirt
        const coxaDrumGeo = makeLatheProfile([
            [0, -0.11 * S], [0.13 * S, -0.11 * S], [0.15 * S, -0.07 * S],
            [0.15 * S, 0.07 * S], [0.13 * S, 0.11 * S], [0, 0.11 * S]
        ], 14);
        coxaDrumGeo.rotateZ(-Math.PI * 0.5);
        const coxaDrum = makeMesh(`coxa_drum_${side}`, coxaDrumGeo, matFrame);
        leg.coxaPivot.add(coxaDrum);
        coxaDrumGeo.dispose();

        const hipSkirt = makeMesh(
            `hip_skirt_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S * L.bulkMul, 0.24 * S, 0.34 * S, 0.026 * S, 2, 2.55)),
            matArmor
        );
        hipSkirt.position.set(sgn * 0.12 * S, 0.04 * S, 0.02 * S);
        hipSkirt.rotation.z = -sgn * 0.18;
        leg.coxaPivot.add(hipSkirt);

        // Segment 1: Forward-angled Upper Thigh (Femur)
        const fEnd = leg.femurEndLocal;
        const femurPitch = -Math.atan2(fEnd[1], Math.max(1e-4, fEnd[2]));
        makeStrutBetween(`femur_frame_${side}`, [0, 0, 0], fEnd, [0.095 * S, 0.08 * S], matFrame, { parent: leg.femurHost });

        const femurArmorUpper = makeMesh(
            `femur_armor_upper_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulkMul, 0.22 * S * L.bulkMul, leg.femurLength * 0.84, 0.036 * S, 2, 2.55)),
            matArmor
        );
        femurArmorUpper.position.set(fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.05 * S, fEnd[2] * 0.5 + 0.02 * S);
        femurArmorUpper.rotation.x = femurPitch;
        leg.femurHost.add(femurArmorUpper);

        const femurSidePlate = makeMesh(
            `femur_armor_side_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S * L.bulkMul, 0.18 * S, leg.femurLength * 0.72, 0.02 * S, 2, 2.55)),
            matTrim
        );
        femurSidePlate.position.set(fEnd[0] * 0.5 + sgn * 0.13 * S * L.bulkMul, fEnd[1] * 0.5 + 0.02 * S, fEnd[2] * 0.5);
        femurSidePlate.rotation.x = femurPitch;
        leg.femurHost.add(femurSidePlate);
        mountSurfaceDecal(`femur_decal_${side}`, femurSidePlate, matUnitDecal, [0.22 * S, 0.11 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045
        });

        const femurIntake = makeMesh(
            `femur_intake_${side}`,
            makeRecessedPanel(0.14 * S, 0.10 * S, 0.16 * S, 0.02 * S, 0.035 * S, 0.008 * S),
            matTrim
        );
        femurIntake.position.set(fEnd[0] * 0.45, fEnd[1] * 0.45 + 0.15 * S * L.bulkMul, fEnd[2] * 0.45 + 0.04 * S);
        femurIntake.rotation.x = femurPitch - 0.15;
        const femurStrip = makeMesh(
            `femur_sensor_strip_${side}`,
            makeRoundedBox(0.025 * S, 0.035 * S, 0.18 * S, 0.006 * S, 1, 2.5),
            matGlow,
            false
        );
        femurStrip.position.set(fEnd[0] * 0.5 + sgn * 0.165 * S * L.bulkMul, fEnd[1] * 0.5 + 0.06 * S, fEnd[2] * 0.5 + 0.02 * S);
        femurStrip.rotation.x = femurPitch;
        leg.femurHost.add(femurIntake, femurStrip);

        if (isStd) {
            const reactivePlate = makeMesh(
                `thigh_reactive_plate_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.14 * S, 0.28 * S, 0.015 * S, 2, 2.55)),
                matArmor
            );
            reactivePlate.position.set(fEnd[0] * 0.5 + sgn * 0.17 * S * L.bulkMul, fEnd[1] * 0.5 - 0.05 * S, fEnd[2] * 0.5 - 0.02 * S);
            reactivePlate.rotation.set(femurPitch, 0, -sgn * 0.12);
            leg.femurHost.add(reactivePlate);
        }

        if (isHeavy) {
            const hipPod = makeMesh(
                `hip_countermeasure_pod_${side}`,
                makeRecessedPanel(0.16 * S, 0.18 * S, 0.28 * S, 0.022 * S, 0.045 * S, 0.01 * S),
                matArmor
            );
            hipPod.position.set(sgn * 0.22 * S, 0.06 * S, -0.06 * S);
            leg.coxaPivot.add(hipPod);
        }

        // Segment 2: Front Knee -> Reverse-Bent Tibia (Upper Shin)
        const kDrumGeo = makeLatheProfile([
            [0, -0.12 * S], [0.115 * S, -0.12 * S], [0.135 * S, -0.07 * S],
            [0.135 * S, 0.07 * S], [0.115 * S, 0.12 * S], [0, 0.12 * S]
        ], 14);
        kDrumGeo.rotateZ(-Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}`, kDrumGeo, matFrame);
        leg.kneePivot.add(kneeDrum);
        kDrumGeo.dispose();

        const kneeGuard = makeMesh(
            `knee_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * L.bulkMul, 0.26 * S, 0.16 * S, 0.032 * S, { segments: 2, smoothness: 2.55, taper: 0.84, taperAnchor: 'bottom' })),
            matArmor
        );
        kneeGuard.position.set(0, 0.03 * S, 0.14 * S);
        kneeGuard.rotation.x = 0.22;
        leg.kneePivot.add(kneeGuard);

        if (isStd) {
            const kneeBumper = makeMesh(
                `knee_bumper_guard_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.10 * S, 0.02 * S, 2, 2.55)),
                matTrim
            );
            kneeBumper.position.set(0, 0.14 * S, 0.19 * S);
            kneeBumper.rotation.x = -0.35;
            leg.kneePivot.add(kneeBumper);
        }

        const tEnd = leg.footEndLocal;
        const tibiaRotX = Math.atan2(-tEnd[2], Math.max(1e-4, -tEnd[1]));
        makeStrutBetween(`tibia_frame_${side}`, [0, 0, 0], tEnd, [0.088 * S, 0.076 * S], matFrame, { parent: leg.kneePivot });

        const tibiaArmorFront = makeMesh(
            `tibia_armor_front_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S * L.bulkMul, leg.tibiaLength * 0.72, 0.18 * S * L.bulkMul, 0.03 * S, 2, 2.55)),
            matArmor
        );
        tibiaArmorFront.position.set(tEnd[0] * 0.48, tEnd[1] * 0.48 + 0.02 * S, tEnd[2] * 0.48 + 0.06 * S);
        tibiaArmorFront.rotation.x = tibiaRotX;
        leg.kneePivot.add(tibiaArmorFront);

        const calfCowling = makeMesh(
            `tibia_calf_cowling_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulkMul, leg.tibiaLength * 0.50, 0.22 * S * L.bulkMul, 0.032 * S, 2, 2.55)),
            matTrim
        );
        calfCowling.position.set(tEnd[0] * 0.44, tEnd[1] * 0.44 + 0.06 * S, tEnd[2] * 0.44 - 0.11 * S);
        calfCowling.rotation.x = tibiaRotX;
        const calfVent = makeMesh(
            `tibia_calf_vent_${side}`,
            makeRecessedPanel(0.15 * S, 0.16 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S),
            matFrame
        );
        calfVent.rotation.set(tibiaRotX, Math.PI, 0);
        calfVent.position.set(tEnd[0] * 0.44, tEnd[1] * 0.44 + 0.08 * S, tEnd[2] * 0.44 - 0.22 * S * L.bulkMul);
        leg.kneePivot.add(calfCowling, calfVent);

        if (isStd) {
            const calfFin = makeMesh(
                `calf_stabilizer_fin_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.30 * S, 0.16 * S, 0.012 * S, 2, 2.55)),
                matArmor
            );
            calfFin.position.set(tEnd[0] * 0.46 + sgn * 0.14 * S * L.bulkMul, tEnd[1] * 0.46 + 0.08 * S, tEnd[2] * 0.46 - 0.12 * S);
            calfFin.rotation.set(tibiaRotX + 0.15, 0, -sgn * 0.24);
            leg.kneePivot.add(calfFin);
        }

        // Articulated Calf Jump-Jet Vernier Thruster
        const thrusterPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, leg.kneePivot, [
            tEnd[0] * 0.62,
            tEnd[1] * 0.62 - 0.02 * S,
            tEnd[2] * 0.62 - 0.16 * S
        ], {
            role: 'thruster_gimbal',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-18, 18] }
        }));
        thrusterPivots[side] = thrusterPivot;
        const thrusterOffset = makeOffsetGroup(thrusterPivot, `thruster_${side}_offset`, { rot: [-0.45, 0, 0] });
        const bellGeo = makeLatheProfile([
            [0, 0.04 * S], [0.07 * S, 0.04 * S], [0.095 * S, -0.06 * S],
            [0.115 * S, -0.14 * S], [0.085 * S, -0.14 * S], [0.055 * S, -0.02 * S], [0, -0.02 * S]
        ], 14);
        const bellMesh = makeMesh(`thruster_nozzle_${side}`, bellGeo, matFrame);
        const coreGeo = makeLatheProfile([
            [0, -0.02 * S], [0.06 * S, -0.02 * S], [0.075 * S, -0.11 * S], [0, -0.11 * S]
        ], 12);
        const coreMesh = makeMesh(`thruster_core_${side}`, coreGeo, matGlow, false);
        thrusterOffset.add(bellMesh, coreMesh);
        bellGeo.dispose();
        coreGeo.dispose();

        // Segment 3: Reverse Hock Joint -> Lower Tarsus -> Dual-Toe Talon Foot
        const ankleHost = leg.anklePivot;
        const hockDrumGeo = makeLatheProfile([
            [0, -0.11 * S], [0.105 * S, -0.11 * S], [0.125 * S, -0.065 * S],
            [0.125 * S, 0.065 * S], [0.105 * S, 0.11 * S], [0, 0.11 * S]
        ], 14);
        hockDrumGeo.rotateZ(-Math.PI * 0.5);
        const hockDrum = makeMesh(`hock_drum_${side}`, hockDrumGeo, matFrame);
        ankleHost.add(hockDrum);
        hockDrumGeo.dispose();

        const hockGuard = makeMesh(
            `hock_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S * L.bulkMul, 0.20 * S, 0.14 * S, 0.028 * S, 2, 2.55)),
            matArmor
        );
        hockGuard.position.set(0, 0.03 * S, -0.11 * S);
        hockGuard.rotation.x = -0.25;
        ankleHost.add(hockGuard);

        const footAnchor = [0, L.tarsusDropY, L.tarsusFwdZ];
        const tarsusLen = Math.hypot(L.tarsusDropY, L.tarsusFwdZ);
        const tarsusRotX = Math.atan2(-L.tarsusFwdZ, Math.max(1e-4, -L.tarsusDropY));
        makeStrutBetween(`tarsus_strut_${side}`, [0, 0, 0], footAnchor, [0.076 * S, 0.068 * S], matFrame, { parent: ankleHost });

        const tarsusPlate = makeMesh(
            `tarsus_shin_plate_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S * L.bulkMul, tarsusLen * 0.72, 0.13 * S, 0.024 * S, 2, 2.55)),
            matArmor
        );
        tarsusPlate.position.set(0, L.tarsusDropY * 0.48 + 0.03 * S, L.tarsusFwdZ * 0.48 + 0.05 * S);
        tarsusPlate.rotation.x = tarsusRotX;
        ankleHost.add(tarsusPlate);

        // Foot Bridge + Flush Rubber Sole + Twin Front Talons + Rear Heel Spur (all bottom-flush at y = 0)
        const footBridge = markNamedPart(makeMesh(
            `foot_bridge_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * L.bulkMul, 0.12 * S, 0.34 * S, 0.026 * S, 2, 2.55)),
            matArmor
        ));
        footBridge.position.set(0, L.footSoleBottomY + 0.10 * S, L.tarsusFwdZ);

        const footSole = makeMesh(
            `foot_sole_pad_${side}`,
            makeRoundedBox(0.26 * S * L.bulkMul, 0.05 * S, 0.32 * S, 0.014 * S, 2, 2.5),
            matRubber
        );
        footSole.position.set(0, L.footSoleBottomY + 0.025 * S, L.tarsusFwdZ);

        const toeIn = makeMesh(
            `foot_toe_in_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.26 * S, 0.022 * S, 2, 2.55)),
            matArmor
        );
        toeIn.position.set(-sgn * 0.095 * S, L.footSoleBottomY + 0.045 * S, L.tarsusFwdZ + 0.22 * S);
        toeIn.rotation.y = -sgn * 0.16;

        const toeOut = makeMesh(
            `foot_toe_out_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.26 * S, 0.022 * S, 2, 2.55)),
            matArmor
        );
        toeOut.position.set(sgn * 0.095 * S, L.footSoleBottomY + 0.045 * S, L.tarsusFwdZ + 0.22 * S);
        toeOut.rotation.y = sgn * 0.16;

        const heelSpur = makeMesh(
            `foot_heel_spur_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.09 * S, 0.22 * S, 0.022 * S, 2, 2.55)),
            matTrim
        );
        heelSpur.position.set(0, L.footSoleBottomY + 0.045 * S, L.tarsusFwdZ - 0.24 * S);
        makeStrutBetween(`foot_heel_brace_${side}`, [0, L.footSoleBottomY + 0.10 * S, L.tarsusFwdZ - 0.10 * S], [0, L.footSoleBottomY + 0.06 * S, L.tarsusFwdZ - 0.24 * S], [0.042 * S, 0.036 * S], matFrame, { parent: ankleHost });

        ankleHost.add(footBridge, footSole, toeIn, toeOut, heelSpur);

        if (isHeavy) {
            const toeShield = makeMesh(
                `foot_claw_guard_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.10 * S, 0.02 * S, 2, 2.55)),
                matTrim
            );
            toeShield.position.set(0, L.footSoleBottomY + 0.12 * S, L.tarsusFwdZ + 0.18 * S);
            toeShield.rotation.x = 0.28;
            ankleHost.add(toeShield);
        }

        // Coupled Telescoping Hydraulic Pistons across Front Knee and Reverse Hock
        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.femurHost,
            [fEnd[0] * 0.45, fEnd[1] * 0.45 - 0.09 * S, fEnd[2] * 0.45 - 0.08 * S],
            leg.kneePivot,
            [tEnd[0] * 0.32, tEnd[1] * 0.32, tEnd[2] * 0.32 - 0.06 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        buildTelescopingPiston(
            `hock_piston_${side}`,
            leg.kneePivot,
            [tEnd[0] * 0.45, tEnd[1] * 0.45, tEnd[2] * 0.45 + 0.11 * S],
            ankleHost,
            [0, L.tarsusDropY * 0.58 + 0.06 * S, L.tarsusFwdZ * 0.58 + 0.08 * S],
            [0.038 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        if (isHeavy) {
            buildTelescopingPiston(
                `ankle_aux_piston_${side}`,
                leg.kneePivot,
                [tEnd[0] * 0.60 + sgn * 0.10 * S, tEnd[1] * 0.60, tEnd[2] * 0.60 - 0.04 * S],
                ankleHost,
                [sgn * 0.10 * S, L.tarsusDropY * 0.65, L.tarsusFwdZ * 0.65 - 0.08 * S],
                [0.032 * S, 0.018 * S],
                { cylinder: matTrim, rod: matChrome }
            );
        }
    }

    // 4. Strongly-Bound Sockets & Analytical Colliders
    addSocket('turret_muzzle', turretYaw, [0, 0.055 * S, L.rWaistOuter + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('waist_mount', turretYaw, [0, 0.11 * S, 0], [0, 0, 0], { accepts: ['backpack', 'prop_small'] });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.14 * S, -0.05 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.14 * S, -0.05 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_mech_pelvis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_mech_waist', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    if (legL) addAutoCollider(legL.kneePivot, { name: 'col_leg_l', type: 'capsule', parentNode: legL.kneePivot, layer: 'vehicle' });
    if (legR) addAutoCollider(legR.kneePivot, { name: 'col_leg_r', type: 'capsule', parentNode: legR.kneePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 2
        }
    });
}