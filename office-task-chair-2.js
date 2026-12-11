// Asset: office_task_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic Office Task Chair: 5-star caster base, pneumatic lift, swivel seat, synchronized recline Y-spine backrest & optional headrest.

export const meta = {
    id: 'office_task_chair',
    name: 'Ergonomic Office Task Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_chair', 'ergonomic_recline'],
    sceneTags: ['chair', 'office', 'furniture', 'ergonomic', 'seating', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'nordic_mist', 'executive_camel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.52, min: 0.46, max: 0.58, step: 0.02 },
        hasHeadrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Graphite Pro', values: { colorway: 'studio_graphite', accentColor: '', seatWidth: 0.52, hasHeadrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Task Chair', values: { colorway: 'nordic_mist', accentColor: '', seatWidth: 0.46, hasHeadrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Reclined', values: { colorway: 'executive_camel', accentColor: '', seatWidth: 0.58, hasHeadrest: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Sprint', values: { colorway: 'studio_graphite', accentColor: '#00E5FF', seatWidth: 0.50, hasHeadrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Back Nordic', values: { colorway: 'nordic_mist', accentColor: '#FF9E2C', seatWidth: 0.54, hasHeadrest: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sit_stand_workstation', 'dual_monitor_arm', 'under_desk_pedestal', 'studio_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'nordic_mist', 'executive_camel'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.46, 0.58, 0.52);
    const hasHeadrest = options.hasHeadrest !== undefined ? Boolean(options.hasHeadrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasHeadrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_graphite: { fabric: '#39404A', shell: '#262B33', metal: '#B8C4D0', chrome: '#DCE4EC', rubber: '#22262C', glow: '#00E5FF', badgeBg: '#1E232A', badgeFg: '#DCE4EC' },
        nordic_mist: { fabric: '#7C93A6', shell: '#E2E6EC', metal: '#C4CDD6', chrome: '#E6ECF2', rubber: '#4E5662', glow: '#FF9E2C', badgeBg: '#3A434F', badgeFg: '#F4F7FA' },
        executive_camel: { fabric: '#9E6840', shell: '#302A26', metal: '#C8A870', chrome: '#E0D6C4', rubber: '#2B2521', glow: '#FF9E2C', badgeBg: '#2A221D', badgeFg: '#E2C285' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rCaster: 0.028 * S,
        casterWheelW: 0.014 * S,
        baseRadius: 0.315 * S,
        hubY: 0.115 * S,
        rHub: 0.044 * S,
        rLiftOuter: 0.028 * S,
        rPiston: 0.016 * S,
        mechY: 0.365 * S,
        seatW: seatWidth * S,
        seatD: 0.47 * S,
        seatThick: 0.068 * S,
        seatTopY: 0.46 * S,
        seatTopLocalY: 0.095 * S,
        armTopLocalY: 0.295 * S,
        armPadLen: 0.25 * S,
        armPadW: 0.088 * S,
        backPivotLocalY: 0.015 * S,
        backPivotZ: -0.215 * S,
        backW: (seatWidth - 0.03) * S,
        backH: 0.56 * S,
        backBaseY: 0.105 * S,
        headrestW: 0.28 * S,
        headrestH: 0.145 * S,
        maxReclineDeg: 24,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_chair_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.48, metalness: 0.05
    });
    const matMetal = makeMat('mat_chair_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRearBadge = makeCanvasDecal('mat_chair_rear_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.badgeFg;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.badgeFg;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO-X1', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.28, h * 0.72, w * 0.44, 8);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_metal) matByName.mat_chair_metal.color.set(p.metal);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. Static 5-Star Base, Casters & Pneumatic Gas Lift ----
    const baseHubGeo = makeLatheProfile([
        [0, 0.068 * S], [L.rHub * 0.88, 0.072 * S], [L.rHub, 0.095 * S],
        [L.rHub * 0.96, 0.135 * S], [L.rLiftOuter * 1.18, 0.152 * S], [0, 0.152 * S]
    ], 16);
    const baseHub = markNamedPart(makeMesh('chair_base_hub', baseHubGeo, matMetal));
    animGroup.add(baseHub);
    baseHubGeo.dispose();

    const casterWheelGeo = makeLatheProfile([
        [0, -L.casterWheelW * 0.5], [L.rCaster * 0.85, -L.casterWheelW * 0.5],
        [L.rCaster, -L.casterWheelW * 0.30], [L.rCaster, L.casterWheelW * 0.30],
        [L.rCaster * 0.85, L.casterWheelW * 0.5], [0, L.casterWheelW * 0.5]
    ], 14);
    const casterCapGeo = makeLatheProfile([
        [0, 0], [L.rCaster * 0.42, 0], [L.rCaster * 0.36, 0.008 * S], [0, 0.008 * S]
    ], 10);

    const baseNodes = [baseHub];
    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.2;
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const legPts = [
            [dx * 0.025 * S, 0.125 * S, dz * 0.025 * S],
            [dx * (L.baseRadius * 0.48), 0.112 * S, dz * (L.baseRadius * 0.48)],
            [dx * L.baseRadius, 0.088 * S, dz * L.baseRadius]
        ];
        const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.020 * S, 0.017 * S], 10, 8, {
            profile: 'rect', aspect: 0.78, squareness: 0.65, normalHint: [0, 1, 0]
        });
        const legMesh = makeMesh(`chair_base_leg_${i}`, bakeConvexEdgeHighlight(legGeo), matMetal);
        animGroup.add(legMesh);
        baseNodes.push(legMesh);

        const tipX = dx * L.baseRadius, tipZ = dz * L.baseRadius;
        const bossGeo = makeLatheProfile([
            [0, 0.068 * S], [0.022 * S, 0.068 * S], [0.023 * S, 0.104 * S], [0.018 * S, 0.108 * S], [0, 0.108 * S]
        ], 10);
        const boss = makeMesh(`chair_leg_boss_${i}`, bossGeo, matMetal);
        boss.position.set(tipX, 0, tipZ);
        animGroup.add(boss);
        bossGeo.dispose();

        const stem = makeStrutBetween(`chair_caster_stem_${i}`,
            [tipX, 0.082 * S, tipZ], [tipX, L.rCaster + 0.012 * S, tipZ],
            0.009 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
        );
        const yoke = makeMesh(`chair_caster_yoke_${i}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.052 * S, 0.009 * S, 2, 2.4), matShell);
        yoke.position.set(tipX - dx * 0.008 * S, L.rCaster + 0.010 * S, tipZ - dz * 0.008 * S);
        yoke.rotation.y = ang;
        animGroup.add(yoke);
        baseNodes.push(stem, yoke);

        const perpX = Math.cos(ang), perpZ = -Math.sin(ang);
        for (const side of [-1, 1]) {
            const wx = tipX - dx * 0.010 * S + perpX * side * 0.018 * S;
            const wz = tipZ - dz * 0.010 * S + perpZ * side * 0.018 * S;
            const wheel = makeMesh(`chair_caster_wheel_${i}_${side > 0 ? 'l' : 'r'}`, casterWheelGeo, matRubber);
            wheel.position.set(wx, L.rCaster, wz);
            wheel.rotation.set(0, ang, Math.PI * 0.5);
            animGroup.add(wheel);
            baseNodes.push(wheel);
        }
    }
    casterWheelGeo.dispose();
    casterCapGeo.dispose();

    const liftOuterGeo = makeLatheProfile([
        [0, 0.085 * S], [L.rLiftOuter, 0.085 * S], [L.rLiftOuter, 0.255 * S],
        [L.rLiftOuter * 0.86, 0.268 * S], [0, 0.268 * S]
    ], 14);
    const liftOuter = markNamedPart(makeMesh('chair_gas_lift_shroud', liftOuterGeo, matShell));
    const pistonGeo = makeLatheProfile([
        [0, 0.245 * S], [L.rPiston, 0.245 * S], [L.rPiston, L.mechY + 0.015 * S], [0, L.mechY + 0.015 * S]
    ], 12);
    const piston = markNamedPart(makeMesh('chair_gas_lift_piston', pistonGeo, matChrome));
    animGroup.add(liftOuter, piston);
    baseNodes.push(liftOuter, piston);
    liftOuterGeo.dispose();
    pistonGeo.dispose();

    // ---- 2. Swivel Seat Assembly (seat_swivel_pivot) ----
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.mechY, 0], {
        role: 'chair_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const mechHousing = markNamedPart(makeMesh('chair_tilt_mechanism',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.26 * S, 0.014 * S, 2, 2.4)), matShell
    ));
    mechHousing.position.set(0, 0.008 * S, -0.02 * S);
    seatSwivelPivot.add(mechHousing);

    const tensionKnobGeo = makeLatheProfile([
        [0, -0.088 * S], [0.024 * S, -0.088 * S], [0.028 * S, -0.055 * S],
        [0.018 * S, -0.020 * S], [0.018 * S, 0], [0, 0]
    ], 12);
    const tensionKnob = makeMesh('chair_tension_knob', tensionKnobGeo, matRubber);
    tensionKnob.position.set(0, -0.015 * S, 0.055 * S);
    tensionKnob.rotation.x = 0.28;
    seatSwivelPivot.add(tensionKnob);
    tensionKnobGeo.dispose();

    const statusLed = makeMesh('chair_mech_status_led',
        makeRoundedBox(0.068 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.6), matGlow, false
    );
    statusLed.position.set(0, 0.006 * S, 0.112 * S);
    seatSwivelPivot.add(statusLed);

    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const lx = side * (L.seatW * 0.44);
        makeStrutBetween(`chair_lever_rod_${tag}`,
            [side * 0.08 * S, 0.006 * S, 0.02 * S], [lx, 0.002 * S, 0.03 * S],
            0.006 * S, matChrome, { parent: seatSwivelPivot, embed: 0.014 * S }
        );
        const paddle = makeMesh(`chair_lever_paddle_${tag}`,
            makeRoundedBox(0.055 * S, 0.014 * S, 0.042 * S, 0.005 * S, 1, 2.5), matShell
        );
        paddle.position.set(lx + side * 0.020 * S, 0.002 * S, 0.03 * S);
        seatSwivelPivot.add(paddle);
    }

    const seatShell = markNamedPart(makeMesh('chair_seat_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.96, 0.032 * S, L.seatD * 0.92, 0.014 * S, 2, L.smoothness)), matShell
    ));
    seatShell.position.set(0, 0.048 * S, 0.015 * S);

    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion',
        makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.030 * S, 3, 2.2), matFabric
    ));
    seatCushion.position.set(0, L.seatTopLocalY - L.seatThick * 0.5, 0.025 * S);

    const waterfallPts = [
        [-L.seatW * 0.44, L.seatTopLocalY - 0.028 * S, L.seatD * 0.48],
        [0, L.seatTopLocalY - 0.024 * S, L.seatD * 0.51],
        [L.seatW * 0.44, L.seatTopLocalY - 0.028 * S, L.seatD * 0.48]
    ];
    const seatWaterfall = makeMesh('chair_seat_waterfall',
        makeTaperedTube(waterfallPts, [0.026 * S, 0.030 * S, 0.026 * S], 12, 10, { profile: 'round', normalHint: [0, 1, 0] }), matFabric
    );
    seatSwivelPivot.add(seatShell, seatCushion, seatWaterfall);

    const seatNodes = [mechHousing, seatShell, seatCushion, seatWaterfall];
    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const armX = side * (L.seatW * 0.5 + 0.042 * S);
        const armBracketPts = [
            [side * 0.075 * S, 0.022 * S, -0.02 * S],
            [armX * 0.88, 0.030 * S, -0.02 * S],
            [armX, 0.115 * S, -0.015 * S],
            [armX, L.armTopLocalY - 0.024 * S, -0.005 * S]
        ];
        const armBracket = markNamedPart(makeMesh(`chair_arm_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeTaperedTube(armBracketPts, [0.017 * S, 0.016 * S, 0.015 * S, 0.014 * S], 14, 8, {
                profile: 'rect', aspect: 1.35, squareness: 0.72, normalHint: [0, 0, 1]
            })), matMetal
        ));
        const armSleeve = makeMesh(`chair_arm_sleeve_${tag}`,
            makeRoundedBox(0.034 * S, 0.115 * S, 0.046 * S, 0.010 * S, 2, 2.4), matShell
        );
        armSleeve.position.set(armX, L.armTopLocalY - 0.088 * S, -0.010 * S);
        const armTrigger = makeMesh(`chair_arm_trigger_${tag}`,
            makeRoundedBox(0.010 * S, 0.036 * S, 0.018 * S, 0.003 * S, 1, 2.5), matChrome
        );
        armTrigger.position.set(armX + side * 0.018 * S, L.armTopLocalY - 0.045 * S, -0.005 * S);
        const armPad = markNamedPart(makeMesh(`chair_arm_pad_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armPadW, 0.028 * S, L.armPadLen, 0.012 * S, 2, 2.25)), matRubber
        ));
        armPad.position.set(armX, L.armTopLocalY, 0.022 * S);
        seatSwivelPivot.add(armBracket, armSleeve, armTrigger, armPad);
        seatNodes.push(armBracket, armPad);
    }

    // ---- 3. Synchronized Recline Backrest & Y-Frame Exoskeleton (backrest_pivot) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', seatSwivelPivot, [0, L.backPivotLocalY, L.backPivotZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 4] }, defaultOpenRatio: openAmount
    }));
    const reclineRad = -openAmount * (L.maxReclineDeg * Math.PI / 180);
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [reclineRad, 0, 0] });

    const jBarPts = [
        [0, 0, 0.075 * S],
        [0, 0.005 * S, -0.045 * S],
        [0, 0.095 * S, -0.085 * S],
        [0, 0.285 * S, -0.092 * S]
    ];
    const jBar = markNamedPart(makeMesh('chair_back_j_bar',
        bakeConvexEdgeHighlight(makeTaperedTube(jBarPts, [0.024 * S, 0.024 * S, 0.022 * S, 0.020 * S], 14, 8, {
            profile: 'rect', aspect: 0.62, squareness: 0.70, normalHint: [0, 0, 1]
        })), matMetal
    ));
    backrestOff.add(jBar);

    const spineHub = markNamedPart(makeMesh('chair_rear_spine_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.095 * S, 0.042 * S, 0.014 * S, 2, 2.4)), matShell
    ));
    spineHub.position.set(0, 0.305 * S, -0.092 * S);
    backrestOff.add(spineHub);

    mountSurfaceDecal('chair_rear_brand_badge', spineHub, matRearBadge, [0.082 * S, 0.041 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backTopY = L.backBaseY + L.backH;
    const backHalfW = L.backW * 0.5;
    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const yArmPts = [
            [side * 0.032 * S, 0.315 * S, -0.088 * S],
            [side * (backHalfW * 0.52), 0.445 * S, -0.084 * S],
            [side * (backHalfW * 0.88), backTopY - 0.075 * S, -0.056 * S]
        ];
        const yArm = makeMesh(`chair_rear_y_arm_${tag}`,
            bakeConvexEdgeHighlight(makeTaperedTube(yArmPts, [0.018 * S, 0.015 * S, 0.013 * S], 12, 8, {
                profile: 'rect', aspect: 0.72, squareness: 0.70, normalHint: [0, 0, 1]
            })), matMetal
        );
        const frameSidePts = [
            [side * (backHalfW * 0.86), L.backBaseY, -0.018 * S],
            [side * backHalfW, L.backBaseY + L.backH * 0.32, -0.032 * S],
            [side * (backHalfW * 0.96), L.backBaseY + L.backH * 0.72, -0.048 * S],
            [side * (backHalfW * 0.82), backTopY, -0.040 * S]
        ];
        const frameSide = makeMesh(`chair_back_frame_${tag}`,
            bakeConvexEdgeHighlight(makeTaperedTube(frameSidePts, [0.017 * S, 0.018 * S, 0.017 * S, 0.016 * S], 14, 10, {
                profile: 'round', normalHint: [0, 0, 1]
            })), matShell
        );
        backrestOff.add(yArm, frameSide);
    }

    const frameTopPts = [
        [-backHalfW * 0.84, backTopY, -0.040 * S],
        [0, backTopY + 0.018 * S, -0.056 * S],
        [backHalfW * 0.84, backTopY, -0.040 * S]
    ];
    const frameBotPts = [
        [-backHalfW * 0.88, L.backBaseY, -0.018 * S],
        [0, L.backBaseY - 0.012 * S, -0.036 * S],
        [backHalfW * 0.88, L.backBaseY, -0.018 * S]
    ];
    const frameTop = makeMesh('chair_back_frame_top', makeTaperedTube(frameTopPts, 0.016 * S, 12, 10), matShell);
    const frameBot = makeMesh('chair_back_frame_bot', makeTaperedTube(frameBotPts, 0.017 * S, 12, 10), matShell);
    backrestOff.add(frameTop, frameBot);

    const meshBackPanel = markNamedPart(makeMesh('chair_back_mesh_panel',
        makeCurvedPatch(L.backW * 0.94, L.backH * 0.96, 0.022 * S, -0.34, 0.14, { segX: 12, segY: 14, oval: 0.14 }), matFabric
    ));
    meshBackPanel.position.set(0, L.backBaseY + L.backH * 0.50, -0.034 * S);
    meshBackPanel.rotation.x = -0.06;
    backrestOff.add(meshBackPanel);

    const lumbarY = L.backBaseY + L.backH * 0.28;
    const lumbarPad = markNamedPart(makeMesh('chair_lumbar_pad',
        makeRoundedBox(L.backW * 0.78, 0.092 * S, 0.036 * S, 0.016 * S, 2, 2.2), matRubber
    ));
    lumbarPad.position.set(0, lumbarY, -0.046 * S);
    const lumbarBar = makeMesh('chair_lumbar_rear_bar',
        makeRoundedBox(L.backW * 0.84, 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.5), matMetal
    );
    lumbarBar.position.set(0, lumbarY, -0.072 * S);
    backrestOff.add(lumbarPad, lumbarBar);

    const rKnob = 0.016 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [rKnob, 0], [rKnob, 0.016 * S], [rKnob * 0.78, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const knob = makeMesh(`chair_lumbar_knob_${tag}`, knobGeo, matChrome);
        knob.position.set(side * (L.backW * 0.34), lumbarY, -0.080 * S);
        knob.rotation.x = -Math.PI * 0.5;
        backrestOff.add(knob);
    }
    knobGeo.dispose();

    const backNodes = [jBar, spineHub, meshBackPanel, lumbarPad];

    // ---- 4. Optional Articulated Headrest (hasHeadrest) ----
    if (hasHeadrest) {
        const neckPts = [
            [0, backTopY - 0.035 * S, -0.062 * S],
            [0, backTopY + 0.042 * S, -0.070 * S],
            [0, backTopY + 0.095 * S, -0.052 * S]
        ];
        const neckStem = markNamedPart(makeMesh('chair_headrest_stem',
            bakeConvexEdgeHighlight(makeTaperedTube(neckPts, [0.018 * S, 0.016 * S, 0.015 * S], 10, 8, {
                profile: 'rect', aspect: 0.65, squareness: 0.70, normalHint: [0, 0, 1]
            })), matMetal
        ));
        backrestOff.add(neckStem);

        const headrestPivot = markNamedPart(mountPivotAtLocal('headrest_pivot', backrestOff, [0, backTopY + 0.105 * S, -0.048 * S], {
            role: 'headrest_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-20, 20] }
        }));
        const headrestShell = makeMesh('chair_headrest_shell',
            bakeConvexEdgeHighlight(makeRoundedBox(L.headrestW * 0.94, L.headrestH * 0.86, 0.026 * S, 0.012 * S, 2, 2.4)), matShell
        );
        headrestShell.position.set(0, 0.010 * S, -0.012 * S);
        const headrestPad = markNamedPart(makeMesh('chair_headrest_pad',
            makeRoundedBox(L.headrestW, L.headrestH, 0.056 * S, 0.024 * S, 3, 2.15), matFabric
        ));
        headrestPad.position.set(0, 0.012 * S, 0.014 * S);
        headrestPivot.add(headrestShell, headrestPad);
        backNodes.push(neckStem, headrestPad);
    }

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('seat_point', seatSwivelPivot, [0, L.seatTopLocalY, 0.025 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', seatSwivelPivot, [0, L.seatTopLocalY, 0.025 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseNodes, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatNodes, { name: 'col_chair_seat', type: 'box', parentNode: seatSwivelPivot, layer: 'prop' });
    addAutoCollider(backNodes, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}