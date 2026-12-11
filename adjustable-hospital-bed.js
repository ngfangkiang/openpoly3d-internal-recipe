// Asset: adjustable_hospital_bed | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical articulated ICU hospital bed with hydraulic backrest, knee elevation, foldable guardrails,
// sliding under-bed supply drawer, nurse telemetry display, and optional telescoping IV stand.

export const meta = {
    id: 'adjustable_hospital_bed',
    name: 'Adjustable Hospital Bed',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_bed', 'adjustable_backrest', 'foldable_rails', 'openable_drawer', 'surface_placement'],
    sceneTags: ['hospital', 'medical', 'bed', 'clinic', 'icu', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_mint', 'icu_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedWidth: { type: 'number', group: 'proportion', default: 1.00, min: 0.90, max: 1.14, step: 0.06 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.30, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.00, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'ICU Clinical Bed', values: { colorway: 'clinical_white', accentColor: '', bedWidth: 1.00, hasIvPole: true, openAmount: 0.30, nightMode: false, scale: 1.00 } },
        compact_min: { label: 'Compact Ward Bed', values: { colorway: 'pediatric_mint', accentColor: '', bedWidth: 0.90, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Bariatric Elevated Bed', values: { colorway: 'icu_slate', accentColor: '', bedWidth: 1.14, hasIvPole: true, openAmount: 0.85, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Ward Monitor', values: { colorway: 'icu_slate', accentColor: '#00E5FF', bedWidth: 1.00, hasIvPole: true, openAmount: 0.45, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Recovery Flat Bed', values: { colorway: 'pediatric_mint', accentColor: '#4ADE80', bedWidth: 1.06, hasIvPole: false, openAmount: 0.15, nightMode: false, scale: 1.00 } }
    },
    relatedAssets: ['rolling_iv_monitor_cart', 'clinical_overbed_table', 'medical_supply_cabinet', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_mint', 'icu_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedWidth = clamp(options.bedWidth, 0.90, 1.14, 1.00);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.00);

    setAppliedOptions({ colorway, accentColor, bedWidth, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const PALETTES = {
        clinical_white: {
            shell: '#E8EEF4', trim: '#2E7DD1', chassis: '#46515E', steel: '#C2CDD8',
            mattress: '#D9E5F0', blanket: '#3B82C4', pillow: '#F7FAFC', rubber: '#2C323B', glow: '#00E5FF'
        },
        pediatric_mint: {
            shell: '#EAF4F0', trim: '#3BA99C', chassis: '#485A58', steel: '#C4D2D0',
            mattress: '#DCEEE8', blanket: '#52B788', pillow: '#F8FBF9', rubber: '#2F3837', glow: '#4ADE80'
        },
        icu_slate: {
            shell: '#CFD8E3', trim: '#D97724', chassis: '#323A45', steel: '#B4C0CE',
            mattress: '#8FA3B8', blanket: '#2F4D6D', pillow: '#E8EFF5', rubber: '#232830', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: bedWidth * S,
        bedL: 2.12 * S,
        rCaster: 0.055 * S,
        casterX: bedWidth * 0.41 * S,
        casterZ: 0.84 * S,
        chassisY: 0.148 * S,
        chassisH: 0.072 * S,
        deckY: 0.375 * S,
        deckH: 0.060 * S,
        deckTopY: 0.405 * S,
        mattressW: (bedWidth - 0.06) * S,
        mattressH: 0.115 * S,
        mattressTopY: 0.520 * S,
        backHingeZ: -0.18 * S,
        backLen: 0.74 * S,
        legHingeZ: 0.22 * S,
        legLen: 0.70 * S,
        boardZ: 1.02 * S,
        headBoardH: 0.66 * S,
        footBoardH: 0.50 * S,
        drawerW: Math.min(0.54, bedWidth * 0.56) * S,
        drawerH: 0.112 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        rBumper: 0.056 * S,
        rPole: 0.014 * S
    });

    const matShell = makeMat('mat_bed_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bed_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.08
    });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChassis = makeMat('mat_bed_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMattress = makeMat('mat_bed_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.80, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_bed_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_bed_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matIvGlass = makeMat('mat_iv_glass', 'glass_clear', {
        color: '#CFEBF7', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matIvFluid = makeMat('mat_iv_fluid', 'secondary_trim', {
        color: '#88D4F2', roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFootUi = makeCanvasDecal('mat_bed_foot_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0F1B26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A52';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ICU BED CTRL', 26, 46, 220);
        ctx.fillStyle = '#4ADE80';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('HR 72 BPM', 330, 46, 155);
        ctx.strokeStyle = '#4ADE80';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(26, 130);
        ctx.lineTo(105, 130);
        ctx.lineTo(125, 102);
        ctx.lineTo(145, 158);
        ctx.lineTo(168, 72);
        ctx.lineTo(192, 168);
        ctx.lineTo(212, 130);
        ctx.lineTo(315, 130);
        ctx.lineTo(338, 104);
        ctx.lineTo(362, 150);
        ctx.lineTo(385, 84);
        ctx.lineTo(408, 160);
        ctx.lineTo(428, 130);
        ctx.lineTo(486, 130);
        ctx.stroke();
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('BACK: 35 DEG   KNEE: 12 DEG   LOCK: ON', 26, 222, 460);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
    });

    const matRearSpec = makeCanvasDecal('mat_bed_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#DCE4EC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2E7DD1';
        ctx.fillRect(0, 0, w, 32);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CLINICAL SERIES V4', 14, 22, 228);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('MAX LOAD: 250 KG', 14, 62, 228);
        ctx.fillText('24V DC ACTUATOR', 14, 88, 228);
        ctx.fillText('BRAKE BEFORE MOVE', 14, 114, 228);
    }, { width: 256, height: 128, transparent: false, roughness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_shell) matByName.mat_bed_shell.color.set(p.shell);
        if (matByName.mat_bed_trim) matByName.mat_bed_trim.color.set(p.trim);
        if (matByName.mat_bed_chassis) matByName.mat_bed_chassis.color.set(p.chassis);
        if (matByName.mat_bed_mattress) matByName.mat_bed_mattress.color.set(p.mattress);
        if (matByName.mat_bed_blanket) matByName.mat_bed_blanket.color.set(p.blanket);
        if (matByName.mat_bed_pillow) matByName.mat_bed_pillow.color.set(p.pillow);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
    });

    // 1. Lower wheeled caster assembly & H-frame chassis
    const wheelGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCaster * 0.90, -0.022 * S], [L.rCaster, -0.015 * S],
        [L.rCaster, 0.015 * S], [L.rCaster * 0.90, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rCaster * 0.44, -0.026 * S], [L.rCaster * 0.44, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const forkGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.095 * S, 0.014 * S, 2, smoothVal);
    const brakeGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.casterX;
            const cz = sz * L.casterZ;
            const wheel = markNamedPart(makeMesh(`bed_caster_wheel_${tag}`, wheelGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rCaster, cz);
            const hub = makeMesh(`bed_caster_hub_${tag}`, hubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rCaster, cz);
            const fork = makeMesh(`bed_caster_fork_${tag}`, forkGeo, matShell);
            fork.position.set(cx, L.rCaster + 0.044 * S, cz);
            const brake = makeMesh(`bed_caster_brake_${tag}`, brakeGeo, matTrim);
            brake.position.set(cx + sx * 0.036 * S, L.rCaster + 0.022 * S, cz + sz * 0.032 * S);
            animGroup.add(wheel, hub, fork, brake);
        }
        const sideBeam = markNamedPart(makeMesh(`bed_chassis_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.068 * S, L.chassisH, L.bedL * 0.84, 0.014 * S, 2, smoothVal), matChassis));
        sideBeam.position.set(sx * L.casterX, L.chassisY, 0);
        animGroup.add(sideBeam);
    }
    wheelGeo.dispose(); hubGeo.dispose(); forkGeo.dispose(); brakeGeo.dispose();

    for (const sz of [-1, 1]) {
        const cross = makeMesh(`bed_chassis_cross_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.casterX * 2 + 0.05 * S, L.chassisH * 0.88, 0.072 * S, 0.012 * S, 2, smoothVal), matChassis);
        cross.position.set(0, L.chassisY, sz * L.casterZ);
        animGroup.add(cross);
    }

    const motorBox = markNamedPart(makeMesh('bed_motor_housing',
        makeRoundedBox(L.bedW * 0.44, 0.088 * S, 0.44 * S, 0.018 * S, 2, smoothVal), matChassis));
    motorBox.position.set(0, L.chassisY + 0.012 * S, -0.15 * S);
    const nightStrip = makeMesh('bed_under_night_strip',
        makeRoundedBox(L.bedW * 0.56, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5), matGlow, false);
    nightStrip.position.set(0, L.chassisY - L.chassisH * 0.48, 0.02 * S);
    animGroup.add(motorBox, nightStrip);

    // 2. Twin telescoping lift columns & cross stabilizers
    const colPositions = [-0.46 * S, 0.14 * S];
    for (const [idx, cz] of colPositions.entries()) {
        const colOuter = markNamedPart(makeMesh(`bed_lift_col_outer_${idx + 1}`,
            makeRoundedBox(0.16 * S, 0.13 * S, 0.14 * S, 0.018 * S, 2, smoothVal), matChassis));
        colOuter.position.set(0, L.chassisY + 0.078 * S, cz);
        const colInner = makeMesh(`bed_lift_col_ram_${idx + 1}`,
            makeRoundedBox(0.115 * S, 0.14 * S, 0.105 * S, 0.014 * S, 2, smoothVal), matSteel);
        colInner.position.set(0, L.deckY - 0.078 * S, cz);
        animGroup.add(colOuter, colInner);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`bed_lift_brace_${idx + 1}_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.casterX, L.chassisY + 0.01 * S, cz],
                [sx * (L.bedW * 0.42), L.deckY - 0.01 * S, cz],
                0.016 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
        }
    }

    // 3. Upper deck frame, corner wall bumpers & under-bed supply drawer
    const deckFrame = markNamedPart(makeMesh('bed_upper_deck_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.deckH, L.bedL * 0.94, 0.016 * S, 2, smoothVal)), matShell));
    deckFrame.position.set(0, L.deckY, 0);
    animGroup.add(deckFrame);

    const bumperGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rBumper * 0.88, -0.018 * S], [L.rBumper, -0.008 * S],
        [L.rBumper, 0.008 * S], [L.rBumper * 0.88, 0.018 * S], [0, 0.018 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bump = makeMesh(`bed_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
            bump.position.set(sx * (L.bedW * 0.5 + 0.018 * S), L.deckY, sz * (L.bedL * 0.46));
            animGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    const drawerBayY = L.deckY - L.deckH * 0.5 - L.drawerH * 0.5 - 0.008 * S;
    const drawerBayZ = 0.62 * S;
    const drawerHousing = markNamedPart(makeMesh('bed_drawer_bay_housing',
        makeRecessedPanel(L.drawerW + 0.05 * S, L.drawerH + 0.036 * S, L.drawerD + 0.04 * S, 0.022 * S, L.drawerD * 0.86, 0.008 * S, { face: '+z' }), matChassis));
    drawerHousing.position.set(0, drawerBayY, drawerBayZ);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup,
        [0, drawerBayY, drawerBayZ + L.drawerD * 0.5 + 0.012 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = makeMesh('bed_supply_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matShell);
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bed_supply_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, smoothVal)), matShell);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('bed_supply_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matSteel);
    drawerHandle.position.set(0, 0, 0.026 * S);
    const bandageRollGeo = makeLatheProfile([[0, -0.05 * S], [0.032 * S, -0.05 * S], [0.032 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const bandageRoll = makeMesh('bed_drawer_gauze_roll', bandageRollGeo, matPillow);
    bandageRoll.rotation.z = Math.PI * 0.5;
    bandageRoll.position.set(-0.11 * S, -0.008 * S, -L.drawerD * 0.45);
    const chartClip = makeMesh('bed_drawer_chart',
        makeRoundedBox(0.16 * S, 0.016 * S, 0.22 * S, 0.005 * S, 1, 2.5), matTrim);
    chartClip.position.set(0.08 * S, -0.022 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, bandageRoll, chartClip);
    bandageRollGeo.dispose();

    // 4. Articulated backrest + pillow + hydraulic piston
    const backTiltRad = openAmount * (50 * Math.PI / 180);
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckTopY, L.backHingeZ], {
        role: 'backrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 60] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [backTiltRad, 0, 0] });
    const backPan = makeMesh('bed_backrest_pan',
        makeRoundedBox(L.mattressW * 0.96, 0.022 * S, L.backLen, 0.008 * S, 2, smoothVal), matChassis);
    backPan.position.set(0, 0.011 * S, -L.backLen * 0.5);
    const backMattress = markNamedPart(makeMesh('bed_mattress_back',
        makeRoundedBox(L.mattressW, L.mattressH, L.backLen - 0.016 * S, 0.036 * S, 3, 2.25), matMattress));
    backMattress.position.set(0, 0.020 * S + L.mattressH * 0.5, -L.backLen * 0.5);
    const pillow = markNamedPart(makeMesh('bed_hospital_pillow',
        makeRoundedBox(L.mattressW * 0.68, 0.115 * S, 0.34 * S, 0.048 * S, 3, 2.15), matPillow));
    pillow.position.set(0, 0.020 * S + L.mattressH + 0.042 * S, -L.backLen + 0.22 * S);
    pillow.rotation.y = (rand() - 0.5) * 0.05;
    backrestOff.add(backPan, backMattress, pillow);

    buildTelescopingPiston('backrest_actuator',
        animGroup, [0, L.chassisY + 0.04 * S, L.backHingeZ - 0.24 * S],
        backrestOff, [0, -0.004 * S, -L.backLen * 0.52],
        [0.024 * S, 0.015 * S], { cylinder: matChassis, rod: matSteel },
        { embed: 0.016 * S, maxStrokeRatio: 1.90 });

    // 5. Fixed center pelvis mattress section
    const seatMattress = markNamedPart(makeMesh('bed_mattress_center',
        makeRoundedBox(L.mattressW, L.mattressH, 0.37 * S, 0.036 * S, 3, 2.25), matMattress));
    seatMattress.position.set(0, L.deckTopY + L.mattressH * 0.5, 0.02 * S);
    animGroup.add(seatMattress);

    // 6. Articulated knee/leg rest + folded clinical blanket
    const legTiltRad = openAmount * (14 * Math.PI / 180);
    const legrestPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [0, L.deckTopY, L.legHingeZ], {
        role: 'legrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 0] }, defaultOpenRatio: openAmount
    }));
    const legrestOff = makeOffsetGroup(legrestPivot, 'legrest_tilt_offset', { rot: [-legTiltRad, 0, 0] });
    const legPan = makeMesh('bed_legrest_pan',
        makeRoundedBox(L.mattressW * 0.96, 0.022 * S, L.legLen, 0.008 * S, 2, smoothVal), matChassis);
    legPan.position.set(0, 0.011 * S, L.legLen * 0.5);
    const legMattress = markNamedPart(makeMesh('bed_mattress_leg',
        makeRoundedBox(L.mattressW, L.mattressH, L.legLen - 0.016 * S, 0.036 * S, 3, 2.25), matMattress));
    legMattress.position.set(0, 0.020 * S + L.mattressH * 0.5, L.legLen * 0.5);
    const blanket = markNamedPart(makeMesh('bed_folded_blanket',
        makeRoundedBox(L.mattressW + 0.026 * S, 0.036 * S, L.legLen * 0.62, 0.016 * S, 2, 2.20), matBlanket));
    blanket.position.set(0, 0.020 * S + L.mattressH + 0.012 * S, L.legLen * 0.62);
    const blanketFold = makeMesh('bed_blanket_cuff',
        makeRoundedBox(L.mattressW + 0.032 * S, 0.026 * S, 0.095 * S, 0.012 * S, 2, 2.20), matPillow);
    blanketFold.position.set(0, 0.020 * S + L.mattressH + 0.022 * S, L.legLen * 0.34);
    legrestOff.add(legPan, legMattress, blanket, blanketFold);

    // 7. Foldable side guardrails (left +X and right -X)
    const railSpan = 0.86 * S;
    const railH = 0.34 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup,
            [sgn * (L.bedW * 0.5 + 0.024 * S), L.deckY + 0.01 * S, -0.24 * S], {
                role: 'guardrail_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: sgn > 0 ? { z: [-100, 0] } : { z: [0, 100] }, defaultOpenRatio: 0
            }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, 0] });
        const railPanel = makeMesh(`bed_rail_panel_${tag}`,
            makeRecessedPanel(0.038 * S, railH * 0.72, railSpan, 0.032 * S, 0.014 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matShell);
        railPanel.position.set(0, railH * 0.56, 0);
        const railTopGrip = makeMesh(`bed_rail_grip_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, railSpan + 0.02 * S, 0.015 * S, 2, smoothVal)), matTrim);
        railTopGrip.position.set(0, railH, 0);
        const railLed = makeMesh(`bed_rail_led_${tag}`,
            makeRoundedBox(0.014 * S, 0.014 * S, 0.08 * S, 0.004 * S, 1, 2.4), matGlow, false);
        railLed.position.set(sgn * 0.018 * S, railH * 0.72, 0.22 * S);
        railOff.add(railPanel, railTopGrip, railLed);
        for (const sz of [-1, 1]) {
            const post = makeMesh(`bed_rail_post_${tag}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.028 * S, railH * 0.45, 0.036 * S, 0.008 * S, 1, 2.5), matSteel);
            post.position.set(0, railH * 0.18, sz * (railSpan * 0.36));
            railOff.add(post);
        }
    }

    // 8. Molded headboard (-Z) & footboard (+Z) with nurse telemetry & rear spec plate
    const postGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.32 * S], [0, 0.32 * S]], 10);
    for (const sx of [-1, 1]) {
        const hp = makeMesh(`bed_head_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matSteel);
        hp.position.set(sx * (L.bedW * 0.38), L.deckY - 0.01 * S, -L.boardZ);
        const fp = makeMesh(`bed_foot_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matSteel);
        fp.position.set(sx * (L.bedW * 0.38), L.deckY - 0.01 * S, L.boardZ);
        animGroup.add(hp, fp);
    }
    postGeo.dispose();

    const headBoard = markNamedPart(makeMesh('bed_headboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, L.headBoardH, 0.056 * S, 0.024 * S, 2, smoothVal)), matShell));
    headBoard.position.set(0, L.deckY + L.headBoardH * 0.5 + 0.02 * S, -L.boardZ);
    const headTrim = makeMesh('bed_headboard_trim',
        makeRoundedBox(L.bedW * 0.76, 0.042 * S, 0.064 * S, 0.012 * S, 2, smoothVal), matTrim);
    headTrim.position.set(0, L.deckY + L.headBoardH - 0.03 * S, -L.boardZ);
    const headRearPanel = makeMesh('bed_headboard_rear_bay',
        makeRecessedPanel(L.bedW * 0.66, L.headBoardH * 0.54, 0.024 * S, 0.024 * S, 0.012 * S, 0.006 * S, { face: '-z' }), matShell);
    headRearPanel.position.set(0, L.deckY + L.headBoardH * 0.44, -L.boardZ - 0.028 * S);
    animGroup.add(headBoard, headTrim, headRearPanel);

    mountSurfaceDecal('bed_rear_spec_decal', headRearPanel, matRearSpec, [0.24 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012 * S
    });

    for (const sx of [-1, 1]) {
        const hook = makeMesh(`bed_rear_cord_hook_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, 0.055 * S, 0.042 * S, 0.008 * S, 1, 2.5), matChassis);
        hook.position.set(sx * (L.bedW * 0.41), L.deckY + 0.24 * S, -L.boardZ - 0.034 * S);
        animGroup.add(hook);
    }

    const footBoard = markNamedPart(makeMesh('bed_footboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, L.footBoardH, 0.056 * S, 0.024 * S, 2, smoothVal)), matShell));
    footBoard.position.set(0, L.deckY + L.footBoardH * 0.5 + 0.02 * S, L.boardZ);
    const footTrim = makeMesh('bed_footboard_trim',
        makeRoundedBox(L.bedW * 0.72, 0.038 * S, 0.064 * S, 0.012 * S, 2, smoothVal), matTrim);
    footTrim.position.set(0, L.deckY + L.footBoardH - 0.026 * S, L.boardZ);
    const footUiBezel = markNamedPart(makeMesh('bed_nurse_control_panel',
        makeRecessedPanel(0.36 * S, 0.19 * S, 0.026 * S, 0.018 * S, 0.010 * S, 0.006 * S, { face: '+z' }), matChassis));
    footUiBezel.position.set(0, L.deckY + L.footBoardH * 0.52, L.boardZ + 0.028 * S);
    animGroup.add(footBoard, footTrim, footUiBezel);

    mountSurfaceDecal('bed_nurse_ui_decal', footUiBezel, matFootUi, [0.31 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.010 * S
    });

    // 9. Optional telescoping stainless IV drip stand (structural hero asymmetry)
    if (hasIvPole) {
        const ivX = L.bedW * 0.44;
        const ivZ = -L.bedL * 0.45;
        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.45, 0], [L.rPole * 1.45, 0.06 * S],
            [L.rPole, 0.06 * S], [L.rPole, 0.78 * S],
            [L.rPole * 1.55, 0.78 * S], [L.rPole * 1.55, 0.84 * S],
            [L.rPole * 0.72, 0.84 * S], [L.rPole * 0.72, 1.42 * S], [0, 1.42 * S]
        ], 12);
        const ivPole = markNamedPart(makeMesh('bed_iv_pole', poleGeo, matSteel));
        ivPole.position.set(ivX, L.deckY + 0.01 * S, ivZ);
        animGroup.add(ivPole);
        poleGeo.dispose();

        const ivTopY = L.deckY + 1.41 * S;
        for (const sgn of [-1, 1]) {
            const hookTube = makeMesh(`bed_iv_hook_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
                [ivX, ivTopY, ivZ],
                [ivX + sgn * 0.065 * S, ivTopY + 0.03 * S, ivZ],
                [ivX + sgn * 0.095 * S, ivTopY - 0.01 * S, ivZ],
                [ivX + sgn * 0.082 * S, ivTopY - 0.035 * S, ivZ]
            ], 0.0055 * S, 10, 6), matSteel);
            animGroup.add(hookTube);
        }

        const bagX = ivX - 0.085 * S;
        const bagY = ivTopY - 0.145 * S;
        const ivBag = markNamedPart(makeMesh('bed_iv_saline_bag',
            makeRoundedBox(0.085 * S, 0.165 * S, 0.042 * S, 0.016 * S, 2, 2.3), matIvGlass, false));
        ivBag.position.set(bagX, bagY, ivZ);
        const ivFluid = makeMesh('bed_iv_saline_fluid',
            makeRoundedBox(0.072 * S, 0.115 * S, 0.030 * S, 0.012 * S, 2, 2.3), matIvFluid);
        ivFluid.position.set(bagX, bagY - 0.018 * S, ivZ);
        const dripChamber = makeMesh('bed_iv_drip_chamber',
            makeRoundedBox(0.018 * S, 0.048 * S, 0.018 * S, 0.006 * S, 1, 2.4), matIvGlass, false);
        dripChamber.position.set(bagX, bagY - 0.105 * S, ivZ);
        const ivLine = makeMesh('bed_iv_infusion_line', makeTaperedTube([
            [bagX, bagY - 0.125 * S, ivZ],
            [bagX + 0.02 * S, bagY - 0.36 * S, ivZ + 0.08 * S],
            [ivX - 0.02 * S, L.deckY + 0.42 * S, ivZ + 0.24 * S],
            [L.bedW * 0.5 + 0.01 * S, L.deckY + 0.28 * S, -0.46 * S]
        ], 0.004 * S, 14, 6), matShell);
        animGroup.add(ivBag, ivFluid, dripChamber, ivLine);
    }

    // 10. Sockets & analytical colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', legrestOff, [0, 0.020 * S + L.mattressH + 0.030 * S, L.legLen * 0.55], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_bed_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}