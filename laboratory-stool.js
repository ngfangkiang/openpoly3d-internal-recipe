// Asset: laboratory_stool | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic 5-star rolling laboratory stool with pneumatic lift, 360-deg swivel, footring & lumbar backrest.
// Rig: hinge_mechanism (seat_lift_pivot [prismatic Y] -> seat_swivel_pivot [Y] -> lever_pivot [Z] / backrest_pivot [X])

export const meta = {
    id: 'laboratory_stool',
    name: 'Laboratory Stool',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'pneumatic_lift', 'swivel_seat', 'lab_furniture'],
    sceneTags: ['stool', 'laboratory', 'clinic', 'medical', 'furniture', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'lab_obsidian', 'sterile_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasFootring: { type: 'boolean', group: 'structure', default: true },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Stool', values: { colorway: 'clinical_teal', accentColor: '', hasBackrest: true, hasFootring: true, liftAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Low Stool', values: { colorway: 'lab_obsidian', accentColor: '', hasBackrest: false, hasFootring: false, liftAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Elevated Bench Stool', values: { colorway: 'sterile_cobalt', accentColor: '', hasBackrest: true, hasFootring: true, liftAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Lab', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', hasBackrest: true, hasFootring: false, liftAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Draftsman Ring Stool', values: { colorway: 'lab_obsidian', accentColor: '#FF9E2C', hasBackrest: false, hasFootring: true, liftAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_instrument_cart', 'laboratory_workbench', 'clinical_examination_lamp', 'biohazard_storage_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'lab_obsidian', 'sterile_cobalt'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasFootring = options.hasFootring !== undefined ? Boolean(options.hasFootring) : true;
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, hasBackrest, hasFootring, liftAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { cushion: '#2B8C8A', shell: '#EBF0F4', chrome: '#C6D2DC', darkMetal: '#38414C', rubber: '#262B32', glow: '#00E5FF' },
        lab_obsidian: { cushion: '#323842', shell: '#DCE2E8', chrome: '#BDC8D4', darkMetal: '#272D36', rubber: '#1F2329', glow: '#FF9E2C' },
        sterile_cobalt: { cushion: '#2F6FD6', shell: '#F0F4F8', chrome: '#CAD6E2', darkMetal: '#3B4554', rubber: '#282E36', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.255 * S,
        rCasterWheel: 0.026 * S,
        casterHubY: 0.026 * S,
        legTipY: 0.068 * S,
        hubBotY: 0.082 * S,
        hubTopY: 0.142 * S,
        colTopY: 0.320 * S,
        rColOuter: 0.028 * S,
        rColInner: 0.017 * S,
        ringY: 0.195 * S,
        rRing: 0.192 * S,
        rRingTube: 0.011 * S,
        seatBaseY: 0.365 * S,
        seatTopY: 0.440 * S,
        seatThick: 0.075 * S,
        rSeat: 0.185 * S,
        liftStroke: 0.055 * S,
        mechW: 0.155 * S,
        mechH: 0.044 * S,
        mechD: 0.175 * S,
        backPadW: 0.295 * S,
        backPadH: 0.165 * S,
        backPadD: 0.052 * S,
        backY: 0.235 * S,
        backZ: -0.205 * S
    });

    const matCushion = makeMat('mat_stool_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matShell = makeMat('mat_stool_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_stool_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_stool_spec_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E252D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9FB0C2';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(18, 20, w - 36, 12);
        ctx.fillStyle = '#EEF4F9';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('LAB-ISO 14644', 22, 72, w - 44);
        ctx.fillStyle = '#A8B8C8';
        ctx.font = '20px monospace';
        ctx.fillText('MAX LOAD 135KG', 22, 108, w - 44);
        ctx.fillText('ESD SAFE · CLASS 5', 22, 138, w - 44);
    }, { width: 256, height: 160, roughness: 0.35, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_shell) matByName.mat_stool_shell.color.set(p.shell);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_dark_metal) matByName.mat_stool_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_led) {
            matByName.mat_stool_led.color.set(g);
            setDayEmissive(matByName.mat_stool_led, g, 0.22);
            setNightEmissive(matByName.mat_stool_led, g, 1.55);
        }
    });

    const segRadial = lodSeg(16, 10);
    const smoothVal = roleProfile ? roleProfile.smoothness : 2.5;

    // ---- 1. Central 5-Star Base Hub & Outer Pneumatic Column ----
    const hubGeo = makeLatheProfile([
        [0, L.hubBotY],
        [0.036 * S, L.hubBotY],
        [0.046 * S, L.hubBotY + 0.012 * S],
        [0.048 * S, L.hubTopY - 0.014 * S],
        [0.038 * S, L.hubTopY],
        [0, L.hubTopY]
    ], segRadial);
    const baseHub = markNamedPart(makeMesh('stool_base_hub', hubGeo, matChrome));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const outerColGeo = makeLatheProfile([
        [0, L.hubBotY + 0.008 * S],
        [L.rColOuter, L.hubBotY + 0.008 * S],
        [L.rColOuter, L.colTopY - 0.018 * S],
        [L.rColOuter + 0.006 * S, L.colTopY - 0.014 * S],
        [L.rColOuter + 0.006 * S, L.colTopY],
        [L.rColInner + 0.002 * S, L.colTopY],
        [0, L.colTopY]
    ], segRadial);
    const outerCol = markNamedPart(makeMesh('stool_pneumatic_sleeve', outerColGeo, matDarkMetal));
    animGroup.add(outerCol);
    outerColGeo.dispose();

    const dustBootGeo = makeLatheProfile([
        [0, L.hubTopY - 0.004 * S],
        [0.039 * S, L.hubTopY - 0.004 * S],
        [0.034 * S, L.hubTopY + 0.022 * S],
        [L.rColOuter + 0.003 * S, L.hubTopY + 0.028 * S],
        [0, L.hubTopY + 0.028 * S]
    ], segRadial);
    const dustBoot = makeMesh('stool_hub_collar', dustBootGeo, matRubber);
    animGroup.add(dustBoot);
    dustBootGeo.dispose();

    // ---- 2. Five-Star Radial Legs & Twin-Wheel Clinical Casters ----
    const wheelGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rCasterWheel * 0.85, -0.024 * S],
        [L.rCasterWheel, -0.020 * S],
        [L.rCasterWheel, -0.005 * S],
        [L.rCasterWheel * 0.52, -0.005 * S],
        [L.rCasterWheel * 0.52, 0.005 * S],
        [L.rCasterWheel, 0.005 * S],
        [L.rCasterWheel, 0.020 * S],
        [L.rCasterWheel * 0.85, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(14, 10));
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.010 * S, 0],
        [0.012 * S, 0.036 * S],
        [0.016 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 10);
    const bossGeo = makeLatheProfile([
        [0, 0],
        [0.019 * S, 0],
        [0.022 * S, 0.028 * S],
        [0.018 * S, 0.034 * S],
        [0, 0.034 * S]
    ], 10);
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.062 * S, 0.011 * S, 2, smoothVal));

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const legPts = [
            [cosA * 0.034 * S, L.hubBotY + 0.032 * S, sinA * 0.034 * S],
            [cosA * (L.rBase * 0.45), L.hubBotY + 0.026 * S, sinA * (L.rBase * 0.45)],
            [cosA * (L.rBase * 0.82), L.legTipY + 0.016 * S, sinA * (L.rBase * 0.82)],
            [cosA * L.rBase, L.legTipY, sinA * L.rBase]
        ];
        const legGeo = makeTaperedTube(legPts, [0.021 * S, 0.019 * S, 0.016 * S, 0.015 * S], lodSeg(10, 6), 8, {
            profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0]
        });
        const legMesh = markNamedPart(makeMesh(`stool_star_leg_${i + 1}`, legGeo, matChrome));
        animGroup.add(legMesh);

        const tipX = cosA * L.rBase;
        const tipZ = sinA * L.rBase;
        const boss = makeMesh(`stool_caster_boss_${i + 1}`, bossGeo, matChrome);
        boss.position.set(tipX, L.legTipY - 0.014 * S, tipZ);
        animGroup.add(boss);

        const stem = makeMesh(`stool_caster_stem_${i + 1}`, stemGeo, matDarkMetal);
        stem.position.set(tipX, L.casterHubY + 0.008 * S, tipZ);
        animGroup.add(stem);

        const trailAng = ang + 0.28;
        const wheelX = tipX + Math.cos(trailAng) * 0.012 * S;
        const wheelZ = tipZ + Math.sin(trailAng) * 0.012 * S;
        const hood = makeMesh(`stool_caster_hood_${i + 1}`, hoodGeo, matShell);
        hood.position.set(wheelX, L.casterHubY + 0.018 * S, wheelZ);
        hood.rotation.y = -trailAng + Math.PI * 0.5;
        animGroup.add(hood);

        const wheel = makeMesh(`stool_caster_wheel_${i + 1}`, wheelGeo, matRubber);
        wheel.position.set(wheelX, L.casterHubY, wheelZ);
        wheel.rotation.order = 'YXZ';
        wheel.rotation.y = -trailAng + Math.PI * 0.5;
        wheel.rotation.z = Math.PI * 0.5;
        animGroup.add(wheel);
    }
    wheelGeo.dispose();
    stemGeo.dispose();
    bossGeo.dispose();
    hoodGeo.dispose();

    // ---- 3. Adjustable Chrome Footrest Ring (Structure Toggle) ----
    if (hasFootring) {
        const ringHubGeo = makeLatheProfile([
            [0, L.ringY - 0.018 * S],
            [L.rColOuter + 0.013 * S, L.ringY - 0.018 * S],
            [L.rColOuter + 0.016 * S, L.ringY - 0.010 * S],
            [L.rColOuter + 0.016 * S, L.ringY + 0.010 * S],
            [L.rColOuter + 0.013 * S, L.ringY + 0.018 * S],
            [0, L.ringY + 0.018 * S]
        ], segRadial);
        const ringHub = markNamedPart(makeMesh('stool_footring_clamp', ringHubGeo, matDarkMetal));
        animGroup.add(ringHub);
        ringHubGeo.dispose();

        const ringKnobGeo = makeLatheProfile([
            [0, 0],
            [0.008 * S, 0],
            [0.008 * S, 0.018 * S],
            [0.018 * S, 0.022 * S],
            [0.018 * S, 0.036 * S],
            [0.014 * S, 0.040 * S],
            [0, 0.040 * S]
        ], 10);
        const ringKnob = makeMesh('stool_footring_lock_knob', ringKnobGeo, matRubber);
        ringKnob.position.set(0, L.ringY, -(L.rColOuter + 0.010 * S));
        ringKnob.rotation.x = -Math.PI * 0.5;
        animGroup.add(ringKnob);
        ringKnobGeo.dispose();

        const ringPts = [];
        const ringSamples = lodSeg(24, 16);
        for (let k = 0; k < ringSamples; k++) {
            const a = (k / ringSamples) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, L.ringY, Math.sin(a) * L.rRing]);
        }
        const footRingGeo = makeTaperedTube(ringPts, L.rRingTube, ringSamples, 10, { closed: true });
        const footRing = markNamedPart(makeMesh('stool_footring_hoop', footRingGeo, matChrome));
        animGroup.add(footRing);

        for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5 + Math.PI / 5;
            makeStrutBetween(
                `stool_footring_spoke_${i + 1}`,
                [Math.cos(a) * (L.rColOuter + 0.010 * S), L.ringY, Math.sin(a) * (L.rColOuter + 0.010 * S)],
                [Math.cos(a) * L.rRing, L.ringY, Math.sin(a) * L.rRing],
                0.0075 * S,
                matChrome,
                { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
            );
        }
    }

    // ---- 4. Pneumatic Lift Pivot -> Swivel Pivot Hierarchy (Zeroed Rest Pose) ----
    const seatLiftPivot = markNamedPart(mountPivotAtLocal('seat_lift_pivot', animGroup, [0, L.seatBaseY, 0], {
        role: 'pneumatic_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: liftAmount
    }));
    const seatLiftOff = makeOffsetGroup(seatLiftPivot, 'seat_lift_offset', { pos: [0, liftAmount * L.liftStroke, 0] });

    const pistonLen = (L.seatBaseY - L.colTopY) + L.liftStroke + 0.055 * S;
    const pistonGeo = makeLatheProfile([
        [0, -pistonLen],
        [L.rColInner, -pistonLen],
        [L.rColInner, 0.008 * S],
        [0, 0.008 * S]
    ], segRadial);
    const pistonMesh = markNamedPart(makeMesh('stool_pneumatic_piston', pistonGeo, matChrome));
    seatLiftOff.add(pistonMesh);
    pistonGeo.dispose();

    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', seatLiftOff, [0, 0, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    // ---- 5. Under-Seat Mechanism, LED Ring, Rear Spec Badge & Pneumatic Lever ----
    const mechBody = markNamedPart(makeMesh(
        'stool_underseat_mechanism',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mechW, L.mechH, L.mechD, 0.010 * S, 2, smoothVal)),
        matDarkMetal
    ));
    mechBody.position.set(0, -L.mechH * 0.38, -0.008 * S);
    seatSwivelPivot.add(mechBody);

    mountSurfaceDecal('stool_spec_label_decal', mechBody, matSpecDecal, [0.095 * S, 0.028 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ledRingGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rColInner + 0.011 * S, -0.028 * S],
        [L.rColInner + 0.013 * S, -0.022 * S],
        [L.rColInner + 0.011 * S, -0.016 * S],
        [0, -0.016 * S]
    ], segRadial);
    const ledRing = makeMesh('stool_status_led_ring', ledRingGeo, matGlow, false);
    seatSwivelPivot.add(ledRing);
    ledRingGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatSwivelPivot, [-L.mechW * 0.44, -0.016 * S, 0.015 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-18, 0] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0.08] });
    makeStrutBetween('stool_lever_rod', [0.010 * S, 0, 0], [-0.108 * S, -0.010 * S, 0.012 * S], 0.0055 * S, matChrome, {
        parent: leverOff, embed: 0.008 * S, radialSeg: 8
    });
    const leverPaddle = markNamedPart(makeMesh(
        'stool_lever_paddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, smoothVal)),
        matRubber
    ));
    leverPaddle.position.set(-0.125 * S, -0.012 * S, 0.014 * S);
    leverOff.add(leverPaddle);

    // ---- 6. Contoured Antimicrobial Seat Cushion & Polymer Rim ----
    const panGeo = makeLatheProfile([
        [0, 0],
        [L.rSeat * 0.88, 0],
        [L.rSeat * 0.99, 0.012 * S],
        [L.rSeat * 1.01, 0.024 * S],
        [L.rSeat * 0.97, 0.028 * S],
        [0, 0.028 * S]
    ], lodSeg(24, 14));
    const seatPan = markNamedPart(makeMesh('stool_seat_shell', panGeo, matShell));
    seatSwivelPivot.add(seatPan);
    panGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, 0.022 * S],
        [L.rSeat * 0.95, 0.022 * S],
        [L.rSeat * 1.00, 0.034 * S],
        [L.rSeat * 1.00, 0.054 * S],
        [L.rSeat * 0.94, 0.070 * S],
        [L.rSeat * 0.72, L.seatThick],
        [L.rSeat * 0.35, L.seatThick - 0.004 * S],
        [0, L.seatThick - 0.005 * S]
    ], lodSeg(24, 14));
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matCushion));
    seatSwivelPivot.add(seatCushion);
    cushionGeo.dispose();

    const pipingPts = [];
    const pipeSamples = lodSeg(24, 16);
    for (let k = 0; k < pipeSamples; k++) {
        const a = (k / pipeSamples) * Math.PI * 2;
        pipingPts.push([Math.cos(a) * (L.rSeat * 0.995), 0.026 * S, Math.sin(a) * (L.rSeat * 0.995)]);
    }
    const pipingGeo = makeTaperedTube(pipingPts, 0.0045 * S, pipeSamples, 6, { closed: true });
    const seatPiping = makeMesh('stool_seat_bumper_piping', pipingGeo, matRubber);
    seatSwivelPivot.add(seatPiping);

    // ---- 7. Articulated Lumbar Backrest (Structure Toggle) ----
    if (hasBackrest) {
        const jBarPts = [
            [0, -0.016 * S, -L.mechD * 0.42],
            [0, -0.012 * S, L.backZ + 0.024 * S],
            [0, 0.055 * S, L.backZ - 0.012 * S],
            [0, L.backY - 0.015 * S, L.backZ - 0.014 * S]
        ];
        const jBarGeo = makeTaperedTube(jBarPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S], lodSeg(14, 8), 8, {
            profile: 'rect', aspect: 0.48, normalHint: [0, 0, -1]
        });
        const jBarMesh = markNamedPart(makeMesh('stool_backrest_jbar', jBarGeo, matChrome));
        seatSwivelPivot.add(jBarMesh);

        const rearLockKnobGeo = makeLatheProfile([
            [0, 0],
            [0.008 * S, 0],
            [0.008 * S, 0.014 * S],
            [0.020 * S, 0.018 * S],
            [0.020 * S, 0.032 * S],
            [0.015 * S, 0.036 * S],
            [0, 0.036 * S]
        ], 10);
        const rearLockKnob = makeMesh('stool_backrest_height_knob', rearLockKnobGeo, matRubber);
        rearLockKnob.position.set(0, -0.016 * S, -L.mechD * 0.48);
        rearLockKnob.rotation.x = -Math.PI * 0.5;
        seatSwivelPivot.add(rearLockKnob);
        rearLockKnobGeo.dispose();

        const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', seatSwivelPivot, [0, L.backY, L.backZ - 0.012 * S], {
            role: 'lumbar_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-12, 8] }
        }));

        const knuckle = makeMesh(
            'stool_backrest_knuckle',
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.038 * S, 0.008 * S, 2, smoothVal)),
            matDarkMetal
        );
        knuckle.position.set(0, 0, -0.004 * S);
        backrestPivot.add(knuckle);

        const backShell = markNamedPart(makeMesh(
            'stool_backrest_shell',
            makeRecessedPanel(L.backPadW, L.backPadH, 0.026 * S, 0.024 * S, 0.011 * S, 0.008 * S, { upAxis: '-z' }),
            matShell
        ));
        backShell.position.set(0, 0.008 * S, 0.012 * S);
        backrestPivot.add(backShell);

        mountSurfaceDecal('stool_backrest_badge', backShell, matSpecDecal, [0.088 * S, 0.028 * S], {
            face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.011 * S, offsetUV: [0, -0.022 * S]
        });

        const backCushion = markNamedPart(makeMesh(
            'stool_backrest_cushion',
            makeRoundedBox(L.backPadW - 0.014 * S, L.backPadH - 0.014 * S, L.backPadD * 0.72, 0.018 * S, 3, 2.2),
            matCushion
        ));
        backCushion.position.set(0, 0.008 * S, 0.036 * S);
        backrestPivot.add(backCushion);

        for (const sgn of [-1, 1]) {
            const bolster = makeMesh(
                `stool_backrest_bolster_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.042 * S, L.backPadH - 0.024 * S, 0.034 * S, 0.014 * S, 2, 2.2),
                matCushion
            );
            bolster.position.set(sgn * (L.backPadW * 0.43), 0.008 * S, 0.046 * S);
            bolster.rotation.y = -sgn * 0.28;
            backrestPivot.add(bolster);
        }
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('seat_point', seatSwivelPivot, [0, L.seatThick, 0], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_stool_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatSwivelPivot, { name: 'col_stool_seat', type: 'box', parentNode: seatSwivelPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}