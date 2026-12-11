// Asset: gym_cable_machine | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gym_cable_machine',
    name: 'Gym Cable Machine',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cable_trainer', 'weight_stack_slide', 'pullup_station', 'equipment_storage'],
    sceneTags: ['gym', 'fitness', 'cable_machine', 'functional_trainer', 'workout', 'industrial_heavy_hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'titanium_volt', 'slate_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.32, max: 1.84, step: 0.10 },
        hasPullupBar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Functional Trainer', values: { colorway: 'obsidian_crimson', accentColor: '', widthSpan: 1.56, hasPullupBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Trainer', values: { colorway: 'titanium_volt', accentColor: '', widthSpan: 1.32, hasPullupBar: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Active Crossover', values: { colorway: 'slate_cobalt', accentColor: '', widthSpan: 1.84, hasPullupBar: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Telemetry', values: { colorway: 'obsidian_crimson', accentColor: '#FF3B4E', widthSpan: 1.66, hasPullupBar: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Ceiling Studio Rig', values: { colorway: 'titanium_volt', accentColor: '#00E5FF', widthSpan: 1.46, hasPullupBar: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'olympic_squat_rack', 'dumbbell_storage_rack', 'commercial_treadmill'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_volt', 'slate_cobalt'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.32, 1.84, 1.56);
    const hasPullupBar = options.hasPullupBar !== undefined ? Boolean(options.hasPullupBar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPullupBar, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2B3038', shroud: '#3E4552', accent: '#C93B4B', glow: '#FF4757', bottle: '#2F6FD6' },
        titanium_volt: { frame: '#555E6B', shroud: '#363C47', accent: '#C9D62E', glow: '#D8F238', bottle: '#FF7A2F' },
        slate_cobalt: { frame: '#323A46', shroud: '#4C5668', accent: '#2F6FD6', glow: '#00E5FF', bottle: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        W: widthSpan * S,
        H: 2.08 * S,
        D: 1.04 * S,
        towerX: (widthSpan * 0.5 - 0.19) * S,
        frontPostZ: 0.36 * S,
        rearPostZ: -0.34 * S,
        footH: 0.024 * S,
        baseH: 0.072 * S,
        baseRailW: 0.095 * S,
        postW: 0.078 * S,
        postD: 0.078 * S,
        topBeamY: 1.98 * S,
        topBeamH: 0.105 * S,
        topBeamD: 0.115 * S,
        shroudW: 0.29 * S,
        shroudH: 1.66 * S,
        shroudD: 0.34 * S,
        stackZ: -0.14 * S,
        plateW: 0.21 * S,
        plateH: 0.032 * S,
        plateD: 0.115 * S,
        plateGap: 0.006 * S,
        stackBaseY: 0.13 * S,
        stackLiftMax: 0.38 * S,
        carriageRestY: 1.16 * S,
        carriageStroke: 0.48 * S,
        rPulley: 0.056 * S,
        rGuideRod: 0.013 * S,
        rCable: 0.0055 * S,
        rGrip: 0.018 * S,
        rBottle: 0.038 * S,
        smooth: roleProfile.smoothness || 2.55,
        hasPullupBar
    });

    const matFrame = makeMat('mat_gym_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matShroud = makeMat('mat_gym_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_gym_chrome', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_gym_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.74, metalness: 0.28, hdrMetalness: 0.55,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_gym_rubber', 'secondary_trim', {
        color: '#22252A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_gym_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.18
    });
    const matCable = makeMat('mat_gym_cable', 'metal_hardware', {
        color: '#2B2F36', roughness: 0.42, metalness: 0.50
    });
    const matBottle = makeMat('mat_gym_bottle', 'primary_surface', {
        color: pal.bottle, roughness: 0.36, metalness: 0.12
    });
    const matLed = makeMat('mat_gym_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const consoleDecalMat = makeCanvasDecal('decal_gym_console', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO TRAINER 3000', w * 0.5, 68, w - 60);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 74px monospace';
        ctx.fillText('45 KG', w * 0.30, 168, w * 0.42);
        ctx.fillText('12 REP', w * 0.72, 168, w * 0.42);
        ctx.fillStyle = '#7C8798';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('DUAL PULLEY STACK', w * 0.5, 224, w - 60);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i < 5 ? glowHex : '#2E3644';
            ctx.fillRect(48 + i * 52, 244, 40, 20);
        }
    }, {
        width: 512, height: 288, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const placardDecalMat = makeCanvasDecal('decal_gym_placard', (ctx, w, h) => {
        ctx.fillStyle = '#1E232C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CABLE GUIDE', w * 0.5, 58, w - 40);
        ctx.fillStyle = '#A8B3C4';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CHEST FLY · ROW · LAT', w * 0.5, 104, w - 40);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(36, 128, w - 72, 10);
        ctx.fillStyle = '#E0E7F0';
        ctx.font = '20px monospace';
        ctx.fillText('MAX LOAD 100 KG / SIDE', w * 0.5, 178, w - 40);
        ctx.fillText('CHECK PIN BEFORE LIFT', w * 0.5, 214, w - 40);
    }, {
        width: 384, height: 256, transparent: false, roughness: 0.42, metalness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gym_frame) matByName.mat_gym_frame.color.set(p.frame);
        if (matByName.mat_gym_shroud) matByName.mat_gym_shroud.color.set(p.shroud);
        if (matByName.mat_gym_accent) matByName.mat_gym_accent.color.set(p.accent);
        if (matByName.mat_gym_bottle) matByName.mat_gym_bottle.color.set(p.bottle);
        if (matByName.mat_gym_led) {
            matByName.mat_gym_led.color.set(g);
            setDayEmissive(matByName.mat_gym_led, g, 0.25);
            setNightEmissive(matByName.mat_gym_led, g, 1.55);
        }
        if (matByName.decal_gym_console) {
            setDayEmissive(matByName.decal_gym_console, g, 0.18);
            setNightEmissive(matByName.decal_gym_console, g, 0.95);
        }
    });

    const towerGroupL = makeGroup('tower_group_l');
    const towerGroupR = makeGroup('tower_group_r');
    const topArchGroup = makeGroup('top_arch_group');
    animGroup.add(towerGroupL, towerGroupR, topArchGroup);

    const pulleyGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rPulley, -0.015 * S], [L.rPulley, -0.008 * S],
        [L.rPulley * 0.78, 0], [L.rPulley, 0.008 * S], [L.rPulley, 0.015 * S], [0, 0.015 * S]
    ], lodSeg(14, 10));
    const hubBoltGeo = makeLatheProfile([
        [0, -0.020 * S], [0.018 * S, -0.020 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(8, 6));
    const popPinGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.026 * S], [0.022 * S, 0.034 * S],
        [0.022 * S, 0.056 * S], [0.014 * S, 0.064 * S], [0, 0.064 * S]
    ], lodSeg(10, 8));
    const gussetGeo = makeBeveledExtrude([
        [0, 0], [0.18 * S, 0], [0, -0.18 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });

    const footY = L.footH * 0.5;
    const baseRailY = L.footH + L.baseH * 0.5 - 0.006 * S;
    const rearFloorBeam = markNamedPart(makeMesh(
        'gym_rear_floor_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerX * 2 + L.baseRailW * 0.4, L.baseH, 0.088 * S, 0.014 * S, 2, L.smooth)),
        matFrame
    ));
    rearFloorBeam.position.set(0, baseRailY, L.rearPostZ);
    animGroup.add(rearFloorBeam);

    const rearMidCrossbar = makeMesh(
        'gym_rear_storage_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerX * 2 - 0.04 * S, 0.052 * S, 0.052 * S, 0.010 * S, 2, L.smooth)),
        matFrame
    );
    rearMidCrossbar.position.set(0, 0.88 * S, L.rearPostZ);
    animGroup.add(rearMidCrossbar);

    const topCrossbeam = markNamedPart(makeMesh(
        'gym_top_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.06 * S, L.topBeamH, L.topBeamD, 0.016 * S, 2, L.smooth)),
        matFrame
    ));
    topCrossbeam.position.set(0, L.topBeamY, 0.08 * S);
    topArchGroup.add(topCrossbeam);

    const consoleBox = markNamedPart(makeMesh(
        'gym_console_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.25 * S, 0.064 * S, 0.014 * S, 2, L.smooth)),
        matShroud
    ));
    mountOnBounds(consoleBox, topCrossbeam, '+z', 0.012 * S, [0, 0.01 * S, 0], topArchGroup);
    mountSurfaceDecal('gym_console_screen', consoleBox, consoleDecalMat, [0.40 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ledStrip = makeMesh(
        'gym_console_led_strip',
        makeRoundedBox(0.38 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4),
        matLed, false
    );
    mountOnBounds(ledStrip, consoleBox, '+y', 0.004 * S, [0, 0, 0.012 * S], topArchGroup);

    const carriageSlideY = openAmount * 0.34 * S;
    const stackLiftY = openAmount * 0.32 * S;
    const handleOffRefs = {};

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.towerX;
        const hostGroup = sgn > 0 ? towerGroupL : towerGroupR;

        const sideBase = markNamedPart(makeMesh(
            `gym_base_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseH, L.D - 0.06 * S, 0.014 * S, 2, L.smooth)),
            matFrame
        ));
        sideBase.position.set(tx, baseRailY, 0.01 * S);
        hostGroup.add(sideBase);

        for (const fz of [L.frontPostZ + 0.08 * S, L.rearPostZ - 0.08 * S]) {
            const ftag = fz > 0 ? 'f' : 'b';
            const footPad = makeMesh(
                `gym_foot_pad_${tag}_${ftag}`,
                makeRoundedBox(L.baseRailW + 0.036 * S, L.footH, 0.14 * S, 0.008 * S, 1, 2.4),
                matRubber
            );
            footPad.position.set(tx, footY, fz);
            hostGroup.add(footPad);
        }

        const frontPostH = L.topBeamY - L.baseH + 0.04 * S;
        const frontPost = markNamedPart(makeMesh(
            `gym_front_column_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, frontPostH, L.postD, 0.012 * S, 2, L.smooth)),
            matFrame
        ));
        frontPost.position.set(tx, L.baseH + frontPostH * 0.5 - 0.01 * S, L.frontPostZ);
        hostGroup.add(frontPost);

        const chromeTrack = makeMesh(
            `gym_chrome_track_${tag}`,
            makeRoundedBox(0.028 * S, frontPostH - 0.14 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matChrome
        );
        chromeTrack.position.set(tx, L.baseH + frontPostH * 0.5, L.frontPostZ + L.postD * 0.5 + 0.003 * S);
        hostGroup.add(chromeTrack);

        const rearPost = markNamedPart(makeMesh(
            `gym_rear_column_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, frontPostH, L.postD, 0.012 * S, 2, L.smooth)),
            matFrame
        ));
        rearPost.position.set(tx, L.baseH + frontPostH * 0.5 - 0.01 * S, L.rearPostZ);
        hostGroup.add(rearPost);

        const topSideBeam = makeMesh(
            `gym_top_side_beam_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.topBeamH, L.frontPostZ - L.rearPostZ + 0.16 * S, 0.014 * S, 2, L.smooth)),
            matFrame
        );
        topSideBeam.position.set(tx, L.topBeamY, (L.frontPostZ + L.rearPostZ) * 0.5);
        hostGroup.add(topSideBeam);

        const gusset = makeMesh(`gym_corner_gusset_${tag}`, gussetGeo, matAccent);
        gusset.position.set(tx - sgn * 0.042 * S, L.topBeamY - L.topBeamH * 0.5 + 0.012 * S, 0.08 * S);
        if (sgn > 0) gusset.rotation.y = Math.PI;
        hostGroup.add(gusset);

        const shroudY = L.baseH + L.shroudH * 0.5 + 0.02 * S;
        const outerShroud = markNamedPart(makeMesh(
            `gym_outer_shroud_${tag}`,
            makeRecessedPanel(0.036 * S, L.shroudH, L.shroudD, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matShroud
        ));
        outerShroud.position.set(tx + sgn * (L.shroudW * 0.5 - 0.012 * S), shroudY, L.stackZ);
        hostGroup.add(outerShroud);

        const rearShroud = makeMesh(
            `gym_rear_shroud_${tag}`,
            makeRecessedPanel(L.shroudW, L.shroudH, 0.034 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
            matShroud
        );
        rearShroud.position.set(tx, shroudY, L.stackZ - L.shroudD * 0.5 + 0.012 * S);
        hostGroup.add(rearShroud);

        if (sgn > 0) {
            mountSurfaceDecal('gym_rear_placard', rearShroud, placardDecalMat, [0.22 * S, 0.16 * S], {
                face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.24 * S], conformToSurface: 'auto'
            });
        }

        const innerGuard = makeMesh(
            `gym_inner_guard_${tag}`,
            makeRoundedBox(0.018 * S, L.shroudH * 0.45, L.shroudD * 0.85, 0.006 * S, 1, 2.4),
            matShroud
        );
        innerGuard.position.set(tx - sgn * (L.shroudW * 0.5 - 0.016 * S), L.baseH + L.shroudH * 0.24, L.stackZ);
        hostGroup.add(innerGuard);

        for (const rOff of [-0.068 * S, 0.068 * S]) {
            const rTag = rOff > 0 ? 'a' : 'b';
            makeStrutBetween(
                `gym_guide_rod_${tag}_${rTag}`,
                [tx + rOff, L.baseH, L.stackZ],
                [tx + rOff, L.topBeamY - 0.04 * S, L.stackZ],
                L.rGuideRod, matChrome, { parent: hostGroup, embed: 0.015 * S, radialSeg: lodSeg(8, 6) }
            );
        }

        const fixedPlates = 5;
        const movingPlates = 7;
        const stepY = L.plateH + L.plateGap;
        for (let i = 0; i < fixedPlates; i++) {
            const plate = makeMesh(
                `gym_plate_base_${tag}_${i}`,
                makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.006 * S, 1, 2.4),
                matIron
            );
            plate.position.set(tx, L.stackBaseY + i * stepY, L.stackZ);
            hostGroup.add(plate);
        }

        const movingStartY = L.stackBaseY + fixedPlates * stepY;
        const stackPivot = markNamedPart(mountPivotAtLocal(`weight_stack_${tag}_pivot`, hostGroup, [tx, movingStartY, L.stackZ], {
            role: 'weight_stack_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, L.stackLiftMax] }, defaultOpenRatio: openAmount
        }));
        const stackOff = makeOffsetGroup(stackPivot, `weight_stack_${tag}_offset`, { pos: [0, stackLiftY, 0] });

        for (let i = 0; i < movingPlates; i++) {
            const plate = makeMesh(
                `gym_plate_lift_${tag}_${i}`,
                makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.006 * S, 1, 2.4),
                i === movingPlates - 1 ? matShroud : matIron
            );
            plate.position.set(0, i * stepY, 0);
            stackOff.add(plate);
        }
        const selectorPin = makeMesh(`gym_selector_pin_${tag}`, popPinGeo, matAccent);
        selectorPin.rotation.x = Math.PI * 0.5;
        selectorPin.position.set(0, 2 * stepY, L.plateD * 0.5 - 0.004 * S);
        stackOff.add(selectorPin);

        const stackStemTopLocalY = movingPlates * stepY + 0.04 * S;
        const stackStem = makeMesh(`gym_stack_stem_${tag}`, makeRoundedBox(0.036 * S, 0.07 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChrome);
        stackStem.position.set(0, movingPlates * stepY + 0.01 * S, 0);
        stackOff.add(stackStem);

        const crownPulleyFront = makeMesh(`gym_crown_pulley_f_${tag}`, pulleyGeo, matRubber);
        crownPulleyFront.rotation.z = Math.PI * 0.5;
        crownPulleyFront.position.set(tx, L.topBeamY - 0.06 * S, L.frontPostZ - 0.06 * S);
        const crownBoltFront = makeMesh(`gym_crown_bolt_f_${tag}`, hubBoltGeo, matChrome);
        crownBoltFront.rotation.z = Math.PI * 0.5;
        crownBoltFront.position.copy(crownPulleyFront.position);

        const crownPulleyRear = makeMesh(`gym_crown_pulley_r_${tag}`, pulleyGeo, matRubber);
        crownPulleyRear.rotation.z = Math.PI * 0.5;
        crownPulleyRear.position.set(tx, L.topBeamY - 0.06 * S, L.stackZ);
        const crownBoltRear = makeMesh(`gym_crown_bolt_r_${tag}`, hubBoltGeo, matChrome);
        crownBoltRear.rotation.z = Math.PI * 0.5;
        crownBoltRear.position.copy(crownPulleyRear.position);
        hostGroup.add(crownPulleyFront, crownBoltFront, crownPulleyRear, crownBoltRear);

        const carriagePivot = markNamedPart(mountPivotAtLocal(`pulley_carriage_${tag}_pivot`, hostGroup, [tx, L.carriageRestY, L.frontPostZ], {
            role: 'pulley_carriage_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-L.carriageStroke, L.carriageStroke] }, defaultOpenRatio: openAmount
        }));
        const carriageOff = makeOffsetGroup(carriagePivot, `pulley_carriage_${tag}_offset`, { pos: [0, carriageSlideY, 0] });

        const sleeve = markNamedPart(makeMesh(
            `gym_carriage_sleeve_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.16 * S, L.postD + 0.036 * S, 0.012 * S, 2, L.smooth)),
            matShroud
        ));
        const pinKnob = makeMesh(`gym_carriage_pin_${tag}`, popPinGeo, matAccent);
        pinKnob.rotation.z = -sgn * Math.PI * 0.5;
        pinKnob.position.set(sgn * (L.postW * 0.5 + 0.012 * S), 0.02 * S, 0);
        const forkHousing = makeMesh(
            `gym_pulley_fork_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.12 * S, 0.11 * S, 0.010 * S, 2, L.smooth)),
            matAccent
        );
        forkHousing.position.set(0, 0, L.postD * 0.5 + 0.055 * S);
        const carriagePulley = makeMesh(`gym_carriage_pulley_${tag}`, pulleyGeo, matRubber);
        carriagePulley.rotation.z = Math.PI * 0.5;
        carriagePulley.position.set(0, 0, L.postD * 0.5 + 0.095 * S);
        const carriageBolt = makeMesh(`gym_carriage_bolt_${tag}`, hubBoltGeo, matChrome);
        carriageBolt.rotation.z = Math.PI * 0.5;
        carriageBolt.position.copy(carriagePulley.position);
        carriageOff.add(sleeve, pinKnob, forkHousing, carriagePulley, carriageBolt);

        const handlePivot = markNamedPart(mountPivotAtLocal(`handle_${tag}_pivot`, carriageOff, [0, -0.02 * S, L.postD * 0.5 + 0.165 * S], {
            role: 'cable_handle_swing', kind: 'rigid_pivot', axes: ['x', 'y'],
            limitsDeg: { x: [-65, 35], y: [-45, 45] }
        }));
        const handleOff = makeOffsetGroup(handlePivot, `handle_${tag}_offset`, { rot: [-0.22 - openAmount * 0.45, -sgn * 0.18, 0] });
        handleOffRefs[tag] = handleOff;

        const stopperBall = makeMesh(`gym_cable_stopper_${tag}`, new THREE.SphereGeometry(0.024 * S, 8, 6), matRubber);
        const carabiner = makeMesh(`gym_carabiner_${tag}`, makeRoundedBox(0.020 * S, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.4), matChrome);
        carabiner.position.set(0, -0.036 * S, 0);
        makeStrutBetween(`gym_handle_strap_${tag}_a`, [0, -0.054 * S, 0], [-0.058 * S, -0.145 * S, 0], 0.007 * S, matAccent, { parent: handleOff, embed: 0.008 * S });
        makeStrutBetween(`gym_handle_strap_${tag}_b`, [0, -0.054 * S, 0], [0.058 * S, -0.145 * S, 0], 0.007 * S, matAccent, { parent: handleOff, embed: 0.008 * S });
        const gripCyl = makeMesh(`gym_handle_grip_${tag}`, makeRoundedBox(0.135 * S, L.rGrip * 2, L.rGrip * 2, L.rGrip * 0.85, 2, 2.3), matRubber);
        gripCyl.position.set(0, -0.15 * S, 0);
        handleOff.add(stopperBall, carabiner, gripCyl);

        const stackTopWorldY = movingStartY + stackLiftY + stackStemTopLocalY;
        const carriageWorldY = L.carriageRestY + carriageSlideY;
        const cableGeo = makeTaperedTube([
            [tx, stackTopWorldY, L.stackZ],
            [tx, L.topBeamY - 0.02 * S, L.stackZ],
            [tx, L.topBeamY - 0.02 * S, L.frontPostZ - 0.06 * S],
            [tx, carriageWorldY + 0.03 * S, L.frontPostZ - 0.045 * S],
            [tx, carriageWorldY, L.frontPostZ + L.postD * 0.5 + 0.145 * S]
        ], L.rCable, lodSeg(18, 12), lodSeg(6, 5));
        const cableMesh = makeMesh(`gym_cable_line_${tag}`, cableGeo, matCable, false);
        hostGroup.add(cableMesh);
    }

    if (L.hasPullupBar) {
        const archBaseY = L.topBeamY + L.topBeamH * 0.5 - 0.012 * S;
        const archPeakY = L.topBeamY + 0.21 * S;
        const barPts = [
            [-L.towerX * 0.72, archBaseY, 0.14 * S],
            [-L.towerX * 0.52, archPeakY, 0.28 * S],
            [0, archPeakY + 0.02 * S, 0.30 * S],
            [L.towerX * 0.52, archPeakY, 0.28 * S],
            [L.towerX * 0.72, archBaseY, 0.14 * S]
        ];
        const pullupBar = markNamedPart(makeMesh('gym_pullup_arch_bar', makeTaperedTube(barPts, 0.019 * S, lodSeg(20, 14), lodSeg(8, 6)), matFrame));
        topArchGroup.add(pullupBar);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`gym_pullup_brace_${tag}`, [sgn * L.towerX * 0.42, archBaseY, 0.08 * S], [sgn * L.towerX * 0.42, archPeakY - 0.01 * S, 0.28 * S], 0.016 * S, matFrame, { parent: topArchGroup, embed: 0.014 * S });
            const wideGrip = makeMesh(`gym_pullup_grip_wide_${tag}`, makeRoundedBox(0.16 * S, 0.042 * S, 0.042 * S, 0.018 * S, 2, 2.3), matRubber);
            wideGrip.position.set(sgn * L.towerX * 0.46, archPeakY, 0.28 * S);
            wideGrip.rotation.y = -sgn * 0.22;
            const closeGrip = makeMesh(`gym_pullup_grip_close_${tag}`, makeRoundedBox(0.040 * S, 0.040 * S, 0.15 * S, 0.016 * S, 2, 2.3), matRubber);
            closeGrip.position.set(sgn * 0.16 * S, archPeakY + 0.01 * S, 0.36 * S);
            topArchGroup.add(wideGrip, closeGrip);
        }
        const trxHook = makeMesh('gym_suspension_ring', makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.012 * S, 2, 2.4), matChrome);
        trxHook.position.set(0, archPeakY - 0.02 * S, 0.30 * S);
        topArchGroup.add(trxHook);
    }

    for (const pegX of [-0.36 * S, -0.12 * S, 0.12 * S, 0.36 * S]) {
        makeStrutBetween(
            `gym_rear_peg_${pegX > 0 ? 'l' : 'r'}_${Math.round(Math.abs(pegX) * 100)}`,
            [pegX, 0.88 * S, L.rearPostZ - 0.01 * S],
            [pegX, 0.92 * S, L.rearPostZ - 0.11 * S],
            0.012 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
        );
    }
    const latBarPts = [
        [-0.44 * S, 0.86 * S, L.rearPostZ - 0.085 * S],
        [-0.24 * S, 0.91 * S, L.rearPostZ - 0.085 * S],
        [0.24 * S, 0.91 * S, L.rearPostZ - 0.085 * S],
        [0.44 * S, 0.86 * S, L.rearPostZ - 0.085 * S]
    ];
    const storedLatBar = makeMesh('gym_stored_lat_bar', makeTaperedTube(latBarPts, 0.014 * S, lodSeg(14, 10), lodSeg(7, 5)), matChrome);
    animGroup.add(storedLatBar);

    const holderX = -L.towerX - L.shroudW * 0.5 - 0.035 * S;
    const bottleBracket = makeMesh('gym_bottle_holder', makeRecessedPanel(0.095 * S, 0.13 * S, 0.095 * S, 0.012 * S, 0.11 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
    bottleBracket.position.set(holderX, 1.06 * S, L.frontPostZ - 0.14 * S);
    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle, 0.17 * S], [L.rBottle * 0.65, 0.20 * S],
        [L.rBottle * 0.65, 0.235 * S], [0, 0.235 * S]
    ], lodSeg(10, 8));
    const bottleMesh = makeMesh('gym_water_bottle', bottleGeo, matBottle);
    bottleMesh.position.set(holderX, 1.015 * S, L.frontPostZ - 0.14 * S);
    const bottleCap = makeMesh('gym_water_bottle_cap', makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.012 * S, 1, 2.4), matRubber);
    bottleCap.position.set(holderX, 1.245 * S, L.frontPostZ - 0.14 * S);
    towerGroupR.add(bottleBracket, bottleMesh, bottleCap);

    pulleyGeo.dispose();
    hubBoltGeo.dispose();
    popPinGeo.dispose();
    gussetGeo.dispose();
    bottleGeo.dispose();

    addSocket('seat_point', animGroup, [0, 0.45 * S, 0.18 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('slot_1', handleOffRefs.l, [0, -0.15 * S, 0], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    addSocket('slot_2', handleOffRefs.r, [0, -0.15 * S, 0], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    addSocket('top_stack', topArchGroup, [0, L.topBeamY + L.topBeamH * 0.5, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(towerGroupL, { name: 'col_gym_tower_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(towerGroupR, { name: 'col_gym_tower_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(topArchGroup, { name: 'col_gym_top_arch', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}