// Asset: rolling_office_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rolling_office_chair',
    name: 'Ergonomic Rolling Office Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'swivel_base', 'recline_backrest', 'rolling_casters'],
    sceneTags: ['chair', 'office_chair', 'rolling_chair', 'furniture', 'office', 'seating', 'ergonomic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'nordic_cream', 'executive_cognac', 'cobalt_mesh'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 0.58, min: 0.48, max: 0.68, step: 0.05 },
        hasHeadrest: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Studio Graphite Pro', values: { colorway: 'studio_graphite', accentColor: '', backHeight: 0.58, hasHeadrest: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Task', values: { colorway: 'nordic_cream', accentColor: '', backHeight: 0.48, hasHeadrest: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Cognac Recline', values: { colorway: 'executive_cognac', accentColor: '', backHeight: 0.68, hasHeadrest: true, reclineAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Studio Glow', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', backHeight: 0.63, hasHeadrest: true, reclineAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Mid-Back Mesh', values: { colorway: 'cobalt_mesh', accentColor: '#FF9E2C', backHeight: 0.53, hasHeadrest: false, reclineAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sit_stand_smart_desk', 'rolling_file_pedestal', 'studio_monitor_arm', 'ergonomic_footrest_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'nordic_cream', 'executive_cognac', 'cobalt_mesh'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 0.48, 0.68, 0.58);
    const hasHeadrest = options.hasHeadrest !== undefined ? Boolean(options.hasHeadrest) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasHeadrest, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_graphite: { fabric: '#3B414D', shell: '#262B33', metal: '#B8C4D0', dark: '#2E333B', rubber: '#22262C', glow: '#00E5FF' },
        nordic_cream: { fabric: '#E3DACB', shell: '#D2C8B8', metal: '#C6D0DA', dark: '#4B525E', rubber: '#3A4048', glow: '#FF9E2C' },
        executive_cognac: { fabric: '#8F532E', shell: '#362B25', metal: '#D4A24C', dark: '#292422', rubber: '#262220', glow: '#FF9E2C' },
        cobalt_mesh: { fabric: '#2F6FD6', shell: '#2B3240', metal: '#BAC6D4', dark: '#262C36', rubber: '#21252C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rCaster: 0.030 * S,
        casterWheelW: 0.014 * S,
        rHub: 0.014 * S,
        rStar: 0.310 * S,
        hubBotY: 0.078 * S,
        hubTopY: 0.152 * S,
        swivelY: 0.355 * S,
        seatTopY: 0.465 * S,
        seatW: 0.500 * S,
        seatD: 0.480 * S,
        seatThick: 0.070 * S,
        backW: 0.450 * S,
        backH: backHeight * S,
        armX: 0.285 * S,
        armTopY: 0.285 * S,
        headrestW: 0.275 * S,
        headrestH: 0.132 * S
    });

    const fabricMicro = colorway === 'executive_cognac' ? 'leather' : 'cloth_fold';
    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: fabricMicro, weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_chair_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06,
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_chair_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_chair_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO-PRO', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.22, h * 0.72, w * 0.56, 10);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_dark) matByName.mat_chair_dark.color.set(p.dark);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    const wheelSeg = lodSeg(14, 10);
    const colSeg = lodSeg(14, 10);

    // 1. 5-Star Base Hub & Sculpted Legs with Twin-Wheel Casters
    const hubGeo = makeLatheProfile([
        [0, L.hubBotY],
        [0.044 * S, L.hubBotY],
        [0.052 * S, L.hubBotY + 0.018 * S],
        [0.048 * S, L.hubTopY - 0.014 * S],
        [0.036 * S, L.hubTopY],
        [0, L.hubTopY]
    ], colSeg);
    const baseHub = markNamedPart(makeMesh('chair_star_hub', hubGeo, matMetal));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -L.casterWheelW * 0.5],
        [L.rCaster * 0.84, -L.casterWheelW * 0.5],
        [L.rCaster, -L.casterWheelW * 0.34],
        [L.rCaster, L.casterWheelW * 0.34],
        [L.rCaster * 0.84, L.casterWheelW * 0.5],
        [0, L.casterWheelW * 0.5]
    ], wheelSeg);
    const hubcapGeo = makeLatheProfile([
        [0, -L.casterWheelW * 0.56],
        [L.rHub, -L.casterWheelW * 0.56],
        [L.rHub, L.casterWheelW * 0.56],
        [0, L.casterWheelW * 0.56]
    ], lodSeg(10, 8));
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.008 * S, 0],
        [0.008 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 8);
    const bossGeo = makeLatheProfile([
        [0, 0.068 * S],
        [0.018 * S, 0.068 * S],
        [0.022 * S, 0.082 * S],
        [0.020 * S, 0.104 * S],
        [0, 0.104 * S]
    ], 10);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);
        const tipX = sx * L.rStar;
        const tipZ = sz * L.rStar;

        const armPts = [
            [sx * 0.028 * S, 0.128 * S, sz * 0.028 * S],
            [sx * (L.rStar * 0.45), 0.114 * S, sz * (L.rStar * 0.45)],
            [sx * (L.rStar * 0.82), 0.098 * S, sz * (L.rStar * 0.82)],
            [tipX, 0.088 * S, tipZ]
        ];
        const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.021 * S, 0.018 * S, 0.016 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0]
        });
        const armMesh = markNamedPart(makeMesh(`chair_star_arm_${i + 1}`, armGeo, matMetal));
        animGroup.add(armMesh);

        const boss = makeMesh(`chair_caster_boss_${i + 1}`, bossGeo, matMetal);
        boss.position.set(tipX, 0, tipZ);
        animGroup.add(boss);

        const casterGrp = makeGroup(`chair_caster_${i + 1}`);
        casterGrp.position.set(tipX, 0, tipZ);
        casterGrp.rotation.y = ang + (rand() - 0.5) * 0.35;

        const stem = makeMesh(`caster_stem_${i + 1}`, stemGeo, matMetal);
        stem.position.set(0, L.rCaster + 0.016 * S, 0);
        const fork = makeMesh(`caster_fork_${i + 1}`, makeRoundedBox(0.052 * S, 0.026 * S, 0.054 * S, 0.010 * S, 2, 2.4), matDark);
        fork.position.set(0, L.rCaster + 0.016 * S, -0.008 * S);
        const axlePin = makeStrutBetween(`caster_axle_${i + 1}`, [-0.022 * S, L.rCaster, -0.010 * S], [0.022 * S, L.rCaster, -0.010 * S], 0.005 * S, matMetal, { parent: casterGrp, embed: 0.002 * S });
        casterGrp.add(stem, fork, axlePin);

        for (const ws of [-1, 1]) {
            const wTag = ws > 0 ? 'l' : 'r';
            const wMesh = makeMesh(`caster_wheel_${i + 1}_${wTag}`, wheelGeo, matRubber);
            wMesh.rotation.z = -Math.PI * 0.5;
            wMesh.position.set(ws * 0.016 * S, L.rCaster, -0.010 * S);
            const hMesh = makeMesh(`caster_hub_${i + 1}_${wTag}`, hubcapGeo, matMetal);
            hMesh.rotation.z = -Math.PI * 0.5;
            hMesh.position.set(ws * 0.016 * S, L.rCaster, -0.010 * S);
            casterGrp.add(wMesh, hMesh);
        }
        animGroup.add(casterGrp);
    }
    wheelGeo.dispose(); hubcapGeo.dispose(); stemGeo.dispose(); bossGeo.dispose();

    // 2. Pneumatic Gas Lift Cylinder
    const shroudGeo = makeLatheProfile([
        [0, L.hubTopY - 0.015 * S],
        [0.028 * S, L.hubTopY - 0.015 * S],
        [0.026 * S, 0.258 * S],
        [0.030 * S, 0.264 * S],
        [0.022 * S, 0.272 * S],
        [0, 0.272 * S]
    ], colSeg);
    const pistonGeo = makeLatheProfile([
        [0, 0.255 * S],
        [0.015 * S, 0.255 * S],
        [0.015 * S, L.swivelY + 0.025 * S],
        [0, L.swivelY + 0.025 * S]
    ], colSeg);
    const liftShroud = markNamedPart(makeMesh('chair_gas_shroud', shroudGeo, matDark));
    const liftPiston = markNamedPart(makeMesh('chair_gas_piston', pistonGeo, matMetal));
    animGroup.add(liftShroud, liftPiston);
    shroudGeo.dispose(); pistonGeo.dispose();

    // 3. Swivel Pivot & Under-Seat Synchro-Tilt Mechanism
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'turntable_yaw', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const swivelOff = makeOffsetGroup(swivelPivot, 'swivel_offset', { rot: [0, 0, 0] });

    const mechBox = markNamedPart(makeMesh('chair_tilt_mech', bakeConvexEdgeHighlight(makeRoundedBox(0.195 * S, 0.064 * S, 0.245 * S, 0.014 * S, 2, 2.5)), matDark));
    mechBox.position.set(0, 0.018 * S, -0.015 * S);
    swivelOff.add(mechBox);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.022 * S, 0.018 * S], [0.024 * S, 0.046 * S], [0.018 * S, 0.054 * S], [0, 0.054 * S]
    ], 10);
    const tensionKnob = makeMesh('chair_tension_knob', knobGeo, matRubber);
    tensionKnob.rotation.x = Math.PI * 0.62;
    tensionKnob.position.set(0, -0.004 * S, 0.088 * S);
    swivelOff.add(tensionKnob);
    knobGeo.dispose();

    // 4. Articulated Height/Tilt Lever (Mandatory hinge_mechanism control node)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelOff, [-0.092 * S, 0.016 * S, 0.022 * S], {
        role: 'control_lever', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-18, 18] }, defaultOpenRatio: reclineAmount * 0.5
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, reclineAmount * 0.16] });
    makeStrutBetween('chair_lever_rod', [0.010 * S, 0, 0], [-0.145 * S, -0.006 * S, 0.012 * S], 0.0055 * S, matMetal, { parent: leverOff, embed: 0.004 * S });
    const leverPaddle = markNamedPart(makeMesh('chair_lever_paddle', makeRoundedBox(0.068 * S, 0.014 * S, 0.036 * S, 0.006 * S, 2, 2.4), matRubber));
    leverPaddle.position.set(-0.168 * S, -0.008 * S, 0.014 * S);
    leverOff.add(leverPaddle);

    // 5. Sculpted Ergonomic Seat Pan & Waterfall Cushion
    const seatLocalY = L.seatTopY - L.swivelY;
    const seatPan = markNamedPart(makeMesh('chair_seat_pan', makeRoundedBox(L.seatW * 0.94, 0.028 * S, L.seatD * 0.94, 0.014 * S, 2, 2.5), matShell));
    seatPan.position.set(0, seatLocalY - L.seatThick - 0.004 * S, 0.015 * S);
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.032 * S, 3, 2.2), matFabric));
    seatCushion.position.set(0, seatLocalY - L.seatThick * 0.5, 0.015 * S);
    const waterfallLip = makeMesh('chair_seat_waterfall', makeRoundedBox(L.seatW * 0.94, L.seatThick * 0.72, 0.065 * S, 0.024 * S, 2, 2.2), matFabric);
    waterfallLip.position.set(0, seatLocalY - L.seatThick * 0.62, L.seatD * 0.5 - 0.012 * S);
    waterfallLip.rotation.x = 0.24;
    swivelOff.add(seatPan, seatCushion, waterfallLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`chair_seat_bolster_${tag}`, makeRoundedBox(0.068 * S, 0.036 * S, L.seatD * 0.76, 0.018 * S, 2, 2.2), matFabric);
        bolster.position.set(sgn * (L.seatW * 0.43), seatLocalY - 0.012 * S, 0.005 * S);
        bolster.rotation.z = -sgn * 0.18;
        swivelOff.add(bolster);
    }

    const underGlow = makeMesh('chair_under_led', makeRoundedBox(0.16 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    underGlow.position.set(0, seatLocalY - L.seatThick - 0.014 * S, -L.seatD * 0.42);
    swivelOff.add(underGlow);

    // 6. Sculpted 4D T-Armrests (Left & Right)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`chair_arm_bar_${tag}`, [sgn * 0.085 * S, 0.018 * S, -0.010 * S], [sgn * L.armX, 0.024 * S, -0.010 * S], [0.018 * S, 0.016 * S], matMetal, { parent: swivelOff, embed: 0.012 * S });
        const elbowJoint = makeMesh(`chair_arm_elbow_${tag}`, makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.014 * S, 2, 2.4), matMetal);
        elbowJoint.position.set(sgn * L.armX, 0.032 * S, -0.010 * S);
        const stalkLower = makeMesh(`chair_arm_stalk_low_${tag}`, makeRoundedBox(0.038 * S, 0.145 * S, 0.048 * S, 0.010 * S, 2, 2.5), matDark);
        stalkLower.position.set(sgn * L.armX, 0.110 * S, -0.010 * S);
        const stalkUpper = makeMesh(`chair_arm_stalk_up_${tag}`, makeRoundedBox(0.030 * S, 0.125 * S, 0.038 * S, 0.008 * S, 2, 2.5), matMetal);
        stalkUpper.position.set(sgn * L.armX, 0.215 * S, -0.010 * S);
        const armPad = markNamedPart(makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(0.088 * S, 0.028 * S, 0.255 * S, 0.012 * S, 2, 2.3), matRubber));
        armPad.position.set(sgn * L.armX, L.armTopY, 0.020 * S);
        const armTrigger = makeMesh(`chair_arm_trigger_${tag}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.042 * S, 0.005 * S, 1, 2.5), matMetal);
        armTrigger.position.set(sgn * (L.armX + 0.032 * S), L.armTopY - 0.018 * S, 0.025 * S);
        swivelOff.add(elbowJoint, stalkLower, stalkUpper, armPad, armTrigger);
    }

    // 7. Articulated Recline Backrest Pivot & Sculpted Y-Spine
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelOff, [0, 0.028 * S, -0.155 * S], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-28, 4] }, defaultOpenRatio: reclineAmount
    }));
    const backOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-reclineAmount * 0.40, 0, 0] });

    const backBaseY = seatLocalY - 0.010 * S;
    const backMidY = backBaseY + L.backH * 0.50;
    const backTopY = backBaseY + L.backH;

    const spinePts = [
        [0, -0.005 * S, 0.055 * S],
        [0, 0.008 * S, -0.065 * S],
        [0, 0.088 * S, -0.108 * S],
        [0, backBaseY + L.backH * 0.36, -0.095 * S],
        [0, backBaseY + L.backH * 0.72, -0.118 * S]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.034 * S, 0.032 * S, 0.028 * S, 0.024 * S, 0.020 * S], 16, 10, {
        profile: 'rect', aspect: 0.62, normalHint: [0, 0, -1]
    });
    const spineMesh = markNamedPart(makeMesh('chair_back_spine', spineGeo, matMetal));
    backOff.add(spineMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`chair_wishbone_${tag}`, [0, backBaseY + L.backH * 0.56, -0.106 * S], [sgn * (L.backW * 0.36), backBaseY + L.backH * 0.84, -0.072 * S], [0.015 * S, 0.012 * S], matMetal, { parent: backOff, embed: 0.014 * S });
    }

    const backCushion = markNamedPart(makeMesh('chair_back_cushion', makeCurvedPatch(L.backW, L.backH, 0.048 * S, 0.26, 0.14, { segX: 10, segY: 10, oval: 0.22 }), matFabric));
    backCushion.position.set(0, backMidY, -0.058 * S);
    const backShell = markNamedPart(makeMesh('chair_back_shell', makeCurvedPatch(L.backW * 0.96, L.backH * 0.96, 0.020 * S, 0.26, 0.14, { segX: 10, segY: 10, oval: 0.22 }), matShell));
    backShell.position.set(0, backMidY, -0.086 * S);
    backOff.add(backCushion, backShell);

    const lumbarPad = markNamedPart(makeMesh('chair_lumbar_bridge', makeRoundedBox(L.backW * 0.76, 0.082 * S, 0.034 * S, 0.014 * S, 2, 2.3), matDark));
    lumbarPad.position.set(0, backBaseY + L.backH * 0.26, -0.102 * S);
    backOff.add(lumbarPad);

    const dialGeo = makeLatheProfile([[0, -0.010 * S], [0.016 * S, -0.010 * S], [0.016 * S, 0.010 * S], [0, 0.010 * S]], 10);
    for (const sgn of [-1, 1]) {
        const dial = makeMesh(`chair_lumbar_dial_${sgn > 0 ? 'l' : 'r'}`, dialGeo, matMetal);
        dial.rotation.z = -Math.PI * 0.5;
        dial.position.set(sgn * (L.backW * 0.39), backBaseY + L.backH * 0.26, -0.102 * S);
        backOff.add(dial);
    }
    dialGeo.dispose();

    const badgePlate = makeMesh('chair_rear_badge_plate', makeRoundedBox(0.088 * S, 0.042 * S, 0.014 * S, 0.005 * S, 1, 2.5), matDark);
    badgePlate.position.set(0, backBaseY + L.backH * 0.68, -0.122 * S);
    backOff.add(badgePlate);
    mountSurfaceDecal('chair_rear_badge', badgePlate, matBadge, [0.074 * S, 0.030 * S], { face: '-z', surfaceOffset: 0.0045 });

    const spineGlow = makeMesh('chair_spine_led', makeRoundedBox(0.012 * S, L.backH * 0.26, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    spineGlow.position.set(0, backBaseY + L.backH * 0.44, -0.120 * S);
    backOff.add(spineGlow);

    // 8. Optional Sculpted Headrest (Structure Knob)
    if (hasHeadrest) {
        const hrY = backTopY + 0.095 * S;
        const hrZ = -0.068 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`chair_headrest_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.052 * S, backTopY - 0.035 * S, -0.090 * S], [sgn * 0.052 * S, hrY - 0.008 * S, hrZ - 0.020 * S], 0.009 * S, matMetal, { parent: backOff, embed: 0.012 * S });
        }
        const hrBarrelGeo = makeLatheProfile([[0, -0.068 * S], [0.014 * S, -0.068 * S], [0.014 * S, 0.068 * S], [0, 0.068 * S]], 10);
        const hrBarrel = makeMesh('chair_headrest_hinge', hrBarrelGeo, matDark);
        hrBarrel.rotation.z = -Math.PI * 0.5;
        hrBarrel.position.set(0, hrY - 0.008 * S, hrZ - 0.020 * S);
        hrBarrelGeo.dispose();

        const hrPillow = markNamedPart(makeMesh('chair_headrest_pillow', makeCurvedPatch(L.headrestW, L.headrestH, 0.050 * S, 0.34, 0.10, { segX: 8, segY: 6, oval: 0.34 }), matFabric));
        hrPillow.position.set(0, hrY, hrZ + 0.010 * S);
        hrPillow.rotation.x = 0.14;
        const hrShell = makeMesh('chair_headrest_shell', makeCurvedPatch(L.headrestW * 0.94, L.headrestH * 0.92, 0.016 * S, 0.34, 0.10, { segX: 8, segY: 6, oval: 0.34 }), matShell);
        hrShell.position.set(0, hrY, hrZ - 0.014 * S);
        hrShell.rotation.x = 0.14;
        backOff.add(hrBarrel, hrPillow, hrShell);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', swivelOff, [0, seatLocalY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'pickup', 'prop_small'] });
    addSocket('top_stack', swivelOff, [0, seatLocalY + 0.005 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseHub, liftShroud, liftPiston], { name: 'col_chair_base', type: 'cylinder' === 'box' ? 'box' : 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatPan, seatCushion, mechBox], { name: 'col_chair_seat', type: 'box', parentNode: swivelOff, layer: 'prop' });
    addAutoCollider([backCushion, backShell, spineMesh], { name: 'col_chair_backrest', type: 'box', parentNode: backOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}