// Asset: jobsite_table_saw | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism | Pivot: bottom-center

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
    affordances: ['rotary_machinery', 'woodworking_station', 'pipe_ports'],
    sceneTags: ['table_saw', 'jobsite', 'construction', 'woodworking', 'machinery', 'workshop', 'power_tool'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dewalt_amber', options: ['dewalt_amber', 'crimson_pro', 'cobalt_contractor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeTeeth: { type: 'number', group: 'proportion', default: 24, min: 16, max: 32, step: 4 },
        hasRollingStand: { type: 'boolean', group: 'structure', default: true },
        hasBladeGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Rolling Jobsite', values: { colorway: 'dewalt_amber', accentColor: '', bladeTeeth: 24, hasRollingStand: true, hasBladeGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Benchtop Saw', values: { colorway: 'cobalt_contractor', accentColor: '', bladeTeeth: 16, hasRollingStand: false, hasBladeGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Pro Rip Saw', values: { colorway: 'crimson_pro', accentColor: '', bladeTeeth: 32, hasRollingStand: true, hasBladeGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Worksite', values: { colorway: 'dewalt_amber', accentColor: '#00E5FF', bladeTeeth: 24, hasRollingStand: true, hasBladeGuard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Guarded Benchtop Unit', values: { colorway: 'cobalt_contractor', accentColor: '#FF9E2C', bladeTeeth: 20, hasRollingStand: false, hasBladeGuard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jobsite_miter_saw', 'portable_air_compressor', 'rolling_tool_chest', 'construction_work_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dewalt_amber', 'crimson_pro', 'cobalt_contractor'], 'dewalt_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeTeeth = clampInt(options.bladeTeeth, 16, 32, 24);
    const hasRollingStand = options.hasRollingStand !== undefined ? Boolean(options.hasRollingStand) : true;
    const hasBladeGuard = options.hasBladeGuard !== undefined ? Boolean(options.hasBladeGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeTeeth, hasRollingStand, hasBladeGuard, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        dewalt_amber: { primary: '#E8A825', trim: '#2B3038', table: '#C4CDD6', throat: '#D98E1A', glow: '#3FB950', danger: '#D63838' },
        crimson_pro: { primary: '#C9383E', trim: '#252A32', table: '#C8D0D8', throat: '#A82A30', glow: '#FF9E2C', danger: '#E04438' },
        cobalt_contractor: { primary: '#2B68C4', trim: '#262C36', table: '#C2CCD6', throat: '#2458A8', glow: '#00E5FF', danger: '#D93B3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.dewalt_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standH = hasRollingStand ? 0.54 * S : 0.045 * S;
    const chassisH = 0.27 * S;
    const tableThick = 0.044 * S;
    const tableBotY = standH + chassisH;
    const tableTopY = tableBotY + tableThick;

    const L = strictLayout({
        S,
        standH,
        chassisW: 0.64 * S,
        chassisH,
        chassisD: 0.54 * S,
        chassisMidY: standH + chassisH * 0.5,
        chassisHalfW: 0.32 * S,
        chassisHalfD: 0.27 * S,
        tableW: 0.78 * S,
        tableD: 0.64 * S,
        tableThick,
        tableBotY,
        tableTopY,
        bladeAxleY: tableTopY - 0.042 * S,
        rBlade: 0.132 * S,
        rHandwheel: 0.072 * S,
        rWheel: 0.105 * S,
        rTube: 0.017 * S,
        rMotor: 0.088 * S,
        rPort: 0.044 * S,
        railZFront: 0.355 * S,
        railZRear: -0.355 * S,
        fenceX: -0.21 * S,
        miterX: 0.21 * S
    });

    const matPrimary = makeMat('mat_saw_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.16, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_saw_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matTable = makeMat('mat_saw_table', 'metal_hardware', {
        color: pal.table, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matThroat = makeMat('mat_saw_throat', 'cloth_accent', {
        color: pal.throat, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.30
    });
    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matHandwheel = makeMat('mat_saw_handwheel', 'metal_hardware', {
        color: '#343B44', roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_saw_rubber', 'stone_mineral', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matDanger = makeMat('mat_saw_danger', 'cloth_accent', {
        color: pal.danger, roughness: 0.34, metalness: 0.08
    });
    const matBrass = makeMat('mat_saw_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGuard = makeMat('mat_saw_guard', 'glass_clear', {
        color: '#B8E0F8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_saw_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dewalt_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_primary) matByName.mat_saw_primary.color.set(p.primary);
        if (matByName.mat_saw_trim) matByName.mat_saw_trim.color.set(p.trim);
        if (matByName.mat_saw_table) matByName.mat_saw_table.color.set(p.table);
        if (matByName.mat_saw_throat) matByName.mat_saw_throat.color.set(p.throat);
        if (matByName.mat_saw_danger) matByName.mat_saw_danger.color.set(p.danger);
        if (matByName.mat_saw_led) {
            matByName.mat_saw_led.color.set(g);
            setDayEmissive(matByName.mat_saw_led, g, 0.30);
            setNightEmissive(matByName.mat_saw_led, g, 1.55);
        }
    });

    // ---- 1. Cast-Aluminum Tabletop, T-Slots & Throat Plate ----
    const tableGroup = markNamedPart(makeMesh(
        'saw_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableThick, L.tableD, 0.012 * S, 2, 2.55)),
        matTable
    ));
    tableGroup.position.set(0, L.tableBotY + L.tableThick * 0.5, 0);
    animGroup.add(tableGroup);

    const apronTrim = makeMesh(
        'saw_table_apron',
        makeRoundedBox(L.tableW - 0.02 * S, 0.024 * S, L.tableD - 0.02 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    apronTrim.position.set(0, L.tableBotY - 0.008 * S, 0);
    animGroup.add(apronTrim);

    const throatPlate = markNamedPart(makeMesh(
        'saw_throat_plate',
        makeRoundedBox(0.105 * S, 0.012 * S, 0.36 * S, 0.005 * S, 1, 2.5),
        matThroat
    ));
    throatPlate.position.set(0, L.tableTopY - 0.002 * S, 0);
    animGroup.add(throatPlate);

    const kerfSlot = makeMesh(
        'saw_kerf_slot',
        makeRoundedBox(0.014 * S, 0.010 * S, 0.29 * S, 0.003 * S, 1, 2.5),
        matRubber
    );
    kerfSlot.position.set(0, L.tableTopY + 0.0015 * S, 0);
    animGroup.add(kerfSlot);

    const slotGeo = makeRoundedBox(0.024 * S, 0.010 * S, L.tableD - 0.03 * S, 0.003 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const slot = makeMesh(`saw_miter_slot_${sx > 0 ? 'l' : 'r'}`, slotGeo, matTrim);
        slot.position.set(sx * L.miterX, L.tableTopY - 0.0025 * S, 0);
        animGroup.add(slot);
    }
    slotGeo.dispose();

    // ---- 2. Under-Table Shroud, Roll-Cage Frame & Front Controls ----
    const chassis = markNamedPart(makeMesh(
        'saw_main_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.028 * S, 2, 2.5)),
        matPrimary
    ));
    chassis.position.set(0, L.chassisMidY, 0);
    animGroup.add(chassis);

    const frontBezel = markNamedPart(makeMesh(
        'saw_front_bezel',
        makeRecessedPanel(0.46 * S, 0.19 * S, 0.036 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matTrim
    ));
    frontBezel.position.set(0, L.chassisMidY, L.chassisHalfD + 0.012 * S);
    animGroup.add(frontBezel);

    const matBevelScale = makeCanvasDecal('mat_saw_bevel_scale', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2129';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.88, w * 0.40, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('0°   15°   30°   45°', w * 0.5, h * 0.34, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.46, h * 0.46, w * 0.08, h * 0.22);
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('saw_bevel_scale_decal', frontBezel, matBevelScale, [0.22 * S, 0.072 * S], {
        face: '+z', offsetUV: [0, 0.056 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Tubular Steel Roll-Cage Corners & Rails
    const cageX = L.chassisHalfW + 0.028 * S;
    const cageZ = L.chassisHalfD + 0.022 * S;
    const cageBotY = L.standH + 0.016 * S;
    const cageTopY = L.tableBotY - 0.014 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `saw_cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * cageX, cageBotY, sz * cageZ],
                [sx * cageX, cageTopY, sz * cageZ],
                L.rTube, matTrim, { embed: 0.016 * S }
            ));
        }
        animGroup.add(makeStrutBetween(
            `saw_cage_side_bot_${sx > 0 ? 'l' : 'r'}`,
            [sx * cageX, cageBotY, -cageZ],
            [sx * cageX, cageBotY, cageZ],
            L.rTube, matTrim, { embed: 0.016 * S }
        ));
    }
    for (const sz of [-1, 1]) {
        animGroup.add(makeStrutBetween(
            `saw_cage_cross_bot_${sz > 0 ? 'f' : 'b'}`,
            [-cageX, cageBotY, sz * cageZ],
            [cageX, cageBotY, sz * cageZ],
            L.rTube, matTrim, { embed: 0.016 * S }
        ));
    }

    // Safety Paddle Power Switch & Status LED (Front-Left +X, +Z)
    const switchBox = markNamedPart(makeMesh(
        'saw_switch_box',
        makeRoundedBox(0.088 * S, 0.115 * S, 0.044 * S, 0.010 * S, 1, 2.5),
        matTrim
    ));
    switchBox.position.set(0.24 * S, L.chassisMidY + 0.015 * S, L.chassisHalfD + 0.024 * S);
    animGroup.add(switchBox);

    const stopPaddle = markNamedPart(makeMesh(
        'saw_stop_paddle',
        makeRoundedBox(0.068 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.5),
        matDanger
    ));
    stopPaddle.position.set(0.24 * S, L.chassisMidY - 0.006 * S, L.chassisHalfD + 0.052 * S);
    stopPaddle.rotation.x = 0.12;
    animGroup.add(stopPaddle);

    const statusLed = makeMesh('saw_power_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
    statusLed.position.set(0.24 * S, L.chassisMidY + 0.052 * S, L.chassisHalfD + 0.048 * S);
    animGroup.add(statusLed);

    // Front Elevation Handwheel (Concentric Rotary Pivot on Z)
    const handwheelPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.chassisMidY - 0.018 * S, L.chassisHalfD + 0.058 * S], {
        role: 'elevation_handwheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rHandwheel, 0.013 * S, 8, 18);
    handwheelPivot.add(makeMesh('saw_handwheel_rim', wheelRimGeo, matHandwheel));
    wheelRimGeo.dispose();

    const wheelHubGeo = makeBeveledExtrude(makeCogPoints(8, 0.026 * S, 0.020 * S, 0.5), 0.036 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    handwheelPivot.add(makeMesh('saw_handwheel_hub', wheelHubGeo, matBrass));
    wheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rHandwheel * 1.9, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    const sp1 = makeMesh('saw_handwheel_spoke_1', spokeGeo, matHandwheel);
    const sp2 = makeMesh('saw_handwheel_spoke_2', spokeGeo, matHandwheel);
    sp2.rotation.z = Math.PI * 0.5;
    handwheelPivot.add(sp1, sp2);
    spokeGeo.dispose();

    const crankKnob = makeMesh(
        'saw_handwheel_crank',
        makeRoundedBox(0.020 * S, 0.020 * S, 0.042 * S, 0.007 * S, 1, 2.5),
        matPrimary
    );
    crankKnob.position.set(L.rHandwheel * 0.82, 0, 0.024 * S);
    handwheelPivot.add(crankKnob);

    const bevelLock = makeMesh(
        'saw_bevel_lock_lever',
        makeRoundedBox(0.022 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.5),
        matDanger
    );
    bevelLock.position.set(-0.14 * S, L.chassisMidY - 0.015 * S, L.chassisHalfD + 0.040 * S);
    bevelLock.rotation.z = -0.35;
    animGroup.add(bevelLock);

    // ---- 3. Spinning Circular Saw Blade (rotor_pivot on X-axis, radial_x AO) ----
    const bladePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bladeAxleY, 0], {
        role: 'saw_blade', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(bladeTeeth, L.rBlade, L.rBlade * 0.87, 0.44),
        0.007 * S, 0.0018 * S, { axis: 'x', bevelSegments: 1 }
    ));
    bladePivot.add(markNamedPart(makeMesh('saw_circular_blade', bladeGeo, matBlade)));
    bladeGeo.dispose();

    const arborGeo = makeBeveledExtrude(makeCogPoints(6, 0.032 * S, 0.027 * S, 0.5), 0.022 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    bladePivot.add(makeMesh('saw_blade_arbor', arborGeo, matBrass));
    arborGeo.dispose();

    // ---- 4. Optional Safety Blade Guard & Riving Knife (Structure Knob) ----
    if (hasBladeGuard) {
        const rivingPts = [
            [0, L.bladeAxleY - 0.02 * S, -L.rBlade * 0.82],
            [0, L.tableTopY + 0.045 * S, -L.rBlade * 1.12],
            [0, L.tableTopY + 0.118 * S, -L.rBlade * 0.88]
        ];
        const rivingKnife = markNamedPart(makeMesh(
            'saw_riving_knife',
            makeTaperedTube(rivingPts, [0.012 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'rect', aspect: 0.35, normalHint: [1, 0, 0] }),
            matTable
        ));
        animGroup.add(rivingKnife);

        const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, L.tableTopY + 0.098 * S, -L.rBlade * 0.92], {
            role: 'blade_guard_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 0] }
        }));
        const guardHood = markNamedPart(makeMesh(
            'saw_blade_guard_hood',
            makeRoundedBox(0.056 * S, 0.072 * S, 0.285 * S, 0.018 * S, 2, 2.5),
            matGuard, false
        ));
        guardHood.position.set(0, 0.008 * S, 0.138 * S);
        guardPivot.add(guardHood);

        const guardSpine = makeMesh(
            'saw_guard_spine',
            makeRoundedBox(0.020 * S, 0.018 * S, 0.26 * S, 0.005 * S, 1, 2.5),
            matPrimary
        );
        guardSpine.position.set(0, 0.044 * S, 0.132 * S);
        guardPivot.add(guardSpine);

        const pawlGeo = makeRoundedBox(0.008 * S, 0.048 * S, 0.024 * S, 0.003 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const pawl = makeMesh(`saw_kickback_pawl_${sx > 0 ? 'l' : 'r'}`, pawlGeo, matBrass);
            pawl.position.set(sx * 0.022 * S, -0.026 * S, 0.012 * S);
            pawl.rotation.x = 0.42;
            guardPivot.add(pawl);
        }
        pawlGeo.dispose();
    }

    // ---- 5. Rack-and-Pinion Fence Rails, Sliding Rip Fence & Miter Gauge ----
    for (const [tag, zPos] of [['front', L.railZFront], ['rear', L.railZRear]]) {
        const rail = markNamedPart(makeMesh(
            `saw_fence_rail_${tag}`,
            makeRoundedBox(L.tableW + 0.14 * S, 0.032 * S, 0.030 * S, 0.008 * S, 1, 2.5),
            matTable
        ));
        rail.position.set(0, L.tableBotY + 0.014 * S, zPos);
        animGroup.add(rail);

        for (const sx of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `saw_rail_bracket_${tag}_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.tableW * 0.36), L.tableBotY + 0.014 * S, zPos],
                [sx * (L.tableW * 0.36), L.tableBotY + 0.014 * S, (tag === 'front' ? 1 : -1) * (L.tableD * 0.48)],
                0.012 * S, matTrim, { embed: 0.014 * S }
            ));
        }
    }

    const matRuler = makeCanvasDecal('mat_saw_ruler', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1E24';
        for (let i = 0; i <= 24; i++) {
            const x = 16 + (i / 24) * (w - 32);
            const tickH = i % 4 === 0 ? h * 0.56 : h * 0.32;
            ctx2d.fillRect(x, 0, 4, tickH);
        }
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('0   6   12   18   24 IN', w * 0.5, h * 0.86, w * 0.90);
    }, { width: 512, height: 96, transparent: false });
    mountSurfaceDecal('saw_rail_ruler_decal', animGroup.getObjectByName('saw_fence_rail_front'), matRuler, [L.tableW * 0.82, 0.024 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const fencePinionKnob = makeMesh(
        'saw_fence_pinion_knob',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.018 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]], 12),
        matRubber
    );
    fencePinionKnob.rotation.x = Math.PI * 0.5;
    fencePinionKnob.position.set(-L.tableW * 0.42, L.tableBotY + 0.014 * S, L.railZFront + 0.018 * S);
    animGroup.add(fencePinionKnob);

    const fencePivot = markNamedPart(mountPivotAtLocal('fence_pivot', animGroup, [L.fenceX, L.tableTopY, 0], {
        role: 'rip_fence_slide', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [-0.20 * S, 0.20 * S] }
    }));
    const fenceBeam = markNamedPart(makeMesh(
        'saw_rip_fence_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, L.tableD + 0.06 * S, 0.009 * S, 2, 2.55)),
        matTable
    ));
    fenceBeam.position.set(0, 0.038 * S, 0);
    fencePivot.add(fenceBeam);

    const fenceFace = makeMesh(
        'saw_rip_fence_face',
        makeRoundedBox(0.012 * S, 0.058 * S, L.tableD + 0.02 * S, 0.003 * S, 1, 2.5),
        matPrimary
    );
    fenceFace.position.set(0.030 * S, 0.036 * S, 0);
    fencePivot.add(fenceFace);

    for (const [tag, zPos] of [['front', L.railZFront], ['rear', L.railZRear]]) {
        const shoe = makeMesh(
            `saw_fence_shoe_${tag}`,
            makeRoundedBox(0.076 * S, 0.072 * S, 0.054 * S, 0.010 * S, 1, 2.5),
            matTrim
        );
        shoe.position.set(0, 0.006 * S, zPos);
        fencePivot.add(shoe);
    }

    const fenceCamLever = makeMesh(
        'saw_fence_cam_lever',
        makeRoundedBox(0.024 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matDanger
    );
    fenceCamLever.position.set(0, 0.016 * S, L.railZFront + 0.036 * S);
    fenceCamLever.rotation.x = 0.28;
    fencePivot.add(fenceCamLever);

    // Miter Gauge Assembly (Asymmetric Left-Side Focal Accent)
    const miterBar = makeMesh(
        'saw_miter_bar',
        makeRoundedBox(0.020 * S, 0.010 * S, 0.32 * S, 0.003 * S, 1, 2.5),
        matTable
    );
    miterBar.position.set(L.miterX, L.tableTopY + 0.004 * S, 0.12 * S);
    animGroup.add(miterBar);

    const miterHead = markNamedPart(makeMesh(
        'saw_miter_head',
        makeRoundedBox(0.145 * S, 0.034 * S, 0.052 * S, 0.010 * S, 1, 2.5),
        matTrim
    ));
    miterHead.position.set(L.miterX, L.tableTopY + 0.024 * S, 0.22 * S);
    animGroup.add(miterHead);

    const miterHandle = makeMesh(
        'saw_miter_handle',
        makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.035 * S], [0.022 * S, 0.078 * S], [0, 0.084 * S]], 10),
        matRubber
    );
    miterHandle.position.set(L.miterX, L.tableTopY + 0.036 * S, 0.22 * S);
    animGroup.add(miterHandle);

    // ---- 6. Back-3/4 Polish: Rear Motor, Cooling Fins, Dust Exhaust Port & Push Stick ----
    const motorBody = markNamedPart(makeMesh(
        'saw_rear_motor',
        makeLatheProfile([[0, 0], [L.rMotor, 0], [L.rMotor, 0.14 * S], [L.rMotor * 0.86, 0.17 * S], [0, 0.17 * S]], 14),
        matTrim
    ));
    motorBody.rotation.x = -Math.PI * 0.5;
    motorBody.position.set(0.12 * S, L.chassisMidY, -L.chassisHalfD + 0.02 * S);
    animGroup.add(motorBody);

    const finGeo = makeRoundedBox(0.24 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`saw_rear_vent_fin_${i + 1}`, finGeo, matTrim);
        fin.position.set(-0.14 * S, L.chassisMidY + 0.068 * S - i * 0.036 * S, -L.chassisHalfD - 0.010 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const dustPort = markNamedPart(makeMesh(
        'saw_dust_exhaust_port',
        makeLatheProfile([[0.034 * S, 0], [L.rPort + 0.016 * S, 0], [L.rPort + 0.016 * S, 0.022 * S], [L.rPort, 0.022 * S], [L.rPort, 0.115 * S], [0.034 * S, 0.115 * S]], 14),
        matRubber
    ));
    dustPort.rotation.x = -Math.PI * 0.5;
    dustPort.position.set(-0.14 * S, L.chassisMidY - 0.042 * S, -L.chassisHalfD + 0.01 * S);
    animGroup.add(dustPort);

    const sideAuxPort = makeMesh(
        'saw_side_aux_port',
        makeLatheProfile([[0.020 * S, 0], [0.036 * S, 0], [0.036 * S, 0.020 * S], [0.028 * S, 0.020 * S], [0.028 * S, 0.072 * S], [0.020 * S, 0.072 * S]], 12),
        matTrim
    );
    sideAuxPort.rotation.z = -Math.PI * 0.5;
    sideAuxPort.position.set(L.chassisHalfW - 0.01 * S, L.chassisMidY - 0.02 * S, -0.10 * S);
    animGroup.add(sideAuxPort);

    // Side-mounted Push Stick (Asymmetric Jobsite Prop Detail)
    const pushStick = markNamedPart(makeMesh(
        'saw_push_stick',
        makeRoundedBox(0.016 * S, 0.048 * S, 0.34 * S, 0.005 * S, 1, 2.5),
        matPrimary
    ));
    pushStick.position.set(-cageX - 0.016 * S, L.chassisMidY + 0.02 * S, -0.02 * S);
    pushStick.rotation.x = 0.08;
    animGroup.add(pushStick);

    // ---- 7. Folding Scissor Rolling Stand OR Compact Benchtop Rubber Feet ----
    const standColliderNodes = [];
    if (hasRollingStand) {
        const legTopX = cageX - 0.02 * S;
        const legTopZ = cageZ - 0.04 * S;
        const legBotX = L.tableW * 0.44;
        const legBotZ = L.tableD * 0.46;
        const wheelY = L.rWheel;
        const footTopY = 0.044 * S;

        for (const sz of [-1, 1]) {
            const legA = makeStrutBetween(
                `saw_stand_leg_a_${sz > 0 ? 'f' : 'b'}`,
                [-legTopX, cageBotY, sz * legTopZ],
                [legBotX, wheelY, sz * legBotZ],
                L.rTube * 1.05, matTrim, { embed: 0.018 * S }
            );
            const legB = makeStrutBetween(
                `saw_stand_leg_b_${sz > 0 ? 'f' : 'b'}`,
                [legTopX, cageBotY, sz * legTopZ],
                [-legBotX, footTopY, sz * legBotZ],
                L.rTube * 1.05, matTrim, { embed: 0.018 * S }
            );
            animGroup.add(legA, legB);
            standColliderNodes.push(legA, legB);

            const hub = makeMesh(
                `saw_stand_scissor_hub_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.056 * S, 0.056 * S, 0.048 * S, 0.012 * S, 1, 2.5),
                matBrass
            );
            hub.position.set(0, L.standH * 0.54, sz * legBotZ * 0.94);
            animGroup.add(hub);
        }

        const axleBar = makeStrutBetween(
            'saw_stand_wheel_axle',
            [legBotX, wheelY, -legBotZ - 0.045 * S],
            [legBotX, wheelY, legBotZ + 0.045 * S],
            0.015 * S, matTable, { embed: 0.012 * S }
        );
        const footCrossBar = makeStrutBetween(
            'saw_stand_foot_crossbar',
            [-legBotX, footTopY + 0.02 * S, -legBotZ],
            [-legBotX, footTopY + 0.02 * S, legBotZ],
            L.rTube, matTrim, { embed: 0.014 * S }
        );
        animGroup.add(axleBar, footCrossBar);
        standColliderNodes.push(axleBar, footCrossBar);

        // Twin Heavy-Duty Jobsite Wheels on +X Side (Grounded at y = 0)
        const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.024 * S, 0.024 * S, 10, 18);
        const rimGeo = makeLatheProfile([[0, -0.018 * S], [L.rWheel - 0.036 * S, -0.018 * S], [L.rWheel - 0.036 * S, 0.018 * S], [0, 0.018 * S]], 14);
        rimGeo.rotateX(Math.PI * 0.5);
        for (const sz of [-1, 1]) {
            const wZ = sz * (legBotZ + 0.038 * S);
            const tire = markNamedPart(makeMesh(`saw_stand_tire_${sz > 0 ? 'f' : 'b'}`, tireGeo, matRubber));
            tire.position.set(legBotX, wheelY, wZ);
            const rim = makeMesh(`saw_stand_rim_${sz > 0 ? 'f' : 'b'}`, rimGeo, matPrimary);
            rim.position.set(legBotX, wheelY, wZ);
            animGroup.add(tire, rim);
            standColliderNodes.push(tire);
        }
        tireGeo.dispose();
        rimGeo.dispose();

        // Twin Wide Rubber Leveling Feet on -X Side (Grounded at y = 0)
        const padGeo = makeRoundedBox(0.088 * S, 0.046 * S, 0.088 * S, 0.012 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`saw_stand_foot_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(-legBotX, 0.023 * S, sz * legBotZ);
            animGroup.add(pad);
            standColliderNodes.push(pad);
        }
        padGeo.dispose();

        // Pull Handle Loop on -X Side
        const handleLoop = makeMesh(
            'saw_stand_pull_handle',
            makeRoundedBox(0.026 * S, 0.026 * S, L.chassisD * 0.62, 0.008 * S, 1, 2.5),
            matRubber
        );
        handleLoop.position.set(-cageX - 0.085 * S, cageBotY + 0.04 * S, 0);
        animGroup.add(handleLoop);
        for (const sz of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `saw_handle_arm_${sz > 0 ? 'f' : 'b'}`,
                [-cageX, cageBotY + 0.04 * S, sz * L.chassisD * 0.28],
                [-cageX - 0.085 * S, cageBotY + 0.04 * S, sz * L.chassisD * 0.28],
                0.012 * S, matTrim, { embed: 0.014 * S }
            ));
        }
    } else {
        const footGeo = makeRoundedBox(0.072 * S, 0.048 * S, 0.072 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`saw_bench_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * cageX, 0.024 * S, sz * cageZ);
                animGroup.add(foot);
                standColliderNodes.push(foot);
            }
        }
        footGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.14 * S, L.chassisMidY - 0.042 * S, -L.chassisHalfD - 0.105 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chassisHalfW + 0.062 * S, L.chassisMidY - 0.02 * S, -0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('tabletop_center', animGroup, [0, L.tableTopY, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([tableGroup, chassis, frontBezel], { name: 'col_saw_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (standColliderNodes.length > 0) {
        addAutoCollider(standColliderNodes, { name: 'col_saw_stand', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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