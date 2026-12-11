// Asset: jobsite_table_saw | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'jobsite_table_saw',
    name: 'Jobsite Table Saw',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'woodworking_station'],
    sceneTags: ['table_saw', 'jobsite', 'construction', 'woodworking', 'machinery', 'workshop', 'power_tool'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jobsite_yellow', options: ['jobsite_yellow', 'workshop_teal', 'heavy_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeTeeth: { type: 'number', group: 'proportion', default: 20, min: 12, max: 32, step: 4 },
        hasRollingStand: { type: 'boolean', group: 'structure', default: true },
        hasBladeGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jobsite Yellow Rolling Saw',
            values: { colorway: 'jobsite_yellow', accentColor: '', bladeTeeth: 20, hasRollingStand: true, hasBladeGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Benchtop Saw',
            values: { colorway: 'workshop_teal', accentColor: '', bladeTeeth: 12, hasRollingStand: false, hasBladeGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Contractor Saw',
            values: { colorway: 'heavy_red', accentColor: '', bladeTeeth: 32, hasRollingStand: true, hasBladeGuard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Laser-Guide Active',
            values: { colorway: 'jobsite_yellow', accentColor: '#00E5FF', bladeTeeth: 24, hasRollingStand: true, hasBladeGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Benchtop Guarded Unit',
            values: { colorway: 'heavy_red', accentColor: '#FF9E2C', bladeTeeth: 16, hasRollingStand: false, hasBladeGuard: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['jobsite_miter_saw_stand', 'portable_air_compressor', 'folding_sawhorse_pair', 'shop_dust_extractor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jobsite_yellow', 'workshop_teal', 'heavy_red'], 'jobsite_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeTeeth = clampInt(options.bladeTeeth, 12, 32, 20);
    const hasRollingStand = options.hasRollingStand !== undefined ? Boolean(options.hasRollingStand) : true;
    const hasBladeGuard = options.hasBladeGuard !== undefined ? Boolean(options.hasBladeGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeTeeth, hasRollingStand, hasBladeGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        jobsite_yellow: { body: '#E5A818', frame: '#2B313A', table: '#BDC7D1', safety: '#D63232', glow: '#FF9E2C' },
        workshop_teal: { body: '#1E888C', frame: '#262D35', table: '#C4CED8', safety: '#E86820', glow: '#00E5FF' },
        heavy_red: { body: '#C93038', frame: '#252930', table: '#BAC4CE', safety: '#F0B429', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.jobsite_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standH = (hasRollingStand ? 0.48 : 0.055) * S;
    const bodyH = 0.29 * S;
    const tableT = 0.048 * S;
    const bodyBotY = standH;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const tableCenterY = bodyBotY + bodyH + tableT * 0.5 - 0.012 * S;
    const tableTopY = tableCenterY + tableT * 0.5;

    const L = strictLayout({
        S,
        standH,
        bodyW: 0.56 * S,
        bodyH,
        bodyD: 0.48 * S,
        bodyBotY,
        bodyCenterY,
        tableW: 0.78 * S,
        tableD: 0.62 * S,
        tableT,
        tableCenterY,
        tableTopY,
        cageHalfW: 0.34 * S,
        cageHalfD: 0.285 * S,
        cageBotY: bodyBotY + 0.015 * S,
        cageTopY: bodyBotY + bodyH - 0.03 * S,
        rBlade: 0.135 * S,
        bladeArborY: tableTopY - 0.042 * S,
        bladeArborZ: -0.02 * S,
        rWheel: 0.108 * S,
        rHandwheel: 0.068 * S,
        fenceParkX: 0.21 * S,
        hasRollingStand,
        hasBladeGuard,
        decalRes: roleProfile.decalRes || 512
    });

    const matBody = makeMat('mat_saw_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.05, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_saw_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matTable = makeMat('mat_saw_table', 'metal_hardware', {
        color: pal.table, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_saw_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_saw_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSafety = makeMat('mat_saw_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.36, metalness: 0.04
    });
    const matGuard = makeMat('mat_saw_guard', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_saw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jobsite_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_body) matByName.mat_saw_body.color.set(p.body);
        if (matByName.mat_saw_frame) matByName.mat_saw_frame.color.set(p.frame);
        if (matByName.mat_saw_table) matByName.mat_saw_table.color.set(p.table);
        if (matByName.mat_saw_safety) matByName.mat_saw_safety.color.set(p.safety);
        if (matByName.mat_saw_glow) {
            matByName.mat_saw_glow.color.set(g);
            setDayEmissive(matByName.mat_saw_glow, g, 0.25);
            setNightEmissive(matByName.mat_saw_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Tabletop & Recessed T-Slots ----
    const tableSlab = markNamedPart(makeMesh(
        'saw_cast_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableT, L.tableD, 0.012 * S, 2, 2.4)),
        matTable
    ));
    tableSlab.position.set(0, L.tableCenterY, 0);
    animGroup.add(tableSlab);

    const slotGeo = makeRoundedBox(0.024 * S, 0.010 * S, L.tableD - 0.024 * S, 0.002 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const miterSlot = makeMesh(`saw_miter_slot_${sx > 0 ? 'l' : 'r'}`, slotGeo, matFrame);
        miterSlot.position.set(sx * 0.165 * S, L.tableTopY - 0.001 * S, 0);
        animGroup.add(miterSlot);
    }
    slotGeo.dispose();

    const throatPlate = markNamedPart(makeMesh(
        'saw_throat_plate',
        makeRoundedBox(0.105 * S, 0.012 * S, 0.34 * S, 0.004 * S, 1, 2.4),
        matSafety
    ));
    throatPlate.position.set(0, L.tableTopY + 0.001 * S, L.bladeArborZ);
    animGroup.add(throatPlate);

    const kerfSlot = makeMesh(
        'saw_blade_kerf',
        makeRoundedBox(0.014 * S, 0.008 * S, 0.285 * S, 0.002 * S, 1, 2.4),
        matRubber
    );
    kerfSlot.position.set(0, L.tableTopY + 0.005 * S, L.bladeArborZ);
    animGroup.add(kerfSlot);

    // Front & rear rack-and-pinion fence rails
    const railGeo = makeRoundedBox(L.tableW + 0.10 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.4);
    const frontRail = markNamedPart(makeMesh('saw_front_fence_rail', railGeo, matChrome));
    frontRail.position.set(0.03 * S, L.tableCenterY - 0.004 * S, L.tableD * 0.5 + 0.026 * S);
    const rearRail = makeMesh('saw_rear_fence_rail', railGeo, matChrome);
    rearRail.position.set(0.03 * S, L.tableCenterY - 0.004 * S, -(L.tableD * 0.5 + 0.026 * S));
    animGroup.add(frontRail, rearRail);
    railGeo.dispose();

    const railBracketGeo = makeRoundedBox(0.032 * S, 0.030 * S, 0.044 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const brk = makeMesh(`saw_rail_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railBracketGeo, matFrame);
            brk.position.set(sx * 0.32 * S, L.tableCenterY - 0.004 * S, sz * (L.tableD * 0.5 + 0.008 * S));
            animGroup.add(brk);
        }
    }
    railBracketGeo.dispose();

    const matRuler = makeCanvasDecal('mat_saw_ruler', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2ECE0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D222A';
        for (let i = 0; i <= 24; i++) {
            const x = 16 + (i / 24) * (w - 32);
            const major = i % 4 === 0;
            ctx2d.fillRect(x - 1, 0, major ? 4 : 2, major ? h * 0.58 : h * 0.34);
            if (major) {
                ctx2d.font = 'bold 26px sans-serif';
                ctx2d.textAlign = 'center';
                ctx2d.fillText(`${i}`, x, h - 10, 48);
            }
        }
    }, { width: 512, height: 96, roughness: 0.35, metalness: 0.1 });
    mountSurfaceDecal('saw_ruler_scale', frontRail, matRuler, [L.tableW * 0.92, 0.026 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Molded Polymer Motor Housing & Control Face ----
    const motorHousing = markNamedPart(makeMesh(
        'saw_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, 2, 2.5)),
        matBody
    ));
    motorHousing.position.set(0, L.bodyCenterY, 0);
    animGroup.add(motorHousing);

    const frontBay = makeMesh(
        'saw_front_control_bay',
        makeRecessedPanel(L.bodyW * 0.80, L.bodyH * 0.72, 0.042 * S, 0.026 * S, 0.022 * S, 0.005 * S, { face: '+z' }),
        matFrame
    );
    frontBay.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(frontBay);

    const matBevelGauge = makeCanvasDecal('mat_saw_bevel_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.18, w * 0.38, Math.PI * 0.16, Math.PI * 0.84);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2C12E';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('0°   22.5°   45°', w * 0.5, h * 0.84, w - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.48, h * 0.22, w * 0.04, h * 0.36);
    }, {
        width: 256, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('saw_bevel_scale_decal', motorHousing, matBevelGauge, [0.20 * S, 0.095 * S], {
        face: '+z', offsetUV: [0.06 * S, 0.045 * S], surfaceOffset: 0.029 * S, parent: animGroup
    });

    // Oversized red safety STOP paddle switch + illuminated LED bezel
    const switchShroud = makeMesh('saw_switch_shroud', makeRoundedBox(0.095 * S, 0.115 * S, 0.048 * S, 0.010 * S, 2, 2.4), matBody);
    switchShroud.position.set(-0.16 * S, L.bodyCenterY + 0.01 * S, L.bodyD * 0.5 + 0.028 * S);
    const stopPaddle = markNamedPart(makeMesh('saw_safety_stop_paddle', makeRoundedBox(0.072 * S, 0.092 * S, 0.024 * S, 0.008 * S, 2, 2.3), matSafety));
    stopPaddle.position.set(-0.16 * S, L.bodyCenterY - 0.005 * S, L.bodyD * 0.5 + 0.056 * S);
    const powerLed = makeMesh('saw_power_status_led', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10), matGlow, false);
    powerLed.rotation.x = Math.PI * 0.5;
    powerLed.position.set(-0.16 * S, L.bodyCenterY + 0.052 * S, L.bodyD * 0.5 + 0.050 * S);
    animGroup.add(switchShroud, stopPaddle, powerLed);

    // Front elevation/bevel handwheel pivot
    const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [0.06 * S, L.bodyCenterY - 0.032 * S, L.bodyD * 0.5 + 0.058 * S], {
        role: 'bevel_handwheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const hwRimGeo = new THREE.TorusGeometry(L.rHandwheel, 0.013 * S, 8, 18);
    handwheelPivot.add(makeMesh('saw_handwheel_rim', hwRimGeo, matRubber));
    hwRimGeo.dispose();
    const hwSpokeGeo = makeRoundedBox(L.rHandwheel * 1.9, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const hwSpoke1 = makeMesh('saw_handwheel_spoke_1', hwSpokeGeo, matFrame);
    const hwSpoke2 = makeMesh('saw_handwheel_spoke_2', hwSpokeGeo, matFrame);
    hwSpoke2.rotation.z = Math.PI * 0.5;
    handwheelPivot.add(hwSpoke1, hwSpoke2);
    hwSpokeGeo.dispose();
    const hwHubGeo = makeLatheProfile([[0, -0.04 * S], [0.022 * S, -0.04 * S], [0.022 * S, 0.02 * S], [0, 0.02 * S]], 10);
    hwHubGeo.rotateX(Math.PI * 0.5);
    handwheelPivot.add(makeMesh('saw_handwheel_hub', hwHubGeo, matChrome));
    hwHubGeo.dispose();
    const hwCrank = makeMesh('saw_handwheel_crank', makeRoundedBox(0.020 * S, 0.020 * S, 0.046 * S, 0.006 * S, 1, 2.4), matSafety);
    hwCrank.position.set(L.rHandwheel * 0.78, 0, 0.024 * S);
    handwheelPivot.add(hwCrank);

    // ---- 3. Spinning Circular Saw Blade (`rotor_pivot`) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bladeArborY, L.bladeArborZ], {
        role: 'saw_blade', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(bladeTeeth, L.rBlade, L.rBlade * 0.87, 0.42),
        0.008 * S, 0.0018 * S, { axis: 'x', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('saw_carbide_blade', bladeGeo, matBlade)));
    bladeGeo.dispose();

    const arborFlangeGeo = makeLatheProfile([
        [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.036 * S, -0.006 * S],
        [0.026 * S, -0.006 * S], [0.026 * S, 0.006 * S], [0.036 * S, 0.006 * S],
        [0.036 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    arborFlangeGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('saw_arbor_flange', arborFlangeGeo, matChrome));
    arborFlangeGeo.dispose();

    // Laser cut-line emitter hood at front edge of throat plate (glows in nightMode)
    const laserEmitter = makeMesh('saw_laser_emitter', makeRoundedBox(0.028 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4), matFrame);
    laserEmitter.position.set(0, L.tableTopY + 0.006 * S, 0.165 * S);
    const laserLens = makeMesh('saw_laser_lens', makeRoundedBox(0.008 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4), matGlow, false);
    laserLens.position.set(0, L.tableTopY + 0.006 * S, 0.154 * S);
    animGroup.add(laserEmitter, laserLens);

    // ---- 4. Prismatic Sliding Rip Fence (`fence_pivot`) & Miter Gauge ----
    const fencePivot = markNamedPart(mountPivotAtLocal('fence_pivot', animGroup, [0, L.tableTopY, 0], {
        role: 'rip_fence_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-0.12 * S, 0.28 * S] }, defaultOpenRatio: 0.65
    }));
    const fenceOffset = makeOffsetGroup(fencePivot, 'fence_offset', { rot: [0, 0, 0], pos: [L.fenceParkX, 0, 0] });

    const fenceBeam = markNamedPart(makeMesh(
        'saw_rip_fence_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, L.tableD + 0.056 * S, 0.008 * S, 2, 2.4)),
        matFrame
    ));
    fenceBeam.position.set(0, 0.036 * S, 0);
    const fenceFaceL = makeMesh('saw_fence_aluminum_face', makeRoundedBox(0.010 * S, 0.056 * S, L.tableD + 0.02 * S, 0.002 * S, 1, 2.4), matTable);
    fenceFaceL.position.set(-0.029 * S, 0.036 * S, 0);
    const fenceFrontHead = makeMesh('saw_fence_clamp_front', makeRoundedBox(0.088 * S, 0.072 * S, 0.054 * S, 0.010 * S, 2, 2.4), matBody);
    fenceFrontHead.position.set(0.008 * S, 0.012 * S, L.tableD * 0.5 + 0.028 * S);
    const fenceLockLever = makeMesh('saw_fence_lock_lever', makeRoundedBox(0.024 * S, 0.062 * S, 0.036 * S, 0.006 * S, 1, 2.4), matSafety);
    fenceLockLever.position.set(0.032 * S, 0.018 * S, L.tableD * 0.5 + 0.062 * S);
    fenceOffset.add(fenceBeam, fenceFaceL, fenceFrontHead, fenceLockLever);

    // Miter gauge seated in left T-slot
    const miterBar = makeMesh('saw_miter_bar', makeRoundedBox(0.020 * S, 0.010 * S, 0.24 * S, 0.002 * S, 1, 2.4), matChrome);
    miterBar.position.set(-0.165 * S, L.tableTopY + 0.006 * S, 0.14 * S);
    const miterHead = markNamedPart(makeMesh('saw_miter_gauge_head', makeRoundedBox(0.15 * S, 0.038 * S, 0.032 * S, 0.006 * S, 2, 2.4), matFrame));
    miterHead.position.set(-0.165 * S, L.tableTopY + 0.024 * S, 0.225 * S);
    const miterKnob = makeMesh('saw_miter_knob', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.032 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]], 10), matRubber);
    miterKnob.position.set(-0.165 * S, L.tableTopY + 0.038 * S, 0.242 * S);
    animGroup.add(miterBar, miterHead, miterKnob);

    // ---- 5. Rear Dust Collection Exhaust Port, Cooling Fins & Cord Wrap ----
    const dustPortGeo = makeLatheProfile([
        [0.038 * S, 0], [0.056 * S, 0], [0.056 * S, 0.025 * S],
        [0.044 * S, 0.025 * S], [0.044 * S, 0.115 * S], [0.036 * S, 0.115 * S],
        [0.036 * S, 0.020 * S], [0, 0.020 * S]
    ], 14);
    dustPortGeo.rotateX(-Math.PI * 0.5);
    const dustPort = markNamedPart(makeMesh('saw_dust_exhaust_port', dustPortGeo, matRubber));
    dustPort.position.set(0, L.bodyCenterY - 0.035 * S, -L.bodyD * 0.5);
    animGroup.add(dustPort);
    dustPortGeo.dispose();

    const finGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.4);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`saw_rear_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(-0.11 * S, L.bodyBotY + 0.065 * S + f * 0.046 * S, -(L.bodyD * 0.5 + 0.010 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Side cord wrap cleats & coiled cable loop on -X housing side (back-3/4 asymmetry)
    for (const sz of [-0.11 * S, 0.11 * S]) {
        const cleat = makeMesh(`saw_cord_cleat_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.052 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.4), matFrame);
        cleat.position.set(-(L.bodyW * 0.5 + 0.020 * S), L.bodyCenterY, sz);
        animGroup.add(cleat);
    }
    const cordLoopGeo = makeTaperedTube([
        [-(L.bodyW * 0.5 + 0.032 * S), L.bodyCenterY + 0.04 * S, -0.12 * S],
        [-(L.bodyW * 0.5 + 0.036 * S), L.bodyCenterY + 0.055 * S, 0],
        [-(L.bodyW * 0.5 + 0.032 * S), L.bodyCenterY + 0.04 * S, 0.12 * S],
        [-(L.bodyW * 0.5 + 0.036 * S), L.bodyCenterY - 0.045 * S, 0.12 * S],
        [-(L.bodyW * 0.5 + 0.038 * S), L.bodyCenterY - 0.06 * S, 0],
        [-(L.bodyW * 0.5 + 0.036 * S), L.bodyCenterY - 0.045 * S, -0.12 * S]
    ], 0.011 * S, 20, 8, { closed: true });
    animGroup.add(makeMesh('saw_coiled_power_cord', cordLoopGeo, matRubber));
    cordLoopGeo.dispose();

    // ---- 6. Tubular Steel Roll-Cage Frame ----
    const rTube = 0.018 * S;
    const cageCorners = [
        [-L.cageHalfW, -L.cageHalfD],
        [L.cageHalfW, -L.cageHalfD],
        [L.cageHalfW, L.cageHalfD],
        [-L.cageHalfW, L.cageHalfD]
    ];
    for (let i = 0; i < 4; i++) {
        const [xA, zA] = cageCorners[i];
        const [xB, zB] = cageCorners[(i + 1) % 4];
        makeStrutBetween(`saw_cage_bot_rail_${i + 1}`, [xA, L.cageBotY, zA], [xB, L.cageBotY, zB], rTube, matFrame, { embed: 0.015 * S, parent: animGroup });
        makeStrutBetween(`saw_cage_post_${i + 1}`, [xA, L.cageBotY, zA], [xA, L.tableCenterY, zA], rTube, matFrame, { embed: 0.018 * S, parent: animGroup });
        const bumper = makeMesh(`saw_cage_bumper_${i + 1}`, makeRoundedBox(0.054 * S, 0.054 * S, 0.054 * S, 0.014 * S, 1, 2.4), matRubber);
        bumper.position.set(xA, L.cageBotY, zA);
        animGroup.add(bumper);
    }

    // ---- 7. Conditional Polycarbonate Blade Guard, Riving Knife & Push Stick (`hasBladeGuard`) ----
    if (hasBladeGuard) {
        const rivingKnifeGeo = makeBeveledExtrude([
            [-0.018 * S, 0],
            [0.022 * S, 0],
            [0.032 * S, 0.115 * S],
            [0.004 * S, 0.145 * S],
            [-0.018 * S, 0.120 * S]
        ], 0.006 * S, 0.0012 * S, { axis: 'x', bevelSegments: 1 });
        const rivingKnife = markNamedPart(makeMesh('saw_riving_knife', rivingKnifeGeo, matChrome));
        rivingKnife.position.set(0, L.tableTopY - 0.025 * S, L.bladeArborZ - L.rBlade - 0.014 * S);
        animGroup.add(rivingKnife);
        rivingKnifeGeo.dispose();

        const guardPivot = markNamedPart(mountPivotAtLocal('blade_guard_pivot', animGroup, [0, L.tableTopY + 0.092 * S, L.bladeArborZ - L.rBlade - 0.010 * S], {
            role: 'safety_guard', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 4] }
        }));
        const guardHood = markNamedPart(makeMesh(
            'saw_polycarbonate_guard',
            makeRoundedBox(0.052 * S, 0.072 * S, 0.28 * S, 0.014 * S, 2, 2.4),
            matGuard,
            false
        ));
        guardHood.position.set(0, 0.008 * S, 0.14 * S);
        const guardSpine = makeMesh('saw_guard_spine', makeRoundedBox(0.020 * S, 0.018 * S, 0.26 * S, 0.004 * S, 1, 2.4), matSafety);
        guardSpine.position.set(0, 0.044 * S, 0.135 * S);
        guardPivot.add(guardHood, guardSpine);

        // Carpentry push stick clipped to -X side of tabletop
        const pushStickGeo = makeBeveledExtrude([
            [-0.14 * S, -0.022 * S],
            [0.14 * S, -0.022 * S],
            [0.15 * S, 0.018 * S],
            [0.09 * S, 0.055 * S],
            [-0.08 * S, 0.026 * S],
            [-0.14 * S, 0.016 * S]
        ], 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
        const pushStick = makeMesh('saw_side_push_stick', pushStickGeo, matBody);
        pushStick.position.set(-(L.tableW * 0.5 + 0.016 * S), L.tableCenterY - 0.04 * S, 0.02 * S);
        animGroup.add(pushStick);
        pushStickGeo.dispose();
    }

    // ---- 8. Conditional Rolling Folding Stand vs Benchtop Rubber Feet (`hasRollingStand`) ----
    if (hasRollingStand) {
        const rLeg = 0.019 * S;
        const footY = 0.024 * S;
        const axleX = L.cageHalfW + 0.07 * S;
        const leftFootX = -(L.cageHalfW + 0.05 * S);
        const legZ = L.cageHalfD - 0.02 * S;

        for (const sz of [-1, 1]) {
            const zPos = sz * legZ;
            // X-crossing folding legs
            makeStrutBetween(`saw_stand_leg_a_${sz > 0 ? 'f' : 'b'}`, [-L.cageHalfW, L.cageBotY, zPos], [axleX, L.rWheel, zPos], rLeg, matFrame, { embed: 0.022 * S, parent: animGroup });
            makeStrutBetween(`saw_stand_leg_b_${sz > 0 ? 'f' : 'b'}`, [L.cageHalfW, L.cageBotY, zPos], [leftFootX, footY, zPos], rLeg, matFrame, { embed: 0.022 * S, parent: animGroup });

            // Central scissor pivot boss
            const boss = makeMesh(`saw_stand_pivot_boss_${sz > 0 ? 'f' : 'b'}`, new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.048 * S, 10), matChrome);
            boss.rotation.x = Math.PI * 0.5;
            boss.position.set(0.01 * S, L.standH * 0.54, zPos);
            animGroup.add(boss);

            // Non-slip rubber foot pad on -X leg
            const footPad = makeMesh(`saw_stand_foot_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.088 * S, 0.048 * S, 0.078 * S, 0.012 * S, 1, 2.4), matRubber);
            footPad.position.set(leftFootX, footY, zPos);
            animGroup.add(footPad);

            // Heavy-duty jobsite transport wheel on +X leg
            const tireGeo = makeLatheProfile([
                [0, -0.032 * S], [L.rWheel * 0.92, -0.032 * S], [L.rWheel, -0.022 * S],
                [L.rWheel, 0.022 * S], [L.rWheel * 0.92, 0.032 * S], [0, 0.032 * S]
            ], 18);
            tireGeo.rotateX(Math.PI * 0.5);
            const wheelTire = makeMesh(`saw_transport_wheel_${sz > 0 ? 'f' : 'b'}`, tireGeo, matRubber);
            wheelTire.position.set(axleX, L.rWheel, zPos + sz * 0.044 * S);
            tireGeo.dispose();

            const hubGeo = makeLatheProfile([[0, -0.036 * S], [L.rWheel * 0.52, -0.036 * S], [L.rWheel * 0.52, 0.036 * S], [0, 0.036 * S]], 12);
            hubGeo.rotateX(Math.PI * 0.5);
            const wheelHub = makeMesh(`saw_wheel_hub_${sz > 0 ? 'f' : 'b'}`, hubGeo, matBody);
            wheelHub.position.set(axleX, L.rWheel, zPos + sz * 0.044 * S);
            hubGeo.dispose();
            animGroup.add(wheelTire, wheelHub);
        }

        // Crossbars connecting front & rear stand legs
        makeStrutBetween('saw_stand_axle_bar', [axleX, L.rWheel, -(legZ + 0.06 * S)], [axleX, L.rWheel, legZ + 0.06 * S], 0.015 * S, matChrome, { embed: 0.01 * S, parent: animGroup });
        makeStrutBetween('saw_stand_foot_bar', [leftFootX, footY + 0.015 * S, -legZ], [leftFootX, footY + 0.015 * S, legZ], 0.016 * S, matFrame, { embed: 0.015 * S, parent: animGroup });
    } else {
        const footGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.038 * S, 0.055 * S], [0, 0.055 * S]], 12);
        for (const [idx, corner] of cageCorners.entries()) {
            const benchFoot = makeMesh(`saw_bench_foot_${idx + 1}`, footGeo, matRubber);
            benchFoot.position.set(corner[0], 0, corner[1]);
            animGroup.add(benchFoot);
        }
        footGeo.dispose();
    }

    // ---- 9. Standard Sockets & Analytical Collider ----
    addSocket('port_a', animGroup, [0, L.bodyCenterY - 0.035 * S, -(L.bodyD * 0.5 + 0.115 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.tableW * 0.5 + 0.08 * S, L.tableCenterY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('tabletop_center', animGroup, [0, L.tableTopY, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_jobsite_table_saw', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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